VERI.sorular = VERI.sorular || {};
VERI.sorular['far16b-1'] = {
  no: 1, kok: 'Calcium channels and their antagonists', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 262–264]]',
  onermeler: [
    { t: 'T-type channels are found in ventricular myocardium.', d: false, n: 'False. T-type channels are found in the SA node and some vascular smooth muscle, not in ventricular myocardium. [[K3 s. 262]]' },
    { t: 'The L-isomer of verapamil shows affinity for nodal calcium channels.', d: true, n: 'True. Calcium channel blockade by the L-isomer is particularly marked in the SA and AV nodes. [[K3 s. 262]]' },
    { t: 'Nifedipine reduces coronary blood flow.', d: false, n: 'False. Reduced coronary artery tone increases flow. [[K3 s. 263]]' },
    { t: 'Nimodipine can cross the blood–brain barrier.', d: true, n: 'True. It is more lipid-soluble than nifedipine. [[K3 s. 264]]' },
    { t: 'Diltiazem shortens AV conduction time.', d: false, n: 'False. Diltiazem prolongs AV conduction time, but less than verapamil does. [[K3 s. 264]]' }
  ]
};
VERI.sorular['far16b-2'] = {
  no: 2, kok: 'Hydralazine, minoxidil and diazoxide', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 265–267]]',
  onermeler: [
    { t: 'With hydralazine, renal blood flow increases while urine output may fall.', d: true, n: 'True. Even though flow increases, fluid retention, oedema and reduced urine output are common. [[K3 s. 265]]' },
    { t: 'In fast acetylators, the half-life of hydralazine may fall to 45 minutes.', d: true, n: 'True. The half-life is usually 2–3 h but may be shorter in fast acetylators. [[K3 s. 265]]' },
    { t: 'The hypotensive effect of minoxidil is limited by its plasma half-life.', d: false, n: 'False. The half-life is 3 h, but the effect on blood pressure can last 3 days. [[K3 s. 266]]' },
    { t: 'Diazoxide increases insulin secretion.', d: false, n: 'False. It suppresses insulin secretion and increases catecholamine release. [[K3 s. 266]]' },
    { t: 'The hyperglycaemic effect of diazoxide lasts longer than its hypotensive effect.', d: true, n: 'True. These durations are approximately 8 and 5 h respectively. [[K3 s. 267]]' }
  ]
};
VERI.sorular['far16b-3'] = {
  no: 3, kok: 'Sildenafil and bosentan in pulmonary arterial hypertension', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 267]]',
  onermeler: [
    { t: 'Bosentan blocks only the endothelin A receptor.', d: false, n: 'False. It antagonises both the A and B subtypes. [[K3 s. 267]]' },
    { t: 'With continued use of bosentan, the plasma concentration falls.', d: true, n: 'True. It induces its own metabolism, reducing the concentration by 50%. [[K3 s. 267]]' },
    { t: 'The N-demethylated metabolite of sildenafil is active.', d: true, n: 'True. Its contribution to the total effect is about 35%. [[K3 s. 267]]' },
    { t: 'The volume of distribution of sildenafil is 100 litres.', d: true, n: 'True. The volume of distribution of sildenafil is 100 litres and its plasma protein binding is 95%. [[K3 s. 267]]' },
    { t: 'Bosentan also reduces systemic vascular resistance.', d: true, n: 'True. Pulmonary and systemic resistance fall while heart rate does not increase. [[K3 s. 267]]' }
  ]
};

const A16B_NAV = [['kanal','Channels'],['kalp','Heart and vessels'],['arter','Arterioles'],['pulmoner','Pulmonary circulation'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/farmakoloji/16b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 3 · Chapter 16 · Lesson 16b',
  baslik: 'Calcium channel antagonists and other vasodilators',
  lede: 'Drugs that block the same L-type channel can have different effects. One slows the heart, while another may cause reflex tachycardia. [[K3 s. 262–263]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A16B_NAV.map(([id, ad]) => `<button type="button" data-scroll="a16b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a16b-kanal">
<h2>Which calcium channel?</h2>
<p class="intro">Although their chemical structures differ, all calcium channel antagonists selectively block Ca²⁺ entry through the L-type channel. [[K3 s. 262]]</p>
<div class="viz"><div class="viz-head"><h3>In which channel does the antagonist stop Ca²⁺ entry?</h3></div><div data-viz="a16b_kanal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 262]]</p></div>
<p>The L-type channel is widespread in the cardiovascular system and is regulated by cAMP-dependent protein kinase. [[K3 s. 262]] T-, N- and P-type channels are not affected by these drugs. [[K3 s. 262]]</p>
<ul class="ozet">
<li><b>Class I · Phenylalkylamines.</b> Verapamil. [[K3 s. 263]]</li>
<li><b>Class II · Dihydropyridines.</b> Nifedipine, amlodipine and nimodipine. [[K3 s. 263]]</li>
<li><b>Class III · Benzothiazepines.</b> Diltiazem. [[K3 s. 263]]</li>
</ul>
<p>All are useful in essential hypertension. [[K3 s. 262]] Their affinities for myocardium, nodal tissue and vascular smooth muscle differ, so some are particularly useful in angina or arrhythmia. [[K3 s. 262]]</p>
</section>
<section class="wrap blk ders-sec" id="a16b-kalp">
<h2>How does the heart respond as pressure falls?</h2>
<p class="intro">Verapamil, nifedipine and diltiazem lower blood pressure, but their effects on conduction, contraction and arterial tone differ. [[K3 s. 262–264]]</p>
<table class="tbl a16b-etkiler"><caption>Cardiovascular effects · Table 16.2 [[K3 s. 263]]</caption>
<thead><tr><th>Effect</th><th>Verapamil</th><th>Nifedipine</th><th>Diltiazem</th></tr></thead><tbody>
<tr><th>Blood pressure</th><td>↓</td><td>↓</td><td>↓</td></tr>
<tr><th>Heart rate</th><td>↓</td><td>→ / ↑</td><td>↓</td></tr>
<tr><th>AV conduction time</th><td>↑</td><td>→ / ↑</td><td>↑</td></tr>
<tr><th>Myocardial contractility</th><td>↓↓</td><td>→ / ↑</td><td>↓</td></tr>
<tr><th>Peripheral and coronary artery dilatation</th><td>↑</td><td>↑↑↑</td><td>↑↑</td></tr>
</tbody></table>
<div class="viz"><div class="viz-head"><h3>Conduction in the heart, dilatation in the artery</h3></div><div data-viz="a16b_yanit"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. Repeated arrows show relative strength of effect. [[K3 s. 263]]</p></div>
<p>In the figure, look at AV conduction time: an upward arrow shows that the impulse takes longer to pass through the AV node. [[K3 s. 262–264]] For nifedipine, two side-by-side arrows indicate that the response may be unchanged or increased. [[K3 s. 263]]</p>
<div class="cols">
<div class="card"><h3>Verapamil</h3><ul>
<li>A synthetic, racemic derivative of papaverine. [[K3 s. 262]] The L-isomer blocks Ca²⁺ channels particularly in the SA and AV nodes, whereas the D-isomer shows some local anaesthetic action through fast Na⁺ channels. [[K3 s. 262]]</li>
<li>Tablets 20–240 mg (modified-release forms also exist), oral suspension 40 mg/5 mL, colourless intravenous preparation 2.5 mg.mL⁻¹. [[K3 s. 262]]</li>
<li>Used in angina and certain supraventricular arrhythmias, but not in atrial fibrillation accompanying Wolff–Parkinson–White (WPW) syndrome. [[K3 s. 262]] Negative inotropy limits its use in hypertension. [[K3 s. 262]]</li>
<li>If ventricular function is impaired, heart block of varying degrees or heart failure may develop. In WPW, ventricular fibrillation may occur. [[K3 s. 263]]</li>
<li>Dilates cerebral vessels. [[K3 s. 263]] With chronic use it may potentiate the effects of depolarising and non-depolarising muscle relaxants. [[K3 s. 263]]</li></ul></div>
<div class="card"><h3>Nifedipine</h3><ul>
<li>Capsules 5–10 mg, tablets 10–60 mg (some sustained-release). [[K3 s. 263]]</li>
<li>Onset is in 15–20 min orally, and in 5–10 min when the capsule contents are given sublingually. [[K3 s. 263]] Swallowing the contents of an opened capsule may shorten the time further. [[K3 s. 263]]</li>
<li>Used to prevent and treat angina and to treat hypertension and Raynaud’s syndrome. [[K3 s. 263]]</li>
<li>Peripheral resistance falls, and coronary flow and cardiac output increase. [[K3 s. 263]] The reflex rise in rate and contractility sometimes worsens the oxygen supply/demand ratio. [[K3 s. 263]]</li></ul></div>
<div class="card"><h3>Nimodipine</h3><ul>
<li>An analogue of nifedipine that is more lipid-soluble and can cross the blood–brain barrier. [[K3 s. 264]]</li>
<li>Used to prevent or treat cerebral vasospasm after subarachnoid haemorrhage and in migraine; it can be given orally or intravenously. [[K3 s. 264]]</li>
<li>Its benefit may be due to blocking the sequence of Ca²⁺-dependent events leading to cell damage and destruction. [[K3 s. 264]]</li></ul></div>
<div class="card"><h3>Diltiazem</h3><ul>
<li>Available as 60–200 mg tablets, slow-release preparations and a combination with hydrochlorothiazide. [[K3 s. 264]]</li>
<li>Used for prophylaxis and treatment of angina and in hypertension. [[K3 s. 264]]</li>
<li>Diltiazem prolongs AV conduction time and reduces myocardial contractility to a lesser extent than verapamil does. [[K3 s. 264]] Reflex tachycardia is usually not seen as systemic resistance falls, and coronary artery dilatation increases blood flow. [[K3 s. 264]]</li></ul></div></div>
<h3>From absorption to elimination</h3>
<p>All three drugs are 95% absorbed from the gut, but oral bioavailability is lower because of hepatic first-pass metabolism. [[K3 s. 263–265]]</p>
<div class="tbl-wrap"><table class="tbl a16b-tablo"><thead><tr><th>Drug</th><th>Oral bioavailability and protein binding</th><th>Metabolism, clearance and half-life</th></tr></thead><tbody>
<tr><th>Verapamil</th><td>20% and 90% [[K3 s. 263–264]]</td><td>Demethylation produces norverapamil, which retains antiarrhythmic activity. [[K3 s. 263]] After metabolism, elimination is mainly in urine, with up to 20% in bile. [[K3 s. 263]] Half-life 6–12 h. [[K3 s. 264]]</td></tr>
<tr><th>Nifedipine</th><td>60% and 95% [[K3 s. 264]]</td><td>It has no active metabolite, and elimination is mainly in urine as inactive metabolites. [[K3 s. 264]] Half-life is 2–5 h in the table and 5 h after oral administration in the text. [[K3 s. 264]]</td></tr>
<tr><th>Diltiazem</th><td>50% and about 75% [[K3 s. 264–265]]</td><td>Clearance is 60% hepatic and 40% renal, and half-life is 3–6 h. [[K3 s. 264]] Active desacetyldiltiazem formed in the liver is excreted in urine. [[K3 s. 265]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Atlas note.</b> The book states that 40% of diltiazem is excreted unchanged in urine. [[K3 s. 265]] The correct figure for unchanged drug is 2–4%.</div>
</section>
<section class="wrap blk ders-sec" id="a16b-arter">
<h2>Arteriolar tone and reflex response</h2>
<p class="intro">Hydralazine and diazoxide dilate mainly the arterioles and have little effect on capacitance vessels. [[K3 s. 265–266]]</p>
<div class="viz"><div class="viz-head"><h3>Arteriolar dilatation and the reflex cardiac response to hydralazine</h3></div><div data-viz="a16b_refleks"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 265]]</p></div>
<p>With hydralazine, capacitance vessels are less affected, so postural hypotension is usually not a problem. [[K3 s. 265]] In the figure, look at the "Hydralazine + β-blockade" option: the reflex tachycardia and increased cardiac output that develop with hydralazine can be limited by β-blockade. [[K3 s. 265]]</p>
<h3>Hydralazine</h3>
<ul class="ozet">
<li><b>Preparation.</b> Tablets are 25–50 mg. [[K3 s. 265]] For intravenous use, 20 mg of powder is reconstituted with water; 5% dextrose is not used because it accelerates degradation. [[K3 s. 265]]</li>
<li><b>Use.</b> Given orally with other drugs in chronic hypertension and severe chronic heart failure. [[K3 s. 265]] In acute hypertension due to pre-eclampsia, the intravenous dose is 10–20 mg; the onset of action may take up to 20 min and a repeat dose may be needed. [[K3 s. 265]]</li>
<li><b>Organ response.</b> Cerebral arteries dilate and cerebral flow increases. [[K3 s. 265]] Even though renal blood flow increases, fluid retention, oedema and reduced urine output are common, and a concurrent diuretic can relieve them. [[K3 s. 265]]</li>
<li><b>Adverse effects.</b> Nausea and vomiting are common, and peripheral neuropathy and blood dyscrasias may occur. [[K3 s. 265]] A lupus-like syndrome, which sometimes develops with prolonged use, may be more frequent in women and slow acetylators and may require long-term corticosteroids. [[K3 s. 265]]</li>
<li><b>Kinetics.</b> Well absorbed from the gut; oral bioavailability is 25–55% because of acetylator status and variable first-pass metabolism. [[K3 s. 265]] Protein binding is 90% and plasma half-life is 2–3 h, but may be as short as 45 min in fast acetylators. [[K3 s. 265]]</li>
<li><b>Elimination and placenta.</b> Up to 85% is excreted in urine as acetylated and hydroxylated metabolites, and some metabolites are conjugated with glucuronic acid. [[K3 s. 266]] It crosses the placenta and can cause fetal tachycardia. [[K3 s. 266]]</li>
</ul>
<h3>Minoxidil</h3>
<ul class="ozet"><li><b>Presentation and use.</b> Used in severe hypertension and alopecia areata; preparations are 2.5–10 mg tablets, 2% solution and 5% lotion. [[K3 s. 266]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book describes the 2% minoxidil solution as an intravenous preparation. [[K3 s. 266]] The correct use is topical, to the scalp only.</div>
<ul class="ozet">
<li><b>Effects.</b> The book compares the mechanism and main effects of minoxidil with those of hydralazine. How minoxidil stimulates hair follicles is unclear. [[K3 s. 266]] Hypertrichosis of the face and arms and breast tenderness may occur; it does not cause a lupus-like reaction. [[K3 s. 266]]</li>
<li><b>Kinetics.</b> Well absorbed from the gut, with oral bioavailability of 90%, and not bound to plasma proteins. [[K3 s. 266]] Although the plasma half-life is 3 h, the hypotensive effect can last 3 days. [[K3 s. 266]] Hepatic glucuronide conjugation is followed by urinary excretion. [[K3 s. 266]]</li></ul>
<h3>Diazoxide</h3>
<ul class="ozet">
<li><b>Presentation and use.</b> Chemically related to thiazide diuretics, it is available as 50 mg tablets and a 15 mg.mL⁻¹ intravenous solution. [[K3 s. 266]] In hypertensive emergency due to renal disease, 1–3 mg.kg⁻¹ (maximum 150 mg) is given intravenously and may be repeated after 15 min. [[K3 s. 266]] It has also been used in intractable hypoglycaemia and malignant islet cell tumours. [[K3 s. 266]]</li>
<li><b>Vascular response.</b> A change in cAMP level in arterioles causes vasodilatation, and reduced Ca²⁺ entry may also play a role. [[K3 s. 266]] Pressure falls, heart rate and cardiac output rise, and postural hypotension is not a problem. [[K3 s. 266]]</li>
<li><b>Metabolic effects.</b> Insulin secretion is suppressed and catecholamine release is increased. [[K3 s. 266]] Glucose, catecholamine, renin and aldosterone levels rise, and fluid retention may require a loop diuretic. [[K3 s. 266]]</li>
<li><b>Side effects.</b> Nausea may occur, particularly at the start of treatment. Other adverse effects include thrombocytopenia, hyperuricaemia and extrapyramidal effects such as oculogyric crisis. [[K3 s. 266]]</li>
<li><b>Kinetics.</b> Well absorbed from the gut, with oral bioavailability of 80% and plasma protein binding of about 90%. [[K3 s. 267]] The hyperglycaemic effect lasts about 8 h and the hypotensive effect about 5 h, and plasma half-life may extend to 36 h. [[K3 s. 267]] It is partly metabolised in the liver, and unchanged drug and inactive metabolites are found in urine. [[K3 s. 267]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a16b-pulmoner">
<h2>Two targets in pulmonary arterial hypertension</h2>
<p class="intro">Sildenafil acts through cGMP, and bosentan through endothelin receptors. [[K3 s. 267]]</p>
<div class="viz"><div class="viz-head"><h3>Two drug targets in pulmonary vascular smooth muscle</h3></div><div data-viz="a16b_pulmoner"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 267]]</p></div>
<div class="cols"><div class="card"><h3>Sildenafil</h3><ul>
<li>In pulmonary arterial hypertension, 20 mg is given three times daily; its other use is erectile dysfunction. [[K3 s. 267]]</li>
<li>Rapidly absorbed, with oral bioavailability of 40%, protein binding of 95% and a volume of distribution of 100 litres. [[K3 s. 267]]</li>
<li>The active N-demethylated metabolite, formed mainly by CYP3A4, provides about 35% of the total effect. [[K3 s. 267]] Dose adjustment should be considered with CYP3A4 induction or inhibition. [[K3 s. 267]]</li>
<li>Half-life is 3–5 h, and 80% is excreted in faeces. [[K3 s. 267]] In marked renal impairment and in hepatic impairment, the area under the concentration–time curve increases. [[K3 s. 267]]</li></ul></div>
<div class="card"><h3>Bosentan</h3><ul>
<li>Used to treat pulmonary arterial hypertension in children and adults. [[K3 s. 267]] In adults, 62.5 mg twice daily is given for the first 4 weeks, then the dose is increased to 125 mg. [[K3 s. 267]]</li>
<li>Oral bioavailability is 50%. [[K3 s. 267]] With continued use, bosentan induces its own metabolism and its plasma concentration falls by 50%. [[K3 s. 267]]</li>
<li>It induces the enzymes that metabolise it, including CYP3A4, and is excreted in bile. [[K3 s. 267]]</li></ul></div></div>
<div class="note plain"><b>Atlas note.</b> The book names the target of sildenafil as "cGMP type 5", and the enzyme that has a secondary role in sildenafil metabolism and also metabolises bosentan as "CYP2CY". [[K3 s. 267]] The target of sildenafil is phosphodiesterase type 5 (PDE5), which breaks down cGMP, and the correct isoenzyme name for both drugs is CYP2C9.</div>
</section>
<section class="wrap blk ders-sec" id="a16b-p1"><h2>Part I · Multiple true–false</h2><p>Answer each statement separately and check your reasoning.</p>
<div class="viz"><div data-viz="mtf" data-q="far16b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far16b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far16b-3"></div></div></section>
<section class="wrap blk ders-sec" id="a16b-p2"><h2>Part II · SOE 2 (Pharmacology)</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>How do heart rate and AV conduction change as blood pressure falls with verapamil, nifedipine and diltiazem? How does this difference influence the choice of drug?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>The common target is the L-type channel; affinity for nodal tissue, myocardium and vascular smooth muscle varies. [[K3 s. 262]]</li>
<li>Verapamil slows SA and AV conduction and lowers heart rate; it is used in certain supraventricular arrhythmias. [[K3 s. 262]] In atrial fibrillation accompanying WPW there is a risk of ventricular fibrillation. [[K3 s. 262–263]]</li>
<li>With nifedipine the dominant effect is arterial dilatation; rate may rise reflexly, and AV conduction time may stay the same or lengthen. [[K3 s. 263]] It is used for angina, hypertension and Raynaud’s syndrome. [[K3 s. 263]]</li>
<li>Diltiazem slows the heart and prolongs AV conduction time, and coronary flow increases. [[K3 s. 263–264]] It is used in angina and hypertension. [[K3 s. 264]]</li>
<li>If ventricular function is impaired, verapamil can cause heart block or heart failure. [[K3 s. 263]]</li></ol>
<div class="note"><b>Draw.</b> For the three drugs, show arterial dilatation, heart rate and AV conduction time with side-by-side arrows. [[K3 s. 263]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> Which reflex response does β-blockade limit with hydralazine? Why does the plasma level fall with continued use of bosentan? [[K3 s. 265]] [[K3 s. 267]]</div></section>
<section class="wrap blk ders-sec" id="a16b-ozet"><h2>Summary</h2><ul class="ozet">
<li>Verapamil slows nodal conduction; with nifedipine, arterial dilatation may be accompanied by reflex tachycardia. [[K3 s. 262–263]]</li>
<li>Diltiazem acts on both heart and vessels, whereas nimodipine is used in cerebral vasospasm. [[K3 s. 264]]</li>
<li>With hydralazine, reflex tachycardia and fluid retention may be seen. [[K3 s. 265]]</li>
<li>The hypotensive effect of minoxidil can outlast its half-life, and with diazoxide the hyperglycaemic effect lasts longer than the hypotensive effect. [[K3 s. 266–267]]</li>
<li>Sildenafil raises the cGMP level, and bosentan blocks A and B endothelin receptors. [[K3 s. 267]]</li>
</ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="16b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/16a">← 16a · Nitrovasodilators and potassium channel activators</a><a href="#/dersler/farmakoloji/17">Next: 17 · Antihypertensives →</a></nav></section>`
};
