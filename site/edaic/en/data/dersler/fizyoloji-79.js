/* Fizyoloji Bölüm 79 · Stres yanıtı (K1 İngilizce baskı s. 387–390).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz79-1'] = {
  no: 1, kok: 'Consider the initiation of the stress response and its endocrine effects:', kagit: 'Paper A · physiology, Chapter 79', kaynak: '[[K1 s. 387]]',
  onermeler: [
    { t: 'The magnitude of the neuroendocrine response is directly related to the magnitude of the stressor.', d: true, n: 'True. The commonest stressors are trauma, burns, surgery and critical illness; a large stressor produces a large response. [[K1 s. 387]]' },
    { t: 'Only afferent nerve impulses from the site of injury stimulate the hypothalamus.', d: false, n: 'False. The second pathway is local inflammation: cytokines such as IL-6, interferons and TNF spill over into the systemic circulation and stimulate the hypothalamus. [[K1 s. 387]]' },
    { t: 'In the stress response, insulin secretion from the β-cells of the islets of Langerhans increases.', d: false, n: 'False. Insulin secretion decreases, whereas glucagon secretion from the α-cells increases. [[K1 s. 387]]' },
    { t: 'Renin released from the kidney increases aldosterone secretion from the adrenal cortex via angiotensin II.', d: true, n: 'True. Renin release is a result of increased sympathetic outflow. [[K1 s. 387]]' },
    { t: 'According to the book, the stress response also markedly increases the secretion of pituitary hormones other than ACTH, GH and ADH.', d: false, n: 'False. According to the book, the secretion of the other pituitary hormones does not change (for prolactin, see the Atlas note on the page). [[K1 s. 387]]' },
  ],
};
VERI.sorular['fiz79-2'] = {
  no: 2, kok: 'Consider the metabolic effects of the stress response:', kagit: 'Paper A · physiology, Chapter 79', kaynak: '[[K1 s. 387–388]]',
  onermeler: [
    { t: 'Skeletal muscle breakdown begins in the first hour after injury; protein anabolism is not affected.', d: false, n: 'False. Protein anabolism is suppressed first; skeletal muscle breakdown begins after 12–14 hours. [[K1 s. 388]]' },
    { t: 'Hyperglycaemia develops in proportion to the severity of the trauma.', d: true, n: 'True. Its causes are low insulin, high glucagon, and the anti-insulin effects of catecholamines, cortisol and, to a lesser extent, GH. [[K1 s. 387]]' },
    { t: 'The catabolic effect of GH on body protein is greater than its anabolic effect; therefore it increases muscle breakdown.', d: false, n: 'False. The anabolic effect of GH is greater and it may limit muscle breakdown; it is cortisol that increases breakdown. [[K1 s. 388]]' },
    { t: 'In negative nitrogen balance, more nitrogen is excreted from the body than is taken in.', d: true, n: 'True. The extent of protein breakdown is proportional to the severity of the trauma. [[K1 s. 388]]' },
    { t: 'Lipolysis and ketogenesis are promoted by high glucagon and low insulin.', d: true, n: 'True. Increased catecholamines, cortisol and GH also promote lipolysis and ketogenesis. [[K1 s. 388]]' },
  ],
};
VERI.sorular['fiz79-3'] = {
  no: 3, kok: 'Consider the consequences of the stress response and how the anaesthetist can reduce it:', kagit: 'Paper A · physiology, Chapter 79', kaynak: '[[K1 s. 388–389]]',
  onermeler: [
    { t: 'A neuraxial block performed before surgery prevents both afferent nerve input and cytokine release.', d: false, n: 'False. Neuraxial block prevents afferent nerve impulses from initiating the stress response but does not affect cytokine release. [[K1 s. 389]]' },
    { t: 'Laparoscopic surgery causes more cytokine release than the equivalent open procedure.', d: false, n: 'False. Laparoscopic and other minimally invasive techniques are associated with less cytokine release. [[K1 s. 389]]' },
    { t: 'After major surgery, skeletal muscle loss can reach 0.5 kg per day.', d: true, n: 'True. Loss of respiratory muscle predisposes to postoperative respiratory failure. [[K1 s. 388]]' },
    { t: 'Thoracic epidurals suppress the stress response more effectively than lumbar epidurals.', d: false, n: 'False. Lumbar epidurals are more effective. Thoracic epidurals do not reliably block the lumbar autonomic nerves. [[K1 s. 389]]' },
    { t: 'A single induction dose of etomidate inhibits 11-β-hydroxylase and reduces cortisol and aldosterone synthesis for up to 8 hours.', d: true, n: 'True. The other general anaesthetics have very little effect on the stress response. [[K1 s. 389]]' },
  ],
};

const D79_NAV = [
  ['d79-tetik', 'Definition and initiation'], ['d79-endokrin', 'Endocrine arms'], ['d79-metab', 'Metabolic effects'],
  ['d79-zarar', 'Harmful consequences'], ['d79-azalt', 'Reducing the response'],
  ['d79-p1', 'Part I'], ['d79-p2', 'Part II'], ['d79-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/79'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 8 · Chapter 79', baslik: 'Stress response',
  lede: 'Trauma, burns, surgery or critical illness activate the hypothalamus; the ensuing wave of hormones alters metabolism, immunity and coagulation. Once a survival mechanism, this response now worsens surgical outcomes. [[K1 s. 387]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D79_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d79-tetik">
  <h2>What is the stress response and how does it start?</h2>
  <p class="intro">The stress response is a complex neuroendocrine response to physiological stress; its magnitude is directly related to the magnitude of the stressor. [[K1 s. 387]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Two pathways from injury to the hypothalamus</h3></div>
    <div data-viz="f79_tetik"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Stressor.</b> The commonest stressors are trauma, burns, surgery and critical illness. Press the Next button. [[K1 s. 387]]</p>
    <p class="viz-foot">Schematic flow; the pathways are from the book, while distances and timings are illustrative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>It is often called the "fight or flight" response. It was once a useful survival strategy; in modern surgery, however, most of the changes it causes worsen outcome and prolong hospital stay. Besides its metabolic effects, it also activates the immune and haematological systems. [[K1 s. 387]]</p>
    <p>Two pathways stimulate the hypothalamus. The first involves <b>autonomic and sensory afferent</b> nerve impulses from the site of injury. The second is <b>local inflammation</b>: cytokines are released, complement is activated, leucocytes are recruited, platelets are activated and the coagulation cascade is triggered; cytokines such as IL-6, interferons and TNF spill over into the systemic circulation and stimulate the hypothalamus. [[K1 s. 387]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d79-endokrin">
  <h2>The two arms of the hypothalamic response: the sympathetic system and the pituitary</h2>
  <p class="intro">The activated hypothalamus coordinates the response through two pathways: it increases sympathetic outflow and causes the pituitary to secrete hormones. [[K1 s. 387]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From the hypothalamus to the target organs</h3></div>
    <div data-viz="f79_eksen"></div>
    <p class="viz-cap" aria-live="polite"><b>Sympathetic arm.</b> The adrenal medulla, sympathetic nerve endings, kidney and pancreas respond. Move on to the pituitary arm. [[K1 s. 387]]</p>
    <p class="viz-foot">Schematic map; arrow thicknesses are qualitative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Sympathetic arm:</b> the adrenal medulla releases adrenaline into the systemic circulation; some of the noradrenaline released from postganglionic sympathetic nerve endings spills over into the circulation. The kidney releases renin; angiotensin II is formed and aldosterone secretion from the adrenal cortex increases. The α-cells of the islets of Langerhans release glucagon, while insulin secretion from the β-cells decreases (Chapter 77). [[K1 s. 387]]</p>
    <p><b>Pituitary arm:</b> ACTH causes the adrenal cortex to secrete cortisol; cortisol is known as the "stress hormone" because of its many effects. GH and ADH also increase; ADH increases water reabsorption in the collecting duct. The secretion of the other pituitary hormones does not change. The mineralocorticoid effect of aldosterone and cortisol causes increased Na⁺ and water reabsorption. [[K1 s. 387]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The book states that the other pituitary hormones do not change; in fact, prolactin also rises with surgical stress. TSH, LH and FSH show no marked change.</div>
</section>

<section class="wrap blk ders-sec" id="d79-metab">
  <h2>Metabolic effects: carbohydrate, protein, fat</h2>
  <p class="intro">The hormonal changes affect all the main substrates; hyperglycaemia and protein breakdown are proportional to the severity of the trauma. [[K1 s. 387–388]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How trauma severity and time affect the three substrates</h3></div>
    <div data-viz="f79_metab"></div>
    <p class="viz-cap" aria-live="polite"><b>Moderate trauma, hour 6.</b> Glucose is raised; protein anabolism is suppressed and muscle breakdown has not yet started. Change the time and the severity. [[K1 s. 387–388]]</p>
    <p class="viz-foot">This qualitative model shows the relationship described in the book: the effects are proportional to trauma severity. The book gives no numerical values for these effects but does give the threshold of 12–14 hours.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Carbohydrate:</b> hyperglycaemia is caused by low insulin, high glucagon, and the anti-insulin effects of catecholamines, cortisol and, to a lesser extent, GH. [[K1 s. 387]]</p>
    <p><b>Protein:</b> protein anabolism is suppressed first; after 12–14 hours skeletal muscle is broken down, because amino acids are needed as substrates for gluconeogenesis and for the synthesis of acute-phase proteins. The result is <b>negative nitrogen balance</b>: more nitrogen is excreted than taken in. Cortisol increases protein breakdown and gluconeogenesis; the anabolic effect of GH on body protein is greater than its catabolic effect, and it may limit muscle breakdown. [[K1 s. 388]]</p>
    <p><b>Fat:</b> lipolysis and ketogenesis are promoted by high glucagon, low insulin and increased catecholamines, cortisol and GH. [[K1 s. 388]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d79-zarar">
  <h2>Clinical importance: the harms of the stress response</h2>
  <p class="intro">In modern surgery most effects of the stress response are harmful, and they affect many systems. [[K1 s. 388]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Seven systems, seven harms</h3></div>
    <div data-viz="f79_zarar"></div>
    <p class="viz-cap" aria-live="polite"><b>Cardiovascular.</b> Catecholamines and angiotensin II cause peripheral vasoconstriction, hypertension and tachycardia; myocardial work increases, and ischaemia may be triggered in a susceptible patient. Select another system. [[K1 s. 388]]</p>
    <p class="viz-foot">Schematic body; the steps in each system's chain are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Hyperglycaemia</b> impairs wound healing and increases the risk of wound infection; in the critically ill it is associated with mortality, hospital-acquired infection, the need for renal replacement therapy and critical illness polyneuropathy. The glucose level at which to start insulin is controversial: tight control (e.g. 4.4–6.1 mmol/L) may reduce these complications but carries the risk of iatrogenic hypoglycaemia. [[K1 s. 388]]</p>
    <p><b>Protein catabolism:</b> after major surgery muscle loss can reach 0.5 kg per day. The patient becomes weak. Immobility increases the risk of venous thromboembolism; loss of respiratory muscle predisposes to respiratory failure, and loss of cardiac muscle in severe malnutrition predisposes to arrhythmia. No method has been found to prevent this breakdown; preoperative carbohydrate loading and a perioperative low-dose glucose infusion appear to reduce it. [[K1 s. 388]]</p>
    <p><b>Electrolytes and fluid:</b> mineralocorticoid activity causes Na⁺ and water retention and increases K⁺ excretion. Hypokalaemia is very common in hospital inpatients, especially after major surgery and critical illness; it can cause muscle weakness, arrhythmia and ileus. When excess ADH and mineralocorticoid effect are combined with intravenous fluid, fluid overload can result: left ventricular failure in a susceptible patient, wound dehiscence and anastomotic leak. [[K1 s. 388]]</p>
    <p><b>Thromboembolism:</b> the procoagulant state increases the risk of DVT and pulmonary embolism. <b>Immunity:</b> cortisol stimulates the division of CD8⁺ cytotoxic T cells, which in turn suppress the division of CD4⁺ helper T cells; this leaves the body more susceptible to pathogens. Cortisol also suppresses inflammation by reducing capillary permeability, prostaglandin synthesis (by inhibiting phospholipase), cytokine release and leucocyte migration. [[K1 s. 388]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> Tight glucose control is no longer recommended: in the NICE-SUGAR (2009) trial a target of 4.5–6.0 mmol/L increased mortality in the critically ill. Current guidelines target about 7.8–10 mmol/L.</div>
</section>

<section class="wrap blk ders-sec" id="d79-azalt">
  <h2>Clinical importance: how does the anaesthetist reduce the stress response?</h2>
  <p class="intro">Because the response starts with afferent nerve input and cytokines, any method that interrupts one of these arms, or the hypothalamic–pituitary–adrenal axis, reduces the response. [[K1 s. 388–389]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which method interrupts which arm?</h3></div>
    <div data-viz="f79_azalt"></div>
    <p class="viz-cap" aria-live="polite"><b>Neuraxial block.</b> When performed before surgery, it blocks the afferent neural pathway. The cytokine pathway remains active. Select another method. [[K1 s. 389]]</p>
    <p class="viz-foot">Schematic; the response indicator is qualitative, and the book does not compare the methods numerically.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Epidural and spinal anaesthesia</b> are the most studied and most successful methods. Lumbar epidurals are more effective than thoracic epidurals because thoracic epidurals do not reliably block the lumbar autonomic nerves. Neuraxial block also reduces postoperative pain and ileus, and the risk of thromboembolism (especially in lower limb surgery). [[K1 s. 389]]</p>
    <p><b>Systemic opioids</b> suppress the hypothalamic–pituitary–adrenal axis; high-dose fentanyl abolishes the response to abdominal and pelvic surgery, but increases the need for postoperative ventilation. <b>Etomidate</b> inhibits 11-β-hydroxylase in the adrenal cortex: an induction dose reduces aldosterone and cortisol synthesis for up to 8 hours (Chapter 81). The effect of the other general anaesthetics is very small. [[K1 s. 389]]</p>
    <p><b>Maintaining normothermia</b> with intraoperative warming reduces the magnitude of the response. The surgeon also has a part to play: <b>laparoscopic</b> and other minimally invasive techniques cause less cytokine release than equivalent open procedures. [[K1 s. 389]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d79-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF topics: the two pathways that initiate the response, the hormones of the sympathetic and pituitary arms, the causes of hyperglycaemia, the two phases of protein metabolism (12–14 hours) and negative nitrogen balance, the effects of GH and cortisol on protein, the harmful consequences (0.5 kg/day, hypokalaemia, the immune effects of cortisol), neuraxial block, opioids, etomidate, warming and laparoscopy. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz79-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz79-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz79-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d79-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the stress response to surgery in a patient undergoing an open colectomy. How does the response start, what harm does it cause, and how would you, as the anaesthetist, reduce it?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> A complex neuroendocrine response to physiological stress; its magnitude is proportional to the stressor; it also activates the immune and haematological systems. [[K1 s. 387]]</li>
    <li><b>Initiation.</b> Autonomic and sensory afferents + local inflammation (IL-6, interferons, TNF spill over into the circulation) → hypothalamus. [[K1 s. 387]]</li>
    <li><b>Endocrine.</b> Sympathetic: adrenaline, noradrenaline spillover, renin–angiotensin II–aldosterone, glucagon ↑, insulin ↓. Pituitary: ACTH–cortisol, GH, ADH; the other pituitary hormones are unchanged. [[K1 s. 387]]</li>
    <li><b>Metabolism.</b> Hyperglycaemia proportional to severity; protein anabolism suppressed, after 12–14 hours muscle breakdown and negative nitrogen balance; lipolysis and ketogenesis. [[K1 s. 387–388]]</li>
    <li><b>Harms.</b> Myocardial ischaemia, hyperglycaemia (wound, infection, mortality), muscle loss up to 0.5 kg per day, hypokalaemia, fluid overload, thromboembolism, immune suppression. [[K1 s. 388]]</li>
    <li><b>Reduction.</b> Preoperative neuraxial block (lumbar > thoracic; does not affect cytokines), high-dose opioid (need for ventilation), etomidate (11-β-hydroxylase, up to 8 hours), normothermia, laparoscopy. [[K1 s. 389]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. On the left the site of injury; from it two arrows to the hypothalamus: "afferent nerve" and "cytokines". Two arms from the hypothalamus: sympathetic (adrenal medulla, kidney–renin–aldosterone, pancreas glucagon ↑ insulin ↓) and pituitary (ACTH–cortisol, GH, ADH). Below, boxes for carbohydrate, protein and fat; mark a break in the afferent arrow labelled "neuraxial block" and another in the cortisol arrow labelled "etomidate". [[K1 s. 387–389]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does hyperglycaemia occur? Why does protein breakdown begin at 12–14 hours and what is the role of GH? How does the stress response explain hypokalaemia? Why is a thoracic epidural less effective? How does etomidate affect the stress response? How does cortisol suppress immunity? [[K1 s. 387–389]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d79-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The stress response is a neuroendocrine response proportional to the stressor; once a survival mechanism, it now worsens surgical outcomes. [[K1 s. 387]]</li>
    <li>The hypothalamus is activated by afferent nerve impulses from the site of injury and by cytokines (IL-6, interferons, TNF) spilling over into the circulation. [[K1 s. 387]]</li>
    <li>The sympathetic arm increases adrenaline, noradrenaline, renin–aldosterone and glucagon and decreases insulin; the pituitary releases ACTH (cortisol), GH and ADH. [[K1 s. 387]]</li>
    <li>Hyperglycaemia and muscle breakdown are proportional to the severity of the trauma; muscle breakdown starts after 12–14 hours and produces negative nitrogen balance. [[K1 s. 387–388]]</li>
    <li>Harms: myocardial ischaemia, hyperglycaemia, muscle loss up to 0.5 kg per day, hypokalaemia, fluid overload, thromboembolism and immune suppression. [[K1 s. 388]]</li>
    <li>The most effective method is preoperative neuraxial block (lumbar > thoracic); it does not affect cytokines. High-dose opioid, etomidate, normothermia and laparoscopy also reduce the response. [[K1 s. 389]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="79"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/78">← Chapter 78 · Starvation</a>
    <a href="#/dersler/fizyoloji/80">Next: Chapter 80 · Hypothalamus and pituitary →</a>
  </nav>
</section>`,
};
