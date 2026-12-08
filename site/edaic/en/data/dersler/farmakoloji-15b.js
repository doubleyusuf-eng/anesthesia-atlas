VERI.sorular = VERI.sorular || {};
VERI.sorular['far15b-1'] = {
  no: 1, kok: 'Lidocaine and mexiletine', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 247–248]]',
  onermeler: [
    { t: 'Lidocaine prolongs phase 3 repolarisation.', d: false, n: 'Both phase 3 and the refractory period shorten. [[K3 s. 247]]' },
    { t: 'Lidocaine clearance is reduced in heart failure.', d: true, n: 'Reduced hepatic blood flow lowers lidocaine clearance. [[K3 s. 247]]' },
    { t: 'Mexiletine undergoes marked first-pass metabolism.', d: false, n: 'First-pass loss is limited to about 10%. [[K3 s. 248]]' },
    { t: 'Mexiletine can precipitate sinus bradycardia.', d: true, n: 'Besides sinus bradycardia, supraventricular and ventricular tachyarrhythmias may also occur. [[K3 s. 248]]' },
    { t: 'The metabolites of mexiletine formed in the liver are active.', d: false, n: 'The metabolites formed in the liver are inactive. [[K3 s. 248]]' }
  ]
};
VERI.sorular['far15b-2'] = {
  no: 2, kok: 'Amiodarone, flecainide and procainamide', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 249–251]]',
  onermeler: [
    { t: 'Amiodarone blocks the peripheral conversion of T4 to T3.', d: true, n: 'Peripheral conversion is suppressed, and both hypothyroidism and hyperthyroidism may occur during treatment. [[K3 s. 249]]' },
    { t: 'The elimination half-life of amiodarone is measured in hours.', d: false, n: 'The half-life is 20–100 days. [[K3 s. 249]]' },
    { t: 'Flecainide raises the pacing threshold.', d: true, n: 'During flecainide treatment, a stronger stimulus is needed to pace the heart. [[K3 s. 250]]' },
    { t: 'Flecainide prolongs action potential duration.', d: false, n: 'Phase 0 lengthens, but the total action potential duration is unchanged. [[K3 s. 250]]' },
    { t: 'Slow acetylators taking procainamide are more likely to have side effects.', d: true, n: 'Acetylation varies genetically, and slow acetylators are more prone to side effects. [[K3 s. 251]]' }
  ]
};
VERI.sorular['far15b-3'] = {
  no: 3, kok: 'Disopyramide, propafenone, sotalol, phenytoin and ivabradine', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 252–254]]',
  onermeler: [
    { t: 'The elimination half-life of disopyramide is shortened in renal failure.', d: false, n: 'The half-life of about 5 h is markedly prolonged in renal or heart failure. [[K3 s. 252]]' },
    { t: 'The bioavailability of propafenone rises when first-pass enzymes become saturated.', d: true, n: 'Oral bioavailability, initially 50%, reaches almost 100%. [[K3 s. 253]]' },
    { t: 'The L-isomer of sotalol has β-blocking activity.', d: true, n: 'The L-isomer provides β-blockade in addition to the class III effect. [[K3 s. 253]]' },
    { t: 'Phenytoin can improve conduction suppressed by digoxin.', d: true, n: 'This effect on the conducting system is particularly evident when digoxin has impaired conduction. [[K3 s. 254]]' },
    { t: 'Ivabradine reduces heart rate while preserving inotropy.', d: true, n: 'Selective blockade of the Iƒ current in the SA node slows the heart rate, and inotropy is unchanged. [[K3 s. 254]]' }
  ]
};

const A15B_NAV = [['vent','Lidocaine and mexiletine'],['amio','Amiodarone'],['iletim','Flecainide and propafenone'],['ia','Procainamide and disopyramide'],['sotalol','Sotalol'],['dugum','Phenytoin and ivabradine'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/farmakoloji/15b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 3 · Chapter 15 · Lesson 15b', baslik: 'Ventricular and mixed-action antiarrhythmics',
  lede: 'Lidocaine and mexiletine are used in ventricular tachyarrhythmias, whereas amiodarone is effective in both ventricular and supraventricular tachyarrhythmias. [[K3 s. 247–249]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A15B_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="a15b-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a15b-vent">
<h2>Lidocaine and mexiletine</h2>
<p class="intro">Lidocaine is a class Ib antiarrhythmic; its analogue mexiletine has a similar effect in ventricular tachyarrhythmias. [[K3 s. 247]]</p>
<ul>
<li><b>&gt; 4 µg/mL.</b> Perioral tingling, dizziness and paraesthesia. [[K3 s. 247]]</li>
<li><b>&gt; 5 µg/mL.</b> Confusion, coma and seizures. [[K3 s. 247]]</li>
<li><b>&gt; 10 µg/mL.</b> AV block and refractory hypotension due to myocardial depression. Central medullary depression may also contribute. [[K3 s. 247]]</li>
</ul>
<div class="viz"><div class="viz-head"><h3>At what level does lidocaine toxicity become evident?</h3></div><div data-viz="a15b_vent"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The open ring marks the threshold; the arrow shows plasma levels above that threshold. [[K3 s. 247]]</p></div>
<p>Both drugs block Na⁺ channels, raise the threshold potential and slow the rise of phase 0. [[K3 s. 247–248]] When phase 3 shortens, both the action potential and the refractory period shorten. [[K3 s. 247–248]]</p>
<h3>Lidocaine</h3>
<ul class="a15b-profil">
  <li><strong>Use.</strong> Used in sustained ventricular tachyarrhythmias, particularly in ischaemia, where inactivated Na⁺ channels predominate, or when re-entry is present. [[K3 s. 247]] Lidocaine blocks inactivated channels. [[K3 s. 247]]</li>
  <li><strong>Administration.</strong> For arrhythmia it is given only intravenously (IV); solutions are 1% or 2% (10–20 mg/mL). [[K3 s. 247]] In adults, a 1 mg/kg IV bolus is followed by an infusion of 1–3 mg/min. [[K3 s. 247]] When hepatic blood flow falls, metabolism slows and the infusion rate should be reduced. [[K3 s. 247]]</li>
</ul>
<h3>Mexiletine</h3>
<ul class="a15b-profil">
  <li><strong>Presentation and use.</strong> The colourless solution contains 250 mg of mexiletine hydrochloride in 10 mL; an oral modified-release form is also available. [[K3 s. 248]] Its indications are similar to those of lidocaine; it is used particularly for arrhythmias associated with ischaemia or digoxin. [[K3 s. 248]]</li>
  <li><strong>Cardiac effects.</strong> It has a low therapeutic ratio and side effects are common; it can precipitate sinus bradycardia and supraventricular or ventricular tachyarrhythmias. [[K3 s. 248]]</li>
  <li><strong>Other effects.</strong> Up to 40% of patients have intolerable nausea, vomiting and altered bowel habit. [[K3 s. 248]] Confusion, diplopia, seizures, tremor and ataxia may occur; thrombocytopenia, rash and jaundice have been reported. [[K3 s. 248]]</li>
</ul>
<h3>Kinetic comparison</h3><div class="tbl-wrap"><table class="tbl a15b-tablo"><thead><tr><th>Drug</th><th>Distribution and elimination</th></tr></thead><tbody>
<tr><th scope="row">Lidocaine</th><td>33% is non-ionised and 70% is protein-bound. [[K3 s. 247]] Products formed by hepatic amidases are excreted in the urine. [[K3 s. 247]] The half-life is about 90 min; if liver function is normal, a steady state is reached in about 6 h without a loading dose. [[K3 s. 247]] In heart failure, reduced hepatic blood flow lowers clearance. [[K3 s. 247]]</td></tr>
<tr><th scope="row">Mexiletine</th><td>It is well absorbed from the upper small intestine; first-pass loss is about 10% and oral bioavailability is 90%. [[K3 s. 248]] Protein binding is 65% and the volume of distribution is 6–13 L/kg. [[K3 s. 248]] Inactive metabolites are formed in the liver; up to 20% is excreted unchanged in the urine. [[K3 s. 248]]</td></tr>
</tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="a15b-amio">
<h2>Amiodarone</h2>
<p class="intro">Amiodarone, a benzofuran derivative, is used in supraventricular tachycardia (SVT), ventricular tachycardia (VT) and Wolff–Parkinson–White (WPW) syndrome. [[K3 s. 248]]</p>
<div class="viz"><div class="viz-head"><h3>How does K⁺ channel blockade change repolarisation?</h3></div><div data-viz="a15b_amio"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Select amiodarone and compare how the potential returns to its starting level. Schematic/qualitative display. [[K3 s. 249]]</p></div>
<p>The classic class III effect of amiodarone is accompanied by class I, II and IV effects. [[K3 s. 249]]</p>
<h3>Administration and kinetics</h3>
<ul class="a15b-profil">
  <li><strong>Presentation.</strong> Tablets contain 100–200 mg and ampoules 150 mg; the IV preparation is diluted in 5% dextrose. [[K3 s. 248]] Because it is irritant, it is given through a central vein. [[K3 s. 249]]</li>
  <li><strong>IV initiation.</strong> After a loading dose of 5 mg/kg over 1 h, 15 mg/kg is given over 24 h; the dose is adjusted according to response. [[K3 s. 248]]</li>
  <li><strong>Oral treatment.</strong> 200 mg three times daily in the first week, 200 mg twice daily in the second week, then 200 mg once daily. [[K3 s. 248]]</li>
  <li><strong>Distribution.</strong> Poorly absorbed from the gut; oral bioavailability is 50–70%, protein binding is > 95% and the volume of distribution is 2–70 L/kg. [[K3 s. 249]] It accumulates in muscle and fat; the elimination half-life is 20–100 days. [[K3 s. 249]]</li>
  <li><strong>Metabolism and excretion.</strong> Desmethylamiodarone, formed in the liver, seems to have some antiarrhythmic activity. [[K3 s. 249]] Excretion is via the lacrimal glands, skin and bile. [[K3 s. 249]]</li>
</ul>
<h3>Side effects and monitoring</h3>
<ul class="a15b-profil">
  <li><strong>Duration.</strong> With long-term treatment most patients have side effects; most resolve when the drug is stopped. [[K3 s. 249]]</li>
  <li><strong>Lung.</strong> The reported incidence of pneumonitis, fibrosis or pleurisy is 10% over 3 years, with a mortality of 10%. [[K3 s. 249]] The process may be reversible if the drug is stopped early; in critically ill patients, a high FᵢO₂ may predispose to acute lung toxicity. [[K3 s. 249]]</li>
  <li><strong>Thyroid.</strong> Peripheral conversion of T4 to T3 is blocked; hyperthyroidism (0.9%) and hypothyroidism (6%) are usually reversible. [[K3 s. 249]]</li>
  <li><strong>Liver.</strong> Cirrhosis, hepatitis and jaundice have been reported; liver function tests are performed before and during long-term treatment. [[K3 s. 249]]</li>
  <li><strong>Heart.</strong> Rapid administration of a high dose can cause bradycardia and hypotension; the QT interval may lengthen, but the proarrhythmic potential is low. [[K3 s. 249]]</li>
  <li><strong>Eye.</strong> Corneal microdeposits are common, reversible and of little clinical importance; they may cause haloes and mild blurring. [[K3 s. 249]] An annual eye examination is recommended with long-term treatment. [[K3 s. 249]]</li>
  <li><strong>Gut and neuromuscular.</strong> A metallic taste occurs during loading. Mild gastrointestinal upset occurs occasionally. [[K3 s. 249]] Peripheral neuropathy and, rarely, myopathy have been reported. [[K3 s. 249]]</li>
  <li><strong>Skin.</strong> Photosensitivity may persist for months after treatment ends; the face in particular may take on a slate-grey colour. [[K3 s. 249]]</li>
</ul>
<h3>Interactions</h3>
<ul class="a15b-profil">
  <li><strong>Plasma proteins.</strong> The effects of highly protein-bound phenytoin and warfarin are increased; their doses should be adjusted. [[K3 s. 249]] The book notes that digoxin may be displaced from its binding sites, so its plasma level may rise and toxicity may develop. [[K3 s. 249]]</li>
  <li><strong>Conduction and QT.</strong> Caution is needed with β-blockers and verapamil, which slow AV conduction. [[K3 s. 249]] Because of the risk of torsades de pointes, it should not be given with other QT-prolonging drugs (phenothiazines, tricyclic antidepressants, thiazides). [[K3 s. 249]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a15b-iletim">
<h2>Flecainide and propafenone</h2>
<p class="intro">Both prolong phase 0 by blocking rapid Na⁺ entry; their effects on the refractory period differ. [[K3 s. 250]] [[K3 s. 252]]</p>
<div class="viz"><div class="viz-head"><h3>Phase 0 and action potential duration in conducting tissue</h3></div><div data-viz="a15b_iletim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Compare the slope of the upstroke and the point at which the curve returns to the resting level. Schematic/qualitative display. [[K3 s. 250–252]]</p></div>
<p>The effects of flecainide are particularly marked in the conduction pathways. [[K3 s. 250]] Propafenone raises the threshold potential and the ventricular fibrillation (VF) threshold and reduces excitability; at high doses it may show some β-blockade. [[K3 s. 252]]</p>
<h3>Flecainide</h3>
<ul class="a15b-profil">
  <li><strong>Features and use.</strong> An amide-type local anaesthetic and class Ic antiarrhythmic; it is highly effective in atrial and ventricular tachyarrhythmias, including WPW. [[K3 s. 250]]</li>
  <li><strong>Dose.</strong> The oral dose is 100 mg twice daily, with a daily maximum of 400 mg. [[K3 s. 250]] The IV loading dose is 2 mg/kg over 10–30 min (maximum 150 mg). [[K3 s. 250]] An infusion may then start at 1.5 mg/kg/h; the rate is reduced to 100–250 µg/kg/h for up to 24 h (maximum 600 mg in 24 h). [[K3 s. 250]]</li>
  <li><strong>Conduction and rate.</strong> It can unmask an existing conduction disturbance; caution is needed in SA or AV node disease and in bundle branch block. [[K3 s. 250]] In atrial fibrillation or flutter the ventricular rate may paradoxically increase; the pacing threshold rises. [[K3 s. 250]]</li>
  <li><strong>Other risks.</strong> Its use to suppress ventricular ectopy after infarction is associated with increased mortality. [[K3 s. 250]] Negative inotropy can make its use difficult in heart failure; dizziness, paraesthesia and headache may occur. [[K3 s. 250]]</li>
  <li><strong>Kinetics.</strong> Well absorbed from the gut; oral bioavailability is 90%, protein binding about 50% and the volume of distribution 6–10 L/kg. [[K3 s. 250]] Active metabolites formed in the liver are excreted in the urine together with unchanged drug. [[K3 s. 250]]</li>
</ul>
<h3>Propafenone</h3>
<ul class="a15b-profil">
  <li><strong>Presentation and dose.</strong> In the United Kingdom only film-coated tablets are available; 1–2 mg/kg IV has been used. [[K3 s. 252]] The oral starting dose is 600–900 mg, followed by 150–300 mg two or three times daily. [[K3 s. 252]]</li>
  <li><strong>Use.</strong> Second-line treatment in resistant SVT, including atrial fibrillation and flutter, and in ventricular tachyarrhythmias. [[K3 s. 252]]</li>
  <li><strong>Side effects.</strong> Generally well tolerated; because of its weak β-blockade, caution is needed in heart failure and asthma may be precipitated. [[K3 s. 252]] Mild nervous system effects, gastrointestinal effects that become marked at high doses, and worsening of myasthenia gravis may occur. [[K3 s. 252]] It raises plasma levels of digoxin and warfarin. [[K3 s. 252]]</li>
  <li><strong>Kinetics.</strong> Absorption is almost complete; when first-pass enzymes become saturated, the initial bioavailability of 50% rises disproportionately to about 100%. [[K3 s. 253]] Protein binding is > 95%; because of hepatic metabolism, very little is excreted unchanged. [[K3 s. 253]] Genetic polymorphism of the metabolising enzyme may enhance the response in some patients. [[K3 s. 253]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a15b-ia">
<h2>Procainamide and disopyramide</h2>
<p class="intro">Both class Ia drugs block Na⁺ channels, slow the rise of phase 0, raise the threshold potential and prolong the refractory period. [[K3 s. 251–252]]</p>
<ul>
<li><b>Procainamide.</b> With chronic use, antinuclear factor-positive lupus occurs in 20–30% of patients. Many of those affected are slow acetylators. [[K3 s. 251]]</li>
<li><b>Disopyramide.</b> Blurred vision, dry mouth and sometimes urinary retention limit tolerance. [[K3 s. 252]]</li>
</ul>
<div class="viz"><div class="viz-head"><h3>Refractory period and action potential duration</h3></div><div data-viz="a15b_ia"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The lower lines show the refractory period. Schematic/qualitative display. [[K3 s. 251–252]]</p></div>
<p>The book states that procainamide does not change action potential duration, whereas with disopyramide it increases, accompanying the lengthening of the refractory period. [[K3 s. 251–252]]</p>
<aside class="note plain"><b>Atlas note.</b> The book says procainamide does not change action potential duration. Under experimental conditions this duration may lengthen.</aside>
<h3>Procainamide</h3>
<ul class="a15b-profil">
  <li><strong>Use.</strong> Similar to quinidine, but it suppresses vagal tone less. [[K3 s. 250–251]] It has been used in SVT and ventricular tachyarrhythmias; it is as effective as lidocaine in terminating VT. [[K3 s. 250]]</li>
  <li><strong>Dose.</strong> The oral dose is up to 50 mg/kg/day in divided doses. [[K3 s. 250]] 100 mg IV is given slowly (total maximum 1 g); an infusion of 2–6 mg/min may follow, then a switch to oral treatment. [[K3 s. 250]]</li>
  <li><strong>Circulation.</strong> IV administration can cause vasodilatation, hypotension and a fall in cardiac output. [[K3 s. 251]] Heart block, an accelerated ventricular response in SVT, QT prolongation and torsades de pointes may occur. [[K3 s. 251]]</li>
  <li><strong>Other effects.</strong> With chronic use, an antinuclear factor-positive lupus syndrome develops in 20–30% of patients. Many of those affected are slow acetylators. [[K3 s. 251]] Mild gastrointestinal upset, fever and rash may occur; the formation of para-aminobenzoic acid reduces the antimicrobial effect of sulphonamides. [[K3 s. 251]]</li>
  <li><strong>Kinetics.</strong> Well absorbed from the gut, with an oral bioavailability of 75%; the 3 h half-life requires frequent dosing or a slow-release form. [[K3 s. 251]] Hepatic amidases and acetylation play a role in metabolism; acetylation produces the active N-acetylprocainamide. [[K3 s. 251]] Genetic polymorphism distinguishes fast and slow acetylators; side effects are more likely in the slow group. [[K3 s. 251]]</li>
</ul>
<h3>Disopyramide</h3>
<ul class="a15b-profil">
  <li><strong>Use.</strong> Second-line in SVT and ventricular tachyarrhythmias; in atrial fibrillation or flutter, the ventricular rate is first controlled with a β-blocker or verapamil. [[K3 s. 251]]</li>
  <li><strong>Presentation and dose.</strong> Standard-release or slow-release tablets and a 10 mg/mL solution are available. [[K3 s. 251]] The oral dose is up to 800 mg daily in divided doses. [[K3 s. 251]] The IV loading dose is 2 mg/kg over 30 min (maximum 150 mg), followed by an infusion of 1 mg/kg/h (maximum 800 mg/day). [[K3 s. 251]]</li>
  <li><strong>Heart.</strong> As the level rises, the QT interval lengthens, and torsades de pointes sometimes develops. [[K3 s. 252]] Contractility falls while ventricular excitability rises and re-entry may be facilitated; heart failure and cardiogenic shock are rare. [[K3 s. 252]]</li>
  <li><strong>Kinetics.</strong> Absorption is good, with an oral bioavailability of 75%; the book describes partial renal metabolism, and excretion unchanged in the urine is the main route of elimination. [[K3 s. 252]] The half-life of about 5 h is markedly prolonged in renal or heart failure. [[K3 s. 252]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a15b-sotalol">
<h2>Sotalol</h2>
<p class="intro">Racemic sotalol is a non-selective β-blocker; the book also describes class I and class III activity. [[K3 s. 253]]</p>
<div class="viz"><div class="viz-head"><h3>The two isomers of sotalol</h3></div><div data-viz="a15b_sotalol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Switch between isomers and see which effect is common to both. Schematic/qualitative display. [[K3 s. 253]]</p></div>
<p>When the action potential lengthens in conducting tissue, the effective refractory period lengthens as well. [[K3 s. 253]]</p>
<aside class="note plain"><b>Atlas note.</b> The book also attributes a class I effect to sotalol. The established classification of sotalol is II and III.</aside>
<h3>Clinical profile of sotalol</h3>
<ul class="a15b-profil">
  <li><strong>Use.</strong> Used to treat ventricular tachyarrhythmias and as prophylaxis in paroxysmal SVT. [[K3 s. 253]] It is more effective than other β-blockers in maintaining sinus rhythm after DC cardioversion of atrial fibrillation; if fibrillation recurs, the ventricular rate is also well controlled. [[K3 s. 253]]</li>
  <li><strong>Presentation and dose.</strong> Tablets or a solution of 40 mg in 4 mL are available; the oral dose is 80–160 mg twice daily and the IV dose is 50–100 mg over 20 min. [[K3 s. 253]]</li>
  <li><strong>Cardiac risk.</strong> The most serious side effect is torsades de pointes; it occurs in fewer than 2% of those treated for sustained VT or VF. [[K3 s. 253]] High dose, long QT and electrolyte imbalance increase the risk; heart failure may also be precipitated. [[K3 s. 253]]</li>
  <li><strong>Other risks.</strong> Bronchospasm, masking of the signs of hypoglycaemia, and visual and sexual dysfunction are rare. [[K3 s. 253]]</li>
  <li><strong>Kinetics.</strong> Completely absorbed, with an oral bioavailability of > 90%; it is not bound to plasma proteins and is not metabolised. [[K3 s. 253]] About 90% is excreted unchanged in the urine and the remainder in the bile; clearance falls markedly in renal impairment. [[K3 s. 253]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a15b-dugum">
<h2>Phenytoin and ivabradine</h2>
<p class="intro">The role of phenytoin in digoxin-related arrhythmias is limited; ivabradine selectively suppresses the pacemaker current of the sinus node. [[K3 s. 253–254]]</p>
<div class="viz"><div class="viz-head"><h3>The interval between two beats with ivabradine</h3></div><div data-viz="a15b_dugum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Select ivabradine and compare the slope of phase 4 and the time between the peaks. Schematic/qualitative display. [[K3 s. 254]]</p></div>
<p>The name “funny” comes from the fact that, when it was discovered, the current showed properties different from those of other currents. [[K3 s. 254]] HCN denotes the hyperpolarisation-activated cyclic nucleotide-gated channel. [[K3 s. 254]]</p>
<h3>Phenytoin</h3>
<ul class="a15b-profil">
  <li><strong>Use and mechanism.</strong> It is primarily an antiepileptic. [[K3 s. 253]] It suppresses normal pacemaker activity and particularly improves conduction suppressed by digoxin; Na⁺ channel blockade provides a class I effect. [[K3 s. 253–254]]</li>
</ul>
<h3>Ivabradine</h3>
<ul class="a15b-profil">
  <li><strong>Presentation and use.</strong> A benzazepine with benzene and azepine rings; tablets contain 2.5–7.5 mg. [[K3 s. 254]] Used in chronic stable angina and in mild/severe heart failure; the effect appears most marked in those with a pre-treatment resting heart rate > 75 beats/min. [[K3 s. 254]]</li>
  <li><strong>Dose and co-administration.</strong> Start at 5 mg twice daily, increasing to 7.5 mg twice daily. [[K3 s. 254]] The book describes combination with calcium channel blockers as contraindicated. [[K3 s. 254]]</li>
</ul>
<aside class="note plain"><b>Atlas note.</b> The book generalises the contraindication to all calcium channel blockers. Ivabradine is contraindicated with verapamil or diltiazem, both of which lower heart rate.</aside>
<ul class="a15b-profil">
  <li><strong>Side effects.</strong> A sensation of increased visual brightness, blurred vision, first-degree heart block, headache, dizziness and uncontrolled blood pressure may occur. [[K3 s. 254]]</li>
  <li><strong>Kinetics.</strong> Oral bioavailability is 40%, protein binding 70% and the elimination half-life 2 h. [[K3 s. 254]] The active N-desmethylated derivative formed by hepatic CYP3A4 is excreted equally in bile and urine. [[K3 s. 254]] Use with strong CYP3A4 inhibitors and grapefruit juice is not recommended. [[K3 s. 254]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a15b-p1">
<h2>Part I · MTF</h2><p>Mark each statement as true or false.</p>
<div data-viz="mtf" data-q="far15b-1"></div>
<div data-viz="mtf" data-q="far15b-2"></div>
<div data-viz="mtf" data-q="far15b-3"></div>
</section>
<section class="wrap blk ders-sec" id="a15b-p2">
<h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>In ventricular tachycardia, how would you compare lidocaine and amiodarone in terms of target channel, refractory period, IV administration and toxicity?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Lidocaine is used particularly in sustained ventricular tachyarrhythmias associated with ischaemia or re-entry. [[K3 s. 247]] The indications for amiodarone also include SVT and WPW. [[K3 s. 248]]</li>
<li>Lidocaine blocks inactivated Na⁺ channels; the rise of phase 0 slows, and phase 3 and the refractory period shorten. [[K3 s. 247]]</li>
<li>Amiodarone slows repolarisation through K⁺ channel blockade; the action potential and the refractory period lengthen. [[K3 s. 249]]</li>
<li>For lidocaine, a 1 mg/kg IV bolus is followed by an infusion of 1–3 mg/min; the rate is reduced when hepatic blood flow is low. [[K3 s. 247]]</li>
<li>Amiodarone is diluted in 5% dextrose. The initial regimen is 5 mg/kg over 1 h followed by 15 mg/kg over 24 h. The dose is adjusted according to response. [[K3 s. 248]] The irritant preparation is given through a central vein. [[K3 s. 249]]</li>
<li>With lidocaine, perioral tingling occurs early, and AV block and refractory hypotension at higher levels. [[K3 s. 247]] With amiodarone, rapid high-dose administration can cause bradycardia or hypotension; with long-term treatment, lung, thyroid, liver and eye effects become important. [[K3 s. 249]]</li>
</ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw two columns, one for lidocaine and one for amiodarone. Draw arrows from the target channel to repolarisation and from there to the refractory period, and show the direction of change. [[K3 s. 247]] [[K3 s. 249]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> Why is the warfarin dose reviewed in a patient taking amiodarone? [[K3 s. 249]] Under what conditions does the risk of torsades de pointes with sotalol increase? [[K3 s. 253]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a15b-ozet">
<h2>Summary</h2><ul class="ozet">
<li>Lidocaine and mexiletine shorten phase 3; hepatic blood flow affects the lidocaine infusion rate. [[K3 s. 247–248]]</li>
<li>The half-life of amiodarone is 20–100 days; with long-term treatment, side effects involve multiple organs. [[K3 s. 249]]</li>
<li>With flecainide the total action potential duration is unchanged; with propafenone it lengthens, particularly in conducting tissue. [[K3 s. 250]] [[K3 s. 252]]</li>
<li>With procainamide, slow acetylation predisposes to side effects; with disopyramide, anticholinergic effects may limit tolerance. [[K3 s. 251–252]]</li>
<li>The clearance of sotalol depends on renal function; a long QT increases the risk of torsades de pointes. [[K3 s. 253]]</li>
<li>Phenytoin improves conduction suppressed by digoxin; ivabradine reduces the pacemaker current in the SA node. [[K3 s. 254]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="15b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/15a">← 15a · Arrhythmias, classification and drugs for supraventricular tachyarrhythmias</a><a href="#/dersler/farmakoloji/16a">Next: 16a · Nitrovasodilators and potassium channel activators →</a></nav>
</section>`,
};
