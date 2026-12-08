/* Fizyoloji Bölüm 85 · Yaşlanma fizyolojisi (K1 İngilizce baskı s. 422–426).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz85-1'] = {
  no: 1, kok: 'Consider the following statements about age-related changes in the respiratory and cardiovascular systems.', kagit: 'Paper A · physiology, Chapter 85', kaynak: '[[K1 s. 422–424]]',
  onermeler: [
    { t: 'In ageing, loss of alveolar elastic fibres increases lung compliance, but chest wall stiffening reduces total respiratory compliance.', d: true, n: 'True. Calcification of the costal cartilages lowers chest wall compliance and kyphosis impairs respiratory mechanics; RV, FRC and especially closing capacity (CC) increase. [[K1 s. 422–423]]' },
    { t: 'In the supine position, closing capacity (CC) exceeds FRC at about 45 years of age.', d: true, n: 'True. Closure of small airways in expiration is the main cause of V̇/Q̇ mismatch and hypoxaemia in the elderly. [[K1 s. 422–423]]' },
    { t: 'In the elderly, resting heart rate falls markedly while maximum heart rate during exercise is preserved.', d: false, n: 'False. The opposite is true: because the β-adrenergic response is reduced, maximum heart rate during exercise falls, whereas resting heart rate is unchanged. [[K1 s. 424]]' },
    { t: 'In arteries that stiffen with age, the reflected pressure wave returns to the heart in late systole and further increases left ventricular afterload.', d: true, n: 'True. Developing LV hypertrophy impairs diastolic relaxation and makes filling dependent on atrial contraction; therefore AF readily causes left ventricular failure. [[K1 s. 424]]' },
    { t: 'In the elderly, venous compliance is increased, which provides strong buffering against mild hypovolaemia.', d: false, n: 'False. Veins stiffen with age and their compliance falls; because the ability to buffer right ventricular preload is weakened, hypotension develops easily in mild hypovolaemia. [[K1 s. 424]]' },
  ],
};
VERI.sorular['fiz85-2'] = {
  no: 2, kok: 'Consider the following statements about the effects of ageing on the CNS, kidneys, liver, musculoskeletal system and thermoregulation.', kagit: 'Paper A · physiology, Chapter 85', kaynak: '[[K1 s. 424–425]]',
  onermeler: [
    { t: 'Loss of glomeruli and the fall in renal plasma flow generally begin after 65 years of age.', d: false, n: 'False. Progressive loss of glomeruli and reduction in RPF begin at age 30 and lower creatinine clearance. [[K1 s. 424–425]]' },
    { t: 'In the elderly, cerebral blood flow falls by 10–20% because cerebral metabolic O₂ requirement is reduced.', d: true, n: 'True. Brain weight falls with cell loss; cognitive impairment is seen in 20% of patients over 80 years of age and visual impairment in about one third of the elderly. [[K1 s. 424]]' },
    { t: 'By 80 years of age, about 6 kg of muscle mass is lost through sarcopenia.', d: true, n: 'True. A reduction in sarcoplasmic Ca²⁺ due to motor neuron loss is thought to play a role in this. [[K1 s. 425]]' },
    { t: 'In the elderly, a larger-calibre spinal needle may be needed because of calcified ligaments, but post-dural puncture headache is much less common.', d: true, n: 'True. Arthritis and bone deformities can also make positioning and regional anaesthesia difficult. [[K1 s. 425]]' },
    { t: 'In the elderly, the sweating response is enhanced, so the risk of hyperthermia is lower than in young people.', d: false, n: 'False. Older people are prone to both hypothermia (BMR −1%/year, reduced vasoconstriction) and hyperthermia (impaired sweating). [[K1 s. 425]]' },
  ],
};
VERI.sorular['fiz85-3'] = {
  no: 3, kok: 'Consider the following statements about anaesthetic pharmacology in elderly patients.', kagit: 'Paper A · physiology, Chapter 85', kaynak: '[[K1 s. 425–426]]',
  onermeler: [
    { t: 'In the elderly, the efficacy of ephedrine is reduced because the β-adrenergic response is diminished, whereas the pure α-agonist phenylephrine is as effective as in young people.', d: true, n: 'True. [[K1 s. 426]]' },
    { t: 'Because the arm–brain circulation time is prolonged in the elderly, IV induction agents should be given in high doses and rapidly.', d: false, n: 'False. Because a small volume of distribution and low plasma protein raise the free drug level, the dose should be reduced; because of the prolonged arm–brain circulation time, it should be given slowly to avoid overdose and hypotension. [[K1 s. 425–426]]' },
    { t: 'The MAC of inhalational anaesthetics falls by up to 30% in the elderly.', d: true, n: 'True. On the other hand, reduced alveolar diffusion and increased V̇/Q̇ mismatch may prolong inhalational induction. [[K1 s. 426]]' },
    { t: 'The duration of action of atracurium is markedly prolonged in the elderly because hepatic and renal clearance are reduced.', d: false, n: 'False. Atracurium is broken down by plasma esterases and Hofmann elimination independently of organ function, so its duration of action is unchanged (whereas the effect of aminosteroids may be prolonged). [[K1 s. 426]]' },
    { t: 'Because of reduced cardiac output, the time to reach intubating conditions with non-depolarising muscle relaxants is prolonged, but the dose is unchanged.', d: true, n: 'True. The fall in plasma cholinesterase prolongs the action of mivacurium and suxamethonium, although the change is clinically insignificant for suxamethonium. [[K1 s. 426]]' },
  ],
};

const D85_NAV = [
  ['d85-solunum', 'Reserve and respiration'], ['d85-kardiyo', 'Cardiovascular'], ['d85-cns-renal', 'CNS, kidney, liver'],
  ['d85-kas-isi', 'Muscle, skin and heat'], ['d85-kuram', 'Theories of ageing'], ['d85-farm', 'Anaesthetic pharmacology'],
  ['d85-p1', 'Part I'], ['d85-p2', 'Part II'], ['d85-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/85'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 10 · Chapter 85', baslik: 'Physiology of ageing',
  lede: 'In ageing, functional age and organ reserve matter more than chronological age. Closing capacity exceeding FRC, stiffening vessels, a diminishing β-response, falling MAC and prolonged circulation time make anaesthesia high risk in the elderly. [[K1 s. 422–426]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D85_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d85-solunum">
  <h2>Organ reserve and the respiratory system</h2>
  <p class="intro">Physiological reserve in every organ begins to decline in early adulthood; in the respiratory system the chest wall stiffens while loss of alveolar elastic fibres raises closing capacity. [[K1 s. 422–423]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Lung volumes and closing capacity with age</h3></div>
    <div data-viz="f85_solunum"></div>
    <p class="viz-cap" aria-live="polite"><b>Lung volumes (20–80 years).</b> With loss of elastic fibres, RV, FRC and especially closing capacity (CC) increase; in the supine position CC exceeds FRC at about 45 years of age, causing V̇/Q̇ mismatch. Switch to the compliance view. [[K1 s. 422–423]]</p>
    <p class="viz-foot">Schematic curves; the supine CC>FRC crossover at 45 years and the fall in total respiratory compliance are from the book [[K1 s. 422–423]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Functional age, reserve and the airway</h3>
      <p>Ageing involves physical, psychological and social change; <b>functional age</b> matters more than chronological age. Loss of cells or declining function of the remaining cells exhausts organ reserve; the decline remains clinically silent until the remaining reserve is almost exhausted, and organ failure develops when function falls below the level that can sustain life or when the demand raised by disease cannot be met; chronic diseases and <b>polypharmacy</b> complicate acute processes and anaesthesia. [[K1 s. 422]]</p>
      <p><b>Edentulousness</b> makes mask ventilation difficult but makes intubation easier. Reduced upper airway tone leads to snoring/hypoxaemia at night and airway obstruction during recovery. [[K1 s. 422]]</p>
    </div>
    <div class="card"><h3>Thoracic cage, volumes and the A–a gradient</h3>
      <ul>
        <li><b>Chest wall:</b> calcification of the costal cartilages lowers chest wall compliance, <b>kyphosis</b> impairs mechanics, and atrophy of the diaphragm and intercostal muscles predisposes to respiratory muscle fatigue. [[K1 s. 422]]</li>
        <li><b>Loss of elastic fibres:</b> <b>CC increases</b> (at 45 years supine CC &gt; FRC → V̇/Q̇ mismatch); although lung compliance rises, <b>total respiratory compliance falls</b>. Increased RV and FRC enlarge the antero-posterior diameter of the chest and flatten the hemidiaphragms, increasing the inspiratory energy cost. [[K1 s. 422–423]]</li>
        <li><b>The A–a O₂ gradient increases:</b> in addition to the rise in CC, <b>diffusing capacity falls</b> because of reduced alveolar surface area and a thickened membrane, and <b>HPV</b> weakens. [[K1 s. 423–424]]</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d85-kardiyo">
  <h2>Cardiovascular system</h2>
  <p class="intro">Stiffening of arteries and veins, diastolic dysfunction and declining β-adrenergic sensitivity make the ageing heart vulnerable to both atrial fibrillation and mild hypovolaemia. [[K1 s. 424]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Stiff vessels, diastolic filling and loss of β-response</h3></div>
    <div data-viz="f85_kardiyo"></div>
    <p class="viz-cap" aria-live="polite"><b>Stiff aorta and systolic hypertension.</b> The aorta cannot distend, and the faster reflected pressure wave returns to the heart in late systole, increasing LV afterload. Switch to the other views. [[K1 s. 424]]</p>
    <p class="viz-foot">Schematic mechanisms; the annual ~1% fall in CO is from the book [[K1 s. 424]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Arterial, LV and venous stiffness</h3>
      <ul>
        <li><b>Arterial stiffness:</b> causes systolic hypertension; instead of after the dicrotic notch, the faster reflected pressure wave returns to the heart in <b>late systole</b>, further increasing LV load. [[K1 s. 424]]</li>
        <li><b>LV hypertrophy:</b> increased afterload thickens the LV and impairs <b>diastolic relaxation</b>. Because filling becomes dependent on <b>atrial contraction</b>, <b>atrial fibrillation (AF)</b> readily leads to LV failure. [[K1 s. 424]]</li>
        <li><b>Venous stiffness:</b> buffering by the venous reservoir is impaired → <b>hypotension</b> develops easily in mild hypovolaemia. [[K1 s. 424]]</li>
      </ul>
    </div>
    <div class="card"><h3>β-response, output, conduction and valves</h3>
      <ul>
        <li><b>Reduced β-adrenergic response:</b> maximum HR falls in exercise (<b>resting HR is unchanged</b>); because the baroreceptor heart rate response is weakened, <b>postural hypotension</b> is common. [[K1 s. 424]]</li>
        <li><b>Cardiac output:</b> falls by <b>about 1% per year</b> with the reduced β-response and myocyte function. [[K1 s. 424]]</li>
        <li><b>Conduction and valves:</b> <b>AF</b> and ectopic beats, thought to be due to fibrosis of the atrium/SA node and loss of pacemaker cells, become more frequent; aortic valve calcification progresses to aortic sclerosis and <b>aortic stenosis</b>. [[K1 s. 424]]</li>
      </ul>
    </div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book mentions ventricular ectopic beats in the same sentence as supraventricular arrhythmias [[K1 s. 424]]; ventricular ectopics are common in the elderly but, because they are of ventricular origin, they are not counted as a supraventricular arrhythmia.</div>
</section>

<section class="wrap blk ders-sec" id="d85-cns-renal">
  <h2>CNS, kidney, liver and endocrine system</h2>
  <p class="intro">With age, cell loss and reduced organ blood flow impair cognition and glucose homeostasis and reduce glomerular filtration and drug clearance. [[K1 s. 424–425]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Effects of ageing on four systems</h3></div>
    <div data-viz="f85_organlar"></div>
    <p class="viz-cap" aria-live="polite"><b>1/4 · Central nervous system.</b> With cell loss, brain weight and CMRO₂ fall (CBF −10–20%); hearing loss is very common, visual impairment affects ~1/3, and cognitive impairment affects 20% of those over 80 years of age. Move on to the next step. [[K1 s. 424]]</p>
    <p class="viz-foot">Values are from the book: CBF −10–20%, visual impairment in 1/3, cognitive impairment in 20% of those aged >80 years, GFR ↓ from 30 years of age [[K1 s. 424–425]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>CNS and kidney</h3>
      <ul>
        <li><b>CNS:</b> widespread neuronal loss reduces brain weight (atrophy on CT); the remaining neurons compensate with longer dendrites and connections. Dopaminergic loss leads to <b>Parkinson's disease</b>; the book mentions cholinergic loss in the hypothalamus in dementia. With reduced CMRO₂, <b>CBF falls by 10–20%</b>; hearing loss is very common, visual impairment affects <b>~1/3</b>, and cognitive impairment affects <b>20%</b> of those aged &gt;80 years. [[K1 s. 424]]</li>
        <li><b>Kidney:</b> <b>from 30 years of age</b>, loss of glomeruli and reduced RPF lower GFR and creatinine clearance; in elderly men, <b>obstructive nephropathy</b> due to prostatism is common. [[K1 s. 424–425]]</li>
      </ul>
    </div>
    <div class="card"><h3>Liver and endocrine system</h3>
      <ul>
        <li><b>Liver:</b> a shrinking liver and decreasing hepatic blood flow lower drug clearance. Synthesis of <b>albumin</b> and <b>plasma cholinesterase</b> falls. [[K1 s. 425]]</li>
        <li><b>Endocrine:</b> with increasing peripheral insulin resistance and an inadequate insulin response to hyperglycaemia, <b>diabetes mellitus</b> is common in the elderly. [[K1 s. 425]]</li>
      </ul>
    </div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The cholinergic neuron loss classically associated with Alzheimer's dementia is not in the hypothalamus but in the nucleus basalis of Meynert in the basal forebrain. [[K1 s. 424]]</div>
</section>

<section class="wrap blk ders-sec" id="d85-kas-isi">
  <h2>Musculoskeletal system, skin, thermoregulation and compartments</h2>
  <p class="intro">Thin skin, sarcopenia, a falling metabolic rate and an increased body fat proportion affect every detail in the elderly, from venous access to positioning, from heat conservation to drug distribution. [[K1 s. 425]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Sarcopenia, thermoregulation and body compartments</h3></div>
    <div data-viz="f85_kasisi"></div>
    <p class="viz-cap" aria-live="polite"><b>Musculoskeletal system and skin.</b> Thin skin and fragile veins make venous access difficult; 6 kg of muscle is lost by 80 years of age (sarcopenia); calcified ligaments make regional anaesthesia harder, but PDPH is much less common. Switch to the heat view. [[K1 s. 425]]</p>
    <p class="viz-foot">6 kg (80 years) and the 1% annual fall in BMR are from the book [[K1 s. 425]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Locomotor system and skin</h3>
      <ul>
        <li>Reduced subcutaneous tissue, thin skin and fragile veins make venous access difficult; infusions (especially those given under pressure) may <b>extravasate</b>; <b>pressure sores</b> are common (careful positioning and support are needed). [[K1 s. 425]]</li>
        <li><b>Sarcopenia:</b> <b>6 kg of muscle</b> is lost by 80 years of age; it is thought to be related to reduced sarcoplasmic Ca²⁺ due to motor neuron loss. [[K1 s. 425]]</li>
        <li>Arthritis and bone deformities make positioning difficult; a larger-calibre spinal needle may be needed because of calcified ligaments, but <b>post-dural puncture headache</b> is much less common in the elderly. [[K1 s. 425]]</li>
      </ul>
    </div>
    <div class="card"><h3>Thermoregulation and body compartments</h3>
      <ul>
        <li><b>Hypothermia and hyperthermia:</b> <b>BMR falls by 1% per year</b> and the vasoconstrictor response to cold weakens. Because the elderly lack the muscle mass to shiver effectively or the cardiopulmonary reserve to meet the O₂ load of shivering, preventing perioperative hypothermia is critical; impaired sweating creates a risk of <b>hyperthermia</b>. [[K1 s. 425]]</li>
        <li><b>Compartments:</b> reduced blood volume and increased body fat proportion alter the volume of distribution; low plasma protein raises the <b>free drug fraction</b>. [[K1 s. 425]]</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d85-kuram">
  <h2>Causes of ageing: three main theories</h2>
  <p class="intro">Ageing is thought to result either from cellular damage accumulated over a lifetime or from genetically programmed processes. [[K1 s. 425]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Telomere, free radical and somatic mutation theories</h3></div>
    <div data-viz="f85_kuram"></div>
    <p class="viz-cap" aria-live="polite"><b>Telomere theory.</b> The non-coding telomeres at the ends of chromosomes shorten with every division; when the protective end is used up, genetic material is damaged and the cell undergoes apoptosis. Select the other theories. [[K1 s. 425]]</p>
    <p class="viz-foot">The three theories are at the level of the book's summary [[K1 s. 425]].</p>
  </div>
  <div class="cols cols-3" style="margin-top:16px">
    <div class="card"><h3>Telomere theory</h3><p>The non-coding telomeres at the ends of chromosomes protect the coding DNA. When telomeres wear away with age and genetic information is damaged, cells undergo apoptosis. [[K1 s. 425]]</p></div>
    <div class="card"><h3>Free radical theory</h3><p>Reactive oxygen species (ROS) formed in normal metabolism cause oxidative stress and lead to cellular ageing. [[K1 s. 425]]</p></div>
    <div class="card"><h3>Somatic mutation theory</h3><p>Random mutations arising during cell divisions produce inefficient cells; their accumulation leads to progressive organ dysfunction. [[K1 s. 425]]</p></div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book states that DNA polymerase cuts off and discards three base pairs at the end with each replication [[K1 s. 425]]; in reality, telomere shortening occurs not through the loss of exactly three base pairs per replication but through the incomplete copying of chromosome ends and end processing.</div>
</section>

<section class="wrap blk ders-sec" id="d85-farm">
  <h2>Clinical importance: anaesthetic pharmacology in the elderly</h2>
  <p class="intro">Reduced volume of distribution, low plasma protein, prolonged arm–brain circulation time and falling clearance directly change drug doses and rates of administration in the elderly. [[K1 s. 426]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Induction, vasopressors, MAC and muscle relaxants in the elderly</h3></div>
    <div data-viz="f85_farm"></div>
    <p class="viz-cap" aria-live="polite"><b>IV induction and vasopressors.</b> The induction dose is reduced because of the high free drug level and it is given slowly because of the prolonged arm–brain circulation time; phenylephrine remains effective while the effect of ephedrine is reduced. Switch to the other groups. [[K1 s. 426]]</p>
    <p class="viz-foot">MAC down by up to 30% and the agent-specific changes are from the book [[K1 s. 426]].</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Drug group</th><th>Change in the elderly and clinical practice</th></tr></thead>
    <tbody>
      <tr><td><b>General pharmacokinetics</b></td><td>With a low Vd, <b>peak plasma concentration increases</b>. Increased retention of lipophilic drugs in fat and low hepatic/renal clearance <b>prolong the terminal half-life</b> (<b>benzodiazepines</b> given at induction may carry over into the postoperative period). [[K1 s. 426]]</td></tr>
      <tr><td><b>Vasopressors</b></td><td>Because of the reduced β-response, mixed α/β-agonists (<b>ephedrine</b>) are less effective; pure α-agonists (<b>phenylephrine</b>) are as effective as in young people. [[K1 s. 426]]</td></tr>
      <tr><td><b>IV induction agents</b></td><td>Because of the high free concentration, the <b>dose is reduced</b>; because low CO prolongs the arm–brain circulation time, they are <b>injected slowly</b> to prevent overdose and hypotension. [[K1 s. 426]]</td></tr>
      <tr><td><b>Inhalational agents</b></td><td><b>MAC falls by up to 30%</b>; reduced alveolar diffusion and increased V̇/Q̇ mismatch may prolong inhalational induction. [[K1 s. 426]]</td></tr>
      <tr><td><b>Neuromuscular blockers</b></td><td>For non-depolarising agents, the <b>dose is unchanged</b>; because of low CO, intubating conditions take longer to develop. The duration of <b>atracurium</b> (plasma esterase + Hofmann) is constant; low plasma cholinesterase prolongs the action of <b>mivacurium and suxamethonium</b> (clinically insignificant for suxamethonium). Reduced hepatic and renal clearance may prolong the action of <b>aminosteroids</b>. [[K1 s. 426]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="d85-p1">
  <h2>In Part I</h2>
  <p class="intro">What is asked in MTFs: functional age and organ reserve, edentulousness, CC > FRC (45 years supine), lung vs total respiratory compliance, arterial stiffness and the late systolic wave, LVH/AF, venous stiffness, β-response (resting HR constant, max HR ↓), CO −1%/year, CBF −10–20%, GFR ↓ from 30 years of age, sarcopenia (6 kg), BMR −1%/year, telomere/ROS/somatic mutation, and pharmacology (ephedrine vs phenylephrine, MAC −30%, atracurium vs aminosteroids). The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz85-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz85-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz85-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d85-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"An 82-year-old patient is to undergo surgery for a hip fracture. How have the respiratory and cardiovascular systems changed? How does this physiology affect your choice of induction and anaesthesia?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer framework</h3>
  <ol class="iskelet">
    <li><b>Overview.</b> Functional, not chronological, age; reduced organ reserve, comorbidities and polypharmacy. [[K1 s. 422]]</li>
    <li><b>Respiratory.</b> Edentulousness and upper airway collapse; stiff chest wall, kyphosis, respiratory muscle atrophy; rise in CC with loss of elastic fibres (at 45 years supine CC &gt; FRC), increases in RV, FRC and the A–a gradient (diffusion ↓, HPV ↓). [[K1 s. 422–424]]</li>
    <li><b>Cardiovascular.</b> Stiff arteries (systolic HT, late systolic reflection) → LVH and diastolic dysfunction (sensitive to AF); stiff veins (hypotension in hypovolaemia); β-response ↓ (max HR ↓, postural hypotension), CO −1%/year, aortic stenosis. [[K1 s. 424]]</li>
    <li><b>Other systems.</b> CBF −10–20%, cognitive impairment in 20% of those aged &gt;80 years; GFR ↓ from 30 years of age; hepatic clearance and albumin/cholinesterase ↓; sarcopenia (6 kg), calcified ligaments (but PDPH uncommon); BMR −1%/year → perioperative hypothermia must be prevented. [[K1 s. 424–425]]</li>
    <li><b>Pharmacology.</b> IV induction dose ↓ and slow injection because of the prolonged arm–brain circulation time; phenylephrine remains effective, ephedrine becomes less effective; MAC ↓ by up to 30%; non-depolarising agents have an unchanged dose but a slower onset. Atracurium has an unchanged duration of action, whereas aminosteroids and mivacurium may act for longer. [[K1 s. 426]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a graph with age 20–80 years on the horizontal axis and lung volume (0–6 L) on the vertical axis: TLC constant, RV and FRC rising slightly, while CC rises steeply and crosses supine FRC at 45 years. Next to it, add notes on CO (−1%/year) and MAC (−30%), which fall with age. [[K1 s. 423–426]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does AF readily cause heart failure in the elderly? Why is ephedrine less effective than phenylephrine? What happens if you give the induction drug quickly in an elderly patient? What are the three theories of ageing? All the answers are above. [[K1 s. 424–426]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d85-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In ageing, functional age and organ reserve are the determinants; chronic diseases and polypharmacy increase anaesthetic risk. [[K1 s. 422]]</li>
    <li>With loss of alveolar elastic fibres, CC rises (at 45 years supine CC &gt; FRC), total respiratory compliance falls, and RV, FRC and the A–a O₂ gradient increase. [[K1 s. 422–424]]</li>
    <li>Arterial stiffness causes systolic HT, LVH and diastolic dysfunction (failure in AF); venous stiffness causes hypotension in hypovolaemia; CO falls by ~1% per year and the β-response diminishes. [[K1 s. 424]]</li>
    <li>CBF falls by 10–20% (cognitive impairment in 20% of those aged &gt;80 years); GFR falls from 30 years of age; liver blood flow, albumin and plasma cholinesterase are reduced. [[K1 s. 424–425]]</li>
    <li>Loss of 6 kg of muscle by age 80 (sarcopenia), thin skin, BMR −1%/year and impaired vasoconstriction/sweating create a risk of both hypothermia and hyperthermia; PDPH is very uncommon. [[K1 s. 425]]</li>
    <li>Ageing is explained by the telomere shortening, free radical (ROS) and somatic mutation theories. [[K1 s. 425]]</li>
    <li>The IV induction dose is lowered and given slowly; phenylephrine remains effective; MAC falls by up to 30%; the duration of action is unchanged for atracurium but may increase for aminosteroids and mivacurium. [[K1 s. 426]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="85"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/84">← Chapter 84 · Paediatric physiology</a>
    <a href="#/dersler/fizyoloji/86">Next: Chapter 86 · Physiology of obesity →</a>
  </nav>
</section>
`,
};
