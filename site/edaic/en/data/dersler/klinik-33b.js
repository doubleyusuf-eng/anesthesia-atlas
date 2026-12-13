VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl33b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['zar', 'Haemoglobin, membrane, enzyme'],
    ['oiha', 'Immune haemolysis'],
    ['trombosit', 'Platelet problems'],
    ['hit', 'HIT and thrombosis'],
    ['test', 'Prolonged INR and aPTT'],
    ['hemofili', 'Haemophilia'],
    ['vwd', 'von Willebrand'],
    ['litik', 'Fibrinolytics and DDAVP'],
    ['granulosit', 'Granulocytopenia'],
    ['onko', 'Cancer treatment'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/33b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 33 · Lesson 33b · Miller supplement',
    baslik: 'Rare haematological disorders (haemolytic anaemias, ITP/TTP/HIT, haemophilia/vWD) and toxicities of oncological chemotherapy and radiotherapy',
    lede: `The anaesthetic plan depends on temperature and antibody type in haemolysis, the deficient component in bleeding disorders, and the drug received and radiation dose in patients with cancer. ${K8('1095–1098')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl33b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl33b-zar">
  <h2>Haemoglobin, membrane and enzyme defects</h2>
  <p class="intro">The basis and perioperative targets for sickle cell disease, thalassaemia and G6PD deficiency are in <a href="#/dersler/klinik/25c">Lesson 25c</a>. Here are the figures Miller adds, and the membrane defects. ${K8('1093–1095')}</p>
  ${sekil('membran', 'Membrane defect and red cell lifespan', `The shapes are schematic; the lifespan figures are from the book. ${K8(1094)}`)}
  <p>Hereditary spherocytosis (1 in 5000) and elliptocytosis are autosomal dominant. ${K8(1094)} In both, the defect is thought to arise from a mutation in spectrin, the structural protein of the membrane skeleton. ${K8(1094)} The membrane is more permeable to cations; when the cell runs out of energy it loses lipid more readily than normal. ${K8(1094)}</p>
  <p>The role of splenectomy is not well defined. ${K8(1094)} In severe disease splenectomy increases red cell lifespan from 20–30 days to 40–70 days. ${K8(1094)} It increases susceptibility to Gram-positive septicaemia, particularly pneumococcal septicaemia; pneumococcal vaccination is considered before surgery. ${K8(1094)} No anaesthetic problem specific to these diseases has been reported. ${K8(1094)}</p>

  <h3>Miller’s additional figures on haemoglobinopathies</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Topic</th><th scope="col">Key point to remember</th></tr></thead>
    <tbody>
      <tr><td>Sickle cell trait (HbAS)</td><td>According to Miller, the frequency of HbAS in African Americans is 8–10% and of HbSS 0.2%. ${K8(1094)} HbA predominates in HbAS. ${K8(1094)} According to Miller, HbAS cells sickle only when haemoglobin saturation falls below 20%. ${K8(1094)} Life expectancy is close to normal, but pulmonary infarction is 50% more common. ${K8(1094)} A fatal sickling crisis attributed to aortocaval compression has been reported during anaesthesia. ${K8(1094)} In pregnant patients, frequent saturation measurement from several sites, including the ear and toe, is recommended. ${K8(1094)}</td></tr>
      <tr><td>HbSC disease</td><td>It can cause organ infarction; the perioperative approach is the same as for HbSS. ${K8(1093)}</td></tr>
      <tr><td>Mechanisms of injury in sickle cell disease</td><td>Deoxygenated HbS aggregates. ${K8(1093)} The stiffened cells adhere to the endothelium and obstruct flow. ${K8(1093)} Vessel occlusion can lead to ischaemia, and haemolysis and bone marrow suppression can lead to severe anaemia. ${K8(1094)}</td></tr>
      <tr><td>Complications</td><td>Lung dysfunction and increased shunt, renal failure, gallstones, stroke, avascular necrosis, ischaemic ulcers, retinal detachment and problems related to repeated transfusions may be seen. ${K8(1094)}</td></tr>
      <tr><td>Patient in crisis</td><td>Elective surgery is postponed. ${K8(1094)} Miller recommends exchange transfusion before emergency surgery. ${K8(1094)} The decision to transfuse is individualised with the haematologist. ${K8(1007)}</td></tr>
      <tr><td>Preventing sickling</td><td>Low oxygen tension, acidosis, hypothermia and desaturation increase sickling. ${K8(1094)} Maintain body temperature, hydration and a high cardiac output, and give supplemental oxygen; avoid stasis from compression and tourniquets. ${K8(1094)} Waiting in the premedication area and the early postoperative period are the moments that are easily overlooked. ${K8(1094)} In some series mortality has fallen to 1%. ${K8(1094)} The mortality attributed to the interaction of sickle cell disease with anaesthesia is at most 0.5%. ${K8(1094)}</td></tr>
      <tr><td>Aim of transfusion</td><td>To reduce HbS below 30%, reduce splenic sequestration, correct severe anaemia and avoid acute chest syndrome caused by a low PaO₂. ${K8(1094)} Exchange transfusion lowers HbS; red cell transfusion corrects anaemia. ${K8(1094)}</td></tr>
      <tr><td>Evidence for transfusion</td><td>Partial exchange transfusion has relieved symptoms and improved oxygenation in children with acute chest syndrome; it may also reduce perioperative morbidity. ${K8(1094)} Only regular transfusion has been associated with long-term survival. ${K8(1094)} A series of 14 patients undergoing hip revision supports simple transfusion only if Hb is clearly below the patient’s usual level. ${K8(1094)}</td></tr>
      <tr><td>Observations after exchange transfusion</td><td>A fall in bilirubin in acute liver injury, clinical improvement in pneumococcal meningitis and cessation of haematuria in papillary necrosis have been reported. ${K8(1094)} The decision to transfuse during surgery is based on Hb or blood loss. ${K8(1094)}</td></tr>
      <tr><td>Which surgery, how much?</td><td>With an aggressive approach, Hb is raised to ≥100 g/L. ${K8(1007)} For major cardiovascular or intracranial surgery, a target of HbS &lt;30% may be preferred. ${K8(1007)} Decide together with the haematologist. ${K8(1007)}</td></tr>
      <tr><td>Preoperative plan</td><td>Shorten fasting, schedule the patient among the first cases of the morning and prevent dehydration. ${K8(1007)} Consult the sickle cell team caring for the patient. ${K8(1007)}</td></tr>
      <tr><td>Thalassaemia</td><td>The α-globin genes are on chromosome 16. ${K8(1094)} Four deletions can cause death in utero; three deletions can cause severe chronic haemolysis and a short life. ${K8(1094)} α-thalassaemia-1 with two deletions causes mild anaemia with normal HbA₂; α-thalassaemia-2 is silent. ${K8(1094)} In β-thalassaemia, excess α chains kill precursor cells; HbA₂ is raised in carriers. ${K8(1094)} Erythroid marrow hyperplasia can cause skeletal anomalies, and facial deformity can cause difficult intubation. ${K8(1094)}</td></tr>
      <tr><td>G6PD deficiency</td><td>It is X-linked. ${K8(1095)} Activity falls in older red cells; haemolysis and Heinz bodies are seen. ${K8(1095)}</td></tr>
      <tr><td>G6PD triggers</td><td>Among the possible triggers listed by Miller are sulphonamides, quinidine, an antimalarial, an antipyretic, a non-narcotic analgesic, a vitamin K analogue, prilocaine, lidocaine and possibly nitroprusside. ${K8(1095)} Also nitrates, fava beans, infection, hypoxia, hypothermia and blood products. ${K8(1007)}</td></tr>
      <tr><td>Preparation in G6PD deficiency</td><td>Ask about previous haemolytic episodes, any predisposing factor and the current haematocrit. ${K8(1007)} Treatment involves avoiding the trigger and giving folic acid. Give fluids during an episode and transfuse red cells for severe anaemia. ${K8(1007)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> Contrary to Miller’s statement “Coombs positive”, haemolysis due to G6PD deficiency is typically Coombs negative. ${K8(1007)} In HbS the direction of the change is printed the wrong way round: at the sixth position of the β chain, valine replaces glutamic acid. ${K8(1093)}</div>
</section>

<section class="wrap blk ders-sec" id="kl33b-oiha">
  <h2>Autoimmune haemolytic anaemias (AIHA) and drug-induced haemolysis</h2>
  <p class="intro">In all three types, antibodies destroy the red cell. ${K8(1095)} In the cold type the perioperative priority is to maintain the patient’s body temperature; in the warm type the main difficulty is finding suitable blood. ${K8(1095)}</p>
  ${sekil('aglutinin', 'Which antibody clumps cells when blood cools?', `The degree of clumping is schematic; the book gives “room temperature and below” and a 37 °C target. ${K8(1095)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col"></th><th scope="col">Cold antibody</th><th scope="col">Warm antibody (idiopathic)</th></tr></thead>
    <tbody>
      <tr><th scope="row">Antibody</th><td>IgM or IgG ${K8(1095)}</td><td>IgG ${K8(1095)}</td></tr>
      <tr><th scope="row">Clinical features</th><td>Red cells agglutinate at room temperature and below. ${K8(1095)}</td><td>Chronic anaemia, active antibody against red cells, positive Coombs test, difficult cross-matching. ${K8(1095)}</td></tr>
      <tr><th scope="row">In anaesthesia</th><td>Transfused cells and all fluids must be warm, and body temperature must be meticulously maintained at 37 °C. ${K8(1095)}</td><td>For elective surgery, the blood supply is planned in advance. ${K8(1095)}</td></tr>
    </tbody></table></div>
  <p>For the warm type, the options Miller lists for elective surgery are: ${K8(1095)}</p>
  <ul>
    <li>Autologous transfusion. ${K8(1095)}</li>
    <li>Collecting the patient’s own blood beforehand; erythropoietin support may be added. ${K8(1095)}</li>
    <li>Blood from rare Rh-negative donors or from first-degree relatives. ${K8(1095)}</li>
  </ul>
  <p>In an emergency, the options of autotransfusion, splenectomy, corticosteroids, rituximab, cyclophosphamide or azathioprine are discussed with a haematologist experienced in this area. ${K8(1095)}</p>
  ${sekil('ilachemoliz', 'How does the drug make the red cell a target?', K8(1095))}
  <p>Drug-induced haemolysis usually ends when the drug is stopped. ${K8(1095)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-trombosit">
  <h2>Thrombocytopenia and platelet dysfunction</h2>
  <p class="intro">The site of bleeding gives a clue. ${K8(1095)} A platelet disorder causes skin and mucosal bleeding; a plasma coagulation defect causes deep-tissue or delayed bleeding. ${K8(1095)}</p>
  <p>Thrombocytopenia is a platelet count below 150,000/mm³. ${K8(1008)} Production may be reduced, destruction increased, or platelets sequestered in the spleen. ${K8(1008)} Acquired disorders are present in at least 20% of surgical and medical intensive care patients; the main causes are infection and drugs. ${K8(1095)}</p>
  <ul>
    <li><b>Causes:</b> malignancy, primary immune thrombocytopenia (ITP), drugs (quinine, sulphonamides, ampicillin), SLE and rheumatoid arthritis, pregnancy (gestational thrombocytopenia, pre-eclampsia), chronic liver disease (hypersplenism), alcohol, malnutrition, infection (hepatitis C, sepsis), inherited disease and disseminated intravascular coagulation (DIC). ${K8(1008)}</li>
    <li><b>Unexpectedly low count:</b> repeat the test, examine the peripheral blood film and take blood into a tube without EDTA. ${K8(1008)} EDTA can clump platelets and cause a spurious low count (pseudothrombocytopenia). ${K8(1008)}</li>
    <li><b>Newly detected thrombocytopenia:</b> a haematology consultation may be needed before elective surgery. ${K8(1008)}</li>
  </ul>
  ${sekil('immun', 'ITP and TTP: different antibody targets', `The platelet and vessel drawing is schematic. ${K8('1008, 1095')}`)}
  <div class="cols">
    <div class="card"><h3>ITP</h3>
      <p>Autoantibodies destroy platelets. ${K8(1008)} The disease can become chronic. ${K8(1008)} Patients bleed less than expected even at very low counts; a possible reason is that young platelets predominate because of rapid turnover. ${K8(1008)}</p>
      <p>Treatment is corticosteroids, splenectomy and IV immunoglobulin. ${K8(1008)} The spleen is the main site where platelets are removed. ${K8(1008)} Splenectomy is traditionally performed when steroids are insufficient or the required dose causes unacceptable toxicity. ${K8(1095)} Immunoglobulin and rituximab can produce remission without surgery. ${K8(1095)}</p></div>
    <div class="card"><h3>Immune thrombotic thrombocytopenic purpura (TTP)</h3>
      <p>A rare thrombotic microangiopathy caused by antibodies against ADAMTS13; mortality is still high. ${K8(1095)}</p>
      <p>Plasma exchange, corticosteroids and rituximab have improved survival. ${K8(1095)} In one uncontrolled study, early plasmapheresis improved oxygenation; part of the benefit was thought to come from preventing ARDS, a leading cause of death. ${K8(1095)}</p></div>
  </div>
  <p>Other platelet disorders listed by Miller are related to SLE, uraemia, haemolytic uraemic syndrome, platelet transfusion, heparin and thrombocytosis. They may respond to steroids, splenectomy, thrombocytapheresis, <em>Helicobacter pylori</em> eradication or an alkylating agent; platelets, plasma exchange or whole-blood exchange may be needed. ${K8(1095)} Some do not respond to any of these. ${K8(1095)}</p>
  <p>Inherited functional disorders (Glanzmann thrombasthenia, Bernard–Soulier, Hermansky–Pudlak) are rare and their perioperative treatment is platelet transfusion. In a thrombocytopenic patient, epsilon aminocaproic acid (EACA) has been used successfully to reduce perioperative bleeding. ${K8(1095)} Antifibrinolytic prophylaxis in cardiac surgery is in <a href="#/dersler/klinik/04c">Lesson 04c</a>.</p>

  <h3>The most common cause: drugs</h3>
  ${sekil('ilac', 'How many days since the last dose?', `The durations are from the book; the platelet renewal rate is drawn schematically and linearly. ${K8('1095, 1097')}`)}
  <p>Aspirin irreversibly acetylates platelet cyclo-oxygenase (see <a href="#/dersler/farmakoloji/10c">Pharmacology 10c</a>). A single tablet can affect function for a week; the usual time for renewal is 8 days. ${K8(1095)}</p>
  <p>Vitamin E, indometacin, sulfinpyrazone, dipyridamole, tricyclic antidepressants, phenothiazines, furosemide and steroids impair function for only 24–48 hours. ${K8(1095)}</p>
  <p>Miller gives the example of a 70 kg adult who needs emergency surgery before 8 days have passed after aspirin, or before 2 days have passed after the other drugs on the list. ${K8('1095, 1097')} In this example, 2–5 units of platelet concentrate may correct function. ${K8('1095, 1097')} Miller cites a count of 30,000–50,000 functional platelets/mm³ for normal coagulation. ${K8(1097)} The size of the rise after transfusion is unclear in the text. ${K8(1097)}</p>
  <div class="note plain"><b>Atlas note.</b> The cell counts in Miller should be read per µL (mm³) rather than per mL. ${K8('1095, 1097')} In current practice, if immune heparin-induced thrombocytopenia (HIT) is likely, heparin is stopped and a non-heparin anticoagulant is started.</div>
</section>

<section class="wrap blk ders-sec" id="kl33b-hit">
  <h2>Heparin-induced thrombocytopenia and thrombophilia</h2>
  <p class="intro">In immune HIT, the antibody targets platelet factor 4 (PF4) complexed with heparin. ${K8(1008)} The distinction between type I and II and the thrombotic course are in <a href="#/dersler/farmakoloji/24b">Pharmacology 24b</a>.</p>
  ${sekil('hit', 'When was heparin given, and when did the platelet count fall?', `The shape of the curve is schematic; 5–10 days and “within hours” are from the book. ${K8('1008, 1097')}`)}
  <p>HIT usually develops within 5–10 days of first exposure. ${K8(1008)} In previously sensitised patients, HIT can develop within hours of re-exposure to heparin. ${K8(1097)} Its frequency has been shown to be higher in intensive care. ${K8(1097)}</p>
  <ol>
    <li><b>Start with the 4Ts score:</b> thrombocytopenia, timing of the fall, presence of thrombosis, other causes of thrombocytopenia. ${K8(1097)}</li>
    <li><b>Look for the antibody:</b> enzyme immunoassay. ${K8(1097)}</li>
    <li><b>Do not wait:</b> if suspicion is high, treatment can start before the confirmatory result arrives. ${K8(1097)} Argatroban is an effective direct thrombin inhibitor. ${K8(1097)}</li>
  </ol>
  <p>The decision about heparin for cardiopulmonary bypass (CPB) in a patient with a history of HIT is covered in <a href="#/dersler/klinik/04c">Lesson 04c</a>. The main causes of thrombophilia are factor V Leiden, the prothrombin 20210A mutation, high plasma homocysteine and antiphospholipid antibody syndrome; consult a local specialist. ${K8(1097)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-test">
  <h2>Bleeding history and an unexpectedly prolonged INR or aPTT</h2>
  <p class="intro">Routine coagulation screening is not indicated; the decision to test rests on the history and the risk. ${K8(1007)} Ask about diagnoses, treatments, previous bleeding and family history. ${K8(1007)} With an unexpected result, repeat the test first. ${K8(1007)}</p>
  <p>Easy bruising, prolonged bleeding after a cut, heavy periods and gum bleeding are sensitive but not specific. ${K8(1007)} A recent change is more meaningful than a lifelong complaint. ${K8(1007)} Bleeding after surgery or childbirth, especially bleeding that needed an unexpected transfusion, is a stronger clue but does not make the diagnosis. ${K8(1007)} Look for petechiae, multiple bruises, haematoma, jaundice and overt bleeding. ${K8(1007)}</p>
  <div class="cols">
    <div class="card"><h3>Who should be tested?</h3>
      <p>Patients with a known bleeding disorder, liver disease or anticoagulant use: full blood count with platelets, INR, aPTT. Liver tests, protein and albumin are added according to the cause. ${K8(1007)}</p></div>
    <div class="card"><h3>The UK criterion cited by Miller</h3>
      <p>All three criteria must be met: ASA III–IV; intermediate, major or complex surgery; anticoagulant use or known chronic liver disease. ${K8(1007)}</p></div>
  </div>
  ${sekil('aptt', 'From the prolonged test result to the cause', K8(1007))}
  <ul>
    <li><b>INR prolonged, no vitamin K antagonist:</b> the most common causes are laboratory error, liver disease and malnutrition. ${K8(1007)} If the repeat test is also abnormal, liver tests and a hepatitis panel are requested and haematology referral is considered. ${K8(1007)} Oral vitamin K, 1–5 mg daily for 3 days, may be tried. ${K8(1007)}</li>
    <li><b>aPTT prolonged:</b> it may accompany bleeding or thrombosis. ${K8(1007)} Lupus anticoagulant is an example of the second. ${K8(1007)} Correction of the aPTT after mixing with normal plasma suggests a factor deficiency; failure to correct suggests an inhibitor. ${K8(1007)}</li>
    <li><b>Heparin:</b> even a small amount of heparin in blood drawn from an indwelling catheter can prolong the aPTT. ${K8(1007)} Causes other than heparin include vWD and haemophilia. ${K8(1007)}</li>
  </ul>
  <p>Elective surgery is postponed until the cause has been found and corrected. ${K8(1007)} The pathways these tests measure are in <a href="#/dersler/fizyoloji/72">Physiology 72</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-hemofili">
  <h2>Haemophilia: measure the level, calculate the dose, look for an inhibitor</h2>
  <p class="intro">In haemophilia the aPTT is usually prolonged; the INR and platelet count are normal. ${K8(1007)} The lower the factor activity, the higher the bleeding risk. ${K8(1007)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Type</th><th scope="col">Deficient factor</th><th scope="col">Inheritance and frequency</th><th scope="col">Proportion of severe cases</th></tr></thead>
    <tbody>
      <tr><th scope="row">A</th><td>VIII</td><td>X-linked recessive; 1 in 5000 male births ${K8(1007)}</td><td>About two-thirds ${K8(1007)}</td></tr>
      <tr><th scope="row">B (Christmas)</th><td>IX</td><td>X-linked recessive; 1 in 30,000 male births ${K8(1007)}</td><td>50% ${K8(1007)}</td></tr>
      <tr><th scope="row">C (Rosenthal)</th><td>XI</td><td>Autosomal recessive; in people of Ashkenazi Jewish origin ${K8(1007)}</td><td>Not given</td></tr>
    </tbody></table></div>
  <p>In haemophilia A and B, the son of a carrier mother can be affected. ${K8(1097)} An affected father does not pass the disease to his son. ${K8(1097)} Bleeding severity is similar in relatives carrying the same mutation. ${K8(1007)} In the severe type, bleeding starts at an early age and the risk of serious spontaneous bleeding is high. ${K8(1007)}</p>
  <ul>
    <li><b>Severe:</b> factor activity &lt;1%. ${K8(1007)}</li>
    <li><b>Moderate:</b> 1–5%. ${K8(1007)}</li>
    <li><b>Mild:</b> &gt;5% and &lt;40%. ${K8(1007)}</li>
  </ul>
  ${sekil('faktor', 'Calculate the factor dose and track the decline in factor activity', `The exponential decline and the constant-rate infusion are schematic. The formulae for the increase in factor activity, targets and half-lives are from the book. ${K8('1007–1008, 1097')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col"></th><th scope="col">Haemophilia A · FVIII</th><th scope="col">Haemophilia B · FIX</th></tr></thead>
    <tbody>
      <tr><th scope="row">Target before major surgery</th><td>80–100% ${K8(1007)}</td><td>60–80% ${K8(1007)}</td></tr>
      <tr><th scope="row">Until the wound heals</th><td colspan="2">50% ${K8(1007)}</td></tr>
      <tr><th scope="row">Dose (units)</th><td>kg × 0.5 × desired absolute rise (%) ${K8(1007)}</td><td>kg × desired absolute rise (%) ${K8(1008)}</td></tr>
      <tr><th scope="row">Usual dose to approach 100%</th><td>50 units/kg ${K8(1008)}</td><td>100–120 units/kg ${K8(1008)}</td></tr>
      <tr><th scope="row">Half-life</th><td>6–10 hours ${K8(1097)}</td><td>8–16 hours ${K8(1097)}</td></tr>
      <tr><th scope="row">Maintenance example in Miller</th><td>1.5 units/kg/hour ${K8(1097)}</td><td>1.5 units/kg per 2 hours ${K8(1097)}</td></tr>
    </tbody></table></div>
  <p>For elective surgery, the level is measured 48 hours beforehand. ${K8(1097)} Miller’s chapter on coexisting diseases gives a target of 40%. ${K8(1097)} The example of reaching this target from zero activity with 20 units/kg fits FVIII. ${K8(1097)} In the formulae of the preoperative evaluation chapter, the expected rise with 1 unit/kg is 2 percentage points for FVIII and 1 for FIX. ${K8('1007–1008')} The guideline targets cited in the preoperative chapter are higher for major surgery. ${K8(1007)}</p>
  <p>Replacement continues for about 6–10 days after surgery, depending on factor activity. ${K8(1097)} Make the plan with the haematologist; avoid intramuscular injections. ${K8('1007–1008')}</p>
  <h3>If the level does not rise as expected, think of an inhibitor</h3>
  <p>In about 10% of people with haemophilia A or B, an antibody that inactivates the factor develops, most often of IgG type. ${K8(1097)} The clue is that factor activity does not increase when the patient’s plasma is incubated with fresh frozen plasma. ${K8(1097)} Plasmapheresis does not remove the antibody well, and the response to immunosuppression is variable. ${K8(1097)} If an inhibitor is present, plan treatment with the haematologist. ${K8(1007)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-vwd">
  <h2>von Willebrand disease: do not give DDAVP without knowing the type</h2>
  <p class="intro">von Willebrand disease (vWD) is the most common inherited coagulopathy; it affects about 1% of the population, in both sexes. ${K8(1008)} Desmopressin (DDAVP) increases the release of von Willebrand factor (vWF) from the endothelium. ${K8(1008)} In type 3 there is very little or no vWF to release; in type 2B, the abnormal vWF that is released can cause thrombocytopenia. ${K8(1008)}</p>
  ${sekil('vwd', 'What does DDAVP release from the endothelium?', `The molecule counts are schematic; the 3–4-fold rise and the differences between types are from the book. ${K8(1008)}`)}
  <p>The INR and platelet count are mostly normal; mild thrombocytopenia may occur in type 2B. The aPTT may be prolonged, or remain normal in mild disease. ${K8(1008)}</p>
  <p>Diagnosis rests on three measurements: vWF function measured by the ristocetin cofactor assay, vWF antigen and factor VIII. Most patients have a bleeding history. ${K8(1008)} Some patients are not diagnosed until major surgery or the use of aspirin/NSAIDs. ${K8(1008)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Type</th><th scope="col">Defect</th><th scope="col">Treatment according to Miller (DDAVP response is tested)</th></tr></thead>
    <tbody>
      <tr><th scope="row">1</th><td>80% of cases; quantitative ${K8(1008)}</td><td>Desmopressin ${K8(1008)}</td></tr>
      <tr><th scope="row">2A</th><td>Quantitative and qualitative ${K8(1008)}</td><td>Desmopressin ${K8(1008)}</td></tr>
      <tr><th scope="row">2B</th><td>Rare; quantitative and qualitative ${K8(1008)}</td><td>FVIII concentrate containing vWF, or cryoprecipitate if unavailable; <b>DDAVP contraindicated</b> ${K8(1008)}</td></tr>
      <tr><th scope="row">2M</th><td>Qualitative ${K8(1008)}</td><td>Desmopressin ${K8(1008)}</td></tr>
      <tr><th scope="row">2N</th><td>Qualitative; vWF level normal, FVIII low ${K8(1008)}</td><td>Desmopressin; the effect may be very short-lived ${K8(1008)}</td></tr>
      <tr><th scope="row">3</th><td>Rare; vWF very low or unmeasurable ${K8(1008)}</td><td>Desmopressin generally ineffective and not recommended; vWF preparation ${K8(1008)}</td></tr>
    </tbody></table></div>
  <p>Types 1, 2A, 2B and 2M are generally autosomal dominant; type 3 is autosomal recessive. ${K8(1008)}</p>
  <div class="card"><h3>Giving DDAVP</h3>
    <ul>
      <li><b>IV:</b> 0.3 µg/kg over 15–30 minutes. ${K8(1008)} Slow administration reduces hypotension, flushing and tachycardia. ${K8(1008)}</li>
      <li><b>Nasal spray:</b> 150 µg under 50 kg, 300 µg at 50 kg and above. ${K8(1008)}</li>
      <li><b>Expected:</b> vWF typically rises 3–4-fold. ${K8(1008)} FVIII and plasminogen activator are also released. ${K8(1008)}</li>
      <li><b>Trial dose:</b> the response varies from person to person. ${K8(1008)} Give a test dose before surgery and monitor vWF and FVIII for 4 hours. ${K8(1008)}</li>
    </ul></div>
  <p>If the response is inadequate, vWF is given: FVIII concentrate containing vWF, purified vWF or recombinant vWF. Cryoprecipitate can be used, but because its risk of viral transmission is higher, it is kept in reserve when these are available. ${K8(1008)} A haematologist takes part in care. ${K8(1008)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-litik">
  <h2>Patient given a fibrinolytic, DDAVP in cardiac surgery and massive transfusion</h2>
  <p class="intro">Heparin stops a clot growing; it does not dissolve it. ${K8(1097)} Urokinase, streptokinase and t-PA dissolve the clot, and in doing so they also break down the haemostatic plug at the surgical site. ${K8(1097)}</p>
  ${sekil('litik', 'The same thrombus: heparin or a fibrinolytic', `The rate of dissolution and the moment the drug is stopped are schematic. ${K8(1097)}`)}
  <p>These drugs are used in pulmonary embolism, deep vein thrombosis, stroke and occlusive arterial disease. ${K8(1097)} Stopping the drug and replacing fibrinogen with cryoprecipitate or plasma can bring bleeding under control quickly. ${K8(1097)} Because the effect of urokinase and streptokinase usually ends within 1 hour, this is rarely needed before surgery. ${K8(1097)}</p>
  <p>Data are insufficient on the best preparation for a patient who has recently received t-PA. ${K8(1097)} Waiting three half-lives is not always possible; the rise in plasmin activity can be measured for 4–8 hours, sometimes longer. ${K8(1097)} Careful observation of the field may also not be enough. ${K8(1097)} In a vascular or cardiac patient who needs intraoperative heparin, some clinicians give cryoprecipitate beforehand and EACA during heparin. ${K8(1097)}</p>
  <h3>Is DDAVP routine?</h3>
  <p>In a meta-analysis of cardiac surgery, DDAVP did not reduce transfusion to a clinically significant degree in unselected patients; it is not recommended routinely. ${K8(1098)} It may reduce postoperative bleeding in three subgroups: ${K8(1098)}</p>
  <ul>
    <li>Those who took aspirin in the last 7 days. ${K8(1098)}</li>
    <li>Those with a CPB time over 140 minutes. ${K8(1098)}</li>
    <li>Those with demonstrated platelet dysfunction. ${K8(1098)}</li>
  </ul>
  <p>In massive gastrointestinal bleeding and trauma, platelets are depleted first and then clotting factors; the deficiency appears after about 10 units of blood and is corrected with platelet concentrate and fresh frozen plasma. A 1:1:1 ratio of red cells, plasma and platelets may be useful. ${K8(1097)} Administration and monitoring are in <a href="#/dersler/klinik/25c">Lesson 25c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-granulosit">
  <h2>Granulocytopenia and growth factors</h2>
  <p class="intro">Miller reports a survival benefit from growth factors and granulocyte transfusion in septic patients with a granulocyte count below 500/mm³. ${K8(1095)}</p>
  ${sekil('ilik', 'Which growth factor stimulates each cell type to proliferate?', `The cell lineage diagram is simplified. ${K8('1096–1097')}`)}
  <p>In addition to erythropoietin, more than 14 haemolymphopoietic growth factors or cytokines have been identified and cloned; they act through cell-surface receptors. ${K8(1095)} Colony-stimulating factors allow more intensive cancer treatment. ${K8(1095)} A few perioperative reports have described impaired gas exchange when adverse immune effects appear. ${K8(1095)}</p>
  <p>In bone marrow transplantation, complications usually arise not during cell collection but after the transplant. ${K8(1095)} An abnormal pulmonary function test before transplant predicts later complications, but not strongly enough to preclude the transplant. ${K8(1095)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Main effects of growth factors</caption>
    <thead><tr><th scope="col">Factor (other name)</th><th scope="col">Effect</th></tr></thead>
    <tbody>
      <tr><th scope="row">Erythropoietin</th><td>Red cell production ${K8(1096)}</td></tr>
      <tr><th scope="row">G-CSF</th><td>Granulocyte proliferation and differentiation; releases neutrophils from the marrow and increases their chemotaxis, phagocytosis, antibody-dependent cytotoxicity and oxidative metabolism. With IL-3 it stimulates megakaryocyte colony formation. It increases monocyte killing of <em>Candida</em>, <em>M. avium-intracellulare</em> and tumour cells ${K8(1096)}</td></tr>
      <tr><th scope="row">GM-CSF</th><td>Granulocytes, macrophages and megakaryocytes; erythropoiesis in the presence of erythropoietin. ${K8(1096)} It increases neutrophil, eosinophil and macrophage activity, neutrophil adhesion, histamine release from basophils, IL-2-stimulated T-cell proliferation and proliferation of B-cell lines ${K8(1096)}</td></tr>
      <tr><th scope="row">CSF-1 (macrophage CSF)</th><td>Mainly monocytes–macrophages; phagocytosis, killing, migration and antitumour activity; secretion of plasminogen activator, G-CSF, interferon, IL-3 and TNF ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-3 (multi-CSF)</th><td>Granulocytes, macrophages, eosinophils, mast cells, megakaryocytes, T and B cells and early myeloid stem cells; erythroid colonies with erythropoietin; AML blast proliferation; histamine from mast cells ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-1 (endogenous pyrogen)</th><td>Acute-phase proteins; resting T cells; monocyte and neutrophil chemotaxis; production of other growth factors; protection from radiation in mice ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-2 (T-cell growth factor)</th><td>T cells, cytotoxic T cells and natural killer cells; synthesis of other cytokines ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-4 (BSF-1)</th><td>IgG and IgE; class II MHC and Fc receptor and DNA synthesis in B cells; activated T cells and mast cells; granulocytes with G-CSF, erythroid and megakaryocyte colonies with erythropoietin and IL-1 ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-5 (eosinophil differentiation factor)</th><td>Eosinophils (synergy with GM-CSF and IL-3); IgA and IgG; B-cell differentiation; IL-2 receptor ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-6 (BSF-2, interferon-β₂)</th><td>B-cell differentiation and IgG; T-cell cytotoxicity; early myeloid cells with IL-3; platelet production ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-7 (lymphopoietin-1)</th><td>Production of precursor B cells and T-cell proliferation ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-8</th><td>Inflammatory mediator that activates neutrophils; not considered a true growth factor ${K8('1096–1097')}</td></tr>
      <tr><th scope="row">IL-9</th><td>Erythroid colonies and megakaryocytes ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-10</th><td>Cytokine production in T<sub>H</sub>1 cells is <b>suppressed</b> ${K8(1097)}</td></tr>
      <tr><th scope="row">IL-11</th><td>B-cell, megakaryocyte and mast cell precursors ${K8(1097)}</td></tr>
      <tr><th scope="row">Stem cell factor (mast cell factor)</th><td>Synergistic with other cytokines; relatively early stem cells and precursor B cells ${K8(1097)}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl33b-onko">
  <h2>Effects of the tumour, chemotherapy and radiotherapy in patients with cancer</h2>
  <p class="intro">A patient with cancer may otherwise be healthy, or may have every system affected. ${K8(1098)} For this reason all systems are assessed; chemotherapy toxicity depends on the drug and the dose. ${K8(1098)}</p>
  <ul>
    <li><b>Metabolic:</b> hypercalcaemia from bone invasion or ectopic PTH and similar substances; uric acid nephropathy; hyponatraemia, especially in small cell lung cancer; tumour-related hypoglycaemia. ${K8(1098)}</li>
    <li><b>General:</b> nausea, vomiting, anorexia, cachexia, fever. ${K8(1098)}</li>
    <li><b>Neurological:</b> intracranial metastasis (10–20% of all cancers), peripheral nerve and spinal cord involvement, meningeal carcinomatosis, treatment-related neuropathy. ${K8(1098)}</li>
    <li><b>Paraneoplastic:</b> dermatomyositis, Lambert–Eaton syndrome, myopathy, distal neuropathy. ${K8(1098)} The details of Lambert–Eaton syndrome are in <a href="#/dersler/klinik/10b">Lesson 10b</a>.</li>
  </ul>
  ${sekil('kemo', 'Choose the drug and see the damaged organ', K8(1098))}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Group</th><th scope="col">Toxicity</th></tr></thead>
    <tbody>
      <tr><th scope="row">Alkylating agents (cyclophosphamide, chlormethine)</th><td>Bone marrow suppression including thrombocytopenia, alopecia, haemorrhagic cystitis, nausea and vomiting. <b>They can act as anticholinesterases and prolong neuromuscular block.</b> ${K8(1098)}</td></tr>
      <tr><th scope="row">Vincristine</th><td>Peripheral neuropathy, syndrome of inappropriate ADH secretion ${K8(1098)}</td></tr>
      <tr><th scope="row">Vinblastine</th><td>Myelotoxicity ${K8(1098)}</td></tr>
      <tr><th scope="row">Cisplatin</th><td>Peripheral neuropathy, severe nausea ${K8(1098)}</td></tr>
      <tr><th scope="row">Nitrosoureas</th><td>Severe liver and kidney damage, marrow toxicity, myalgia, paraesthesia ${K8(1098)}</td></tr>
      <tr><th scope="row">Folic acid analogue (methotrexate)</th><td>Marrow suppression, ulcerative stomatitis, pulmonary interstitial infiltrates, GI toxicity, occasionally severe liver dysfunction ${K8(1098)}</td></tr>
      <tr><th scope="row">Pyrimidine analogues (fluorouracil, floxuridine)</th><td>Marrow toxicity, megaloblastic anaemia, nervous system dysfunction, liver and GI changes ${K8(1098)}</td></tr>
      <tr><th scope="row">Purine analogues (mercaptopurine, tioguanine)</th><td>Mainly marrow suppression ${K8(1098)}</td></tr>
      <tr><th scope="row">Antitumour antibiotics (doxorubicin, daunorubicin, plicamycin, mitomycin C, bleomycin)</th><td>Pulmonary infiltrate, cardiomyopathy (especially doxorubicin and daunorubicin), myelotoxicity, GI, liver and kidney dysfunction ${K8(1098)}</td></tr>
      <tr><th scope="row">Biological and immunomodulatory therapy</th><td>Toxicity depends on the change in immune function they cause ${K8(1098)}</td></tr>
    </tbody></table></div>
  <p>The cumulative dose limit of doxorubicin is in <a href="#/dersler/klinik/17b">Lesson 17b</a>, and oxygen and fluid management after bleomycin in <a href="#/dersler/klinik/12b">Lesson 12b</a>.</p>
  <div class="note plain"><b>Atlas note.</b> Miller calls all five antibiotics “anthracyclines”; strictly, only doxorubicin and daunorubicin are anthracyclines. ${K8(1098)} Cyclophosphamide can suppress plasma cholinesterase and prolong suxamethonium block.</div>

  <h3>Radiation limit by tissue</h3>
  ${sekil('rad', 'As the dose rises, which tissue limit is exceeded?', `The values are Miller’s example thresholds. The unit conversion is 100 rad = 1 Gy. The definition of the gray is in <a href="#/dersler/fizik/26">Physics 26</a>. ${K8(1098)}`)}
  <p>Among the tissues Miller lists, the organ with the lowest damage threshold is the lung. ${K8(1098)} The threshold for the heart is twice this; bone tolerates the highest dose. ${K8(1098)}</p>
  <h3>Pain and nausea</h3>
  <p>Many patients use high-dose analgesics; perioperative comfort matters, especially in the terminal period. ${K8(1098)} Ondansetron prevents vomiting, and midazolam prevents vomiting triggered by recall. ${K8(1098)} Neurokinin-1 antagonists are also approved for oncology patients. ${K8(1098)} Immunomodulators, stimulating factors and gene identification offer hope of more effective treatment with fewer side effects. ${K8(1098)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on haemolysis and platelet disorders, inherited bleeding disorders and the toxicity of cancer treatment.</p>
  <div data-viz="mtf" data-q="kl33b-1"></div>
  <div data-viz="mtf" data-q="kl33b-2"></div>
  <div data-viz="mtf" data-q="kl33b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl33b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>Describe your plan for elective major surgery in severe haemophilia A. For the sample calculation, take the weight as 70 kg and the baseline FVIII activity as 0%. What target and loading dose would you choose? What would you suspect if the level failed to rise as expected after the first dose?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>State the diagnosis and severity:</b> activity &lt;1% is severe haemophilia A. Expect a prolonged aPTT with a normal INR and platelet count. ${K8(1007)}</li>
    <li><b>Team and history:</b> a detailed plan with the haematologist; previous bleeding and family history. ${K8(1007)} The level is measured 48 hours before surgery. ${K8(1097)}</li>
    <li><b>Target:</b> 80–100% for major surgery. ${K8(1007)}</li>
    <li><b>Dose:</b> for a 100% target, 70 × 0.5 × (100 − 0) = 3500 units (50 units/kg). ${K8('1007–1008')}</li>
    <li><b>Maintenance:</b> the half-life is 6–10 hours; about 1.5 units/kg/hour, that is 105 units/hour. ${K8(1097)} The measured activity determines the rate. ${K8(1097)}</li>
    <li><b>After surgery:</b> a target of 50% until the wound heals. ${K8(1007)} Replacement continues for about 6–10 days according to the measured activity. ${K8(1097)} No intramuscular injections. ${K8(1008)}</li>
    <li><b>If the level does not rise:</b> think of an inhibitor (about 10% in Miller, mostly IgG). ${K8(1097)} On incubation with fresh frozen plasma, activity does not increase. ${K8(1097)} Plan treatment with the haematologist. ${K8(1007)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Put hours on the horizontal axis and factor VIII activity on the vertical axis. Show the curve falling by half in 6–10 hours after the loading dose, the 80–100% and 50% target lines, and the infusion slowing the decline. ${K8('1007, 1097')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) Would you give DDAVP if the patient had type 2B vWD? ${K8(1008)} (2) Which causes of a prolonged aPTT can a mixing test distinguish? ${K8(1007)} (3) If the platelet count falls in a patient receiving heparin on postoperative day 7, how do you assess the likelihood of HIT? ${K8('1008, 1097')} (4) How do you prepare the operating theatre for cold antibody haemolytic anaemia? ${K8(1095)} (5) Why can neuromuscular block be prolonged in a patient who has received cyclophosphamide? ${K8(1098)}</div>
</section>

<section class="wrap blk ders-sec" id="kl33b-ozet">
  <h2>Summary</h2>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Disorder</th><th scope="col">Distinguishing feature</th></tr></thead>
    <tbody>
      <tr><th scope="row">AIHA</th><td>Agglutination in the cold, or IgG and difficult cross-matching in the warm type. ${K8(1095)}</td></tr>
      <tr><th scope="row">ITP</th><td>Autoantibody-mediated platelet destruction. ${K8(1008)}</td></tr>
      <tr><th scope="row">Immune TTP</th><td>Antibody against ADAMTS13 and thrombotic microangiopathy. ${K8(1095)}</td></tr>
      <tr><th scope="row">Immune HIT</th><td>Antibody against the heparin–PF4 complex. ${K8(1008)}</td></tr>
      <tr><th scope="row">Haemophilia A/B</th><td>FVIII or FIX deficiency. ${K8(1007)}</td></tr>
      <tr><th scope="row">vWD</th><td>Defect in the amount or function of vWF. ${K8(1008)}</td></tr>
    </tbody></table></div>
  <ul class="ozet">
    <li>With cold antibodies, red cells and fluids are warmed and the patient is kept at 37 °C; with warm antibodies, arrangements for compatible blood are made before surgery. ${K8(1095)}</li>
    <li>In unexpected thrombocytopenia, repeat with an EDTA-free tube; in ITP, steroids, splenectomy, immunoglobulin; in TTP, plasma exchange. ${K8('1008, 1095')}</li>
    <li>Immune HIT usually develops 5–10 days after first exposure but can develop within hours in sensitised patients; if clinical suspicion is high, treatment can start without waiting for the test result. ${K8('1008, 1097')}</li>
    <li>For a prolonged aPTT, repeat the test, check for heparin exposure and then perform a mixing test. ${K8(1007)} Correction suggests a factor deficiency; failure to correct suggests an inhibitor. ${K8(1007)}</li>
    <li>For major surgery the target is 80–100% in haemophilia A and 60–80% in B. ${K8('1007–1008')} The FVIII dose has a 0.5 multiplier; the FIX dose does not. ${K8('1007–1008')}</li>
    <li>DDAVP 0.3 µg/kg is the first choice in type 1, contraindicated in type 2B and generally ineffective in type 3. ${K8(1008)}</li>
    <li>Link each cancer drug to its target organ or toxicity. Doxorubicin affects the heart, methotrexate affects the lungs and bone marrow, and vincristine and cisplatin affect nerves. Cyclophosphamide can cause haemorrhagic cystitis and prolong neuromuscular block. ${K8(1098)}</li>
    <li>In Miller’s list the organ most sensitive to radiation is the lung (1500 rad) and the most resistant is bone (7500 rad). ${K8(1098)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="33b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/33a">← Porphyrias, primary immunodeficiencies, mastocytosis, cystic fibrosis and connective tissue diseases</a>
    <a href="#/dersler/klinik/33c">Next: Rare comorbidities in pregnancy, coagulopathies, heart disease and peripartum cardiomyopathy (PPCM) →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl33b-1'] = soru(1,
    'Which of the following are true about haemolytic anaemias and platelet disorders?',
    'K8 C1 B31–B32 · Haemolysis and platelets', [
      { t: 'In warm antibody autoimmune haemolytic anaemia, the key measure is to keep the patient at 37 °C to prevent red cell agglutination.', d: false, n: 'False. Agglutination prevented by warmth is a feature of the cold antibody type; in the warm type, haemolysis is IgG-mediated and the main difficulty is cross-matching [[K8 C1 s. 1095]].' },
      { t: 'In immune thrombotic thrombocytopenic purpura, the antibodies target ADAMTS13.', d: true, n: 'True. It is a rare, immune-mediated thrombotic microangiopathy; plasma exchange, corticosteroids and rituximab have improved survival [[K8 C1 s. 1095]].' },
      { t: 'In immune thrombocytopenia, patients bleed more than expected at the same platelet count.', d: false, n: 'False. Patients bleed less than expected even at very low counts, probably because young platelets predominate [[K8 C1 s. 1008]].' },
      { t: 'In a previously sensitised patient, heparin-induced thrombocytopenia can develop within hours after heparin is given again.', d: true, n: 'True. On first exposure it usually takes 5–10 days; on re-exposure, hours may be enough [[K8 C1 s. 1008]] [[K8 C1 s. 1097]].' },
      { t: 'Platelet clumping in an EDTA tube can cause spurious thrombocytopenia.', d: true, n: 'True. If the count is unexpectedly low, the test is therefore repeated using an EDTA-free tube and the blood film is examined [[K8 C1 s. 1008]].' }
    ]);

  VERI.sorular['kl33b-2'] = soru(2,
    'Which of the following are true about the perioperative management of inherited bleeding disorders?',
    'K8 C1 B31–B32 · Haemophilia and vWD', [
      { t: 'Desmopressin is contraindicated in type 2B von Willebrand disease.', d: true, n: 'True. It can increase the release of abnormal vWF and cause thrombocytopenia; FVIII concentrate containing vWF is preferred to cryoprecipitate [[K8 C1 s. 1008]].' },
      { t: 'In haemophilia B, the dose needed to raise FIX activity by 60 percentage points is 30 units/kg.', d: false, n: 'False. The FIX dose is kg × desired rise, that is 60 units/kg; the 0.5 multiplier is only in the FVIII formula [[K8 C1 s. 1007–1008]].' },
      { t: 'In haemophilia A the INR is typically prolonged and the aPTT remains normal.', d: false, n: 'False. The aPTT is prolonged; the INR and platelet count are normal [[K8 C1 s. 1007]].' },
      { t: 'Correction of a prolonged aPTT after mixing with normal plasma suggests a factor deficiency.', d: true, n: 'True. In a factor deficiency the aPTT corrects; in the presence of an inhibitor it does not [[K8 C1 s. 1007]].' },
      { t: 'Inhibitor antibodies that develop in haemophilia are effectively removed by plasmapheresis.', d: false, n: 'False. They are mostly IgG and are poorly removed by plasmapheresis; the response to immunosuppression is variable [[K8 C1 s. 1097]].' }
    ]);

  VERI.sorular['kl33b-3'] = soru(3,
    'Which of the following are true about the toxicity of cancer treatment and the use of DDAVP in cardiac surgery?',
    'K8 C1 B32 · Oncological disease and DDAVP', [
      { t: 'Cyclophosphamide can prolong neuromuscular block.', d: true, n: 'True. Alkylating agents can act as anticholinesterases [[K8 C1 s. 1098]].' },
      { t: 'Vincristine can cause peripheral neuropathy and the syndrome of inappropriate ADH secretion.', d: true, n: 'True. The prominent effect of vinblastine, by contrast, is myelotoxicity [[K8 C1 s. 1098]].' },
      { t: 'According to the radiation thresholds given by Miller, the damage threshold of the kidney is higher than that of the spinal cord.', d: false, n: 'False. Miller gives 2400 rad for the kidney and 4000 rad for the spinal cord [[K8 C1 s. 1098]].' },
      { t: 'Methotrexate can cause pulmonary interstitial infiltrates.', d: true, n: 'True. It also causes marrow suppression, ulcerative stomatitis, GI toxicity and sometimes severe liver dysfunction [[K8 C1 s. 1098]].' },
      { t: 'Routine desmopressin is not recommended in unselected patients undergoing cardiopulmonary bypass.', d: true, n: 'True. In the meta-analysis, exposure to transfusion was not reduced to a clinically significant degree; the benefit may lie in selected subgroups [[K8 C1 s. 1098]].' }
    ]);
})();
