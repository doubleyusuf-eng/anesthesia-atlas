/* Farmakoloji · Bölüm 24 · Ders 24b: Heparinler, protamin ve varfarin (K3 s. 376–380, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far24b-1'] = {
  no: 1, kok: 'Unfractionated heparin (UFH) and LMWH', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 376–378]]',
  onermeler: [
    { t: 'Non-immune heparin-induced thrombocytopenia (type I) appears 4–14 days after administration and carries a high mortality from pulmonary embolism.', d: false, n: 'False. This picture is immune-mediated type II HIT (PF4–IgG complex; half of patients develop serious thrombosis and 20% develop arterial thrombosis); type I develops in the first 4 days and resolves without stopping heparin. [[K3 s. 377]]' },
    { t: 'Unfractionated heparin increases the rate of inactive complex formation between antithrombin III and thrombin a thousand-fold and does not cross the BBB or the placenta.', d: true, n: 'True. At low concentrations it inhibits FXa, and as concentration rises it inhibits FIXa, FXIa and FXIIa; its clearance falls in hypothermia (e.g. CPB). [[K3 s. 376–377]]' },
    { t: 'Heparin-related hyperkalaemia is seen only with unfractionated heparin; it has not been reported with LMWHs.', d: false, n: 'False. Heparin, including the LMWHs, can cause hyperkalaemia, possibly through inhibition of aldosterone secretion; patients with diabetes mellitus and chronic renal failure are particularly predisposed, and the risk rises with duration of treatment. [[K3 s. 377]]' },
    { t: 'LMWHs are more effective than UFH at promoting formation of the AT-III–thrombin complex, and their effects are completely reversed by protamine.', d: false, n: 'False. LMWHs are more effective at FXa inhibition and less effective at promoting formation of the AT-III–thrombin complex; protamine does not fully reverse their effects. [[K3 s. 378]]' },
    { t: 'Because LMWHs do not change the APTT, anti-Xa activity is measured for monitoring in specialised laboratories.', d: true, n: 'True. UFH, in contrast, is monitored with the APTT (normal ~28–35 seconds), which assesses factors VIII, IX, XI and XII and the common pathway. [[K3 s. 378]]' },
  ],
};
VERI.sorular['far24b-2'] = {
  no: 2, kok: 'Mechanism of action and interactions of protamine and warfarin', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 378–380]]',
  onermeler: [
    { t: 'Rapid intravenous injection of protamine can cause hypotension due to histamine release and pulmonary hypertension due to complement activation and thromboxane release.', d: true, n: 'True. In addition, the risk of allergic reaction may be increased in patients with fish allergy and in those who have received protamine-containing insulin; 1 mg IV protamine reverses 100 i.u. of heparin. [[K3 s. 378]]' },
    { t: 'Because warfarin directly breaks down factors II, VII, IX and X already in the circulation, it shows its full anticoagulant effect within 2 hours.', d: false, n: 'False. Circulating factors are unaffected; because synthesis of vitamin K-dependent factors in the liver is inhibited, the full effect may take up to 72 hours to develop. [[K3 s. 379]]' },
    { t: 'Rifampicin and carbamazepine induce hepatic enzymes and antagonise the anticoagulant effect of warfarin, whereas erythromycin, metronidazole and cimetidine potentiate it.', d: true, n: 'True. NSAIDs, heparin and colestyramine also potentiate the effect of warfarin. [[K3 s. 379]]' },
    { t: 'To reverse the effect of warfarin rapidly, 10 mg of vitamin K is given; FFP, in contrast, acts much more slowly.', d: false, n: 'False. It is fresh frozen plasma (FFP) that rapidly reverses the effects of warfarin; 1 mg of vitamin K reverses them more slowly, while 10 mg of vitamin K prevents anticoagulation for several days. [[K3 s. 379–380]]' },
    { t: 'When given in excess, protamine can itself show some anticoagulant effect.', d: true, n: 'True. It is a basic protein prepared from fish sperm and, through its positive charge, binds heparin to form an inactive complex that is cleared by the RES. [[K3 s. 378]]' },
  ],
};
VERI.sorular['far24b-3'] = {
  no: 3, kok: 'Warfarin kinetics, pharmacogenetics and INR monitoring', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 379–380]]',
  onermeler: [
    { t: 'Mutations that reduce VKORC1 activity increase bleeding risk, as does reduced activity of CYP2C9, the enzyme that metabolises the more potent S-warfarin.', d: true, n: 'True. Bleeding due to abnormal genetic polymorphisms is most evident when a loading dose is used at the start of treatment. [[K3 s. 380]]' },
    { t: 'Spinal and epidural anaesthesia are contraindicated in patients anticoagulated with warfarin; treatment is monitored using a target INR of 2.0–4.5.', d: true, n: 'True. Depending on the clinical situation, the aim is to prolong the PT to achieve an INR of 2.0–4.5. [[K3 s. 380]]' },
    { t: 'The prothrombin time (PT) measures only factors VIII, IX, XI and XII of the intrinsic system and is normally 28–35 seconds.', d: false, n: 'False. The APTT assesses the intrinsic pathway (28–35 s). The PT assesses factor VII of the extrinsic pathway and the common pathway (tissue thromboplastin + Ca²⁺ added to citrated plasma; normal 10–14 s). [[K3 s. 378, 380]]' },
    { t: 'Warfarin is poorly absorbed from the gut and is less than 10% bound to plasma proteins.', d: false, n: 'False. It is completely absorbed from the gut and more than 95% bound to plasma proteins. [[K3 s. 380]]' },
    { t: 'Warfarin is teratogenic in the first trimester; in the third trimester it crosses the placenta and may cause fetal bleeding.', d: true, n: 'True. Teratogenicity is commoner and more severe in the first trimester. [[K3 s. 379]]' },
  ],
};

const A24B_NAV = [
  ['ufh', 'UFH'], ['lmwh', 'LMWH & monitoring'],
  ['protamin', 'Protamine'], ['varfarin', 'Warfarin & INR'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/24b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 24 · Lesson 24b', baslik: 'Heparins, protamine and warfarin',
  lede: 'After the antiplatelet drugs (<a href="#/dersler/farmakoloji/24a">24a</a>), parenteral unfractionated and low molecular weight heparins, the antidote protamine and the oral vitamin K antagonist warfarin are covered. [[K3 s. 376–380]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A24B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a24b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a24b-ufh">
  <h2>Unfractionated heparin (UFH)</h2>
  <p class="intro">Heparin is an anionic mucopolysaccharide organic acid with many sulphate residues and a variable molecular weight (5000–25,000 Da), found naturally in the liver and in mast cell granules. [[K3 s. 376]]</p>
  <div class="viz"><div class="viz-head"><h3>How does heparin bring antithrombin and thrombin together?</h3></div><div data-viz="a24b_ufh"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic view of the thrombin inhibition in Figure 24.2. [[K3 s. 376–377]]</p></div>
  <ul class="ozet">
    <li><b>Uses and mechanism of action.</b> It is used by continuous IV infusion in DVT, PE, unstable angina and critical peripheral arterial occlusion, in the priming fluid of extracorporeal circuits, and to a limited extent in DIC; for perioperative/critical-care VTE prophylaxis, LMWH has largely replaced SC UFH except in renal failure. It increases the rate at which antithrombin III and thrombin form an inactive complex <b>1000-fold</b>: at low concentration it inhibits factor Xa, and as the concentration rises it inhibits factors IXa, XIa and XIIa; at high concentration it inhibits platelet aggregation and, through the release of lipoprotein lipase from tissues, lowers plasma triglyceride levels and thereby reduces plasma turbidity. [[K3 s. 376]]</li>
    <li><b>Kinetics and adverse effects.</b> Because of variable potency it is supplied in <b>units/mL</b> rather than mg/mL; it is ineffective orally (SC/IV), has low lipid solubility and does not cross the BBB or placenta; owing to its negative charge it is highly bound in plasma to AT-III, albumin, proteases and fibrinogen, is broken down by hepatic heparinase and excreted in urine, and its clearance falls in hypothermia (e.g. CPB); its effects are reversed by protamine. The commonest adverse effect is bleeding from relative overdose. <b>HIT type I</b> (non-immune) appears in the first 4 days, is rarely significant and resolves without stopping heparin; <b>HIT type II</b> (immune-mediated, <b>4–14 days</b> after IV/SC UFH or LMWH) causes aggregation via the PF4–IgG complex (half develop serious thrombosis with high mortality from PE; 20% develop arterial thrombosis with stroke/limb ischaemia). A rapid large IV dose may cause hypotension; osteoporosis due to binding to the bone mineral complex and alopecia have been reported; both UFH and LMWH can cause <b>hyperkalaemia</b>, possibly through inhibition of aldosterone secretion (patients with diabetes mellitus or chronic renal failure are predisposed, and the risk rises with treatment duration). [[K3 s. 377]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a24b-lmwh">
  <h2>Low molecular weight heparins (LMWH) and heparin monitoring</h2>
  <p class="intro">Enoxaparin, dalteparin and tinzaparin have molecular weights of 2000–8000 Da and are obtained by chemical or enzymatic depolymerisation of heparin and have been shown to be superior to UFH in reducing fatal PE in major orthopaedic surgery. [[K3 s. 377]]</p>
  <div class="viz"><div class="viz-head"><h3>Chain length and target selectivity</h3></div><div data-viz="a24b_lmwh"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Chain length and the difference in binding are schematic. [[K3 s. 377–378]]</p></div>
  <ul class="ozet">
    <li><b>Advantages and difference in action.</b> Compared with UFH, LMWHs have five advantages: a long t½ allowing <b>once-daily dosing</b>, low affinity for vWF, little effect on platelets, a low risk of HIT and reduced need for monitoring. They are more effective at inhibiting factor Xa and less effective at promoting formation of the AT-III–thrombin complex; <b>protamine</b> is not fully effective at reversing the effect of LMWH. [[K3 s. 377–378]]</li>
    <li><b>Monitoring: APTT and anti-Xa.</b> UFH is monitored with the <b>APTT</b>, which assesses the intrinsic system (VIII, IX, XI, XII) and the common pathway (phospholipid, a surface activator [e.g. kaolin] and Ca²⁺ added to citrated blood; normal ~28–35 s). Because LMWH mainly inhibits FXa, the APTT does not change; if necessary, <b>anti-Xa activity</b> is measured in specialised laboratories. [[K3 s. 378]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a24b-protamin">
  <h2>Protamine</h2>
  <p class="intro">Protamine is a basic protein prepared from fish sperm; through its positive charge it binds heparin to form an inactive complex that is cleared by the RES (it is also present in some insulins). [[K3 s. 378]]</p>
  <div class="viz"><div class="viz-head"><h3>How does protamine neutralise heparin?</h3></div><div data-viz="a24b_protamin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic binding. 1 mg of intravenous protamine reverses the effect of 100 i.u. of heparin. [[K3 s. 378]]</p></div>
  <ul class="ozet">
    <li><b>Dose and adverse effects.</b> <b>1 mg</b> of IV protamine reverses <b>100 i.u.</b> of heparin; given in excess, it itself has some anticoagulant effect. Rapid IV administration may cause hypotension through histamine release, <b>pulmonary hypertension</b> through complement activation and thromboxane release, dyspnoea, bradycardia and flushing. The risk of allergic reaction may be increased in those who have previously received protamine-containing insulin and in patients with fish allergy. [[K3 s. 378]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a24b-varfarin">
  <h2>Warfarin</h2>
  <p class="intro">The coumarin derivative warfarin is used for prophylaxis of systemic thromboembolism in patients with atrial fibrillation, rheumatic valve disease or prosthetic heart valves, and for prophylaxis/treatment of DVT and PE. New oral anticoagulants were developed to treat patients who cannot tolerate warfarin and to avoid the need for monitoring through predictable kinetics. [[K3 s. 378–379]]</p>
  <div class="viz"><div class="viz-head"><h3>Where does warfarin interrupt the vitamin K cycle?</h3></div><div data-viz="a24b_varfarin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic view of the oxidation and recycling steps in Figure 24.3. [[K3 s. 379–380]]</p></div>
  <ul class="ozet">
    <li><b>Mechanism of action, kinetics and pharmacogenetics.</b> By preventing the return of vitamin K to its reduced form, it inhibits the γ-carboxylation (synthesis) in the liver of the precursors of the vitamin K-dependent factors <b>II, VII, IX and X</b>. Because circulating factors are unaffected, the full effect takes <b>up to 72 hours</b>. It is completely absorbed from the gut, &gt;95% protein bound, and is metabolised entirely in the liver by oxidation/reduction and excreted in the urine as conjugates. Mutations that reduce the activity of the enzyme encoded by <b>VKORC1</b>, which encodes the vitamin K epoxide reductase subunit, increase susceptibility to bleeding; reduced activity of <b>CYP2C9</b>, the main metabolic pathway of the more potent S-warfarin, also markedly increases the effect (bleeding is commonest with the initial loading dose). [[K3 s. 379–380]]</li>
    <li><b>Adverse effects, interactions and monitoring.</b> In addition to bleeding, its <b>teratogenicity</b> is commoner and more severe in the first trimester, and in the third trimester it crosses the placenta and may cause fetal bleeding; <b>spinal and epidural anaesthesia are contraindicated</b> in patients taking warfarin. Its effect is potentiated by drugs that impair coagulation (NSAIDs, heparin), by competition for plasma binding (NSAIDs), by metabolic inhibition (cimetidine, alcohol, allopurinol, erythromycin, ciprofloxacin, metronidazole, TCAs) and by colestyramine, which impairs absorption of fat-soluble vitamins; it is antagonised by barbiturates, rifampicin and carbamazepine (enzyme induction). Its effect is reversed rapidly with <b>FFP</b> and slowly with <b>1 mg of vitamin K</b>; <b>10 mg of vitamin K</b> prevents anticoagulation for several days. The <b>PT</b> assesses factor VII of the extrinsic pathway and the common pathway (tissue thromboplastin and Ca²⁺ are added to citrated plasma; normal 10–14 s). The <b>INR</b> is calculated from the PT, and the target range is <b>2.0–4.5</b>. [[K3 s. 379–380]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book gives the INR only as the ratio of the patient's PT to the control PT; the technical definition is <code>INR = (PT / MNPT)<sup>ISI</sup></code> (MNPT is the mean normal PT with the same method, and ISI is the international sensitivity index).</div>
</section>

<section class="wrap blk ders-sec" id="a24b-p1">
  <h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far24b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a24b-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>UFH is being used for anticoagulation during cardiopulmonary bypass and neutralisation with protamine is planned afterwards; on the ward, another patient's INR rises after warfarin is started. Explain UFH clearance/monitoring and the risks of protamine, the types of HIT, and why warfarin has a delayed onset of action.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>UFH accelerates formation of the AT-III–thrombin complex 1000-fold. Its clearance falls in hypothermia during CPB, and it is monitored with the APTT (normal 28–35 s), which assesses the intrinsic and common pathways (with LMWH the APTT does not change; anti-Xa is measured). [[K3 s. 376–378]]</li>
    <li>HIT type I appears in the first 4 days, is non-immune and resolves without stopping heparin, whereas HIT type II (4–14 days, UFH and LMWH) causes serious thrombosis in half of patients via PF4–IgG (mortality mainly from PE) and arterial thrombosis in 20%. [[K3 s. 377]]</li>
    <li>1 mg IV protamine neutralises 100 i.u. UFH; rapid IV administration can cause histamine-mediated hypotension and complement/TXA₂-mediated pulmonary hypertension. Patients with fish allergy or previous exposure to protamine-containing insulin may be at increased risk of an allergic reaction. Excess protamine has an anticoagulant effect. [[K3 s. 378]]</li>
    <li>Warfarin inhibits hepatic γ-carboxylation/synthesis of the vitamin K-dependent factors II, VII, IX and X and does not affect circulating factors, so the full effect takes up to 72 hours; VKORC1/CYP2C9 polymorphisms increase bleeding on loading. [[K3 s. 379–380]]</li>
    <li>Warfarin is reversed rapidly with FFP and more slowly with 1 mg of vitamin K (10 mg prevents anticoagulation for several days); spinal/epidural anaesthesia is contraindicated and the target INR is 2.0–4.5. [[K3 s. 379–380]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Mark the sites of action of UFH (IIa + Xa; APTT), LMWH (predominantly Xa; anti-Xa) and warfarin (II, VII, IX, X vit. K epoxide reductase cycle; PT/INR) on the coagulation diagram. [[K3 s. 376–380]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> In which patient groups is heparin more likely to cause hyperkalaemia? Can protamine fully reverse LMWH? [[K3 s. 377–378]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a24b-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>UFH accelerates formation of the AT-III–thrombin complex 1000-fold (APTT 28–35 s), does not cross the BBB/placenta, and its clearance falls in CPB hypothermia; HIT type II (4–14 days, PF4–IgG) causes severe thrombosis. [[K3 s. 376–377]]</li>
    <li>LMWH (2000–8000 Da) is more effective at inhibiting FXa, is given once daily and has a low risk of HIT (anti-Xa monitoring); protamine does not fully reverse its effect. [[K3 s. 377–378]]</li>
    <li>1 mg IV protamine binds 100 i.u. UFH; rapid IV administration may cause hypotension and, via complement/TXA₂, pulmonary hypertension. [[K3 s. 378]]</li>
    <li>Warfarin inhibits synthesis of II, VII, IX and X, with full effect taking up to 72 hours (VKORC1/CYP2C9 variants ↑ bleeding; spinal/epidural contraindicated). [[K3 s. 379–380]]</li>
    <li>Warfarin is reversed rapidly with FFP and slowly with 1 mg of vitamin K (10 mg prevents anticoagulation for days); the target INR is 2.0–4.5. [[K3 s. 379–380]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="24b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/24a">← 24a · Physiology of coagulation and antiplatelet drugs</a><a href="#/dersler/farmakoloji/24c">Next: 24c · Direct oral anticoagulants and reversal of their effects →</a></nav>
</section>`,
};
