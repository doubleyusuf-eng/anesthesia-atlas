/* Fizyoloji Bölüm 86 · Obezite fizyolojisi (K1 İngilizce baskı s. 427–429).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz86-1'] = {
  no: 1, kok: 'Regarding the WHO classification of obesity and its respiratory and cardiovascular effects:', kagit: 'Paper A · physiology, Chapter 86', kaynak: '[[K1 s. 427–428]]',
  onermeler: [
    { t: 'According to the WHO classification, a BMI of 30.0–34.9 kg/m² is Class II obesity.', d: false, n: 'False. 30.0–34.9 is Class I obesity, 35.0–39.9 is Class II obesity (formerly morbid obesity in the presence of comorbidity), and >40.0 is Class III obesity. [[K1 s. 427]]' },
    { t: 'In obese patients, increased O₂ consumption and reduced FRC combine to cause rapid desaturation at induction of anaesthesia.', d: true, n: 'True. Chest wall weight lowers FRC and CC may exceed FRC; pre-oxygenation before induction (probably best with high-flow nasal oxygen) is very important. [[K1 s. 427]]' },
    { t: 'The increase in cardiac output in obese people results mainly from a rise in stroke volume.', d: true, n: 'True. Increased intravascular volume, a higher stroke volume and systemic hypertension lead to left ventricular hypertrophy and increased LV workload. [[K1 s. 427–428]]' },
    { t: 'The likelihood of developing asthma in obesity is about the same as in the non-obese population.', d: false, n: 'False. Obese patients are twice as likely to develop asthma; chronic inflammation or airway narrowing due to reduced lung volume may play a role. [[K1 s. 427]]' },
    { t: 'Hypoxic pulmonary vasoconstriction triggered by respiratory changes may progress to pulmonary hypertension and cor pulmonale.', d: true, n: 'True. In addition, physical inactivity may mask the symptoms of significant coronary artery stenosis. [[K1 s. 428]]' },
  ],
};
VERI.sorular['fiz86-2'] = {
  no: 2, kok: 'Regarding appetite regulation, other systems and pharmacokinetics in obesity:', kagit: 'Paper A · physiology, Chapter 86', kaynak: '[[K1 s. 428–429]]',
  onermeler: [
    { t: 'Leptin levels are paradoxically high in obese people because the hypothalamus develops resistance to circulating leptin.', d: true, n: 'True. Leptin released from fat cells normally suppresses hunger in the hypothalamus; when resistance develops, satiety fails to develop. [[K1 s. 428]]' },
    { t: 'In obesity, osteoarthritis increases only in weight-bearing joints such as the knee and hip.', d: false, n: 'False. Osteoarthritis is also increased in non-weight-bearing joints such as the hand joints; this suggests that the mechanism is not solely biomechanical and that low-grade inflammation may play a role. [[K1 s. 428]]' },
    { t: 'Unlike hydrophilic non-depolarising muscle relaxants, suxamethonium should be dosed by total body weight (TBW).', d: true, n: 'True. Non-depolarising agents are dosed by lean body mass (LBM), while the pharmacokinetics of remifentanil are similar in obese and lean patients. [[K1 s. 428–429]]' },
    { t: 'Compared with isoflurane, desflurane dramatically shortens recovery time in obese patients.', d: false, n: 'False. Recovery time with volatile anaesthetics is similar in obese and non-obese patients; desflurane, the least lipophilic, has only a small advantage over isoflurane, the most lipophilic. [[K1 s. 429]]' },
    { t: 'For lipophilic agents such as midazolam, fentanyl, propofol and thiopental, ideal body weight (IBW) or lean body mass (LBM) should be used instead of TBW when calculating the bolus dose.', d: true, n: 'True. The volume of distribution (Vd) of lipophilic drugs is increased in obesity. [[K1 s. 428]]' },
  ],
};
VERI.sorular['fiz86-3'] = {
  no: 3, kok: 'Regarding target-controlled infusion (TCI) models in morbid obesity:', kagit: 'Paper A · physiology, Chapter 86', kaynak: '[[K1 s. 429]]',
  onermeler: [
    { t: 'The Marsh, Schnider and Minto TCI models have all been formally validated in morbidly obese patients.', d: false, n: 'False. The volumes of distribution and rate constants of all the models were derived from people of normal weight; they have not been formally validated in morbid obesity. [[K1 s. 429]]' },
    { t: 'In the Marsh model, pump manufacturers limit the weight that can be entered to 150 kg to prevent overdose; the Servin formula, however, progressively underdoses after 40 minutes and creates a risk of awareness.', d: true, n: 'True. The Servin formula (IBW + 0.4 × [TBW − IBW]) accurately predicts the plasma propofol concentration early on but results in underdosing after 40 min. [[K1 s. 429]]' },
    { t: 'In the Schnider model, because the calculated LBM paradoxically increases at high BMI, the maintenance propofol dose is insufficient.', d: false, n: 'False. The opposite is true: the calculated LBM paradoxically falls above a BMI of 42 in men and 37 kg/m² in women; this error in the rate constant for elimination from the central compartment increases the maintenance propofol infusion rate and leads to overdose. [[K1 s. 429]]' },
    { t: 'Because the Minto model uses the same LBM formula as Schnider, it causes underdosing of the remifentanil maintenance infusion at high BMI.', d: true, n: 'True. The same LBM error leads to propofol overdose with Schnider and to remifentanil underdose with Minto. [[K1 s. 429]]' },
    { t: 'One recommended strategy for TIVA in morbid obesity is to use the Schnider and Minto models and titrate the infusions to the depth of anaesthesia using processed EEG monitoring.', d: true, n: 'True. Despite the flaws of the models, TIVA can be given safely in this group; the book regards this titration as the best strategy, though debatable. [[K1 s. 429]]' },
  ],
};

const D86_NAV = [
  ['d86-tanim', 'BMI and inflammation'], ['d86-sol-kvs', 'Respiratory and cardiovascular systems'], ['d86-diger', 'Other systems and leptin'],
  ['d86-pk', 'Pharmacokinetics'], ['d86-tci', 'TCI in morbid obesity'],
  ['d86-p1', 'Part I'], ['d86-p2', 'Part II'], ['d86-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/86'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 10 · Chapter 86', baslik: 'Physiology of obesity',
  lede: 'Through increased body mass and low-grade chronic inflammation, obesity strains every organ system. Reduced FRC, rapid desaturation, cor pulmonale, altered volumes of distribution and the limits of TCI models are central to anaesthetic management. [[K1 s. 427–429]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D86_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d86-tanim">
  <h2>Obesity classification and low-grade inflammation</h2>
  <p class="intro">The World Health Organization classifies obesity by body mass index (BMI = weight [kg] / height [m]²); the low-grade inflammation that accompanies obesity is thought to contribute to many pathophysiological changes. [[K1 s. 427]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Interactive BMI and WHO class calculator</h3></div>
    <div data-viz="f86_bmi"></div>
    <p class="viz-cap" aria-live="polite"><b>BMI 34.6 kg/m² · Class I obesity.</b> Change the weight and height sliders to follow the WHO classes and the inflammatory burden. [[K1 s. 427]]</p>
    <p class="viz-foot">The WHO BMI thresholds and the TNF-α / IL-6 mediators are from the book [[K1 s. 427]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>WHO BMI classification (kg/m²)</h3>
      <ul>
        <li><b>&lt;18.5:</b> Underweight · <b>18.5–24.9:</b> Healthy weight · <b>25.0–29.9:</b> Overweight. [[K1 s. 427]]</li>
        <li><b>30.0–34.9:</b> Class I obesity (formerly "obesity"). [[K1 s. 427]]</li>
        <li><b>35.0–39.9:</b> Class II obesity (formerly "morbid obesity" if obesity-related disease is present). [[K1 s. 427]]</li>
        <li><b>&gt;40.0:</b> Class III obesity (formerly "morbid obesity"). [[K1 s. 427]]</li>
      </ul>
    </div>
    <div class="card"><h3>Innate immunity and inflammation</h3>
      <p>There is growing evidence that obesity stimulates the innate immune system and increases production of the proinflammatory <b>TNF-α</b> and <b>interleukin-6 (IL-6)</b>. [[K1 s. 427]]</p>
      <p>The resulting low-grade chronic inflammation is thought to be responsible, at least in part, for many of the pathophysiological changes caused by obesity. [[K1 s. 427]]</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d86-sol-kvs">
  <h2>Respiratory and cardiovascular changes</h2>
  <p class="intro">Chest wall load and increased tissue mass lead on one hand to rapid desaturation and pulmonary hypertension, and on the other to high-output left ventricular loading. [[K1 s. 427–428]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Respiratory mechanics, left heart and cor pulmonale</h3></div>
    <div data-viz="f86_solkvs"></div>
    <p class="viz-cap" aria-live="polite"><b>Respiration and rapid desaturation.</b> Increased O₂ consumption and reduced FRC (CC > FRC) combine to cause rapid desaturation at induction; high-flow nasal oxygen (HFNO) is particularly useful for pre-oxygenation. Switch to the other tabs. [[K1 s. 427]]</p>
    <p class="viz-foot">Schematic mechanisms; the 2× asthma risk and the emphasis on HFNO are from the book [[K1 s. 427–428]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Respiratory system</h3>
      <ul>
        <li><b>Airway:</b> upper airway collapse and difficult laryngoscopy are common; correct positioning with a head-elevating laryngoscopy pillow before induction is critical. [[K1 s. 427]]</li>
        <li><b>Volumes and gas:</b> chest wall weight <b>lowers FRC</b> and reduces thoracic compliance (work of breathing ↑); <b>CC exceeds FRC</b>, causing atelectasis and V̇/Q̇ mismatch. Increased O₂ consumption and CO₂ production require an increase in V̇E to maintain normocapnia; because of rapid desaturation at induction, pre-oxygenation (probably best with <b>HFNO</b>) is very important. [[K1 s. 427]]</li>
        <li><b>OSA and asthma:</b> the risk of <b>OSA</b> is increased, with repeated nocturnal episodes of hypoxaemia and hypercapnia; the <b>risk of asthma is doubled</b> (cause unclear; chronic inflammation or airway narrowing due to reduced lung volume may play a role). [[K1 s. 427]]</li>
      </ul>
    </div>
    <div class="card"><h3>Cardiovascular system</h3>
      <ul>
        <li><b>Left heart and coronary arteries:</b> intravascular volume increases, and a rise in <b>stroke volume</b> accounts for most of the increase in <b>cardiac output</b>. The higher stroke volume and coexisting systemic hypertension, which is common, lead to <b>LV hypertrophy</b>. Hypertension, dyslipidaemia and diabetes increase the risk of ischaemic heart disease; symptoms of significant coronary stenosis may be masked by physical inactivity. [[K1 s. 427–428]]</li>
        <li><b>Right heart and veins:</b> <b>HPV</b> triggered by respiratory disorders may progress to pulmonary hypertension and right ventricular hypertrophy/failure (<b>cor pulmonale</b>). Because the <b>VTE risk</b> is raised, intermittent calf compression should be used until the patient is sufficiently mobile. [[K1 s. 428]]</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d86-diger">
  <h2>GI, endocrine, musculoskeletal, morphology and leptin</h2>
  <p class="intro">In obesity, reflux, insulin resistance and practical equipment difficulties become more frequent; in appetite control, the hypothalamus responds poorly to high circulating leptin levels. [[K1 s. 428]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Leptin resistance and perioperative practical difficulties</h3></div>
    <div data-viz="f86_leptin"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal leptin cycle.</b> As the number of fat cells increases, they secrete more leptin. Leptin acts on the hypothalamus to suppress hunger and maintain fat stores. Switch to leptin resistance in obesity. [[K1 s. 428]]</p>
    <p class="viz-foot">Schematic feedback loop and practical precautions [[K1 s. 428]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>GI, endocrine, musculoskeletal and morphology</h3>
      <ul>
        <li><b>GI and endocrine:</b> lower oesophageal sphincter incompetence and high intragastric pressure increase the <b>risk of reflux and aspiration</b>. Gallstones and non-alcoholic steatohepatitis (NASH) are also common; chronic inflammation promotes insulin resistance, type 2 diabetes and hyperlipidaemia. [[K1 s. 428]]</li>
        <li><b>Musculoskeletal:</b> <b>gout</b> and <b>osteoarthritis (OA)</b> increase; the more frequent OA even in non-weight-bearing joints such as those of the hand suggests that low-grade inflammation may play a role. [[K1 s. 428]]</li>
        <li><b>Practical aspects and monitoring:</b> vascular access, regional anaesthesia, surgical access and tourniquet fitting can be difficult; if an upper arm cuff is unreliable, a forearm/calf cuff or an invasive arterial line is needed. More staff and special equipment (intubation pillow, hover mattress, bariatric table/bed) may be required. [[K1 s. 428]]</li>
      </ul>
    </div>
    <div class="card"><h3>Appetite control and leptin resistance</h3>
      <p><b>Leptin</b> and <b>cholecystokinin (CCK)</b> suppress appetite; gut-derived <b>ghrelin</b> stimulates it (the book also lists insulin, dopamine and serotonin among the stimulants). [[K1 s. 428]]</p>
      <p>Leptin, a peptide hormone secreted by fat cells, suppresses hunger in the hypothalamus by negative feedback. In obese people leptin levels are <b>paradoxically high</b>; because the hypothalamus develops resistance to circulating leptin, satiety fails to develop. [[K1 s. 428]]</p>
    </div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Insulin and serotonin are not regarded as appetite stimulants under all conditions; central insulin action and many serotonergic pathways increase satiety and reduce food intake. [[K1 s. 428]]</div>
</section>

<section class="wrap blk ders-sec" id="d86-pk">
  <h2>Clinical relevance: pharmacokinetics in obesity</h2>
  <p class="intro">Increased adipose tissue and altered body composition change drug absorption, volume of distribution and the weight measure used for dose calculation. [[K1 s. 428–429]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Drug dosing in obesity, from absorption to elimination</h3></div>
    <div data-viz="f86_pk"></div>
    <p class="viz-cap" aria-live="polite"><b>1/4 · Absorption and routes.</b> Gastric emptying may be faster or slower; subcutaneous absorption is reduced because of poor perfusion; IM administration with short needles may fail and IV access becomes difficult. Move to the next step. [[K1 s. 428]]</p>
    <p class="viz-foot">Dosing measures and exceptions (suxamethonium, remifentanil) are from the book [[K1 s. 428–429]].</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Stage / drug</th><th>Change in obesity and dosing</th></tr></thead>
    <tbody>
      <tr><td><b>Absorption</b></td><td>Gastric emptying may increase or decrease; subcutaneous absorption (low perfusion) is reduced; IV access is difficult, and IM administration with short needles may fail. [[K1 s. 428]]</td></tr>
      <tr><td><b>Lipophilic drugs</b></td><td><b>Vd increases</b> for midazolam, fentanyl, propofol and thiopental; for bolus doses use <b>IBW or LBM</b> instead of TBW. [[K1 s. 428]]</td></tr>
      <tr><td><b>Hydrophilic drugs and exceptions</b></td><td>For non-depolarising muscle relaxants Vd is relatively constant → <b>LBM</b> is used. Exceptions: <b>suxamethonium is dosed by TBW</b>; the pharmacokinetics of <b>remifentanil</b> are similar in obese and lean patients. [[K1 s. 428–429]]</td></tr>
      <tr><td><b>Metabolism, elimination, volatiles</b></td><td>Fatty liver may increase or decrease clearance; diabetic/hypertensive nephropathy impairs elimination. For volatiles, recovery time is similar in obese and non-obese patients; <b>desflurane</b>, the least lipophilic, has only a small advantage over <b>isoflurane</b>, the most lipophilic. [[K1 s. 429]]</td></tr>
    </tbody>
  </table></div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book states that lean body mass (LBM) and total body water are reduced in obesity [[K1 s. 428]]; their percentage of total weight falls, but their absolute amounts may increase.</div>
</section>

<section class="wrap blk ders-sec" id="d86-tci">
  <h2>Clinical relevance: TCI models in morbid obesity</h2>
  <p class="intro">The Marsh, Schnider and Minto TCI models, derived from people of normal weight, produce systematic errors at high BMI; processed EEG helps guide titration for safe TIVA. [[K1 s. 429]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>James LBM formula: paradoxical fall at high BMI</h3></div>
    <div data-viz="f86_tci"></div>
    <p class="viz-cap" aria-live="polite"><b>Male patient (threshold BMI 42 kg/m²).</b> The James formula used in the Schnider and Minto models estimates LBM accurately up to a BMI of 42. Above this threshold, the estimate falls paradoxically, leading to propofol overdosing with Schnider and remifentanil underdosing with Minto. Switch to the female threshold. [[K1 s. 429]]</p>
    <p class="viz-foot">James formula (height = 175 cm male, 165 cm female): LBM_m = 1.1×TBW − 128×(TBW/height)², LBM_f = 1.07×TBW − 148×(TBW/height)² [[K1 s. 429]].</p>
  </div>
  <div class="cols cols-3" style="margin-top:16px">
    <div class="card"><h3>Marsh (propofol)</h3><p>Uses <b>TBW</b> → in the morbidly obese a bolus carries a risk of marked overdose and cardiovascular side effects; pumps limit the weight to <b>150 kg</b>. The <b>Servin formula</b> (IBW + 0.4 × [TBW − IBW]) is accurate early on, but <b>after 40 min</b> it progressively underdoses and creates a risk of awareness. [[K1 s. 429]]</p></div>
    <div class="card"><h3>Schnider (propofol)</h3><p>Calculates <b>LBM</b> from age, height and TBW with the James formula (accurate up to a BMI of <b>42</b> in men and <b>37 kg/m²</b> in women). Above this threshold the calculated LBM falls paradoxically. The error in the elimination rate constant increases the maintenance infusion rate and leads to <b>overdose</b>. [[K1 s. 429]]</p></div>
    <div class="card"><h3>Minto (remifentanil) and strategy</h3><p>Because it uses the same LBM formula, it errs at high BMI; the clinical result is <b>underdosing</b> of remifentanil during maintenance. One of the best strategies is to use the Schnider and Minto models and titrate the infusions using <b>processed EEG</b> monitoring. [[K1 s. 429]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d86-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions: WHO BMI classes, TNF-α and IL-6, FRC ↓ / CC > FRC / HFNO / 2× asthma risk, SV ↑ / LVH / cor pulmonale / VTE, reflux / NASH / OA in non-weight-bearing joints, leptin resistance, IBW/LBM vs TBW (suxamethonium, remifentanil), desflurane vs isoflurane and TCI models (Marsh 150 kg / Servin 40 min, Schnider BMI 42/37 overdose, Minto underdose, processed EEG). The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz86-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz86-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz86-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d86-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What respiratory and cardiovascular changes would you expect in a patient with a BMI of 46 kg/m²? Which pharmacokinetic problems would you encounter when giving TIVA to this patient?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition and inflammation.</b> BMI &gt;40 is Class III obesity; innate immunity → low-grade inflammation with TNF-α and IL-6. [[K1 s. 427]]</li>
    <li><b>Respiratory.</b> Upper airway collapse, difficult laryngoscopy (head-elevating pillow); low FRC, CC &gt; FRC, low thoracic compliance, high O₂ consumption and CO₂ production → rapid desaturation (pre-oxygenation with HFNO); OSA and 2× asthma risk. [[K1 s. 427]]</li>
    <li><b>Cardiovascular and others.</b> SV ↑ with high CO, HT, LVH, masked coronary disease; HPV → pulmonary HT and cor pulmonale; VTE (calf compression); reflux/aspiration; forearm/calf cuff or arterial line, bariatric equipment. [[K1 s. 427–428]]</li>
    <li><b>Dosing principles.</b> For lipophilic boluses (propofol, midazolam, fentanyl, thiopental) IBW/LBM; for non-depolarising agents LBM; exceptions suxamethonium (TBW) and remifentanil (similar PK). [[K1 s. 428–429]]</li>
    <li><b>Limits of TCI.</b> The models are derived from normal-weight people: Marsh (TBW overdose, 150 kg limit; Servin &gt;40 min underdose/awareness), Schnider (paradoxical LBM fall at BMI &gt;42 in men, &gt;37 in women → propofol overdose), Minto (same LBM → remifentanil underdose); solution: the Schnider and Minto models with processed EEG-guided titration of the infusions. [[K1 s. 429]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide suggests starting the answer with a diagram [[S6 s. 11]]. Plot BMI (20–55) on the horizontal axis and the LBM calculated by the James formula on the vertical axis: mark that the curve peaks at BMI 42 in men and 37 in women and then falls paradoxically, and show with two arrows the consequences for Schnider (propofol overdose) and Minto (remifentanil underdose). [[K1 s. 429]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is leptin high in obesity? Why does OA increase in non-weight-bearing joints? How large is the advantage of desflurane over isoflurane? What is the Servin formula and why does it cause problems after 40 minutes? All the answers are above. [[K1 s. 428–429]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d86-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>WHO BMI classes: 30–34.9 Class I, 35–39.9 Class II, &gt;40 Class III; low-grade inflammation driven by TNF-α and IL-6 contributes to many pathophysiological changes. [[K1 s. 427]]</li>
    <li>Low FRC (CC &gt; FRC), low thoracic compliance and high O₂ consumption cause rapid desaturation (pre-oxygenation with HFNO); OSA is common and the asthma risk is doubled. [[K1 s. 427]]</li>
    <li>Increased SV/CO and HT lead to LVH, inactivity may mask coronary disease; HPV may lead to cor pulmonale; intermittent calf compression is needed to prevent VTE. [[K1 s. 427–428]]</li>
    <li>Reflux, NASH, gallstones, type 2 diabetes, gout and OA, even in non-weight-bearing joints, increase; because of hypothalamic resistance, leptin is paradoxically high in obese people. [[K1 s. 428]]</li>
    <li>IBW/LBM is used for lipophilic boluses, LBM for hydrophilic non-depolarising agents, TBW for suxamethonium; remifentanil PK is similar, and desflurane gives only a small advantage over isoflurane. [[K1 s. 428–429]]</li>
    <li>Marsh with TBW overdoses (150 kg limit; Servin &gt;40 min underdoses), Schnider at BMI &gt;42 (M) / &gt;37 (F) overdoses propofol through the paradoxical LBM fall, and Minto underdoses remifentanil; probably the best approach is the Schnider and Minto models with processed EEG-guided titration of the infusions. [[K1 s. 429]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="86"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/85">← Chapter 85 · Physiology of ageing</a>
    <a href="#/dersler/fizyoloji/87">Next: Chapter 87 · Altitude →</a>
  </nav>
</section>`,
};
