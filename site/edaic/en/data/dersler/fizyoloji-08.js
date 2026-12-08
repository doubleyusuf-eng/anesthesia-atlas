/* Fizyoloji Bölüm 08 · Oksijen taşınması (K1 İngilizce baskı s. 30–36).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz08-1'] = {
  no: 1, kok: 'Regarding oxygen transport in blood:', kagit: 'Paper A · physiology, Chapter 8', kaynak: '[[K1 s. 30]]',
  onermeler: [
    { t: 'Each gram of fully saturated haemoglobin binds about 1.34 mL of oxygen.', d: true, n: 'True. This value is Huefner’s constant (37 °C, typical adult blood). Values between 1.31 and 1.39 mL/g are also found in the literature; use the book\'s 1.34 in calculations (Atlas note). [[K1 s. 30]]' },
    { t: 'The volume of oxygen dissolved in plasma is directly proportional to the partial pressure of oxygen.', d: true, n: 'True. Henry\'s law: the volume of dissolved gas is proportional to the partial pressure. The 0.023 × PO₂ term in the content equation gives this. [[K1 s. 30]]' },
    { t: 'Diffusion to the tissues takes place directly from haemoglobin-bound oxygen.', d: false, n: 'False. According to Fick\'s law of diffusion, diffusion occurs along a pressure gradient; the oxygen passing to the tissues diffuses from the part dissolved in plasma. As plasma PO₂ falls, O₂ leaves Hb and replenishes the dissolved part. [[K1 s. 30]]' },
    { t: 'Haemoglobin-bound oxygen does not contribute to the partial pressure of oxygen in blood.', d: true, n: 'True. The PO₂ of blood is determined by dissolved oxygen; Hb-bound oxygen does not generate a partial pressure, and as plasma PO₂ falls it leaves Hb and replenishes the dissolved part. [[K1 s. 30]]' },
    { t: 'About 20% of the oxygen carried by blood is dissolved in plasma.', d: false, n: 'False. The dissolved part is about 2%; 98% of oxygen is carried bound to haemoglobin. In the book\'s arterial example only 0.30 mL of the 19.8 mL is dissolved. [[K1 s. 30]]' },
  ],
};
VERI.sorular['fiz08-2'] = {
  no: 2, kok: 'Regarding the oxyhaemoglobin dissociation curve:', kagit: 'Paper A · physiology, Chapter 8', kaynak: '[[K1 s. 32–33]]',
  onermeler: [
    { t: 'An increase in the concentration of 2,3-diphosphoglycerate shifts the curve to the left.', d: false, n: 'False. An increase in 2,3-DPG shifts the curve to the right (CADETS). 2,3-DPG binds to the β chains of deoxyhaemoglobin, stabilises this structure and lowers affinity. [[K1 s. 32–33]]' },
    { t: 'P50 is the PO₂ at which haemoglobin is 50% saturated with oxygen.', d: true, n: 'True. The position of the curve is defined by P50. [[K1 s. 32]]' },
    { t: 'A shift to the right means that saturation is lower for a given PO₂.', d: true, n: 'True. A right shift lowers affinity: oxygen is released more readily and SaO₂ is lower at the same PO₂. [[K1 s. 32]]' },
    { t: 'Hypothermia shifts the curve to the left.', d: true, n: 'True. A fall in temperature, low PCO₂, alkalosis and reduced 2,3-DPG shift the curve to the left. [[K1 s. 33]]' },
    { t: 'Foetal haemoglobin shifts the curve to the right, which facilitates oxygen uptake from the placenta.', d: false, n: 'False. HbF shifts the curve to the left; because its affinity is higher than that of maternal Hb, it can take oxygen from maternal oxyhaemoglobin in the placenta. In addition, because 2,3-DPG binds only to β chains it cannot bind to the foetal γ chain, and affinity is higher still. [[K1 s. 33]]' },
  ],
};
VERI.sorular['fiz08-3'] = {
  no: 3, kok: 'Regarding abnormal haemoglobins and poisoning:', kagit: 'Paper A · physiology, Chapter 8', kaynak: '[[K1 s. 34–36]]',
  onermeler: [
    { t: 'Sickle cell disease is inherited in an autosomal recessive manner.', d: true, n: 'True. Symptomatic disease occurs in homozygotes (HbSS); those heterozygous for HbS (HbAS) are sickle cell carriers and are normally asymptomatic. Compound heterozygotes such as HbSC also show disease (Atlas note). [[K1 s. 34]]' },
    { t: 'The presence of methaemoglobin shifts the dissociation curve of the remaining normal haemoglobin to the right.', d: false, n: 'False. The curve shifts to the left; less oxygen is released to the tissues and tissue hypoxia is worsened. [[K1 s. 35]]' },
    { t: 'The binding affinity of carbon monoxide for haemoglobin is about 250 times that of oxygen.', d: true, n: 'True. For this reason Hb preferentially forms COHb rather than oxyhaemoglobin and carrying capacity falls. [[K1 s. 35]]' },
    { t: 'In cyanide poisoning, mixed venous haemoglobin saturation falls.', d: false, n: 'False. Saturation rises: because mitochondrial cytochrome c oxidase is inhibited, blood passes through the tissue capillary bed without releasing oxygen; venous blood is bright red and lactic acidosis develops because of anaerobic metabolism. [[K1 s. 36]]' },
    { t: 'In severe methaemoglobinaemia the pulse oximeter reads about 85%.', d: true, n: 'True. MetHb is misread by the pulse oximeter and the reading stays at around 85%; the correct measurement is made with a CO-oximeter. [[K1 s. 35]] (Atlas note: at low MetHb levels the reading falls towards 85% as MetHb rises.)' },
  ],
};

const D8_NAV = [
  ['d08-tasima', 'Transport and content'], ['d08-depo', 'Stores and apnoea'], ['d08-hb', 'Red cell and Hb'],
  ['d08-koop', 'Cooperative binding'], ['d08-egri', 'Curve and myoglobin'], ['d08-kayma', 'Shifts and the Bohr effect'],
  ['d08-formlar', 'Hb forms'], ['d08-orak', 'Sickle cell'], ['d08-zehir', 'MetHb, CO, cyanide'],
  ['d08-p1', 'Part I'], ['d08-p2', 'Part II'], ['d08-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/08'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 8', baslik: 'Oxygen transport',
  lede: 'Oxygen is carried from the lungs to the tissues in two forms: bound to haemoglobin (98%) and dissolved in plasma (2%). This chapter covers the content equation, the limited size of oxygen stores, cooperative binding, the dissociation curve and the factors that shift it, abnormal haemoglobins and myoglobin. [[K1 s. 30–36]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D8_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d08-tasima">
  <h2>The two transport routes and the oxygen content equation</h2>
  <p class="intro">98% of the oxygen in blood is carried bound to haemoglobin and 2% dissolved in plasma; the content equation adds these two parts together. [[K1 s. 30]]</p>
  <div class="viz"><div data-viz="f08_icerik"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Oxygen is carried in the circulation from the lungs to the tissues in two forms. The first is the <b>haemoglobin-bound</b> form, which makes up 98% of the oxygen carried by blood: each gram of fully saturated haemoglobin binds 1.34 mL of oxygen; this value is known as <b>Huefner’s constant</b>. The second is oxygen <b>dissolved in plasma</b>, which makes up only 2%: according to Henry's law, the volume of dissolved oxygen is directly proportional to the partial pressure of oxygen. The total oxygen volume of blood is the sum of the two. [[K1 s. 30]]</p>
    <p>The small size of the dissolved part does not make it unimportant. It is the amount of oxygen dissolved in plasma that determines the partial pressure of oxygen in blood; haemoglobin-bound oxygen does not contribute to the partial pressure. According to Fick's law of diffusion, diffusion occurs along a pressure gradient; therefore the oxygen passing to the tissues diffuses from the part dissolved in plasma, not from the haemoglobin itself. As plasma PO₂ falls, oxygen leaves the haemoglobin and replenishes the dissolved part. [[K1 s. 30]]</p>
    <p>The oxygen content of blood is the sum of these two parts: <b>O₂ in 100 mL of blood = (1.34 × [Hb] × SaO₂/100%) + 0.023 × PO₂</b>. Here 1.34 mL/g is Huefner’s constant (37 °C, typical adult blood), [Hb] is the haemoglobin concentration (g/dL), SaO₂ is the percentage saturation, 0.023 is the solubility coefficient of oxygen (mL O₂·dL⁻¹·kPa⁻¹) and PO₂ is the partial pressure of oxygen in blood (kPa). [[K1 s. 30]]</p>
  </div>
  <div class="tbl-wrap" style="margin:14px 0">
    <table class="tbl">
      <thead><tr><th>Blood</th><th class="num">[Hb]</th><th class="num">SaO₂</th><th class="num">PO₂</th><th class="num">Hb-bound</th><th class="num">Dissolved</th><th class="num">Total</th></tr></thead>
      <tbody>
        <tr><th>Arterial (CaO₂)</th><td class="num">15 g/dL</td><td class="num">97%</td><td class="num">13.0 kPa</td><td class="num">19.50 mL</td><td class="num">0.30 mL</td><td class="num">19.8 mL</td></tr>
        <tr><th>Venous (CvO₂)</th><td class="num">15 g/dL</td><td class="num">75%</td><td class="num">5.3 kPa</td><td class="num">15.08 mL</td><td class="num">0.12 mL</td><td class="num">15.2 mL</td></tr>
      </tbody>
    </table>
  </div>
  <p class="small muted" style="margin-bottom:14px">The book's worked example: about 20 mL of oxygen is carried in every 100 mL of arterial blood and 15 mL in every 100 mL of venous blood; the difference of ≈4.6 mL/100 mL is the oxygen released to the tissues. Haemoglobin is a far more efficient transport route than oxygen dissolved in plasma; even so, dissolved oxygen still plays an important role. [[K1 s. 30]]</p>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book states that the PO₂ inside the red cell is low because all the oxygen is bound to haemoglobin; this is not correct. Oxygen crosses the red cell membrane freely. At equilibrium the PO₂ inside the red cell is equal to that of plasma, and it is this PO₂ that determines the saturation of haemoglobin.</div>
</section>

<section class="wrap blk ders-sec" id="d08-depo">
  <h2>How small are the oxygen stores compared with consumption?</h2>
  <p class="intro">The body's oxygen store lasts only a few minutes of consumption; this is why apnoea quickly leads to hypoxia. [[K1 s. 30]]</p>
  <div class="viz"><div data-viz="f08_depo"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Oxygen is stored in the lungs (in the functional residual capacity), in blood (dissolved in plasma and bound to haemoglobin) and in muscle (bound to myoglobin). The resting oxygen consumption of an adult is ≈250 mL/min: an apnoea of only a few minutes is enough for significant cellular hypoxia. When carrying capacity is reduced (anaemia, carbon monoxide poisoning) or consumption is increased (e.g. in children), hypoxic damage develops even sooner. [[K1 s. 30]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Clinical relevance</span>
    <h3 style="margin-top:8px">Minimal-flow anaesthesia</h3>
    <p>Low-flow and minimal-flow anaesthesia are rebreathing techniques used to reduce the cost and environmental impact of general anaesthesia: the fresh gas flow is set below the alveolar ventilation, and the exhaled gases are reused after CO₂ has been removed. Low flow is &lt;1000 mL/min and minimal flow is &lt;500 mL/min. The technique requires a closed or semi-closed circuit (usually a circle system), a CO₂ absorbent, a vaporiser outside the circle and a gas analyser. [[K1 s. 30–31]]</p>
    <p>At low flow the anaesthetist must make sure that the gases absorbed by the patient (oxygen and volatile agent) are replaced. Because resting oxygen consumption is 250 mL/min, the minimum oxygen delivery rate required is 250 mL/min; most anaesthetists give somewhat more, 300–500 mL/min, to avoid hypoxaemia altogether. [[K1 s. 31]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-hb">
  <h2>The red cell and haemoglobin</h2>
  <p class="intro">The red cell is a "bag of haemoglobin" with no nucleus and no mitochondria; the haemoglobin inside it consists of four subunits, each binding one oxygen molecule. [[K1 s. 31]]</p>
  <div class="viz">
    <div class="viz-head"><h3>From the red cell to the haem group</h3></div>
    <div data-viz="f08_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Three scales.</b> The red cell, the HbA molecule inside it and a single haem group; touch a part. [[K1 s. 31]]</p>
    <p class="viz-foot">Schematic drawing, the scales are not proportional; the dimensions, chain composition and bond type are from the book [[K1 s. 31]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Red cells are small, flexible, biconcave discs (diameter 6–8 µm) and can change shape to squeeze through the smallest capillaries (about 3 µm). On the outer surface of the cell membrane there are antigens that are important for transfusion medicine: the ABO system consists of carbohydrate antigens on the cell surface, and the rhesus system of transmembrane proteins. [[K1 s. 31]]</p>
    <p>Red cells are unique in carrying no nucleus and no mitochondria; functionally they can be regarded as bags of haemoglobin. By the time blast cells have developed into reticulocytes, the last stage of erythropoiesis, the nuclear DNA has been lost; reticulocytes instead contain a mesh of ribosomal RNA (hence the name). Reticulocytes normally make up 1% of circulating red cells; this proportion rises when erythropoiesis in the bone marrow is very active (haemolytic anaemia, after haemorrhage). [[K1 s. 31]]</p>
    <p>Because there are no mitochondria, aerobic metabolism is impossible: red cells are the only cell type that depends entirely on glucose and the glycolytic pathway for energy. Even the brain can adapt to using ketone bodies during starvation, but the red cell has no such option. [[K1 s. 31]]</p>
    <p>Haemoglobin is a large iron-containing protein found inside red cells. The commonest form in the adult is HbA, which makes up more than 95% of circulating haemoglobin. Its quaternary structure consists of four polypeptide globin subunits (two α and two β chains) in an approximately tetrahedral arrangement; the chains are held together by weak electrostatic forces. Each globin chain has its own haem group, an iron-containing porphyrin ring in which the iron is in the ferrous state (Fe²⁺). Oxygen molecules bind reversibly to each haem group through a weak coordinate bond with the Fe²⁺ ion: four oxygen molecules, one for each haem group, can bind to each haemoglobin molecule. [[K1 s. 31]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-koop">
  <h2>Cooperative binding</h2>
  <p class="intro">Each oxygen molecule that binds increases the affinity for the next; for this reason haemoglobin is in practice either fully saturated (oxyhaemoglobin) or fully desaturated (deoxyhaemoglobin). [[K1 s. 32]]</p>
  <div class="viz"><div data-viz="f08_koop"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>The first molecule binds with relative difficulty: strong electrostatic charges must be overcome for the necessary conformational change. This structure, in which the β chains are far apart, is the <b>tense</b> conformation. After the first molecule has bound, the conformation changes, the β chains move closer together and the affinity for the second molecule rises; this continues, and the fourth molecule binds about 300 times more easily than the first. After the fourth, haemoglobin is in the <b>relaxed</b> conformation. [[K1 s. 32]]</p>
  </div>
  <p class="small muted" style="margin-top:10px">The true molecular mechanism of cooperative binding is itself presented as debated in the book: it has been suggested that binding of oxygen to Fe²⁺ simultaneously displaces a histidine residue and that this initiates the conformational change. [[K1 s. 32]]</p>
</section>

<section class="wrap blk ders-sec" id="d08-egri">
  <h2>The dissociation curve and myoglobin</h2>
  <p class="intro">The oxyhaemoglobin dissociation curve describes the relationship between saturation and the partial pressure of oxygen in blood; its sigmoid shape comes from cooperative binding. [[K1 s. 32]]</p>
  <div class="viz"><div data-viz="f08_egri"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>The position of the curve is given by <b>P50</b>: the PO₂ at which haemoglobin is 50% saturated with oxygen. The main points in the book's figure are P50 ≈ 3.5 kPa, venous blood 75% at 5.3 kPa and arterial blood about 97% at 13.3 kPa (this saturation is from the book's worked example). [[K1 s. 30, 32]]</p>
    <p>The sigmoid shape has important clinical consequences. On the <b>flat upper part</b>, saturation hardly changes even if PaO₂ falls a little; however, a patient whose PaO₂ is pathologically low (e.g. respiratory disease) is on a much steeper part of the curve, where a small fall in PaO₂ means a large desaturation. The <b>steep middle part</b> is important in the peripheral tissues, where PO₂ is low: a large amount of oxygen is released for a small fall in PO₂. [[K1 s. 32]]</p>
    <p><b>Myoglobin</b>, like haemoglobin, is a large iron-containing protein that binds oxygen, but it carries only one globin chain and one haem group. Its role is oxygen storage; it is therefore found in skeletal muscle, where oxygen demand is high, and the Fe²⁺ pigments of myoglobin give red meat its colour. A single chain does not allow cooperative binding: the oxymyoglobin curve is hyperbolic and lies well to the left of the oxyhaemoglobin curve. Its P50 is much lower than that of haemoglobin; this is necessary for oxygen to be transferred from oxyhaemoglobin to myoglobin (the "Myoglobin curve" button in the figure). [[K1 s. 36]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-kayma">
  <h2>Shifts, the Bohr effect and 2,3-DPG</h2>
  <p class="intro">When the curve shifts to the right, the affinity of haemoglobin for oxygen falls: oxygen is released more readily, i.e. saturation is lower for a given PO₂. A left shift, by contrast, raises affinity. [[K1 s. 32–33]]</p>
  <div class="cols" style="margin-bottom:14px">
    <div class="card"><span class="tag crit">Right · CADETS</span><h3 style="margin-top:8px">Affinity falls, P50 rises</h3><p>Increased PCO₂, acidosis, increased 2,3-diphosphoglycerate (DPG), exercise, increased temperature and the presence of HbS in sickle cell disease. The mnemonic CADETS comes from the English initials: CO₂, acidosis, DPG, exercise, temperature, sickle cell disease. [[K1 s. 32]]</p></div>
    <div class="card"><span class="tag basic">Left</span><h3 style="margin-top:8px">Affinity rises, P50 falls</h3><p>The opposite of the above (low PCO₂, alkalosis, reduced 2,3-DPG, hypothermia), together with carboxyhaemoglobin (COHb), methaemoglobin (MetHb) and foetal haemoglobin (HbF). [[K1 s. 33]]</p></div>
  </div>
  <div class="viz"><div data-viz="f08_bohr"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>The right shift is an important physiological mechanism. <b>The Bohr effect:</b> metabolically active tissues produce CO₂, heat and H⁺; when blood reaches these capillaries the curve shifts to the right and oxygen is released where it is most needed. <b>Anaerobic metabolism:</b> when cellular PO₂ falls below a threshold, anaerobic metabolism predominates; energy is produced by the breakdown of glucose to pyruvate (glycolysis), pyruvate is converted to lactate, and one of the intermediates of the glycolytic pathway is diverted down a side pathway to 2,3-DPG; this is probably controlled by an oxygen-sensitive glycolytic enzyme, phosphofructokinase. As anaerobic metabolism increases, the concentration of 2,3-DPG also increases. 2,3-DPG binds specifically to the β chains of deoxyhaemoglobin, stabilises this structure and lowers the oxygen affinity of haemoglobin; additional oxygen is thus released to cells undergoing anaerobic metabolism. [[K1 s. 32–33]]</p>
    <p><b>Loading in the lung:</b> when blood reaches the lungs, CO₂ is excreted and pH returns to normal; P50 returns to its central position, i.e. affinity rises. Dissolved oxygen binds to haemoglobin, which lowers the partial pressure of oxygen in the blood and favours diffusion across the alveolar–capillary barrier. [[K1 s. 33]]</p>
    <p><b>Foetal life:</b> for HbF to take oxygen from maternal oxyhaemoglobin, its affinity must be higher than that of maternal haemoglobin. This is achieved by two mechanisms: HbF shifts the curve to the left, and although 2,3-DPG is present in foetal red cells it cannot bind to HbF, because 2,3-DPG binds only to β-globin chains and not to the foetal γ chain. [[K1 s. 33]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> 2,3-DPG is made not in the tissue but in the red cell's own glycolysis (the Rapoport–Luebering side pathway), and its level changes over hours, not seconds. The rapid right shift during capillary transit is therefore produced by CO₂ and H⁺ (the Bohr effect) and by heat; 2,3-DPG is an adaptation to chronic hypoxia (anaemia, high altitude).</div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Clinical relevance</span>
    <h3 style="margin-top:8px">Blood transfusion</h3>
    <p>In stored blood the red cell 2,3-DPG concentration falls rapidly and is almost zero after 1–2 weeks of storage. Low 2,3-DPG shifts the curve to the left and increases oxygen binding; after transfusion it takes up to 24 hours for red cell 2,3-DPG to return to normal. Transfused blood is therefore not as effective at releasing oxygen as the patient's own blood. Blood recovered by cell salvage, however, retains almost all of its 2,3-DPG; affinity and oxygen release are unaffected. [[K1 s. 33]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-formlar">
  <h2>What other forms of haemoglobin are there?</h2>
  <p class="intro">Haemoglobin forms are classified as physiological (HbA, HbA₂, HbF) and pathological (HbS, MetHb, COHb, cyanohaemoglobin). [[K1 s. 34]]</p>
  <div class="viz"><div data-viz="f08_dishb"></div></div>
  <div class="blk-body" style="margin-top:16px">
    <p>The physiological forms are distinguished by their globin chains: HbA α₂β₂, HbA₂ α₂δ₂, the other normal variant of the adult (2–3% of total Hb), and HbF α₂γ₂, the variant of foetal life. The oxygen affinity of HbF is higher than that of HbA, so it can take up oxygen from maternal blood in the placenta. According to the book HbF is produced until 3 months of age, after which γ-globin synthesis switches to adult β-globin, and by 6 months of age HbF should have been replaced by the adult variants; if β-globin synthesis is impaired (e.g. β-thalassaemia), HbF may persist. [[K1 s. 34]]</p>
    <p>In the pathological forms either the globin chain or the haem group is altered. In HbS the glutamate at the sixth position of β-globin is replaced by valine. In MetHb the haem iron has been oxidised to the ferric state (Fe³⁺) and Fe³⁺ cannot bind oxygen, so MetHb does not take part in transport. COHb is formed by inhaled carbon monoxide, and cyanohaemoglobin by the binding of cyanide ions. [[K1 s. 34]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-orak">
  <h2>Sickle cell disease: how does a single point mutation cause disease?</h2>
  <p class="intro">A single amino acid change in β-globin causes haemoglobin to aggregate under hypoxic conditions and sickle the red cell; the disease arises by two routes. [[K1 s. 34]]</p>
  <div class="viz">
    <div class="viz-head"><h3>From mutation to clinical picture</h3></div>
    <div data-viz="f08_orak"></div>
    <p class="viz-cap" aria-live="polite"><b>β6 glutamate → valine.</b> Touch one of the steps in the chain: you can see what happens at that step and what it leads to. [[K1 s. 34]]</p>
    <p class="viz-foot">Schematic flow chart; all numbers are from the book [[K1 s. 34]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Sickle cell disease is inherited in an autosomal recessive manner. According to the book, symptomatic disease occurs only in homozygous individuals, i.e. when there is an amino acid point mutation in both β-globin chains. Heterozygotes are sickle cell carriers, are normally asymptomatic, and the carrier state confers resistance to malaria. In HbS the glutamate at the sixth position of the β-globin chain is replaced by valine. [[K1 s. 34]]</p>
    <p>The change of a single amino acid markedly affects the behaviour of the molecule: under hypoxic conditions haemoglobin molecules aggregate and distort the red cell into a sickle shape. The partial pressure of oxygen in normal venous blood can be low enough to cause sickling, especially in the slow flow of the spleen. As red cells pass from arterial oxygen pressures to venous levels and back to arterial levels, repeated cycles of aggregation and dispersal reduce membrane flexibility. [[K1 s. 34]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag crit">Mechanism 1</span><h3 style="margin-top:8px">Vascular occlusion</h3><p>Sickled cells with reduced flexibility change shape less as they pass through narrow capillaries; viscosity rises, and venous thrombosis and ischaemia develop. Capillary and venous occlusions carry the risk of whole-organ infarction: ischaemic pain and organ dysfunction. Splenic infarction, common in childhood, predisposes patients to infections caused by encapsulated bacteria, including meningococcal septicaemia and salmonella osteomyelitis. Vaso-occlusive crises are managed with hydration, analgesia and exchange transfusion. [[K1 s. 34]]</p></div>
    <div class="card"><span class="tag crit">Mechanism 2</span><h3 style="margin-top:8px">Shortened red cell lifespan</h3><p>Red cells normally live 100–120 days in the circulation, but in sickle cell disease they live only 10–20 days because of chronic haemolysis; the result is a haemoglobin of 7–11 g/dL with reticulocytosis. There is a predisposition to aplastic crises: parvovirus B19 infection destroys red cell precursors and halts erythropoiesis for a short period (2–3 days according to the book). This brief pause, normally of no clinical importance, can cause profound anaemia in these patients, whose red cell lifespan is short. [[K1 s. 34]]</p></div>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Clinical relevance</span>
    <h3 style="margin-top:8px">Anaesthesia in sickle cell disease</h3>
    <ul style="margin-top:8px">
      <li><b>Identifying undiagnosed disease.</b> The patient may not know their status; patients from at-risk ethnic backgrounds should be tested. The standard screening test is haemoglobin electrophoresis; a rapid "sickledex" test can be used in the emergency department, but this test cannot distinguish the carrier state from the disease. [[K1 s. 34–35]]</li>
      <li><b>Preoperative optimisation.</b> End-organ dysfunction is identified and corrected; abnormal physiology such as hypoxia, acidosis, hypothermia and hypotension is addressed. Exchange transfusion is sometimes performed before major elective surgery; in emergency surgery there is rarely time for this. [[K1 s. 35]]</li>
      <li><b>Intraoperative management.</b> Known triggers of sickling (hypoxia, acidosis, hypothermia, hypotension) are avoided. Tourniquets are traditionally avoided, and are occasionally used when the benefit outweighs the risk. Regional anaesthesia has many advantages over general anaesthesia, but neuraxial blockade carries a risk of hypotension. [[K1 s. 35]]</li>
      <li><b>Postoperative management.</b> The patient is monitored in a high-dependency unit, receives supplemental oxygen, and is kept warm and well hydrated. Analgesia can be difficult because patients are rarely opiate naive. [[K1 s. 35]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-zehir">
  <h2>Poisons that bind haemoglobin and mitochondria: MetHb, CO and cyanide</h2>
  <p class="intro">Methaemoglobin, carbon monoxide and cyanide disturb oxygen transport at different points; in all three either the curve shifts to the left or oxygen cannot be used at all. [[K1 s. 35–36]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Three poisons, three points of arrest</h3></div>
    <div data-viz="f08_zehir"></div>
    <p class="viz-cap" aria-live="polite"><b>The route of oxygen.</b> Choose a poison: you can see at which step of the route it stops, what the pulse oximeter shows and its treatment. [[K1 s. 35–36]]</p>
    <p class="viz-foot">Schematic drawing; the mechanisms, thresholds and treatments are from the book [[K1 s. 35–36]].</p>
  </div>
  <h3 style="margin:18px 0 8px">Methaemoglobin</h3>
  <div class="blk-body">
    <p>Methaemoglobin normally makes up less than 1% of the total haemoglobin concentration. This level is kept low by two mechanisms: the <b>glutathione/NADPH system</b> reduces oxidising agents inside the red cell before they can oxidise Fe²⁺ in the haem group to Fe³⁺; the pentose phosphate pathway is an integral part of this process because it provides the NADPH that returns glutathione to its reduced form. The <b>MetHb reductase/NADH system</b>, in turn, reduces the Fe³⁺ ion of any MetHb that has formed back to Fe²⁺. [[K1 s. 35]]</p>
    <p>Methaemoglobinaemia arises when oxidising agents exceed the capacity of the glutathione system (sulphonamide antibiotics, nitric oxide and the amide local anaesthetic prilocaine; prilocaine is used in Bier's block and as a component of topical EMLA) or when the protective reducing system is inadequate (e.g. G6PD deficiency, in which a genetic defect in the pentose phosphate pathway leads to a deficiency of reduced glutathione). [[K1 s. 35]]</p>
    <p>The clinical problem is twofold: MetHb cannot bind oxygen, so total oxygen content falls ("functional anaemia"); in addition, the affinity of the remaining normal haemoglobin is altered and the curve shifts to the left, so less oxygen is released to the tissues. Pulse oximeters misread MetHb: according to the book they read about 85% irrespective of the concentration. The correct measurement is made with a CO-oximeter. Treatment is supplemental oxygen in mild cases and methylene blue in severe cases. [[K1 s. 35]]</p>
  </div>
  <h3 style="margin:18px 0 8px">Carbon monoxide</h3>
  <div class="blk-body">
    <p>Carbon monoxide is a molecule very similar to oxygen and binds reversibly to the Fe²⁺ ion of haemoglobin in a similar way; however, its affinity is 250 times that of oxygen. In the presence of carbon monoxide, haemoglobin preferentially forms COHb and carrying capacity falls. As in methaemoglobinaemia, the shift of the curve to the left reduces the release of oxygen to the tissues and worsens tissue hypoxia. [[K1 s. 35]]</p>
    <p>Normally the COHb fraction of blood is below 2%. Because of the high affinity, even a patient exposed to low levels can have significant COHb; in heavy smokers it can reach 9%. Faulty gas appliances, house fires and inhalation of vehicle exhaust fumes can lead to higher levels. Symptoms worsen with the COHb level: headache and confusion at 15–20%; weakness, dizziness, nausea and vomiting at higher levels; convulsions, coma and death above 60%. [[K1 s. 35–36]]</p>
    <p>Although their carrying capacity is reduced, these patients do not look cyanosed: cyanosis becomes clinically evident only when at least 5 g/dL of deoxyhaemoglobin is present, and haemoglobin that has not bound carbon monoxide is generally fully saturated with oxygen. Rarely there is a cherry-red discolouration of the skin and mucous membranes. Treatment is competitive displacement of the reversibly bound carbon monoxide from haemoglobin by providing a high PaO₂ (high FiO₂ or a hyperbaric chamber). [[K1 s. 36]]</p>
  </div>
  <h3 style="margin:18px 0 8px">Cyanide</h3>
  <div class="blk-body">
    <p>The toxicity of cyanide is the result of two mechanisms. The first is a reduction in oxygen-carrying capacity: according to the book, cyanide, unlike carbon monoxide, binds irreversibly to haemoglobin and causes a functional anaemia that cannot be treated with oxygen. The second, and the main toxic effect, is inhibition of cytochrome c oxidase (Complex IV) in the mitochondrial electron transport chain. Thus not only is carrying capacity reduced, but the mitochondria also cannot use the oxygen that reaches them. One of the clinical signs is bright red venous blood: blood has passed through the tissue capillary bed without releasing oxygen, i.e. mixed venous saturation is raised; there is lactic acidosis because of anaerobic metabolism. [[K1 s. 36]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book states that cyanide binds to the oxygen-binding site on the Fe²⁺ of haemoglobin. The high affinity of cyanide is in fact for ferric iron (Fe³⁺): it forms cyanomethaemoglobin with methaemoglobin, and the use of sodium nitrite in cyanide poisoning (deliberately producing methaemoglobinaemia to draw cyanide away from the mitochondria) rests precisely on this. What makes the poisoning lethal is not the reduction in carrying capacity but the inhibition of cytochrome c oxidase.</div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Clinical relevance</span>
    <h3 style="margin-top:8px">Cyanide poisoning</h3>
    <p>Cyanide poisoning is relatively rare in real life, although it is a common cause of death in fiction, partly because its lethal dose is only 1 mg/kg. It can be seen in industrial settings and after administration of sodium nitroprusside; it most often arises in house fires, through inhalation of the smoke from burning nylon materials. [[K1 s. 36]]</p>
    <p>Management has changed recently: in addition to the usual supportive measures, high-dose hydroxocobalamin (vitamin B₁₂a) is given. The cobalt cation of hydroxocobalamin binds cyanide ions to form cyanocobalamin (vitamin B₁₂), which is non-toxic and excreted by the kidney. Importantly, hydroxocobalamin can enter the mitochondrion: there it binds cyanide irreversibly and restores oxidative metabolism. [[K1 s. 36]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-p1">
  <h2>In Part I</h2>
  <p class="intro">This chapter is examined in MTF questions mostly through numbers and directions: Huefner’s constant and the content equation, the share and function of the dissolved part, store volumes and resting consumption, P50 and the direction of shifts (CADETS), the chain to which 2,3-DPG binds, the two mechanisms of HbF, chain compositions (α₂β₂, α₂δ₂, α₂γ₂), the site of the HbS mutation, the 250-fold affinity of carbon monoxide, the 5 g/dL of deoxyhaemoglobin needed for cyanosis and the value the oximeter shows in MetHb. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz08-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz08-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz08-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d08-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How is oxygen carried in the blood? Draw the oxyhaemoglobin dissociation curve; describe the factors that shift the curve and the physiological importance of this."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Two forms, with numbers.</b> Haemoglobin-bound 98% (Huefner’s constant 1.34 mL/g) and dissolved in plasma 2% (Henry's law). Content equation: (1.34 × [Hb] × SaO₂/100%) + 0.023 × PO₂. Arterial ≈19.8, venous ≈15.2 mL/100 mL; difference ≈4.6 mL/100 mL. [[K1 s. 30]]</li>
    <li><b>Why is the dissolved part important?</b> It determines the PO₂ of blood; diffusion occurs from the dissolved part along the pressure gradient (Fick), and as plasma PO₂ falls, oxygen leaves haemoglobin and takes its place. [[K1 s. 30]]</li>
    <li><b>Haemoglobin and cooperativity.</b> α₂β₂, one haem and Fe²⁺ per chain, four oxygen molecules per haemoglobin molecule. In the tense conformation the β chains are far apart; each molecule that binds raises affinity, the fourth binds ≈300 times more easily than the first; relaxed conformation. The sigmoid shape comes from this. [[K1 s. 31–32]]</li>
    <li><b>Draw the curve.</b> Axes (PO₂ kPa, SaO₂ %), sigmoid curve, P50 ≈ 3.5 kPa; venous 75% at 5.3 kPa, arterial ≈97% at 13.3 kPa. State the clinical consequences of the flat upper part and the steep middle part. [[K1 s. 30, 32]]</li>
    <li><b>Shifts.</b> Right: increased PCO₂, acidosis, increased 2,3-DPG, exercise, increased temperature, HbS (CADETS). Left: the opposite of these, plus COHb, MetHb, HbF. [[K1 s. 32–33]]</li>
    <li><b>Physiological importance.</b> The Bohr effect; binding of 2,3-DPG to the β chains of deoxyhaemoglobin (made in red cell glycolysis, an adaptation to chronic hypoxia; Atlas note); return of P50 to the centre in the lung and facilitation of diffusion by binding of dissolved oxygen; the two mechanisms of HbF. [[K1 s. 32–33]]</li>
    <li><b>Finish with a clinical link.</b> In stored blood 2,3-DPG falls almost to zero in 1–2 weeks, the curve shifts to the left, and it takes up to 24 hours to return to normal after transfusion (blood recovered by cell salvage retains its DPG); COHb and MetHb both reduce capacity and shift the curve to the left. [[K1 s. 33, 35]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting an answer with a diagram [[S6 s. 11]]. Here the most productive drawing is the dissociation curve: label the axes, draw the sigmoid, mark P50 and the venous and arterial points, then add the right and left shift arrows and write the factors beside them. If asked, add the hyperbolic myoglobin curve on the same axes.</div>
    <div class="note plain"><b>Likely follow-up questions.</b> What happens to content in an anaemic patient, and why does saturation look normal? Exactly where does 2,3-DPG bind and why can it not bind to foetal haemoglobin? Why is the patient not cyanosed in carbon monoxide poisoning? Why is venous blood bright red in cyanide poisoning? Why does hypoxia develop so quickly during apnoea? All the answers are in the sections above. [[K1 s. 30–36]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d08-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Oxygen is carried bound to haemoglobin (98%; Huefner’s constant 1.34 mL/g) and dissolved in plasma (2%; Henry's law); content = (1.34 × [Hb] × SaO₂/100%) + 0.023 × PO₂. [[K1 s. 30]]</li>
    <li>Arterial blood carries ≈19.8 and venous blood ≈15.2 mL O₂/100 mL; it is the small dissolved part that determines the PO₂ of blood and diffusion. [[K1 s. 30]]</li>
    <li>The total store is ≈1550 mL (blood 850, myoglobin 250, lung breathing air 450) and resting consumption is 250 mL/min: apnoea causes cellular hypoxia within minutes; in minimal-flow anaesthesia at least 250 mL/min of oxygen must be delivered (in practice 300–500). [[K1 s. 30–31]]</li>
    <li>HbA is α₂β₂, with one haem and Fe²⁺ per chain and four oxygen molecules per haemoglobin molecule; cooperative binding raises affinity through the change from the tense to the relaxed conformation (the fourth molecule ≈300 times easier) and makes the curve sigmoid. [[K1 s. 31–32]]</li>
    <li>P50 (≈3.5 kPa) gives the position of the curve; a right shift is produced by CADETS and facilitates oxygen release, a left shift raises affinity (COHb, MetHb, HbF, hypothermia, alkalosis, low 2,3-DPG). [[K1 s. 32–33]]</li>
    <li>The Bohr effect facilitates oxygen release in the tissue and the return of P50 to the centre in the lung facilitates loading; 2,3-DPG binds only to the β chains of deoxyhaemoglobin and cannot bind to the foetal γ chain. [[K1 s. 32–33]]</li>
    <li>Sickle cell disease is autosomal recessive (β6 glutamate→valine); it causes disease through vascular occlusion and a red cell lifespan reduced to 10–20 days; in anaesthesia, hypoxia, acidosis, hypothermia and hypotension are avoided. [[K1 s. 34–35]]</li>
    <li>MetHb (Fe³⁺) and COHb (affinity 250 times that of O₂) both reduce carrying capacity and shift the curve to the left; the oximeter reads ≈85% in severe methaemoglobinaemia, and in CO poisoning the patient does not look cyanosed (cyanosis needs 5 g/dL of deoxyhaemoglobin). The main effect of cyanide is inhibition of cytochrome c oxidase. Myoglobin has a single chain: hyperbolic curve, very low P50. [[K1 s. 35–36]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="8"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/07">← Chapter 7 · Lower airways</a>
    <a href="#/dersler/fizyoloji/09">Next: Chapter 9 · Carbon dioxide transport →</a>
  </nav>
</section>`,
};
