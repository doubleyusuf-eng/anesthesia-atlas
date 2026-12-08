/* Fizyoloji Bölüm 81 · Tiroit, paratiroit ve adrenal bezler (K1 İngilizce baskı s. 396–404).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz81-1'] = {
  no: 1, kok: 'Regarding thyroid hormones and thyroid disease:', kagit: 'Paper A · physiology, Chapter 81', kaynak: '[[K1 s. 396–398]]',
  onermeler: [
    { t: 'About 90% of the hormone secreted by the thyroid is T3.', d: false, n: 'False. 90% of the hormone released is weakly active T4 and only 10% is potent T3. [[K1 s. 396]]' },
    { t: 'The half-life of T4 is about 7 days and that of T3 about 24 hours.', d: true, n: 'True. The large store formed by bound T3 and T4 explains why symptoms of hypothyroidism start late. [[K1 s. 396]]' },
    { t: 'Carbimazole and propylthiouracil act mainly by blocking the Na⁺/I⁻ symporter.', d: false, n: 'False. They mainly inhibit the thyroid peroxidase-catalysed oxidation of I⁻ to I₂. Without I₂, tyrosine cannot be iodinated. [[K1 s. 398]]' },
    { t: 'Oxidative coupling of two DIT molecules forms T4, and coupling of MIT with DIT forms T3.', d: true, n: 'True. Coupling takes place on thyroglobulin and is accelerated by TSH. [[K1 s. 397]]' },
    { t: 'Antithyroid drugs, radioiodine and thyroidectomy are ineffective in treating Graves\' eye disease.', d: true, n: 'True. Eye disease is driven by autoantibodies; it is treated with corticosteroids or surgical debulking. [[K1 s. 398]]' },
  ],
};
VERI.sorular['fiz81-2'] = {
  no: 2, kok: 'Regarding calcium homeostasis:', kagit: 'Paper A · physiology, Chapter 81', kaynak: '[[K1 s. 399–401]]',
  onermeler: [
    { t: 'In hypoalbuminaemia total plasma Ca²⁺ falls, while ionised Ca²⁺ does not change.', d: true, n: 'True. Corrected Ca²⁺ = measured Ca²⁺ + 0.02 × (40 − albumin, g/L); alternatively, ionised Ca²⁺ is measured by blood gas analysis. [[K1 s. 399]]' },
    { t: 'Hypocalcaemia hyperpolarises the excitable cell membrane.', d: false, n: 'False. Hypocalcaemia alters the Na⁺ permeability of the membrane and depolarises it towards threshold potential; the result is tetany. [[K1 s. 399]]' },
    { t: 'PTH increases phosphate reabsorption in the kidney.', d: false, n: 'False. PTH increases Ca²⁺ reabsorption in the kidney and decreases phosphate reabsorption. [[K1 s. 399]]' },
    { t: 'The rate-limiting step in calcitriol synthesis is 1-α-hydroxylation in the kidney, and PTH upregulates the enzyme responsible.', d: true, n: 'True. For this reason PTH directly controls the plasma calcitriol level. [[K1 s. 400]]' },
    { t: 'Calcitonin is secreted when plasma Ca²⁺ falls below 2.2 mmol/L.', d: false, n: 'False. The parafollicular C cells of the thyroid secrete calcitonin only when plasma Ca²⁺ exceeds 2.4 mmol/L; the hormone lowers Ca²⁺. [[K1 s. 400]]' },
  ],
};
VERI.sorular['fiz81-3'] = {
  no: 3, kok: 'Regarding the adrenal glands:', kagit: 'Paper A · physiology, Chapter 81', kaynak: '[[K1 s. 401–404]]',
  onermeler: [
    { t: 'The zona glomerulosa is the innermost layer of the cortex and produces androgens.', d: false, n: 'False. The zona glomerulosa is the outermost layer and produces aldosterone; androgens are made by the innermost zona reticularis. [[K1 s. 401]]' },
    { t: 'Hyperkalaemia directly stimulates aldosterone secretion in the adrenal cortex.', d: true, n: 'True. Hypokalaemia, on the other hand, reduces secretion; the most important stimulus is still angiotensin II. [[K1 s. 402]]' },
    { t: 'Etomidate suppresses cortisol synthesis by reversibly inhibiting 11-β-hydroxylase.', d: true, n: 'True. The enzyme converts 11-deoxycortisol to cortisol; under stress there is a risk of adrenocortical insufficiency. [[K1 s. 402]]' },
    { t: 'PNMT, which converts noradrenaline to adrenaline, is found in the chromaffin cells of the adrenal medulla, not in sympathetic nerve endings.', d: true, n: 'True. Noradrenaline can also be made in sympathetic nerve endings, whereas adrenaline is made only in the adrenal medulla. [[K1 s. 403]]' },
    { t: 'Catecholamine secretion from the adrenal medulla is controlled by negative feedback.', d: false, n: 'False. Unlike the cortical hormones, the medulla responds to sympathetic activity; catecholamine secretion has no negative feedback control. [[K1 s. 403]]' },
  ],
};

const D81_NAV = [
  ['d81-hormon', 'T3, T4 and their effects'], ['d81-sentez', 'Hormone synthesis'], ['d81-eksen', 'Axis and TSH'],
  ['d81-graves', 'Graves\' disease'], ['d81-cerrahi', 'Thyroid surgery'], ['d81-kalsiyum', 'Calcium'],
  ['d81-denge', 'PTH and calcitonin'], ['d81-vitd', 'Vitamin D'], ['d81-adrenal', 'Adrenal structure'],
  ['d81-aldo', 'Aldosterone'], ['d81-kortizol', 'Cortisol'], ['d81-katekol', 'Catecholamine synthesis'],
  ['d81-salgi', 'Secretion and effects'], ['d81-p1', 'Part I'], ['d81-p2', 'Part II'], ['d81-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/81'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 9 · Chapter 81', baslik: 'Thyroid, parathyroid and adrenal glands',
  lede: 'The thyroid regulates metabolic rate, the parathyroids regulate plasma calcium, and the adrenals regulate salt and water balance, the stress response and catecholamine secretion. All three have direct clinical relevance in the operating theatre. [[K1 s. 396–404]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D81_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d81-hormon">
  <h2>Thyroid hormones and the effects of T3</h2>
  <p class="intro">The thyroid lies in the anterior neck and has two lobes joined by an isthmus. It secretes mainly T4, which is weakly active, and a smaller amount of T3, the more active hormone. [[K1 s. 396]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How organs respond to a fall or rise in T3</h3></div>
    <div data-viz="f81_etki"></div>
    <p class="viz-cap" aria-live="polite"><b>Hyperthyroidism.</b> Basal metabolic rate, O₂ consumption and CO₂ production increase; the number of β-receptors in the heart increases and cardiac output rises. Select hypothyroidism and compare. [[K1 s. 396]]</p>
    <p class="viz-foot">Schematic organ map; arrows show direction only, magnitude is qualitative.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>T3 (triiodothyronine)</th><th>T4 (thyroxine)</th></tr></thead>
    <tbody>
      <tr><td>Share of the hormone released</td><td>10%</td><td>90% (main product)</td></tr>
      <tr><td>Biological activity</td><td>potent</td><td>weak</td></tr>
      <tr><td>Protein binding</td><td>99.7%; according to the book mostly to albumin</td><td>very high; mostly to thyroxine-binding globulin (TBG)</td></tr>
      <tr><td>Half-life</td><td>24 hours</td><td>7 days</td></tr>
      <tr><td>Fate</td><td>only the unbound fraction passes into the tissues</td><td>half is converted peripherally to T3, half to inactive reverse T3 (rT3)</td></tr>
    </tbody></table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Bound T3 and T4 form a large store; this is why symptoms of hypothyroidism start late. T3 crosses the cell membrane into the nucleus and regulates gene transcription; it affects almost every tissue except the spleen and the thyroid itself. [[K1 s. 396]]</p>
    <p>The effects are best seen in disease. In hyperthyroidism lipolysis and gluconeogenesis are accelerated, free fatty acids and glucose rise; minute ventilation increases; there is anxiety and proximal myopathy (protein catabolism). In hypothyroidism the opposite occurs; in childhood it causes growth retardation, because T3 stimulates myelination and axon growth in the central nervous system; depression and psychosis may also occur. [[K1 s. 396]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The book states that T3 is mostly bound to albumin; like T4, T3 is in fact bound mostly to TBG in the circulation, and albumin is a secondary carrier.</div>
</section>

<section class="wrap blk ders-sec" id="d81-sentez">
  <h2>How are T3 and T4 made?</h2>
  <p class="intro">Thyroid hormone is synthesised on the tyrosine residues of thyroglobulin, a large protein at the centre of each follicle, and stored there until release. [[K1 s. 396–397]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From capillary to lumen and back: five steps</h3></div>
    <div data-viz="f81_sentez"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Iodide uptake.</b> I⁻ is transported into the follicular cell by secondary active transport through the Na⁺/I⁻ symporter; 25% of the body's iodide is concentrated in the thyroid. Press the Next button. [[K1 s. 396–397]]</p>
    <p class="viz-foot">Schematic single follicular cell; molecule sizes are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>A follicle is a sphere of follicular cells surrounding a thyroglobulin core. In the end, the small T3 and T4 molecules are dispersed within the giant thyroglobulin; for this reason thyroglobulin is called a <b>colloid</b> (a substance dispersed within another substance). The gland stores the body's T3 and T4 requirement for 1–3 months. [[K1 s. 397]]</p>
    <p>TSH accelerates almost every link of the chain: iodide uptake, oxidation, coupling and endocytosis of thyroglobulin droplets. [[K1 s. 397]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-eksen">
  <h2>The hypothalamic–pituitary–thyroid axis</h2>
  <p class="intro">Hypothalamic TRH stimulates TSH release from the anterior pituitary. TSH stimulates the thyroid, and unbound T3 closes the feedback loop by suppressing TRH release. [[K1 s. 397]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>If the disorder is in the gland, TSH goes in the opposite direction</h3></div>
    <div data-viz="f81_eksen"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> TRH → TSH → T3/T4; free T3 suppresses the hypothalamus. Select Hashimoto or Graves. [[K1 s. 397]]</p>
    <p class="viz-foot">Schematic axis; arrow thickness shows only increase or decrease.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Disorders of the axis mostly arise in the gland itself. In <b>Hashimoto's thyroiditis</b> antibodies against thyroid peroxidase or thyroglobulin reduce T3 and T4 secretion; TRH and TSH rise. In <b>Graves' disease</b> T3 and T4 rise; TRH and TSH fall. In practice a high TSH suggests hypothyroidism and a low TSH suggests hyperthyroidism. [[K1 s. 397–398]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The book describes feedback only at the hypothalamus; the main site of suppression is the anterior pituitary. There, T3 converted from T4 directly reduces TSH secretion.</div>
</section>

<section class="wrap blk ders-sec" id="d81-graves">
  <h2>Graves' disease and its treatment</h2>
  <p class="intro">In Graves' disease autoantibodies stimulate the TSH receptor: both hyperthyroidism and eye disease result, but the three treatment options correct only the first. [[K1 s. 398]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Three treatments and their targets</h3></div>
    <div data-viz="f81_graves"></div>
    <p class="viz-cap" aria-live="polite"><b>Antithyroid drug.</b> Carbimazole and propylthiouracil inhibit the oxidation of I⁻ to I₂ by thyroid peroxidase. Without I₂, tyrosine cannot be iodinated. Try the other options. [[K1 s. 398]]</p>
    <p class="viz-foot">Schematic; the eye pathway is drawn separately to show that it is unaffected by any of these three thyroid treatments.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Features due to hyperthyroidism:</b> palpitations, heat intolerance, weight loss despite increased appetite, fine tremor, diarrhoea, excessive sweating; sinus tachycardia, atrial fibrillation, lid lag, a smooth, diffusely enlarged thyroid (goitre). [[K1 s. 398]]</p>
    <p><b>Features due to the autoantibody:</b> the same antibodies target the fibroblasts of the extraocular muscles; inflammation causes exophthalmos (upper eyelid retraction), proptosis and conjunctivitis. Severe eye disease is treated with corticosteroids or surgical debulking. [[K1 s. 398]]</p>
    <p>Each of the three treatments usually leaves the patient hypothyroid; T4 replacement is required. [[K1 s. 398]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> Exophthalmos is protrusion of the eyeball and is synonymous with proptosis; upper eyelid retraction is a separate finding.</div>
</section>

<section class="wrap blk ders-sec" id="d81-cerrahi">
  <h2>Clinical relevance: anaesthesia for thyroid surgery</h2>
  <p class="intro">The thyroid is removed for malignancy, hyperthyroidism and goitre that causes complications such as compression; the source of the difficulty is the gland's proximity to the trachea. [[K1 s. 398]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Neck section: first compression, then complications</h3></div>
    <div data-viz="f81_cerrahi"></div>
    <p class="viz-cap" aria-live="polite"><b>Before surgery.</b> Select the structure that the goitre compresses or invades: tracheal compression causes stridor, and superior vena caval compression causes obstruction. Sympathetic chain involvement causes Horner's syndrome, and recurrent laryngeal nerve involvement causes hoarseness. [[K1 s. 398]]</p>
    <p class="viz-foot">Schematic view of the neck; the four parathyroids are shown together, it is not a single axial plane. The SVC lies in the chest and is shown outside the section.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Preparation:</b> the patient is made euthyroid with drugs. In addition to the usual airway assessment, a CT of the neck shows the size and position of the goitre. [[K1 s. 398]]</p>
    <p><b>Induction:</b> if the trachea is compressed or the anatomy is very distorted, inhalational induction or awake fibreoptic intubation may be needed; sometimes the only option is a tracheostomy under local anaesthesia. Intraoperative electrophysiological monitoring of the recurrent laryngeal nerve may preclude the use of muscle relaxants after induction; for this reason a remifentanil infusion is often used. [[K1 s. 398]]</p>
    <p><b>Postoperative:</b> bleeding can compress the trachea and obstruct it rapidly; if suspected, urgent surgical assessment and removal of the clips are needed, and a clip remover is kept at the bedside. Recurrent laryngeal nerve palsy, due to traction or transection, may be unilateral or bilateral; in bilateral palsy the cords come into full adduction, the airway is completely obstructed, and immediate reintubation and, if necessary, tracheostomy are performed. Parathyroid damage can cause severe hypocalcaemia and laryngospasm. In a long-standing or very large goitre the risk of <b>tracheomalacia</b> is high: the soft cartilage collapses on inspiration; before extubation the cuff is deflated and an air-leak test is performed. [[K1 s. 398–399]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-kalsiyum">
  <h2>The functions and distribution of calcium in the body</h2>
  <p class="intro">Almost all of the roughly 1 kg of calcium in the body is in bone; the part that does the biological work is the small ionised fraction in plasma. [[K1 s. 399]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Ca²⁺ distribution and the effect of albumin on measured calcium</h3></div>
    <div data-viz="f81_kalsiyum"></div>
    <p class="viz-cap" aria-live="polite"><b>Albumin 40 g/L.</b> Total plasma Ca²⁺ is 2.4 mmol/L, and the ionised fraction is about 45%. Lower the albumin: total falls, ionised does not change. [[K1 s. 399]]</p>
    <p class="viz-foot">The distribution percentages and correction formula come from the book. The model uses the formula in reverse to show how measured total calcium falls as albumin falls.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Functions:</b> calcium phosphate gives bone its hardness; Ca²⁺ is a cofactor of the coagulation cascade (EDTA and citrate bind Ca²⁺ irreversibly and so prevent clotting in the tube); it triggers neurotransmitter release at the nerve terminal and excitation–contraction coupling in muscle; and it is a second messenger in the inositol trisphosphate pathway. [[K1 s. 399]]</p>
    <p>Extracellular Ca²⁺ affects the Na⁺ permeability of the membrane and therefore the resting membrane potential: hypocalcaemia depolarises the membrane towards threshold, nerves fire spontaneously, and <b>tetany</b> results. The signs are Trousseau's (carpal spasm when a blood pressure cuff is inflated) and Chvostek's (facial spasm when the zygoma is tapped). [[K1 s. 399]]</p>
    <p>The 99% in bone cannot be mobilised rapidly; 1% is in teeth and soft tissues. Only 0.1% is in extracellular fluid, and a third of that is in plasma. Plasma Ca²⁺ is 2.2–2.6 mmol/L; 45% is ionised and 55% is bound to protein or to anions such as HCO₃⁻, citrate and phosphate. The total value is corrected, or ionised Ca²⁺ is measured by blood gas analysis (1.1–1.4 mmol/L). [[K1 s. 399]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-denge">
  <h2>PTH, vitamin D and calcitonin</h2>
  <p class="intro">Plasma Ca²⁺ changes with intestinal absorption, renal excretion and shifts between compartments; PTH and vitamin D raise it, and calcitonin lowers it. [[K1 s. 399]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Three targets when Ca²⁺ falls and when it rises</h3></div>
    <div data-viz="f81_denge"></div>
    <p class="viz-cap" aria-live="polite"><b>Low Ca²⁺.</b> CaSR senses the fall, PTH rises and speeds up vitamin D activation; intestinal absorption and renal reabsorption increase, and the net effect on bone is almost nil. Select high Ca²⁺. [[K1 s. 399–401]]</p>
    <p class="viz-foot">Schematic; arrow size is qualitative. The 2.4 mmol/L threshold applies to total plasma Ca²⁺; it is not a threshold for ionised Ca²⁺.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>PTH</b> is a protein hormone; usually four parathyroid glands lie on the back of the thyroid and monitor Ca²⁺ with the calcium-sensing receptor (CaSR). In the kidney it increases Ca²⁺ reabsorption and decreases phosphate reabsorption; in bone it stimulates osteoclasts; it acts indirectly on the gut (PTH upregulates renal 1-α-hydroxylase). [[K1 s. 399–400]]</p>
    <p><b>Vitamin D</b> (a steroid) increases Ca²⁺ and phosphate absorption in the gut and their reabsorption in the kidney, and increases calcification in bone. At low Ca²⁺ the net effect on bone is small: the resorption caused by PTH is balanced by the calcification caused by vitamin D. [[K1 s. 400]]</p>
    <p><b>Calcitonin</b> is a peptide released from the parafollicular C cells of the thyroid; its role in humans is small and it is released only when Ca²⁺ exceeds 2.4 mmol/L. It decreases Ca²⁺ and phosphate absorption in the gut, their renal reabsorption and the activity of renal 1-α-hydroxylase, and osteoclast activity in bone. Gonadal steroids and growth hormone increase bone density, and glucocorticoids decrease it. [[K1 s. 400]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-vitd">
  <h2>The vitamin D pathway; kidney and liver disease</h2>
  <p class="intro">Before becoming active, vitamin D passes through three stops in the skin, liver and kidney; the rate-limiting final step is in the kidney and is under the control of PTH. [[K1 s. 400]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From skin to calcitriol: what happens if a step fails?</h3></div>
    <div data-viz="f81_vitd"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> UVB converts 7-dehydrocholesterol to cholecalciferol (D3); the liver makes calcidiol with 25-hydroxylase and the kidney makes calcitriol with 1-α-hydroxylase. Select chronic kidney disease. [[K1 s. 400–401]]</p>
    <p class="viz-foot">Schematic pathway; alfacalcidol bypasses 1-α-hydroxylation in the kidney; the need for 25-hydroxylation in the liver remains.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Cholecalciferol is also taken in the diet; but a person who gets enough sun does not need a supplement, so vitamin D is not strictly a vitamin. Calcidiol is 25-hydroxy D3 and calcitriol is 1,25-dihydroxy D3. Because PTH controls 1-α-hydroxylase, it directly determines plasma calcitriol. [[K1 s. 400]]</p>
    <p><b>Chronic kidney disease:</b> 1-α-hydroxylation is impaired and active vitamin D cannot be made; renal Ca²⁺ loss exceeds intestinal absorption and hypocalcaemia results. The parathyroids increase PTH: <b>secondary hyperparathyroidism</b>. PTH demineralises bone diffusely: <b>renal osteodystrophy</b>. Treatment is with pre-activated alfacalcidol, which bypasses the renal step. [[K1 s. 401]]</p>
    <p><b>Cirrhosis:</b> the cause of bone disease is more complex: dietary Ca²⁺ deficiency in alcoholism, and gonadal failure with osteoporosis in haemochromatosis; severe liver impairment also impairs 25-hydroxylation. Apart from surgery, <b>hyperparathyroidism</b> can be treated with the calcimimetic cinacalcet: it increases the sensitivity of CaSR and decreases PTH; it has been used in primary, secondary and tertiary hyperparathyroidism. [[K1 s. 401]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-adrenal">
  <h2>The structure of the adrenal glands</h2>
  <p class="intro">The adrenal gland is two organs of different embryological origin fused together: on the outside the cortex, which makes steroids, and on the inside the medulla, which releases catecholamines. [[K1 s. 401]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The layers from outside to inside and their products</h3></div>
    <div data-viz="f81_adrenal"></div>
    <p class="viz-cap" aria-live="polite"><b>Zona glomerulosa.</b> The outermost layer; the main source of aldosterone. Touch another layer. [[K1 s. 401]]</p>
    <p class="viz-foot">Schematic section; layer thicknesses are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The triangular glands rest on the upper pole of the kidneys at the level of T12; they are surrounded by a protective fat pad and renal fascia. The <b>cortex</b> is 70% of the weight of the gland, derives from mesoderm and has three layers: glomerulosa (aldosterone), fasciculata (glucocorticoid) and reticularis (dehydroepiandrosterone and androstenedione; these are weak androgens that are converted to testosterone peripherally). As a memory aid: the layers are <b>GFR</b> and the products are <b>ACTH</b> (aldosterone, cortisol, "testosterone"). [[K1 s. 401]]</p>
    <p>The <b>medulla</b> is a modified sympathetic ganglion innervated by T5–T9 preganglionic sympathetic neurones. Sympathetic activity makes the chromaffin cells release granules containing about 80% adrenaline and 20% noradrenaline. [[K1 s. 401]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-aldo">
  <h2>Aldosterone</h2>
  <p class="intro">Aldosterone, the steroid of the zona glomerulosa, provides 95% of the body's mineralocorticoid activity (most of the rest is from cortisol) and regulates blood volume and therefore blood pressure. [[K1 s. 401]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four stimuli, one response</h3></div>
    <div data-viz="f81_aldo"></div>
    <p class="viz-cap" aria-live="polite"><b>Angiotensin II.</b> Renal blood flow falls → renin converts angiotensinogen to angiotensin I, and ACE in the lung converts it to angiotensin II → aldosterone increases plasma volume and restores blood flow. Select the other stimuli. [[K1 s. 401–402]]</p>
    <p class="viz-foot">Schematic feedback loop; the relative strength of the stimuli is shown qualitatively.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Aldosterone increases Na⁺ and water reabsorption and K⁺ and H⁺ excretion. The most important stimulus is angiotensin II (the main trigger of renin release is a fall in renal blood flow; Chapter 67). Hyperkalaemia directly increases secretion and hypokalaemia decreases it. Plasma acidosis directly stimulates secretion, and aldosterone in turn increases H⁺ secretion in the kidney. The contribution of ACTH is small. [[K1 s. 401–402]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-kortizol">
  <h2>Cortisol: its effects, regulation and etomidate</h2>
  <p class="intro">Cortisol from the zona fasciculata is the body's main glucocorticoid (the role of the closely related corticosterone is small) and is central to the physiological response to stress. [[K1 s. 402]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From CRH to cortisol: where does etomidate inhibit synthesis?</h3></div>
    <div data-viz="f81_kortizol"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · CRH.</b> The hypothalamus releases CRH in a daily rhythm that peaks in the early morning. Stressors such as pain, infection and surgery increase release. Press the Next button. [[K1 s. 402]]</p>
    <p class="viz-foot">Schematic axis; the shape of the daily rhythm curve is qualitative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Metabolic effects</b> oppose those of insulin: amino acids are mobilised from skeletal muscle for gluconeogenesis; lipolysis releases free fatty acids and glycerol (a gluconeogenesis substrate); peripheral glucose utilisation falls and gluconeogenesis is stimulated, so plasma glucose rises. <b>Cardiovascular effects:</b> cortisol increases the sensitivity of vessels to catecholamines, and in its absence there is widespread vasodilatation; its mineralocorticoid effect increases plasma volume. [[K1 s. 402]]</p>
    <p>Chronic cortisol excess (e.g. in Cushing's disease) also causes osteoporosis, anti-inflammatory and immunosuppressive effects, central effects such as psychosis and memory loss, and peptic ulceration. [[K1 s. 402]]</p>
    <p><b>Clinical relevance: etomidate.</b> The use of this induction agent, known for its cardiovascular stability, declined after a study showing that a continuous infusion in the sedation of critically ill trauma patients increased mortality. It reversibly inhibits 11-β-hydroxylase, which carries out the last step of cortisol synthesis (11-deoxycortisol → cortisol); at times of stress such as the perioperative period and severe sepsis it can cause adrenocortical insufficiency. But a single dose for rapid sequence induction in a critically ill patient has not been shown to increase mortality. [[K1 s. 402]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-katekol">
  <h2>Synthesis and breakdown of catecholamines</h2>
  <p class="intro">A catecholamine is a molecule in which an amine side chain is attached to a benzene ring with two hydroxyl groups (a catechol), and it is made from tyrosine by four enzymes. [[K1 s. 402–403]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From tyrosine to adrenaline, and from there to VMA</h3></div>
    <div data-viz="f81_katekol"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Tyrosine.</b> It is taken in the diet or made in the liver by hydroxylation of phenylalanine, and then taken into the cytoplasm of the chromaffin cell. Press the Next button. [[K1 s. 402–403]]</p>
    <p class="viz-foot">Schematic pathway; the enzyme names and order in the book are preserved.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The rate-limiting step is the production of L-DOPA by tyrosine hydroxylase. PNMT is found only in the chromaffin cells of the adrenal medulla: noradrenaline can also be made elsewhere (e.g. sympathetic nerve endings), but adrenaline is made only in the medulla. The two amines are packaged into granules together with ATP, chromogranin A and opioid peptides such as met-enkephalin. [[K1 s. 403]]</p>
    <p>The plasma half-life is very short: about 2 minutes for both. COMT and MAO, which are widely distributed in the body, break them down in sequence; metanephrine is an intermediate, and after both enzymes vanillylmandelic acid (VMA) remains. The chromaffin cell tumour <b>phaeochromocytoma</b> can be recognised by high plasma metanephrines. [[K1 s. 404]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-salgi">
  <h2>Catecholamine secretion and effects</h2>
  <p class="intro">Cortical hormones are controlled by negative feedback; the medulla, in contrast, responds to sympathetic activity, and catecholamine secretion has no negative feedback. [[K1 s. 403]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From stimulus to granule discharge</h3></div>
    <div data-viz="f81_salgi"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Stimulus.</b> Exercise, trauma, pain, hypovolaemia, hypoglycaemia, hypothermia or anxiety can trigger an action potential in the preganglionic sympathetic fibres. Press the Next button. [[K1 s. 403]]</p>
    <p class="viz-foot">Schematic single chromaffin cell.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Adrenaline</th><th>Noradrenaline</th></tr></thead>
    <tbody>
      <tr><td>Metabolism</td><td>glycogenolysis, plasma glucose ↑; free fatty acids from adipose tissue, amino acids from muscle</td><td>gluconeogenesis and lipolysis</td></tr>
      <tr><td>Heart</td><td>β1: positive chronotropic and inotropic effects</td><td>baroreceptor-mediated reflex bradycardia</td></tr>
      <tr><td>Vessels</td><td>peripheral vasoconstriction; vasodilatation in the skeletal muscle capillary bed</td><td>α1: peripheral vasoconstriction</td></tr>
      <tr><td>Lung / CNS</td><td>β2: bronchodilatation</td><td>important in the normal functioning of the CNS</td></tr>
    </tbody></table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Acetylcholine is released from the preganglionic terminal, as in other sympathetic preganglionic neurones (Chapter 59). Secretion from the medulla does not occur alone: it is part of a broad sympathetic response that includes widespread noradrenaline release from sympathetic nerve endings. [[K1 s. 403]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-p1">
  <h2>In Part I</h2>
  <p class="intro">Asked in the MTF: the share of T3/T4, binding and half-life, the steps of synthesis and the site of action of antithyroid drugs, interpretation of TSH, treatment of Graves' disease, complications of thyroidectomy; calcium distribution, corrected Ca²⁺, PTH, vitamin D and calcitonin; adrenal layers, aldosterone stimuli, cortisol and etomidate, the catecholamine pathway. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz81-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz81-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz81-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d81-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the regulation of plasma calcium. 12 hours after a total thyroidectomy the patient has perioral numbness and stridor: what would you suspect and how would you manage this patient?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Distribution.</b> ≈1 kg Ca²⁺; 99% bone, 0.1% extracellular fluid (a third in plasma); plasma 2.2–2.6 mmol/L, 45% ionised (1.1–1.4 mmol/L). [[K1 s. 399]]</li>
    <li><b>Measurement.</b> In hypoalbuminaemia total falls, ionised does not change: corrected Ca²⁺ = measured + 0.02 × (40 − albumin), or measure ionised Ca²⁺ by blood gas analysis. [[K1 s. 399]]</li>
    <li><b>PTH.</b> CaSR senses low Ca²⁺; renal Ca²⁺ reabsorption ↑, phosphate reabsorption ↓; osteoclast activity ↑; 1-α-hydroxylase ↑. [[K1 s. 399–400]]</li>
    <li><b>Vitamin D.</b> Skin (UVB) → liver (25-hydroxylase, calcidiol) → kidney (1-α-hydroxylase, calcitriol; rate-limiting, ↑ with PTH); Ca²⁺ and phosphate ↑ in gut and kidney, bone calcification ↑. [[K1 s. 400]]</li>
    <li><b>Calcitonin.</b> C cells, only at >2.4 mmol/L; suppresses gut, kidney and osteoclasts; small role in humans. [[K1 s. 400]]</li>
    <li><b>The case: hypocalcaemia.</b> Parathyroid damage or removal; depolarised membrane → tetany, Trousseau, Chvostek; severe hypocalcaemia can cause laryngospasm. [[K1 s. 398–399]]</li>
    <li><b>Differential diagnosis: stridor.</b> Bleeding (urgent surgical assessment, bedside clip remover), bilateral recurrent laryngeal nerve palsy (reintubation, tracheostomy), tracheomalacia. [[K1 s. 398–399]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. In the middle a "plasma Ca²⁺" box; below it three targets: gut, kidney, bone. On the left the parathyroid (PTH) and the vitamin D pathway (skin → liver → kidney, with an arrow linking 1-α-hydroxylase to PTH), on the right the thyroid C cell (calcitonin). Mark the arrows with "+" and "−". [[K1 s. 399–401]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does hypocalcaemia cause tetany? Why does bone disease develop in chronic kidney disease, and why is alfacalcidol given? How does cinacalcet work? How is the patient prepared before thyroidectomy? Why can etomidate cause adrenal insufficiency? Why does only the medulla make adrenaline? All the answers are in the sections above. [[K1 s. 398–403]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d81-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The thyroid releases 90% T4 and 10% T3; T4 (7 days) is converted peripherally to T3 (24 hours) and rT3, the active hormone is free T3, and it regulates gene transcription in the nucleus. [[K1 s. 396]]</li>
    <li>Synthesis: uptake via Na⁺/I⁻ → I₂ by thyroid peroxidase → MIT/DIT → coupling (DIT+DIT = T4, MIT+DIT = T3) → endocytosis; TSH accelerates every step, and carbimazole and PTU stop oxidation. [[K1 s. 396–398]]</li>
    <li>A high TSH suggests hypothyroidism (mostly Hashimoto's) and a low TSH suggests hyperthyroidism (mostly Graves'). The three thyroid treatments for Graves' disease do not affect the eye disease, and patients usually need T4 replacement afterwards. [[K1 s. 397–398]]</li>
    <li>In thyroid surgery compression and invasion are sought; postoperative bleeding, recurrent laryngeal nerve palsy, hypocalcaemia and tracheomalacia threaten the airway. [[K1 s. 398–399]]</li>
    <li>Only 0.1% of Ca²⁺ is extracellular; in plasma 45% is ionised and is not affected by albumin. PTH and calcitriol raise Ca²⁺, and calcitonin (>2.4 mmol/L) lowers it. [[K1 s. 399–400]]</li>
    <li>The rate-limiting step in calcitriol synthesis is the PTH-dependent 1-α-hydroxylation in the kidney; in CKD secondary hyperparathyroidism and renal osteodystrophy develop, and alfacalcidol bypasses this step. [[K1 s. 400–401]]</li>
    <li>Adrenal cortex mnemonic: GFR → ACTH (aldosterone, cortisol, androgen); aldosterone is stimulated most by angiotensin II, and also by hyperkalaemia and acidosis. Cortisol, through its free fraction, suppresses CRH and ACTH; etomidate inhibits 11-β-hydroxylase. [[K1 s. 401–402]]</li>
    <li>The medulla is a modified sympathetic ganglion: 80% adrenaline; PNMT only here; secretion occurs via ACh–nicotinic–Ca²⁺, with no feedback; the half-life is ≈2 minutes, COMT and MAO break them down, and in phaeochromocytoma metanephrines rise. [[K1 s. 401–404]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="81"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/80">← Chapter 80 · Hypothalamus and pituitary</a>
    <a href="#/dersler/fizyoloji/82">Next: Chapter 82 · Maternal physiology in pregnancy →</a>
  </nav>
</section>`,
};
