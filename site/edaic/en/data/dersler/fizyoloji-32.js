/* Fizyoloji Bölüm 32 · Kardiyak iskemi (K1 İngilizce baskı s. 141–144).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz32-1'] = {
  no: 1, kok: 'Myocardial oxygen balance, acute coronary syndrome and the diagnosis of MI:', kagit: 'Paper A · physiology, Chapter 32', kaynak: '[[K1 s. 141]]',
  onermeler: [
    { t: 'The oxygen extraction ratio of the heart is about 15%, so it meets increased demand by increasing extraction.', d: false, n: 'False. The OER of the heart is ≈ 60% and close to maximal; 15% is the value for the kidney. The heart meets increased demand by increasing flow through coronary vasodilatation. [[K1 s. 141]]' },
    { t: 'During exercise, myocardial oxygen consumption can rise up to fivefold.', d: true, n: 'True. Normally coronary blood flow keeps pace with this rise through vasodilatation; if a stenosis limits flow, V̇O₂ and ḊO₂ become mismatched and ischaemia develops. [[K1 s. 141]]' },
    { t: 'Acute coronary syndrome also includes ischaemia without evidence of myocyte necrosis (unstable or crescendo angina).', d: true, n: 'True. ACS covers three conditions: STEMI, NSTEMI and myocardial ischaemia without evidence of necrosis. [[K1 s. 141]]' },
    { t: 'A serum cardiac troponin concentration above the upper reference limit is sufficient on its own to diagnose MI.', d: false, n: 'False. The raised troponin must be accompanied by at least one of the following criteria: typical anginal symptoms, new ST/T change or new LBBB, pathological Q waves, or a new regional wall motion abnormality on echocardiography. [[K1 s. 141]]' },
    { t: 'A raised troponin level and a new regional wall motion abnormality on echocardiography together meet the diagnostic criteria for MI.', d: true, n: 'True. This is one of the four criteria that may accompany a raised troponin. [[K1 s. 141]]' },
  ],
};
VERI.sorular['fiz32-2'] = {
  no: 2, kok: 'Cardiac pain, silent MI and the classification of MI:', kagit: 'Paper A · physiology, Chapter 32', kaynak: '[[K1 s. 141–142]]',
  onermeler: [
    { t: 'The unmyelinated afferent sympathetic neurones that carry ischaemic pain from the heart pass through the cardiac plexus and synapse in the dorsal horn of the spinal cord.', d: true, n: 'True. When the spinal cord receives intense input from a viscus, it interprets the signal as coming from the dermatome whose afferent fibres synapse in the same spinal segment: referred pain. [[K1 s. 141–142]]' },
    { t: 'Silent MI is not an important problem in heart transplant recipients because atherosclerosis in the graft coronary arteries is slowed.', d: false, n: 'False. The donor heart is completely denervated, so there is no pathway for ischaemic pain, and atherosclerosis in the graft coronary arteries is accelerated; silent MI is therefore genuinely important. [[K1 s. 142]]' },
    { t: 'Silent MI has a markedly lower mortality than recognised MI.', d: false, n: 'False. Silent MI is as important a clinical event as recognised MI; the mortality of the two is similar. [[K1 s. 142]]' },
    { t: 'Type 4 MI is associated with percutaneous coronary intervention and type 5 MI with cardiac surgery.', d: true, n: 'True. Type 1 MI results from a primary coronary event, type 2 MI from increased oxygen demand or reduced oxygen supply in the context of another acute illness, and type 3 is unexpected cardiac death with symptoms suggestive of MI. [[K1 s. 142]]' },
    { t: 'Partial occlusion of a coronary artery typically causes a transmural MI with ST elevation.', d: false, n: 'False. Partial occlusion causes a partial-thickness (subendocardial) MI with ST depression and/or T wave inversion on the ECG; full-thickness MI with ST elevation results from complete occlusion. [[K1 s. 142]]' },
  ],
};
VERI.sorular['fiz32-3'] = {
  no: 3, kok: 'The ECG of ischaemia, its treatment and reperfusion injury:', kagit: 'Paper A · physiology, Chapter 32', kaynak: '[[K1 s. 142–144]]',
  onermeler: [
    { t: 'Inferior wall ischaemia affects leads I, aVL, V5 and V6.', d: false, n: 'False. These leads reflect the lateral wall (circumflex artery territory). Leads II, III and aVF reflect the inferior wall, which is supplied by the right coronary and posterior interventricular arteries. [[K1 s. 142]]' },
    { t: 'STEMI or new-onset LBBB requires urgent primary PCI; if PCI cannot be performed immediately, pharmacological thrombolysis can be given in the interim.', d: true, n: 'True. Dual antiplatelet therapy (aspirin + an ADP/P2Y inhibitor such as ticagrelor) is needed to prevent re-occlusion; an example of a thrombolytic agent is recombinant tissue plasminogen activator. [[K1 s. 143]]' },
    { t: 'Accelerated idioventricular rhythm is common in the catheter laboratory after reperfusion and is generally well tolerated.', d: true, n: 'True. Ventricular ectopy and VT can occur in the following hours, so the patient is monitored in the cardiac intensive care unit after primary PCI. [[K1 s. 144]]' },
    { t: 'Myocardial stunning results from cytosolic Ca²⁺ overload and can resolve with good reperfusion and time.', d: true, n: 'True. It can cause symptoms of heart failure; early echocardiography is rarely useful for assessing long-term function. [[K1 s. 144]]' },
    { t: 'Occluding the brachial artery can also provide preconditioning of the myocardium.', d: true, n: 'True. This is called remote preconditioning; direct occlusion of a coronary artery is not required. In coronary artery bypass surgery, isoflurane mimics preconditioning pharmacologically (anaesthetic preconditioning). [[K1 s. 144]]' },
  ],
};

const D32_NAV = [
  ['d32-oer', 'Oxygen balance'], ['d32-aks', 'ACS and diagnosis'], ['d32-belirti', 'Symptoms and pain'],
  ['d32-tip', 'Types of MI'], ['d32-ekg', 'EKG'], ['d32-tedavi', 'Treatment and injury'],
  ['d32-iri', 'Reperfusion injury'], ['d32-onkos', 'Preconditioning'],
  ['d32-p1', 'Part I'], ['d32-p2', 'Part II'], ['d32-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/32'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 32', baslik: 'Cardiac ischaemia',
  lede: 'Myocardial ischaemia occurs when the oxygen demand of the heart exceeds what coronary flow can deliver. This chapter covers the oxygen extraction of the heart, acute coronary syndrome and the diagnosis of MI, symptoms and referred pain, the types of MI and ECG findings, treatment, ischaemia–reperfusion injury and preconditioning. [[K1 s. 141–144]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D32_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d32-oer">
  <h2>Why the heart is vulnerable to ischaemia: oxygen extraction</h2>
  <p class="intro">Even at rest the heart extracts most of the oxygen delivered to it; it can meet increased demand only by increasing coronary flow, and when flow is limited by a stenosis, ischaemia develops. [[K1 s. 141]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Supply and demand: exercise and coronary stenosis</h3></div>
    <div data-viz="f32_oer"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> The OER of the heart is ≈ 60%, close to maximal; compare with the other organs. Increase the exercise intensity, then add a stenosis. [[K1 s. 141]]</p>
    <p class="viz-foot">Model: demand and flow are shown as multiples of rest; the flow limits of the stenosis are schematic. Organ OER values [[K1 s. 141]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>The oxygen extraction ratio (OER) is the ratio of oxygen consumption (V̇O₂) to oxygen delivery (ḊO₂) (Chapter 17). In the heart it is ≈ 60%; in the liver ≈ 50%, in the kidney ≈ 15%, and in skeletal muscle between 10% and 100% depending on activity. [[K1 s. 141]]</p>
    <p>During exercise, myocardial V̇O₂ rises up to fivefold. Because extraction is already high, this increase is met by increased flow through coronary vasodilatation (Chapter 27). If coronary artery stenosis limits flow, V̇O₂ and ḊO₂ become mismatched: myocardial ischaemia. [[K1 s. 141]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In Chapter 27 the book gives the resting extraction of the heart as ≈ 70% and that of resting skeletal muscle as 25% [[K1 s. 114]]; both chapters describe resting myocardial extraction as "close to maximal". Because some oxygen always remains in venous blood, the OER never actually reaches 100%.</div>
</section>

<section class="wrap blk ders-sec" id="d32-aks">
  <h2>Acute coronary syndrome and the diagnosis of MI</h2>
  <p class="intro">Acute coronary syndrome (ACS) is a spectrum arising from acute interruption of myocardial perfusion; the diagnosis of myocardial infarction (MI) requires evidence of necrosis in the appropriate clinical setting. [[K1 s. 141]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Troponin, criteria, ST segment: which diagnosis?</h3></div>
    <div data-viz="f32_aks"></div>
    <p class="viz-cap" aria-live="polite"><b>Create a patient scenario.</b> Select the troponin level, any accompanying criteria and the ST-segment finding to see the diagnosis and its rationale. [[K1 s. 141]]</p>
    <p class="viz-foot">A schematic decision tool following the book's definitions; it does not replace a clinical guideline.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>ACS covers three conditions: ST-elevation MI (STEMI), non-ST-elevation MI (NSTEMI) and ischaemia without evidence of myocyte necrosis (unstable or crescendo angina). [[K1 s. 141]]</p>
    <p>In practice diagnosing MI requires a serum cardiac troponin concentration (troponin T or I) above the upper reference limit accompanied by <b>at least one</b> of the following criteria: [[K1 s. 141]]</p>
    <ul>
      <li>typical anginal symptoms;</li>
      <li>new, significant and possibly dynamic ST segment or T wave change on the ECG, or new left bundle branch block (LBBB);</li>
      <li>pathological Q waves in established infarction;</li>
      <li>new regional wall motion abnormality on echocardiography.</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d32-belirti">
  <h2>Symptoms, referred pain and silent MI</h2>
  <p class="intro">Pain from the heart is felt in the territory of the skin afferents that enter the same spinal segment; if this pathway is disrupted, MI may be clinically silent. [[K1 s. 141–142]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The pathway of referred cardiac pain</h3></div>
    <div data-viz="f32_yansiyan"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Ischaemia.</b> The ischaemic myocytes stimulate the unmyelinated afferent sympathetic neurones that innervate the heart. Follow the steps, then change the patient group. [[K1 s. 142]]</p>
    <p class="viz-foot">Schematic drawing; the spinal segments and the dermatome area are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>The most common symptom is severe pain in the centre of the chest: tightness, pressure or constriction. The classic radiation is to the left arm, neck or lower jaw; it can also radiate to the right arm, shoulder, back or upper abdomen. Autonomic features (sweating, nausea, vomiting), dyspnoea, syncope and fatigue may accompany it. In women the presentation is more often atypical; presentation and diagnosis may be delayed. [[K1 s. 141]]</p>
    <p>Visceral pain is referred to the body surface. The heart is innervated by efferent sympathetic and parasympathetic fibres (Chapter 59) as well as by unmyelinated afferent sympathetic neurones. Ischaemia initiates action potentials in these neurones; the impulses travel through the cardiac plexus, and the afferent neurones synapse in the dorsal horn of the spinal cord. When the spinal cord receives intense input from a viscus, it is thought to interpret the signal as coming from the dermatome whose afferents synapse at the same segment. [[K1 s. 141–142]]</p>
    <p><b>Silent MI.</b> Up to half of MIs occur without symptoms or with atypical symptoms, and the opportunity for early treatment is missed; most of these patients develop pathological Q waves. Silent MI is as important as recognised MI, and its mortality is similar. Particularly at risk are: diabetics (autonomic neuropathy can impair afferent sympathetic conduction) and heart transplant recipients (the donor heart is completely denervated, so there is no pathway for the pain signal; because atherosclerosis in the graft coronary arteries is accelerated, this is genuinely important). [[K1 s. 141–142]]</p>
  </div>
  <div class="note" style="margin-top:12px"><b>Under anaesthesia</b> the patient cannot complain of chest pain; ischaemia is revealed by clinical signs: ECG changes, cardiovascular instability, arrhythmias, hypoxia and raised airway pressures due to pulmonary oedema, and regional wall motion abnormalities if transoesophageal echo is used. [[K1 s. 141]]</div>
</section>

<section class="wrap blk ders-sec" id="d32-tip">
  <h2>The five types of MI and the degree of occlusion</h2>
  <p class="intro">MI is divided into five types; most cases begin with spontaneous rupture of an atheromatous plaque and thrombus formation on top of it. [[K1 s. 142]]</p>
  <div class="viz">
    <div class="viz-head"><h3>From plaque rupture to infarction: partial and complete occlusion</h3></div>
    <div data-viz="f32_tikanma"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Plaque rupture.</b> The atheromatous plaque ruptures spontaneously; thrombus forms rapidly around the damaged lumen. Change the degree of occlusion. [[K1 s. 142]]</p>
    <p class="viz-foot">Schematic model; the transition between occlusion and depth of damage is representative, and the book gives no threshold.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Complete occlusion causes a full-thickness MI with ST elevation on the ECG; partial occlusion causes a partial-thickness (subendocardial) MI with ST depression and/or T wave inversion on the ECG. [[K1 s. 142]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Type</th><th>Definition</th></tr></thead>
      <tbody>
        <tr><th>1</th><td>primary coronary event: atherosclerotic plaque rupture or coronary dissection</td></tr>
        <tr><th>2</th><td>ischaemia due to increased oxygen demand or decreased supply in the context of another acute illness</td></tr>
        <tr><th>3</th><td>unexpected cardiac death with symptoms suggestive of MI</td></tr>
        <tr><th>4</th><td>associated with percutaneous coronary intervention (PCI)</td></tr>
        <tr><th>5</th><td>associated with cardiac surgery</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d32-ekg">
  <h2>Clinical importance: extent and site of ischaemia on the ECG</h2>
  <p class="intro">The ECG is the key investigation in diagnosing acute ischaemia and infarction; the depth of the changes and the leads in which they appear roughly predict the extent and site of damage, the occluded artery and possible complications. [[K1 s. 142]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Wall, lead and artery</h3></div>
    <div data-viz="f32_ekg"></div>
    <p class="viz-cap" aria-live="polite"><b>Choose a region.</b> The affected leads, the supplying artery and the expected complication are highlighted. [[K1 s. 142–143]]</p>
    <p class="viz-foot">Schematic heart and 12-lead layout; the matches are the book's "rough guide" [[K1 s. 142]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Both depolarisation (Q waves, bundle branch blocks) and repolarisation (ST segment, T wave) of ischaemic myocardium can be disrupted. Matching Einthoven's triangle (Chapter 58) to the site of the damaged myocardium and its artery predicts the angiographic appearance. Extent: subendocardial ischaemia/infarction gives ST depression, subepicardial or transmural infarction gives ST elevation. [[K1 s. 142]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Region</th><th>Leads</th><th>Artery</th><th>Key point</th></tr></thead>
      <tbody>
        <tr><th>Inferior</th><td>II, III, aVF</td><td>right coronary (RCA), posterior interventricular</td><td>The RCA often supplies the SA and AV nodes: hypotension, bradycardia; complete heart block is a common presentation of inferior STEMI</td></tr>
        <tr><th>Left main</th><td>widespread ST depression (often I, II, V4–6), ST elevation in aVR</td><td>left main stem</td><td>widespread ischaemia</td></tr>
        <tr><th>Lateral</th><td>I, aVL, V5, V6</td><td>circumflex</td><td>left ventricular (LV) dysfunction</td></tr>
        <tr><th>Septal</th><td>V1, V2</td><td>septal branch of the left anterior descending artery (LAD)</td><td>The bundle of His lies in the septum: LBBB</td></tr>
        <tr><th>Apical</th><td>V3, V4</td><td>distal LAD or, in a right-dominant circulation, the posterior interventricular artery</td><td>mural thrombus</td></tr>
        <tr><th>Anterior</th><td>up to eight: I, aVL, V1–V6</td><td>LAD</td><td>a large part of the LV: severe LV dysfunction, ventricular septal defect, aneurysm</td></tr>
        <tr><th>Posterior</th><td>ST depression in V1–V4; difficult to diagnose</td><td>circumflex, posterior interventricular</td><td>LV dysfunction</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> ST depression in V1–V4 (often with a tall R) is the mirror image of posterior ST elevation; posterior leads (V7–V9) show the elevation directly. Current guidelines regard isolated posterior MI as a STEMI equivalent and recommend urgent reperfusion.</div>
</section>

<section class="wrap blk ders-sec" id="d32-tedavi">
  <h2>Treatment of type 1 MI; type 2 MI and myocardial injury</h2>
  <p class="intro">If the cause of the raised troponin is a coronary plaque (type 1 MI), treatment is chosen according to the ECG; if there is no plaque (type 2 MI or myocardial injury), there is no specific coronary treatment. [[K1 s. 143]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Troponin raised: which path?</h3></div>
    <div data-viz="f32_yol"></div>
    <p class="viz-cap" aria-live="polite"><b>Choose a branch.</b> The path from cause to treatment is highlighted on the map. [[K1 s. 143]]</p>
    <p class="viz-foot">Schematic flow; the drug names are the book's examples.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p><b>Type 1 MI</b> is an interruption of perfusion due to coronary artery pathology. <b>STEMI or new LBBB</b> is an emergency: immediate primary PCI; the thrombus is removed and the occluded artery is reopened by angioplasty and stenting. Dual antiplatelet therapy (aspirin + an ADP/P2Y inhibitor such as ticagrelor) prevents re-occlusion. If PCI cannot be performed immediately, pharmacological thrombolysis (e.g. recombinant tissue plasminogen activator) can be given in the interim. [[K1 s. 143]]</p>
    <p><b>NSTEMI</b> is managed with antiplatelets and low molecular weight heparin. Urgent coronary angiography looks for stentable stenoses; the TIMI (Thrombolysis in Myocardial Infarction) risk score can guide the urgency of angioplasty. [[K1 s. 143]]</p>
    <p><b>Myocardial injury.</b> With high-sensitivity troponin assays it has become clear that troponin can be released from myocardium under severe physiological stress without necrosis. Causes: sepsis, myocarditis, catecholamine surge (e.g. after subarachnoid haemorrhage), right ventricular strain (e.g. acute pulmonary embolism). [[K1 s. 143]]</p>
    <p>Type 2 MI and myocardial injury overlap to a large extent; according to the book there is no definition that clearly separates them. In a septic patient with a raised troponin the distinction is academic: both have a poor prognosis, and because the cause is not a plaque, neither is suitable for specific treatment (e.g. angioplasty). [[K1 s. 143]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The Fourth Universal Definition of MI (2018) separates two concepts: at least one troponin value above the 99th percentile upper reference limit is myocardial injury; a rise and fall in troponin accompanied by clinical evidence of acute ischaemia indicates MI. These criteria also apply to type 2 MI.</div>
</section>

<section class="wrap blk ders-sec" id="d32-iri">
  <h2>Ischaemia–reperfusion injury</h2>
  <p class="intro">Blood supply must be restored to prevent necrosis, but reperfusion itself also causes damage: cardiac ischaemia–reperfusion injury (IRI). [[K1 s. 143]]</p>
  <div class="viz">
    <div class="viz-head"><h3>From ischaemia to reperfusion: how does the injury develop?</h3></div>
    <div data-viz="f32_iri"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Ischaemia.</b> Tissue metabolism slows, which gives relative protection against damage; protective factors such as free radical scavengers may be depleted. Follow the steps. [[K1 s. 143]]</p>
    <p class="viz-foot">Schematic process; the steps follow the order in the book, with no time scale.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Blood supply returns through PCI and/or thrombolysis, the end of cardioplegic bypass, or recovery of mean arterial pressure. Metabolism restarts: inflammation, cytosolic ion imbalance and reactive oxygen species (ROS) appear, nitric oxide falls and vessels constrict. The result is microvascular endothelial damage through thrombosis and embolisation, and damage to myocytes directly or through apoptosis. IRI is most often associated with STEMI; it also occurs in other organs, such as the brain after a stroke. [[K1 s. 143–144]]</p>
    <ul>
      <li><b>Arrhythmias</b> (atrial and ventricular; ion imbalance and ROS): accelerated idioventricular rhythm is common in the catheter laboratory and well tolerated; ventricular ectopy and VT can appear in the following hours, hence monitoring in the cardiac intensive care unit after primary PCI. Most settle spontaneously; scar can predispose to permanent rhythm disturbance. [[K1 s. 144]]</li>
      <li><b>Contractile dysfunction</b> (stunned myocardium, or myocardial stunning): cytosolic Ca²⁺ overload; symptoms of heart failure can resolve with good reperfusion and time. Early echocardiography is rarely useful for assessing long-term function. [[K1 s. 144]]</li>
      <li><b>Microvascular damage:</b> inflammation, leucocyte debris, thrombosis, embolism and myocardial oedema prevent perfusion of the tissue even though the artery has been opened: "no-reflow"; the long-term outcome is poor. [[K1 s. 144]]</li>
    </ul>
    <p>None of the proposed treatments has firm evidence: ischaemic preconditioning, therapeutic hypothermia, therapeutic hyperoxaemia, anti-inflammatory drugs, free radical scavengers. [[K1 s. 144]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d32-onkos">
  <h2>Ischaemic preconditioning</h2>
  <p class="intro">Ischaemic preconditioning is deliberate, controlled ischaemia to protect the myocardium against future ischaemia; it is largely an experimental technique. [[K1 s. 144]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Preconditioning and infarct size</h3></div>
    <div data-viz="f32_onkos"></div>
    <p class="viz-cap" aria-live="polite"><b>No preconditioning.</b> Prolonged coronary occlusion leaves a large infarct. Choose a preconditioning route. [[K1 s. 144]]</p>
    <p class="viz-foot">Schematic; infarct size is reduced in experimental studies, and the book gives no magnitude.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>The mechanism is not fully understood; the possibilities are genetic/energetic cellular changes, ischaemic metabolites (e.g. adenosine) and paracrine factors (e.g. endogenous opioids). In experimental studies it reduces infarct size and complications. [[K1 s. 144]]</p>
    <p>It is not necessary to occlude a coronary artery: occluding the brachial artery gives a similar benefit (<b>remote preconditioning</b>). The effect can also be mimicked pharmacologically; isoflurane in coronary artery bypass surgery is an example (<b>anaesthetic preconditioning</b>). [[K1 s. 144]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d32-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is mostly tested through numbers and matching: organ OER values, the three components of ACS, the rule of troponin + one criterion for the diagnosis of MI, the pathway of referred pain, the risk groups for silent MI, the five MI types, complete/partial occlusion and ST change, the region–lead–artery matching, treatment of type 1 MI, type 2 MI and myocardial injury, the three complications of reperfusion injury, and the types of preconditioning. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz32-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz32-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz32-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d32-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Why is the heart so prone to ischaemia? How would you recognise myocardial ischaemia in an anaesthetised patient? What do ECG changes tell you about the site of ischaemia, and why can reperfusion be harmful?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Supply–demand.</b> OER = V̇O₂ / ḊO₂; in the heart ≈ 60%, close to maximal (liver ≈ 50%, kidney ≈ 15%). In exercise V̇O₂ rises fivefold and is met by coronary vasodilatation; if a stenosis limits flow, ischaemia. [[K1 s. 141]]</li>
    <li><b>ACS and diagnosis.</b> STEMI, NSTEMI, unstable/crescendo angina. MI = troponin (T or I) above the upper reference limit + at least one criterion: typical symptoms, new ST/T change or LBBB, pathological Q waves, new regional wall motion abnormality. [[K1 s. 141]]</li>
    <li><b>Recognition under anaesthesia.</b> The patient cannot report chest pain. Look for ECG changes, cardiovascular instability, arrhythmias, hypoxia and raised airway pressure due to pulmonary oedema, regional wall motion abnormality on TOE. Add the pathway of referred pain and the risk groups for silent MI (diabetes, heart transplant). [[K1 s. 141–142]]</li>
    <li><b>Classification and mechanism.</b> Five types; most cases result from plaque rupture and thrombus formation. Complete occlusion: transmural MI, ST elevation; partial occlusion: subendocardial MI, ST depression and/or T-wave inversion. [[K1 s. 142]]</li>
    <li><b>Site from the ECG.</b> Inferior II, III, aVF (RCA: bradycardia, complete heart block); lateral I, aVL, V5–6 (circumflex); septal V1–2 (LBBB); apical V3–4 (mural thrombus); anterior at most eight leads (LAD: severe LV dysfunction, VSD, aneurysm); posterior ST depression in V1–4; left main widespread ST depression + aVR elevation. [[K1 s. 142–143]]</li>
    <li><b>Treatment and type 2.</b> STEMI/new LBBB: primary PCI, dual antiplatelet therapy; thrombolysis if needed. NSTEMI: antiplatelet therapy + LMWH, urgent angiography, TIMI score. Type 2 MI and myocardial injury (sepsis, myocarditis, SAH, PE) overlap, have a poor prognosis, and are not suitable for angioplasty. [[K1 s. 143]]</li>
    <li><b>Reperfusion injury and preconditioning.</b> Inflammation, ion imbalance, ROS, reduced NO → endothelial and myocyte damage; arrhythmia, stunned myocardium, no-reflow. Preconditioning (direct, remote, anaesthetic with isoflurane) reduces infarct size experimentally. [[K1 s. 143–144]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting an answer with a diagram [[S6 s. 11]]. Here the most efficient drawing is a schematic section of the heart: the areas of subendocardial and transmural damage in the left ventricular wall, with two small ECG complexes beside it, "partial occlusion → ST depression" and "complete occlusion → ST elevation". Below it add the three arteries (RCA, LAD, circumflex) and the lead group of each.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why can the heart not meet increased demand by extraction? Why can MI be clinically silent in a diabetic patient? Why is bradycardia seen in inferior STEMI? How do you distinguish type 2 MI from myocardial injury in a septic patient with a raised troponin? Which rhythms do you expect after reperfusion? What is anaesthetic preconditioning? All the answers are in the sections above. [[K1 s. 141–144]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d32-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The OER of the heart is ≈ 60%, close to maximal; increased demand (V̇O₂ fivefold in exercise) can be met only by increased coronary flow, and if a stenosis prevents this, ischaemia develops. [[K1 s. 141]]</li>
    <li>ACS: STEMI, NSTEMI and ischaemia without necrosis (unstable/crescendo angina). The diagnosis of MI requires a raised troponin plus at least one of typical symptoms, new ST/T change or LBBB, pathological Q waves or a new wall motion abnormality. [[K1 s. 141]]</li>
    <li>Cardiac pain reaches the dorsal horn through unmyelinated afferent sympathetic fibres and is referred to the dermatome of the same segment. Up to half of MIs are silent or atypical; diabetics and heart transplant recipients are at risk, and mortality is similar to that of recognised MI. [[K1 s. 141–142]]</li>
    <li>Under anaesthesia, ischaemia is revealed by the ECG, instability, arrhythmia, hypoxia, raised airway pressure and wall motion abnormality on TOE. [[K1 s. 141]]</li>
    <li>There are five types of MI; most cases result from plaque rupture and thrombus formation. Complete occlusion causes transmural MI and ST elevation, partial occlusion causes subendocardial MI and ST depression/T-wave inversion. [[K1 s. 142]]</li>
    <li>The leads show the site and the artery: inferior II, III, aVF (RCA), lateral I, aVL, V5–6 (circumflex), septal V1–2, apical V3–4, anterior at most eight leads (LAD), posterior ST depression in V1–4. [[K1 s. 142–143]]</li>
    <li>STEMI or new LBBB: urgent primary PCI and dual antiplatelet therapy; NSTEMI: antiplatelet therapy, LMWH, urgent angiography. Type 2 MI and myocardial injury overlap, have a poor prognosis, and are not suitable for angioplasty. [[K1 s. 143]]</li>
    <li>Reperfusion injury causes arrhythmia, stunned myocardium and no-reflow; no treatment has firm evidence. Preconditioning (direct, remote, anaesthetic) reduces infarct size in experimental studies. [[K1 s. 144]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="32"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/31">← Chapter 31 · Cardiac pressure–volume loops</a>
    <a href="#/dersler/fizyoloji/33">Next: Chapter 33 · Systemic circulation →</a>
  </nav>
</section>`,
};
