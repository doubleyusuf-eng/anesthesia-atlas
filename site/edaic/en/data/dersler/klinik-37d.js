VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37d_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['sol', 'Left ventricle'],
    ['sag', 'Right ventricle'],
    ['kriz', 'PAH and crisis'],
    ['vent', 'Effects of ventilation on PVR'],
    ['ilac', 'Pulmonary vasodilator'],
    ['heparin', 'Heparin and protamine'],
    ['hemostaz', 'Bleeding and thrombosis'],
    ['ybu', 'ICU and analgesia'],
    ['noro', 'Neuromorbidity'],
    ['destek', 'ECMO and VAD'],
    ['nakil', 'Heart transplantation'],
    ['izlem', 'After transplantation'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/37d'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 37 · Lesson 37d · Miller supplement',
    baslik: 'Weaning from paediatric CPB (PAH crisis), haemostasis, neurological morbidity, mechanical support and heart transplantation',
    lede: `If a child cannot be weaned from the pump, three questions are asked: is the left ventricle failing to contract, is the right ventricle dilating, or is pulmonary vascular resistance rising? The answer determines the inotrope, the ventilator settings and, if needed, mechanical support. ${K8('927–930')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37d-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37d-sol">
  <h2>If the left ventricle does not contract: conditions first, then inotropes</h2>
  <p class="intro">After repair the left ventricle can be weak for four reasons: surgical ischaemia, the state of the myocardium before surgery, the effect of deep hypothermic circulatory arrest (DHCA) on compliance, and the loading conditions changed by the repair. ${K8(927)} The bypass phase is covered in <a href="#/dersler/klinik/37c">37c</a>; weaning in adults is in <a href="#/dersler/klinik/04d">04d</a>.</p>
  <p><b>Components of treatment.</b> Optimise preload, raise heart rate and coronary perfusion pressure, correct ionised calcium, add an inotrope. ${K8(927)} In the neonate cardiac output depends on heart rate, the myocardium is poorly compliant, and its response to calcium and catecholamines is weak. These factors determine the need for inotropes. ${K8(927)}</p>
  ${sekil('inotrop', 'Which contributes more to the rise in cardiac output, heart rate or stroke volume?', `The bars show the dominant effect schematically. No direction is given for the grey bar. Dose ranges are from the book. ${K8('927–928')}`)}
  ${tablo(['Drug', 'Dose', 'Key points in children'], [
    ['Adrenaline', `Start 0.03–0.05 µg/kg/min ${K8(927)}; in marked left ventricular dysfunction 0.02–0.2 µg/kg/min ${K8(928)}`, `Useful in a patient who remains hypotensive despite a high left atrial pressure, or who has reduced contractility or regional ischaemia on echo. ${K8(928)}`],
    ['Dopamine', `3–10 µg/kg/min ${K8(927)}`, `Raises cardiac output mainly through heart rate in a young child and through stroke volume in a young adult. Even so, infants and neonates respond to adrenaline and dopamine with increases in blood pressure, cardiac output and perfusion. ${K8(927)}`],
    ['Milrinone', `Neonate: a loading dose of 25–100 µg/kg on CPB, then a 0.2 µg/kg/min infusion within 90 min of the first dose. Older infants and children: 0.5–1 µg/kg/min ${K8(928)}`, `Systemic and pulmonary vascular resistance (SVR and PVR) fall, and cardiac index rises mainly through stroke volume. Volume of distribution and clearance are greater than in adults; the loading dose can rise to 100 µg/kg. ${K8(928)}`],
    ['Dobutamine', 'The book gives no dose', `A weaker inotrope; it raises cardiac output mainly through heart rate. Although its chronotropic effect in the neonate is reported to be weaker than that of dopamine, it can cause significant tachyarrhythmia. ${K8(928)}`]
  ])}
  <p>According to the book, the dependence of dobutamine’s effect on heart rate is consistent with the low number of α-receptors and high circulating catecholamine levels in neonates. It suggests that the drug’s structural similarity to isoprenaline may explain the arrhythmia. ${K8(928)} Pharmacology of PDE-3 inhibitors: <a href="#/dersler/farmakoloji/13c">13c</a>.</p>
  <div class="note"><b>Calcium.</b> High-volume administration of products rich in citrate and albumin (whole blood, fresh frozen plasma [FFP], platelets and cryoprecipitate) can lower ionised calcium. ${K8('927–928')} Despite concern about reperfusion injury, according to the book routine replacement immediately after CPB is beneficial, especially if left ventricular function is reduced. ${K8('927–928')} Give it with caution in slow sinus or junctional rhythm: AV conduction can slow markedly. ${K8(928)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37d-sag">
  <h2>Right ventricle: fill it but do not stretch it</h2>
  <p class="intro">Primary right ventricular dysfunction after CPB is common in children. The aim is to lower PVR without dilating the right ventricle and to protect coronary perfusion. ${K8(928)}</p>
  <p>The example is repair of tetralogy of Fallot (TOF): pre-existing hypertrophy, a ventriculotomy and a transannular patch come together. Acute pulmonary regurgitation and volume overload strain the right ventricle. ${K8(928)}</p>
  ${sekil('rv', 'How do preload, an atrial opening and the sternum affect the right ventricle?', `12–14 mm Hg is a reference range for central venous pressure (CVP). The peak in the diagram is not a treatment target. ${K8(928)}`)}
  <ul>
    <li><b>Preload:</b> Keep it normal or slightly high. Excess volume causes diastolic dysfunction, tricuspid regurgitation and reduced forward flow. A CVP well above 12–14 mm Hg is generally poorly tolerated by neonates and infants. ${K8(928)}</li>
    <li><b>Inotrope:</b> Low-dose adrenaline (0.01–0.03 µg/kg/min) can provide inotropy without vasoconstriction. ${K8(928)}</li>
    <li><b>Ventilation:</b> Set it so that it helps the right ventricle and minimises PVR. ${K8(928)}</li>
    <li><b>Leaving the sternum open:</b> In severe dysfunction it removes the restriction from the chest wall and ventilator and makes room for end-diastolic volume. ${K8(928)}</li>
    <li><b>Atrial right-to-left shunt:</b> Typically left open in neonates after repair of TOF and truncus arteriosus. Saturation falls slightly; in return cardiac output, tissue oxygen delivery and coronary perfusion are preserved. As the ventricle recovers, right atrial pressure and the shunt decrease and saturation rises. ${K8(928)}</li>
  </ul>
  <h3>Right coronary flow continues in systole too</h3>
  <p>The cavity pressure of the normal right ventricle is low. For this reason two-thirds of coronary filling takes place in systole. ${K8(928)} Keeping systolic arterial pressure normal or slightly high maximises this flow and increases contractility; a vasopressin infusion may be advantageous. ${K8(928)}</p>
  ${sekil('koroner', 'What happens to coronary flow when right ventricular pressure rises?', `Schematic pressure curves; only the "two-thirds" share is from the book. ${K8(928)}`)}
  <p>If the need for inotropes continues beyond the early period, continue to investigate for another structural or functional abnormality. ${K8(928)} If systemic output is at risk, mechanical support is considered. ${K8(928)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-kriz">
  <h2>Pulmonary hypertensive crisis: a vicious cycle</h2>
  <p class="intro">When PVR suddenly rises, right ventricular afterload increases, the left ventricle cannot fill, and cardiac output falls. Hypotension causes coronary ischaemia, accelerating the cycle. ${K8(929)}</p>
  <p><b>Pulmonary arterial hypertension (PAH), by the book's older definition,</b> is a mean pulmonary artery pressure above 25 mm Hg at rest or above 30 mm Hg on exercise. ${K8(929)}</p>
  <div class="note plain"><b>Atlas note.</b> Instead of the book's 25/30 mm Hg, the 2022 ESC/ERS guideline uses a mean pulmonary artery pressure at rest > 20 mm Hg as the criterion for pulmonary hypertension. This value alone does not establish a diagnosis of PAH.</div>
  ${sekil('kriz', 'From the onset of the crisis to its treatment', `The order of treatments is for teaching; the book lists them without specifying an order. Pressures are schematic. ${K8('929–930')}`)}
  <div class="cols">
    <div class="card">
      <h3>Triggers</h3>
      <p>In primary pulmonary hypertension a sustained rise in PVR can lead to right heart failure and death. ${K8(929)} A crisis can be triggered by hypoxia, hypercarbia, acidosis, hypothermia, pain and airway manipulation. ${K8(929)}</p>
      <h3>Signs of severe disease</h3>
      <p>Dyspnoea at rest, low cardiac output, metabolic acidosis, hypoxaemia, right heart failure; a history of chest pain, syncope and dizziness. ${K8(929)}</p>
      <h3>Who is at high risk?</h3>
      <p>PAH is an important predictor of crisis, arrest and death in catheterisation and non-cardiac surgery. Suprasystemic pulmonary pressure predicts a major complication. Age, cause, type of anaesthesia and airway management have not been found to be related to complications. ${K8(929)}</p>
    </div>
    <div class="card">
      <h3>Anaesthesia in a child with PAH</h3>
      <ul>
        <li>Do not stop pulmonary vasodilators and inotropes in the perioperative period. ${K8(929)}</li>
        <li>Assessment includes comprehensive echocardiography and, when needed, CT angiography for thromboembolism. ${K8(929)}</li>
        <li>After premedication, monitor for hypoventilation and hypoxia and use pulse oximetry. ${K8(929)}</li>
        <li>Carefully titrated IV ketamine may be the safest option for induction. If there is no venous access, start with 100% O₂ and the lowest possible end-tidal sevoflurane concentration and obtain access quickly. ${K8(929)}</li>
        <li>Invasive arterial pressure monitoring is mandatory for a procedure in which blood loss, instability or respiratory change is expected. ${K8(929)}</li>
        <li>Avoid systemic hypotension and treat acidosis immediately. In euvolaemic hypotension give an inotrope and, if needed, an α₁-agonist. ${K8(929)}</li>
      </ul>
    </div>
  </div>
  <h3>Miller's goals in a crisis and in postoperative pulmonary hypertension</h3>
  <ul>
    <li>Sedation ${K8(930)}; in reactive PAH an opioid has been shown to prevent crisis. ${K8(933)}</li>
    <li>Moderate hyperventilation: PCO₂ 30–35 mm Hg. ${K8(930)}</li>
    <li>Moderate alkalosis: pH &gt; 7.5. ${K8(930)}</li>
    <li>Increase inspired O₂ and adjust PEEP to maximise functional residual capacity (FRC). ${K8(930)}</li>
    <li>Inhaled nitric oxide (iNO) as the pulmonary vasodilator. ${K8(930)} Milrinone also reduces PVR and increases contractility, but it lowers systemic resistance too. ${K8(929)}</li>
    <li>Maintaining or creating an intracardiac right-to-left shunt to preserve cardiac output. ${K8(930)}</li>
  </ul>
  <p><b>Look for a correctable cause too.</b> Endothelial injury from CPB predisposes to hypertension. An anatomical problem that obstructs pulmonary flow or leaves a left-to-right shunt is dealt with surgically. Mitral valve disease, left ventricular dysfunction, pulmonary venous obstruction, branch stenosis and surgical loss of vascular bed can also increase right ventricular pressure and load. ${K8(930)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-vent">
  <h2>How does ventilation affect PVR?</h2>
  <p class="intro">In neonates and small infants you change pulmonary vascular resistance through PaCO₂, pH, PaO₂, alveolar oxygen and ventilation mechanics. ${K8(929)}</p>
  ${sekil('pvr', 'Change the PEEP: too little and too much both raise resistance', `The curve is schematic; the 3–5 mm Hg range is from the book. ${K8(929)}`)}
  <ul>
    <li><b>CO₂ and pH:</b> In the physiological observation reported in the book, lowering PaCO₂ to 20 mm Hg and raising pH to 7.6 consistently lowers PVR in an infant with PAH. Raising pH to 7.5–7.6 with bicarbonate while PaCO₂ is held at 40 mm Hg gives a similar benefit. ${K8(929)} In a crisis the book's clinical target is more moderate: PCO₂ 30–35 mm Hg. ${K8(930)}</li>
    <li><b>Oxygen:</b> Raising FiO₂ and PaO₂ reduces PVR. With an intracardiac shunt FiO₂ changes PaO₂ very little; the book still attributes the vasodilatation to PaO₂. ${K8(929)}</li>
    <li><b>Lung volume:</b> In infants the closing volume is above FRC. Even in ordinary breathing the airways close, and hypoxic vasoconstriction raises PVR. Careful inflation reverses this. ${K8(929)}</li>
    <li><b>PEEP:</b> In the book the pressure unit is mm Hg. ${K8(929)} Low PEEP (3–5 mm Hg) prevents narrowing of the capillary and precapillary vessels. Higher PEEP or mean airway pressure stretches and compresses the capillary network; PVR rises and pulmonary flow falls. ${K8(929)}</li>
  </ul>
  <h3>Lower the rate, allow time for expiration</h3>
  <p>Pulmonary flow occurs mainly in expiration. The book describes using a relatively large tidal volume that produces visible chest rise, with a low respiratory rate of 15–25/min in neonates and infants. ${K8(929)}</p>
  ${sekil('solunum', 'Every positive-pressure breath can fill the left heart', `Schematic traces; 15–25/min is from the book. ${K8(929)}`)}
  <p>In inspiration intrathoracic pressure rises and a pressure gradient arises from the lung towards the left atrium. Cardiac output increases, and a rise with inspiration is seen on the arterial trace. This becomes more marked in PAH or right ventricular dysfunction and resembles the thoracic pump in resuscitation. The price is that the increased mean airway pressure can raise right ventricular afterload. ${K8(929)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-ilac">
  <h2>Pulmonary vasodilator: does the effect stay in the lung?</h2>
  <p class="intro">The ideal drug relaxes the pulmonary vessels but loses its effect before reaching the systemic circulation. Inhaled NO comes closest to this: haemoglobin inactivates it rapidly. ${K8(930)}</p>
  ${sekil('no', 'Choose the vasodilator and follow where its effect ends', `Vessel diameters are schematic and do not compare the potency of the drugs. ${K8('929–930')}`)}
  <div class="cols">
    <div class="card">
      <h3>Inhaled NO: when and how much?</h3>
      <ul>
        <li>It acts directly on vascular smooth muscle; it remains effective despite endothelial injury after CPB. When inhaled it does not cause systemic vasodilatation. ${K8(930)}</li>
        <li>Children in whom it appears effective: those whose PVR rises acutely after open-heart surgery, and those with preoperative hypertension together with total anomalous pulmonary venous return or congenital mitral stenosis. ${K8(930)}</li>
        <li>The standard dose at the authors' institution is 20 ppm. Some centres use 1–5 ppm after Fontan when the difference between central venous pressure and left atrial pressure exceeds 10 mm Hg. ${K8(930)}</li>
        <li>The response helps to distinguish reactive vasoconstriction from obstructive vascular disease. This distinction helps guide the choice between heart transplantation alone and combined heart–lung transplantation. ${K8(930)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Weaning rule</h3>
      <p><b>Do not turn off NO abruptly.</b> Abrupt withdrawal can trigger rebound pulmonary hypertension and a crisis. ${K8(930)}</p>
      <h3>Sildenafil and bosentan</h3>
      <p>Sildenafil selectively inhibits PDE-5, causes relatively selective pulmonary vasodilatation and is synergistic with NO. Bosentan is a dual endothelin receptor blocker; early reports show improved symptoms, exercise tolerance and haemodynamics. The side effect the book notes is a dose-dependent rise in liver enzymes. ${K8(930)} Details: <a href="#/dersler/farmakoloji/16b">16b</a>.</p>
    </div>
  </div>
  ${tablo(['Other options', 'Effect', 'Limit'], [
    ['Amrinone, milrinone', `PVR and SVR fall, contractility rises ${K8(929)}`, `The effect is not limited to the pulmonary bed ${K8(929)}`],
    ['Isoprenaline', `Mild pulmonary vasodilatation; in adults PVR falls after heart transplantation ${K8('929–930')}`, `Data on PVR in infants and young children are very scarce. In the immature animal, tachycardia and increased O₂ consumption can cause relative ischaemia ${K8(930)}`],
    ['PGE₁, prostacyclin', `Pulmonary vasodilatation. Continuous IV prostacyclin improves haemodynamics, exercise tolerance and survival ${K8(930)}`, `Systemic hypotension seriously limits its use ${K8(930)}`],
    ['Inhaled iloprost, IV epoprostenol', `Both have been used in adult centres ${K8(930)}`, `Neither was routinely used in paediatrics at the time of the book's publication ${K8(930)}`],
    ['Adenosine, ATP', `Potent vasodilatation lasting seconds when infused into the right heart ${K8(930)}`, `Appears in the book as a future option ${K8(930)}`]
  ])}
  <p>The book names lung transplantation as the only surgical option in primary pulmonary hypertension. The reported five-year survival is below 50%. The most common cause of death is obliterative bronchiolitis. Before listing, the patient is tested at catheterisation for reversibility with O₂ and NO. ${K8(930)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-heparin">
  <h2>Heparin and protamine: ACT can mislead in infants</h2>
  <p class="intro">In neonates, infants and young children the activated clotting time (ACT) does not correlate with plasma heparin level. Thrombin generation can continue despite a very high ACT. ${K8(931)} The basics of heparin and ACT are in <a href="#/dersler/klinik/04c">04c</a>.</p>
  ${sekil('heparin', 'What happens if heparin is present but its partner is scarce?', `Molecule counts and indicators are schematic. The 50%, the ACT target and the protamine dose are from the book. ${K8(931)}`)}
  ${tablo(['Step', 'Practice'], [
    ['Heparin', `Empirical dose of 400 units/kg; ACT &gt; 480 s before CPB starts ${K8(931)}`],
    ['Prime', `If heparin levels cannot be measured, add heparin empirically at 1–3 units/mL ${K8(931)}`],
    ['Protamine', `Generally 2–4 mg/kg. In the calculation, either the total heparin administered or only the dose given to the patient can be used. In the second method the heparin added to the pump is excluded ${K8(931)}`],
    ['If the ACT remains prolonged after protamine', `Evaluate platelet dysfunction, hypofibrinogenaemia and other coagulation problems. Excess protamine can also contribute to bleeding ${K8(931)}`]
  ])}
  <ul>
    <li><b>Why is ACT unreliable?</b> A correct result requires normothermia, a normal platelet count and function, and normal antithrombin III and other coagulation proteins. These conditions are often disturbed in paediatric cardiac surgery. ${K8(931)}</li>
    <li><b>Antithrombin III:</b> It is low in neonates, and in CHD the functional level is about 50%. It is one cause of low heparin sensitivity; its replacement has not been studied in large clinical trials. The role of other cofactors such as α₂-macroglobulin is also poorly understood. ${K8(931)}</li>
    <li><b>Blood heparin level:</b> It is measured at the bedside by protamine titration. In children, dosing adjusted by this method has been reported to suppress thrombin generation better and to reduce the number of transfusions, the duration of ventilation and the length of intensive care unit (ICU) stay. These systems calculate the heparin dose for the circuit prime according to the characteristics of the circuit and adjust protamine to the circulating heparin. Results in adults have been disappointing. ${K8(931)}</li>
    <li><b>Why does a small child need more protamine?</b> Organ immaturity and hypothermic arrest delay hepatic clearance of heparin; more heparin stays in the circulation. ${K8(931)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37d-hemostaz">
  <h2>Bleeding after bypass: treat the patient, not the result</h2>
  <p class="intro">Coagulation tests are deranged in a similar way in many children, whether bleeding or not. Giving routine blood products to correct a laboratory value in the absence of bleeding is not indicated. ${K8('931–932')}</p>
  ${sekil('pihti', 'Coagulation profile in 25 children: from before CPB to the ICU', `Approximate values from Figure 78.13. For the series with purple squares, "activated bleeding time" in the translation was interpreted as ACT according to context. Stage I: before CPB; II: after CPB, before protamine; III: after protamine; IV: just before leaving the operating theatre; V: hour 3 in the ICU. ${K8(931)}`)}
  <h3>Why does a child bleed more?</h3>
  <ul>
    <li><b>Circuit:</b> The non-endothelialised circuit is large relative to body surface area. The inflammatory response increases as age decreases; complement, platelets and the fibrinolytic system are activated together. ${K8(930)}</li>
    <li><b>Surgery:</b> Reconstruction and suture lines are more extensive, and DHCA, which is frequently used, can impair haemostasis further. ${K8('930–931')}</li>
    <li><b>Immaturity and dilution:</b> The start of CPB lowers platelets, factors II, V, VII, VIII, IX and X, antithrombin III (AT III) and fibrinogen. Even so, there is usually no functional bleeding tendency before surgery. ${K8(931)}</li>
    <li><b>Cyanotic CHD:</b> Thrombocytopenia, reduced numbers of von Willebrand factor multimers, factor deficiency and poor fibrinogen function occur together. ${K8(931)}</li>
  </ul>
  <p><b>Risk of bleeding after CPB:</b> low weight, low temperature on bypass, resternotomy, preoperative congestive heart failure, cyanotic CHD. ${K8(932)}</p>
  ${sekil('kanama', 'Decision pathway in a bleeding child', `The steps are assembled from the book's text; the PCC step is specific to the authors' institution. ${K8('931–932')}`)}
  <p>The most common cause of continued bleeding is platelet dysfunction; platelets may be transfused empirically. In most patients meticulous surgery, appropriate protamine, adequate temperature and platelets are sufficient. ${K8('931–932')}</p>
  ${tablo(['Tool', 'Role in children'], [
    ['Aminocaproic acid, tranexamic acid', `Both reduce bleeding and transfusion requirements. Because clearance is low, loading and infusion doses are smaller in the neonate; regimens vary ${K8(932)} (<a href="#/dersler/farmakoloji/24d">24d</a>)`],
    ['Aprotinin', `In an observational study of 22,258 patients, rates of bleeding requiring surgery and mortality were similar with aprotinin and lysine analogues. It was withdrawn from the US market over concern about life-threatening anaphylaxis ${K8(932)}`],
    ['Desmopressin', `Has been used to improve platelet function with variable success ${K8(932)}`],
    ['TEG, ROTEM', `In single-centre studies, both reduced transfusion requirements and shortened ICU stays. Age-appropriate reference values are used; thresholds have not been validated in large prospective trials ${K8(932)}`],
    ['Fibrinogen concentrate', `Replaces fibrinogen and can take the place of cryoprecipitate ${K8(932)}`],
    ['Prothrombin complex concentrate (PCC)', `Derived from plasma. Contains three or four of the vitamin K-dependent factors II, VII, IX and X. Both forms have increased thrombin generation in laboratory studies. Paediatric safety and efficacy are unclear; the evidence is mostly case reports and small series ${K8(932)}`],
    ['rFVIIa', `Can be a rescue agent after platelets, fibrinogen and factors have been replaced ${K8(932)}`]
  ])}
  <p>Factor concentrates offer a volume advantage. A small child may not tolerate the required volume of FFP or cryoprecipitate. Use of factor concentrates is increasing but remains off-label. ${K8(932)} Concentrates and massive bleeding: <a href="#/dersler/klinik/34b">34b</a>.</p>
  <h3>When blood, when fluid?</h3>
  <ul>
    <li>Transfuse when tissue oxygenation is impaired, or in documented coagulopathy with clinically significant bleeding. Correcting every abnormality with a separate product dilutes the remaining factors and increases the number of donors. ${K8(932)}</li>
    <li>Give red cells to keep the haematocrit at least 20% after dilution on CPB; a cyanotic child needs a higher level. Set the target with the surgeon according to the lesion. ${K8(932)}</li>
    <li>In one study, blood given to maintain the target haematocrit did not increase morbidity; serious morbidity and mortality were seen in those who needed therapeutic transfusion. ${K8(932)}</li>
    <li>Differences between lesions, procedures and centres make it difficult to develop a common algorithm. ${K8(932)} Transfusion algorithms may reduce the use of red cells while increasing the use of platelets and cryoprecipitate. A benefit in outcome in children has not been shown in a large multicentre trial. ${K8(932)}</li>
    <li>In the ICU an isolated laboratory abnormality is common in uncomplicated cases and resolves spontaneously on the first day. Ringer’s lactate or normal saline can be used for volume instead of blood products. ${K8(933)}</li>
  </ul>
  <h3>The other extreme: thrombosis</h3>
  <p>About 11% of children who undergo cardiac surgery develop a thrombotic complication. Risk factors are young age, cyanotic disease, DHCA, a central line left in place for a long time, and blood products given without coagulation testing. ${K8(932)} Developmental differences in coagulation and the inflammatory response to CPB together predispose to hypercoagulability. ${K8(932)} The immature fibrinolytic system may not adequately break down a clot containing adult fibrinogen. Low AT III is associated with thrombosis in adults; it has not been evaluated in children. ${K8(932)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-ybu">
  <h2>Intensive care: recognising deviations from normal recovery</h2>
  <p class="intro">Recovery has four stages: transfer to the ICU, stabilisation, weaning from inotropes and the ventilator, and mobilisation of fluid. ${K8(933)} In most children the course is predictable. The underlying disease, preoperative state, CPB duration, surgical sequelae and complications determine the speed of transition. ${K8(933)}</p>
  <p>Residual anaesthesia, surgical trauma and CPB can affect the circulation, respiration, kidney and liver function, fluid-electrolyte balance and immunity. ${K8(933)} <b>If there is a deviation,</b> assess as a team the need for close monitoring, invasive monitoring, drugs and cardiopulmonary support. ${K8(933)}</p>
  <ul>
    <li><b>Circulation:</b> hypovolaemia, residual structural defect, right or left ventricular failure, hyperdynamic circulation, PAH, tamponade, arrhythmia, arrest. ${K8(933)}</li>
    <li><b>Other systems:</b> pulmonary insufficiency, oliguria, seizure, brain dysfunction, hypercoagulability and thrombosis. ${K8(933)}</li>
  </ul>
  <h3>The incision and the extubation plan determine analgesia</h3>
  ${sekil('kesi', 'How does the site of the incision change the analgesia plan?', K8('933–934'))}
  <ul>
    <li><b>If the child is to remain intubated overnight:</b> a continuous benzodiazepine and opioid infusion until weaning from the ventilator begins; in the regimen described in the book both are stopped once the child is off ventilation. In a critically ill infant a potent opioid infusion reduces the stress response and morbidity. ${K8(933)}</li>
    <li><b>If early extubation is planned:</b> small IV doses of morphine or hydromorphone are sufficient in most patients. A child who received no opioid during surgery needs analgesia promptly once the inhalational anaesthetic wears off. ${K8(933)}</li>
    <li><b>Caudal opioid:</b> With morphine or hydromorphone given as a single dose or by catheter, 6–12 hours of analgesia without marked respiratory depression has been reported. ${K8(933)} The book's practice: morphine 0.05–0.075 mg/kg in a total of 1.25 mL/kg sterile normal saline. ${K8(934)}</li>
  </ul>
  <p>Regional analgesia can improve oxygenation, speed weaning from the ventilator and reduce respiratory complications. Relative contraindications are haemodynamic instability, abnormal coagulation and active bleeding. Without a urinary catheter, urinary retention is common. ${K8(934)} Technique: <a href="#/dersler/klinik/36c">36c</a>.</p>
  ${tablo(['Situation', 'Timing of epidural catheter insertion'], [
    ['Systemic heparin will be needed', `Deferred until the effect of heparin has been neutralised ${K8(934)}`],
    ['Coarctation repair via left thoracotomy', `Paraplegia is extremely rare in children; the authors’ team usually places the catheter before the incision. Some centres place it at the end of surgery, after a neurological examination ${K8(934)}`],
    ['Large thoracotomy, clamshell incision', `A thoracic epidural is considered carefully; it reduces systemic opioid-related respiratory depression ${K8(934)}`],
    ['Heart, lung or heart–lung transplantation', `A thoracic epidural is placed close to the planned extubation and kept for a few days ${K8(934)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37d-noro">
  <h2>Neuromorbidity: some injury predates surgery</h2>
  <p class="intro">As mortality falls, neurological outcome comes to the fore. Stroke and seizure occur in a small percentage of neonates; mild impairments become apparent only on long-term follow-up. ${K8(934)}</p>
  <p>Cranial ultrasound shows abnormalities in one in five term infants undergoing cardiac surgery. Half of these abnormalities were already present before surgery. New injury can be detected clinically in more than 10% of infants and, with sensitive methods such as MRI, in more than 50%. ${K8(934)}</p>
  ${sekil('beyin', 'The more carefully you look, the more damage you find', `Each dot is an infant. The book gives thresholds ("more than 10%", "above 50%"); the figure shows the lower limit. ${K8(934)}`)}
  <div class="cols">
    <div class="card">
      <h3>Late findings</h3>
      <p>Fine and gross motor impairment, speech and language delay, visual-motor and visuospatial impairment, attention deficit, learning difficulty and impaired higher-order functions. ${K8(934)}</p>
      <h3>Mechanisms of injury</h3>
      <p>Hypoxia–ischaemia, embolism, reactive oxygen species and inflammatory microvasculopathy. ${K8(934)}</p>
    </div>
    <div class="card">
      <h3>When does each factor come into play?</h3>
      <ul>
        <li><b>Before:</b> structural brain and chromosomal abnormalities, genetics and environment. Prevent hypoxia–ischaemia and thromboembolism. ${K8(934)}</li>
        <li><b>During surgery:</b> pH management, haematocrit, regional cerebral perfusion, DHCA. ${K8(934)}</li>
        <li><b>After:</b> altered autoregulation, additional hypoxic-ischaemic injury, seizure, prolonged ICU stay. ${K8(934)}</li>
      </ul>
    </div>
  </div>
  <p>Modifiable perioperative factors explain less of the difference in long-term outcome than patient-specific factors. Even so, because new injury can occur at different stages of the admission, it is important to reduce known risks. ${K8(934)}</p>
  <h3>Anaesthetic exposure</h3>
  <p>The literature points to three risk factors: multiple exposures, high cumulative dose and infancy. Paediatric cardiac surgery carries all three. At the time of the book's publication there were no prospective randomised data in this patient group. ${K8(934)} General discussion: <a href="#/dersler/klinik/19b">19b</a>.</p>
  <p><b>The authors’ practice:</b></p>
  <ul>
    <li>If venous access is difficult, call for help early; the surgeon waits ready to start immediately after induction. ${K8(934)}</li>
    <li>In every case, cardiac output and transfusion requirement are assessed with NIRS. ${K8(934)}</li>
    <li>Instead of a high dose of a single drug, low doses of several drugs are combined; a dexmedetomidine infusion and, where appropriate, a regional technique are added. Choosing a drug that does not affect neuroreceptors during the critical periods of development may also be important. ${K8(934)}</li>
    <li>If it will shorten the total time, necessary procedures are combined; those that are not necessary can be deferred to a safer age. ${K8(934)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37d-destek">
  <h2>ECMO or VAD? Urgency and the lungs decide</h2>
  <p class="intro">Fewer than 2% of patients after CPB need mechanical support. Extracorporeal membrane oxygenation (ECMO) can be started quickly and also supports the lungs. A ventricular assist device (VAD) can last for months but requires working lungs. ${K8(935)}</p>
  ${sekil('devre', 'From which chamber is the blood taken, and where is it returned?', `Schematic circuits. ${K8('928, 935')}`)}
  <p><b>When?</b> Failure to wean from CPB, acute arrest, malignant arrhythmia, and myocardial failure due to CHD or cardiomyopathy. The aim is to wait for recovery, bridge to transplantation, or support a child with borderline reserve during a procedure (for example Williams syndrome with severe supravalvular pulmonary or aortic stenosis). ${K8(935)}</p>
  <p><b>Exclude first:</b> severe prematurity, severe and irreversible multiple organ failure, untreatable malignancy, pre-existing neurological damage. ${K8(935)}</p>
  ${tablo([`Criterion in Table 78.10 ${K8(935)}`, 'ECMO', 'VAD'], [
    ['Bleeding during insertion', '++', '++'],
    ['Sternotomy', 'Not required', 'Required'],
    ['Left atrial decompression (vent)', '±', '−'],
    ['Blood product use', '+++', '+'],
    ['Number of cannulae in biventricular support', '2', '4'],
    ['Pulmonary support', '+', '−'],
    ['IV anticoagulation', '+', '±'],
    ['Duration of support', 'Weeks', 'Months'],
    ['Emergency support', 'Yes', 'No'],
    ['Patient mobility', '−', '+']
  ])}
  <div class="cols">
    <div class="card">
      <h3>The child on ECMO</h3>
      <ul>
        <li>Venoarterial cannulation is chosen for circulatory support: carotid artery and internal jugular vein, or directly into the chest. ${K8(928)}</li>
        <li>It reduces wall tension, increases coronary perfusion pressure and maintains systemic perfusion with oxygenated blood. Recovery depends on the injury being temporary ("stunned myocardium"). ${K8(928)}</li>
        <li>On full support, to prevent atelectasis the book's example settings are 10 breaths/min, peak pressure 20 cm H₂O, PEEP 5–10 cm H₂O, FiO₂ about 40%. Gas exchange is determined by the membrane oxygenator and circuit flow. ${K8(935)}</li>
        <li>In the book continuous IV anticoagulation is given with an ACT target of 180–200 s. It can cause significant bleeding in the early period. ${K8(935)}</li>
        <li>When necessary the left atrium is decompressed by sternotomy or balloon atrial septostomy; the latter may require a risky transfer to the catheterisation laboratory. ${K8(935)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>The child fitted with a VAD</h3>
      <ul>
        <li>Manage as for weaning from CPB. With a systemic VAD, failure of the ventricle that supplies the pulmonary circulation carries a serious risk. Support options include a PDE inhibitor, an inotrope and, if needed, inhaled NO. ${K8(935)}</li>
        <li>Monitor volume and ventricular emptying with the perfusionist. Airway clearance, lung recruitment and appropriate ventilation are needed. ${K8(935)}</li>
        <li>Plan for bleeding in advance: antifibrinolytic, sufficient blood products, and if needed factor VII or PCC. ${K8(935)}</li>
        <li>After the early period, an antiplatelet (aspirin or clopidogrel) with warfarin or subcutaneous low-molecular-weight heparin. ${K8(935)}</li>
      </ul>
    </div>
  </div>
  <p>The surgical VAD in the table has three limitations: it gives no lung support, biventricular support requires four cannulae, which is difficult in a small child, and it cannot be fitted during arrest or at the bedside. Wide dissection and a large ventriculotomy also make implantation difficult. ${K8(935)} If the right ventricular problem is prominent and pulmonary perfusion is adequate, a right VAD may be preferred to ECMO in older infants and children. ${K8(928)}</p>
  <h3>How should the results be read?</h3>
  <ul>
    <li>ECMO mortality was 47% in the 1990s and had hardly improved by the early 2000s. In VAD series up to 80% of children reached transplantation or were weaned from support. ${K8(935)} Survival as a bridge to transplantation is above 80% with VAD and below 60% with ECMO. Data from the Organ Procurement and Transplantation Network also show VAD, especially CentriMag, to be superior in survival to transplantation. ${K8(936)}</li>
    <li>The groups differ because children receiving ECMO tend to be smaller, have more complex conditions and have undergone DHCA. Low weight and DHCA duration are also risk factors for poor neurological outcome. In myocarditis and cardiomyopathy mortality is lower than in small children with CHD. ${K8(936)}</li>
    <li>ECMO is more successful in right ventricular failure and PAH than in left ventricular failure. Mortality is higher in children who start ECMO because they cannot be weaned from CPB than in those who start ECMO later. Survival is lowest after the Fontan procedure. ${K8(928)}</li>
    <li>The common predictor of recovery is return of ventricular function within 3–5 days. ${K8(936)} ECMO started immediately can be an effective means of resuscitation in postoperative arrest. ${K8(928)}</li>
    <li>Causes of morbidity in both: haemorrhagic or embolic stroke, circuit thrombosis, renal failure requiring haemofiltration, sepsis, continued bleeding and multiple organ failure. ${K8(936)}</li>
  </ul>
  <h3>Paediatric-sized pumps</h3>
  ${sekil('pompa', 'Pump beating outside the body', K8(936))}
  ${tablo(['Device', 'Feature'], [
    ['Berlin Heart', `Pulsatile; pump volume 10–80 mL, can be used even in neonates. At the time the book was written, the only FDA-approved VAD for children. Embolic stroke, bleeding and infection have been reported ${K8(936)}`],
    ['HeartMate II, HeartWare HVAD', `Continuous-flow adult devices; their use had increased in children in whom long-term support or discharge home was considered ${K8(936)}`],
    ['Infant Jarvik', `A continuous-flow device designed specifically for paediatrics; at the time the book was written, at the preclinical stage ${K8(936)}`],
    ['CentriMag, PediMag, Rotaflow', `Short-term rotary or centrifugal pumps; among the options to which oxygenation, dialysis and plasma exchange can be added in multiple organ failure ${K8(936)}`],
    ['Impella 2.5', `Percutaneous axial-flow pump catheter; has been used even in children weighing 22 kg ${K8(936)}`],
    ['Total artificial heart', `A bridge to transplantation in biventricular failure; the native myocardium is removed, leaving no possibility of recovery without transplantation. Also used in failed Fontan ${K8(936)}`]
  ])}
  <div class="note plain"><b>Atlas note.</b> Sales of the HeartWare HVAD mentioned in the book were halted in 2021. It is not an option for new implantation.</div>
  <p><b>Size requirements for a total artificial heart:</b> body surface area ≥ 1.7 m², left ventricular end-diastolic diameter ≥ 70 mm, anteroposterior dimension at the T10 level on CT ≥ 10 cm, cardiothoracic ratio ≥ 0.5. ${K8(936)}</p>
  <p>The two methods complement each other: ECMO is the bridge in the acute period, and a child who stabilises but still needs support can be fitted with a VAD. ${K8(936)} Adult LVAD physiology is in <a href="#/dersler/klinik/04e">04e</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-nakil">
  <h2>Paediatric heart transplantation: the graft often meets a high PVR</h2>
  <p class="intro">Pulmonary hypertension is more likely in paediatric candidates than in adults. The right ventricle of the new heart is therefore particularly fragile. ${K8('936, 938')} Basics of donor selection, graft implantation and denervation: <a href="#/dersler/klinik/04e">04e</a>, <a href="#/dersler/klinik/03h">03h</a>.</p>
  ${sekil('endikasyon', 'Who received a transplant, and why?', `Heights are read approximately from Figures 78.14 and 78.15 (records for 1984–1997). The text says that in 1995 more than 70% of recipients were younger than 5 years; the share read from the graph is lower. ${K8('936–937')}`)}
  <p>In 1984 more than 60% of paediatric transplants were performed in patients with cardiomyopathy, usually adolescents. In the following decade infants with CHD whose reconstruction had failed or was not considered feasible came to the fore. ${K8(936)}</p>
  <h3>When is PVR a barrier?</h3>
  <p>In the period the book reports, most adult programmes did not transplant patients whose indexed PVR exceeded 6 Wood units × m². ${K8(936)} In children the threshold is debated: if the vascular bed responded to O₂, NO, a calcium channel blocker or prostacyclin, some programmes accepted up to 12 Wood units × m². ${K8('936–937')} In the first year of life PVR matters less; perhaps a donor heart that has just emerged from the transitional circulation is better prepared for a pressure load. ${K8(937)}</p>
  <div class="note plain"><b>Atlas note.</b> The book writes the unit as "Wood units/m²". The correct unit for PVR indexed to body surface area is Wood units × m².</div>
  <h3>From induction to the pump</h3>
  <ul>
    <li>In a recipient with CHD, first analyse the loading conditions; in most candidates ventricular performance is also impaired. ${K8(937)}</li>
    <li>Titrate drugs with minimal myocardial depressant effects. Even the lowest dose of opioid can cause marked haemodynamic deterioration, probably by reducing endogenous catecholamine release. ${K8(937)}</li>
    <li>With a high PVR, manage the airway and ventilation skilfully. Despite a good plan some children decompensate at induction; be ready to resuscitate. ${K8(937)}</li>
    <li>Central venous catheter insertion is a critical step because the patient cannot tolerate the Trendelenburg position. A table with adjustable tilt and ultrasound are enough. ${K8(937)}</li>
    <li>Prepare for bleeding. Extensive vascular repair and long-standing hypoxaemia cause coagulopathy, especially in an older child. ${K8(937)}</li>
    <li>In normal anatomy, replacing the heart is less complex than many reconstructions. The difficulty is repairing an associated malformation in the same session; a graft subjected to prolonged ischaemia cannot tolerate the residual haemodynamic load. A successfully implanted graft, however, grows and adapts with the child. ${K8(937)}</li>
  </ul>
  <h3>Weaning from CPB: myocardium, denervation, PVR</h3>
  ${tablo(['Problem', 'Approach'], [
    ['Ischaemia–reperfusion', `The graft undergoes a longer period of ischaemia than the heart does during reconstructive surgery. Almost all grafts require pharmacological support, and some need mechanical support ${K8('937–938')}`],
    ['Denervation', `Drugs acting indirectly through myocardial sympathetic nerves do not work. Low-dose adrenaline, milrinone, dopamine and/or isoprenaline are given ${K8(938)}`],
    ['High PVR and the right ventricle', `Once the lungs are fully expanded, FiO₂ 1.0 and PaCO₂ about 30 mm Hg. Inhaled NO is generally started early ${K8(938)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37d-izlem">
  <h2>When a child returns after transplantation</h2>
  <p class="intro">The child returns for catheterisation, biopsy and other procedures. Planning addresses four questions about denervation, adverse effects of immunosuppressants, infection and rejection. ${K8(938)}</p>
  ${sekil('vaskulopati', 'Why is a stent not enough in allograft vasculopathy?', `Vessel cross-sections are schematic. ${K8(938)}`)}
  <p><b>Cardiac allograft vasculopathy</b> is the leading cause of post-transplant morbidity and mortality; it leads to heart failure, dysrhythmia and sudden death. Conventional revascularisation does not eliminate diffuse intimal proliferation. The book names retransplantation as the only curative option. ${K8(938)}</p>
  <p><b>Circulation:</b> Because of denervation the autonomic response is impaired, and the stress response and circulatory compensation are delayed. Blood pressure and filling pressures can fall; when cardiac output decreases, coronary and cerebral perfusion deteriorate, especially in a hypertensive patient. Use drugs that act directly on the myocardium and vessels. Immunosuppressants affect the liver and kidney and interact with anaesthetics. ${K8('938–939')}</p>
  ${tablo(['Problem', 'Cause or risk', 'Approach'], [
    ['Rejection', `The rate of acute rejection in the first year has not changed markedly ${K8(938)}`, `A calcineurin inhibitor (ciclosporin, tacrolimus), an antimetabolite (azathioprine) and a steroid. If there is no rejection, some programmes, especially in neonates, taper and discontinue one or two of the drugs ${K8(938)}`],
    ['Renal dysfunction', `Calcineurin inhibitor, mechanical circulatory support, prolonged inotropic support, prior renal disease ${K8(938)}`, `Sirolimus allows the calcineurin inhibitor to be used at a lower level ${K8(938)}`],
    ['Hyperlipidaemia', `Common; worsened by steroids and other immunosuppressants ${K8(938)}`, `Statins. These may also have an intrinsic immunosuppressive effect. Powerful new drugs allow the steroid to be reduced later ${K8(938)}`],
    ['Lymphoproliferative disease', `Ranges from an early local lesion to polymorphic and monomorphic disease; most often the gastrointestinal tract and lung ${K8(938)}`, `In polymorphic disease, reducing or temporarily stopping immunosuppression; surgery for tissue diagnosis or obstruction. Chemotherapy in unresponsive polymorphic and in monomorphic disease ${K8(938)}`]
  ])}
  <h3>ABO-incompatible heart: a window specific to infants</h3>
  <p>Until about 12–24 months of age the infant cannot produce effective antibodies against foreign blood cells, and the complement system is weak. This makes ABO-incompatible transplantation possible and widens the donor pool. ${K8(938)}</p>
  <div class="note"><b>Transfusion rule.</b> A candidate for ABO-incompatible transplantation should receive only ABO-compatible blood products before transplantation, and should not receive whole blood. ${K8(938)}</div>
  <h3>Survival</h3>
  <ul>
    <li>In the series in the book, median survival is 18 years in infants, 15 years at 1–10 years of age and 11 years in adolescents. The main risks are age under 1 year and CHD; because the two occur together, the independent effect of age cannot be separated. ${K8(938)}</li>
    <li>The highest risk of death is in the first year. An infant who survives the first year does better in the long term than the other age groups. Simultaneous repair of an anomaly increases the risk of bleeding, residual load and right heart failure. ${K8(938)}</li>
    <li>Lung transplantation and heart–lung transplantation are the only feasible surgical options in severe pulmonary vascular disease and selected progressive lung disease. Operative mortality is low, but because of obliterative bronchiolitis 5-year survival remains at 53%. ${K8(938)} Adults: <a href="#/dersler/klinik/06d">06d</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37d-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on weaning, pulmonary hypertensive crisis, haemostasis, mechanical support and transplantation.</p>
  <div data-viz="mtf" data-q="kl37d-1"></div>
  <div data-viz="mtf" data-q="kl37d-2"></div>
  <div data-viz="mtf" data-q="kl37d-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37d-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>Exam scenario · A neonate who has had truncus arteriosus repair has come off CPB; a small atrial opening was left. After protamine, tracheal suction is performed. Pulmonary artery pressure rises to systemic levels, arterial pressure falls, CVP rises markedly, saturation drops. What do you suspect, and what would you do in the first few minutes? ${K8('928–930')}</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>Diagnosis:</b> Pulmonary hypertensive crisis, primarily triggered by airway manipulation, and acute right ventricular failure. Because the left ventricle cannot fill, cardiac output falls, and coronary ischaemia accelerates the cycle. ${K8(929)}</li>
    <li><b>Immediately:</b> Remove the trigger, provide sedation and analgesia, increase FiO₂. Correct hypothermia and acidosis. ${K8('929–930')} ${K8(933)} The book's targets are PCO₂ 30–35 mm Hg and pH &gt; 7.5. ${K8('929–930')}</li>
    <li><b>Ventilator:</b> In the book's example, PEEP 3–5 mm Hg to preserve FRC, a relatively large tidal volume, a rate of 15–25/min and a long expiration. Avoid a high mean airway pressure. ${K8(929)}</li>
    <li><b>Drugs:</b> Inhaled NO (20 ppm at the authors' institution). Low-dose adrenaline or milrinone for the right ventricle; maintain systemic pressure for coronary perfusion, and vasopressin may be useful. ${K8('928–930')}</li>
    <li><b>Volume:</b> When CVP clearly exceeds 12–14 mm Hg, loading with fluid stretches the right ventricle. An atrial right-to-left shunt can preserve cardiac output at the expense of saturation. ${K8(928)}</li>
    <li><b>Look for the cause:</b> Obstruction of pulmonary flow, residual shunt, pulmonary venous obstruction, a left ventricular or valve problem. ${K8(930)}</li>
    <li><b>If there is no response:</b> Discuss leaving the sternum open and venoarterial ECMO in good time. ${K8(928)} On recovery, do not stop NO abruptly. ${K8(930)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the crisis cycle: PVR ↑ → right ventricular afterload ↑ → left ventricular preload ↓ → cardiac output and arterial pressure ↓ → coronary ischaemia → the right ventricle weakens further. Mark the point at which each treatment breaks the cycle. ${K8('929–930')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) The same infant bleeds after protamine and the ACT is prolonged; do you give more protamine? ${K8(931)} (2) How do you choose between ECMO and VAD? ${K8('935–936')} (3) What are the ventilator settings for a child on ECMO? ${K8(935)} (4) In a two-year-old transplant candidate with a high PVR, which test do you request? ${K8('930, 936–937')} (5) Which blood product is not given to an infant waiting for an ABO-incompatible heart? ${K8(938)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37d-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In the left ventricle, heart rate, preload, coronary pressure and ionised calcium are addressed together with inotropic support. In young children, dopamine mainly increases heart rate, whereas milrinone increases stroke volume. ${K8('927–928')}</li>
    <li>Do not stretch the right ventricle: CVP should not go far above 12–14 mm Hg, and systemic pressure should be maintained. An atrial shunt and an open sternum buy time. ${K8(928)}</li>
    <li>In Miller's approach to crisis: sedation, oxygen, PCO₂ 30–35 mm Hg, pH &gt; 7.5, appropriate PEEP and NO. Too much PEEP raises PVR; NO is not stopped abruptly. ${K8('929–930')}</li>
    <li>In an infant the ACT does not reflect heparin level. If there is no bleeding, blood products are not given solely to correct an abnormal laboratory result; if bleeding continues, the most likely cause is platelet dysfunction. ${K8('931–932')}</li>
    <li>MRI can show new neurological injury in more than 50% of infants. Repeated exposure, high total dose and infancy may be associated with the risk of neurodevelopmental delay. ${K8(934)}</li>
    <li>ECMO can be used in an emergency, supports the lungs and can last for weeks. The surgical VAD in the table requires sternotomy and adequate lung function and can last for months. ${K8(935)}</li>
    <li>In transplantation the weak point of the graft is the right ventricle: PaCO₂ about 30 mm Hg, a directly acting inotrope and early NO. Whole blood is not given to an ABO-incompatible candidate. ${K8(938)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37d"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/37c">← Paediatric CPB: prime/haematocrit calculation, α-stat vs pH-stat, DHCA, organ protection and MUF</a>
    <a href="#/dersler/klinik/37e">Next: Closed-heart operations (PDA, coarctation, BT shunt), catheterisation, adult CHD (ACHD), paediatric EP and MRI →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl37d-1'] = soru(
    1,
    'Which of the following are true about ventricular dysfunction during weaning from CPB in children?',
    'K8 C2 B78 · Left and right ventricular dysfunction',
    [
      {
        t: 'Dopamine raises cardiac output in a young child by increasing stroke volume more than heart rate.',
        d: false,
        n: 'False. In a young child the rise is due more to heart rate; the rise in stroke volume is marked in the young adult [[K8 C2 s. 927]].'
      },
      {
        t: 'The normal right ventricle receives about two-thirds of its coronary filling in systole.',
        d: true,
        n: 'True. Because cavity pressure is low, coronary flow continues in systole too [[K8 C2 s. 928]].'
      },
      {
        t: 'In a neonate after TOF repair, leaving a right-to-left shunt at atrial level can preserve cardiac output while lowering saturation.',
        d: true,
        n: 'True. Systemic saturation falls slightly, but effective cardiac output, tissue oxygen delivery and right coronary perfusion are preserved [[K8 C2 s. 928]].'
      },
      {
        t: 'In a neonate with right ventricular dysfunction, keeping CVP well above 12–14 mm Hg improves forward flow.',
        d: false,
        n: 'False. A CVP well above 12–14 mm Hg is poorly tolerated; overdistension causes tricuspid regurgitation and reduces forward flow [[K8 C2 s. 928]].'
      },
      {
        t: 'In a child with a slow junctional rhythm, calcium can markedly slow AV conduction.',
        d: true,
        n: 'True. For this reason calcium is given with caution in slow sinus or junctional rhythm [[K8 C2 s. 928]].'
      }
    ]
  );

  VERI.sorular['kl37d-2'] = soru(
    2,
    'Which of the following are true about pulmonary hypertension after CPB and pulmonary hypertensive crisis?',
    'K8 C2 B78 · Pulmonary arterial hypertension',
    [
      {
        t: 'Pain, hypothermia and airway manipulation can trigger a crisis.',
        d: true,
        n: 'True. Hypoxia, hypercarbia and acidosis are on the same list [[K8 C2 s. 929]].'
      },
      {
        t: 'Pulmonary vascular resistance decreases continuously as PEEP rises.',
        d: false,
        n: 'False. 3–5 mm Hg reduces resistance; anything higher stretches and compresses the capillary network and raises PVR [[K8 C2 s. 929]].'
      },
      {
        t: 'Because CPB damages the endothelium, inhaled nitric oxide is ineffective in the postoperative period.',
        d: false,
        n: 'False. NO acts directly on vascular smooth muscle and is effective despite endothelial injury [[K8 C2 s. 930]].'
      },
      {
        t: 'According to Miller, PCO₂ is maintained at 30–35 mm Hg in the treatment of a crisis.',
        d: true,
        n: 'True. Moderate hyperventilation is recommended together with a target pH > 7.5 [[K8 C2 s. 930]].'
      },
      {
        t: 'Abrupt withdrawal of inhaled nitric oxide is safe, because haemoglobin inactivates it rapidly.',
        d: false,
        n: 'False. Abrupt withdrawal can lead to rebound pulmonary hypertension and a crisis [[K8 C2 s. 930]].'
      }
    ]
  );

  VERI.sorular['kl37d-3'] = soru(
    3,
    'Which of the following are true about haemostasis, mechanical support and heart transplantation in paediatric cardiac surgery?',
    'K8 C2 B78 · Haemostasis, ECMO/VAD and transplantation',
    [
      {
        t: 'An ACT that remains prolonged after an adequate dose of protamine may be due to hypofibrinogenaemia or platelet dysfunction.',
        d: true,
        n: 'True. These causes are evaluated before giving additional protamine [[K8 C2 s. 931]].'
      },
      {
        t: 'A VAD differs from ECMO in that it provides no pulmonary support.',
        d: true,
        n: 'True. For this reason VAD is limited to patients with adequate lung function [[K8 C2 s. 935]].'
      },
      {
        t: 'A prolonged PTT in a child with no bleeding is a routine indication for fresh frozen plasma.',
        d: false,
        n: 'False. In the absence of bleeding, routine blood products are not indicated to correct a laboratory abnormality [[K8 C2 s. 932]].'
      },
      {
        t: 'An infant who is a candidate for ABO-incompatible heart transplantation should not receive whole blood before transplantation.',
        d: true,
        n: 'True. These infants are given only ABO-compatible blood products [[K8 C2 s. 938]].'
      },
      {
        t: 'According to Miller, retransplantation is the only curative option in diffuse cardiac allograft vasculopathy.',
        d: true,
        n: 'True. Conventional revascularisation does not eliminate diffuse intimal proliferation [[K8 C2 s. 938]].'
      }
    ]
  );
})();
