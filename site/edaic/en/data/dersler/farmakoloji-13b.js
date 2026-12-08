VERI.sorular = VERI.sorular || {};
VERI.sorular['far13b-1'] = {
  no: 1, kok: 'Vascular resistance, cardiac output and vasopressor response', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 214–215]] [[K3 s. 219]]',
  onermeler: [
    {t:'Direct β₁ stimulation contributes to the pressor effect of phenylephrine.', d:false, n:'Phenylephrine is a direct α₁ agonist and does not stimulate β receptors. [[K3 s. 214]]'},
    {t:'With phenylephrine, cardiac output may fall as blood pressure rises.', d:true, n:'Vascular resistance rises and reflex bradycardia may develop, so output falls. [[K3 s. 215]]'},
    {t:'Tachyphylaxis to ephedrine is related to depletion of noradrenaline stores in sympathetic nerves.', d:true, n:'As the stores empty, the indirect effect of ephedrine weakens. [[K3 s. 219]]'},
    {t:'Metaraminol lowers pulmonary artery pressure.', d:false, n:'An increase in pulmonary vascular resistance raises pulmonary artery pressure. [[K3 s. 219]]'},
    {t:'Ephedrine increases renal blood flow.', d:false, n:'Renal blood flow and glomerular filtration rate fall. [[K3 s. 219]]'},
  ],
};
VERI.sorular['far13b-2'] = {
  no: 2, kok: 'Effects and kinetics of the synthetic catecholamines', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 215–217]]',
  onermeler: [
    {t:'With isoprenaline, the rise in output may not be enough to maintain blood pressure.', d:true, n:'β₂ stimulation can reduce systemic vascular resistance. [[K3 s. 215]]'},
    {t:'Dobutamine slows the ventricular response in atrial flutter.', d:false, n:'Faster AV conduction may increase the ventricular rate. [[K3 s. 216]]'},
    {t:'Dopexamine has agonist activity at D₁ receptors.', d:true, n:'Its main targets are D₁ and β₂ receptors. [[K3 s. 217]]'},
    {t:'The half-life of dobutamine is 2 minutes.', d:true, n:'COMT rapidly converts dobutamine to inactive metabolites and its half-life is 2 minutes. [[K3 s. 216]]'},
    {t:'Dopexamine increases myocardial oxygen extraction.', d:false, n:'Coronary flow increases slightly, while myocardial oxygen extraction is unchanged. [[K3 s. 217]]'},
  ],
};
VERI.sorular['far13b-3'] = {
  no: 3, kok: 'Effects of β₂ agonists and differences within the group', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 217–218]]',
  onermeler: [
    {t:'Salbutamol potentiates hypoxic pulmonary vasoconstriction.', d:false, n:'Because it reverses this vasoconstriction, shunt increases and hypoxaemia may develop. [[K3 s. 217]]'},
    {t:'Salbutamol moves potassium into cells via the Na⁺/K⁺ ATPase.', d:true, n:'Stimulation of the pump increases potassium entry into cells and causes hypokalaemia. [[K3 s. 218]]'},
    {t:'The long, non-polar side chain of salmeterol contributes to its duration of action.', d:true, n:'Binding of the chain to the β₂ receptor gives an effect lasting about 12 hours. [[K3 s. 218]]'},
    {t:'Ritodrine crosses the placenta and may cause fetal tachycardia.', d:true, n:'Fetal tachycardia is possible, and tachycardia in the mother is common during treatment. [[K3 s. 218]]'},
    {t:'Terbutaline also has some activity at β₁ receptors.', d:true, n:'Although the β₂ effect predominates with terbutaline, β₁ activity is retained. [[K3 s. 218]]'},
  ],
};

const A13B_NAV = [
  ['fen','Phenylephrine'], ['katekol','Synthetic catecholamines'], ['beta','β₂ agonistler'],
  ['karma','Mixed agonists'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
];
SAYFALAR['dersler/farmakoloji/13b'] = {
  grup:'dersler', eyebrow:'Pharmacology · Part 3 · Chapter 13 · Lesson 13b', baslik:'Synthetic sympathomimetics',
  lede:'Phenylephrine raises pressure by increasing vascular resistance. [[K3 s. 214]] Isoprenaline, even though it increases cardiac output, may fail to maintain pressure. [[K3 s. 215]]',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${A13B_NAV.map(([id, ad]) => `<button type="button" data-scroll="a13b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a13b-fen">
<h2>Phenylephrine · What happens to output as resistance rises?</h2>
<p class="intro">Phenylephrine is a potent, direct α₁ agonist with no β effect. [[K3 s. 214]]</p>
<ul><li><b>IV bolus, 50–100 µg.</b> Pressure rises rapidly. The effect lasts 5–10 minutes. [[K3 s. 215]]</li>
<li><b>Intramuscular or subcutaneous, 2–5 mg.</b> The effect begins at 15 minutes and lasts up to 1 hour. [[K3 s. 215]]</li></ul>
<div class="viz"><div class="viz-head"><h3>From route of administration to pressure response</h3></div><div data-viz="a13b_yol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative pressure response and time course by route of administration. [[K3 s. 214–215]]</p></div>
<p>Resistance and arterial pressure rise rapidly, reflex bradycardia may develop and cardiac output falls. [[K3 s. 214–215]]</p>
<ul class="ozet">
<li><b>Preparation.</b> Each 1 mL of the clear solution contains 10 mg. [[K3 s. 215]]</li>
<li><b>Anaesthesia.</b> It raises the low vascular resistance caused by spinal anaesthesia or systemic drugs. [[K3 s. 215]] When resistance falls during general anaesthesia, the left-to-right intracardiac shunt may reverse in some patients, and phenylephrine can restore the original direction. [[K3 s. 215]]</li>
<li><b>Obstetrics.</b> In hypotension following spinal anaesthesia, the cord blood gas profile is more favourable than with ephedrine. [[K3 s. 215]]</li>
<li><b>Other uses.</b> It is available as a nasal decongestant and a mydriatic. [[K3 s. 215]] Its use may be limited in supraventricular tachycardia accompanying hypotension. [[K3 s. 215]]</li>
<li><b>Organ effects.</b> It is not arrhythmogenic, does not stimulate the central nervous system and, like noradrenaline, reduces renal blood flow. [[K3 s. 215]]</li>
<li><b>Kinetics.</b> It is metabolised in the liver by monoamine oxidase (MAO). [[K3 s. 215]] Its metabolites and their route of elimination have not been defined. [[K3 s. 215]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a13b-katekol">
<h2>Synthetic catecholamines · Three ways to increase output</h2>
<p class="intro">Among the synthetic agents, only isoprenaline, dobutamine and dopexamine are catecholamines. [[K3 s. 213]] All three have hydroxyl groups at positions 3 and 4 of the benzene ring. [[K3 s. 213]]</p>
<ul><li><b>Isoprenaline.</b> β₁ stimulation increases rate and contractility. Arterial pressure is variable because of the β₂-mediated fall in resistance. [[K3 s. 215]]</li>
<li><b>Dobutamine.</b> Rate and contractility increase. Despite a limited fall in resistance, pressure usually rises. [[K3 s. 216]]</li>
<li><b>Dopexamine.</b> Cardiac β₂ stimulation increases contractility. Peripheral β₂ stimulation reduces afterload and pressure may fall. [[K3 s. 217]]</li></ul>
<div class="viz"><div class="viz-head"><h3>How does pressure change when cardiac output rises?</h3></div><div data-viz="a13b_debi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Common catechol ring (R: side chain). [[K3 s. 213–214]] The circulatory response is schematic/qualitative. [[K3 s. 215–217]]</p></div>
<h3>Isoprenaline</h3>
<ul class="ozet">
<li><b>Target.</b> It is very potent at β₁ and β₂ receptors and has no α effect. [[K3 s. 215]] β₁ stimulation increases heart rate, contractility, automaticity and output. [[K3 s. 215]]</li>
<li><b>Use.</b> In AV block or severe bradycardia associated with β-blockers, it is given as an intravenous (IV) infusion from the clear 1 mg.mL⁻¹ solution (0.5–10 µg.min⁻¹). [[K3 s. 215]] The metered-dose inhaler delivers 80 or 400 µg, and the 30 mg tablet is very rarely used. [[K3 s. 215]]</li>
<li><b>Airway.</b> In reversible obstruction, its use has been associated with increased mortality and it has been replaced by more specific β₂ agonists such as salbutamol. [[K3 s. 215]] It causes potent bronchodilatation in the lung and improves mucus flow by suppressing histamine release. [[K3 s. 216]] Anatomical dead space and ventilation-perfusion mismatch increase, and systemic hypoxaemia may develop. [[K3 s. 216]]</li>
<li><b>Coronary circulation.</b> Tachycardia shortens diastolic filling time, and if a low diastolic pressure reduces coronary perfusion, myocardial oxygen delivery may fall markedly. [[K3 s. 215–216]] Some coronary vasodilatation mitigates this effect. [[K3 s. 216]]</li>
<li><b>Other effects.</b> It stimulates the central nervous system and increases mesenteric and renal flow. [[K3 s. 216]] Through its β effects, blood glucose and free fatty acids rise. [[K3 s. 216]]</li>
</ul>
<h3>Dobutamine</h3>
<ul class="ozet">
<li><b>Target and use.</b> It is a directly acting derivative of isoprenaline with a predominant β₁ effect and a weak β₂ effect. [[K3 s. 216]] It is used at 0.5–20 µg.kg⁻¹.min⁻¹ for low output associated with infarction, cardiac surgery or cardiogenic shock. [[K3 s. 216]] It is an alternative to exercise in cardiac stress testing. [[K3 s. 216]]</li>
<li><b>Presentation.</b> Both preparations contain 250 mg of dobutamine. [[K3 s. 216]] One contains sodium metabisulphite in 20 mL of water, the other ascorbic acid in 5 mL of water. [[K3 s. 216]]</li>
<li><b>Heart.</b> Myocardial oxygen requirement increases along with contractility and rate. [[K3 s. 216]] It may provoke arrhythmias and, by speeding AV conduction, may increase the ventricular response in atrial fibrillation or flutter. [[K3 s. 216]] The book lists aortic stenosis and cardiac tamponade among the examples of outflow tract obstruction and advises avoiding dobutamine. [[K3 s. 216]]</li>
<li><b>Urine output.</b> It has no effect on the splanchnic circulation, but urine output may rise as cardiac output increases. [[K3 s. 216]]</li>
</ul>
<div class="note plain"><b>Atlas note.</b> The book gives tamponade as an example of outflow tract obstruction. In tamponade, the basic mechanism is restriction of diastolic filling of the heart by raised pericardial pressure.</div>
<h3>Dopexamine</h3>
<ul class="ozet">
<li><b>Target.</b> It is a synthetic analogue of dopamine. [[K3 s. 216]] It stimulates β₂ and D₁ receptors and may also inhibit noradrenaline reuptake. [[K3 s. 217]] Its D₂ and β₁ effects are minimal and it has no α effect. [[K3 s. 217]]</li>
<li><b>Presentation and use.</b> The IV preparation contains 50 mg in 5 mL (pH 2.5). [[K3 s. 217]] It is used at 0.5–6 µg.kg⁻¹.min⁻¹ to improve output and mesenteric perfusion. [[K3 s. 217]]</li>
<li><b>Perfusion.</b> Coronary flow increases slightly, and myocardial oxygen extraction is unchanged. [[K3 s. 217]] The heart rate response is variable and arrhythmia is rare. [[K3 s. 217]] Increased output and reduced regional resistance increase gut and renal blood flow, and urine output rises. [[K3 s. 217]]</li>
<li><b>Other effects.</b> β₂ stimulation causes bronchodilatation. [[K3 s. 217]] Nausea and vomiting may occur, and tremor and headache have been reported. [[K3 s. 217]]</li>
</ul>
<h3>Comparison of kinetics</h3>
<div class="tbl-wrap"><table class="tbl a13b-tablo"><thead><tr><th>Drug</th><th>Absorption, metabolism and elimination</th></tr></thead><tbody>
<tr><th>Isoprenaline</th><td>Although oral absorption is good, rapid first-pass metabolism by COMT in the liver reduces bioavailability. [[K3 s. 216]] A significant portion is excreted unchanged in the urine, together with its conjugated metabolites. [[K3 s. 216]]</td></tr>
<tr><th>Dobutamine</th><td>It is given IV only and its half-life is 2 minutes. [[K3 s. 216]] The inactive metabolites rapidly formed by COMT are conjugated and excreted in the urine. [[K3 s. 216]]</td></tr>
<tr><th>Dopexamine</th><td>It is cleared rapidly from the blood, with a half-life of 7 minutes. [[K3 s. 217]]</td></tr>
</tbody></table></div></section>
<section class="wrap blk ders-sec" id="a13b-beta">
<h2>β₂ agonists · Bronchus, potassium and uterus</h2>
<p class="intro">The main target of salbutamol is the β₂ receptor and its fundamental effect is relaxation of bronchial smooth muscle. [[K3 s. 217]]</p>
<ul><li><b>Lung.</b> When hypoxic pulmonary vasoconstriction is abolished, shunt increases and hypoxaemia may develop. Adequate oxygen should be given with nebulised salbutamol. [[K3 s. 217]]</li>
<li><b>Potassium.</b> When the Na⁺/K⁺ ATPase is stimulated, K⁺ enters the cell and hypokalaemia develops. [[K3 s. 218]]</li>
<li><b>Uterus.</b> It is sometimes used in preterm labour. [[K3 s. 217]] It relaxes the pregnant uterus. A small amount crosses the placenta. [[K3 s. 218]]</li></ul>
<div class="viz"><div class="viz-head"><h3>Where does salbutamol move potassium?</h3></div><div data-viz="a13b_doku"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative potassium transport. [[K3 s. 217–218]]</p></div>
<p>Salbutamol, a synthetic sympathomimetic amine, is used in reversible lower airway obstruction and sometimes in preterm labour. [[K3 s. 217]]</p>
<div class="cols"><div class="card"><h3>Salbutamol preparations</h3><ul>
<li>Clear solution to be diluted for IV infusion, 50–500 µg.mL⁻¹. [[K3 s. 217]]</li>
<li>Metered-dose inhaler 100 µg, dry powder 200–400 µg. [[K3 s. 217]]</li>
<li>Nebuliser solution 2.5–5 mg.mL⁻¹. [[K3 s. 217]]</li>
<li>Syrup 0.4 mg.mL⁻¹, tablets 2, 4 or 8 mg. [[K3 s. 217]]</li></ul></div>
<div class="card"><h3>Circulation and metabolism</h3><ul>
<li>Particularly at high IV doses, β₁ stimulation may cause tachycardia, which limits the dose. [[K3 s. 217]]</li>
<li>At low doses, β₂-mediated vasodilatation may sometimes lower pressure, and arrhythmia may be triggered, especially in hypokalaemia. [[K3 s. 217]]</li>
<li>Blood glucose rises, especially in diabetics, and concurrent steroids exaggerate the rise. [[K3 s. 218]]</li>
<li>A direct effect on skeletal muscle may cause tremor. [[K3 s. 218]]</li></ul></div></div>
<p><b>Kinetics.</b> Absorption from the gut is incomplete and hepatic first-pass metabolism is marked. [[K3 s. 218]] The effect begins rapidly with inhalation and IV administration. [[K3 s. 218]] Protein binding is 10% and the half-life is 4–6 hours. [[K3 s. 218]] The inactive 4-O-sulphate formed in the liver is excreted in the urine together with the parent drug. [[K3 s. 218]]</p>
<h3>What distinguishes the drugs in this group?</h3>
<ul class="ozet">
<li><b>Salmeterol.</b> It is used in nocturnal and exercise-induced asthma and should not be used in an acute attack because its onset is relatively slow. [[K3 s. 218]] Binding of the long, non-polar side chain to the β₂ receptor gives an effect lasting about 12 hours. [[K3 s. 218]] Compared with salbutamol, it is 15 times more potent at β₂ and one-quarter as potent at β₁. [[K3 s. 218]]</li>
<li><b>Additional effects of salmeterol.</b> Its overall effects are similar to those of salbutamol. [[K3 s. 218]] It prevents release of histamine, leukotrienes and prostaglandin D₂ from mast cells and has additional anti-inflammatory effects distinct from those of steroids. [[K3 s. 218]]</li>
<li><b>Ritodrine.</b> This β₂ agonist, used in preterm labour, frequently causes β₁-mediated tachycardia in the mother. [[K3 s. 218]] It crosses the placenta and may cause fetal tachycardia. [[K3 s. 218]] It has been associated with fatal maternal pulmonary oedema. [[K3 s. 218]] It causes hypokalaemia and hyperglycaemia and, at high levels, vomiting, restlessness and seizures. [[K3 s. 218]]</li>
<li><b>Terbutaline.</b> This β₂ agonist, which has some β₁ activity, is used in asthma and uncomplicated preterm labour. [[K3 s. 218]] Its side effects are similar to those of the other drugs in the group. [[K3 s. 218]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a13b-karma">
<h2>Mixed agonists · Ephedrine and metaraminol</h2>
<p class="intro">Both amines have direct and indirect actions, but cardiac output responds differently to the two drugs as blood pressure rises. [[K3 s. 219]]</p>
<ul><li><b>Ephedrine.</b> Heart rate, cardiac output and arterial pressure increase. [[K3 s. 219]]</li>
<li><b>Metaraminol.</b> The increase in systemic resistance raises pressure. Despite its β effect, cardiac output often falls. [[K3 s. 219]]</li></ul>
<div class="viz"><div class="viz-head"><h3>Why does the indirect effect of ephedrine weaken?</h3></div><div data-viz="a13b_karma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative noradrenaline release. [[K3 s. 219]]</p></div>
<h3>Ephedrine</h3>
<ul class="ozet">
<li><b>Origin and presentation.</b> It occurs naturally in some plants and is synthesised for medical use. [[K3 s. 218]] Of its four isomers, only the L form is active. [[K3 s. 219]] It is available as tablets, elixir, nasal drops and a 30 mg.mL⁻¹ solution for injection. [[K3 s. 219]]</li>
<li><b>Use.</b> It is given IV for hypotension due to regional anaesthesia. [[K3 s. 219]] In obstetrics, cord blood pH is lower than with pure α agonists, but it is still preferred in relative maternal bradycardia. [[K3 s. 219]] It is also used to treat bronchospasm, nocturnal enuresis and narcolepsy. [[K3 s. 219]]</li>
<li><b>Noradrenaline.</b> It inhibits the action of MAO on noradrenaline. [[K3 s. 219]] Its indirect effect depends on the noradrenaline stores in nerve endings, and tachyphylaxis may develop as the stores are depleted. [[K3 s. 219]] It must be used with great caution in patients taking MAO inhibitors. [[K3 s. 219]]</li>
<li><b>Organ effects.</b> Coronary flow and myocardial oxygen consumption increase, and arrhythmia may be triggered. [[K3 s. 219]] It stimulates respiration and causes bronchodilatation. [[K3 s. 219]] Renal blood flow and glomerular filtration rate fall. [[K3 s. 219]]</li>
<li><b>Kinetics.</b> Absorption is good after oral, intramuscular and subcutaneous administration. [[K3 s. 219]] Unlike adrenaline, it is not broken down by MAO or COMT, its effect lasts longer and its elimination half-life is 4 hours. [[K3 s. 219]] Part is metabolised in the liver, and 65% is excreted unchanged in the urine. [[K3 s. 219]]</li>
</ul>
<h3>Metaraminol</h3>
<ul class="ozet">
<li><b>Target and dose.</b> This synthetic amine has a predominant α₁ effect, although it has some β activity. [[K3 s. 219]] The clear solution contains 10 mg.mL⁻¹, and for hypotension due to spinal or epidural anaesthesia a 0.5–2 mg IV bolus is usually sufficient. [[K3 s. 219]]</li>
<li><b>Regional circulation.</b> Coronary artery flow increases indirectly. [[K3 s. 219]] An increase in pulmonary vascular resistance raises pulmonary artery pressure. [[K3 s. 219]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="a13b-p1">
<h2>Part I · Multiple true–false</h2><p>Answer each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="far13b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far13b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far13b-3"></div></div></section>
<section class="wrap blk ders-sec" id="a13b-p2">
<h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>How would you compare phenylephrine and ephedrine for hypotension due to spinal anaesthesia in obstetrics? How do heart rate and cord blood gas results affect your choice?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Phenylephrine increases resistance and pressure through direct α₁ stimulation. [[K3 s. 214]]</li>
<li>Reflex bradycardia may develop and cardiac output falls. [[K3 s. 215]]</li>
<li>Through its direct and indirect effects, ephedrine increases heart rate, output and pressure. [[K3 s. 219]]</li>
<li>With ephedrine, the response may weaken on repeated administration because the noradrenaline stores are depleted. [[K3 s. 219]]</li>
<li>Cord blood gas results are more favourable with phenylephrine. [[K3 s. 215]] Relative maternal bradycardia favours ephedrine. [[K3 s. 219]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw the pressure, heart rate and output arrows for the two drugs side by side, showing that phenylephrine may cause a reflex fall in heart rate. [[K3 s. 215]] [[K3 s. 219]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> Why may output fall with metaraminol despite its β activity? [[K3 s. 219]] How does dopexamine change afterload? [[K3 s. 217]]</div></div></section>
<section class="wrap blk ders-sec" id="a13b-ozet"><h2>Summary</h2><ul class="ozet">
<li>With phenylephrine, the rise in pressure may be accompanied by reflex bradycardia. [[K3 s. 215]]</li>
<li>With isoprenaline, the β₂-mediated fall in resistance may limit the rise in blood pressure that would otherwise result from increased cardiac output. [[K3 s. 215]]</li>
<li>The β₁ effect of dobutamine predominates, whereas dopexamine stimulates β₂ and D₁ receptors. [[K3 s. 216–217]]</li>
<li>With salbutamol, the bronchi dilate while pulmonary shunt may increase. [[K3 s. 217]] Salmeterol has a relatively slow onset and is active for about 12 hours. [[K3 s. 218]]</li>
<li>The indirect effect of ephedrine depends on noradrenaline stores, and with metaraminol output often falls against the raised systemic resistance. [[K3 s. 219]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="13b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/13a">← 13a · Adrenergic physiology and natural catecholamines</a><a href="#/dersler/farmakoloji/13c">Next: 13c · Other inotropic agents →</a></nav></section>`,
};
