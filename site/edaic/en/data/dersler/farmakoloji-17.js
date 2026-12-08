VERI.sorular = VERI.sorular || {};
VERI.sorular['far17-1'] = {
  no: 1, kok: 'Renin–angiotensin system and its blockade', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 269–273]]',
  onermeler: [
    { t: 'A fall in sodium at the macula densa suppresses renin release.', d: false, n: 'False. A fall in sodium at the macula densa stimulates renin release. [[K3 s. 269]]' },
    { t: 'ACE inactivates bradykinin.', d: true, n: 'True. ACE both forms angiotensin II and breaks down bradykinin. [[K3 s. 269]]' },
    { t: 'Ramipril reduces preload more than afterload.', d: false, n: 'False. The fall in afterload is greater. [[K3 s. 271]]' },
    { t: 'Losartan increases renin release by AT₁ blockade.', d: true, n: 'True. The negative feedback of angiotensin II on renin is removed. [[K3 s. 272]]' },
    { t: 'Lisinopril is a prodrug activated in the liver.', d: false, n: 'False. Lisinopril is active and is excreted unchanged in the urine. [[K3 s. 271]]' },
  ],
};
VERI.sorular['far17-2'] = {
  no: 2, kok: 'Synthesis, reuptake and release at the adrenergic nerve terminal', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 273–274]]',
  onermeler: [
    { t: 'The main pathway terminating the action of noradrenaline is uptake 1.', d: true, n: 'True. The high-affinity transporter takes noradrenaline back into the nerve terminal. [[K3 s. 273]]' },
    { t: 'Tricyclic antidepressants facilitate the entry of guanethidine into the neurone.', d: false, n: 'False. By blocking uptake 1 they prevent the entry of guanethidine. [[K3 s. 274]]' },
    { t: 'Guanethidine does not alter catecholamine secretion from the adrenal medulla.', d: true, n: 'True. Guanethidine blocks release at the adrenergic nerve terminal. [[K3 s. 274]]' },
    { t: 'Guanethidine crosses the blood–brain barrier.', d: false, n: 'False. Guanethidine does not cross this barrier. [[K3 s. 274]]' },
    { t: 'Metirosine competitively inhibits tyrosine hydroxylase.', d: true, n: 'True. In this way it can prevent catecholamine synthesis. [[K3 s. 274]]' },
  ],
};
VERI.sorular['far17-3'] = {
  no: 3, kok: 'Centrally acting drugs and α₂ antagonism', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 275–277]]',
  onermeler: [
    { t: 'Methyldopa causes falsely high urinary VMA measurements.', d: false, n: 'False. Catecholamine measurements may be falsely high, but VMA measurement is not affected. [[K3 s. 275]]' },
    { t: 'Clonidine suppresses atrioventricular nodal conduction.', d: true, n: 'True. The PR interval is prolonged. [[K3 s. 276]]' },
    { t: 'Clonidine reduces intracellular cAMP through α₂ receptor signalling.', d: true, n: 'True. The receptor is coupled to Gi and potassium channels are also activated. [[K3 s. 276]]' },
    { t: 'Although clonidine suppresses insulin release, blood glucose rarely rises.', d: true, n: 'True. The reduction in insulin release is often not accompanied by a rise in blood glucose. [[K3 s. 277]]' },
    { t: 'Atipamezole reverses the sedation associated with dexmedetomidine.', d: true, n: 'True. This selective α₂ antagonist, which enters the brain, also reverses analgesia. [[K3 s. 277]]' },
  ],
};

const A17_NAV = [
  ['raas', 'Renin and angiotensin'], ['ace', 'ACE inhibitors'], ['ara', 'Losartan'],
  ['nor', 'Adrenergic neurone'], ['metil', 'Methyldopa'], ['klon', 'Clonidine and atipamezole'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/17'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 3 · Chapter 17', baslik: 'Antihypertensives',
  lede: 'To lower blood pressure, the formation or action of angiotensin II can be blocked, noradrenaline release from the adrenergic nerve terminal can be reduced, or central sympathetic outflow can be reduced. [[K3 s. 270–276]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A17_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a17-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a17-raas">
<h2>Renin–angiotensin signalling from kidney to vessel</h2>
<p class="intro">Renin release is triggered by reduced renal perfusion, reduced Na⁺ at the macula densa or renal sympathetic stimulation via β₁ receptors. [[K3 s. 269]]</p>
<div class="viz"><div class="viz-head"><h3>From renin to feedback</h3></div><div data-viz="a17_raas"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative conversion and feedback. [[K3 s. 269–270]]</p></div>
<h3>Which cell releases renin?</h3>
<ul><li><b>Juxtaglomerular cells</b> lie in the wall of the afferent arteriole entering the glomerulus and receive sympathetic innervation. [[K3 s. 269]] They convert prorenin to the acid protease renin before releasing it into the systemic circulation. [[K3 s. 269]]</li>
<li>The <b>macula densa</b> lies in the same nephron at the beginning of the distal convoluted tubule, adjacent to the juxtaglomerular cells. [[K3 s. 269]]</li>
<li><b>Agranular lacis cells</b> lie beside the glomerulus between the afferent and efferent arterioles. [[K3 s. 269]]</li></ul>
<p>The half-life of renin is 80 minutes. [[K3 s. 269]] Its substrate, angiotensinogen, is synthesised in the liver and circulates in the α₂-globulin fraction of plasma. [[K3 s. 269]] The kidney and liver break angiotensin II down into inactive metabolites and partly active angiotensin III. [[K3 s. 269]]</p>
<h3>Effects of angiotensin II</h3>
<ul><li><b>Vessel and nerve.</b> Angiotensin II has a higher affinity for the G-protein-coupled AT₁ receptor than for AT₂. [[K3 s. 269]] Its vasoconstrictor effect is about five times that of noradrenaline. Angiotensin II acts directly on arterioles and indirectly through central mechanisms. [[K3 s. 269]] It activates the sympathetic system and inhibits the reuptake of noradrenaline into the nerve terminal (uptake 1). [[K3 s. 269]]</li>
<li><b>Centre and kidney.</b> Angiotensin II increases thirst and the release of ADH and ACTH, and reduces the glomerular filtration rate. [[K3 s. 270]]</li>
<li><b>Drug targets.</b> ACE inhibitors and angiotensin II receptor antagonists are widely used in hypertension. [[K3 s. 270]] A reduction in sympathetically mediated renin release contributes to the antihypertensive effect of β-blockers. [[K3 s. 270]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a17-ace">
<h2>ACE inhibitors and renal perfusion</h2>
<p class="intro">Ramiprilat, the active product of ramipril, competitively inhibits ACE, so the formation and effects of angiotensin II are prevented. [[K3 s. 271]]</p>
<div class="viz"><div class="viz-head"><h3>How does renal perfusion affect the response to ramipril?</h3></div><div data-viz="a17_perfuzyon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative renal response. [[K3 s. 271]]</p></div>
<p>In heart failure of any degree and in myocardial infarction with left ventricular dysfunction, ACE inhibitors improve prognosis. [[K3 s. 270]] In hypertension they are used particularly in insulin-dependent diabetics with nephropathy. [[K3 s. 270]] Hypertension is relatively resistant in black patients and a diuretic may need to be added. [[K3 s. 270]]</p>
<p>While most drugs are continued in the perioperative period, ACE inhibitors and angiotensin II receptor antagonists are often withheld because the incidence of hypotension increases. [[K3 s. 270]]</p>
<h3>Similar effects, different kinetics</h3>
<table class="a17-kinetik"><thead><tr><th scope="col">Group and drug</th><th scope="col">Activation and elimination</th></tr></thead><tbody>
<tr><th scope="row">1 · Captopril</th><td>It is an active drug; the book also classes its metabolites as active. [[K3 s. 270]]</td></tr>
<tr><th scope="row">2 · Ramipril</th><td>The prodrug is rapidly absorbed from the gut, and liver esterases convert almost all of it to the active diacid ramiprilat. [[K3 s. 271–272]] The oral bioavailability of ramiprilat is 50%. [[K3 s. 272]] At high doses ACE becomes saturated; the half-life is about 15 hours and is longer at low doses. [[K3 s. 272]] Ramiprilat is excreted mainly by the kidneys, and renal failure impairs its excretion. [[K3 s. 272]]</td></tr>
<tr><th scope="row">2 · Enalapril</th><td>The oral prodrug is hydrolysed in the liver and kidney to the active diacid enalaprilat, which can be given intravenously. [[K3 s. 271–272]] The elimination half-life rises from 4–8 hours to 11 hours in long-term treatment, and the effect lasts about 20 hours. [[K3 s. 272]]</td></tr>
<tr><th scope="row">3 · Lisinopril</th><td>It is given in its active form and is excreted in the urine without being metabolised. [[K3 s. 271]]</td></tr></tbody></table>
<div class="note"><b>Atlas note.</b> The book regards captopril metabolites as active. Its main disulphide metabolites are inactive.</div>
<h3>When starting ramipril</h3>
<p>The tablets are 1.25–10 mg; treatment starts with 1.25 mg and the dose is increased according to the indication. [[K3 s. 271]] Because transient hypotension may occur at the start, treatment can be initiated under specialist supervision. [[K3 s. 271]]</p>
<ul><li><b>Circulation.</b> Systemic vascular resistance falls markedly and pressure drops. [[K3 s. 271]] Afterload is reduced more than preload, and output may increase, particularly in heart failure. [[K3 s. 271]] The baroreflex is preserved; heart rate is usually unchanged but may increase. [[K3 s. 271]]</li>
<li><b>Kidney.</b> Bilateral renal artery stenosis and stenosis of the artery of a single functioning kidney are contraindications. [[K3 s. 271]]</li>
<li><b>Metabolism.</b> When aldosterone falls, negative feedback is impaired and renin rises. [[K3 s. 271]] Hyperkalaemia and raised urea and creatinine may occur, particularly in patients with renal impairment, even when mild. [[K3 s. 271]]</li>
<li><b>Interactions.</b> Because of hyperkalaemia, it should not be used together with potassium-sparing diuretics. [[K3 s. 271]] Unexplained hypoglycaemia has been reported in type I and II diabetes; these effects generally lessen as treatment continues. [[K3 s. 271]] Non-steroidal anti-inflammatory drugs reduce the antihypertensive effect and may precipitate renal failure. [[K3 s. 271]]</li>
<li><b>Tolerability.</b> Accumulation of bradykinin may explain the persistent dry cough. [[K3 s. 271]] Angioedema (0.2%), agranulocytosis and thrombocytopenia are rare but serious. [[K3 s. 271]] Loss of taste, rash, itching, fever and aphthous ulceration are more common, particularly at high doses or with impaired renal function. [[K3 s. 271–272]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a17-ara">
<h2>Losartan and AT₁ blockade</h2>
<p class="intro">Losartan is used in hypertensive patients who cannot tolerate the dry cough caused by ACE inhibitors. [[K3 s. 272]]</p>
<div class="viz"><div class="viz-head"><h3>Two drug targets in the same system</h3></div><div data-viz="a17_hedef"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative comparison of targets. [[K3 s. 271–273]]</p></div>
<p>Losartan selectively blocks AT₁ throughout the body. [[K3 s. 272]] When the negative feedback on renin is lifted, renin and angiotensin II rise, but widespread AT₁ blockade limits the effect of this rise. [[K3 s. 272]]</p>
<ul><li><b>Comparison.</b> Because non-ACE pathways can also form angiotensin II, AT₁ blockade most selectively prevents its adverse effects in heart failure and hypertension. [[K3 s. 273]] AT₂, which may be cardioprotective, is preserved. [[K3 s. 273]] The effects are generally similar to those of ACE inhibitors, but cough and angioedema are much less frequent and compliance is better. [[K3 s. 272–273]] These features may make the use of receptor antagonists more widespread. [[K3 s. 273]]</li>
<li><b>Preparation.</b> It is available as 25–50 mg tablets and in combination with hydrochlorothiazide. [[K3 s. 272]] Pregnancy and bilateral renal artery stenosis are contraindications for both groups. [[K3 s. 273]]</li>
<li><b>Activation.</b> Losartan, a substituted imidazole, has limited activity; its metabolite is up to 40 times more potent at the receptor, so it is essentially a prodrug. [[K3 s. 272]] Good intestinal absorption is followed by marked first-pass metabolism, forming an active carboxylic acid metabolite that acts non-competitively and several inactive metabolites. [[K3 s. 273]]</li>
<li><b>Distribution and excretion.</b> Oral bioavailability is 30% and plasma protein binding is 99%. [[K3 s. 273]] The elimination half-lives are 2 hours for losartan and 7 hours for the active metabolite. [[K3 s. 273]] Less than 10% passes into the urine active and unchanged; inactive metabolites are excreted in bile and urine. [[K3 s. 273]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a17-nor">
<h2>Two targets at the adrenergic nerve terminal</h2>
<p class="intro">Guanethidine prevents noradrenaline release, while metirosine can reduce catecholamine synthesis. [[K3 s. 273–274]]</p>
<div class="viz"><div class="viz-head"><h3>The three phases of intravenous guanethidine</h3></div><div data-viz="a17_guan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative pressure response. [[K3 s. 274]]</p></div>
<p>Noradrenaline is synthesised from tyrosine in the nerve terminal and stored in vesicles. Once released into the synaptic cleft, it acts on adrenoceptors. [[K3 s. 273]]</p>
<dl class="a17-karsilastir"><dt>Uptake 1 · into the neurone</dt><dd>High-affinity reuptake is the main mechanism that terminates the action of noradrenaline. [[K3 s. 273]] Noradrenaline is transported back into the vesicle, and part of that in the cytoplasm may be deaminated by MAO. [[K3 s. 273]]</dd>
<dt>Uptake 2 · into extraneuronal tissues</dt><dd>Noradrenaline that has diffused into the circulation is taken up by extraneuronal tissues, including the liver, and metabolised by catechol-O-methyltransferase (COMT). [[K3 s. 273]]</dd></dl>
<h3>Guanethidine</h3>
<ul><li><b>Presentation and use.</b> It is available as tablets and as a 10 mg.mL⁻¹ colourless injection solution. [[K3 s. 273]] When guanethidine was used to treat hypertension, the initial dose was 10 mg.day⁻¹ and the maintenance dose was 30–50 mg.day⁻¹. [[K3 s. 273]] The book limits current use to sympathetically mediated chronic pain, with 20 mg given for intravenous regional block, which is usually repeated. [[K3 s. 273–274]]</li>
<li><b>Route of administration.</b> Guanethidine enters the neurone via uptake 1. [[K3 s. 274]] The onset of action is much slower after oral administration, so the three phases are not seen. Catecholamine secretion from the adrenal medulla is unchanged. [[K3 s. 274]]</li>
<li><b>Adverse effects.</b> The main effect is hypotension, and because the compensatory sympathetic response is blocked, postural hypotension is common. [[K3 s. 274]] Fluid retention and oedema may develop, diarrhoea is common and ejaculation may fail. [[K3 s. 274]]</li>
<li><b>Interactions.</b> Tricyclic antidepressants and cocaine block uptake 1 and antagonise guanethidine by preventing its entry into the neurone and its depletion of noradrenaline stores. [[K3 s. 274]] With long-term use, up-regulation of adrenoceptors produces marked sensitivity to directly acting sympathomimetic amines. [[K3 s. 274]]</li>
<li><b>Kinetics.</b> Oral absorption is variable and incomplete, and bioavailability after hepatic first-pass metabolism is 50%. [[K3 s. 274]] It is not bound to plasma proteins and does not cross the blood–brain barrier. [[K3 s. 274]] The elimination half-life is several days; it is metabolised in the liver, and both unchanged drug and metabolites are excreted in the urine. [[K3 s. 274]]</li></ul>
<h3>Metirosine</h3>
<p>It competitively inhibits tyrosine hydroxylase, and its use is limited to controlling hypertension due to phaeochromocytoma. [[K3 s. 274]] Severe diarrhoea, sedation, extrapyramidal effects and hypersensitivity may develop. [[K3 s. 274]]</p>
</section>
<section class="wrap blk ders-sec" id="a17-metil">
<h2>Methyldopa and central negative feedback</h2>
<p class="intro">The active product of methyldopa formed in the brain reduces sympathetic tone, so systemic vascular resistance and blood pressure fall. [[K3 s. 275]]</p>
<div class="viz"><div class="viz-head"><h3>From entry into the brain to the pressure response</h3></div><div data-viz="a17_metil"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative central action. [[K3 s. 275]]</p></div>
<p>In pregnancy-associated hypertension in particular, 250 mg three times daily is used, rising to a maximum of 3 g.day⁻¹. [[K3 s. 275]] The film-coated tablets are 125–500 mg and the oral suspension is 50 mg.mL⁻¹. [[K3 s. 275]] The rarely used colourless intravenous preparation contains 50 mg.mL⁻¹, with sodium metabisulphite as the preservative. [[K3 s. 275]]</p>
<ul><li><b>Circulation.</b> Cardiac output is maintained despite relative bradycardia, and postural hypotension occasionally occurs. [[K3 s. 275]] Rebound hypertension on abrupt withdrawal is less frequent than with clonidine. [[K3 s. 275]]</li>
<li><b>Central nervous system.</b> Sedation is common; dizziness, depression, nightmares and nausea are less frequent. [[K3 s. 275]] The minimum alveolar concentration (MAC) of volatile anaesthetics is reduced. [[K3 s. 275]]</li>
<li><b>Blood and immunity.</b> The direct Coombs test is positive in 10–20%; thrombocytopenia and leucopenia are rare. [[K3 s. 275]] Autoimmune haemolytic anaemia and hypersensitivity myocarditis may occur. Eosinophilia may develop in the first few weeks, sometimes with fever. [[K3 s. 275]]</li>
<li><b>Urine and liver.</b> When the drug or its metabolites break down, urine may darken on contact with air. [[K3 s. 275]] Liver function may be impaired with long-term treatment, and fatal hepatic necrosis has been reported. [[K3 s. 275]]</li>
<li><b>Measurement.</b> Methyldopa, which fluoresces at the same wavelengths as catecholamines, can cause falsely high urinary catecholamine measurements; VMA measurement is not affected. [[K3 s. 275]]</li>
<li><b>Other.</b> Constipation and gynaecomastia may occur. [[K3 s. 275]]</li>
<li><b>Kinetics.</b> With erratic intestinal absorption, oral bioavailability is highly variable and the onset of effect is slow. [[K3 s. 275]] The O-sulphate is formed in hepatic first pass, protein binding is less than 20% and about 50% is excreted unchanged in the urine. [[K3 s. 275–276]]</li></ul>
<div class="note"><b>Atlas note.</b> The book summarises activation as a single decarboxylation, whereas α-methyldopamine is formed first and dopamine β-hydroxylase then forms α-methylnoradrenaline. The book attributes gynaecomastia to suppression of prolactin, but prolactin levels may rise with methyldopa.</div>
</section>
<section class="wrap blk ders-sec" id="a17-klon">
<h2>Clonidine and atipamezole</h2>
<p class="intro">Clonidine has 200 times the affinity for α₂ receptors that it has for α₁ receptors, and some studies describe this α-agonist as a partial agonist. [[K3 s. 276]]</p>
<div class="viz"><div class="viz-head"><h3>What does the site of α₂ stimulation change?</h3></div><div data-viz="a17_klon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative central effects. [[K3 s. 276]]</p></div>
<p>The α₂ receptor is coupled to Gi, intracellular cAMP falls and K⁺ channels open. [[K3 s. 276]]</p>
<dl class="a17-karsilastir"><dt>Presentation</dt><dd>It is available as 25–300 μg tablets, a 150 μg.mL⁻¹ colourless injection solution and a transdermal patch that reaches a therapeutic level in 48 hours. [[K3 s. 276]]</dd>
<dt>Use</dt><dd>Hypertension, acute and chronic pain, suppression of opioid withdrawal symptoms and enhancement of sedation in the critically ill ventilated patient. [[K3 s. 276]]</dd></dl>
<h3>Circulatory response</h3>
<ul><li>With intravenous administration, pressure may first rise through peripheral α₁ stimulation and then fall for a longer period. [[K3 s. 276]] As the dose increases, α₁ stimulation increases and a ceiling effect is seen. [[K3 s. 276]]</li>
<li>Cardiac output is well maintained despite bradycardia, the PR interval is prolonged and atrioventricular node conduction is suppressed. [[K3 s. 276]] Because baroreflex sensitivity is increased, heart rate is lower for the same rise in pressure. [[K3 s. 276]]</li>
<li>Coronary effects are complex; both reduced sympathetic tone and the local release of nitric oxide may offset direct vasoconstriction. [[K3 s. 276]] Cardiovascular responses to perioperative stimuli become more stable. [[K3 s. 276]]</li>
<li>Rebound hypertension is more frequent with abrupt withdrawal of a high dose. [[K3 s. 276]] It results from peripheral vasoconstriction and an increase in plasma catecholamines, and β-blockade may worsen it by leaving vasoconstriction unopposed. [[K3 s. 276]]</li></ul>
<div class="note"><b>Atlas note.</b> For abrupt withdrawal the book gives “more than 1.2 g.day⁻¹”. Because of a possible unit error, this figure cannot be used as a verified threshold or dose recommendation.</div>
<h3>Central effects and other systems</h3>
<ul><li><b>Sedation.</b> Clonidine causes sedation and reduces the MAC of volatile agents by up to 50%; a low dose is anxiolytic and a high dose is anxiogenic. [[K3 s. 276]]</li>
<li><b>Analgesia.</b> Subarachnoid and epidural clonidine provide prolonged analgesia without motor or sensory block and appear synergistic with concurrent opioids. [[K3 s. 276]] Unlike opioids, it does not cause marked respiratory depression, and intravenous administration appears to reduce postoperative opioid requirements. [[K3 s. 276–277]]</li>
<li><b>Renal and endocrine.</b> One proposed mechanism for the diuresis is inhibition of ADH release. [[K3 s. 277]] The surgical stress response and insulin release are suppressed, and blood glucose rarely rises. [[K3 s. 277]]</li>
<li><b>Platelets.</b> Although they carry α₂ receptors, aggregation is not increased at therapeutic doses, and sympatholysis prevents adrenaline-induced aggregation. [[K3 s. 277]]</li></ul>
<h3>Kinetics and antagonism</h3>
<p>Clonidine is rapidly and almost completely absorbed orally, with a bioavailability of about 100%. [[K3 s. 277]] Protein binding is 20%, the volume of distribution is about 2 L.kg⁻¹ and the elimination half-life is 9–18 hours. [[K3 s. 277]] About 50% is converted to inactive metabolites in the liver and the remainder is excreted unchanged in the urine; the dose should be reduced when renal function is impaired. [[K3 s. 277]]</p>
<p><b>Atipamezole</b> is a selective α₂ antagonist that crosses the blood–brain barrier and reverses the sedation and analgesia of clonidine and dexmedetomidine. [[K3 s. 277]] It is clinically useful that its elimination half-life (2 hours) is similar to that of dexmedetomidine. [[K3 s. 277]]</p>
<p class="note plain">Of the other antihypertensive groups, diuretics are covered in Chapter 22, adrenoceptor antagonists in Chapter 14 and calcium channel antagonists in Chapter 16. [[K3 s. 277]]</p>
</section>
<section class="wrap blk ders-sec" id="a17-p1">
<h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="far17-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far17-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far17-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a17-p2">
<h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>How would you compare ramipril with losartan in hypertension? Start from their targets and explain dry cough, renal risk and the perioperative approach.</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Ramiprilat competitively inhibits ACE, whereas losartan blocks AT₁ and preserves AT₂. [[K3 s. 271–273]]</li>
<li>Accumulation of bradykinin with ACE inhibition may explain the dry cough; with losartan, bradykinin breakdown continues. [[K3 s. 271–272]]</li>
<li>When perfusion is low, maintenance of efferent arteriolar pressure depends on angiotensin II, and loss of this support may lead to renal failure. [[K3 s. 271]] Bilateral renal artery stenosis is a contraindication for both drugs. [[K3 s. 273]]</li>
<li>Because the incidence of perioperative hypotension increases, both groups are often withheld. [[K3 s. 270]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw the pathway from angiotensinogen to AT₁ and the bradykinin arm of ACE, and mark the targets of the two drugs. [[K3 s. 269–273]]</div>
<div class="note plain"><b>Likely follow-up questions.</b> Why does renin rise on losartan? [[K3 s. 272]] What risk does a potassium-sparing diuretic carry with ramipril? [[K3 s. 271]] How might abrupt withdrawal of clonidine affect pressure? [[K3 s. 276]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a17-ozet">
<h2>Summary</h2><ul class="ozet">
<li>ACE forms angiotensin II and inactivates bradykinin, while losartan blocks AT₁. [[K3 s. 269]] [[K3 s. 272]]</li>
<li>With ramipril, afterload falls more than preload, and with low renal perfusion the efferent arteriolar support is lost. [[K3 s. 271]]</li>
<li>The entry of guanethidine into the neurone depends on uptake 1, and metirosine inhibits tyrosine hydroxylase. [[K3 s. 274]]</li>
<li>Methyldopa and clonidine reduce central sympathetic tone, and the spinal action of clonidine contributes to analgesia. [[K3 s. 275–276]]</li>
<li>Atipamezole reverses the sedative and analgesic effects of clonidine and dexmedetomidine. [[K3 s. 277]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="17"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/16b">← 16b · Calcium channel antagonists and other vasodilators</a><a href="#/dersler/farmakoloji/18a">Next: 18a · Hypnotics and anxiolytics →</a></nav>
</section>`,
};
