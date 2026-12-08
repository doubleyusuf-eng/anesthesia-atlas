VERI.sorular = VERI.sorular || {};
VERI.sorular['far14b-1'] = {
  no: 1, kok: 'Receptor profile and systemic effects of β-blockers', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 229–231]]',
  onermeler: [
    { t: 'Atenolol spares β₂ receptors even at high doses.', d: false, n: 'β₂ antagonism can also be seen with cardioselective drugs at high doses. [[K3 s. 229]]' },
    { t: 'Partial agonist activity can produce a sympathomimetic effect at low catecholamine levels.', d: true, n: 'Partial stimulation is expected when sympathetic tone is low and antagonism when it is high. [[K3 s. 230]]' },
    { t: 'β blockade shortens conduction time in the AV node.', d: false, n: 'Conduction time in the AV node is prolonged. [[K3 s. 230]]' },
    { t: 'Bradycardia leaves more time for diastolic coronary perfusion.', d: true, n: 'A longer diastolic perfusion time increases oxygen delivery. [[K3 s. 230]]' },
    { t: 'Juxtaglomerular β₁ blockade increases renin release.', d: false, n: 'Renin release falls, and the effects of angiotensin II then weaken. [[K3 s. 231]]' },
  ],
};
VERI.sorular['far14b-2'] = {
  no: 2, kok: 'Kinetics and administration of cardioselective drugs', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 232–234]]',
  onermeler: [
    { t: 'The active metabolite of acebutolol is less cardioselective than the parent drug.', d: true, n: 'The metabolite has lower cardioselectivity and a longer half-life. [[K3 s. 232]]' },
    { t: 'Atenolol is eliminated largely by hepatic metabolism.', d: false, n: 'Atenolol is excreted in the urine without significant metabolism. [[K3 s. 232]]' },
    { t: 'The esmolol preparation containing 2.5 g in 10 mL is diluted before infusion.', d: true, n: 'This preparation is diluted and given as an infusion at 50–200 μg.kg⁻¹.min⁻¹. [[K3 s. 233]]' },
    { t: 'Red cell esterases are responsible for the hydrolysis of esmolol.', d: true, n: 'Red cell esterases break down esmolol rapidly. [[K3 s. 234]]' },
    { t: 'Continuous administration reduces the oral bioavailability of metoprolol.', d: false, n: 'Oral bioavailability rises from 50% to 70% during continuous administration. [[K3 s. 234]]' },
  ],
};
VERI.sorular['far14b-3'] = {
  no: 3, kok: 'Propranolol, sotalol and labetalol', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 234–236]]',
  onermeler: [
    { t: 'The S-isomer of propranolol blocks the peripheral conversion of T₄ to T₃.', d: false, n: 'The R-isomer is responsible for this effect. [[K3 s. 234]]' },
    { t: 'Heparin can reduce the protein binding of propranolol.', d: true, n: 'Propranolol is highly protein bound, but heparin can reduce the bound fraction. [[K3 s. 235]]' },
    { t: 'The L-isomer of sotalol shows class II and class III activity.', d: true, n: 'The D-isomer provides class III activity, while the L-isomer also produces β blockade. [[K3 s. 235]]' },
    { t: 'With sotalol, the risk of torsades de pointes increases when the QT interval is prolonged.', d: true, n: 'This arrhythmia is more common with QT prolongation, high doses and electrolyte disturbances. [[K3 s. 235]]' },
    { t: 'The predominance of β blockade over α₁ blockade is greater with intravenous labetalol than with oral labetalol.', d: true, n: 'The α₁:β blockade ratio is 1:3 by the oral route and 1:7 by the IV route. [[K3 s. 235]]' },
  ],
};

const A14B_NAV = [
  ['profil', 'Receptor profile'], ['sistem', 'Organ effects'], ['kinetik', 'Kinetics'],
  ['selektif', 'Cardioselective drugs'], ['rasemik', 'Propranolol and sotalol'], ['kombine', 'Labetalol'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

const A14B_PROFIL = [
  ['Atenolol and esmolol', '++', '−', '−'], ['Metoprolol', '++', '−', '+'],
  ['Acebutolol', '+', '+', '+'], ['Pindolol', '−', '++', '+'], ['Propranolol', '−', '−', '++'],
  ['Sotalol', '−', '−', '−'], ['Timolol', '−', '+', '+'], ['Labetalol', '−', '±', '+'],
];
const A14B_KINETIK = [
  ['Acebutolol', '++', '6', 'Hepatic metabolism and renal excretion', 'Present'],
  ['Atenolol', '+', '7', 'Renal', 'Absent'], ['Esmolol', '+++', '0.15', 'Hydrolysis¹', 'Absent'],
  ['Metoprolol', '+++', '3–7', 'Hepatic metabolism', 'Absent'],
  ['Oxprenolol', '+++', '2', 'Hepatic metabolism', 'Absent'], ['Pindolol', '++', '4', 'Hepatic metabolism', 'Absent'],
  ['Propranolol', '+++', '4', 'Hepatic metabolism', 'Present'], ['Sotalol', '+', '15', 'Renal', 'Absent'],
  ['Timolol', '+++', '4', 'Hepatic metabolism and renal excretion', 'Absent'], ['Labetalol', '+++', '5', 'Hepatic metabolism', 'Absent'],
];

SAYFALAR['dersler/farmakoloji/14b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 3 · Chapter 14 · Lesson 14b', baslik: 'β-adrenoceptor antagonists',
  lede: 'In angina, a slower heart rate and reduced contractility improve the balance between myocardial oxygen supply and demand. [[K3 s. 230]] If ventricular function is poor, the same blockade can precipitate heart failure. [[K3 s. 229–230]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A14B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a14b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a14b-profil">
  <h2>Receptor profile</h2>
  <p class="intro">All β-blockers are competitive antagonists. [[K3 s. 229]] The differences between them are determined by receptor selectivity, intrinsic sympathomimetic activity and membrane stabilisation. [[K3 s. 229]]</p>
  <div class="viz"><div class="viz-head"><h3>When does the effect of a partial agonist change direction?</h3></div><div data-viz="a14b_tonus"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · Gold represents the catecholamine and green the partial agonist. Compare the arcs below the receptor. [[K3 s. 230]]</p></div>
  <p>Even when a partial agonist binds with sufficient affinity, it cannot reach the maximal response of a full agonist. [[K3 s. 230]] In patients with mild heart failure, these drugs are theoretically less likely to cause bradycardia or precipitate heart failure. [[K3 s. 230]] In severe failure they should not be used, because they would lower cardiac output further. [[K3 s. 230]]</p>
  <div class="tbl-wrap a14b-tablo"><table class="tbl"><caption>Profiles by β₁ selectivity · − absent, + and ++ increasing degree, ± sign as in the book [[K3 s. 230]]</caption><thead><tr><th>Drug</th><th>β₁ selectivity</th><th>Partial agonism</th><th>Membrane stabilisation</th></tr></thead><tbody>
  ${A14B_PROFIL.map(([ad, b, isa, ms]) => `<tr><th scope="row">${ad}</th><td data-label="β₁ selectivity">${b}</td><td data-label="Partial agonism">${isa}</td><td data-label="Membrane stabilisation"><span>${ms} [[K3 s. 230]]</span></td></tr>`).join('')}
  </tbody></table></div>
  <div class="note"><b>Atlas note.</b> The book shows both activities as "+" for timolol. Timolol has no clinically significant intrinsic sympathomimetic or membrane-stabilising activity.</div>
  <ul class="ozet">
    <li><b>Selectivity.</b> In the appropriate patient the benefit comes from β₁ blockade, whereas β₂ blockade causes unwanted effects. [[K3 s. 229]] Atenolol, metoprolol and esmolol are relatively cardioselective, but may also block β₂ at high doses. [[K3 s. 229]]</li>
    <li><b>Dose and duration.</b> Membrane stabilisation requires higher doses than those encountered in vivo, so its clinical importance is probably small. [[K3 s. 230]] With long-term treatment the number of β-adrenoceptors may increase. [[K3 s. 229]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a14b-sistem">
  <h2>Oxygen balance in the heart and effects on other organs</h2>
  <p class="intro">Negative chronotropy increases oxygen delivery, and negative inotropy reduces oxygen demand. [[K3 s. 230]]</p>
  <div class="viz"><div class="viz-head"><h3>From coronary perfusion to oxygen balance</h3></div><div data-viz="a14b_denge"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · Beneficial and opposing effects in the myocardium. [[K3 s. 230]]</p></div>
  <p>Automaticity of the SA node falls and AV conduction time is prolonged. [[K3 s. 230]] Although prolonged systolic ejection, ventricular dilatation and increased coronary resistance adversely affect the balance, the overall effect is beneficial in angina and around infarction. [[K3 s. 230]] If ventricular function is poor, all β-blockers can precipitate severe failure, so great care is needed. [[K3 s. 229–230]]</p>
  <h3>When are they used?</h3>
  <ul class="ozet">
    <li><b>Heart and circulation.</b> Hypertension, angina and the period around myocardial infarction are the common indications. [[K3 s. 229]] As class II antiarrhythmics they are used particularly for arrhythmias associated with high catecholamine levels. [[K3 s. 230–231]]</li>
    <li><b>Tachycardia and spasm.</b> In phaeochromocytoma they prevent the reflex tachycardia of α blockade, and in hypertrophic obstructive cardiomyopathy they control infundibular spasm. [[K3 s. 229]] Esmolol is used to suppress the response to laryngoscopy and extubation. [[K3 s. 229]]</li>
    <li><b>Other uses.</b> Propranolol is used in hyperthyroidism and topical β-blockers in glaucoma. [[K3 s. 229]] Migraine prophylaxis and anxiety associated with high catecholamine levels are also indications. [[K3 s. 229]]</li>
  </ul>
  <h3>Explore the effects by organ system</h3>
  <dl class="a14b-profil">
    <dt>Blood pressure and peripheral circulation</dt><dd>The mechanism of blood pressure control is not fully known; reductions in heart rate and cardiac output and inhibition of the renin–angiotensin system probably play a role. [[K3 s. 231]] Juxtaglomerular β₁ blockade reduces renin, so angiotensin II-mediated vasoconstriction and aldosterone production fall. [[K3 s. 231]]</dd>
    <dd>Baroreceptors may be reset to a lower pressure, and some drugs may act centrally. [[K3 s. 231]] The book states that presynaptic β₂ receptors may suppress noradrenaline release. [[K3 s. 231]] The hypertensive effect of vasoconstriction due to peripheral β₂ blockade appears small, but the circulation may be impaired and the hands may become cold. [[K3 s. 231]]</dd>
    <dd><div class="note"><b>Atlas note.</b> The book attributes the reduction in noradrenaline release to the presynaptic β₂ receptor. Presynaptic β₂ stimulation facilitates release, and blockade reduces this facilitating effect.</div></dd>
    <dt>Bronchi</dt><dd>At sufficient doses every β-blocker precipitates bronchospasm through β₂ antagonism. [[K3 s. 231]] In asthma, atenolol, esmolol or metoprolol are preferred, but great care is still needed. [[K3 s. 231]]</dd>
    <dt>Glucose and lipids</dt><dd>Glycaemic control involves the liver, pancreas, adipose tissue, α and β receptors, and insulin, glucagon and catecholamines. [[K3 s. 231]] Non-selective blockade may raise resting blood glucose in people with diabetes and hypertension and may blunt the normal response to exercise and hypoglycaemia. [[K3 s. 231]]</dd>
    <dd>The book states that non-selective drugs should not be used together with hypoglycaemic agents. [[K3 s. 231]] β blockade can mask the signs of hypoglycaemia, and can raise triglycerides and lower high-density lipoproteins. [[K3 s. 231]]</dd>
    <dt>Brain, eye and gastrointestinal tract</dt><dd>Depression, hallucinations, nightmares, paranoia and fatigue are more likely with lipophilic metoprolol and propranolol. [[K3 s. 231]] Intraocular pressure falls, probably because aqueous humour production is reduced. [[K3 s. 231]] Dry mouth and gastrointestinal complaints may occur. [[K3 s. 231]]</dd>
  </dl>

</section>
<section class="wrap blk ders-sec" id="a14b-kinetik">
  <h2>From absorption to elimination</h2>
  <p class="intro">Lipid solubility underlies the differences between β-blockers in intestinal absorption, hepatic metabolism and entry into the brain. [[K3 s. 231]]</p>
  <div class="viz"><div class="viz-head"><h3>In which drugs do absorption and oral bioavailability diverge?</h3></div><div data-viz="a14b_kinetik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">On the dashed line, absorption and oral bioavailability are equal. [[K3 s. 233]]</p></div>
  <p>Drugs with low lipid solubility, such as atenolol, are poorly absorbed from the gut, have limited hepatic metabolism and are mostly excreted unchanged in the urine. [[K3 s. 231]] Lipophilic drugs are well absorbed, extensively metabolised in the liver and, because of their shorter half-lives, are given more often. [[K3 s. 231]] Their passage across the blood–brain barrier can cause sedation and nightmares, while protein binding varies between drugs. [[K3 s. 231]]</p>
  <div class="tbl-wrap a14b-tablo"><table class="tbl"><caption>Elimination and active metabolites [[K3 s. 233]]</caption><thead><tr><th>Drug</th><th>Lipid solubility</th><th>Half-life (hours)</th><th>Clearance route</th><th>Active metabolite</th></tr></thead><tbody>
  ${A14B_KINETIK.map(([ad, lipit, omur, yol, aktif]) => `<tr><th scope="row">${ad}</th><td data-label="Lipid solubility">${lipit}</td><td data-label="Half-life (h)">${omur}</td><td data-label="Route of clearance">${yol}</td><td data-label="Active metabolite"><span>${aktif} [[K3 s. 233]]</span></td></tr>`).join('')}
  </tbody></table></div>
  <p>¹ The table labels esmolol clearance as "plasma hydrolysis". [[K3 s. 233]] The main text gives the site of breakdown as the red cell and the enzyme as red cell esterase. [[K3 s. 234]]</p>
</section>
<section class="wrap blk ders-sec" id="a14b-selektif">
  <h2>Cardioselective drugs</h2>
  <p class="intro">Acebutolol is used only orally and esmolol only intravenously. [[K3 s. 232–234]] Esmolol has a rapid onset and offset of action. [[K3 s. 233]]</p>
  <div class="tbl-wrap a14b-tablo"><table class="tbl"><caption>Esmolol preparations and administration [[K3 s. 233]]</caption><thead><tr><th>Amount in 10 mL</th><th>Administration</th></tr></thead><tbody><tr><th scope="row">2.5 g</th><td data-label="Administration">Diluted and given as an infusion, 50–200 μg.kg⁻¹.min⁻¹.</td></tr><tr><th scope="row">100 mg</th><td data-label="Administration">10 mg boluses titrated to effect.</td></tr></tbody></table></div>
  <div class="viz"><div class="viz-head"><h3>How much esmolol remains after one half-life?</h3></div><div data-viz="a14b_esmolol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curve is a mathematical model of elimination after a single dose. The half-life from the main text has been used. [[K3 s. 234]]</p></div>
  <p>Esmolol is used in the short-term treatment of perioperative tachycardia and hypertension and in acute supraventricular tachycardia. [[K3 s. 233]]</p>
  <h3>Esmolol</h3><ul class="ozet">
    <li>Despite its high lipophilicity and β₁ selectivity, it has no intrinsic sympathomimetic activity or membrane-stabilising effect. [[K3 s. 233]] Protein binding is 60% and the volume of distribution is 3.5 L.kg⁻¹. [[K3 s. 234]]</li>
    <li>Red cell esterases form mainly an inactive acid metabolite with a long half-life, and methyl alcohol. [[K3 s. 234]] Rapid hydrolysis limits the half-life of esmolol to 10 minutes. [[K3 s. 234]]</li>
    <li>The short duration of action limits the heart failure and bronchospasm it might trigger. [[K3 s. 234]] It irritates veins, and extravasation can lead to tissue necrosis. [[K3 s. 234]]</li>
    <li>The book states that the effect of suxamethonium is not prolonged, because the esterase that breaks down esmolol differs from plasma cholinesterase. [[K3 s. 234]]</li>
  </ul>
  <div class="note"><b>Atlas note.</b> The book says that esmolol does not prolong the effect of suxamethonium. With concurrent use, the neuromuscular block produced by suxamethonium may be prolonged.</div>
  <h3>Acebutolol</h3><ul class="ozet">
    <li>It is relatively β₁ selective, with limited partial agonism and some membrane stabilisation. [[K3 s. 232]] The adult oral dose is 400 mg twice daily, up to 1.2 g.day⁻¹ if needed. [[K3 s. 232]]</li>
    <li>Its moderate-to-high lipophilicity gives good absorption, but marked first-pass metabolism limits bioavailability to 40%. [[K3 s. 232]] It does not cross the blood–brain barrier to any appreciable extent. [[K3 s. 232]]</li>
    <li>The active metabolite formed in the liver (spelt "diacetol" in the book) has a longer half-life and lower cardioselectivity. [[K3 s. 232]] Both are excreted in the bile and may undergo enterohepatic circulation. [[K3 s. 232]] Because they are also excreted in the urine, the dose should be reduced when renal function is impaired. [[K3 s. 232]]</li>
  </ul>
  <h3>Atenolol</h3><ul class="ozet">
    <li><b>Presentation.</b> 25–100 mg tablets, 5 mg.mL⁻¹ syrup and a colourless IV solution containing 5 mg in 10 mL. [[K3 s. 232]]</li>
    <li><b>Dose.</b> Orally 50–100 mg.day⁻¹, or 2.5 mg by slow IV injection. [[K3 s. 232]] The IV dose can be repeated up to a total of 10 mg, and an infusion may follow. [[K3 s. 232]]</li>
    <li><b>Kinetics.</b> Absorption is incomplete, metabolism is negligible, oral bioavailability is 45% and protein binding is 5%. [[K3 s. 232]] Because it is excreted unchanged in the urine, the dose should be reduced when renal function is impaired. [[K3 s. 232]] Its effect appears longer than expected from its 7-hour half-life. [[K3 s. 232]]</li>
  </ul>
  <h3>Metoprolol</h3><ul class="ozet">
    <li><b>Use.</b> It has no partial agonist activity. [[K3 s. 234]] Early use in infarction reduces infarct size and the frequency of ventricular fibrillation. [[K3 s. 234]] It is used in hypertension, as adjunctive treatment in thyrotoxicosis and for migraine prophylaxis. [[K3 s. 234]]</li>
    <li><b>Dose.</b> 50–200 mg daily; in arrhythmia or infarction up to 5 mg can be given IV. [[K3 s. 234]]</li>
    <li><b>Kinetics.</b> The main text describes absorption as rapid and complete. [[K3 s. 234]] Because of first-pass metabolism, oral bioavailability remains at 50%, rises to 70% with continuous administration and is increased by food. [[K3 s. 234]]</li>
    <li>Genetic differences between fast and slow hydroxylators can produce half-life profiles of 3 and 7 hours. [[K3 s. 233–234]] Owing to its lipophilicity it enters the brain and breast milk, and is 20% bound to plasma proteins. [[K3 s. 234]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a14b-rasemik">
  <h2>Propranolol and sotalol</h2>
  <p class="intro">Both drugs are non-selective β-blockers, show no partial agonism and exist as racemic mixtures. [[K3 s. 234–235]]</p>
  <div class="tbl-wrap a14b-tablo"><table class="tbl"><caption>Isomers of racemic β-blockers [[K3 s. 234–235]]</caption><thead><tr><th>Drug</th><th>Isomer</th><th>Effect</th></tr></thead><tbody><tr><th scope="row">Propranolol</th><td data-label="Isomer">S</td><td data-label="Effect">Most of the drug's effects.</td></tr><tr><th scope="row">Propranolol</th><td data-label="Isomer">R</td><td data-label="Effect">Blockade of peripheral T₄ → T₃ conversion.</td></tr><tr><th scope="row">Sotalol</th><td data-label="Isomer">D</td><td data-label="Effect">Class III antiarrhythmic effect.</td></tr><tr><th scope="row">Sotalol</th><td data-label="Isomer">L</td><td data-label="Effect">Class III and class II (β blockade) effects.</td></tr></tbody></table></div>
  <div class="viz"><div class="viz-head"><h3>Which isomer is responsible for each effect?</h3></div><div data-viz="a14b_izomer"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative · The symbols represent four different groups. When the centres overlap, compare the direction of the filled wedges pointing forwards. [[K3 s. 234–235]]</p></div>
  <p>At therapeutic concentrations propranolol shows all the systemic effects of the group. [[K3 s. 234]] Because it blocks both the action of thyroid hormones and the peripheral T₄ → T₃ conversion, it is preferred in thyrotoxicosis. [[K3 s. 234]]</p>
  <h3>Propranolol</h3><ul class="ozet">
    <li><b>Other uses.</b> Hypertension, angina, essential tremor and migraine prophylaxis. [[K3 s. 234]]</li>
    <li><b>Dose.</b> IV 0.5 mg doses are titrated to effect up to 10 mg. [[K3 s. 234]] The oral dose is 160–320 mg daily; in thyrotoxicosis more may be needed because of increased clearance. [[K3 s. 234]]</li>
    <li><b>Kinetics.</b> It is well absorbed because of its lipophilicity, but extensive first-pass metabolism lowers bioavailability to 30%. [[K3 s. 234]] Heparin can reduce its high protein binding. [[K3 s. 235]]</li>
    <li>The liver metabolises the R-isomer faster than the S-isomer, and 4-hydroxypropranolol is partly active. [[K3 s. 235]] Although elimination is hepatic, it is impaired in renal failure by an unknown mechanism. [[K3 s. 235]] The effect lasts longer than expected from its 4-hour half-life. [[K3 s. 235]]</li>
  </ul>
  <h3>Sotalol</h3><ul class="ozet">
    <li><b>Rhythm control.</b> It is used in ventricular tachyarrhythmias and for prophylaxis of paroxysmal supraventricular tachycardia after DC cardioversion. [[K3 s. 235]] If sinus rhythm reverts to atrial fibrillation, the ventricular rate is also well controlled. [[K3 s. 235]]</li>
    <li><b>Limits of use.</b> The Committee on Safety of Medicines, as quoted in the book, states that sotalol should not be used in angina, hypertension, thyrotoxicosis or around infarction. [[K3 s. 235]]</li>
    <li><b>Dose.</b> Orally 80–160 mg twice daily, or IV 50–100 mg over 20 minutes. [[K3 s. 235]]</li>
    <li><b>Adverse effects.</b> The most serious risk is torsades de pointes, seen in fewer than 2% of those treated for sustained ventricular tachycardia or fibrillation. [[K3 s. 235]] High dose, long QT and electrolyte disturbances increase the risk. [[K3 s. 235]] It can also precipitate heart failure. [[K3 s. 235]]</li>
    <li><b>Kinetics.</b> In the table, absorption and bioavailability are each 85%. [[K3 s. 233]] In the main text, absorption is complete and oral bioavailability is above 90%. [[K3 s. 235]] It is not protein bound and not metabolised; about 90% is excreted unchanged in the urine and the remainder in the bile. [[K3 s. 235]] In renal impairment its clearance falls markedly. [[K3 s. 235]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a14b-kombine">
  <h2>Combined α and β blockade with labetalol</h2>
  <p class="intro">Labetalol blocks α₁ receptors selectively and β receptors non-selectively. [[K3 s. 235]] Its four stereoisomers, arising from two asymmetric centres, are present in equal proportions. [[K3 s. 235]] The α₁ effect is probably provided by the SR isomer and the β blockade by the RR isomer. [[K3 s. 235]]</p>
  <div class="viz"><div class="viz-head"><h3>How does the route of administration change the blockade ratio?</h3></div><div data-viz="a14b_labetalol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Dashed lines show the baseline vessel diameter. The dots below compare the relative blockade for the same route of administration. [[K3 s. 235]]</p></div>
  <p>α₁ blockade dilates peripheral vessels, while β blockade prevents reflex tachycardia. [[K3 s. 236]] Myocardial afterload and oxygen requirement fall, which is beneficial in angina. [[K3 s. 236]]</p>
  <ul class="ozet">
    <li><b>IV.</b> The colourless solution contains labetalol 5 mg.mL⁻¹. [[K3 s. 236]] In hypertensive crises and to facilitate hypotension during anaesthesia, IV doses of 5–20 mg are titrated up to a total of 200 mg. [[K3 s. 236]]</li>
    <li><b>Oral.</b> 50–400 mg tablets are used in hypertension accompanying angina and in hypertension of pregnancy. [[K3 s. 236]] 100–800 mg is given twice daily, and the daily dose can be increased to a maximum of 2.4 g. [[K3 s. 236]]</li>
    <li><b>Kinetics.</b> Although labetalol is well absorbed, its oral bioavailability is 25% because of marked hepatic first-pass metabolism. [[K3 s. 236]] It can increase markedly with age and food. [[K3 s. 236]] It is 50% bound to protein and is converted in the liver to several inactive conjugates. [[K3 s. 236]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a14b-p1">
  <h2>Part I · Multiple true–false</h2><p>Answer each statement independently.</p>
  <div class="viz"><div data-viz="mtf" data-q="far14b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far14b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far14b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a14b-p2">
  <h2>Part II · SOE 2 (pharmacology)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Describe the effect of esmolol in perioperative tachycardia and hypertension, its methods of administration, and why its effect is short-lived. How do the vascular and cardiac effects of labetalol differ?</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Esmolol is relatively β₁ selective. [[K3 s. 233]] β blockade reduces SA automaticity and contractility and prolongs AV conduction time. [[K3 s. 230]]</li>
    <li>With its rapid onset and offset, it is used in the short-term treatment of perioperative tachycardia and hypertension. [[K3 s. 233]]</li>
    <li>The preparation containing 2.5 g in 10 mL is diluted and given as an infusion at 50–200 μg.kg⁻¹.min⁻¹. [[K3 s. 233]] The preparation containing 100 mg in 10 mL is titrated in 10 mg boluses. [[K3 s. 233]]</li>
    <li>Red cell esterases provide rapid hydrolysis, and the half-life is 10 minutes. [[K3 s. 234]]</li>
    <li>Labetalol causes vasodilatation through peripheral α₁ blockade and prevents reflex tachycardia through β blockade, and myocardial afterload and oxygen requirement fall. [[K3 s. 236]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Show which IV preparation of esmolol is used for infusion and which for bolus injection. Alongside them, show hydrolysis in red cells. [[K3 s. 233–234]] For labetalol, link α₁ blockade to vessel diameter and β blockade to reflex tachycardia. [[K3 s. 236]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Why does cardioselectivity not provide absolute safety in asthma? [[K3 s. 229–231]] What can extravasation of esmolol lead to? [[K3 s. 234]] How does the α₁:β ratio of labetalol change with the route of administration? [[K3 s. 235]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a14b-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>A partial agonist may act as a stimulant at low sympathetic tone and as an antagonist at high tone. [[K3 s. 230]]</li>
    <li>In angina, a slower rate lengthens perfusion time, and reduced contractility lowers oxygen requirement. [[K3 s. 230]]</li>
    <li>Atenolol is excreted unchanged in the urine. [[K3 s. 232]] Esmolol is hydrolysed rapidly by red cell esterases. [[K3 s. 234]]</li>
    <li>The R-isomer of propranolol blocks peripheral T₄ → T₃ conversion. [[K3 s. 234]] The L-isomer of sotalol has class II and III effects. [[K3 s. 235]]</li>
    <li>For labetalol the α₁:β blockade ratio is 1:3 by the oral route and 1:7 by the IV route. [[K3 s. 235]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="14b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/14a">← 14a · α-adrenoceptor antagonists</a><a href="#/dersler/farmakoloji/15a">Next: 15a · Arrhythmias, classification and drugs for supraventricular tachyarrhythmias →</a></nav>
</section>`,
};
