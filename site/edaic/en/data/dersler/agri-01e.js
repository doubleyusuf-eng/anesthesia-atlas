VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01e-1'] = {
  no: 1, kok: 'Benefits and risks of nonopioid analgesics', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2030–2032]]',
  onermeler: [
    { t: 'Paracetamol has a marked anti-inflammatory effect.', d: false, n: 'It is an analgesic and antipyretic; its anti-inflammatory effect is not marked. [[K7 s. 2030]]' },
    { t: 'Food may delay the absorption of oral nonopioid analgesics.', d: true, n: 'Absorption is delayed while bioavailability is preserved. [[K7 s. 2031]]' },
    { t: 'The effect of aspirin on platelet aggregation is reversible.', d: false, n: 'The irreversible effect of aspirin lasts 1–2 weeks. [[K7 s. 2031]]' },
    { t: 'In a child with influenza, aspirin may trigger Reye syndrome.', d: true, n: 'The book advises avoiding aspirin in children with influenza or chickenpox. [[K7 s. 2031]]' },
    { t: 'Milnacipran is eliminated mainly by hepatic metabolism.', d: false, n: 'It is only slightly metabolised in the liver and passes largely unchanged into the urine. [[K7 s. 2032]]' },
  ],
};
VERI.sorular['ag01e-2'] = {
  no: 2, kok: 'Choice of adjuvant and monitoring of treatment', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2032–2036]]',
  onermeler: [
    { t: 'Abrupt discontinuation of intrathecal baclofen can lead to rhabdomyolysis.', d: true, n: 'Severe spasticity, rigidity, rhabdomyolysis and death have been reported with abrupt discontinuation. [[K7 s. 2033]]' },
    { t: 'The predictable absorption of carbamazepine makes blood level monitoring unnecessary.', d: false, n: 'Absorption is slow and variable, and blood levels are monitored to assess efficacy. [[K7 s. 2035]]' },
    { t: 'The analgesia provided by systemic lidocaine may last longer than its pharmacokinetics would predict.', d: true, n: 'The analgesia can last longer than the pharmacokinetics of the local anaesthetic would predict and may break the pain cycle. [[K7 s. 2035]]' },
    { t: 'Tinnitus appearing during a lidocaine infusion suggests toxicity.', d: true, n: 'The infusion is slowed down or stopped to prevent progression to a seizure. [[K7 s. 2035]]' },
    { t: 'In postherpetic neuralgia, the lidocaine patch is applied to an open skin lesion.', d: false, n: 'The application site should be dry, intact skin. [[K7 s. 2036]]' },
  ],
};
VERI.sorular['ag01e-3'] = {
  no: 3, kok: 'Route, duration and safety in opioid therapy', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2037–2041]]',
  onermeler: [
    { t: 'When the fentanyl patch is removed, transdermal absorption ends immediately.', d: false, n: 'Absorption of the fentanyl accumulated in the dermis continues for several hours. [[K7 s. 2041]]' },
    { t: 'In a patient who develops tolerance, constipation may persist.', d: true, n: 'Sedation and nausea may lessen, while constipation continues in many patients. [[K7 s. 2037]]' },
    { t: 'The position of a permanent spinal catheter is confirmed with contrast fluoroscopy.', d: true, n: 'Efficacy is tested with a temporary catheter, and the position of the permanent catheter is shown with contrast. [[K7 s. 2038]]' },
    { t: 'A granuloma developing at the tip of an intrathecal catheter can reduce analgesia.', d: true, n: 'An inflammatory mass forming at the tip can reduce the efficacy of the system. [[K7 s. 2039]]' },
    { t: 'During spinal opioid therapy, an epidural haematoma may present with a delay of several days.', d: true, n: 'Symptoms may appear immediately after placement or several days later. [[K7 s. 2040]]' },
  ],
};

const AG01E_NAV = [
  ['nonopioid', 'Paracetamol and NSAIDs'], ['noropati', 'Neuropathic pain'], ['spazm', 'Spasm and dystonia'],
  ['steroid', 'Corticosteroids'], ['lokal', 'Local anaesthetic and clonidine'], ['oral', 'Oral opioids'],
  ['spinal', 'Spinal therapy'], ['deri', 'Fentanyl patch'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

// Seçim, mekanizma, klinik karşılık ve şeklin kaynaklı okuma metni.
const AG01E_SEMA = {
  yolsec: [
    ['Pain has changed', 'Marked increase or new quality', 'Re-examine the diagnosis and disease course', 'A marked increase in pain or a marked change in its quality calls for reassessment of the adequacy of the diagnosis and the possibility of disease progression. [[K7 s. 2038]] In a patient with cancer, the contribution of additional treatments such as surgery, radiotherapy, chemotherapy, hormone therapy or neurolysis is also assessed. [[K7 s. 2038]]'],
    ['Oral route inadequate', 'Patient requests an extra dose for breakthrough pain', 'Patient-controlled analgesia', 'When there is an inadequate response to oral therapy, a parenteral infusion is an option. [[K7 s. 2038]] A portable patient-controlled system allows patients who need continuous analgesia to treat breakthrough pain themselves. [[K7 s. 2038]]'],
    ['Spinal route chosen', 'Analgesic response with a temporary catheter', 'Position check for the permanent system', 'A temporary catheter is used to test whether analgesia is effective before a permanent system is implanted. [[K7 s. 2038]] Demonstrating efficacy and verifying the correct anatomical position of the permanent catheter are two separate assessments. [[K7 s. 2038]]'],
    ['Pump effect has declined', 'Tolerance or granuloma at the tip', 'Identify the likely cause', 'In intrathecal opioid therapy, the most common problem is usually slowly developing tolerance. [[K7 s. 2040]] An inflammatory mass forming at the catheter tip can also reduce the efficacy of treatment and may therefore be a different explanation for the same clinical finding. [[K7 s. 2039]]'],
  ],
  plato: [
    ['25 µg/h', '12–40 h from onset to plateau', 'No mean level given', 'The book lists this patch rate but gives no numerical value for the mean plasma level. [[K7 s. 2041]]'],
    ['50 µg/h', '12–40 h from onset to plateau', 'Mean level 1 ng/mL', 'The mean plasma concentration reported for this patch rate is 1 ng/mL, and the drug delivery rate may vary between patients. [[K7 s. 2041]]'],
    ['75 µg/h', '12–40 h from onset to plateau', 'Mean level 1.5 ng/mL', 'With this patch, the mean plasma concentration reaches 1.5 ng/mL; because of the skin depot, absorption does not stop immediately even when the patch is removed. [[K7 s. 2041]]'],
    ['100 µg/h', '12–40 h from onset to plateau', 'Mean level 2 ng/mL', 'For the highest nominal rate, the book reports a mean of 2 ng/mL; the plasma concentration continues to rise after the patch is first applied. [[K7 s. 2041]]'],
  ],
  cox: [
    ['Paracetamol', 'Prostaglandin synthesis decreases', 'Analgesia and antipyresis', 'Paracetamol can be given orally or intravenously and suppresses prostaglandin synthesis. [[K7 s. 2030]] Pain and fever are reduced, but a marked anti-inflammatory effect is not expected. [[K7 s. 2030]]'],
    ['COX-1', 'Mucus and thromboxane A₂', 'Gastric and platelet effects', 'COX-1, found in many tissues, supports the production of protective mucus in the stomach and, in platelets, the synthesis of thromboxane A₂, which promotes aggregation. [[K7 s. 2030]]'],
    ['COX-2', 'Induced by inflammation', 'Balance between ulcer and thrombosis risks', 'With selective inhibitors such as celecoxib, the risk of peptic ulcer is lower, but the risk of thrombotic events, including myocardial infarction, is increased. [[K7 s. 2030–2031]] For this reason, rofecoxib was withdrawn from the US market. [[K7 s. 2031]]'],
  ],
  sinir: [
    ['Reuptake', 'Serotonin / noradrenaline', 'Analgesic effect', 'Suppression of the presynaptic reuptake of serotonin, noradrenaline or both contributes to both analgesia and the antidepressant effect. [[K7 s. 2031–2032]]'],
    ['Spontaneous discharge', 'Pathological neural activity', 'Anticonvulsant option', 'Anticonvulsants can suppress spontaneous nerve discharges, which are particularly important in trigeminal neuralgia and diabetic neuropathy. [[K7 s. 2034–2035]]'],
    ['Refractory pain', 'Agitation or psychosis', 'Neuroleptic option', 'In refractory neuropathic pain, neuroleptics are occasionally beneficial and may be considered, especially if marked agitation or psychotic features accompany it. [[K7 s. 2033]]'],
  ],
  kas: [
    ['Spasm', 'Central α₂ agonism', 'Tizanidine', 'Muscle spasm in multiple sclerosis, low back pain or spastic diplegia may respond to tizanidine. [[K7 s. 2033]] Cyclobenzaprine may also be helpful, but its exact mechanism of action is unknown. [[K7 s. 2033]]'],
    ['Spasticity', 'GABA-B receptor', 'Continuous intrathecal baclofen', 'Baclofen can be effective by continuous intrathecal infusion, particularly for spasm due to multiple sclerosis or spinal cord injury. [[K7 s. 2033]]'],
    ['Focal dystonia', 'Acetylcholine release at the motor terminal ↓', 'OnabotulinumtoxinA', 'The injected toxin blocks the release of acetylcholine at motor nerve terminals; this effect is not seen in sensory fibres. [[K7 s. 2042]] Studies support its use in focal dystonia and spasticity caused by involuntary contraction. [[K7 s. 2042]]'],
  ],
  steroid: [
    ['Glucocorticoid', 'High dose / prolonged use', 'Metabolic and tissue effects', 'Excessive glucocorticoid effect can cause hypertension, hyperglycaemia and a Cushingoid appearance. [[K7 s. 2034]] In a patient with diabetes, blood glucose may rise after an injection. [[K7 s. 2034]]'],
    ['Mineralocorticoid', 'Sodium retention', 'Risk of heart failure', 'Excessive mineralocorticoid effect causes sodium retention and hypokalaemia and may precipitate congestive heart failure. [[K7 s. 2034]]'],
    ['Particle', 'Accidental intra-arterial injection', 'Occlusion and neural damage', 'Many preparations are suspensions, and particle size may affect the risk of neural damage in accidental intra-arterial injection. [[K7 s. 2034]] The book prefers dexamethasone in highly vascular areas such as the head and neck because of its relatively small particles. [[K7 s. 2034]]'],
  ],
  infuzyon: [
    ['Onset', 'Lidocaine or procaine', 'Slow bolus / continuous infusion', 'Systemic administration provides sedation and central analgesia and is occasionally used in neuropathic pain. [[K7 s. 2035]] The analgesia can last longer than the drug’s pharmacokinetics would predict and break the pain cycle. [[K7 s. 2035]]'],
    ['Toxicity', 'Tinnitus, nystagmus or sedation', 'Slow down / stop the infusion', 'If slurred speech, tinnitus, excessive sedation or nystagmus develops, the infusion is slowed or stopped to prevent progression to a seizure. [[K7 s. 2035]]'],
    ['Positive response', 'Inadequate response to anticonvulsant', 'Oral mexiletine may be considered', 'A response to intravenous local anaesthetic when anticonvulsants have not provided adequate relief may identify a patient who could benefit from long-term oral antiarrhythmic therapy. [[K7 s. 2035]]'],
  ],
  morfin: [
    ['Determine the requirement', 'Immediate-release oral morphine', 'Effective half-life 2–4 h', 'In moderate to severe cancer pain, the total daily requirement can be determined with immediate-release oral morphine. [[K7 s. 2036]]'],
    ['Adjust maintenance treatment', 'Same total daily dose', 'Extended release, every 8–24 h', 'Once the daily requirement is established, the same total amount can be given as extended-release morphine at 8–24 h intervals, depending on the preparation. [[K7 s. 2036–2037]]'],
    ['Distinguish breakthrough pain', 'Pain flare during maintenance', 'Immediate release as needed', 'At this stage, immediate-release morphine is used only as needed for breakthrough pain. [[K7 s. 2037]] Oral transmucosal fentanyl lozenges (200–1600 µg) are another option, but the cost is very high. [[K7 s. 2037]]'],
  ],
};

const AG01E_RESIM = {
  pompa: {
    resim: '../img/agri/01e-pompa.webp', boy: 683, giris: 'In the cross-section, the back is at the top and the anterior abdominal wall is at the bottom. Follow the path joining the pump to the catheter tip. [[K7 s. 2039–2040]]',
    noktalar: [
      { x: 132, y: 555, ad: 'Implanted pump', metin: 'The drug reservoir is in the pump in the anterolateral abdominal wall and is refilled through the skin at regular intervals. [[K7 s. 2039–2040]]' },
      { x: 43, y: 283, ad: 'Tunnel around the flank', metin: 'The thin catheter passes below the costal margin around the flank and connects the pump in the abdominal wall to the intrathecal space. [[K7 s. 2039–2040]]' },
      { x: 514, y: 153, ad: 'Posterior intrathecal tip', metin: 'The tip of the catheter advanced through the posterior entry remains in the intrathecal space, where a granuloma may form and reduce the efficacy of drug delivery. [[K7 s. 2039]]' },
    ],
  },
  bant: {
    resim: '../img/agri/01e-bant.webp', boy: 437, giris: 'Move from the compartment containing the drug towards the skin and find the layer that determines the transfer rate. [[K7 s. 2041]]',
    noktalar: [
      { x: 511, y: 120, ad: 'Fentanyl reservoir', metin: 'The large amount of fentanyl in the reservoir provides the driving force for diffusion of the drug through the skin. [[K7 s. 2041]]' },
      { x: 216, y: 160, ad: 'Microporous membrane', metin: 'This membrane between the reservoir and the skin limits the rate at which drug leaves the patch. [[K7 s. 2041]]' },
      { x: 688, y: 174, ad: 'Adhesive polymer', metin: 'The adhesive polymer and the rate-limiting membrane separate the drug reservoir from the skin. [[K7 s. 2041]]' },
      { x: 355, y: 193, ad: 'Stratum corneum', metin: 'This layer on the skin surface is the main barrier to the absorption of fentanyl through the skin. [[K7 s. 2041]]' },
      { x: 767, y: 348, ad: 'Dermis', metin: 'The dermis acts as a secondary depot; this depot explains why absorption continues for several more hours after the patch is removed. [[K7 s. 2041]]' },
    ],
  },
};

function ag01eSekil(id, baslik) {
  const dallar = AG01E_SEMA[id];
  const liste = dallar && id !== 'plato' ? '<ul class="ag01e-liste">' + dallar.map(d => '<li><b>' + d[0] + '.</b> ' + d[3] + '</li>').join('') + '</ul>' : '';
  const okuma = AG01E_RESIM[id] ? AG01E_RESIM[id].noktalar.map(n => '<p><b>'+n.ad+'.</b> '+n.metin+'</p>').join('') : id === 'plato' ? dallar.map(d => '<p>' + d[3] + '</p>').join('') : '';
  return liste + '<div class="viz ag01e-sekil"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="ag01e_' + id + '">' + okuma + '</div><p class="viz-cap" aria-live="polite"></p></div>';
}

SAYFALAR['dersler/agri/01e'] = {
  grup: 'dersler', eyebrow: 'Pain · Chapter 1 · Lesson 01e', baslik: 'Pharmacological treatment of chronic pain',
  lede: 'Spontaneous nerve discharges in neuropathic pain, muscle activity in spasm, and round-the-clock analgesia plus breakthrough pain in cancer pain are different treatment targets. [[K7 s. 2033–2037]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${AG01E_NAV.map(([id,ad]) => '<button type="button" data-scroll="ag01e-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01e-nonopioid">
<h2>Which risk stands out when choosing paracetamol and NSAIDs?</h2>
<p>Oral nonopioid analgesics include salicylates, paracetamol and nonsteroidal anti-inflammatory drugs (NSAIDs). [[K7 s. 2030]] Prostaglandins increase sensitivity to nociceptive input and amplify the pain signal. [[K7 s. 2030]]</p>
${ag01eSekil('cox','COX-1 and platelet aggregation')}
<p>The suppression of cyclooxygenase (COX) by NSAIDs explains their analgesic, antipyretic and anti-inflammatory effects. [[K7 s. 2030]] They probably have both peripheral and central effects, and pain after orthopaedic and gynaecological surgery in particular may respond well. [[K7 s. 2030–2031]] <a href="#/dersler/farmakoloji/10c">Pharmacology of COX and paracetamol</a></p>
<ul class="ag01e-liste">
<li><b>Paracetamol and the liver.</b> It has few side effects, but high doses are hepatotoxic. [[K7 s. 2030]] The daily upper limit given by the book for adults is 3000 mg; the previous limit is stated as 4000 mg/day. [[K7 s. 2030]] Isoniazid, zidovudine, barbiturates and alcohol may increase toxicity. [[K7 s. 2030]]</li>
<li><b>Absorption and elimination.</b> Oral nonopioids are well absorbed from the gut; food may delay absorption but does not change bioavailability. [[K7 s. 2031]] Most are highly protein bound (&gt;80%) and can displace drugs such as warfarin from their binding sites. [[K7 s. 2031]] Because of hepatic metabolism and renal excretion, the dose is reduced or an alternative is chosen in hepatic or renal impairment. [[K7 s. 2031]]</li>
<li><b>Stomach and kidney.</b> Dose escalation is limited especially by peptic ulcer and renal failure. [[K7 s. 2030]] With aspirin and other NSAIDs, gastric discomfort, heartburn, nausea and ulceration of the gastric mucosa may occur. [[K7 s. 2031]] The gel or patch form of diclofenac may cause fewer gastric complaints than oral use. [[K7 s. 2031]] Acute kidney injury may occur, especially in those with pre-existing renal impairment. [[K7 s. 2031]]</li>
<li><b>Platelets.</b> Aggregation is reduced except with selective COX-2 inhibitors. [[K7 s. 2031]] The effect of aspirin is irreversible and lasts 1–2 weeks; with other NSAIDs the effect is reversible and lasts about five elimination half-lives (24–96 h). [[K7 s. 2031]] In most day-case procedures, this effect does not markedly increase the frequency of postoperative bleeding. [[K7 s. 2031]]</li>
<li><b>Other risks.</b> Dizziness, headache and drowsiness may occur. [[K7 s. 2031]] Bronchospasm may worsen when nasal polyps, rhinitis and asthma coexist. [[K7 s. 2031]] Aspirin should not be used in a child with chickenpox or influenza because it may trigger Reye syndrome. [[K7 s. 2031]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01e-noropati">
<h2>Choice of adjuvant in neuropathic pain</h2>
<p>Antidepressants are particularly useful in neuropathic pain, and the dose required for analgesia is lower than that used to treat depression. [[K7 s. 2031]]</p>
${ag01eSekil('sinir','How does reuptake change at the synapse?')}
<h3>Antidepressants</h3>
<p>The older tricyclics appear to be more effective for analgesia than selective serotonin reuptake inhibitors (SSRIs). [[K7 s. 2032]] Serotonin and noradrenaline reuptake inhibitors (SNRIs) may provide the best balance between analgesia and side effects. [[K7 s. 2032]] Antidepressants potentiate the effect of opioids and often improve sleep. [[K7 s. 2032]] <a href="#/dersler/farmakoloji/18b">Pharmacology of antidepressants</a></p>
<p>The book describes marked hepatic first-pass metabolism and high protein binding across the group. [[K7 s. 2032]] Most are lipophilic, have a large volume of distribution and an elimination half-life of 1–4 days, and many have active metabolites. [[K7 s. 2032]]</p>
<ul class="ag01e-liste">
<li><b>From receptor to side effect.</b> Antimuscarinic effects cause dry mouth, difficulty with accommodation, urinary retention and constipation. [[K7 s. 2032]] Antihistaminic effects can cause sedation and a rise in gastric pH, and α-adrenergic blockade can cause orthostatic hypotension. [[K7 s. 2032]] A quinidine-like effect is associated with atrioventricular block, QT prolongation and torsades de pointes. [[K7 s. 2032]]</li>
<li><b>Two SNRIs.</b> Milnacipran and duloxetine are approved in the US for the treatment of fibromyalgia. [[K7 s. 2032]] Milnacipran has a half-life of 8 h, is minimally metabolised in the liver and is mostly excreted unchanged in the urine. [[K7 s. 2032]] Duloxetine is also useful in neuropathic pain and depression; its half-life is 12 h, and most of its hepatic metabolites are excreted in the urine. [[K7 s. 2032]]</li>
<li><b>Before choosing an SNRI.</b> Absolute or relative contraindications include known hypersensitivity, use of centrally acting drugs including monoamine oxidase inhibitors (MAOIs), hepatic or renal impairment, uncontrolled narrow-angle glaucoma and suicidal ideation. [[K7 s. 2032]]</li>
<li><b>Monitoring with an SNRI.</b> Commonly reported effects are nausea, vomiting, constipation, dry mouth, headache, dizziness, insomnia, excessive sweating, hot flushes, palpitations and hypertension. [[K7 s. 2032]]</li>
</ul>
<h3>Anticonvulsants and neuroleptics</h3>
<p>Commonly used anticonvulsants are phenytoin, carbamazepine, valproic acid, clonazepam and gabapentin. [[K7 s. 2035]] The book generally characterises this group by high protein binding and a relatively long half-life. [[K7 s. 2035]] <a href="#/dersler/farmakoloji/18c">Anticonvulsant pharmacology by drug</a></p>
<ul class="ag01e-liste">
<li><b>Indication and response.</b> Pregabalin is approved for diabetic peripheral neuropathy and fibromyalgia and is also widely used in other forms of neuropathic pain. [[K7 s. 2035]] Lamotrigine and topiramate may be effective, and levetiracetam and oxcarbazepine have also been used as adjuvants. [[K7 s. 2035]] Gabapentin and pregabalin may also be beneficial as adjuvants in acute postoperative pain. [[K7 s. 2035]]</li>
<li><b>Monitoring.</b> Because carbamazepine is absorbed slowly and unpredictably, blood levels are monitored to achieve the best effect. [[K7 s. 2035]] Phenytoin may be effective but can cause gingival hyperplasia. [[K7 s. 2035]]</li>
<li><b>Dopamine blockade.</b> The benefit of fluphenazine, haloperidol, chlorpromazine and perphenazine is probably related to mesolimbic dopamine receptor blockade. [[K7 s. 2033]] Nigrostriatal blockade can cause a mask-like face, a festinating gait with short, accelerating steps, cogwheel rigidity and bradykinesia. [[K7 s. 2033]]</li>
<li><b>Acute and late movement disorders.</b> Oculogyric crisis and torticollis are acute dystonias. [[K7 s. 2033]] With prolonged use, akathisia (inability to stay still) or tardive dyskinesia (involuntary choreoathetoid movements of the tongue, lip smacking, trunk instability) may develop. [[K7 s. 2033]] Many neuroleptics also have antihistaminic, antimuscarinic and α-adrenergic blocking effects. [[K7 s. 2033]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01e-spazm">
<h2>Muscle spasm, spasticity and focal dystonia</h2>
<p>Antispasmodics may be useful in musculoskeletal strains and in pain accompanying spasm or contracture. [[K7 s. 2033]]</p>
${ag01eSekil('kas','Action of botulinum toxin at the motor nerve terminal')}
<p class="note"><b>If baclofen is stopped.</b> Abrupt discontinuation of intrathecal therapy has been associated with fever, altered consciousness, marked spasticity or rigidity, rhabdomyolysis and death. [[K7 s. 2033]]</p>
<p>The injection of onabotulinumtoxinA in pain syndromes has increased, and it has FDA approval in the US for the prevention of chronic migraine. [[K7 s. 2042]] Improved local blood flow, relief of spasm and release of muscle pressure on nerve fibres have been proposed to explain the analgesia. [[K7 s. 2042]]</p></section>
<section class="wrap blk ders-sec" id="ag01e-steroid">
<h2>Effect profile and injection risk of corticosteroids</h2>
<p>Glucocorticoids are used in pain treatment for their anti-inflammatory and possible analgesic effects. [[K7 s. 2033]] They may be given topically or orally, as well as intravenously, subcutaneously, intrabursally, intra-articularly or epidurally. [[K7 s. 2033]]</p>
${ag01eSekil('steroid','If a suspension particle reaches an arterial branch')}
<p>With high doses or prolonged use, susceptibility to infection, peptic ulcer, osteoporosis, aseptic necrosis of the femoral head, proximal myopathy, cataract and, rarely, psychosis may develop. [[K7 s. 2034]]</p>
<h3>Comparison of seven preparations</h3>
<p>Each card first lists the routes of administration, followed by relative glucocorticoid and mineralocorticoid potency, equivalent dose and half-life. [[K7 s. 2034]]</p>
<div class="ag01e-kartlar">${[
  ['Hydrocortisone','Oral, injection, topical','1','1','20','8–12'],
  ['Prednisone','Oral','4','0,8','5','12–36'],
  ['Prednisolone','Oral, injection','4','0,8','5','12–36'],
  ['Methylprednisolone','Oral, injection, topical','5','0,5','4','12–36'],
  ['Triamcinolone','Oral, injection, topical','5','0,5','4','12–36'],
  ['Betamethasone','Oral, injection, topical','25','0','0,75','36–72'],
  ['Dexamethasone','Oral, injection, topical','25','0','0,75','36–72'],
].map(([ad,yol,g,m,doz,saat]) => '<div class="card"><h4>'+ad+'</h4><p>'+yol+'<br>Glucocorticoid potency '+g+' · Mineralocorticoid potency '+m+'<br>Equivalent dose '+doz+' mg · Half-life '+saat+' h. [[K7 s. 2034]]</p></div>').join('')}</div>
</section>
<section class="wrap blk ders-sec" id="ag01e-lokal">
<h2>Local anaesthetic and clonidine in neuropathic pain</h2>
<p>When a systemic local anaesthetic is given, early signs of toxicity are monitored together with the analgesic response. [[K7 s. 2035]]</p>
${ag01eSekil('infuzyon','Infusion rate when signs of toxicity appear')}
<ul class="ag01e-liste">
<li><b>Intravenous options.</b> The book gives a total of 1–5 mg/kg over 5–30 min for lidocaine and a total of 200–400 mg over 1–2 h for procaine. [[K7 s. 2035]]</li>
<li><b>During the infusion.</b> Skilled staff should monitor the ECG, blood pressure, breathing, pulse oximetry and mental status, and full resuscitation equipment should be immediately available. [[K7 s. 2035]] <a href="#/dersler/farmakoloji/11a">Local anaesthetic toxicity</a></li>
<li><b>Oral continuation option.</b> Mexiletine, a class IB antiarrhythmic, is generally well tolerated and is given in the book as 150–300 mg every 6–8 h. [[K7 s. 2035]]</li>
<li><b>Topical application.</b> Topical lidocaine up to 5% may be useful in some forms of neuropathic pain. [[K7 s. 2035]] Each 5% patch approved for postherpetic neuralgia contains 700 mg of lidocaine. [[K7 s. 2035–2036]] 1–3 patches can be applied to dry, intact skin; 12 h of application is followed by a 12-h patch-free period. [[K7 s. 2036]]</li>
</ul>
<h3>Strengthening descending inhibition with an α₂ agonist</h3>
<p>The main action of α₂-adrenergic agonists is to activate the descending inhibitory pathways in the dorsal horn of the spinal cord. [[K7 s. 2036]] Epidural and intrathecal administration is effective especially in neuropathic pain and opioid tolerance. [[K7 s. 2036]]</p>
<p>Clonidine, a directly acting α₂ agonist, is an adjuvant in severe pain. [[K7 s. 2036]] The oral dose is 0.1–0.3 mg twice daily; the transdermal patch delivers 0.1–0.3 mg daily and is usually applied for 7 days. [[K7 s. 2036]] When added to a local anaesthetic or opioid in an epidural or intrathecal infusion, it may provide synergy, a longer duration of analgesia or both, especially in neuropathic pain. [[K7 s. 2036]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01e-oral">
<h2>Oral opioids: continuous pain and breakthrough pain</h2>
<p>When planning maintenance treatment in cancer pain, the total daily requirement and transient pain episodes during the day are assessed separately. [[K7 s. 2036–2037]]</p>
${ag01eSekil('morfin','Breakthrough pain during oral morphine maintenance')}
<p>Commonly prescribed oral opioids are codeine, oxycodone and hydrocodone. [[K7 s. 2036]] Although these opioids are well absorbed, hepatic first-pass metabolism limits the amount that reaches the systemic circulation. [[K7 s. 2036]] Biotransformation and conjugation in the liver are followed by renal excretion, and codeine is converted to morphine in the liver. [[K7 s. 2036]] <a href="#/dersler/farmakoloji/10a">Opioid receptors and morphine</a> · <a href="#/dersler/farmakoloji/10b">Other opioids and antagonists</a></p>
<ul class="ag01e-liste">
<li><b>Tramadol.</b> This synthetic oral opioid also suppresses neuronal reuptake of noradrenaline and serotonin. [[K7 s. 2036]] Its analgesic effect appears similar to that of codeine combined with paracetamol. It causes markedly less respiratory depression and has little effect on gastric emptying. [[K7 s. 2036]] Because of the risk of serotonin syndrome, the book considers tramadol contraindicated in those taking SSRIs, SNRIs or MAOIs. [[K7 s. 2036]]</li>
<li><b>Tapentadol.</b> This μ-opioid agonist, used in acute and chronic pain, also suppresses noradrenaline reuptake. [[K7 s. 2037]] Nausea, vomiting and constipation may be less, but because of the risk of serotonin syndrome it should not be used together with MAOIs, SSRIs or SNRIs. [[K7 s. 2037]]</li>
<li><b>Hydromorphone and methadone.</b> Hydromorphone is an alternative to morphine because of fewer side effects, especially in the elderly and in renal impairment. [[K7 s. 2037]] The half-life of methadone is 15–30 h, whereas the clinical effect is shorter and variable, usually lasting 6–8 h. [[K7 s. 2037]]</li>
</ul>
<h3>Distinguishing side effects, tolerance and dependence</h3>
<p>The side effects of oral opioids are similar to those of other systemic routes of administration. [[K7 s. 2036]] With treatment at fixed intervals, a laxative or stool softener is often needed, and most patients on chronic opioids continue to need a stool softener. [[K7 s. 2036–2037]]</p>
<ul class="ag01e-liste">
<li><b>Managing symptoms.</b> For nausea, transdermal hyoscine, oral meclozine or metoclopramide can be used. [[K7 s. 2037]] For excessive sedation, the book lists dexamfetamine or methylphenidate, each at 5 mg in the morning and 5 mg in the early afternoon. [[K7 s. 2037]] Naloxone may also be prescribed for possible opioid-induced respiratory depression. [[K7 s. 2037]]</li>
<li><b>Tolerance.</b> This is the need for progressively higher doses to maintain the same analgesia. [[K7 s. 2037]] Its development varies from person to person; sedation, nausea and respiratory depression may lessen, while constipation often persists. [[K7 s. 2037]]</li>
<li><b>Physical dependence.</b> Abrupt discontinuation of the drug or a sudden marked reduction in dose produces withdrawal symptoms. [[K7 s. 2037]] Physical dependence develops in all patients receiving high doses for a long time, and giving an opioid antagonist may also precipitate withdrawal. [[K7 s. 2037]]</li>
<li><b>Psychological dependence.</b> It is recognised by behavioural changes centred on the wish to obtain the drug and is rare in patients with cancer. [[K7 s. 2037]]</li>
<li><b>Peripheral antagonist.</b> Methylnaltrexone or alvimopan, which do not cross the blood–brain barrier, can relieve systemic side effects without markedly reducing analgesia. [[K7 s. 2037]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01e-spinal">
<h2>When the oral route is inadequate: infusion and spinal pump</h2>
<p>If pain has markedly worsened or its quality has changed, the accuracy of the diagnosis and the possibility that the disease has progressed are reassessed. [[K7 s. 2038]] If the oral regimen is inadequate or not tolerated, the intravenous, spinal or transdermal route may be considered. [[K7 s. 2038]]</p>
${ag01eSekil('pompa','Implanted system: from the abdominal wall to the posterior intrathecal space')}
<p>In cancer pain, surgery, radiotherapy, chemotherapy, hormone therapy or neurolysis may also be of benefit. [[K7 s. 2038]] Intramuscular opioids are rarely an appropriate option because of unpredictable absorption and delayed or variable clinical effect. [[K7 s. 2038]]</p>
<ul class="ag01e-liste">
<li><b>Parenteral route.</b> Intermittent intravenous administration, continuous intravenous infusion or a combination of the two is usually preferred; subcutaneous administration is also possible. [[K7 s. 2038]] The patient-controlled analgesia feature of a portable pump allows the patient to give an extra dose for breakthrough pain. [[K7 s. 2038]]</li>
<li><b>Spinal route.</b> In those with inadequate analgesia or unacceptable side effects with other techniques, epidural or intrathecal opioid provides analgesia with a lower total dose and fewer systemic side effects. [[K7 s. 2038]] Compared with intermittent boluses, continuous spinal infusion reduces drug requirement, side effects and the likelihood of catheter occlusion. [[K7 s. 2038]] Intrathecal morphine or hydromorphone may sometimes cause myoclonus. [[K7 s. 2038]]</li>
<li><b>Choice of system.</b> A long-term epidural or intrathecal catheter can be placed percutaneously or implanted surgically. [[K7 s. 2038]] An ambulatory patient can carry a light external pump connected to the epidural catheter. [[K7 s. 2038]] If life expectancy is limited to weeks, a tunnelled epidural catheter is more suitable; if it is a few months or longer, an implanted system is more suitable. [[K7 s. 2039]]</li>
<li><b>Efficacy and position.</b> Analgesia is first tested with a temporary catheter, and then the correct position of the permanent catheter is verified with contrast fluoroscopy. [[K7 s. 2038]] The pump of a fully implanted intrathecal system can be programmed externally, and its reservoir is refilled percutaneously at regular intervals. [[K7 s. 2038–2039]]</li>
<li><b>Route.</b> The right lateral decubitus position gives access to both the intrathecal space and the anterior abdominal wall. [[K7 s. 2039]] Through a posterior incision, a needle is advanced into the intrathecal space, and the catheter is passed through the needle into the posterior intrathecal space. [[K7 s. 2039]] The proximal end is secured, and the distal end is tunnelled below the costal margin around the flank to the pump in the anterolateral abdominal wall. [[K7 s. 2039–2040]]</li>
</ul>
${ag01eSekil('yolsec','Expected duration and choice of system in spinal therapy')}
<h3>If the effect declines or a complication develops</h3>
<ul class="ag01e-liste">
<li><b>Tolerance and granuloma.</b> The most common problem is tolerance to intrathecal opioid, which usually develops slowly, although its course is not always slow. [[K7 s. 2040]] An inflammatory mass at the catheter tip can also reduce efficacy. [[K7 s. 2039]]</li>
<li><b>Adjuvant options.</b> Bupivacaine or ropivacaine (2–24 mg/day) with an intermittent local anaesthetic or opioid, clonidine, or the GABA agonist baclofen can be used. [[K7 s. 2040]] Clonidine is particularly useful in neuropathic pain; at high doses the likelihood of hypotension and bradycardia increases. [[K7 s. 2040]]</li>
<li><b>Reading the clonidine units.</b> The book gives the ranges 2–4 µg/kg/h and 48–800 µg/day in the same sentence and does not explain which applies under which condition. [[K7 s. 2040]] The source does not establish that these dose ranges are equivalent. [[K7 s. 2040]]</li>
<li><b>Infection and error.</b> Local skin infection, pump pocket infection, meningitis and other infections may develop. [[K7 s. 2040]] A silver-impregnated cuff close to the exit site may reduce superficial infections. [[K7 s. 2040]] Errors in programming, reservoir filling or drug dilution can cause permanent harm or death. [[K7 s. 2040]]</li>
<li><b>Haematoma and respiration.</b> An epidural haematoma may present immediately after placement or days later. [[K7 s. 2040]] In respiratory depression due to spinal opioid overdose, the pump infusion rate can be reduced to the lowest setting and an intravenous naloxone infusion started. [[K7 s. 2040–2041]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01e-deri">
<h2>Fentanyl patch: slow onset, delayed offset</h2>
<p>Especially when oral medication cannot be taken, transdermal fentanyl may be an alternative to extended-release oral morphine or oxycodone. [[K7 s. 2041]]</p>
${ag01eSekil('bant','Layers through which the drug passes to the skin in a reservoir patch')}
<p>In the design described by the book, 10 mg of fentanyl creates a high driving force for transdermal diffusion. [[K7 s. 2041]] The main barrier to absorption through the skin is the stratum corneum, while the dermis acts as a secondary depot. [[K7 s. 2041]] Absorption may continue for hours after patch removal. The transdermal route bypasses hepatic first-pass metabolism. [[K7 s. 2041]]</p>
<ul class="ag01e-liste">
<li><b>Nominal rate and duration.</b> In the book, patches of 25, 50, 75 and 100 µg/h deliver drug for 2–3 days. [[K7 s. 2041]] The equivalent of the largest patch is given in the source as 60 mg/day of intravenous morphine. [[K7 s. 2041]]</li>
<li><b>Plateau.</b> Blood fentanyl reaches a plateau in 12–40 h. [[K7 s. 2041]] Mean concentrations are 1 ng/mL for 50 µg/h, 1.5 ng/mL for 75 µg/h and 2 ng/mL for 100 µg/h. [[K7 s. 2041]] Because of variability between patients, the book reports the actual delivery rate in the range 50–200 µg/h. [[K7 s. 2041]]</li>
<li><b>Changing requirement.</b> The main disadvantages are the slow onset of drug delivery and the inability to change the dose rapidly as opioid requirements change. [[K7 s. 2041]] The diversion of patches to non-medical use has been associated with numerous accidental deaths. [[K7 s. 2041]]</li>
</ul>
${ag01eSekil('plato','Patch rate and mean plateau concentration')}
<h3>Benefit and risk in chronic non-cancer pain</h3>
<p>Physical dependence, addiction, overdose, endocrine changes, impaired immune function, hyperalgesia and potentially life-threatening respiratory depression are important risks of opioids. [[K7 s. 2041]] In chronic non-cancer pain, the risks may exceed the expected or achieved benefit, so the efficacy and appropriateness of treatment are being questioned. [[K7 s. 2041]] The book mentions the guideline on opioid prescribing for chronic pain published in 2016 by the US Centers for Disease Control and Prevention to reduce risks. [[K7 s. 2041]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01e-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="ag01e-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01e-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01e-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01e-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>In a patient with cancer on an oral opioid, where do you start your assessment when the quality of the pain changes? If oral treatment can no longer be tolerated, how do you choose the route of administration and the long-term system?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I reassess the source of the pain and disease progression, and, where appropriate, review surgery, radiotherapy, chemotherapy, hormone therapy or neurolysis. [[K7 s. 2038]]</li>
<li>I consider intermittent or continuous intravenous administration and patient-controlled analgesia for breakthrough episodes. [[K7 s. 2038]] If the requirement is changing rapidly, the slow onset of the fentanyl patch and the continued absorption after its removal influence my choice. [[K7 s. 2041]]</li>
<li>If analgesia is inadequate or systemic side effects are unacceptable, I consider the spinal route and test efficacy with a temporary catheter. [[K7 s. 2038]] I consider a tunnelled epidural catheter if life expectancy is limited to weeks, and an implanted pump if it is months or longer. [[K7 s. 2039]]</li>
<li>I use contrast to confirm the position of the permanent catheter. During follow-up, I consider tolerance, catheter-tip granuloma, infection, haematoma and respiratory depression. [[K7 s. 2038–2041]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Mark the posterior intrathecal tip and the pump in the anterolateral abdominal wall, and join them with the catheter that passes below the costal margin around the flank. [[K7 s. 2039–2040]]</div>
<h3>Follow-up questions</h3><ul><li>How do you distinguish the symptoms of abrupt drug discontinuation from those of an increasing dose requirement?</li><li>In spinal opioid overdose, which two steps do you describe for the pump and the antagonist?</li><li>Which tissue sustains absorption after the patch is removed?</li></ul></section>
<section class="wrap blk ders-sec" id="ag01e-ozet"><h2>Summary</h2><ul class="ozet">
<li>When choosing an NSAID, assess platelet, gastric, renal and thrombotic risks together. [[K7 s. 2030–2031]]</li>
<li>In neuropathic pain, analgesia with an antidepressant may be seen at doses lower than those for treating depression, while anticonvulsants may suppress spontaneous discharges. [[K7 s. 2031–2032]] [[K7 s. 2034–2035]]</li>
<li>When monitoring the response to an intravenous local anaesthetic, also look for early signs of toxicity. [[K7 s. 2035]]</li>
<li>In cancer pain, separate the maintenance dose from the breakthrough dose, and when the quality of pain changes, reassess the diagnosis and the course of the disease. [[K7 s. 2036–2038]]</li>
<li>Drug delivery differs between an intrathecal pump and a transdermal patch; patch-related absorption does not end immediately when the patch is removed. [[K7 s. 2038–2041]]</li>
</ul><div data-viz="tamam" data-modul="agri" data-bolum="01e"></div>
<nav class="ders-gec" aria-label="Lesson navigation"><a href="#/dersler/agri/01d">← Neuropathic pain, herpes zoster, headache, abdominal pain and cancer pain</a><a href="#/dersler/agri/01f">Next: Interventional treatment: nerve blocks of the head and neck, and paravertebral blocks →</a></nav></section>`,
};
