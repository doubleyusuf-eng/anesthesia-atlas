VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl34b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const hazir34c = (window.KL_HAZIR || []).includes('34c');
  const NAV = [
    ['neden', 'Why will the bleeding not stop?'],
    ['mtp', 'Massive transfusion algorithm'],
    ['trombosit', 'Thrombocytopenia'],
    ['fibrinojen', 'Fibrinogen, factors V–VIII'],
    ['dik', 'DIC'],
    ['tedavi', 'Diagnosis and initial treatment'],
    ['yuk', 'Citrate, potassium, temperature'],
    ['tarama', 'Bleeding history'],
    ['organ', 'Drugs, liver, kidney'],
    ['kpb', 'CPB coagulopathy'],
    ['tik', 'Trauma (TIC)'],
    ['tromboz', 'Thrombophilia'],
    ['hit', 'HIT'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/34b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 34 · Lesson 34b · Miller supplement',
    baslik: 'Severe perioperative bleeding, massive transfusion algorithm, CPB-associated coagulopathy and trauma-induced coagulopathy (TIC)',
    lede: `In massive bleeding, coagulation is impaired by more than dilution alone: hypoperfusion, consumption, hypothermia and fibrinolysis may also play a part. This lesson shows how to distinguish between causes and select the first blood product. ${K8('1609–1613')} ${K8(1627)}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl34b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl34b-neden">
  <h2>Why does coagulation fail in massive bleeding?</h2>
  <p class="intro">Major trauma or blood loss sets off a series of coagulation disorders. One of them is consumptive coagulopathy arising from tissue hypoperfusion, which may be accompanied by protein C activation. ${K8(1609)} ${K8(1627)}</p>
  <p>The two most important factors are dilution of clotting factors by crystalloid, colloid and packed red blood cells (RBCs), and prolonged hypotension and hypoperfusion. A patient who receives adequate fluid and whose hypotension is not prolonged can tolerate several units of blood without developing coagulopathy. In a patient who remains hypotensive and receives many units of RBCs, a picture resembling disseminated intravascular coagulation (DIC) develops. ${K8(1609)}</p>
  ${sekil('sizinti', 'Where can signs of coagulopathy be seen in the patient?', K8(1609))}
  <p>Consider four possible causes of this bleeding: ${K8(1609)}</p>
  <ul>
    <li>dilutional thrombocytopenia ${K8(1609)}</li>
    <li>factor V or VIII deficiency ${K8(1609)}</li>
    <li>DIC-like syndrome ${K8(1609)}</li>
    <li>transfusion reaction. ${K8(1609)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34b-mtp">
  <h2>The massive transfusion algorithm: blood first, then numbers</h2>
  <p class="intro">In this historical example adapted from the San Francisco General Hospital (SFGH) protocol, the need for emergency blood is assessed first, then the response to two units and the blood loss. ${K8(1610)}</p>
  ${sekil('mtp', 'SFGH massive transfusion algorithm: which branch is your patient on?', `The transitions after the side branches and the reassessment loop are for teaching purposes. The source does not show a separate box for what to do once the PT threshold is exceeded. ${K8(1610)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <caption>Key figures in the algorithm ${K8(1610)}</caption>
    <thead><tr><th>Decision</th><th>Criterion</th><th>Action</th></tr></thead>
    <tbody>
      <tr><td>Preparation</td><td>Blood ready in the emergency department</td><td>4 units of group O Rh-positive RBCs; O Rh-negative for women. Send samples for a full blood count, platelet count, PT, PTT and fibrinogen ${K8(1610)}</td></tr>
      <tr><td>Group O blood</td><td>Blood pressure &lt;70 mmHg</td><td>2 units of RBCs. Take samples for PT, PTT and fibrinogen ${K8(1610)}</td></tr>
      <tr><td>Start the protocol</td><td>Blood pressure &lt;90 mmHg after 2 units of RBCs; blood loss = circulating blood volume</td><td>Review the laboratory results; track Hct, PT, PTT, fibrinogen and platelets on the flow sheet ${K8(1610)}</td></tr>
      <tr><td>Coagulopathy present</td><td>Laboratory result</td><td>4 units of fresh frozen plasma (FFP) + 6 packs of platelets ${K8(1610)}</td></tr>
      <tr><td>Haematocrit</td><td>&lt;30%</td><td>Give whole blood (preferred) or RBCs until Hct reaches 30% ${K8(1610)}</td></tr>
      <tr><td>INR</td><td>Usually &gt;2.0; &gt;1.7 for bleeding in the eye, brain or airway</td><td>Transfusion threshold ${K8(1610)}</td></tr>
      <tr><td>Platelets</td><td>Usually &lt;75,000/µL</td><td>6 packs if 25,000–50,000/µL ${K8(1610)}</td></tr>
      <tr><td>Fibrinogen</td><td>&lt;100 mg/dL</td><td>Transfusion threshold ${K8(1610)}</td></tr>
      <tr><td>Loss continues</td><td>Hct &lt;30% and the other thresholds</td><td>Transfuse to maintain the specified thresholds. The translation is unclear as to which products the 1:1 ratio refers to ${K8(1610)}</td></tr>
      <tr><td>Blood loss</td><td>Not expected to continue</td><td>Close the protocol ${K8(1610)}</td></tr>
    </tbody>
  </table></div>
  <p>If there is no indication for emergency transfusion, or if 2 units were enough, crystalloid is given and blood is chosen according to laboratory values. The effective blood volume is taken as 70–90 mL/kg. Hct stands for haematocrit, PT for prothrombin time, PTT for partial thromboplastin time and INR for international normalised ratio. ${K8(1610)}</p>
  <div class="note plain"><b>Atlas note.</b> The Hct target of 30% and the fibrinogen threshold of 100 mg/dL in the algorithm are outdated. ESAIC 2023 aims for Hb 7–9 g/dL in active bleeding, and in cardiac surgery recommends fibrinogen concentrate or cryoprecipitate if bleeding is accompanied by functional fibrinogen deficiency or a Clauss fibrinogen of ≤1.5 g/L (<a href="#/dersler/literatur/06">ESAIC 2023</a>).</div>

  <p>The definition of massive transfusion and its other risks are in <a href="#/dersler/klinik/25c">Lesson 25c</a>; the 1:1:1 component strategy and transfusion thresholds are in <a href="#/dersler/klinik/34a">Lesson 34a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-trombosit">
  <h2>Thrombocytopenia: the platelet count falls less than predicted but bleeding still occurs</h2>
  <p class="intro">Thrombocytopenia is a count below 150 × 10⁹/L or a fall of more than 50% from a previous measurement. In surgery, bleeding generally begins below 50 × 10⁹/L, and spontaneous bleeding below 10 × 10⁹/L. ${K8(1609)}</p>
  ${sekil('trombosit', 'Predicted and measured platelet counts after dilution', `Both data series were estimated from the graph. The dashed lines show the thresholds in the text. ${K8('1609–1611')}`)}
  <p>A unit stored for more than twenty-four hours contains few viable platelets. Immediately after infusion, the reticuloendothelial system traps and destroys platelets damaged during storage of whole blood at 4 °C. ${K8('1609–1610')} Even so, the measured count is higher than the calculated one: the spleen and bone marrow can release platelets into the circulation. Some of these do not work well. ${K8(1610)}</p>
  <ul>
    <li><strong>10–15 units:</strong> in previously healthy, acutely wounded soldiers the count fell below 100 × 10⁹/L after this amount. ${K8(1610)}</li>
    <li><strong>&lt;75 × 10⁹/L:</strong> this is the limit that indicates, with reasonable accuracy, when bleeding due to dilutional thrombocytopenia will occur. ${K8(1610)}</li>
    <li><strong>&lt;50–70 × 10⁹/L:</strong> coagulation is probably impaired because dilutional thrombocytopenia combines with DIC. ${K8(1611)}</li>
    <li><strong>Severe trauma:</strong> a higher count may be needed to “seal” damaged capillaries. Military and trauma hospitals tend to monitor the transfusion ratio rather than a rigid threshold. ${K8(1610)}</li>
  </ul>
  ${sekil('diyatez', 'After which unit is clinical bleeding expected?', `The number below each point indicates how many patients were studied. The percentages apply to this series only. ${K8(1612)}`)}
  <h3>Treat the patient, not the number</h3>
  <p>In chronic thrombocytopenia and leukaemia there may be no bleeding even when the count is below 15 × 10⁹/L. In acute thrombocytopenia, for example after transfusion, bleeding can occur at much higher counts; the reason is unknown. ${K8('1610–1611')} Most experts hold that platelets should not be given unless there is clinical coagulopathy. If DIC or sepsis is present, the contribution of the count to bleeding cannot be predicted. Guiding haemostatic treatment with TEG or ROTEM rather than the platelet count is becoming more common${hazir34c ? ' (<a href="#/dersler/klinik/34c">Lesson 34c</a>)' : ''}. ${K8(1611)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Choosing a platelet source ${K8(1612)}</caption>
    <thead><tr><th>Product</th><th>What does it provide?</th></tr></thead>
    <tbody>
      <tr><td>Fresh blood (&lt;6 hours)</td><td>The most platelets per unit; extremely effective in transfusion coagulopathy but logistically difficult. One unit of fresh whole blood has been found to be at least as effective as 8–10 units of platelets ${K8(1612)}</td></tr>
      <tr><td>Platelet-rich plasma</td><td>More than 80% of the platelets, in half the volume of a unit of blood ${K8(1612)}</td></tr>
      <tr><td>Platelet concentrate</td><td>In 50 mL, about 70% of the platelets in a unit of blood; this is what blood banks usually hold ${K8(1612)}</td></tr>
    </tbody>
  </table></div>
  <p>The choice depends on volume requirements, personal preference and laboratory staff. ${K8('1611–1612')} According to the book, in a 70 kg person, about 10 units of concentrate are needed to raise the count by 10 × 10⁹/L if there is no consumption. ${K8(1612)}</p>
  <div class="note plain"><b>Atlas note.</b> This dose is inconsistent. A single unit prepared from whole blood can be expected to raise the count by 5–10 × 10⁹/L; an apheresis unit is different (<a href="#/dersler/klinik/25b">Lesson 25b</a>).</div>
</section>

<section class="wrap blk ders-sec" id="kl34b-fibrinojen">
  <h2>Fibrinogen falls early; factors V and VIII are often sufficient</h2>
  <p class="intro">Fibrinogen is critical for an effective clot; it must be monitored and replaced in major bleeding. It falls markedly when blood loss is replaced with RBCs and crystalloid. When whole blood is given, it does not change in the absence of DIC. ${K8('1611–1612')}</p>
  ${sekil('fibrinojen', 'Fibrinogen as the blood volume exchanged increases', `The three curves show approximate values read from the graph. The whole-blood line and the fibrin network are schematic. ${K8('1612–1613')} The SFGH threshold belongs to the historical protocol. ${K8(1610)}`)}
  <p>Fibrinogen used to be given only as FFP and cryoprecipitate. Prospective studies in acquired bleeding report that lyophilised concentrate is the most effective way of supplementing it; extensive safety data are also accumulating. ${K8(1611)}${hazir34c ? ' Dosing and product choice are in <a href="#/dersler/klinik/34c">Lesson 34c</a>.' : ''}</p>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Labile factors in stored blood and surgical requirements ${K8(1611)}</caption>
    <thead><tr><th></th><th>Factor V</th><th>Factor VIII</th></tr></thead>
    <tbody>
      <tr><td>21 days of storage</td><td>50% of normal</td><td>30% of normal ${K8(1611)}</td></tr>
      <tr><td>35 days of storage</td><td>≈20%</td><td>≈20% ${K8(1611)}</td></tr>
      <tr><td>Sufficient for surgical haemostasis</td><td>5–20%</td><td>30% ${K8(1611)}</td></tr>
    </tbody>
  </table></div>
  <p>The source gives contradictory product names for the 21-day values. RBCs cannot be relied on as a source of factors V and VIII. Even during massive transfusion, levels of these factors rarely fall below the required threshold. For this reason, giving FFP for V and VIII alone is of doubtful benefit. ${K8(1611)}</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-dik">
  <h2>DIC: thrombosis and bleeding at the same time</h2>
  <p class="intro">In disseminated intravascular coagulation, a pathological response to the tissue factor/factor VIIa complex develops. Overactivity of the extrinsic pathway overwhelms the natural anticoagulants, and thrombin is generated within the vessels. ${K8(1627)}</p>
  ${sekil('dik', 'From trigger to consumption: DIC in the microcirculation', `Molecule and cell counts are schematic. ${K8(1611)} ${K8(1627)}`)}
  <ul>
    <li><strong>Triggers:</strong> trauma, amniotic fluid embolism, malignancy, sepsis, incompatible blood transfusion. ${K8(1627)} In most patients the specific cause is unclear. ${K8(1611)}</li>
    <li><strong>Initiation:</strong> hypoxic, acidotic tissue with sluggish blood flow probably releases thromboplastin, directly or via protein C. Tumour necrosis factor and endotoxin activate the system. ${K8(1611)}</li>
    <li><strong>Consumption:</strong> factors I, II, V, VIII and platelets are used up; the blood becomes unable to clot. ${K8(1611)}</li>
    <li><strong>Organ damage:</strong> accumulated fibrin impairs the microcirculation and causes ischaemic necrosis, most of all in the kidney. ${K8(1611)} The result is multiple organ dysfunction. ${K8(1627)}</li>
    <li><strong>Fibrinolysis:</strong> damaged tissue releases plasminogen activator; the fibrinolytic system is activated to break down the excess fibrin. If enough thromboplastin is circulating, the result is massive focal necrosis or more widespread activation. ${K8(1611)}</li>
  </ul>
  <p><strong>Diagnosis</strong> is based on both laboratory and clinical findings; no single test is sufficiently sensitive and specific. The typical picture is a fall in platelets, prolongation of PT, aPTT and thrombin time, and a rise in soluble fibrin and fibrin degradation products. In chronic DIC, screening tests may remain relatively normal while degradation products are high. ${K8(1627)}</p>
  <p><strong>The basis of treatment</strong> is to correct the triggering condition. Consumed factors and platelets are replaced with selected components. Heparin is controversial; it is recommended only when the thrombotic risk is very high. Antifibrinolytics are generally contraindicated because of the danger of catastrophic thrombosis. ${K8(1627)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Laboratory pattern of bleeding disorders in intensive care ${K8(1612)}</caption>
    <thead><tr><th>Condition</th><th>PT</th><th>aPTT</th><th>Fibrinogen</th><th>D-dimer</th><th>Bleeding time</th><th>Platelets</th></tr></thead>
    <tbody>
      <tr><td>Vitamin K deficiency or antagonist</td><td>Prolonged</td><td>Normal / slightly prolonged</td><td>Normal</td><td>–</td><td>–</td><td>– ${K8(1612)}</td></tr>
      <tr><td>Aspirin, thienopyridine</td><td>–</td><td>–</td><td>–</td><td>–</td><td>Prolonged</td><td>– ${K8(1612)}</td></tr>
      <tr><td>Liver failure, early</td><td>Prolonged</td><td>–</td><td>–</td><td>–</td><td>–</td><td>– ${K8(1612)}</td></tr>
      <tr><td>Liver failure, end-stage</td><td>Prolonged</td><td>Prolonged</td><td>Falls</td><td>Rises</td><td>Prolonged</td><td>Decreased ${K8(1612)}</td></tr>
      <tr><td>Uraemia</td><td>–</td><td>–</td><td>–</td><td>–</td><td>Prolonged</td><td>– ${K8(1612)}</td></tr>
      <tr><td>DIC*</td><td>Prolonged</td><td>Prolonged</td><td>Falls</td><td>Rises</td><td>Prolonged</td><td>Decreased ${K8(1612)}</td></tr>
      <tr><td>TTP*</td><td>–</td><td>–</td><td>–</td><td>–</td><td>Prolonged</td><td>Very low ${K8(1612)}</td></tr>
      <tr><td>Hyperfibrinolysis</td><td>Prolonged</td><td>Prolonged</td><td>Falls</td><td>Very high</td><td>Probably prolonged</td><td>– ${K8(1612)}</td></tr>
    </tbody>
  </table></div>
  <p>“–” means not affected. * Fragmented red cells are seen on the blood film. TTP: thrombotic thrombocytopenic purpura. ${K8(1612)}</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-tedavi">
  <h2>Diagnosis and initial treatment of the bleeding patient</h2>
  <p class="intro">Bleeding of known cause is easier to treat, but a definitive diagnosis is difficult. First exclude surgical bleeding and correct hypothermia; then look at the pattern of the four tests. ${K8(1611)} ${K8(1613)}</p>
  ${sekil('ilktedavi', 'Suspected coagulopathy: from laboratory pattern to first product', `The assessment is altered by the type and site of injury, the fluid given, age and body temperature. ${K8(1613)}`)}
  <ul>
    <li><strong>Traditional work-up:</strong> platelet count, PTT, fibrinogen; the size, firmness and lysis of the clot in the tube; haemolysis in the plasma. ${K8(1611)}</li>
    <li><strong>PTT ≥1.5 times normal, other tests normal:</strong> the book suggests that levels of factors V and VIII may be low and lists FFP or cryoprecipitate. ${K8(1611)} This traditional interpretation differs from the branch in Figure 49.11 where PT and PTT are prolonged together. ${K8(1613)}</li>
    <li><strong>Fibrinogen &lt;150 mg/dL with whole-blood replacement:</strong> do not attribute this to dilution alone; it strongly suggests DIC or a similar syndrome. Thrombocytopenia and clot lysis complete the picture. ${K8(1612)} The basis of the rule is that fibrinogen does not fall with whole blood. With RBCs and crystalloid, fibrinogen falls even without DIC. ${K8('1612–1613')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34b-yuk">
  <h2>Citrate, potassium and cold blood</h2>
  <p class="intro">In rapid transfusion, monitor the citrate and potassium load and cooling. Clinical hyperkalaemia is relatively uncommon. ${K8('1612–1613')}</p>
  ${sekil('potasyum', 'How much of the potassium in stored blood stays in the patient?', `The rate range and particle counts are schematic. 120 mL/min is the value reported in the book. ${K8(1613)}`)}
  <ul>
    <li><strong>Citrate:</strong> binds ionised calcium; causes hypocalcaemia, arrhythmia and hypotension. Ionised Ca²⁺ can fall at rates above 1 unit in 10 minutes, but the book does not expect a fall at these rates to lead to bleeding. ${K8(1612)}</li>
    <li><strong>Risk factors for citrate toxicity:</strong> children, hyperventilation, liver disease, liver transplantation. ${K8(1612)} Reactions are more common during apheresis; in one study they occurred in more than 5% of procedures. ${K8(1613)}</li>
    <li><strong>Potassium:</strong> can rise to 19–50 mEq/L in 21-day-old blood. Once the potassium lost with the blood is taken into account, the net gain is about 10 mEq/L. The book reports a rate of ≥120 mL/min for clinically significant hyperkalaemia. The risk increases in renal impairment. ${K8(1613)}</li>
    <li><strong>Temperature:</strong> blood at 4 °C can cool the patient and hypothermia can impair coagulation; avoid it if possible. ${K8(1613)}</li>
  </ul>
  <p>Citrate and temperature management at different transfusion rates are covered interactively in <a href="#/dersler/klinik/25c">Lesson 25c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-tarama">
  <h2>Before surgery: the best test is the bleeding history</h2>
  <p class="intro">Screening everyone with PT and activated partial thromboplastin time (aPTT) is expensive and has low predictive value. In 2.5% of healthy people the result can fall outside the normal range. The most important predictor of perioperative bleeding is a careful history. ${K8(1625)}</p>
  ${sekil('tarama', 'Who might be missed or falsely flagged by the normal range?', `The distribution curves are schematic; the 2.5% figure is from the book. ${K8('1625–1626')}`)}
  <div class="cols">
    <div class="card">
      <h3>What to ask about</h3>
      <ul>
        <li>Excessive bleeding after tooth extraction, surgery, trauma or childbirth; need for transfusion or reoperation. Because fibrinolytic activity is high in the mouth, tooth extraction is a good test of haemostasis. ${K8(1625)}</li>
        <li>Epistaxis requiring packing or surgery, menorrhagia, postpartum haemorrhage. ${K8(1625)}</li>
        <li>Haemarthrosis or deep muscle bleeding without trauma. ${K8(1625)}</li>
        <li>Diagnosis at an early age or a family history: suggests an inherited cause. ${K8(1625)}</li>
        <li>Aspirin, NSAIDs, ginkgo, vitamin E; kidney, liver, thyroid or bone marrow disease and malignancy. ${K8(1625)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>When to test?</h3>
      <ul>
        <li>If the history or examination raises suspicion. ${K8(1625)}</li>
        <li>If the surgery carries a high bleeding risk (e.g. bypass), even when the bleeding history is negative. ${K8(1625)}</li>
        <li>If the patient cannot give an adequate history. ${K8(1625)}</li>
      </ul>
      <p>If evidence is found, the cause is clarified before surgery. ${K8(1625)}</p>
    </div>
  </div>
  <p>Diagnosis and treatment doses for inherited bleeding disorders are in <a href="#/dersler/klinik/33b">Lesson 33b</a>. The points this chapter adds are: ${K8('1625–1626')}</p>
  <ul>
    <li><strong>von Willebrand disease:</strong> It is the most common inherited bleeding disorder and affects 1% of the population. Types 1 and 3 are quantitative disorders, and type 2, which has four subtypes, is qualitative. ${K8(1625)} Von Willebrand factor (vWF) both binds platelets to the extracellular matrix and protects factor VIII from degradation. For this reason, in the severe type (e.g. type 3), serious bleeding such as haemarthrosis can also occur. ${K8(1625)} Platelet function tests are increasingly replacing the bleeding time. For screening, vWF antigen and ristocetin-induced platelet binding activity are measured. Mild cases may respond to desmopressin; with a significant bleeding history, a concentrate containing vWF and factor VIII may be useful. ${K8(1626)}</li>
    <li><strong>Haemophilia:</strong> In the X-linked types A and B, factors VIII and IX are deficient respectively. Their frequencies in males are 1/5,000 and 1/30,000 respectively. About one third of cases have no family history. In mild cases the aPTT can be normal; the diagnosis is confirmed by the factor level. Mild haemophilia A can be treated with desmopressin. ${K8(1626)}</li>
    <li><strong>High-titre alloantibody against factor VIII:</strong> factor VIII concentrate does not stop the bleeding. The options are porcine factor VIII, activated or non-activated prothrombin complex concentrate (PCC) and recombinant factor VIIa. ${K8(1626)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34b-organ">
  <h2>Acquired disorders: drugs, liver, kidney</h2>
  <p class="intro">Drugs are the most important cause of acquired perioperative coagulopathy. ${K8(1626)} In uraemia, the problem is not the platelet count but the adhesion of platelets to the vessel wall and their aggregation. ${K8(1627)}</p>
  ${sekil('uremi', 'Why can platelets not adhere in uraemia?', `The flow profile and cell counts are schematic. ${K8(1627)}`)}
  <h3>Uraemic bleeding</h3>
  <ul>
    <li><strong>Adhesion:</strong> impaired, probably because of a deficiency of glycoprotein IIb/IIIa, which binds fibrinogen and vWF. ${K8(1627)}</li>
    <li><strong>Aggregation:</strong> guanidinosuccinic acid accumulates, nitric oxide (NO) increases in the endothelium and the platelet response decreases. ${K8(1627)}</li>
    <li><strong>Anaemia:</strong> in laminar flow, red cells push platelets towards the vessel wall. Both correction of anaemia and dialysis shorten bleeding time. ${K8(1627)}</li>
    <li><strong>Treatment:</strong> cryoprecipitate rich in vWF, or desmopressin 0.3 µg/kg. Conjugated oestrogen (0.6 mg/kg IV, 5 days) probably shortens the bleeding time by reducing NO production. ${K8(1627)}</li>
  </ul>
  <h3>Drugs</h3>
  <p>Heparin, warfarin, direct oral anticoagulants and antiplatelet drugs are known causes. In at-risk patients, β-lactam antibiotics can impair aggregation. Selective serotonin reuptake inhibitors such as paroxetine can also reduce aggregation. Nitroprusside, glyceryl trinitrate and NO can reduce platelet aggregation and secretion. Use them with care in unexplained coagulopathy. ${K8(1626)}</p>
  <h3>Liver disease: a new but fragile balance</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Step</th><th>Pushes towards bleeding</th><th>Balances / pushes towards thrombosis</th></tr></thead>
    <tbody>
      <tr><td>Factors</td><td>Synthesis of fibrinogen and of factors II, V, VII, IX, XI, XII falls; PT, and sometimes aPTT, is prolonged ${K8(1626)}</td><td>Protein C, S and antithrombin also fall; in chronic disease thrombin generation remains equal to that of healthy people ${K8(1626)}</td></tr>
      <tr><td>Platelets</td><td>Splenic sequestration in portal hypertension; inhibition by NO and prostacyclin ${K8(1626)}</td><td>vWF synthesis increases; ADAMTS13, which cleaves vWF multimers, falls. Accumulated multimers increase aggregation ${K8(1626)}</td></tr>
      <tr><td>Fibrinolysis</td><td>TAFI (thrombin-activatable fibrinolysis inhibitor) falls: hyperfibrinolysis ${K8(1626)}</td><td>PAI-1 rises and restrains t-PA and u-PA ${K8(1626)}</td></tr>
    </tbody>
  </table></div>
  <p>In advanced disease, the clearance of activated coagulation and fibrinolysis proteins is also reduced. ${K8(1626)} PT shows only the fall in procoagulants; it does not correlate with bleeding risk. The balance is easily upset, and the patient may both bleed and clot. For this reason, decisions on transfusion and antifibrinolytics are supported with TEG or ROTEM. ${K8('1626–1627')} Clinical management is in <a href="#/dersler/klinik/13a">Lesson 13a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-kpb">
  <h2>Cardiopulmonary bypass: the circuit impairs haemostasis in four ways</h2>
  <p class="intro">When blood is exposed to the synthetic surfaces of cardiopulmonary bypass (CPB), platelets both fall in number and lose function. ${K8(1627)}</p>
  ${sekil('kpb', 'How do platelets change when they enter the circuit?', `Cell and receptor counts are schematic. ${K8(1627)}`)}
  <ol>
    <li><strong>Dilution:</strong> the priming fluid of the circuit causes haemodilution and thrombocytopenia. ${K8(1627)}</li>
    <li><strong>Surface contact:</strong> platelets stick to the circuit. Expression of GpIb and GpIIb/IIIa receptors decreases, as does the number of α-granules containing vWF. ${K8(1627)}</li>
    <li><strong>Hypothermia:</strong> suppresses factor production and enzyme activity; aggregation and plasma clotting slow down. ${K8(1627)}</li>
    <li><strong>Hyperfibrinolysis:</strong> may occur; it is the reason for using an antifibrinolytic to reduce intraoperative blood loss. ${K8(1627)}</li>
  </ol>
  <p>The timing of prophylaxis and heparin management are in <a href="#/dersler/klinik/04c">Lesson 04c</a>, and the drugs are in <a href="#/dersler/farmakoloji/24d">Pharmacology 24d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-tik">
  <h2>Trauma-induced coagulopathy: it begins independently of resuscitation</h2>
  <p class="intro">Acidosis, hypothermia and dilution aggravate trauma coagulopathy. Uncontrolled bleeding is a frequent cause of trauma deaths. Acute coagulopathy independent of resuscitation can also develop. Trauma-induced coagulopathy (TIC) is characterised by impaired haemostasis and an early increase in fibrinolysis. ${K8(1627)}</p>
  ${sekil('tik', 'What does hypoperfusion change in the endothelium?', `Glycocalyx thickness, molecule counts and effect sizes are schematic. ${K8('1627–1628')}`)}
  <ul>
    <li><strong>Activated protein C (APC):</strong> by inhibiting factors Va and VIIIa it reduces thrombin; by inhibiting PAI-1 it increases fibrinolysis. APC activity rises with hypoperfusion and the severity of injury. ${K8(1627)}</li>
    <li><strong>Endothelial glycocalyx:</strong> the gel-like layer covering the endothelium is degraded by tissue damage, hypoperfusion, catecholamines and inflammation. Syndecan-1, hyaluronic acid, heparan sulphate and chondroitin sulphate are released; this is called “autoheparinisation”. The breakdown products are associated with inflammation, coagulopathy and increased mortality. ${K8(1627)}</li>
    <li><strong>Platelets:</strong> function can be impaired even when the count is normal. ${K8(1627)} Even before resuscitation, the response to ADP, arachidonic acid and collagen is reduced. A possible cause is “platelet exhaustion” caused by ADP spreading from injured tissue. ${K8(1628)}</li>
    <li><strong>Clot prone to lysis:</strong> desensitisation to ADP is associated with the clot's susceptibility to t-PA-mediated fibrinolysis. In CRASH-2, early tranexamic acid (TXA) reduced mortality. ${K8(1628)}</li>
  </ul>
  <p>Thrombomodulin, base deficit and damage control resuscitation are in <a href="#/dersler/resus/01a">Resuscitation 01a</a>; the normal role of protein C is in <a href="#/dersler/fizyoloji/72">Physiology 72</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-tromboz">
  <h2>Predisposition to thrombosis: a single factor is often not enough</h2>
  <p class="intro">Thrombophilia is an inherited or acquired predisposition to thrombosis. It most often presents as deep vein thrombosis (DVT) of the lower limb. Stasis, endothelial damage and hypercoagulability (Virchow's triad) act together; a single factor often does not cause clinical thrombosis. ${K8(1628)}</p>
  ${sekil('leiden', 'How does APC resistance develop in factor V Leiden?', `The molecules are schematic. ${K8(1628)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <caption>Risk factors for perioperative thrombosis ${K8(1628)}</caption>
    <thead><tr><th>High risk</th><th>Intermediate risk</th></tr></thead>
    <tbody><tr>
      <td>Heparin-induced thrombocytopenia; antithrombin, protein C or protein S deficiency; antiphospholipid antibody syndrome ${K8(1628)}</td>
      <td>Factor V Leiden; prothrombin G20210A; hyperhomocysteinaemia; dysfibrinogenaemia; postoperative prothrombotic state; malignancy; immobilisation ${K8(1628)}</td>
    </tr></tbody>
  </table></div>
  <ul>
    <li><strong>Frequency:</strong> almost 50% of patients with venous thromboembolism have an inherited predisposition. Factor V Leiden affects about 5% of the white population; the prothrombin mutation raises plasma prothrombin. Antithrombin, protein C and S mutations are less common. Penetrance varies with blood group, sex and other factors. ${K8(1628)}</li>
    <li><strong>Triggers:</strong> oral contraceptive use, pregnancy, immobility, infection, surgery, trauma, obesity, malignancy. ${K8(1628)}</li>
    <li><strong>Screening:</strong> random screening of asymptomatic patients is not useful. Personal and family histories of thrombosis and a medication history are more informative. ${K8(1628)}</li>
    <li><strong>Anticoagulation:</strong> without a trigger, history or suspicious test, the risk of long-term prophylaxis outweighs its benefit. After a thrombotic complication it often continues for life. ${K8(1628)}</li>
  </ul>
  <p><strong>Antiphospholipid syndrome (APS)</strong> is an autoimmune disease with venous or arterial thrombosis and recurrent pregnancy loss; it occurs alone or with lupus or rheumatoid arthritis. It is associated with 10% of DVTs and 6% of pregnancy morbidity. Testing is positive for lupus anticoagulant, anticardiolipin antibodies or anti-β₂-glycoprotein I antibodies. ${K8(1628)}</p>
  <p>Antibodies developing against phospholipid-binding proteins interact with the phospholipid in the test. The aPTT may be slightly prolonged, but the risk of thrombosis increases while the risk of bleeding does not. Think of it when there is an isolated prolonged aPTT before surgery. A patient who has had thrombosis usually takes an anticoagulant for life. ${K8(1628)} Its relationship with lupus is in <a href="#/dersler/klinik/33a">Lesson 33a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-hit">
  <h2>Heparin-induced thrombocytopenia: low platelet count, high risk of thrombosis</h2>
  <p class="intro">Heparin-induced thrombocytopenia (HIT) is an autoimmune drug reaction. The book gives the overall incidence as 5%. ${K8(1628)} The risk varies with the patient group and the type of heparin. ${K8(1629)} It differs from other drug-induced thrombocytopenias in that it activates platelets and causes venous and arterial thrombosis. The thrombocytopenia is generally mild to moderate. ${K8(1628)}</p>
  ${sekil('hit', 'Heparin–platelet factor 4 (PF4)–IgG: from antibody to clot', `The structures are schematic. ${K8('1628–1629')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <caption>Risk in HIT ${K8(1629)}</caption>
    <tbody>
      <tr><td>Female sex</td><td>OR 2.37 (95% CI 1.37–4.09) ${K8(1629)}</td></tr>
      <tr><td>Surgical patient (compared with medical)</td><td>OR 3.25 (95% CI 1.98–5.35) ${K8(1629)}</td></tr>
      <tr><td>Unfractionated heparin / low-molecular-weight heparin</td><td>Absolute risk 2.6% / 0.2% ${K8(1629)}</td></tr>
      <tr><td>Bypass</td><td>Anti-PF4 antibody in up to 50%; the incidence of HIT is similar to other surgery ${K8(1629)}</td></tr>
      <tr><td>Thrombosis once HIT develops</td><td>Absolute risk 30–75% ${K8(1629)}</td></tr>
    </tbody>
  </table></div>
  <ul>
    <li><strong>When to think of it?</strong> When there is thrombosis, or a fall in platelets of ≥50%, during or after heparin. HIT may develop on days 5–14 or within 1 day of re-exposure to heparin. ${K8(1629)}</li>
    <li><strong>Confirm:</strong> HIT is a clinical diagnosis, confirmed by antibody testing. ELISA is sensitive. The serotonin release assay (SRA) shows heparin-dependent platelet activation. If the ELISA is positive and the SRA negative, the patient probably does not have HIT. ${K8(1629)}</li>
    <li><strong>Stop heparin immediately:</strong> unfractionated and low-molecular-weight heparin, including heparin-coated catheters and flush solutions. ${K8(1629)}</li>
    <li><strong>Start a non-heparin anticoagulant:</strong> the book describes direct thrombin inhibitors (bivalirudin, argatroban, lepirudin) and treatment until the target INR is reached on the switch to warfarin. It lists direct oral anticoagulants as investigational. ${K8(1629)}</li>
    <li><strong>Warfarin alone is contraindicated:</strong> protein C and S fall first, and the tendency to clot increases. ${K8(1629)}</li>
    <li><strong>Platelet transfusion:</strong> the book restricts this to the situation where profound thrombocytopenia (&lt;20 × 10⁹/L) and bleeding coexist. ${K8(1629)}</li>
    <li><strong>Afterwards:</strong> the complexes typically clear in 3 months. Unfractionated heparin is not re-administered if possible; limited perioperative use has been reported once the absence of the complexes is confirmed. At a high titre, plasmapheresis is discussed with a haematologist; on bypass, bivalirudin is an option. ${K8(1629)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The comparison of sensitivity in the book is misleading: the SRA specifically shows the antibodies that activate platelets. The EU marketing authorisation for lepirudin has been withdrawn; in suitable patients direct oral anticoagulants are an option, and warfarin is not started until the platelet count has recovered.</div>
  <p>The 4T score for clinical probability is in <a href="#/dersler/klinik/33b">Lesson 33b</a>, and heparin pharmacology is in <a href="#/dersler/farmakoloji/24b">Pharmacology 24b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on massive transfusion, DIC and trauma coagulopathy, thrombosis and HIT. Assess each statement separately.</p>
  <div data-viz="mtf" data-q="kl34b-1"></div>
  <div data-viz="mtf" data-q="kl34b-2"></div>
  <div data-viz="mtf" data-q="kl34b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl34b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>After trauma, a hypothermic patient whose blood pressure remains below 90 mmHg despite two units of RBCs has diffuse oozing from the surgical field and vascular access sites. How do you proceed, according to the SFGH and initial treatment algorithms in the book? ${K8("1609–1610")} ${K8(1613)}</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Start the protocol:</strong> blood pressure is below 90 mmHg after 2 units of RBCs; the criterion for massive transfusion is met. Hct, PT, PTT, fibrinogen and platelet count are monitored. ${K8(1610)}</li>
    <li><strong>Control surgical bleeding and correct hypothermia:</strong> diffuse oozing suggests coagulopathy, but first ensure adequate surgical haemostasis and treat hypothermia. ${K8(1613)}</li>
    <li><strong>List the possible diagnoses:</strong> dilutional thrombocytopenia, factor V/VIII deficiency, DIC-like syndrome, transfusion reaction. ${K8(1609)} In this patient, TIC independent of resuscitation is also considered. ${K8(1627)}</li>
    <li><strong>Take samples:</strong> PT, PTT, fibrinogen, platelets; TEG or ROTEM if available. ${K8(1611)} ${K8(1613)}</li>
    <li><strong>Give the product according to the pattern:</strong> FFP if only PT and PTT are prolonged; 5–10 units of platelets and, if needed, desmopressin if platelets are low or dysfunction is suspected; cryoprecipitate and platelets if fibrinogen and platelets are low and PT and PTT are prolonged. ${K8(1613)} While the loss continues, the transfusion thresholds are monitored. ${K8(1610)}</li>
    <li><strong>Consider fibrinolysis:</strong> early TXA has reduced mortality in trauma. ${K8(1628)} In established DIC, however, antifibrinolytics are generally contraindicated. ${K8(1627)}</li>
    <li><strong>Monitor the transfusion load:</strong> ionised calcium, potassium, body temperature. ${K8('1612–1613')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Write “hypoperfusion + tissue damage” in the centre. On one arm draw APC inhibiting Va/VIIIa and PAI-1; on the other draw glycocalyx breakdown and autoheparinisation; show the fall in thrombin and the rise in fibrinolysis on the APC arm. Add acidosis, hypothermia and dilution from outside. ${K8(1627)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) Fibrinogen is below 150 mg/dL; dilution or DIC? ${K8('1612–1613')} (2) Why does a patient bleed after CPB when the platelet count is adequate? ${K8(1627)} (3) The patient developed thrombocytopenia and DVT 5–14 days after heparin was started; a heparin flush is running. What do you do? ${K8(1629)}</div>
</section>

<section class="wrap blk ders-sec" id="kl34b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The duration of hypotension matters as much as dilution; a patient who receives early and adequate resuscitation can tolerate several units. ${K8(1609)}</li>
    <li>SFGH algorithm: 2 units of group O RBCs if blood pressure is &lt;70 mmHg, then the protocol if it is &lt;90 mmHg afterwards; in coagulopathy, 4 units of FFP and 6 packs of platelets. ${K8(1610)}</li>
    <li>At platelet counts below 75 × 10⁹/L, the risk of dilutional bleeding rises, but the clinical picture, not the number, decides. ${K8('1610–1611')}</li>
    <li>With RBC and crystalloid resuscitation fibrinogen falls markedly; V and VIII rarely fall below the surgical limit. ${K8('1611–1613')}</li>
    <li>In DIC, correct the trigger and replace what is consumed; antifibrinolytics are generally contraindicated. ${K8(1627)}</li>
    <li>The core of TIC is APC, glycocalyx breakdown and platelet dysfunction. ${K8('1627–1628')}</li>
    <li>In CPB, dilution, surface contact, hypothermia and hyperfibrinolysis may occur together. ${K8(1627)}</li>
    <li>In HIT, stop all heparin and start a non-heparin anticoagulant; do not give warfarin alone. ${K8(1629)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="34b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/34a">← Patient blood management (PBM): restrictive transfusion thresholds, component strategies and autologous blood conservation (ANH, cell salvage)</a>
    ${hazir34c ? '<a href="#/dersler/klinik/34c">Next: Viscoelastic coagulation tests (TEG/ROTEM algorithm), TXA, factor concentrates and emergency anticoagulant reversal →</a>' : '<a href="#/dersler/klinik">Clinical lessons →</a>'}
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler });

  VERI.sorular['kl34b-1'] = soru(1,
    'Which of the following are true about massive transfusion and the coagulopathy that accompanies it?',
    'K8 C1 B49 · Massive transfusion',
    [
      { t: 'In massive transfusion, the measured platelet count is lower than predicted by the dilution model.', d: false, n: 'False. The measured count is higher than calculated; the spleen and bone marrow can release platelets into the circulation [[K8 C1 s. 1610–1611]].' },
      { t: 'When blood loss is replaced with red cell concentrate and crystalloid, the fibrinogen level falls markedly even without DIC.', d: true, n: 'True. With whole blood, however, fibrinogen does not change in the absence of DIC [[K8 C1 s. 1612–1613]].' },
      { t: 'For adequate surgical haemostasis, the factor V level must be at least 50% of normal.', d: false, n: 'False. 5–20% is sufficient for factor V and 30% for factor VIII [[K8 C1 s. 1611]].' },
      { t: 'In the San Francisco General Hospital algorithm, blood pressure remaining below 90 mmHg after 2 units of red cells is a criterion for starting the protocol.', d: true, n: 'True. The other criterion is blood loss reaching the circulating blood volume [[K8 C1 s. 1610]].' },
      { t: 'Miller reports a rate of at least 120 mL/min for clinically significant hyperkalaemia with banked blood.', d: true, n: 'True. The reported rate is ≥120 mL/min. Once the potassium lost with the blood is taken into account, the net gain is about 10 mEq/L [[K8 C1 s. 1613]].' }
    ]);

  VERI.sorular['kl34b-2'] = soru(2,
    'Which of the following are true about DIC, trauma-induced coagulopathy and coagulopathy associated with cardiopulmonary bypass?',
    'K8 C1 B49–B50 · DIC, TIC and CPB',
    [
      { t: 'In trauma, activated protein C inhibits PAI-1 as well as factors Va and VIIIa.', d: true, n: 'True. Thrombin generation falls and fibrinolysis increases [[K8 C1 s. 1627]].' },
      { t: 'Antifibrinolytic treatment is routinely recommended in established DIC.', d: false, n: 'False. It is generally contraindicated because of catastrophic thrombotic complications [[K8 C1 s. 1627]].' },
      { t: 'In trauma-induced coagulopathy, if the platelet count is normal, platelet function is also normal.', d: false, n: 'False. While the count is normal, the response to ADP, arachidonic acid and collagen may be reduced [[K8 C1 s. 1627–1628]].' },
      { t: 'Cardiopulmonary bypass increases the expression of GpIb and GpIIb/IIIa on the platelet surface.', d: false, n: 'False. Expression of these receptors is suppressed and the number of α-granules also falls [[K8 C1 s. 1627]].' },
      { t: 'Proteoglycans released by breakdown of the endothelial glycocalyx lead to autoheparinisation.', d: true, n: 'True. The glycocalyx has anticoagulant properties; its released fragments contribute to trauma coagulopathy [[K8 C1 s. 1627]].' }
    ]);

  VERI.sorular['kl34b-3'] = soru(3,
    'Which of the following are true about the assessment of bleeding, thrombotic tendency and heparin-induced thrombocytopenia (HIT)?',
    'K8 C1 B50 · Haemostatic disorders',
    [
      { t: 'In mild haemophilia A, von Willebrand disease and factor XIII deficiency, standard coagulation tests may be normal.', d: true, n: 'True. This is why the bleeding history is the most important predictor of perioperative bleeding [[K8 C1 s. 1625]].' },
      { t: 'In factor V Leiden, the mutation makes factor Va resistant to degradation by activated protein C.', d: true, n: 'True. This prothrombotic state affects about 5% of the white population [[K8 C1 s. 1628]].' },
      { t: 'When HIT is diagnosed, anticoagulation is started with warfarin alone once heparin has been stopped.', d: false, n: 'False. Synthesis of proteins C and S initially decreases and the tendency to clot increases; warfarin alone is contraindicated [[K8 C1 s. 1629]].' },
      { t: 'In antiphospholipid syndrome the aPTT may be prolonged, yet it is the risk of thrombosis, not bleeding, that increases.', d: true, n: 'True. The antibody interacts with the phospholipid used in the test [[K8 C1 s. 1628]].' },
      { t: 'In uraemic platelet dysfunction, desmopressin acts by increasing the release of vWF from the endothelium.', d: true, n: 'True. The dose is 0.3 µg/kg; cryoprecipitate rich in vWF is the other option [[K8 C1 s. 1627]].' }
    ]);
})();
