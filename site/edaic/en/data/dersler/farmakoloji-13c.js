VERI.sorular = VERI.sorular || {};
VERI.sorular['far13c-1'] = {
  no: 1, kok: 'Effects and elimination of aminophylline', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 220–221]]',
  onermeler: [
    { t: 'In the complex, ethylenediamine provides the bronchodilator effect.', d: false, n: 'The function of ethylenediamine is to increase solubility; it has no therapeutic effect. [[K3 s. 220]]' },
    { t: 'It increases the sensitivity of the respiratory centre to carbon dioxide.', d: true, n: 'The respiratory centre becomes more sensitive to CO₂ and the diaphragm contracts more strongly. [[K3 s. 221]]' },
    { t: 'Smoking reduces its clearance.', d: false, n: 'Smoking increases aminophylline clearance. [[K3 s. 221]]' },
    { t: 'In the presence of halothane, the ventricular arrhythmia threshold falls.', d: true, n: 'The fall in the threshold for arrhythmias is particularly marked with halothane, especially for ventricular arrhythmias. [[K3 s. 221]]' },
    { t: 'When hepatic enzymes become saturated, elimination follows first-order kinetics.', d: false, n: 'When the enzymes are saturated, first-order kinetics give way to zero-order kinetics. [[K3 s. 221]]' }
  ]
};
VERI.sorular['far13c-2'] = {
  no: 2, kok: 'Comparison of enoximone and milrinone', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 221–223]]',
  onermeler: [
    { t: 'Enoximone increases slow Ca²⁺ entry in the myocardium.', d: true, n: 'The rise in cAMP enhances slow Ca²⁺ entry during the action potential. [[K3 s. 222]]' },
    { t: 'In heart failure, enoximone increases end-diastolic filling pressures.', d: false, n: 'While cardiac output rises, end-diastolic filling pressures fall by about 35%. [[K3 s. 222]]' },
    { t: 'The sulphoxide metabolite of enoximone is active.', d: true, n: 'The metabolite has 10% of the activity of the parent drug. [[K3 s. 222]]' },
    { t: '80% of milrinone is excreted unchanged in the urine.', d: true, n: 'The kidneys excrete 80% of milrinone unchanged, and the dose is reduced in renal failure. [[K3 s. 223]]' },
    { t: 'When given orally in severe heart failure, milrinone is associated with reduced mortality.', d: false, n: 'Oral use in severe heart failure has been associated with increased mortality. [[K3 s. 222]]' }
  ]
};
VERI.sorular['far13c-3'] = {
  no: 3, kok: 'Levosimendan, glucagon, calcium and thyroid hormones', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 223]]',
  onermeler: [
    { t: 'Levosimendan decreases the calcium sensitivity of troponin C.', d: false, n: 'It strengthens contraction by increasing the Ca²⁺ sensitivity of troponin C. [[K3 s. 223]]' },
    { t: 'Levosimendan can cause atrial fibrillation.', d: true, n: 'Atrial fibrillation is a possible cardiovascular adverse effect. [[K3 s. 223]]' },
    { t: 'Stimulation of the glucagon receptor activates adenylate cyclase.', d: true, n: 'Adenylate cyclase is stimulated through a G protein and intracellular cAMP rises. [[K3 s. 223]]' },
    { t: 'Intravenous Ca²⁺ salts can be used in circulatory collapse due to Ca²⁺ channel antagonist overdose.', d: true, n: 'The book limits use to hyperkalaemia and circulatory collapse due to Ca²⁺ channel antagonist overdose. [[K3 s. 223]]' },
    { t: 'T₃ and T₄ increase heart rate through intracellular mechanisms.', d: true, n: 'Both hormones produce positive chronotropy and inotropy through intracellular mechanisms. [[K3 s. 223]]' }
  ]
};

const A13C_NAV = [['amino','Aminophylline'],['pde','Enoximone and milrinone'],['levo','Levosimendan'],['diger','Glucagon, Ca²⁺ and thyroid hormones'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/farmakoloji/13c'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 3 · Chapter 13 · Lesson 13c', baslik: 'Other inotropic agents',
  lede: 'Enoximone increases the calcium concentration around the contractile proteins in cardiac muscle. [[K3 s. 222]] Levosimendan, in contrast, makes troponin C more sensitive to calcium. [[K3 s. 223]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A13C_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a13c-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a13c-amino">
<h2>Aminophylline</h2>
<p class="intro">This methylxanthine inhibits all five phosphodiesterase (PDE) isoenzymes, raising intracellular cAMP and probably cGMP. [[K3 s. 220]]</p>
<ul>
<li>Cimetidine, erythromycin, ciprofloxacin and oral contraceptives may delay elimination. A dose reduction is recommended. [[K3 s. 221]]</li>
<li>Fluvoxamine can raise aminophylline levels sharply. Co-administration is avoided. [[K3 s. 221]]</li>
<li>Phenytoin, carbamazepine, barbiturates and rifampicin increase clearance. A dose increase may be needed. Smoking also increases clearance. [[K3 s. 221]]</li></ul>
<div class="viz"><div class="viz-head"><h3>What changes aminophylline clearance?</h3></div><div data-viz="a13c_klirens"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 221]]</p></div>
<p>Because hepatic extraction is low, metabolism is independent of liver blood flow. [[K3 s. 221]] In the liver, P450 forms inactive metabolites, and interactions occur with drugs metabolised by the same pathway. [[K3 s. 221]]</p>
<div class="cols">
<div class="card"><h3>Preparation and use</h3><ul>
<li>The complex is 80% theophylline and 20% ethylenediamine, which increases solubility and has no therapeutic effect. [[K3 s. 220]]</li>
<li>Tablets and a 25 mg.mL⁻¹ solution for injection are available. [[K3 s. 220]] Because of the half-life of about 6 h, tablets are often slow-release. [[K3 s. 220]]</li>
<li>In asthma the daily dose is 450–1250 mg. [[K3 s. 220]] In acute severe asthma the intravenous loading dose is 6 mg.kg⁻¹ over 20 min, followed by an infusion of 0.5 mg.kg⁻¹.h⁻¹. [[K3 s. 220]]</li>
<li>In premature infants it can reduce the frequency of central apnoeic attacks. [[K3 s. 220]] It is very rarely used in heart failure. [[K3 s. 220]]</li></ul></div>
<div class="card"><h3>Effects accompanying PDE inhibition</h3><ul>
<li>It can cause direct release of noradrenaline from sympathetic neurones and can act synergistically with catecholamines that raise cAMP through adrenoceptors. [[K3 s. 220]]</li>
<li>It affects Ca²⁺ entry into smooth muscle and enhances prostaglandin synthetase activity. [[K3 s. 220]]</li>
<li>In the mast cell it blocks adenosine receptors and prevents degranulation. [[K3 s. 220]]</li></ul></div></div>
<h3>Effects by organ system</h3><ul class="ozet">
<li><b>Respiratory.</b> The bronchi dilate, diaphragmatic contraction strengthens and the sensitivity of the respiratory centre to CO₂ increases. [[K3 s. 221]] Because β₂-agonists raise cAMP by another route, the two work well together. [[K3 s. 221]]</li>
<li><b>Circulatory.</b> Mild positive inotropy and chronotropy are accompanied by some coronary and peripheral vasodilatation. [[K3 s. 221]] The arrhythmia threshold falls, particularly with halothane, and ventricular arrhythmias predominate. [[K3 s. 221]]</li>
<li><b>Nervous system and kidney.</b> The alkyl group at the 1-position, also present in caffeine, is responsible for central stimulation, a lowered seizure threshold and weak diuresis. [[K3 s. 221]] When tubular Na⁺ reabsorption falls, natriuresis develops and hypokalaemia may be triggered. [[K3 s. 221]]</li></ul>
<h3>Plasma level and toxicity</h3><ul class="ozet">
<li>It is well absorbed from the gut, with an oral bioavailability of >90%. [[K3 s. 221]] About 50% is bound to plasma proteins and about 10% is excreted unchanged in the urine. [[K3 s. 221]]</li>
<li>The effective plasma range is <b>10–20 µg.mL⁻¹</b>. [[K3 s. 221]] <b>Above 35 µg.mL⁻¹</b> the hepatic enzymes become saturated, first-order kinetics change to zero order and toxicity develops. [[K3 s. 221]]</li>
<li>Tachyarrhythmias can progress to ventricular fibrillation. [[K3 s. 221]] Tremor, insomnia and, particularly after rapid intravenous administration, seizures may occur. [[K3 s. 221]] Other features are nausea, vomiting and rhabdomyolysis. [[K3 s. 221]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a13c-pde">
<h2>Selective PDE III inhibitors</h2>
<p class="intro">Enoximone is an imidazolone and milrinone is a bipyridine derivative; both selectively inhibit PDE III. [[K3 s. 221–222]]</p>
<div class="viz"><div class="viz-head"><h3>How does enoximone affect the heart and blood vessels?</h3></div><div data-viz="a13c_doku"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Movement is schematic/qualitative. The percentages in the myocardial description are approximate changes from baseline in heart failure. [[K3 s. 222]]</p></div>
<p>In the heart and in vascular smooth muscle, the breakdown of cAMP and probably cGMP is reduced. [[K3 s. 222]] Because the increase in contractile force is accompanied by vasodilatation, enoximone is called an <b>inodilator</b>. [[K3 s. 222]]</p>
<h3>Preparation, use and excretion</h3>
<div class="tbl-wrap"><table class="tbl a13c-tablo"><thead><tr><th>Topic</th><th>Enoximone</th><th>Milrinone</th></tr></thead><tbody>
<tr><th scope="row">Solution</th><td>Yellow, 5 mg.mL⁻¹, pH 12. [[K3 s. 222]] The book gives the solvents as “propyl glycol” and ethanol, and the storage temperature is 5–8 °C. [[K3 s. 222]]</td><td>Yellow, 1 mg.mL⁻¹, can be stored at room temperature. [[K3 s. 223]]</td></tr>
<tr><th scope="row">Preparation</th><td>Diluted in a plastic syringe with an equal volume of water or 0.9% saline; crystals form in glass. [[K3 s. 222]]</td><td>Diluted before intravenous administration. [[K3 s. 223]]</td></tr>
<tr><th scope="row">Use</th><td>Congestive heart failure or low cardiac output associated with cardiac surgery. [[K3 s. 222]]</td><td>Its effects resemble those of enoximone. Oral use in severe heart failure is associated with increased mortality. [[K3 s. 222]] It is given intravenously only for short-term treatment of heart failure. [[K3 s. 223]]</td></tr>
<tr><th scope="row">Protein binding</th><td>About 70%. [[K3 s. 222]]</td><td>About 70%. [[K3 s. 223]]</td></tr>
<tr><th scope="row">Half-life and excretion</th><td>During infusion the terminal half-life is 4.5 h, and only a small amount is excreted unchanged in the urine. [[K3 s. 222]]</td><td>Elimination half-life is 1–2.5 h, with 80% excreted unchanged in the urine. [[K3 s. 223]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Atlas note.</b> The book names the solvent “propyl glycol”. The correct name is propylene glycol.</div>
<ul class="ozet">
<li><b>Enoximone infusion.</b> The rate is 5–20 µg.kg⁻¹.min⁻¹. [[K3 s. 222]] A 0.5 mg.kg⁻¹ loading dose can be given beforehand and repeated up to a total of 3 mg.kg⁻¹. [[K3 s. 222]] Unlike catecholamines, enoximone may take up to 30 min to act. [[K3 s. 222]]</li>
<li><b>Haemodynamics.</b> Wall tension falls, coronary perfusion improves and myocardial oxygen extraction ratio is unchanged. [[K3 s. 222]]</li>
<li><b>Pressure and rhythm.</b> Blood pressure may remain stable or fall, and heart rate remains stable or rises slightly. [[K3 s. 222]] Refractoriness is shortened in the atrium, AV node and ventricle, and arrhythmias are rare. [[K3 s. 222]]</li>
<li><b>Adverse effects.</b> In ischaemic heart disease, the fall in coronary perfusion pressure and the rise in heart rate can outweigh the benefit of improved myocardial blood flow and worsen ischaemia. [[K3 s. 222]] Agranulocytosis has been reported. [[K3 s. 222]]</li>
<li><b>Metabolism.</b> Despite good gut absorption, extensive first-pass metabolism makes oral use of enoximone unsuitable. [[K3 s. 222]] The active sulphoxide formed in the liver is excreted by the kidney; it has 10% of the activity of the parent drug and its terminal half-life is 7.5 h. [[K3 s. 222]]</li>
<li><b>Dose safety.</b> Enoximone has a wide therapeutic ratio and a low risk of toxicity. [[K3 s. 222]] In renal failure the dose of both drugs is reduced. [[K3 s. 222–223]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a13c-levo">
<h2>Levosimendan</h2>
<p class="intro">Levosimendan is regarded as an inodilator because it increases the calcium sensitivity of troponin C and can relax smooth muscle by opening ATP-sensitive K⁺ channels. [[K3 s. 223]]</p>
<div class="viz"><div class="viz-head"><h3>Contractile force and vascular resistance</h3></div><div data-viz="a13c_duyarlilik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 223]]</p></div>
<ul class="ozet">
<li><b>Circulation.</b> Contractility, stroke volume, heart rate, cardiac output and coronary blood flow increase, and myocardial oxygen consumption decreases. [[K3 s. 223]] Atrial fibrillation may develop. [[K3 s. 223]]</li>
<li><b>Resistance and pressure.</b> Systemic vascular resistance falls. [[K3 s. 223]] The source lists “natriuretic peptide” and “blood pressure” among the decreases, with no punctuation between the two terms. [[K3 s. 223]]</li>
<li><b>Administration.</b> A loading dose may be given before the intravenous infusion. [[K3 s. 223]] The book states that symptoms and survival improve in acute heart failure. [[K3 s. 223]]</li>
<li><b>Kinetics.</b> Oral bioavailability is 85% and it is highly protein bound. [[K3 s. 223]] The book describes extensive conversion to active metabolites in the liver. [[K3 s. 223]] Excretion is in bile and urine, and the dose is adjusted in renal impairment. [[K3 s. 223]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book reports a general survival benefit, but this benefit has not been shown for all patient groups in acute heart failure. The book describes extensive hepatic formation of active metabolites; in fact most of the dose is inactivated by conjugation, and the active metabolite arises by a pathway that begins with reduction of a small fraction in the gut.</div>
</section>
<section class="wrap blk ders-sec" id="a13c-diger">
<h2>Glucagon, calcium and thyroid hormones</h2>
<p class="intro">Glucagon has a limited role in heart failure, but it is occasionally used in β-blocker overdose. [[K3 s. 223]]</p>
<ul>
<li>Glucagon is occasionally used in β-blocker overdose. [[K3 s. 223]]</li>
<li>The use of intravenous Ca²⁺ salts is limited to hyperkalaemia and circulatory collapse due to Ca²⁺ channel antagonist overdose. [[K3 s. 223]]</li>
<li>In this context T₃ and T₄ are used only in the treatment of hypothyroidism. [[K3 s. 223]]</li></ul>
<div class="viz"><div class="viz-head"><h3>How does glucagon raise cAMP inside the cell?</h3></div><div data-viz="a13c_kullanim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 223]]</p></div>
<ul class="ozet">
<li><b>Glucagon.</b> It is a polypeptide secreted by the α cells of the pancreas. [[K3 s. 223]] In β-blocker overdose, an initial 10 mg bolus is followed by an infusion of up to 5 mg.h⁻¹. [[K3 s. 223]] The book lists hyperglycaemia and hyperkalaemia among the possible complications. [[K3 s. 223]]</li>
<li><b>Ca²⁺ salts.</b> Intravenous calcium often raises blood pressure for only a few minutes. [[K3 s. 223]]</li>
<li><b>Thyroid hormones.</b> Thyroxine (T₄) and triiodothyronine (T₃) increase both contractile force and heart rate through intracellular mechanisms. [[K3 s. 223]] The book describes these hormones in more detail in Chapter 26. [[K3 s. 223]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book reports hyperkalaemia with glucagon. At high doses serum potassium may fall and hypokalaemia may develop.</div>
</section>
<section class="wrap blk ders-sec" id="a13c-p1">
<h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="far13c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far13c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far13c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a13c-p2">
<h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>How do enoximone and levosimendan increase myocardial contractility? Compare their vascular effects and their effects on rhythm.</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Enoximone inhibits PDE III; the rise in cAMP increases slow Ca²⁺ entry and Ca²⁺ release from the stores. [[K3 s. 221–222]]</li>
<li>Altered Ca²⁺ flux in vascular smooth muscle causes vasodilatation. [[K3 s. 222]] Refractoriness is shortened and arrhythmias are rare. [[K3 s. 222]]</li>
<li>Levosimendan sensitises troponin C to Ca²⁺ and can relax smooth muscle by opening ATP-sensitive K⁺ channels. [[K3 s. 223]]</li>
<li>With enoximone the heart rate remains stable or rises slightly. [[K3 s. 222]] Levosimendan increases heart rate and may cause atrial fibrillation. [[K3 s. 223]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> For each drug, draw a diagram with a cardiac branch and a vascular branch. Label the cardiac branches with Ca²⁺ entry or Ca²⁺ sensitivity as appropriate. Label the vascular branches with Ca²⁺ flux or the K⁺ channel. [[K3 s. 222–223]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> How can enoximone worsen ischaemia? [[K3 s. 222]] What feature of milrinone excretion explains the need for a lower dose in renal impairment? [[K3 s. 223]] How do the kinetics of aminophylline elimination change when the enzymes become saturated? [[K3 s. 221]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a13c-ozet"><h2>Summary</h2><ul class="ozet">
<li>With aminophylline, bronchodilatation is accompanied by stronger diaphragmatic contraction and increased sensitivity to CO₂. [[K3 s. 221]]</li>
<li>With enoximone, cardiac output rises while filling pressures fall. [[K3 s. 222]]</li>
<li>Most of the milrinone dose passes unchanged into the urine. [[K3 s. 223]]</li>
<li>Levosimendan acts through troponin C in the heart and ATP-sensitive K⁺ channels in blood vessels. [[K3 s. 223]]</li>
<li>The use of glucagon is limited to β-blocker overdose, and that of intravenous calcium to hyperkalaemia and circulatory collapse due to Ca²⁺ channel antagonist overdose. [[K3 s. 223]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="13c"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/13b">← 13b · Synthetic sympathomimetics</a><a href="#/dersler/farmakoloji/14a">Next: 14a · α-adrenoceptor antagonists →</a></nav>
</section>`
};
