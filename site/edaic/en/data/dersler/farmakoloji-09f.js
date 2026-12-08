VERI.sorular = VERI.sorular || {};
VERI.sorular['far09f-1'] = {
  no: 1, kok: 'Xenon and oxygen', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 133–135]]',
  onermeler: [
    { t: 'Xenon wears off more slowly than desflurane.', d: false, n: 'The blood:gas partition coefficient of xenon is 0.14, and it wears off faster than desflurane. [[K3 s. 133]]' },
    { t: 'Xenon decreases respiratory rate while increasing tidal volume.', d: true, n: 'These two changes keep minute volume constant. [[K3 s. 134]]' },
    { t: 'Xenon is metabolised before it is eliminated from the body.', d: false, n: 'Xenon is eliminated via the lungs without being metabolised. [[K3 s. 134]]' },
    { t: 'The zeolite in an oxygen concentrator adsorbs nitrogen.', d: true, n: 'Once nitrogen is retained, the remaining gas contains about 97% O₂. [[K3 s. 134]]' },
    { t: 'Prolonged administration of 100% oxygen dilates the coronary arteries.', d: false, n: 'Prolonged administration of 100% O₂ causes coronary vasoconstriction and slightly reduces cardiac output. [[K3 s. 135]]' }
  ]
};
VERI.sorular['far09f-2'] = {
  no: 2, kok: 'Synthesis and effects of nitric oxide', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 135–136]]',
  onermeler: [
    { t: 'Constitutive NOS is dependent on Ca²⁺/calmodulin.', d: true, n: 'The constitutive form, found in various tissues including endothelium and neurons, is dependent on Ca²⁺/calmodulin. [[K3 s. 135]]' },
    { t: 'Endothelium-derived nitric oxide facilitates platelet aggregation.', d: false, n: 'Endothelium-derived NO inhibits platelet aggregation. [[K3 s. 135]]' },
    { t: 'Inhaled NO is rapidly inactivated in erythrocytes.', d: true, n: 'Rapid inactivation explains why inhaled NO has no effect in the systemic circulation. [[K3 s. 136]]' },
    { t: 'Inhaled NO exerts its effect in ARDS through bronchodilatation.', d: false, n: 'NO does not cause bronchodilatation, but it can reduce ventilation/perfusion mismatch in ARDS. [[K3 s. 136]]' },
    { t: 'L-NMMA is an L-arginine analogue that inhibits NOS.', d: true, n: 'The guanidino group of L-NMMA is modified, and this analogue antagonises NOS. [[K3 s. 136]]' }
  ]
};
VERI.sorular['far09f-3'] = {
  no: 3, kok: 'Helium, carbon dioxide and absorbents', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 137]]',
  onermeler: [
    { t: 'The specific gravity of Heliox is lower than that of pure helium.', d: false, n: 'The specific gravity is 0.337 for Heliox and 0.178 for pure helium. [[K3 s. 137]]' },
    { t: 'Helium/oxygen mixtures are used in deep diving to avoid nitrogen narcosis.', d: true, n: 'The purpose of using helium in the breathing mixture in deep diving is to prevent nitrogen narcosis. [[K3 s. 137]]' },
    { t: 'Carbon dioxide can be used in cryotherapy.', d: true, n: 'Uses of CO₂ include cryotherapy and laparoscopic insufflation. [[K3 s. 137]]' },
    { t: 'A PaCO₂ above 10 kPa can depress respiration.', d: true, n: 'Above this level, respiratory depression and narcosis may develop. [[K3 s. 137]]' },
    { t: 'NaOH is re-formed in the final step of the soda lime reaction.', d: true, n: 'Sodium carbonate and calcium hydroxide form calcium carbonate and NaOH. [[K3 s. 137]]' }
  ]
};

const A09F_NAV = [
  ['xe', 'Xenon'], ['o2', 'Oxygen'], ['no', 'Nitric oxide'], ['he', 'Helium'],
  ['co2', 'Carbon dioxide'], ['absorban', 'Absorbents'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary']
];
const A09F_SEKIL = (ad, baslik, dip) => `<div class="viz a09f-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${dip}</p></div>`;

SAYFALAR['dersler/farmakoloji/09f'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 2 · Chapter 9 · Lesson 09f',
  baslik: 'Xenon and non-anaesthetic medical gases',
  lede: 'The low solubility of xenon in blood explains the speed of its anaesthetic effect, and the low density of Heliox explains its benefit in a narrowed airway. [[K3 s. 133]] [[K3 s. 137]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A09F_NAV.map(([id, ad]) => `<button type="button" data-scroll="a09f-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a09f-xe">
<h2>Xenon</h2>
<p class="intro">The blood:gas partition coefficient of xenon is only 0.14. [[K3 s. 133]] Xenon therefore takes effect and wears off faster than either desflurane or N₂O. [[K3 s. 133]]</p>
<ul class="ozet"><li><b>Comparison with N₂O.</b> Xenon is 3 times as dense and 1.5 times as viscous as N₂O. An increase in airway resistance might be expected at high concentrations, but the clinical effect is probably small. [[K3 s. 134]]</li></ul>
${A09F_SEKIL('a09f_ksenon', 'How is minute volume preserved while breathing slows?', 'The volume trace is schematic. Both views show the same time span. [[K3 s. 134]]')}
<ul class="ozet">
<li><b>Properties and production.</b> Inert, odourless xenon makes up 0.0000087% of the atmosphere, poses no occupational or environmental hazard and has a MAC of 71%. [[K3 s. 133]] It is obtained by fractional distillation of air, and it costs about 2000 times as much to produce as N₂O. [[K3 s. 134]]</li>
<li><b>Respiration and circulation.</b> Unlike other inhalational anaesthetics, xenon slows the respiratory rate while increasing tidal volume. [[K3 s. 134]] Even at high concentrations it does not appear to cause diffusion hypoxia as N₂O does. [[K3 s. 134]] Myocardial contractility is unchanged, and heart rate may fall slightly. [[K3 s. 134]]</li>
<li><b>Brain and analgesia.</b> Xenon can be used to enhance brain CT imaging, and ¹³³Xe to measure cerebral blood flow. [[K3 s. 134]] It appears to increase cerebral flow to a variable extent in humans, so it is not recommended in neuroanaesthesia. [[K3 s. 134]] It provides marked analgesia. [[K3 s. 134]]</li>
<li><b>Elimination.</b> Xenon is eliminated via the lungs without being metabolised. [[K3 s. 134]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a09f-o2">
<h2>Oxygen</h2>
<p class="intro">Oxygen given to prevent hypoxaemia should be prescribed like any other treatment. [[K3 s. 134]]</p>
<ul class="ozet"><li><b>Cylinder.</b> Oxygen is stored as a gas at 137 bar in a black cylinder with a white shoulder. [[K3 s. 134]]</li><li><b>Vacuum-insulated evaporator.</b> In the outdoor tank, oxygen is liquid at 10 bar and −180°C. Two of the three legs are hinged. The third leg is connected to a weighing device, and the contents are read from a dial. [[K3 s. 134]]</li></ul>
${A09F_SEKIL('a09f_oksijen', 'How does zeolite separate the gases in air?', 'Schematic section. The outlet gas contains about 97% O₂. [[K3 s. 134]]')}
<p>O₂ can be produced by fractional distillation of air. [[K3 s. 134]] In a concentrator, zeolite adsorbs nitrogen and about 97% of the remaining gas is O₂. [[K3 s. 134]] The boiling point is −182°C, the critical temperature −119°C and the critical pressure 50 bar. [[K3 s. 134]]</p>
<div class="tbl-wrap a09f-tablo"><table class="tbl"><thead><tr><th>Measurement medium</th><th>Method</th></tr></thead><tbody>
<tr><th>Gas mixture</th><td>Mass spectrometer, paramagnetic analyser or fuel cell [[K3 s. 135]]</td></tr>
<tr><th>O₂ dissolved in blood</th><td>Clark electrode, transcutaneous electrode or pulse oximetry [[K3 s. 135]]</td></tr>
<tr><th>In vitro blood sample</th><td>Bench-top analysis or co-oximetry [[K3 s. 135]]</td></tr></tbody></table></div>
<ul class="ozet">
<li><b>Circulation.</b> When hypoxaemia is corrected, all cardiovascular parameters improve. [[K3 s. 135]] Prolonged administration of 100% O₂ causes a small direct reduction in cardiac output and constricts the coronary arteries. [[K3 s. 135]] Pulmonary vascular resistance and pulmonary artery pressure fall. [[K3 s. 135]]</li>
<li><b>Ventilation.</b> High concentrations cause mild respiratory depression in healthy people. [[K3 s. 135]] In a patient whose breathing truly depends on hypoxic drive, even a moderate concentration can be fatal. [[K3 s. 135]]</li>
<li><b>Free radical toxicity.</b> When the partial pressure of O₂ exceeds 200 kPa, anxiety, nausea and seizures may occur. [[K3 s. 135]] Lipid peroxidation develops in the alveolar–capillary membrane, and some areas of the lung may collapse. [[K3 s. 135]] In the neonate, constriction of the developing retinal vessels can lead to retrolental fibroplasia. [[K3 s. 135]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a09f-no">
<h2>Nitric oxide</h2>
<p class="intro">Nitric oxide synthase (NOS) produces nitric oxide (NO) using one of the terminal guanidino nitrogens of L-arginine. [[K3 s. 135]]</p>
${A09F_SEKIL('a09f_no', 'How does NO production change in the endothelium?', 'Schematic section of an arteriolar wall. The dots show NO release qualitatively. [[K3 s. 135]]')}
<div class="note plain"><b>Atlas note.</b> The book states that constitutive NOS is stimulated by cGMP. In fact, cGMP does not stimulate NOS; it is the second messenger produced when NO activates soluble guanylate cyclase.</div>
<p>This endogenous molecule, formerly called endothelium-derived relaxing factor (EDRF), is also a by-product of nitric acid production and can be found as a contaminant in nitrous oxide cylinders. [[K3 s. 135]]</p>
<ul class="ozet">
<li><b>Vessels.</b> Continuous local NO production maintains basal dilatation in small arteries and arterioles. [[K3 s. 135]] Increased NO synthesis in response to shear stress may explain flow-mediated vasodilatation. [[K3 s. 135]] NO released from the endothelium inhibits platelet aggregation. [[K3 s. 135]]</li>
<li><b>Inflammation.</b> NO produced in large amounts after induction can be cytotoxic, and the radicals it forms can cause cell damage and capillary leak. [[K3 s. 135]] In septic shock, excess production causes hypotension and capillary leak. [[K3 s. 135]] NO from macrophages and neutrophils can be toxic to some pathogens and may play an important role in host defence. [[K3 s. 136]]</li>
<li><b>Lung.</b> Endogenous NO provides basal vasodilatation in pulmonary and bronchial vessels, and hypoxia can reverse this effect. [[K3 s. 136]] Inhaled NO (up to 40 ppm) can reduce ventilation/perfusion mismatch in ARDS and pulmonary hypertension in the neonate. [[K3 s. 136]] Because it is rapidly inactivated in erythrocytes, it does not affect the systemic circulation. [[K3 s. 136]] Its affinity for haemoglobin is 1500 times that of CO, and it has no bronchodilator effect. [[K3 s. 136]]</li>
<li><b>Nervous system.</b> Nerves containing NO are distributed throughout the central nervous system. [[K3 s. 136]] They are thought to play a role in wakefulness, pain perception, programmed cell death, and long-term neuronal depression and excitation that retain a trace of earlier signals. [[K3 s. 136]] In the periphery, they regulate regional blood flow in the corpus cavernosum. [[K3 s. 136]]</li>
<li><b>Pharmacological effects.</b> N-monomethyl-L-arginine (L-NMMA), an L-arginine analogue with a modified guanidino group, inhibits NOS. [[K3 s. 136]] It has been used to raise blood pressure in septic shock, but it does not alter the course of the disease and no effect on survival has been shown. [[K3 s. 136]] The effects of sodium nitroprusside and organic nitrates (e.g. glyceryl trinitrate) depend on spontaneous release of NO in smooth muscle or on their metabolism to NO. [[K3 s. 136]]</li></ul>
<h3>Inhaled NO in adult intensive care · United Kingdom, 1997</h3>
<p>These limits were set out in 1997 by a group of doctors and representatives from the government departments responsible for health and industry. [[K3 s. 136]]</p>
<div class="tbl-wrap a09f-tablo"><table class="tbl"><thead><tr><th>Heading</th><th>1997 guidance</th></tr></thead><tbody>
<tr><th>Indication</th><td>Right heart failure or severe ARDS (PaO₂ &lt; 12 kPa at FiO₂ = 1 despite optimal ventilation). [[K3 s. 136]]</td></tr>
<tr><th>Dose</th><td>The lowest effective dose, at most 40 ppm. [[K3 s. 136]]</td></tr>
<tr><th>Administration</th><td>Injection synchronised with inspiration is preferred. [[K3 s. 136]] In a continuous system, the gas is delivered through a calibrated flowmeter. [[K3 s. 136]] Pressure regulators and connections must be made of stainless steel. [[K3 s. 136]]</td></tr>
<tr><th>Gas monitoring</th><td>A chemiluminescence or electrochemical analyser has an accuracy of 1 ppm. [[K3 s. 136]]</td></tr>
<tr><th>Methaemoglobin</th><td>Measured before starting, after starting and then every day. [[K3 s. 136]] Clinically important methaemoglobinaemia is very rare, and more likely in children and in methaemoglobin reductase deficiency. [[K3 s. 136]]</td></tr>
<tr><th>Environment</th><td>The 8-hour time-weighted average is at most 25 ppm. [[K3 s. 136]] Scavenging of waste gas is not required in a well-ventilated unit. [[K3 s. 136]]</td></tr>
<tr><th>Contraindications</th><td>Methaemoglobinaemia (the book also lists the following in brackets: bleeding diathesis, intracranial haemorrhage, severe left ventricular failure). [[K3 s. 136]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="a09f-he">
<h2>Helium</h2>
<p class="intro">The low density of Heliox increases velocity in turbulent flow. [[K3 s. 137]]</p>
<div class="tbl-wrap a09f-tablo"><table class="tbl"><caption>Specific gravity relative to air [[K3 s. 137]]</caption><thead><tr><th>He</th><th>Heliox</th><th>O₂</th><th>Air</th></tr></thead><tbody><tr><td>0.178</td><td>0.337</td><td>1.091</td><td>1</td></tr></tbody></table></div>
${A09F_SEKIL('a09f_helyum', 'How do air and Heliox flow through the same narrowing?', 'Schematic/qualitative flow. Compare the traces passing through the narrowed region. [[K3 s. 137]]')}
<ul class="ozet">
<li><b>Supply.</b> Helium is inert and does not support combustion. [[K3 s. 137]] 100% He is supplied at 137 bar in a brown cylinder, and Heliox (79% He, 21% O₂) in a brown cylinder with a white shoulder. [[K3 s. 137]]</li>
<li><b>Narrowed airway.</b> In upper airway obstruction caused, for example, by a tumour, Heliox reduces the work of breathing and improves oxygenation. [[K3 s. 137]]</li>
<li><b>Diving and voice.</b> In deep diving, a He/O₂ mixture is used to prevent nitrogen narcosis. [[K3 s. 137]] Because low density raises the frequency of sound, speech sounds high-pitched. [[K3 s. 137]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a09f-co2">
<h2>Carbon dioxide</h2>
<p class="intro">Minute volume rises as PaCO₂ rises, but respiration may be depressed once 10 kPa is exceeded. [[K3 s. 137]]</p>
${A09F_SEKIL('a09f_karbondioksit', 'How are respiration and the brain affected when PaCO₂ rises?', 'Schematic/qualitative respiratory and brain response. [[K3 s. 137]]')}
<ul class="ozet">
<li><b>Supply.</b> CO₂ is colourless and has a pungent smell at high concentrations. [[K3 s. 137]] It is stored as a liquid at 20°C and 51 bar in grey cylinders (size C 450 litres, size E 1800 litres). [[K3 s. 137]]</li>
<li><b>Physical properties.</b> The critical temperature is 31°C and the critical pressure 73.8 bar. [[K3 s. 137]] The book gives −78.5°C as the boiling point. [[K3 s. 137]]</li>
<li><b>Uses.</b> It is used for insufflation in laparoscopy, for cryotherapy, and sometimes to stimulate breathing after general anaesthesia. [[K3 s. 137]]</li>
<li><b>Circulation.</b> Through sympathetic stimulation, heart rate, blood pressure and cardiac output rise and the coronary arteries dilate. [[K3 s. 137]] A high PaCO₂ increases the likelihood of arrhythmia. [[K3 s. 137]]</li></ul>
<div class="tbl-wrap a09f-tablo"><table class="tbl"><thead><tr><th>Heart and vessels</th><th>Prolonged administration of 100% O₂</th><th>Rise in CO₂</th></tr></thead><tbody>
<tr><th>Cardiac output</th><td>Directly decreases slightly. [[K3 s. 135]]</td><td>Increases through sympathetic stimulation. [[K3 s. 137]]</td></tr>
<tr><th>Coronary arteries</th><td>Constrict. [[K3 s. 135]]</td><td>Dilate. [[K3 s. 137]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Atlas note.</b> The book calls −78.5°C the "boiling" point. At atmospheric pressure the correct term is sublimation: solid CO₂ passes directly into gas.</div>
</section>

<section class="wrap blk ders-sec" id="a09f-absorban">
<h2>Carbon dioxide absorbents</h2>
<p class="intro">In a circle system, the absorbent binds CO₂ chemically and so prevents rebreathing of CO₂. [[K3 s. 137]]</p>
${A09F_SEKIL('a09f_absorban', 'Into which product is exhaled CO₂ converted in the granule?', 'Schematic section. The magnified view shows the carbon-containing product of the selected reaction. [[K3 s. 137]]')}
<p>The book describes soda lime, based mainly on sodium hydroxide, for the United Kingdom, and baralyme, based on potassium hydroxide, for the USA. [[K3 s. 137]]</p>
</section>

<section class="wrap blk ders-sec" id="a09f-p1">
<h2>Part I · Multiple true–false</h2><p>Assess each statement independently and compare your answer with the rationale.</p>
<div class="viz"><div data-viz="mtf" data-q="far09f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far09f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far09f-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="a09f-p2">
<h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Why might inhaled NO be considered in ARDS? Explain why its effect remains limited to the lung. According to the 1997 guidance reported in the book, what would guide your choice of patient, how would you administer the gas and what would you monitor?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Inhaled NO can reduce ventilation/perfusion mismatch in ARDS. [[K3 s. 136]]</li>
<li>Erythrocytes inactivate NO rapidly, so the systemic circulation is not affected. [[K3 s. 136]]</li>
<li>The guidance defines severe ARDS as PaO₂ &lt; 12 kPa despite optimal ventilation and FiO₂ = 1, and also lists right heart failure. [[K3 s. 136]]</li>
<li>The contraindications heading includes methaemoglobinaemia, bleeding diathesis, intracranial haemorrhage and severe left ventricular failure. [[K3 s. 136]]</li>
<li>The preference is synchronised inspiratory injection with the lowest effective dose (at most 40 ppm). [[K3 s. 136]] A continuous system requires a calibrated flowmeter. [[K3 s. 136]]</li>
<li>Gas analyser accuracy is 1 ppm, and the 8-hour average limit in the environment is 25 ppm. [[K3 s. 136]] Methaemoglobin is measured before treatment, after starting and daily. [[K3 s. 136]]</li>
</ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw an arrow from a pulmonary vessel to an erythrocyte. Mark pulmonary vasodilatation and rapid inactivation of NO within erythrocytes, and write the dose and monitoring limits beside it. [[K3 s. 136]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> How does hypoxia change the pulmonary effect of endogenous NO? How do the effects of NOS inhibition on blood pressure and on survival in septic shock differ? [[K3 s. 136]]</div></div>
</section>

<section class="wrap blk ders-sec" id="a09f-ozet">
<h2>Summary</h2><ul class="ozet">
<li>The effect of xenon begins and ends quickly, and xenon is exhaled unchanged. [[K3 s. 133–134]]</li>
<li>In O₂ toxicity, free radicals affect the central nervous system and the alveolar–capillary membrane. [[K3 s. 135]]</li>
<li>The pulmonary effect of inhaled NO ends rapidly in the erythrocyte. [[K3 s. 136]]</li>
<li>Thanks to its low density, Heliox reduces the work of breathing in upper airway obstruction. [[K3 s. 137]]</li>
<li>When PaCO₂ exceeds 10 kPa, respiratory depression and narcosis may develop. [[K3 s. 137]]</li>
<li>In the soda lime reaction, the carbon of CO₂ is retained in calcium carbonate. [[K3 s. 137]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="09f"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/09e">← 09e · Pharmacology of inhalational agents and individual agents</a><a href="#/dersler/farmakoloji/10a">Next: 10a · Opioids: physiology, receptors and morphine →</a></nav>
</section>`
};
