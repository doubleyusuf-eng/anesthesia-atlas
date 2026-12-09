VERI.sorular = VERI.sorular || {};
VERI.sorular['kl10a-1'] = {
  no:1, kok:'Involvement and clinical class', kagit:'Paper B · Clinical', kaynak:'[[K7 s. 1179–1182]]',
  onermeler:[
    {t:'In ocular myasthenia, eye closure is necessarily of normal strength.',d:false,n:'In a class I patient, eye closure may also be weak. [[K7 s. 1179]]'},
    {t:'Intubation meets the criterion for MGFA class V unless it is part of routine postoperative care.',d:true,n:'Intubation alone is sufficient, even without mechanical ventilation. [[K7 s. 1180]]'},
    {t:'In generalised myasthenia, the main target of the antibodies is the presynaptic nerve terminal.',d:false,n:'Anti-receptor IgG is directed against the postsynaptic nicotinic acetylcholine receptor of the muscle. [[K7 s. 1180]]'},
    {t:'Bulbar weakness may make it difficult to clear secretions.',d:true,n:'Weakness of the pharyngeal and laryngeal muscles may lead to aspiration. [[K7 s. 1182]]'},
    {t:'Myasthenic muscle strength typically decreases at rest.',d:false,n:'Strength recovers with rest and falls rapidly with exertion. [[K7 s. 1182]]'}
  ]};
VERI.sorular['kl10a-2'] = {
  no:2,kok:'Treatment and drug interactions',kagit:'Paper B · Clinical',kaynak:'[[K7 s. 1184–1187]]',
  onermeler:[
    {t:'The effect of oral pyridostigmine lasts 2–4 hours.',d:true,n:'The book gives this duration of effect for oral pyridostigmine. [[K7 s. 1185]]'},
    {t:'Miosis and bradycardia may be seen in cholinergic crisis.',d:true,n:'Weakness is accompanied by the muscarinic signs of anticholinesterase excess. [[K7 s. 1185]]'},
    {t:'An increase in strength after edrophonium supports cholinergic crisis.',d:false,n:'An increase in strength favours myasthenic crisis. [[K7 s. 1185]]'},
    {t:'Magnesium may worsen myasthenic weakness.',d:true,n:'Magnesium is among the agents that can increase weakness. [[K7 s. 1185]]'},
    {t:'The clinical benefit of thymectomy is seen only in patients with a thymoma.',d:false,n:'Clinical improvement may be seen even when no tumour is present. [[K7 s. 1185]]'}
  ]};
VERI.sorular['kl10a-3'] = {
  no:3,kok:'Anaesthesia and recovery',kagit:'Paper B · Clinical',kaynak:'[[K7 s. 1187–1188]]',
  onermeler:[
    {t:'Relative resistance to suxamethonium rules out the possibility of prolonged paralysis.',d:false,n:'The response is variable, and when the dose is increased to overcome resistance the duration may also be prolonged. [[K7 s. 1187–1188]]'},
    {t:'The defasciculating dose may produce almost complete paralysis in some patients.',d:true,n:'Sensitivity to non-depolarising blockers may be very marked. [[K7 s. 1188]]'},
    {t:'Ventilatory function should be assessed before extubation.',d:true,n:'Monitor neuromuscular block and assess whether the patient is ventilating adequately. [[K7 s. 1188]]'},
    {t:'A very high epidural motor block may cause hypoventilation.',d:true,n:'Although epidural anaesthesia is generally preferred in pregnancy, the effect of a high motor block on breathing is taken into account. [[K7 s. 1188]]'},
    {t:'Antibodies passed from the mother may cause transient myasthenia in the neonate.',d:true,n:'The effect of acetylcholine receptor antibodies crossing the placenta may last 1–3 weeks after birth. [[K7 s. 1188]]'}
  ]};

// Her seçim için klinik bulgu, karşılığı ve kaynaklı açıklama.
const KL10A_DALLAR = {
  sinif:[
    ['I','Ocular involvement only','Other muscles normal','The eye muscles are affected, and closing the eyes may also become difficult. [[K7 s. 1179]]'],
    ['II','Mild weakness','Non-ocular muscles','Non-ocular weakness is mild; the severity of any accompanying ocular weakness does not determine the class. [[K7 s. 1179]]'],
    ['III','Moderate weakness','Non-ocular muscles','Ocular involvement may be of any severity; the class is determined by moderate weakness of the non-ocular muscles. [[K7 s. 1179]]'],
    ['IV','Severe weakness','Non-ocular muscles','There is severe loss of strength in the non-ocular muscles, which may be accompanied by ocular signs of any severity. [[K7 s. 1180]]'],
    ['V','Intubation','Excludes routine postoperative intubation','Intubation outside routine postoperative care indicates class V, whether or not mechanical ventilation is used. [[K7 s. 1180]] A patient who needs a feeding tube without being intubated is classed as IVb. [[K7 s. 1180]]']
  ],
  solunum:[
    ['Upper airway','Low muscle tone','Obstruction / sleep apnoea','In upper airway obstruction or obstructive sleep apnoea, non-invasive ventilation, tonsillectomy, adenoidectomy or both operations together may be considered. [[K7 s. 1183]]'],
    ['Chest wall','Impaired compliance','Restriction / atelectasis / scoliosis','Manoeuvres that increase lung volume and surgery for scoliosis are the options reported for chest wall problems. [[K7 s. 1183]]'],
    ['Inspiration','Weak inspiratory muscles','Inadequate secretion clearance','Restriction and atelectasis may also develop. [[K7 s. 1183]] Respiratory muscle training, manoeuvres that increase lung volume and airway clearance therapies can be used. [[K7 s. 1183]]'],
    ['Swallowing','Dysphagia','Aspiration / recurrent infection','Bronchiectasis, fibrosis and impaired oxygenation may develop. [[K7 s. 1183]] Nutritional therapy, enteral tube feeding and treatments aimed at clearing the airway are considered. [[K7 s. 1183]]'],
    ['Ventilation','Respiratory insufficiency','Acute or chronic respiratory failure','Options include non-invasive ventilation and invasive ventilation via a tracheostomy tube. [[K7 s. 1183]]']
  ],
  kriz:[
    ['Strength increases','Strength gain after edrophonium','Favours myasthenic crisis','In the test described in the book, an increase in strength after up to 10 mg of intravenous edrophonium suggests myasthenic crisis. [[K7 s. 1185]]'],
    ['Strength decreases','Deterioration after edrophonium','Favours cholinergic crisis','In the same test, increased weakness supports cholinergic crisis. [[K7 s. 1185]] With excessive anticholinesterase intake, look for increased salivation, diarrhoea, miosis and bradycardia. [[K7 s. 1185]]'],
    ['Response unclear','Equivocal test or marked cholinergic signs','Stop the anticholinesterase and monitor closely','If the result is doubtful or cholinergic overactivity is obvious, all cholinesterase inhibitors are stopped and the patient is monitored in intensive care or a close observation unit. [[K7 s. 1185]]']
  ],
  blok:[
    ['Volatile','Deep volatile anaesthesia','Relaxation may be adequate','Deep volatile anaesthesia alone may provide adequate relaxation for tracheal intubation and most procedures. [[K7 s. 1187]] The authors report that they have not needed a non-depolarising blocker for thymectomy under volatile anaesthesia. [[K7 s. 1188]]'],
    ['Suxamethonium','Relative resistance or prolonged effect','Duration may be prolonged if the dose is increased','The book states that if resistance is present the dose may be increased to 2 mg/kg and paralysis may be prolonged by 5–10 minutes. [[K7 s. 1187–1188]]'],
    ['Non-depolarising','Very marked sensitivity','Small dose if needed and close monitoring','Even the dose used for defasciculation may cause near-complete paralysis in some patients. [[K7 s. 1188]] If a blocker is needed, a relatively short-acting non-depolarising agent is preferred in small doses. [[K7 s. 1188]]']
  ],
  derlenme:[
    ['Thymectomy','Before extubation','Is ventilation adequate?','The block is monitored closely with a nerve stimulator, and ventilatory function is carefully assessed before extubation. [[K7 s. 1188]]'],
    ['Mother','Last trimester and early puerperium','Weakness may increase','Epidural anaesthesia is generally preferred because it avoids the respiratory depression and muscle relaxant problems associated with general anaesthesia. [[K7 s. 1188]] A very high motor block may also cause hypoventilation. [[K7 s. 1188]]'],
    ['Neonate','Receptor antibodies crossing the placenta','Transient neonatal myasthenia','Transient myasthenia may be seen for 1–3 weeks after birth, and the infant may need intubation and mechanical ventilation. [[K7 s. 1188]]']
  ]
};
const KL10A_PLAK = [
  {x:502,y:264,ad:'Motor nerve terminal',metin:'In myasthenia, the damage that explains the weakness develops in the muscle membrane opposite this nerve terminal. [[K7 s. 1180]]'},
  {x:644,y:421,ad:'Nicotinic acetylcholine receptor',metin:'Autoantibodies can destroy postsynaptic receptors or render them non-functional. [[K7 s. 1180]]'},
  {x:251,y:567,ad:'End-plate membrane',metin:'In addition to receptor loss, complement-mediated damage affects the postsynaptic membrane. [[K7 s. 1180]]'}
];
const kl10aViz = (id,ad,foot) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl10a_${id}">${(id === 'plak' ? KL10A_PLAK.map(n=>n.metin) : (KL10A_DALLAR[id] || []).map(d=>d[3])).map(m=>'<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${foot ? '<p class="viz-foot">'+foot+'</p>' : ''}</div>`;
const kl10aListe = satirlar => '<dl class="kl10a-liste">'+satirlar.map(([ad,metin])=>'<div><dt>'+ad+'</dt><dd>'+metin+'</dd></div>').join('')+'</dl>';
SAYFALAR['dersler/klinik/10a'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 10 · Lesson 10a', baslik:'Myasthenia gravis: pathophysiology, drug interactions and anaesthetic management',
  lede:'How would the anaesthetic plan differ between a patient presenting with double vision and one who cannot swallow their secretions? Who may need ventilatory support after thymectomy?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${[['kavsak','Motor end plate'],['klinik','Clinical class'],['solunum','Breathing'],['tedavi','Treatment and crisis'],['ameliyat','Anaesthesia'],['derlenme','Recovery and pregnancy'],['p1','Part I'],['p2','Part II'],['ozet','Summary']].map(([id,ad])=>'<button type="button" data-scroll="kl10a-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl10a-kavsak"><h2>Why does muscle tire so quickly?</h2>
<p class="intro">In myasthenia gravis, the target of the autoimmune damage is the muscle side of the neuromuscular junction. [[K7 s. 1176]]</p>
${kl10aViz('plak','Find the target at the motor end plate')}
<p>Antibodies destroy or inactivate postsynaptic acetylcholine receptors, and complement also damages the end-plate membrane. [[K7 s. 1180]] Thus both the number of receptors and the function of the remaining receptors fall, and weakness and easy fatigability appear in skeletal muscle. [[K7 s. 1179–1180]]</p>
<p><a href="#/dersler/fizyoloji/53">Review normal transmission · Synapses and the neuromuscular junction</a></p>
${kl10aListe([
['Who is affected?','Estimated prevalence is 50–200 per million. [[K7 s. 1179]] Incidence peaks in the third decade in women, and in the third and sixth decades in men. [[K7 s. 1179]]'],
['Antibodies and the thymus','IgG against the nicotinic receptor is found in 85–90% of patients with generalised disease, and the reported rate reaches 50–70% in the ocular form. [[K7 s. 1180]] A thymoma develops in 10–15% of patients, and in about 70% histological examination shows lymphoid follicular hyperplasia of the thymus. [[K7 s. 1180]]'],
['Associated diseases','Up to 10% of patients have other autoimmune diseases such as hypothyroidism, hyperthyroidism, rheumatoid arthritis or systemic lupus erythematosus. [[K7 s. 1180–1181]]'],
['Cancer history','Infusions of the immune checkpoint inhibitors nivolumab, pembrolizumab and ipilimumab have been associated with acute seronegative myasthenia. [[K7 s. 1181]]']
])}</section>
<section class="wrap blk ders-sec" id="kl10a-klinik"><h2>From ocular signs to clinical classification</h2>
<p class="intro">The MGFA classification defines both the severity of the loss of strength and which muscles are affected. [[K7 s. 1179–1180]]</p>
${kl10aViz('sinif','MGFA class: which muscle groups are affected and how severe is the weakness?','The muscle fibre slices show mild/moderate/severe weakness; subtypes a and b for II–IV are shown side by side. MGFA classification (Table 29–2). [[K7 s. 1179–1180]]')}
<p><b>Subtype for II, III and IV.</b> If weakness predominantly affects the limb or axial muscles and oropharyngeal weakness is milder, subtype “a” is chosen. [[K7 s. 1179–1180]] If weakness predominantly affects the oropharyngeal or respiratory muscles, “b” is chosen; involvement of the limb and axial muscles may be milder or equal. [[K7 s. 1179–1180]]</p>
<p>Weakness may be asymmetric, may remain limited to one muscle group or may become generalised. [[K7 s. 1182]] It becomes pronounced rapidly with exertion and lessens with rest. [[K7 s. 1182]] Exacerbations may be followed by partial or complete remissions. [[K7 s. 1182]] The effect of infection, stress, surgery and pregnancy is unpredictable, but exacerbation is often seen. [[K7 s. 1182]]</p>
${kl10aListe([
['Ocular','The eye muscles are most often affected, with variable ptosis and diplopia. [[K7 s. 1182]]'],
['Bulbar','Laryngeal and pharyngeal weakness may impair speech, chewing, swallowing and secretion clearance, and may cause pulmonary aspiration. [[K7 s. 1182]]'],
['Severe disease','The proximal muscles, especially the neck and shoulder muscles, become weak, and the respiratory muscles are also frequently affected. [[K7 s. 1182]]']
])}
<h3>Which diseases mimic myasthenia?</h3>
${kl10aListe([
['Junction','The differential diagnosis includes congenital myasthenic syndromes, Lambert–Eaton syndrome and botulism. [[K7 s. 1181]]'],
['Cranial nerve signs','Diabetes, intracranial aneurysm, trauma such as orbital fracture, and congenital Duane syndrome are considered. [[K7 s. 1181]] Basal meningitis, cavernous sinus syndromes, basal meningioma and Horner syndrome may also produce similar signs. [[K7 s. 1181]]'],
['Muscular and nervous systems','Myotonic and oculopharyngeal muscular dystrophies, mitochondrial myopathies such as chronic progressive external ophthalmoplegia, stroke and demyelinating diseases are considered. [[K7 s. 1181]] The differential diagnosis also includes motor neurone disease and metabolic causes such as thyroid disease. [[K7 s. 1182]]']
])}</section>
<section class="wrap blk ders-sec" id="kl10a-solunum"><h2>When breathing fails, which function is faulty?</h2>
<p class="intro">Consider inherited or acquired neuromuscular disease in unexplained acute respiratory failure. [[K7 s. 1178]]</p>
${kl10aViz('solunum','Which part of the respiratory pump is impaired?','Schematic frontal view; the volume trace is schematic. Respiratory complications and their treatments (Table 29–4). [[K7 s. 1182–1183]]')}
${kl10aViz('solunum_res','Anatomical components of the respiratory pump and aspiration risk')}
<p>The muscle itself, the nerve that stimulates it, or the neuromuscular junction may be diseased. [[K7 s. 1177]] These patients may be seen in or outside the operating theatre for diagnosis, treatment of complications or other procedures. [[K7 s. 1177]] In the emergency department, on the ward or in intensive care, the reason for presentation may be rapidly progressive, life-threatening respiratory impairment. [[K7 s. 1177–1178]]</p>
<p>General debility, respiratory muscle weakness and sensitivity to blockers predispose to postoperative ventilatory failure, aspiration and pneumonia. [[K7 s. 1178]] Difficulty walking and falls may delay recovery, and cardiac involvement may present as cardiomyopathy or a rhythm disturbance. [[K7 s. 1178]]</p>
<h3>Differential diagnosis in acute neuromuscular respiratory failure</h3>
${kl10aListe([
['Nerve, junction and muscle','Guillain–Barré syndrome, myasthenia gravis, West Nile myelopathy, paraneoplastic neuropathy, motor neurone disease, endocrine and mitochondrial myopathies, and acid maltase deficiencies are considered. [[K7 s. 1178]]'],
['Metabolic and systemic','Hypophosphataemia, hypokalaemia or hyperkalaemia, hypermagnesaemia, vasculitis and acute porphyria are possible causes. [[K7 s. 1178]]'],
['Exposure','Ask about organophosphate or sarin poisoning, tick paralysis, botulism, tetrodotoxin or ciguatera fish poisoning, and snake bite. [[K7 s. 1178]]']
])}
<p>The spectrum of neuromuscular disease also includes ALS, infectious conditions such as acute flaccid paralysis, tetanus and botulism, Charcot–Marie–Tooth disease and polymyositis. [[K7 s. 1177]]</p>
<details><summary>Perioperative pointers in other diseases</summary><p>In Lambert–Eaton and other paraneoplastic syndromes, there may be marked sensitivity to both depolarising and non-depolarising blockers. [[K7 s. 1176]] Becker, Duchenne, facioscapulohumeral and myotonic dystrophies are among the muscle diseases. [[K7 s. 1177]] Degeneration of the respiratory muscles weakens the cough, leading to secretion retention and frequent infection. [[K7 s. 1177]] Although cardiac muscle degeneration is common, dilated or hypertrophic cardiomyopathy is seen in only 10% of patients. [[K7 s. 1177]]</p><p>The book advises avoiding suxamethonium in Duchenne and Becker dystrophies because of the unpredictable response, severe hyperkalaemia and the risk of triggering malignant hyperthermia. [[K7 s. 1177]] In periodic paralysis the aim is to prevent the attack; plasma potassium is checked frequently and abnormalities are corrected, and the ECG is monitored for arrhythmia. [[K7 s. 1177]] Because the response to blockers is variable, neuromuscular function is monitored, and sensitivity to non-depolarising agents may increase in the hypokalaemic type. [[K7 s. 1177]] <a href="#/dersler/klinik/10b">Study these conditions in lesson 10b.</a></p></details></section>
<section class="wrap blk ders-sec" id="kl10a-tedavi"><h2>When weakness increases, is the disease or the treatment responsible?</h2>
<p class="intro">Myasthenic crisis is an exacerbation requiring mechanical ventilation and should be considered in acute respiratory failure of unclear cause. [[K7 s. 1181]]</p>
${kl10aViz('kriz','Edrophonium test: what happens at the junction, and how does strength change?','The muscle strength trace is schematic; the dose (≤ 10 mg IV) and muscarinic signs are from the book. [[K7 s. 1185]]')}
<p>Anticholinesterases increase acetylcholine at the junction by inhibiting acetylcholinesterase at the motor end plate. [[K7 s. 1185]] Pyridostigmine, the most commonly used anticholinesterase, is effective for 2–4 hours when taken orally. [[K7 s. 1185]] In mild disease an anticholinesterase alone may be sufficient, whereas in moderate and severe disease immunomodulating treatment is added. [[K7 s. 1185]] A corticosteroid is usually tried first, then other agents are considered. [[K7 s. 1185]]</p>
<h3>Look in the history for drugs that can increase weakness</h3>
${kl10aListe([
['Cardiovascular','Beta-blockers, lidocaine, procainamide, quinidine and verapamil. [[K7 s. 1184]]'],
['Antibiotics','Ampicillin, azithromycin, ciprofloxacin, clarithromycin, erythromycin, gentamicin, neomycin, streptomycin, sulfonamides, tetracycline and tobramycin. [[K7 s. 1184]]'],
['Central nervous system','Chlorpromazine, lithium, phenytoin and trihexyphenidyl. [[K7 s. 1184]]'],
['Immunological and rheumatological','Corticosteroids, interferon alfa, chloroquine and D-penicillamine. [[K7 s. 1184–1185]]'],
['Other','Iodinated radiocontrast agents, magnesium and non-depolarising neuromuscular blockers. [[K7 s. 1185]]']
])}
<h3>Which effects and risks are considered when choosing treatment?</h3>
${kl10aListe([
['Pyridostigmine','Acetylcholinesterase inhibition reduces symptoms, but autonomic cholinergic effects may occur, and excessive inhibition can lead to cholinergic crisis. [[K7 s. 1185–1186]]'],
['Prednisone or prednisolone','Provides immunomodulation; glucocorticoid effects are dose-dependent and common. [[K7 s. 1186]] There is a risk of gastrointestinal bleeding and a Cushingoid appearance. [[K7 s. 1186]]'],
['Azathioprine','Suppresses B and T cells; nausea, vomiting, fatigue, infection and night sweats may be seen. [[K7 s. 1186]] Monitor for leucopenia and hepatotoxicity. [[K7 s. 1186]]'],
['Mycophenolate mofetil','B- and T-cell suppression may be accompanied by nausea, vomiting, diarrhoea, joint pain, infection and fatigue. [[K7 s. 1186]] It carries a risk of leucopenia and progressive multifocal leukoencephalopathy, and is contraindicated in pregnancy. [[K7 s. 1186]]'],
['Rituximab','Suppresses B cells; nausea, infection and infusion-related problems may be seen. [[K7 s. 1186]] There is a risk of progressive multifocal leukoencephalopathy. [[K7 s. 1186]]'],
['Methotrexate','Suppresses folate metabolism and may cause nausea, infection and lung disease. [[K7 s. 1186]] It carries a risk of leucopenia and hepatotoxicity, and is contraindicated in pregnancy. [[K7 s. 1186]]'],
['Ciclosporin','Suppresses T cells and natural killer cells; nausea, hypertension, infection and hypertrichosis may be seen. [[K7 s. 1186]] Monitor for nephrotoxicity. [[K7 s. 1186]]'],
['Tacrolimus','Suppresses T cells and natural killer cells; nausea, infection, lung disease, hypertension and neuropsychiatric problems may be seen. [[K7 s. 1186]] There is a risk of both liver and renal toxicity. [[K7 s. 1186]]'],
['Cyclophosphamide','Suppresses B and T cells; nausea, vomiting, alopecia, nail and skin discolouration, infection and leucopenia may develop. [[K7 s. 1186]]'],
['Intravenous immunoglobulin','Suppresses B and T cells and neutralises autoantibodies. [[K7 s. 1186]] Nausea, headache, fever, hypotension or hypertension, and local skin reactions may be seen. [[K7 s. 1186]] The book lists IgA deficiency and allergic reactions among the risks. [[K7 s. 1186]]']
])}
<p>Plasmapheresis is used in those who develop dysphagia or respiratory failure, and before surgery, including thymectomy, to bring muscle strength to normal. [[K7 s. 1185]] Even without a tumour, up to 85% of patients younger than 55 years show clinical improvement after thymectomy, although this benefit may be delayed by several years. [[K7 s. 1185]]</p></section>
<section class="wrap blk ders-sec" id="kl10a-ameliyat"><h2>Preparation for surgery and choice of muscle relaxant</h2>
<p class="intro">Begin the anaesthetic plan by assessing the recent course of the disease, the muscle groups involved, drug treatment and coexisting diseases. [[K7 s. 1187]]</p>
${kl10aViz('blok','Muscle relaxant response: twitch–time curve and TOF','The curves are schematic; 2 mg/kg and +5–10 min are from the book. The time axis is not to scale; the TOF bars are only a diagram, and the book does not describe TOF fade. [[K7 s. 1187–1188]]')}
<p>The patient may present for thymectomy, for another operation unrelated to the disease, or for an obstetric procedure; before the procedure, treatment of the disease is optimised. [[K7 s. 1186]] Muscle strength progressively declines in a patient awaiting thymectomy, whereas in a patient presenting for other elective surgery the disease may be well controlled or in remission. [[K7 s. 1187]]</p>
${kl10aListe([
['Respiratory and oropharyngeal muscles','A patient with weakness of the respiratory and oropharyngeal muscles should receive intravenous immunoglobulin or plasmapheresis before surgery. [[K7 s. 1186]] If strength returns to normal, the frequency of postoperative respiratory complications is expected to approach that of patients without myasthenia undergoing the same procedure. [[K7 s. 1186–1187]]'],
['Aspiration and premedication','In bulbar or respiratory muscle involvement, the risk of aspiration and pneumonia is increased. [[K7 s. 1187]] Premedication with an H₂ blocker or proton pump inhibitor and attention to pulmonary hygiene may reduce the risk. [[K7 s. 1187]] Because patients are often sensitive to the respiratory depressant effects of opioids and benzodiazepines, these drugs may be avoided or used very carefully in premedication. [[K7 s. 1187]]'],
['Ongoing treatment','Anticholinesterase, immunosuppressant and steroid treatments may need to be adjusted in the perioperative period. [[K7 s. 1187]] Especially in advanced generalised disease, stopping the anticholinesterase may reduce strength markedly. [[K7 s. 1187]]'],
['General anaesthesia','Standard anaesthetics other than blockers can be used, but even moderate doses of propofol or opioids may cause marked respiratory depression. [[K7 s. 1187]] General anaesthesia based on a volatile agent is commonly used, and many clinicians leave out the neuromuscular blocker altogether. [[K7 s. 1187]]']
])}
<p><a href="#/dersler/farmakoloji/12a">Neuromuscular junction and block monitoring</a></p></section>
<section class="wrap blk ders-sec" id="kl10a-derlenme"><h2>Ventilation plan, restarting medication and pregnancy</h2>
<p class="intro">To predict the need for ventilation after thymectomy, disease duration and drug dose are as important as preoperative muscle strength measurements. [[K7 s. 1188]]</p>
${kl10aViz('derlenme','Thymectomy thresholds, pregnancy and neonatal timeline','The indicator thresholds are from the book (the needle shows the −20 cmH₂O example); the weakness curve is schematic. [[K7 s. 1188]]')}
${kl10aViz('timus','Anatomy of the anterior mediastinum and thymus (thymectomy field)')}
<h3>Findings that predict the need for ventilation after thymectomy</h3>
${kl10aListe([
['History','Disease duration longer than 6 years and coexisting lung disease are both predictors. [[K7 s. 1188]]'],
['Inspiratory strength','The example given in the book is −20 cmH₂O, that is, the peak inspiratory pressure is not as negative as −25 cmH₂O. [[K7 s. 1188]]'],
['Vital capacity','The book gives a vital capacity of less than 4 mL/kg as a predictor of the need for ventilation after thymectomy. [[K7 s. 1188]]'],
['Drug load','A daily pyridostigmine dose above 750 mg is associated with the need for ventilation. [[K7 s. 1188]]']
])}
<p>The anticholinesterase is given without delay when oral intake restarts; if necessary, 1/30 of the oral dose can be used parenterally. [[K7 s. 1187]] After surgery the dose requirement may change, vagal reflexes may increase, and hyperperistalsis may endanger a bowel anastomosis. [[K7 s. 1187]] Suppression of plasma cholinesterase may also theoretically prolong the effect of ester-type local anaesthetics and suxamethonium. [[K7 s. 1187]]</p>
<p class="note plain"><b>Atlas note.</b> The book gives the vital capacity threshold as 4 mL/kg; this value is even below the normal tidal volume. In the Leventhal criteria on which these predictors are based, the threshold is vital capacity &lt; 2.9 L.</p></section>
<section class="wrap blk ders-sec" id="kl10a-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement independently.</p>
<div data-viz="mtf" data-q="kl10a-1"></div><div data-viz="mtf" data-q="kl10a-2"></div><div data-viz="mtf" data-q="kl10a-3"></div></section>
<section class="wrap blk ders-sec" id="kl10a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Preoperative interview before thymectomy</h3><p>How would you assess the strength of the swallowing and respiratory muscles in a patient scheduled for thymectomy for myasthenia gravis? How do your findings change drug choice and the extubation plan?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I ask about the recent course of the disease, the muscle groups involved, current treatment and lung disease, and if there is bulbar involvement I note the risk of aspiration and pneumonia. [[K7 s. 1187]]</li>
<li>If there is weakness of the respiratory and oropharyngeal muscles, I aim to improve the patient’s muscle strength with intravenous immunoglobulin or plasmapheresis before the procedure. [[K7 s. 1186]]</li>
<li>I consider opioid and benzodiazepine premedication carefully, and weigh the possibility of intubation and surgery without a blocker under volatile anaesthesia. [[K7 s. 1187]]</li>
<li>If necessary I give a short-acting non-depolarising blocker in a small dose and monitor closely with a nerve stimulator. [[K7 s. 1188]]</li>
<li>Before extubation I assess ventilation, and consider together the disease duration, lung disease, inspiratory pressure, vital capacity and pyridostigmine dose. [[K7 s. 1188]]</li>
<li>As soon as oral intake starts I restart the anticholinesterase and watch for changes in dose requirement and vagal effects. [[K7 s. 1187]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Write suxamethonium on one branch and a non-depolarising blocker on the other. For each branch, explain the expected response and which function you will check before extubation.</div>
<h3>Possible follow-up questions</h3><ul><li>How do the need for a feeding tube and intubation change the MGFA class?</li><li>Which crisis would you suspect if weakness is accompanied by miosis and bradycardia?</li><li>What happens if the epidural motor block extends too high, and what would you monitor for in the neonate after delivery?</li></ul></section>
<section class="wrap blk ders-sec" id="kl10a-ozet"><h2>Summary</h2><ul class="ozet">
<li>A reduction in the number and function of postsynaptic receptors is accompanied by complement-mediated end-plate damage. [[K7 s. 1180]]</li>
<li>Fluctuating eye signs are common; impairment of voice, swallowing and secretion clearance suggests bulbar involvement. [[K7 s. 1182]]</li>
<li>Anticholinesterase excess can reduce muscle strength and lead to cholinergic crisis with muscarinic signs. [[K7 s. 1185]]</li>
<li>Volatile anaesthesia may be sufficient for relaxation; even small doses of non-depolarising agents may cause marked paralysis. [[K7 s. 1187–1188]]</li>
<li>The ventilation plan after thymectomy is shaped by the clinical history, inspiratory strength, vital capacity and the daily pyridostigmine dose. [[K7 s. 1188]]</li>
<li>After delivery, both increasing weakness in the mother and transient myasthenia in the baby matter for respiratory support. [[K7 s. 1188]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="10a"></div><nav class="ders-gec"><a href="#/dersler/klinik/09c">← Psychiatric disorders, neuroleptic malignant syndrome, substance use and ECT</a><a href="#/dersler/klinik/10b">Next: Paraneoplastic neuromuscular syndromes, muscular dystrophies, myotonias and periodic paralysis →</a></nav></section>`
};
