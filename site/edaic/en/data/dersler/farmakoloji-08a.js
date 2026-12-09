VERI.sorular = VERI.sorular || {};
VERI.sorular['far08a-1'] = {
  no: 1, kagit: 'Paper A · Pharmacology', kok: 'Biological building blocks', kaynak: '[[K3 s. 90–91]]',
  onermeler: [
    { t: 'GABA is an α-amino acid.', d: false, n: 'In GABA the amine and carboxyl groups lie at opposite ends of a butyl backbone. [[K3 s. 90]]' },
    { t: 'Glutamate acts as a central neurotransmitter.', d: true, n: 'Glutamate and glycine function as direct messengers in the central nervous system. [[K3 s. 90]]' },
    { t: 'Guanosine is a nucleotide.', d: false, n: 'Guanosine is a nucleoside; adding a phosphate gives a nucleotide. [[K3 s. 90]]' },
    { t: 'Ribose is a pentose.', d: true, n: 'For ribose, n in the formula (CH₂O)ₙ is 5. [[K3 s. 91]]' },
    { t: 'Uracil is a purine.', d: false, n: 'Uracil is one of the pyrimidines. [[K3 s. 90]]' },
  ],
};
VERI.sorular['far08a-2'] = {
  no: 2, kagit: 'Paper A · Pharmacology', kok: 'Catecholamines, barbiturates and benzodiazepines', kaynak: '[[K3 s. 91–93]]',
  onermeler: [
    { t: 'In a catecholamine the β-carbon is bound directly to the catechol ring.', d: true, n: 'In the ethylamine chain the β-carbon is next to the ring and the α-carbon is next to the amine group. [[K3 s. 91]]' },
    { t: 'Adrenaline, a secondary amine, can be a substrate for MAO.', d: true, n: 'Although MAO prefers primary amines, it also metabolises adrenaline. [[K3 s. 91–92]]' },
    { t: 'Pentobarbital is a short-acting thiobarbiturate.', d: false, n: 'Pentobarbital contains oxygen and is intermediate-acting. [[K3 s. 92]]' },
    { t: 'When midazolam reaches plasma the ring closes.', d: true, n: 'The closed-ring form is more lipid-soluble. [[K3 s. 93]]' },
    { t: 'Clobazam is a 1,4-benzodiazepine.', d: false, n: 'Clobazam belongs to the 1,5-benzodiazepine group. [[K3 s. 93]]' },
  ],
};
VERI.sorular['far08a-3'] = {
  no: 3, kagit: 'Paper A · Pharmacology', kok: 'Structure–activity relationships in muscle relaxants and opioids', kaynak: '[[K3 s. 93–95]]',
  onermeler: [
    { t: 'The ester bonds of atracurium and mivacurium run in the same direction.', d: false, n: 'The ester bonds in atracurium are oriented in the opposite direction to those in mivacurium. [[K3 s. 93]]' },
    { t: 'Pancuronium is bisquaternary.', d: true, n: 'Pancuronium carries two quaternary nitrogens. [[K3 s. 94]]' },
    { t: 'The 6-glucuronide metabolite of morphine is active.', d: true, n: '6-glucuronide retains activity, whereas 3-glucuronide is inactive. [[K3 s. 94]]' },
    { t: 'Methylation at position 3 in codeine increases lipid solubility.', d: true, n: 'This change increases the lipid solubility of codeine but reduces its activity. [[K3 s. 95]]' },
    { t: 'A change in the amine group of morphine can give an antagonist derivative.', d: true, n: 'In naloxone, the substitution is on the amine group involved in receptor binding. [[K3 s. 95]]' },
  ],
};

const A08A_NAV = [
  ['tasarim', 'Drug design'], ['taslar', 'Building blocks'], ['katekol', 'Catecholamines'],
  ['barbiturat', 'Barbiturates'], ['bdz', 'Benzodiazepines'], ['gevsetici', 'Muscle relaxants'],
  ['opioid', 'Opioids'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];
SAYFALAR['dersler/farmakoloji/08a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 8 · Lesson 08a', baslik: 'Chemical structures and drug classes',
  lede: 'The structure–activity relationship (SAR) describes how structural differences between related drugs affect their behaviour. [[K3 s. 89]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A08A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a08a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a08a-tasarim">
  <h2>From lead compound to drug</h2>
  <p class="intro">When comparing a derivative with its parent drug, think about how the added group can change both the effect at the target and the behaviour in the body. [[K3 s. 89]]</p>
  <ul><li>A lead compound that shows the desired effect in an animal model is chosen. This compound may resemble a neurotransmitter or may inhibit an enzyme. [[K3 s. 89]]</li><li>Functional groups can increase specificity for the target. Once a suitable pharmacodynamic effect is obtained, the structure can be modified to improve pharmacokinetic properties. [[K3 s. 89]]</li></ul>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>How does a group added to the backbone change the interaction with water?</h3></div><div data-viz="a08a_tasarim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 89]]</p></div>
  <p>Structural groups help predict whether a derivative behaves as an agonist or an antagonist. [[K3 s. 89]] Lipid and water solubility, pKₐ and weak acid or weak base character are also clues to understanding pharmacokinetics. [[K3 s. 89]]</p>
  <ul class="ozet"><li><b>Carbon backbone.</b> Organic chemistry studies carbon compounds. [[K3 s. 89]] Carbon in group IV can form covalent bonds with elements at both ends of the periodic table. [[K3 s. 89]]</li>
  <li><b>Interaction with water.</b> Ionic bonds are common in inorganic chemistry. [[K3 s. 89]] The book describes covalent bonds as stronger and links the weak interaction with water to the insolubility of many organic molecules in water. [[K3 s. 89]] Adding a hydroxyl (–OH) or amine (–NH₂) group can make a molecule water-soluble. [[K3 s. 89]]</li>
  <li><b>Physiological target.</b> DNA, structural proteins and chemical messengers are organic molecules. [[K3 s. 89]] These structures and signalling systems help us understand how drugs alter physiological processes at the molecular level. [[K3 s. 89]]</li></ul>
  <div class="note plain"><b>Atlas note.</b> The book attributes insolubility in water to the strength of covalent bonds. The real determinant is that the molecule is non-polar and cannot form hydrogen bonds with water.</div>
</section>

<section class="wrap blk ders-sec" id="a08a-taslar">
  <h2>Amino acids, nucleotides and sugars</h2>
  <p class="intro">When identifying a building block, look at which groups it carries and where they attach to the backbone. [[K3 s. 90–91]]</p>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>From the base to the building block of DNA and RNA</h3></div><div data-viz="a08a_nukleotid"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 90]]</p></div>
  <ul class="ozet">
  <li><b>Amino acid.</b> In an α-amino acid the terminal α-carbon of the hydrocarbon backbone carries both the amine and carboxyl groups. [[K3 s. 90]] Of the 20 common α-amino acids involved in protein synthesis, the book lists five as essential amino acids that cannot be synthesised. [[K3 s. 90]]</li>
  <li><b>Messenger or precursor.</b> Not every amino acid is incorporated into a peptide or protein. [[K3 s. 90]] Phenylalanine can be converted to tyrosine, and tyrosine enters the adrenergic neurone and takes part in catecholamine synthesis. [[K3 s. 90]] Glycine and glutamate act directly as neurotransmitters in the central nervous system. [[K3 s. 90]] The inhibitory messenger GABA (γ-aminobutyric acid) is a γ-amino acid rather than an α-amino acid. Its amino and carboxyl groups lie at opposite ends of a butyl backbone. [[K3 s. 90]]</li>
  <li><b>Base and phosphate.</b> The purines are adenine and guanine; the pyrimidines are cytosine, uracil and thymine. [[K3 s. 90]] Nucleosides are important metabolic intermediates, and when combined with high-energy phosphates they can act as cofactors in intracellular metabolic and catabolic processes. [[K3 s. 90]] Many anticancer drugs are nucleic acid or nucleotide analogues. [[K3 s. 90]]</li></ul>
  <div class="cols"><div class="note plain"><b>Atlas note.</b> The book lists five essential amino acids. The number accepted in human nutrition is nine.</div>
  <div class="note plain"><b>Atlas note.</b> The book calls the component of the nucleoside that binds to the sugar a “nucleic acid”. This component is the nitrogenous base.</div></div>
  <p><b>Sugars.</b> The general formula of these natural carbohydrates is (CH₂O)ₙ. [[K3 s. 91]]</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>n</th><th>Sugar class</th><th>Example in the book</th></tr></thead><tbody>
  <tr><td>3</td><td>Triose</td><td>Glyceraldehyde [[K3 s. 91]]</td></tr><tr><td>4</td><td>Tetrose</td><td>— [[K3 s. 91]]</td></tr>
  <tr><td>5</td><td>Pentose</td><td>Ribose [[K3 s. 91]]</td></tr><tr><td>6</td><td>Hexose</td><td>Glucose [[K3 s. 91]]</td></tr>
  </tbody></table></div><p>Pentoses and hexoses exist in the body in ring form. [[K3 s. 91]] Oxidative respiration in tissue converts glucose to carbon dioxide and water. [[K3 s. 91]]</p>
</section>

<section class="wrap blk ders-sec" id="a08a-katekol">
  <h2>Ring and side chain in catecholamines</h2>
  <p class="intro">In catecholamine synthesis tyrosine is hydroxylated (–OH added) and decarboxylated (–COOH removed). [[K3 s. 91]]</p>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>The ring or the amine end?</h3></div><div data-viz="a08a_katekol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 91–92]]</p></div>
  <p>Read the two-carbon ethylamine chain from the amine end. [[K3 s. 91]] The α-carbon is covalently bound to the amine and the β-carbon to the catechol ring. [[K3 s. 91]]</p>
  <ul class="ozet"><li><b>Receptor selectivity.</b> The size and nature of the groups on the terminal amine and the α-carbon determine α/β-adrenoceptor selectivity and agonist/antagonist behaviour. [[K3 s. 91]]</li>
  <li><b>Metabolism.</b> Catechol-O-methyltransferase (COMT) recognises only the catechol structure, so derivatives lacking this structure may have a longer duration of action. [[K3 s. 91]] Monoamine oxidase (MAO) breaks down only drugs carrying a single amine group, preferably primary amines; adrenaline, a secondary amine, is also a substrate. [[K3 s. 91–92]]</li></ul>
  <p>Many drugs are organic molecules and are often obtained from plants. [[K3 s. 91]] Consider the backbones selected here together with the drug effects in Parts II–IV. [[K3 s. 89]]</p>
</section>

<section class="wrap blk ders-sec" id="a08a-barbiturat">
  <h2>Which group changes in barbiturates?</h2>
  <p class="intro">Condensation of malonic acid with urea produces water and barbituric acid, the parent compound of the barbiturates. [[K3 s. 92]]</p>
  <table class="tbl a08a-tablo"><thead><tr><th>Barbiturate</th><th>Group</th><th>Duration of action</th></tr></thead><tbody>
  <tr><td>Phenobarbital</td><td>=O</td><td>Long [[K3 s. 92]]</td></tr>
  <tr><td>Pentobarbital</td><td>=O</td><td>Intermediate [[K3 s. 92]]</td></tr>
  <tr><td>Thiopental</td><td>=S</td><td>Short [[K3 s. 92]]</td></tr></tbody></table>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>Which groups change on the same nucleus?</h3></div><div data-viz="a08a_barbiturat"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 92]]</p></div>
  <p>Barbiturates are weak acids, but they also carry imino groups. [[K3 s. 92]] When comparing duration of action, look at the type of hydrocarbon groups attached to carbon 5. [[K3 s. 92]]</p>
  <ul class="ozet"><li><b>Keto or thio.</b> The =O group of an oxybarbiturate is replaced by an =S group in a thiobarbiturate. [[K3 s. 92]]</li>
  <li><b>Liver.</b> An oxybarbiturate undergoes less hepatic metabolism than the corresponding thiobarbiturate. [[K3 s. 92]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a08a-bdz">
  <h2>Ring and solubility in benzodiazepines</h2>
  <p class="intro">Benzodiazepines are heterocyclic compounds with six- and seven-membered rings; some also have a five-membered ring. [[K3 s. 93]]</p>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>When midazolam passes from the ampoule to plasma</h3></div><div data-viz="a08a_midazolam"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 93]]</p></div>
  <p>Carbon-containing rings make benzodiazepines difficult to dissolve in water. [[K3 s. 93]] Changes in the hydrocarbon groups and in pH allow another tautomeric form in which the seven-membered ring is open. [[K3 s. 93]]</p>
  <ul class="ozet">
  <li><b>1,4-Benzodiazepines.</b> Diazepam, temazepam and lorazepam belong to this group. [[K3 s. 93]] Intravenous diazepam requires a special lipid emulsion (Diazemuls). [[K3 s. 93]] The metabolites of diazepam include oxazepam and temazepam. [[K3 s. 93]]</li>
  <li><b>Heterocyclic subgroup.</b> Midazolam is water-soluble in the ampoule; when the ring closes in plasma it becomes more lipid-soluble. [[K3 s. 93]]</li>
  <li><b>1,5-Benzodiazepines.</b> Clobazam is an example of this group. [[K3 s. 93]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a08a-gevsetici">
  <h2>Non-depolarising muscle relaxants</h2>
  <p class="intro">According to their backbone, these drugs are divided into bis-benzylisoquinolinium compounds and aminosteroids. [[K3 s. 93–94]]</p>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>Ester orientation and Hofmann elimination</h3></div><div data-viz="a08a_ester"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 93]]</p></div>
  <h3>Bis-benzylisoquinolinium backbone</h3>
  <p>In this backbone, based on the structure of natural tubocurarine, a carbon chain carrying two ester bonds joins two isoquinolinium units. [[K3 s. 93]] The isoquinolinium structure is related to papaverine, a smooth muscle relaxant. [[K3 s. 93]]</p>
  <ul class="ozet"><li><b>Charge and presentation.</b> Because both units contain a quaternary nitrogen, the charge is permanent and the drugs are supplied as salts. [[K3 s. 93]] Many isomers differ in their activities. [[K3 s. 93]]</li>
  <li><b>Atracurium.</b> The heterocyclic rings are bulky, and the quaternary nitrogens lie about 1 nm apart. [[K3 s. 93]]</li></ul>
  <h3>Aminosteroid backbone</h3>
  <p>The relative rigidity of the polycyclic hydrocarbon nucleus makes the steroid a convenient backbone for many drugs. [[K3 s. 94]] Aminosteroid muscle relaxants, intravenous Althesin and the corticosteroid hormones share this nucleus. [[K3 s. 94]]</p>
  <ul class="ozet"><li><b>Position.</b> Carbon numbers help identify metabolites and substitutions. [[K3 s. 94]] Both the distance between the nitrogen atoms and the presence of ester-linked acetyl groups at positions 3 and 17 are important. [[K3 s. 94]]</li>
  
  <li><b>Presentation.</b> For the steroid nucleus to dissolve readily in water, hydrophilic substitution is needed, and the family includes drugs that are poorly water-soluble. [[K3 s. 94]] Vecuronium is supplied lyophilised for stability: the rapidly frozen product is dried under high vacuum. [[K3 s. 94]]</li></ul>
  <div class="tbl-wrap"><table class="tbl a08a-tablo"><thead><tr><th>Drug</th><th>State of the nitrogens</th></tr></thead><tbody>
  <tr><td>Pancuronium</td><td>Carries two quaternary nitrogens (bisquaternary). [[K3 s. 94]]</td></tr>
  <tr><td>Vecuronium and rocuronium</td><td>Carry a single quaternary nitrogen (monoquaternary). [[K3 s. 94]] The nitrogen at position 2 is protonated at pH 7.4. [[K3 s. 94]]</td></tr></tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="a08a-opioid">
  <h2>Sites of structural modification in opioids</h2>
  <p class="intro">In the complex ring structure of the parent compound morphine, the phenolic –OH at position 3 is essential for morphine-like activity, whereas the cyclohexanol –OH at position 6 is not. [[K3 s. 94]]</p>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>Two hydroxyls in morphine, two different outcomes</h3></div><div data-viz="a08a_morfin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 94]]</p></div>
  <p>In morphine-like drugs, you can see the special importance of the phenolic ring by looking at the position at which the same modification is made. [[K3 s. 94–95]]</p>
  <ul class="ozet"><li><b>Diamorphine.</b> Acetylation at both position 3 and position 6 produces this prodrug. [[K3 s. 94–95]] Lipid solubility increases, onset is faster, and only deacetylation at position 3 is needed for activity. [[K3 s. 95]]</li>
  <li><b>Codeine and 6-keto derivatives.</b> In codeine the –OH at position 3 is methylated, so lipid solubility increases but activity decreases. [[K3 s. 95]] Activity is increased in 6-keto derivatives. [[K3 s. 95]]</li>
  <li><b>Amine and rings.</b> The amine group is necessary for receptor binding, and substitution here can give antagonists such as naloxone. [[K3 s. 95]] Not all rings are needed for activity; the most important is the phenolic ring. [[K3 s. 95]] Fentanyl and its derivatives are examples of the loss of several rings. [[K3 s. 95]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a08a-p1">
<h2>Part I · Multiple true–false</h2><p>Judge each statement independently and compare your reasoning with the explanation.</p>
<div class="viz"><div data-viz="mtf" data-q="far08a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far08a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far08a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a08a-p2"><h2>Part II · SOE 2 (pharmacology)</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Compare positions 3 and 6 of morphine. How do these two positions explain the properties of diamorphine, codeine and the morphine glucuronides?</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Position 3 carries a phenolic –OH and position 6 a cyclohexanol –OH. [[K3 s. 94]]</li>
<li>The phenolic –OH at position 3 is needed for morphine-like activity. [[K3 s. 94]]</li>
<li>The 3-glucuronide is inactive, whereas the 6-glucuronide is active. [[K3 s. 94]]</li>
<li>Diamorphine, acetylated at both positions, is more lipophilic and has a faster onset. [[K3 s. 94–95]] The acetyl group at position 3 must be removed for activity. [[K3 s. 95]]</li>
<li>In codeine, methylation at position 3 increases lipid solubility and reduces activity. [[K3 s. 95]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw two branches from morphine to positions 3 and 6. Mark the activities of the glucuronides and the site of the methyl group in codeine. [[K3 s. 94–95]] Add the two acetyl groups of diamorphine and circle the one that must be removed for activity. [[K3 s. 94–95]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> How might modifying the amine group change the drug’s action at the receptor? [[K3 s. 95]] How does the form of midazolam in the ampoule differ from its form in plasma? [[K3 s. 93]]</div></div></section>
<section class="wrap blk ders-sec" id="a08a-ozet"><h2>Summary</h2><ul class="ozet">
<li>A functional group can change target selectivity, solubility or both. [[K3 s. 89]]</li>
<li>Adding a phosphate to a nucleoside gives a nucleotide. [[K3 s. 90]]</li>
<li>COMT requires two adjacent ring hydroxyls, whereas the amine structure matters for MAO. [[K3 s. 91–92]]</li>
<li>The groups on carbon 5 determine the duration of action of a barbiturate. [[K3 s. 92]]</li>
<li>The open and closed ring forms of midazolam dissolve in different media. [[K3 s. 93]]</li>
<li>The orientation of the esters explains why Hofmann elimination occurs in atracurium but not in mivacurium. [[K3 s. 93]]</li>
<li>Glucuronidation at positions 3 and 6 of morphine gives metabolites with different activities. [[K3 s. 94]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="08a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/07b">← 07b · Target-controlled infusion and context-sensitive half-time</a><a href="#/dersler/farmakoloji/08b">Next: 08b · Medicinal chemistry mini-glossary →</a></nav></section>`,
};
