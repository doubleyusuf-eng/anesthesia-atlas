VERI.sorular = VERI.sorular || {};

VERI.sorular['fiz87-1'] = {
  no: 1, kok: 'Alveolar gas and ventilation at altitude', kagit: 'Paper A · physiology', kaynak: '[[K1 s. 431–432]]',
  onermeler: [
    {t:'The fraction of O₂ in the air falls with ascent.', d:false, n:'False. The O₂ fraction stays at 21% while barometric pressure falls. [[K1 s. 431]]'},
    {t:'At 37 °C, water vapour makes up a larger share of total pressure at altitude.', d:true, n:'True. Saturated water vapour pressure stays at 6.3 kPa while total pressure falls. [[K1 s. 431]]'},
    {t:'Central chemoreceptors directly sense the fall in PaO₂.', d:false, n:'False. Peripheral chemoreceptors respond to the fall in arterial O₂ pressure. [[K1 s. 431]]'},
    {t:'When PaCO₂ falls with hyperventilation, the term subtracted in the alveolar gas equation becomes smaller.', d:true, n:'True. When PaCO₂/R becomes smaller, alveolar O₂ pressure rises. [[K1 s. 431]]'},
    {t:'The ventilatory brake eases only after renal bicarbonate excretion begins.', d:false, n:'False. That the brake eases earlier suggests a faster central mechanism. [[K1 s. 432]]'}
  ]
};
VERI.sorular['fiz87-2'] = {
  no: 2, kok:'Circulation and oxygen transport', kagit:'Paper A · physiology', kaynak:'[[K1 s. 432]]',
  onermeler:[
    {t:'A fall in plasma volume raises the haematocrit.', d:true, n:'True. When plasma volume falls by 20%, red cells account for a larger proportion of blood volume. [[K1 s. 432]]'},
    {t:'Stroke volume increases when preload falls.', d:false, n:'False. Stroke volume falls; the rise in heart rate maintains cardiac output. [[K1 s. 432]]'},
    {t:'Platelet activation due to hypoxaemia contributes to the risk of thrombosis.', d:true, n:'True. Increased blood viscosity also contributes to this risk. [[K1 s. 432]]'},
    {t:'Increased red cell production of 2,3-DPG facilitates O₂ release to the tissues.', d:true, n:'True. The rightward shift of the curve offsets the leftward shift caused by alkalosis. [[K1 s. 432]]'},
    {t:'Generalised hypoxia at altitude reduces pulmonary vascular resistance.', d:false, n:'False. Generalised arteriolar constriction increases pulmonary vascular resistance by 50–300%. [[K1 s. 432]]'}
  ]
};
VERI.sorular['fiz87-3'] = {
  no:3, kok:'Acute altitude illness and anaesthetic equipment', kagit:'Paper A · physiology', kaynak:'[[K1 s. 433]]',
  onermeler:[
    {t:'The definitive treatment of acute altitude illness is supplemental oxygen.', d:false, n:'False. Supplemental oxygen buys time; the definitive treatment is descent to a lower altitude. [[K1 s. 433]]'},
    {t:'Headache with ataxia suggests high-altitude cerebral oedema.', d:true, n:'True. Headache accompanied by ataxia or cognitive impairment characterises the severe neurological presentation. [[K1 s. 433]]'},
    {t:'A persistent dry cough is among the early symptoms of HAPE.', d:true, n:'True. Exertional dyspnoea also occurs early; haemoptysis and orthopnoea develop later. [[K1 s. 433]]'},
    {t:'The O₂ percentage delivered by a Venturi mask increases slightly at altitude.', d:true, n:'True. The same mask delivers a slightly higher O₂ percentage than at sea level. [[K1 s. 433]]'},
    {t:'Increased cuff pressure during air transport may cause mucosal ischaemia.', d:true, n:'True. Tracheal or pharyngeal mucosa may be damaged by high cuff pressure. [[K1 s. 433]]'}
  ]
};

const D87_OKUMA = {
  basinc: {
    deniz: 'The whole coloured bar shows atmospheric pressure; the dark section shows saturated water vapour pressure at 37 °C. [[K1 s. 431]] Predict which section will shorten before you change the altitude.',
    irtifa: 'In arterial blood in equilibrium with alveolar gas, PaO₂ falls, and haemoglobin saturation and O₂ transport decrease. [[K1 s. 431]] Hypoxaemic hypoxia develops when O₂ delivery is insufficient for normal tissue metabolism. [[K1 s. 431]] The dashed border shows total pressure at sea level. [[K1 s. 431]] At altitude, the section occupied by water vapour stays the same length, while the section left for the other gases shortens. [[K1 s. 431]]',
  },
  solunum: {
    uyari: 'Peripheral chemoreceptors sense the low PaO₂ and stimulate the respiratory centre in the medulla. [[K1 s. 431]] At this step, the variable to track is arterial oxygen tension. [[K1 s. 431]] In the next step, follow the response of the respiratory centre.',
    yanit: 'When alveolar ventilation increases, PaCO₂ falls and, according to the alveolar gas equation, alveolar O₂ pressure rises. [[K1 s. 431]] On ascent, the first term in the equation became smaller; now, with the ventilatory response, the CO₂ term subtracted from the first term becomes smaller. [[K1 s. 431]]',
    fren: 'Central chemoreceptors sense hypocapnia, and the carotid bodies sense the rise in arterial pH. [[K1 s. 432]] Both signals restrain the increase in ventilation. [[K1 s. 432]]',
  },
  dolasim: {
    sistem: 'Plasma loss reduces preload, but the sympathetic response triggered by peripheral chemoreceptors increases heart rate. [[K1 s. 432]] The heart pumps less blood per beat, but the higher heart rate maintains the volume pumped per minute. [[K1 s. 432]]',
    akciger: 'If pulmonary capillary hydrostatic pressure rises, fluid may leak out of the vessels and high-altitude pulmonary oedema may develop. [[K1 s. 432]] Follow the arrows backwards. The rise in capillary hydrostatic pressure facilitates fluid leaving the vessel, whereas the first stimulus that constricts the arteriole is low alveolar O₂ pressure. [[K1 s. 432]]',
  },
  egri: {
    alkaloz: 'Alkalosis due to hyperventilation shifts the curve to the left. [[K1 s. 432]] P₅₀ falls. Haemoglobin binds the limited O₂ available in the lungs more readily and releases it less readily in the tissues. [[K1 s. 432]] Compare the two curves vertically at the same oxygen pressure: on the leftward-shifted curve, haemoglobin holds more oxygen. [[K1 s. 432]]',
    dpg: 'When red cells produce more 2,3-diphosphoglycerate (2,3-DPG), the curve shifts to the right and O₂ release to the tissues is facilitated. [[K1 s. 432]] P₅₀ returns to its sea-level position within a week. [[K1 s. 432]] In this view, to avoid confusing the start and the end, first select alkalosis, then watch in which direction the P₅₀ marker moves.',
  },
  hastalik: {
    ams: 'The headache may be accompanied by nausea, anorexia, dizziness and insomnia. [[K1 s. 433]] Symptoms usually ease in 3–4 days as the person acclimatises at the same altitude. [[K1 s. 433]]',
    hace: 'Headache with ataxia or cognitive impairment suggests severe neurological involvement, and the condition may progress to seizures, coma and death. [[K1 s. 433]] When comparing HACE with AMS, note that headache occurs in both conditions. [[K1 s. 433]]',
    hape: 'The first clues are breathlessness on exertion and a persistent dry cough. [[K1 s. 433]] Later, bloody sputum and breathlessness on lying flat develop. [[K1 s. 433]]',
  },
  vapor: {
    deniz: 'The percentage on the dial corresponds to calibration at sea level. [[K1 s. 433]] Imagine going up to altitude with the same setting. With the dial unchanged, predict what happens to the percentage of agent delivered and to its alveolar partial pressure. Consider each separately.',
    irtifa: 'At lower atmospheric pressure, the isoflurane percentage delivered exceeds the setting, but the alveolar partial pressure, and therefore the clinical effect, stays the same. [[K1 s. 433]] At high altitude, the larger percentage represents a fraction of a lower total pressure. [[K1 s. 433]]',
  },
};
function D87_aciklamalar(sekil) {
  return Object.values(D87_OKUMA[sekil]).map(metin => `<p>${metin}</p>`).join('');
}

const D87_NAV = [
  ['basinc','Pressure and oxygen'], ['solunum','Ventilation'], ['dolasim','Circulation'],
  ['kan','Blood and heat'], ['hastalik','Acute illness'], ['anestezi','Anaesthetic equipment'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
SAYFALAR['dersler/fizyoloji/87'] = {
  grup:'dersler', eyebrow:'Physiology · Part 11 · Chapter 87', baslik:'Altitude',
  lede:'Even at altitude, 21% of the air we breathe is oxygen, but because the barometric pressure falls, less oxygen reaches the tissues. [[K1 s. 431]]',
  html:`
<nav class="wrap ders-nav" aria-label="In this chapter">${D87_NAV.map(([id,ad],i) => `<button type="button" data-scroll="d87-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="d87-basinc">
<h2>Same oxygen percentage, lower oxygen partial pressure</h2>
<p class="intro">With ascent, barometric pressure (P<sub>B</sub>) falls exponentially and alveolar oxygen tension falls. [[K1 s. 431]]</p>
<div class="viz"><div class="viz-head"><h3>From inspired air to the tissues</h3></div><div data-viz="f87_basinc"></div><div class="viz-cap" aria-live="polite">${D87_aciklamalar('basinc')}</div><p class="viz-foot">Schematic/qualitative pressure comparison. [[K1 s. 431]]</p></div>
<p class="f87-denklem">P<sub>A</sub>O₂ = F<sub>i</sub>O₂ × (P<sub>B</sub> − P<sub>H₂O</sub>) − P<sub>a</sub>CO₂/R [[K1 s. 431]]</p>
<p>In the alveolar gas equation, first subtract the water vapour pressure. [[K1 s. 431]] At 37 °C, this value is 6.3 kPa at both altitudes. [[K1 s. 431]] Multiply the remaining pressure by the inspired O₂ fraction and subtract the ratio of arterial CO₂ pressure to R to obtain the alveolar O₂ pressure. [[K1 s. 431]]</p>
<div class="cols"><div class="card"><h3>What counts as high altitude?</h3><p>There is no agreed definition of high altitude. It is most commonly defined as an altitude greater than 2500 m above sea level. [[K1 s. 431]] In most people, acclimatisation becomes evident at this height, and about 100 million people live above this limit. [[K1 s. 431]]</p><p>Extreme altitude is above 6000 m (Everest is 8848 m). [[K1 s. 431]] Here, acclimatisation is enough for a short stay but not for permanent settlement. [[K1 s. 431]]</p></div>
<div class="card"><h3>Environmental changes accompanying the fall in pressure</h3><ul><li>Ambient temperature falls by 1 °C for every 150 m of ascent. [[K1 s. 431]]</li><li>As relative humidity falls, fluid loss by evaporation from the skin and airways increases. [[K1 s. 431]]</li><li>Because cloud cover is reduced, solar radiation increases. [[K1 s. 431]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="d87-solunum">
<h2>Why does ventilation increase at first, and what limits the increase?</h2>
<p class="intro">Hyperventilation partly offsets the fall in arterial O₂ pressure, but the respiratory alkalosis it causes limits the increase in ventilation. [[K1 s. 431–432]]</p>
<div class="viz"><div class="viz-head"><h3>From the oxygen stimulus to the ventilatory brake</h3></div><div data-viz="f87_solunum"></div><div class="viz-cap" aria-live="polite">${D87_aciklamalar('solunum')}</div><p class="viz-foot">Schematic/qualitative feedback. [[K1 s. 431–432]]</p></div>
<p>K1 attributes the absence of a marked acclimatisation response in healthy adults below 2500 m most probably to PaO₂ remaining above the threshold of the peripheral chemoreceptors (about 8 kPa). [[K1 s. 431]] In acclimatisation to altitude, the respiratory, cardiovascular, haematological and renal responses work together. [[K1 s. 431]]</p>
<div class="cols"><div class="card"><h3>When does the braking effect ease?</h3><p>In chronic acclimatisation, correction of pH by the kidney allows ventilation to increase further. [[K1 s. 431]] The older explanation attributed the release of the brake over the following days to bicarbonate excretion partly correcting the alkalaemia. [[K1 s. 432]]</p><p>In fact, the brake eases before renal bicarbonate excretion begins. [[K1 s. 432]] A faster central response may be involved. [[K1 s. 432]] A reduction in bicarbonate in the cerebrospinal fluid is a possible explanation; the mechanism is not fully known. [[K1 s. 432]]</p></div>
<div class="card"><h3>From alveolus to blood</h3><p>At altitude, O₂ transfer may be diffusion-limited. [[K1 s. 432]] During exercise, the transit time of blood through the pulmonary capillaries shortens. [[K1 s. 432]] In high-altitude pulmonary oedema (HAPE), interstitial fluid thickens the alveolar-capillary barrier. [[K1 s. 432]]</p><p>In the figure you saw how ventilation supports the oxygen pressure in the alveolus. [[K1 s. 431]] For the passage of oxygen into the blood, consider two separate limitations: during exercise the time available for transfer is reduced, and in oedema the distance to be crossed is increased. [[K1 s. 432]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="d87-dolasim">
<h2>Two different outcomes in the circulation</h2>
<p class="intro">While the rise in heart rate maintains systemic cardiac output, generalised arteriolar constriction in the lung raises pulmonary pressure. [[K1 s. 432]]</p>
<div class="viz"><div class="viz-head"><h3>From stroke volume to cardiac output, from arteriole to oedema</h3></div><div data-viz="f87_dolasim"></div><div class="viz-cap" aria-live="polite">${D87_aciklamalar('dolasim')}</div><p class="viz-foot">Schematic/qualitative circulatory pathways. [[K1 s. 432]]</p></div>
<div class="cols"><div class="card"><h3>Why does plasma volume fall by 20%? [[K1 s. 432]]</h3><ul><li>K1 explains the pressure diuresis by the increase in renal perfusion that it links to increased sympathetic activity. [[K1 s. 432]]</li><li>Hyperventilation and low humidity increase fluid loss. [[K1 s. 432]]</li><li>Anorexia reduces oral fluid intake. [[K1 s. 432]]</li></ul></div>
<div class="card"><h3>Distribution of hypoxia</h3><p>In regional hypoxia, as in lobar pneumonia, hypoxic pulmonary vasoconstriction (HPV) improves ventilation/perfusion matching. [[K1 s. 432]] At altitude, because low alveolar O₂ pressure is spread throughout the lung, the same response may be harmful. [[K1 s. 432]] </p><p>In the pulmonary pathway of the figure, distinguish the two consequences of the same pressure rise. The rise in capillary pressure may cause fluid accumulation in the lung, whereas the effect of sudden pulmonary hypertension on the heart may be right heart failure in predisposed people. [[K1 s. 432]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="d87-kan">
<h2>Where does haemoglobin hold oxygen, and where does it release it?</h2>
<p class="intro">Thanks to the sigmoid shape of the oxyhaemoglobin dissociation curve, arterial O₂ saturation in a healthy person stays above 90% up to 3000 m. [[K1 s. 432]]</p>
<div class="viz"><div class="viz-head"><h3>Position of the curve at greater height</h3></div><div data-viz="f87_egri"></div><div class="viz-cap" aria-live="polite">${D87_aciklamalar('egri')}</div><p class="viz-foot">Schematic/qualitative curves. The dashed line is the sea-level reference. [[K1 s. 432]]</p></div>
<ul class="iskelet"><li><b>Haematocrit and workload.</b> Initially, the fall in plasma volume raises the haematocrit. [[K1 s. 432]] In chronic acclimatisation, the haematocrit may reach 0.6. [[K1 s. 432]] As the blood thickens, the work done by the left ventricle to circulate the blood increases. [[K1 s. 432]]</li>
<li><b>Red cell mass.</b> If hypoxaemia persists, within hours of ascent the kidney increases erythropoietin secretion. [[K1 s. 432]] Red cell production in the bone marrow is stimulated, and over time the O₂-carrying capacity of the blood approaches normal. [[K1 s. 432]] What begins within hours is the hormonal response of the kidney; the increase in circulating red cell mass takes time. [[K1 s. 432]]</li>
<li><b>Thrombosis.</b> A high haematocrit increases blood viscosity, and hypoxaemia activates platelets. Both changes increase the risk of thrombotic events. [[K1 s. 432]]</li></ul>
<div class="cols"><div class="card"><h3>Conserving heat in the cold</h3><p>In prolonged cold, peripheral vessels constrict, sweating decreases, and the person can reduce heat loss by wearing thicker clothing. [[K1 s. 432–433]]</p></div><div class="card"><h3>The O₂ cost of producing heat</h3><p>An increase in basal metabolic rate, shivering and, in infants, increased brown fat activity produce heat. [[K1 s. 433]] Each of these pathways increases O₂ consumption during relative hypoxaemia. [[K1 s. 433]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="d87-hastalik">
<h2>Three clinical syndromes after rapid ascent</h2>
<p class="intro">Acute high-altitude illness develops when a person who has not yet acclimatised ascends too quickly. [[K1 s. 433]]</p>
<div class="viz"><div class="viz-head"><h3>Follow the symptom pattern</h3></div><div data-viz="f87_hastalik"></div><div class="viz-cap" aria-live="polite">${D87_aciklamalar('hastalik')}</div><p class="viz-foot">Schematic/qualitative clinical comparison. [[K1 s. 433]]</p></div>
<p>The rate of acclimatisation varies from person to person, and those who acclimatise slowly are more prone to illness. [[K1 s. 433]] Acute mountain sickness (AMS) is a neurological syndrome. [[K1 s. 433]] High-altitude cerebral oedema (HACE) is the severe end of the same spectrum, and its mechanism of development is unknown. [[K1 s. 433]]</p>
<p>HAPE is thought to result from a change in the Starling forces in the alveolus after HPV. [[K1 s. 433]] HAPE is the most severe of the three syndromes and accounts for most deaths. [[K1 s. 433]]</p>
<div class="card"><h3>Definitive treatment and measures that buy time</h3><p>The only definitive treatment of acute altitude illness is descent to a lower altitude. [[K1 s. 433]]</p><ul><li>Supplemental O₂ is the intervention that raises alveolar O₂ pressure fastest and counters the most harmful effects of altitude. [[K1 s. 433]] The term in the equation that supplemental oxygen changes is the inspired O₂ fraction. [[K1 s. 431]]</li><li>A hyperbaric chamber mimics descent by lowering the effective altitude to which the person is exposed. [[K1 s. 433]] The Gamow bag is a portable example. [[K1 s. 433]]</li><li>Drug options include acetazolamide, dexamethasone and nifedipine. [[K1 s. 433]]</li></ul></div>
</section>
<section class="wrap blk ders-sec" id="d87-anestezi">
<h2>How anaesthetic equipment behaves at altitude</h2>
<p class="intro">General anaesthesia is avoided at extreme altitude, but many hospitals operate at 2000–3000 m, where changes in equipment performance must be considered alongside the risk of hypoxaemia. [[K1 s. 433]]</p>
<div class="viz"><div class="viz-head"><h3>What changes when the isoflurane setting is 1%? [[K1 s. 433]]</h3></div><div data-viz="f87_vapor"></div><div class="viz-cap" aria-live="polite">${D87_aciklamalar('vapor')}</div><p class="viz-foot">Schematic/qualitative comparison, plenum vaporiser calibrated at sea level. [[K1 s. 433]]</p></div>
<p>Because the saturated vapour pressure of a volatile agent is independent of barometric pressure, the partial pressure of agent in a plenum vaporiser does not change with altitude. [[K1 s. 433]] It is also the partial pressure of agent in the alveolus that determines the clinical effect. [[K1 s. 433]]</p>
<ul class="iskelet"><li><b>Flowmeter.</b> A variable-orifice flowmeter calibrated at sea level under-reads the volumetric flow rate when gas density falls. [[K1 s. 433]] Clinically, what matters is the number of molecules delivered (for example of O₂), so the flowmeter can be used as usual. [[K1 s. 433]]</li>
<li><b>Venturi mask.</b> At altitude it provides a slightly higher O₂ percentage than at sea level. [[K1 s. 433]]</li>
<li><b>Airway cuff.</b> With rapid changes in altitude, as in air transport of a critically ill patient, the pressure in the cuff of an endotracheal tube or laryngeal mask may rise markedly. [[K1 s. 433]] Uncontrolled pressure increase may cause ischaemic damage to the tracheal or pharyngeal mucosa. [[K1 s. 433]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="d87-p1"><h2>Part I · MTF</h2><p>Mark each statement as true or false, then compare your reasoning with the explanation.</p>
<div class="viz"><div data-viz="mtf" data-q="fiz87-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fiz87-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fiz87-3"></div></div></section>
<section class="wrap blk ders-sec" id="d87-p2"><h2>Part II · SOE 1</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>How does oxygen transport from the alveolus to the tissues change on ascent to altitude? Explain the acute response and the acclimatisation that develops over time.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>With FiO₂ constant, P<sub>B</sub> falls, so alveolar and arterial O₂ pressures decrease. [[K1 s. 431]]</li>
<li>Peripheral chemoreceptors increase ventilation, and the fall in PaCO₂ partly corrects alveolar O₂ pressure. [[K1 s. 431]]</li>
<li>Hypocapnia and alkalosis limit this response, but the brake may ease before bicarbonate is excreted by the kidney. [[K1 s. 432]]</li>
<li>Tachycardia compensates for the reduced stroke volume, while generalised HPV leads to pulmonary hypertension. [[K1 s. 432]]</li>
<li>Alkalosis facilitates O₂ loading in the lung, and the subsequent increase in 2,3-DPG facilitates O₂ release in the tissues. [[K1 s. 432]]</li>
<li>The red cell mass, increased by erythropoietin stimulation, brings the O₂-carrying capacity closer to normal. [[K1 s. 432]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw the oxyhaemoglobin curve, and mark the leftward shift in alkalosis and the return of P₅₀ to its sea-level position with the rise in 2,3-DPG. [[K1 s. 432]]</div><div class="note plain"><b>Possible follow-up questions.</b> Why may exercise limit diffusion? [[K1 s. 432]] Which findings distinguish HACE from AMS? [[K1 s. 433]] With a plenum vaporiser, how is the clinical effect maintained while the delivered percentage rises? [[K1 s. 433]]</div></div></section>
<section class="wrap blk ders-sec" id="d87-ozet"><h2>Summary</h2><ul class="ozet">
<li>Because water vapour pressure stays constant, its share of the total pressure grows at altitude. [[K1 s. 431]]</li>
<li>The increase in ventilation supports PaO₂, while hypocapnia and alkalosis limit this increase. [[K1 s. 431–432]]</li>
<li>While cardiac output may be maintained, a rise in pulmonary capillary pressure may predispose to oedema. [[K1 s. 432]]</li>
<li>2,3-DPG changes the position of the curve, whereas erythropoietin changes red cell production. [[K1 s. 432]]</li>
<li>In acute altitude illness, supplemental O₂ and hyperbaric treatment buy time; descent is the definitive treatment. [[K1 s. 433]]</li>
<li>In a plenum vaporiser, the alveolar partial pressure determines the clinical effect. [[K1 s. 433]]</li></ul>
<div data-viz="tamam" data-bolum="87"></div><nav class="ders-gec" aria-label="Between chapters"><a href="#/dersler/fizyoloji/86">← Chapter 86 · Physiology of obesity</a><a href="#/dersler/fizyoloji/88">Next: Chapter 88 · Diving →</a></nav></section>`
};
