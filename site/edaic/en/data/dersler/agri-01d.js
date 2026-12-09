VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01d-1'] = {
  no: 1, kok: 'Pattern and function in neuropathic pain', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2016–2019]]',
  onermeler: [
    { t: 'A diagnosis of CRPS type 1 requires documented nerve injury.', d: false, n: 'Documented nerve injury distinguishes type 2. [[K7 s. 2017]]' },
    { t: 'In diabetic polyneuropathy, loss of proprioception can impair gait.', d: true, n: 'Loss of deep sensation can make walking difficult, and loss of superficial sensation can make it hard to notice repeated trauma. [[K7 s. 2017]]' },
    { t: 'The anticholinergic effects of desipramine tend to be worse than those of amitriptyline.', d: false, n: 'Desipramine, a secondary amine, may cause fewer anticholinergic side effects. [[K7 s. 2016]]' },
    { t: 'In causalgia, fear and noise can increase pain.', d: true, n: 'Stimuli that increase sympathetic tone can intensify pain. [[K7 s. 2018]]' },
    { t: 'In chronic CRPS, surgical sympathectomy usually gives permanent relief.', d: false, n: 'Relief is often temporary, and a new pain syndrome may develop. [[K7 s. 2019]]' },
  ],
};
VERI.sorular['ag01d-2'] = {
  no: 2, kok: 'Time course in zoster and headache', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2019–2024]]',
  onermeler: [
    { t: 'Zoster pain may begin 48–72 hours before the rash.', d: true, n: 'Pain often appears before the vesicles are seen. [[K7 s. 2019]]' },
    { t: 'Epidural steroid injections have been proven to prevent postherpetic neuralgia.', d: false, n: 'A protective effect has not been proven. [[K7 s. 2020]]' },
    { t: 'In cluster headache, a single attack can last 30–120 minutes.', d: true, n: 'A cluster period lasts weeks, but each attack lasts 30–120 minutes. [[K7 s. 2023]]' },
    { t: 'In classic migraine, the aura precedes the headache.', d: true, n: 'The book defines classic migraine by the presence of a preceding aura. [[K7 s. 2022]]' },
    { t: 'In temporal arteritis, involvement of the ophthalmic artery threatens vision.', d: true, n: 'Progression of the disease can lead to blindness. [[K7 s. 2024]]' },
  ],
};
VERI.sorular['ag01d-3'] = {
  no: 3, kok: 'Source of pain and route of treatment', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2024–2029]]',
  onermeler: [
    { t: 'Abdominal pain not relieved by a TAP block confirms a visceral origin.', d: false, n: 'Absence of relief while the local anaesthetic is active is consistent with a visceral or central origin. [[K7 s. 2025]]' },
    { t: 'In a cancer patient, new pain may be unrelated to the tumour.', d: true, n: 'Acute or chronic pain unrelated to cancer should also be evaluated. [[K7 s. 2025]]' },
    { t: 'Abrupt cessation of intrathecal ziconotide causes marked withdrawal.', d: false, n: 'Marked withdrawal is not expected with abrupt cessation. [[K7 s. 2026]]' },
    { t: 'Inadequate enteral absorption is a reason for parenteral treatment.', d: true, n: 'Even if oral drugs can be taken, the parenteral route is needed when absorption is inadequate. [[K7 s. 2025]]' },
    { t: 'Blood concentrations of an anticonvulsant may not correlate with its analgesic efficacy.', d: true, n: 'A therapeutic blood concentration does not necessarily indicate adequate pain control. [[K7 s. 2029]]' },
  ],
};

// Satırın son hücresindeki kaynak işareti aynı ilacın bütün değerlerini kapsar.
function ag01dTablo(baslik, sutunlar, satirlar, sayfa) {
  const satir = ([ilac, ...degerler]) => '<tr><th scope="row">' + ilac + '</th>' +
    degerler.map((deger, i) => '<td data-etiket="' + sutunlar[i + 1] + '">' + deger +
      (i === degerler.length - 1 ? ' [[K7 s. ' + sayfa + ']]' : '') + '</td>').join('') + '</tr>';
  return '<details class="ag01d-tablo"><summary>' + baslik + '</summary><table><thead><tr>' +
    sutunlar.map(ad => '<th scope="col">' + ad + '</th>').join('') + '</tr></thead><tbody>' +
    satirlar.map(satir).join('') + '</tbody></table></details>';
}

const ag01dIlaclar = [
  ag01dTablo('Oral non-opioids · dose and interval', ['Drug and class', 'Onset (h)', 'Single dose (mg)', 'Interval (h)', 'Maximum daily dose (mg)'], [
    ['Aspirin · salicylate', '0,5–1', '500–1000', '4', '3600–6000'],
    ['Diflunisal · salicylate', '1–2', '500–1000', '8–12', '1500'],
    ['Choline magnesium trisalicylate', '1–2', '500–1000', '12', '2000–3000'],
    ['Paracetamol · p-aminophenol', '0,5', '500–1000', '4', '1200–4000 (table value)'],
    ['Ibuprofen · propionic acid derivative', '0,5', '400', '4–6', '3200'],
    ['Naproxen · propionic acid derivative', '1', '250–500', '12', '1500'],
    ['Naproxen sodium · propionic acid derivative', '1–2', '275–550', '6–8', '1375'],
    ['Indometacin · indole', '0,5', '25–50', '8–12', '150–200'],
    ['Ketorolac · indole', '0,5–1', '10', '4–6', '40'],
    ['Celecoxib · COX-2 inhibitor', '3', '100–200', '12', '400'],
  ], 2026),
  ag01dTablo('Oral opioids · comparison of preparations in the book', ['Drug', 'Onset (h)', 'Relative potency¹', 'Starting dose in the table (mg)', 'Interval (h)'], [
    ['Codeine', '0,25–1', '20', '30–60', '4'],
    ['Hydromorphone', '0,3–0,5', '0,6', '2–4', '4'],
    ['Hydrocodone²', '0,5–1', '3', '5–7,5', '4–6'],
    ['Oxycodone³', '0,5', '3', '5–10', '6'],
    ['Levorphanol', '1–2', '0,4', '4', '6–8'],
    ['Methadone', '0,5–1', '1', '20', '6–8'],
    ['Dextropropoxyphene⁴', '1–2', '30', '100', '6'],
    ['Tramadol', '1–2', '30', '50', '4–6'],
    ['Morphine solution⁵', '0,5–1', '1', '10', '3–4'],
    ['Extended-release morphine⁵ · MS Contin / Oramorph SR', '1', '1', '15', '8–12'],
    ['Extended-release morphine⁵ · Kadian', '1', '1', '10–20', '12–24'],
    ['Extended-release morphine⁵ · Avinza', '1', '1', '30', '24'],
  ], 2027).replace('</details>', '<p>¹ Relative potency is the column heading of the K7 table. [[K7 s. 2027]] ² The hydrocodone preparations listed contain paracetamol. [[K7 s. 2027]] ³ Oxycodone is combined with paracetamol or aspirin, and ⁴ dextropropoxyphene in some preparations with paracetamol. [[K7 s. 2027]] ⁵ The main use of the morphine preparations listed is cancer pain. [[K7 s. 2027]]</p></details>'),
  ag01dTablo('Antidepressants · reuptake, side effects and dose', ['Drug', 'Noradrenaline reuptake inhibition', 'Serotonin reuptake inhibition', 'Sedation', 'Antimuscarinic effect', 'Orthostatic hypotension', 'Half-life (h)', 'Daily dose (mg)'], [
    ['Amitriptyline', '++', '++++', 'High', 'High', 'Moderate', '30–40', '25–300'],
    ['Bupropion', '+', '+', 'Low', 'Low', 'Low', '11–14', '300–450'],
    ['Citalopram', '0', '+++', 'Low', 'Low', 'Low', '35', '20–40'],
    ['Clomipramine', '+++', '+++', 'High', 'Moderate', 'Moderate', '20–80', '75–300'],
    ['Desipramine', '+++', '0', 'Low', 'Low', 'Low', '12–50', '50–300'],
    ['Doxepin', '+', '++', 'High', 'High', 'Moderate', '8–24', '75–400'],
    ['Escitalopram', '0', '+++', 'Low', 'Low', 'Low', '27–32', '10–20'],
    ['Fluoxetine', '0', '+++', 'Low', 'Low', 'Low', '160–200', '20–80'],
    ['Imipramine', '++', '+++', 'Moderate', 'Moderate', 'High', '6–20', '75–400'],
    ['Nefazodone', '0', '+', 'Low', 'Low', 'Low', '2–4', '300–600'],
    ['Nortriptyline', '++', '+++', 'Moderate', 'Moderate', 'Low', '15–90', '40–150'],
    ['Paroxetine', '0', '+++', 'Low', 'Low', 'Low', '31', '20–40'],
    ['Sertraline', '0', '+++', 'Low', 'Low', 'Low', '26', '50–200'],
    ['Trazodone', '0', '++', 'High', 'Low', 'Moderate', '3–9', '150–400'],
    ['Venlafaxine', '+', '+++', 'Low', 'Low', 'Low', '5–11', '75–375'],
  ], 2028),
  ag01dTablo('Anticonvulsants · half-life, dose and blood level', ['Drug', 'Half-life (h)', 'Daily dose (mg)', 'Therapeutic level (µg/mL)'], [
    ['Carbamazepine', '10–20', '200–1200', '4–12'],
    ['Clonazepam', '40–30 (order as in the book)', '1–40', '0,01–0,08'],
    ['Gabapentin', '5–7', '900–4000', '>2'],
    ['Lamotrigine', '24', '25–400', '2–20'],
    ['Phenytoin', '22', '200–600', '10–20'],
    ['Pregabalin', '6', '150–600', '2,8–8,2'],
    ['Topiramate', '20–30', '25–200', 'Unknown'],
    ['Valproic acid', '6–16', '750–1250', '50–100'],
  ], 2029).replace('</details>', '<p>Blood concentrations may not correlate with analgesic efficacy. [[K7 s. 2029]]</p></details>'),
].join('');

const ag01dNav = [
  ['sinir', 'Neuropathy'], ['crps', 'CRPS'], ['zoster', 'Zoster'], ['bas', 'Headache'],
  ['yuz', 'Temple and face'], ['karin', 'Abdomen'], ['kanser', 'Cancer'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];
const ag01dSekil = (ad, baslik) => '<div class="viz"><div class="viz-head"><h3>' + baslik +
  '</h3></div><div data-viz="ag01d_' + ad + '"></div><p class="viz-cap" aria-live="polite"></p></div>';
SAYFALAR['dersler/agri/01d'] = {
  grup: 'dersler', eyebrow: 'Pain · Chapter 1 · Lesson 01d',
  baslik: 'Neuropathic pain, herpes zoster, headache, abdominal pain and cancer pain',
  lede: 'Where does the pain start, how long does it last, and which findings accompany it? Link these three questions to diagnosis and choice of treatment.',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${ag01dNav.map(([id, ad]) => '<button type="button" data-scroll="ag01d-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01d-sinir"><h2>Neuropathic pain and diabetic neuropathy</h2>
<p class="intro">Burning, sometimes stabbing pain that comes in attacks is often accompanied by hyperpathia. [[K7 s. 2016]]</p>
${ag01dSekil('dagilim','Glove-and-stocking distribution in diabetic polyneuropathy')}
<p>Diabetic neuropathy, causalgia, phantom limb pain and postherpetic neuralgia can show this pattern. [[K7 s. 2016]] Stroke, spinal cord injury and multiple sclerosis are also possible causes. [[K7 s. 2016]] Cancer pain and chronic low back pain can have a marked neuropathic component. [[K7 s. 2016]]</p>
<p><a href="#/dersler/anatomi/08">Anatomy of the pain pathways</a> · <a href="#/dersler/agri/01b">Mechanisms of chronic pain</a></p>
<h3>What limits treatment?</h3><ul>
<li><b>Choice of drug.</b> A single approach may be insufficient. [[K7 s. 2016]] Gabapentin or pregabalin, tricyclic antidepressants and serotonin-noradrenaline reuptake inhibitors are among the options. [[K7 s. 2016]] Mexiletine (an antiarrhythmic), clonidine (an α₂ agonist), topical lidocaine or capsaicin, non-steroidal anti-inflammatory drugs (NSAIDs) and opioids can also be used. [[K7 s. 2016]]</li>
<li><b>Tolerability.</b> With tricyclics, anticholinergic effects can limit use. [[K7 s. 2016]] The secondary amines nortriptyline and desipramine may cause fewer or milder anticholinergic effects than the tertiary amines amitriptyline and imipramine. [[K7 s. 2016]]</li>
<li><b>Interventions.</b> In selected conditions, sympathetic block is effective. [[K7 s. 2016]] In patients who cannot tolerate or do not respond to other treatments, spinal cord stimulation, and in selected patients spinal opioids, can be useful. [[K7 s. 2016]]</li></ul>
<h3>Which nerves are affected in diabetes?</h3>
<p>Diabetic neuropathy, the most common cause of neuropathic pain, causes a significant burden of disease and loss of function. [[K7 s. 2017]] Abnormal protein glycation and microangiopathy due to chronic hyperglycaemia may play a role in pathogenesis. [[K7 s. 2017]] Involvement may be diffuse, symmetrical, focal or multifocal, and may affect peripheral sensory or motor nerves, cranial nerves or autonomic nerves. [[K7 s. 2017]]</p>
<ul><li><b>Polyneuropathy.</b> The most common pattern is symmetrical numbness in a glove-and-stocking distribution, with paraesthesia, dysaesthesia and pain. [[K7 s. 2017]] Pain varies in intensity, can be severe and is usually worse at night. [[K7 s. 2017]] Loss of proprioception can impair gait, and the sensory deficit can lead to repeated traumatic injuries. [[K7 s. 2017]]</li>
<li><b>Mononeuropathy.</b> When a single nerve is involved, wrist drop, foot drop or a cranial nerve palsy may occur. [[K7 s. 2017]] Onset is usually sudden and the condition is self-limiting within a few weeks. [[K7 s. 2017]]</li>
<li><b>Autonomic involvement.</b> Diarrhoea, delayed gastric emptying and oesophageal motility disorder are typical gastrointestinal consequences. [[K7 s. 2017]] Orthostatic hypotension and other autonomic disorders are common. [[K7 s. 2017]]</li></ul>
<p>Improving glycaemic control aims to slow progression, and symptomatic treatment aims to reduce pain. [[K7 s. 2017]] In moderate-to-severe pain, paracetamol and NSAIDs are usually ineffective, and the risks limit the use of opioids. [[K7 s. 2017]] Adjuvants are important, and combining an antiepileptic with a tricyclic antidepressant can be particularly effective. [[K7 s. 2017]]</p></section>
<section class="wrap blk ders-sec" id="ag01d-crps"><h2>Complex regional pain syndrome (CRPS)</h2>
<p class="intro">Autonomic findings are prominent in both types, and the feature that separates the two types is documentation of nerve injury. [[K7 s. 2017]]</p>
${ag01dSekil('tip','Is nerve injury documented?')}
<p>Type 1 used to be called reflex sympathetic dystrophy and type 2 causalgia. [[K7 s. 2017]] The findings, possible mechanisms and response to treatment are similar. [[K7 s. 2017]] There is evidence that the pain is not sympathetically maintained in every case. [[K7 s. 2017–2018]]</p>
<ul><li><b>Diagnostic clues.</b> Burning pain may be accompanied by hyperalgesia and allodynia. [[K7 s. 2018]] Look for changes in sweating, skin colour or temperature, and trophic changes in the skin, hair and nails. [[K7 s. 2018]] Strength and range of motion of the limb may be reduced. [[K7 s. 2018]]</li>
<li><b>Who is affected?</b> CRPS, which often goes unrecognised, affects at least 50,000 people a year in the USA alone. [[K7 s. 2018]] It can occur from childhood to old age and may be more common in women. [[K7 s. 2018]] Type 2 can also develop after minor injuries, and common triggers are surgery, fracture, crush injury and sprain. [[K7 s. 2018]]</li>
<li><b>Mechanism.</b> The sympathetic and central nervous systems probably act together. [[K7 s. 2018]] After injury, cutaneous innervation and central and peripheral sensitisation may change. [[K7 s. 2018]] Genetic, inflammatory and psychological factors may also contribute. [[K7 s. 2018]]</li></ul>
<p><b>Causalgia</b> means “burning pain” and was described by Weir Mitchell in soldiers wounded in the American Civil War. [[K7 s. 2018]] After a gunshot wound to a major nerve or other severe trauma, pain often begins immediately. [[K7 s. 2018]] Allodynia, hyperpathia, and vasomotor and sudomotor disturbances accompany it. [[K7 s. 2018]] Fear, anxiety, light, sound and touch can increase sympathetic tone and intensify pain. [[K7 s. 2018]]</p>
<p>The duration can range from days to months, and the pain may become permanent. [[K7 s. 2018]] In the upper limb the brachial plexus, especially the median nerve, is commonly affected, and in the lower limb the tibial part of the sciatic nerve. [[K7 s. 2018]]</p>
<h3>The goal of treatment is to restore movement</h3>
<ul><li><b>Early rehabilitation.</b> Some patients recover spontaneously, but without treatment the course can progress to severe, irreversible loss of function. [[K7 s. 2018]] A multidisciplinary approach is needed to prevent functional and psychological loss. [[K7 s. 2018]] Physiotherapy centres on active movement without weights and desensitisation exercises. [[K7 s. 2018]]</li>
<li><b>Role of blocks.</b> Sympathetic block and intravenous regional sympatholytic block facilitate physiotherapy with similar efficacy. [[K7 s. 2018]] Blocks can be continued until recovery or until the response plateaus, and many patients need 3–7 blocks. [[K7 s. 2018]] The book reports a probability of recovery of &gt;90% when treatment is started in the first month of symptoms, and states that the probability falls with delay. [[K7 s. 2018–2019]]</li>
<li><b>Stimulation.</b> Some patients benefit from transcutaneous electrical nerve stimulation (TENS). [[K7 s. 2019]] Spinal cord stimulation can be effective in the acute and chronic phases. [[K7 s. 2019]] Infusion through a tunnelled epidural catheter and extended trials of stimulation using a percutaneous electrode are being investigated to make physiotherapy easier to tolerate in the acute phase. [[K7 s. 2019]] A peripheral stimulator placed surgically over the injured major nerve can benefit many patients. [[K7 s. 2019]]</li>
<li><b>Sympathetically maintained pain.</b> Oral phenoxybenzamine (a non-selective α blocker) or prazosin (α₁ selective) can be useful. [[K7 s. 2019]] Because orthostatic hypotension may develop, the dose is increased gradually. [[K7 s. 2019]] Anticonvulsants and antidepressants may also help. [[K7 s. 2019]]</li>
<li><b>Refractory course.</b> In chronic cases, surgical sympathectomy often gives temporary relief, and sometimes a different pain syndrome appears. [[K7 s. 2019]] In pain resistant to drugs or interventions, an intravenous ketamine infusion under monitoring may produce a response. [[K7 s. 2019]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01d-zoster"><h2>Zoster and postherpetic neuralgia</h2>
<p class="intro">Varicella-zoster virus, which settles in the dorsal root ganglia during childhood chickenpox, remains latent, and when it reactivates, dermatomal pain and rash develop. [[K7 s. 2019]]</p>
${ag01dSekil('seyir','From the onset of pain to the period after the rash')}
<p>The T3–L3 dermatomes are most often involved, and the vesicles on an erythematous base are usually accompanied by severe pain. [[K7 s. 2019]] Pain often starts 48–72 hours before the rash, and the rash usually lasts 1–2 weeks. [[K7 s. 2019]] About one in three people has zoster during their lifetime. [[K7 s. 2019]] It can occur at any age but is more common in the elderly and in immunosuppressed people, and in healthy patients under 50 it is usually self-limiting. [[K7 s. 2019]]</p>
<ul><li><b>Acute phase.</b> Supportive treatment uses oral analgesics together with oral aciclovir, famciclovir, ganciclovir or valaciclovir. [[K7 s. 2019]] Antiviral treatment shortens the duration of the rash and speeds healing. [[K7 s. 2019–2020]] In an immunosuppressed patient, vesicles spreading beyond the dermatome suggest disseminated infection and require intravenous aciclovir. [[K7 s. 2020]]</li>
<li><b>After the rash has gone.</b> Persistence of severe radicular pain is called postherpetic neuralgia (PHN). [[K7 s. 2020]] The book gives its frequency as about 50% in patients over 50 years. [[K7 s. 2020]] The disabling pain can last months or years and is difficult to treat. [[K7 s. 2020]]</li>
<li><b>Evidence for prevention.</b> Whether oral corticosteroids given during acute zoster reduce the risk of PHN is uncertain. They may increase the risk of viral dissemination in immunosuppressed patients. [[K7 s. 2020]] Sympathetic block often markedly reduces acute pain, but its preventive effect on PHN is disputed. [[K7 s. 2020]] Some studies reported that PHN resolved in up to 80% of patients when sympathetic blocks were started within two months of rash onset. [[K7 s. 2020]] In established PHN, blocks and other treatments are usually ineffective. [[K7 s. 2020]]</li>
<li><b>Symptom control.</b> Antidepressants, anticonvulsants and TENS help some patients. [[K7 s. 2020]] Tricyclics can be particularly effective, but anticholinergic side effects limit their use. [[K7 s. 2020]] A 5% lidocaine patch applied to the most painful area gives relief, probably by reducing peripheral sensitisation at receptors and nerve endings. [[K7 s. 2020]]</li>
<li><b>Capsaicin.</b> The cream or the 8% patch can be useful, and the high-concentration patch is applied in a monitored setting. [[K7 s. 2020]] Applying eutectic mixture of local anaesthetics (EMLA) cream one hour before the patch can reduce the frequency and severity of capsaicin-related pain. [[K7 s. 2020]]</li>
<li><b>Prevention.</b> Epidural steroid has not been proven to prevent PHN. [[K7 s. 2020]] The book strongly recommends the zoster vaccine (Shingrix) for immunocompetent people aged 50 and over without contraindications. [[K7 s. 2020]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01d-bas"><h2>Headache: read the pattern of the attack</h2>
<p class="intro">Almost everyone has headaches, and although most attacks do not require medical attention, accompanying symptoms and signs that suggest a serious cause must always be asked about. [[K7 s. 2020–2021]]</p>
${ag01dSekil('atak','Match each headache to its site, duration and associated features')}
<p>In particular, the symptoms of migraine and tension-type headache can overlap. [[K7 s. 2021]]</p>
<details class="ag01d-tablo"><summary>Differential diagnosis of headache</summary><ul>
<li><b>Classic syndromes and vascular disease.</b> In addition to migraine, tension-type headache and cluster headache, consider temporal arteritis, stroke and venous thrombosis. [[K7 s. 2021]]</li>
<li><b>Neuralgias.</b> Pain arising from the trigeminal, glossopharyngeal or occipital nerve can occur. [[K7 s. 2021]]</li>
<li><b>Intracranial causes.</b> Tumour, cerebrospinal fluid leak, pseudotumour cerebri, meningitis and aneurysm are in the differential diagnosis. [[K7 s. 2021]]</li>
<li><b>Neighbouring structures.</b> Glaucoma, optic neuritis, allergic or bacterial sinus disease, temporomandibular joint disease and dental disease can present with headache. [[K7 s. 2021–2022]]</li>
<li><b>Substances and systemic disease.</b> Acute substance intake or withdrawal (caffeine, alcohol), viral (for example influenza), bacterial or fungal infections, hypoglycaemia, hypoxaemia and hypercapnia are possible causes. [[K7 s. 2022]]</li>
<li><b>Other causes.</b> Trauma and cold stimuli such as swallowing cold fluids can also produce pain. [[K7 s. 2022]]</li></ul></details>
<h3>Tension-type headache</h3><p>Band-like pain squeezing the head is often accompanied by tension in the neck muscles. [[K7 s. 2022]] It is frontal, temporal or occipital in location and is more often bilateral. [[K7 s. 2022]] Its intensity builds slowly and fluctuates, and it can last from hours to days. [[K7 s. 2022]] Emotional stress or depression may accompany it. [[K7 s. 2022]] Symptomatic treatment uses NSAIDs, paracetamol or both, and combined preparations may also contain caffeine. [[K7 s. 2022]]</p>
<h3>Migraine</h3><p>Throbbing pain may be accompanied by photophobia, scotoma, nausea and vomiting. [[K7 s. 2022]] Aura is a transient, focal neurological symptom and may be sensory, motor, visual or olfactory. [[K7 s. 2022]] In the book’s definition of classic migraine, an aura precedes the pain, whereas in common migraine there is no preceding aura. [[K7 s. 2022]]</p>
<p>An attack lasts 4–72 hours and is usually unilateral, although bilateral frontotemporal pain can also occur. [[K7 s. 2022–2023]] In children both sexes are equally affected, whereas in young adults women are affected more often, and a family history is common. [[K7 s. 2023]] Odours, foods and drinks such as red wine, menstruation and lack of sleep can trigger it, and sleep usually relieves the pain. [[K7 s. 2023]] Disturbances of vasomotor function, of autonomic function linked to serotonergic brainstem systems, and of trigeminal nucleus function may play a role. [[K7 s. 2023]]</p>
<ul><li><b>Rapid treatment of the attack.</b> The book’s options are oxygen, subcutaneous sumatriptan 6 mg, intramuscular or subcutaneous dihydroergotamine 1 mg, intravenous lidocaine 100 mg, nasal butorphanol 1–2 mg and sphenopalatine ganglion block. [[K7 s. 2023]]</li>
<li><b>Other routes of administration.</b> Zolmitriptan, sumatriptan and dihydroergotamine can be given as a nasal spray. [[K7 s. 2023]] The oral 5-HT₁B/₁D agonists include almotriptan, frovatriptan, naratriptan, rizatriptan, eletriptan and sumatriptan. [[K7 s. 2023]]</li>
<li><b>Prophylaxis.</b> β blockers, calcium channel blockers, valproic acid, amitriptyline and onabotulinumtoxinA injections can be used. [[K7 s. 2023]] In 2018 the FDA approved erenumab, fremanezumab and galcanezumab, which target the CGRP pathway, for preventive treatment. [[K7 s. 2023]]</li></ul>
<h3>Cluster headache</h3><p>Unilateral burning or boring pain around the eye can wake the patient from sleep. [[K7 s. 2023]] Attacks, each lasting 30–120 minutes, recur 1–3 times a day for 4–8 weeks. [[K7 s. 2023]] Remissions lasting a year are common, but a chronic course without remission is also possible. [[K7 s. 2023]]</p>
<p>Typical associated features include a red, watering eye, nasal congestion, ptosis and Horner’s syndrome. [[K7 s. 2023]] 90% of patients are men. [[K7 s. 2023]] Oxygen and sphenopalatine block can be used in the attack, and lithium, a short course of steroid and verapamil for prophylaxis. [[K7 s. 2023]]</p></section>
<section class="wrap blk ders-sec" id="ag01d-yuz"><h2>Dull pain in the temple or an electric shock in the face?</h2>
<p class="intro">In temporal arteritis the pain develops over hours, whereas in trigeminal neuralgia a single attack of pain lasts seconds to minutes. [[K7 s. 2024]]</p>
${ag01dSekil('yuz','Site of pain in the temple, cheek and jaw')}
${ag01dSekil('temas','Vascular contact where the trigeminal nerve emerges')}
<ul><li><b>Temporal arteritis.</b> This is inflammation of the extracranial arteries, and the pain may be unilateral or bilateral. [[K7 s. 2024]] The temple is involved in at least 50% of patients, and the scalp is often tender. [[K7 s. 2024]] The pain is usually dull, sometimes stabbing, and may worsen at night or in cold weather. [[K7 s. 2024]] Polymyalgia rheumatica, fever and weight loss often accompany it. [[K7 s. 2024]]</li>
<li><b>Risk to vision.</b> It occurs especially over the age of 55, the annual incidence is about 1/10,000, and it is slightly more common in women. [[K7 s. 2024]] Because involvement of the ophthalmic artery can lead to blindness, early diagnosis and steroid treatment are important. [[K7 s. 2024]]</li>
<li><b>Trigeminal neuralgia (tic douloureux).</b> Unilateral, electric-shock-like pain, especially in the V2 or V3 territory, can be triggered by touching a specific point. [[K7 s. 2024]] Spasm may occur in the facial muscles. [[K7 s. 2024]] It occurs in middle and old age, and the female-to-male ratio is 2:1. [[K7 s. 2024]] <a href="#/dersler/anatomi/06b">The trigeminal ganglion and its branches</a></li>
<li><b>Cause and treatment.</b> Compression of the trigeminal nerve by the superior cerebellar artery where the nerve emerges from the brainstem, multiple sclerosis and cerebellopontine angle tumour are common causes. [[K7 s. 2024]] The first choice is carbamazepine, which carries a risk of agranulocytosis. [[K7 s. 2024]] If an adequate dose cannot be tolerated, phenytoin or baclofen in particular can be added. [[K7 s. 2024]] If there is no response to drugs, the options are glycerol injection, radiofrequency ablation, balloon compression of the Gasserian ganglion and microvascular decompression of the trigeminal nerve. [[K7 s. 2024]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01d-karin"><h2>Identify the source of chronic abdominal pain</h2>
<p class="intro">Somatosensory pain arising from the abdominal wall, visceral pain and pain of central origin can respond to different treatments. [[K7 s. 2024–2025]]</p>
${ag01dSekil('karin','From the response to the block to the likely source')}
<p>A differential epidural block can clarify the dominant source, but it is rarely used because it takes time and is difficult to interpret. [[K7 s. 2024]] When an abdominal wall source is suspected, an ultrasound-guided transversus abdominis plane (TAP) block can contribute to diagnosis and treatment. [[K7 s. 2024–2025]] <a href="#/dersler/klinik/23h">Anatomy and technique of abdominal wall blocks</a></p>
<ul><li><b>Pain from the wall.</b> Anterior cutaneous abdominal nerve block or injection of trigger points in the abdominal wall are other treatment options. [[K7 s. 2025]]</li>
<li><b>If the TAP block gives no relief.</b> If the pain is unchanged for the duration of the local anaesthetic, both visceral and central origins are possible. [[K7 s. 2025]]</li>
<li><b>Visceral origin.</b> The patient may benefit from a coeliac or splanchnic nerve block, after which splanchnic radiofrequency ablation can be considered. [[K7 s. 2025]]</li>
<li><b>Central origin.</b> A response may be obtained with multidisciplinary treatment including counselling and biofeedback training. [[K7 s. 2025]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01d-kanser"><h2>Cause, severity and route of administration in cancer pain</h2>
<p class="intro">The pain of a patient with cancer may arise from the primary tumour, metastasis, nerve compression, infection, or from surgery, chemotherapy and radiotherapy. [[K7 s. 2025]]</p>
<table class="tbl"><caption>Steps of oral analgesia in cancer pain [[K7 s. 2025]]</caption><thead><tr><th scope="col">Pain</th><th scope="col">Drug class</th><th scope="col">Examples in K7</th></tr></thead><tbody>
<tr><th scope="row">Mild</th><td>Non-opioid</td><td>Aspirin, paracetamol or an NSAID [[K7 s. 2025]]</td></tr>
<tr><th scope="row">Moderate</th><td>“Weak” opioid</td><td>Codeine or oxycodone [[K7 s. 2025]]</td></tr>
<tr><th scope="row">Severe</th><td>Strong opioid</td><td>Morphine or hydromorphone [[K7 s. 2025]]</td></tr></tbody></table>
${ag01dSekil('basamak','When is the oral analgesic ladder sufficient?')}
<p>The pain may also be due to an acute or chronic disease unrelated to cancer. [[K7 s. 2025]] In the assessment, consider together the type and stage of the tumour, the presence of metastases and the treatments given. [[K7 s. 2025]] Surgery, radiotherapy, chemotherapy and comprehensive palliative care can prolong survival. [[K7 s. 2029]] During cancer survivorship, acute or chronic pain may occur from causes such as radiation fibrosis or chemotherapy-induced peripheral neuropathy. [[K7 s. 2029]]</p>
<ul><li><b>Oral analgesic ladder.</b> Most cancer pain can be managed with oral analgesics. [[K7 s. 2025]] The book presents the WHO approach as aspirin, paracetamol or an NSAID for mild pain, codeine or oxycodone for moderate pain, and morphine or hydromorphone for severe pain. [[K7 s. 2025]]</li>
<li><b>Timing and route.</b> In most cases, treatment is given at regular intervals, with additional short-acting medication available for breakthrough pain. [[K7 s. 2025]] If the pain is refractory, the patient cannot take drugs by mouth, or enteral absorption is inadequate, parenteral treatment is needed. [[K7 s. 2025]]</li>
<li><b>Adjuvants.</b> Antidepressants and anticonvulsants can potentiate analgesia and reduce opioid-related side effects. [[K7 s. 2025]] <a href="#/dersler/farmakoloji/10a">Opioid receptors and morphine</a></li>
<li><b>Intrathecal route.</b> Intrathecal drug delivery systems can improve analgesia and ease side effects by reducing the need for oral or intravenous drugs. [[K7 s. 2025]] Various agents have been investigated, and opioids have been used alone or with other drugs. [[K7 s. 2025]]</li>
<li><b>Ziconotide.</b> As a directly acting N-type calcium channel blocker, it can be useful in refractory pain or as a first choice. [[K7 s. 2025–2026]] When given intrathecally, it reduces the release of substance P from the presynaptic terminal in the dorsal horn of the spinal cord. [[K7 s. 2026]] Auditory hallucinations and worsening of existing depression or psychosis are dose-related, and marked withdrawal is not seen with abrupt cessation. [[K7 s. 2026]]</li>
<li><b>Other interventions.</b> Nerve block with local anaesthetic and steroid or with a neurolytic solution, radiofrequency ablation and neuromodulation can be used. [[K7 s. 2029–2030]] Psychological interventions, physiotherapy, occupational therapy and acupuncture are multidisciplinary options. [[K7 s. 2030]]</li></ul>
<h3>Drug tables</h3><p>Open the drug class you want to compare. Do not use these tables to calculate opioid conversion or a personal starting dose. The values belong to the tables in the 2022 edition of K7. [[K7 s. 2026–2029]]</p>
<p>The maximum paracetamol dose given in the table differs from the recommendation in the text. [[K7 s. 2026–2030]] <a href="#/dersler/agri/01e">The explanation of the paracetamol dose limit in the text</a></p>
${ag01dIlaclar}
<div class="note plain"><b>Atlas note.</b> The book’s opioid table lists dextropropoxyphene among the options. Current status: the drug was withdrawn from the market in Europe and the USA in 2009–2010 because of cardiotoxicity.</div>
</section>
<section class="wrap blk ders-sec" id="ag01d-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01d-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01d-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><b>Opening question</b><p>Which diagnosis do you consider when severe radicular pain persists in the same area although the zoster rash has healed? [[K7 s. 2020]] How would you explain the goal of treatment in the acute phase and your current options?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>I place the pain before the rash, the vesicular phase and the radicular pain that persists after the rash in chronological order. [[K7 s. 2019–2020]]</li>
<li>In acute zoster I provide analgesia and aim to shorten the duration of the rash with antiviral treatment. [[K7 s. 2019–2020]] If there is spread outside the dermatome in an immunosuppressed person, intravenous aciclovir is needed. [[K7 s. 2020]]</li>
<li>Pain that persists after the rash has gone is consistent with PHN, and in established neuralgia the benefit of sympathetic block is usually limited. [[K7 s. 2020]]</li>
<li>I consider a 5% lidocaine patch on the most painful area, an anticonvulsant, an antidepressant or TENS. [[K7 s. 2020]] The 8% capsaicin patch requires monitoring. [[K7 s. 2020]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Put the rash in the middle of the timeline, and mark the 48–72 hours of prodromal pain, the 1–2 weeks of rash and the possible PHN period. [[K7 s. 2019–2020]]</div>
<div class="note plain"><b>Further questions</b><ul><li>In acute zoster, how does the evidence differ between providing analgesia with a sympathetic block and preventing PHN? [[K7 s. 2020]]</li><li>When and for what purpose can EMLA be applied before a capsaicin patch? [[K7 s. 2020]]</li><li>Who qualifies for vaccination under the book’s recommendation in terms of age and immune status? [[K7 s. 2020]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="ag01d-ozet"><h2>Summary</h2><ul class="ozet">
<li>In diabetic neuropathy, the distribution of nerve involvement helps identify which functions are impaired, and in CRPS documented nerve injury helps determine the type of the syndrome. [[K7 s. 2017]]</li>
<li>In zoster, radicular pain may remain while the rash recedes, and established PHN is difficult to treat. [[K7 s. 2020]]</li>
<li>In headache, the duration of the attack and its accompaniments guide the differential diagnosis, and in temporal arteritis visual loss makes early treatment important. [[K7 s. 2022–2024]]</li>
<li>In abdominal pain not relieved by a TAP block, both visceral and central sources are considered. [[K7 s. 2025]]</li>
<li>In cancer pain, complement regular analgesia with a short-acting drug for breakthrough pain. [[K7 s. 2025]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01d"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/agri/01c">← Entrapment syndromes, myofascial pain, fibromyalgia and low back pain</a><a href="#/dersler/agri/01e">Next: Pharmacological treatment of chronic pain →</a></nav></section>`,
};
