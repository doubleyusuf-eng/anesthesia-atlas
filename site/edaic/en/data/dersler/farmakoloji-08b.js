VERI.sorular = VERI.sorular || {};
VERI.sorular['far08b-1'] = {
  no: 1, kok: 'Carbon chain and bonds', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 95–97]]',
  onermeler: [
    { t: 'The carbon chain of n-butane is branched.', d: false, n: 'In normal alkanes the carbon chain is not branched. [[K3 s. 95]]' },
    { t: 'Ropivacaine carries a propyl group and bupivacaine a butyl group.', d: true, n: 'In the mepivacaine series, these two substituents have three and four carbons respectively. [[K3 s. 96]]' },
    { t: 'Adding a hydroxyl group to an alkane reduces water solubility.', d: false, n: 'The hydroxyl group of an alkanol increases water solubility. [[K3 s. 95]]' },
    { t: 'The ester bond of remifentanil is susceptible to hydrolysis by esterases.', d: true, n: 'Remifentanil contains an ester bond that plasma or liver esterases can hydrolyse. [[K3 s. 97]]' },
    { t: 'Halothane contains an ether bond.', d: false, n: 'Halothane is a halogenated ethane. [[K3 s. 97]]' },
  ],
};
VERI.sorular['far08b-2'] = {
  no: 2, kok: 'Nitrogen-containing groups and rings', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 96–100]]',
  onermeler: [
    { t: 'Quaternary nitrogen forms four bonds and carries a permanent charge.', d: true, n: 'Vecuronium and atracurium are non-depolarising neuromuscular blockers that contain quaternary nitrogen. [[K3 s. 96]]' },
    { t: 'The imidazole ring contains five carbons.', d: false, n: 'The ring contains three carbon atoms and two nitrogen atoms. [[K3 s. 98]]' },
    { t: 'The nitrogens in piperazine are opposite each other.', d: true, n: 'The two nitrogens lie at positions 1 and 4 of the six-membered ring. [[K3 s. 100]]' },
    { t: 'Remifentanil contains a piperidine ring.', d: true, n: 'Fentanyl, alfentanil and remifentanil contain a piperidine ring. [[K3 s. 100]]' },
    { t: 'Papaverine relaxes smooth muscle.', d: true, n: 'Papaverine, which contains an isoquinoline ring system, is a smooth muscle relaxant. [[K3 s. 98–99]]' },
  ],
};
VERI.sorular['far08b-3'] = {
  no: 3, kok: 'Metabolic transformations', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 97–102]]',
  onermeler: [
    { t: 'Morphine-3-glucuronide is active.', d: false, n: 'Morphine-6-glucuronide is active, whereas the 3-glucuronide is inactive. [[K3 s. 97]]' },
    { t: 'Nordiazepam is formed by adding a methyl group to diazepam.', d: false, n: 'Removal of a methyl group from diazepam in the liver produces nordiazepam. [[K3 s. 99]]' },
    { t: 'Hofmann degradation of atracurium produces laudanosine.', d: true, n: 'The breakdown products include laudanosine and an acrylate. [[K3 s. 98]]' },
    { t: 'Quinols explain the green urine seen during propofol infusion.', d: true, n: 'The quinol derivative of propofol is associated with the green urine seen during infusion. [[K3 s. 101]]' },
    { t: 'MEGX is one of the metabolites of lidocaine.', d: true, n: 'When lidocaine is metabolised, monoethylglycinexylidide is formed. [[K3 s. 102]]' },
  ],
};
const A08B_NAV = [['zincir','Carbon chain'],['bag','Bonds and charge'],['halka','Rings'],['donusum','Transformations'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/farmakoloji/08b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 8 · Lesson 08b', baslik: 'Medicinal chemistry mini-glossary',
  lede: 'The length of a chain, a nitrogen atom in a ring or an ester bond gives clues about a drug\'s solubility or breakdown. [[K3 s. 96–100]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A08B_NAV.map(([id, ad]) => `<button type="button" data-scroll="a08b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a08b-zincir">
<h2>Carbon chain and solubility</h2>
<p class="intro">Lengthening an alkyl chain increases lipid solubility, whereas adding a hydroxyl group to the chain increases water solubility. [[K3 s. 95–96]]</p>
<div class="viz"><div class="viz-head"><h3>Add one more carbon</h3></div><div data-viz="a08b_zincir"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">R marks the attachment site. The large spheres represent carbon atoms and the small spheres represent hydrogen atoms. [[K3 s. 96]]</p></div>
<p><b>Alkyl</b> denotes a group derived from an alkane. [[K3 s. 96]] In the mepivacaine series, the propyl chain of ropivacaine has three carbons and the butyl chain of bupivacaine has four. [[K3 s. 96]]</p>
<div class="cols"><div class="card"><h3>Alkane</h3><p>Alkanes are saturated hydrocarbons made only of carbon and hydrogen. [[K3 s. 95]] The first members of the unbranched normal series are methane (CH₄), ethane (CH₃CH₃), propane (CH₃CH₂CH₃) and butane (CH₃CH₂CH₂CH₃). [[K3 s. 95]]</p></div>
<div class="card"><h3>Alkanol and carboxylic acid</h3><p>An alkanol has one or more –OH groups. [[K3 s. 95]] The book uses the name n-alkanol if the –OH is on a terminal carbon and iso-alkanol if it is on an internal carbon. [[K3 s. 95]] Carboxylic acids derived from alkanols donate protons and are water soluble. [[K3 s. 96]]</p></div></div>
<ul><li>Formic acid is derived from methanol, acetic (ethanoic) acid from ethanol and propionic acid from n-propanol. [[K3 s. 95–96]]</li>
<li>Within the NSAID class, ibuprofen is a propionic acid derivative, while diclofenac, ketorolac and indometacin are phenylacetic acid derivatives. [[K3 s. 95]] [[K3 s. 100]]</li>
<li>Acetic acid is written CH₃COOH, can donate protons and is hydrophilic. [[K3 s. 95]] Aspirin is acetylsalicylic acid and is metabolised to salicylic acid. [[K3 s. 95]] [[K3 s. 101]] Acetylcholine also carries an acetyl group. [[K3 s. 95]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book gives acetyl as CH₃COO–R (R is carbon-based) and links it with acidity, whereas acetyl is CH₃CO– and CH₃COO–R is an acetate ester. The book says short lipid-soluble alkanes can mix with water, but n-butane, for example, is poorly soluble in water.</div>
</section>
<section class="wrap blk ders-sec" id="a08b-bag">
<h2>Reading the bonds and the charge on nitrogen</h2>
<p class="intro">Look at the atoms bonded to oxygen to distinguish an ester from an ether, and at those bonded to nitrogen to distinguish an amide from an amine. [[K3 s. 96–97]]</p>
<div class="viz"><div class="viz-head"><h3>Choose the bond and watch the neighbouring groups</h3></div><div data-viz="a08b_bag"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative comparison of bonds. [[K3 s. 96–97]]</p></div>
<ul><li><b>Ester.</b> When a carboxylic acid and an alcohol combine, an ester and water are formed. [[K3 s. 97]] The ester bonds of aspirin, remifentanil, esmolol and mivacurium are susceptible to hydrolysis by plasma or liver esterases. [[K3 s. 97]]</li>
<li><b>Ether and halogen.</b> Ethers are lipid soluble and not water soluble. [[K3 s. 97]] Among today's volatile agents, halothane is a halogenated ethane and all the others are ethers. [[K3 s. 97]] Fluorine, chlorine and bromine, elements of group VII, were added to precursor structures in the development of volatile anaesthetics. [[K3 s. 98]] Fluorine, the most electronegative element, makes ethers stable and reduces the likelihood of metabolism. [[K3 s. 98]]</li>
<li><b>Amide and carbamyl.</b> In amide local anaesthetics such as lidocaine, the amide bond lies in the chain between the xylidine ring and the substituted amine. [[K3 s. 96]] Carbamyl has the form –CONH₂. [[K3 s. 96]] In neostigmine, the dimethyl derivative is held by an ester bond (a carbamate ester). [[K3 s. 96]] The enzyme is carbamylated rather than acetylated, and the esteratic site takes longer to regain function. [[K3 s. 96]]</li></ul>
<div class="card"><h3>Amine and quaternary nitrogen</h3><p>The general formula is R–NH₂ for a primary amine and R–NH–R′ for a secondary amine. [[K3 s. 96]] In a tertiary amine, other groups replace all three hydrogens. [[K3 s. 96]] An amino acid has an amino group at one end and a carboxyl group at the other. Depending on the number of amino groups, it may be a monoamine or a diamine. [[K3 s. 96]]</p>
<p>When an amine accepts a proton it gains a positive charge, and its water solubility may increase. [[K3 s. 96]] A quaternary nitrogen, which has four bonds, carries a permanent charge and is sometimes wrongly called a “quaternary amine”. [[K3 s. 96]] Vecuronium and atracurium are non-depolarising muscle relaxants that carry this nitrogen. [[K3 s. 96]] Choline is the precursor of acetylcholine (ACh). [[K3 s. 97]]</p></div>
<div class="note plain"><b>Atlas note.</b> The book says that above the pKa protonation increases and below it lipid solubility increases, whereas the protonated amine predominates when pH &lt; pKa and the uncharged form when pH &gt; pKa. The correct representation of choline, which the book gives as CH₃N(CH₃)₃, is HO–CH₂–CH₂–N⁺(CH₃)₃.</div>
</section>
<section class="wrap blk ders-sec" id="a08b-halka">
<h2>Counting the members of a ring</h2>
<p class="intro">A ring is heterocyclic if it contains at least one atom other than carbon. [[K3 s. 98]]</p>
<div class="viz"><div class="viz-head"><h3>Where is the nitrogen in the ring?</h3></div><div data-viz="a08b_halka"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic ring structures. A double line shows a double bond. [[K3 s. 98]] [[K3 s. 100–101]]</p></div>
<p>Imidazole is a weak base, and the –NH groups of piperazine and piperidine also accept protons. [[K3 s. 98]] [[K3 s. 100]] Ionisation changes with pH and pKa, and in imidazole and piperazine this change is reflected in water solubility. [[K3 s. 98]] [[K3 s. 100]]</p>
<ul><li><b>Imidazole:</b> two N, three C. [[K3 s. 98]]</li><li><b>Piperazine:</b> two N, four C, C₄H₁₀N₂. [[K3 s. 100]]</li><li><b>Piperidine:</b> one N, five C, C₅H₁₁N. [[K3 s. 100]]</li><li><b>Pyrazole:</b> five-membered, two N, three C, C₃H₃·N·NH. [[K3 s. 101]]</li></ul>
<div class="a08b-grid">
<div class="card"><h3>Benzene, benzyl and phenyl</h3><p>The book's “benzyl” entry describes benzene (C₆H₆), a planar, unsaturated six-carbon ring. [[K3 s. 96]] Benzene dissolves lipids and is not soluble in water. [[K3 s. 96]] Etomidate has a benzene ring, and in ketamine and some benzodiazepines the ring is chlorinated. [[K3 s. 96]]</p>
<p>Phenol (C₆H₅OH) is hydroxylated benzene and is water soluble. [[K3 s. 100]] The book's “phenyl” entry gives the formula –C₆H₄OH and lists paracetamol, propofol and edrophonium. It cites phentolamine and fentanyl as examples of drugs bearing the substituent. [[K3 s. 100]]</p></div>
<div class="card"><h3>Six-carbon skeletons</h3><p>Cyclohexanol (C₆H₁₁OH), the basis of tramadol, is a cyclic alkanol whose properties differ from those of aromatic phenol. [[K3 s. 97]] Phencyclidine, the basis of ketamine, is defined by a six-carbon ring and, in the book's wording, a “phenolic” substituent. [[K3 s. 100]] Phenanthrene, which is related to morphine, is a polycyclic carbon skeleton. [[K3 s. 100]]</p></div>
<div class="card"><h3>Isoquinoline and papaverine</h3><p>Papaverine contains isoquinoline, occurs in opium together with morphine and is structurally related to the opioids. [[K3 s. 98–99]] It relaxes smooth muscle. [[K3 s. 99]] The bis-benzylisoquinolinium skeleton of some non-depolarising blockers contains two ring systems similar to papaverine. [[K3 s. 98–99]]</p></div>
<div class="card"><h3>Other drug cores</h3><ul>
<li>NSAIDs with an oxicam structure include piroxicam and meloxicam. [[K3 s. 99]]</li>
<li>The book describes pyrazolone as the keto-substituted pyrazole ring found in phenylbutazone and related NSAIDs. [[K3 s. 101]]</li>
<li>The core of thiazide diuretics is a sulphur-containing heterocycle. [[K3 s. 101]]</li>
<li>The book gives aminophylline under the heading “xanthene” as an example of a phosphodiesterase inhibitor. [[K3 s. 102]]</li></ul></div></div>
<div class="note plain"><b>Atlas note.</b> The book confuses benzyl with benzene and phenyl with hydroxyphenyl; benzyl is written C₆H₅CH₂–, phenyl C₆H₅– and hydroxyphenyl –C₆H₄OH. The book classifies rofecoxib together with celecoxib as a pyrazole and aminophylline as a methylxanthene, but rofecoxib is a furanone derivative and aminophylline belongs to the methylxanthine group.</div>
</section>
<section class="wrap blk ders-sec" id="a08b-donusum">
<h2>From structure to metabolite</h2>
<p class="intro">The addition or removal of a methyl group can be part of drug metabolism in the liver as well as in other tissues. [[K3 s. 99]]</p>
<div class="viz"><div class="viz-head"><h3>In which direction is the methyl group transferred?</h3></div><div data-viz="a08b_metil"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Only the region around the nitrogen is shown. R and R′ are attachment sites to the rest of the molecule. [[K3 s. 97]] [[K3 s. 99]]</p></div>
<ul><li><b>Catechol.</b> Two –OH groups sit next to each other (1,2) on a benzene ring. [[K3 s. 97]] In noradrenaline, if the carbon carrying the ethylamine is numbered 1, the hydroxyls fall at positions 3 and 4. [[K3 s. 97]] Both hydroxyls are required for COMT (catechol O-methyltransferase) to convert one –OH group into –OCH₃. [[K3 s. 97]]</li>
<li><b>Methoxy and methyl.</b> Methoxy (–OCH₃) increases lipid solubility relative to hydroxyl, and codeine is 3-methoxymorphine. [[K3 s. 99]] The book links the multiple methoxy substitution in benzylisoquinolinium-type blockers to water solubility. [[K3 s. 99]] The prefixes nor- and desmethyl- may indicate that a methyl (–CH₃) has been removed from the parent structure. [[K3 s. 99]]</li>
<li><b>Mandelic acid.</b> MAO and COMT take part in forming mandelic acid derivatives during the metabolism of adrenaline and noradrenaline, an example product being 3-methoxy-4-hydroxymandelic acid. [[K3 s. 99]]</li>
<li><b>Enol ⇄ keto.</b> In the ring of barbiturates, tautomeric interconversion can occur between the –OH on a C=C and the carbonyl (=O) next to a single C–C bond. [[K3 s. 97–98]]</li></ul>
<div class="cols"><div class="card"><h3>Glucuronide and quinol</h3><p>In phase II glucuronidation in the liver, the polar group is most often attached through an –OH. [[K3 s. 97]] In benzodiazepines this step follows phase I, and in morphine the 6-glucuronide is active and the 3-glucuronide inactive. [[K3 s. 97]]</p><p>Propofol and its quinol derivative undergo glucuronidation. [[K3 s. 97]] Quinol (hydroquinone) is 1,4-dihydroxybenzene. [[K3 s. 101]] One propofol metabolite is the 4-glucuronide of 2,6-diisopropylquinol, and quinols are responsible for the green urine colour during infusion. [[K3 s. 101]]</p></div>
<div class="card"><h3>Laudanosine and xylidine</h3><p>Hofmann degradation of atracurium and cisatracurium produces laudanosine and an acrylate (CH₂=CH–R). [[K3 s. 98]] Laudanosine is neurotoxic in some non-primate species. [[K3 s. 98]]</p><p>The book names xylidine 2,6-bismethylaminobenzene, and the metabolites of many amide local anaesthetics have a xylidide structure. [[K3 s. 102]] One such metabolite of lidocaine is monoethylglycinexylidide (MEGX). [[K3 s. 102]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="a08b-p1"><h2>Part I · Multiple true/false</h2><p>Assess each statement separately.</p>
<div data-viz="mtf" data-q="far08b-1"></div><div data-viz="mtf" data-q="far08b-2"></div><div data-viz="mtf" data-q="far08b-3"></div></section>
<section class="wrap blk ders-sec" id="a08b-p2"><h2>Part II · SOE 2 (Pharmacology)</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>Which bonds would you look for in remifentanil and in lidocaine? Compare the bonds, the nitrogen-containing structures and the examples of drug metabolism given here.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Describe the ester bond in remifentanil as R–O–C(=O)–R′. [[K3 s. 97]]</li>
<li>State that the ester bond is susceptible to hydrolysis by plasma or liver esterases. [[K3 s. 97]]</li>
<li>The piperidine ring in remifentanil has five carbons and a nitrogen that can accept a proton. [[K3 s. 100]]</li>
<li>In lidocaine, the amide bond lies in the chain linking the xylidine ring to the substituted amine. [[K3 s. 96]]</li>
<li>Give MEGX (monoethylglycinexylidide) as an example of a lidocaine metabolite. [[K3 s. 102]]</li></ol>
<p class="note"><b>Draw.</b> For remifentanil, show the ester bond and a separate piperidine ring; for lidocaine, show the sequence xylidine → amide-containing chain → amine. [[K3 s. 96–97]] [[K3 s. 100]]</p>
<h3>Possible follow-up questions</h3><ul><li>How would you distinguish a piperazine ring from a piperidine ring by its nitrogen atoms? [[K3 s. 100]]</li><li>Why does the esteratic site of the enzyme recover more slowly after interaction with neostigmine? [[K3 s. 96]]</li></ul></section>
<section class="wrap blk ders-sec" id="a08b-ozet"><h2>Summary</h2><ul class="ozet">
<li>The one-carbon difference between propyl and butyl is exemplified by ropivacaine and bupivacaine. [[K3 s. 96]]</li>
<li>The ester bond, which esterases can hydrolyse, contains a carbonyl, whereas the bridge of an ether has the form R–O–R′. [[K3 s. 97]]</li>
<li>The charge on a quaternary nitrogen is permanent. [[K3 s. 96]]</li>
<li>Piperidine has one nitrogen and piperazine has two opposite nitrogens. [[K3 s. 100]]</li>
<li>The site of glucuronide attachment matters. morphine-6-glucuronide is active, whereas the 3-glucuronide is inactive. [[K3 s. 97]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="08b"></div>
<nav class="ders-gec"><a href="#/dersler/farmakoloji/08a">← 08a · Chemical structures and drug classes</a><a href="#/dersler/farmakoloji/09a">Next: 09a · Mechanisms of general anaesthetic action →</a></nav></section>`,
};
