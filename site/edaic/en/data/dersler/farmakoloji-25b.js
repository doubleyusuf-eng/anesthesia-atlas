/* Farmakoloji · Bölüm 25 · Ders 25b: Oral antidiyabetikler ve diyabetik hastanın perioperatif bakımı (K3 s. 393–400, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far25b-1'] = {
  no: 1, kok: 'Acarbose, metformin and the mechanism of MALA', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 393–394]]',
  onermeler: [
    { t: 'Acarbose competitively inhibits α-glucosidase, with a specific effect on sucrase, and when hypoglycaemia develops the patient should be given oral glucose, not a polysaccharide.', d: true, n: 'True. Because it prevents the breakdown of polysaccharides to monosaccharides, oral polysaccharides cannot correct hypoglycaemia; bacterial fermentation in the colon may cause borborygmi, flatulence and diarrhoea. Transaminase levels may also rise transiently. [[K3 s. 393]]' },
    { t: 'Metformin acts completely independently of endogenous insulin, so it is sufficient alone in severe Type 1 diabetes with total loss of islet function.', d: false, n: 'False. It needs endogenous insulin to increase peripheral glucose utilisation; it is therefore effective only in those with some functioning islets of Langerhans. [[K3 s. 393]]' },
    { t: 'Metformin has 60% oral bioavailability, is highly bound to plasma proteins, and is excreted in bile after complete hepatic metabolism.', d: false, n: 'False. It is not bound to plasma proteins at all and is excreted unchanged in the urine; renal impairment therefore markedly prolongs its effect. [[K3 s. 394]]' },
    { t: 'Even in health the lactate/pyruvate ratio is 10:1; metformin increases cellular glycolysis and so lactate production, while reducing lactate clearance by inhibiting gluconeogenesis.', d: true, n: 'True. Sepsis/hypoperfusion, renal failure/hypovolaemia, impaired hepatic/renal lactate clearance and deficiency of thiamine, a cofactor for pyruvate dehydrogenase, increase the risk of MALA. [[K3 s. 393–394]]' },
    { t: 'Thiamine deficiency (for example in malnutrition or alcoholism) may worsen lactate accumulation by limiting the pyruvate dehydrogenase step.', d: true, n: 'True. Thiamine is an essential cofactor in the conversion of pyruvate to acetyl CoA; in thiamine deficiency the capacity to channel pyruvate into the Krebs cycle is reduced. [[K3 s. 394]]' },
  ],
};
VERI.sorular['far25b-2'] = {
  no: 2, kok: 'Incretins, meglitinides, SGLT-2 inhibitors, sulfonylureas and TZDs', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 394–397]]',
  onermeler: [
    { t: 'Among the DPP-4 inhibitors, linagliptin is generally the only agent that requires dose adjustment in renal failure.', d: false, n: 'False. In this group, including sitagliptin and alogliptin, dose adjustment is generally required in renal impairment, whereas linagliptin is the exception. [[K3 s. 395]]' },
    { t: 'When a patient with Type 1 or Type 2 diabetes taking SGLT-2 inhibitors presents with features of acidosis, ketones should be tested even if there is no marked hyperglycaemia.', d: true, n: 'True. Euglycaemic diabetic ketoacidosis can follow an atypical course, leading to diagnostic confusion and delay. [[K3 s. 396]]' },
    { t: 'Repaglinide is taken immediately before meals, closes β-cell ATP-dependent K⁺ channels, and has 50% oral bioavailability, 98% protein binding and a t½ of 1 hour.', d: true, n: 'True. Because it is metabolised by hepatic CYP3A4, it is potentially susceptible to drug interactions. [[K3 s. 395]]' },
    { t: 'Pioglitazone shows its full glycaemic effect within hours and is given first-line for its survival benefit in patients with heart failure.', d: false, n: 'False. Because it regulates genes via nuclear PPARγ, the full effect takes weeks; it is associated with an increased risk of heart failure (especially with insulin) and should not be given in heart failure. [[K3 s. 397]]' },
    { t: 'Second-generation sulfonylureas bind albumin in a non-ionic manner, so they are not displaced by anionic drugs such as phenylbutazone, warfarin or salicylate as much as tolbutamide is.', d: true, n: 'True. Tolbutamide binds albumin ionically and has been associated with cholestatic jaundice, abnormal LFTs and blood dyscrasias; cimetidine inhibits the metabolism of sulfonylureas. [[K3 s. 396]]' },
  ],
};
VERI.sorular['far25b-3'] = {
  no: 3, kok: 'Perioperative management of the diabetic patient', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 397–398]]',
  onermeler: [
    { t: 'Use the term “variable rate intravenous insulin infusion” (VRIII) in place of “sliding scale” for insulin infusions.', d: true, n: 'True. Drug management is planned according to established protocols, the number of meals missed and current control. [[K3 s. 397]]' },
    { t: 'In prolonged fasting with more than one meal missed, most patients need a VRIII; if the patient normally takes long-acting insulin, it should be continued at a dose reduced by 20% alongside the VRIII to reduce rebound hyperglycaemia.', d: true, n: 'True. This reduces the rebound hyperglycaemia that may occur when the VRIII ends. [[K3 s. 397]]' },
    { t: 'If a short fast means that only one meal will be missed on the day of surgery, sulfonylureas and SGLT-2 inhibitors are taken as normal on the morning of surgery, while DPP-4 inhibitors are omitted.', d: false, n: 'False. If 1 meal is to be missed on the day of surgery, only GLP-1 agonists, DPP-4 inhibitors and pioglitazone can be taken as normal; all the other non-insulin agents are omitted. [[K3 s. 397–398]]' },
    { t: 'When a VRIII is started, all non-insulin glucose-lowering drugs other than GLP-1 agonists should be omitted.', d: true, n: 'True. The book states that if a VRIII is used, non-insulin drugs other than GLP-1 agonists are stopped. [[K3 s. 398]]' },
    { t: 'Metformin is continued at full dose without interruption by all centres, even in emergency patients with impaired renal function who will receive IV contrast.', d: false, n: 'False. Metformin is controversial: it may be continued at a reduced dose only in day-case surgical patients with good renal function who are not receiving IV contrast; many hospitals omit it for all surgery. [[K3 s. 398]]' },
  ],
};

const A25B_NAV = [
  ['biguanid', 'Acarbose & Metformin'], ['inkretin', 'GLP-1 & DPP-4'], ['meg-sglt2', 'Meglitinide & SGLT-2'],
  ['su-tzd', 'SU & TZD'], ['periop', 'Perioperative'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/25b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 25 · Lesson 25b', baslik: 'Oral antidiabetics and perioperative care of the diabetic patient',
  lede: 'Following the lesson on insulins (<a href="#/dersler/farmakoloji/25a">25a</a>), this lesson covers the actions and toxicity of eight classes of non-insulin glucose-lowering drugs, as well as perioperative use of VRIII and management of oral drugs in patients with diabetes. [[K3 s. 393–398]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A25B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a25b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a25b-biguanid">
  <h2>Alpha-glucosidase inhibitors and metformin (MALA)</h2>
  <p class="intro">Acarbose delays carbohydrate digestion in the gut, while metformin, the only biguanide in the UK, increases insulin sensitivity and suppresses gluconeogenesis. [[K3 s. 393–394]]</p>
  <div class="viz"><div class="viz-head"><h3>Lactate flow from peripheral tissue to the liver and kidney</h3></div><div data-viz="a25b_biguanid"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the schematic flow, compare the effects of metformin on production and clearance. [[K3 s. 393–394]]</p></div>
  <ul class="ozet">
    <li><b>Acarbose.</b> Acarbose competitively inhibits intestinal α-glucosidase, with a specific effect on sucrase. It reduces postprandial hyperglycaemia by preventing the conversion of polysaccharides to absorbable monosaccharides. It is not significantly absorbed and has little systemic effect; the carbohydrate load reaching the colon can cause borborygmi, flatulence and diarrhoea, and hepatic transaminases may rise transiently. It can enhance the hypoglycaemic effects of insulin and other drugs; <b>oral glucose, not a polysaccharide, should be used to treat hypoglycaemia</b>. [[K3 s. 393]]</li>
    <li><b>Metformin and kinetics.</b> It delays glucose uptake from the gut, increases peripheral insulin sensitivity and glucose utilisation, and inhibits hepatic and renal gluconeogenesis; endogenous insulin (functioning islets of Langerhans) is essential for the peripheral effect. Gastrointestinal symptoms, including diarrhoea, occur occasionally and are usually mild. It is slowly absorbed from the gut (60% bioavailability), is not bound to plasma proteins and is excreted unchanged in the urine (renal impairment markedly prolongs its effect). [[K3 s. 393–394]]</li>
    <li><b>Metformin-associated lactic acidosis (MALA).</b> Pyruvate is in equilibrium with lactate via LDH at a <b>10:1 lactate/pyruvate</b> ratio (normal production in the book is <code>20 mmol.kg.day⁻¹</code>); with the pyruvate dehydrogenase (PDH) cofactor <b>thiamine</b> it enters the Krebs cycle as acetyl CoA. In stress and sympathetic activation, glycolysis produces pyruvate faster than the Krebs cycle can use it; normally the brain, kidney and liver consume lactate (including by gluconeogenesis) at a high rate. Metformin increases cellular glucose uptake and so raises lactate production, while lowering lactate clearance by inhibiting gluconeogenesis. Four MALA risks: poor renal function (especially in the presence of hypovolaemia), impaired hepatic/renal clearance, sepsis/hypoperfusion/metabolic stress, and thiamine deficiency (malnutrition, alcohol). [[K3 s. 393–394]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book prints lactate production as <code>20 mmol.kg.day⁻¹</code>, without a negative exponent on kg; the standard dimensional notation is <code>20 mmol/kg/day</code> (<code>mmol·kg⁻¹·day⁻¹</code>). [[K3 s. 393]]</div>
</section>

<section class="wrap blk ders-sec" id="a25b-inkretin">
  <h2>GLP-1 receptor agonists and DPP-4 inhibitors</h2>
  <p class="intro">Glucose in the gut lumen stimulates GLP-1 release via the incretin system; this response, which is reduced in Type 2 DM, is targeted by two classes, both associated with improved glycaemic control, weight loss and a favourable CV profile. [[K3 s. 394–395]]</p>
  <div class="viz"><div class="viz-head"><h3>Where is the GLP-1 signal strengthened?</h3></div><div data-viz="a25b_inkretin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the schematic, follow the enzyme and the receptor separately. [[K3 s. 394–395]]</p></div>
  <ul class="ozet">
    <li><b>Physiology.</b> The book describes GLP-1 release from “L cells in the gastric mucosa”. The hormone increases insulin secretion from β-cells, reduces glucagon secretion from alpha cells, delays gastric emptying, and reduces appetite and increases satiety; it is then rapidly inactivated by DPP-4. [[K3 s. 394–395]]</li>
    <li><b>GLP-1 agonists.</b> The book describes dulaglutide, exenatide, liraglutide and lixisenatide as subcutaneous drugs that act much longer than endogenous GLP-1. Some are given weekly and their effects persist after discontinuation. The book lists moderate renal impairment as a contraindication for all of them. They may precipitate hypoglycaemia with other agents; nausea is common and they have been associated with pancreatitis. [[K3 s. 395]]</li>
    <li><b>DPP-4 inhibitors (gliptins).</b> Sitagliptin, linagliptin and alogliptin are given orally to prolong the action of endogenous GLP-1 (as monotherapy or in combination). Dose changes are generally needed in renal impairment (<b>except linagliptin</b>), and they have been associated with pancreatitis. [[K3 s. 395]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book places L cells in the gastric mucosa and describes all GLP-1 agonists as subcutaneously administered and contraindicated in moderate renal failure; in fact L cells lie in the intestinal mucosa (distal jejunum/ileum/colon), an oral semaglutide tablet exists, and for agents such as dulaglutide the renal restriction is drug-specific. [[K3 s. 394–395]]</div>
</section>

<section class="wrap blk ders-sec" id="a25b-meg-sglt2">
  <h2>Meglitinides and SGLT-2 inhibitors</h2>
  <p class="intro">Meglitinides, short-acting insulin secretagogues taken before meals, and SGLT-2 inhibitors, which reduce glucose reabsorption in the renal proximal tubule, carry different clinical risks. [[K3 s. 395–396]]</p>
  <div class="viz"><div class="viz-head"><h3>Drug targets in the β-cell and proximal tubule</h3></div><div data-viz="a25b_meg_sglt2"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the schematic sections, follow Ca²⁺ entry and the glucose remaining in the tubular lumen. [[K3 s. 395–396]]</p></div>
  <ul class="ozet">
    <li><b>Meglitinides (repaglinide, nateglinide).</b> They are relatively short-acting and taken immediately before meals, which is useful especially in people with irregular meal patterns. They block K⁺ channels in pancreatic β-cells and close <b>ATP-dependent K⁺ channels</b>, causing insulin release through Ca²⁺ entry. Repaglinide shows 50% oral bioavailability and 98% plasma protein binding; it is metabolised in the liver by <b>CYP3A4</b> (potentially susceptible to interactions) and has an elimination t½ of <b>1 hour</b>. [[K3 s. 395]]</li>
    <li><b>SGLT-2 inhibitors.</b> Glucose is freely filtered and in health almost all of it is reabsorbed in the <b>proximal convoluted tubule</b> by SGLT-2; the inhibitors reduce reabsorption and blood glucose (expected side effects are polyuria, polydipsia and dehydration). Serious, sometimes life-threatening <b>euglycaemic diabetic ketoacidosis</b>, which develops without marked hyperglycaemia and so causes diagnostic confusion, has been reported in Type 1 and Type 2 DM; in those presenting with features of acidosis, <b>ketones should be tested</b> to avoid delay in diagnosis. [[K3 s. 396]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a25b-su-tzd">
  <h2>Sulfonylureas and thiazolidinediones</h2>
  <p class="intro">Both generations of sulfonylureas stimulate insulin secretion. Pioglitazone increases insulin sensitivity via PPARγ. Monitor for sulfonylurea interactions and for heart failure in patients taking pioglitazone. [[K3 s. 396–397]]</p>
  <div class="viz"><div class="viz-head"><h3>From the insulin granule to PPARγ in the nucleus</h3></div><div data-viz="a25b_su_tzd"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the schematic sections, compare secretion and gene regulation. [[K3 s. 396–397]]</p></div>
  <ul class="ozet">
    <li><b>Sulfonylureas.</b> First generation: <b>tolbutamide</b>; second generation: <b>glibenclamide, gliclazide, glipizide</b>. They release insulin from β-cells (ineffective without functioning β-cells), reduce glucagon secretion and hepatic insulinase activity, may induce β-cell hyperplasia and, over the long term, reduce peripheral insulin resistance. Bioavailability is &gt;80%, with extensive albumin binding; a significant fraction is excreted in urine unchanged (t½ prolonged in RF) or as inactive hepatic metabolites (except glibenclamide, whose active metabolite is probably of minor importance). <b>Cimetidine</b> inhibits their metabolism and enhances their effects; <b>thiazides, corticosteroids and phenothiazines</b> antagonise them. Because second-generation agents bind albumin <b>non-ionically</b>, they are not displaced by anionic drugs (phenylbutazone, warfarin, salicylate) as much as ionically bound tolbutamide (they may be safer); tolbutamide has been associated with cholestatic jaundice, abnormal LFTs and blood dyscrasias. [[K3 s. 396]]</li>
    <li><b>Pioglitazone (TZD).</b> The only TZD left in the UK (rosiglitazone was withdrawn because of its association with MI and stroke). It activates the nuclear <b>PPARγ</b> receptor, regulating genes involved in glucose and lipid metabolism and increasing insulin sensitivity; it has high oral bioavailability, but the full effect may take weeks to establish. Hepatic CYP450 metabolises pioglitazone. Some metabolites are active, and the metabolites are excreted in faeces and urine. It is associated with an <b>increased risk of heart failure</b>, especially in those with predisposing factors and with insulin; patients should be monitored closely for signs of heart failure, and pioglitazone should be avoided in patients with heart failure. [[K3 s. 397]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a25b-periop">
  <h2>Perioperative care of the diabetic patient</h2>
  <p class="intro">The term “<i>sliding scales</i>” should be replaced by <b>VRIII</b> for insulin infusions, and drug management should be based on established guidelines, the number of meals missed and current diabetic control. [[K3 s. 397–398]]</p>
  <div class="viz"><div class="viz-head"><h3>How does the number of meals missed change the VRIII plan?</h3></div><div data-viz="a25b_periop"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The diagram summarises the typical approach in K3. Current glycaemic control and local protocols also guide the plan. [[K3 s. 397–398]]</p></div>
  <ul class="ozet">
    <li><b>Insulin according to fasting time.</b> If only <b>one meal</b> is to be missed, a VRIII is often not needed: the day before surgery, the long-acting insulin dose can be <b>reduced by 20%</b>. Intermediate- and short-acting insulin doses can remain unchanged that day; on the day of surgery, changes depend on the time of surgery. If <b>more than one meal</b> is to be missed, most patients need a VRIII; if the patient normally takes long-acting insulin, it is continued at a dose reduced by 20% alongside the VRIII, to <b>reduce rebound hyperglycaemia</b> when the VRIII ends. [[K3 s. 397]]</li>
    <li><b>Non-insulin agents.</b> The book states that all can be taken as normal the day before surgery. If only one meal is to be missed on the day of surgery, <b>GLP-1 agonists, DPP-4 inhibitors and pioglitazone</b> can be taken as normal; all the others are omitted. <b>Metformin</b> is controversial (it may be continued at a reduced dose in day-case surgery with good renal function and no IV contrast; many hospitals omit it for all surgery). If a <b>VRIII</b> is used, all non-insulin agents other than GLP-1 agonists are omitted. [[K3 s. 397–398]]</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Scenario</th><th>VRIII / Long-acting insulin</th><th>Intermediate / Short-acting insulin</th><th>Non-insulin agents</th></tr></thead>
    <tbody>
      <tr><td><b>1 meal missed</b></td><td>VRIII usually unnecessary. The long-acting insulin dose may be reduced by 20% 1 day before surgery.</td><td>No dose change 1 day before surgery. On the day, dosing depends on the time of surgery.</td><td>Day of surgery: continue only GLP-1 agonists, DPP-4 inhibitors and pioglitazone; omit the others (metformin controversial)</td></tr>
      <tr><td><b>&gt;1 meal missed</b></td><td>VRIII usually needed. Continue long-acting insulin at a dose reduced by 20%.</td><td>—</td><td>During VRIII omit all except GLP-1 agonists</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Atlas note.</b> The book says all non-insulin agents can be taken as normal the day before surgery; however, this generalisation is not safe for SGLT-2 inhibitors (e.g. ertugliflozin is stopped at least 4 days before surgery or prolonged fasting where possible). [[K3 s. 397]]</div>
</section>

<section class="wrap blk ders-sec" id="a25b-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement independently, then compare with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far25b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far25b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far25b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a25b-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>A patient with type 2 diabetes takes metformin, an SGLT-2 inhibitor and daily long-acting basal insulin. The patient is scheduled for major bowel surgery and will miss more than 1 meal. Explain the mechanism of metformin-associated lactic acidosis, the danger of euglycaemic ketoacidosis with the SGLT-2 inhibitor, and how you would manage the VRIII, basal insulin and oral agents perioperatively.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Metformin is a biguanide with 60% bioavailability, no protein binding and unchanged renal excretion; it increases cellular glycolysis and so lactate production, while lowering clearance by inhibiting gluconeogenesis (risks: CKD/hypovolaemia, impaired clearance, sepsis/stress, thiamine deficiency). [[K3 s. 393–394]]</li>
    <li>SGLT-2 inhibitors reduce glucose reabsorption in the proximal convoluted tubule; life-threatening euglycaemic DKA, which can develop without marked hyperglycaemia, has been reported, and a ketone test is essential at any sign of acidosis (Atlas note: stopping days before surgery is recommended). [[K3 s. 396–397]]</li>
    <li>Because more than one meal will be missed, a VRIII is required instead of a “sliding scale”; the long-acting basal insulin normally used is continued simultaneously with the VRIII at a 20% reduction, to reduce the rebound hyperglycaemia that may occur when the VRIII is stopped. [[K3 s. 397]]</li>
    <li>When a VRIII is used, all non-insulin agents other than GLP-1 agonists are omitted (in minor surgery with 1 meal missed, only GLP-1 agonists, DPP-4 inhibitors and pioglitazone could be continued on the day of surgery; metformin is controversial: it may be continued at a reduced dose in day-case surgery with good renal function and no contrast). [[K3 s. 397–398]]</li>
    <li>Additional note: if the patient is on acarbose, hypoglycaemia is corrected with oral glucose, not a polysaccharide; if on pioglitazone, monitor for the risk of heart failure (especially with insulin), and do not give it in HF. [[K3 s. 393, 397]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw glycolysis → pyruvate ↔ lactate (10:1, LDH) and the pathway from pyruvate via PDH (+thiamine) to the Krebs cycle. Use arrows to show how metformin contributes to MALA by increasing lactate production and reducing clearance via gluconeogenesis. [[K3 s. 393–394]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Why may the second-generation sulfonylureas be safer than tolbutamide? What is the half-life of repaglinide, and how is it metabolised? [[K3 s. 395–396]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a25b-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Hypoglycaemia in a patient taking acarbose is treated with oral glucose (not a polysaccharide); metformin is excreted unchanged in the urine and can trigger MALA by increasing lactate production and reducing lactate clearance. [[K3 s. 393–394]]</li>
    <li>GLP-1 agonists and DPP-4 inhibitors (dose adjustment in RF except linagliptin) have been associated with pancreatitis; repaglinide has a t½ of 1 hour and is metabolised by CYP3A4. [[K3 s. 395]]</li>
    <li>SGLT-2 inhibitors can cause euglycaemic DKA (ketone test essential); second-generation sulfonylureas bind albumin non-ionically; pioglitazone is a PPARγ agonist and is not given in heart failure. [[K3 s. 396–397]]</li>
    <li>In perioperative prolonged fasting, a VRIII + long-acting insulin reduced by 20% is continued, and all non-insulin agents other than GLP-1 agonists are omitted. [[K3 s. 397–398]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="25b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/25a">← 25a · Diabetes and insulins</a><a href="#/dersler/farmakoloji/26a">Next: 26a · Corticosteroids →</a></nav>
</section>`,
};
