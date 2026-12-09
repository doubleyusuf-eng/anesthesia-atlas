VERI.sorular = VERI.sorular || {};
VERI.sorular['kl14b-1'] = {
  no: 1, kok: 'Perioperative decisions in hyperthyroidism', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1417–1419]]',
  onermeler: [
    { t: 'Resolution of resting tachycardia alone is sufficient for elective surgery.', d: false, n: 'Clinical improvement should also be accompanied by normal T₃ and T₄ levels. [[K7 s. 1417]]' },
    { t: 'Thyroid storm can begin during the operation.', d: true, n: 'Onset is most often 6–24 hours after surgery, but intraoperative onset is also possible. [[K7 s. 1418]]' },
    { t: 'Hyperthyroidism increases the minimum alveolar concentration of inhalational anaesthetics.', d: false, n: 'Minimum alveolar concentration is not increased in hyperthyroidism. [[K7 s. 1418]]' },
    { t: 'In thyroid storm, sodium iodide is given after propylthiouracil.', d: true, n: 'K7 describes giving sodium iodide after propylthiouracil in the treatment of thyroid storm. [[K7 s. 1418]]' },
    { t: 'The typical finding of unilateral recurrent laryngeal nerve palsy is aphonia.', d: false, n: 'Unilateral palsy causes hoarseness, whereas bilateral palsy causes aphonia and stridor. [[K7 s. 1418–1419]]' }
  ]
};
VERI.sorular['kl14b-2'] = {
  no: 2, kok: 'Anaesthesia in hypothyroidism', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1419–1421]]',
  onermeler: [
    { t: 'Hypoventilation may be seen in myxoedema coma.', d: true, n: 'In severe hormone deficiency, coma, hypothermia and hypoventilation may occur together. [[K7 s. 1420]]' },
    { t: 'Mild hypothyroidism is an absolute contraindication in a patient needing emergency coronary bypass.', d: false, n: 'Mild or moderate hypothyroidism does not absolutely preclude necessary surgery. [[K7 s. 1420]]' },
    { t: 'Primary adrenal insufficiency should be considered in refractory hypotension.', d: true, n: 'Primary adrenal insufficiency may accompany clinical hypothyroidism. [[K7 s. 1421]]' },
    { t: 'Hypothermia can delay recovery from general anaesthesia.', d: true, n: 'Hypothermia, respiratory depression and slowed drug metabolism can prolong recovery. [[K7 s. 1421]]' },
    { t: 'A low T₃ with a normal TSH always indicates primary hypothyroidism.', d: false, n: 'This pattern can be seen in euthyroid sick syndrome after major surgery. [[K7 s. 1420]]' }
  ]
};
VERI.sorular['kl14b-3'] = {
  no: 3, kok: 'Findings and mechanisms in calcium disorders', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1423–1426]]',
  onermeler: [
    { t: 'Hypoalbuminaemia alone lowers ionised calcium.', d: false, n: 'When albumin falls, total calcium decreases while the ionised fraction does not change. [[K7 s. 1425]]' },
    { t: 'The QT interval may shorten in hypercalcaemia.', d: true, n: 'The QT interval usually shortens, but it may lengthen if serum calcium is above 16 mg/dL. [[K7 s. 1423–1424]]' },
    { t: 'Alkalosis due to hyperventilation can worsen hypocalcaemia.', d: true, n: 'Alkalosis lowers the ionised calcium level still further. [[K7 s. 1426]]' },
    { t: 'Hypocalcaemia can cause inspiratory stridor.', d: true, n: 'Increased neuromuscular excitability can present as laryngospasm and inspiratory stridor. [[K7 s. 1425]]' },
    { t: 'Osteoporosis due to hyperparathyroidism increases the risk of fracture during transfer.', d: true, n: 'The spine or long bones may fracture during anaesthetic manoeuvres, positioning and transfer. [[K7 s. 1424]]' }
  ]
};

// Her seçim soldan sağa (dar ekranda yukarıdan aşağıya) bir klinik ilişkiyi izletir.
const kl14bSekil = (ad, baslik) => `<div class="viz kl14b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl14b_${ad}"></div><p class="viz-cap" aria-live="polite"></p></div>`;
const KL14B_NAV = [['hormon','Thyroid hormone'],['hazirlik','Hyperthyroidism'],['firtina','Thyroid storm'],['boyun','After thyroidectomy'],['hipo','Hypothyroidism'],['eksen','Calcium balance'],['yuksek','Hypercalcaemia'],['dusuk','Hypocalcaemia'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/klinik/14b'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 14 · Lesson 14b',
  baslik: 'Thyroid (thyroid storm, hypothyroidism) and parathyroid diseases',
  lede: 'Which operations can be deferred in a patient with thyroid disease? When fever, stridor or tetany develop after thyroidectomy, which finding determines your first intervention?',
  html: `<nav class="wrap ders-nav" aria-label="In this lesson">${KL14B_NAV.map(([id,ad]) => `<button type="button" data-scroll="kl14b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl14b-hormon"><h2>How does thyroid hormone alter metabolism and the circulation?</h2>
<p class="intro">Although the main secretion of the gland is T₄, the potent hormone that sets the metabolic rate of the tissues is T₃. [[K7 s. 1416]]</p>
${kl14bSekil('hormon','From iodine to active hormone: synthesis, conversion, control')}
<p>T₃ accelerates carbohydrate and fat metabolism and plays a role in growth. [[K7 s. 1416]] As metabolism speeds up, oxygen consumption and carbon dioxide production increase, and the heart contracts faster and more forcefully. [[K7 s. 1416]]</p>
<a href="#/dersler/fizyoloji/81">Physiology 81 · Thyroid, parathyroid and adrenal glands</a></section>

<section class="wrap blk ders-sec" id="kl14b-hazirlik"><h2>Is the patient with hyperthyroidism ready for surgery?</h2>
<p class="intro">New-onset atrial fibrillation is the classic presenting sign of hyperthyroidism. [[K7 s. 1417]] Abnormal thyroid function tests confirm the diagnosis; high T₃ and T₄ with a low TSH may be seen. [[K7 s. 1417]]</p>
${kl14bSekil('hazirlik','Can surgery wait? Is the patient euthyroid?')}
<h3>Find the cause and the clinical pattern</h3><ul>
<li><b>Causes.</b> Graves' disease, toxic multinodular goitre, a TSH-secreting pituitary tumour, a hot thyroid adenoma, or accidental or deliberate excess hormone intake can cause hyperthyroidism. [[K7 s. 1416]]</li>
<li><b>Examination.</b> Weight loss, heat intolerance, muscle weakness, diarrhoea, brisk reflexes and nervousness may be accompanied by arrhythmias. [[K7 s. 1417]] Fine tremor, exophthalmos and goitre particularly suggest Graves' disease; cardiac manifestations may also include sinus tachycardia or congestive heart failure. [[K7 s. 1417]]</li>
<li><b>Drug targets.</b> Propylthiouracil and thiamazole block synthesis; potassium or sodium iodide blocks release. [[K7 s. 1417]] β-Blockers such as propranolol mask adrenergic symptoms and reduce peripheral T₄–T₃ conversion without altering gland function. [[K7 s. 1417]]</li>
<li><b>Definitive treatment.</b> In Graves' disease, an antithyroid drug or radioactive iodine is usually used. [[K7 s. 1417]] Radioactive iodine destroys the function of thyroid cells and may cause hypothyroidism; it is not recommended in pregnant women. [[K7 s. 1417]] Subtotal thyroidectomy, a rare alternative to medical treatment, is generally reserved for a large toxic multinodular goitre or a single toxic adenoma. [[K7 s. 1417]]</li></ul>
<h3>Precautions for induction and surgery</h3><ul>
<li>In a large goitre or mass, preoperative imaging looks for extension into the mediastinum; sternotomy may be needed for complete resection. [[K7 s. 1417]] In Graves' exophthalmos, the risk of corneal abrasion and ulceration is increased. [[K7 s. 1418]]</li>
<li>An inadequately treated patient may be hypovolaemic and may become hypotensive at induction. [[K7 s. 1418]] If anaesthesia is light during laryngoscopy or incision, tachycardia, hypertension or ventricular arrhythmia may develop. [[K7 s. 1418]]</li>
<li>In active or recently corrected disease, it is appropriate to avoid ketamine, the indirect adrenergic agonist ephedrine and other sympathetic stimulants, because heart rate and blood pressure may rise excessively. [[K7 s. 1418]]</li>
<li>Because thyrotoxicosis may be accompanied by myopathy or myasthenia gravis, give neuromuscular blockers with care. [[K7 s. 1418]] Hyperthyroidism does not increase the minimum alveolar concentration of inhalational anaesthetics. [[K7 s. 1418]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14b-firtina"><h2>Recognising and treating thyroid storm</h2>
<p class="intro">The most serious threat in a hyperthyroid patient undergoing surgery is thyroid storm, which presents with hyperpyrexia, tachycardia, altered consciousness and hypotension. [[K7 s. 1418]]</p>
${kl14bSekil('firtina','Treatment target and drug order')}
<p><b>Differential diagnosis.</b> Muscle rigidity, raised creatine kinase and marked metabolic (lactic) and respiratory acidosis are consistent with malignant hyperthermia and are not expected in thyroid storm. [[K7 s. 1418]]</p></section>

<section class="wrap blk ders-sec" id="kl14b-boyun"><h2>Voice change and airway compression after thyroidectomy</h2>
<p class="intro">In postoperative airway obstruction, recurrent laryngeal nerve palsy and a wound haematoma compressing the trachea may require different interventions. [[K7 s. 1418–1419]]</p>
${kl14bSekil('boyun','Glottis, tracheal compression and parathyroids')}
${kl14bSekil('boyun_res','Posterior surface of the thyroid, nerves and the glottis on direct laryngoscopy')}
<p>Another rare complication to keep in mind after neck exploration is pneumothorax. [[K7 s. 1419]] The important surgical complications after parathyroidectomy are also similar to those after subtotal thyroidectomy. [[K7 s. 1424]]</p></section>

<section class="wrap blk ders-sec" id="kl14b-hipo"><h2>From the surgical decision to recovery in hypothyroidism</h2>
<p class="intro">In adults, hypothyroidism may begin with subtle symptoms; when it becomes severe, heart rate, myocardial contractility, stroke volume and cardiac output all fall together. [[K7 s. 1419]]</p>
${kl14bSekil('hipo','Decision according to severity of disease')}
<h3>History, examination and laboratory findings</h3><ul>
<li><b>Origin.</b> Autoimmune diseases such as Hashimoto's thyroiditis, thyroidectomy, radioactive iodine, antithyroid drugs and iodine deficiency are among the causes. [[K7 s. 1419]] Failure of the hypothalamic–pituitary axis causes secondary hypothyroidism, whereas hormone deficiency in the neonatal period causes physical and mental developmental delay (cretinism). [[K7 s. 1419]]</li>
<li><b>Adult findings.</b> Infertility, weight gain, cold intolerance, muscle fatigability, lethargy, constipation, reduced reflexes, a dull facial expression and depression may be seen. [[K7 s. 1419]] In advanced stages, peripheral vasoconstriction makes the extremities cold and mottled, and pleural, abdominal and pericardial effusions are common. [[K7 s. 1419]]</li>
<li><b>Interpreting the test.</b> The finding that separates the more common primary hypothyroidism from secondary disease is a high TSH; free or total T₃ is also often low. [[K7 s. 1419]] After major surgery and in many chronic or critical illnesses, the combination of a normal TSH with a low T₃ is seen in euthyroid sick (nonthyroidal illness) syndrome. [[K7 s. 1420]]</li>
<li><b>Replacement.</b> The physiological effect of oral thyroid hormone appears within a few days, and marked clinical improvement within a few weeks. [[K7 s. 1419–1420]] Patients who have become euthyroid can take their usual dose on the morning of surgery, but because T₄ has a half-life of about 8 days, missing a single dose is not clinically important. [[K7 s. 1420]]</li></ul>
<p><b>Recognise myxoedema coma.</b> Infection, surgery or trauma, particularly in elderly patients, can trigger this life-threatening condition. [[K7 s. 1420]] Hyponatraemia due to inappropriate antidiuretic hormone release may accompany coma, hypoventilation, hypothermia and congestive heart failure. [[K7 s. 1420]]</p>
<h3>Which reserves are reduced during anaesthesia?</h3><ul>
<li><b>Respiration.</b> In a symptomatic patient, drug-induced respiratory depression develops easily, and minute ventilation may not increase in response to hypoxia. [[K7 s. 1420]] Therefore minimise preoperative sedation. [[K7 s. 1420]]</li>
<li><b>Circulation.</b> Low output, depressed baroreceptor reflexes and a low intravascular volume potentiate the hypotensive effect of anaesthetics. [[K7 s. 1421]] Ketamine or etomidate may be considered at induction; in refractory hypotension, consider coexisting primary adrenal insufficiency. [[K7 s. 1421]]</li>
<li><b>Associated problems.</b> Hypoglycaemia, anaemia and hyponatraemia may be present, a large tongue can make intubation difficult, and a low basal metabolic rate predisposes to hypothermia. [[K7 s. 1421]]</li>
<li><b>Recovery.</b> Hypothermia, respiratory depression and slow drug biotransformation can delay emergence. [[K7 s. 1421]] To reduce dependence on opioids that depress respiration, multimodal analgesia is appropriate for postoperative pain. [[K7 s. 1421]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14b-eksen"><h2>Parathyroid, vitamin D, bone and kidney</h2>
<p class="intro">99% of body calcium is in the skeleton. [[K7 s. 1422]] 40% of calcium in the blood is bound to proteins, and the remaining 60% is ionised or complexed with organic ions; the physiologically most important fraction is free ionised calcium. [[K7 s. 1422]]</p>
${kl14bSekil('eksen','Hormone source, target organ and effects on blood calcium and phosphate')}
<h3>Actions of the hormones on the target organ</h3><dl class="kl14b-kartlar">
<dt>Parathyroid hormone</dt><dd>Increases resorption of calcium and phosphate from bone, and increases renal calcium reabsorption while decreasing renal phosphate and bicarbonate reabsorption. [[K7 s. 1422]] Its effect on the gut is indirect: by increasing the renal conversion of 25-hydroxyvitamin D₃ to 1,25-dihydroxyvitamin D₃, it promotes intestinal calcium absorption. [[K7 s. 1421–1422]]</dd>
<dt>Calcitonin</dt><dd>Released from the parafollicular C cells of the thyroid; in some animal species it counterbalances the effect of PTH on calcium. [[K7 s. 1421]] It is effective as a drug in humans, but its role in normal physiology appears negligible. [[K7 s. 1421–1422]] It suppresses osteoclastic resorption and reduces renal reabsorption of calcium and phosphate. [[K7 s. 1422]] The K7 table also reports suppression of phosphate reabsorption and increased urinary excretion of sodium and calcium. [[K7 s. 1422]]</dd>
<dt>Active vitamin D</dt><dd>Binds to the vitamin D receptor in the nucleus and regulates the expression of certain genes. [[K7 s. 1422]] It supports bone growth and remodelling, contributes to calcium and phosphate balance, and increases intestinal calcium absorption. [[K7 s. 1422]] The K7 table states that its effect of reducing renal calcium reabsorption is probably less important than that of PTH. [[K7 s. 1422]]</dd></dl>
<p><b>Deficiency.</b> Inadequate dietary intake combined with lack of sunlight leads to rickets in children and osteomalacia in adults. [[K7 s. 1426]] Low levels are more common in the elderly, in people living at far northern latitudes, and in those too frail or ill to go outdoors. [[K7 s. 1426]]</p>
<p><b>Limits of the evidence.</b> Vitamin D has a role in immunity, but the details of this role and the effect of supplementation on immune competence are uncertain. [[K7 s. 1422]] Although many diseases have been associated with low levels, causality, the threshold requiring replacement, the best method of replacement, and whether clinical outcomes improve are unclear. [[K7 s. 1426]] In surgical patients the evidence is even more uncertain. [[K7 s. 1426]]</p></section>

<section class="wrap blk ders-sec" id="kl14b-yuksek"><h2>Hyperparathyroidism and hypercalcaemia</h2>
<p class="intro">High serum calcium explains almost all the clinical findings of hyperparathyroidism, while the underlying cause determines the choice of treatment. [[K7 s. 1423]]</p>
${kl14bSekil('yuksek','PTH rise and tumour-related hypercalcaemia')}
<p>A rare tumour located outside the parathyroid glands that produces PTH causes ectopic hyperparathyroidism. [[K7 s. 1423]] Bone metastases of solid tumours, vitamin D intoxication, milk-alkali syndrome, lithium, sarcoidosis and prolonged immobilisation are rarer causes of hypercalcaemia. [[K7 s. 1423]]</p>
<h3>Organ manifestations of hypercalcaemia</h3><ul>
<li><b>Heart.</b> Hypertension, ventricular arrhythmias, and a short QT and wide T wave on the ECG may be seen. [[K7 s. 1423]] If serum calcium exceeds 16 mg/dL, the QT may paradoxically lengthen. [[K7 s. 1424]]</li>
<li><b>Kidney.</b> A urinary concentrating defect, polyuria, polydipsia, dehydration, stones, hyperchloraemic metabolic acidosis and renal failure may be seen. [[K7 s. 1423]]</li>
<li><b>Gastrointestinal.</b> Constipation, nausea, vomiting, anorexia, pancreatitis and peptic ulcer may develop. [[K7 s. 1423–1424]]</li>
<li><b>Muscle, bone and consciousness.</b> Besides muscle weakness and osteoporosis, delirium, psychosis and coma may be seen. [[K7 s. 1424]]</li></ul>
<h3>Before and during anaesthesia</h3><ol>
<li>In hypercalcaemia due to hyperparathyroidism, hydration with isotonic saline and furosemide-assisted diuresis often lower calcium below 14 mg/dL (7 mEq/L or 3.5 mmol/L). [[K7 s. 1424]]</li>
<li>In hypercalcaemia of malignancy, IV pamidronate or etidronate may be needed. [[K7 s. 1424]] If these bisphosphonates are inadequate or contraindicated, plicamycin (mithramycin), a glucocorticoid, calcitonin or dialysis may be needed. [[K7 s. 1424]]</li>
<li>Avoid hypoventilation, because acidosis increases ionised calcium and high calcium can cause arrhythmias. [[K7 s. 1424]] In a patient with muscle weakness due to the effect of calcium at the neuromuscular junction, the response to neuromuscular blockers may be altered. [[K7 s. 1424]]</li>
<li>In osteoporosis aggravated by hyperparathyroidism, bear in mind the risk of spinal and long-bone fracture when positioning and transferring the patient and during anaesthetic manoeuvres. [[K7 s. 1424]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl14b-dusuk"><h2>Hypoparathyroidism and hypocalcaemia</h2>
<p class="intro">Hypoparathyroidism most often results from PTH deficiency after parathyroidectomy, and its symptoms are produced by the falling calcium level. [[K7 s. 1425]] Tetany is the classic presenting sign of hypocalcaemia. [[K7 s. 1425]]</p>
${kl14bSekil('trousseau','Trousseau\'s sign: from cuff to hand')}
<p><b>Two bedside signs.</b> In Trousseau's sign, inflating an upper-arm cuff above systolic pressure for 3 minutes provokes carpal spasm. [[K7 s. 1425]] In Chvostek's sign, light tapping over the facial nerve produces painful twitching of the facial muscles. [[K7 s. 1425]]</p>
<ul><li><b>Distinguish the causes.</b> Renal failure, hypomagnesaemia, vitamin D deficiency or acute pancreatitis can also cause hypocalcaemia. [[K7 s. 1425]] A fall in albumin of 1 g/dL lowers total calcium by 0.8 mg/dL, but hypoalbuminaemia alone does not change the effective ionised calcium. [[K7 s. 1425]]</li>
<li><b>Heart.</b> QT prolongation, hypotension and congestive heart failure may be seen. [[K7 s. 1425]]</li>
<li><b>Nervous system.</b> Increased neuromuscular excitability can present with laryngospasm, inspiratory stridor, tetany and seizures. [[K7 s. 1425]] Perioral paraesthesia, dementia, depression and psychosis may also be seen. [[K7 s. 1425]]</li></ul>
${kl14bSekil('albumin','How much does a fall in albumin change total calcium?')}
<h3>Which fall requires intervention?</h3><ul>
<li>In symptomatic hypocalcaemia, intravenous calcium salts are used. [[K7 s. 1425]] If severe hypocalcaemia has cardiac manifestations, serum calcium must be brought to normal. [[K7 s. 1426]]</li>
<li>Mild hypocalcaemia is common after cardiopulmonary bypass or albumin infusion. [[K7 s. 1425]] In many adults haemodynamics are unaffected and the PTH–vitamin D axis returns ionised calcium to normal, so treatment may not be needed. [[K7 s. 1425]]</li>
<li>Alkalosis produced by hyperventilation or sodium bicarbonate lowers ionised calcium still further. [[K7 s. 1426]] Although citrated blood products do not usually lower calcium markedly, they should be given with care in a patient who already has hypocalcaemia. [[K7 s. 1426]]</li>
<li>Albumin binds calcium and reduces the ionised fraction, so avoid bolus albumin and bear in mind the possibility of coagulopathy due to hypocalcaemia. [[K7 s. 1426]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14b-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="kl14b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl14b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl14b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl14b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><b>Case opening</b><p>A patient with hyperthyroidism develops hyperpyrexia, tachycardia, agitation and hypotension after surgery. [[K7 s. 1418]] What diagnosis would you consider, and in what order would you treat the patient?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>I would consider thyroid storm; although it usually begins 6–24 hours after surgery, intraoperative onset is possible. [[K7 s. 1418]] Rigidity, raised creatine kinase and marked acidosis would favour malignant hyperthermia. [[K7 s. 1418]]</li>
<li>I would monitor the patient closely, give fluids and start cooling, aiming to bring the heart rate below 100/min with IV esmolol. [[K7 s. 1418]]</li>
<li>I would give propylthiouracil 250–500 mg every 6 hours orally or via a nasogastric tube, followed by 1 g of IV sodium iodide over 12 hours. [[K7 s. 1418]]</li>
<li>For possible adrenal suppression I would give hydrocortisone (100–200 mg every 8 hours) or an equivalent, and treat triggers such as infection. [[K7 s. 1418]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Draw synthesis and release in the thyroid gland as two boxes, place propylthiouracil and iodide at their targets, and explain the order of administration. [[K7 s. 1417–1418]]</div>
<div class="note plain"><b>Follow-up questions.</b> What is your first intervention if a haematoma after thyroidectomy is compressing the airway? [[K7 s. 1419]] Which nerve injuries do hoarseness and aphonia suggest? [[K7 s. 1418–1419]] Which electrolyte do you correct if tetany and a prolonged QT appear? [[K7 s. 1425–1426]]</div></section>
<section class="wrap blk ders-sec" id="kl14b-ozet"><h2>Summary</h2><ul class="ozet">
<li>In hyperthyroidism, wait for normal T₃ and T₄ and resolution of resting tachycardia before an elective procedure. [[K7 s. 1417]]</li>
<li>In thyroid storm, give propylthiouracil before iodide while controlling circulation and temperature. [[K7 s. 1418]]</li>
<li>If a haematoma causes compression after thyroidectomy, open the wound and evacuate the clot, then reassess the need for intubation. [[K7 s. 1419]]</li>
<li>In severe hypothyroidism, respiratory depression, hypothermia and hypotension shape the anaesthetic plan. [[K7 s. 1420–1421]]</li>
<li>In hypercalcaemia, acidosis produced by hypoventilation raises ionised calcium, whereas in hypocalcaemia alkalosis lowers effective calcium still further. [[K7 s. 1424]] [[K7 s. 1426]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="14b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/14a">← Diabetes mellitus: perioperative glycaemic management</a><a href="#/dersler/klinik/14c">Next: Adrenal diseases (phaeochromocytoma, Cushing's, Addison's), morbid obesity and carcinoid →</a></nav></section>`
};
