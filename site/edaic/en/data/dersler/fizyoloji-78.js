/* Fizyoloji Bölüm 78 · Açlık (K1 İngilizce baskı s. 384–386).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz78-1'] = {
  no: 1, kok: 'Regarding the biochemical changes during the first days of starvation:', kagit: 'Paper A · physiology, Chapter 78', kaynak: '[[K1 s. 384]]',
  onermeler: [
    { t: 'In the first 24–48 h, the fall in plasma glucose increases insulin and decreases glucagon.', d: false, n: 'False. As glucose falls, insulin decreases and glucagon increases; this balance governs all the metabolic changes of starvation. [[K1 s. 384]]' },
    { t: 'The liver glycogen store is exhausted in about 48 h.', d: true, n: 'True. Glucagon-stimulated glycogenolysis supplies glucose for the first two days, after which the store runs out. [[K1 s. 384]]' },
    { t: 'In early starvation, most of the energy comes from β-oxidation of fatty acids.', d: true, n: 'True. Low insulin promotes β-oxidation; acetyl-CoA accumulating in the mitochondria is converted to ketone bodies. [[K1 s. 384]]' },
    { t: 'The substrates of gluconeogenesis are glycerol, lactate and amino acids.', d: true, n: 'True. Gluconeogenesis increases over the following few days; glycerol remains the main substrate. [[K1 s. 384]]' },
    { t: 'Lipolysis is stimulated by high insulin and low glucagon.', d: false, n: 'False. Lipolysis is stimulated by high glucagon and low insulin; free fatty acids and glycerol are released from triglyceride. [[K1 s. 384]]' },
  ],
};
VERI.sorular['fiz78-2'] = {
  no: 2, kok: 'Regarding prolonged starvation and refeeding syndrome:', kagit: 'Paper A · physiology, Chapter 78', kaynak: '[[K1 s. 384–385]]',
  onermeler: [
    { t: 'In starvation lasting weeks, the plasma ketone concentration can rise as high as 7 mmol/L.', d: true, n: 'True. As tissues adapt to ketones, gluconeogenesis slowly decreases and the basal metabolic rate falls. [[K1 s. 384]]' },
    { t: 'The triglyceride store of a 70-kg man is sufficient for about 10–15 days of starvation.', d: false, n: 'False. A typical 70-kg man has enough stored triglyceride for about 40–60 days of starvation. [[K1 s. 384–385]]' },
    { t: 'The usual cause of death in starvation is pneumonia, which develops after half of the muscle mass has been broken down.', d: true, n: 'True. The respiratory muscles are too weak to clear secretions. [[K1 s. 385]]' },
    { t: 'Hyperphosphataemia and hyperkalaemia are seen in refeeding syndrome.', d: false, n: 'False. Because insulin increases cellular uptake, hypophosphataemia, hypokalaemia and hypomagnesaemia develop; extracellular fluid volume increases. [[K1 s. 385]]' },
    { t: 'Patients who have gone without food for 5 days or longer are at risk of refeeding syndrome.', d: true, n: 'True. This is why it may be encountered in emergency surgery and intensive care patients. [[K1 s. 385]]' },
  ],
};
VERI.sorular['fiz78-3'] = {
  no: 3, kok: 'Regarding anorexia nervosa and anaesthesia:', kagit: 'Paper A · physiology, Chapter 78', kaynak: '[[K1 s. 385–386]]',
  onermeler: [
    { t: 'Purging by vomiting causes metabolic acidosis and the respiratory centre compensates with tachypnoea.', d: false, n: 'False. Purging causes metabolic alkalosis; the respiratory centre partly compensates with bradypnoea. [[K1 s. 385]]' },
    { t: 'Because of reduced sympathetic outflow, patients are typically hypotensive and bradycardic.', d: true, n: 'True. Myocardial contractility may be impaired; excess fluid may lead to overt heart failure. [[K1 s. 385]]' },
    { t: 'The risk of aspiration is low because gastric emptying is accelerated.', d: false, n: 'False. Gastric emptying time is prolonged; every patient is considered to have a "full stomach" and rapid sequence induction is required. [[K1 s. 385]]' },
    { t: 'A lower plasma protein concentration increases the unbound (free) fraction of a drug.', d: true, n: 'True. Doses are adjusted for this and for the patient\'s weight; clearance may also be reduced because of a low basal metabolic rate and impaired renal function. [[K1 s. 386]]' },
    { t: 'Hypokalaemia and hypocalcaemia may prolong the duration of neuromuscular block.', d: true, n: 'True. Electrolyte disturbances (especially K⁺, Mg²⁺, Ca²⁺, Cl⁻) may be seen in those who misuse diuretics and laxatives. [[K1 s. 385–386]]' },
  ],
};

const D78_NAV = [
  ['d78-tanim', 'Definition and hormones'], ['d78-evre', 'Biochemical phases'], ['d78-sure', 'Stores, behaviour, death'],
  ['d78-eras', 'Enhanced recovery'], ['d78-yeniden', 'Refeeding syndrome'], ['d78-anoreksi', 'Anorexia nervosa'],
  ['d78-p1', 'Part I'], ['d78-p2', 'Part II'], ['d78-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/78'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 8 · Chapter 78', baslik: 'Starvation',
  lede: 'In starvation the body lives on its internal stores and its priority is to maintain plasma glucose. The whole process is governed by falling insulin and rising glucagon; refeeding carries its own dangers. [[K1 s. 384–385]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D78_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d78-tanim">
  <h2>What is starvation and what governs it?</h2>
  <p class="intro">Starvation is the inability to take in or absorb enough calories to maintain normal body function; it produces behavioural, physical and metabolic changes. [[K1 s. 384]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The insulin–glucagon balance and the tissues</h3></div>
    <div data-viz="f78_hormon"></div>
    <p class="viz-cap" aria-live="polite"><b>Fed.</b> Insulin high, glucagon low: glucose enters cells and the stores are maintained. Select the starvation state. [[K1 s. 384]]</p>
    <p class="viz-foot">Schematic; hormone levels are shown qualitatively.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The body lives partly or wholly on its internal stores. As starvation progresses, insulin falls to a very low level and glucagon rises; all the major metabolic changes arise from this shift. The priority is plasma glucose, because the brain and red blood cells depend on glucose for their metabolism. [[K1 s. 384]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d78-evre">
  <h2>Biochemical changes: from hours to weeks</h2>
  <p class="intro">The fuel source changes in sequence: first glycogen, then fat and gluconeogenesis, and finally adaptation to ketone bodies. [[K1 s. 384]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The three phases of starvation</h3></div>
    <div data-viz="f78_evre"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · First 24–48 h.</b> Glucagon stimulates glycogenolysis in the liver; the store is exhausted in 48 h. Press the Next button. [[K1 s. 384]]</p>
    <p class="viz-foot">Schematic flow; arrow thicknesses are qualitative. The first two steps show different aspects of the same 24–48 h phase. The textbook gives a cerebral glucose requirement of 100–120 g/day. Read this figure alongside the Atlas note below.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>First 24–48 h:</b> high glucagon and low insulin stimulate lipolysis; free fatty acids and glycerol are released from triglyceride. Low insulin promotes β-oxidation, and in the early phase most of the energy comes from this. Acetyl-CoA accumulating in the mitochondria is converted to ketone bodies. [[K1 s. 384]]</p>
    <p><b>Following days:</b> gluconeogenesis increases (substrates are glycerol, lactate, amino acids); very low insulin increases ketone production. <b>Following weeks:</b> as tissues become accustomed to using ketones, gluconeogenesis slowly decreases, plasma ketones rise as high as 7 mmol/L and the basal metabolic rate (BMR) falls. [[K1 s. 384]]</p>
    <p>The brain still requires 100–120 g of glucose per day, and only gluconeogenesis can meet this. Glycerol remains the main substrate, but the contribution of amino acids increases: high glucagon stimulates amino acid release from skeletal muscle. [[K1 s. 384]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> In prolonged starvation the brain obtains most of its energy (about two thirds) from ketone bodies, and its glucose requirement falls to about 40 g per day. The 100–120 g in the book is the requirement of a fed or briefly fasted brain.</div>
</section>

<section class="wrap blk ders-sec" id="d78-sure">
  <h2>How long do the stores last, and what happens in the end?</h2>
  <p class="intro">A typical 70-kg man has enough stored triglyceride for about 40–60 days of starvation. After that, muscle protein is used for energy. [[K1 s. 384–385]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Fuel stores day by day</h3></div>
    <div data-viz="f78_sure"></div>
    <p class="viz-cap" aria-live="polite"><b>Day 1.</b> Liver glycogen is falling, the fat store is full, ketones are low. Advance the day. [[K1 s. 384]]</p>
    <p class="viz-foot">The curves are schematic; they are not an individual survival estimate. The dashed ketone curve is a qualitative trend only and cannot be read from the percentage axis. Fat running out on day 50 and the shape of the muscle curve are modelling choices. From the book: glycogen 48 h, ketones at most 7 mmol/L, fat 40–60 days in a 70-kg man, pneumonia once half of the muscle has broken down.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The total fat store varies from person to person. When the triglyceride is gone, amino acids in skeletal muscle are released for gluconeogenesis. Once half of the muscle mass has broken down, the remaining respiratory muscles cannot clear secretions and <b>pneumonia</b> develops: this is the usual mode of death in starvation. [[K1 s. 385]]</p>
    <p><b>Behaviour:</b> at first energy is conserved by a reduction in unnecessary movement; in severe starvation all movement stops except what is life-saving. <b>Physiology:</b> in severe starvation sympathetic activity falls; control of body temperature and blood pressure becomes difficult. [[K1 s. 384]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d78-eras">
  <h2>Clinical importance: enhanced recovery</h2>
  <p class="intro">Prolonged preoperative fasting exacerbates the metabolic disturbances caused by surgery; carbohydrate loading alleviates this. [[K1 s. 385]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Traditional fasting or a carbohydrate drink?</h3></div>
    <div data-viz="f78_eras"></div>
    <p class="viz-cap" aria-live="polite"><b>Traditional.</b> Fasting for at least 6 h, and often much longer, compounds the insulin resistance and protein breakdown caused by surgery. Select the other approach. [[K1 s. 385]]</p>
    <p class="viz-foot">Schematic, qualitative comparison; bar lengths are not risk percentages. The textbook does not specify how carbohydrate loading affects hyperglycaemia. The fasting times shown are those described in the textbook and are not individual fasting instructions.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Traditionally, patients fast for at least 6 h to reduce the risk of aspiration pneumonia at induction. The metabolic consequences of major surgery (Chapter 79) are insulin resistance, hyperglycaemia and protein catabolism, all of which worsen the outcome. [[K1 s. 385]]</p>
    <p>The <b>enhanced recovery programme</b> is a structured, protocol-based care bundle for perioperative management in major surgery (with elements such as neuraxial block and early mobilisation); it reduces hospital stay and complications. As part of the bundle, <b>preoperative carbohydrate loading</b> allows patients to have a carbohydrate drink up to 2 h before surgery: insulin resistance and muscle loss are reduced, and the risk of aspiration is not increased. The protein-sparing effect of glucose is thought to result from insulin preventing protein breakdown. [[K1 s. 385]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d78-yeniden">
  <h2>Refeeding syndrome</h2>
  <p class="intro">When feeding is restarted in a starved or severely malnourished patient, a severe metabolic disturbance may develop. [[K1 s. 385]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>What does the insulin surge pull into the cell?</h3></div>
    <div data-viz="f78_yeniden"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · In starvation.</b> Insulin is very low. Press the Next button to start feeding. [[K1 s. 385]]</p>
    <p class="viz-foot">Schematic cell; ion arrows are qualitative, and the book does not give the magnitude of the falls.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>It was first reported in survivors of Japanese concentration camps in the Second World War. Patients who have gone without food for <b>5 days or longer</b> are at risk, so the syndrome may occur in emergency surgical patients and those in intensive care. It usually begins within a few days of restarting feeding: <b>hypophosphataemia, hypokalaemia, hypomagnesaemia</b> and an increase in extracellular fluid. [[K1 s. 385]]</p>
    <p>When glucose rises with feeding, pancreatic β cells release a large amount of insulin; cells take up glucose, Mg²⁺, phosphate and K⁺, and plasma levels fall rapidly. Excessive Na⁺ and water retention of unknown mechanism may precipitate left ventricular failure. Carbohydrate raises the respiratory quotient (RQ): a respiratory system already weakened by muscle breakdown must increase alveolar ventilation (V̇A) to eliminate the extra CO₂ produced. <b>Treatment:</b> start feeding slowly and correct electrolytes aggressively. [[K1 s. 385]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d78-anoreksi">
  <h2>Clinical importance: anorexia nervosa</h2>
  <p class="intro">Anorexia nervosa is a psychiatric disorder in which strict, psychologically driven weight loss is achieved by dietary restriction, excessive exercise and purging (self-induced vomiting, laxatives); it has anaesthetic consequences in every system. [[K1 s. 385]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Anaesthetic risks system by system</h3></div>
    <div data-viz="f78_anoreksi"></div>
    <p class="viz-cap" aria-live="polite"><b>Respiratory.</b> Purging may cause metabolic alkalosis; the respiratory centre partly compensates with bradypnoea. Touch another system. [[K1 s. 385]]</p>
    <p class="viz-foot">Schematic body map.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The two most important practical points: because gastric emptying is prolonged, every patient is considered to have a <b>full stomach</b> and rapid sequence induction is required; refeeding syndrome occurs in almost every patient. [[K1 s. 385]]</p>
    <p><b>Cardiovascular:</b> hypotension and bradycardia because sympathetic outflow is reduced; ECG changes due to electrolyte disturbance, frequent perioperative arrhythmias, impaired contractility; excess fluid may cause overt heart failure. <b>Gastrointestinal:</b> recurrent vomiting causes salivary gland hyperplasia, dental caries, oesophageal stricture and Mallory–Weiss tears. <b>Renal:</b> disturbances of K⁺, Mg²⁺, Ca²⁺ and Cl⁻, especially in those who misuse diuretics and laxatives; glomerular filtration is often impaired. [[K1 s. 385–386]]</p>
    <p><b>Temperature:</b> little subcutaneous fat and inadequate shivering predispose to hypothermia; in addition to routine warming, the theatre temperature may be raised. <b>Positioning:</b> because there is no fat pad, there is a predisposition to peripheral nerve injury; careful positioning and padding are needed. <b>Drugs:</b> plasma protein is low and the free fraction is high; the dose is adjusted for this and for weight. A low BMR and impaired renal function may reduce clearance; hypokalaemia and hypocalcaemia may prolong neuromuscular block. [[K1 s. 386]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d78-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics asked in MTFs: the insulin–glucagon shift, glycogen running out in 48 h, β-oxidation and ketone production, the substrates of gluconeogenesis, ketones of 7 mmol/L, a fat store of 40–60 days, death from pneumonia, carbohydrate loading, the electrolytes of refeeding syndrome and the 5-day threshold, and the anaesthetic problems of anorexia. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz78-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz78-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz78-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d78-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the metabolic changes that occur in starvation. Enteral feeding is to be started after an emergency laparotomy in a patient who has been unable to eat by mouth for a week: what do you look out for?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> Inability to take in or absorb enough calories to maintain normal function; living on internal stores. [[K1 s. 384]]</li>
    <li><b>Hormones.</b> Insulin very low, glucagon high; the priority is glucose (brain, red blood cells). [[K1 s. 384]]</li>
    <li><b>First 24–48 h.</b> Glycogenolysis (store exhausted in 48 h), lipolysis, β-oxidation (most of the energy), acetyl-CoA → ketones. [[K1 s. 384]]</li>
    <li><b>Days and weeks.</b> Gluconeogenesis (glycerol, lactate, amino acids) increases, then decreases with adaptation to ketones; ketones up to 7 mmol/L, BMR falls; the brain uses 100–120 g/day of glucose (book; it decreases in prolonged starvation, Atlas note). [[K1 s. 384]]</li>
    <li><b>End.</b> Fat 40–60 days; then muscle breakdown; pneumonia when half of the muscle mass is lost. [[K1 s. 384–385]]</li>
    <li><b>Case.</b> ≥5 days of starvation: risk of refeeding syndrome. Insulin surge → phosphate, K⁺, Mg²⁺ fall; Na⁺ and water retention → left ventricular failure; RQ rise → V̇A must increase. [[K1 s. 385]]</li>
    <li><b>Treatment.</b> Start feeding slowly, correct electrolytes aggressively. [[K1 s. 385]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends beginning the answer with a diagram [[S6 s. 11]]. Draw a horizontal time axis (hours → days → weeks); on it put the curves of glycogen (zero at 48 h), gluconeogenesis (rising then falling), ketones (rising to 7 mmol/L) and the fat store (running out at 40–60 days). Below it write insulin ↓ / glucagon ↑. [[K1 s. 384–385]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why do the brain and red blood cells depend on glucose? Why do ketones increase? Why does death in starvation occur from pneumonia? Why does carbohydrate loading not increase the risk of aspiration? Why does respiratory failure occur in refeeding? How would you induce anaesthesia in a patient with anorexia nervosa? All the answers are in the sections above. [[K1 s. 384–386]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d78-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In starvation insulin falls very low and glucagon rises; the aim is to maintain plasma glucose for the brain and red blood cells. [[K1 s. 384]]</li>
    <li>Glycogen runs out in the first 48 h; lipolysis and β-oxidation provide most of the energy, and acetyl-CoA is converted to ketone bodies. [[K1 s. 384]]</li>
    <li>Gluconeogenesis (glycerol, lactate, amino acids) increases for days; adaptation to ketones occurs over weeks, ketones ≤7 mmol/L, BMR falls. [[K1 s. 384]]</li>
    <li>In a 70-kg man fat lasts 40–60 days; then muscle is broken down, and pneumonia causes death once half of the muscle mass is lost. In severe starvation movement and sympathetic activity decrease. [[K1 s. 384–385]]</li>
    <li>A carbohydrate drink up to 2 h before surgery reduces insulin resistance and muscle loss and does not increase the risk of aspiration. [[K1 s. 385]]</li>
    <li>Refeeding syndrome (≥5 days of starvation): insulin surge → hypophosphataemia, hypokalaemia, hypomagnesaemia, fluid retention, high RQ; feed slowly, correct electrolytes. [[K1 s. 385]]</li>
    <li>Anorexia: alkalosis, hypotension–bradycardia, arrhythmia, full stomach, hypothermia, nerve injury, increased free drug fraction, prolonged neuromuscular block. [[K1 s. 385–386]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="78"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/77">← Chapter 77 · Metabolism</a>
    <a href="#/dersler/fizyoloji/79">Next: Chapter 79 · Stress response →</a>
  </nav>
</section>`,
};
