/* Fizyoloji Bölüm 80 · Hipotalamus ve hipofiz (K1 İngilizce baskı s. 391–395).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz80-1'] = {
  no: 1, kok: 'For hormones and the functions of the hypothalamus:', kagit: 'Paper A · physiology, Chapter 80', kaynak: '[[K1 s. 391–392]]',
  onermeler: [
    { t: 'Steroid hormones are stored in secretory granules after synthesis.', d: false, n: 'False. Steroids and eicosanoids are synthesised and released immediately when needed and are not stored; it is the peptide hormones that are stored in granules. [[K1 s. 391]]' },
    { t: 'LH, FSH and TSH are glycopeptide hormones with carbohydrate groups attached to the protein chain.', d: true, n: 'True. Examples of short peptide chains are TRH, ADH, ACTH and insulin; examples of long protein chains are GH and PRL. [[K1 s. 391]]' },
    { t: 'Thyroxine acts through cell membrane receptors, like the catecholamines.', d: false, n: 'False. Although all three derive from a single amino acid, thyroxine binds to receptors in the cell nucleus and is retained within thyroglobulin. [[K1 s. 391]]' },
    { t: 'Stimulation of the anterior hypothalamus causes sleep, and stimulation of the posterior hypothalamus causes wakefulness.', d: true, n: 'True. Circadian rhythms are also thought to originate from the hypothalamus. [[K1 s. 392]]' },
    { t: 'The posterior lobe of the pituitary is controlled by hypothalamic hormones released into the long portal veins.', d: false, n: 'False. The portal route controls the anterior lobe; the posterior lobe is controlled by direct neural connections from the hypothalamus. [[K1 s. 392]]' },
  ],
};
VERI.sorular['fiz80-2'] = {
  no: 2, kok: 'For the anatomy and blood supply of the pituitary:', kagit: 'Paper A · physiology, Chapter 80', kaynak: '[[K1 s. 392–393]]',
  onermeler: [
    { t: 'The cavernous sinus contains cranial nerves III, IV and VI, V1, V2 and the internal carotid artery.', d: true, n: 'True. The cavernous sinus lies on either side of the pituitary; above the pituitary are the stalk, the optic chiasm and the third ventricle. [[K1 s. 392]]' },
    { t: 'The adenohypophysis develops from neural ectoderm extending down from the hypothalamus.', d: false, n: 'False. The adenohypophysis develops from an invagination of oral ectoderm in the pharynx (Rathke\'s pouch); it is the neurohypophysis that develops from neural ectoderm. [[K1 s. 392]]' },
    { t: 'The anterior lobe receives most of its blood through the long portal veins.', d: true, n: 'True. The long portal veins connect the capillary network of the lower hypothalamus and stalk to that of the anterior lobe, so hypothalamic hormones reach the anterior lobe directly. [[K1 s. 392]]' },
    { t: 'The posterior lobe is supplied by the superior hypophyseal artery.', d: false, n: 'False. The posterior lobe is supplied by the inferior hypophyseal artery, a branch of the ICA; the superior hypophyseal artery supplies the anterior lobe. [[K1 s. 392–393]]' },
    { t: 'Venous blood from both lobes drains directly into the jugular bulb.', d: false, n: 'False. Venous blood from the anterior and posterior lobes drains into the cavernous sinuses. [[K1 s. 393]]' },
  ],
};
VERI.sorular['fiz80-3'] = {
  no: 3, kok: 'For pituitary hormones and pituitary adenoma:', kagit: 'Paper A · physiology, Chapter 80', kaynak: '[[K1 s. 393–395]]',
  onermeler: [
    { t: 'Most of the effects of GH are mediated by IGF-1 released from the liver.', d: true, n: 'True. Its direct effect is lipolysis through GH receptors on fat cells; IGF-1 also suppresses GH secretion from the pituitary. [[K1 s. 393–394]]' },
    { t: 'Compression of the pituitary stalk increases prolactin by preventing dopamine from reaching the anterior pituitary.', d: true, n: 'True. No hypothalamic hormone stimulates PRL secretion. Dopamine tonically inhibits it. [[K1 s. 394]]' },
    { t: 'ADH and oxytocin are synthesised in cells of the posterior lobe.', d: false, n: 'False. Both are synthesised in the hypothalamus, transported along axons to the posterior lobe and stored in granules in the nerve endings. [[K1 s. 394]]' },
    { t: 'Alcohol stimulates ADH secretion and reduces urine volume.', d: false, n: 'False. Alcohol suppresses ADH secretion and causes diuresis. [[K1 s. 395]]' },
    { t: 'Acromegaly is associated with cardiomyopathy and sleep apnoea, as well as hypertension and diabetes.', d: true, n: 'True. Macrognathia, macroglossia and overgrowth of upper airway soft tissue can also make intubation difficult. [[K1 s. 395]]' },
  ],
};

const D80_NAV = [
  ['d80-hormon', 'Types of hormone'], ['d80-hipotalamus', 'Functions of the hypothalamus'], ['d80-anatomi', 'Pituitary: structure and blood supply'],
  ['d80-eksen', 'Hypothalamic hormones and the axis'], ['d80-on', 'Anterior lobe hormones'], ['d80-arka', 'Posterior lobe'],
  ['d80-adenom', 'Pituitary adenoma'], ['d80-p1', 'Part I'], ['d80-p2', 'Part II'], ['d80-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/80'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 9 · Chapter 80', baslik: 'Hypothalamus and pituitary',
  lede: 'The hypothalamus links the brain, the autonomic nervous system and the endocrine system; the pituitary beneath it delivers these signals to the bloodstream. This lesson covers the types of hormone, the structure and blood supply of the pituitary, the hormones of its two lobes, and the anaesthetic problems of pituitary adenoma. [[K1 s. 391–395]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D80_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d80-hormon">
  <h2>What is a hormone, and what types are there?</h2>
  <p class="intro">A hormone is a substance released into the blood by a cell, gland or organ that carries a signal to tissues elsewhere in the body; by chemical structure, hormones fall into three classes. [[K1 s. 391]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Three classes: where are they stored, where do they bind?</h3></div>
    <div data-viz="f80_tur"></div>
    <p class="viz-cap" aria-live="polite"><b>Peptide hormones.</b> They are stored in granules and released by exocytosis, then bind to cell-surface receptors. Choose another class. [[K1 s. 391]]</p>
    <p class="viz-foot">Schematic target cell; the arrows show only the site of storage and the receptor.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Peptide hormones</b> are the commonest type: short peptide chains (TRH, ADH, ACTH, insulin), long protein chains (GH, prolactin) and <b>glycopeptides</b> with carbohydrate groups attached (LH, FSH, TSH). [[K1 s. 391]]</p>
    <p><b>Lipid- and phospholipid-derived hormones</b> have two subtypes. <b>Steroids</b> (aldosterone, testosterone, oestrogen, cortisol) are derived from cholesterol; being highly lipid soluble, they cross the membrane and bind to a cytosolic receptor, and the complex influences gene transcription in the nucleus. <b>Eicosanoids</b> (prostaglandins, thromboxanes, leukotrienes) are derived from the phospholipid layer of the cell membrane; their functions are wide-ranging and their mechanisms complex. Both are synthesised and released immediately when needed. [[K1 s. 391]]</p>
    <p><b>Monoamine derivatives</b> are derived from a single amino acid: catecholamines from phenylalanine or tyrosine, serotonin from tryptophan, thyroxine from tyrosine. They behave differently: catecholamines and serotonin are stored in granules and bind to a membrane receptor; thyroxine is retained within thyroglobulin (Chapter 81) and binds to a nuclear receptor. [[K1 s. 391]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d80-hipotalamus">
  <h2>Functions of the hypothalamus</h2>
  <p class="intro">The small hypothalamus, which forms the ventral part of the diencephalon beneath the thalamus, controls many bodily functions. [[K1 s. 391]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Eight functions, one centre</h3></div>
    <div data-viz="f80_islev"></div>
    <p class="viz-cap" aria-live="polite"><b>Autonomic.</b> Relays input from the limbic system to the medulla oblongata; emotional stress such as fear initiates a sympathetic response. Touch another function. [[K1 s. 391–392]]</p>
    <p class="viz-foot">Schematic map; the positions of the centres are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Temperature regulation:</b> integrates peripheral and central thermoreceptor signals and balances the heat loss and heat gain centres (Chapter 89). <b>Hunger:</b> the feeding and satiety centres are influenced by hypothalamic glucose, gastrointestinal hormones (cholecystokinin, glucagon) and leptin released by adipose tissue. <b>Body water</b> (Chapter 69): the thirst centre controls water intake, and osmoreceptors control renal water excretion through ADH. [[K1 s. 392]]</p>
    <p><b>Sleep–wake:</b> stimulation of the anterior hypothalamus causes sleep and stimulation of the posterior hypothalamus causes wakefulness; circadian rhythms are thought to originate here. <b>Behaviour:</b> the 'punishment' and 'reward' centres. <b>Sexual function:</b> the pulsatile release of gonadotropins and the gonadotropin surge that triggers ovulation. <b>Pituitary:</b> it governs the anterior lobe with hormones released into the long portal veins, and the posterior lobe through direct nerve connections. [[K1 s. 392]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d80-anatomi">
  <h2>Pituitary: position, lobes and blood supply</h2>
  <p class="intro">The pea-sized pituitary lies in the sella turcica of the sphenoid bone, immediately below the hypothalamus, to which it is connected by the pituitary stalk. [[K1 s. 392]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Anatomical relations, lobes and portal circulation step by step</h3></div>
    <div data-viz="f80_kan"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Position.</b> The pituitary lies in the sella turcica; it is roofed by the diaphragma sellae, a fold of dura, and the stalk passes through the central opening. Press the Next button. [[K1 s. 392]]</p>
    <p class="viz-foot">Schematic sagittal/coronal section; sizes are not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Anatomical relations:</b> above are the pituitary stalk, the optic chiasm and the third ventricle; on either side are the cavernous sinuses, containing cranial nerves III, IV and VI, V1, V2 and the internal carotid artery (ICA). [[K1 s. 392]]</p>
    <p>The <b>lobes</b> have different origins. The large <b>anterior lobe (adenohypophysis)</b> develops from an invagination of oral ectoderm in the embryonic pharynx, <b>Rathke's pouch</b>. The <b>posterior lobe (neurohypophysis)</b> is neural ectoderm extending down from the hypothalamus and never separates from it: the extension remains as the pituitary stalk. The very thin <b>pars intermedia</b> between them also comes from Rathke's pouch, is often counted as part of the anterior lobe and is poorly developed in humans. [[K1 s. 392]]</p>
    <p>The <b>blood supply</b> is complex. The anterior lobe is supplied by the superior hypophyseal artery, a branch of the ICA, and receives most of its blood through the <b>long portal veins</b>; the portal vein joins two capillary networks. The <b>short portal veins</b> carry some blood from the posterior lobe to the anterior lobe. The posterior lobe is supplied by the inferior hypophyseal artery, a branch of the ICA. The veins of both lobes drain into the cavernous sinuses. [[K1 s. 392–393]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d80-eksen">
  <h2>Hypothalamic hormones and the hypothalamic–pituitary axis</h2>
  <p class="intro">The hypothalamus governs the anterior lobe by releasing six hormones into the long portal veins; the axis limits itself through two negative feedback loops. [[K1 s. 393]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Short and long loops: change the peripheral hormone</h3></div>
    <div data-viz="f80_geri"></div>
    <p class="viz-cap" aria-live="polite"><b>Balance.</b> The hypothalamic hormone stimulates the anterior lobe, the anterior lobe hormone stimulates the peripheral gland, and the peripheral hormone suppresses the two levels above it. Change the secretion of the peripheral gland. [[K1 s. 393–394]]</p>
    <p class="viz-foot">Schematic qualitative model; the slider sets the peripheral hormone level directly, and the upper levels change in the opposite direction. The numbers are not physiological measurements.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The six hypothalamic hormones: <b>TRH</b> stimulates TSH, <b>GnRH</b> stimulates FSH and LH, <b>CRH</b> stimulates ACTH and <b>GHRH</b> stimulates GH; <b>somatostatin</b> suppresses GH and moderately suppresses TSH; <b>dopamine</b> suppresses prolactin. [[K1 s. 393]]</p>
    <p>The <b>hypothalamic–pituitary axis</b> comprises the interactions between the hypothalamus, the anterior lobe and the target organ. <b>Short loop:</b> the anterior lobe hormone suppresses the release of its own hypothalamic hormone. <b>Long loop:</b> the peripheral hormone released in response to the anterior lobe hormone (e.g. cortisol from the adrenal cortex in response to ACTH) suppresses both pituitary and hypothalamic secretion. [[K1 s. 393]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d80-on">
  <h2>Hormones of the anterior lobe</h2>
  <p class="intro">The anterior lobe secretes six hormones: two (PRL, GH) act directly on their own receptors in the tissues, and four (TSH, FSH, LH, ACTH) stimulate an endocrine gland. [[K1 s. 393]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Each hormone: stimuli, inhibitors, target and effect</h3></div>
    <div data-viz="f80_on"></div>
    <p class="viz-cap" aria-live="polite"><b>TSH.</b> A glycoprotein; it increases the synthesis and release of active T3 and its precursor T4 in the thyroid. TRH stimulates it, and circulating T3 suppresses it by negative feedback. Choose another hormone. [[K1 s. 393]]</p>
    <p class="viz-foot">Schematic axis cards; the drawing of ACTH and α-MSH is consistent with the Atlas note below.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The axes of the stimulating hormones: <b>hypothalamic–pituitary–thyroid</b>, <b>–gonadal</b> and <b>–adrenal</b>. FSH and LH together are called the <b>gonadotropins</b>; pulsatile GnRH stimulates them and testosterone or oestrogen suppresses them. In women, the LH surge triggers ovulation. LH then promotes development of the corpus luteum. In men, LH stimulates testosterone production by Leydig cells. FSH supports oestrogen synthesis and follicle development in women and sperm maturation in men. [[K1 s. 393]]</p>
    <p><b>ACTH</b> is a small peptide; CRH stimulates it and cortisol suppresses it; it makes the zona fasciculata secrete cortisol. Over time it is broken down to form α-MSH; the skin pigmentation seen in Addison's disease with high ACTH is attributed to this. The pars intermedia secretes α-MSH as a seventh hormone; increased α-MSH is responsible for the pigmentation of pregnancy and Addison's disease. [[K1 s. 393–394]]</p>
    <p><b>GH</b> is an anabolic protein. Its direct effect is lipolysis and increased fatty acids through GH receptors on fat cells; most of its effects, however, occur through <b>IGF-1</b>, which the liver releases in response to GH and which drives cell growth. GH is released in pulses, especially at night. GHRH stimulates GH secretion, while somatostatin and IGF-1 inhibit it. The plasma level is usually very low; it rises with physiological stress, hypoglycaemia and exercise. [[K1 s. 393–394]]</p>
    <p><b>Prolactin</b> promotes breast development during pregnancy and milk production after delivery. No hypothalamic hormone stimulates prolactin secretion. Dopamine tonically inhibits it. Suckling, sexual intercourse, stress and epileptic seizures increase PRL; a tumour can increase it both by secretion (adenoma) and by stalk compression (dopamine cannot get through). [[K1 s. 394]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The pars intermedia is almost absent in the adult human; α-MSH and ACTH are cleaved from the same precursor molecule (POMC). The main cause of Addison pigmentation is increased ACTH stimulating melanocortin receptors on melanocytes.</div>
</section>

<section class="wrap blk ders-sec" id="d80-arka">
  <h2>Posterior lobe: ADH and oxytocin</h2>
  <p class="intro">The posterior lobe releases two hormones but makes neither: ADH and oxytocin are synthesised in the hypothalamus and stored in the nerve endings. [[K1 s. 394]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From synthesis to release, then ADH feedback</h3></div>
    <div data-viz="f80_arka"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Synthesis.</b> ADH and oxytocin are made in neurones in the hypothalamus and packaged into small vesicles. Press the Next button. [[K1 s. 394]]</p>
    <p class="viz-foot">Schematic neurone and nephron; the osmolarity bar is qualitative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The vesicles are transported along axons to the posterior lobe; an action potential from the hypothalamus triggers release of the granule contents into the systemic circulation. [[K1 s. 394]]</p>
    <p><b>ADH</b> is a small peptide. <b>Antidiuretic effect:</b> it inserts water channels (aquaporins) and urea transporters (UT-A1) into the collecting duct cell membrane and increases water reabsorption (Chapter 69). Its main stimulus is a rise in plasma osmolarity; reabsorption lowers the osmolarity, which in turn reduces ADH. <b>Vasoconstriction</b> (hence the name vasopressin): at normal levels it contributes little to arteriolar tone, but at high levels it is a powerful vasoconstrictor; in hypovolaemic shock the dramatic rise in ADH is an important compensation for maintaining blood pressure. It is also released in physiological stress; alcohol suppresses it and causes diuresis. [[K1 s. 394–395]]</p>
    <p><b>Oxytocin</b> is a small peptide very similar in structure to ADH. In labour it contracts uterine smooth muscle in response to stretching of the cervix by the fetal head; in breastfeeding it contracts the myoepithelial cells of the breast in response to suckling and squeezes milk into the ducts (milk let-down reflex). It plays a role in mother–infant bonding and in trust between adults, and is called the 'cuddle hormone'. [[K1 s. 395]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d80-adenom">
  <h2>Clinical importance: pituitary adenoma</h2>
  <p class="intro">Tumours of the anterior lobe are usually benign but present in four ways, and they confront the anaesthetist with three problems. [[K1 s. 395]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>As the tumour grows: secretion, failure, compression</h3></div>
    <div data-viz="f80_adenom"></div>
    <p class="viz-cap" aria-live="polite"><b>Small secreting tumour.</b> Noticed early because of the effects of hormone excess; e.g. excess PRL causes galactorrhoea. Increase the tumour size. [[K1 s. 395]]</p>
    <p class="viz-foot">Schematic coronal section; the size slider is qualitative, and the book gives no figure for tumour size.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Four presentations: <b>hypersecretion</b> (a secreting tumour causes symptoms while still small), <b>hyposecretion</b> (large tumours often do not secrete; they compress normal cells and cause hypothyroidism, adrenocortical insufficiency or infertility), <b>mass effect</b> (optic chiasm: classically bitemporal hemianopia; cranial nerve palsy; third ventricle: obstructive hydrocephalus) and an <b>incidental finding</b> on CT or MRI. [[K1 s. 395]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Anaesthetic problem</th><th>What to expect</th></tr></thead>
    <tbody>
      <tr><td>Nature of the surgery</td><td>Debulking is usually done by the trans-sphenoidal route: shared airway, minimal haemodynamic fluctuation, smooth extubation. [[K1 s. 395]]</td></tr>
      <tr><td>Coexisting diseases</td><td>Cushing's disease (ACTH-secreting adenoma): hypertension, diabetes mellitus. Acromegaly (GH-secreting adenoma): in addition to these, cardiomyopathy and sleep apnoea. [[K1 s. 395]]</td></tr>
      <tr><td>Airway</td><td>In acromegaly, macrognathia, macroglossia and overgrowth of upper airway soft tissue can make intubation difficult. [[K1 s. 395]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="d80-p1">
  <h2>In Part I</h2>
  <p class="intro">Asked in MTFs: hormone classes and receptor sites, the functions of the hypothalamus, the anatomical relations, embryology and blood supply of the pituitary, the six hypothalamic hormones, the short and long loops, the control of anterior lobe hormones, suppression of PRL by dopamine, the posterior lobe hormones, the presentations of adenoma and the anaesthetic problems. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz80-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz80-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz80-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d80-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the anatomy of the pituitary and its relationship to the hypothalamus. A patient with acromegaly is coming for trans-sphenoidal pituitary surgery: starting from the physiology, what problems would you expect?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Position and anatomical relations.</b> Sella turcica, diaphragma sellae, stalk; above, the optic chiasm and third ventricle; on either side, the cavernous sinus (III, IV, VI, V1, V2, ICA). [[K1 s. 392]]</li>
    <li><b>Lobes.</b> Anterior: Rathke's pouch (oral ectoderm); posterior: neural ectoderm, connected to the hypothalamus by the stalk; pars intermedia thin. [[K1 s. 392]]</li>
    <li><b>Blood supply.</b> Superior hypophyseal artery + long portal veins (most of the blood) + short portal veins → anterior; inferior hypophyseal artery → posterior; veins to the cavernous sinus. [[K1 s. 392–393]]</li>
    <li><b>Control.</b> Six hypothalamic hormones reach the anterior lobe via the portal circulation. Neural signals from the hypothalamus control the posterior lobe. Short and long negative feedback loops. [[K1 s. 392–393]]</li>
    <li><b>Hormones.</b> Anterior: PRL, GH (direct) and TSH, FSH, LH, ACTH (stimulating); posterior: ADH and oxytocin, made in the hypothalamus. [[K1 s. 393–394]]</li>
    <li><b>GH and acromegaly.</b> GH is anabolic through lipolysis and IGF-1; GHRH stimulates it, somatostatin and IGF-1 suppress it. Acromegaly: hypertension, diabetes, cardiomyopathy, sleep apnoea; difficult intubation because of macrognathia and macroglossia. [[K1 s. 393–395]]</li>
    <li><b>Surgery.</b> Trans-sphenoidal route: shared airway, haemodynamic stability, smooth extubation; with a large tumour, hyposecretion and mass effect (bitemporal hemianopia, hydrocephalus). [[K1 s. 395]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. On a sagittal section, draw the hypothalamus, the stalk beneath it and the two lobes; to the anterior lobe, the superior hypophyseal artery and long portal vein; to the posterior lobe, the nerve axons and the inferior hypophyseal artery. Beside it, draw the boxes hypothalamus → anterior lobe → peripheral gland, with the short and long loops as '−' arrows. [[K1 s. 392–394]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Which hormone suppresses prolactin, and why does stalk compression raise PRL? What are the two effects of ADH, and what is its role in hypovolaemic shock? Why does a pituitary tumour cause bitemporal hemianopia? Why does pigmentation occur in Addison's disease? How is steroid hormone action distinguished from peptide hormone action? All the answers are in the sections above. [[K1 s. 391–395]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d80-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Peptides are stored in granules and bind to a membrane receptor; steroids and eicosanoids are not stored, and steroids go to the nucleus with a cytosolic receptor; of the monoamines, thyroxine acts in the nucleus. [[K1 s. 391]]</li>
    <li>The hypothalamus governs the autonomic response, temperature, hunger, body water, sleep, behaviour, sexual function and the pituitary. [[K1 s. 391–392]]</li>
    <li>The adenohypophysis develops from Rathke's pouch and the neurohypophysis from neural ectoderm; most of the anterior lobe's blood comes through the long portal veins, and the veins drain into the cavernous sinus. [[K1 s. 392–393]]</li>
    <li>TRH, GnRH, CRH and GHRH stimulate; somatostatin inhibits GH secretion and, to a lesser extent, TSH secretion. Dopamine inhibits PRL secretion. Short and long negative feedback loops limit activity along the axis. [[K1 s. 393]]</li>
    <li>IGF-1 mediates most of the effects of GH. GH levels rise with stress, hypoglycaemia and exercise; PRL has no stimulating hypothalamic hormone, and stalk compression raises it. [[K1 s. 393–394]]</li>
    <li>ADH (aquaporin, UT-A1, vasoconstriction at high levels) and oxytocin (uterus, milk let-down) are made in the hypothalamus and released from the posterior lobe; alcohol suppresses ADH. [[K1 s. 394–395]]</li>
    <li>Adenoma: a small secreting tumour, a large non-secreting tumour, mass effect (bitemporal hemianopia), incidental finding; trans-sphenoidal surgery, Cushing's disease and acromegaly as coexisting diseases, difficult airway in acromegaly. [[K1 s. 395]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="80"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/79">← Chapter 79 · Stress response</a>
    <a href="#/dersler/fizyoloji/81">Next: Chapter 81 · Thyroid, parathyroid and adrenal glands →</a>
  </nav>
</section>`,
};
