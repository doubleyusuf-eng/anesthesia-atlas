VERI.sorular = VERI.sorular || {};
VERI.sorular['far09e-1'] = {
  no: 1, kok: 'Nitrous oxide and Entonox', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 124–128]]',
  onermeler: [
    { t: 'In a cylinder containing liquid N₂O, the pressure gauge shows the amount remaining.', d: false, n: 'While liquid remains, the pressure gauge cannot show how much N₂O is left. [[K3 s. 124]]' },
    { t: 'At a high inspired N₂O fraction, FA/FI rises more quickly.', d: true, n: 'The large gradient produced by the high concentration increases gas transfer to the capillaries. [[K3 s. 125]]' },
    { t: 'The cause of diffusion hypoxia is the passage of N₂O from the alveolus into the blood.', d: false, n: 'At the end of anaesthesia, N₂O returning from the blood to the alveolus dilutes the alveolar gases, including oxygen. [[K3 s. 126]]' },
    { t: 'Entonox is used for analgesia in labour.', d: true, n: 'The mixture of equal parts N₂O and O₂ is used in labour and in other painful procedures. [[K3 s. 127]]' },
    { t: 'N₂O inactivates vitamin B₁₂ by reducing its cobalt.', d: false, n: 'The cobalt is oxidised and B₁₂ can no longer act as a cofactor for methionine synthetase. [[K3 s. 126]]' },
  ],
};
VERI.sorular['far09e-2'] = {
  no: 2, kok: 'Isoflurane and sevoflurane', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 128–132]]',
  onermeler: [
    { t: 'The fall in systemic vascular resistance caused by isoflurane is accompanied by reflex tachycardia.', d: true, n: 'This response suggests that the carotid sinus reflex is preserved. [[K3 s. 128]]' },
    { t: '3.5% of isoflurane is metabolised.', d: false, n: 'The proportion of isoflurane metabolised is 0.2%. [[K3 s. 129]]' },
    { t: 'Sevoflurane is achiral.', d: true, n: 'Sevoflurane differs from the other volatile agents in terms of chirality. [[K3 s. 130]]' },
    { t: 'Inorganic fluoride is formed during the hepatic metabolism of sevoflurane.', d: true, n: 'The products of CYP2E1-mediated metabolism are hexafluoroisopropanol and inorganic F⁻. [[K3 s. 131]]' },
    { t: '150–200 ppm of compound A is a directly measured nephrotoxicity threshold in humans.', d: false, n: 'This range is an extrapolation from animal studies to humans. [[K3 s. 131–132]]' },
  ],
};
VERI.sorular['far09e-3'] = {
  no: 3, kok: 'Halothane, enflurane and desflurane', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 130–133]]',
  onermeler: [
    { t: 'In the hypoxic liver, the oxidative metabolism of halothane predominates.', d: false, n: 'In hypoxia, the reductive pathway gains prominence. [[K3 s. 132]]' },
    { t: 'Halothane sensitises the myocardium to exogenous catecholamines.', d: true, n: 'Local anaesthetic preparations containing adrenaline therefore require caution. [[K3 s. 132]]' },
    { t: 'At a high enflurane concentration, the EEG may show a 3 Hz spike-and-wave pattern.', d: true, n: 'This epileptiform pattern is consistent with grand mal activity. [[K3 s. 133]]' },
    { t: 'The blood:gas partition coefficient of desflurane is 0.42.', d: true, n: 'The low coefficient explains the rapid onset and offset. [[K3 s. 133]]' },
    { t: 'Desflurane above 1 MAC may cause tachycardia and hypertension.', d: true, n: 'Cardiovascular stimulation is especially important in ischaemic heart disease. [[K3 s. 133]]' },
  ],
};

(function () {
  const nav = [['gaz','Nitrous oxide'],['b12','B₁₂'],['entonox','Entonox'],['profil','Agent comparison'],['izo','Isoflurane'],['sevo','Sevoflurane'],['halo','Halothane'],['eter','Enflurane and desflurane'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  // Kit, şekli kurmadan önce bu erişilebilir açıklamaları okur.
  const aciklamalar = {
    alveol: [
      ['yuksek','%70 N₂O','When 70% N₂O is given at the start, the final alveolar fraction is 59.5%; the alveolar fraction of the second agent rises from 2% to 2.7%. [[K3 s. 124–125]]'],
      ['dusuk','%20 N₂O','When 20% N₂O is given at the start, FA/FI at the same time point is only 0.60; the alveolar fraction of the second agent reaches 2.2%. [[K3 s. 124–125]]'],
    ],
    kobalt: [
      ['0','Normal pathway','B₁₂ containing active cobalt supports the conversion of homocysteine and methyltetrahydrofolate to methionine and tetrahydrofolate (THF). [[K3 s. 126]]'],
      ['1','Effect of N₂O','In addition to loss of the cofactor, N₂O also appears to inhibit methionine synthetase directly. [[K3 s. 126]]'],
      ['2','Exposure','Megaloblastic change may be seen even if exposure lasts only a few hours; if it extends to days, agranulocytosis may develop. [[K3 s. 126]]'],
    ],
    tup: [
      ['karisik','Mixed','The mixture formed by two gases dissolved in each other can be used in labour or in painful procedures. [[K3 s. 127]]'],
      ['bas','First gas after separation','If the mixture in the cylinder has separated, the first gas inhaled is rich in O₂ and provides little analgesia. [[K3 s. 128]]'],
      ['son','As the cylinder empties','As the cylinder continues to empty, it delivers an increasingly potent and hypoxic gas. [[K3 s. 128]]'],
    ],
    dolasim: [
      ['Halothane','Halothane','Contractility and rate fall together; sensitisation to catecholamines is most marked with halothane. [[K3 s. 130]]'],
      ['Isoflurane','Isoflurane','Heart rate rises as resistance falls; the book classes coronary steal as possible. [[K3 s. 130]]'],
      ['Enflurane','Enflurane','Contractility and splanchnic blood flow fall, while heart rate and catecholamine sensitivity rise. [[K3 s. 130]]'],
      ['Desflurane','Desflurane','¹ The rise in heart rate is more marked above 1.5 MAC. [[K3 s. 130]]'],
      ['Sevoflurane','Sevoflurane','² In the comparison table, contractility is slightly reduced; the text on the following page states that it is not affected. [[K3 s. 130–131]]'],
    ],
    perfuzyon: [
      ['varsayim','Steal hypothesis','In the proposed mechanism, normal arterioles dilate, diseased vessels cannot respond, and blood distribution may change. [[K3 s. 128]]'],
      ['korunmus','If perfusion is maintained','More recent studies reported by the book suggest that coronary steal does not occur when perfusion is maintained. [[K3 s. 128]]'],
    ],
    ortam: [
      ['sise','Bottle','If the added water is below 100 ppm, the bonds become susceptible to attack by Lewis acids during storage and HF is released. [[K3 s. 129–130]]'],
      ['karaciger','Liver','3.5% of sevoflurane is metabolised. [[K3 s. 123]] Among the commonly used volatile agents, only halothane undergoes more hepatic metabolism; inorganic fluoride is associated with renal toxicity. [[K3 s. 131]]'],
      ['devre','Circuit','A dry potassium hydroxide-based absorbent promotes product formation. [[K3 s. 131]] There are studies suggesting that even at low flow the peak level of compound A stays below 20 ppm. [[K3 s. 132]]'],
    ],
    karaciger: [
      ['oks','Oxidative pathway','Up to 25% of inhaled halothane undergoes oxidative metabolism to form trifluoroacetic acid, Br⁻ and Cl⁻. [[K3 s. 132]] Trifluoroacetyl chloride may act as a hapten and predispose to fulminant hepatitis. [[K3 s. 132]]'],
      ['red','Hypoxic liver','The reduced products are toxic, but they are not thought to be responsible for halothane hepatitis. [[K3 s. 132]] Hepatic hypoxia is a possible cause of the reversible rise in transaminases. [[K3 s. 132]]'],
    ],
    eter: [
      ['enf','Enflurane','The fluoride released during enflurane metabolism is known to cause reversible nephropathy; at high concentration, a 3 Hz spike-and-wave pattern consistent with grand mal activity is seen on the EEG. [[K3 s. 133]]'],
      ['des','Desflurane','Because desflurane is highly volatile, the book describes the electronic Tec 6 vaporiser, which heats the agent to 39 °C at a pressure of 2 atmospheres. [[K3 s. 133]]'],
    ],
  };
  function sekil(ad, baslik, dip) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="a09e_${ad}"><dl>${aciklamalar[ad].map(([id, etiket, metin]) => `<dt>${etiket}</dt><dd data-durum="${id}">${metin}</dd>`).join('')}</dl></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${dip}</p></div>`;
  }
  function kart(ad, maddeler) {
    return `<div class="card"><h3>${ad}</h3><ul>${maddeler.map(m => `<li>${m}</li>`).join('')}</ul></div>`;
  }
  // Her satır dar ekranda kendi sütun etiketleriyle okunur.
  function tablo(ad, basliklar, satirlar) {
    return `<table class="tbl a09e-tablo"><caption>${ad}</caption><thead><tr>${basliklar.map(b => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map(([ajan, ...degerler]) =>
      `<tr><th scope="row">${ajan}</th>${degerler.map((d,i) => `<td><span class="a09e-etiket" aria-hidden="true">${basliklar[i+1]}</span><span>${d}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  SAYFALAR['dersler/farmakoloji/09e'] = {
    grup: 'dersler', eyebrow: 'Pharmacology · Part 2 · Chapter 9 · Lesson 09e',
    baslik: 'Inhalational agents: pharmacology and individual agents',
    lede: 'Follow the entry of a gas into the alveolus, the emptying of a cylinder and the metabolism of a volatile agent, and explain their clinical consequences.',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad]) => `<button type="button" data-scroll="a09e-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a09e-gaz">
<h2>How does nitrous oxide affect the other gases in the alveolus?</h2>
<p class="intro">When nitrous oxide (N₂O) is breathed at a high fraction, the ratio of alveolar to inspired fraction (FA/FI) rises disproportionately fast. [[K3 s. 124–125]]</p>
${sekil('alveol','Two different gas mixtures at the same moment','The model assumes that half of the initial N₂O passes into the capillaries. [[K3 s. 124–125]]')}
<p>Read the percentages beneath the coloured bands in the figure. Each band shows the composition of the mixture at that moment. Despite the low blood:gas solubility (0.47), the large gradient carries a great deal of N₂O into the blood. [[K3 s. 125]] The volume deficit is filled by gas from the conducting airways, with the same composition as at the start. [[K3 s. 125]]</p>
<div class="cols">${kart('Uptake and return',[
'N₂O is the only agent used at a fraction high enough to show the concentration effect. [[K3 s. 125]] In the low-fraction example, 20% of the initial volume is N₂O; once half has been taken up, N₂O amounts to 10% of the initial volume. [[K3 s. 124–125]] The model has limits: it does not account for the uptake of other gases or for N₂ leaving the body. [[K3 s. 125]]',
'Second gas effect: rapid N₂O uptake and increased alveolar ventilation concentrate the accompanying O₂ and any volatile agent, shortening induction. [[K3 s. 125–126]]',
'Diffusion hypoxia: when switching from N₂O/O₂ to air, the volume of N₂O returning to the alveolus exceeds the volume of N₂ passing into the blood, and all alveolar gases are diluted. [[K3 s. 126]] The book states that giving 100% O₂ at the end of most cases of volatile anaesthesia prevents this effect. [[K3 s. 126]]',
'Air-containing spaces expand rapidly: pneumothorax, intravascular air embolism and the bowel lumen are examples. [[K3 s. 126]]'
])}${kart('Clinical profile',[
'N₂O may accompany volatile agents or be given with O₂ as Entonox. [[K3 s. 123]] Apart from its high MAC, its physical properties are favourable, but nausea and vomiting, together with environmental concerns, are reducing its use in the operating theatre. [[K3 s. 123]]',
'Tidal volume falls slightly, offset by a rise in respiratory rate; minute volume and PaCO₂ are maintained. [[K3 s. 125]]',
'Mild direct myocardial depression is balanced by central sympathetic stimulation, so the circulation changes little in a healthy person. [[K3 s. 124–125]] In a patient with heart failure who cannot increase the sympathetic response, cardiac output may fall markedly; sensitivity to catecholamines does not increase. [[K3 s. 125]]',
'Cerebral blood flow increases; N₂O is sometimes avoided if intracranial pressure is high. [[K3 s. 125]] Although the MAC is 105%, anaesthesia may occur, especially in the elderly. [[K3 s. 125]]',
'The risk of postoperative nausea and vomiting is probably increased, especially if risk factors are present. [[K3 s. 125]]'
])}</div>
<h3>Production and cylinder contents</h3>
<p>The basic production reaction is NH₄NO₃ → N₂O + 2 H₂O (250 °C). [[K3 s. 123]] If temperature control is inadequate, NH₃, N₂, NO, NO₂ and HNO₃ may be present; scrubbers, water and caustic soda are used in purification. [[K3 s. 124]]</p>
<ul><li>In the French blue cylinder, N₂O is stored as a liquid (C: 450 litres, G: 9000 litres); the gauge pressure at 20 °C is 51 bar. [[K3 s. 124]] Until all the liquid has turned to gas, the pressure does not show the amount remaining. [[K3 s. 124]]</li>
<li>The filling ratio is the mass of N₂O divided by the mass of water the cylinder could hold. [[K3 s. 124]] The ratio of 0.75 in temperate regions is reduced to 0.67 in the tropics to prevent the cylinder from exploding. [[K3 s. 124]]</li>
<li>The critical temperature is 36.5 °C and the critical pressure is 72 bar. [[K3 s. 124]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09e-b12">
<h2>From N₂O exposure to the bone marrow</h2>
<p class="intro">N₂O oxidises the cobalt of vitamin B₁₂, inactivating the cofactor of methionine synthetase. [[K3 s. 126]]</p>
${sekil('kobalt','Consequences of cofactor loss','Schematic/qualitative. Biochemical pathway and exposure durations. [[K3 s. 126]]')}
<p>Recovery depends on the synthesis of new methionine synthetase, which takes several days; folinic acid, which provides an alternative source of tetrahydrofolate, may help. [[K3 s. 126]]</p>
<ul><li>In an environment with proper scavenging of waste gases, DNA synthesis is not affected if the N₂O concentration is below 50 ppm. [[K3 s. 126]]</li>
<li>In dental surgeries with heavy N₂O use and no waste gas scavenging, syndromes resembling subacute combined degeneration of the spinal cord have been reported due to chronic B₁₂ inactivation. [[K3 s. 126]]</li>
<li>Folinic acid prevents experimental teratogenicity in rats. [[K3 s. 126]] Teratogenicity has not been definitively shown in humans; when anaesthesia is required, N₂O is usually avoided in the first trimester. [[K3 s. 126]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09e-entonox">
<h2>What changes if the Entonox mixture separates in the cylinder?</h2>
<p class="intro">Entonox, which provides analgesia in labour and other painful procedures, is a 50:50 mixture of N₂O and O₂. [[K3 s. 127]]</p>
${sekil('tup','Gas delivered after the cylinder contents have separated','Schematic/qualitative. Composition of the gas delivered as the cylinder empties. [[K3 s. 127–128]]')}
<p>Because the gases dissolve in one another, the behaviour of the mixture differs from the properties of its components alone (the Poynting effect). [[K3 s. 127]]</p>
<ul><li>Entonox is stored as a gas at 137 bar; the shoulders of the French blue cylinder are quartered in white and blue (G: 3200 litres, J: 6400 litres). [[K3 s. 127]]</li>
<li>The pseudocritical temperature in the cylinder is about −7 °C; below this, the likelihood of separation is highest at 117 bar and decreases at lower and higher pressures. [[K3 s. 127–128]]</li>
<li>In the pipeline at a pressure of 4.1 bar, the pseudocritical temperature falls below −30 °C. [[K3 s. 128]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09e-profil">
<h2>Different effects on the same system</h2>
<p class="intro">All volatile agents reduce cerebral oxygen requirement; the magnitude of the increase in cerebral blood flow varies with the agent. [[K3 s. 130–131]]</p>
${tablo('Cardiovascular effects · Table 9.9', ['Agent','Contractility','Heart rate','Systemic vascular resistance','Blood pressure','Coronary steal','Splanchnic flow','Catecholamine sensitivity'], [
['Halothane','↓↓↓','↓↓','↓','↓↓','None','↓','↑↑↑ [[K3 s. 130]]'],
['Isoflurane','↓','↑↑','↓↓','↓↓','Possible','Unchanged','None [[K3 s. 130]]'],
['Enflurane','↓↓','↑','↓','↓↓','None','↓','↑ [[K3 s. 130]]'],
['Desflurane','Minimal','↑ (↑↑ above 1.5 MAC)','↓↓','↓↓','None','Unchanged','None [[K3 s. 130]]'],
['Sevoflurane','↓','Unchanged','↓','↓','None','Unchanged','None [[K3 s. 130]]']
])}
${sekil('dolasim','Ventricular contraction and arteriolar calibre','Schematic/qualitative. The animation shows how the heartbeat and vessel diameter change in the directions indicated in the table. [[K3 s. 130]]')}
<p>For minimum alveolar concentration (MAC) and partition coefficients, return to <a href="#/dersler/farmakoloji/09d">lesson 09d</a>. When moving from one agent to another, monitor contractility, heart rate and systemic vascular resistance as well as blood pressure. Then read the physical properties and the effects on other systems of the same agent in the tables below. In the respiratory table, the direction of the arrows shows the direction of change and their number shows the relative magnitude given in the book. [[K3 s. 129]]</p>
${tablo('Physical properties and potency', ['Agent','Molecular weight','Boiling point (°C)','Saturated vapour pressure at 20 °C (kPa)','MAC (%)','Blood:gas','Oil:gas','Smell'], [
['Halothane','197,0','50,2','32,3','0,75','2,40','224','Sweet, non-irritant [[K3 s. 128]]'],
['Isoflurane','184,5','48,5','33,2','1,17','1,40','98','Irritant [[K3 s. 128]]'],
['Enflurane','184,5','56,5','23,3','1,68','1,80','98','Non-irritant [[K3 s. 128]]'],
['Desflurane','168,0','23,5','89,2','6,60','0,42','29','Pungent [[K3 s. 129]]'],
['Sevoflurane','200,1','58,5','22,7','1,80','0,70','80','Non-irritant [[K3 s. 129]]'],
['N₂O','44,0','−88,0','5200','105','0,47','1,4','Odourless [[K3 s. 129]]'],
['Xenon','131,0','−108','Not given','71,0','0,14','1,9','Odourless [[K3 s. 129]]']
])}
${tablo('Respiratory and cerebral effects', ['Agent','Respiratory rate','Tidal volume','PaCO₂','Cerebral blood flow','EEG'], [
['Halothane','↑','↓','Unchanged [[K3 s. 129]]','↑↑↑','Burst suppression [[K3 s. 130]]'],
['Isoflurane','↑↑','↓↓','↑↑ [[K3 s. 129]]','↑ (no increase below 1 MAC)','Burst suppression [[K3 s. 130]]'],
['Enflurane','↑↑','↓↓↓','↑↑↑ [[K3 s. 129]]','↑','Epileptiform, 3 Hz spike-and-wave [[K3 s. 130]]'],
['Desflurane','↑↑','↓↓','↑↑ [[K3 s. 129]]','↑','Burst suppression [[K3 s. 131]]'],
['Sevoflurane','↑↑','↓','↑ [[K3 s. 129]]','↑','Burst suppression [[K3 s. 131]]']
])}
<p>All five volatile agents relax the uterus to some degree. [[K3 s. 130–131]] Halothane enhances muscle relaxation to some degree and provides no analgesia; the other four markedly enhance muscle relaxation and provide some analgesia. [[K3 s. 130–131]]</p>
</section>
<section class="wrap blk ders-sec" id="a09e-izo">
<h2>Isoflurane: vascular resistance and perfusion during maintenance of anaesthesia</h2>
<p class="intro">Isoflurane, widely used for maintenance of anaesthesia, is a halogenated ethyl methyl ether and a structural isomer of enflurane. [[K3 s. 128]]</p>
${sekil('perfuzyon','Coronary steal hypothesis','Schematic/qualitative. Coronary perfusion changes the interpretation of the likelihood of steal. [[K3 s. 128]]')}
<p>Isoflurane may also protect the myocardium through ATP-dependent potassium channels. [[K3 s. 128]]</p>
<div class="cols">${kart('Respiration and circulation',[
'Isoflurane has a pungent smell and can irritate the upper airway, causing coughing and breath-holding. It is therefore rarely used for induction. [[K3 s. 128]] It produces some bronchodilatation. [[K3 s. 128]]',
'Ventilatory depression lies between that of halothane and enflurane; minute volume falls while respiratory rate and PaCO₂ rise. [[K3 s. 128]]',
'The main effect is a fall in systemic vascular resistance; reflex tachycardia suggests that the carotid sinus reflex is preserved. [[K3 s. 128]] Contractility and cardiac output fall slightly. [[K3 s. 128]]'
])}${kart('Brain and recovery',[
'Among the volatile agents, isoflurane has the most favourable balance between the reduction in cerebral oxygen requirement and the minimal increase in blood flow. [[K3 s. 129]] Cerebral autoregulation is preserved up to 1 MAC. [[K3 s. 129]]',
'One possible mechanism for nausea and vomiting is stimulation of the area postrema in the floor of the fourth ventricle in the medulla. [[K3 s. 129]] The effect may be dose-related and is limited to the early postoperative period. [[K3 s. 129]] The likelihood increases with duration, although patients may also receive more opioids during longer operations. [[K3 s. 129]]'
])}</div>
<h3>Distinguish metabolism from the reaction in the circuit</h3>
<p>Only 0.2% of isoflurane is metabolised; its products have not been linked to toxicity. [[K3 s. 129]] However, when the –CHF₂ group reacts with dry soda lime or baralyme, carbon monoxide may be released. [[K3 s. 129]]</p>
<p>Carbon monoxide has been reported when isoflurane was used in circle circuits in which dry gas flow was left on over the weekend. [[K3 s. 129]] Enflurane and desflurane, which carry the same group, may give a similar reaction. [[K3 s. 129]]</p>
</section>
<section class="wrap blk ders-sec" id="a09e-sevo">
<h2>Sevoflurane: the bottle, the liver and the absorbent</h2>
<p class="intro">Sevoflurane is a polyfluorinated isopropyl methyl ether that is suited to induction because of its pleasant smell, low blood:gas coefficient (0.7) and relatively low MAC (1.8%). [[K3 s. 129]] [[K3 s. 131]]</p>
${sekil('ortam','Which product forms in which environment?','Schematic/qualitative. Different processes occur during storage, during hepatic metabolism and in the breathing circuit. [[K3 s. 129–131]]')}
<p>In the bottle, glass is a source of Lewis acids; as hydrofluoric acid (HF) etches the glass, sevoflurane is exposed to more Lewis acid. [[K3 s. 129–130]] Lewis acids accept an electron pair; many metal oxides and H⁺ belong to this group. [[K3 s. 130]]</p>
<div class="cols">${kart('Formulation and production',[
'The formulation containing 300 ppm water to inhibit Lewis acids is stored in a polyethylene naphthalate bottle. [[K3 s. 130]]',
'The dry formulation contains less than 130 ppm water and is supplied in an aluminium bottle lacquered with epoxy phenolic resin. [[K3 s. 130]] In the book’s structural drawings, the asterisk marks the chiral centre. [[K3 s. 127]] Unlike the other volatile agents, sevoflurane is achiral. [[K3 s. 130]]',
'In the one-pot method, the components are added together and the water is then made up to 300 ppm. [[K3 s. 131]] In the chloro-fluoro method, the chlorinated molecular skeleton is prepared first and the chlorine is then replaced by fluorine. [[K3 s. 131]]'
])}${kart('Effects on systems',[
'Minute volume falls and PaCO₂ rises. [[K3 s. 131]]',
'Systemic vascular resistance falls; because heart rate is unchanged, blood pressure decreases. [[K3 s. 131]] While the book’s table shows a slight decrease in contractility, the explanatory text states that contractility is not affected. [[K3 s. 130–131]]',
'The myocardium is not sensitised to catecholamines; cerebral and coronary vascular resistance fall. [[K3 s. 131]]',
'In children, evidence suggests that postoperative agitation and delirium may be more common with sevoflurane than with halothane and may persist beyond early recovery. [[K3 s. 131]] The mechanism of nausea and vomiting is similar to that of the other volatile agents. [[K3 s. 131]]'
])}</div>
<h3>How should compound A in the absorbent be interpreted?</h3>
<p>Compounds A–E have been detected in the CO₂ absorbent; only A and the less toxic B are present in measurable amounts. [[K3 s. 131]] Absorbents based on KOH, especially when dry, promote greater product formation than those based on NaOH. [[K3 s. 131]] The two observable signs of the reaction are the release of heat and the consumption of sevoflurane. [[K3 s. 131]]</p>
<ul><li><b>Animal experiment.</b> Exposure to 300–400 ppm of compound A for three hours is lethal in 50% of rats. [[K3 s. 131]]</li>
<li><b>Extrapolation to humans.</b> The human nephrotoxicity threshold estimated from animal data is 150–200 ppm. [[K3 s. 131–132]]</li>
<li><b>Low-flow observation.</b> Studies suggest that even at a flow of 0.25 L·min⁻¹ for five hours, the peak level remains below 20 ppm and is not associated with abnormal renal function tests. [[K3 s. 132]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09e-halo">
<h2>Halothane: which liver injury?</h2>
<p class="intro">Halothane-related transaminase elevation is usually subclinical and reversible, whereas fulminant hepatic necrosis is a separate clinical entity. [[K3 s. 132]]</p>
${sekil('karaciger','Two pathways in the liver, two different interpretations','Schematic/qualitative. A link between the oxidative metabolite and hepatitis is possible. [[K3 s. 132]]')}
<p>The diagnosis of fulminant halothane hepatitis is made by excluding other causes of liver injury. [[K3 s. 132]] The incidence is 1 in 80 000–200 000 in children and 1 in 2 500–35 000 in adults, with a mortality of 50–75%. [[K3 s. 132]]</p>
<div class="cols">${kart('Presentation and use',[
'This halogenated hydrocarbon, which is unstable in light, corrodes some metals; it is stored with 0.01% thymol to prevent the release of free bromine. [[K3 s. 132]]',
'Because it dissolves in rubber, it may leak into the circuit after the vaporiser has been turned off. [[K3 s. 132]] Although it still has limited specialised uses, it has largely been replaced by sevoflurane. [[K3 s. 132]]',
'Its sweet, non-irritant smell makes it suitable for induction; at high concentration, minute ventilation falls markedly. [[K3 s. 132]] Its marked bronchodilatation is useful in asthma. [[K3 s. 132]]'
])}${kart('Heart, brain and liver',[
'Increased vagal tone and direct myocardial depression reduce cardiac output. [[K3 s. 132]] Because of sensitisation to endogenous and exogenous catecholamines, caution is needed with local anaesthetics containing adrenaline. [[K3 s. 132]]',
'It is the volatile agent that increases cerebral blood flow the most; above 0.6 MAC, intracranial pressure rises markedly while cerebral oxygen requirement falls. [[K3 s. 132]]',
'Risk factors for hepatitis are multiple exposures, obesity, middle age and female sex. [[K3 s. 132]] Halothane is avoided if it has been given in the previous three months, if there was an adverse reaction to previous exposure, or if liver disease is present. [[K3 s. 132]]',
'Hepatic necrosis has also been reported with enflurane; because metabolism is lower, its frequency is very low. [[K3 s. 132–133]] A similar reaction with other volatile agents that are metabolised even less is theoretically possible, but less likely. [[K3 s. 133]]'
])}</div>
</section>
<section class="wrap blk ders-sec" id="a09e-eter">
<h2>Enflurane and desflurane: what limits their clinical use?</h2>
<p class="intro">With enflurane, fluoride production matters for renal function, whereas the high volatility of desflurane determines the choice of vaporiser. [[K3 s. 133]]</p>
${sekil('eter','Molecular structure of enflurane and desflurane','Schematic/qualitative. The asterisk marks the chiral carbon. [[K3 s. 127]] The clinical features of the agents are compared below. [[K3 s. 133]]')}
<p>Difficulties in the preparation and administration of desflurane delayed its introduction to anaesthesia. [[K3 s. 133]] Its blood:gas coefficient of 0.42 gives rapid onset and offset; the book therefore reports that it is preferred in long operations and in bariatric surgery. [[K3 s. 133]]</p>
<div class="cols">${kart('Enflurane',[
'This halogenated ethyl methyl ether, a structural isomer of isoflurane, has been superseded by other agents. [[K3 s. 133]]',
'At high enflurane concentrations, the EEG shows a 3 Hz spike-and-wave pattern consistent with grand mal activity. [[K3 s. 133]]'
])}${kart('Desflurane',[
'It is a fluorinated ethyl methyl ether; its greenhouse gas effect is markedly greater than that of sevoflurane and isoflurane. [[K3 s. 133]]',
'It depresses respiration more than halothane and less than isoflurane and enflurane. [[K3 s. 133]] As the concentration rises, minute ventilation falls and PaCO₂ rises. [[K3 s. 133]] Its pungent smell causes coughing and breath-holding, so it is unsuitable for induction. [[K3 s. 133]]',
'Its circulatory effects resemble those of isoflurane, but tachycardia and hypertension may develop above 1 MAC; caution is needed in ischaemic heart disease. [[K3 s. 133]] It does not sensitise the heart to catecholamines and reduces cerebral and coronary vascular resistance. [[K3 s. 133]]',
'Because only 0.02% is metabolised, its potential for toxic effects is very low. [[K3 s. 133]]'
])}</div>
</section>
<section class="wrap blk ders-sec" id="a09e-p1"><h2>Part I · Multiple true/false</h2><p>Assess each statement independently.</p>
<div data-viz="mtf" data-q="far09e-1"></div><div data-viz="mtf" data-q="far09e-2"></div><div data-viz="mtf" data-q="far09e-3"></div></section>
<section class="wrap blk ders-sec" id="a09e-p2"><h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>How does the alveolar gas composition change when a volatile agent is given together with N₂O? Explain the consequences for induction, for the end of anaesthesia and for prolonged N₂O exposure.</p></div>
<h3>Answer outline</h3>
<ol class="iskelet">
<li><b>Gradient.</b> A high inspired N₂O fraction ensures rapid uptake into the capillaries. [[K3 s. 125]]</li>
<li><b>Volume replacement.</b> Gas is drawn from the airway into the alveolus; at a high N₂O fraction, FA/FI is greater at the same time point. [[K3 s. 124–125]]</li>
<li><b>Second gas.</b> O₂ and the accompanying volatile agent become concentrated; induction time is shortened. [[K3 s. 125–126]]</li>
<li><b>Return.</b> On switching to air, N₂O returning to the alveolus dilutes O₂; switching to 100% O₂ prevents diffusion hypoxia. [[K3 s. 126]]</li>
<li><b>Exposure.</b> Oxidation of the cobalt in B₁₂ reduces methionine synthetase activity and DNA synthesis; megaloblastic changes may be seen in the bone marrow. [[K3 s. 126]]</li></ol>
<div class="note"><b>Draw.</b> In two facing diagrams, show the flow of N₂O between the alveolus and the capillary during induction and at the end of anaesthesia; indicate whether the alveolar O₂ fraction rises or falls in each case. [[K3 s. 125–126]]</div>
<h3>Possible follow-up questions</h3><ul><li>Why can the amount of N₂O remaining in a cylinder not be determined from its pressure? [[K3 s. 124]]</li><li>If Entonox separates, how do analgesia and oxygen delivery change as the cylinder empties? [[K3 s. 127–128]]</li><li>How would you distinguish hepatic fluoride production with sevoflurane from the formation of compound A in the absorbent? [[K3 s. 131–132]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09e-ozet"><h2>Summary</h2><ul class="ozet">
<li>N₂O uptake concentrates the second gas; N₂O returning to the alveolus at the end of anaesthesia dilutes the gases. [[K3 s. 125–126]]</li>
<li>Inactivation of B₁₂ by N₂O reduces methionine and DNA synthesis. [[K3 s. 126]]</li>
<li>After the Entonox mixture separates, the cylinder initially delivers O₂-rich gas and finally delivers a hypoxic mixture rich in N₂O. [[K3 s. 128]]</li>
<li>With isoflurane, systemic vascular resistance falls and reflex tachycardia develops; with sevoflurane, pressure falls while heart rate is unchanged. [[K3 s. 128]] [[K3 s. 131]]</li>
<li>With halothane, the oxidative metabolite is linked to the mechanism of hepatitis; with enflurane, fluoride is linked to reversible nephropathy. [[K3 s. 132–133]]</li>
<li>Desflurane gives rapid recovery; its pungent smell limits induction and its low boiling point limits the use of a conventional vaporiser. [[K3 s. 133]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="09e"></div>
<nav class="ders-gec"><a href="#/dersler/farmakoloji/09d">← 09d · Inhalational agents: MAC, physical properties and kinetics</a><a href="#/dersler/farmakoloji/09f">Next: 09f · Xenon and non-anaesthetic medical gases →</a></nav></section>`
  };
})();
