VERI.sorular = VERI.sorular || {};
VERI.sorular['kl07b-1'] = {
  no: 1, kok: 'Ischaemia and metabolic protection', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1095–1098]]',
  onermeler: [
    {t:'Intracellular potassium increases in ischaemia.', d:false, n:'Intracellular potassium falls while sodium accumulates. [[K7 s. 1095]]'},
    {t:'Cooling can reduce metabolic demand even after electrical silence.', d:true, n:'Hypothermia suppresses basal metabolism as well as electrical activity. [[K7 s. 1097]]'},
    {t:'Vasoconstriction due to hypocapnia can worsen cerebral ischaemia.', d:true, n:'The target in ischaemia is normocapnia. [[K7 s. 1098]]'},
    {t:'Producing electrical silence with propofol abolishes the basal energy requirement.', d:false, n:'Although the cost of electrical activity is removed, the basal requirement persists. [[K7 s. 1097]]'},
    {t:'Marked loss of function in the penumbra indicates irreversible damage.', d:false, n:'Surviving tissue can recover completely if flow is restored quickly. [[K7 s. 1096]]'}
  ]
};
VERI.sorular['kl07b-2'] = {
  no: 2, kok: 'Electrophysiological recording under anaesthesia', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1099–1101]]',
  onermeler: [
    {t:'Nitrous oxide can increase both EEG frequency and amplitude.', d:true, n:'High-amplitude activation is seen with nitrous oxide. [[K7 s. 1099]]'},
    {t:'Visual evoked potentials are the responses least affected by anaesthetics.', d:false, n:'Visual responses are the most affected and brainstem auditory responses the least. [[K7 s. 1100]]'},
    {t:'Ketamine usually increases the amplitude of short-latency evoked responses.', d:true, n:'The typical effect of ketamine on short-latency signals is an increase in amplitude. [[K7 s. 1100]]'},
    {t:'Motor evoked potentials are preferred for assessing anterior spinal cord perfusion in aortic surgery.', d:true, n:'The motor response assesses the anterior spinal cord whereas the somatosensory response tests the posterior columns. [[K7 s. 1100]]'},
    {t:'Changing the inhalational agent concentration frequently makes evoked potentials easier to interpret.', d:false, n:'Frequent changes make interpretation almost impossible. [[K7 s. 1100–1101]]'}
  ]
};
VERI.sorular['kl07b-3'] = {
  no: 3, kok: 'Perfusion in carotid endarterectomy', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1101–1105]]',
  onermeler: [
    {t:'Back-bleeding from the distal carotid measures collateral flow quantitatively.', d:false, n:'Back-bleeding is a subjective sign of collateral circulation. [[K7 s. 1102]]'},
    {t:'In the awake patient, contralateral hand grip strength can be monitored during clamping.', d:true, n:'The contralateral hand is examined every 2–5 minutes and verbal contact with the patient is maintained. [[K7 s. 1102]]'},
    {t:'Manipulation of the carotid sinus can cause vagal bradycardia.', d:true, n:'Vagal stimulation from sinus manipulation can slow the heart rate. [[K7 s. 1104]]'},
    {t:'Hypotension can occur after clamp release in severe carotid stenosis.', d:true, n:'Hypotension following clamp removal is particularly common in advanced stenosis. [[K7 s. 1104]]'},
    {t:'In hyperperfusion syndrome, headache can precede hemiparesis.', d:true, n:'Headache can develop a few hours later, and hemiparesis in severe cases. [[K7 s. 1105]]'}
  ]
};

const KL07B_OKUMA = {
  hucre: [
    'When cerebral blood flow falls below 10 mL/100 g/min, cell function is impaired and the ion pumps cannot keep the cell alive. [[K7 s. 1095]] The fall in blood flow stresses the neurone in two ways: the supply of substrates for energy production falls, while metabolic products are cleared more slowly from the tissue. [[K7 s. 1095]]',
    'As ATP falls, the pumps that move calcium out of the cell and into intracellular stores become inadequate. [[K7 s. 1095–1096]] The rise in intracellular sodium and the release of glutamate also contribute to calcium accumulation in the cytoplasm. [[K7 s. 1095–1096]]',
    'Glutamate stimulates the NMDA receptor and allows more calcium to enter the cell. [[K7 s. 1096]] Blocking NMDA receptors may therefore protect the neurone. [[K7 s. 1096]] If the calcium elevation persists, lipases and proteases are activated and structural damage to the neurone progresses. [[K7 s. 1096]]',
    'When blood flow returns, oxygen-derived free radicals can cause additional damage. [[K7 s. 1096]] Inflammation and oedema can worsen the damage and lead the cell to apoptosis. [[K7 s. 1096]]'
  ],
  koruma: [
    'In focal ischaemia, the tissue around the severely damaged core can remain viable even though its function is markedly impaired. [[K7 s. 1096]] In this penumbra, flow is thought to be below 15 mL/100 g/min. [[K7 s. 1096]] This value describes how limited the blood supply to the tissue around the core is; it does not mean that function in that region is permanently lost. [[K7 s. 1096]]',
    'Global ischaemia can develop when the whole circulation stops or the brain is exposed to widespread hypoxia. [[K7 s. 1096]] Restoring effective circulation and arterial oxygenation is the first priority when the cause can be corrected. [[K7 s. 1096]]'
  ],
  koruma_res: [
    'The axial section shows the severely damaged infarct core, the surrounding salvageable penumbra and the thrombosed MCA in the Sylvian fissure. [[K7 s. 1096]]'
  ],
  enerji: [
    'Throughout the brain, hypothermia reduces the energy requirement of both basal functions and electrical activity. [[K7 s. 1097]] Even when the EEG is completely silent, cooling continues to reduce the metabolic requirement. [[K7 s. 1097]]',
    'Anaesthetics that produce electrical silence can eliminate the energy demand of electrical activity. [[K7 s. 1097]] An EEG suppressed by these agents does not show that the energy requirement of basal cellular processes has fallen. [[K7 s. 1097]]'
  ],
  eeg: [
    'Activation can be seen with light anaesthesia or surgical stimulation. [[K7 s. 1099]] High-frequency, low-voltage waves become dominant on the recording. [[K7 s. 1099]] In the diagram, note that more waves fit into the same time and that the distance between peaks and troughs is small. [[K7 s. 1099]]',
    'Deep anaesthesia or cerebral dysfunction can cause EEG depression. [[K7 s. 1099]] The waves slow and high-voltage activity becomes dominant. [[K7 s. 1099]] When the trace slows, larger waves alone are not an indicator of activation; read amplitude together with frequency. [[K7 s. 1099]]',
    'At high concentrations, isoflurane, desflurane and sevoflurane can produce a burst-suppression pattern on the EEG. [[K7 s. 1099]] In the diagram, find the suppression periods between the clusters of activity, then examine the same time window in the electrical silence option. [[K7 s. 1097–1099]]',
    'High doses of barbiturates, etomidate or propofol can suppress the EEG to the point of electrical silence. [[K7 s. 1100]]'
  ],
  yol: [
    'Somatosensory evoked potentials test the functional integrity of the posterior columns and the sensory cortex. [[K7 s. 1100]] They can be used in spinal tumour resection, spinal instrumentation, and carotid and aortic surgery. [[K7 s. 1100]]',
    'In aortic surgery, motor evoked potentials provide a better assessment of spinal cord perfusion. [[K7 s. 1100]] Motor responses primarily reflect anterior spinal cord function. [[K7 s. 1100]] Somatosensory responses can also be monitored during the same operation, but they reflect function in a different region of the spinal cord. [[K7 s. 1100]]',
    'Brainstem auditory evoked potentials can be used in posterior fossa surgery. [[K7 s. 1100]] The integrity of the eighth cranial nerve and of the auditory pathways above the pons is assessed. [[K7 s. 1100]] Of the responses monitored, brainstem auditory responses are the least sensitive to anaesthetics and visual responses the most sensitive. [[K7 s. 1100]]',
    'Visual evoked potentials can be used when large pituitary tumours are removed. [[K7 s. 1100]] The structures monitored are the optic nerve and the occipital cortex. [[K7 s. 1100]]'
  ],
  klemp: [
    'When sedation is kept to a minimum during regional anaesthesia, both global and focal neurological function can be monitored continuously. [[K7 s. 1102]] Keep talking to the patient to assess their level of consciousness and check the grip strength of the contralateral hand every 2–5 minutes. [[K7 s. 1102]]',
    'Under general anaesthesia, the EEG can be altered by both inhalational and intravenous agents. [[K7 s. 1104]] Even so, marked EEG changes appearing with clamping are easily recognised. [[K7 s. 1104]] An ischaemic change that becomes evident as soon as the clamp is applied is an opportunity for the surgeon to intervene; a shunt can allow blood to reach the same hemisphere during the repair. [[K7 s. 1104]]',
    'If cerebral saturation monitoring is used, compare the value after clamping with the patient’s own baseline. [[K7 s. 1104]] A 10–20% fall from baseline suggests placing a shunt. [[K7 s. 1104]] What matters here is how far the value has moved from the patient’s saturation before clamping. [[K7 s. 1104]]'
  ],
  klemp_res: [
    'The illustration shows an awake patient undergoing right carotid endarterectomy with the face uncovered. It shows the superficial cervical plexus block site, cerebral oximetry pads on the forehead, a squeeze ball in the contralateral left hand and invasive arterial pressure monitoring. [[K7 s. 1102–1105]]'
  ],
  zaman: [
    'Noticing left-sided weakness in recovery does not by itself show that it began during the operation. [[K7 s. 1101]] If there was weakness on the left side beforehand, the hemiparesis now observed may be an old finding. [[K7 s. 1101]] When the loss of strength is clearly new, the most likely mechanism is artery-to-artery embolism, and assessment must start immediately. [[K7 s. 1101–1105]]',
    'Restoring flow to the affected hemisphere when the stenosis is very advanced can lead to a different clinical picture. [[K7 s. 1105]] In this picture the warning symptom is usually a headache starting a few hours later, and hemiparesis occurs in severe cases. [[K7 s. 1105]]'
  ],
  karotis: [
    'In a patient with advanced stenosis, hyperperfusion syndrome can develop when blood flow to the same hemisphere is restored. [[K7 s. 1105]]',
    'In patients who develop hyperperfusion syndrome, the carotid stenosis is usually above 95%. [[K7 s. 1105]]',
    'The residual lumen in the affected carotid artery is typically narrower than 1 mm. [[K7 s. 1105]]'
  ]
};
function kl07bSekil(id, ad) {
  return `<div class="viz"><div class="viz-head"><b>${ad}</b></div><div data-viz="kl07b_${id}"><ul>${KL07B_OKUMA[id].map(t=>`<li>${t}</li>`).join('')}</ul></div><p class="viz-cap" aria-live="polite"></p></div>`;
}
const KL07B_NAV = [['hucre','Cellular damage'],['koruma','Protecting the penumbra'],['enerji','Metabolic protection'],['eeg','EEG'],['yol','Evoked potentials'],['klemp','Carotid clamp'],['vaka','Recovery room case'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/klinik/07b'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 7 · Lesson 07b',
  baslik:'Cerebral ischaemia, brain protection strategies and electrophysiological monitoring',
  lede:'How would you interpret EEG slowing when the carotid clamp is applied? In a patient who cannot grip with the contralateral hand in recovery, what would you want to find out first?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL07B_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl07b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl07b-hucre"><h2>What happens in the neurone when blood flow stops?</h2>
<p class="intro">The brain consumes a great deal of oxygen and depends almost entirely on aerobic glucose metabolism for energy production. [[K7 s. 1095]]</p>
${kl07bSekil('hucre','ATP, ion and Ca²⁺ balance in the neurone as flow falls')}
<p>Interruption of perfusion or glucose supply, or severe hypoxaemia, rapidly impairs brain function. [[K7 s. 1095]] A second consequence of low flow is that potentially toxic metabolites are not adequately cleared from the tissue. [[K7 s. 1095]] If oxygen tension, blood flow and glucose supply do not quickly recover, ATP stores are in most cases exhausted and irreversible neuronal damage begins. [[K7 s. 1095]]</p>
<ul><li><b>Anaerobic metabolism.</b> The lactate-to-pyruvate ratio rises, and intracellular potassium falls while sodium increases. [[K7 s. 1095]]</li>
<li><b>Membrane damage.</b> Rising free fatty acids and increased cyclo-oxygenase and lipoxygenase activity lead to the formation of prostaglandins and leukotrienes. [[K7 s. 1096]] Some of these are potent mediators of cell injury. [[K7 s. 1096]]</li>
<li><b>Repair.</b> Accumulating toxic metabolites impair both the ongoing functions of the cell and the mechanisms that repair damage. [[K7 s. 1096]] Free radical injury, which begins when blood returns to the tissue, can be added to the damage that developed while flow was interrupted. [[K7 s. 1096]]</li></ul>
<p><a href="#/dersler/fizyoloji/48">Physiology · Cerebral blood flow</a></p></section>
<section class="wrap blk ders-sec" id="kl07b-koruma"><h2>Which tissue can be salvaged?</h2>
<p class="intro">Ischaemia can be focal (partial) or global (complete), but in both the most effective approach is to prevent injury. [[K7 s. 1096–1097]]</p>
${kl07bSekil('koruma','Focal and global ischaemia: core, penumbra and flow thresholds')}
${kl07bSekil('koruma_res','Infarct core and penumbra in focal cerebral ischaemia')}
<div class="kl07b-kartlar"><div class="card"><h3>Focal ischaemia</h3><p>Embolic, haemorrhagic and atherosclerotic strokes, and blunt, penetrating or surgical trauma, belong to this group. [[K7 s. 1096]] An occluded vessel can sometimes be reopened and stented. [[K7 s. 1096]] If flow quickly returns to normal and further damage is limited, the penumbra can regain its function completely. [[K7 s. 1096]]</p></div>
<div class="card"><h3>Global ischaemia</h3><p>Cardiac arrest or planned circulatory arrest can cut off perfusion of the whole brain. [[K7 s. 1096]] Asphyxia, including severe respiratory failure, drowning and anaesthetic accidents, can leave the whole brain hypoxic. [[K7 s. 1096]]</p></div></div>
<p>If circulation, arterial oxygenation or the oxygen-carrying capacity of blood can be corrected, this opportunity should be used. [[K7 s. 1096]] When there is no possibility of opening the vessel or restoring oxygen delivery, the focus of treatment shifts to protecting the still-viable neurones from further injury. [[K7 s. 1096]] In both focal and global ischaemia, the common goals are to improve cerebral perfusion pressure (CPP), to reduce the energy required for basal functions and electrical activity and, where possible, to block mediators of injury. [[K7 s. 1096–1097]]</p>
<h3>What do we protect at the bedside?</h3>
<ul><li><b>Perfusion.</b> For adequate CPP, avoid arterial hypotension, raised venous pressure and increased intracranial pressure. [[K7 s. 1098]]</li>
<li><b>Oxygen delivery.</b> Maintain the oxygen-carrying capacity of blood and keep arterial oxygen tension normal. [[K7 s. 1098]]</li>
<li><b>Glucose.</b> Because hyperglycaemia increases neurological injury after both focal and global ischaemia, keep blood glucose below 180 mg/dL. [[K7 s. 1098]]</li>
<li><b>Ventilation.</b> Maintain normocapnia. [[K7 s. 1098]] Cerebral vasoconstriction due to hypocapnia can worsen ischaemia. [[K7 s. 1098]] Hypercapnia, on the other hand, in focal ischaemia can divert blood from the ischaemic area to other regions (steal phenomenon) or worsen intracellular acidosis. [[K7 s. 1098]]</li></ul>
<p>According to the book, these general care measures are the interventions most likely to improve patient outcome in neuroanaesthesia. [[K7 s. 1098]]</p></section>
<section class="wrap blk ders-sec" id="kl07b-enerji"><h2>How do hypothermia and anaesthetic suppression differ?</h2>
<p class="intro">Which energy expenditure persists once the EEG is silent is the key difference between cooling and the effect of anaesthetics. [[K7 s. 1097]]</p>
${kl07bSekil('enerji','Electrical and basal energy requirement')}
<ul><li><b>Cooling.</b> Hypothermia is a proposed method of protection for both focal and global ischaemia. [[K7 s. 1097]] Deep hypothermia is often used in complete circulatory arrest lasting up to an hour. [[K7 s. 1097]] Cooling also reduces free radicals and other mediators of ischaemic injury. [[K7 s. 1097]]</li>
<li><b>Electrical suppression.</b> Barbiturates, etomidate, propofol, isoflurane, desflurane and sevoflurane can produce burst suppression. [[K7 s. 1097]] The book lists the agents in this group that can produce complete silence, leaving out desflurane and sevoflurane. [[K7 s. 1097]] Except for barbiturates, the effect of these drugs varies between regions of the brain. [[K7 s. 1097]]</li>
<li><b>Possible protectants.</b> Ketamine may be protective by blocking the action of glutamate at the NMDA receptor, and xenon has also been proposed for this purpose. [[K7 s. 1096–1097]] Dexmedetomidine has been reported to be potentially protective in children at risk of neurotoxicity from general anaesthesia. [[K7 s. 1097]] Studies pointing to possible anaesthetic neurotoxicity, particularly in infants, make the protective role of volatile agents controversial. [[K7 s. 1097]]</li>
<li><b>Specific treatment.</b> Nimodipine is used to treat vasospasm associated with subarachnoid haemorrhage. [[K7 s. 1097]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl07b-eeg"><h2>Read EEG changes together with anaesthetic depth</h2>
<p class="intro">In carotid endarterectomy (CEA), the adequacy of cerebral perfusion can be monitored with the EEG, whereas processed EEG is mostly used to assess anaesthetic depth. [[K7 s. 1099]]</p>
${kl07bSekil('eeg','EEG pattern by agent and dose')}
<p class="viz-foot">The traces are schematic. Compare activation and depression with the awake trace in terms of wave frequency and amplitude; the dose scale below shows the EEG pattern at each dose. [[K7 s. 1099–1100]]</p>
<p>Most anaesthetics produce activation first at subanaesthetic doses and, as the dose increases, progressively more marked depression. [[K7 s. 1099]] Therefore, when a change is seen on the monitor, the surgical stimulus, the level of anaesthesia and cerebral perfusion must be assessed together. [[K7 s. 1098–1099]]</p>
<table class="kl07b-tablo"><caption>EEG findings by anaesthetic agent</caption><thead><tr><th scope="col">Agent</th><th scope="col">What changes on the recording?</th></tr></thead><tbody>
<tr><th scope="row">Isoflurane, desflurane, sevoflurane</th><td>Burst suppression can be seen at high doses (&gt;1.2–1.5 MAC). [[K7 s. 1099]]</td></tr>
<tr><th scope="row">Nitrous oxide</th><td>Both frequency and amplitude increase, producing a high-amplitude activation. [[K7 s. 1099]]</td></tr>
<tr><th scope="row">Benzodiazepines</th><td>They can produce both activation and depression on the EEG. [[K7 s. 1100]]</td></tr>
<tr><th scope="row">Barbiturates, etomidate, propofol</th><td>They follow a similar course, and among commonly used intravenous agents they are the ones that can produce burst suppression and electrical silence at high doses. [[K7 s. 1100]]</td></tr>
<tr><th scope="row">Opioids</th><td>The typical effect is EEG depression that deepens as the dose increases. [[K7 s. 1100]]</td></tr>
<tr><th scope="row">Ketamine</th><td>Rhythmic, high-amplitude theta activity is seen first, followed by very high-amplitude gamma and low-amplitude beta activity. [[K7 s. 1100]]</td></tr></tbody></table>
<table class="kl07b-tablo kl07b-iki"><caption>Factors that activate and depress the EEG [[K7 s. 1099]]</caption><thead><tr><th scope="col">Activation</th><th scope="col">Depression</th></tr></thead><tbody>
<tr><td>Inhalational agents (subanaesthetic)</td><td>Inhalational agents (1–2 MAC)</td></tr>
<tr><td>Barbiturates (small dose)</td><td>Barbiturates</td></tr>
<tr><td>Benzodiazepines (small dose)</td><td>Opioids</td></tr>
<tr><td>Etomidate (small dose)</td><td>Propofol, etomidate</td></tr>
<tr><td>Nitrous oxide, ketamine</td><td>Hypocapnia, marked hypercapnia</td></tr>
<tr><td>Mild hypercapnia</td><td>Hypothermia</td></tr>
<tr><td>Sensory stimulation, early hypoxia</td><td>Late hypoxia, ischaemia</td></tr></tbody></table>
<p><a href="#/dersler/fizyoloji/ek45">Physiology · EEG, evoked potentials and sleep</a></p></section>
<section class="wrap blk ders-sec" id="kl07b-yol"><h2>Which pathway does each evoked response follow?</h2>
<p class="intro">These recordings assess the functional integrity of the central nervous system; in neurosurgery, evoked potentials are used more often than the EEG. [[K7 s. 1098]]</p>
${kl07bSekil('yol','Evoked response pathway and the effect of volatile anaesthetic on the recording')}
<p>Interpretation of evoked potentials is more complex than that of the EEG. [[K7 s. 1100]] The time from the stimulus to the appearance of the response, that is the latency, gives clues about the origin of the response and its sensitivity to anaesthetics. [[K7 s. 1100]]</p>
<ul><li><b>Short latency.</b> The response arises from the stimulated nerve or the brainstem and is generally the response least affected by anaesthetics. [[K7 s. 1100]] Ketamine usually increases the amplitude of the short-latency signal. [[K7 s. 1100]]</li>
<li><b>Intermediate and long latency.</b> The responses originate predominantly in the cortex. [[K7 s. 1100]] Most agents alter long-latency responses even at subanaesthetic levels. [[K7 s. 1100]]</li>
<li><b>Modality.</b> Visual evoked responses are the most sensitive to anaesthesia and brainstem auditory evoked responses the least. [[K7 s. 1100]]</li></ul>
<p>At clinical doses, intravenous agents generally alter evoked responses less than volatile agents, but at high doses they too can reduce amplitude and prolong latency. [[K7 s. 1100]] Frequent changes in inhalational concentration make the recording almost impossible to interpret. [[K7 s. 1100–1101]] If they are going to use a volatile agent during this monitoring, the authors prefer to keep the concentration at ≤0.5 MAC and constant. [[K7 s. 1101]]</p></section>
<section class="wrap blk ders-sec" id="kl07b-klemp"><h2>Is the same hemisphere adequately perfused during carotid clamping?</h2>
<p class="intro">Recognising early, once the clamp is applied, that the hemisphere on the operated side is inadequately perfused gives the chance to correct the problem while surgery is still in progress. [[K7 s. 1102]]</p>
${kl07bSekil('klemp','Collateral flow through the circle of Willis and its assessment during clamping')}
${kl07bSekil('klemp_res','Awake carotid endarterectomy: regional block and neurological monitoring')}
<p class="viz-foot">Based on a diagram of the cerebral circulation. The indicators are schematic; the book gives no numerical relationship between stump pressure and EEG or saturation. [[K7 s. 1102–1104]]</p>
<h3>Establish a reference point before surgery</h3>
<p>Atherosclerosis is a systemic disease, and carotid stenosis is often accompanied by coronary or peripheral arterial disease. [[K7 s. 1101]] For cardiac assessment, the book relies on the algorithms of the American College of Cardiology and the American Heart Association, which are based on the patient’s risk factors. [[K7 s. 1101]] In the detailed neurological examination, record motor function in particular so that it can be established whether weakness detected in recovery is new. [[K7 s. 1101]]</p>
<div class="kl07b-kartlar"><div class="card"><h3>General anaesthesia</h3><p>This technique has been used in most patients in the USA. [[K7 s. 1101]] Many surgeons have preferred to have the airway controlled and the patient fully anaesthetised should ischaemia develop. [[K7 s. 1101]]</p></div>
<div class="card"><h3>Regional anaesthesia</h3><p>A superficial cervical plexus block is usually given. [[K7 s. 1102]] Some centres favour monitored anaesthesia care because it can keep the patient comfortable, provide a suitable surgical field and maintain haemodynamic stability. [[K7 s. 1102]] In the awake patient, aphasia, facial droop or hemiparesis can be observed directly, and this examination is the best clinical indicator of perfusion during clamping. [[K7 s. 1102]]</p></div></div>
<h3>Indirect findings and the shunt decision</h3>
<ul><li><b>Collateral circulation.</b> Back-bleeding from the distal end after clamping and arterial incision suggests collateral flow beyond the clamp, but it provides no quantitative measurement. [[K7 s. 1102]] Stump pressure provides an estimate of this perfusion. [[K7 s. 1102]]</li>
<li><b>Debated thresholds.</b> Some surgeons use a shunt regardless of pressure after a previous stroke, and in other patients if the stump pressure is below 25 mmHg. [[K7 s. 1102]] Many surgeons adopt a threshold of 50 mmHg, and the reliability of stump pressure in predicting the need for a selective shunt is debated. [[K7 s. 1102]] Outcome data have not shown which is superior: shunting all patients, never shunting, or selective shunting. [[K7 s. 1102–1103]]</li>
<li><b>Other recordings.</b> Jugular venous oxygen saturation and transcranial Doppler are also indirect methods used under general anaesthesia. [[K7 s. 1102]] Analysing the fine detail of the EEG requires intensive labour and technology, and this is rarely needed. [[K7 s. 1104]] Evoked potentials can also be used, and when there is neurophysiological evidence of ischaemia the surgeon can place a shunt to maintain perfusion of the same hemisphere throughout the repair. [[K7 s. 1104]]</li></ul>
<h3>Haemodynamics during clamping and recovery</h3>
<p>Haemodynamics often fluctuate during clamping and early recovery. [[K7 s. 1104]]</p>
<ul><li><b>Heart rate.</b> Surgical manipulation of the carotid sinus can cause bradycardia through vagal stimulation. [[K7 s. 1104]] Tachycardia, on the other hand, can develop from stress, pain or catecholamine release due to sinus manipulation. [[K7 s. 1104]]</li>
<li><b>Hypotension.</b> The vasodilator and negative inotropic effects of anaesthetics can lower blood pressure. [[K7 s. 1104]] Hypotension on clamp release is particularly common in advanced stenosis. [[K7 s. 1104]] As a possible explanation, the book discusses reduced production of renin, vasopressin and noradrenaline during protective autoregulation against reperfusion. [[K7 s. 1104]]</li>
<li><b>Hypertension.</b> Pre-existing hypertension can be aggravated by surgical stress and manipulation of the carotid body, with catecholamine release and sympathetic stimulation contributing. [[K7 s. 1104–1105]]</li></ul>
<p>Carotid surgery requires invasive arterial pressure monitoring and venous access suitable for vasoactive drug infusions. [[K7 s. 1105]]</p></section>
<section class="wrap blk ders-sec" id="kl07b-vaka"><h2>Case · Left-sided weakness after right carotid surgery</h2>
<div class="card"><p class="intro">In a 62-year-old man who has had a right carotid endarterectomy, contralateral weakness is noticed as soon as he reaches the recovery room. [[K7 s. 1101]]</p></div>
${kl07bSekil('karotis','Advanced carotid stenosis in which late hyperperfusion can be seen')}
<p><b>Distinguish the causes by time of onset.</b> In new weakness appearing immediately, the most likely cause is a stroke due to artery-to-artery embolism, and the book places more than 95% of similar patients in this group. [[K7 s. 1105]] Hyperperfusion syndrome, on the other hand, typically appears not in the first minutes in the recovery room but a few hours later with a headache, and hemiparesis develops in severe cases. [[K7 s. 1105]]</p>
${kl07bSekil('zaman','Embolism or hyperperfusion? Mechanism and time of onset')}
<ol><li>Compare with the preoperative motor examination and treat the new finding as an emergency. [[K7 s. 1101]] Perform a detailed neurological examination immediately and record cranial nerve involvement and the degree of contralateral weakness. [[K7 s. 1105]]</li>
<li>Treat haemodynamic changes without delay and make sure haemoglobin and oxygenation are adequate. [[K7 s. 1105]]</li>
<li>Inform the surgeon immediately. [[K7 s. 1105]] Carotid ultrasonography is often needed to assess whether there is a problem at the intimal suture line, and the artery may need to be re-explored in theatre. [[K7 s. 1105]]</li></ol></section>
<section class="wrap blk ders-sec" id="kl07b-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl07b-1"></div></div><div class="viz"><div data-viz="mtf" data-q="kl07b-2"></div></div><div class="viz"><div data-viz="mtf" data-q="kl07b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl07b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A 62-year-old patient who has had a right carotid endarterectomy has difficulty squeezing your hand with their left hand in recovery. [[K7 s. 1101]] What is your initial assessment, and what findings would you relay to the surgeon?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Review the findings of the previous motor examination. [[K7 s. 1101]] Grade the present loss of strength and the cranial nerve findings. [[K7 s. 1105]]</li>
<li>Consider artery-to-artery embolism first when onset is early, and think of hyperperfusion if a headache develops hours later. [[K7 s. 1105]]</li>
<li>While assessing haemodynamics, haemoglobin and oxygenation, inform the surgeon without delay. [[K7 s. 1105]]</li>
<li>Assess the intimal suture line on carotid ultrasonography and discuss the possibility of re-exploration. [[K7 s. 1105]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Taking the carotid clamp as the starting point, draw two branches, one for the awake patient and one for general anaesthesia. [[K7 s. 1102]] In one, describe speech and the contralateral hand examination; in the other, the pathway from EEG change to shunt assessment. [[K7 s. 1102–1104]]</div>
<div class="note plain"><b>Follow-up questions.</b> Why does stump pressure alone not settle the decision? [[K7 s. 1102–1103]] Against what reference do you compare cerebral saturation? [[K7 s. 1104]] How can blood pressure change when the clamp is released? [[K7 s. 1104]]</div></section>
<section class="wrap blk ders-sec" id="kl07b-ozet"><h2>Summary</h2><ul class="ozet">
<li>In the penumbra, even if loss of function is marked, the tissue can recover if flow is restored in time. [[K7 s. 1096]]</li>
<li>Hypothermia reduces both basal energy demand and the energy required for electrical activity; with anaesthetic-induced electrical silence the basal energy expenditure persists. [[K7 s. 1097]]</li>
<li>When interpreting a change in an evoked potential, consider the pathway monitored, the latency and whether the anaesthetic concentration has changed. [[K7 s. 1100–1101]]</li>
<li>With new weakness immediately after carotid surgery, neurological examination, securing circulation and oxygen delivery, and informing the surgeon must not be delayed. [[K7 s. 1105]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="07b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/07a">← Effects of inhalational and intravenous anaesthetics on cerebral physiology</a><a href="#/dersler/klinik/08a">Next: Intracranial hypertension, supratentorial masses and posterior fossa surgery →</a></nav></section>`
};
