VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01b-1'] = {
  no: 1, kok: 'From nociceptor to dorsal horn', kagit: 'Paper A · Pain', kaynak: '[[K7 s. 1984–1991]]',
  onermeler: [
    {t:'C fibres carry the first sharp pain.', d:false, n:'The first, well-localised pain is conducted by Aδ fibres. [[K7 s. 1984–1985]]'},
    {t:'Silent nociceptors respond in the presence of inflammation.', d:true, n:'Inflammation prepares these normally silent endings to respond. [[K7 s. 1985]]'},
    {t:'In primary hyperalgesia the discharge frequency produced by the same stimulus decreases.', d:false, n:'As the threshold falls, the response frequency to a stimulus of the same intensity increases. [[K7 s. 1988]]'},
    {t:'Electrical stimulation of a sensory nerve can trigger neurogenic inflammation.', d:true, n:'This observation supports a neural origin of the response. [[K7 s. 1990]]'},
    {t:'For wind-up, each new stimulus must be stronger than the previous one.', d:false, n:'With repeated input of the same intensity, the response of the second-order neurone may increase. [[K7 s. 1990]]'}
  ]
};
VERI.sorular['ag01b-2'] = {
  no: 2, kok: 'Inhibition, neuropathy and the systemic response', kagit: 'Paper A · Pain', kaynak: '[[K7 s. 1991–1996]]',
  onermeler: [
    {t:'The A₁ receptor mediates the antinociceptive effect of adenosine in the dorsal horn.', d:true, n:'A₁ inhibits adenylate cyclase and mediates antinociception. [[K7 s. 1991]]'},
    {t:'After demyelination, an innocuous stimulus may activate a pain fibre through ephaptic transmission.', d:true, n:'An electrical short circuit developing between neighbouring fibres can excite the nociceptive fibre at the injury site. [[K7 s. 1993]]'},
    {t:'In chronic pain with a sympathetic contribution, the skin is always cold.', d:false, n:'In some patients the skin is warm and erythematous. [[K7 s. 1993]]'},
    {t:'During acute pain, cardiac output may fall in a patient with impaired ventricular function.', d:true, n:'During the sympathetic response, the direction of change in output depends on the functional state of the ventricle. [[K7 s. 1994–1995]]'},
    {t:'The stress response to acute pain increases fibrinolysis.', d:false, n:'Fibrinolysis may decrease and platelet adhesiveness may increase. [[K7 s. 1995]]'}
  ]
};
VERI.sorular['ag01b-3'] = {
  no: 3, kok: 'Interpreting the measurement tool and the recording', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 1997–2000]]',
  onermeler: [
    {t:'The MMPI reliably distinguishes organic from functional pain.', d:false, n:'The MMPI tests the clinical impression of psychological factors and cannot reliably make this distinction. [[K7 s. 1998]]'},
    {t:'On the visual analogue scale, the distance from the pain-free end to the mark is measured.', d:true, n:'The patient marks the intensity on a 10 cm horizontal line. [[K7 s. 1997]]'},
    {t:'The McGill questionnaire contains groups of sensory and affective words.', d:true, n:'Of the 20 groups in the questionnaire, 10 are sensory and 5 are affective. [[K7 s. 1997]]'},
    {t:'The amplitude of the compound motor response recorded from muscle reflects the number of functioning motor units.', d:true, n:'Amplitude relates to the number of motor units, and duration to the distribution of conduction velocities. [[K7 s. 2000]]'},
    {t:'In needle EMG, recordings are taken at rest and during voluntary contraction of the muscle.', d:true, n:'The same muscle is assessed first at rest and then during voluntary contraction. [[K7 s. 2000]]'}
  ]
};

const AG01B_NAV = [
  ['uc','Nociceptors'], ['kimya','Chemical transmission'], ['cevre','Peripheral sensitisation'],
  ['merkez','Spinal and descending control'], ['kronik','Chronic pain'], ['stres','Systemic response'],
  ['olcum','Measurement'], ['psiko','Psychosocial assessment'], ['emg','Electrodiagnosis'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
const AG01B_DALLAR = {
  uc: [
    ['Skin','Needle prick','Mechanonociceptor','Sharp first pain','The short latency and precise localisation of first pain after a pinprick are consistent with transmission by Aδ fibres. [[K7 s. 1984–1985]]'],
    ['Muscle and joint','Inflammation','Deep somatic ending','Dull, diffuse pain','Endings in muscle and the joint capsule that respond to chemical, mechanical and thermal stimuli are readily sensitised when inflammation develops. [[K7 s. 1985]]'],
    ['Bowel','Spasm or ischaemia','Polymodal visceral ending','Visceral pain','Polymodal endings in the bowel respond to spasm, ischaemia and inflammation, but generally do not respond to surgical cutting, burning or crushing. [[K7 s. 1986]]'],
    ['Meninges','Meninges','Nociceptors present','Absent in the parenchyma','Not all parts of an organ sense a stimulus in the same way: the brain itself contains no nociceptors, whereas the meningeal coverings do. [[K7 s. 1986]]']
  ],
  kimya: [
    ['Spinal cord','Primary afferent','Substance P → NK-1','Transmission is facilitated','Substance P, released by the first-order neurone in the dorsal horn, strengthens nociceptive transmission by activating the neurokinin-1 receptor. [[K7 s. 1987–1988]]'],
    ['Skin','Sensory collateral','Mast cell','Histamine release','Substance P released from the collateral dilates vessels and mediates histamine release from mast cells, thereby also shaping the response around the nerve ending. [[K7 s. 1988]]'],
    ['Visceral organ','Intense visceral stimulus','Paravertebral ganglion','Sympathetic discharge','A substance P–containing neurone that innervates visceral tissue sends a branch to the ganglion. This allows intense visceral stimulation to trigger postganglionic sympathetic discharge directly. [[K7 s. 1988]]']
  ],
  cevre: [
    ['Site of injury','Damaged tissue','Nociceptor threshold falls','Response to the same stimulus increases','If you hold the stimulus constant, in primary hyperalgesia the response begins earlier and the discharge frequency rises, and firing may continue after the stimulus ends. [[K7 s. 1988]]'],
    ['COX branch','Arachidonic acid','Endoperoxides','Prostaglandins and others','The end products of the COX branch include prostacyclin and thromboxanes as well as prostaglandins; aspirin and other NSAIDs suppress this pathway. [[K7 s. 1989]]'],
    ['Lipoxygenase branch','Arachidonic acid','Hydroperoxy compounds','Leukotrienes','Processing of the same starting substance by lipoxygenase produces different intermediates, and leukotrienes appear at the end of this branch. [[K7 s. 1989]]'],
    ['Area around the injury','Antidromic release','Substance P, possibly CGRP','Flare, oedema, increased sensitivity','One of the findings pointing to a neural origin of the flare and oedema around the lesion is that this response does not appear in denervated skin. [[K7 s. 1989–1990]]']
  ],
  merkez: [
    ['Repeated input','The same C fibre stimulus','WDR discharge increases','Persists after input stops','During wind-up, what increases with each repetition is not the size of the stimulus but the discharge response of the second-order neurone in the spinal cord to the same input. [[K7 s. 1990]]'],
    ['Large sensory fibre','Activity in large-diameter afferents','WDR activity is suppressed','Spinothalamic transmission falls','In the spinal gate mechanism, activity from large sensory fibres can suppress both the response of WDR neurones and the activity of the spinothalamic tract. [[K7 s. 1991]]'],
    ['Pain at a distance','Non-adjacent region','Noxious stimulus','WDR suppression at another level','The ability of a painful stimulus to reduce pain in another part of the body can be explained by suppression of WDR neurones at different levels. [[K7 s. 1991]]'],
    ['Descending serotonergic pathway','Periaqueductal grey','Nucleus raphe magnus','Inhibition in the dorsal horn','Part of the inhibition that starts in the periaqueductal grey is relayed to the raphe magnus, from which descending serotonergic fibres reach the dorsal horn through the dorsolateral funiculus. [[K7 s. 1992]]']
  ],
  kronik: [
    ['Neuroma','Damaged primary afferent','Spontaneous discharge','Ongoing nerve activity','Continued activity of the primary afferent at the neuroma site without any new external stimulus is one of the peripheral mechanisms of neuropathic pain. [[K7 s. 1993]]'],
    ['Loss of myelin','Innocuous stimulus','Short circuit between fibres','Nociceptive fibre is activated','After demyelination at the injury site, electrical cross-over from the neighbouring fibre can turn a stimulus that would not normally cause pain into input to the nociceptive fibre. [[K7 s. 1993]]'],
    ['Deafferentation','Normal sensory input falls','Loss of descending inhibition','Central inhibition decreases','Descending control that depends on normal sensory input may be lost, and spontaneous electrical activity may also develop in deafferented neurones. [[K7 s. 1993]]']
  ],
  stres: [
    ['Respiration','Thoracic or abdominal incision','Chest movement falls','Tidal volume and FRC fall','Rising oxygen consumption and carbon dioxide production also increase minute ventilation and the work of breathing. This places particular strain on patients with lung disease. [[K7 s. 1995]]'],
    ['Circulation','Sympathetic activation','Tachycardia and increased resistance','Oxygen demand rises','Cardiac output increases in most patients with preserved ventricular function, but may fall if ventricular function is impaired, and the rise in myocardial oxygen demand may precipitate or aggravate ischaemia. [[K7 s. 1994–1995]]'],
    ['Bladder','Sympathetic tone rises','Sphincter tone rises','Urinary retention is more likely','The rise in sphincter tone is accompanied by reduced bladder motility, and systemic opioids used perioperatively may also contribute to retention. [[K7 s. 1995]]']
  ],
  olcum: [
    ['Stating a number','Intensity question','Numerical rating','0 no pain · 10 worst pain','Ask the patient to report the intensity as a number, defining the two ends so that it is clear what experience the score represents. [[K7 s. 1997]]'],
    ['Choosing a face','Difficulty communicating','Wong–Baker FACES','Patient points to a face','In this method, developed for children aged three years and over, the patient chooses a face; the smiling face and the very unhappy face represent the ends of the scale. [[K7 s. 1997]]'],
    ['Marking a line','Showing intensity on a line','10 cm horizontal line','Distance from the pain-free end','The patient marks the point that corresponds to their pain intensity. Measure from the pain-free end to obtain the numerical score. [[K7 s. 1997]]'],
    ['Choosing words','Describing the quality','McGill Pain Questionnaire','Selecting suitable words','In the McGill questionnaire, the patient first identifies the word groups that describe their pain, then chooses the words in each group that best match their experience. [[K7 s. 1997]]']
  ],
  psiko: [
    ['Psychological contribution','Clinical impression','MMPI','Role of psychological factors','Relate the MMPI result to the clinical impression; it cannot be used to make a reliable distinction between organic and functional pain. [[K7 s. 1998]]'],
    ['Depression','Suspected major depression','Beck Depression Inventory','Identifying depression','Depression is common in chronic pain, but it is often difficult to determine how much of the patient\'s suffering it explains. [[K7 s. 1998]]'],
    ['Function and quality of life','Effect on daily life','MPI · SF-36 · PDI · ODI','Functional limitation','Tools developed to assess loss of function and change in quality of life help to explore how pain is reflected in daily life. [[K7 s. 1998]]']
  ]
};

const ag01bSekil = (id, baslik, aciklama) => {
  const dallar = AG01B_DALLAR[id];
  const liste = dallar ? `<ul class="ag01b-dallar">${dallar.map(([ad, , , , metin]) => `<li><b>${ad}.</b> ${metin}</li>`).join('')}</ul>` : '';
  return `${liste}<figure class="viz ag01b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag01b_${id}"></div><figcaption class="viz-cap" aria-live="polite">${aciklama}</figcaption></figure>`;
};
SAYFALAR['dersler/agri/01b'] = {
  grup:'dersler', eyebrow:'Pain · Chapter 1 · Lesson 01b',
  baslik:'Physiology of nociception, pathophysiology of chronic pain and assessment of pain',
  lede:'Why does the same stimulus hurt more and more? From the patient\'s description, which mechanism would you suspect, and with which measurement would you investigate it?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${AG01B_NAV.map(([id,ad])=>`<button type="button" data-scroll="ag01b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="ag01b-uc"><h2>One stimulus, two pain sensations</h2>
<p class="intro">A needle prick may be felt first as a sharp, well-localised pain and then as a duller, poorly localised one. [[K7 s. 1984–1985]]</p>
${ag01bSekil('uc','Progression of a stimulus along two fibres','The conditions that excite nociceptors in deep tissue and viscera differ from those in the skin. [[K7 s. 1985–1986]]')}
<p>The high-threshold nociceptor codes stimulus intensity by progressively increasing its discharge frequency. [[K7 s. 1984]] With repeated stimulation, delayed adaptation, sensitisation and afterdischarges may be seen. [[K7 s. 1984]] After a pinprick, Aδ fibres carry the first pain with a latency of about 0.1 seconds. C fibres carry the second pain, which begins later. [[K7 s. 1984–1985]]</p>
<p>Epicritic sensation, which is well localised, can be detected by specialised end organs; for example, touch is sensed by the Pacinian corpuscle. [[K7 s. 1985]] In protopathic sensation, which is poorly localised, heat and mechanical and chemical damage are mostly sensed by free nerve endings. [[K7 s. 1985]]</p>
<ul><li>The <b>mechanonociceptor</b> responds to pinching and needle prick. [[K7 s. 1985]]</li>
<li>The <b>silent nociceptor</b> responds only in the presence of inflammation. [[K7 s. 1985]]</li>
<li>The <b>polymodal mechanoheat nociceptor</b> is the commonest type and responds to excessive pressure, temperature extremes and chemical stimuli. [[K7 s. 1985]] Bradykinin, histamine, serotonin, H⁺, K⁺, some prostaglandins, capsaicin and possibly ATP excite these endings. [[K7 s. 1985]] Adaptation to strong pressure is slow, and sensitisation to heat occurs. [[K7 s. 1985]]</li></ul>
<aside class="note"><b>Atlas note.</b> For polymodal endings the book gives the temperature extremes as &gt;42 °C and &lt;40 °C. [[K7 s. 1985]] Because the second inequality also covers ordinary tissue temperatures, a cold pain threshold cannot be derived from this printed value. [[K7 s. 1985]]</aside>
<p>Of the ion channels at the nerve ending, TRPV1 and TRPV2 are activated at high temperature, and capsaicin activates TRPV1. [[K7 s. 1985]] Primary afferents reach tissues through somatic or autonomic nerves and supply skin, muscle, tendon, fascia, bone and the viscera. [[K7 s. 1985]] Innervation of the cornea and the dental pulp is provided almost entirely by nociceptive Aδ and C fibres. [[K7 s. 1985]]</p>
<p>Deep somatic endings are less sensitive to noxious stimuli than cutaneous endings, are readily sensitised by inflammation, and produce dull, poorly localised pain. [[K7 s. 1985]] Specific endings in muscle and the joint capsule detect mechanical, thermal and chemical stimuli. [[K7 s. 1985]]</p>
<p>The viscera are generally insensitive and most of their endings are silent, but specific nociceptors may be found in the heart, lung, testis and biliary tract. [[K7 s. 1986]] Polymodal endings of organs such as the bowel are sensitive to smooth muscle spasm, ischaemia and inflammation, but generally do not respond to cutting, burning and crushing during surgery. [[K7 s. 1986]] Brain tissue contains no nociceptors, whereas the meninges do. [[K7 s. 1986]]</p>
<ul><li><b>Thoracolumbar entry.</b> Afferents of visceral free endings often accompany sympathetic fibres and enter the spinal cord at levels T1–L2. [[K7 s. 1986]]</li>
<li><b>Vagal entry.</b> C fibres from the oesophagus, larynx and trachea reach the nucleus of the solitary tract in the brainstem via the vagus. [[K7 s. 1986]]</li>
<li><b>Sacral entry.</b> Pain fibres from the bladder, prostate, rectum, cervix, urethra and genital organs reach the S2–S4 roots via parasympathetic nerves. [[K7 s. 1986]]</li></ul>
<aside class="note"><b>Atlas note.</b> The book places the cell body of the visceral primary afferent in the dorsal horn. [[K7 s. 1986]] In fact, the cell body of a spinal primary afferent lies in the dorsal root ganglion, and its central process synapses in the dorsal horn. [[K7 s. 1974]]</aside>
<p>Visceral afferents are few compared with somatic fibres and terminate more diffusely; a single fibre may synapse at several dermatomal levels and in the contralateral dorsal horn. [[K7 s. 1986]] <a href="#/dersler/anatomi/08">Anatomy of the pain pathways</a> · <a href="#/dersler/fizyoloji/ek60">Peripheral pain mechanisms</a></p></section>

<section class="wrap blk ders-sec" id="ag01b-kimya"><h2>Several messengers from the same ending</h2>
<p class="intro">A pain afferent may release neuropeptides such as substance P or calcitonin gene-related peptide (CGRP) together with excitatory amino acids such as glutamate. [[K7 s. 1986]]</p>
${ag01bSekil('kimya','Follow the action of substance P','Substance P is released both from the peripheral ending and in the dorsal horn. [[K7 s. 1987]]')}
<p>Substance P, an 11-amino-acid peptide synthesised by the first-order neurone, is also found in the gut and in other parts of the nervous system. [[K7 s. 1987]] In the dorsal horn it facilitates pain transmission by activating the neurokinin-1 receptor. [[K7 s. 1987–1988]] In the dermis, collaterals carrying substance P run close to vessels, sweat glands, hair follicles and mast cells. [[K7 s. 1988]]</p>
<p>Substance P sensitises nociceptors and causes the release of histamine from mast cells and serotonin from platelets. [[K7 s. 1988]] It also dilates vessels and attracts leucocytes to the area. [[K7 s. 1988]] The fact that visceral fibres give collaterals to the paravertebral sympathetic ganglia explains how strong organ stimulation can directly produce postganglionic sympathetic discharge. [[K7 s. 1988]]</p>
<table class="ag01b-tablo"><caption>Transmitter and receptor pairings in nociception [[K7 s. 1987]]</caption><thead><tr><th>Effect</th><th>Transmitter and receptor stated in the book</th></tr></thead><tbody>
<tr><th>Facilitatory</th><td>Substance P → NK-1, glutamate and aspartate → NMDA, AMPA, kainate and quisqualate. [[K7 s. 1987]] ATP → P₁ and P₂, CGRP → excitatory effect. [[K7 s. 1987]]</td></tr>
<tr><th>Inhibitory</th><td>Acetylcholine → muscarinic, enkephalins and β-endorphin → μ, δ, κ, noradrenaline → α₂, adenosine → A₁. [[K7 s. 1987]] Serotonin → 5-HT₁ (the table also lists 5-HT₃), GABA → A and B subtypes. [[K7 s. 1987]] Somatostatin and glycine are also in the inhibitory group. [[K7 s. 1987]]</td></tr></tbody></table>
<p>Opioid and α₂-adrenergic receptors have been identified on or near unmyelinated peripheral nerve endings. [[K7 s. 1988]] Their physiological role is uncertain, but they may be related to the analgesia seen with local opioid administration, particularly during inflammation. [[K7 s. 1988]]</p></section>

<section class="wrap blk ders-sec" id="ag01b-cevre"><h2>Hyperalgesia at and around the site of injury</h2>
<p class="intro">Pain can be suppressed or amplified in the periphery, in the spinal cord and in higher centres. [[K7 s. 1988]] Repeated stimulation can increase the response to a noxious stimulus and can also cause a previously innocuous stimulus to produce a response. [[K7 s. 1988]]</p>
${ag01bSekil('cevre','Which product comes from membrane phospholipids?','After tissue injury, local chemical mediators and sensory nerve collaterals can increase sensitivity. [[K7 s. 1988–1990]]')}
<p><b>Primary hyperalgesia.</b> Substances released in injured or heated tissue lower the nociceptor threshold and shorten the response latency. [[K7 s. 1988]] The same stimulus intensity evokes more frequent discharge, and the neurone may keep firing spontaneously after the stimulus is withdrawn. [[K7 s. 1988]] Histamine is released from mast cells, basophils and platelets, and serotonin from mast cells and platelets. [[K7 s. 1988]] When factor XII is activated, bradykinin released from the tissue excites free nerve endings through B₁ and B₂ receptors. [[K7 s. 1988–1989]]</p>
<ul><li><b>Membrane lipids.</b> Phospholipase A₂ (PLA₂) generates arachidonic acid from the phospholipids of the damaged membrane, for example phosphatidylcholine. [[K7 s. 1989]] In the cyclo-oxygenase (COX) branch, endoperoxides are formed first, followed by prostaglandins, prostacyclin and thromboxanes. [[K7 s. 1989]] In the lipoxygenase branch, leukotrienes are formed from hydroperoxy intermediates. [[K7 s. 1989]]</li>
<li><b>Intracellular signalling.</b> In the G protein–linked pathway, phospholipase C cleaves PIP₂ into IP₃ and diacylglycerol. [[K7 s. 1989]] IP₃ releases intracellular calcium and calcium activates PLA₂, while diacylglycerol leads to protein phosphorylation via protein kinase C. [[K7 s. 1989]]</li>
<li><b>Analgesic action.</b> Aspirin and other NSAIDs, and probably paracetamol, produce analgesia by COX inhibition. [[K7 s. 1989]] The analgesic effect of corticosteroids is probably due to inhibition of PLA₂ activation and hence of prostaglandin production. [[K7 s. 1989]] <a href="#/dersler/farmakoloji/10c">NSAIDs and paracetamol</a></li></ul>
<p><b>Secondary hyperalgesia.</b> The book describes neurogenic inflammation around the injury by Lewis's triple response: surrounding flare, local oedema and increased sensitivity to painful stimuli. [[K7 s. 1989]] Antidromic release of substance P in particular, and probably CGRP, takes part in this response. [[K7 s. 1989–1990]] Substance P promotes the release of histamine and serotonin, vasodilatation, tissue oedema and leukotriene formation. [[K7 s. 1990]]</p>
<p>Electrical stimulation of a sensory nerve can produce the same response. It is absent in denervated skin and is attenuated by local anaesthetic injection. [[K7 s. 1990]] Topical capsaicin, as a gel, cream or patch, depletes the stores of substance P, reduces neurogenic inflammation and benefits some patients with postherpetic neuralgia. [[K7 s. 1990]]</p></section>

<section class="wrap blk ders-sec" id="ag01b-merkez"><h2>How is the signal amplified or suppressed in the dorsal horn?</h2>
<p class="intro">Pain transmission can be amplified in the spinal cord, and suppressed by circuits at the same level and by descending pathways from higher centres. [[K7 s. 1988–1991]]</p>
${ag01bSekil('merkez','The same input, a growing spinal response','The output of wide dynamic range (WDR) neurones depends on stimulus repetition and on inhibitory inputs. [[K7 s. 1990–1991]]')}
<h3>The three features of central sensitisation</h3>
<ol><li><b>Wind-up.</b> As the same C fibre stimulus is repeated, the discharge frequency of the second-order WDR neurone increases, and the discharge is prolonged after afferent input stops. [[K7 s. 1990]]</li>
<li><b>Receptive field expansion.</b> Neighbouring dorsal horn neurones now also respond to noxious or innocuous stimuli from an area to which they previously did not respond. [[K7 s. 1990]]</li>
<li><b>Hyperexcitability of the flexion reflex.</b> The reflex is strengthened both on the stimulated side and on the opposite side. [[K7 s. 1990]]</li></ol>
<p>Substance P, CGRP, vasoactive intestinal peptide, cholecystokinin, angiotensin, galanin, L-glutamate and L-aspartate take part in central sensitisation. [[K7 s. 1990]] G protein–coupled receptor signalling also plays a role in the change in membrane excitability. [[K7 s. 1990]] Through NMDA and other receptors, glutamate and aspartate are involved in the initiation and maintenance of wind-up and sensitisation. [[K7 s. 1990]]</p>
<p>NMDA activation stimulates nitric oxide synthase and increases nitric oxide production. [[K7 s. 1990–1991]] Both nitric oxide and prostaglandins facilitate the release of excitatory amino acids in the spinal cord, so aspirin and other COX inhibitors also have a spinal analgesic effect. [[K7 s. 1991]]</p>
<h3>Find the level of inhibition</h3>
<ul><li><b>Segmental gate.</b> Activation of large sensory fibres suppresses WDR neurones and spinothalamic transmission. [[K7 s. 1991]] A noxious stimulus in a non-adjacent part of the body can reduce WDR activity at other levels. [[K7 s. 1991]] The ability of pain in one place to suppress pain elsewhere, and the effect of large fibres, support Melzack and Wall's gate theory. [[K7 s. 1991]]</li>
<li><b>Glycine and GABA.</b> When the action of these inhibitory amino acids is blocked, WDR neurones are strongly facilitated, and allodynia and hyperaesthesia may develop. [[K7 s. 1991]] Muscimol is a GABA<sub>A</sub> agonist and baclofen a GABA<sub>B</sub> agonist, and the B subtype appears to be particularly effective in segmental inhibition. [[K7 s. 1991]] The GABA<sub>A</sub> receptor, which responds to benzodiazepines, contains a Cl⁻ channel, and the glycine receptor also increases chloride conductance. [[K7 s. 1991]]</li>
<li><b>Adenosine.</b> In the dorsal horn, the A₁ receptor inhibits adenylate cyclase and mediates antinociception, whereas A₂ stimulates the enzyme. [[K7 s. 1991]]</li>
<li><b>Descending pathways.</b> The periaqueductal grey matter, reticular formation and nucleus raphe magnus (NRM) send inhibitory fibres to the dorsal horn. [[K7 s. 1991]] In humans, stimulation of the periaqueductal grey matter in the midbrain produces widespread analgesia. [[K7 s. 1991–1992]] The targets are presynaptic primary afferents and postsynaptic second-order neurones or interneurones. [[K7 s. 1992]]</li>
<li><b>Monoamines.</b> In the adrenergic pathway, which arises mainly from the periaqueductal grey matter and reticular formation, noradrenaline activates pre- or postsynaptic α₂ receptors. [[K7 s. 1992]] Part of the descending effect is first relayed to the NRM and medullary reticular formation, and serotonergic fibres from the NRM reach the dorsal horn through the dorsolateral funiculus. [[K7 s. 1992]] The analgesia of antidepressants that block catecholamine and serotonin reuptake is related to these pathways. [[K7 s. 1992]]</li>
<li><b>Opioids.</b> The effects of methionine-enkephalin, leucine-enkephalin and β-endorphin, which are mainly associated with the NRM and reticular formation, are antagonised by naloxone. [[K7 s. 1992]] Through μ, δ and κ mechanisms the primary afferent is hyperpolarised, substance P release falls, and some postsynaptic suppression may also occur. [[K7 s. 1992]] The book states that exogenous opioids act mainly postsynaptically on second-order neurones or interneurones in the substantia gelatinosa. [[K7 s. 1992]] <a href="#/dersler/farmakoloji/10a">Opioid receptors and morphine</a></li></ul></section>

<section class="wrap blk ders-sec" id="ag01b-kronik"><h2>Mechanisms that sustain chronic pain</h2>
<p class="intro">In chronic pain, peripheral, central and psychological mechanisms may coexist. [[K7 s. 1992]] In chronic musculoskeletal and visceral pain nociceptor sensitisation predominates, whereas in neuropathic pain damage at different levels of the nervous system may act together. [[K7 s. 1992]]</p>
${ag01bSekil('kronik','Stimulation of the neighbouring fibre when myelin is lost','Partial or complete lesions of a peripheral nerve, the dorsal root ganglion, the root or more central structures may be associated with neuropathic pain. [[K7 s. 1992]]')}
<ul><li><b>Primary afferent.</b> Self-sustaining spontaneous discharge may arise in a neuroma, and marked mechanical sensitivity may develop with chronic pressure. [[K7 s. 1993]] The sensitivity of receptors to mechanical, thermal and chemical stimuli and the number of adrenergic receptors may increase, and inflammation of the nerve may coexist. [[K7 s. 1992]]</li>
<li><b>Cross-talk between fibres.</b> Demyelination may allow electrical short-circuiting between neighbouring sensory fibres and pain fibres. [[K7 s. 1993]] In this process, called ephaptic transmission, an innocuous stimulus applied to the injured area activates a nociceptive fibre. [[K7 s. 1993]]</li>
<li><b>Dorsal horn and thalamus.</b> When receptive fields are reorganised, input from intact surrounding nerves can amplify the signal from the injured area. [[K7 s. 1993]] Spontaneous activity of deafferented neurones, spontaneous discharge in the dorsal horn or thalamic nuclei, and wind-up in WDR neurones contribute to pain. [[K7 s. 1993]]</li>
<li><b>Loss of inhibition.</b> Loss of segmental suppression and loss of descending inhibition that depends on normal sensory input are separate causes of increased transmission. [[K7 s. 1993]] Lesions of the thalamus and other supraspinal structures are also among the mechanisms. [[K7 s. 1993]]</li></ul>
<p>In experiments, systemic local anaesthetics and anticonvulsants suppress spontaneous firing of sensitised or damaged neurones. [[K7 s. 1992–1993]] The clinical benefit obtained with lidocaine, mexiletine or carbamazepine in some patients is consistent with this observation. [[K7 s. 1993]]</p>
<p><b>Sympathetic contribution.</b> Patients with complex regional pain syndrome, deafferentation after avulsion or amputation, and postherpetic neuralgia may benefit from sympathetic block. [[K7 s. 1993]] The response to block supports a sympathetic contribution, but the warm, erythematous skin seen in some patients cannot be explained by vasoconstriction, oedema and hyperalgesia alone. [[K7 s. 1993]] The assumption of ephaptic transmission between a pain fibre and an adjacent demyelinated sympathetic fibre has also not been adequately supported by clinical and experimental observations. [[K7 s. 1993]]</p>
<h3>Psychological and environmental contribution</h3>
<p>These factors usually coexist with other mechanisms, and they rarely explain chronic pain on their own. [[K7 s. 1994]]</p>
<ul><li>In the psychophysiological mechanism, an emotional factor initiates the complaint; tension-type headache is an example. [[K7 s. 1994]]</li>
<li>In operant learning, consequences such as a spouse's attention after a minor injury can reinforce pain behaviour. [[K7 s. 1994]]</li>
<li>The book associates excessive preoccupation with bodily functions with major mood disorders, schizophrenia, and somatisation or conversion. [[K7 s. 1994]]</li>
<li>In the purely psychogenic mechanism, which the book calls somatoform pain, the person suffers even without nociceptive input. [[K7 s. 1994]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01b-stres"><h2>The systemic response to pain</h2>
<p class="intro">In acute pain the stress response is generally proportional to the severity of pain, and moderate or severe pain can impair perioperative recovery wherever it is located. [[K7 s. 1994]]</p>
${ag01bSekil('stres','How does incisional pain restrict breathing?','The afferent limb consists of the pain pathways, and the efferent limb of the sympathetic nervous system and the endocrine response. [[K7 s. 1994]]')}
<p>Sympathetic outflow to the viscera increases and catecholamines are released from the adrenal medulla, and hypothalamus-mediated reflexes also contribute to the hormonal response. [[K7 s. 1994]]</p>
<ul><li><b>Circulation.</b> Hypertension, tachycardia, and increased myocardial excitability and systemic vascular resistance may occur. [[K7 s. 1994]] A normal ventricle usually increases cardiac output, whereas output may fall in a ventricle with impaired function. [[K7 s. 1994–1995]] The increased myocardial oxygen demand may precipitate or aggravate ischaemia. [[K7 s. 1995]]</li>
<li><b>Respiration.</b> As oxygen consumption and carbon dioxide production rise, minute ventilation and the work of breathing increase, especially in patients with lung disease. [[K7 s. 1995]] In pain from a thoracic or abdominal incision, splinting of the chest wall reduces tidal volume and functional residual capacity. [[K7 s. 1995]] Atelectasis, intrapulmonary shunt, hypoxaemia and, less often, hypoventilation may develop, and the reduction in vital capacity impairs coughing and clearance of secretions. [[K7 s. 1995]]</li>
<li><b>Bowel and bladder.</b> Sympathetic tone contracts the sphincters and reduces bowel and bladder motility, favouring ileus and retention. [[K7 s. 1995]] Increased gastric acid predisposes to stress ulceration, and nausea, vomiting and constipation are common. [[K7 s. 1995]] Systemic opioids used in anaesthesia or postoperative analgesia are also a frequent cause of ileus and urinary retention. [[K7 s. 1995]]</li>
<li><b>Metabolism and fluids.</b> Catecholamines, cortisol and glucagon rise, while insulin and testosterone secretion is suppressed. [[K7 s. 1995]] As a result nitrogen balance becomes negative, carbohydrate tolerance is impaired and lipolysis increases. [[K7 s. 1995]] Increases in cortisol, renin, angiotensin, aldosterone and antidiuretic hormone lead to sodium and water retention and then to expansion of the extracellular volume. [[K7 s. 1995]]</li>
<li><b>Haemostasis and immunity.</b> Platelet adhesion may increase, fibrinolysis may decrease and hypercoagulability may develop. [[K7 s. 1995]] Leucocytosis may be accompanied by susceptibility to infection, and sustained hyperglycaemia increases this risk. [[K7 s. 1996]] Stress-related immunosuppression may facilitate tumour growth and metastasis. [[K7 s. 1996]]</li>
<li><b>Mood.</b> Anxiety and sleep disturbance are common in acute pain, and depression in prolonged pain. [[K7 s. 1996]] Feelings of frustration and anger may be directed at family, friends or healthcare workers. [[K7 s. 1996]]</li></ul>
<p>A marked neuroendocrine stress response in chronic pain is generally seen when the pain is severe, recurrent peripheral nociceptive pain, or when a central mechanism predominates, as in pain associated with paraplegia. [[K7 s. 1996]] Sleep and affective disturbances, especially depression, are prominent, and changes in appetite and stress in social relationships are also common. [[K7 s. 1996]]</p></section>

<section class="wrap blk ders-sec" id="ag01b-olcum"><h2>From the patient's description to the measurement tool</h2>
<p class="intro">Ask where and when the pain began, how it feels, what relieves and aggravates it, and how it has changed over time with previous treatments. [[K7 s. 1996]]</p>
${ag01bSekil('olcum','Distribution of word groups in the McGill questionnaire','Reporting the intensity of pain and describing its quality are different measurement tasks. [[K7 s. 1997]]')}
<p>From the history and examination, determine the location and type of pain and any systemic consequences, and also look for the psychological component that accompanies chronic pain. [[K7 s. 1996]] Questionnaires, body diagrams and scales make it easier for the patient to express the pain and its effect on quality of life. [[K7 s. 1996]] Plain radiography, CT, MRI and bone scintigraphy may clarify the underlying cause. Complete the assessment before deciding on treatment options. [[K7 s. 1996–1997]]</p>
<p>Psychological, social and cultural factors shape the subjective experience of pain. [[K7 s. 1997]] The patient may be describing tissue damage, a bodily reaction or emotional distress, so define at the outset which feature is being measured. [[K7 s. 1997]]</p>
<ul><li><b>Numerical rating.</b> The patient gives the intensity of pain a number: 0 is no pain and 10 is the worst pain possible. [[K7 s. 1997]]</li>
<li><b>Wong–Baker FACES.</b> This tool, developed for children aged three years and over, may be useful when communication is difficult. [[K7 s. 1997]] The patient points to the face that fits best among expressions ranging from a smiling face showing no pain to a very unhappy face showing the worst pain. [[K7 s. 1997]]</li>
<li><b>Visual analogue scale (VAS).</b> Give the patient a 10 cm horizontal line with no pain at one end and the worst pain imaginable at the other. [[K7 s. 1997]] The patient marks the intensity on the line, and the distance from the pain-free end to the mark gives the numerical measurement. [[K7 s. 1997]] The results of this simple, quick method correlate well with other reliable methods. [[K7 s. 1997]]</li>
<li><b>McGill Pain Questionnaire (MPQ).</b> The patient selects the word groups that fit the complaint and marks the words that best describe the pain in each group. [[K7 s. 1997]] The twenty word groups comprise 10 sensory groups, 5 affective groups, 1 evaluative group and 4 groups of miscellaneous descriptors. [[K7 s. 1997]]</li></ul>
${ag01bSekil('vas','Move the mark on the VAS','The schematic line on the screen represents the 10 cm line used in actual practice. [[K7 s. 1997]]')}
<p class="viz-foot">The on-screen size of the drawing varies with the device. On a printed VAS the distance between the two ends is 10 cm. [[K7 s. 1997]]</p>
<p>When reading a VAS, take the "no pain" end as the starting point and read the distance between this end and the mark. [[K7 s. 1997]] The nearer the mark is to the other end of the line, the closer the intensity it represents is to the worst pain the patient can imagine. [[K7 s. 1997]] When the patient wants to explain what kind of pain it is, move on to word selection. [[K7 s. 1997]]</p>
<p>The three dimensions of the McGill are sensory–discriminative (nociceptive pathways), motivational–affective (reticular and limbic structures) and cognitive–evaluative (cerebral cortex). [[K7 s. 1997]]</p></section>

<section class="wrap blk ders-sec" id="ag01b-psiko"><h2>Psychosocial factors and loss of function</h2>
<p class="intro">Assess the behavioural contribution when medical investigation does not explain the cause, when the intensity, character or duration of pain is out of proportion to the damage, or when psychosocial problems are prominent. [[K7 s. 1998]]</p>
${ag01bSekil('psiko','Pain and emotional distress in the interview','Psychological assessment clarifies the role of behavioural factors. [[K7 s. 1998]]')}
<p>The Minnesota Multiphasic Personality Inventory (MMPI) helps to assess the clinical impression of psychological factors, but cannot reliably distinguish organic from functional pain. [[K7 s. 1998]] Depression is common in chronic pain, and it is difficult to determine how much it contributes to the patient’s suffering. [[K7 s. 1998]] The Beck Depression Inventory helps to identify patients with major depression. [[K7 s. 1998]]</p>
<p>For functional limitation and quality of life, the Multidimensional Pain Inventory (MPI), SF-36, the Pain Disability Index (PDI) and the Oswestry Disability Index (ODI) can be used. [[K7 s. 1998]] Pain may cause emotional distress and emotional disorders may accompany pain, so treatment covers both problems. [[K7 s. 1998]]</p>
<h3>Conditions in K7 in which an emotional or related disorder takes priority</h3>
<ul><li><b>Somatisation.</b> Medically unexplained bodily symptoms cause involuntary distress and loss of physical function. [[K7 s. 1999]]</li>
<li><b>Conversion.</b> Loss of voluntary movement or sensation suggests a medical illness, but is medically unexplained, is associated with psychological factors, and the symptom is not intentionally produced. [[K7 s. 1999]]</li>
<li><b>Hypochondriasis.</b> Preoccupation with the fear of serious illness persists for more than six months despite adequate medical evaluation and reassurance. [[K7 s. 1999]]</li>
<li><b>Malingering.</b> Physical or psychological symptoms are intentionally produced for external gain such as avoiding work or obtaining compensation. [[K7 s. 1999]]</li>
<li><b>Substance-related disorders.</b> Habitual misuse of prescribed or illicit substances may precede the pain complaints and drug-seeking behaviour and may drive them. [[K7 s. 1999]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01b-emg"><h2>Needle EMG and nerve conduction studies</h2>
<p class="intro">Electrical recording from the muscle and the conduction study of the nerve complement each other, and help to distinguish neurogenic from myogenic disorders and to locate the level of the lesion. [[K7 s. 1999–2000]]</p>
${ag01bSekil('emg','Find the recording site in needle EMG','The needle electrode records the potentials of a single muscle first at rest and then during voluntary contraction. [[K7 s. 2000]]')}
<p>The pattern supporting a diagnosis of entrapment, radicular syndrome, nerve trauma or polyneuropathy can help to localise the lesion among the spinal cord, root, limb plexus and peripheral nerve. [[K7 s. 1999]] When a psychogenic or functional syndrome is suspected, it can clarify the contribution of an organic disorder. [[K7 s. 1999–2000]]</p>
<ul><li><b>Needle recording.</b> Prolonged insertional activity, positive sharp waves, fibrillations and fasciculation potentials suggest denervation. [[K7 s. 2000]] In muscle disease, potential amplitude and duration may change, and polyphasic action potentials may be seen. [[K7 s. 2000]]</li>
<li><b>Motor conduction.</b> A motor or mixed nerve is stimulated supramaximally, and the compound muscle action potential is recorded over the relevant muscle. [[K7 s. 2000]] The latency between the stimulus and the onset of the muscle response reflects the fastest-conducting motor fibres. [[K7 s. 2000]] Amplitude gives information about the number of functioning motor units, and duration about the distribution of conduction velocities in the nerve. [[K7 s. 2000]]</li>
<li><b>Two stimulation sites.</b> Stimulating the same nerve at two points and comparing the latencies allows the conduction velocity to be determined. [[K7 s. 2000]] When a pure sensory nerve is stimulated, the action potential can be recorded proximally or distally, and distal recording is antidromic. [[K7 s. 2000]]</li>
</ul>
${ag01bSekil('motor','Stimulation site and response in a motor conduction study','The trace is schematic; the time from the stimulus to the onset of the response and the duration of the muscle response itself are separate measurements. [[K7 s. 2000]]')}
<p>Start reading the recording from the moment of the stimulus and first find the onset of the muscle potential. [[K7 s. 2000]] Once you have measured this interval, return to the muscle response: its size and its duration answer different questions about the number of motor units and the distribution of conduction velocities. [[K7 s. 2000]]</p>
<ul><li><b>Distribution.</b> Mononeuropathy due to trauma, compression or entrapment can be distinguished from a process involving several nerves. [[K7 s. 2000]] Acute or chronic polyneuropathies, associated with diabetes, alcohol misuse, malnutrition, toxins and drugs such as chemotherapeutic agents, may be widespread and symmetrical. [[K7 s. 2000]] In mononeuropathy multiplex the involvement is focal and irregularly distributed. [[K7 s. 2000]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01b-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01b-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01b-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><span class="tag">Opening question</span><p>You are assessing a patient who presents with pain after an amputation. Which mechanisms do you consider, and how do you measure the pain the patient experiences and the loss of function? [[K7 s. 1993–1998]]</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Ask about the location, onset, character and course of the pain, aggravating and relieving factors, and previous treatments. [[K7 s. 1996]]</li>
<li>Discuss deafferentation, spontaneous peripheral or central discharge and loss of inhibitory input, and mention that a sympathetic contribution may be present in some patients. [[K7 s. 1992–1993]]</li>
<li>Choose the numerical scale or VAS for intensity and the McGill for quality. [[K7 s. 1997]] Ask separately about sleep, mood, quality of life and function. [[K7 s. 1996–1998]]</li>
<li>From the examination, determine the level of the likely lesion, and use EMG and conduction studies to address the question of a neurogenic or myogenic contribution. [[K7 s. 1999–2000]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Name the two ends of a 10 cm VAS, place the patient's mark, and show which distance you would measure. [[K7 s. 1997]]</div>
<h3>Follow-up questions</h3><ul><li>What does a reduction in pain with sympathetic block support, and which explanation is called into question by warm, flushed skin? [[K7 s. 1993]]</li><li>What different questions do the MMPI and the Beck inventory answer? [[K7 s. 1998]]</li><li>What separate pieces of information do you obtain from the latency, amplitude and duration of the motor response? [[K7 s. 2000]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01b-ozet"><h2>Summary</h2><ul class="ozet">
<li>The threshold falls in damaged tissue, and in the dorsal horn repetition of the same input can produce a progressively larger response. [[K7 s. 1988–1990]]</li>
<li>In neuropathic pain, spontaneous discharge, reorganisation of connections and loss of inhibitory control may act together. [[K7 s. 1992–1993]]</li>
<li>Assess the intensity, quality and functional effect of pain separately. [[K7 s. 1996–1998]]</li>
<li>Needle EMG demonstrates muscle activity, and the nerve conduction study demonstrates the timing and size characteristics of the evoked response. [[K7 s. 2000]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/agri/01a">← Definition and classification of pain, and pain pathways</a><a href="#/dersler/agri/01c">Next: Entrapment syndromes, myofascial pain, fibromyalgia and low back pain →</a></nav></section>`
};
