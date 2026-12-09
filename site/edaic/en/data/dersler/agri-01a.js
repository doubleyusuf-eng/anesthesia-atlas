VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01a-1'] = {
  no: 1, kok: 'Source and course of acute pain', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 1971–1974]]',
  onermeler: [
    { t: 'The site of deep somatic pain is independent of stimulus duration.', d: false, n: 'With prolonged elbow trauma, pain may spread to the whole arm. [[K7 s. 1971]]' },
    { t: 'True visceral pain is often felt in the midline.', d: true, n: 'True visceral pain is usually dull, diffuse and midline. [[K7 s. 1972]]' },
    { t: 'Six months must pass before pain can be classified as chronic.', d: false, n: 'The criterion is persistence beyond the usual healing time, which is typically 1–6 months. [[K7 s. 1973]]' },
    { t: 'Parietal pain may be felt at a distant site.', d: true, n: 'Pain arising from a parietal surface may stay local or be referred. [[K7 s. 1972]]' },
    { t: 'Peripheral nociceptor activation is the defining feature of neuropathic pain.', d: false, n: 'Neuropathic pain is due to damage to, or an acquired disorder of, peripheral or central neural structures. [[K7 s. 1971]]' },
  ],
};
VERI.sorular['ag01a-2'] = {
  no: 2, kok: 'Transmission in the dorsal horn', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 1978–1981]]',
  onermeler: [
    { t: 'Pain fibres may run caudally in Lissauer\'s tract before synapsing.', d: true, n: 'Fibres may ascend or descend one to three segments before synapsing in the ipsilateral dorsal horn. [[K7 s. 1978]]' },
    { t: 'Nociceptive-specific lamina I neurones have wide receptive fields.', d: false, n: 'These neurones have limited somatic receptive fields. [[K7 s. 1979]]' },
    { t: 'Repeated stimuli of the same intensity can increase the firing rate of the WDR neurone.', d: true, n: 'During wind-up, the response to a constant-intensity stimulus progressively grows. [[K7 s. 1979]]' },
    { t: 'Visceral afferents terminate primarily in lamina V.', d: true, n: 'Visceral afferents terminate mainly in lamina V and, to a lesser extent, in lamina I. [[K7 s. 1981]]' },
    { t: 'Preganglionic sympathetic neurone cell bodies are located in lamina II.', d: false, n: 'These cell bodies lie in the intermediolateral column, lamina VII. [[K7 s. 1981]]' },
  ],
};
VERI.sorular['ag01a-3'] = {
  no: 3, kok: 'Ascending pathways and perception', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 1982–1984]]',
  onermeler: [
    { t: 'Most spinothalamic axons cross after reaching the thalamus.', d: false, n: 'Most fibres cross in the anterior commissure close to the level of the dermatome of origin. [[K7 s. 1982]]' },
    { t: 'The lateral spinothalamic tract carries information about the duration of pain.', d: true, n: 'This tract contributes to discriminating duration, location and intensity. [[K7 s. 1982]]' },
    { t: 'The spinocervical tract ascends uncrossed to the lateral cervical nucleus.', d: true, n: 'From this nucleus, transmission continues to the contralateral thalamus. [[K7 s. 1983]]' },
    { t: 'Some fibres in the dorsal column respond to pain.', d: true, n: 'These fibres ascend ipsilaterally and medially. [[K7 s. 1983–1984]]' },
    { t: 'There is a projection from the medial thalamic nuclei to the anterior cingulate gyrus.', d: true, n: 'This connection of the intralaminar and medial nuclei may contribute to the emotional burden of pain. [[K7 s. 1984]]' },
  ],
};

const AG01A_DALLAR = {
  basvuru: [
    { ad: 'Conservative care', dugum: ['Cause identified','Conservative treatment','Response monitored'], metin: 'Pain is the most common reason for seeking medical attention. [[K7 s. 1967]] The cause may be a relatively benign condition, acute trauma, myocardial ischaemia, degeneration or malignancy. [[K7 s. 1967]] In most patients, conservative treatment following diagnosis is sufficient. [[K7 s. 1967]]' },
    { ad: 'Specialist opinion', dugum: ['Initial assessment','Pain specialist','Shared treatment plan'], metin: 'In some patients, referral to a pain specialist improves outcomes and makes more efficient use of healthcare resources. [[K7 s. 1967]] Others require surgery. [[K7 s. 1967]]' },
    { ad: 'Persistent pain', dugum: ['Serious causes are sought','Surgery if needed','Pain is reassessed'], metin: 'The source of pain may remain unclear even after initial investigations have excluded life-threatening causes. [[K7 s. 1967]] Even when indicated, surgery may not relieve the pain or may lead to a new pain syndrome. [[K7 s. 1967]]' },
  ],
  sinif: [
    { ad: 'Mechanism', dugum: ['Which structure is affected?','Nociceptor activation','Nociceptive pain'], metin: 'Stimulation or sensitisation of peripheral nociceptors causes nociceptive pain. [[K7 s. 1971]] Damage to, or an acquired disorder of, peripheral or central nervous structures causes neuropathic pain. [[K7 s. 1971]]' },
    { ad: 'Cause', dugum: ['Which disease is causing the pain?','Arthritis or cancer','Aetiological classification'], metin: 'Arthritis pain and cancer pain are examples in which pain is named after the underlying disease. [[K7 s. 1971]]' },
    { ad: 'Region', dugum: ['Where is it felt?','Head or lower back','Regional classification'], metin: 'Headache and low back pain indicate the site of the sensation. [[K7 s. 1971]] Knowing the mechanism, cause and site helps in choosing treatment methods and drugs. [[K7 s. 1971]]' },
  ],
  kaynak: [
    { ad: 'Skin', dugum: ['Skin or mucosa','Sharp, pricking pain','Well localised'], metin: 'Superficial somatic pain from the skin, subcutaneous tissue or mucosa may be pricking, sharp, throbbing or burning. [[K7 s. 1971]]' },
    { ad: 'Deep tissue', dugum: ['Muscle, tendon, bone, joint','Dull ache','Less well-defined borders'], metin: 'In deep somatic pain, both the intensity and the duration of the stimulus affect how well the pain can be localised. [[K7 s. 1971]]' },
    { ad: 'Viscera', dugum: ['True visceral pain','Dull and diffuse','Usually midline'], metin: 'Pain arising from viscera may be accompanied by nausea, vomiting, sweating and changes in blood pressure or heart rate. [[K7 s. 1972]]' },
    { ad: 'Parietal surface', dugum: ['Membrane covering the organ','Sharp, stabbing','Local or referred'], metin: 'Disease involving the parietal pleura, pericardium or peritoneum, or organ dysfunction, can cause acute visceral pain. [[K7 s. 1972]] Parietal pain may be felt around the organ or at a distance. [[K7 s. 1972]]' },
  ],
  kronik: [
    { ad: 'Nociceptive', dugum: ['Rheumatoid arthritis','Musculoskeletal source','Predominantly nociceptive'], metin: 'In musculoskeletal diseases such as osteoarthritis and rheumatoid arthritis, pain is largely nociceptive. [[K7 s. 1974]]' },
    { ad: 'Neuropathic', dugum: ['Nerve or root lesion','Paroxysms and burning','Neuropathic component'], metin: 'Neuropathic pain classically comes in paroxysms, is stabbing or burning, and may be accompanied by hyperpathia. [[K7 s. 1973–1974]]' },
    { ad: 'Mixed', dugum: ['Cancer or low back pain','More than one mechanism','Mixed pain'], metin: 'In cancer, and especially in chronic low back pain persisting after surgery, nociceptive and neuropathic components often coexist. [[K7 s. 1974]]' },
  ],
  yol: [
    { ad: 'First neurone', dugum: ['Peripheral tissue','Dorsal root ganglion','Ipsilateral dorsal horn'], metin: 'The cell body lies in the dorsal root ganglion in the intervertebral foramen. Its single axon divides into two branches. [[K7 s. 1974]] One branch innervates the peripheral tissue, while the other enters the dorsal horn of the spinal cord. [[K7 s. 1974]]' },
    { ad: 'Second neurone', dugum: ['Dorsal horn','Crosses in the anterior commissure','Contralateral thalamus'], metin: 'The axon of the second-order neurone usually crosses the midline near the spinal level corresponding to the dermatome of entry and ascends in the contralateral anterolateral white matter. [[K7 s. 1982]]' },
    { ad: 'Third neurone', dugum: ['Thalamic nucleus','Internal capsule and corona radiata','Somatosensory cortex'], metin: 'The signal relayed in the thalamus reaches the postcentral gyrus via the internal capsule and corona radiata. [[K7 s. 1974]] Pain is perceived and its location discriminated in the cortex. [[K7 s. 1984]]' },
  ],
  hedef: [
    { ad: 'Lateral pathway', dugum: ['Lateral spinothalamic tract','Ventral posterolateral nucleus','Location, intensity, duration'], metin: 'The neospinothalamic tract projects mainly to the ventral posterolateral nucleus of the thalamus and conveys the discriminative features of pain. [[K7 s. 1982]]' },
    { ad: 'Medial pathway', dugum: ['Medial spinothalamic tract','Medial thalamus','Autonomic and emotional response'], metin: 'The paleospinothalamic tract takes part in transmitting the unpleasant emotional and autonomic components of pain. [[K7 s. 1982]]' },
    { ad: 'Descending system', dugum: ['Some of the ascending fibres','Periaqueductal grey','Descending modulation'], metin: 'Fibres projecting to the periaqueductal grey may form an important link between ascending transmission and the descending pain pathways. [[K7 s. 1982]]' },
    { ad: 'Arousal', dugum: ['Spinothalamic collaterals','Reticular system and hypothalamus','Arousal response'], metin: 'Collaterals to the reticular activating system and hypothalamus probably contribute to the arousal response that accompanies pain. [[K7 s. 1982]]' },
  ],
  ipuclari: [
    { ad: 'History', dugum: ['Where and when?','Quality and course','Previous treatments'], metin: 'The history covers site, onset, quality, aggravating and relieving factors, previous treatments and how symptoms have changed over time. [[K7 s. 1965]]' },
    { ad: 'Psychosocial', dugum: ['Cause cannot be explained','Severity may be disproportionate','Psychosocial assessment'], metin: 'Psychosocial assessment is useful when the medical evaluation does not explain the cause, when the severity is out of proportion to the disease or injury, or when psychological or social problems are prominent. [[K7 s. 1965]]' },
    { ad: 'Choice of treatment', dugum: ['Severe, refractory cancer pain','Treatment inadequate or side effects unacceptable','Neurolytic block'], metin: 'A neurolytic block is indicated in severe, refractory cancer pain when usual treatments are inadequate or cause unacceptable side effects. [[K7 s. 1966]]' },
  ],
  lif: [
    { ad: 'C fibre', dugum: ['Nociceptive C fibre','Mainly I and II','Less input to V'], metin: 'Most C fibres send branches to second-order neurones in laminae I and II or terminate there. Fewer fibres reach lamina V. [[K7 s. 1981]]' },
    { ad: 'Aδ fibre', dugum: ['Nociceptive Aδ fibre','Mainly I and V','Less input to X'], metin: 'Aδ fibres synapse mainly in I and V and, to a lesser extent, in X. [[K7 s. 1981]]' },
    { ad: 'Visceral input', dugum: ['Input from the viscera','Mainly V','Less input to I'], metin: 'Visceral afferents project mainly to lamina V and to a lesser extent to lamina I. Visceral and somatic inputs converge in both laminae. [[K7 s. 1981]]' },
  ],
};
SAYFALAR['dersler/agri/01a'] = {
  grup: 'dersler', eyebrow: 'Pain · Chapter 1 · Lesson 01a', baslik: 'Definition, classification and pathways of pain',
  lede: 'If the patient points to the shoulder, is the shoulder the source? Consider the quality and duration of the pain and the nerve pathway it follows.',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson"><button type="button" data-scroll="ag01a-bakim">Presentation</button><button type="button" data-scroll="ag01a-tanim">Pain experience</button><button type="button" data-scroll="ag01a-akut">Acute pain</button><button type="button" data-scroll="ag01a-sure">Chronic pain</button><button type="button" data-scroll="ag01a-iletim">Transmission</button><button type="button" data-scroll="ag01a-boynuz">Dorsal horn</button><button type="button" data-scroll="ag01a-cikis">Ascending pathways</button><button type="button" data-scroll="ag01a-korteks">Cortex</button><button type="button" data-scroll="ag01a-klinik">Clinical patterns</button><button type="button" data-scroll="ag01a-p1">Part I</button><button type="button" data-scroll="ag01a-p2">Part II</button><button type="button" data-scroll="ag01a-ozet">Summary</button></nav>
<section class="wrap blk ders-sec" id="ag01a-bakim"><h2>The first distinction in a patient presenting with pain</h2>
<p class="intro">Before defining pain, ask this question: when the underlying cause is identified and treated, does the pain also subside?</p>
<ul>${AG01A_DALLAR.basvuru.map(d => '<li><b>' + d.ad + '.</b> ' + d.metin + '</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Is there a response to conservative treatment?</h3></div><div data-viz="ag01a_basvuru"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Pain medicine covers the care of inpatients and outpatients throughout the whole perioperative period and in non-surgical disease. [[K7 s. 1967]] The acute pain service is mostly provided in hospitals and day-surgery centres to people after surgery or with acute medical illness. [[K7 s. 1967]] Patients with chronic pain, by contrast, are almost always seen in the outpatient clinic. [[K7 s. 1967–1968]]</p>
<p>A patient with cancer may need both short-term and long-term treatment, sometimes as an inpatient and sometimes as an outpatient. [[K7 s. 1968]] This example shows why the boundary between acute and chronic pain services is not clear-cut in practice. [[K7 s. 1968]]</p>
<h3>Who plans the care?</h3><p>The most effective approaches are multidisciplinary. [[K7 s. 1968]] One or more doctors conduct the initial examination, make the diagnosis and plan treatment with other healthcare professionals. [[K7 s. 1968]] Specialists in physical medicine and rehabilitation, surgery, internal medicine, oncology, psychiatry and neurology may take part in this assessment. [[K7 s. 1968]]</p>
<p>Nurses, psychologists, physiotherapists, and acupuncture and hypnosis practitioners may contribute to the team. [[K7 s. 1968]] An anaesthetist trained in pain medicine has an advantage in coordination because of experience with surgical, obstetric, paediatric and medical patients, knowledge of clinical pharmacology, and knowledge of peripheral or central blocks. [[K7 s. 1968]]</p></section>

<section class="wrap blk ders-sec" id="ag01a-tanim"><h2>How are the pain experience and nociception distinguished?</h2>
<p class="intro">Pain is an unpleasant sensory and emotional experience associated with, or resembling that associated with, actual or potential tissue damage. [[K7 s. 1968–1969]]</p>
<ul>${AG01A_DALLAR.sinif.map(d => '<li><b>' + d.ad + '.</b> ' + d.metin + '</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>The two fibres that carry pain</h3></div><div data-viz="ag01a_sinif"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The IASP definition addresses the physiological sensory component together with the person's emotional and psychological experience. [[K7 s. 1969]] People may react differently to the same stimulus, and the same person's response may change over time. [[K7 s. 1969]] Age and sex are related to perception, experience and coping styles. [[K7 s. 1969]] Some sex-related differences in brain activation and imaging patterns diminish with age and disappear after the age of 40 years. [[K7 s. 1969]]</p>
<p>In the word <b>nociception</b>, the Latin <i>noci</i> denotes harm or injury, and the term refers to the response of the nervous system to a traumatic or noxious stimulus. [[K7 s. 1969]] Pain can be felt without a continuing noxious stimulus. [[K7 s. 1969]] In acute pain nociception predominates, whereas chronic pain may or may not depend on nociceptive input, and psychological or behavioural factors can become important. [[K7 s. 1969]]</p>
<aside class="note plain"><b>Atlas note.</b> The book states that nociception always produces pain. [[K7 s. 1969]] In fact, nociceptive activity can occur without a conscious pain experience (e.g. under general anaesthesia); pain and nociception are separate phenomena.</aside>
<p>In normal transmission, specialised receptor neurones detect the stimulus, convert it into a neural signal and carry it to the central nervous system. [[K7 s. 1968]] In epicritic sensation, light touch, pressure, proprioception and temperature discrimination are carried by low-threshold receptors and mostly by thickly myelinated fibres. [[K7 s. 1968]] In protopathic pain sensation, signals from high-threshold nociceptors are carried by thinly myelinated Aδ fibres and unmyelinated C fibres. [[K7 s. 1968]]</p>
<h3>Which term is used at the bedside?</h3><table class="ag01a-tablo"><thead><tr><th scope="col">Stimulus or finding</th><th scope="col">Clinical term and meaning</th></tr></thead><tbody>
<tr><th scope="row">Pain in response to a normally painless stimulus</th><td>In allodynia, a stimulus that does not normally provoke pain is perceived as pain. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Altered perceived intensity of a painful stimulus</th><td>In hyperalgesia the response to a noxious stimulus is increased; in hypalgesia (hypoalgesia) the response to, for example, a pinprick is decreased. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Altered perceived intensity of a mild stimulus</th><td>In hyperaesthesia the response to a mild stimulus is increased; in hypaesthesia (hypoaesthesia) skin sensations such as touch, pressure or temperature are decreased. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Persists after the stimulus has ended</th><td>In hyperpathia, hyperaesthesia, allodynia and hyperalgesia coexist, usually with an exaggerated response and a sensation that persists after the stimulus. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Loss of perception</th><td>Analgesia is the absence of pain perception, anaesthesia the loss of all sensation. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Pain in a numb area</th><td>In anaesthesia dolorosa, the area with sensory loss is nevertheless painful. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Unusual sensation</th><td>Paraesthesia is perceived without an apparent stimulus, whereas dysaesthesia is an unpleasant or abnormal sensation, evoked or spontaneous. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Nerve and root</th><td>Neuralgia is pain in the distribution of a nerve or group of nerves, and radiculopathy is dysfunction of one or more nerve roots. [[K7 s. 1970]]</td></tr>
</tbody></table></section>

<section class="wrap blk ders-sec" id="ag01a-akut"><h2>Source and localisation in acute pain</h2>
<p class="intro">Acute pain develops with injury, disease, or disturbed muscle or visceral function, and is almost always nociceptive. [[K7 s. 1971]]</p>
<div class="viz"><div class="viz-head"><h3>Select a tissue and compare the quality and site of the pain</h3></div><div data-viz="ag01a_kaynak">${AG01A_DALLAR.kaynak.map(d => '<p><b>' + d.ad + '.</b> ' + d.metin + '</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p>Nociceptive pain serves to detect, locate and limit tissue damage. [[K7 s. 1971]] The sequence is conversion of the stimulus into a signal (transduction), its conduction (transmission), its regulation (modulation) and its perception. [[K7 s. 1971]] Modulation may suppress or amplify transmission at the peripheral nociceptor, in the spinal cord or in supraspinal structures. [[K7 s. 1964]] <a href="#/dersler/fizyoloji/60">Follow these steps in the physiology of pain.</a></p>
<p>Acute pain is typically accompanied by a systemic neuroendocrine stress response proportionate to its severity. [[K7 s. 1971]] Moderate or severe acute pain, wherever it is located, can affect the function of almost every organ and can adversely affect perioperative recovery and outcomes. [[K7 s. 1965]] Common causes are trauma, surgery, labour, myocardial infarction, pancreatitis and renal stones. [[K7 s. 1971]] Most acute pain resolves within days or weeks, spontaneously or with treatment. [[K7 s. 1971]] If healing is impaired or treatment is inadequate, the pain may become chronic. [[K7 s. 1971]]</p>
<div class="card"><h3>Case card · The patient pointing to the elbow</h3><p>With mild, brief joint trauma, the patient localises the pain to the elbow. [[K7 s. 1971]] With more severe or prolonged trauma, pain arising from the same joint may be felt in the whole arm. [[K7 s. 1971]] This change shows the role of stimulus characteristics in the localisation of deep somatic pain. [[K7 s. 1971]]</p></div>
<h3>The organ, or the surface covering it?</h3><p>When describing visceral pain, state both the source and the site where it is felt. [[K7 s. 1972]] The four possibilities are local true visceral pain, local parietal pain, referred visceral pain and referred parietal pain. [[K7 s. 1972]]</p>
<p>Embryonic development and tissue migration, together with visceral and somatic afferents converging centrally on the same neurones, explain the patterns of pain referred to the skin. [[K7 s. 1972]] Pain from the pleura or peritoneum covering the centre of the diaphragm is often referred to the neck and shoulder, whereas pain from peripheral parietal surfaces is referred to the chest or upper abdominal wall. [[K7 s. 1972]]</p>
<div class="viz"><div class="viz-head"><h3>Which surface of the diaphragm is painful?</h3></div><div data-viz="ag01a_yansima"><p>When the peritoneum or pleura covering the centre of the diaphragm is stimulated, the patient may point to the neck and shoulder region. [[K7 s. 1972]] The cutaneous correlate of this pattern is C4. [[K7 s. 1973]]</p><p>When the source is the parietal surface around the periphery of the diaphragm, the pain may be referred to the chest wall or upper abdominal wall. [[K7 s. 1972]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<details><summary>Referred pain dermatomes by organ</summary><table class="ag01a-tablo"><thead><tr><th scope="col">Source</th><th scope="col">Cutaneous dermatome of referral</th></tr></thead><tbody>
<tr><th scope="row">Centre of the diaphragm</th><td>C4 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Lung</th><td>T2–T6 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Aorta</th><td>T1–L2 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Heart</th><td>T1–T4 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Oesophagus</th><td>T3–T8 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Pancreas and spleen</th><td>T5–T10 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Stomach, liver and gallbladder</th><td>T6–T9 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Adrenal glands</th><td>T8–L1 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Small intestine</th><td>T9–T11 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Colon</th><td>T10–L1 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Kidney, ovary and testis</th><td>T10–L1 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Ureter</th><td>T10–T12 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Uterus</th><td>T11–L2 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Bladder and prostate</th><td>S2–S4 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Urethra and rectum</th><td>S2–S4 [[K7 s. 1973]]</td></tr>
</tbody></table></details></section>

<section class="wrap blk ders-sec" id="ag01a-sure"><h2>Duration and mechanism in chronic pain</h2>
<p class="intro">Pain is considered chronic when it persists beyond the usual course of an acute illness or the expected tissue healing time, which is typically 1–6 months. [[K7 s. 1973]]</p>
<ul>${AG01A_DALLAR.kronik.map(d => '<li><b>' + d.ad + '.</b> ' + d.metin + '</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Where does the pain signal start?</h3></div><div data-viz="ag01a_kronik"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Peripheral, central and psychological mechanisms may act together. [[K7 s. 1965]] Psychological factors and the environment often play an important role. [[K7 s. 1973]] The neuroendocrine stress response that accompanies pain may diminish or disappear, while sleep and mood disorders may become prominent. [[K7 s. 1973]]</p>
<ul><li><b>Peripheral nerve, root and dorsal root ganglion.</b> Diabetic neuropathy, causalgia, phantom limb pain and postherpetic neuralgia are examples of peripheral neural origin. [[K7 s. 1974]]</li>
<li><b>Central nervous system.</b> Stroke, spinal cord injury and multiple sclerosis can cause pain, and in neural disease the pain is predominantly neuropathic. [[K7 s. 1974]]</li>
<li><b>Other common sources.</b> Musculoskeletal diseases, chronic visceral diseases and cancer also cause chronic pain. [[K7 s. 1974]]</li>
<li><b>Deafferentation.</b> Pain can arise with loss of sensory input to the central nervous system, for example after amputation. [[K7 s. 1974]]</li>
<li><b>Sympathetically maintained pain.</b> This term indicates that the sympathetic system plays an important role in sustaining the pain. [[K7 s. 1974]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01a-iletim"><h2>Which neurones run from the periphery to the cortex?</h2>
<p class="intro">A pain signal from the trunk is relayed in the dorsal horn and the thalamus along the classical pathway. [[K7 s. 1974]]</p>
<div class="viz"><div class="viz-head"><h3>Follow the relay from the first neurone to the third</h3></div><div data-viz="ag01a_yol">${AG01A_DALLAR.yol.map(d => '<p><b>' + d.ad + '.</b> ' + d.metin + '</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p>At cervical, thoracic, lumbar and sacral levels, most first-order neurones enter through the dorsal sensory root. [[K7 s. 1978]] The entry of some unmyelinated C fibres through the ventral motor root explains why pain can persist after the dorsal root is cut and why pain is felt when the ventral root is stimulated. [[K7 s. 1978]]</p>
<p>Besides the second-order neurone, the primary afferent entering the dorsal horn can synapse with interneurones, sympathetic neurones and anterior horn motor neurones. [[K7 s. 1978]] On entering the spinal cord, thickly myelinated fibres lie medially and thin unmyelinated fibres laterally. [[K7 s. 1978]] Pain fibres may ascend or descend one to three segments in Lissauer's tract, then make connections in the ipsilateral dorsal horn grey matter. [[K7 s. 1978]] Transmission to the second-order neurone often occurs via an interneurone. [[K7 s. 1978]]</p>
<details><summary>After entering through the dorsal root, which connection am I following?</summary><p>The cell body of the first fibre reaching the spinal cord from the periphery lies in the spinal ganglion, and the central process of this fibre may terminate in the dorsal horn. [[K7 s. 1974–1975]] The same section also shows the ventral root, the motor connection to muscle, and connections reaching the viscera via the sympathetic ganglion. [[K7 s. 1975]]</p><p>The dorsal column and the spinothalamic tract lie in separate positions in the spinal cord section. [[K7 s. 1975–1976]] When following the spinothalamic pathway, note that the fibre crossing the midline belongs not to the cell in the dorsal root ganglion but to the second-order neurone that receives the signal in the dorsal horn. [[K7 s. 1974–1975]]</p></details>
<h3>Where is the first cell body in the head region?</h3><p>Pain fibres from the head are carried by cranial nerves V, VII, IX and X, and the proximal processes in these nerves synapse with second-order neurones in brainstem nuclei. [[K7 s. 1978]]</p>
<ul><li><b>V · Trigeminal.</b> The sensory cell bodies of the ophthalmic, maxillary and mandibular branches lie in the Gasserian ganglion. [[K7 s. 1978]] <a href="#/dersler/anatomi/06b">Trigeminal ganglion and its branches</a></li>
<li><b>VII · Facial.</b> The cell bodies of the primary sensory neurones lie in the geniculate ganglion. [[K7 s. 1978]]</li>
<li><b>IX · Glossopharyngeal.</b> The cell bodies lie in the superior and petrosal ganglia. [[K7 s. 1978]]</li>
<li><b>X · Vagus.</b> The somatic fibres have their cell bodies in the jugular ganglion and the visceral fibres in the nodose ganglion. [[K7 s. 1978]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01a-boynuz"><h2>Which inputs converge in the dorsal horn?</h2>
<p class="intro">The first six of Rexed's ten laminae form the dorsal horn, and this region, which receives afferent activity, is the main site of pain modulation by ascending and descending pathways. [[K7 s. 1978–1979]]</p>
<div class="viz"><div class="viz-head"><h3>Change the fibre type to find the dominant termination layer</h3></div><div data-viz="ag01a_lif">${AG01A_DALLAR.lif.map(d => '<p><b>' + d.ad + '.</b> ' + d.metin + '</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Nociceptive-specific neurones</b> are organised in lamina I according to body region and have small, limited somatic receptive fields. [[K7 s. 1979]] They are normally silent, respond only to high-threshold noxious stimuli, and have little ability to discriminate stimulus intensity. [[K7 s. 1979]]</p>
<p><b>Wide dynamic range (WDR) neurones</b> are the most common cell type in the dorsal horn and are especially concentrated in lamina V. [[K7 s. 1979]] They have wide receptive fields and receive both noxious and innocuous input from Aβ, Aδ and C fibres. [[K7 s. 1979]] When a stimulus of the same intensity is repeated, the firing rate of these neurones may increase progressively and exponentially (<i>wind-up</i>). [[K7 s. 1979]]</p>
<p>At least three processes contribute to central sensitisation in the spinal cord: wind-up and sensitisation of WDR neurones, expansion of receptive fields in the dorsal horn, and hyperexcitability of flexion reflexes. [[K7 s. 1964]]</p>
<table class="ag01a-tablo"><thead><tr><th scope="col">Rexed lamina</th><th scope="col">Main function and incoming fibres</th></tr></thead><tbody>
<tr><th scope="row">I · Marginal layer</th><td>Somatic nociception and temperature sensation, via Aδ and C fibres. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">II · Substantia gelatinosa</th><td>Somatic nociception and temperature sensation, via C and Aδ fibres. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">III and IV · Nucleus proprius</th><td>Somatic mechanoreception in III and predominant mechanoreception in IV, both receiving Aβ and Aδ input. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">V · Nucleus proprius</th><td>WDR neurones integrate visceral and somatic nociceptive and mechanical input, receiving Aβ and Aδ and less C input. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">VI · Nucleus proprius</th><td>Aβ fibres reach this layer, which is associated with mechanoreception. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">VII · Intermediolateral column</th><td>The predominant function is sympathetic; it contains the cell bodies of preganglionic sympathetic neurones. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">VIII and IX · Motor horn</th><td>Aβ input reaches both layers, and the predominant function is stated as motor for IX. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">X · Around the central canal</th><td>Aβ fibres and a smaller number of Aδ fibres reach this level. [[K7 s. 1981]]</td></tr>
</tbody></table>
<details><summary>Does fibre type alone determine the sensation carried?</summary><p>In the Rexed scheme, Aβ fibres are associated with mechanoreceptors. [[K7 s. 1980]] Among Aδ fibres are those from receptors detecting mechanical stimuli, noxious stimuli and cold. [[K7 s. 1980]] The C group also includes nociceptor, thermoreceptor and mechanoreceptor input. [[K7 s. 1980]] Therefore read the fibre type in the table together with the predominant function. [[K7 s. 1980–1981]]</p></details>
<p>Lamina I responds to noxious stimuli, particularly from the skin and deep somatic tissues. [[K7 s. 1981]] The many interneurones in lamina II process and modulate the signal from cutaneous nociceptors. [[K7 s. 1981]] This is one of the important sites of action of <a href="#/dersler/farmakoloji/10a">opioids</a>. [[K7 s. 1981]] Laminae III and IV receive predominantly non-nociceptive sensory input. [[K7 s. 1981]]</p>
<p>When assessing the response of a dorsal horn cell, ask two questions: does the cell also fire in response to a mild stimulus, and how does its response change when the stimulus is repeated at the same intensity? [[K7 s. 1979]] A cell that receives both low- and high-threshold input from a wide area and fires more often with repetition fits the WDR pattern. [[K7 s. 1979]]</p>
<p>Compared with somatic fibres, visceral nociceptive fibres are fewer and more widely distributed, and they are not organised by body region. [[K7 s. 1981]] Proportionally, they activate more spinal neurones. [[K7 s. 1981]] The input of signals from both organs and somatic tissues, particularly in lamina V and to a lesser extent in I, appears clinically as referred pain. [[K7 s. 1981]]</p></section>

<section class="wrap blk ders-sec" id="ag01a-cikis"><h2>What information do the ascending pathways carry?</h2>
<p class="intro">The spinothalamic tract, the main pain pathway, ascends in the anterolateral white matter of the spinal cord. [[K7 s. 1982]]</p>
<ul>${AG01A_DALLAR.hedef.map(d => '<li><b>' + d.ad + '.</b> ' + d.metin + '</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Where is the same spinal level represented in the two ascending pathways?</h3></div><div data-viz="ag01a_hedef"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Processes of the second-order neurones reach the reticular formation, the nucleus raphe magnus and the periaqueductal grey matter as well as the thalamus. [[K7 s. 1982]] In cross-section, sacral fibres lie laterally in the spinothalamic system, with lumbar, thoracic and cervical fibres lying progressively more medially. [[K7 s. 1983]] In the dorsal column, the sacral and lumbar fibres are shown medially in the gracile fasciculus, and the thoracic and cervical fibres more laterally in the cuneate fasciculus. [[K7 s. 1983]] <a href="#/dersler/fizyoloji/50">Compare the ascending tracts in the spinal cord.</a></p>
<h3>Why can pain persist even if the contralateral spinothalamic tract is cut?</h3><p>Pain fibres ascend ipsilaterally and contralaterally through several pathways, so some patients still perceive pain after ablation of the contralateral spinothalamic tract. [[K7 s. 1983]]</p>
<ul><li><b>Spinoreticular tract.</b> It is thought to take part in the arousal and autonomic responses to pain. [[K7 s. 1983]]</li>
<li><b>Spinomesencephalic tract.</b> Through its projections to the periaqueductal grey, it may contribute to activating descending antinociceptive pathways. [[K7 s. 1983]]</li>
<li><b>Spinohypothalamic and spinotelencephalic tracts.</b> They generate emotional behaviour by activating the hypothalamus. [[K7 s. 1983]]</li>
<li><b>Spinocervical tract.</b> This tract ascends uncrossed to the lateral cervical nucleus. From there, the signal is relayed to the contralateral thalamus. This is probably an important alternative pathway. [[K7 s. 1983]]</li>
<li><b>Dorsal column.</b> It mainly conveys light touch and proprioception, but some fibres that respond to pain also ascend medially on the same side. [[K7 s. 1983–1984]]</li></ul>
<h3>Motor and sympathetic responses to pain</h3><p>Somatic and visceral afferents are integrated with the skeletal motor system and the sympathetic system in the spinal cord, brainstem and higher centres. [[K7 s. 1984]] Direct and indirect connections from the dorsal horn to anterior horn motor neurones explain the normal or abnormal reflex muscle activity associated with pain. [[K7 s. 1984]]</p>
<p>Synapses with sympathetic neurones in the intermediolateral column lead to reflex vasoconstriction, smooth muscle spasm and catecholamine release, both locally and from the adrenal medulla. [[K7 s. 1984]]</p></section>

<section class="wrap blk ders-sec" id="ag01a-korteks"><h2>Locating the pain and experiencing its emotional burden</h2>
<p class="intro">The cell bodies of the third-order neurones lie in the thalamus, and their cortical targets are related to different components of the pain experience. [[K7 s. 1984]]</p>
<div class="viz"><div class="viz-head"><h3>Find the location of the somatosensory cortex</h3></div><div data-viz="ag01a_korteks"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Most neurones in the lateral thalamic nuclei project to the primary somatosensory cortex. [[K7 s. 1984]] Somatosensory area I lies in the postcentral gyrus of the parietal lobe, and area II in the upper wall of the Sylvian fissure. [[K7 s. 1984]] The perception of pain and the precise determination of its location take place in these areas. [[K7 s. 1984]] The representation of body parts in the primary sensory cortex is shown by the sensory homunculus. [[K7 s. 1978]]</p>
<h3>Reading the sensory homunculus</h3><p>The primary motor representation lies in the precentral gyrus in front of the central sulcus, and the primary sensory representation in the postcentral gyrus behind it. [[K7 s. 1977]] On the lateral surface, the sensory representation of the face is closer to the lateral fissure, that of the arm is higher up, and that of the leg is towards the superior and medial part of the hemisphere. [[K7 s. 1977]]</p>
<p>In the coronal view, the cortical area occupied by the hand and the perioral region is not proportional to their size in the body. [[K7 s. 1977–1978]] When selecting the numbers in the figure, distinguish the sensory representation on the gyrus from the groove between the two gyri. [[K7 s. 1977]]</p>
<p>Fibres from the intralaminar and medial thalamic nuclei to the anterior cingulate gyrus are probably related to the emotional component of pain and the person's distress. [[K7 s. 1984]]</p></section>

<section class="wrap blk ders-sec" id="ag01a-klinik"><h2>From the pain history to the choice of treatment</h2>
<p class="intro">The site, quality and change over time of the pain help in evaluating the underlying mechanism and the response to previous treatments together. [[K7 s. 1965–1967]]</p>
<ul>${AG01A_DALLAR.ipuclari.map(d => '<li><b>' + d.ad + '.</b> ' + d.metin + '</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Distinguishing the subtypes of complex regional pain syndrome</h3></div><div data-viz="ag01a_ipuclari"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Patterns recognised on examination</h3><ul>
<li><b>Myofascial pain.</b> In these common syndromes, aching, spasm, stiffness and weakness of muscles are sometimes accompanied by autonomic dysfunction. [[K7 s. 1965]]</li>
<li><b>Disc herniation.</b> 90% of cases are at the L4–L5 or L5–S1 level. [[K7 s. 1965]] Symptoms usually follow a flexion injury or heavy lifting, and may be accompanied by disc bulging, protrusion or extrusion. [[K7 s. 1965]]</li>
<li><b>Spinal stenosis.</b> Pain radiating to the buttock, thigh and leg increases with exercise and is relieved by rest, especially by sitting leaning forward. [[K7 s. 1965]] This pattern is called neurogenic claudication or pseudoclaudication. [[K7 s. 1965]]</li>
<li><b>Diabetic neuropathy.</b> It causes the most common form of neuropathic pain. [[K7 s. 1965]]</li>
<li><b>Complex regional pain syndrome.</b> In this neuropathic disorder with prominent autonomic signs, type 1 has no documented nerve injury and type 2 does. [[K7 s. 1965–1966]] The former names are reflex sympathetic dystrophy and causalgia respectively. [[K7 s. 1965–1966]]</li>
<li><b>Trigeminal neuralgia.</b> It is classically unilateral and is usually felt as an electric shock in the V2 or V3 territory. [[K7 s. 1966]] Attacks lasting from seconds to minutes may be triggered by touching a specific trigger point. [[K7 s. 1966]]</li></ul>
<h3>Which feature of the drug and the intervention affects the choice?</h3><ul>
<li><b>Neuropathic pain.</b> Antidepressants are most useful in patients with neuropathic pain, and the dose required for analgesia is lower than the antidepressant dose. [[K7 s. 1966]] Anticonvulsants are especially useful in trigeminal neuralgia and diabetic neuropathy. [[K7 s. 1966]]</li>
<li><b>Response to opioids.</b> In tolerance, a larger dose is needed for the same analgesia; in physical dependence, abrupt discontinuation of the drug or a sudden marked dose reduction causes withdrawal. [[K7 s. 1966]] Psychological dependence, with behavioural change focused on drug-seeking, is uncommon in cancer patients. [[K7 s. 1966]]</li>
<li><b>Stellate ganglion block.</b> Intravascular or subarachnoid injection, haematoma, pneumothorax, epidural anaesthesia, brachial plexus block, and hoarseness due to recurrent laryngeal nerve block can occur. [[K7 s. 1966]] Osteomyelitis and mediastinitis are rare complications. [[K7 s. 1966]]</li>
<li><b>Ganglion impar block.</b> It is effective in visceral or sympathetically maintained perineal pain. [[K7 s. 1966]]</li>
<li><b>Spinal cord stimulation.</b> It may be most effective in patients with neuropathic pain. [[K7 s. 1966]] Accepted indications include sympathetically mediated pain, spinal cord lesions with localised segmental pain, phantom pain and ischaemic lower limb pain due to peripheral vascular disease. [[K7 s. 1966–1967]] Adhesive arachnoiditis, peripheral neuropathies, post-thoracotomy pain, intercostal and postherpetic neuralgia, angina, and visceral abdominal or pelvic pain are also in this group. [[K7 s. 1967]]</li>
<li><b>Vertebral augmentation.</b> In pathological or osteoporotic compression fractures, augmentation with polymethylmethacrylate cement may be useful. [[K7 s. 1967]] In vertebroplasty the cement is delivered through a trocar; in kyphoplasty a balloon placed through a percutaneous trocar is inflated and the cement is then injected. [[K7 s. 1967]]</li>
<li><b>Acupuncture.</b> It may be useful as an adjunctive treatment, particularly in chronic musculoskeletal pain and headaches. [[K7 s. 1967]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01a-p1"><h2>Part I · Multiple true/false</h2>
<div class="viz"><div data-viz="mtf" data-q="ag01a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01a-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01a-p2"><h2>Part II · SOE 3–4</h2>
<div class="card"><h3>Opening · Pain felt in the shoulder</h3><p>Pain from the parietal surface covering the centre of the diaphragm may be felt in the neck and shoulder. [[K7 s. 1972]] How would you explain the difference between the site the patient points to and the source of the pain?</p></div>
<details><summary>Answer outline</summary><ol><li><b>Name the source.</b> Pain from the parietal pleura or peritoneum may be sharp and may be referred away from the vicinity of the organ. [[K7 s. 1972]]</li>
<li><b>Explain the referral.</b> The cutaneous correlate of the centre of the diaphragm is C4. [[K7 s. 1973]] Embryonic development and the convergence of visceral and somatic afferents on shared neurones explain the site where the pain is felt. [[K7 s. 1972]]</li>
<li><b>Show where convergence occurs.</b> Visceral and somatic inputs converge mainly in lamina V and to a lesser extent in lamina I. [[K7 s. 1981]]</li>
<li><b>Follow it through to perception.</b> The axon of the second neurone crosses through the anterior commissure and ascends on the contralateral side; the third neurone, running from the thalamus to the cortex, contributes to discriminating the location of pain. [[K7 s. 1982]] [[K7 s. 1984]]</li></ol></details>
<h3>Draw / Explain</h3><p>Draw two arrows entering a dorsal horn, one from an organ and the other from somatic tissue. [[K7 s. 1981]] Mark the point of convergence with V, and show the crossing of the second neurone and its ascent to the contralateral thalamus. [[K7 s. 1981–1982]]</p>
<details><summary>Follow-up question · How does your expectation change for the periphery of the diaphragm?</summary><p>Pain from peripheral parietal surfaces may be referred to the chest or upper abdominal wall. [[K7 s. 1972]]</p></details>
<details><summary>Follow-up question · Which connections relate to locating pain versus suffering from it?</summary><p>Transmission from the lateral thalamus to the primary somatosensory cortex contributes to discriminating location, whereas fibres from the medial and intralaminar nuclei to the anterior cingulate probably contribute to emotional distress. [[K7 s. 1984]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01a-ozet"><h2>Summary</h2><ul>
<li>Acute pain is mostly nociceptive; in chronic pain the healing time is exceeded, and the mechanism may be nociceptive, neuropathic or mixed. [[K7 s. 1971]] [[K7 s. 1973]]</li>
<li>Visceral and somatic input reaching the same neurone in the dorsal horn explains referred pain. [[K7 s. 1981]]</li>
<li>The lateral spinothalamic tract carries information on location, intensity and duration, and the medial tract carries the autonomic and emotional components of pain. [[K7 s. 1982]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01a"></div>
<nav class="ders-gecis"><a href="#/dersler/agri">← Contents</a><a href="#/dersler/agri/01b">Next: Physiology of nociception, pathophysiology of chronic pain and assessment of pain →</a></nav></section>
`
};
