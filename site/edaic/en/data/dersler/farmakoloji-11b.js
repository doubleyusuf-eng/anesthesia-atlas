VERI.sorular = VERI.sorular || {};
VERI.sorular['far11b-1'] = {
  no: 1, kok: 'Lidocaine, prilocaine and EMLA', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 177–179]]',
  onermeler: [
    { t: 'Cardiac failure increases lidocaine clearance.', d: false, n: 'Clearance is reduced in cardiac or hepatic failure. [[K3 s. 177]]' },
    { t: 'EMLA contains a mixture of local anaesthetics that is an oil at room temperature.', d: true, n: 'The two crystalline bases melt at a lower temperature when mixed together. [[K3 s. 177]]' },
    { t: 'Prilocaine metabolism is confined to the liver.', d: false, n: 'The kidney and lung also metabolise prilocaine. [[K3 s. 179]]' },
    { t: 'Using phenytoin together with EMLA increases the risk of methaemoglobinaemia.', d: true, n: 'Phenytoin and sulphonamides are among the drugs that increase this risk. [[K3 s. 178]]' },
    { t: 'The maximum dose of prilocaine with felypressin is 6 mg/kg.', d: false, n: 'The maximum dose is 6 mg/kg alone and 8 mg/kg with felypressin. [[K3 s. 179]]' },
  ],
};
VERI.sorular['far11b-2'] = {
  no: 2, kok: 'Bupivacaine, levobupivacaine and ropivacaine', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 178–179]]',
  onermeler: [
    { t: 'Bupivacaine contains both the R and S enantiomers.', d: true, n: 'Bupivacaine is a racemic mixture. [[K3 s. 178]]' },
    { t: 'The recommended maximum single dose of levobupivacaine is 400 mg.', d: false, n: 'The single-dose limit is 150 mg and the 24-hour limit is 400 mg. [[K3 s. 178]]' },
    { t: 'The lipid solubility of ropivacaine is lower than that of bupivacaine.', d: true, n: 'This difference may reduce initial penetration into large myelinated fibres. [[K3 s. 179]]' },
    { t: 'The R enantiomer of ropivacaine is more potent than the S enantiomer.', d: false, n: 'The R form has lower potency and higher toxicity. [[K3 s. 179]]' },
    { t: 'During continuous ropivacaine infusion, the degrees of block of Aβ and C fibres converge.', d: true, n: 'While the infusion continues, the large fibres that were relatively spared at first are also blocked. [[K3 s. 179]]' },
  ],
};
VERI.sorular['far11b-3'] = {
  no: 3, kok: 'Ester local anaesthetics', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 180]]',
  onermeler: [
    { t: 'Cocaine is well absorbed through mucous membranes.', d: true, n: 'Cocaine is well absorbed through mucous membranes and is about 95% protein bound. [[K3 s. 180]]' },
    { t: 'Cocaine inhibits uptake 1 and MAO.', d: true, n: 'These two effects are accompanied by central nervous system stimulation. [[K3 s. 180]]' },
    { t: 'Amethocaine cream causes vasoconstriction in the skin to which it is applied.', d: false, n: 'Amethocaine causes some vasodilatation and erythema. [[K3 s. 180]]' },
    { t: 'Recovery with chloroprocaine is shorter than with bupivacaine.', d: true, n: 'Rapid recovery may be an advantage in day-case surgery. [[K3 s. 180]]' },
    { t: 'Amethocaine eye drops may cause burning on first application.', d: true, n: 'A burning sensation may be felt on the first instillation. [[K3 s. 180]]' },
  ],
};

const A11B_NAV = [
  ['amid', 'Lidocaine and prilocaine'], ['deri', 'EMLA and amethocaine'],
  ['epidural', 'Epidural agents'], ['ester', 'Cocaine and chloroprocaine'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/11b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 2 · Chapter 11 · Lesson 11b', baslik: 'Individual local anaesthetics',
  lede: 'Lidocaine is also used in ventricular tachyarrhythmias, whereas prilocaine is used particularly when a large volume of local anaesthetic is needed. [[K3 s. 177–179]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A11B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a11b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a11b-amid">
  <h2>Lidocaine and prilocaine</h2>
  <p class="intro">These two amides have similar uses, but their metabolites carry different risks. [[K3 s. 177–179]]</p>
  <div class="viz"><div class="viz-head"><h3>Which organs metabolise the drug?</h3></div><div data-viz="a11b_metabolizma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative metabolic pathways. [[K3 s. 177–179]]</p></div>
  <div class="cols a11b-kartlar">
    <div class="card"><h3>Lidocaine</h3><ul>
      <li><b>Heart.</b> With its class Ib antiarrhythmic action, it is used to control ventricular tachyarrhythmias. [[K3 s. 177]]</li>
      <li><b>Hydrochloride preparations.</b> Colourless 0.5–2% solutions are prepared plain or with adrenaline (1 in 80000–200000). [[K3 s. 177]]</li>
      <li><b>Topical forms.</b> Available as 2% gel, 5% ointment, a spray delivering 10 mg per dose, and a 4% solution for mucosal use. [[K3 s. 177]]</li>
      <li><b>Kinetics.</b> Binding to α1-acid glycoprotein is 70%. [[K3 s. 177]] Clearance falls in hepatic or cardiac failure. [[K3 s. 177]]</li>
      <li><b>Hepatic conversion.</b> Extensive dealkylation yields monoethylglycinexylidide and acetaldehyde. [[K3 s. 177]] The book reports that the first product is hydrolysed, and that hydroxylation of the second gives 4-hydroxy-2,6-xylidine, the main urinary metabolite. [[K3 s. 177]]</li>
    </ul><aside class="note"><b>Atlas note.</b> The book derives 4-hydroxy-2,6-xylidine from acetaldehyde; in fact, this metabolite arises from products on the xylidide side, not from acetaldehyde. It is excreted in urine mainly as a conjugate of 4-hydroxy-2,6-dimethylaniline.</aside></div>
    <div class="card"><h3>Prilocaine</h3><ul>
      <li><b>Solution.</b> Supplied as 0.5–2.0% and mostly used when a large volume is required. [[K3 s. 179]]</li>
      <li><b>Dental.</b> The 3% solution contains 0.03 unit/mL felypressin. [[K3 s. 179]] The maximum dose is 6 mg/kg alone and 8 mg/kg with felypressin. [[K3 s. 179]]</li>
      <li><b>Spinal.</b> With the commonly used dose of 40–60 mg (2–3 mL) of hyperbaric 2% solution, motor function returns faster than with spinal bupivacaine. [[K3 s. 179]]</li>
      <li><b>Methaemoglobinaemia.</b> Red cell methaemoglobin reductase deficiency in the neonate increases the risk. [[K3 s. 179]] Treatment may require a reducing agent such as ascorbic acid or methylene blue. [[K3 s. 179]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a11b-deri">
  <h2>Topical anaesthesia of the skin</h2>
  <p class="intro">Amethocaine cream is applied like EMLA and numbs the skin more quickly. [[K3 s. 180]]</p>
  <div class="viz"><div class="viz-head"><h3>How long should you wait before cannulation?</h3></div><div data-viz="a11b_bekleme"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The section of intact skin is schematic. The dial shows the waiting times of the preparations on the same scale. [[K3 s. 177]] [[K3 s. 180]]</p></div>
  <p>A <b>eutectic mixture</b> shows a single set of physical properties. [[K3 s. 177]] In EMLA, mixing the crystalline bases of 2.5% lidocaine and 2.5% prilocaine lowers the melting point. [[K3 s. 177]] Although each component alone is a crystalline solid, the mixture is an oil at room temperature and is present in a 5% white oil-in-water emulsion. [[K3 s. 177]]</p>
  <div class="cols a11b-kartlar"><div class="card"><h3>EMLA</h3><ul>
    <li><b>Presentation.</b> Supplied in 5 g or 30 g tubes, and used before vascular cannulation or taking a skin graft. [[K3 s. 177]]</li>
    <li><b>Methaemoglobinaemia.</b> The o-toluidine metabolite of prilocaine can trigger this reaction with the cream as well. [[K3 s. 178–179]] The cream is avoided in congenital or idiopathic methaemoglobinaemia and in infants younger than 12 months who are taking methaemoglobin-inducing drugs. [[K3 s. 178]]</li>
    <li><b>Interaction.</b> Sulphonamides and phenytoin increase the risk of methaemoglobinaemia. [[K3 s. 178]] Care is needed with class I antiarrhythmics (tocainide, mexiletine), because toxicity may be additive or even synergistic. [[K3 s. 178]]</li>
    <li><b>Mucosa.</b> The book advises avoiding application to mucosa because of rapid systemic absorption. [[K3 s. 178]]</li>
  </ul><aside class="note"><b>Atlas note.</b> The book advises against mucosal application in general. An exception is topical anaesthesia of the genital mucosa in adults and adolescents aged 12 years and over when a healthcare professional applies the cream or supervises its application.</aside></div>
  <div class="card"><h3>Amethocaine</h3><ul>
    <li><b>Skin.</b> This topical ester can facilitate venous cannulation by causing some vasodilatation and erythema. [[K3 s. 180]]</li>
    <li><b>Eye.</b> The 0.5% and 1% eye drops can be used before a local anaesthetic block or as the sole agent for lens surgery. [[K3 s. 180]] There may be burning with the first drop. [[K3 s. 180]]</li>
  </ul></div></div>
</section>

<section class="wrap blk ders-sec" id="a11b-epidural">
  <h2>Bupivacaine, levobupivacaine and ropivacaine</h2>
  <p class="intro">Despite concerns about cardiac toxicity and the arrival of two newer agents, bupivacaine remains the main agent for epidural infusion in labour and after surgery. [[K3 s. 178]]</p>
  <div class="viz"><div class="viz-head"><h3>Which fibres are blocked as the ropivacaine infusion continues?</h3></div><div data-viz="a11b_lif"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative fibre comparison. [[K3 s. 179]]</p></div>
  <p>At an equivalent dose, the motor block with ropivacaine begins later, is milder and is shorter than with bupivacaine. [[K3 s. 179]] The separation between sensory and motor block, together with higher clearance, may theoretically make ropivacaine more suitable for epidural infusion. [[K3 s. 179]]</p>
  <aside class="note"><b>Atlas note.</b> The book calls the large myelinated motor fibres Aβ; motor fibres belong to the Aα group, whereas Aβ fibres carry touch and pressure.</aside>
  <div class="tbl-wrap"><table class="tbl a11b-tablo"><thead><tr><th>Agent</th><th>Preparation and dose</th></tr></thead><tbody>
    <tr><th scope="row">Bupivacaine</th><td>0.25% and 0.5% solutions, plain or with 1:200000 adrenaline. [[K3 s. 178]] For subarachnoid block, the 0.5% solution contains 80 mg/mL glucose (specific gravity 1.026). [[K3 s. 178]] The reported maximum dose is 2 mg/kg. [[K3 s. 178]]</td></tr>
    <tr><th scope="row">Levobupivacaine</th><td>The 2.5, 5 and 7.5 mg/mL solutions have indications similar to those of bupivacaine. [[K3 s. 178]] The recommended upper limit is 150 mg as a single dose and 400 mg in 24 hours. [[K3 s. 178]]</td></tr>
    <tr><th scope="row">Ropivacaine</th><td>Solutions of 2, 7.5 and 10 mg/mL, supplied in volumes of 10 and 100 mL. [[K3 s. 179]] A vasoconstrictor is not added to the preparation because it does not change the duration of action or uptake from the tissues. [[K3 s. 179]]</td></tr>
  </tbody></table></div>
  <ul class="a11b-liste">
    <li><b>Bupivacaine.</b> Onset is intermediate or slow, and markedly later than with lidocaine. [[K3 s. 178]] It is the most highly protein-bound of the amides. [[K3 s. 178]] Hepatic dealkylation produces pipecolic acid and pipecolylxylidine. [[K3 s. 178]]</li>
    <li><b>Levobupivacaine.</b> It is the S enantiomer of racemic (S + R) bupivacaine, and its only advantage is a lower potential for toxicity. [[K3 s. 178]] Animal data and limited volunteer studies suggest that a higher dose of levobupivacaine than of bupivacaine may be needed to depress the myocardium by blocking cardiac K⁺ channels. [[K3 s. 178–179]] Central nervous system stimulation or convulsions may occur at a lower dose with bupivacaine. [[K3 s. 179]]</li>
    <li><b>Ropivacaine.</b> This amide is supplied as the pure S form and has a more favourable toxicity profile than bupivacaine. [[K3 s. 179]] The R form is less potent and more toxic. [[K3 s. 179]] The group on the piperidine nitrogen is propyl in ropivacaine, butyl in bupivacaine and methyl in mepivacaine. [[K3 s. 179]] Hepatic aromatic hydroxylation mainly forms 3-hydroxy-ropivacaine, and also 4-hydroxy-ropivacaine. [[K3 s. 179]] Both metabolites have some local anaesthetic activity. [[K3 s. 179]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a11b-ester">
  <h2>Cocaine and chloroprocaine</h2>
  <p class="intro">Cocaine provides topical anaesthesia and local vasoconstriction, while the ultra-short-acting chloroprocaine has been used in neuraxial anaesthesia. [[K3 s. 180]]</p>
  <ul class="a11b-liste">
    <li>Central nervous system stimulation, together with blockade of uptake 1 and MAO, increases the likelihood of hypertension and arrhythmias. Cocaine also triggers hyperthermia. [[K3 s. 180]]</li>
    <li>At high doses, confusion, hallucinations, seizures, arrhythmias and cardiac rupture may occur. [[K3 s. 180]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How does topical cocaine change the vessel lumen?</h3></div><div data-viz="a11b_kokain"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative vessel section. [[K3 s. 180]]</p></div>
  <div class="cols a11b-kartlar"><div class="card"><h3>Cocaine</h3><ul>
    <li><b>Origin.</b> It is an ester obtained from the leaves of <i>Erythroxylon coca</i>, native to Bolivia and Peru. [[K3 s. 180]]</li>
    <li><b>Nasal use.</b> Moffatt's solution (2 mL of 8% cocaine, 2 mL of 1% sodium bicarbonate, 1 mL of 1:1000 adrenaline) is less favoured because of the potential for side effects. [[K3 s. 180]]</li>
    <li><b>Presentation and dose.</b> Also prepared as a 1–4% paste. [[K3 s. 180]] The maximum dose recommended by the book is 1.5 mg/kg or 100 mg. [[K3 s. 180]]</li>
    <li><b>Kinetics.</b> It is well absorbed through mucous membranes and about 95% protein bound. [[K3 s. 180]] Unlike other esters, it is substantially hydrolysed in the liver, and its inactive products are excreted in the urine. [[K3 s. 180]]</li>
  </ul></div>
  <div class="card"><h3>Chloroprocaine</h3><ul>
    <li><b>History of the preparation.</b> This ester came into use in 1952. [[K3 s. 180]] Its use was abandoned after neurological damage was reported in women given high epidural doses following the addition of sodium bisulphite. [[K3 s. 180]]</li>
    <li><b>Short surgery.</b> Current preparations are preservative-free. [[K3 s. 180]] Doses of 30–60 mg of a 1% or 2% solution appear useful for procedures lasting less than 60 minutes. [[K3 s. 180]] Faster recovery than with bupivacaine may be an advantage in day-case practice. [[K3 s. 180]]</li>
  </ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a11b-p1">
  <h2>Part I · MTF</h2><p>Mark each statement separately as true or false.</p>
  <div class="viz"><div data-viz="mtf" data-q="far11b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far11b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far11b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a11b-p2">
  <h2>Part II · SOE 2 (Pharmacology)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>Compare bupivacaine, levobupivacaine and ropivacaine for epidural infusion. How do the choice of enantiomer and the continuation of the infusion affect this comparison?</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Despite concerns about cardiac toxicity, racemic bupivacaine is the main agent for epidural infusion in labour and after surgery. [[K3 s. 178]]</li>
    <li>A higher dose of levobupivacaine, the S enantiomer, may be needed to cause myocardial depression or central nervous system stimulation. [[K3 s. 178–179]]</li>
    <li>Ropivacaine is the pure S form; the R form has lower potency and higher toxicity. [[K3 s. 179]]</li>
    <li>The low lipid solubility of ropivacaine may limit initial penetration into large motor fibres. [[K3 s. 179]] During continuous infusion, the degrees of block of Aβ and C fibres become similar. [[K3 s. 179]]</li>
    <li>The initial sensory/motor separation and high clearance give a theoretical advantage for epidural infusion. [[K3 s. 179]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Split bupivacaine into its R and S branches and mark levobupivacaine. [[K3 s. 178]] Next to it, place pure S ropivacaine and show the block of Aβ and C fibres initially and during continuous infusion. [[K3 s. 179]]</div>
  <div class="note plain"><b>Possible follow-up questions</b><ul><li>What are the single-dose limit and the 24-hour dose limit of levobupivacaine? [[K3 s. 178]]</li><li>Why is a vasoconstrictor not added to ropivacaine? [[K3 s. 179]]</li><li>Which metabolite of prilocaine poses a particular risk in the neonate? [[K3 s. 179]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a11b-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Heart or liver failure reduces lidocaine clearance. [[K3 s. 177]]</li>
    <li>The o-toluidine metabolite of prilocaine can also cause methaemoglobinaemia during EMLA use. [[K3 s. 178–179]]</li>
    <li>On intact skin, EMLA should remain for at least 60 minutes, while amethocaine gives good anaesthesia in 30 minutes. [[K3 s. 177]] [[K3 s. 180]]</li>
    <li>Bupivacaine is racemic. Levobupivacaine and ropivacaine are each supplied as a pure S enantiomer. [[K3 s. 178–179]]</li>
    <li>Cocaine can trigger hypertension and arrhythmias. [[K3 s. 180]] Rapid recovery after chloroprocaine may be useful in day-case surgery. [[K3 s. 180]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="11b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/11a">← 11a · Physiology, action and toxicity of local anaesthetics</a><a href="#/dersler/farmakoloji/12a">Next: 12a · The neuromuscular junction and block monitoring →</a></nav>
</section>`,
};
