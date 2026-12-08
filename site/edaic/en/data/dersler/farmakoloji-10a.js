VERI.sorular = VERI.sorular || {};
VERI.sorular['far10a-1'] = {
  no: 1, kok: 'Nociceptive transmission and opioid receptors', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 139–141]]',
  onermeler: [
    {t:'Sharp pain is carried by unmyelinated C fibres.', d:false, n:'Sharp pain is carried by small myelinated Aδ fibres and dull pain by C fibres. [[K3 s. 139]]'},
    {t:'Aβ fibres carrying touch stimulate inhibitory interneurons in the dorsal horn.', d:true, n:'These interneurons suppress input from C fibres and so close the gate. [[K3 s. 139–140]]'},
    {t:'An opioid agonist opens voltage-gated calcium channels.', d:false, n:'Via the inhibitory G protein these channels close and transmitter release decreases. [[K3 s. 140]]'},
    {t:'The first opioid receptor to be cloned was the δ receptor.', d:true, n:'The δ receptor was the first opioid receptor to be cloned and has a narrower distribution in the central nervous system than the µ receptor. [[K3 s. 141]]'},
    {t:'Low-dose nociceptin produces analgesia via NOP.', d:false, n:'Hyperalgesia is seen at low doses and analgesia at high doses. [[K3 s. 141]]'}
  ]
};
VERI.sorular['far10a-2'] = {
  no: 2, kok: 'Effects of morphine on body systems', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 143–144]]',
  onermeler: [
    {t:'Morphine reduces respiratory rate more than tidal volume.', d:true, n:'The fall in respiratory rate is more marked and the sensitivity of the brainstem to carbon dioxide is reduced. [[K3 s. 143]]'},
    {t:'Morphine causes nausea by stimulating cells in the vomiting centre.', d:false, n:'Morphine suppresses the vomiting centre but stimulates the chemoreceptor trigger zone. [[K3 s. 143]]'},
    {t:'Morphine-induced miosis can be reversed by atropine.', d:true, n:'Miosis results from stimulation of the Edinger–Westphal nucleus. [[K3 s. 144]]'},
    {t:'Morphine reduces the release of antidiuretic hormone.', d:false, n:'ADH release increases and water excretion may be impaired. [[K3 s. 144]]'},
    {t:'Itching after epidural morphine usually occurs without a rash.', d:true, n:'Neuraxial itching appears to be independent of histamine release. [[K3 s. 143]]'}
  ]
};
VERI.sorular['far10a-3'] = {
  no: 3, kok: 'Kinetics of morphine and diamorphine', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 144–145]]',
  onermeler: [
    {t:'The oral bioavailability of morphine is 70%.', d:false, n:'Hepatic first-pass metabolism limits oral bioavailability to 30%. [[K3 s. 144]]'},
    {t:'Morphine 6-glucuronide accumulates in renal failure.', d:true, n:'Both main glucuronides are excreted in the urine and accumulate in renal failure. [[K3 s. 144]]'},
    {t:'In the elderly, a reduced volume of distribution raises the peak plasma level of morphine.', d:true, n:'When the volume of distribution is reduced, the peak plasma level is higher. [[K3 s. 144]]'},
    {t:'The active metabolites of diamorphine produce its analgesic effect.', d:true, n:'It is a prodrug; ester hydrolysis yields 6-monoacetylmorphine and morphine. [[K3 s. 144–145]]'},
    {t:'The plasma half-life of diamorphine is about 5 minutes.', d:true, n:'Diamorphine is rapidly hydrolysed and the plasma half-life of the parent compound is about 5 minutes. [[K3 s. 145]]'}
  ]
};

const A10A_NAV = [['agri','Pain pathways'],['reseptor','Receptors'],['morfin','Morphine and route of administration'],['etki','Effects on body systems'],['diamorfin','Diamorphine and comparisons'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
function A10A_tablo(baslik, sutunlar, satirlar, sayfa) {
  return `<div class="tbl-wrap a10a-tablo"><table class="tbl"><caption>${baslik} [[K3 s. ${sayfa}]]</caption>
    <thead><tr>${sutunlar.map(s => `<th scope="col">${s}</th>`).join('')}</tr></thead>
    <tbody>${satirlar.map(([ad,...degerler]) => `<tr><th scope="row">${ad}</th>${degerler.map(d => `<td>${d}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
SAYFALAR['dersler/farmakoloji/10a'] = {
 grup:'dersler', eyebrow:'Pharmacology · Part 2 · Chapter 10 · Lesson 10a', baslik:'Opioids: physiology, receptors and morphine',
 lede:'Pain is an unpleasant sensory and emotional experience associated with actual or potential tissue damage. [[K3 s. 139]] Because pain is subjective, its assessment can be based on the patient’s own description. [[K3 s. 139]]',
 html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${A10A_NAV.map(([id,ad]) => `<button type="button" data-scroll="a10a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a10a-agri">
<h2>How does the pain signal pass through the dorsal horn?</h2>
<p class="intro">Pain transmission can be modified all the way from the nociceptor to perception in the central nervous system. [[K3 s. 139]]</p>
<div class="viz"><div class="viz-head"><h3>What closes the gate in the substantia gelatinosa?</h3></div><div data-viz="a10a_kapi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · Control of C-fibre input in the dorsal horn. [[K3 s. 139–140]]</p></div>
<p>The substantia gelatinosa (Rexed lamina II) integrates inputs. [[K3 s. 139]] Second-order neurons cross and ascend on the opposite side to form the spinothalamic and spinoreticular tracts. [[K3 s. 139]]</p>
${A10A_tablo('Compare the primary afferent fibres',['Fibre','Pain','Diameter','Conduction velocity','Dorsal horn'],[
 ['Aδ · small, myelinated','Sharp','2–5 µm','40 m.s⁻¹','II and V'],['C · unmyelinated','Dull','&lt; 2 µm','2 m.s⁻¹','II']
],139)}
<div class="cols"><div class="card"><h3>Source and duration of pain</h3><ul>
<li>Activation of the nociceptor by a noxious stimulus causes nociceptive pain, and dysfunction within the nervous system causes neuropathic pain. [[K3 s. 139]]</li>
<li>The two mechanisms may combine in mixed pain. [[K3 s. 139]] Gallstone pain is a typical example of visceral pain. [[K3 s. 139]]</li>
<li>Two thresholds have been proposed for the transition from acute to chronic pain: about 12 weeks or the point at which pain can no longer be linked to the initial injury. [[K3 s. 139]]</li></ul></div>
<div class="card"><h3>What stimulates the nociceptor?</h3><ul>
<li>Damage may be chemical, mechanical or thermal. [[K3 s. 139]]</li>
<li><b>Activators</b> · H⁺, K⁺, acetylcholine, histamine, serotonin (5-HT) and bradykinin. [[K3 s. 139]]</li>
<li><b>Sensitisers</b> · Prostaglandins, leukotrienes, substance P, neurokinin A and calcitonin gene-related peptide. [[K3 s. 139]]</li></ul></div></div>
<p>Analgesics are considered in three groups: opioids and related drugs, non-steroidal anti-inflammatory drugs (NSAIDs) and other analgesics. [[K3 s. 139]]</p>
</section>
<section class="wrap blk ders-sec" id="a10a-reseptor"><h2>From a receptor to the synaptic response</h2>
<p class="intro">The classical opioid receptors and NOP are seven-transmembrane receptors coupled to inhibitory G proteins. [[K3 s. 140]]</p>
<div class="viz"><div class="viz-head"><h3>What does a µ agonist change at nerve terminals?</h3></div><div data-viz="a10a_sinyal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · From agonist to synaptic response. [[K3 s. 140]]</p></div>
<p>Opiate is the name for natural morphine-like substances. [[K3 s. 140]] Opioids are basic amines, and this wider group also includes synthetic substances with affinity for the receptor. [[K3 s. 140]]</p>
<ul class="iskelet"><li><b>MOP (µ, mu).</b> Named after morphine, it is widely distributed in the central nervous system. [[K3 s. 140]] It is found in the cortex, the basal ganglia, the presynaptic terminals of primary afferents in the dorsal horn and the periaqueductal grey matter where the descending inhibitory pathway begins. [[K3 s. 140]]</li>
<li>µ stimulation causes analgesia, euphoria, miosis, bradycardia and cardiovascular depression. [[K3 s. 140–141]] Reduced CO₂ sensitivity of chemoreceptors depresses breathing, and reduced intestinal secretion and peristalsis lead to constipation. [[K3 s. 140–141]]</li>
<li><b>KOP (κ, kappa).</b> Named after its first agonist, ketocyclazocine. [[K3 s. 140–141]] It causes analgesia, sedation and miosis. [[K3 s. 140]] The absence of respiratory depression is an advantage, but the tendency of κ agonists to behave as µ antagonists seems to limit their use. [[K3 s. 141]]</li>
<li><b>DOP (δ, delta).</b> Named after the vas deferens. [[K3 s. 140]] It was the first receptor to be cloned, has a more restricted central distribution and, like µ, suppresses transmitter release. [[K3 s. 141]] It is associated with analgesia and respiratory depression and may play a role in mood and movement. [[K3 s. 140–141]]</li>
<li><b>NOP.</b> The non-classical nociceptin/orphanin FQ receptor, discovered during cloning, is associated with anxiety, depression and the regulation of appetite. [[K3 s. 140]] Nociceptin/orphanin FQ has effects similar to µ stimulation, but its spinal and supraspinal effect is hyperalgesia at low doses and analgesia at high doses. [[K3 s. 141]] NOP antagonists provide long-lasting analgesia and prevent morphine tolerance, so they may be useful in the future. [[K3 s. 141]]</li></ul>
${A10A_tablo('Receptor affinity of ligands (+ to +++, — = no affinity)',['Ligand','µ','κ','δ','NOP'],[
 ['Endorphins','+++','+++','+++','—'],['Enkephalins','+','—','+++','—'],['Dynorphins','+','+++','—','—'],['N/OFQ','—','—','—','+++'],['Morphine','+++','+','+','—'],['Fentanyl','+++','+','—','—'],['Naloxone','+++','++','++','—']
],143)}
</section>
<section class="wrap blk ders-sec" id="a10a-morfin"><h2>Route of administration and kinetics of morphine</h2>
<p class="intro">Morphine, a natural phenanthrene derivative with a complex structure, is a µ agonist and the standard of comparison for other opioids. [[K3 s. 141]]</p>
<div class="tbl-wrap a10a-tablo"><table class="tbl"><caption>Dose and effect of morphine by route of administration</caption><thead><tr><th scope="col">Route</th><th scope="col">Dose in the book</th><th scope="col">Distinguishing feature</th></tr></thead><tbody>
<tr><th scope="row">Oral</th><td>5–20 mg every 4 hours [[K3 s. 141]]</td><td>Bioavailability 30% [[K3 s. 144]]</td></tr>
<tr><th scope="row">IM</th><td>0.1–0.2 mg/kg every 4 hours [[K3 s. 141]]</td><td>Peak at 30 minutes, duration 3–4 hours [[K3 s. 144]]</td></tr>
<tr><th scope="row">IV</th><td>Titrated to effect, total dose similar to IM [[K3 s. 141]]</td><td>Peak at 10 minutes, duration 3–4 hours [[K3 s. 144]]</td></tr>
<tr><th scope="row">Epidural</th><td>2–4 mg [[K3 s. 144]]</td><td rowspan="2">Respiratory depression may be delayed [[K3 s. 141]]</td></tr>
<tr><th scope="row">Intrathecal</th><td>0.2–1.0 mg [[K3 s. 144]]</td></tr>
</tbody></table></div>
<div class="viz"><div class="viz-head"><h3>Where is oral morphine absorbed and where does first-pass metabolism occur?</h3></div><div data-viz="a10a_yol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Front view · Oral administration, absorption and hepatic first-pass metabolism. [[K3 s. 141]] [[K3 s. 144]]</p></div>
<p>Tablets, suspension, suppositories, slow-release capsules and granules are available in various doses. [[K3 s. 141]] IV or IM preparations contain 10–30 mg.mL⁻¹. [[K3 s. 141]] The doses in the book are a guide, and more frequent administration or dose escalation may be needed. [[K3 s. 141]]</p>
<div class="cols"><div class="card"><h3>Oral and parenteral morphine</h3><ul>
<li>The oral dose is 5–20 mg every 4 hours. [[K3 s. 141]] Because of hepatic first-pass metabolism, oral bioavailability is 30%. [[K3 s. 144]]</li>
<li>The IM dose is 0.1–0.2 mg.kg⁻¹ every 4 hours, and by the IV route a similar total dose is titrated to effect. [[K3 s. 141]]</li>
<li>Peak effect is reached at 10 minutes after IV injection and at 30 minutes after IM injection, and the effect lasts 3–4 hours by both routes. [[K3 s. 144]]</li></ul></div>
<div class="card"><h3>Neuraxial morphine</h3><p>The book reports 2–4 mg epidurally and 0.2–1.0 mg intrathecally. [[K3 s. 144]] By both routes, delayed respiratory depression may develop because of low lipid solubility. [[K3 s. 141]]</p></div></div>
<ul class="iskelet"><li><b>Absorption.</b> Morphine, a weak base (pKa 8.0), is ionised in the acidic stomach, so absorption is delayed until it becomes non-ionised in the relatively alkaline small intestine. [[K3 s. 144]]</li>
<li><b>Distribution.</b> Low lipid solubility slows subcutaneous absorption, so this route is generally avoided. [[K3 s. 141]] Brain concentration also falls slowly, and plasma level does not correlate with effect. [[K3 s. 144]]</li>
<li><b>Biotransformation.</b> Metabolism takes place mainly in the liver and partly in the kidney, and involves both glucuronidation and N-demethylation. [[K3 s. 144]]</li>
<li><b>Morphine 3-glucuronide.</b> Up to 70% of morphine is converted to this metabolite, which appears to affect wakefulness and is probably a µ antagonist. [[K3 s. 144]]</li>
<li><b>Morphine 6-glucuronide.</b> It is 13 times as potent as morphine and has a similar duration of action. [[K3 s. 144]] Both glucuronides are excreted in the urine and accumulate in renal failure. [[K3 s. 144]]</li>
<li><b>Age.</b> Because the conjugating capacity of the liver is low, the neonate is more sensitive than the adult. [[K3 s. 144]] In the elderly, a smaller volume of distribution results in a higher peak plasma level. [[K3 s. 144]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a10a-etki"><h2>Effects of morphine on body systems</h2>
<p class="intro">Morphine relieves visceral pain in particular; its effect is more limited in sharp or superficial pain. [[K3 s. 143]]</p>
<div class="viz"><div class="viz-head"><h3>How may breathing change when the hypoxic stimulus is removed?</h3></div><div data-viz="a10a_solunum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · Respiratory response after morphine. [[K3 s. 143]]</p></div>
<p>The dose escalation that is occasionally needed is usually due to a change in pathophysiology rather than to dependence. [[K3 s. 143]]</p>
<div class="cols"><div class="card"><h3>Respiration and circulation</h3><ul>
<li>Respiratory rate falls more than tidal volume, and cough is suppressed. [[K3 s. 143]]</li>
<li>Histamine release may cause bronchospasm. [[K3 s. 143]] Histamine and reduced sympathetic tone may cause mild bradycardia and hypotension; there is no direct myocardial depression. [[K3 s. 143]]</li>
<li>Slow administration may limit histamine-related hypotension and bronchospasm. [[K3 s. 143]]</li></ul></div>
<div class="card"><h3>Nausea and the gut</h3><ul>
<li>The chemoreceptor trigger zone is stimulated via 5-HT₃ and dopamine receptors, and nausea and vomiting may develop. [[K3 s. 143]] Cells in the vomiting centre, on the other hand, are suppressed. [[K3 s. 143]]</li>
<li>Intestinal sphincters contract, and spastic immobility causes constipation. [[K3 s. 143]] Contraction of the sphincter of Oddi raises biliary pressure, but its clinical significance is uncertain. [[K3 s. 143]]</li></ul></div>
<div class="card"><h3>Two patterns of pruritus</h3><ul>
<li>Histamine-related rash and itching can be reversed by naloxone. [[K3 s. 143]]</li>
<li>The most marked itching follows intrathecal or epidural administration; it is usually without a rash and appears to be independent of histamine. [[K3 s. 143]] Antihistamines may help, probably through sedation. [[K3 s. 143]]</li></ul></div>
<div class="card"><h3>Nervous system, eye and muscle</h3><ul>
<li>Sedation, euphoria and dysphoria are seen with increasing doses. [[K3 s. 143]]</li>
<li>Chest wall rigidity sometimes develops with morphine and other opioids; the interaction of opioid receptors with dopaminergic and GABA pathways in the substantia nigra and striatum may be responsible. [[K3 s. 143]]</li>
<li>Stimulation of the Edinger–Westphal nucleus causes miosis, which atropine can reverse. [[K3 s. 144]]</li></ul></div>
<div class="card"><h3>Hormones and urinary tract</h3><ul>
<li>The release of ACTH (adrenocorticotrophic hormone), prolactin and gonadotrophic hormone is reduced. [[K3 s. 144]] An increase in antidiuretic hormone (ADH) may impair water excretion and lead to hyponatraemia. [[K3 s. 144]]</li>
<li>Increased tone of the detrusor and the bladder sphincter may precipitate urinary retention, and ureteric tone also rises. [[K3 s. 144]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a10a-diamorfin"><h2>Diamorphine and comparison of opioids</h2>
<p class="intro">Diamorphine, a diacetylated morphine derivative, is a prodrug without affinity for the receptor; its analgesia and other effects come from its active metabolites. [[K3 s. 144–145]]</p>
<ul><li><b>Diamorphine.</b> Ester hydrolysis in the liver, plasma and central nervous system yields two active metabolites, 6-monoacetylmorphine and morphine. [[K3 s. 145]]</li>
<li><b>Morphine.</b> It is glucuronidated mainly in the liver and also in the kidney. The two main products are morphine 3-glucuronide and morphine 6-glucuronide. [[K3 s. 144]]</li></ul>
<div class="viz"><div class="viz-head"><h3>Why do morphine glucuronides accumulate in renal failure?</h3></div><div data-viz="a10a_metabolit"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · The dots represent the two glucuronides. Their number and speed are not measured values. [[K3 s. 144–145]]</p></div>
<ul class="iskelet"><li><b>Presentation.</b> Diamorphine is available as a 10 mg tablet or as a readily soluble white powder of diamorphine hydrochloride for injection (5, 10, 30, 100 or 500 mg). [[K3 s. 144]]</li>
<li><b>Use.</b> For severe pain and dyspnoea associated with pulmonary oedema, the parenteral dose is 2.5–10 mg. [[K3 s. 144]] For analgesia, 0.1–0.4 mg intrathecally or 1–3 mg epidurally is used. [[K3 s. 144]]</li>
<li><b>Lipid solubility.</b> Because diamorphine is more lipid-soluble than morphine, delayed respiratory depression is theoretically less likely after neuraxial administration. [[K3 s. 144]] The subcutaneous route is effective and it is well absorbed from the gut, but extensive first-pass metabolism keeps oral bioavailability low. [[K3 s. 145]]</li>
<li><b>Plasma.</b> Protein binding is 40%, pKa 7.6 and the non-ionised fraction at pH 7.4 is 37%. [[K3 s. 145]] The plasma half-life of the parent compound is about 5 minutes. [[K3 s. 145]]</li>
<li><b>Potency and euphoria.</b> Diamorphine is stated to be about twice as potent as morphine. [[K3 s. 144]] Diamorphine produces the most marked euphoria of all the opioids, a property linked to its misuse. [[K3 s. 145]]</li></ul>
${A10A_tablo('Elimination and distribution',['Opioid','Half-life (min)','Clearance (mL.min⁻¹.kg⁻¹)','Volume of distribution (L.kg⁻¹)'],[
 ['Morphine','170','16','3.5'],['Pethidine','210','12','4.0'],['Fentanyl','190','13','4.0'],['Alfentanil','100','6','0.6'],['Remifentanil','10','40','0.3']
],145)}
${A10A_tablo('Plasma and lipid solubility',['Opioid','Protein bound (%)','pKa','Non-ionised (%), pH 7.4','Relative lipid solubility¹'],[
 ['Morphine','35','8.0','23','1'],['Pethidine','60','8.7','5','30'],['Fentanyl','83','8.4','9','600'],['Alfentanil','90','6.5','89','90'],['Remifentanil','70','7.1','68','20']
],145)}
<p>¹ Relative solubility is based on the octanol/water partition coefficient. [[K3 s. 145]]</p>
${A10A_tablo('Doses equivalent to 10 mg oral morphine',['Drug','Route','Potency relative to oral morphine','Equivalent dose'],[
 ['Morphine','Oral','1','10 mg'],['Morphine','IM / IV / SC','2','5 mg'],['Diamorphine','IM / IV / SC','3.3','3 mg'],['Codeine phosphate','Oral','0.1','100 mg'],['Dihydrocodeine','Oral','0.1','100 mg'],['Tramadol','Oral','0.15','67 mg'],['Tapentadol','Oral','0.4','25 mg'],['Oxycodone','Oral','1.5','6.6 mg']
],145)}
</section>
<section class="wrap blk ders-sec" id="a10a-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="far10a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far10a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far10a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a10a-p2"><h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Describe how morphine relieves visceral pain. How do the route of administration and renal function affect the response to morphine?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Morphine is particularly effective in visceral pain. [[K3 s. 143]] µ receptors are found at primary afferent terminals in the dorsal horn and at the origin of the descending inhibitory pathway. [[K3 s. 140]]</li>
<li>With µ stimulation, voltage-gated Ca²⁺ channels close, K⁺ efflux hyperpolarises the membrane, inhibition of adenylyl cyclase reduces cAMP and transmitter release is suppressed. [[K3 s. 140]]</li>
<li>Because of first-pass metabolism, the bioavailability of oral morphine is 30%. [[K3 s. 144]] Peak effect is seen at 10 minutes by the IV route and at 30 minutes by the IM route. [[K3 s. 144]]</li>
<li>Low lipid solubility slows subcutaneous absorption and is associated with delayed respiratory depression after neuraxial administration. [[K3 s. 141]]</li>
<li>The two glucuronides excreted in the urine accumulate in renal failure. Morphine 6-glucuronide is 13 times as potent as morphine. [[K3 s. 144]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> In a diagram running from the µ receptor in the dorsal horn to transmitter release, label the Ca²⁺ channel, the K⁺ current and cAMP. [[K3 s. 140]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> How may supplemental oxygen affect breathing after morphine? How would you recognise neuraxial itching? Which metabolites produce the effect of diamorphine?</div></div>
</section>
<section class="wrap blk ders-sec" id="a10a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Aβ fibres and descending pathways stimulate inhibitory interneurons in the dorsal horn and suppress C-fibre input. [[K3 s. 139–140]]</li>
<li>The synaptic effect of an opioid agonist is a reduction in transmitter release. [[K3 s. 140]]</li>
<li>With morphine, the sensitivity of the brainstem to CO₂ falls, and the response to hypoxia is relatively preserved. [[K3 s. 143]]</li>
<li>With morphine, plasma level does not reflect effect, and in renal failure both main glucuronides accumulate. [[K3 s. 144]]</li>
<li>Diamorphine is rapidly converted to 6-monoacetylmorphine and morphine. [[K3 s. 145]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="10a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/09f">← 09f · Xenon and non-anaesthetic medical gases</a><a href="#/dersler/farmakoloji/10b">Next: 10b · Other opioids and opioid antagonists →</a></nav>
</section>`
};
