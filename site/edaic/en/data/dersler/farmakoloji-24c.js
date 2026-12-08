/* Farmakoloji · Bölüm 24 · Ders 24c: Doğrudan oral antikoagülanlar ve etkilerinin geri döndürülmesi (K3 s. 380–385, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far24c-1'] = {
  no: 1, kok: 'Dabigatran and direct factor Xa inhibitors', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 380–382]]',
  onermeler: [
    { t: 'Dabigatran etexilate is a prodrug; less than 10% of active dabigatran undergoes hepatic glucuronidation. Dabigatran is excreted mainly by the kidneys and is therefore contraindicated at an eGFR < 30.', d: true, n: 'True. The dose is 220 mg 1× daily for VTE prophylaxis and 150 mg 2× daily for AF; PPIs can reduce absorption by up to 25% and GI upset can occur in up to 35%. [[K3 s. 380–381]]' },
    { t: 'Rivaroxaban is cleared mainly unchanged by the kidney, so hepatic CYP3A4 metabolism is clinically unimportant.', d: false, n: 'False. Rivaroxaban has an oral bioavailability of 80–100%, but 70% is metabolised by hepatic CYP3A4 and CYP2J2; co-administration with ketoconazole should be avoided. [[K3 s. 381]]' },
    { t: 'Apixaban has 50% oral bioavailability, is metabolised by CYP3A4 and gives equivalent VTE rates with less bleeding compared with LMWH.', d: true, n: 'True. The dose is 2.5 mg 2× daily for VTE prophylaxis and 5 mg 2× daily for AF. Apixaban relies more on biliary elimination. [[K3 s. 382]]' },
    { t: 'Because edoxaban causes no food–drug interaction, it also shows no interaction with P-gp modulators such as ketoconazole and rifampicin.', d: false, n: 'False. Although it shows no food–drug interaction, P-gp inhibitors (ketoconazole, erythromycin, verapamil, ciclosporin) markedly increase its level, and the P-gp inducer rifampicin markedly lowers it. [[K3 s. 382]]' },
    { t: 'The book recommends avoiding verapamil within 2 hours before dabigatran and reducing the dose of amiodarone.', d: true, n: 'True. The book also recommends avoiding ketoconazole, rifampicin, phenytoin and carbamazepine. [[K3 s. 381]]' },
  ],
};
VERI.sorular['far24c-2'] = {
  no: 2, kok: 'NOAC monitoring and antidotes', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 382–384]]',
  onermeler: [
    { t: 'For all the new oral anticoagulants, a standard INR measurement can confirm that it is safe to proceed with a neuraxial block.', d: false, n: 'False. The INR can guide this decision for patients taking warfarin. There is no reliable routine test for NOACs. Follow current international guidelines on how long to withhold the drug, taking account of the agent, dose, indication and renal function. [[K3 s. 383–384]]' },
    { t: 'Idarucizumab is a humanised monoclonal antibody fragment that binds dabigatran irreversibly; it acts within 30 minutes and its effect usually lasts 24 hours.', d: true, n: 'True. The book gives the IV dose as 2.5 g (can be repeated once) and states that it must be used within 6 hours of exposure to light. [[K3 s. 383]]' },
    { t: 'Andexanet alfa binds factor Xa inhibitors (rivaroxaban, apixaban, edoxaban); it fully reverses the effect of fondaparinux and partly reverses that of LMWH.', d: true, n: 'True. It is recombinant human factor Xa with serine replaced by alanine and the Gla domain removed; because of its 1-hour t½ it is given as a bolus + 120-min infusion, and prothrombotic events such as DVT/stroke/MI have been observed. [[K3 s. 383]]' },
    { t: 'Idarucizumab and andexanet alfa can be stored at room temperature for months, and in renal failure exposure to idarucizumab decreases.', d: false, n: 'False. Both must be stored in a refrigerator; moreover, because idarucizumab is cleared by the kidney, in renal failure both exposure to idarucizumab and dabigatran levels rise. [[K3 s. 383]]' },
    { t: 'Ciraparantag is a cationic "universal antidote" candidate that has been shown to bind UFH, LMWH, direct thrombin inhibitors and direct factor Xa inhibitors, but is still at the investigational stage.', d: true, n: 'True. Much about its kinetics, pharmacodynamics and efficacy in humans is not yet known. [[K3 s. 383]]' },
  ],
};
VERI.sorular['far24c-3'] = {
  no: 3, kok: 'Fibrinolytic drugs', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 384]]',
  onermeler: [
    { t: 'Because alteplase (rt-PA) is activated only when bound to fibrin, it causes less systemic fibrinolysis than streptokinase.', d: true, n: 'True. It is a glycoprotein that induces the conversion of plasminogen to plasmin once bound to fibrin. [[K3 s. 384]]' },
    { t: 'Because streptokinase is not antigenic, it can be safely given again within 3 months of a previous administration.', d: false, n: 'False. Streptokinase is highly antigenic; as high antibody titres are expected, an alternative agent should be sought between 5 days and 12 months after previous exposure. [[K3 s. 384]]' },
    { t: 'Urokinase is not antigenic; it is used to lyse clots in arteriovenous shunts and to treat hyphaema (bleeding into the anterior chamber) with a persistent clot.', d: true, n: 'True. Today it is obtained from kidney cell cultures or as recombinant pro-urokinase. [[K3 s. 384]]' },
    { t: 'Active internal bleeding, recent stroke and severe hypertension contraindicate the use of streptokinase.', d: true, n: 'True. In addition, in the treatment of acute MI it can trigger reperfusion arrhythmias and hypotension. [[K3 s. 384]]' },
    { t: 'Streptokinase is given as an IV loading dose followed by an infusion; the loading dose is sufficient to neutralise antibodies resulting from previous streptococcal infection.', d: true, n: 'True. The streptokinase–antibody complex is cleared rapidly; the streptokinase–plasminogen complex breaks down into small fragments as it acts. [[K3 s. 384]]' },
  ],
};

const A24C_NAV = [
  ['dabigatran', 'Dabigatran'], ['xa', 'Factor Xa inh.'],
  ['izlem', 'Monitoring & neuraxial block'], ['antidot', 'Antidotes'], ['fibrinolitik', 'Fibrinolytics'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/24c'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 24 · Lesson 24c', baslik: 'Direct oral anticoagulants and reversal of their effects',
  lede: 'After the heparins and warfarin (<a href="#/dersler/farmakoloji/24b">24b</a>), direct thrombin/FXa inhibitors, laboratory/neuraxial approaches, NOAC antidotes (idarucizumab, andexanet alfa, ciraparantag) and fibrinolytics are covered. [[K3 s. 380–384]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A24C_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a24c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a24c-dabigatran">
  <h2>Direct thrombin inhibitor: dabigatran</h2>
  <p class="intro">Dabigatran, one of the first licensed NOACs, is a competitive direct thrombin inhibitor; because it blocks a critical part of the final common pathway, it is a highly effective anticoagulant. [[K3 s. 380]]</p>
  <ul class="ozet">
    <li><b>Use, kinetics and adverse effects.</b> For VTE prophylaxis in arthroplasty <b>220 mg</b> once daily is used, and in AF <b>150 mg</b> twice daily. The prodrug <b>dabigatran etexilate</b> is rapidly converted to active dabigatran by plasma/hepatic esterases; because &lt;10% undergoes hepatic glucuronidation, elimination depends mainly on renal function. In older patients or those with renal impairment, the dose is adjusted according to eGFR (the book lists the following contraindication: <code>eGFR &lt; 30 mL/min/1.732 m²</code>). Bleeding, particularly intracranial haemorrhage, is less common than with warfarin. GI upset affects <b>up to 35%</b> of patients and can be troublesome during recovery after arthroplasty. [[K3 s. 380–381]]</li>
    <li><b>Interactions.</b> The book recommends avoiding ketoconazole, rifampicin, phenytoin and carbamazepine, reducing the dose of amiodarone and avoiding verapamil within 2 hours before dabigatran; PPIs can reduce absorption by <b>up to 25%</b>. For these reasons and because of its efficacy profile, it is not the most widely used of the NOACs. [[K3 s. 381]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How does dabigatran bind thrombin?</h3></div><div data-viz="a24c_dabigatran"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration. Activation of the prodrug and the binding pocket of thrombin are shown. [[K3 s. 380–381]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a24c-xa">
  <h2>Direct factor Xa inhibitors: rivaroxaban, apixaban and edoxaban</h2>
  <p class="intro">Three agents that block the final common pathway of the coagulation cascade by direct factor Xa inhibition differ in hepatic metabolism, biliary excretion and P-gp interactions. [[K3 s. 381–382]]</p>
  <ul class="ozet">
    <li><b>Rivaroxaban.</b> The dose for VTE prophylaxis is <b>10 mg 1× daily</b>. For VTE treatment it is <b>15 mg 2× daily for 21 days</b> followed by <b>20 mg 1× daily</b>. For AF it is <b>20 mg 1× daily</b>. Oral bioavailability is <b>80–100%</b> and onset of action is 2–3 hours. Hepatic CYP3A4 and CYP2J2 metabolise 70% of the drug. Its kinetics are predictable and do not vary with age, weight or sex. As for renal function, the book states that no dose reduction is needed when eGFR is &gt; 30. It should be avoided with ketoconazole; caution is needed with erythromycin, clarithromycin (level ↑) and CYP3A4 inducers (level ↓); even so, it has fewer interactions than dabigatran. Its bleeding profile is favourable compared with warfarin, and GI complaints are common. [[K3 s. 381]]</li>
    <li><b>Apixaban and edoxaban.</b> <b>Apixaban</b> is used at 2.5 mg 2×/day for VTE prophylaxis and 5 mg 2×/day in AF; its oral bioavailability is <b>50%</b> and it depends on CYP3A4 metabolism and, to a limited extent, on renal elimination (more on biliary elimination) (its effect begins predictably within a few hours; the book states that no dose adjustment is needed when eGFR is &gt; 30; interaction data are scarce, and CYP3A4 inducers may lower its level). <b>Edoxaban</b> is a once-daily alternative with no food interaction, but P-gp inhibitors (ketoconazole, erythromycin, verapamil, ciclosporin) markedly increase its level and the P-gp inducer rifampicin markedly lowers it. Compared with LMWH, dabigatran has equivalent rates of VTE and bleeding. Rivaroxaban causes fewer VTE events but more bleeding, and apixaban causes less bleeding with an equivalent VTE rate. Individual priorities guide drug choice. [[K3 s. 382]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How does P-glycoprotein change the edoxaban level?</h3></div><div data-viz="a24c_xa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration. The changes in transport and plasma level are qualitative. [[K3 s. 381–382]]</p></div>
  <div class="note plain"><b>Atlas note.</b> The book writes the unit as <code>1.732 m²</code>; the correct unit normalised to body surface area is <code>mL/min/1.73 m²</code>. A single eGFR &gt; 30 threshold is not sufficient for every indication; e.g. in AF, apixaban is reduced if two of the criteria age ≥80, weight ≤60 kg, creatinine ≥1.5 mg/dL are present.</div>
</section>

<section class="wrap blk ders-sec" id="a24c-izlem">
  <h2>NOAC monitoring, overdose and neuraxial anaesthesia</h2>
  <p class="intro">Tests that measure NOAC effect are limited; as the number of oral anticoagulants grows, planning a neuraxial block also becomes more complex. [[K3 s. 382–383]]</p>
  <ul class="ozet">
    <li><b>Laboratory and neuraxial planning.</b> Chromogenic anti-factor Xa assays, dilute thrombin time and ecarin-based clotting tests are limited by the lack of validated targets and standardisation. In suspected overdose, the book states that standard tests in the normal range may exclude a significant overdose, but if they are abnormal they cannot measure the degree of coagulopathy. For patients taking warfarin, the INR helps determine whether a neuraxial block can proceed. There is no reliable routine test for NOACs. Their half-lives vary with renal function, and the time to withhold treatment varies by indication (VTE prophylaxis or treatment of VTE or AF). <b>Consult the latest international guidelines</b>. [[K3 s. 382–384]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>What should be assessed before a neuraxial block?</h3></div><div data-viz="a24c_izlem"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The diagram shows the assessment routes described in the book. [[K3 s. 382–384]]</p></div>
  <div class="note plain"><b>Atlas note.</b> The book states that normal standard tests may exclude a significant overdose; however, the sensitivity of routine tests to NOACs depends on the drug and the reagent, and normal PT/aPTT results do not exclude therapeutic or even supratherapeutic levels, particularly with apixaban.</div>
</section>

<section class="wrap blk ders-sec" id="a24c-antidot">
  <h2>Reversal of NOAC effects: antidotes</h2>
  <p class="intro">At the time the book was written, several agents capable of reversing NOAC effect had entered use or were being evaluated: a specific antibody fragment, a modified recombinant factor Xa and an investigational molecule. [[K3 s. 382–383]]</p>
  <ul class="ozet">
    <li><b>Idarucizumab.</b> A humanised monoclonal antibody fragment that binds dabigatran and its metabolites specifically and irreversibly; its effect begins within 30 min and lasts 24 hours in most patients. The book states that it is given at an IV dose of 2.5 g (can be repeated once). Renal failure increases exposure to renally excreted idarucizumab and also raises dabigatran levels. Store idarucizumab in a refrigerator and use it <b>within 6 hours</b> of exposure to light. [[K3 s. 383]]</li>
    <li><b>Andexanet alfa and ciraparantag.</b> <b>Andexanet alfa</b> is recombinant human factor Xa whose active serine has been replaced with alanine and whose Gla domain has been removed, with no enzymatic activity; it binds rivaroxaban, apixaban and edoxaban with an affinity similar to that of native factor Xa, and also reverses <b>fondaparinux completely</b> and <b>LMWH partly</b>. The 100/200 mg vials, stored in a refrigerator, are reconstituted; because its t½ is 1 hour, it is given as a 400 mg bolus over 10 min + a 480 mg infusion over 120 min (both doses can be increased 2× depending on the timing and size of the last factor Xa inhibitor dose). In studies DVT (6%), ischaemic stroke (5%), acute MI (3%) and, in the same list, pneumonia (5%) were observed (not in healthy volunteers). <b>Ciraparantag</b> is a cationic \"universal antidote\" candidate that has been shown to bind UFH, LMWH, direct thrombin inhibitors and direct factor Xa inhibitors but is still at the clinical investigation stage. [[K3 s. 383]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Where does the antidote bind the anticoagulant?</h3></div><div data-viz="a24c_antidot"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration. The size ratios between the molecules are not to scale. [[K3 s. 383]]</p></div>
  <div class="note plain"><b>Atlas note.</b> The book gives idarucizumab as 2.5 g (repeated once); the standard recommended dose is two consecutive 2.5 g vials, 5 g in total. Pneumonia, mentioned in the andexanet alfa paragraph in the same list as the other thrombotic events, is not a thromboembolic event but a separate commonly reported adverse reaction. [[K3 s. 383]]</div>
</section>

<section class="wrap blk ders-sec" id="a24c-fibrinolitik">
  <h2>Fibrinolytic drugs: streptokinase, alteplase and urokinase</h2>
  <p class="intro">Fibrinolytic agents lyse established arterial or venous clots by converting plasminogen to active plasmin. [[K3 s. 384]]</p>
  <ul class="ozet">
    <li><b>Streptokinase, alteplase and urokinase.</b> <b>Streptokinase</b>, an enzyme of group C β-haemolytic streptococci, is used for acute MI, peripheral arterial occlusion, PE and DVT. An IV loading dose neutralises antibodies from previous infection and is followed by an infusion (the antibody complex is rapidly cleared, the plasminogen complex is broken down into small fragments); active internal bleeding, recent stroke and severe HT are contraindications; it can cause reperfusion arrhythmia/hypotension and, because it is highly antigenic, an alternative should be sought <b>between 5 days and 12 months</b> after previous exposure. <b>Alteplase (rt-PA)</b> is a glycoprotein that is activated only when bound to fibrin and causes less systemic fibrinolysis than streptokinase. <b>Urokinase</b>, formerly obtained from male urine, is now obtained from kidney cell cultures or produced as recombinant pro-urokinase. It is non-antigenic and is used to lyse clots in AV shunts and to treat hyphaema with a persistent clot. [[K3 s. 384]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Plasmin formation and dissolution of the fibrin mesh</h3></div><div data-viz="a24c_fibrinolitik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration. Breaks in the fibrin strands show clot lysis. [[K3 s. 384]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a24c-p1">
  <h2>Part I · Multiple true–false</h2><p>Judge each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far24c-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24c-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a24c-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>An elderly patient taking a NOAC (dabigatran or apixaban) for atrial fibrillation needs emergency surgery or a neuraxial block; in addition, the use of streptokinase in the emergency department is being considered. Explain the differences in elimination between dabigatran and apixaban, NOAC monitoring, the effects/risks of idarucizumab and andexanet alfa, and the limit for re-using streptokinase.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Dabigatran is eliminated mainly by the kidney with &lt;10% glucuronidation (contraindicated when eGFR is &lt; 30, PPIs can reduce absorption by ≤25%); apixaban has 50% bioavailability, undergoes CYP3A4 metabolism and relies more on biliary excretion (it is edoxaban that interacts markedly with P-gp inhibitors/inducers). [[K3 s. 380–382]]</li>
    <li>Before a neuraxial block there is no reliable routine test as there is for warfarin (chromogenic anti-Xa assays, dilute TT and ecarin-based tests are not standard; Atlas note: a normal PT/aPTT does not exclude apixaban); use current guidelines to determine how long to withhold the drug, taking the indication and renal function into account. [[K3 s. 382–384]]</li>
    <li>Idarucizumab is a mAb fragment that binds dabigatran irreversibly (30 min onset, 24 h duration; IV 2.5 g, can be repeated once; refrigerator, 6 h if exposed to light). [[K3 s. 383]]</li>
    <li>Andexanet alfa is a modified rFXa; it binds rivaroxaban, apixaban and edoxaban, fully reverses fondaparinux and partly reverses LMWH (400 mg + 480 mg infusion, can be increased 2×; prothrombotic risk of DVT/stroke/MI). [[K3 s. 383]]</li>
    <li>Streptokinase is highly antigenic; between 5 days and 12 months after previous exposure an alternative is preferred (e.g. fibrin-selective alteplase or non-antigenic urokinase). [[K3 s. 384]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> On the common coagulation pathway, show the targets Factor IIa (dabigatran → idarucizumab), Factor Xa (rivaroxaban, apixaban, edoxaban → andexanet alfa) and plasminogen→plasmin (streptokinase, alteplase, urokinase) in a single flow diagram. [[K3 s. 380–384]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Why is andexanet alfa given as a bolus + continuous infusion over a short period? How do rivaroxaban, apixaban and dabigatran compare with LMWH for VTE/bleeding? [[K3 s. 382–383]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a24c-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Dabigatran is a direct thrombin inhibitor (less than 10% glucuronidation, contraindicated when eGFR is &lt; 30, GI complaints ≤35%, PPIs can reduce absorption by ≤25%). [[K3 s. 380–381]]</li>
    <li>Rivaroxaban (80–100%, 70% CYP3A4), apixaban (50%, CYP3A4/biliary) and edoxaban (P-gp interactions) offer a different VTE/bleeding balance compared with LMWH. [[K3 s. 381–382]]</li>
    <li>For neuraxial block and overdose there is no standard routine test for NOACs; international guidelines are followed. [[K3 s. 382–384]]</li>
    <li>Idarucizumab binds dabigatran (30 min/24 h, use within 6 h of light exposure), andexanet alfa binds direct Xa inhibitors, fully reverses fondaparinux and partly reverses LMWH (prothrombotic risk). [[K3 s. 383]]</li>
    <li>Streptokinase is antigenic (use an alternative from 5 days to 12 months after exposure); alteplase is activated by binding to fibrin, urokinase is not antigenic (AV shunt, hyphaema). [[K3 s. 384]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="24c"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/24b">← 24b · Heparins, protamine and warfarin</a><a href="#/dersler/farmakoloji/24d">Next: 24d · Antifibrinolytics →</a></nav>
</section>`,
};
