VERI.sorular = VERI.sorular || {};
VERI.sorular['far14a-1'] = {
  no: 1, kagit: 'Paper A · Pharmacology', kok: 'α-adrenoceptor stimulation and phentolamine', kaynak: '[[K3 s. 226–227]]',
  onermeler: [
    { t: 'Presynaptic α₂ stimulation increases noradrenaline release.', d: false, n: 'Presynaptic α₂ stimulation suppresses release. [[K3 s. 227]]' },
    { t: 'The α₁ affinity of phentolamine is three times its α₂ affinity.', d: true, n: 'Phentolamine blocks both receptors and has three times as much affinity for α₁ as for α₂. [[K3 s. 226]]' },
    { t: 'Intravenous phentolamine takes effect in 1–2 minutes.', d: true, n: 'After IV administration, the effect begins in 1–2 min and lasts 5–20 min. [[K3 s. 226]]' },
    { t: 'Phentolamine reduces gut motility.', d: false, n: 'Gastrointestinal secretion and motility increase. [[K3 s. 226]]' },
    { t: 'Phentolamine suppresses insulin secretion.', d: false, n: 'Insulin secretion increases and hypoglycaemia may develop. [[K3 s. 227]]' }
  ]
};
VERI.sorular['far14a-2'] = {
  no: 2, kagit: 'Paper A · Pharmacology', kok: 'Mechanism and clinical effects of phenoxybenzamine', kaynak: '[[K3 s. 227–228]]',
  onermeler: [
    { t: 'The reactive intermediate binds covalently to the α-adrenoceptor.', d: true, n: 'Covalent binding of the intermediate to the receptor produces irreversible blockade. [[K3 s. 227]]' },
    { t: 'In phaeochromocytoma, preoperative use allows the intravascular volume to expand.', d: true, n: 'The aim of preoperative use is to allow the intravascular compartment to expand. [[K3 s. 227]]' },
    { t: 'The maximum effect of an intravenous dose is seen in 1–2 minutes.', d: false, n: 'The effect of intravenous phenoxybenzamine peaks at 1 hour. [[K3 s. 228]]' },
    { t: 'In overdose, adrenaline may worsen hypotension.', d: true, n: 'Unopposed β effects worsen hypotension and tachycardia. [[K3 s. 228]]' },
    { t: 'Convulsions have been reported after rapid intravenous infusion.', d: true, n: 'Marked sedation is usual, and convulsions have also been reported after rapid intravenous infusion. [[K3 s. 228]]' }
  ]
};
VERI.sorular['far14a-3'] = {
  no: 3, kagit: 'Paper A · Pharmacology', kok: 'Prazosin and yohimbine', kaynak: '[[K3 s. 228–229]]',
  onermeler: [
    { t: 'Prazosin can cause syncope with the first dose.', d: true, n: 'Severe postural hypotension and syncope may occur after the first dose. [[K3 s. 228]]' },
    { t: 'Prazosin is excreted mainly in the urine.', d: false, n: 'Prazosin is excreted largely in bile. [[K3 s. 229]]' },
    { t: 'Prazosin can cause false positives in urinary VMA screening.', d: true, n: 'Urinary screening for VMA and MHPG may give false positives. [[K3 s. 228]]' },
    { t: 'Yohimbine is a selective α₁ antagonist.', d: false, n: 'Yohimbine produces selective α₂ blockade. [[K3 s. 229]]' },
    { t: 'Yohimbine blocks the hypotensive response to clonidine in vitro.', d: true, n: 'Blockade of the hypotensive response to clonidine has been demonstrated in vitro. [[K3 s. 229]]' }
  ]
};

const A14A_NAV = [
  ['reseptor', 'Receptors'], ['fentolamin', 'Phentolamine'], ['fenoksibenzamin', 'Phenoxybenzamine'],
  ['selektif', 'Selective blockade'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary']
];

SAYFALAR['dersler/farmakoloji/14a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 3 · Chapter 14 · Lesson 14a', baslik: 'α-adrenoceptor antagonists',
  lede: 'α-blockers prevent the effects of sympathomimetic drugs at α-adrenoceptors. [[K3 s. 226]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A14A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a14a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a14a-reseptor">
<h2>Which receptor, which response?</h2>
<p class="intro">The effect of α₂ stimulation depends on whether the receptor is presynaptic or postsynaptic. [[K3 s. 227]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Receptor stimulated</th><th>Response</th></tr></thead><tbody>
<tr><td>Postsynaptic α₁</td><td>Vessels constrict, the pupil dilates and the bladder sphincter contracts. [[K3 s. 227]]</td></tr>
<tr><td>Postsynaptic α₂</td><td>Platelets aggregate. Hyperpolarisation occurs in some central nervous system neurones. [[K3 s. 227]]</td></tr>
<tr><td>Presynaptic α₂</td><td>Noradrenaline release is suppressed. [[K3 s. 227]]</td></tr>
</tbody></table></div>
<div class="viz"><div class="viz-head"><h3>When the receptor is stimulated</h3></div><div data-viz="a14a_uyari"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · Responses to stimulation. [[K3 s. 227]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Blockade</th><th>Drug</th></tr></thead><tbody>
<tr><td>Non-selective (α₁ and α₂)</td><td>Phentolamine and phenoxybenzamine [[K3 s. 226]]</td></tr>
<tr><td>Selective α₁</td><td>Prazosin [[K3 s. 226]]</td></tr>
<tr><td>Selective α₂</td><td>Yohimbine [[K3 s. 226]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="a14a-fentolamin">
<h2>Phentolamine</h2><p class="intro">Described as an imidazolone, phentolamine is a competitive, non-selective α-blocker. [[K3 s. 226]] Its affinity for the α₁ receptor is three times its affinity for α₂. [[K3 s. 226]]</p>
<ul><li>α₁ blockade dilates vessels and lowers blood pressure. [[K3 s. 226]]</li><li>With α₂ blockade, noradrenaline release is facilitated, and heart rate and cardiac output rise. [[K3 s. 226]]</li></ul>
<div class="viz"><div class="viz-head"><h3>Why does cardiac output rise while pressure falls?</h3></div><div data-viz="a14a_fentolamin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · Effects of blocking each receptor. [[K3 s. 226]]</p></div>
<div class="a14a-kartlar"><div class="card"><h3>Presentation and timing</h3><ul>
<li>Each 1 mL of the clear, pale yellow solution contains 10 mg of phentolamine mesilate. [[K3 s. 226]]</li>
<li>The intravenous (IV) dose is titrated to effect within the range of 1–5 mg. [[K3 s. 226]] The effect begins in 1–2 min and lasts 5–20 min. [[K3 s. 226]]</li></ul></div>
<div class="card"><h3>Uses</h3><ul>
<li>Phentolamine is used in hypertensive crises due to excessive sympathomimetic use or a monoamine oxidase inhibitor–tyramine reaction. [[K3 s. 226]] In phaeochromocytoma, it is used particularly for hypertensive crises during tumour manipulation. [[K3 s. 226]]</li>
<li>It is used in the assessment of sympathetically mediated chronic pain. [[K3 s. 226]]</li>
<li>It has previously been used in pulmonary hypertension. [[K3 s. 226]] Injection into the corpus cavernosum has also been used for impotence due to erectile insufficiency. [[K3 s. 226]]</li></ul></div>
<div class="card"><h3>Other effects</h3><ul>
<li>Pulmonary artery pressure falls. [[K3 s. 226]]</li>
<li>The sulphite in the ampoule can cause a hypersensitivity reaction with acute bronchospasm in susceptible asthmatics. [[K3 s. 226]]</li>
<li>Gastrointestinal secretion and motility increase. [[K3 s. 226]]</li>
<li>The increase in insulin release may precipitate hypoglycaemia. [[K3 s. 227]]</li></ul></div></div>
<div class="note plain"><b>Atlas note.</b> The book calls phentolamine an imidazolone; chemically, phentolamine is an imidazoline derivative.</div></section>

<section class="wrap blk ders-sec" id="a14a-fenoksibenzamin">
<h2>Phenoxybenzamine</h2><p class="intro">Phenoxybenzamine is a long-acting, non-selective α-blocker with high α₁ affinity. [[K3 s. 227]]</p>
<div class="viz"><div class="viz-head"><h3>How does the blockade outlast the plasma half-life?</h3></div><div data-viz="a14a_bag"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · From binding to receptor replacement. [[K3 s. 227–228]]</p></div>
<p>Phenoxybenzamine also inhibits both neuronal and extraneuronal uptake of catecholamines. [[K3 s. 227]]</p>
<div class="a14a-kartlar"><div class="card"><h3>Preparation and administration</h3><ul>
<li>It is available as 10 mg capsules or as a clear, light straw-yellow injection solution containing phenoxybenzamine hydrochloride 100 mg/2 mL. [[K3 s. 227]] The solution contains ethyl alcohol, hydrochloric acid and propylene glycol. [[K3 s. 227]]</li>
<li>The oral starting dose is 10 mg. [[K3 s. 227]] The dose is increased daily until hypertension is controlled; the usual dose is 1–2 mg/kg/day. [[K3 s. 227]]</li>
<li>The usual IV dose is 1 mg/kg/day, given as a slow infusion through a central cannula in at least 200 mL of 0.9% saline. [[K3 s. 227]]</li></ul></div>
<div class="card"><h3>Uses</h3><ul>
<li>Before phaeochromocytoma surgery it allows the intravascular volume to expand. [[K3 s. 227]]</li>
<li>It is used perioperatively in some neonates undergoing cardiac surgery and in hypertensive crises. [[K3 s. 227]]</li>
<li>It is sometimes an adjunctive treatment in severe shock. [[K3 s. 227]]</li></ul></div>
<div class="card"><h3>Circulation and overdose</h3><ul>
<li>Hypotension may be orthostatic and reflex tachycardia is typical. [[K3 s. 228]] β-blockade may be needed to limit tachycardia. [[K3 s. 227]]</li>
<li>Cardiac output and skin and visceral blood flow increase. [[K3 s. 228]] Increased flow in the nasal mucosa causes nasal congestion. [[K3 s. 228]]</li>
<li>In overdose, noradrenaline is used. [[K3 s. 228]] The unopposed β effects of adrenaline worsen hypotension and tachycardia. [[K3 s. 228]]</li></ul></div>
<div class="card"><h3>Other effects</h3><ul>
<li>It usually causes marked sedation, and convulsions have been reported after rapid IV infusion. [[K3 s. 228]]</li>
<li>Miosis, impotence and contact dermatitis may occur. [[K3 s. 228]]</li></ul></div></div>
<h3>Kinetics of the non-selective blockers</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Property</th><th>Phentolamine</th><th>Phenoxybenzamine</th></tr></thead><tbody>
<tr><th>Absorption</th><td>Oral use is rare, bioavailability 20% [[K3 s. 227]]</td><td>Incomplete and variable absorption from the gut, oral bioavailability about 25% [[K3 s. 228]]</td></tr>
<tr><th>Half-life</th><td>Elimination 20 min [[K3 s. 227]]</td><td>About 24 h in plasma, maximum effect 1 h after an IV dose [[K3 s. 228]]</td></tr>
<tr><th>Metabolism and excretion</th><td>50% bound to plasma proteins, extensive metabolism, about 10% unchanged in urine [[K3 s. 227]]</td><td>Hepatic metabolism, excretion in urine and bile [[K3 s. 228]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="a14a-selektif">
<h2>Selective blockade · Prazosin and yohimbine</h2><p class="intro">Prazosin, a quinazoline derivative, is highly selective for α₁. [[K3 s. 228]] Yohimbine, in contrast, blocks the α₂ receptor. [[K3 s. 229]]</p>
<ul><li>With prazosin, arteries and veins dilate and systemic vascular resistance falls. The most marked fall is in diastolic pressure. [[K3 s. 228]]</li><li>With yohimbine, heart rate and blood pressure may increase. Orthostatic hypotension may also develop. [[K3 s. 229]]</li></ul>
<div class="viz"><div class="viz-head"><h3>How does the circulatory response change with the selected drug?</h3></div><div data-viz="a14a_selektif"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · Comparison of circulatory responses. [[K3 s. 228–229]]</p></div>
<div class="a14a-kartlar"><div class="card"><h3>Prazosin · Use and dose</h3><ul>
<li>It is used in essential hypertension, congestive cardiac failure, Raynaud's syndrome and benign prostatic hypertrophy. [[K3 s. 228]]</li>
<li>Tablets are 0.5–2 mg. [[K3 s. 228]] Treatment starts at 0.5 mg three times daily, and the daily dose may be increased up to 20 mg. [[K3 s. 228]]</li></ul></div>
<div class="card"><h3>Prazosin · Clinical effects</h3><ul>
<li>The first dose can cause severe postural hypotension and syncope. [[K3 s. 228]] In cardiac failure, cardiac output may increase as filling pressures fall. [[K3 s. 228]]</li>
<li>Relaxation of the trigone and bladder sphincter improves urine flow in benign prostatic hypertrophy. [[K3 s. 228]] Impotence and priapism have been reported. [[K3 s. 228]]</li>
<li>Fatigue, headache, vertigo and nausea diminish as treatment continues. [[K3 s. 228]]</li>
<li>Urinary screening for noradrenaline metabolites (VMA, MHPG) may give false-positive results when investigating phaeochromocytoma. [[K3 s. 228]]</li></ul></div>
<div class="card"><h3>Prazosin · Kinetics</h3><ul>
<li>Plasma concentration peaks about 90 min after an oral dose, and bioavailability is 50–80%. [[K3 s. 228]]</li>
<li>It is highly protein bound, mainly to albumin. [[K3 s. 228]] It is extensively metabolised in the liver by demethylation and conjugation. [[K3 s. 228–229]]</li>
<li>Some metabolites are active, and the plasma half-life is 3 h. [[K3 s. 229]] Because it is excreted mainly in bile, it can be used safely in renal impairment. [[K3 s. 229]]</li></ul></div>
<div class="card"><h3>Yohimbine · Origin and effects</h3><ul>
<li>It is the main alkaloid of the bark of the yohimbe tree, and the hydrochloride preparation has been used for impotence. [[K3 s. 229]]</li>
<li>It blocks the hypotensive response to clonidine in vitro. [[K3 s. 229]]</li>
<li>It has an antidiuretic effect and can cause anxiety and manic reactions. [[K3 s. 229]]</li>
<li>It is contraindicated in renal or hepatic disease. [[K3 s. 229]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="a14a-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="far14a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far14a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far14a-3"></div></div></section>
<section class="wrap blk ders-sec" id="a14a-p2"><h2>Part II · SOE 2 (pharmacology)</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Compare preoperative preparation for phaeochromocytoma surgery with the management of a hypertensive crisis during tumour manipulation. Which α-blocker would you choose in each case, and what property makes it suitable?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Before surgery, phenoxybenzamine allows the intravascular volume to expand. [[K3 s. 227]] β-blockade may be needed to limit reflex tachycardia. [[K3 s. 227]]</li>
<li>The irreversible blockade produced by the covalent bond can last 3 days while new receptors are synthesised. [[K3 s. 227–228]]</li>
<li>Phentolamine is used for the crisis during tumour manipulation. [[K3 s. 226]] After IV administration, competitive blockade begins in 1–2 min and lasts 5–20 min. [[K3 s. 226]]</li>
<li>IV phentolamine is titrated to response within the range 1–5 mg. [[K3 s. 226]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw two columns, one for α₁ and one for α₂. Link phentolamine, phenoxybenzamine, prazosin and yohimbine to the receptors they block. [[K3 s. 226]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> Why does adrenaline worsen the circulatory signs in phenoxybenzamine overdose? [[K3 s. 228]] What signs may be seen after the first dose of prazosin? [[K3 s. 228]]</div></div></section>
<section class="wrap blk ders-sec" id="a14a-ozet"><h2>Summary</h2><ul class="ozet">
<li>With phentolamine, α₁ blockade lowers pressure and α₂ blockade facilitates noradrenaline release. [[K3 s. 226]]</li>
<li>The covalent bond of phenoxybenzamine explains the long-lasting blockade. [[K3 s. 227–228]]</li>
<li>With prazosin, severe postural hypotension and syncope may occur with the first dose. [[K3 s. 228]]</li>
<li>Yohimbine increases heart rate and blood pressure, but can also cause orthostatic hypotension. [[K3 s. 229]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="14a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/13c">← 13c · Other inotropic agents</a><a href="#/dersler/farmakoloji/14b">Next: 14b · β-adrenoceptor antagonists →</a></nav></section>`
};
