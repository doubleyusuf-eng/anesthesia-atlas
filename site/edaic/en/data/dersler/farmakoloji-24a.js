/* Farmakoloji · Bölüm 24 · Ders 24a: Koagülasyon fizyolojisi ve antitrombositler (K3 s. 371–376, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far24a-1'] = {
  no: 1, kok: 'Classical and cell-based models of haemostasis', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 371–372]]',
  onermeler: [
    { t: 'According to the cell-based model of haemostasis, initiation and amplification are relatively normal in haemophilia, but propagation is impaired.', d: true, n: 'True. Because thrombin generation on the platelet surface is inadequate, the propagation phase is markedly impaired. [[K3 s. 372]]' },
    { t: 'Factor XII deficiency leaves in vitro clotting tests normal but increases the risk of severe bleeding in vivo.', d: false, n: 'False. The opposite is true: although factor XII deficiency makes in vitro tests abnormal, it does not increase the tendency to bleed in vivo. [[K3 s. 371]]' },
    { t: 'A venous thrombus consists mainly of a fibrin mesh trapping platelets and erythrocytes, whereas an arterial thrombus depends more on platelets.', d: true, n: 'True. The fibrin mesh plays a smaller role in an arterial thrombus. [[K3 s. 371]]' },
    { t: 'Prostacyclin (PGI₂) produced by damaged vascular endothelium stimulates platelet aggregation and so allows the thrombus to spread along the whole vessel.', d: false, n: 'False. PGI₂ is produced by the adjacent undamaged vascular endothelium, inhibits platelet aggregation and helps to keep the plug confined to the damaged area. [[K3 s. 371]]' },
    { t: 'In the classical coagulation model, the intrinsic pathway is triggered by collagen (factor XII) and the extrinsic pathway by tissue factor (factor VII). The pathways converge at factor X, where the final common pathway begins.', d: true, n: 'True. The FXII pathway started by collagen and the FVII pathway started by tissue factor converge at FX activation. [[K3 s. 371]]' },
  ],
};
VERI.sorular['far24a-2'] = {
  no: 2, kok: 'Aspirin, dipyridamole and P2Y₁₂ inhibitors', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 372–374]]',
  onermeler: [
    { t: 'For aspirin to irreversibly acetylate platelet cyclo-oxygenase and reduce TXA₂ production, a daily dose of at least 300 mg is required.', d: false, n: 'False. This antiplatelet effect can be achieved with 75 mg daily. [[K3 s. 372]]' },
    { t: 'At high doses dipyridamole inhibits platelet phosphodiesterase and so increases intraplatelet calcium.', d: false, n: 'False. Phosphodiesterase inhibition raises cAMP and lowers intraplatelet calcium. [[K3 s. 373]]' },
    { t: 'Because clopidogrel binds irreversibly to the P2Y₁₂ receptor, its antiplatelet effects last 7 days, and K3 recommends this interval between the last dose and a neuraxial block.', d: true, n: 'True. Because of the irreversible binding, the effect lasts 7 days. [[K3 s. 373]] The book gives this interval between the last dose and a neuraxial block. [[K3 s. 373]]' },
    { t: 'Prasugrel is strongly affected by CYP450 inhibitors, so it loses its efficacy when given together with omeprazole.', d: false, n: 'False. Prasugrel is not affected by CYP450 inhibitors and appears to be less affected by genetic polymorphism than clopidogrel; it is faster and more effective than clopidogrel but is associated with more serious bleeding. [[K3 s. 374]]' },
    { t: 'Ticagrelor is an allosteric ADP antagonist that binds the P2Y₁₂ receptor at a different site and is eliminated mainly in the bile.', d: true, n: 'True. Its bioavailability is 40%, and it is converted to active metabolites by CYP3A4; CYP3A4 inhibitors may increase its plasma level. [[K3 s. 374]]' },
  ],
};
VERI.sorular['far24a-3'] = {
  no: 3, kok: 'GP IIb/IIIa antagonists, dextran 70 and epoprostenol', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 374–375]]',
  onermeler: [
    { t: 'In addition to the final common pathway of platelet aggregation, GP IIb/IIIa receptor antagonists also completely block thrombin activation and platelet adhesion.', d: false, n: 'False. They block only the final common pathway of aggregation; they do not block adhesion, platelet secretion, inflammatory effects or thrombin activation. [[K3 s. 374]]' },
    { t: 'Despite a plasma half-life of 20 minutes, abciximab can remain bound in the circulation for up to 15 days; tirofiban is cleared 65% renally and 25% faecally.', d: true, n: 'True. Eptifibatide, in contrast, is a cyclic heptapeptide with a t½ of 200 minutes and 50% renal clearance; all three can rarely cause severe thrombocytopenia. [[K3 s. 374]]' },
    { t: 'Dextran 70 may interfere with blood cross-matching by causing red cells to form rouleaux.', d: true, n: 'True. Fluid overload, allergic reaction/anaphylaxis and, rarely, renal failure may also occur. [[K3 s. 375]]' },
    { t: 'Epoprostenol (PGI₂) is infused at the recommended rate of 2–12 ng/kg/min to facilitate haemofiltration in the extracorporeal circuit.', d: true, n: 'True. It stimulates adenylate cyclase, increasing cAMP and reducing intracellular Ca²⁺; it has vasodilator side effects (hypotension, tachycardia, flushing, headache). [[K3 s. 375]]' },
    { t: 'GP IIb/IIIa antagonists can be used in acute coronary events together with unfractionated heparin, as short-term intravenous therapy.', d: true, n: 'True. They are given intravenously for a short period alongside unfractionated heparin, with close monitoring of APTT and/or ACT. [[K3 s. 374]]' },
  ],
};

const A24A_NAV = [
  ['fizyoloji', 'Haemostasis Models'], ['cox-pde', 'Aspirin & Dipyridamole'],
  ['adp', 'P2Y₁₂ Inhibitors'], ['gp-diger', 'GP IIb/IIIa & Others'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/24a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 24 · Lesson 24a', baslik: 'Physiology of coagulation and antiplatelets',
  lede: 'This first lesson of the chapter on drugs affecting coagulation covers the classical and cell-based models of haemostasis and the antiplatelet agents acting via cyclo-oxygenase, phosphodiesterase, P2Y₁₂ and GP IIb/IIIa. [[K3 s. 371–375]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A24A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a24a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a24a-fizyoloji">
  <h2>Physiology of haemostasis: classical and cell-based models</h2>
  <p class="intro">To explain the complex events of haemostasis, the classical model and the cell-based model, which focuses on in vivo mechanisms, are used today. [[K3 s. 371–372]]</p>
  <div class="viz"><div class="viz-head"><h3>From vessel damage to the fibrin mesh</h3></div><div data-viz="a24a_hemostaz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. Compare the density of the mesh in the cell surface and haemophilia views. [[K3 s. 371–372]]</p></div>
  <ul class="ozet">
    <li><b>Classical model.</b> It has three components: platelets, the coagulation cascade (prevents bleeding through thrombus formation) and fibrinolysis (the main limiting mechanism). [[K3 s. 371]] When subendothelial connective tissue is exposed, <b>von Willebrand factor (vWF)</b> mediates platelet adhesion; platelet-derived <b>TXA₂</b> increases aggregation and vasoconstriction, whereas <b>prostacyclin (PGI₂)</b> produced by adjacent undamaged endothelium inhibits aggregation and so limits the plug. [[K3 s. 371]] The primary plug is stabilised by a fibrin mesh; the intrinsic pathway triggered by collagen (FXII) and the extrinsic pathway triggered by tissue factor (FVII) converge at <b>FX</b>, where the final common pathway begins. [[K3 s. 371]] A venous thrombus consists mainly of a fibrin mesh that traps erythrocytes and platelets, whereas an arterial thrombus is predominantly platelet-based. [[K3 s. 371]] Circulating inhibitors (the most potent being <b>antithrombin III</b>) limit clotting to the site of damage. [[K3 s. 371]] Tissue damage initiates fibrinolysis; <b>plasmin</b>, formed from plasminogen, breaks fibrin down into soluble products. [[K3 s. 371]]</li>
    <li><b>Cell-based model.</b> It was developed because the classical model cannot fully explain in vivo mechanisms (e.g. FXII deficiency does not increase the tendency to bleed in vivo despite abnormal in vitro tests; in FXI deficiency, bleeding correlates poorly with in vitro tests). [[K3 s. 371]] According to the model, cell surface receptors determine the interaction of cells with clotting factors and their role in the process. [[K3 s. 372]] The phases are: (1) <b>initiation</b> (contact of tissue factor-bearing cells with circulating factors after injury), (2) <b>amplification</b> (strengthening of the procoagulant signal with limited thrombin and coating of platelets with activated cofactors) and (3) <b>propagation</b> (factor activation on tissue factor-bearing cells and platelets, abundant thrombin and formation of fibrin from fibrinogen; fibrin consolidates the plug). [[K3 s. 372]] In haemophilia, initiation and amplification are relatively normal, but because thrombin generation on the platelet surface is inadequate, the <b>propagation phase</b> is markedly deficient. [[K3 s. 372]]</li>
    <li><b>Atlas note.</b> The book describes vWF as a part of factor VIII. vWF is a separate protein and carries factor VIII in the circulation.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a24a-cox-pde">
  <h2>Aspirin and dipyridamole</h2>
  <p class="intro">Aspirin irreversibly inhibits platelet COX and reduces TXA₂ production, whereas dipyridamole primarily reduces platelet adhesion by inhibiting adenosine uptake and phosphodiesterase activity. [[K3 s. 372–373]]</p>
  <ul><li>With aspirin, TXA₂ production can be reduced at a dose of 75 mg daily. [[K3 s. 372]]</li><li>The effect of dipyridamole on PDE is seen at high doses. [[K3 s. 373]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>Two enzyme targets inside the platelet</h3></div><div data-viz="a24a_cox_pde"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. The moving dots show TXA₂ release. [[K3 s. 372–373]]</p></div>
  <ul class="ozet">
    <li><b>Aspirin (cyclo-oxygenase inhibition).</b> It reduces the risk of progression of unstable angina to acute MI, mortality after acute MI and the risk of stroke in patients with TIA. [[K3 s. 372]] By irreversibly inhibiting platelet cyclo-oxygenase through acetylation it lowers TXA₂ production; this effect can be achieved with <b>75 mg</b> daily (kinetics and other effects are in Chapter 10). [[K3 s. 372]]</li>
    <li><b>Dipyridamole (phosphodiesterase inhibition).</b> It has been used alongside warfarin, with limited success, to prevent thrombus formation on prosthetic valves; there is some evidence that, combined with aspirin, it may reduce the risk of stroke further than aspirin alone. [[K3 s. 373]] By blocking adenosine uptake it inhibits adhesion to the damaged vessel wall and potentiates the effects of PGI₂, and at high doses it inhibits platelet phosphodiesterase, raising cAMP and lowering intraplatelet Ca²⁺. [[K3 s. 373]] Compared with aspirin it inhibits adhesion more than aggregation; it is a potent coronary artery vasodilator and can be used with <b>thallium-201</b> in myocardial imaging. [[K3 s. 373]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a24a-adp">
  <h2>P2Y₁₂ (ADP) inhibitors: clopidogrel, prasugrel and ticagrelor</h2>
  <p class="intro">Blocking the ADP receptor P2Y₁₂ on the platelet surface prevents the GP IIb/IIIa receptor from switching to its active form. [[K3 s. 373–374]]</p>
  <table class="tbl"><thead><tr><th>Drug</th><th>Distinguishing feature</th></tr></thead><tbody><tr><td>Clopidogrel</td><td>Prodrug. Oral loading 300 mg, maintenance 75 mg. [[K3 s. 373]]</td></tr><tr><td>Prasugrel</td><td>Prodrug. It has a faster onset of action than clopidogrel. [[K3 s. 374]]</td></tr><tr><td>Ticagrelor</td><td>Allosteric antagonist. Bioavailability is 40%. [[K3 s. 374]]</td></tr></tbody></table>
  <div class="viz"><div class="viz-head"><h3>How does ADP signalling activate GP IIb/IIIa?</h3></div><div data-viz="a24a_adp"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. The drug choices show binding on the receptor and the transmission of the signal. [[K3 s. 373–374]]</p></div>
  <ul class="ozet">
    <li><b>Clopidogrel.</b> It is used to prevent atherothrombotic events in peripheral vascular disease; with aspirin it is used in the treatment of STEMI and NSTEMI and to prevent coronary stent failure. [[K3 s. 373]] The active metabolite of this <b>prodrug</b> binds irreversibly to the P2Y₁₂ receptor through a disulphide bond, preventing GP IIb/IIIa activation and the resulting platelet activation and cross-linking. [[K3 s. 373]] A 300 mg oral loading dose is followed by 75 mg maintenance; the effect is seen within 2 hours and lasts <b>7 days</b> (the interval recommended in K3 between the last dose and a neuraxial block). [[K3 s. 373]] Most of it is inactivated by esterases; the small remaining fraction is activated by two-step hepatic CYP450 oxidation (mainly <b>CYP3A4, CYP3A5</b> and also <b>CYP2C19</b>). [[K3 s. 373–374]] CYP2C19 variants can increase or decrease the amount of active metabolite; <b>omeprazole</b>, frequently co-prescribed, inhibits CYP2C19 and reduces the formation of clopidogrel’s active metabolite. [[K3 s. 374]]</li>
    <li><b>Prasugrel and Ticagrelor.</b> <b>Prasugrel</b> is also a prodrug but is licensed only for percutaneous coronary intervention (PCI) in acute coronary syndrome (ACS) and can be continued with aspirin for 12 months; it is faster and more effective than clopidogrel but associated with more serious bleeding episodes, appears to be less affected by CYP450 polymorphism and is not affected by CYP450 inhibitors. [[K3 s. 374]] <b>Ticagrelor</b> is given with aspirin in ACS; it is an <b>allosteric antagonist</b> that binds at a site distinct from the ADP-binding site. [[K3 s. 374]] Its bioavailability is 40%; CYP3A4 forms active metabolites, and elimination is mainly in the bile. [[K3 s. 374]] CYP3A4 substrates and inhibitors may increase ticagrelor levels. [[K3 s. 374]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a24a-gp-diger">
  <h2>GP IIb/IIIa antagonists, dextran 70 and epoprostenol</h2>
  <p class="intro">Intravenous GP IIb/IIIa blockers used in acute coronary events and agents for the microcirculation/extracorporeal circuit act at different steps. [[K3 s. 374–375]]</p>
  <table class="tbl"><thead><tr><th>Agent</th><th>Site of action</th></tr></thead><tbody><tr><td>GP IIb/IIIa antagonists</td><td>Final common pathway of aggregation. [[K3 s. 374]]</td></tr><tr><td>Dextran 70</td><td>Possible effect on platelet stickiness and vWF. [[K3 s. 375]]</td></tr><tr><td>Epoprostenol</td><td>Rise in cAMP and fall in intracellular Ca²⁺ through adenylate cyclase stimulation. [[K3 s. 375]]</td></tr></tbody></table>
  <div class="viz"><div class="viz-head"><h3>Adhesion to the wall and binding of platelets to one another</h3></div><div data-viz="a24a_gp"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. Follow the bond between two platelets when the receptor is blocked. [[K3 s. 374–375]]</p></div>
  <ul class="ozet">
    <li><b>GP IIb/IIIa antagonists.</b> They block the final common pathway of platelet aggregation; they do not block adhesion, secretion, inflammatory effects or thrombin activation. [[K3 s. 374]] In acute coronary events they are given intravenously for a short period during unfractionated heparin (UFH) therapy, with close monitoring of activated partial thromboplastin time (APTT) and/or activated clotting time (ACT), and may rarely cause severe thrombocytopenia. [[K3 s. 374]] <b>Abciximab:</b> a high-affinity monoclonal antibody (plasma t½ 20 min, but it remains bound in the circulation for up to 15 days with residual activity). [[K3 s. 374]] <b>Eptifibatide:</b> a cyclic heptapeptide with lower affinity than abciximab (t½ 200 min, 50% renal clearance). [[K3 s. 374]] <b>Tirofiban:</b> intermediate affinity (65% renal, 25% faecal). [[K3 s. 374]]</li>
    <li><b>Dextran 70 and Epoprostenol (PGI₂).</b> <i>Leuconostoc mesenteroides</i> ferments sucrose to produce <b>dextran 70</b>, which consists of glucose chains. [[K3 s. 375]] It is used for perioperative venous thromboprophylaxis and to expand plasma volume. [[K3 s. 375]] Reduced platelet stickiness and vWF function may explain its anticoagulant effect. [[K3 s. 375]] It reduces erythrocyte aggregation and coats erythrocytes and endothelium with a protective layer; dilution of factors and volume expansion improve microcirculatory flow. [[K3 s. 375]] Fluid overload, allergy, anaphylaxis and, rarely, renal failure may occur; rouleaux formation may interfere with cross-matching. [[K3 s. 375]]</li>
    <li><b>Epoprostenol</b>, a natural prostaglandin, is given by continuous infusion into the circuit to facilitate haemofiltration (2–12 ng/kg/min). [[K3 s. 375]] It stimulates adenylate cyclase; the rise in cAMP and fall in intracellular Ca²⁺ reduce platelet adhesion and aggregation. [[K3 s. 375]] It may have a fibrinolytic effect; vasodilatation may cause hypotension, tachycardia, facial flushing and headache. [[K3 s. 375]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a24a-p1">
  <h2>Part I · Multiple true–false</h2><p>Judge each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far24a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a24a-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Neuraxial block is planned in a patient who recently had a coronary stent placed and is taking dual antiplatelet therapy (aspirin 75 mg + clopidogrel) together with omeprazole. Explain the mechanisms of aspirin and clopidogrel, the omeprazole interaction, the differences between prasugrel and ticagrelor, and the timing of the neuraxial block.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Aspirin at 75 mg daily irreversibly acetylates platelet COX and reduces TXA₂ production. [[K3 s. 372]]</li>
    <li>Clopidogrel is a prodrug (the small fraction not inactivated by esterases is activated by CYP3A4/3A5 and CYP2C19) and its active metabolite binds irreversibly to P2Y₁₂ through a disulphide bond, preventing GP IIb/IIIa activation; the effect is seen within 2 hours and lasts 7 days (K3 recommends 7 days between the last dose and a neuraxial block). [[K3 s. 373–374]]</li>
    <li>Omeprazole inhibits CYP2C19 and reduces conversion of clopidogrel to its active form (CYP2C19 variants also cause variable response). [[K3 s. 374]]</li>
    <li>Prasugrel is also a prodrug (PCI in ACS, can be continued with aspirin for 12 months), faster/more effective but associated with more serious bleeding and not affected by CYP450 inhibitors; ticagrelor is an allosteric P2Y₁₂ antagonist (40% bioavailability, active metabolite formed by CYP3A4, biliary elimination). [[K3 s. 374]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> On a single platelet diagram, show the targets COX-1 (aspirin), P2Y₁₂ (clopidogrel, prasugrel, ticagrelor), PDE inhibition (high-dose dipyridamole), adenylate cyclase stimulation (epoprostenol) and GP IIb/IIIa (abciximab, eptifibatide, tirofiban); add the possible effect of dextran 70 on platelet stickiness and vWF. [[K3 s. 372–375]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Which phase of the cell-based model is deficient in haemophilia? What is the difference between the plasma t½ of abciximab and its duration of binding in the circulation? [[K3 s. 372]] [[K3 s. 374]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a24a-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>The classical model consists of platelets (vWF/TXA₂ vs endothelial PGI₂), the intrinsic/extrinsic cascade and AT-III/fibrinolysis; the cell-based model consists of initiation, amplification and propagation (deficient in haemophilia) phases. [[K3 s. 371–372]]</li>
    <li>Aspirin irreversibly acetylates COX at 75 mg daily; dipyridamole inhibits adhesion more than aggregation and, as a coronary vasodilator, can be used with thallium-201 in myocardial imaging. [[K3 s. 372–373]]</li>
    <li>Clopidogrel 300/75 mg is a prodrug (7-day duration of action and waiting interval before neuraxial block; omeprazole reduces conversion via CYP2C19); prasugrel is not affected by CYP450 inhibitors, ticagrelor is an allosteric P2Y₁₂ antagonist. [[K3 s. 373–374]]</li>
    <li>GP IIb/IIIa blockers interrupt only the final common pathway of aggregation (abciximab plasma t½ 20 min / bound up to 15 days, eptifibatide plasma t½ 200 min / 50% renal, tirofiban 65% renal / 25% faecal). [[K3 s. 374]]</li>
    <li>Dextran 70 may interfere with cross-matching through rouleaux formation; epoprostenol is given at 2–12 ng/kg/min in haemofiltration. [[K3 s. 375]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="24a"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/23d">← 23d · Resistance, antivirals and antifungals</a><a href="#/dersler/farmakoloji/24b">Next: 24b · Heparins, protamine and warfarin →</a></nav>
</section>`,
};
