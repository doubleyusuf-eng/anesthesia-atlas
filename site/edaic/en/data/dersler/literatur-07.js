VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const kaynak = s => '[[L05 s. ' + s + ']]';
  const madde = (duzey, metin, s) => '<li><b class="lt07-duzey">' + duzey + '</b> ' + metin + ' ' + kaynak(s) + '</li>';
  const oner = (n, ad, s, satirlar) => '<article class="lt07-oneri" id="lt07-r' + n + '"><h3>R' + n + ' · ' + ad + '</h3><ul>' +
    satirlar.map(([d, m, sayfa]) => madde(d, m, sayfa || s)).join('') + '</ul></article>';
  const gebelik = (n, ilac, r, s, istisna, aralik = '') => {
    const satirlar = [
      ['1C', ilac + ' use in pregnancy: if neuraxial block is needed for surgery, vaginal delivery or caesarean section, follow the R' + r + ' recommendations for non-pregnant patients' + aralik + '.']
    ];
    if (istisna) satirlar.push(['C', 'In a selected pregnant patient at high thrombotic risk, if an unplanned or emergency procedure is needed for the mother or fetus, the risk of general anaesthesia may exceed the risk of neuraxial anaesthesia. ' + kaynak(s) + ' In this situation, deviation from the guideline may be considered after multidisciplinary discussion and a patient-specific benefit–risk assessment.']);
    return oner(n, ilac + ' and delivery', s, satirlar);
  };
  const perifer = (n, ilac, r, s, vka = false) => oner(n, ilac + ' and peripheral nerve procedures', s, [
    ['2C', vka ? 'A superficial nerve procedure can be performed in a patient taking a VKA, whatever the target INR of treatment.' : ilac + ' at either low or high dose does not preclude a superficial nerve procedure.'],
    ['2C', 'After a superficial procedure, the next dose of the drug can be given at the usual prescribed time.'],
    ['1C', 'For deep nerve procedures in patients taking ' + ilac + ', follow R' + r + ' for the neuraxial procedure requirements' + (vka ? '' : ' regardless of dose') + '.'],
    ['2C', (vka ? 'If the INR has not fallen below the recommended limit' : 'If the shortest recommended drug-free interval has not yet elapsed') + ', consider whether the puncture site can be compressed and how close it is to large vessels and neuraxial structures when choosing the approach.']
  ]);
  const viz = (id, ad) => '<div class="viz"><div class="viz-head">' + ad + '</div><div data-viz="lt07_' + id + '"></div><p class="viz-cap"></p></div>';
  const nav = [
    ['giris','Scope'], ['oral','Oral drugs'], ['parenteral','Heparins and fondaparinux'], ['trombosit','Antiplatelets'],
    ['olcum','Laboratory'], ['acil','Emergency reversal'], ['izlem','Technique and monitoring'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
  ];
  const sor = (no, kok, s, satirlar) => ({
    no, kok, kagit:'Paper B · Clinical anaesthesia', kaynak:kaynak(s),
    onermeler:satirlar.map(([t,d,n,p]) => ({t,d,n:n + ' ' + kaynak(p)}))
  });
  VERI.sorular['lt07-1'] = sor(1,'You are reviewing the last anticoagulant dose before a neuraxial procedure.',7,[
    ['The shortest interval for low-dose apixaban is 24 hours.',false,'For low-dose apixaban, the lower limit is 36 hours.',7],
    ['For low-dose rivaroxaban with a CrCl of 25 mL/min, wait at least 30 hours.',true,'When CrCl is below 30 mL/min, the interval rises to 30 hours for rivaroxaban and edoxaban.',7],
    ['An INR of 1.4 is sufficient for a neuraxial procedure in every VKA user.',false,'Aim for a normal INR. An INR below 1.5 may be acceptable in selected patients only after an individual benefit–risk assessment.',7],
    ['The next DOAC dose can be given while the neuraxial catheter is in place.',false,'For DOACs, the catheter is removed first.',7],
    ['The standard minimum interval for high-dose DOACs is 72 hours.',true,'The minimum interval for high doses is 72 hours. Renal impairment may require measurement of the drug level.',7]
  ]);
  VERI.sorular['lt07-2'] = sor(2,'Procedure and next dose in a patient on antiplatelet therapy',9,[
    ['Aspirin 200 mg daily counts as a high dose under R16.',true,'The high-dose threshold is 200 mg or more.',8],
    ['The minimum interval before a neuraxial procedure for ticagrelor is 3 days.',false,'At least 5 days are needed for ticagrelor.',8],
    ['After catheter removal, clopidogrel 75 mg can be given without delay.',true,'No additional wait is needed for the maintenance dose.',9],
    ['After a neuraxial procedure, wait at least 2 days for clopidogrel 300 mg.',true,'The interval for a loading dose is 2 days, and the catheter must have been removed.',9],
    ['The waiting times of co-administered drugs are added together.',false,'With co-administration, the drug requiring the longest interval determines the wait.',9]
  ]);
  VERI.sorular['lt07-3'] = sor(3,'Preventing bleeding and neurological monitoring',10,[
    ['Performing a deep block under ultrasound guidance shortens the drug-free interval.',false,'Ultrasound guidance reduces the risk of vascular puncture. The same time intervals still apply.',10],
    ['For catheter removal, drug intervals similar to those for insertion are observed.',true,'Removal is also a procedure that can cause bleeding.',10],
    ['A bloody tap may lead to delaying the next dose.',true,'The decision is made by weighing thrombosis, coagulopathy, haemostasis and the properties of the drug together.',10],
    ['If a new neurological deficit suggests spinal haematoma, MRI is the preferred emergency imaging modality.',true,'The guideline accepts magnetic resonance imaging as the gold standard for diagnosis.',10],
    ['In a high-risk patient, regular assessment should last longer than 24 hours.',true,'Trained staff monitor patients for at least 24 hours and for longer if the risk is high.',10]
  ]);
  SAYFALAR['dersler/literatur/07'] = {
    grup:'dersler', eyebrow:'Current literature · ESAIC–ESRA · 2022',
    baslik:'ESAIC/ESRA 2022: regional anaesthesia in patients on antithrombotic drugs',
    lede:'For which drug, which dose and which procedure are you calculating the interval between the last dose and the block? Catheter removal and the next dose are parts of the same plan. [[L05 s. 10]]',
    html:`
<nav class="wrap ders-nav">${nav.map(([id,ad]) => '<button data-scroll="lt07-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="lt07-giris"><h2>Which decision does the guideline address?</h2>
<div class="card"><h3>Guideline details</h3><p>The joint guideline prepared by Kietaibl, Ferrandis, Godier and colleagues on behalf of ESAIC and ESRA was published in 2022 in the <i>European Journal of Anaesthesiology</i> (39, 100–132). [[L05 s. 1]]</p>
<p>Its scope is the prevention and recognition of procedure-related haematoma in adults who will undergo neuraxial or peripheral block while on anticoagulant or antiplatelet therapy. [[L05 s. 1]] Building on the time intervals given in earlier guidelines, the panel also asked when these intervals should change in different clinical circumstances. [[L05 s. 2]]</p>
<p>After a systematic search, GRADE and Delphi methods were used; 1 indicates a strong recommendation and 2 a weak one; the certainty of evidence was rated GRADE C for all items. [[L05 s. 5]] No number is given for recommendation strength in statements marked only C. [[L05 s. 7]]</p></div>
<ul><li>Examples of deep blocks include lumbar plexus, proximal sciatic and infraclavicular blocks. [[L05 s. 4]]</li><li>The superficial group includes femoral, popliteal sciatic and axillary blocks. [[L05 s. 4]]</li></ul>
${viz('yer','Choice of block according to bleeding risk')}
<p>If bleeding occurs, can it be controlled by compression, and if a haematoma grows, which structure is at risk? In a deep site, surgery may be needed to stop the bleeding; in a superficial site amenable to compression, the need for intervention is lower. [[L05 s. 4]] The distance between nerve and skin alone is not a classification criterion; anatomy, body habitus, the approach used and the operator’s experience influence the assessment. [[L05 s. 4]]</p>
<p>For example, the guideline places the lumbar plexus and proximal sciatic approaches in the deep group, and femoral and popliteal sciatic blocks in the superficial group. [[L05 s. 4]] If antithrombotic therapy is to be interrupted only to perform a block, an anaesthetic option that allows therapy to continue should also be considered in a patient at high risk of thromboembolism or ischaemia. [[L05 s. 4]]</p>
<p>The panel examined peripheral or neuraxial haematoma outcomes across seven drug comparisons and ten clinical questions. [[L05 s. 1]] Because the event is rare, retrospective studies, case series and case reports were assessed alongside randomised comparisons. [[L05 s. 5]] Strong consensus was reached for 57.5% of the recommendations and consensus for 42.5%. [[L05 s. 1]] These rates show the degree of agreement within the panel; the certainty of evidence from clinical studies remained C for all recommendations. [[L05 s. 5]]</p></section>
<section class="wrap blk ders-sec" id="lt07-oral"><h2>Oral anticoagulants · R1–R6</h2>
<p>For a VKA, the patient’s INR determines the timing of the procedure; for a direct oral anticoagulant (DOAC), the name of the drug, the dose category and the creatinine clearance (CrCl) do. [[L05 s. 7]]</p>
<ul><li>After a VKA is stopped, the target is an INR within the local laboratory’s normal range. The recommended interval is 3 days for acenocoumarol, 5 for warfarin and fluindione, and 7 for phenprocoumon. [[L05 s. 7]]</li><li>For high-dose DOACs the minimum interval is 72 hours. If renal function is reduced, a drug-specific test result is also assessed. [[L05 s. 7]]</li></ul>
${viz('oral','Low-dose DOAC · last dose to procedure')}
<p>To determine the dose category, ask which disease is being treated. [[L05 s. 3]] Apixaban 2.5 mg twice daily for venous thromboembolism (VTE) prophylaxis after hip or knee replacement is in the low-dose category. [[L05 s. 3]] By contrast, stroke prevention in non-valvular atrial fibrillation is in the high-dose category; in the same patient the tablet dose may have been reduced because of age, weight or renal function. [[L05 s. 3]]</p>
${oner(1,'Vitamin K antagonist (VKA)',7,[
 ['1C','Whatever the target INR during treatment, the VKA must be stopped and the INR must return to the normal range of the local laboratory (for example 1.1) for a neuraxial procedure.'],
 ['2C','When the benefit of avoiding general anaesthesia and using a neuraxial technique has been carefully weighed, an INR &lt;1.5 can be acceptable in a selected patient.'],
 ['2C','It is recommended that the last dose be taken 3 days before the procedure for acenocoumarol, 5 days for warfarin or fluindione, and 7 days for phenprocoumon.'],
 ['1C','After the neuraxial procedure, time the VKA dose according to guidelines for postoperative VTE prophylaxis or therapeutic anticoagulation.'],
 ['1C','If the neuraxial catheter is still in place, give the next VKA dose only after the catheter has been removed.'],
 ['2C','While awaiting catheter removal, low-dose low-molecular-weight heparin (LMWH) can be used.']
])}
${gebelik(2,'VKA',1,7,true)}
${perifer(3,'VKA',1,7,true)}
${oner(4,'Direct oral anticoagulant',7,[
 ['1C','For low doses, wait at least 24 hours from the last intake to the neuraxial procedure for rivaroxaban and edoxaban, 36 hours for apixaban and 48 hours for dabigatran.'],
 ['1C','If CrCl is &lt;30 mL/min, there must be at least 30 hours between the last dose of low-dose rivaroxaban or edoxaban and the neuraxial procedure.'],
 ['1C','In a patient on a high-dose DOAC, at least 72 hours must pass from the last dose before the neuraxial procedure.'],
 ['2C','For patients taking high-dose dabigatran with CrCl &lt;50 mL/min or a high-dose direct Xa inhibitor with CrCl &lt;30 mL/min, a neuraxial procedure may be performed if the result of the appropriate drug-specific test is within the local laboratory’s normal range.'],
 ['1C','Give the low-dose DOAC after the neuraxial procedure according to guidelines for postoperative VTE prophylaxis or therapeutic anticoagulation.'],
 ['1C','Remove any indwelling neuraxial catheter before giving the next DOAC dose.'],
 ['2C','With the catheter in place, low-dose LMWH or low-dose unfractionated heparin (UFH) can be used in this interval.']
])}
${gebelik(5,'DOAC',4,7,false)}
${perifer(6,'DOAC',4,7)}
<p>The drug-free intervals were based on about two elimination half-lives for low doses and four to five for high doses. [[L05 s. 13]] The amount of drug remaining at the end of these periods can vary between individuals; in measurements made after stopping high-dose DOACs, advanced age, low weight and reduced clearance were associated with the residual level. [[L05 s. 13]] The 30 ng/mL threshold in the recommendations has not been confirmed by clinical studies to prevent bleeding. [[L05 s. 13]]</p></section>
<section class="wrap blk ders-sec" id="lt07-parenteral"><h2>Heparins and fondaparinux · R7–R15</h2>
<p>For subcutaneously administered drugs, ask about renal function as well as the daily dose, and for UFH also whether the last dose was given intravenously or subcutaneously. [[L05 s. 8]]</p>
<ul><li>For low-dose subcutaneous UFH, at least 4 hours are needed. For high doses a laboratory target is also sought, and the shortest recommended interval is 6 hours after intravenous and 12 hours after subcutaneous administration. [[L05 s. 8]]</li><li>For low-dose fondaparinux the shortest interval is 36 hours. If CrCl is below 50 mL/min, the interval is extended to 72 hours or the daily dose is reduced to 1.5 mg. [[L05 s. 8]]</li></ul>
${viz('heparin','LMWH · waiting time by dose and renal function')}
${oner(7,'Neuraxial procedure with LMWH',8,[
 ['1C','At least 12 hours must pass from low-dose LMWH administration to the neuraxial procedure.'],
 ['1C','If CrCl is &lt;30 mL/min, the low dose should be halved or the drug-free interval doubled, that is, to 24 hours.'],
 ['1C','If the daily dose is above 50 IU anti-Xa/kg, it is considered a high dose and the last administration must be at least 24 hours before the neuraxial procedure.'],
 ['1C','If CrCl is &lt;30 mL/min, the high dose should be halved or the drug-free interval doubled, that is, to 48 hours.'],
 ['1C','For the timing of low-dose LMWH after the procedure, follow the guidelines for postoperative VTE prophylaxis or therapeutic anticoagulation.'],
 ['2C','With a neuraxial catheter in place, postpone the next high dose until the catheter is removed; in the meantime low-dose LMWH can be used with the catheter in place.']
])}
${gebelik(8,'Subcutaneous LMWH',7,8,true,' (R8 states a comparable interval of 10–12 hours for delivery)')}
${perifer(9,'LMWH',7,8)}
${oner(10,'Unfractionated heparin',8,[
 ['1C','In a patient on low-dose subcutaneous UFH (≤200 IU/kg/day), leave at least 4 hours between the last administration and the neuraxial procedure.'],
 ['2C','In a patient on high-dose UFH (>200 IU/kg/day), the neuraxial procedure can be performed if anti-Xa activity, activated partial thromboplastin time (aPTT) or activated clotting time (ACT) has returned to the local normal range.'],
 ['2C','It is recommended that there be at least 6 hours between the last intravenous administration of high-dose UFH and the procedure, and at least 12 hours between the last subcutaneous administration and the procedure.'],
 ['1C','After the neuraxial procedure, time low-dose subcutaneous UFH according to the guideline for postoperative VTE prophylaxis or therapeutic anticoagulation.'],
 ['2C','In selected patients undergoing vascular surgery, after careful assessment of benefit and risk, a short interval of 1 hour between the procedure and the next heparin dose can be accepted.'],
 ['2C','With the catheter in place, high-dose UFH is postponed until the catheter is removed; in the meantime low-dose UFH or LMWH can be used.']
])}
${gebelik(11,'UFH',10,8,true)}
${perifer(12,'UFH',10,8)}
${oner(13,'Fondaparinux',8,[
 ['1C','For low-dose subcutaneous fondaparinux (≤2.5 mg/day), leave at least 36 hours between the last administration and the neuraxial procedure.'],
 ['1C','If CrCl is &lt;50 mL/min, there must be at least 72 hours between the last low dose and the procedure, or the daily dose must be reduced to 1.5 mg.'],
 ['1C','A neuraxial procedure is not recommended in a patient on high-dose subcutaneous fondaparinux (>2.5 mg/day).'],
 ['2C','An unavoidable procedure such as catheter removal can be performed when anti-Xa activity calibrated for fondaparinux has returned to the local laboratory’s normal range.'],
 ['2C','In this case, it is recommended that the last high subcutaneous dose have been given about 4 days before the procedure.'],
 ['1C','Time the low subcutaneous dose after the neuraxial procedure according to the guidelines for postoperative VTE prophylaxis or therapeutic anticoagulation.']
])}
${gebelik(14,'Fondaparinux',13,8,false)}
${perifer(15,'Fondaparinux',13,8)}
</section>
<section class="wrap blk ders-sec" id="lt07-trombosit"><h2>Antiplatelets and emergency combinations · R16–R21</h2>
<p>When stopping a P2Y12 inhibitor, identify the name of the drug; when restarting, establish whether the catheter has been removed and whether the dose to be given is a maintenance or a loading dose. [[L05 s. 9]]</p>
<ul><li>Before the procedure, ticagrelor is stopped for at least 5 days, clopidogrel for 5–7 days and prasugrel for 7 days. [[L05 s. 8]]</li><li>For combinations, the longest drug-free interval is used. If emergency antithrombotic therapy is needed while a catheter is in place, the timing of removal is assessed by the team. [[L05 s. 9]]</li></ul>
${viz('trombosit','P2Y12 inhibitors · first dose after catheter removal')}
${oner(16,'Aspirin',8,[
 ['1C','In a patient taking low-dose aspirin (&lt;200 mg), if a careful benefit–risk assessment is favourable, aspirin is not a contraindication to a neuraxial procedure.'],
 ['1C','In this patient, single-puncture spinal anaesthesia is preferred to epidural anaesthesia.'],
 ['1C','If high-dose aspirin (≥200 mg) is used, it is stopped for up to 7 days from the last dose to the neuraxial procedure, with a minimum of 3 days when the platelet count is normal.'],
 ['2C','High-dose aspirin may be restarted at least 6 hours after the neuraxial procedure.']
])}
${oner(17,'P2Y12 inhibitors',9,[
 ['1C','Whatever the dose, wait at least 5 days after the last intake before a neuraxial procedure for ticagrelor, 5–7 days for clopidogrel and 7 days for prasugrel.',8],
 ['2C','After the neuraxial procedure, clopidogrel 75 mg can be given without delay, prasugrel or ticagrelor after at least 24 hours, and clopidogrel 300 mg after at least 2 days.'],
 ['2C','If a neuraxial catheter is in place, the next P2Y12 inhibitor dose should be given only after the catheter has been removed.']
])}
${oner(18,'Antiplatelet therapy and peripheral block',9,[
 ['2C','Regardless of the dose of the drug, a superficial nerve block can be performed after a careful individual benefit–risk assessment.'],
 ['2C','For deep nerve blocks, the recommendations for neuraxial procedures should be followed whatever the dose of the antiplatelet used (R17).']
])}
${oner(19,'Multiple antithrombotics',9,[
 ['1C','Among the co-administered antithrombotics, find the one with the longest drug-free interval; plan the pre-procedure wait according to the time that drug requires.']
])}
${oner(20,'Emergency combination therapy with a catheter in place',9,[
 ['2C','If an antithrombotic combination must be given urgently while a neuraxial catheter is in place, multidisciplinary management, laboratory drug measurements and neurological monitoring after the neuraxial procedure are recommended.'],
 ['2C','After loading doses of aspirin and clopidogrel, immediate removal of the neuraxial catheter may be considered before clopidogrel takes full effect.'],
 ['2C','In combined antiplatelet and anticoagulant therapy, the catheter can be removed after the anticoagulant dose has been reduced or the antiplatelet drug has been replaced with a short-acting agent (tirofiban, eptifibatide, cangrelor).']
])}
${oner(21,'Parenteral therapy in a critically ill patient',9,[
 ['2C','If a parenteral direct thrombin inhibitor (argatroban, bivalirudin, desirudin), a prostaglandin (prostacyclin, epoprostenol) or a glycoprotein IIb/IIIa inhibitor (abciximab, eptifibatide, tirofiban) is urgently needed while a neuraxial or deep nerve catheter is in place, multidisciplinary management, drug measurements and neurological monitoring after the neuraxial procedure are recommended.'],
 ['2C','The catheter can be removed after the short-acting drug has been withheld for four to five half-lives; example intervals are 4 hours for argatroban and 1 hour for prostacyclin.']
])}
</section>
<section class="wrap blk ders-sec" id="lt07-olcum"><h2>When should laboratory measurements supplement the time since the last dose? · R22–R30</h2>
<p>When interpreting the time elapsed since the drug was stopped, consider together which agent was measured, the unit of measurement and whether elimination is impaired in the patient. [[L05 s. 9]]</p>
<ul><li>For a VKA, an INR within the local laboratory’s normal range is targeted; for high-dose UFH, an aPTT, anti-Xa activity or ACT at or below the local normal range. [[L05 s. 9]]</li><li>For high-dose LMWH or fondaparinux, the anti-Xa target is ≤0.1 IU/mL. For high-dose dabigatran, the target is a thrombin time at or below the local normal range, or a drug level below 30 ng/mL. [[L05 s. 9]]</li></ul>
${viz('olcum','High-dose direct Xa inhibitor · two tests, two units')}
${oner(22,'Bleeding risk score',9,[
 ['2C','A bleeding risk score does not change the time that must pass from the last drug intake to the procedure, or from the procedure to the next drug dose.']
])}
${oner(23,'Measuring VKA effect',9,[
 ['1C','However much time has passed since the VKA was stopped, the target before a neuraxial or deep nerve procedure is a normal INR (R1).']
])}
${oner(24,'Measuring high-dose UFH effect',9,[
 ['1C','Regardless of the time elapsed since the last high-dose UFH, for a neuraxial or deep nerve procedure the target is an aPTT, anti-Xa activity or ACT at or below the local laboratory’s normal range (R10).']
])}
${oner(25,'Anti-Xa for LMWH or fondaparinux',9,[
 ['2C','In a patient on high-dose LMWH or fondaparinux, an anti-Xa activity ≤0.1 IU/mL is targeted for a neuraxial or deep nerve procedure; the measurement can shorten or lengthen the interval after the last dose.'],
 ['2C','After either low- or high-dose LMWH, measuring residual anti-Xa activity may help guide the timing of the procedure in patients with CrCl &lt;30 mL/min, advanced age, frailty or very low body weight.']
])}
${oner(26,'Calibration for direct Xa inhibitors',9,[
 ['2C','For patients taking a high-dose direct Xa inhibitor, the target for a neuraxial or deep procedure is a drug-calibrated concentration &lt;30 ng/mL or an anti-Xa activity ≤0.1 IU/mL; the result can shorten or lengthen the drug-free interval.'],
 ['2C','In a patient with CrCl &lt;30 mL/min, measuring residual direct Xa inhibitor effect may be considered to determine the timing of a neuraxial or deep nerve procedure.']
])}
${oner(27,'Dabigatran and thrombin time',9,[
 ['2C','For patients taking high-dose dabigatran, the target for a neuraxial or deep procedure is a thrombin time at or below the local normal range, or a dabigatran concentration &lt;30 ng/mL; the result can shorten the wait.'],
 ['2C','If CrCl is &lt;50 mL/min, measuring residual dabigatran effect may be considered to determine the timing of a neuraxial or deep nerve procedure.']
])}
${oner(28,'Testing in low-dose anticoagulation',9,[
 ['2C','Routine laboratory testing is not recommended for a neuraxial, deep or superficial nerve procedure in a patient on a low-dose anticoagulant.'],
 ['2C','Drug levels may be measured if a condition such as renal impairment reduces anticoagulant elimination.']
])}
${oner(29,'Superficial procedure and high dose',9,[
 ['2C','Routine laboratory testing is not recommended for a superficial nerve procedure in a patient on a high-dose anticoagulant.'],
 ['2C','If a superficial block is to be performed while on a VKA, UFH or LMWH, the patient’s own therapeutic range or below is targeted for the drug-specific laboratory value.'],
 ['C','When the guideline was published, no therapeutic range in this sense had been defined for DOACs.']
])}
${oner(30,'Platelet function tests',9,[
 ['No recommendation could be made','The panel could not give a general recommendation on monitoring the effect of aspirin and P2Y12 inhibitors before a neuraxial, deep or superficial nerve procedure.'],
 ['2C','If a neuraxial or deep nerve procedure is planned, specific platelet function tests within the local normal range may be considered as a target.']
])}
<p>Thrombin time is highly sensitive to the residual effect of dabigatran; if the time of the last dose is unknown and no drug-calibrated test is available, a normal result is valuable for excluding a remaining effect. [[L05 s. 21]] For LMWH, however, the anti-Xa value above which bleeding risk clearly increases is unknown; the recommended target is meant to assess whether a detectable anticoagulant effect remains. [[L05 s. 21]]</p></section>
<section class="wrap blk ders-sec" id="lt07-acil"><h2>Reversal of anticoagulant effect in an emergency · R31–R34</h2>
<p>In the decision for an emergency procedure, whether the relevant antithrombotic effect has been completely reversed matters as much as the name of the antidote given. [[L05 s. 9]]</p>
<ul><li>For a VKA, PCC dosed according to the INR plus vitamin K 10 mg is used; for UFH, protamine, avoiding overdose. [[L05 s. 9]]</li><li>For direct Xa inhibitors, andexanet alfa, PCC or aPCC do not change the waiting time. No recommendation could be given for emergency reversal of LMWH, fondaparinux and P2Y12 inhibitors. [[L05 s. 9–10]]</li></ul>
${viz('acil','Emergency procedure · specific reversal of dabigatran')}
${oner(31,'Reversal of VKA effect',9,[
 ['2C','If the VKA effect has been completely reversed in an emergency with prothrombin complex concentrate (PCC) dosed according to the INR together with vitamin K 10 mg, a neuraxial or deep procedure is pharmacologically feasible after an individual benefit–risk assessment.']
])}
${oner(32,'Reversal of dabigatran and Xa inhibitors',9,[
 ['2C','After the anticoagulant effect of dabigatran has been completely reversed in an emergency with its specific antidote idarucizumab, a neuraxial or deep nerve procedure can be performed.'],
 ['2C','Use of non-specific haemostatic agents (PCC or activated PCC) does not change the time intervals required for dabigatran.'],
 ['2C','Administration of andexanet alfa does not change the time intervals required.'],
 ['2C','Administration of PCC or activated PCC likewise does not change the time intervals for direct Xa inhibitors.']
])}
${oner(33,'Reversal of heparins and fondaparinux',9,[
 ['2C','If the UFH effect has been completely reversed in an emergency with protamine sulphate or protamine chloride and excess protamine dosing has been avoided, a neuraxial or deep nerve procedure is pharmacologically feasible.'],
 ['No recommendation could be made','The panel could not give a recommendation on reversing the effect of LMWH or fondaparinux for an emergency neuraxial or deep nerve procedure.']
])}
${oner(34,'Reversal of antiplatelet effect',10,[
 ['1C','In a patient taking low-dose aspirin in the perioperative period, a neuraxial or deep nerve procedure is not contraindicated, and reversing the effect does not change the time intervals.'],
 ['1C','Emergencies such as acute coronary syndrome generally require an antiplatelet loading dose; under these conditions a neuraxial or deep nerve procedure should not be performed.'],
 ['No recommendation could be made','The panel could not give a recommendation on performing a procedure by reversing the effect of P2Y12 inhibitors.']
])}
<p>The guideline reminds us that protamine itself has anticoagulant properties. [[L05 s. 23]] In a patient on LMWH, protamine mainly neutralises the activity against thrombin (factor IIa), while the anti-Xa effect persists. Complete reversal, as expected with UFH, cannot be assumed for LMWH. [[L05 s. 23]]</p></section>
<section class="wrap blk ders-sec" id="lt07-izlem"><h2>Block technique, catheter and neurological monitoring · R35–R40</h2>
<p>Catheter removal is also a procedure that carries a bleeding risk; plan the timing of removal and identify who will assess the patient for new neurological signs afterwards. [[L05 s. 10]]</p>
<ul><li>Similar drug-free intervals apply to needle placement and catheter withdrawal. After a bloody tap, delaying the next dose is assessed by the team. [[L05 s. 10]]</li><li>Trained staff perform regular assessment for at least 24 hours after the procedure. High-risk patients need longer monitoring. [[L05 s. 10]]</li></ul>
${viz('izlem','Epidural haematoma · spinal cord compression and neurological monitoring')}
${oner(35,'Use of ultrasound',10,[
 ['1C','Because ultrasound reduces vascular puncture, it is recommended in a patient taking an anticoagulant or antiplatelet drug.'],
 ['1C','For patients taking a VKA, DOAC, LMWH, UFH, fondaparinux or a P2Y12 inhibitor, ultrasound guidance does not alter either interval for a superficial or deep peripheral block: from the last dose to the block or from the block to the next dose.'],
 ['1C','Perioperative low-dose aspirin (&lt;200 mg) is not a contraindication to a superficial or deep peripheral block, and use of ultrasound does not change the timing.']
])}
${oner(36,'Needle placement, catheter insertion and catheter removal',10,[
 ['1C','Similar drug intervals should be observed for needle entry alone, for catheter insertion with a needle and for catheter removal at neuraxial, deep or superficial block sites.']
])}
${oner(37,'Risk class of the peripheral block',10,[
 ['1C','Superficial nerve blocks can be performed while anticoagulant or antiplatelet therapy continues.'],
 ['1C','For deep nerve blocks, apply the drug-specific recommendations given for neuraxial procedures.']
])}
${oner(38,'Choice of technique and experience',10,[
 ['1C','When planning the procedure, assess the possible consequences of block-related local bleeding, and monitor after the procedure.'],
 ['1C','Choose the technique with the lowest bleeding risk. A practitioner experienced in ultrasound-guided blocks should perform the procedure.']
])}
${oner(39,'Bloody tap',10,[
 ['2C','Blood seen in the needle or catheter because of vascular puncture may necessitate delaying the next dose; the team should determine the duration according to the patient’s thrombotic risk, perioperative coagulopathy, adequacy of postoperative haemostasis and the pharmacological properties of the antithrombotic.']
])}
${oner(40,'Recognising spinal or epidural haematoma',10,[
 ['1C','In a patient receiving a perioperative anticoagulant or antiplatelet drug, the team should monitor for a new or progressive neurological deficit after a neuraxial or deep block. ' + kaynak(10) + ' New or increasing back pain, numbness or weakness in the legs, bowel or bladder dysfunction, and a duration or spread of motor or sensory block that cannot be explained by the local anaesthetic are warning signs.'],
 ['2C','Tell the patient, before and after surgery, to report these symptoms as early as possible; this information is especially important in day-case surgery.'],
 ['2C','Trained staff should perform regular assessment for at least 24 hours after the procedure, and should continue monitoring for longer in high-risk patients.'],
 ['1C','A neurological deficit suggesting spinal or epidural haematoma requires specialist neurological examination where available and/or immediate imaging. Magnetic resonance imaging (MRI) is the gold standard and the preferred modality.'],
 ['2C','If there is an indication for surgical decompression, the procedure should be performed within 6 hours for neurological recovery.']
])}
<p>Findings may begin a few hours after puncture or catheter removal, but may also appear days later. [[L05 s. 28]] Unilateral pain or isolated sensory or motor loss has also been reported. [[L05 s. 28]] In a patient receiving a continuous local anaesthetic infusion, unexpectedly progressive motor block should raise suspicion of haematoma. [[L05 s. 28]]</p>
<aside class="note"><h3>Difference from the book</h3><ul>
<li>Compare with <a href="#/dersler/klinik/22b">the rivaroxaban and apixaban timing in Clinical 22b</a>: the guideline keeps 72 hours for high doses, and for low doses gives 24 hours for rivaroxaban (30 hours if CrCl &lt;30 mL/min) and 36 hours for apixaban. [[L05 s. 7]]</li>
<li>A numerical target is added to <a href="#/dersler/klinik/22b">the anti-Xa assessment in Clinical 22b</a>: for a high-dose direct Xa inhibitor, a calibrated level &lt;30 ng/mL or an anti-Xa ≤0.1 IU/mL can be targeted. [[L05 s. 9]]</li>
<li>Match <a href="#/dersler/klinik/22b">the aspirin approach in Clinical 22b</a> to the daily dose: in R16, exactly 200 mg falls in the high-dose group; the last dose is taken at least 3 (with a normal platelet count) to 7 days before the procedure, and the next high dose is given at least 6 hours after the procedure. [[L05 s. 8]]</li>
<li>Looking at <a href="#/dersler/klinik/23b">the brachial plexus approaches in Clinical 23b</a> in terms of the consequence of bleeding, the infraclavicular block is in the deep group and the axillary block in the superficial group. [[L05 s. 4]] Use of ultrasound does not change the drug-free intervals that this distinction requires. [[L05 s. 10]]</li></ul></aside></section>
<section class="wrap blk ders-sec" id="lt07-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement independently.</p>
<div data-viz="mtf" data-q="lt07-1"></div><div data-viz="mtf" data-q="lt07-2"></div><div data-viz="mtf" data-q="lt07-3"></div></section>
<section class="wrap blk ders-sec" id="lt07-p2"><h2>Part II · SOE 3</h2><div class="card soe-soru"><h3>At what time can the catheter be removed?</h3><p>A patient with an epidural catheter has a CrCl of 25 mL/min. The patient received low-dose enoxaparin 12 hours ago without a dose reduction. You are asked to remove the catheter. Describe your decision and the monitoring afterwards.</p></div>
<ol class="iskelet"><li>Treat catheter removal like a new neuraxial procedure. [[L05 s. 10]]</li>
<li>Verify the LMWH dose, the time of the last administration and the clearance; if CrCl is &lt;30 mL/min and the dose has not been reduced, use the 24-hour drug-free interval for a low dose. [[L05 s. 8]]</li>
<li>In this case the standard 12 hours have elapsed, but the 24 hours required given this patient’s renal impairment have not. [[L05 s. 8]] An anti-Xa measurement may be considered to assess the residual effect. [[L05 s. 9]]</li>
<li>Time the next low dose according to the plan for postoperative prophylaxis or therapeutic anticoagulation; if the procedure was bloody, reassess haemostasis and thrombotic risk with the team. [[L05 s. 8]] [[L05 s. 10]]</li>
<li>Tell the patient which symptoms to report immediately; arrange monitoring by trained staff for at least 24 hours, or longer if the patient is at high risk. [[L05 s. 10]]</li>
<li>If new leg weakness develops, think of haematoma, request urgent MRI and, where possible, specialist neurological assessment; if indicated, decompression is needed within 6 hours. [[L05 s. 10]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Mark three points for the last dose, catheter removal and the next dose. Which interval can change depending on renal function, and which on a bloody tap? [[L05 s. 8]] [[L05 s. 10]]</div>
<h3>Possible follow-up questions</h3><ul><li>If the dose had been high and not reduced, how many hours would the drug-free interval be?</li><li>How would the approach change for a superficial nerve catheter?</li><li>Which diagnosis could be delayed by attributing progressive weakness to the local anaesthetic?</li></ul></section>
<section class="wrap blk ders-sec" id="lt07-ozet"><h2>Key recommendations to remember</h2><ul class="ozet">
<li>For a deep peripheral block, apply the neuraxial timing; for a superficial, compressible procedure, the usual drug schedule can often be continued. [[L05 s. 7]]</li>
<li>For low-dose DOACs, check the name of the drug; for high doses, check renal function in addition to the 72-hour interval. [[L05 s. 7]]</li>
<li>For LMWH, if CrCl is &lt;30 mL/min, halve the dose or double the interval. [[L05 s. 8]]</li>
<li>For combinations, use the longest interval; if emergency treatment is needed while a catheter is in place, make a team plan for the drug effect and neurological monitoring. [[L05 s. 9]]</li>
<li>Ultrasound reduces vascular puncture; when removing the catheter, also use the drug intervals observed for insertion. [[L05 s. 10]]</li>
<li>For a new or progressive deficit, request urgent imaging for haematoma; if indicated, ensure decompression within 6 hours. [[L05 s. 10]]</li></ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="07"></div><nav class="ders-gec"><a href="#/dersler/literatur/06">← ESAIC 2023: management of severe perioperative bleeding</a><a href="#/dersler/literatur/08">Next: ESAIC 2024: postoperative delirium →</a></nav></section>`
  };
})();
