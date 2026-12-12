VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, foot = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl34a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;

  const NAV = [
    ['anemi', 'Preoperative anaemia'],
    ['es', 'Red cell unit'],
    ['esik', 'Transfusion threshold'],
    ['kayip', 'Next unit'],
    ['trombosit', 'Platelets'],
    ['plazma', 'FFP and cryoprecipitate'],
    ['oran', 'Component ratios'],
    ['hboc', 'Synthetic carriers'],
    ['otolog', 'Autologous donation and ANH'],
    ['kurtarma', 'Cell salvage'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/34a'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 34 · Lesson 34a · Miller supplement',
    baslik: 'Patient blood management (PBM): restrictive transfusion thresholds, component strategies and autologous blood conservation (ANH, cell salvage)',
    lede: `Would you give blood at a haemoglobin of 7.8 g/dL? The answer lies not only in this number, but in the patient’s condition, ongoing bleeding and how much of their own blood you can conserve. ${K8(1595)} ${K8(1598)}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl34a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl34a-anemi">
  <h2>Blood management starts weeks before surgery</h2>
  <p class="intro"><em>Patient blood management</em> (PBM) aims to reduce transfusion and, where possible, to avoid it. ${K8(1595)} Plan three steps together. Correct preoperative anaemia, conserve blood during surgery, and consider the restrictive threshold in the stable patient. ${K8('1597–1598')} For the basics, see the lessons on <a href="#/dersler/fizyoloji/72">haemostasis</a>, <a href="#/dersler/fizyoloji/73">transfusion</a> and <a href="#/dersler/fizyoloji/74">anaemia</a>.</p>
  ${sekil('anemi', 'Given the time until surgery, what are your options?', `Change the time: a window of 3–8 weeks allows time for iron therapy. ${K8(1597)}`, `The bone marrow and the Hb bar are schematic; the durations and anaemia thresholds come from the book. ${K8(1597)}`)}
  <ul>
    <li><b>Definition:</b> Hb &lt;12 g/dL in women, &lt;13 g/dL in men. ${K8(1597)}</li>
    <li><b>Importance:</b> Present in up to 40% of major surgery patients. ${K8(1597)} It is an independent risk factor for perioperative mortality and postoperative acute kidney injury. ${K8(1597)}</li>
    <li><b>When to check?</b> If the expected loss exceeds 500 mL, Hb is ideally measured 3–8 weeks beforehand. ${K8(1597)} This leaves time for iron therapy and for correcting nutritional deficiencies. ${K8(1597)}</li>
  </ul>
  <div class="cols">
    <div class="card">
      <h3>Iron</h3>
      <p>In an abdominal surgery study cited by K8, intravenous iron raised Hb, reduced transfusion and shortened hospital stay. ${K8(1597)} If given for long enough and tolerated, oral therapy can also correct anaemia as well as intravenous iron. ${K8(1597)}</p>
    </div>
    <div class="card">
      <h3>Erythropoiesis-stimulating agents (ESAs)</h3>
      <p>Agents such as darbepoetin alfa stimulate red cell precursors in the bone marrow. ${K8(1597)} They are commonly used in end-stage renal disease and in anaemic patients receiving chemotherapy. ${K8(1597)} The evidence for perioperative benefit and safety is mixed. ${K8(1597)}</p>
      <p>A single dose of erythropoietin 2 days before cardiac surgery reduced transfusion in anaemic patients. ${K8(1597)} The study was underpowered; concerns about hypertension and thrombosis persist. ${K8(1597)}</p>
    </div>
    <div class="card">
      <h3>Prophylactic red cell transfusion</h3>
      <p>When time is short, giving red cells before surgery has been proposed, but it is controversial. ${K8(1597)} Retrospective data show no benefit even in severe anaemia. ${K8(1597)} In some patients, such a transfusion may be an independent predictor of complications. ${K8(1597)}</p>
    </div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The book mentions the PREVENTT trial as still ongoing. ${K8(1597)} In the results published in 2020, intravenous iron before major abdominal surgery did not reduce the composite outcome of transfusion or death.</div>
</section>

<section class="wrap blk ders-sec" id="kl34a-es">
  <h2>What does a red cell unit contain and which fluids can accompany it?</h2>
  <p class="intro">Packed red blood cells (PRBC) carry the same amount of Hb as whole blood; most of the plasma has been removed, and the haematocrit (Hct) is about 60%. ${K8(1594)} Packed red cells are sufficient for most indications other than severe bleeding; plasma and the other components are left for other patients. ${K8(1594)} Whole blood is either unavailable or supplied only in trauma centres or under special arrangements. ${K8(1594)} Product preparation and compatibility testing are in <a href="#/dersler/klinik/25b">Lesson 25b</a>.</p>
  ${sekil('tasiyici', 'What happened in the mixing experiment in K8?', `Choose the fluid and the temperature: in a hypotonic medium the red cell swells and eventually bursts. ${K8(1595)}`, `The haemolysis grades refer to the 1:1 mixture at 30 minutes; the cell drawing is schematic. This experiment does not establish a protocol for co-administration through the same IV line. ${K8(1595)}`)}
  <p>A carrier fluid makes infusion easier, but what matters is whether it is hypotonic relative to plasma. ${K8('1594–1595')} In Table 49.6, the fluids used in mixtures showing neither haemolysis nor clots at either temperature are 0.9% saline, 5% dextrose in 0.45% or 0.9% saline, and Normosol-R pH 7.4. ${K8(1595)}</p>
  <p>K8 does not recommend lactated Ringer’s as a carrier, because calcium can accelerate clotting. ${K8(1594)} A few experimental studies, however, found it as acceptable as saline. ${K8(1594)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Measured content of packed red cells ${K8(1595)}</caption>
    <thead><tr><th scope="col">Hct</th><th scope="col">pH</th><th scope="col">pCO₂</th><th scope="col">HCO₃⁻</th><th scope="col">Na⁺</th><th scope="col">K⁺</th><th scope="col">Glucose</th><th scope="col">Lactic acid</th></tr></thead>
    <tbody><tr><td>57%</td><td>6.79</td><td>79 mmHg</td><td>11 mmol/L</td><td>126 mmol/L</td><td>20.5 mmol/L</td><td>24 mmol/L</td><td>9.4 mmol/L</td></tr></tbody></table></div>
  <p>The consequences of the acid, potassium and citrate load in rapid transfusion are covered in <a href="#/dersler/klinik/25c">Lesson 25c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34a-esik">
  <h2>At what haemoglobin level is transfusion indicated?</h2>
  <p class="intro">Red cells are given to increase oxygen-carrying capacity. ${K8(1595)} Without marked anaemia, a volume deficit is not an indication for red cells, because it can be corrected with fluids such as crystalloid. ${K8(1595)}</p>
  ${sekil('esik', 'Haemoglobin ruler: where do the thresholds diverge?', `Adjust the Hb slider: below 6, transfusion is almost always indicated; above 10, rarely. ${K8(1598)}`, `The ruler alone does not decide; the patient’s characteristics change the meaning of the same value. ${K8(1598)}`)}
  <div class="cols">
    <div class="card">
      <h3>Restrictive and liberal</h3>
      <p>In the restrictive strategy the threshold is 7–8 g/dL or lower; in the liberal strategy it is 9–10 g/dL or higher. ${K8(1597)} K8 cites the FOCUS trial in hip fracture surgery in the context of this comparison. ${K8(1597)} In most of the randomised trials evaluated in the book, the liberal approach brought no benefit. ${K8(1597)} When there is no benefit, the restrictive strategy is chosen, as fewer transfusion reactions are expected. ${K8(1597)}</p>
    </div>
    <div class="card">
      <h3>High-risk patient</h3>
      <p>Trials in high-risk cardiac surgery and septic shock have likewise shown no advantage for a liberal threshold. ${K8(1597)} One meta-analysis suggests that restrictive transfusion strategies may reduce healthcare-associated infections. ${K8(1597)} In intensive care, transfusion has been linked to ventilator-associated pneumonia and nosocomial infection, but there are many confounders. ${K8(1597)}</p>
    </div>
  </div>
  <h3>The five recommendations of ASA 2015</h3>
  <ol>
    <li>Transfusion is rarely indicated when Hb is &gt;10 g/dL and almost always indicated when it is &lt;6 g/dL; this is even more pronounced in acute anaemia. ${K8(1598)}</li>
    <li>A restrictive strategy (Hb &lt;8 g/dL) is used to reduce transfusion and its harms. ${K8(1598)}</li>
    <li>Multimodal protocols and algorithms, including point-of-care testing, are followed. ${K8(1598)}</li>
    <li>An approach that ignores physiological and surgical factors and applies a single Hb trigger to everyone is not recommended. ${K8(1598)}</li>
    <li>Where appropriate, blood salvage, acute normovolaemic haemodilution, deliberate hypotension and pharmacological reduction of blood loss may be useful. ${K8(1598)}</li>
  </ol>
  <h3>What the number does not tell you</h3>
  <ul>
    <li>According to the 1988 NIH consensus, transfusion is rarely needed above 10 g/dL in healthy patients and often needed below 7 g/dL in acute anaemia. ${K8(1595)} A patient with chronic anaemia (e.g. renal failure) may tolerate levels below 6–7 g/dL. ${K8(1595)}</li>
    <li>In normovolaemic anaemia, the increase in cardiac output raises oxygen delivery only to a limited extent. ${K8(1595)} At Hb 5.9 g/dL, splanchnic and preportal oxygen delivery and consumption were found to be inadequate. ${K8(1595)}</li>
    <li>At the start of acute bleeding, Hb falls only slightly, because the volume has not yet been replaced and the blood has not yet been diluted. ${K8(1598)}</li>
    <li>The increase in consumption when oxygen content is raised, and the oxygen extraction ratio, have been tried as indicators. ${K8(1595)} The extraction ratio requires invasive monitoring and has not markedly changed outcomes. ${K8(1595)} No single measure consistently predicts which patient will benefit. ${K8(1595)}</li>
    <li>The final decision rests on cardiovascular status, age, expected loss, arterial oxygenation, mixed venous oxygen tension, cardiac output and blood volume. ${K8(1595)}</li>
  </ul>
  <p>K8 suggests using different thresholds for a healthy young person and an older patient with severe cardiovascular disease. ${K8('1597–1598')} When the book was published, this approach had not been proven by a prospective randomised trial. ${K8('1597–1598')} Moreover, the restrictive–liberal debate concerns the <em>first</em> unit in a stable, non-bleeding patient. ${K8(1598)} An actively bleeding patient, especially one with cardiovascular disease, should probably be managed more liberally. ${K8(1598)}</p>
  <div class="note plain"><b>Atlas note.</b> The book generally describes thresholds of 7–8 g/dL or lower. ${K8(1597)} According to AABB 2023, transfusion is considered at Hb &lt;7 g/dL in a haemodynamically stable hospitalised adult (7.5 g/dL may be chosen in cardiac surgery, and 8 g/dL in orthopaedic surgery or known cardiovascular disease).</div>
</section>

<section class="wrap blk ders-sec" id="kl34a-kayip">
  <h2>Reassess before the next unit</h2>
  <p class="intro">When the first unit is finished, the second is not automatically indicated. ${K8(1595)} The patient is reassessed using five pieces of information: vital signs and their trend, measured and expected blood loss, the amount of fluid given, Hb, and the surgeon’s concerns. ${K8('1595–1596')}</p>
  ${sekil('kayip', 'How does the patient change as the percentage of blood loss rises?', `Increase the loss: in Classes III and IV of the American College of Surgeons classification, blood pressure falls and blood may be given alongside crystalloids. ${K8(1596)}`, `The vessel filling and the monitor are schematic. The volume calculation assumes a blood volume of 5 L. The shared limits of 15% and 30% have been assigned to Classes I and II respectively. ${K8(1596)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Classification of acute haemorrhage (American College of Surgeons) ${K8(1596)}</caption>
    <thead><tr><th scope="col">Finding</th><th scope="col">Class I</th><th scope="col">Class II</th><th scope="col">Class III</th><th scope="col">Class IV</th></tr></thead>
    <tbody>
      <tr><th scope="row">Loss (mL)</th><td>750</td><td>750–1500</td><td>1500–2000</td><td>≥2000</td></tr>
      <tr><th scope="row">Blood volume (%)</th><td>15</td><td>15–30</td><td>30–40</td><td>≥40</td></tr>
      <tr><th scope="row">Pulse (/min)</th><td>100</td><td>100</td><td>120</td><td>≥140</td></tr>
      <tr><th scope="row">Blood pressure</th><td>Normal</td><td>Normal</td><td>Decreased</td><td>Decreased</td></tr>
      <tr><th scope="row">Pulse pressure</th><td>Normal or increased</td><td>Decreased</td><td>Decreased</td><td>Decreased</td></tr>
      <tr><th scope="row">Capillary refill test</th><td>Normal</td><td>Positive</td><td>Positive</td><td>Positive</td></tr>
      <tr><th scope="row">Respiratory rate (/min)</th><td>14–20</td><td>20–30</td><td>30–40</td><td>35</td></tr>
      <tr><th scope="row">Urine output (mL/h)</th><td>30</td><td>20–30</td><td>5–10</td><td>Negligible</td></tr>
      <tr><th scope="row">Mental status</th><td>Slightly anxious</td><td>Mildly anxious</td><td>Anxious, confused</td><td>Confused, lethargic</td></tr>
      <tr><th scope="row">Fluid (3:1 rule)</th><td>Crystalloid</td><td>Crystalloid</td><td>Crystalloid ± blood</td><td>Crystalloid ± blood</td></tr>
    </tbody></table></div>
  <p>In the printed text, some single values (100, 120, 30, 35) lack a comparison sign. ${K8(1596)} These numbers cannot be interpreted as exact clinical thresholds. ${K8(1596)} The use of the classification in trauma is in <a href="#/dersler/resus/01a">Resuscitation 01a</a>.</p>
  <h3>Loss cannot be judged by eye</h3>
  <p>The standard approach is to combine observation with the weight difference between dry and bloody gauze swabs. ${K8(1596)} In spine surgery, anaesthetists overestimated loss by up to 40%. ${K8(1596)} Optical scanners give lower values than gravimetric calculation; there is no gold standard. ${K8(1596)}</p>
  <p>An estimate before incision, on the other hand, can err in the opposite direction. ${K8(1596)} In 10% of intermediate and major operations, surgeons and anaesthetists underestimated a loss exceeding 500 mL. ${K8(1596)} This can leave venous access and fluid preparation inadequate. ${K8(1596)} In the World Health Organization approach, the possibility of major bleeding is considered before induction. ${K8(1596)}</p>
  ${sekil('sphb', 'Continuous haemoglobin: do you look at the number or the trend?', `If SpHb falls rapidly from 11 to 9.5 g/dL, look for the cause even though the number alone may look acceptable. ${K8(1597)}`, `The curve, the error frequency and the ±1.5 g/dL band are examples. ${K8(1596)} The reported agreement of 1.0–1.5 g/dL is not an exact error limit. ${K8(1596)}`)}
  <div class="cols">
    <div class="card">
      <h3>SpHb (from the finger, continuous)</h3>
      <ul>
        <li>It agrees with laboratory Hb within 1.0–1.5 g/dL, but erroneous values are not rare. ${K8(1596)}</li>
        <li>Its performance deteriorates if Hb is moderately to severely low or if the patient is being actively resuscitated. ${K8(1596)}</li>
        <li>Accuracy depends on finger perfusion and temperature; it improves when the perfusion index (PI) is above 4–5%. ${K8(1596)}</li>
        <li>A digital block with bupivacaine increased the number of accurate values for several hours. ${K8(1596)} Warming the finger is also expected to help, but has not been specifically studied. ${K8(1596)}</li>
        <li>If the value suddenly changes by 1–2 g/dL, look for the cause. ${K8(1597)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Point-of-care blood test</h3>
      <p>HemoCue gives a result in under 5 minutes; it is highly accurate if the operator is trained. ${K8(1597)} Compared with RapidLab and i-STAT, inter-method reliability is favourable. ${K8(1597)}</p>
      <p>When interpreting intermittent Hb measurements, take into account fluid shifts, intravenous infusions and the transfusion itself. ${K8(1596)}</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl34a-trombosit">
  <h2>Assess platelet count, platelet function and bleeding together</h2>
  <p class="intro">The same platelet count can be adequate in a patient receiving chemotherapy and inadequate in brain surgery. ${K8(1599)}</p>
  ${sekil('trombosit', 'Proportion of patients bleeding as the count falls', `In Table 49.10, no bleeding was seen in 21 patients above 100,000/mm³. ${K8(1599)} All 5 patients below 50,000/mm³ bled. ${K8(1599)}`, `The proportions were calculated from the patient numbers in the table (0/21, 3/14, 7/11, 5/5); the groups are small. ${K8(1599)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Setting and platelet count</caption>
    <thead><tr><th scope="col">Setting</th><th scope="col">Count in K8 (×10⁹/L)</th><th scope="col">Approach</th></tr></thead>
    <tbody>
      <tr><td>Surgical/obstetric prophylaxis</td><td>&gt;100</td><td>Rarely indicated ${K8(1599)}</td></tr>
      <tr><td>Surgical/obstetric prophylaxis</td><td>50–100</td><td>Depends on bleeding risk ${K8(1599)}</td></tr>
      <tr><td>Surgical/obstetric prophylaxis</td><td>&lt;50</td><td>Usually indicated ${K8(1599)}</td></tr>
      <tr><td>Neurosurgery</td><td>100</td><td>May be targeted ${K8(1599)}</td></tr>
      <tr><td>Bone marrow biopsy, lumbar puncture</td><td>20–30</td><td>Target range in K8 ${K8(1599)}</td></tr>
      <tr><td>Chemotherapy (prophylaxis)</td><td>10</td><td>May be sufficient ${K8(1599)}</td></tr>
      <tr><td>Clinical bleeding + severe thrombocytopenia</td><td>&lt;20</td><td>Transfusion is usually needed ${K8(1599)}</td></tr>
    </tbody></table></div>
  <p>Very low counts can occur without bleeding. ${K8(1599)} The decision on prophylaxis depends on the patient’s condition and the planned procedure. ${K8(1599)} Thresholds for procedures vary between institutions. ${K8(1599)} The antithrombotic rules for neuraxial block are in <a href="#/dersler/klinik/22b">Lesson 22b</a>.</p>
  <h3>Other platelet recommendations of ASA 2015</h3>
  <ul>
    <li>Except in massive transfusion, the count is monitored; if possible, function is also measured. ${K8(1599)}</li>
    <li>Desmopressin is considered in excessive bleeding or suspected dysfunction. ${K8(1599)}</li>
    <li>Even when the count is adequate, transfusion may be indicated in known or suspected dysfunction: cardiopulmonary bypass (CPB), bleeding, recent antiplatelet use, congenital disorder. ${K8(1599)}</li>
  </ul>
  <div class="card">
    <h3>PATCH: intracerebral haemorrhage on antiplatelet therapy</h3>
    <p>Compared with standard care, platelet transfusion <b>increased</b> the risk of death or dependence at 3 months and of serious adverse events during admission. ${K8(1599)} Patients with a Glasgow Coma Scale score &lt;8 and those likely to need surgery within the first 24 hours were excluded. ${K8(1599)} The authors’ conclusion: without active bleeding, there is no indication in these patients. ${K8(1599)}</p>
  </div>
  <h3>What does the product contain and what response can you expect?</h3>
  <ul>
    <li><b>Source:</b> A pool of 4–6 whole blood donations, or apheresis from a single donor. ${K8(1598)}</li>
    <li><b>Response:</b> In a 70 kg adult under ideal conditions, a single concentrate prepared from whole blood raises the count by 7–10 ×10⁹/L at 1 hour; for an increase of 100 ×10⁹/L, K8 gives an example of about ten single units. ${K8(1599)}</li>
    <li><b>Factors reducing the response:</b> Splenomegaly, prior sensitisation, fever, sepsis, active bleeding. ${K8(1599)}</li>
    <li><b>Compatibility:</b> ABO-compatible platelets are given when possible, but incompatible ones also provide adequate haemostasis. ${K8(1599)} Antibodies to HLA class I and ABO antigens can destroy platelets; even so, selection by antigen is not made in most patients. ${K8(1599)}</li>
    <li><b>Why is matching difficult?</b> Because platelets clump, an agglutination test cannot be used. ${K8(1599)} The immunoglobulin already present on their membranes makes it hard to detect antibody accumulation. ${K8(1599)}</li>
    <li><b>Special products:</b> Leucocyte-depleted and ultraviolet-irradiated concentrates have been recommended. ${K8(1599)}</li>
  </ul>
  <h3>The price of room temperature: bacteria</h3>
  <p>Platelets are stored at room temperature with continuous gentle agitation. ${K8(1598)} In K8 they are described as the only blood product stored at this temperature and routinely tested for bacteria. ${K8(1599)} If fever develops within 6 hours after transfusion, consider platelet-related sepsis. ${K8(1599)}</p>
  <p>With active surveillance, contamination was found in about one in 2500 units, and 25% of recipients of these products developed a septic reaction. ${K8('1598–1599')} The previously reported frequency was 1 in 100,000. ${K8('1598–1599')} Storing pooled product for 5 days instead of 4 increased sepsis 5-fold. ${K8(1598)}</p>
  <p>For this reason the shelf life was reduced from 7 days in 1984–1986 to 5 days. ${K8(1598)} The time remaining for clinical use was 6–7 days in 1984–1986, 3 days in 1986–1999 and 1999–2004, and 2.5–3 days after 2004. ${K8(1598)} The text, however, states that platelets kept under agitation can be used for up to 7 days. ${K8(1598)}</p>
  <details class="acc"><summary>Transfusion-related deaths in the USA (FDA)</summary>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th scope="col">Cause</th><th scope="col">2012–2015: n (%)</th><th scope="col">2016: n (%)</th></tr></thead>
      <tbody>
        <tr><td>TRALI</td><td>56 (39)</td><td>8 (19)</td></tr>
        <tr><td>TACO</td><td>37 (26)</td><td>19 (44)</td></tr>
        <tr><td>Haemolytic, non-ABO</td><td>18 (13)</td><td>1 (2)</td></tr>
        <tr><td>Contamination</td><td>14 (10)</td><td>5 (12)</td></tr>
        <tr><td>Haemolytic, ABO</td><td>10 (7)</td><td>4 (9)</td></tr>
        <tr><td>Anaphylaxis</td><td>6 (4)</td><td>5 (12)</td></tr>
        <tr><td>Hypotensive reaction</td><td>2 (1)</td><td>1 (2)</td></tr>
      </tbody></table></div>
    <p>${K8(1598)} Mechanism and treatment: <a href="#/dersler/klinik/25c">Lesson 25c</a>.</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="kl34a-plazma">
  <h2>FFP and cryoprecipitate: are clotting factors or fibrinogen deficient?</h2>
  <p class="intro">Fresh frozen plasma (FFP) is a broad mixture of factors; cryoprecipitate is the precipitate, rich in a few proteins, separated when FFP is thawed. ${K8('1599–1600')}</p>
  ${sekil('plazma', 'From plasma to cryoprecipitate', `Choose the product: in PF24, factor VIII falls by about 25%; in cryoprecipitate, fibrinogen, vWF, and factors VIII and XIII are concentrated. ${K8('1599–1600')}`, `The particle counts and the factor V level are schematic. The clock is a 24-hour clock. ${K8('1599–1600')}`)}
  <p>After collection, plasma is frozen within 8 hours or within 24 hours (PF24). ${K8(1599)} In PF24, factor V falls slightly and factor VIII by about 25%. ${K8(1599)} Thawed plasma can be stored at 1–6 °C for 5 days. ${K8(1599)}</p>
  <div class="cols">
    <div class="card">
      <h3>FFP: ASA 2015 as cited in K8</h3>
      <ol>
        <li>If possible, a coagulation test is performed first. ${K8(1600)}</li>
        <li>In the absence of heparin, it is given to correct coagulopathy if INR is &gt;2. ${K8(1600)}</li>
        <li>In transfusion of more than one blood volume (about 70 mL/kg), if testing cannot be done quickly, it is used to correct coagulopathy due to factor deficiency. ${K8(1600)}</li>
        <li>If no specific component is available, it corrects a known factor deficiency in patients with bleeding or disseminated intravascular coagulation (DIC). ${K8(1600)}</li>
        <li>In severe bleeding, if prothrombin complex concentrate is not available, it is used to reverse the effect of warfarin. ${K8(1600)}</li>
      </ol>
    </div>
    <div class="card">
      <h3>Cryoprecipitate: ASA 2015 as cited in K8</h3>
      <p>It is rarely indicated in a non-obstetric patient when fibrinogen is &gt;150 mg/dL. ${K8(1600)} Situations listed in K8:</p>
      <ol>
        <li>If the fibrinogen activity test suggests fibrinolysis ${K8(1600)}</li>
        <li>If fibrinogen is below 80–100 mg/dL in excessive bleeding ${K8(1600)}</li>
        <li>In excessive obstetric bleeding, even if fibrinogen is &gt;150 mg/dL ${K8(1600)}</li>
        <li>In massive transfusion, if fibrinogen cannot be measured in time ${K8(1600)}</li>
        <li>In congenital fibrinogen deficiency, consulting a haematologist if possible ${K8(1600)}</li>
        <li>In patients with type 1 or 2A von Willebrand disease who are bleeding, if there is no response to desmopressin or vWF/factor VIII concentrate, or if the concentrate is unavailable ${K8(1600)}</li>
        <li>In patients with type 2B, 2M, 2N or 3 von Willebrand disease who are bleeding, if there is no response to vWF/factor VIII concentrate, or if the concentrate is unavailable ${K8(1600)}</li>
      </ol>
    </div>
  </div>
  <p>For the interpretation of tests in liver disease, see <a href="#/dersler/klinik/13a">Lesson 13a</a>. The distinction between von Willebrand types is in <a href="#/dersler/klinik/33b">Lesson 33b</a>. FFP expands volume in acute bleeding, but there are safer and equally adequate options for volume alone. It carries the risk of TRALI, TACO, and allergic or anaphylactic reactions. ${K8(1600)}</p>
  <h3>Is prophylactic FFP needed before catheter insertion?</h3>
  <p>Among 1923 patients in 29 intensive care units in the United Kingdom, FFP use was more frequent with chronic liver disease and abnormal tests, and was not explained by the degree of prothrombin time prolongation alone. ${K8(1600)} In a randomised trial of critically ill patients with INR 1.5–3, there was no difference in bleeding. ${K8(1600)} The trial stopped early because of slow recruitment and may have been underpowered. ${K8(1600)} Only 54% of those given FFP had their INR fall below 1.5. ${K8(1600)} The answer is still unclear. ${K8(1600)}</p>
  <h3>When giving cryoprecipitate</h3>
  <ul>
    <li><b>Content:</b> Factor VIII:C, von Willebrand factor, fibrinogen, factor XIII and fibronectin; other plasma proteins are present in trace amounts. ${K8(1600)} Fibronectin may take part in the reticuloendothelial clearance of foreign material and bacteria. ${K8(1600)}</li>
    <li><b>Administration:</b> Infuse rapidly through a filter at a minimum rate of 200 mL/h. Complete the infusion within 6 hours of thawing. ${K8(1600)}</li>
    <li><b>Compatibility:</b> ABO-compatible product is often chosen, but because the antibody content is very low this is probably not very important. ${K8(1600)} Red cell fragments from an Rh-positive donor can sensitise an Rh-negative recipient. ${K8(1600)}</li>
    <li><b>Fibrin glue:</b> Prepared similarly to cryoprecipitate and applied to the surgical field together with thrombin; its clinical efficacy is difficult to prove. ${K8(1600)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34a-oran">
  <h2>Ratio in massive bleeding: 1:1:1 or 1:1:2?</h2>
  <p class="intro">Whole blood already contained plasma; marked thrombocytopenia also usually developed only after 15–20 units. ${K8(1600)} When practice moved to component therapy, and hence to PRBC, in the 1970s, coagulopathy in trauma increased and the idea of a fixed ratio was born. ${K8('1600–1601')}</p>
  ${sekil('oran', 'Hang the bags according to the ratio', `At 1:1:2, two red cell units correspond to one plasma unit and one sixth of an apheresis platelet unit. ${K8(1601)}`, `A pool of six bags or one apheresis unit counts as six platelet portions. ${K8(1601)} The ratio is read in the order plasma:platelets:red cells. ${K8(1601)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>How did the evidence evolve?</caption>
    <thead><tr><th scope="col">Study</th><th scope="col">Finding</th></tr></thead>
    <tbody>
      <tr><td>Holcomb et al.</td><td>In massive transfusion, a high platelet ratio was associated with better survival ${K8(1601)}</td></tr>
      <tr><td>Kornblith</td><td>1:1:1 was more haemostatic than 1:1:2 in the laboratory: higher factors II, V, VII, VIII, IX, X, antithrombin III, protein C and fibrinogen ${K8(1601)}</td></tr>
      <tr><td>PROMMTT, 10 trauma centres</td><td>In those receiving at least 3 units in the first 24 hours, high early plasma and platelet ratios were associated with lower mortality. Among patients who survived 24 hours, there was no association with mortality at 30 days ${K8(1601)}</td></tr>
      <tr><td>Groups with similar injury scores</td><td>Survival benefit only with a high plasma/red cell ratio; no additional morbidity benefit of 1:1 over 1:2 ${K8(1601)}</td></tr>
      <tr><td>PROPPR, randomised</td><td>No significant difference in 24-hour and 30-day mortality between 1:1:1 and 1:1:2 ${K8(1601)}</td></tr>
    </tbody></table></div>
  <p>Some trauma centres keep thawed plasma ready. ${K8(1600)} In severe trauma, one group of patients receiving red cells and plasma was additionally given 4 units of thawed plasma. ${K8(1600)} In this group, total product use and 30-day mortality decreased. ${K8(1600)} The survival curves for patients given 2 units of FFP during air transport and those receiving standard care diverged at 3 hours and favoured FFP through 30 days. ${K8(1600)}</p>
  <p>K8 limits the benefit of high-ratio plasma and platelet use to massive transfusion coagulopathy. ${K8(1601)} In other patients it has been associated with acute respiratory distress syndrome and organ dysfunction. ${K8(1601)} In postpartum haemorrhage, a high FFP/PRBC ratio has been seen together with the need for advanced interventions. ${K8(1601)} The algorithm is in <a href="#/dersler/klinik/34b">Lesson 34b</a>; test-guided management and factor concentrates are the subject of Lesson 34c.</p>
</section>

<section class="wrap blk ders-sec" id="kl34a-hboc">
  <h2>Why are synthetic oxygen carriers not on the shelf?</h2>
  <p class="intro">In Table 49.11, a product that needs no crossmatch, transmits no viruses and keeps for 1–3 years at room temperature is attractive. ${K8(1601)} The table gives a refrigerated shelf life of 42 days for allogeneic red cells. ${K8(1601)} Oxygen delivery by the synthetic carrier is rapid and consistent, whereas that of the red cell depends on 2,3-DPG. ${K8(1601)} The effect of the synthetic product lasts 1–3 days, not 60–90 days. ${K8(1601)}</p>
  ${sekil('hboc', 'How do the three carriers bind oxygen?', `Bovine haemoglobin, with a P50 of 43 mmHg, releases oxygen more readily than human haemoglobin (26 mmHg). ${K8(1602)}`, `The curves and the slope of the PFC line are schematic; the P50 values and the 300 mmHg limit of Fluosol-DA come from the book. ${K8('1601–1602')}`)}
  <ul>
    <li><b>Perfluorochemicals (PFC)</b> bind oxygen linearly. ${K8(1601)} Fluosol-DA had been approved for coronary interventions. ${K8(1601)} Because it is useful only when PaO₂ is above 300 mmHg, it was little used and was withdrawn in 1994. ${K8(1601)} Perfluorooctyl bromide carries 3–4 times more oxygen and has a longer half-life, but was not on the market when the book was published. ${K8(1601)}</li>
    <li><b>Haemoglobin-based oxygen carriers (HBOC)</b> are made from human, animal or recombinant haemoglobin. ${K8(1601)} The stroma is removed to prevent nephrotoxicity. ${K8(1601)} Cross-linking, pyridoxylation, polymerisation, conjugation or encapsulation is applied to reduce affinity and to prolong the short intravascular half-life. ${K8(1601)}</li>
    <li><b>The problem:</b> Stroma-free haemoglobin scavenges nitric oxide (NO) and causes severe arteriolar vasoconstriction. ${K8(1601)} Recombinant rHb 2.0 reduces this, but the problem is not solved. ${K8(1601)}</li>
    <li><b>Outcome:</b> In a meta-analysis of 16 trials and 3711 patients, five products were examined; myocardial infarction and death increased with all the technologies; the editorial put the increase in death at 30% and the increase in infarction at threefold. ${K8('1601–1602')}</li>
    <li><b>Area of use in K8:</b> Considered under expanded access, in a patient who cannot be given red cells, or as a bridge to stabilisation. ${K8(1602)} HBOC-201 has been reported in sickle cell crisis in patients who refuse red cells or for whom compatible blood cannot be found, and bovine pegylated carboxyhaemoglobin (Sanguinate) in a bleeding Jehovah’s Witness. ${K8(1602)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34a-otolog">
  <h2>The patient’s own blood: predeposit or haemodilution?</h2>
  <p class="intro">Autologous transfusion has three routes: preoperative autologous donation (PAD), acute normovolaemic haemodilution (ANH) and cell salvage. ${K8(1602)} It can also be a solution for a patient with a rare phenotype or an alloantibody. ${K8(1602)} The basic principles are in <a href="#/dersler/klinik/25c">Lesson 25c</a>; here are the details that change the choice.</p>
  <h3>Why has preoperative donation declined?</h3>
  <p>As the infection risk of allogeneic blood fell, the safety advantage of PAD shrank. ${K8(1602)} In most donors Hb should not be below 11 g/dL. ${K8(1602)} Donations are made at one-week intervals, and at least 72 hours is left between the last donation and surgery. ${K8(1602)} This time is allowed for volume restoration and for the product to be tested and prepared. ${K8(1602)}</p>
  <ul>
    <li>At 72 hours the volume is restored, but the red cell mass is not: recovery of 80% of it takes 25–168 days. ${K8(1602)}</li>
    <li>The patient enters surgery with an Hb lower by 1.1 g/dL on average. ${K8(1602)}</li>
    <li>The absolute risk of receiving allogeneic blood falls by 44%, while the risk of receiving blood from any source <b>rises</b> by 24%. ${K8(1602)}</li>
    <li>In autologous donors, the risk of hospital admission after donation is about 12 times that in allogeneic donors. ${K8(1602)} The criteria are looser; 15% of autologous donors did not meet the allogeneic donation criteria. ${K8(1602)}</li>
  </ul>
  <div class="card">
    <h3>Contraindications to an autologous donation programme</h3>
    <ul>
      <li>Evidence of infection and risk of bacteraemia ${K8(1602)}</li>
      <li>Planned surgery to correct aortic stenosis ${K8(1602)}</li>
      <li>Unstable angina, severe left main coronary disease ${K8(1602)}</li>
      <li>Recent myocardial infarction or cerebrovascular event (Box 49.2 does not make clear whether the event occurred less or more than six months ago) ${K8(1602)}</li>
      <li>Cyanotic heart disease, uncontrolled hypertension ${K8(1602)}</li>
      <li>Active seizure disorder ${K8(1602)}</li>
    </ul>
  </div>
  <h3>ANH: losing more dilute blood</h3>
  <p>Whole blood is withdrawn before significant bleeding begins, and the volume is replaced simultaneously. ${K8(1602)} Thereafter, each millilitre lost contains fewer red cells; this is the essence of the benefit. ${K8(1602)}</p>
  ${sekil('anhakis', 'Withdraw blood, maintain circulating volume and reinfuse the blood in reverse order', `For every 1 mL of blood withdrawn, give 3 mL of crystalloid or 1 mL of colloid. ${K8(1602)}`, `The number of bags, the cell density and the colour intensity are schematic. ${K8(1602)}`)}
  <ul>
    <li><b>Storage:</b> In a citrate bag, 8 hours at room temperature in the operating theatre, or 24 hours at 4 °C. ${K8(1602)}</li>
    <li><b>Reinfusion:</b> Reinfuse in reverse order of collection once major bleeding has stopped or when clinically appropriate. ${K8(1602)} The first bag collected is richest in Hb, platelets and factors, so it is left to last. ${K8(1602)}</li>
    <li><b>Agitation:</b> Although some recommend it, there is no formal recommendation requiring it; no difference was found on thromboelastography. ${K8(1602)}</li>
  </ul>
  <div class="card">
    <h3>Suitable patient for ANH</h3>
    <ul>
      <li>Transfusion likelihood above 10% (a procedure requiring crossmatching under the surgical blood ordering schedule) ${K8(1603)}</li>
      <li>Preoperative Hb at least 12 g/dL ${K8(1603)}</li>
      <li>No clinically significant coronary, pulmonary, renal or liver disease ${K8(1603)}</li>
      <li>No severe hypertension ${K8(1603)}</li>
      <li>No infection or risk of bacteraemia ${K8(1603)}</li>
    </ul>
    <p>The decision is based on vital signs, Hct, blood volume, expected loss and transfusion risk. ${K8(1603)}</p>
  </div>
  ${sekil('anhkazanc', 'The greater the blood loss, the greater the gain', `In a 100 kg patient, after 1500 mL of haemodilution, the red cell volume preserved at a loss of 2600 mL is 215 mL. ${K8(1603)}`, `Three bags of 500 mL are collected. ${K8(1603)} The dashed line shows the expected loss if ANH had not been performed. ${K8(1603)} Intermediate values are approximate. ${K8(1603)}`)}
  <p>If less than 15% of the blood volume is withdrawn, only 100 mL of red cells, that is, half a unit of PRBC, is saved. ${K8('1602–1603')} If an Hct of 28% is targeted after dilution and 2600 mL is lost, the gain rises to 215 mL. ${K8(1603)} Retrospective data suggest that even mild ANH may be beneficial. ${K8(1603)}</p>
  <ul>
    <li>In hip replacement, liver resection and vascular surgery, randomised trials have shown reduced transfusion. ${K8(1603)}</li>
    <li>In 29 randomised cardiac surgery trials cited by K8 (1252 ANH, 1187 control), fewer patients received blood, and postoperative loss fell from 450 to 388 mL. ${K8(1603)} A larger meta-analysis found a similar result but was criticised for heterogeneity and possible bias. ${K8(1603)}</li>
    <li>The whole blood withdrawn also preserves platelets and plasma and may reduce the need for other components. ${K8(1603)} In cardiac surgery, this blood is kept away from the effects of CPB and platelet dysfunction. ${K8(1603)}</li>
    <li><b>The risks rest on animal data:</b> In pigs, especially adults, fluid extravasation, bronchoconstriction and acute lung injury have been seen. ${K8(1603)} In dogs at an Hct of 30%, oxygen delivery to the heart, brain and spinal cord was preserved, and a possible risk to the kidney was reported. ${K8(1603)} Few of the studies compared organ damage. ${K8(1603)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The Turkish edition reports the difference as a ratio. The original meta-analysis found a mean reduction of 0.79 units of allogeneic red cells per patient. ${K8(1603)} In a 2025 randomised trial in cardiac surgery, ANH did not reduce the proportion of patients receiving allogeneic red cells.</div>
</section>

<section class="wrap blk ders-sec" id="kl34a-kurtarma">
  <h2>Cell salvage: from suction tip to vein</h2>
  <p class="intro">Blood in the surgical field is collected with an anticoagulant, centrifuged, washed and returned. ${K8('1603–1604')} It may be acceptable to Jehovah’s Witnesses, but it is discussed separately with each patient. ${K8(1603)} The approach in these patients is in <a href="#/dersler/klinik/17b">Lesson 17b</a>.</p>
  ${sekil('kurtarma', 'Salvage circuit: where are cells recovered and where are they lost?', `The double-lumen tip adds heparin or citrate to the blood; the centrifuge separates the dense red cells at the bottom and the plasma and anticoagulant at the top. ${K8('1603–1604')}`, `The circuit, flow rate and number of damaged cells are schematic. The volume, Hct, filter and the 150 mmHg limit come from the book. ${K8('1604–1605')}`)}
  <h3>When should it be set up? (AABB 2016)</h3>
  <ul>
    <li>If expected blood loss is 20% or more of the estimated blood volume ${K8(1603)}</li>
    <li>If no crossmatch-compatible blood can be found ${K8(1603)}</li>
    <li>If the patient refuses allogeneic blood but accepts salvaged blood ${K8(1603)}</li>
    <li>If the procedure usually requires more than one red cell unit ${K8(1603)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl"><caption>Procedures in which it may be indicated ${K8(1605)}</caption>
    <tbody>
      <tr><th scope="row">General surgery</th><td>Liver resection, splenectomy</td></tr>
      <tr><th scope="row">Neurosurgery</th><td>Basilar aneurysm</td></tr>
      <tr><th scope="row">Transplantation</th><td>Liver, kidney</td></tr>
      <tr><th scope="row">Cardiothoracic</th><td>Heart transplant or ventricular assist device implantation, lung transplant, coronary bypass, valve repair or replacement, aortic arch aneurysm, thoracic trauma</td></tr>
      <tr><th scope="row">Vascular</th><td>Aortic aneurysm, femoral bypass</td></tr>
      <tr><th scope="row">Orthopaedics</th><td>Total shoulder, total hip and revision, bilateral knee, multilevel spine, long bone fractures or open reduction–internal fixation</td></tr>
      <tr><th scope="row">Urology</th><td>Nephrectomy, radical prostatectomy</td></tr>
      <tr><th scope="row">Obstetrics and gynaecology</th><td>Hysterectomy; placenta accreta, increta, percreta</td></tr>
    </tbody></table></div>
  <h3>The blood obtained</h3>
  <p>From 500–700 mL of blood collected, 225–250 mL of red cells suspended in saline (Hct 50–60%) is obtained. ${K8(1604)} Continuously operating systems can provide the equivalent of 12 units of blood per hour. ${K8(1604)} Because of tissue debris, small clots and bone fragments, a 40 µm microaggregate filter is usually used for reinfusion. ${K8(1604)}</p>
  <p>Red cell survival appears equivalent to that of stored allogeneic blood. ${K8(1604)} 2,3-DPG is near normal; in stored blood it may fall by up to 90%. ${K8(1604)} P50 is similar to that of the patient’s fresh venous blood and higher than that of blood stored for two weeks. ${K8(1604)} The cells deform more easily than those in stored PRBC. ${K8(1604)} The meaning of this is in the lesson on <a href="#/dersler/fizyoloji/08">oxygen transport</a>.</p>
  <h3>Clock and label</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Time limits for salvaged blood ${K8(1604)}</caption>
    <thead><tr><th scope="col">Blood</th><th scope="col">Limit</th></tr></thead>
    <tbody>
      <tr><td>From a sterile field, washed with 0.9% saline</td><td>4 hours at room temperature after collection ends</td></tr>
      <tr><td>The same blood, if cooled</td><td>24 hours if placed at 1–6 °C within 4 hours</td></tr>
      <tr><td>Intraoperative blood collected by other means</td><td>Transfusion begins within 6 hours of the <b>start</b> of collection</td></tr>
      <tr><td>Postoperative or post-trauma collection</td><td>As above, start transfusion within 6 hours of starting collection</td></tr>
    </tbody></table></div>
  <p>Each unit is labelled with the patient’s first name, surname and identification number, the start and end date and time of collection, and “For Autologous Use Only”. ${K8(1604)} If it goes to the blood bank, it is handled like other autologous blood. ${K8(1604)}</p>
  <h3>Risks and obstacles</h3>
  <div class="cols">
    <div class="card">
      <h3>Haemolysis</h3>
      <p>High suction pressure, surface contact, turbulence and mechanical compression break the cells. ${K8('1604–1605')} Vacuum normally does not exceed 150 mmHg. ${K8('1604–1605')} It is rarely raised in rapid bleeding; one study reported no excessive haemolysis up to 300 mmHg. ${K8('1604–1605')} Free haemoglobin can be nephrotoxic and constricts vessels by scavenging NO; its clinical importance in salvage has not been determined. ${K8(1605)}</p>
    </div>
    <div class="card">
      <h3>Coagulopathy and air</h3>
      <p>In shed blood, clotting, fibrinolysis and haemolysis have already begun; large volumes, whether washed or not, have been associated with DIC. ${K8(1604)} Without systemic anticoagulation, clotting and fibrinolysis in slowly collected blood can abolish its haemostatic contribution. ${K8(1604)} Air embolism can be fatal; newer systems reduce the risk by not allowing direct connection to the intravenous line. ${K8(1604)} In systems that do not wash or concentrate, the risk of adverse effects is higher. ${K8(1604)}</p>
    </div>
    <div class="card">
      <h3>Infection</h3>
      <p>Cultures are sometimes positive, but clinical infection is rare. ${K8(1605)} A leucocyte filter may reduce the risk. ${K8(1605)}</p>
    </div>
    <div class="card">
      <h3>When to stop blood collection</h3>
      <ul>
        <li>Collection is <b>contraindicated</b> when procoagulants such as topical collagen are used because they can activate coagulation systemically ${K8(1605)}</li>
        <li>Chemicals that cannot be given intravenously: chlorhexidine, povidone-iodine, hydrogen peroxide ${K8(1605)}</li>
        <li>Hypotonic solutions that rupture red cells ${K8(1605)}</li>
      </ul>
    </div>
  </div>
  <p>Other reported reactions are hypervolaemia, hypotension, immune and non-immune haemolysis, febrile and allergic reactions, effects due to the anticoagulant or other contaminants, shivering and flushing. ${K8(1605)} For septic wounds and malignancy, see <a href="#/dersler/klinik/25c">Lesson 25c</a>.</p>
  <h3>Does it work?</h3>
  <p>In a meta-analysis of 75 studies, the need for allogeneic transfusion in adults undergoing elective surgery fell by 38%, and the mean number of units transfused per patient fell by 0.68; the greatest benefit was in orthopaedics. ${K8(1605)} By contrast, in 2014 two randomised trials in hip and knee arthroplasty, in patients with preoperative Hb of 10–13 g/dL and above 13 g/dL respectively, showed no benefit. ${K8(1605)} Its value has been shown in high-risk caesarean section but not in routine caesarean section. ${K8(1605)} Even if the clinical outcome does not change, cost may fall. ${K8(1605)}</p>
  <h3>After surgery: drain blood</h3>
  <p>Blood collected from surgical drains can be returned processed or unprocessed. ${K8(1605)} Transfusion is started within 6 hours of the beginning of collection. ${K8(1604)}</p>
</section>

<section class="wrap blk ders-sec" id="kl34a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on thresholds, components and autologous blood. Mark each statement separately as true or false.</p>
  <div data-viz="mtf" data-q="kl34a-1"></div>
  <div data-viz="mtf" data-q="kl34a-2"></div>
  <div data-viz="mtf" data-q="kl34a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl34a-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A patient scheduled for revision hip arthroplasty has anaemia and significant coronary artery disease. Expected blood loss is at least 20% of the estimated blood volume. What would you do before and during surgery to reduce allogeneic transfusion? ${K8(1597)} ${K8(1603)} ${K8(1605)}</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Identify anaemia and use the time available.</strong> The Hb threshold is 12 g/dL in women and 13 g/dL in men. ${K8(1597)} I would assess iron and nutritional deficiencies 3–8 weeks beforehand if possible. ${K8(1597)} I would weigh the benefit of ESA therapy against concerns about thrombosis and hypertension. ${K8(1597)} I would not give prophylactic red cells. ${K8(1597)}</li>
    <li><strong>Choose the autologous method.</strong> For ANH, Hb must be at least 12 g/dL and there must be no significant coronary disease; this patient is not suitable. ${K8(1603)} Even if the Hb limit (11 g/dL) is met, PAD lowers Hb and increases the overall likelihood of transfusion. ${K8(1602)}</li>
    <li><strong>Set up cell salvage.</strong> The expected loss is at least 20% and hip revision is among the suitable procedures. ${K8(1603)} ${K8(1605)} I would limit suction pressure to 150 mmHg and suspend collection while topical collagen or antiseptic irrigation is being used in the surgical field. ${K8(1605)}</li>
    <li><strong>Place the threshold in context.</strong> In a stable, non-bleeding patient I would consider the restrictive approach (Hb &lt;8 g/dL). ${K8(1598)} Coronary disease and active bleeding may require me to be more liberal; I would not decide on a single Hb value. ${K8(1598)}</li>
    <li><strong>Reassess after every unit.</strong> Trends in vital signs, measured and expected loss, fluid given, Hb and the surgeon’s opinion. ${K8('1595–1596')} I would follow SpHb for the trend and confirm the decision with a point-of-care blood test. ${K8('1596–1597')}</li>
    <li><strong>Give the component according to the deficiency.</strong> In surgical prophylaxis I would usually give platelets if the count is below 50 ×10⁹/L. ${K8('1599–1600')} In coagulopathy I would consider FFP if INR is &gt;2 in the absence of heparin, and cryoprecipitate if fibrinogen is below 80–100 mg/dL in excessive bleeding. ${K8('1599–1600')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Put blood loss on the horizontal axis and the volume of red cells lost on the vertical axis. ${K8(1603)} Draw the curves without and with haemodilution, and mark the 215 mL difference at 2600 mL. ${K8(1603)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Why do you return the ANH bags in reverse order? ${K8(1602)} Has 1:1:1 been shown to reduce mortality compared with 1:1:2? ${K8(1601)} What would you think of if fever develops in the first 6 hours after platelet transfusion? ${K8(1599)} How long can you keep blood salvaged from a sterile field and washed with saline at room temperature? ${K8(1604)}</div>
</section>

<section class="wrap blk ders-sec" id="kl34a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>If a loss of more than 500 mL is expected, check Hb 3–8 weeks beforehand; correct anaemia according to its cause, not by transfusion. ${K8(1597)}</li>
    <li>The decision is easier at the extremes of Hb &lt;6 and &gt;10 g/dL; in between, interpret the restrictive threshold in light of the patient’s cardiac status, bleeding and oxygenation. ${K8(1598)}</li>
    <li>Estimates of blood loss err in both directions; the next unit calls for a fresh assessment. ${K8('1595–1596')}</li>
    <li>For surgical prophylaxis, interpret platelet thresholds of 50 and 100 ×10⁹/L alongside platelet function and bleeding. When deciding whether to give cryoprecipitate, consider both fibrinogen levels and bleeding. ${K8('1599–1600')}</li>
    <li>In PROPPR, 1:1:1 did not significantly reduce mortality compared with 1:1:2; outside massive bleeding, aggressive plasma transfusion may be harmful. ${K8(1601)}</li>
    <li>In ANH, 3 mL of crystalloid or 1 mL of colloid for each 1 mL of blood; the first bag collected is given last. ${K8(1602)}</li>
    <li>According to K8, ANH blood can be kept for 8 hours at room temperature, and blood collected from a sterile field and washed with saline for 4 hours from the end of collection. ${K8(1604)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="34a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/33c">← Rare comorbidities in pregnancy, coagulopathies, heart disease and peripartum cardiomyopathy (PPCM)</a>
    <a href="#/dersler/klinik/34b">Next: Severe perioperative bleeding, massive transfusion algorithm, CPB and trauma-induced coagulopathy (TIC) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler });

  VERI.sorular['kl34a-1'] = soru(1, 'Preoperative anaemia and the decision to transfuse red cells', 'K8 C1 B49 · Anaemia and thresholds', [
    { t: 'In a patient with a haemoglobin above 10 g/dL and no marked anaemia, a volume deficit is an indication for red cell transfusion.', d: false, n: 'False. Volume can be expanded with fluids not derived from blood, such as crystalloid; red cells are given for oxygen-carrying capacity. [[K8 C1 s. 1595]]' },
    { t: 'A haemoglobin of 12.5 g/dL in an adult man meets the definition of preoperative anaemia.', d: true, n: 'True. The limit is 13 g/dL in men and 12 g/dL in women. [[K8 C1 s. 1597]]' },
    { t: 'Retrospective data have shown that preoperative prophylactic red cell transfusion is beneficial in a patient with severe anaemia.', d: false, n: 'False. No benefit has been shown; in some patients it may be an independent predictor of complications. [[K8 C1 s. 1597]]' },
    { t: 'When a solution of 5% dextrose in water is mixed 1:1 with red cells, haemolysis is more marked at 37 °C than at room temperature.', d: true, n: 'True. At the thirtieth minute the grade is 1+ at room temperature and 4+ at 37 °C. [[K8 C1 s. 1595]]' },
    { t: 'At the start of acute bleeding, the haemoglobin value may understate the magnitude of the loss.', d: true, n: 'True. Because the volume has not yet been replaced and the blood has not yet been diluted, Hb falls only slightly at first. [[K8 C1 s. 1598]]' }
  ]);

  VERI.sorular['kl34a-2'] = soru(2, 'Use of platelets, plasma and cryoprecipitate', 'K8 C1 B49 · Components', [
    { t: 'In the PATCH trial, platelet transfusion reduced the risk of death or dependence at 3 months in patients with intracerebral haemorrhage taking antiplatelet drugs.', d: false, n: 'False. Transfusion increased the risk of death or dependence and of serious adverse events. [[K8 C1 s. 1599]]' },
    { t: 'In the PROPPR trial, the 1:1:1 ratio significantly reduced 30-day mortality compared with the 1:1:2 ratio.', d: false, n: 'False. No significant difference was found in either 24-hour or 30-day mortality. [[K8 C1 s. 1601]]' },
    { t: 'The factor VIII level in PF24 is about 25% lower than in fresh frozen plasma.', d: true, n: 'True. The reduction in factor V, however, is slight. [[K8 C1 s. 1599]]' },
    { t: 'Cryoprecipitate contains all the coagulation factors in proportions close to those in fresh frozen plasma.', d: false, n: 'False. It contains fibrinogen, factor VIII, vWF, factor XIII and fibronectin; other plasma proteins are present in trace amounts. [[K8 C1 s. 1600]]' },
    { t: 'Fever developing in the first 6 hours after platelet transfusion should suggest platelet-related sepsis.', d: true, n: 'True. Storage at room temperature favours bacterial growth, and sepsis should be considered in this window. [[K8 C1 s. 1598–1599]]' }
  ]);

  VERI.sorular['kl34a-3'] = soru(3, 'Autologous blood transfusion', 'K8 C1 B49 · PAD, ANH and cell salvage', [
    { t: 'Preoperative autologous donation increases the likelihood that the patient receives a transfusion from any source.', d: true, n: 'True. The absolute risk of allogeneic transfusion falls by 44%, while the risk of any transfusion rises by 24%. [[K8 C1 s. 1602]]' },
    { t: 'In acute normovolaemic haemodilution, the first bag collected is given last, because it contains the highest concentrations of platelets and coagulation factors.', d: true, n: 'True. The first bag also has the highest Hb concentration. The blood is reinfused in reverse order of collection. [[K8 C1 s. 1602]]' },
    { t: 'The 2,3-DPG level of washed red cells obtained by cell salvage is close to normal.', d: true, n: 'True. It is near normal in salvaged blood; in stored blood a fall of up to 90% may be seen. [[K8 C1 s. 1604]]' },
    { t: 'Intraoperative blood collection can safely continue while topical collagen is applied to the surgical field.', d: false, n: 'False. Procoagulant material can activate coagulation systemically; collection is contraindicated. [[K8 C1 s. 1605]]' },
    { t: 'Blood collected from a sterile field and washed with 0.9% saline can be stored for at most 4 hours at room temperature after collection ends.', d: true, n: 'True. If placed at 1–6 °C within this time, it can be stored for up to 24 hours; the room temperature limit for ANH blood is 8 hours. [[K8 C1 s. 1604]]' }
  ]);
})();
