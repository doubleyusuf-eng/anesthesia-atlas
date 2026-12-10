VERI.sorular = VERI.sorular || {};
VERI.sorular['yb03-1'] = {
  no: 1, kok: 'Energy requirement and timing of support', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2311–2313]]',
  onermeler: [
    {t:'In an obese patient, using actual body weight to calculate daily energy requirements reduces the risk of overfeeding.', d:false, n:'To reduce this risk, the book recommends estimating ideal body weight. [[K7 s. 2312]]'},
    {t:'In burns, energy requirements may rise well above the basal level.', d:true, n:'Burns are an example in which the daily requirement can greatly exceed basal energy expenditure. [[K7 s. 2312]]'},
    {t:'During starvation, plasma glucose falls while insulin secretion rises.', d:false, n:'Insulin secretion falls and counter-regulatory hormones such as glucagon rise. [[K7 s. 2311]]'},
    {t:'In a critically ill patient, the necessary initial haemodynamic resuscitation is performed before starting enteral nutrition.', d:true, n:'Absorption and use of nutrients require adequate tissue perfusion. [[K7 s. 2313]]'},
    {t:'In severe malnutrition, one should wait five days after surgery before starting nutrition.', d:false, n:'Severe malnutrition requires urgent support. [[K7 s. 2312]]'}
  ]
};
VERI.sorular['yb03-2'] = {
  no: 2, kok: 'Feeding route and safety of access', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2313–2314]]',
  onermeler: [
    {t:'TPN may be considered when small bowel obstruction prevents the use of enteral solutions.', d:true, n:'The book lists small bowel obstruction among the situations in which enteral solutions cannot be absorbed. [[K7 s. 2313]]'},
    {t:'The tip of a TPN catheter is usually advanced into the right atrium.', d:false, n:'The book specifies that the catheter tip should lie in the lumen of the superior vena cava. [[K7 s. 2314]]'},
    {t:'In delayed gastric emptying, the tip of the feeding tube can be placed in the small bowel.', d:true, n:'Small bowel placement reduces the likelihood of gastric distension and regurgitation. [[K7 s. 2313–2314]]'},
    {t:'Parenteral nutrition by the peripheral route requires a larger fluid volume to achieve a lower osmolarity.', d:true, n:'With a peripheral infusion, the osmolarity of the solution is limited and the fluid volume required increases. [[K7 s. 2314]]'},
    {t:'The position of the feeding tube should be checked only after the first feed is complete.', d:false, n:'The tip position of every tube must be confirmed before feeding is started. [[K7 s. 2314]]'}
  ]
};
VERI.sorular['yb03-3'] = {
  no: 3, kok: 'Metabolic risks during and after surgery', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2316–2318]]',
  onermeler: [
    {t:'Giving 10% dextrose instead of TPN removes the need to monitor blood glucose during long surgical procedures.', d:false, n:'Except in short, minor procedures, blood glucose is monitored regardless of the infusion strategy. [[K7 s. 2318]]'},
    {t:'Hypophosphataemia may contribute to postoperative respiratory failure.', d:true, n:'Phosphate deficiency can be overlooked and may contribute to muscle weakness and respiratory failure after surgery. [[K7 s. 2318]]'},
    {t:'In lipogenesis due to excess glucose, the respiratory quotient can exceed 1.', d:true, n:'Excessive glucose administration can increase carbon dioxide production, and the respiratory quotient can exceed 1 during lipogenesis. [[K7 s. 2316]]'},
    {t:'A sudden reduction in the TPN rate can cause hypoglycaemia.', d:true, n:'A sudden fall in rate or interruption requires frequent blood glucose measurement under general anaesthesia. [[K7 s. 2318]]'},
    {t:'Cholestatic jaundice due to overfeeding can be reversible.', d:true, n:'The book lists overfeeding as one of the causes of reversible cholestatic jaundice. [[K7 s. 2316]]'}
  ]
};

// Aynı açıklamalar şekil yüklenmeden önce de okunabilsin.
const YB03_DALLAR = {
  yakit: [
    {ad:'Fed', yol:['Excess carbohydrate','Glycogen in liver and muscle','Triglyceride once stores are full'], metin:'In adults, once glycogen stores are full at 200–400 g, excess carbohydrate is converted to fatty acids and stored mainly as triglyceride in fat cells. [[K7 s. 2311]]'},
    {ad:'Early starvation', yol:['Fall in blood glucose','Insulin falls, glucagon rises','Glycogenolysis and gluconeogenesis'], metin:'In starvation, glucose production increases mainly in the liver and, to a lesser extent, the kidney. [[K7 s. 2311]] As glycogen stores are depleted within 24 hours, glucose synthesis from amino acids becomes important. [[K7 s. 2311]]'},
    {ad:'Prolonged starvation', yol:['Fatty acids from triglycerides','Ketones from excess acetyl-CoA','Use by brain, kidney and muscle'], metin:'Fats become the main fuel, while glycerol released from triglycerides enters the glycolytic pathway. [[K7 s. 2311]] As starvation continues, the brain, kidney and muscle begin to use ketone bodies effectively. [[K7 s. 2311]]'}
  ],
  zaman: [
    {ad:'Well nourished', yol:['Elective surgery','No oral intake after surgery','Support by the fifth day at the latest'], metin:'In a patient who was well nourished before surgery, start nutritional support before postoperative fasting exceeds five days. [[K7 s. 2312]]'},
    {ad:'Severe malnutrition', yol:['Depleted nutrient stores','Repletion of nutrient stores before surgery','Early support after surgery'], metin:'Malnourished patients benefit from enteral or parenteral support before surgery. [[K7 s. 2309]] Although the optimal amount and timing in acute illness are uncertain, in a patient with severe malnutrition the start of support after surgery should not be delayed. [[K7 s. 2311–2312]]'},
    {ad:'Critical illness', yol:['Ongoing critical illness','Necessary haemodynamic resuscitation','Nutritional support without delay'], metin:'In ongoing critical illness, nutritional support is given without delay. [[K7 s. 2312]] For both the enteral and parenteral routes, the necessary initial haemodynamic resuscitation is performed first. [[K7 s. 2313]]'}
  ],
  yol: [
    {ad:'Functional gut', yol:['Absorption present','Enteral intake tolerated','Enteral nutrition'], metin:'A functioning gut can be used for feeding even in acute pancreatitis. [[K7 s. 2313]] In these patients, outcomes are worse when total parenteral nutrition is chosen instead of the enteral route. [[K7 s. 2313]]'},
    {ad:'EN inadequate', yol:['Enteral intake present','Requirements not met','Supplemental PN may be considered'], metin:'Partial parenteral support may be considered when enteral nutrition alone cannot meet nutritional needs. [[K7 s. 2313]] Evidence supports delaying supplemental nutrition in previously well-nourished patients. [[K7 s. 2313]]'},
    {ad:'No absorption', yol:['Obstruction or short bowel','Unable to benefit from enteral solution','Total parenteral nutrition'], metin:'Small bowel obstruction and short bowel syndrome are examples of the limited indications for TPN, in which enteral solutions cannot be absorbed. [[K7 s. 2313]]'}
  ],
  risk: [
    {ad:'Enteral route', yol:['Gastric distension','Regurgitation','Risk of pulmonary aspiration'], metin:'If the stomach becomes distended during enteral feeding, the risk of regurgitation and aspiration into the lung increases. [[K7 s. 2314]] Feeding through a duodenal or jejunal tube may reduce the likelihood of gastric distension. [[K7 s. 2314]]'},
    {ad:'Venous access', yol:['Central or peripheral line','Catheter-related infection','Bloodstream infection'], metin:'Bloodstream infection associated with both peripheral and central venous lines is a particular concern, especially in critical illness or immunosuppression. [[K7 s. 2314]]'},
    {ad:'Excess glucose', yol:['Glucose exceeding requirements','Lipogenesis and increased CO₂','Respiratory quotient may be > 1'], metin:'Giving excess glucose can increase both energy requirement and carbon dioxide production. [[K7 s. 2316]] During lipogenesis, the respiratory quotient can rise above 1. [[K7 s. 2316]]'}
  ],
  formul: [
    {ad:'Standard product', yol:['Most patients receiving EN or PN','Ready-to-use formula','Shorter preparation time'], metin:'Ready-made products reduce the risk of contamination during preparation compared with patient-specific mixtures. [[K7 s. 2316–2317]] Similar clinical outcomes have been reported at lower cost. [[K7 s. 2317]]'},
    {ad:'Sodium load', yol:['Severe heart failure','Unable to tolerate a sodium load','Individualising the formula'], metin:'Inability to tolerate a sodium load is one of the few reasons to modify the standard TPN formulation. [[K7 s. 2316]]'},
    {ad:'Kidney or liver', yol:['Renal replacement therapy or liver disease','Assess special requirements','Standard product in most patients'], metin:'Most patients receiving renal replacement therapy need no adjustment, although some do. [[K7 s. 2316]] Except for those with previous hepatic encephalopathy, most patients with liver disease can safely receive standard amino acid solution. [[K7 s. 2316]]'}
  ],
  ameliyat: [
    {ad:'Gastric EN', yol:['Feed is delivered into the stomach','Assess gastric contents','Intermittent gastric suction if needed'], metin:'If a nasogastric tube reaches the stomach, the stomach can be emptied by intermittent suction for 5–10 minutes immediately before anaesthesia and surgery. [[K7 s. 2317]] Evidence that giving EN through a correctly placed feeding tube increases the risk of aspiration pneumonitis is limited. [[K7 s. 2317]]'},
    {ad:'Postpyloric EN', yol:['Feed is delivered beyond the pylorus','Perioperative and intraoperative EN','Consider the option to continue'], metin:'In a critically ill patient, stopping the infusion affects feed delivery and may also require changes to intravenous maintenance fluid and insulin infusion rates. [[K7 s. 2317]] The book states that there are data supporting continuation of enteral infusion during surgery as well, particularly if the feed reaches beyond the pylorus. [[K7 s. 2317]]'},
    {ad:'Oral carbohydrate', yol:['Patient without diabetes','Preoperative carbohydrate load','Reduced postoperative insulin resistance'], metin:'In a patient without diabetes, the reported metabolic effects of a carbohydrate load given shortly before surgery are a rise in plasma insulin and reduced postoperative insulin resistance. [[K7 s. 2317]] The book also reports a lower likelihood of haemodynamic instability and postoperative nausea or vomiting. [[K7 s. 2317]]'}
  ],
  glukoz: [
    {ad:'Reduce or stop', yol:['Sudden fall in TPN rate','Possibility of hypoglycaemia','Frequent glucose measurement during anaesthesia'], metin:'Abruptly reducing the TPN rate or stopping the infusion around surgery can cause hypoglycaemia. [[K7 s. 2318]] Under general anaesthesia, blood glucose should be measured frequently in this situation. [[K7 s. 2318]]'},
    {ad:'Continue at the same rate', yol:['TPN continuing','Glucose intolerance with stress','Possibility of severe hyperglycaemia'], metin:'If the infusion continues at the same rate, severe hyperglycaemia may progress to hyperosmolar nonketotic coma, or to ketoacidosis in a patient with diabetes. [[K7 s. 2318]] The neuroendocrine response to surgery often worsens glucose intolerance. [[K7 s. 2318]]'},
    {ad:'Switch to 10% dextrose', yol:['10% dextrose instead of TPN','Duration and extent of the procedure','Blood glucose monitoring'], metin:'Even if 10% dextrose is given instead of TPN, blood glucose should be monitored during surgery, except in short, minor procedures. [[K7 s. 2310]]'}
  ]
};

const YB03_NOKTA = {
  tup: [
    {x:807,y:452,ad:'Stomach',metin:'The risk of feed accumulating in the stomach helps determine where to place the tube tip. [[K7 s. 2313–2314]] In a patient with adequate gastric emptying and low aspiration risk, the tube tip can remain in the stomach. [[K7 s. 2313]]'},
    {x:258,y:635,ad:'Passage through the pylorus',metin:'When a nasoenteral tube passes the pylorus, it delivers feed to the small bowel instead of the stomach. [[K7 s. 2314]] This position reduces the likelihood of gastric distension and regurgitation of contents. [[K7 s. 2314]]'},
    {x:97,y:868,ad:'Tube tip in the duodenum',metin:'Before feeding is started, confirm that the distal tip from which the solution will emerge is at the intended site. [[K7 s. 2314]] Duodenal or jejunal feeding may reduce the likelihood of gastric distension. [[K7 s. 2314]]'}
  ],
  kateter: [
    {x:512,y:205,ad:'TPN catheter',metin:'If possible, the catheter or port is reserved solely for parenteral nutrition solution. [[K7 s. 2314]] The strict asepsis applied when the catheter is inserted is maintained throughout care for as long as the line is used. [[K7 s. 2314]]'},
    {x:512,y:546,ad:'Distal tip of the catheter',metin:'Total parenteral nutrition usually requires a venous catheter whose tip lies in the superior vena cava. [[K7 s. 2314]]'},
    {x:615,y:432,ad:'Superior vena cava',metin:'In contrast to this central placement, giving PN through a peripheral catheter requires a solution of lower osmolarity and a greater fluid volume. [[K7 s. 2314]]'}
  ]
};

const yb03Sekil = (id, baslik, aciklama) => `<div class="viz yb03-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb03_${id}">${(YB03_DALLAR[id] || YB03_NOKTA[id] || []).map(d => '<p><b>' + d.ad + '.</b> ' + d.metin + '</p>').join('')}</div><p class="viz-cap" aria-live="polite">${aciklama}</p></div>`;
const YB03_NAV = [
  ['yakit','Fuels'], ['zaman','Time and energy'], ['yol','Choice of route'], ['erisim','Tube and catheter'], ['risk','Complications'], ['formul','Choice of formula'], ['cerrahi','Transition to surgery'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
SAYFALAR['dersler/yogun/03'] = {
  grup:'dersler', eyebrow:'Intensive care · Chapter 3', baslik:'Perioperative and intensive care nutrition',
  lede:'Would you continue nutrition in an intensive care patient going to theatre? Justify your answer with the patient\'s nutritional state, gut function, tube position and the risks you expect when the infusion changes.',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${YB03_NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb03-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb03-yakit"><h2>Which fuel is used in the transition from feeding to starvation?</h2>
<p class="intro">To maintain body mass, structure and function, water, energy-providing substrates and specific nutrients are needed. [[K7 s. 2310]]</p>
${yb03Sekil('yakit','Follow the source of fuel','As starvation continues, fats become the main energy source. [[K7 s. 2311]]')}
<p>Ions and compounds that the body cannot synthesise from other nutrients are called <b>essential</b>. [[K7 s. 2310]] This small group, required for the synthesis of thousands of compounds, includes 8–10 amino acids, 2 fatty acids, 13 vitamins and about 16 minerals. [[K7 s. 2310–2311]]</p>
<ul><li><b>Energy and structure.</b> Breakdown of carbohydrate, fat and protein, taken in with food or supplied from body stores, provides ATP for cell functions. [[K7 s. 2311]] Normally carbohydrates and fats meet most of the energy requirement, while dietary proteins provide amino acids for protein synthesis. [[K7 s. 2311]]</li>
<li><b>While stores fill.</b> Because metabolic pathways intersect, amino acids in excess of requirements can be used for energy or converted to carbohydrate and fatty acid precursors. [[K7 s. 2311]]</li>
<li><b>While stores empty.</b> Glucose use continues in nervous tissue, renal medulla and erythrocytes, while lipolysis increases and the protein of vital tissues is spared. [[K7 s. 2311]] Fatty acids are broken down to acetyl-CoA, and some may contribute to gluconeogenesis. [[K7 s. 2311]]</li></ul>
<p>Study the details of this change in fuel in the lessons <a href="#/dersler/fizyoloji/77">Metabolism</a> and <a href="#/dersler/fizyoloji/78">Starvation</a>.</p></section>

<section class="wrap blk ders-sec" id="yb03-zaman"><h2>Who can wait, and who needs immediate support?</h2>
<p class="intro">Severe malnutrition impairs the function of many organs and increases the risk of morbidity and mortality around surgery. [[K7 s. 2310]]</p>
${yb03Sekil('zaman','Select the timing by baseline state','Timing differs between a previously well-nourished patient and a critically ill patient. [[K7 s. 2312]]')}
<p>The book states that in an elective surgical patient who is in good general condition and was previously well nourished, postoperative starvation of up to a week may not cause a marked worsening of outcome. [[K7 s. 2309]] This observation applies to patients who can tolerate a week of fasting, and during this time fluid and electrolyte requirements must be met. [[K7 s. 2309]]</p>
<p>The benefit of early support may depend on the degree of preoperative malnutrition, the number of nutrient deficiencies, and the severity of the illness, injury or surgery. [[K7 s. 2311]] Exactly when to start nutritional support after acute illness, and how much to give, is not yet settled. [[K7 s. 2311]] Malnourished patients, including those with COVID-19-related sarcopenia, probably benefit from correction of deficits before and after surgery. [[K7 s. 2311–2312]]</p>
<h3>How does nutritional support contribute to recovery?</h3>
<ul><li><b>Wound and infection.</b> Wound healing requires energy, protein, lipid, electrolytes, trace elements and vitamins. [[K7 s. 2312]] Deficiency of any of them may delay healing and predispose to infection. [[K7 s. 2312]]</li>
<li><b>Muscle and breathing.</b> Nutrient deficiency may delay recovery of muscle function, yet muscle strength is needed to cope with the increased work of breathing and for early mobilisation. [[K7 s. 2312]]</li>
<li><b>Critical illness.</b> Correcting deficits may support immune function and wound healing and may reduce morbidity and mortality. [[K7 s. 2310]]</li></ul>
<p><a href="#/dersler/klinik/24a">Enhanced recovery protocols</a> include early enteral intake even after gastrointestinal surgery, and prolonged postoperative starvation is now uncommon. [[K7 s. 2312]] These protocols may include a carbohydrate drink the evening before surgery and shortly before it. [[K7 s. 2312]]</p>
<h3>Daily energy target</h3><p>When setting the target, ask two questions together. Which body weight are you using to estimate the patient's daily energy requirement? Could illness or injury have raised energy expenditure above the basal level? [[K7 s. 2312]]</p>
<div class="yb03-kartlar"><div class="card"><h4>Measurement or estimate</h4><p>Resting metabolic rate can be measured by indirect calorimetry, but metabolic cart readings are often inaccurate. [[K7 s. 2312]] Standard methods such as the Harris–Benedict equation are used to estimate daily energy expenditure. [[K7 s. 2312]]</p></div>
<div class="card"><h4>Practical calculation</h4><p>The approximate daily target is 25–30 kcal/kg, and ideal or adjusted body weight is generally used in the calculation. [[K7 s. 2312]] In an obese patient, ideal body weight is estimated to avoid overfeeding, whereas in burns the requirement may be far above basal. [[K7 s. 2312]]</p></div></div></section>

<section class="wrap blk ders-sec" id="yb03-yol"><h2>Enteral, supplemental parenteral or total parenteral?</h2>
<p class="intro">In critically ill patients, complete any necessary initial haemodynamic resuscitation. Then use the enteral route preferentially if the gut can absorb and tolerate feed. [[K7 s. 2313]]</p>
${yb03Sekil('yol','Choose the route by the state of the gut','If enteral nutrition is unsuitable, not tolerated or inadequate, the parenteral route is considered. [[K7 s. 2313]]')}
<p>Absorption, tissue distribution and metabolism of nutrients require blood flow, oxygen delivery and removal of carbon dioxide. [[K7 s. 2313]] Giving nutrients directly into a vein does not remove these tissue requirements either. [[K7 s. 2313]] In a critically ill patient, the priority of resuscitation therefore applies to both enteral (EN) and parenteral nutrition (PN). [[K7 s. 2313]]</p>
<p>The possibility of total parenteral nutrition (TPN) in a patient without a functional gut led in the past to its expanded use. [[K7 s. 2312]] For example, in the 1970s it was thought that resting the gut and pancreas in pancreatitis would promote weight gain and relieve pain. [[K7 s. 2312–2313]] Clinical results favour EN in a functional gut. [[K7 s. 2313]]</p>
<h3>Why is the timing of supplemental PN controversial?</h3>
<p>Early supplemental PN, supported by some European guidelines in the previously well nourished, gave worse outcomes in a large randomised trial. [[K7 s. 2313]] Small randomised trials, on the other hand, have reported findings in the opposite direction. [[K7 s. 2313]]</p>
<p>The patient groups, the parenteral formula used, the time of starting and the treatment of the control group may explain this difference. [[K7 s. 2313]] When interpreting the trial results, consider which patients received early PN, how the comparison group was fed and the composition of the formulation used. [[K7 s. 2313]] Research is needed on which patient will benefit from which formula and at what time. [[K7 s. 2313]] As EN has become widespread, many centres give responsibility for TPN, which they now use less often, to a nutrition support team. [[K7 s. 2313]]</p></section>

<section class="wrap blk ders-sec" id="yb03-erisim"><h2>Where should the feed reach?</h2>
<p class="intro">In the enteral route, gastric emptying and aspiration risk determine the target, while in TPN the catheter tip is usually in the superior vena cava. [[K7 s. 2313–2314]]</p>
${yb03Sekil('tup','Follow the enteral tube from the stomach beyond the pylorus','With placement beyond the pylorus, feed is delivered into the small bowel. [[K7 s. 2314]]')}
<ul><li><b>Stomach.</b> In a critically ill patient, EN mostly requires a tube. [[K7 s. 2313]] If gastric emptying is adequate and aspiration risk is low, the tube can be placed in the stomach. [[K7 s. 2313]]</li>
<li><b>Small bowel.</b> If gastric emptying is delayed or aspiration risk is high, the small bowel is preferred. [[K7 s. 2313–2314]] A nasoenteral tube can be advanced beyond the pylorus, or the jejunum can be entered directly by the percutaneous route during abdominal surgery. [[K7 s. 2314]]</li>
<li><b>Long-term access.</b> In a patient who cannot eat by mouth and needs EN for a long time, a percutaneous endoscopic gastrostomy (PEG) is often placed. [[K7 s. 2314]] The tip of the feeding tube can also be extended distal to the pylorus by this route. [[K7 s. 2314]]</li></ul>
<div class="note"><b>Before the first feed.</b> Confirm that the tip of every feeding tube is in the correct place. [[K7 s. 2314]] If it is misplaced, the solution may be delivered into the tracheobronchial tree or the abdominal cavity. [[K7 s. 2314]]</div>
${yb03Sekil('kateter','Find the tip of the TPN catheter','TPN usually requires a central venous catheter with its tip in the superior vena cava. [[K7 s. 2314]]')}
<p>Where possible, a separate catheter or port is set aside for TPN infusion, and strict asepsis is applied both at insertion and during care. [[K7 s. 2314]] PN can also be given through a peripheral venous catheter, but more fluid is needed to reduce osmolarity and the risk of phlebitis increases. [[K7 s. 2314]]</p></section>

<section class="wrap blk ders-sec" id="yb03-risk"><h2>Identify the source of the complication</h2>
<p class="intro">In EN, gastrointestinal tolerance is important; in TPN, complications may arise from venous access or from the metabolic effects of nutrients. [[K7 s. 2314]]</p>
${yb03Sekil('risk','Follow the route by which the problem develops','Gastric distension may increase the risk of aspiration. [[K7 s. 2314]]')}
<p>Diarrhoea, which is common during EN, may be due to a hyperosmolar solution or lactose intolerance. [[K7 s. 2314]] When distension and regurgitation develop, it matters whether feed was given into the stomach or beyond the pylorus. [[K7 s. 2314]]</p>
<h3>Which complications should you look for during TPN?</h3>
<div class="yb03-kartlar"><div class="card"><h4>Catheter and vessel</h4><ul><li>Pneumothorax, haemothorax, chylothorax and hydrothorax. [[K7 s. 2314–2315]]</li><li>Air embolism and cardiac tamponade. [[K7 s. 2315]]</li><li>Central vein thrombosis and bloodstream infection. [[K7 s. 2315]]</li></ul></div>
<div class="card"><h4>Substrate load and organ function</h4><ul><li>Azotaemia, liver dysfunction and cholestasis. [[K7 s. 2315]]</li><li>Hyperglycaemia, hyperosmolar coma or diabetic ketoacidosis, hypoglycaemia when the infusion is stopped. [[K7 s. 2315]]</li><li>Excess CO₂ production, hyperlipidaemia, pancreatitis and fat embolism syndrome. [[K7 s. 2315]]</li></ul></div>
<div class="card"><h4>Electrolyte and acid–base balance</h4><ul><li>Hypernatraemia, hyperkalaemia or hypokalaemia. [[K7 s. 2315]]</li><li>Hypocalcaemia and hypophosphataemia. [[K7 s. 2315]]</li><li>Metabolic acidosis or alkalosis. [[K7 s. 2315]]</li></ul></div>
<div class="card"><h4>Deficient or excess nutrients</h4><ul><li>Anaemia associated with iron deficiency. [[K7 s. 2315]]</li><li>Vitamin D, K or B₁₂ deficiency and essential fatty acid deficiency. [[K7 s. 2315]]</li><li>Hypervitaminosis A or D. [[K7 s. 2315]]</li></ul></div></div>
<p>Overfeeding can cause reversible cholestatic jaundice. [[K7 s. 2316]] Mild rises in transaminases and alkaline phosphatase may reflect fatty change in the liver due to excess nutrients. [[K7 s. 2316]]</p>
<p>Review the regulation of electrolytes and pH in the lessons <a href="#/dersler/fizyoloji/69">Water and electrolyte balance</a> and <a href="#/dersler/fizyoloji/70">Acid–base physiology</a>.</p></section>

<section class="wrap blk ders-sec" id="yb03-formul"><h2>When is a standard formula enough?</h2>
<p class="intro">In most patients receiving EN or PN, a ready-to-use standard formula can be used safely. [[K7 s. 2316]]</p>
<table class="tbl"><thead><tr><th>Patient</th><th>Formula decision</th></tr></thead><tbody><tr><td>Most patients receiving EN or PN</td><td>Ready-to-use standard product; lower risk of contamination during preparation. [[K7 s. 2316–2317]]</td></tr><tr><td>Severe heart failure</td><td>If a sodium load is not tolerated, the composition is individualised. [[K7 s. 2316]]</td></tr><tr><td>Renal replacement therapy, liver disease</td><td>Adjustment is usually unnecessary; a history of hepatic encephalopathy is the exception. [[K7 s. 2316]]</td></tr></tbody></table>
${yb03Sekil('formul','Assess the formula according to the patient\'s characteristics','There is little evidence to support individualising the TPN formulation for every patient. [[K7 s. 2316]]')}
${yb03Sekil('formul_resim','Three-chamber parenteral nutrition bag','Glucose, amino acid and lipid chambers; the ready-to-use form shortens preparation. [[K7 s. 2316–2317]]')}
<p>In the past, it was common to prepare the TPN mixture separately for each patient. [[K7 s. 2316]] Among the questions that determine the choice are whether the patient can tolerate a sodium load and whether the liver disease is accompanied by encephalopathy. [[K7 s. 2316]]</p>
<h3>Nutrients that affect the immune response</h3>
<p>Surgery and anaesthesia trigger inflammation, and the concentrations of neurohormones, cytokines and other mediators change around the wound and in plasma. [[K7 s. 2316]] Studies have examined whether specific nutrients can lessen the adverse effects of these responses. [[K7 s. 2316]]</p>
<ul><li><b>Enteral supplement.</b> Clinical studies and a meta-analysis suggest that adding arginine and fish oil to EN in high-risk surgical patients may reduce the risk of infection and shorten hospital stay. [[K7 s. 2316]]</li>
<li><b>Choice of parenteral lipid.</b> The perioperative PN guidelines cited by the book also support the addition of n-3 fatty acids. [[K7 s. 2316]] There are some data supporting long-chain n-3 polyunsaturated, olive oil-derived long-chain monounsaturated, or medium-chain fatty acids. [[K7 s. 2316]]</li>
<li><b>Comparison.</b> These options may be preferred to soybean-derived solutions rich in long-chain n-6 polyunsaturated fatty acids. [[K7 s. 2316]] The book states that these products are widely used outside the USA and that, at the time of writing, they were not approved for use in the USA. [[K7 s. 2316]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb03-cerrahi"><h2>Going to surgery with a nutrition infusion</h2>
<p class="intro">In a patient going to surgery, assess the EN decision together with tube position, and the TPN decision together with blood glucose monitoring. [[K7 s. 2317–2318]]</p>
${yb03Sekil('glukoz','How does the TPN strategy affect the risk of hypo- or hyperglycaemia?','With every TPN strategy, blood glucose is monitored except in short, minor procedures. [[K7 s. 2318]]')}
<h3>Enteral infusion and oral intake</h3>
${yb03Sekil('ameliyat','Select the feeding route used as the patient goes to theatre','The decision about perioperative feeding depends on whether feed is delivered into the stomach or beyond the pylorus. [[K7 s. 2317]]')}
${yb03Sekil('ameliyat_resim','Enteral tube and feeding pump in the operating theatre','Enteral infusion can be continued through a correctly placed post-pyloric tube. [[K7 s. 2317]]')}
<p>The habit of fasting from the night before elective surgery dates from before aspiration pneumonitis was described. [[K7 s. 2317]] The fasting time applied for solid food has shortened over time, particularly in infants and young children. [[K7 s. 2317]]</p>
<ul><li><b>Tube feeding.</b> In a critically ill patient, stopping EN may require risky adjustments of insulin infusion and intravenous maintenance fluid rates. [[K7 s. 2309–2310]] There is little evidence that EN given through a correctly positioned gastrointestinal tube increases the risk of aspiration pneumonitis. [[K7 s. 2317]]</li>
<li><b>Gastric contents.</b> Immediately before anaesthesia, the stomach can be emptied by intermittent suction through a nasogastric tube for 5–10 minutes. [[K7 s. 2317]] The evidence and guidelines reviewed by the book support continuing EN around and during surgery, particularly when it is given distal to the pylorus. [[K7 s. 2317]]</li>
<li><b>Clear fluids.</b> The authors consider clear fluids separately from solid food. [[K7 s. 2317]] According to the book, free intake of clear fluids until surgery does not appear to change the risk of an adverse outcome due to aspiration pneumonitis. [[K7 s. 2317]]</li>
<li><b>Carbohydrate load.</b> In patients without diabetes, carbohydrate given shortly before surgery raises plasma insulin and reduces postoperative insulin resistance. [[K7 s. 2317]] The likelihood of haemodynamic instability and postoperative nausea or vomiting is also reduced. [[K7 s. 2317]] The authors note that this approach is underused in practice. [[K7 s. 2317]]</li></ul>
<div class="card"><h3>Case card · A patient receiving TPN goes to surgery</h3><p><b>Which disturbance may be overlooked?</b> Metabolic disturbances are common in surgical patients receiving TPN and are corrected before surgery if possible. [[K7 s. 2317–2318]] Hypophosphataemia in particular may go unnoticed and may contribute to postoperative muscle weakness and respiratory failure. [[K7 s. 2318]]</p><p><b>What does the infusion decision change?</b> Stopping TPN abruptly carries a risk of hypoglycaemia, whereas continuing it at the same rate carries a risk of severe hyperglycaemia under surgical stress. [[K7 s. 2318]]</p></div></section>

<section class="wrap blk ders-sec" id="yb03-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="yb03-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb03-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb03-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb03-p2"><h2>Part II · SOE 4 · Intensive care and resuscitation</h2>
<div class="card soe-soru"><span class="tag clin">Opening question</span><p>You are planning nutritional support for an intensive care patient with acute pancreatitis. How would you proceed with initial resuscitation, choice of route and safe use of the tube? How would you revise your plan if the patient goes to surgery? [[K7 s. 2313–2314]] [[K7 s. 2317–2318]]</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I complete the necessary initial haemodynamic resuscitation, since absorption and metabolism of nutrients require adequate tissue blood flow. [[K7 s. 2313]]</li>
<li>I assess the patient for pre-existing malnutrition and ongoing critical illness and use ideal or adjusted body weight to estimate daily energy requirements. [[K7 s. 2312]]</li>
<li>In pancreatitis, I choose EN if the gut is functional, and consider supplemental PN if the requirement cannot be met. [[K7 s. 2313]]</li>
<li>If the stomach empties well and aspiration risk is low, I can use a gastric tube. [[K7 s. 2313]] If emptying is delayed or aspiration risk is high, I prefer small bowel placement. [[K7 s. 2313–2314]] I confirm the tip position before feeding. [[K7 s. 2314]]</li>
<li>When the patient goes to theatre, I consider continuing EN, particularly postpyloric feeding, as stopping it may require changes to insulin and maintenance fluid infusion rates. [[K7 s. 2317]]</li>
<li>If TPN is needed, I check for metabolic disturbances, including abnormal phosphate levels, before surgery and monitor blood glucose except in short, minor procedures. [[K7 s. 2317–2318]]</li></ol>
<div class="note"><b>Draw/Explain.</b> After resuscitation, draw the branches EN, supplemental PN and TPN according to enteral absorption and adequacy. [[K7 s. 2313]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> Why does peripheral PN need more fluid? [[K7 s. 2314]] Which metabolic process does a respiratory quotient above 1 suggest? [[K7 s. 2316]] In which direction do you expect glucose to change when TPN is stopped? [[K7 s. 2318]]</div></section>
<section class="wrap blk ders-sec" id="yb03-ozet"><h2>Summary</h2><ul class="ozet">
<li>In the previously well nourished, support is started before postoperative starvation exceeds five days; in severe malnutrition and ongoing critical illness, it is started without delay. [[K7 s. 2312]]</li>
<li>In a critically ill patient, after the necessary initial resuscitation, the enteral route has priority if the gut is functional. [[K7 s. 2313]]</li>
<li>When aspiration risk is high, postpyloric placement is preferred, and the tube position is confirmed before the first feed. [[K7 s. 2313–2314]]</li>
<li>If possible, the TPN line is reserved for feeding and asepsis is observed in catheter care. [[K7 s. 2314]]</li>
<li>In a surgical patient receiving TPN, phosphate deficiency may affect respiratory muscle function, and blood glucose monitoring should inform decisions about the infusion. [[K7 s. 2318]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="03"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/yogun/02c">← Alkalosis, diagnosis of acid–base disorders and blood gas measurement</a><a href="#/dersler/yogun/04a">Next: Respiratory failure, pulmonary oedema, drowning and smoke inhalation →</a></nav></section>`
};
