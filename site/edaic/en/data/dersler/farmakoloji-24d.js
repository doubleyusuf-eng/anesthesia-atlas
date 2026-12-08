/* Farmakoloji · Bölüm 24 · Ders 24d: Antifibrinolitikler (K3 s. 385–388, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far24d-1'] = {
  no: 1, kok: 'Mechanism of action and use of tranexamic acid', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 385–386]]',
  onermeler: [
    { t: 'Tranexamic acid is a synthetic lysine derivative described in the 1960s and is available in tablet and intravenous forms.', d: true, n: 'True. This lysine derivative, described in the 1960s, has both a tablet and an IV form. [[K3 s. 385]]' },
    { t: 'Tranexamic acid enhances the binding of plasminogen to fibrin.', d: false, n: 'False. It competitively inhibits the activation of plasminogen to plasmin, displaces plasminogen from fibrin and, at high concentrations, blocks plasmin non-competitively. [[K3 s. 385]]' },
    { t: 'The kringle domain of plasminogen forms large loops stabilised by three disulphide bonds and regulates proteolytic activity.', d: true, n: 'True. Three disulphide bonds stabilise the large loops of the kringle domain. This domain plays a role in regulating proteolytic activity. [[K3 s. 385]]' },
    { t: 'It should be given routinely in arthroplasty, cardiac surgery and obstetric bleeding, including in patients with thrombotic risk factors.', d: false, n: 'False. The book limits its use to patients without thrombotic risk factors. [[K3 s. 385]]' },
    { t: 'In the operating theatre it is given empirically as a slow IV bolus of 0.5–1 g, with an additional 1 g over 8 h if needed.', d: true, n: 'True. The initial dose is a slow IV bolus of 0.5–1 g. The optional additional dose is 1 g over 8 h. [[K3 s. 386]]' },
  ],
};
VERI.sorular['far24d-2'] = {
  no: 2, kok: 'Adverse effects of tranexamic acid and the pharmacology of aprotinin', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 386]]',
  onermeler: [
    { t: 'According to the book, the prothrombotic potential of tranexamic acid has probably been underestimated in patients without obvious risk factors.', d: false, n: 'False. The book states that the prothrombotic potential has probably been overemphasised in patients without obvious risk factors. [[K3 s. 386]]' },
    { t: 'Seizures after cardiac surgery have been associated with tranexamic acid doses > 10 mg/kg.', d: true, n: 'True. Inhibition of GABA receptors and ischaemia due to cerebral vasoconstriction are possible mechanisms for the reported seizures. [[K3 s. 386]]' },
    { t: 'Aprotinin is a natural proteolytic enzyme inhibitor acting on trypsin, plasmin and tissue kallikrein, and it also suppresses the fibrinolytic activity of the streptokinase–plasminogen complex.', d: true, n: 'True. These three proteases, including plasmin, are targets of aprotinin. Aprotinin also reduces the fibrinolytic effect of the complex. [[K3 s. 386]]' },
    { t: 'Aprotinin is metabolised in the liver.', d: false, n: 'False. Aprotinin is metabolised in the kidney and eliminated by the kidney. [[K3 s. 386]]' },
    { t: 'In 2012 the EMA reported that the risks of aprotinin outweighed its benefits in coronary bypass patients at high risk of bleeding.', d: false, n: 'False. After its withdrawal in 2007 because of morbidity and mortality concerns, in 2012 the EMA recommended lifting the suspension, stating that the benefits outweighed the risks in CABG patients at high risk of bleeding. [[K3 s. 386]]' },
  ],
};
VERI.sorular['far24d-3'] = {
  no: 3, kok: 'Effects of antifibrinolytics and perioperative monitoring', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 385–386]]',
  onermeler: [
    { t: 'Because aprotinin prolongs the activated clotting time (ACT) of heparinised blood, heparin and protamine protocols must be adapted during treatment.', d: true, n: 'True. The ACT measured in heparinised blood is prolonged by aprotinin. This effect requires changes to heparin/protamine protocols. [[K3 s. 386]]' },
    { t: 'Hypersensitivity reactions, including anaphylaxis, may develop during aprotinin treatment.', d: true, n: 'True. The book lists anaphylaxis among the hypersensitivity reactions that can occur with aprotinin. [[K3 s. 386]]' },
    { t: 'Aprotinin was withdrawn worldwide in 2007 solely for commercial reasons.', d: false, n: 'False. The reason for withdrawal was concern about increased morbidity and mortality. [[K3 s. 386]]' },
    { t: 'Both tranexamic acid and aprotinin directly or indirectly suppress plasmin-mediated clot lysis.', d: true, n: 'True. Tranexamic acid inhibits the activation of plasminogen and, at high concentration, plasmin, whereas aprotinin inhibits proteolytic enzymes including plasmin. [[K3 s. 385–386]]' },
    { t: 'At high concentration, tranexamic acid inhibits plasmin non-competitively.', d: true, n: 'True. At high concentrations it blocks plasmin non-competitively. [[K3 s. 385]]' },
  ],
};

const A24D_NAV = [
  ['txa', 'Tranexamic Acid'], ['aprotinin', 'Aprotinin'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/24d'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 24 · Lesson 24d', baslik: 'Antifibrinolytics',
  lede: 'The last lesson of the coagulation chapter (<a href="#/dersler/farmakoloji/24a">24a</a>–<a href="#/dersler/farmakoloji/24c">24c</a>) covers tranexamic acid and aprotinin, which prevent clot lysis. [[K3 s. 385–386]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A24D_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a24d-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a24d-txa">
  <h2>Tranexamic acid</h2>
  <p class="intro">Tranexamic acid, a synthetic lysine derivative described in the 1960s, is available in tablet and IV forms. [[K3 s. 385]]</p>
  <ul class="ozet">
    <li><b>Mechanism of action.</b> It binds to the five lysine-binding sites in the kringle domain of plasminogen (an independent protein region that forms large loops stabilised by three disulphide bonds and takes part in regulating proteolytic activity). Binding competitively inhibits the conversion of plasminogen to plasmin and displaces plasminogen from fibrin. At high concentrations, tranexamic acid also blocks plasmin non-competitively. These effects suppress clot lysis. [[K3 s. 385]] It is also thought to play a role in inflammation. [[K3 s. 385]]</li>
    <li><b>Use, dose and adverse effects.</b> It is used for bleeding control in primary and secondary care. [[K3 s. 385]] The book limits its use in menorrhagia, major trauma, elective arthroplasty, and cardiac and obstetric surgery to patients without thrombotic risk factors. [[K3 s. 385]] The empirical dose in the operating theatre is a <b>slow IV bolus of 0.5–1 g</b> (with an additional 1 g over 8 h if needed). [[K3 s. 386]] The prothrombotic risk has probably been exaggerated in patients without obvious risk factors. [[K3 s. 386]] Seizures have been reported after cardiac surgery with doses <b>&gt; 10 mg/kg</b>. [[K3 s. 386]] Inhibition of GABA receptors and ischaemia due to cerebral vasoconstriction are possible explanations. [[K3 s. 386]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Where does tranexamic acid stop fibrinolysis?</h3></div><div data-viz="a24d_txa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative illustration. Site of action [[K3 s. 385]], dose and seizure reports [[K3 s. 386]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a24d-aprotinin">
  <h2>Aprotinin</h2>
  <p class="intro">It is a natural protease inhibitor that inhibits trypsin, plasmin and tissue kallikrein. [[K3 s. 386]]</p>
  <ul class="ozet">
    <li><b>Mechanism and regulatory history.</b> It suppresses the fibrinolytic activity of the streptokinase–plasminogen complex. [[K3 s. 386]] It has been proposed that it may preserve platelet function and reduce activation of the coagulation cascade. [[K3 s. 386]] It was withdrawn in 2007 because of morbidity/mortality concerns; in 2012 the EMA recommended lifting the suspension, stating that the benefit outweighed the risk in coronary artery bypass grafting (CABG) patients at high risk of bleeding. [[K3 s. 386]]</li>
    <li><b>Adverse effects and kinetics.</b> It can cause hypersensitivity, including anaphylaxis, and because it prolongs the <b>activated clotting time (ACT)</b> in heparinised blood, heparin/protamine protocols must be adapted. [[K3 s. 386]] It is metabolised and eliminated by the kidney. [[K3 s. 386]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How does aprotinin affect fibrin cleavage by plasmin?</h3></div><div data-viz="a24d_aprotinin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative illustration. [[K3 s. 386]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a24d-p1">
  <h2>Part I · Multiple true–false</h2><p>Decide whether each statement is true or false, then compare your answer with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far24d-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24d-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24d-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a24d-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>You are planning an antifibrinolytic strategy for a CABG patient at high risk of bleeding. Explain the mechanism of action of tranexamic acid at the kringle domain, the mechanisms proposed for seizures associated with high doses, and why ACT monitoring can be problematic if you choose aprotinin.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Tranexamic acid is a synthetic lysine derivative; it binds to the five lysine-binding sites in the kringle domain, which is stabilised by three disulphide bonds, and competitively inhibits the conversion of plasminogen to plasmin, displaces plasminogen from fibrin and, at high concentration, blocks plasmin non-competitively. [[K3 s. 385]]</li>
    <li>It is used only in patients without thrombotic risk factors; in the operating theatre an empirical slow IV bolus of 0.5–1 g (with a further 1 g over 8 h if needed) is given. [[K3 s. 385–386]]</li>
    <li>Seizures have been described after cardiac surgery with high doses such as &gt; 10 mg/kg; the proposed mechanisms are GABA receptor inhibition and cerebral vasoconstriction leading to ischaemia. [[K3 s. 386]]</li>
    <li>Aprotinin is a natural enzyme inhibitor of trypsin, plasmin and tissue kallikrein (withdrawn in 2007; 2012 EMA recommendation for CABG at high risk of bleeding); it is metabolised and excreted by the kidney. [[K3 s. 386]]</li>
    <li>Aprotinin carries a risk of anaphylaxis and prolongs the ACT in heparinised blood; therefore heparin and protamine protocols must be adapted during aprotinin treatment. [[K3 s. 386]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Sketch the pathway from plasminogen (5 lysine-binding sites in the kringle domain) to plasmin and then to fibrin lysis. Mark the sites of competitive and non-competitive inhibition by tranexamic acid and show where aprotinin inhibits plasmin. Mark aprotinin’s other targets (trypsin and tissue kallikrein) separately. [[K3 s. 385–386]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Which patients does the book consider eligible for tranexamic acid on the basis of thrombotic risk? What stabilises the structure of the kringle domain? [[K3 s. 385]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a24d-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Tranexamic acid binds to the kringle domain of plasminogen (3 disulphide bonds, 5 lysine-binding sites). It competitively inhibits plasminogen activation, displaces plasminogen from fibrin and, at high concentrations, blocks plasmin non-competitively. [[K3 s. 385]]</li>
    <li>The empirical dose is 0.5–1 g slow IV (with a further 1 g over 8 h if needed); it is used only in patients without thrombotic risk factors. [[K3 s. 385–386]] Seizures have been reported after cardiac surgery with doses &gt; 10 mg/kg. [[K3 s. 386]]</li>
    <li>Aprotinin inhibits trypsin, plasmin and tissue kallikrein; it was withdrawn in 2007. In 2012, the EMA recommended lifting the suspension for CABG patients at high risk of bleeding. [[K3 s. 386]]</li>
    <li>Aprotinin is metabolised and excreted by the kidney, can cause anaphylaxis and prolongs the ACT of heparinised blood, so heparin/protamine protocols must be adapted. [[K3 s. 386]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="24d"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/24c">← 24c · Direct oral anticoagulants and reversal of their effects</a><a href="#/dersler/farmakoloji/25a">Next: 25a · Diabetes and insulins →</a></nav>
</section>`,
};
