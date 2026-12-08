VERI.sorular = VERI.sorular || {};
/* Bölüm 72: özgün anlatım ve atlas için hazırlanmış sınav soruları. */
VERI.sorular['fiz72-1'] = {
  no: 1, kok: 'For the endothelium and the platelet plug:', kagit: 'Paper A · Physiology', kaynak: '[[K1 s. 341–344]]',
  onermeler: [
    {t: 'ADPase secreted by the endothelium limits platelet activation.', d: true, n: 'ADPase breaks down the ADP needed for activation. [[K1 s. 341]]'},
    {t: 'von Willebrand factor accelerates the breakdown of circulating factor VIII.', d: false, n: 'vWF binds factor VIII and protects it from degradation. [[K1 s. 342]]'},
    {t: 'On activated platelets, Gp IIb/IIIa takes part in fibrinogen-mediated aggregation.', d: true, n: 'Fibrinogen and vWF link platelets together through this receptor. [[K1 s. 342–343]]'},
    {t: 'When aspirin is stopped, existing platelets synthesise new COX within a few hours.', d: false, n: 'An anucleate platelet cannot make new COX; irreversible inhibition lasts for its lifespan of about 7 days. Endothelial cells can synthesise new COX within hours. [[K1 s. 343–344]]'},
    {t: 'Dipyridamole reduces ADP release by raising platelet cAMP.', d: true, n: 'Phosphodiesterase inhibition reduces cAMP breakdown; ADP release, aggregation and thromboxane synthesis are suppressed. [[K1 s. 344]]'}
  ]
};
VERI.sorular['fiz72-2'] = {
  no: 2, kok: 'For coagulation and laboratory tests:', kagit: 'Paper A · Physiology', kaynak: '[[K1 s. 344–347]]',
  onermeler: [
    {t: 'The first factor activated in the classical extrinsic pathway is XII.', d: false, n: 'TF–VIIa initiates the extrinsic pathway. Factor XII belongs to the intrinsic pathway, which starts with surface contact. [[K1 s. 344]]'},
    {t: 'Factor XIIIa forms covalent cross-links between fibrin strands.', d: true, n: 'Once activated by thrombin, factor XIII stabilises the fibrin mesh. [[K1 s. 345]]'},
    {t: 'The propagation phase of the cell-based model takes place on the activated platelet surface.', d: true, n: 'Abundant thrombin is produced on this surface, where active factors and cofactors come together. [[K1 s. 346]]'},
    {t: 'To measure thrombin time, tissue factor is added to plasma.', d: false, n: 'Thrombin is added to measure TT. Tissue factor is added to measure PT. [[K1 s. 346–347]]'},
    {t: 'Activated protein C, together with protein S, activates factors Va and VIIIa.', d: false, n: 'This complex limits coagulation by inactivating Va and VIIIa. [[K1 s. 341, 345]]'}
  ]
};
VERI.sorular['fiz72-3'] = {
  no: 3, kok: 'For anticoagulation and fibrinolysis:', kagit: 'Paper A · Physiology', kaynak: '[[K1 s. 347–349]]',
  onermeler: [
    {t: 'Dabigatran is a direct factor Xa inhibitor.', d: false, n: 'Dabigatran directly inhibits thrombin; rivaroxaban, apixaban and edoxaban are Xa inhibitors. [[K1 s. 347]]'},
    {t: 'Tranexamic acid increases the conversion of plasminogen to plasmin.', d: false, n: 'By blocking plasminogen activation it reduces fibrinolysis and helps preserve the clot. [[K1 s. 348–349]]'},
    {t: 'D-dimer is a breakdown product of cross-linked fibrin.', d: true, n: 'Plasmin breaks down fibrin; of the products formed, D-dimer is used in the assessment of venous thromboembolism. [[K1 s. 348]]'},
    {t: 'Idarucizumab can reverse the anticoagulant effect of dabigatran.', d: true, n: 'It is a monoclonal antibody-derived reversal agent specific to dabigatran; the book also mentions haemodialysis. [[K1 s. 348]]'},
    {t: 'Physiological fibrinolysis proceeds more slowly than coagulation.', d: true, n: 'The delay between formation and dissolution allows time for tissue healing. [[K1 s. 348]]'}
  ]
};

(function () {
  const nav = [['denge','Haemostatic balance'],['tikac','Platelet plug'],['antiagregan','Antiplatelet drugs'],['caglayan','Classical cascade'],['hucre','Cell-based model'],['kalitsal','Inherited bleeding disorders'],['test','Clotting tests'],['antikoagulan','Anticoagulants'],['teg','Thromboelastography'],['fibrinoliz','Fibrinolysis'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  SAYFALAR['dersler/fizyoloji/72'] = {
    grup: 'dersler', eyebrow: 'Physiology · Part 7 · Chapter 72', baslik: 'Haemostasis',
    lede: 'To stop blood loss, the vessel constricts, a platelet plug is built and then reinforced with fibrin. The endothelium confines this response to the injured site; fibrinolysis dissolves the clot during healing. [[K1 s. 341–342, 348]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="d72-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d72-denge">
<h2>Haemostasis: stopping bleeding while maintaining blood flow</h2>
<p class="intro">Haemostasis is the sum of the mechanisms that stop blood loss; its effectiveness depends on platelets, endothelium and coagulation proteins all being intact. [[K1 s. 341]]</p>
<div class="viz"><div class="viz-head"><h3>Intact endothelium versus injured vessel</h3></div><div data-viz="f72_denge"></div><p class="viz-cap" aria-live="polite">The intact surface has three brakes: platelet inhibition, anticoagulation and fibrinolysis; with injury, a local clotting response begins. [[K1 s. 341–342]]</p><p class="viz-foot">Compare the options; the diagram is not drawn to anatomical scale.</p></div>
<p><b>Coagulation</b> is the conversion of liquid blood into a solid gel; the book calls clot formation <b>thrombosis</b>. A rapid response to injury saves life, but if it spreads it can cut off flow. Clots in the microvessels can damage red cells and cause microangiopathic haemolytic anaemia; disseminated intravascular coagulation (DIC) can consume clotting factors and cause paradoxical bleeding. [[K1 s. 341]]</p>
<p>Intact endothelium actively keeps blood fluid: <b>NO and prostacyclin (PGI₂)</b> suppress platelet adhesion to the surface; <b>adenosine diphosphatase (ADPase)</b> breaks down ADP, an activation signal. Damaged endothelium, in contrast, helps start the haemostatic response at the same site; the balance must shift at the site of injury, not across the whole vascular tree. [[K1 s. 341]]</p>
<p><b>Heparan sulphate</b> on the endothelial membrane resembles heparin and enhances the action of antithrombin III; antithrombin inactivates thrombin (IIa) and Xa. <b>Thrombomodulin</b> binds thrombin and diverts it from its procoagulant action; the resulting complex activates protein C. Activated protein C, together with its cofactor protein S, inactivates Va and VIIIa. [[K1 s. 341]]</p>
<p>The third safeguard is endothelium-derived <b>tissue plasminogen activator (t-PA)</b>: it forms plasmin from plasminogen, and plasmin breaks down fibrin on the surface. With injury the balance reverses: first, vasoconstriction reduces flow and blood loss and prevents the developing plug from being swept away; the fibrin mesh that follows platelet aggregation turns the plug into a stable clot. [[K1 s. 341–342]]</p>
</section>

<section class="wrap blk ders-sec" id="d72-tikac">
<h2>Platelet plug: adhesion, recruitment, bridging</h2>
<p class="intro">Injury brings collagen and tissue factor into contact with blood; vWF anchors platelets to the wound while thrombin amplifies the response. [[K1 s. 342]]</p>
<div class="viz"><div class="viz-head"><h3>How does the soft plug become firm?</h3></div><div data-viz="f72_tikac"></div><p class="viz-cap" aria-live="polite">Collagen–vWF contact captures the first platelets; ADP recruits new platelets, and Gp IIb/IIIa bridges enlarge the plug. [[K1 s. 342–343]]</p><p class="viz-foot">Step through the stages; fibrin support is added in the last step.</p></div>
<p>Platelets are disc-shaped, anucleate cell fragments; their lifespan in the circulation is about <b>7 days</b>. When stimulated they become star-shaped and release their granule contents. Contact with collagen/vWF and thrombin generated by TF-initiated coagulation act together in activation. [[K1 s. 342]]</p>
<p><b>vWF</b> is synthesised and stored mainly in endothelial cells. Normally, small amounts of vWF are released into the lumen, where it protects factor VIII from degradation. After injury, large amounts are released and vWF links platelets to subendothelial collagen. <b>TF</b> is found in subendothelial cells such as smooth muscle; endothelium expresses TF only when damaged; with injury, TF-bearing surfaces meet the blood and thrombin is generated via the extrinsic pathway. [[K1 s. 342]]</p>
<p>The mediators involved in platelet activation include <b>serotonin (5-HT), thromboxane A₂, ADP, platelet-activating factor (PAF), vWF, fibrinogen, thrombin, Ca²⁺ and platelet-derived growth factor (PDGF)</b>. Serotonin and thromboxane are potent vasoconstrictors. Once the first layer of platelets covers the collagen, those arriving later cannot reach it; stimulation of ADP receptors amplifies the response through shape change and further release. [[K1 s. 342–343]]</p>
<p>Fibrinogen and vWF bound to activated <b>Gp IIb/IIIa</b> receptors link neighbouring platelets together. This soft plug is not strong enough on its own: thrombin converts the soluble fibrinogen within it into insoluble fibrin. Thus the platelet response and plasma coagulation do not remain separate events but merge in the same clot. [[K1 s. 342]]</p>
<div class="note plain"><b>Atlas note · correcting the platelet drawing.</b> The book's figure on p. 343 pairs vWF adhesion with Gp Ia/IIa; the correct pairing is vWF–Gp Ib/IX/V, while direct collagen binding is via Gp Ia/IIa (<a href="https://www.merckmanuals.com/professional/hematology/hemostasis/overview-of-hemostasis" target="_blank" rel="noopener">receptor explanation</a>). Do not count the whole list on p. 342 as granule contents: thromboxane is synthesised during activation and thrombin arises from coagulation; the list gives released and subsequently formed mediators together (<a href="https://www.ncbi.nlm.nih.gov/books/NBK53455/" target="_blank" rel="noopener">platelet biology</a>). [[K1 s. 342–343]]</div>
</section>

<section class="wrap blk ders-sec" id="d72-antiagregan">
<h2>Antiplatelet drugs: which step in plug formation is blocked?</h2>
<p class="intro">In patients at risk of arterial thrombosis, such as myocardial infarction or stroke, antiplatelet drugs target different steps of platelet activation. [[K1 s. 343–344]]</p>
<div class="viz"><div class="viz-head"><h3>Four targets, one shared result: aggregation falls</h3></div><div data-viz="f72_antiagregan"></div><p class="viz-cap" aria-live="polite">Select a drug class and follow the step that is blocked. [[K1 s. 343–344]]</p><p class="viz-foot">The site of action is shown; dose or magnitude of effect is not modelled.</p></div>
<p><b>Aspirin</b> inhibits cyclo-oxygenase (COX) non-selectively and irreversibly. Thromboxane A₂, derived from platelet membrane phospholipids, is synthesised via COX; it causes platelet activation and vasoconstriction. PGI₂, also formed via COX in the endothelium, acts in the opposite direction; the balance between the two signals influences clot formation. [[K1 s. 343]]</p>
<p>Aspirin reduces both thromboxane and PGI₂, but the two cells do not recover at the same rate. Endothelium can make new COX within hours; inhibition in the anucleate platelet lasts for its lifespan of about 7 days. The net effect is towards platelet inhibition. [[K1 s. 343–344]]</p>
<div class="cols">
<div class="card"><h3>ADP receptor antagonists</h3><p><b>Clopidogrel, ticagrelor, prasugrel:</b> block the ADP signal and reduce aggregation by preventing further platelet activation and functional activation of the Gp IIb/IIIa complex. [[K1 s. 344]]</p></div>
<div class="card"><h3>Gp IIb/IIIa inhibitors</h3><p><b>Tirofiban, abciximab:</b> prevent fibrinogen from binding platelets together; the cell-to-cell bridges in the plug cannot form. [[K1 s. 344]]</p></div>
<div class="card"><h3>Phosphodiesterase inhibition</h3><p><b>Dipyridamole:</b> one of its possible mechanisms is inhibition of platelet phosphodiesterase; cAMP breakdown falls, cAMP rises, ADP release is suppressed, and both aggregation and thromboxane A₂ synthesis decrease. [[K1 s. 344]]</p></div>
</div>
</section>

<section class="wrap blk ders-sec" id="d72-caglayan">
<h2>Classical cascade: two pathways converge to form fibrin</h2>
<p class="intro">A small number of activated molecules producing a large thrombin response through sequential factor activation is an example of biological amplification. [[K1 s. 342]]</p>
<div class="viz"><div class="viz-head"><h3>Extrinsic → intrinsic → common pathway → feedback</h3></div><div data-viz="f72_caglayan"></div><p class="viz-cap" aria-live="polite">The pathways converge at X activation; while thrombin generates fibrin it creates both amplifying and limiting feedback. [[K1 s. 344–345]]</p><p class="viz-foot">A Roman numeral denotes the factor and "a" its active form; the diagram is an original learning layout.</p></div>
<p><b>Extrinsic pathway:</b> it is called the "outside" pathway because the initiator TF is not present in the lumen of an intact vessel. After injury, factor VII is activated to VIIa on contact with TF. The TF–VIIa complex activates factor X, initiating the common pathway. <b>Intrinsic pathway:</b> plasma can also clot without externally added TF; contact with a negatively charged surface (glass in the laboratory, subendothelial collagen in the classical account) starts the activation sequence XII → XI → IX. [[K1 s. 344]]</p>
<p>IXa converts X to Xa with the help of <b>VIIIa, Ca²⁺ and the platelet phospholipid surface (PF3)</b>. In the common pathway, <b>Xa + Va + Ca²⁺ + PF3</b> generates thrombin (IIa) from prothrombin (II). Thrombin hydrolyses the soluble fibrinogen (I) in the plug to form insoluble fibrin strands; thrombin also activates factor XIII. The resulting XIIIa forms covalent cross-links between the strands and stabilises the clot. [[K1 s. 344–345]]</p>
<p>The role of thrombin does not end with fibrin formation: its <b>activation of V and VIII</b> produces more thrombin, that is, positive feedback. In contrast, when it binds to thrombomodulin on intact endothelium it activates protein C; protein C/S shuts down Va and VIIIa. Antithrombin also limits the spread of the same system by inactivating Xa and thrombin. [[K1 s. 341, 344–345]]</p>
<p>The classical two-pathway model explains <b>in vitro</b> clotting and laboratory screening well; it is useful for interpreting factor deficiencies. However, the contribution of contact activation in vivo is limited; this does not mean VIII and IX are unimportant. To understand coagulation in vivo, one must also consider the cell surface on which the factors meet. [[K1 s. 345–346]]</p>
</section>

<section class="wrap blk ders-sec" id="d72-hucre">
<h2>Cell-based model: thrombin generation changes location</h2>
<p class="intro">Initiation takes place on the TF-bearing cell, whereas the large-scale thrombin generation takes place on the activated platelet surface. [[K1 s. 345–346]]</p>
<div class="viz"><div class="viz-head"><h3>Initiation → amplification → propagation</h3></div><div data-viz="f72_hucre"></div><p class="viz-cap" aria-live="polite">A little thrombin forms first; this thrombin prepares platelets and cofactors for the later large-scale production. [[K1 s. 345–346]]</p><p class="viz-foot">Molecule numbers are representative; in practice the phases overlap.</p></div>
<p><b>Initiation:</b> injury brings plasma into contact with TF; on the surface of the TF-bearing cell, VII and V become active. TF–VIIa supports the activation of IX and X; the combined action of Xa and Va produces a small amount of thrombin. Passing platelets adhere via vWF and are activated by the thrombin formed; TF contributes to this process by initiating coagulation. [[K1 s. 345–346]]</p>
<p><b>Amplification:</b> the first thrombin activates more platelets and clotting factors. In particular, the platelet surface carrying Va and VIIIa is primed; the components needed for X activation via IXa–VIIIa, and then prothrombin conversion via Xa–Va, are brought together in one place. The purpose of this phase is to create the conditions for large-scale thrombin generation. [[K1 s. 345–346]]</p>
<p><b>Propagation:</b> the platelet surface loaded with active factors catalyses abundant thrombin generation. Thrombin converts fibrinogen to fibrin and activates XIII; the cross-linked fibrin polymer firms up the plug. Thus thrombin is at the centre of both its own production and regulation and of final clot formation. [[K1 s. 346]]</p>
<p><b>XII and prekallikrein</b>, placed in the intrinsic pathway in the classical model, contribute little to haemostasis in vivo; they have no place in the cell-based model. Use the two models for different questions: explain a delay in a plasma test with the classical factor sequence, and a clot growing on an injured surface with the cell-based model. [[K1 s. 345–346]]</p>
</section>

<section class="wrap blk ders-sec" id="d72-kalitsal">
<h2>Inherited bleeding: fibrin support or vWF bridge?</h2>
<p class="intro">In haemophilia A, VIII deficiency impairs fibrin support; in von Willebrand disease, both platelet adhesion and the protection of VIII are affected. [[K1 s. 345]]</p>
<div class="viz"><div class="viz-head"><h3>Select the missing piece</h3></div><div data-viz="f72_kalitsal"></div><p class="viz-cap" aria-live="polite">Haemophilia A and vWF deficiency impair different steps in haemostasis. [[K1 s. 345]]</p><p class="viz-foot">Qualitative comparison; bleeding severity is not quantified.</p></div>
<p><b>Haemophilia A</b> is factor VIII deficiency. A soft platelet plug forms at the wound, but the fibrin production that would consolidate it is inadequate; bleeding is prolonged. Bleeding into joints can cause permanent loss of function; intracerebral haemorrhage is often fatal. Management can be prophylactic or based on treating bleeding episodes. [[K1 s. 345]]</p>
<p>In severe haemophilia, an <b>infusion of factor VIII</b>, either human-derived or recombinant, is used. In mild haemophilia A, <b>desmopressin (DDAVP)</b>, a synthetic analogue of antidiuretic hormone, can be used to raise the person's own VIII level. Factor IX deficiency is called <b>haemophilia B (Christmas disease)</b> and is one of the causes of a prolonged APTT. [[K1 s. 345, 347]]</p>
<p><b>Von Willebrand disease</b> is the most common inherited bleeding disorder; vWF is reduced in amount or has impaired function. Both functions of vWF are impaired: linking platelets to collagen and protecting factor VIII from degradation. The clinical spectrum is wide but most cases are mild: nosebleeds, easy bruising and bleeding after tooth extraction are typical. [[K1 s. 345]]</p>
<p>Mild bleeding generally needs no treatment. In suitable cases, DDAVP can be used before surgery or tooth extraction to raise VIII and vWF levels; in severe bleeding, a factor VIII concentrate with a high vWF content can be given intravenously. The aim here is not merely to correct one laboratory number but to restore the missing haemostatic function. [[K1 s. 345]]</p>
<div class="note plain"><b>Atlas note · inheritance and release.</b> The book's phrase "X-linked autosomal recessive" is contradictory: haemophilia A is <b>X-linked recessive</b> (<a href="https://www.genome.gov/Genetic-Disorders/Hemophilia" target="_blank" rel="noopener">NHGRI</a>). Do not memorise the effect of DDAVP as "new production": it increases endothelial release of stored vWF and raises the VIII level; the response varies with the type of disease (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7805326/" target="_blank" rel="noopener">ASH/ISTH/NHF/WFH guideline</a>). [[K1 s. 345]]</div>
</section>

<section class="wrap blk ders-sec" id="d72-test">
<h2>Tests: what is added to the tube, which step is tested?</h2>
<p class="intro">PT and APTT assess different entry pathways, while TT assesses the final action of thrombin on fibrinogen. [[K1 s. 346–347]]</p>
<div class="viz"><div class="viz-head"><h3>Choose a test, see its input and the pathway it covers</h3></div><div data-viz="f72_test"></div><p class="viz-cap" aria-live="polite">The tests are not interchangeable; bleeding time looks at the platelet plug, the plasma tests look at coagulation. [[K1 s. 347]]</p><p class="viz-foot">No reference times or treatment targets are given; the book does not state these values.</p></div>
<p><b>Prothrombin time (PT):</b> TF is added to plasma and the time until a clot forms is measured. It assesses VII of the extrinsic pathway and the factors of the common pathway; the book specifically names II, X and fibrinogen. The patient's PT, standardised against the normal control mean, is reported as the <b>INR</b>. [[K1 s. 346–347]]</p>
<p>PT can be prolonged when hepatic production of the vitamin K-dependent factors <b>II, VII, IX, X</b> falls: warfarin use, vitamin K deficiency from causes such as fat malabsorption, and liver disease are examples. In DIC, factor consumption also prolongs PT; IX belongs to this vitamin-dependent group, but one should not conclude that PT directly tests intrinsic IX. [[K1 s. 347]]</p>
<p><b>Activated partial thromboplastin time (APTT):</b> phospholipid and an activator such as silica are added to plasma; VIII, IX, XI, XII and the common pathway are assessed. Unfractionated heparin prolongs APTT by inactivating Xa and thrombin through antithrombin. Haemophilia A, Christmas disease, reduced VIII due to vWF deficiency, and factor consumption in DIC are other causes of prolongation. [[K1 s. 347]]</p>
<p>With <b>low molecular weight heparin (LMWH)</b>, APTT is usually not prolonged; do not interpret a normal APTT as meaning the drug is ineffective. <b>Thrombin time (TT)</b> is the time for a clot to form when thrombin is added to plasma; it tests the thrombin–fibrinogen interaction and is prolonged in states of fibrinogen deficiency such as DIC. [[K1 s. 347]]</p>
<p><b>Bleeding time:</b> a standard incision is made and one waits for the bleeding to stop; it shows the time to form an effective platelet plug. It is rarely performed because it does not help predict surgical bleeding; it is a separate concept that reminds us PT/APTT are not "platelet function tests". [[K1 s. 347]]</p>
</section>

<section class="wrap blk ders-sec" id="d72-antikoagulan">
<h2>Anticoagulants: reduce factor production or the active enzyme</h2>
<p class="intro">The main settings for oral anticoagulation are prevention of systemic embolism in atrial fibrillation, deep vein thrombosis/pulmonary embolism, and mechanical heart valves. [[K1 s. 347]]</p>
<div class="viz"><div class="viz-head"><h3>Matching target and reversal</h3></div><div data-viz="f72_antikoagulan"></div><p class="viz-cap" aria-live="polite">Select warfarin, dabigatran or a Xa inhibitor; the same anticoagulant result arises from different targets. [[K1 s. 347–348]]</p><p class="viz-foot">A mechanism comparison at the book's clinical level; not a prescribing or dosing tool.</p></div>
<p>In atrial fibrillation the aim is to prevent systemic emboli such as ischaemic stroke; the venous thromboembolism setting also includes the period after lower-limb arthroplasty. With mechanical valves, drug choice is different: the book names warfarin as the oral option; because more thrombotic events are seen with DOACs, they cannot be extended to this indication. [[K1 s. 347–348]]</p>
<p><b>Warfarin</b> is a coumarin derivative and vitamin K antagonist; it reduces the formation of functional factors II, VII, IX and X and of proteins C and S. It is about <b>99% protein-bound</b>; displacement by other highly bound drugs can increase its effect. It is metabolised in the liver by cytochrome P450; genetic enzyme differences, food and drug interactions alter the response, so close monitoring with PT/INR is required. [[K1 s. 347]]</p>
<p>In life-threatening bleeding, for example intracranial haematoma, the effect of warfarin can be reversed with <b>vitamin K and a calculated dose of prothrombin complex concentrate (PCC)</b>. The book notes that warfarin may have an advantage in severe renal impairment. Reversibility and its place in mechanical valves are the reasons it retains its importance despite the monitoring burden. [[K1 s. 347]]</p>
<p><b>Direct oral anticoagulants (DOACs)</b> stand out for fixed dosing in short- and long-term use, more predictable pharmacokinetics, fewer drug interactions, and no need for routine coagulation monitoring. <b>Dabigatran</b> is a direct thrombin inhibitor; <b>rivaroxaban, apixaban and edoxaban</b> are direct Xa inhibitors. Compared with warfarin, intracranial bleeding may be less frequent and gastrointestinal bleeding in some settings more frequent; reversal in severe bleeding has historically been an important difficulty. [[K1 s. 347]]</p>
<p>The effect of dabigatran can be reduced by <b>haemodialysis</b> or by <b>idarucizumab</b>, a specific antibody-derived reversal agent. The book reports its emergency use in UK hospitals in 2019 and, in a footnote, the 2018 FDA approval of <b>andexanet alfa</b> for rivaroxaban/apixaban; do not read this historical information as current availability. [[K1 s. 348]]</p>
<div class="note plain"><b>Atlas note · test and drug corrections.</b> Correct the abbreviations on p. 347: INR = (PT<sub>patient</sub>/PT<sub>normal mean</sub>)<sup>ISI</sup>; the Xa inhibition of LMWH is <b>antithrombin-mediated</b>, and warfarin blocks not the new synthesis but the <b>recycling</b> of vitamin K (<a href="https://www.mayocliniclabs.com/test-catalog/overview/40934" target="_blank" rel="noopener">INR</a>, <a href="https://www.ema.europa.eu/en/documents/assessment-report/thorinane-epar-public-assessment-report_en.pdf" target="_blank" rel="noopener">LMWH</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bd6ea120-5d1c-4815-94f2-81e28dc6b7a9" target="_blank" rel="noopener">warfarin</a>). Production and sale of andexanet in the USA were discontinued after 22 December 2025 following a safety evaluation; the book's statement that it "will soon become available" is out of date (<a href="https://www.fda.gov/safety/medical-product-safety-information/update-safety-andexxa-astrazeneca-fda-safety-communication" target="_blank" rel="noopener">FDA update</a>). [[K1 s. 347–348]]</div>
</section>

<section class="wrap blk ders-sec" id="d72-teg">
<h2>Thromboelastography: the life of a clot in whole blood</h2>
<p class="intro">Thromboelastography combines the platelet contribution, coagulation and fibrinolysis in a single point-of-care assessment. [[K1 s. 348]]</p>
<div class="viz"><div class="viz-head"><h3>Onset, strengthening and lysis</h3></div><div data-viz="f72_teg"></div><p class="viz-cap" aria-live="polite">The trace is narrow until the clot begins to form; it widens as strength increases and narrows as lysis proceeds. [[K1 s. 348]]</p><p class="viz-foot">A schematic thromboelastogram; not a numerical threshold, normal range or diagnostic algorithm.</p></div>
<p>A whole-blood sample is placed in a slowly rotating cuvette; this low-shear environment mimics slow venous flow. A plastic pin attached to a torsion wire is lowered into the blood. As fibrin strands form a link between the cuvette and the pin, the torsion of the wire changes; from this change the system calculates the speed of clot formation and its strength. [[K1 s. 348]]</p>
<p>The result is a trace that opens out like a cigar: the start of formation, the strengthening of the clot and its later lysis can be followed together. Major haemostatic abnormalities can be recognised quickly from the shape; for more detailed assessment, various measured parameters are analysed. Because the book gives no individual parameter names or thresholds, the figure shows only the mechanical relationship. [[K1 s. 348]]</p>
<p>It can give faster results than laboratory-based tests and is thought to represent in vivo haemostasis better. PT/APTT give the clotting time of a plasma sample under defined conditions, whereas here the mechanical development of the clot in whole blood is followed; this difference is why the tests complement each other. [[K1 s. 346–348]]</p>
</section>

<section class="wrap blk ders-sec" id="d72-fibrinoliz">
<h2>Fibrinolysis: dissolve the formed clot in a controlled way</h2>
<p class="intro">Fibrinolysis is a normal part of wound healing; it slowly removes fibrin and keeps small vessels open. [[K1 s. 348]]</p>
<div class="viz"><div class="viz-head"><h3>Natural lysis, thrombolysis and antifibrinolysis</h3></div><div data-viz="f72_fibrinoliz"></div><p class="viz-cap" aria-live="polite">t-PA converts plasminogen to plasmin; plasmin breaks down cross-linked fibrin and produces degradation products including D-dimer. [[K1 s. 348]]</p><p class="viz-foot">The options teach the direction of the pathway; the mesh density in the image is not a clinical measurement.</p></div>
<p><b>Plasminogen</b> is a β-globulin proenzyme synthesised in the liver. It is incorporated into the fibrin mesh as the clot forms; it is converted to the protease <b>plasmin</b> by <b>t-PA</b>, the main physiological activator, derived from endothelium. In this way the endothelial surface is cleared of fibrin deposits and the patency of small vessels in particular is preserved. [[K1 s. 348]]</p>
<p>Plasmin splits fibrin into <b>fibrin degradation products (FDPs)</b>. Among these, <b>D-dimer</b> is a breakdown product of cross-linked fibrin; its blood level is measured to help diagnose venous thromboembolic disease such as pulmonary embolism. Fibrinolysis is much slower than coagulation; the delay between clot formation and dissolution leaves time for the wound to heal. [[K1 s. 348]]</p>
<p><b>Thrombolysis:</b> it can be used to dissolve a clot in severe thrombotic settings such as ST-elevation myocardial infarction, acute ischaemic stroke or massive pulmonary embolism. <b>Alteplase</b>, an example of recombinant t-PA, and also <b>streptokinase</b>, accelerate fibrinolysis by increasing plasmin formation from plasminogen. Unlike preventing clot formation, the aim here is to increase the breakdown of existing fibrin. [[K1 s. 348]]</p>
<p><b>Antifibrinolysis:</b> after bleeding, preserving the formed clot can be useful. <b>Tranexamic acid</b> inhibits plasminogen activation, reducing fibrinolysis and supporting haemostasis. The settings of use in the book are trauma, orthopaedic surgery, spinal surgery, cardiac surgery and menorrhagia; its site of action is the dissolution of the fibrin mesh, not thrombin generation. [[K1 s. 348–349]]</p>
</section>

<section class="wrap blk ders-sec" id="d72-p1">
<h2>In Part I</h2><p class="intro">Three MTFs written for this atlas: judge each statement separately as true or false; in particular, keep the targets of plug, fibrin and fibrinolysis apart.</p>
<div class="viz"><div data-viz="mtf" data-q="fiz72-1"></div></div><div class="viz"><div data-viz="mtf" data-q="fiz72-2"></div></div><div class="viz"><div data-viz="mtf" data-q="fiz72-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="d72-p2">
<h2>In Part II (SOE 1)</h2>
<div class="card soe-soru"><span class="tag basic">Opening question · atlas example</span><p><b>"How does bleeding stop when a vessel is cut? Explain how the response stays confined to the injured area and how the clot is dissolved during healing; relate the tests you use to this mechanism."</b></p></div>
<h3>Answer outline</h3>
<ol class="iskelet">
<li><b>Framework:</b> endothelium, platelets and coagulation proteins; vasoconstriction → plug → fibrin support. [[K1 s. 341–342]]</li>
<li><b>Plug:</b> adhesion via collagen/vWF; amplification by shape change and ADP; fibrinogen/vWF bridges via Gp IIb/IIIa. [[K1 s. 342–343]]</li>
<li><b>Coagulation:</b> TF–VIIa and the classical intrinsic pathway converge at X; Xa–Va, Ca²⁺ and the phospholipid surface generate thrombin; thrombin provides a stable clot via fibrin and XIIIa. [[K1 s. 344–345]]</li>
<li><b>Cell surface:</b> a little thrombin on the TF-bearing cell; propagation and abundant thrombin on the platelet primed by amplification. [[K1 s. 345–346]]</li>
<li><b>Limitation:</b> NO/PGI₂/ADPase; heparan–antithrombin; thrombomodulin–thrombin–protein C/S inhibition of Va/VIIIa. [[K1 s. 341]]</li>
<li><b>Measurement:</b> PT extrinsic/common, APTT intrinsic/common, TT thrombin–fibrinogen; thromboelastography shows formation, strength and lysis in whole blood. [[K1 s. 346–348]]</li>
<li><b>Dissolution:</b> t-PA → plasmin → fibrin breakdown/D-dimer; thrombolytics accelerate it, tranexamic acid slows it. [[K1 s. 348–349]]</li>
</ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw two separate surfaces, the TF-bearing cell and the platelet; between them put a little thrombin, on the platelet put IXa–VIIIa and Xa–Va, and at the output put abundant thrombin → fibrin → cross-linking by XIIIa; at the bottom add t-PA → plasmin → degradation products. [[K1 s. 345–348]]</div><div class="note plain"><b>Possible follow-up questions.</b> Why is aspirin effective for the lifespan of a platelet? Why does vWF deficiency impair two haemostatic functions? Why can PT and APTT be prolonged together in DIC? How does thrombin take part in the anticoagulant pathway? How do the targets of dabigatran and tranexamic acid differ? [[K1 s. 341, 343–348]]</div></div>
</section>
<section class="wrap blk ders-sec" id="d72-ozet">
<h2>Summary</h2><ul class="ozet">
<li>When undamaged, endothelium suppresses platelets, thrombin and fibrin deposition; with injury, local haemostasis begins. [[K1 s. 341–342]]</li>
<li>vWF both links platelets to collagen and protects VIII; cell-to-cell bridges via Gp IIb/IIIa enlarge the plug. [[K1 s. 342–343]]</li>
<li>Thrombin forms fibrin, activates XIII, and reinforces its own production through V/VIII; when bound to thrombomodulin, it limits coagulation by activating protein C. [[K1 s. 345]]</li>
<li>The classical model explains plasma tests; the cell-based model explains thrombin generation moving from the TF-bearing surface to the platelet surface. [[K1 s. 345–346]]</li>
<li>PT, APTT and TT test different steps; thromboelastography shows the mechanical development and lysis of the clot in whole blood together. [[K1 s. 346–348]]</li>
<li>Warfarin targets the vitamin K-dependent factors; dabigatran targets thrombin; rivaroxaban, apixaban and edoxaban target Xa. [[K1 s. 347]]</li>
<li>Plasmin breaks down fibrin; D-dimer comes from cross-linked fibrin, thrombolytics increase lysis while tranexamic acid reduces it. [[K1 s. 348–349]]</li>
</ul><div data-viz="tamam" data-bolum="72"></div>
<nav class="ders-gec" aria-label="Between chapters"><a href="#/dersler/fizyoloji/71">← Chapter 71 · Micturition</a><a href="#/dersler/fizyoloji/73">Next: Chapter 73 · Transfusion →</a></nav>
</section>`
  };
})();
