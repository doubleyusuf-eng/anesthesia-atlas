/* Fizyoloji Bölüm 74 · Anemi ve polisitemi (K1 İngilizce baskı s. 356–359).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz74-1'] = {
  no: 1, kok: 'Consider the following statements about erythropoiesis and the definition of anaemia.', kagit: 'Paper A · Physiology, Chapter 74', kaynak: '[[K1 s. 356]]',
  onermeler: [
    { t: 'The reticulocyte retains its nucleus and continues Hb synthesis using its nuclear DNA.', d: false, n: 'False. The reticulocyte has lost its nucleus; it continues Hb synthesis with the ribosomal RNA remaining in the cytoplasm, and after 1–2 days in the circulation it loses the RNA as well and becomes a mature erythrocyte. [[K1 s. 356]]' },
    { t: 'In the erythroblast, globin chains are synthesised in the cytoplasm. Haem synthesis requires iron and takes place in the mitochondria.', d: true, n: 'True. Erythroblasts begin Hb synthesis in the early stages of maturation. [[K1 s. 356]]' },
    { t: 'About 10% of EPO is secreted by the liver, and this share becomes important in end-stage renal failure.', d: true, n: 'True. EPO is a glycoprotein secreted mostly by the kidney in response to hypoxaemia. [[K1 s. 356]]' },
    { t: 'In the anaemia of end-stage renal disease, the erythrocytes are microcytic and hypochromic.', d: false, n: 'False. EPO is deficient and the erythrocytes are normocytic; the microcytic hypochromic picture is characteristic of iron deficiency. [[K1 s. 356]]' },
    { t: 'According to the WHO, the threshold for anaemia in a non-pregnant woman is Hb 120 g/L.', d: true, n: 'True. In men the threshold is 130 g/L; the definition takes sex, pregnancy and altitude into account. [[K1 s. 356]]' },
  ],
};
VERI.sorular['fiz74-2'] = {
  no: 2, kok: 'Consider the following statements about the causes of anaemia and patient blood management.', kagit: 'Paper A · Physiology, Chapter 74', kaynak: '[[K1 s. 356–357]]',
  onermeler: [
    { t: 'Erythrocyte haemolysis takes place extravascularly in the spleen more often than intravascularly.', d: true, n: 'True. In spherocytosis, sickle cell disease and G6PD deficiency, the spleen removes the abnormal cells. [[K1 s. 356–357]]' },
    { t: 'ABO-incompatible blood transfusion causes extravascular haemolysis in the spleen.', d: false, n: 'False. ABO incompatibility causes antibody-mediated intravascular haemolysis. [[K1 s. 357]]' },
    { t: 'In G6PD deficiency, Fe³⁺ in Hb is reduced to Fe²⁺ and the erythrocytes are destroyed in the spleen.', d: false, n: 'False. The direction is reversed: some of the Fe²⁺ in Hb is oxidised to Fe³⁺, forming MetHb. The spleen destroys the cells that contain MetHb. [[K1 s. 357]]' },
    { t: 'NICE recommends 90 g/L as the postoperative transfusion threshold in a stable patient.', d: false, n: 'False. The threshold is 70 g/L, or 80 g/L in cardiovascular disease; a single-unit strategy is recommended in a stable patient without active bleeding. [[K1 s. 357]]' },
    { t: 'The most common cause of preoperative anaemia is iron deficiency, and red cell mass can be optimised with intravenous iron.', d: true, n: 'True. This is the first step of patient blood management. [[K1 s. 357]]' },
  ],
};
VERI.sorular['fiz74-3'] = {
  no: 3, kok: 'Consider the following statements about iron metabolism and polycythaemia.', kagit: 'Paper A · Physiology, Chapter 74', kaynak: '[[K1 s. 357–358]]',
  onermeler: [
    { t: 'Most of the body\'s iron is stored in the liver as ferritin and haemosiderin.', d: false, n: 'False. 60–70% of the iron is in Hb; the liver store is 20–30%, and myoglobin and enzymes account for 5–10%. [[K1 s. 357]]' },
    { t: 'When hepcidin is high, Fe²⁺ cannot leave the enterocyte, is retained in ferritin, and is lost when the mucosal cell is shed.', d: true, n: 'True. Hepcidin binds to ferroportin, the basolateral iron channel, and blocks it. [[K1 s. 358]]' },
    { t: 'Fe³⁺ salts remain soluble at duodenal pH and enter the enterocyte easily.', d: false, n: 'False. Fe³⁺ precipitates above pH 3; the enterocyte takes up only Fe²⁺, which is why iron preparations are ferrous salts. [[K1 s. 358]]' },
    { t: 'Polycythaemia is a persistently raised haematocrit above 0.51 in men and above 0.48 in women.', d: true, n: 'True. The haematocrit reflects the ratio of erythrocytes to plasma. [[K1 s. 358]]' },
    { t: 'Secondary polycythaemia carries as high a risk of thrombosis as primary polycythaemia.', d: false, n: 'False. In secondary polycythaemia viscosity rises, but the risk of thrombosis does not appear to be increased; the risk is markedly elevated in primary polycythaemia (PRV). [[K1 s. 358]]' },
  ],
};

const D74_NAV = [
  ['d74-eritro', 'Erythropoiesis and EPO'], ['d74-neden', 'Anaemia and its causes'], ['d74-sonuc', 'Consequences of anaemia'],
  ['d74-pbm', 'Patient blood management'], ['d74-demir', 'Iron balance'], ['d74-emilim', 'Absorption and hepcidin'],
  ['d74-poli', 'Polycythaemia'], ['d74-prv', 'PRV and anaesthesia'],
  ['d74-p1', 'Part I'], ['d74-p2', 'Part II'], ['d74-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/74'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 7 · Chapter 74', baslik: 'Anaemia and polycythaemia',
  lede: 'Red cell mass depends on the balance between production in the bone marrow and loss, and on the iron supply. When the balance tips to one side, anaemia or polycythaemia develops; both matter in anaesthesia. [[K1 s. 356–359]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D74_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d74-eritro">
  <h2>Red cell production and erythropoietin</h2>
  <p class="intro">Erythropoiesis is a sequence of differentiation in the bone marrow from the stem cell to the mature erythrocyte; its rate is set by erythropoietin (EPO), whose secretion increases in response to hypoxaemia. [[K1 s. 356]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From stem cell to erythrocyte, and the EPO loop</h3></div>
    <div data-viz="f74_eritropoez"></div>
    <p class="viz-cap" aria-live="polite"><b>Stem cell.</b> The common pluripotent haematopoietic stem cell differentiates into myeloid precursors committed to erythropoiesis. Step through the stages. [[K1 s. 356]]</p>
    <p class="viz-foot">Schematic sequence; cell sizes and durations are not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The precursors are first called <b>BFU-E</b> (burst-forming unit, erythroid), then <b>CFU-E</b> (colony-forming unit, erythroid), and pass into the erythroblast stages. The erythroblast needs vitamin B12 and folate for DNA synthesis. Hb synthesis starts early: the globin chains are made in the cytoplasm and the haem, which requires iron, in the mitochondria. [[K1 s. 356]]</p>
    <p>The penultimate cell is the <b>reticulocyte</b>: it has no nucleus but continues to make Hb with the remaining ribosomal RNA. After 1–2 days in the circulation, it loses its RNA and therefore its ability to make Hb, becoming a mature erythrocyte. [[K1 s. 356]]</p>
    <p>EPO is a glycoprotein secreted in hypoxaemia mostly by the kidney; about 10% comes from the liver, and this share becomes important in end-stage renal failure. It stimulates the differentiation of BFU-E and CFU-E; the increased O₂-carrying capacity corrects the hypoxaemia. This is a negative feedback loop. [[K1 s. 356]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d74-neden">
  <h2>Anaemia: definition and causes</h2>
  <p class="intro">Anaemia develops when erythrocyte loss exceeds production; the causes fall into three groups: inadequate production, haemolysis and bleeding. [[K1 s. 356]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The production–loss balance</h3></div>
    <div data-viz="f74_nedenler"></div>
    <p class="viz-cap" aria-live="polite"><b>Balance.</b> While production matches loss, Hb stays constant. Choose a group of causes. [[K1 s. 356]]</p>
    <p class="viz-foot">Qualitative scheme; the tilt of the balance is not a measure of severity.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Definition: Hb below the expected value once sex, pregnancy and altitude are taken into account. The World Health Organization (WHO) threshold is Hb &lt; 130 g/L in men and &lt; 120 g/L in non-pregnant women. The prevalence in surgical patients can reach 60%. [[K1 s. 356]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Group</th><th>Example</th><th>What happens?</th></tr></thead>
    <tbody>
      <tr><td rowspan="4"><b>Inadequate production</b></td><td>Iron deficiency</td><td>Inadequate haem synthesis: fewer, microcytic and hypochromic erythrocytes</td></tr>
      <tr><td>Folate, B12 deficiency</td><td>Megaloblastic erythrocytes</td></tr>
      <tr><td>End-stage renal disease</td><td>Inadequate EPO; normocytic erythrocytes</td></tr>
      <tr><td>Anaemia of chronic disease</td><td>Cytokines (especially IL-6) raise hepcidin in the liver: the precursors' response to EPO is blunted and GI iron absorption falls</td></tr>
      <tr><td rowspan="6"><b>Haemolysis</b><br><span class="small muted">intravascular, or more often extravascular in the spleen</span></td><td>Inherited red cell abnormality: hereditary spherocytosis</td><td>The spleen removes abnormally shaped cells, shortening survival</td></tr>
      <tr><td>Inherited Hb abnormality: sickle cell disease</td><td>The spleen destroys sickle cells; mean survival is markedly shortened</td></tr>
      <tr><td>Enzyme deficiency: G6PD</td><td>Some of the Fe²⁺ in Hb is oxidised to Fe³⁺, forming MetHb (Chapter 8); the spleen destroys these cells</td></tr>
      <tr><td>Transfusion reaction</td><td>ABO-incompatible blood: antibody-mediated intravascular haemolysis (Chapter 73)</td></tr>
      <tr><td>Autoimmune haemolytic anaemia</td><td>Erythrocytes are destroyed by autoimmune attack</td></tr>
      <tr><td>Mechanical trauma</td><td>Cardiopulmonary bypass, valve dysfunction</td></tr>
      <tr><td rowspan="2"><b>Bleeding</b></td><td>Acute / chronic</td><td>Postpartum haemorrhage / colon carcinoma, menstruation</td></tr>
      <tr><td>Intensive care</td><td>Repeated arterial blood sampling is an important contributor</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:6px">[[K1 s. 356–357]]</p>
</section>

<section class="wrap blk ders-sec" id="d74-sonuc">
  <h2>Consequences of anaemia</h2>
  <p class="intro">Mild anaemia itself causes few problems; the real danger may be the underlying disease (e.g. colon carcinoma), so the cause is investigated whenever possible. [[K1 s. 357]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which patient, which finding?</h3></div>
    <div data-viz="f74_sonuc"></div>
    <p class="viz-cap" aria-live="polite"><b>Acute blood loss.</b> The picture is one of hypovolaemia: tachycardia, hypotension, oliguria. Choose another situation. [[K1 s. 357]]</p>
    <p class="viz-foot">Schematic body; findings are shown as the book lists them.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In chronic anaemia the findings depend on severity. In mild cases there is lethargy and exertional dyspnoea. In severe cases, because O₂-carrying capacity is reduced, cardiac output must rise; the patient notices palpitations. Those with coronary or peripheral arterial disease develop angina or claudication respectively; high-output heart failure may develop. [[K1 s. 357]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d74-pbm">
  <h2>Clinical importance: patient blood management</h2>
  <p class="intro">Both perioperative anaemia and transfusion are independent risk factors for poor postoperative outcomes; patient blood management is a multidisciplinary approach that reduces unnecessary transfusion in three steps. [[K1 s. 357]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Before, during and after surgery</h3></div>
    <div data-viz="f74_pbm"></div>
    <p class="viz-cap" aria-live="polite"><b>Preoperative.</b> Red cell mass is optimised. Step through the stages. [[K1 s. 357]]</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Before:</b> the most common cause of preoperative anaemia is iron deficiency; intravenous iron is given. <b>During:</b> blood loss is reduced with minimally invasive surgery, topical haemostatic agents, an antifibrinolytic (tranexamic acid) and cell salvage; if blood products are needed, thromboelastography guides their use. <b>After:</b> the NICE transfusion threshold is 70 g/L, or 80 g/L in cardiovascular disease; a "single-unit" strategy is recommended in a stable patient without active bleeding. [[K1 s. 357]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> In the NICE NG24 guideline, the 80 g/L threshold (target 80–100 g/L) applies to acute coronary syndrome. In other patients the restrictive threshold is 70 g/L (target 70–90 g/L).</div>
</section>

<section class="wrap blk ders-sec" id="d74-demir">
  <h2>Iron: functions, distribution, daily cycle</h2>
  <p class="intro">Most of the 3–5 g of iron in the body circulates in Hb; the small amount absorbed is topped up by iron recovered from destroyed erythrocytes. [[K1 s. 357–358]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The daily path of iron</h3></div>
    <div data-viz="f74_dongu"></div>
    <p class="viz-cap" aria-live="polite"><b>Cycle.</b> Of the 15 mg taken in the diet, only 1–2 mg is absorbed; the bone marrow uses 20 mg a day, and recycling covers the difference. [[K1 s. 357–358]]</p>
    <p class="viz-foot">Schematic flow; arrow thicknesses roughly reflect amounts. The distribution bar is drawn at a representative 65% / 10% / 25%; the labels are the ranges in the book. There is no regulated route of iron excretion; unabsorbed iron leaves in the faeces.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Iron has two roles: O₂ transport and storage (Hb, myoglobin) and catalysis of biological reactions (at the active sites of cytochromes, catalase and peroxidase). Distribution: 60–70% in Hb, 5–10% in myoglobin and iron-containing enzymes, and 20–30% stored in the liver as ferritin and its breakdown product haemosiderin. [[K1 s. 357]]</p>
    <p>In pregnancy and in iron deficiency, absorption can double. Even so, the amount absorbed remains far below the requirement of erythropoiesis, so conservation is crucial: the iron released from an erythrocyte at the end of its life is carried by transferrin to the bone marrow and reused. [[K1 s. 357–358]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d74-emilim">
  <h2>Duodenal absorption and hepcidin</h2>
  <p class="intro">The body has no route for excreting iron; iron content is controlled only by absorption, and absorption by the liver hormone hepcidin. [[K1 s. 358]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Iron in the enterocyte: adjust the hepcidin level</h3></div>
    <div data-viz="f74_enterosit"></div>
    <p class="viz-cap" aria-live="polite"><b>Low hepcidin.</b> Ferroportin is open: Fe²⁺ passes into the circulation and binds to transferrin as Fe³⁺. [[K1 s. 358]]</p>
    <p class="viz-foot">Schematic cell; the lumen is at the top and the blood at the bottom. The relation between hepcidin level and flow is a qualitative model; the slider has no unit. The shedding time is not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Both forms of dietary iron are absorbed in the duodenum. <b>Haem</b> enters the enterocyte directly through a haem carrier protein, and the iron is released inside the cell. <b>Iron salts</b> exist as Fe²⁺ (ferrous) and Fe³⁺ (ferric), but the enterocyte takes up only Fe²⁺: Fe³⁺ precipitates above pH 3, that is, in the duodenum. Iron preparations are therefore ferrous salts (e.g. ferrous fumarate). [[K1 s. 357–358]]</p>
    <p>Acid chyme entering the duodenum facilitates the enzymatic reduction of Fe³⁺ to Fe²⁺. Drugs that reduce gastric acid (e.g. proton pump inhibitors) markedly reduce duodenal Fe²⁺ and cause iron deficiency. [[K1 s. 358]]</p>
    <p>When stores are low, more iron crosses the basolateral membrane; when they are full, absorption is suppressed. This regulation was once thought to reside in the mucosa itself (mucosal block theory); it is now known that hepcidin binds to <b>ferroportin</b> (the basolateral iron channel) and blocks it. In plasma, Fe²⁺ is oxidised to Fe³⁺, binds to transferrin and is carried to where it is needed, such as the bone marrow; the excess is stored in intracellular ferritin. [[K1 s. 358]]</p>
    <p>Because there is no excretory route, iron overload can be a major problem in patients receiving regular transfusions. In hereditary haemochromatosis, hepcidin is inappropriately low and body iron increases; according to the book, how the hepatocyte regulates hepcidin and what goes wrong in this disease are not yet known. [[K1 s. 358]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The cause of hereditary haemochromatosis is now known: most cases result from mutations in the HFE gene; mutations in HFE, TFR2, haemojuvelin and the hepcidin (HAMP) gene reduce hepcidin production in the hepatocyte.</div>
</section>

<section class="wrap blk ders-sec" id="d74-poli">
  <h2>Polycythaemia and thrombosis</h2>
  <p class="intro">Polycythaemia is a persistently high ratio of erythrocytes to plasma (haematocrit): &gt; 0.51 in men and &gt; 0.48 in women. [[K1 s. 358]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Haematocrit, viscosity and flow resistance</h3></div>
    <div data-viz="f74_viskozite"></div>
    <p class="viz-cap" aria-live="polite"><b>Haematocrit 0.45.</b> Raise the haematocrit: viscosity and flow resistance rise rapidly. [[K1 s. 358]]</p>
    <p class="viz-foot">Qualitative model: v(h) = 0.35 × exp(4h); the book gives no number or formula for viscosity. Resistance is proportional to viscosity when other factors are constant. The dashed line is the polycythaemia threshold; thresholds from K1 s. 358.</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Primary</span><p style="margin-top:8px">An abnormality of the bone marrow leads to excessive red cell production. Example: <b>polycythaemia rubra vera (PRV)</b>, a myeloproliferative disease with excessive erythropoiesis. [[K1 s. 358]]</p></div>
    <div class="card"><span class="tag clin">Secondary</span><p style="margin-top:8px">Increased EPO secretion drives erythropoiesis. It usually occurs in response to chronic hypoxaemia (high altitude, smoking, chronic respiratory disease, congenital heart disease) and occasionally results from an EPO-secreting tumour. [[K1 s. 358]]</p></div>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In primary polycythaemia the risk of arterial and venous thrombosis is very high, for three reasons. <b>Hyperviscosity:</b> according to the Hagen–Poiseuille equation, viscosity increases flow resistance; slowed venous flow predisposes to venous thrombosis, and the work of the heart increases. <b>Hypercoagulability:</b> in PRV the coagulation cascade is abnormal; even if the haematocrit is brought down to normal by venesection, the risk persists. <b>Thrombocytosis:</b> in some PRV patients platelet production is excessive and the risk of arterial thrombosis rises. [[K1 s. 358]]</p>
    <p>In secondary polycythaemia viscosity still rises, but the risk of thrombosis does not appear to be increased. [[K1 s. 358]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d74-prv">
  <h2>Clinical importance: anaesthesia in a patient with PRV</h2>
  <p class="intro">A patient with PRV carries both thrombotic and bleeding risk in the perioperative period; preparation differs between elective and emergency surgery. [[K1 s. 359]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From risk to the operative plan</h3></div>
    <div data-viz="f74_prv"></div>
    <p class="viz-cap" aria-live="polite"><b>Thrombosis.</b> Stroke, pulmonary embolism, myocardial infarction, hepatic and portal vein thrombosis. Step through the stages. [[K1 s. 359]]</p>
    <p class="viz-foot">Schematic flow; the haematocrit bar is a qualitative display.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Paradoxically, platelet function is often impaired, so the risk of bleeding is also high. Before elective surgery, Hb is brought down to a "normal" level by venesection or by drugs such as hydroxycarbamide. Before emergency surgery, venesection is performed and the whole blood withdrawn is replaced with an equal volume of crystalloid. Because coagulation and platelet function may be impaired, neuraxial block is relatively contraindicated. [[K1 s. 359]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d74-p1">
  <h2>In Part I</h2>
  <p class="intro">What is asked in MTFs: the steps of erythropoiesis and EPO, the WHO anaemia thresholds, classification of causes and erythrocyte morphology, the site of haemolysis, patient blood management and the NICE thresholds, iron distribution and absorption, hepcidin–ferroportin, polycythaemia thresholds, the primary–secondary distinction, anaesthesia in PRV. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz74-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz74-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz74-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d74-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"A patient scheduled for colonic resection has an Hb of 98 g/L. Define anaemia and classify its causes. How is iron absorbed and regulated? How would you prepare this patient for surgery?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> Hb lower than expected for sex, pregnancy and altitude; WHO: men &lt; 130, non-pregnant women &lt; 120 g/L; up to 60% of surgical patients. [[K1 s. 356]]</li>
    <li><b>Production.</b> Stem cell → BFU-E → CFU-E → erythroblast (B12, folate; globin in the cytoplasm, haem in the mitochondria) → reticulocyte → erythrocyte; negative feedback through renal EPO. [[K1 s. 356]]</li>
    <li><b>Causes.</b> Inadequate production (iron deficiency, B12/folate deficiency, renal disease, anaemia of chronic disease), haemolysis (mostly in the spleen), bleeding (acute, chronic; colon carcinoma in this patient). [[K1 s. 356–357]]</li>
    <li><b>Consequences.</b> Hypovolaemia in acute loss; in chronic anaemia lethargy, dyspnoea, palpitations, raised output; angina and high-output failure in coronary disease. [[K1 s. 357]]</li>
    <li><b>Iron.</b> 3–5 g, 60–70% in Hb; 1–2 mg of 15 mg is absorbed in the duodenum; only Fe²⁺ enters; hepcidin blocks ferroportin; transferrin in plasma; most of the 20 mg a day needed for erythropoiesis comes from recycling. [[K1 s. 357–358]]</li>
    <li><b>Preparation.</b> Patient blood management: IV iron in iron deficiency; reduce blood loss (tranexamic acid, cell salvage, thromboelastography); postoperative threshold 70 g/L (80 in cardiovascular disease), single unit. [[K1 s. 357]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw an enterocyte: haem in the lumen and reduction of Fe³⁺ to Fe²⁺ in the acidic lumen, ferritin in the cell, ferroportin in the basolateral membrane and the hepcidin (from the liver) that closes it, transferrin–Fe³⁺ in the blood → bone marrow. Add the EPO loop beside it: hypoxaemia → kidney → EPO → BFU-E/CFU-E → O₂ capacity ↑. [[K1 s. 356–358]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why are iron preparations ferrous salts? Why do PPIs cause iron deficiency? What happens in anaemia of chronic disease? Why does iron accumulate in a transfusion-dependent patient? What is polycythaemia, and how are primary and secondary distinguished? How would you prepare a patient with PRV for emergency surgery? All the answers are in the sections above. [[K1 s. 356–359]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d74-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Erythropoiesis proceeds in the bone marrow via BFU-E and CFU-E to the erythroblast and reticulocyte; EPO from the kidney (≈90%) and liver (≈10%) forms a negative feedback loop against hypoxaemia. [[K1 s. 356]]</li>
    <li>WHO criteria for anaemia: Hb &lt; 130 g/L in men and &lt; 120 g/L in non-pregnant women; it develops when loss exceeds production; the causes are inadequate production, haemolysis and bleeding. [[K1 s. 356–357]]</li>
    <li>Iron deficiency gives a microcytic hypochromic picture, B12/folate deficiency a megaloblastic one, and renal failure a normocytic one; anaemia of chronic disease is caused by hepcidin raised by IL-6. [[K1 s. 356]]</li>
    <li>In mild anaemia the underlying cause is what matters most; in severe anaemia cardiac output rises, and angina and high-output failure may occur in coronary disease. [[K1 s. 357]]</li>
    <li>Patient blood management: preoperative IV iron, reducing blood loss and thromboelastography, the postoperative 70/80 g/L threshold and a single unit. [[K1 s. 357]]</li>
    <li>Body iron is 3–5 g; there is no excretory route, and balance is set by duodenal absorption: only Fe²⁺ enters, hepcidin closes ferroportin, and most of the 20 mg a day needed for erythropoiesis comes from recycling. [[K1 s. 357–358]]</li>
    <li>Polycythaemia: haematocrit &gt; 0.51 in men and &gt; 0.48 in women; the risk of thrombosis is high in the primary form (PRV): hyperviscosity, hypercoagulability, thrombocytosis. [[K1 s. 358]]</li>
    <li>In PRV the risks of thrombosis and bleeding coexist; venesection or hydroxycarbamide for elective surgery, venesection with crystalloid replacement for emergencies; neuraxial block is relatively contraindicated. [[K1 s. 359]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="74"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/73">← Chapter 73 · Transfusion</a>
    <a href="#/dersler/fizyoloji/75">Next: Chapter 75 · Immune system →</a>
  </nav>
</section>`,
};
