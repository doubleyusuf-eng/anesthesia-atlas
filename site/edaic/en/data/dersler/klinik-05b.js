VERI.sorular = VERI.sorular || {};
VERI.sorular['kl05b-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Pathophysiology, subtypes and medical treatment of COPD', kaynak: '[[K7 s. 994–997]]',
  onermeler: [
    {t:'Most patients diagnosed with COPD fall into two clinically distinct groups, “blue bloaters” or “pink puffers”.', d:false, n:'False. Most patients have a combination of chronic bronchitis and emphysema; fewer than 5% of COPD patients fit the classic “blue bloater” description. [[K7 s. 994, 996]]'},
    {t:'Panlobular emphysema is associated with α₁-antitrypsin deficiency and is seen predominantly in the lower lobes.', d:true, n:'True. The panlobular (panacinar) form affects the whole acinus equally, is associated with α₁-antitrypsin deficiency and predominates in the lower lobes; the centrilobular form, by contrast, is related to smoking and occurs in the upper lobes. [[K7 s. 996]]'},
    {t:'In chronic bronchitis, residual volume (RV) usually remains normal while total lung capacity (TLC) increases markedly.', d:false, n:'False. In chronic bronchitis RV is increased but TLC is often normal; a combined increase in RV, FRC and TLC is the typical finding of emphysema. [[K7 s. 994, 996]]'},
    {t:'In COPD patients with chronic hypoxaemia (PaO₂ < 55 mmHg) and pulmonary hypertension, the target saturation in low-flow oxygen therapy is 90%.', d:true, n:'True. These patients are given low-flow O₂ at 1–2 L/min; because CO₂ retention may worsen in patients with a reduced hypoxic ventilatory drive, the target is 90%. [[K7 s. 997]]'},
    {t:'In emphysema, the main reason for early closure of the small airways during exhalation is loss of the elastic recoil that provides radial traction.', d:true, n:'True. Loss of elastic recoil leads to early collapse of the small airways in expiration, air trapping and hyperinflation. [[K7 s. 996]]'}
  ]
};
VERI.sorular['kl05b-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Perioperative assessment, anaesthesia and auto-PEEP in COPD', kaynak: '[[K7 s. 997–1000]]',
  onermeler: [
    {t:'To reduce postoperative pulmonary complications and mucus secretion, smoking should be stopped at least 6–8 weeks before surgery.', d:true, n:'True. Although 24 h of abstinence alone may theoretically improve O₂ carriage by reducing exposure to CO and NO/NO₂, 6–8 weeks are needed to reduce secretions and complications. [[K7 s. 998]]'},
    {t:'High spinal or epidural anaesthesia always provides complete safety compared with general anaesthesia in patients with COPD, without affecting respiratory volumes or the effectiveness of coughing.', d:false, n:'False. Although regional anaesthesia is often preferred, a high block can reduce lung volumes, impair the accessory respiratory muscles and lead to ineffective coughing and secretion retention. [[K7 s. 998]]'},
    {t:'In severe COPD, increased dead space widens the arterial–end-tidal CO₂ gradient and makes the end-tidal volatile anaesthetic concentration less reliable.', d:true, n:'True. Increased dead space makes the uptake and distribution of inhalational agents unpredictable, reduces the reliability of end-tidal measurements of volatile anaesthetic and CO₂ concentrations, and makes PaCO₂ measurement necessary. [[K7 s. 999]]'},
    {t:'To reduce dynamic hyperinflation and air trapping, the respiratory rate should be increased and the inspiratory/expiratory (I:E) ratio raised.', d:false, n:'False. On the contrary, both the respiratory rate and the I:E ratio are reduced to allow more time for exhalation; hypercapnia is permitted, low extrinsic PEEP is applied and bronchospasm is treated. [[K7 s. 999]]'},
    {t:'Nitrous oxide can be used safely in COPD patients with bullous lung disease and pulmonary hypertension.', d:false, n:'False. Nitrous oxide (N₂O) should be avoided in patients with bullae or pulmonary hypertension. [[K7 s. 999]]'}
  ]
};
VERI.sorular['kl05b-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Acute, chronic and extrinsic restrictive lung diseases', kaynak: '[[K7 s. 1000–1003]]',
  onermeler: [
    {t:'In restrictive lung diseases, the FEV₁/FVC ratio is typically reduced because both FEV₁ and FVC fall.', d:false, n:'False. Both FEV₁ and FVC fall, but because expiratory flow rates are preserved, the FEV₁/FVC ratio stays normal. [[K7 s. 1000]]'},
    {t:'Elective surgery should not be performed in patients with acute intrinsic lung disease (for example ARDS or pulmonary oedema).', d:true, n:'True. Patients with acute lung disease should not undergo elective surgery; before emergency procedures, optimise oxygenation, use diuretics for fluid overload, treat heart failure and drain effusions or ascites if needed. [[K7 s. 1001]]'},
    {t:'In acute lung injury, during positive-pressure ventilation the tidal volume should be reduced to 4–6 mL/kg, the respiratory rate raised to 14–18/min and airway pressure generally kept at or below 30 cmH₂O.', d:true, n:'True. These lung-protective limits are used because reduced compliance increases the risk of barotrauma and volutrauma. [[K7 s. 1001]]'},
    {t:'In patients who have previously received bleomycin or have chronic interstitial lung disease, FiO₂ should be kept at the lowest level that achieves SpO₂ > 90%.', d:true, n:'True. These patients are more susceptible to oxygen toxicity; therefore the lowest FiO₂ compatible with acceptable oxygenation is chosen. [[K7 s. 1003]]'},
    {t:'In chronic interstitial lung disease, a vital capacity below 15 mL/kg indicates severe functional impairment.', d:true, n:'True. While the normal vital capacity is > 70 mL/kg, a value < 15 mL/kg indicates severe pulmonary dysfunction. [[K7 s. 1002]]'}
  ]
};

const KL05B_NAV = [
  ['koah', 'COPD and flow–volume'],
  ['preop', 'Preoperative preparation'],
  ['otopeep', 'Intraoperative management and auto-PEEP'],
  ['akut', 'Acute restrictive disease'],
  ['kronik', 'Chronic and extrinsic'],
  ['p1', 'Part I'],
  ['p2', 'Part II'],
  ['ozet', 'Summary']
];
function kl05bSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl05b_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/05b'] = {
  grup: 'dersler',
  eyebrow: 'Clinical · Chapter 5 · Lesson 05b',
  baslik: 'COPD and restrictive lung diseases',
  lede: 'Why does COPD cause air trapping and auto-PEEP during positive-pressure ventilation, how long before surgery should smoking be stopped, and which ventilation limits are maintained in acute and chronic restrictive diseases? [[K7 s. 994–1003]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL05B_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl05b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl05b-koah">
<h2>COPD: chronic bronchitis, emphysema and the flow–volume pattern</h2>
<p class="intro">Chronic obstructive pulmonary disease (COPD) is the most common respiratory disease encountered in adult anaesthetic practice and is defined by airflow limitation that is not fully reversible. [[K7 s. 994]]</p>
${kl05bSekil('halka', 'Flow–volume loop and spirogram: normal, COPD and restrictive', 'Select a pattern and adjust the severity. In COPD, the loop shifts left, the expiratory limb becomes concave and FEV₁/FVC falls. Compare this with restrictive disease, where the loop shrinks but FEV₁/FVC is preserved. [[K7 s. 994, 996, 1000]]', 'The curves are schematic. The dashed curve shows the normal pattern. [[K7 s. 994, 996, 1000]]')}
<p>In the figure, when you select COPD and increase the severity, you will see the loop shift to the left because of hyperinflation (towards a high TLC and RV), and the expiratory limb become concave because of small airway closure. [[K7 s. 994, 996]] In the restrictive pattern, by contrast, the loop narrows and shrinks, but because expiratory flow rates are preserved relative to volume, the shape stays steep. [[K7 s. 1000]]</p>
<p>COPD, whose prevalence increases with age, is strongly associated with cigarette smoking and is more common in men. [[K7 s. 994]] The chronic airflow limitation in these patients arises from a variable combination of small and large airway disease (chronic bronchitis/bronchiolitis) and parenchymal destruction (emphysema). [[K7 s. 994]]</p>
<p>Most patients are initially asymptomatic or mildly symptomatic but show expiratory obstruction on pulmonary function tests (PFTs). [[K7 s. 994]] Many cases also have a reversible component, probably due to bronchospasm, which improves with bronchodilators. [[K7 s. 994]] As the disease progresses, the distribution of ventilation and pulmonary blood flow is disturbed; areas with a low V̇/Q̇ ratio (intrapulmonary shunt) and areas with a high V̇/Q̇ ratio (dead space) develop. [[K7 s. 994]] <a href="#/dersler/fizyoloji/15">Ventilation–perfusion relationships →</a></p>

<div class="cols">
  <div class="card">
    <span class="tag clin">Chronic bronchitis</span>
    <h3>Clinical definition and secretion load</h3>
    <p>It is defined by a productive cough on most days for 3 consecutive months in each of at least 2 consecutive years. [[K7 s. 994]] Besides smoking, air pollution, occupational dusts, recurrent viral/bacterial infections and familial factors are responsible. [[K7 s. 994]]</p>
    <p>Excessive secretion from hypertrophied mucous glands and mucosal oedema due to inflammation narrow the airway; recurrent infections are often accompanied by bronchospasm. [[K7 s. 994]] Residual volume (RV) increases but total lung capacity (TLC) is often normal. [[K7 s. 994]] Intrapulmonary shunt and chronic hypoxaemia progress to erythrocytosis, pulmonary hypertension and cor pulmonale; the classic “blue bloater” picture is seen in fewer than 5% of patients with COPD. [[K7 s. 994–995]] Slowly developing chronic CO₂ retention reduces the sensitivity of the respiratory drive to PaCO₂; this drive can be suppressed by giving oxygen. [[K7 s. 995]]</p>
  </div>
  <div class="card">
    <span class="tag basic">Emphysema</span>
    <h3>Parenchymal destruction and air trapping</h3>
    <p>Emphysema is defined pathologically by irreversible enlargement of the airspaces distal to the terminal bronchioles and destruction of the alveolar septa; the diagnosis is made reliably with chest CT. [[K7 s. 995]] Mild apical changes seen with ageing are clinically insignificant; marked disease is mostly due to smoking, and in rare early-onset cases, to homozygous α₁-antitrypsin deficiency. [[K7 s. 995]]</p>
    <p>Tissue destruction develops when proteolytic enzymes (mainly elastase) produced by pulmonary neutrophils and macrophages in response to infection and pollutants overcome the protective effect of antiproteases such as α₁-antitrypsin; smoking-related emphysema in susceptible individuals can also arise from this protease–antiprotease imbalance. [[K7 s. 995–996]] The smoking-related <b>centrilobular (centriacinar)</b> form involves the respiratory bronchioles and predominantly the upper lobes, whereas the <b>panlobular (panacinar)</b> form associated with α₁-antitrypsin deficiency involves the whole acinus and predominantly the lower lobes. [[K7 s. 996]]</p>
    <p>Loss of elastic recoil and radial traction causes early closure of the small airways in expiration; RV, FRC, TLC and the RV/TLC ratio increase, and normal parenchyma is compressed by the hyperinflated areas. [[K7 s. 996]] Diffusing capacity is reduced; thanks to the high diffusibility of CO₂, CO₂ elimination is preserved until the V̇/Q̇ abnormalities become severe, and PaO₂ is usually normal or slightly reduced. [[K7 s. 996]] Chronic CO₂ retention develops slowly and produces a compensated respiratory acidosis, whereas an acute rise in CO₂ signals impending respiratory failure. [[K7 s. 996]] Destruction of the alveolar capillaries causes mild to moderate pulmonary hypertension; patients breathe with pursed lips to delay airway closure (“pink puffer”), but in most patients the two pictures overlap. [[K7 s. 996]]</p>
  </div>
</div>

<h3>Table 24–2 · Comparison of chronic bronchitis and emphysema</h3>
<div class="tbl-wrap"><table class="tbl">
<thead><tr><th>Feature</th><th>Chronic bronchitis</th><th>Emphysema</th></tr></thead>
<tbody>
<tr><td>Cough</td><td>Frequent [[K7 s. 995]]</td><td>On exertion [[K7 s. 995]]</td></tr>
<tr><td>Sputum</td><td>Copious [[K7 s. 995]]</td><td>Scanty [[K7 s. 995]]</td></tr>
<tr><td>Haematocrit</td><td>High [[K7 s. 995]]</td><td>Normal [[K7 s. 995]]</td></tr>
<tr><td>PaCO₂ (mmHg)</td><td>Often high (&gt; 40) [[K7 s. 995]]</td><td>Usually normal or &lt; 40 [[K7 s. 995]]</td></tr>
<tr><td>Chest X-ray</td><td>Increased lung markings [[K7 s. 995]]</td><td>Hyperinflation [[K7 s. 995]]</td></tr>
<tr><td>Elastic recoil</td><td>Normal [[K7 s. 995]]</td><td>Reduced [[K7 s. 995]]</td></tr>
<tr><td>Airway resistance</td><td>Increased [[K7 s. 995]]</td><td>Normal to mildly increased [[K7 s. 995]]</td></tr>
<tr><td>Cor pulmonale</td><td>Early [[K7 s. 995]]</td><td>Late [[K7 s. 995]]</td></tr>
</tbody>
</table></div>

<h3>Long-term and medical treatment</h3>
<p>Treatment of COPD is mainly supportive, and the key long-term intervention that slows the decline in lung function is smoking cessation. [[K7 s. 997]] Spirometry determines the severity of obstruction and the response to bronchodilators; in a patient who responds to bronchodilators and has an FEV₁ above 80% of predicted, a short-acting bronchodilator is recommended for acute exacerbations, and long-acting bronchodilators and inhaled corticosteroids are recommended as FEV₁ and symptoms worsen. [[K7 s. 997]] <a href="#/dersler/fizyoloji/13">Spirometry →</a></p>
<ul>
  <li><b>Inhaled agents:</b> β₂-adrenergic agonists, glucocorticoids and ipratropium are used routinely. [[K7 s. 997]]</li>
  <li><b>Low-flow oxygen:</b> Patients with chronic hypoxaemia (PaO₂ &lt; 55 mmHg) and pulmonary hypertension require oxygen at 1–2 L/min; because CO₂ retention may increase in patients with a reduced hypoxic drive, the target saturation is 90%. [[K7 s. 997]]</li>
  <li><b>Pulmonary rehabilitation:</b> It improves functional status by improving physical symptoms and exercise capacity. [[K7 s. 997]]</li>
</ul>
<div class="note plain"><b>Atlas note.</b> K7 attributes the oxygen-induced rise in CO₂ retention in COPD to suppression of the hypoxic ventilatory drive and gives the target as 90% [[K7 s. 995, 997]]. Current guidelines keep the target SpO₂ in the 88–92% range; in the rise in CO₂, loss of hypoxic pulmonary vasoconstriction with worsening V̇/Q̇ mismatch and the Haldane effect also play a part.</div>
</section>

<section class="wrap blk ders-sec" id="kl05b-preop">
<h2>Preoperative preparation in COPD and the choice between regional and general anaesthesia</h2>
<p class="intro">Before elective surgery, patients with COPD should be optimised using the same principles as in asthma; however, only limited improvement in respiratory function can be achieved with brief intensive preparation. [[K7 s. 997–998]]</p>
${kl05bSekil('preop', 'Preoperative preparation and limits of regional block in COPD', 'Follow the four steps: adjust FEV₁ across the thresholds, increase the time since stopping smoking, and observe how physiotherapy mobilises secretions and how an interscalene block can cause hemidiaphragmatic paralysis. [[K7 s. 997–999]]', 'The smoking curves and lung drawings are schematic; the thresholds and durations are from the book [[K7 s. 997–998]].')}
<p>The four steps in the figure summarise the order of decisions, from risk classification before elective surgery to the choice of block. [[K7 s. 997–999]] As in patients with asthma, ask about recent changes in dyspnoea, sputum production and wheeze during preoperative optimisation. [[K7 s. 997]] Existing PFTs, chest X-ray and arterial blood gases are examined carefully; the presence of bullous changes on the X-ray is noted. [[K7 s. 997]] Because coexisting heart disease is common, a comprehensive cardiovascular assessment should be performed. [[K7 s. 997]]</p>

<div class="cols">
  <div class="card">
    <h4>PFT thresholds and the high-risk patient</h4>
    <ul>
      <li><b>FEV₁ &lt; 50% of predicted (1.2–1.5 L):</b> Exertional dyspnoea is usually present, and this is the group at highest risk of postoperative pulmonary complications. [[K7 s. 997–998]]</li>
      <li><b>FEV₁ &lt; 25% of predicted (&lt; 1 L in men):</b> Dyspnoea occurs on minimal activity; if chronic bronchitis predominates, CO₂ retention and pulmonary hypertension are often present. [[K7 s. 997]]</li>
      <li><b>Planning:</b> In high-risk patients, the possibility of postoperative mechanical ventilation and intensive care should be discussed beforehand with the patient and the surgeon. [[K7 s. 998]]</li>
    </ul>
  </div>
  <div class="card">
    <h4>Smoking cessation and preparation</h4>
    <ul>
      <li><b>At least 6–8 weeks beforehand:</b> Because smoking increases mucus production and reduces clearance, patients should stop for at least 6–8 weeks to reduce secretions and postoperative pulmonary complications. [[K7 s. 998]]</li>
      <li><b>Oxidative damage:</b> The gas and particulate phases of cigarette smoke can deplete glutathione and vitamin C and increase oxidative damage in tissues. [[K7 s. 998]]</li>
      <li><b>24 h of abstinence:</b> Because acute smoke inhalation releases carbon monoxide (CO), which raises carboxyhaemoglobin, and nitric oxide (NO) and nitrogen dioxide (NO₂), which can form methaemoglobin, even 24 h of abstinence gives a theoretical benefit to the oxygen-carrying capacity of haemoglobin. [[K7 s. 998]]</li>
    </ul>
  </div>
</div>

<p>Correcting hypoxaemia, relieving bronchospasm, mobilising secretions and treating infections can reduce the frequency of postoperative complications. [[K7 s. 998]] Long-acting bronchodilators and mucolytics should be continued, including on the day of surgery, and exacerbations should be treated aggressively. [[K7 s. 998]] Preoperative chest physiotherapy, incentive spirometry, deep breathing exercises, coughing, chest percussion and postural drainage may also be useful. [[K7 s. 998]]</p>

<h3>Advantages and limits of regional anaesthesia</h3>
<p>Although regional anaesthesia is often preferred to general anaesthesia, it can place significant restrictions on respiratory mechanics. [[K7 s. 998]] High spinal or epidural anaesthesia reduces lung volumes, weakens the accessory respiratory muscles and, through ineffective coughing, can lead to secretion retention and dyspnoea. [[K7 s. 998]]</p>
<p>Loss of proprioception from the chest and positions such as lithotomy or lateral decubitus can make dyspnoea prominent in the awake patient. [[K7 s. 998]] Because of the risk of hemidiaphragmatic paralysis, interscalene blocks are a less attractive option in patients with lung disease. [[K7 s. 998–999]]</p>
</section>

<section class="wrap blk ders-sec" id="kl05b-otopeep">
<h2>Intraoperative management of COPD, auto-PEEP and the danger of bullae</h2>
<p class="intro">In a patient with COPD under general anaesthesia, preoxygenation is performed before induction to prevent rapid desaturation, and anaesthetics with bronchodilator action correct only the reversible component of the obstruction. [[K7 s. 999]]</p>
${kl05bSekil('otopeep', 'Dynamic hyperinflation and auto-PEEP (iPEEP)', 'Compare reducing the respiratory rate and I:E ratio with treating bronchospasm. Check whether expiratory flow reaches zero and observe the trapped volume and small airway collapse. [[K7 s. 996, 999]]', 'Schematic single-compartment model with a fixed tidal volume. The curve and bars are illustrative. No numerical iPEEP value is shown. [[K7 s. 999]]')}
<p>The flow in the figure shows step by step how, under positive-pressure ventilation, the small airway that narrows in expiration prevents the alveoli from emptying, and how this progresses through iPEEP to haemodynamic collapse. [[K7 s. 996, 999]] The choice of anaesthetic agent and intraoperative management should be tailored to the specific needs of each patient; marked expiratory obstruction can persist even under deep anaesthesia. [[K7 s. 999]] Particularly during positive-pressure ventilation, expiratory flow limitation causes air trapping, dynamic hyperinflation and increased intrinsic PEEP (iPEEP). [[K7 s. 999]] Dynamic hyperinflation can lead to lung injury, haemodynamic instability, hypercapnia and acidosis. [[K7 s. 999]]</p>

<div class="cols">
  <div class="card">
    <h4>Four measures that reduce air trapping</h4>
    <ol>
      <li>Reduce the respiratory rate and the inspiratory/expiratory (I:E) ratio to allow more time for exhalation. [[K7 s. 999]]</li>
      <li>Allow permissive hypercapnia (if cardiovascular reserve is adequate, a PaCO₂ of up to 70 mmHg is well tolerated in the short term). [[K7 s. 999]]</li>
      <li>Apply low levels of extrinsic PEEP. [[K7 s. 999]]</li>
      <li>Treat bronchospasm aggressively. [[K7 s. 999]]</li>
    </ol>
  </div>
  <div class="card">
    <h4>Hypotension, bullae and gas monitoring</h4>
    <ul>
      <li><b>Intraoperative hypotension:</b> In addition to the usual causes, pneumothorax and right heart failure due to hypercapnia/acidosis should be considered. [[K7 s. 999]]</li>
      <li><b>Signs of pneumothorax:</b> Hypoxaemia, rising peak airway pressures, falling tidal volumes and sudden cardiovascular collapse unresponsive to fluid and vasopressors are seen. [[K7 s. 999]]</li>
      <li><b>Nitrous oxide (N₂O):</b> It should be avoided in patients with bullae or pulmonary hypertension. [[K7 s. 999]]</li>
    </ul>
  </div>
</div>

<p>Inhibition of hypoxic pulmonary vasoconstriction by inhalational anaesthetics is generally not clinically apparent at usual doses. [[K7 s. 999]] However, in severe COPD, because of increased dead space, the uptake and distribution of volatile anaesthetics are unpredictable and the end-tidal volatile concentration is less reliable. [[K7 s. 999]] <a href="#/dersler/fizyoloji/26">Anaesthesia and the lung →</a></p>
<p>Although pulse oximetry accurately detects marked desaturation, direct measurement of PaO₂ may be needed to detect smaller changes in intrapulmonary shunt. [[K7 s. 999]] Similarly, because increased dead space widens the arterial–end-tidal CO₂ gradient, PaCO₂ measurements are used to guide ventilation. [[K7 s. 999]] Haemodynamic support with inotropic agents may be needed in sicker patients; haemodynamic monitoring is determined by underlying cardiac dysfunction, the extent of surgery and the enhanced recovery protocols of the unit. [[K7 s. 1000]]</p>

<div class="note"><b>Extubation and postoperative ventilation.</b> Five conditions are sought for successful extubation: adequate pain control, full reversal of neuromuscular blockade, no marked bronchospasm or secretions, no marked hypercapnia/acidosis, and no respiratory depression due to residual anaesthetics. [[K7 s. 1000]] In patients with an FEV₁ below 50%, a period of postoperative ventilation may be needed, particularly after upper abdominal and thoracic operations. [[K7 s. 1000]]</div>
</section>

<section class="wrap blk ders-sec" id="kl05b-akut">
<h2>Restrictive diseases and acute intrinsic lung failure</h2>
<p class="intro">Restrictive lung diseases are characterised by reduced lung compliance and decreased lung volumes, while normal expiratory flow rates are preserved; both FEV₁ and FVC fall but the FEV₁/FVC ratio is normal. [[K7 s. 1000]]</p>
${kl05bSekil('koruyucu', 'Protective ventilation targets in acute restrictive lung disease', 'Vary tidal volume and respiratory rate to explore the target range. [[K7 s. 1001]]', 'The box marks the ranges of 4–6 mL/kg and 14–18 breaths/min. The blue curve connects settings that give the same minute ventilation. At the limit, only one point may remain. [[K7 s. 1001]]')}
<p>Reduced compliance increases the work of breathing and leads to the characteristic rapid but shallow breathing pattern; respiratory gas exchange is usually preserved until the process is advanced. [[K7 s. 1000]] <a href="#/dersler/fizyoloji/20">Lung compliance →</a> Restrictive disorders include acute or chronic intrinsic pulmonary diseases and extrinsic diseases affecting the pleura, chest wall, diaphragm or neuromuscular function. [[K7 s. 1000]]</p>

<h3>Acute intrinsic lung diseases</h3>
<p>This group includes pulmonary oedema (including acute respiratory distress syndrome [ARDS]), infectious pneumonia and aspiration pneumonitis. [[K7 s. 1000]] The loss of compliance is mainly due to increased extravascular lung water: in left ventricular failure pulmonary capillary pressure rises, in ARDS pulmonary capillary permeability rises together with fluid loading, and in aspiration and infectious pneumonitis there is a localised or diffuse increase in permeability. [[K7 s. 1001]]</p>
<p>In the graph, you can see how, when compliance falls, conventional tidal volumes rapidly push airway pressure above the 30 cmH₂O limit; this is why tidal volume is reduced to the 4–6 mL/kg range. [[K7 s. 1001]] Patients with ARDS, cardiogenic pulmonary oedema or pneumonia are critically ill; the choice of anaesthetic agent should be tailored to each patient. [[K7 s. 1001]]</p>

<div class="cols">
  <div class="card">
    <h4>Urgent preoperative optimisation</h4>
    <ul>
      <li>Patients with acute lung disease should not undergo elective surgery. [[K7 s. 1001]]</li>
      <li>In emergency surgery, oxygenation and ventilation are optimised as far as possible; fluid overload is treated with diuretics and heart failure is treated appropriately. [[K7 s. 1001]]</li>
      <li>Large pleural effusions are usually drained before anaesthesia. [[K7 s. 1001]]</li>
      <li>Massive abdominal distension is relieved by nasogastric aspiration or drainage of ascites; persistent hypoxaemia may require mechanical ventilation. [[K7 s. 1001]]</li>
    </ul>
  </div>
  <div class="card">
    <h4>Intraoperative lung-protective strategy</h4>
    <ul>
      <li>Management should be an uninterrupted continuation of preoperative intensive care treatment, and high FiO₂ and PEEP should be available. [[K7 s. 1001]]</li>
      <li>Low compliance produces high peak pressures and increases the risk of barotrauma and volutrauma. [[K7 s. 1001]]</li>
      <li><b>Tidal volume:</b> It is reduced to 4–6 mL/kg; the respiratory rate is raised to 14–18 breaths/min even if end-tidal CO₂ rises. [[K7 s. 1001]]</li>
      <li><b>Pressure and right ventricle:</b> Airway pressure should generally not exceed 30 cmH₂O; permissive hypercapnia can impair right ventricular function by increasing pulmonary vascular resistance. [[K7 s. 1001]]</li>
    </ul>
  </div>
</div>
</section>

<section class="wrap blk ders-sec" id="kl05b-kronik">
<h2>Chronic interstitial and extrinsic restrictive diseases</h2>
<p class="intro">Chronic intrinsic disorders, also known as interstitial lung diseases, impair gas exchange and ventilation over time through insidious alveolar inflammation and progressive pulmonary fibrosis. [[K7 s. 1002]]</p>
${kl05bSekil('restriktif', 'What limits lung expansion?', 'Compare the effects of pleural fluid and air on the right lung. [[K7 s. 1001–1003]]', 'In the anterior view, the patient\'s right is on the left. The colours are schematic. [[K7 s. 1003]]')}
${kl05bSekil('destek', 'Blood return in ECMO and radiographic findings in fibrosis', 'Follow the blood leaving the membrane oxygenator. [[K7 s. 1003]]', 'The circuit and radiographic patterns are schematic. [[K7 s. 1002–1003]]')}
<p>The process may be confined to the lungs or part of a multi-organ disease. [[K7 s. 1002]] Causes include hypersensitivity pneumonitis due to occupational/environmental pollutants, drug toxicity (bleomycin and nitrofurantoin), radiation pneumonitis, idiopathic pulmonary fibrosis, autoimmune diseases and sarcoidosis; chronic aspiration, oxygen toxicity and severe ARDS can also leave chronic fibrosis. [[K7 s. 1002]]</p>

<h3>Preoperative assessment</h3>
<p>Patients typically present with exertional dyspnoea and sometimes a dry cough; signs of cor pulmonale appear only in advanced stages. [[K7 s. 1002]] Fine (dry) crackles may be heard at the lung bases, and signs of right ventricular failure are seen in the late stage. [[K7 s. 1002]] The chest X-ray progresses from a “ground-glass” appearance to reticulonodular markings and finally to a “honeycomb” appearance; the X-ray is useful for assessing the severity of the disease. [[K7 s. 1002]] Blood gases usually show mild hypoxaemia with normocapnia, and PFTs show a restrictive pattern and a reduced diffusing capacity for carbon monoxide (DLCO). [[K7 s. 1002]]</p>
<p>Preoperative assessment should focus on the underlying process and the degree of pulmonary impairment; the history of dyspnoea is evaluated further with PFTs and arterial blood gases. [[K7 s. 1002]] A vital capacity below 15 mL/kg indicates severe impairment (normal &gt; 70 mL/kg). [[K7 s. 1002]] Treatment is directed at the disease process and (if known) at avoiding exposure to the causative agent; in chronic hypoxaemia, oxygen may be started to prevent or relieve right ventricular failure. [[K7 s. 1002]]</p>

<div class="cols">
  <div class="card">
    <h4>Intraoperative management, O₂ limit and ECMO</h4>
    <ul>
      <li><b>Rapid hypoxaemia:</b> Reduced FRC and oxygen stores predispose to rapid desaturation after induction; controlled ventilation is needed for optimal gas exchange. [[K7 s. 1003]]</li>
      <li><b>Bleomycin and FiO₂:</b> In patients susceptible to oxygen toxicity (especially those who have received bleomycin), FiO₂ should be kept at the lowest level that achieves SpO₂ &gt; 90%. [[K7 s. 1003]] <a href="#/dersler/fizyoloji/24">Oxygen toxicity →</a></li>
      <li><b>Protective ventilation and iNO:</b> The protective ventilation used in the ICU is continued in the operating theatre; nitric oxide can reduce pulmonary vascular resistance and right ventricular work. [[K7 s. 1003]]</li>
      <li><b>ECMO:</b> It is used increasingly often in acute respiratory failure; after anticoagulation, blood is passed through venous cannulae to a membrane oxygenator; it is returned to the venous system (VV) if cardiac function is preserved, or to the arterial circulation (VA) if heart–lung support is needed. [[K7 s. 1003]]</li>
    </ul>
  </div>
  <div class="card">
    <h4>Extrinsic restrictive diseases</h4>
    <p>These are extrapulmonary conditions that impair gas exchange by mechanically limiting normal lung expansion, and their anaesthetic management is similar to that of intrinsic restrictive diseases. [[K7 s. 1003]]</p>
    <ul>
      <li>Pleural effusion, pneumothorax, mediastinal mass [[K7 s. 1003]]</li>
      <li>Kyphoscoliosis, pectus excavatum, neuromuscular diseases [[K7 s. 1003]]</li>
      <li>Raised intra-abdominal pressure due to ascites, pregnancy or bleeding, and marked obesity [[K7 s. 1003]]</li>
    </ul>
    <p><a href="#/dersler/fizyoloji/86">Physiology of obesity →</a></p>
  </div>
</div>
</section>

<section class="wrap blk ders-sec" id="kl05b-p1">
<h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl05b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl05b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl05b-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="kl05b-p2">
<h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A 66-year-old man is scheduled for elective upper abdominal surgery. His FEV₁ is 42% of predicted, his chest X-ray shows a right upper lobe bulla and he still smokes a pack a day. [[K7 s. 997–999]] How would you plan his preparation before surgery, and what causes would you consider if sudden hypotension developed under general anaesthesia?</p></div>
<h3>Answer outline</h3>
<ol class="iskelet">
  <li><b>Preoperative risk and assessment.</b> An FEV₁ &lt; 50% indicates a high risk of postoperative complications; I would ask about recent changes in dyspnoea, sputum and wheeze, obtain arterial blood gases and perform a cardiovascular assessment, and discuss the possibility of postoperative ventilation/ICU with the patient and the surgeon. [[K7 s. 997–998]]</li>
  <li><b>Smoking and optimisation.</b> I would advise him to stop smoking at least 6–8 weeks beforehand to reduce secretions and complications (even 24 h gives an oxygen-carrying benefit through reduced CO and NO/NO₂), continue long-acting bronchodilators and mucolytics on the day of surgery, and use chest physiotherapy and incentive spirometry. [[K7 s. 998]]</li>
  <li><b>Intraoperative choice of agent.</b> Because of the bulla, I would strictly avoid N₂O; I would preoxygenate before induction and, because of the increased dead space, guide ventilation with PaO₂ and PaCO₂ measurements. [[K7 s. 999]]</li>
  <li><b>Dynamic hyperinflation and sudden hypotension.</b> In addition to the usual causes, I would look for pneumothorax due to bulla rupture (hypoxaemia, ↑peak pressure, ↓VT, collapse unresponsive to fluid/vasopressors), auto-PEEP/dynamic hyperinflation, and right heart failure due to hypercapnia-acidosis. [[K7 s. 999]]</li>
  <li><b>Management of air trapping.</b> I would lengthen exhalation by lowering the respiratory rate and the I:E ratio, add low-level extrinsic PEEP, treat bronchospasm aggressively and, if cardiovascular reserve is adequate, apply permissive hypercapnia. [[K7 s. 999]]</li>
  <li><b>Extubation.</b> Because of upper abdominal surgery and FEV₁ &lt; 50%, I would anticipate that a short period of postoperative ventilation may be needed; for extubation I would require adequate analgesia, full neuromuscular recovery, absence of bronchospasm/secretions and of marked hypercapnia/acidosis, and no residual anaesthetic depression. [[K7 s. 1000]]</li>
</ol>
<div class="note"><b>Draw / Explain.</b> Draw the normal, obstructive (COPD) and restrictive flow–volume loops on the same axes and show the shifts in TLC and RV; then explain the cycle from early small airway collapse to iPEEP under positive-pressure ventilation, and the four corrective steps. [[K7 s. 994, 996, 999–1000]]</div>
<h3>Additional questions</h3>
<ul>
  <li>Why use low-flow oxygen (1–2 L/min) and target a saturation of 90% in a patient with COPD and chronic hypoxaemia? [[K7 s. 997]]</li>
  <li>Why is high spinal or epidural anaesthesia not always trouble-free in a patient with COPD? [[K7 s. 998]]</li>
  <li>If this patient develops ARDS, how do your targets for tidal volume, respiratory rate and airway pressure change? [[K7 s. 1001]]</li>
  <li>How is FiO₂ adjusted in a patient with interstitial lung disease who has previously received bleomycin? [[K7 s. 1003]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="kl05b-ozet">
<h2>Summary</h2>
<ul class="ozet">
  <li>Most patients with COPD have both chronic bronchitis (mucus/oedema, ↑RV, normal TLC, early cor pulmonale) and emphysema (elastase-mediated septal destruction, loss of elastic recoil, ↑RV/FRC/TLC). [[K7 s. 994–996]]</li>
  <li>Before elective surgery, smoking should be stopped for at least 6–8 weeks, and long-acting bronchodilators and mucolytics should be continued on the day of surgery; an FEV₁ &lt; 50% carries a high risk of postoperative complications and ventilation. [[K7 s. 997–998, 1000]]</li>
  <li>Intraoperatively, N₂O is avoided in the presence of bullae or pulmonary hypertension; air trapping and iPEEP are reduced with a low respiratory rate, a low I:E ratio, permissive hypercapnia, low PEEP and bronchodilation. [[K7 s. 999]]</li>
  <li>In restrictive diseases, compliance and volumes (FEV₁, FVC) fall but the FEV₁/FVC ratio is normal; in acute intrinsic disease, elective surgery is postponed. [[K7 s. 1000–1001]]</li>
  <li>In acute lung injury, lung-protective ventilation is used: tidal volume 4–6 mL/kg, rate 14–18/min, airway pressure ≤ 30 cmH₂O. [[K7 s. 1001]]</li>
  <li>In chronic interstitial disease, a VC &lt; 15 mL/kg indicates severe impairment; ↓FRC leads to rapid hypoxaemia, and with a history of bleomycin FiO₂ is kept at the lowest level that achieves SpO₂ &gt; 90%; iNO can be used to lower PVR, and ECMO in acute respiratory failure. [[K7 s. 1002–1003]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="05b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/05a">← Pulmonary risk factors and asthma</a><a href="#/dersler/klinik/05c">Next: Pulmonary embolism, pulmonary hypertension and respiratory management in laparoscopy →</a></nav>
</section>`
};
