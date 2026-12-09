VERI.sorular = VERI.sorular || {};
VERI.sorular['yb01b-1'] = {
  no: 1, kok: 'Mechanism and diagnosis in hypernatraemia', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2147–2151]]',
  onermeler: [
    {t:'Hyperosmolality is always accompanied by hypernatraemia.', d:false, n:'In marked hyperglycaemia water moves out of the cells and plasma sodium may fall. [[K7 s. 2147]]'},
    {t:'Total body sodium may be reduced in a patient with hypernatraemia.', d:true, n:'When water and sodium are lost together, plasma sodium rises if the water loss is proportionally greater. [[K7 s. 2149]]'},
    {t:'In central diabetes insipidus, urine osmolality rises when ADH is given exogenously.', d:true, n:'The kidney\'s ability to concentrate urine once the missing hormone is replaced confirms the central type. [[K7 s. 2150]]'},
    {t:'In nephrogenic diabetes insipidus the basic defect is reduced ADH secretion.', d:false, n:'ADH secretion is normal, but the tubules respond inadequately to the hormone. [[K7 s. 2150]]'},
    {t:'In acute hypernatraemia, water entering the cells causes rupture of the cerebral veins.', d:false, n:'If water leaves the brain cells and the brain shrinks rapidly, the cerebral veins may rupture. [[K7 s. 2151]]'}
  ]
};
VERI.sorular['yb01b-2'] = {
  no: 2, kok: 'Differential diagnosis of hyponatraemia', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2154–2158]]',
  onermeler: [
    {t:'After mannitol, osmolality may be high while plasma sodium is low.', d:true, n:'Mannitol can cause hyponatraemia with high plasma osmolality. [[K7 s. 2154]]'},
    {t:'In hyponatraemia due to vomiting, urinary sodium is always below 10 mEq/L.', d:false, n:'Because sodium is excreted with bicarbonate, urinary sodium may rise above 20 mEq/L. [[K7 s. 2155]]'},
    {t:'In SIADH the measured ADH concentration may not be high.', d:true, n:'ADH secretion is insufficiently suppressed for the degree of plasma hypo-osmolality. [[K7 s. 2156]]'},
    {t:'In cerebral salt wasting, hypovolaemia is a distinguishing finding.', d:true, n:'Urinary sodium may be high in both syndromes, but volume is reduced in cerebral salt wasting. [[K7 s. 2158]]'},
    {t:'In heart failure, hyponatraemia indicates that total body sodium is reduced.', d:false, n:'In an oedematous patient total sodium increases, but total water may increase proportionally even more. [[K7 s. 2156]]'}
  ]
};
VERI.sorular['yb01b-3'] = {
  no: 3, kok: 'Correction and perioperative risk', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2151–2161]]',
  onermeler: [
    {t:'In hypovolaemic hypernatraemia, the water deficit is first corrected with hypotonic fluid.', d:false, n:'Plasma volume is corrected first with isotonic fluid. [[K7 s. 2151]]'},
    {t:'Correcting hypernatraemia too rapidly may cause cerebral oedema.', d:true, n:'A rapid fall may also result in seizures and permanent neurological damage. [[K7 s. 2152]]'},
    {t:'Demyelination due to rapid correction of hyponatraemia may also occur outside the pons.', d:true, n:'In osmotic demyelination, pontine and extrapontine structures may be affected. [[K7 s. 2160]]'},
    {t:'Administration of three per cent NaCl may cause transient hypotension.', d:true, n:'Circulatory problems reported with hypertonic saline include transient hypotension and pulmonary oedema. [[K7 s. 2161]]'},
    {t:'Even mild hypernatraemia is associated with increased perioperative mortality.', d:true, n:'Even a mild elevation is associated with increased morbidity, mortality and length of stay. [[K7 s. 2153]]'}
  ]
};

// Her dalın metni şema yüklenmeden de okunabilir.
const YB01B_DALLAR = {
  hiper: [
    {ad:'Hypovolaemia', yol:['Water and Na⁺ loss','Water loss predominates','Use urinary Na⁺ to assess the source of loss'], metin:'Both sodium and water are depleted, but the relative water loss is greater and the patient usually has signs of hypovolaemia. [[K7 s. 2149]] With hypotonic loss through the kidney, urinary Na⁺ is usually >20 mEq/L; with extrarenal loss it is &lt;10 mEq/L. [[K7 s. 2149]]'},
    {ad:'Euvolaemia', yol:['Loss of nearly pure water','Total Na⁺ usually normal','Can the urine be concentrated?'], metin:'Almost pure water can be lost through the skin, the respiratory tract or the kidney. [[K7 s. 2149]] Unless the loss is very large, marked hypovolaemia may not be seen. [[K7 s. 2149]] In a conscious patient with normal total sodium, the most common cause of hypernatraemia is diabetes insipidus. [[K7 s. 2149]]'},
    {ad:'Hypervolaemia', yol:['Sodium load','Total Na⁺ increased','Review the fluids given'], metin:'The most common cause is administration of large amounts of hypertonic sodium solutions. [[K7 s. 2150]] Ask specifically about 3% NaCl and 7.5% sodium bicarbonate loads. [[K7 s. 2150]] In primary hyperaldosteronism and Cushing syndrome, signs of sodium retention may be accompanied by a rise in serum sodium. [[K7 s. 2150]]'}
  ],
  di: [
    {ad:'Central', yol:['ADH secretion low','Exogenous ADH is given','Urine osmolality rises'], metin:'Lesions around the hypothalamus and pituitary stalk can impair ADH secretion. [[K7 s. 2149]] Concentration of the urine after exogenous hormone shows that the kidney can respond to ADH and confirms the diagnosis of central diabetes insipidus. [[K7 s. 2150]]'},
    {ad:'Nephrogenic', yol:['ADH secretion normal','Exogenous ADH is given','No hypertonic urine is formed'], metin:'In the nephrogenic type, the renal tubules cannot respond normally to the hormone although ADH is present in the circulation. [[K7 s. 2150]] Failure of the kidney to form hypertonic urine after exogenous ADH confirms the diagnosis. [[K7 s. 2150]]'}
  ],
  su: [
    {ad:'Water and salt loss', yol:['Plasma volume low','Isotonic fluid first','Hypotonic fluid next'], metin:'If hypernatraemia is accompanied by a deficit in total sodium, first restore the circulating plasma volume to normal with isotonic fluid. [[K7 s. 2151]] Then replace the remaining water deficit with hypotonic fluid. [[K7 s. 2151–2152]]'},
    {ad:'Water loss only', yol:['Total Na⁺ normal','Free water deficit','Enteral water if suitable'], metin:'Give free water by the enteral route whenever possible. [[K7 s. 2151]] If this route cannot be used, a hypotonic intravenous solution such as 5% dextrose in water can be chosen. [[K7 s. 2151]]'},
    {ad:'Sodium excess', yol:['Total Na⁺ increased','Loop diuretic','Intravenous 5% dextrose'], metin:'In a patient with increased total sodium, the book recommends intravenous 5% dextrose in water together with a loop diuretic. [[K7 s. 2151]] In treatment, assess the extracellular volume disorder and the water deficit together. [[K7 s. 2151–2152]]'}
  ],
  osmol: [
    {ad:'Normal', yol:['Low plasma Na⁺','Osmolality normal','Lipid, protein or glycine'], metin:'Marked hyperlipidaemia and hyperproteinaemia may give the appearance of asymptomatic hyponatraemia with normal plasma osmolality. [[K7 s. 2153]] In transurethral surgery, marked glycine absorption may cause symptoms in the same osmolality group. [[K7 s. 2153–2154]]'},
    {ad:'High', yol:['Low plasma Na⁺','Osmolality high','Hyperglycaemia or mannitol'], metin:'In hyperglycaemia or after mannitol administration, osmolality may be high despite a low measured plasma sodium concentration. [[K7 s. 2154]] Water moving out of cells can dilute sodium in the extracellular fluid. [[K7 s. 2147]]'},
    {ad:'Low', yol:['Low plasma Na⁺','Osmolality low','Assess how dilute the urine is'], metin:'Water is in excess relative to body sodium. [[K7 s. 2154]] Total body water may be absolutely increased, or both water and salt may have been lost with the sodium loss being greater. [[K7 s. 2154]] Classify hypotonic hyponatraemia according to total body sodium. [[K7 s. 2154]]'}
  ],
  hacim: [
    {ad:'Decreased', yol:['Water and salt loss','Circulating volume falls','Non-osmotic ADH stimulus'], metin:'When the intravascular volume deficit approaches 5–10%, volume loss stimulates ADH release. [[K7 s. 2155]] As the loss progresses, this stimulus overrides the suppressive effect of low osmolality, and the body preserves circulating volume at the expense of plasma osmolality. [[K7 s. 2155]]'},
    {ad:'Normal', yol:['No marked oedema or loss','Endocrine causes and drugs','SIADH if other causes are excluded'], metin:'If there is no oedema or hypovolaemia, consider primary polydipsia, glucocorticoid deficiency, hypothyroidism, drugs and inappropriate ADH secretion. [[K7 s. 2155–2156]] In adrenal hypofunction, co-secretion of ADH with corticotropin-releasing factor may contribute to hyponatraemia. [[K7 s. 2156]]'},
    {ad:'Increased', yol:['Oedema and increased total Na⁺','Total water increases even more','Free water excretion impaired'], metin:'In congestive heart failure, cirrhosis, renal failure and nephrotic syndrome, both water and sodium accumulate. [[K7 s. 2156]] If the water accumulation is proportionally greater, hyponatraemia develops, and its degree usually parallels the severity of the underlying disease. [[K7 s. 2156]]'}
  ],
  noral: [
    {ad:'SIADH', yol:['Low serum osmolality','Usually euvolaemic','Restrict free water'], metin:'In the syndrome of inappropriate antidiuresis (SIAD, SIADH) the patient is mostly euvolaemic or slightly hypervolaemic. [[K7 s. 2156–2158]] The patient continues to produce concentrated urine while the plasma is hypotonic and benefits from free water restriction. [[K7 s. 2156–2158]]'},
    {ad:'Cerebral salt wasting', yol:['Low serum osmolality','Polyuria and hypovolaemia','Replace sodium and volume'], metin:'In cerebral salt wasting the kidney excretes inappropriate amounts of sodium, and polyuria is accompanied by hypovolaemia. [[K7 s. 2158]] Treatment is to replace both volume and sodium with normal or hypertonic saline. [[K7 s. 2158]]'}
  ],
  tedavi: [
    {ad:'Volume deficit', yol:['Renal or extrarenal loss','Isotonic saline','Spontaneous water diuresis'], metin:'In a patient with reduced total sodium, the first choice is usually isotonic saline, and the algorithm calls for correction of both the isotonic fluid deficit and the sodium deficit. [[K7 s. 2158–2159]] Once the extracellular volume deficit is corrected, spontaneous water diuresis begins and plasma sodium returns to normal. [[K7 s. 2159]]'},
    {ad:'Normal volume', yol:['Identify the cause','Water restriction in SIADH','Replacement in hormone deficiency'], metin:'In a patient with normal total sodium, the basic approach is to restrict water. [[K7 s. 2159]] If there is adrenal or thyroid hypofunction, cortisol or thyroid hormone can be replaced. [[K7 s. 2159]] In the algorithm, urinary Na⁺ is >20 mEq/L in this branch. [[K7 s. 2159]]'},
    {ad:'Volume excess', yol:['Oedematous disease','Restrict water','Treat the underlying disease'], metin:'Water is also restricted in a patient with increased total sodium. [[K7 s. 2159]] In the algorithm of the book, the branch for heart failure, cirrhosis and nephrotic syndrome also includes a loop diuretic, whereas the renal failure branch shows water restriction. [[K7 s. 2159]] Urinary Na⁺ is &lt;20 mEq/L in the first group and >20 mEq/L in renal failure. [[K7 s. 2159]]'}
  ],
  beyin: [
    {ad:'Acute rise', yol:['Extracellular osmolality rises','Water leaves the brain cells','Brain volume decreases'], metin:'When interpreting symptoms in acute hypernatraemia, take into account the rate of change as well as the Na⁺ value. [[K7 s. 2151]] When water is drawn rapidly out of the brain, there is a risk of haemorrhage due to the reduction in volume. [[K7 s. 2151]]'},
    {ad:'Adaptation', yol:['Hypernatraemia persists','Intracellular solutes increase','Cell water is regained'], metin:'After twenty-four to forty-eight hours, the concentration of solutes in brain cells and the intracellular osmolality begin to rise. [[K7 s. 2151]] Thanks to this adaptation, the intracellular water content gradually returns to normal even while hypernatraemia persists. [[K7 s. 2151]]'},
    {ad:'Rapid correction', yol:['Plasma Na⁺ falls rapidly','Risk of cerebral oedema','Seizures and neurological damage'], metin:'Correcting the water deficit or the elevated plasma Na⁺ too rapidly during treatment can also damage the brain. [[K7 s. 2151–2152]] The course of replacement is therefore monitored with serial measurements. [[K7 s. 2152]]'}
  ],
  idrar: [
    {ad:'Thiazide', yol:['Renal sodium loss','Hypovolaemia','Urinary Na⁺ >20 mEq/L'], metin:'In a volume-depleted hyponatraemic patient taking a thiazide, a high urinary sodium is consistent with renal loss. [[K7 s. 2155]] A low plasma Na⁺ alone does not explain by which route the loss occurs. [[K7 s. 2154–2155]]'},
    {ad:'Diarrhoea', yol:['Loss from the gut','Hypovolaemia','Urinary Na⁺ &lt;10 mEq/L'], metin:'In diarrhoea, sodium and water are lost from the gastrointestinal tract. [[K7 s. 2155]] In a hypovolaemic patient, a low urinary Na⁺ supports this extrarenal loss pattern. [[K7 s. 2155]]'},
    {ad:'Vomiting', yol:['Na⁺ excreted with bicarbonate','Urinary Na⁺ may be high','Urinary Cl⁻ usually &lt;10 mEq/L'], metin:'Interpreting the urinary Na⁺ of a vomiting patient alone may give the impression that the source is the kidney. [[K7 s. 2155]] In this case, a low urinary chloride is consistent with gastrointestinal loss. [[K7 s. 2155]]'}
  ],
  hiz: [
    {ad:'Mild', yol:['Mild symptoms','Recommended upper rate','0,5 mEq/L/saat'], metin:'For mild symptoms the book cites a recommended rate of rise in plasma sodium of 0.5 mEq/L per hour or less. [[K7 s. 2160]]'},
    {ad:'Moderate', yol:['Moderate symptoms','Recommended upper rate','1 mEq/L/saat'], metin:'For moderate symptoms, the recommendation cited in the book is a rise of at most 1 mEq/L per hour. [[K7 s. 2160]]'},
    {ad:'Severe', yol:['Severe symptoms','Recommended upper rate','1,5 mEq/L/saat'], metin:'The book states that for severe symptoms a rate of 1.5 mEq/L per hour or less is recommended. [[K7 s. 2160]] Overly rapid correction is associated with transient or permanent neurological sequelae. [[K7 s. 2160]]'}
  ]
};
const yb01bSekil = (id, baslik, okuma = '') => `<figure class="viz yb01b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb01b_${id}">${(['hiper','di','osmol'].includes(id) ? [] : YB01B_DALLAR[id] || []).map(d => '<p><b>'+d.ad+'</b> · '+d.yol.join(' → ')+' '+[...new Set(d.metin.match(/\[\[K7 s\. [^\]]+\]\]/g))].join(' ')+'</p><p>'+d.metin+'</p>').join('') || okuma}</div><figcaption class="viz-cap" aria-live="polite"></figcaption></figure>`;
const YB01B_NAV = [
  ['hiper','Hypernatraemia'], ['di','Diabetes insipidus'], ['su','Water deficit'], ['osmol','Low sodium'],
  ['hacim','Volume and urine'], ['noral','SIADH and salt wasting'], ['tedavi','Treatment by cause'],
  ['hiz','Correction rate'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
SAYFALAR['dersler/yogun/01b'] = {
  grup:'dersler', eyebrow:'Intensive care · Chapter 1 · Lesson 01b',
  baslik:'Hyperosmolality/hypernatraemia and hypo-osmolality/hyponatraemia',
  lede:'Plasma sodium reflects water balance better, whereas extracellular fluid volume reflects total sodium content better. [[K7 s. 2161]] Why does fluid choice differ in two patients who present with the same sodium result?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${YB01B_NAV.map(([id,ad]) => '<button type="button" data-scroll="yb01b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="yb01b-hiper">
<h2>In hypernatraemia, is water deficient or sodium in excess?</h2>
<p class="intro">Hypernatraemia is present when plasma Na⁺ is >145 mEq/L, and almost always water loss exceeds sodium loss or a large amount of sodium has been retained. [[K7 s. 2147]]</p>
<table class="tbl"><caption>Volume findings in hypernatraemia</caption><tbody>${YB01B_DALLAR.hiper.map(d => '<tr><th scope="row">'+d.ad+'</th><td><i>'+d.yol.join(' → ')+'</i><br>'+d.metin+'</td></tr>').join('')}</tbody></table>
${yb01bSekil('hiper','Sodium stores in the tissues')}
<p>Hyperosmolality is an increase in total solute relative to total body water and is often accompanied by hypernatraemia. [[K7 s. 2147]] Marked hyperglycaemia or accumulation of other osmotically active substances in plasma can draw water out of the cells and lower the Na⁺ concentration. [[K7 s. 2147]] For every 100 mg/dL rise in glucose, Na⁺ falls by about 1.6 mEq/L. [[K7 s. 2147]]</p>
<details class="card"><summary>How can sodium fall while glucose rises?</summary><p>First determine the direction of water movement. When plasma glucose rises, water moves from the intracellular to the extracellular fluid. [[K7 s. 2147]] Although the solute load in plasma has increased, the incoming water dilutes the sodium in this compartment. [[K7 s. 2147]] Therefore these two measurements need not change in the same direction. [[K7 s. 2147]]</p></details>
<p>Plasma Na⁺ depends on the ratio of sodium and potassium to total body water. [[K7 s. 2148]] This ratio is influenced by net intake and losses of water, sodium and potassium, as well as by exchange between free sodium and tissue stores. [[K7 s. 2148–2149]] Sodium bound to polyanionic proteoglycans in skin, bone and cartilage forms a store. [[K7 s. 2147–2149]]</p>
<p>A person who can feel thirst and drink water is generally protected from hypernatraemia even if the ability to concentrate urine is reduced. [[K7 s. 2147]] Patients too debilitated to drink, the very old, very young children and those with impaired consciousness are particularly at risk. [[K7 s. 2147]]</p>
<h3>How should volume status guide your history-taking?</h3>
<ul>
<li><b>If volume is reduced,</b> look for burns, sweating, heat injury, vomiting, diarrhoea and fistula losses. [[K7 s. 2147]] Diuretics, diuresis after relief of obstruction and osmotic diuresis may also be causes. [[K7 s. 2147]] Examples of osmotic diuresis are hyperosmolar nonketotic coma and enteral feeding. [[K7 s. 2147]]</li>
<li><b>If volume is preserved,</b> ask about central or nephrogenic diabetes insipidus, decreased thirst, fever, hyperventilation and mechanical ventilation. [[K7 s. 2148]] Amphotericin, aminoglycosides, lithium and phenytoin use, sickle cell disease, and suprasellar or infrasellar tumours also enter the differential diagnosis. [[K7 s. 2148]]</li>
<li><b>If volume is increased,</b> ask about Cushing syndrome and hyperaldosteronism, as well as haemodialysis, salt tablets or salt water intake, saline infusion or enema, intravenous bicarbonate and enteral feeding. [[K7 s. 2148]]</li>
</ul>
<p>After exercise, seizures or rhabdomyolysis, movement of water into the cells may cause transient hypernatraemia. [[K7 s. 2149]] Another rare condition is essential hypernatraemia, in which, in central nervous system disease, the osmoreceptors appear to be set to a higher baseline osmolality. [[K7 s. 2149]]</p></section>

<section class="wrap blk ders-sec" id="yb01b-di"><h2>Interpret the response to ADH in polyuria</h2>
<p class="intro">In diabetes insipidus (DI), the ability of the kidney to concentrate urine is markedly impaired. [[K7 s. 2149]]</p>
<table class="tbl"><caption>When exogenous ADH is given</caption><tbody>${YB01B_DALLAR.di.map(d => '<tr><th scope="row">'+d.ad+'</th><td><i>'+d.yol.join(' → ')+'</i><br>'+d.metin+'</td></tr>').join('')}</tbody></table>
${yb01bSekil('di','Site of the ADH response · collecting duct')}
<p>Polydipsia, polyuria often exceeding 6 L/day and the absence of hyperglycaemia suggest DI. [[K7 s. 2149]] In the perioperative period, marked polyuria without glycosuria is accompanied by urine osmolality below that of plasma. [[K7 s. 2149–2150]] An unconscious patient cannot respond to thirst by drinking enough to replace these losses and can rapidly become hypovolaemic. [[K7 s. 2150]] For the basic mechanism, see the lesson <a href="#/dersler/fizyoloji/69">Renal regulation of water and electrolyte balance</a>.</p>
<div class="cols"><div class="card"><h3>Central DI</h3>
<p>DI often develops in brain death, and transient DI is common after neurosurgery or head trauma. [[K7 s. 2149]]</p>
<ul><li>For acute central DI the book prefers aqueous vasopressin and describes giving 5–10 units subcutaneously or intramuscularly every 4–6 hours. [[K7 s. 2150]]</li>
<li>Vasopressin in oil, given at 0.3 mL intramuscularly every day, has a longer action but a higher likelihood of water intoxication. [[K7 s. 2150]]</li>
<li>Desmopressin (DDAVP), a synthetic ADH analogue, acts for 12–24 hours. [[K7 s. 2150]] For outpatient or perioperative use it can be given intranasally at 10–40 micrograms daily, as a single dose or divided into two doses. [[K7 s. 2150]]</li></ul></div>
<div class="card"><h3>Nephrogenic DI</h3>
<p>It may be congenital, but it more often develops secondary to chronic kidney disease, hypokalaemia, hypercalcaemia, sickle cell disease or hyperproteinaemia. [[K7 s. 2150]] Amphotericin B, lithium, demeclocycline, ifosfamide and mannitol are among the drug causes. [[K7 s. 2150]]</p>
<p>Treat the underlying disease and ensure adequate fluid intake. [[K7 s. 2150]] Reducing volume with a thiazide decreases the water reaching the collecting tubule and can paradoxically lower urine output. [[K7 s. 2150]] Sodium and protein restriction may also reduce urine volume. [[K7 s. 2150]]</p></div></div></section>

<section class="wrap blk ders-sec" id="yb01b-su"><h2>In hypernatraemia, correct the volume and calculate the water deficit</h2>
<p class="intro">The aim of treatment is to correct the underlying cause and bring plasma osmolality back to normal. [[K7 s. 2151]]</p>
${yb01bSekil('su','Which fluid, in what order?')}
${yb01bSekil('su_res','Fluid choice at the bedside','Enteral water and intravenous fluid options in hypernatraemia. [[K7 s. 2151–2153]]')}
${yb01bSekil('beyin','Water movement over time · from acute rise to correction')}
<ul><li><b>Acute rise.</b> The findings depend less on the absolute Na⁺ value than on how rapidly water leaves the brain cells. [[K7 s. 2151]] Restlessness, lethargy and hyperreflexia may progress to seizures, coma and death. [[K7 s. 2151]] If the brain shrinks rapidly, the cerebral veins may rupture, and focal intracerebral or subarachnoid haemorrhage may develop. [[K7 s. 2151]] In acute hypernatraemia, when Na⁺ is >158 mEq/L, seizures and severe neurological damage are common, especially in children. [[K7 s. 2151]]</li>
<li><b>Chronic adaptation.</b> Intracellular inositol and amino acids begin to increase after 24–48 hours. [[K7 s. 2151]] As intracellular osmolality rises, the intracellular water of the brain slowly approaches normal, and chronic hypernatraemia is generally better tolerated. [[K7 s. 2151]]</li>
<li><b>Correction.</b> The water deficit is generally corrected over 48 hours and monitored with serial Na⁺ and osmolality measurements. [[K7 s. 2151–2152]] The fall in plasma Na⁺ should generally not exceed 0.5 mEq/L per hour. [[K7 s. 2152]] Rapid or excessive correction can result in cerebral oedema, seizures, permanent neurological damage and death. [[K7 s. 2151–2152]]</li></ul>
<div class="card"><h3>Calculation case · 70 kg man</h3><p>Plasma Na⁺ is measured as 160 mEq/L. [[K7 s. 2152]] Which quantity do you assume to be constant in order to find the water deficit?</p>
${yb01bSekil('acik','Water deficit when the measured Na⁺ changes','Assuming water loss only, normal total water × normal Na⁺ = current total water × measured Na⁺. [[K7 s. 2152]]')}
<p>In the book's example the loss is of water only and the total number of osmoles is unchanged. [[K7 s. 2152]] Normal total body water is taken as 60% of body weight, giving 70 × 0.6 = 42 L. [[K7 s. 2152]] If normal Na⁺ is taken as 140 mEq/L, current water is about 36.7 L, and the difference is about 5.3 L. [[K7 s. 2152]]</p>
<details class="card"><summary>What volume is the calculated 36.7 L?</summary><p>The unknown of the equation is the water remaining in the body at the time hypernatraemia developed. [[K7 s. 2152]] To find the amount to be given, subtract this volume from normal total water. [[K7 s. 2152]] The bars show the result of the equation, whereas the book's example takes the remaining volume as 36.7 L and gives the difference as 5.3 L. [[K7 s. 2152]]</p></details>
<p>This deficit can be replaced with small portions of enteral water spread over 48 hours, or by giving 5300 mL of 5% dextrose in water intravenously at about 110 mL/h. [[K7 s. 2153]] The calculation does not include any accompanying isotonic deficit, and such a deficit must be replaced separately with isotonic fluid. [[K7 s. 2153]]</p></div>
<h3>What changes the anaesthetic decision?</h3>
<p>In animal studies hypernatraemia has increased the minimum alveolar concentration (MAC) of inhalational anaesthetics, but clinically the accompanying fluid deficit is more important. [[K7 s. 2153]] Hypovolaemia worsens anaesthesia-related vasodilatation and cardiac depression, predisposing to hypotension and tissue hypoperfusion. [[K7 s. 2153]]</p>
<p>Because the volume of distribution is reduced, the dose of most intravenous agents needs to be reduced, and the book notes that low cardiac output increases the uptake of inhalational anaesthetics. [[K7 s. 2153]] Even mild hypernatraemia is associated with increased perioperative morbidity, mortality and prolonged stay. [[K7 s. 2153]] If Na⁺ is >150 mEq/L, elective anaesthesia should be postponed until the cause is identified and total sodium, water or both are corrected. [[K7 s. 2153]]</p></section>
<section class="wrap blk ders-sec" id="yb01b-osmol"><h2>Read osmolality together with a low sodium result</h2>
<p class="intro">Hyponatraemia is defined as a plasma Na⁺ concentration below 135 mEq/L. Hypo-osmolality is almost always accompanied by hyponatraemia. [[K7 s. 2153]]</p>
<table class="tbl"><caption>Plasma osmolality in hyponatraemia</caption><tbody>${YB01B_DALLAR.osmol.map(d => '<tr><th scope="row">'+d.ad+'</th><td><i>'+d.yol.join(' → ')+'</i><br>'+d.metin+'</td></tr>').join('')}</tbody></table>
${yb01bSekil('osmol','Water shift and measured sodium in hyperglycaemia')}
<p>The book groups the situations in which a low sodium does not reflect hypo-osmolality under the heading pseudohyponatraemia. [[K7 s. 2153–2154]] Routine measurement of plasma osmolality in a hyponatraemic patient quickly excludes pseudohyponatraemia. [[K7 s. 2153]]</p>
<h3>Can the kidney excrete the excess water?</h3>
<ul><li><b>Normal dilution capacity.</b> When necessary, the kidney can produce urine with an osmolality as low as 40 mOsm/kg and a specific gravity of 1.001, and can excrete more than 10 L of free water per day. [[K7 s. 2154]]</li>
<li><b>Urine more concentrated than expected.</b> If hyponatraemia has developed despite this large reserve, the kidney's ability to excrete free water is often limited. [[K7 s. 2154]] A urine osmolality >100 mOsm/kg or a specific gravity >1.003 indicates a dilution defect. [[K7 s. 2154]]</li>
<li><b>Dilution preserved.</b> In the rare cases of hyponatraemia seen with urine osmolality &lt;100 mOsm/kg, primary polydipsia or resetting of the osmoreceptor threshold should be considered. [[K7 s. 2154]] These two conditions can be distinguished by the response to water restriction. [[K7 s. 2154]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01b-hacim"><h2>Volume and urinary electrolytes in hypotonic hyponatraemia</h2>
<p class="intro">Extracellular volume is directly proportional to total body sodium, increasing with positive sodium balance and decreasing with negative balance. [[K7 s. 2161]]</p>
${yb01bSekil('hacim','Select the total body sodium level to see why water is retained')}
${yb01bSekil('idrar','Source of volume loss · when is urinary sodium misleading?')}
<div class="cols"><div class="card"><h4>Renal loss</h4>
<p>Urinary Na⁺ is usually >20 mEq/L, and the most common cause of renal loss is thiazide diuretics. [[K7 s. 2155]] Other possibilities are mineralocorticoid deficiency, salt-wasting nephropathies, osmotic diuresis due to glucose or mannitol, and renal tubular acidosis. [[K7 s. 2154]]</p></div>
<div class="card"><h4>Extrarenal loss</h4>
<p>Urinary Na⁺ is usually &lt;10 mEq/L, especially in gastrointestinal losses. [[K7 s. 2155]] In addition to vomiting and diarrhoea, also ask about loss through the skin by sweating and burns. [[K7 s. 2154–2155]]</p></div></div>
<p><b>The exception in vomiting.</b> The kidney's response to metabolic alkalosis is bicarbonaturia, and Na⁺ is excreted with bicarbonate to maintain the electrical neutrality of the urine. [[K7 s. 2155]] Thus, although the loss is gastrointestinal, urinary Na⁺ may be >20 mEq/L while urinary chloride usually remains &lt;10 mEq/L. [[K7 s. 2155]]</p>
<p><b>Mechanism in the oedematous patient.</b> Non-osmotic ADH release is accompanied by less fluid reaching the distal segments of the nephron that dilute the urine. [[K7 s. 2156]] As the disease progresses, it becomes increasingly difficult for the kidney to remove free water. [[K7 s. 2156]]</p></section>

<section class="wrap blk ders-sec" id="yb01b-noral"><h2>Distinguish SIADH from cerebral salt wasting</h2>
<p class="intro">In both, serum osmolality is low and urine osmolality and urinary sodium are high, but assessment of volume status distinguishes the two and guides treatment. [[K7 s. 2158]]</p>
${yb01bSekil('noral','In intracranial disease, which finding changes treatment?')}
<p>To diagnose SIADH, other causes of hyponatraemia must be excluded, and the patient must have no hypovolaemia, oedema, adrenal disease, kidney disease or thyroid disease. [[K7 s. 2156]] The measured ADH concentration is often not elevated, yet it is insufficiently suppressed for the degree of plasma hypo-osmolality. [[K7 s. 2156]] Urine osmolality is usually >100 mOsm/kg and urinary Na⁺ is >40 mEq/L. [[K7 s. 2156]]</p>
<h3>Which causes should be sought in SIADH?</h3>
<ul><li><b>Lung diseases.</b> Pneumonia, tuberculosis, lung abscess and asthma may occur with SIADH. [[K7 s. 2156]]</li>
<li><b>Malignancy and central nervous system disease.</b> An association has been reported with malignancies of the lung, gastrointestinal system and genitourinary system. [[K7 s. 2156–2157]] Haemorrhage, haematoma, infection and tumours of the central nervous system are also among the causes. [[K7 s. 2157]]</li>
<li><b>Stimulants of arginine vasopressin (AVP) secretion.</b> Chlorpropamide, clofibrate, carbamazepine, vincristine, selective serotonin reuptake inhibitors, MDMA, ifosfamide, antipsychotics and opioids belong to this group. [[K7 s. 2157]]</li>
<li><b>Potentiators of AVP action.</b> Chlorpropamide, non-steroidal anti-inflammatory drugs and cyclophosphamide can potentiate the action of AVP. [[K7 s. 2157]]</li>
<li><b>AVP analogues.</b> The book lists desmopressin, oxytocin and vasopressin under this heading. [[K7 s. 2157]]</li></ul>
<p>Cerebral salt wasting may be seen with brain tumour, subarachnoid haemorrhage, subdural haematoma, meningitis or head trauma. [[K7 s. 2158]] Excessive secretion of natriuretic peptides and altered sympathetic input to the kidney are the proposed mechanisms. [[K7 s. 2158]]</p></section>

<section class="wrap blk ders-sec" id="yb01b-tedavi"><h2>In hyponatraemia, assess both the cause and the neurological findings</h2>
<p class="intro">Treatment is directed both at the plasma Na⁺ value and at the cause that maintains the hyponatraemia. [[K7 s. 2158–2159]]</p>
${yb01bSekil('tedavi','From volume status to treatment directed at the cause')}
<p>In heart failure, measures to improve cardiac output may be needed. [[K7 s. 2159]] If water restriction alone is insufficient in SIADH, the book describes demeclocycline, a tetracycline that blocks the action of ADH on the tubules, as adjunctive treatment. [[K7 s. 2159]]</p>
<h3>When do symptoms become severe?</h3>
<ul><li><b>Early phase.</b> Water entering the cells causes neurological findings, and their severity generally depends on the rate at which extracellular osmolality falls. [[K7 s. 2158]] In mild and moderate hyponatraemia with Na⁺ >125 mEq/L, the patient is often asymptomatic. [[K7 s. 2158]] Anorexia, nausea and weakness are early, non-specific complaints. [[K7 s. 2158]]</li>
<li><b>Progressive oedema.</b> As cerebral oedema increases, lethargy, confusion, seizures, coma and eventually death may be seen. [[K7 s. 2158]] Severe findings are usually seen when plasma Na⁺ is &lt;120 mEq/L. [[K7 s. 2158]]</li>
<li><b>Chronic adaptation.</b> In slowly developing hyponatraemia, the cell gradually loses Na⁺, K⁺ and organic osmolytes, and its volume approaches normal. [[K7 s. 2158]] This is probably why symptoms are milder. [[K7 s. 2158]] The neurological findings in chronic cases may be related to the altered membrane potential due to low extracellular Na⁺ rather than to a change in volume. [[K7 s. 2158]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01b-hiz"><h2>In symptomatic hyponatraemia, deficit, rate and safety</h2>
<p class="intro">Acute symptomatic hyponatraemia requires treatment without delay, and raising plasma Na⁺ above 125 mEq/L is generally sufficient to alleviate the clinical manifestations. [[K7 s. 2160]]</p>
${yb01bSekil('hiz','Compare the maximum hourly correction rates cited in the book')}
<p>Excessively rapid correction can lead to demyelination in the pons (central pontine myelinolysis). [[K7 s. 2160]] In osmotic demyelination syndrome, structures outside the pons may also be involved, and neurological deficits may be transient or permanent. [[K7 s. 2160]]</p>
<div class="card"><h3>Calculation case · 80 kg woman</h3><p>The lethargic patient's plasma Na⁺ is 118 mEq/L and the target chosen in the example is 130 mEq/L. [[K7 s. 2160]] How many mEq of sodium does the desired rise correspond to?</p>
${yb01bSekil('sodyum','Find the estimated sodium deficit by changing the target','Na⁺ deficit (mEq) = total body water (L) × (target Na⁺ − current Na⁺). [[K7 s. 2160]]')}
<p>In this example total water is calculated as 40 L, taking about 50% of body weight for a woman. [[K7 s. 2160]] Since the difference between the target and the measurement is 12 mEq/L, the estimated deficit is 40 × 12 = 480 mEq. [[K7 s. 2160]]</p>
<p>Because isotonic saline contains 154 mEq/L Na⁺, 480 ÷ 154 ≈ 3.12 L is needed in the example. [[K7 s. 2160]] If the chosen rate of rise is 0.5 mEq/L per hour, this amount is given over 24 hours, at about 130 mL/hour. [[K7 s. 2160]] The accompanying isotonic volume deficit is not included in the calculation and is replaced separately. [[K7 s. 2160]]</p></div>
<details class="card"><summary>How do you separate the target sodium, the volume to be given and the duration?</summary><p>Multiplying the difference between the two sodium concentrations by total body water gives the unit mEq. [[K7 s. 2160]] Dividing this amount by the sodium content per litre of the solution gives the infusion volume. [[K7 s. 2160]] Dividing the targeted rise in concentration by the chosen hourly rise gives the infusion duration in the example. [[K7 s. 2160]]</p></details>
<h3>Options for faster correction, and complications</h3>
<p>Producing water diuresis with a loop diuretic and replacing the sodium lost in the urine with isotonic saline can speed up correction. [[K7 s. 2160]] Intravenous 3% NaCl can provide faster correction, and the book suggests considering it in patients with marked symptoms and Na⁺ &lt;110 mEq/L. [[K7 s. 2160–2161]]</p>
<ul><li>3% NaCl should be given with care, as it can cause pulmonary oedema, hypokalaemia, hyperchloraemic metabolic acidosis and transient hypotension. [[K7 s. 2161]]</li>
<li>Bleeding associated with prolongation of the prothrombin time and the activated partial thromboplastin time has been reported. [[K7 s. 2161]]</li></ul>
<h3>Perioperative assessment</h3>
<p>Hyponatraemia is the most common electrolyte disorder, and its most common cause is SIADH. [[K7 s. 2161]] Together with the underlying disorders, it increases perioperative morbidity and mortality, prolongs hospital stay and raises cost. [[K7 s. 2161]]</p>
<p>A Na⁺ concentration >130 mEq/L is generally considered safe for general anaesthesia. For most elective procedures, the book recommends correction to above this level even in the absence of neurological symptoms. [[K7 s. 2161]] At lower values, severe cerebral oedema may present as reduced MAC during surgery, and as agitation, confusion or drowsiness after surgery. [[K7 s. 2161]]</p>
<p>In transurethral resection of the prostate, up to 20 mL of water per minute can be absorbed from the irrigation fluid, and severe acute water intoxication can develop rapidly. [[K7 s. 2161]] For findings specific to the procedure, see the lesson <a href="#/dersler/klinik/12a">TURP syndrome</a>.</p></section>

<section class="wrap blk ders-sec" id="yb01b-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="yb01b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01b-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb01b-p2"><h2>Part II · SOE 4 · Intensive care and resuscitation</h2>
<div class="card soe-soru"><h3>Case opening</h3><p>The plasma Na⁺ of a lethargic woman weighing 80 kg is measured as 118 mEq/L. [[K7 s. 2160]] How do you explain the change in consciousness? Which finding guides your choice of fluid, and which neurological complication would you monitor for during correction to the target?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Assess the measured plasma osmolality, and relate the entry of water into brain cells in acute hypo-osmolality to the lethargy. [[K7 s. 2153–2154]] [[K7 s. 2158]]</li>
<li>Look for volume deficit, oedema or euvolaemia, and interpret urinary Na⁺ and osmolality in light of these findings. [[K7 s. 2154–2156]]</li>
<li>Consider isotonic saline in a patient with reduced volume, water restriction in a patient with normal or increased total sodium, and treatment directed at the cause. [[K7 s. 2159]]</li>
<li>Calculate the deficit as 480 mEq for the book's target of 130 mEq/L, and use the example rate of 0.5 mEq/L/h to calculate a duration of 24 hours. [[K7 s. 2160]]</li>
<li>Deal with acute symptoms without delay, and explain the relationship of rapid correction to the risk of pontine and extrapontine demyelination. [[K7 s. 2160]]</li></ol>
<div class="note"><h3>Draw/Explain</h3><p>Starting from hypotonic hyponatraemia, draw the branches of decreased, normal and increased extracellular volume. State the initial treatment in each branch and point out the examination finding that distinguishes cerebral salt wasting from SIADH.</p></div>
<h3>Additional questions</h3><ul><li>If urinary Na⁺ is high in vomiting, which urinary electrolyte helps in the differential diagnosis?</li><li>In which patient could 3% NaCl be considered, and which complications would you monitor?</li><li>How can brain cells protect their volume in slowly developing hyponatraemia?</li></ul></section>
<section class="wrap blk ders-sec" id="yb01b-ozet"><h2>Summary</h2><ul class="ozet">
<li>In hypernatraemia with hypovolaemia, first correct plasma volume with isotonic fluid, then replace the water deficit. [[K7 s. 2151]]</li>
<li>In polyuria, the response to ADH distinguishes central from nephrogenic DI. [[K7 s. 2150]]</li>
<li>In hyponatraemia, interpret plasma osmolality alongside volume status and urinary findings. [[K7 s. 2153–2156]]</li>
<li>In intracranial disease, SIADH requires water restriction, whereas in hypovolaemic cerebral salt wasting volume and sodium are replaced. [[K7 s. 2158]]</li>
<li>With rapid correction, the danger in hypernatraemia is cerebral oedema and in hyponatraemia osmotic demyelination. [[K7 s. 2152]] [[K7 s. 2160]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="01b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/yogun/01a">← Fluid compartments, osmolality and water balance</a><a href="#/dersler/yogun/01c">Next: Sodium balance, hypokalaemia and hyperkalaemia →</a></nav></section>`
};
