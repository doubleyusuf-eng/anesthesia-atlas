VERI.sorular = VERI.sorular || {};
VERI.sorular['far03a-1'] = {
  no: 1, kagit: 'Paper A · Pharmacology', kok: 'Drug targets and ion channels', kaynak: '[[K3 s. 26–29]]',
  onermeler: [
    { t: 'Sugammadex reverses rocuronium block by inhibiting cholinesterase.', d: false, n: 'Sugammadex binds rocuronium selectively. [[K3 s. 26]]' },
    { t: 'Bradykinin accumulation during ACE inhibition can cause cough.', d: true, n: 'ACE converts bradykinin to inactive fragments. [[K3 s. 26]]' },
    { t: 'At the neuromuscular junction, the two α subunits of the nicotinic receptor bind acetylcholine.', d: true, n: 'Binding of two acetylcholine molecules rapidly increases the Na⁺ current. [[K3 s. 27]]' },
    { t: 'The 5-HT₃ receptor signals through a G protein.', d: false, n: '5-HT₃ is a pentameric ion channel. [[K3 s. 28]]' },
    { t: 'Ketamine is a competitive antagonist at the NMDA receptor.', d: false, n: 'Ketamine is a non-competitive antagonist at this receptor. [[K3 s. 29]]' }
  ]
};
VERI.sorular['far03a-2'] = {
  no: 2, kagit: 'Paper A · Pharmacology', kok: 'The G protein cycle and second messengers', kaynak: '[[K3 s. 29–31]]',
  onermeler: [
    { t: 'In the inactive G protein, GDP is bound to the α subunit.', d: true, n: 'When the G protein interacts with an active receptor, GTP replaces GDP. [[K3 s. 29]]' },
    { t: 'Gq inhibits adenylyl cyclase.', d: false, n: 'Gq stimulates phospholipase C; it is Gi that inhibits adenylyl cyclase. [[K3 s. 31]]' },
    { t: 'One active receptor can activate several G proteins.', d: true, n: 'This multiplication is the first of two steps at which the signal is amplified. [[K3 s. 29]]' },
    { t: 'DAG activates protein kinase C.', d: true, n: 'DAG, formed when PIP₂ is broken down, acts through protein kinase C. [[K3 s. 31]]' },
    { t: 'Milrinone accelerates cAMP breakdown.', d: false, n: 'By inhibiting PDE III, milrinone reduces cAMP breakdown. [[K3 s. 31]]' }
  ]
};
VERI.sorular['far03a-3'] = {
  no: 3, kagit: 'Paper A · Pharmacology', kok: 'Enzyme-linked and intracellular receptors', kaynak: '[[K3 s. 31–32]]',
  onermeler: [
    { t: 'The guanylyl cyclase stimulated by nitric oxide is located in the cell membrane.', d: false, n: 'Nitric oxide stimulates the cytosolic form of guanylyl cyclase. [[K3 s. 32]]' },
    { t: 'The receptor for atrial natriuretic peptide has intrinsic guanylyl cyclase activity.', d: true, n: 'Activation of the membrane receptor increases intracellular cGMP. [[K3 s. 31]]' },
    { t: 'The β subunits of the insulin receptor span the membrane.', d: true, n: 'Tyrosine residues in the intracellular domains of both β subunits are phosphorylated. [[K3 s. 32]]' },
    { t: 'Collecting tubule cells that express the mineralocorticoid receptor also express the glucocorticoid receptor.', d: true, n: 'The book describes both receptors in these epithelia of the kidney and colon. [[K3 s. 32]]' },
    { t: 'Pioglitazone is an agonist at a nuclear receptor.', d: true, n: 'The target receptor regulates transcription of genes encoding proteins associated with insulin sensitivity in adipose tissue. [[K3 s. 32]]' }
  ]
};

const A03A_NAV = [
  ['hedef','Drug targets'], ['kanal','Ligand-gated channels'], ['dongu','G protein cycle'],
  ['haberci','Gs, Gi and Gq'], ['enzim','Enzyme-linked pathways'], ['gen','Gene transcription'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
SAYFALAR['dersler/farmakoloji/03a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 3 · Lesson 03a',
  baslik: 'Mechanisms of action and receptor types',
  lede: 'A drug may directly neutralise gastric acid, inhibit an enzyme, or bind to a receptor and signal to the cell. [[K3 s. 26–27]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A03A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a03a-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a03a-hedef">
<h2>Which target does a drug act on?</h2>
<p>An action may arise from the physicochemical properties of the drug, or it may be highly specific and stereoselective for a protein. [[K3 s. 26]]</p>
<div class="viz"><div class="viz-head"><h3>Two consequences of ACE inhibition</h3></div><template data-aciklama="anj">Ramipril reduces the conversion of angiotensin I to II. [[K3 s. 26]] The therapeutic effect in hypertension and heart failure depends on the fall in angiotensin II. [[K3 s. 26]]</template>
<template data-aciklama="bra">The breakdown of bradykinin to inactive fragments also slows, and the accumulated bradykinin can cause a persistent cough. [[K3 s. 26]]</template>
<div data-viz="a03a_ace"></div><p class="viz-cap"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 26]]</p></div>
<p>Enzymes are biological catalysts, and most drugs that target them are inhibitors. [[K3 s. 26]] In the figure, follow the effect of ramipril, an angiotensin-converting enzyme (ACE) inhibitor: as conversion slows, substrate accumulates and product falls. [[K3 s. 26]]</p>
<div class="cols">
<div class="card"><h3>Chemical action</h3><ul>
<li>Antacids neutralise gastric acid, and chelators lower the concentration of particular metal ions. [[K3 s. 26]]</li>
<li>Dicobalt edetate binds cyanide and can be used in cyanide poisoning or after a potentially toxic dose of sodium nitroprusside. [[K3 s. 26]]</li>
<li>Sugammadex, a γ-cyclodextrin, binds rocuronium selectively and can reverse deeper neuromuscular block than anticholinesterases. [[K3 s. 26]]</li></ul></div>
<div class="card"><h3>Protein targets</h3><ul>
<li>Enzyme inhibition may be competitive (edrophonium–cholinesterase), non-competitive or irreversible (aspirin–cyclo-oxygenase, omeprazole–proton pump). [[K3 s. 26]]</li>
<li>Voltage-gated channels involved in the conduction of electrical impulses in muscle and nerve can be selectively blocked. [[K3 s. 26]]</li>
<li>Local anaesthetics block Na⁺ channels in nerve, and some anticonvulsants block similar channels in the brain. [[K3 s. 26]]</li>
<li>Calcium channel blockers act on channels in vascular smooth muscle, and antiarrhythmics block ion channels in the myocardium. [[K3 s. 26–27]]</li></ul></div></div>
<aside class="note plain"><b>Atlas note.</b> The book gives the target of omeprazole as the Na⁺/H⁺ ATPase. The correct target is the gastric H⁺/K⁺ ATPase.</aside>
</section>
<section class="wrap blk ders-sec" id="a03a-kanal">
<h2>Which ion passes when the ligand binds?</h2>
<p>In an ionotropic receptor, ligand binding changes the shape of the membrane-spanning subunits, opens the channel and increases permeability to particular ions. [[K3 s. 27]]</p>
<div class="viz"><div class="viz-head"><h3>Ligand, channel and current</h3></div><template data-aciklama="ach">When acetylcholine binds to the two α subunits, the Na⁺ current rises rapidly and the membrane depolarises. [[K3 s. 27]]</template>
<template data-aciklama="gaba">When GABA binds, a chloride-selective channel opens and the membrane hyperpolarises. [[K3 s. 27]] Benzodiazepines increase Cl⁻ conductance at this receptor allosterically. [[K3 s. 27]]</template>
<template data-aciklama="nmda">In the NMDA channel, Na⁺ and K⁺ permeabilities are equal, and permeability to divalent Ca²⁺ is particularly high. [[K3 s. 29]]</template>
<template data-aciklama="atp">The ATP-gated cation channel is equally permeable to Na⁺ and K⁺ and is also permeable to Ca²⁺. [[K3 s. 29]]</template>
<div data-viz="a03a_kanal"></div><p class="viz-cap"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 27–29]]</p></div>
<p>In an open channel, ions pass down their electrical and concentration gradients. [[K3 s. 27]] GABA is an example of a natural ligand that can act through different mechanisms at two receptors: GABA<sub>A</sub> is ionotropic and GABA<sub>B</sub> is metabotropic. [[K3 s. 27]]</p>
<div class="cols">
<div class="card"><h3>Location of the receptor</h3><p>A receptor is a protein, often part of the membrane, that recognises its natural ligand at a specific site and produces a response. [[K3 s. 27]] It is usually a protein or glycoprotein. [[K3 s. 27]]</p>
<ul><li>Receptors for ligands that do not readily enter the cell may be associated with the membrane or span it completely. [[K3 s. 27]]</li>
<li>Receptors in organelle membranes, the cytosol or the nucleus can be reached by lipid-soluble ligands by diffusion, and intermediate messengers produced in the cell can also act on them. [[K3 s. 27]]</li></ul></div>
<div class="card"><h3>Result of binding</h3><ul>
<li>An agonist binds to the recognition site of the receptor and produces a response. [[K3 s. 27]]</li>
<li>An inhibitor blocks the action of the natural ligand, whereas an inverse agonist reduces the spontaneous activity of the receptor. [[K3 s. 27]]</li>
<li>Receptors act by changing ion permeability, producing intermediate messengers or regulating gene transcription. [[K3 s. 27]]</li></ul></div></div>
<h3>The three families of ligand-gated channels</h3>
<dl class="a03a-karsilastirma">
<dt>Pentameric</dt><dd>Five subunits span the membrane. [[K3 s. 27]] The nicotinic receptor at the neuromuscular junction contains two α subunits and one each of β, ε and δ. [[K3 s. 27]] GABA<sub>A</sub> also belongs to this family. [[K3 s. 27]] Among the serotonin receptors, the only member that works by opening an ion channel is the pentameric 5-HT₃. [[K3 s. 28]]</dd>
<dt>Glutamate</dt><dd>Channels opened by glutamate, an excitatory transmitter of the central nervous system, include N-methyl-D-aspartate (NMDA), α-amino-3-hydroxy-5-methyl-4-isoxazolepropionic acid (AMPA) and kainate receptors. [[K3 s. 28]]</dd>
<dt>NMDA structure</dt><dd>The book describes NR1 as the pore-forming subunit and NR2 as the regulatory subunit that binds the co-activator glycine, and notes that in vivo dimerisation is thought to form a four-subunit complex. [[K3 s. 28]] Between two of the three transmembrane helices of NR1 there is a loop that re-enters the membrane and contributes to the pore. [[K3 s. 28–29]] Ketamine, xenon and nitrous oxide are non-competitive antagonists. [[K3 s. 29]]</dd>
<dt>Purinergic</dt><dd>The channels named PX1 and PX2 in the text have two transmembrane helices and no pore-forming loop. [[K3 s. 29]] These ATP-gated channels play a role in mechanical sensation and pain. [[K3 s. 29]] The two forms of G protein-coupled purinergic receptor are distinguished by their selectivity for adenosine or ATP. [[K3 s. 29]]</dd></dl>
<aside class="note plain"><b>Atlas note.</b> The book attributes glycine binding to NR2. The correct statement is that glycine binds to GluN1 (NR1) and glutamate to GluN2 (NR2).</aside>
</section>
<section class="wrap blk ders-sec" id="a03a-dongu">
<h2>How does the G protein switch the signal on and off?</h2>
<p>G protein-coupled receptors (GPCRs) are the most common means by which extracellular ligand binding triggers an intracellular messenger response. [[K3 s. 29]]</p>
<div class="viz"><div class="viz-head"><h3>Follow the nucleotide on the α subunit</h3></div><template data-aciklama="Resting">In the G protein on the inner leaflet of the membrane, α, β and γ are together, and GDP is bound to α. [[K3 s. 29]]</template>
<template data-aciklama="Exchange">When a ligand binds outside, the GPCR changes shape and is more likely to couple with the G protein. [[K3 s. 29]] When GTP replaces GDP, the α-GTP–βγ complex forms. [[K3 s. 29]]</template>
<template data-aciklama="Dissociation">α-GTP separates from the βγ dimer and alters the activity of an effector enzyme or channel. [[K3 s. 29]]</template>
<template data-aciklama="Reassociation">α breaks down the bound GTP with its own GTPase activity. [[K3 s. 29]] When α-GDP recombines with a βγ dimer, the inactive complex is re-formed. [[K3 s. 29–30]]</template>
<div data-viz="a03a_dongu"></div><p class="viz-cap"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 29–30]]</p></div>
<p>A GPCR has seven membrane-spanning helices. [[K3 s. 29]] The signal-transducing heterotrimeric G protein on the inner leaflet takes its name from the GDP and GTP it binds. [[K3 s. 29]] α, β and γ are the three different subunits of this protein. [[K3 s. 29]] In this metabotropic system, signal transduction is coupled to GTP hydrolysis. [[K3 s. 29]]</p>
<ul><li><b>Choice of effector.</b> The dissociated α-GTP can stimulate or suppress an enzyme (such as adenylyl cyclase or phospholipase C) or an ion channel. [[K3 s. 29]] In some systems the βγ dimer also transmits the signal. [[K3 s. 29]]</li>
<li><b>Clinical example.</b> β-adrenergic agonists stimulate adenylyl cyclase. [[K3 s. 29]] Opioid agonists such as morphine suppress N-type Ca²⁺ channels through a G protein and so reduce transmission of the pain signal. [[K3 s. 29]]</li>
<li><b>Signal amplification.</b> A single active GPCR can activate several G proteins, and each G protein can activate several intermediate messengers. [[K3 s. 29]] A G protein/GPCR ratio of about 100:1 allows a small stimulus to be amplified. [[K3 s. 31]]</li>
<li><b>Regulation of the response.</b> Phosphorylation of the intracellular carboxyl terminus of the receptor promotes β-arrestin binding and signals for removal of the receptor from the membrane. [[K3 s. 31]] An agonist can increase this phosphorylation and limit its own effect, which explains the tachyphylaxis seen with β-adrenergic agonists. [[K3 s. 31]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a03a-haberci">
<h2>Through which pathways do Gs, Gi and Gq signal?</h2>
<p>The G protein to which the receptor couples determines the response: at least 17 molecular variants of the α subunit fall into three main classes. [[K3 s. 31]]</p>
<div class="viz"><div class="viz-head"><h3>From effector to second messenger</h3></div><template data-aciklama="gs">The book links β-adrenergic effects with Gs: when adenylyl cyclase is stimulated, cAMP production rises. [[K3 s. 31]]</template>
<template data-aciklama="gi">Gi, which mediates opiate effects, inhibits adenylyl cyclase and reduces cAMP production. [[K3 s. 31]]</template>
<template data-aciklama="gq">When the active ligand–receptor complex stimulates phospholipase C through Gq, two messengers arise from the same membrane lipid. [[K3 s. 31]]</template>
<div data-viz="a03a_yollar"></div><p class="viz-cap"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 31]]</p></div>
<div class="cols"><div class="card"><h3>cAMP and contraction</h3>
<ul><li>cAMP, produced by adenylyl cyclase, is the common messenger of various extracellular stimuli. [[K3 s. 31]]</li>
<li>Protein kinase A has two regulatory (R) and two catalytic (C) subunits. [[K3 s. 31]] When cAMP binds to R, the released catalytic subunits can alter protein synthesis, gene activation or ion permeability. [[K3 s. 31]]</li>
<li>Phosphodiesterases (PDE) break down cAMP. [[K3 s. 31]] Of the five isoenzymes the book discusses, PDE III is the most important in cardiac muscle. [[K3 s. 31]] Theophylline and enoximone raise intracellular cAMP by inhibiting PDE. [[K3 s. 31]]</li>
<li>For positive inotropy, β-adrenergic agonists or non-adrenergic glucagon increase cAMP production, whereas milrinone reduces its breakdown by inhibiting PDE III. [[K3 s. 31]]</li></ul></div>
<div class="card"><h3>Two messengers from one lipid</h3><ul>
<li>Phospholipase C, stimulated by Gq, splits the membrane lipid phosphatidylinositol 4,5-bisphosphate (PIP₂) into inositol trisphosphate (IP₃) and diacylglycerol (DAG). [[K3 s. 31]]</li>
<li>IP₃ releases Ca²⁺ from the endoplasmic reticulum. [[K3 s. 31]] The rise in Ca²⁺ can trigger enzyme activity or hyperpolarisation. [[K3 s. 31]]</li>
<li>DAG stimulates protein kinase C, and the biochemical response is cell-specific. [[K3 s. 31]] The effect of the same messenger depends on the cellular component that receives the signal. [[K3 s. 31]]</li>
<li>The α₁-adrenoceptor, muscarinic M₁, M₃ and M₅, and angiotensin II type 1 receptors work through Gq. [[K3 s. 31]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a03a-enzim">
<h2>Guanylyl cyclase and tyrosine kinase</h2>
<p>A signal outside the cell can also be passed inside through membrane guanylyl cyclase or the tyrosine kinase system. [[K3 s. 29]]</p>
<div class="viz"><div class="viz-head"><h3>Select the ligand and find the location of the enzyme</h3></div><template data-aciklama="anp">Atrial natriuretic peptide raises cGMP through a membrane receptor that has intrinsic guanylyl cyclase activity. [[K3 s. 31]]</template>
<template data-aciklama="no">Nitric oxide stimulates cytosolic guanylyl cyclase and raises the level of the same second messenger. [[K3 s. 32]]</template>
<template data-aciklama="insulin">Insulin binding activates the kinase domain of the β subunit, which then phosphorylates other target proteins. [[K3 s. 32]]</template>
<div data-viz="a03a_enzimler"></div><p class="viz-cap"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 31–32]]</p></div>
<p>cGMP, the common product of the guanylyl cyclase pathways, acts as a second messenger through phosphorylation of intracellular enzymes. [[K3 s. 31–32]]</p>
<ul><li><b>Tyrosine kinase-linked receptors.</b> Insulin, epidermal growth factor and platelet-derived growth factor stimulate these receptors and produce various physiological responses. [[K3 s. 32]]</li>
<li><b>Insulin receptor.</b> It contains two α subunits and two membrane-spanning β subunits. [[K3 s. 32]] When the ligand binds to the α subunits, tyrosine residues in the intracellular domains of the β subunits are phosphorylated and their kinase domains become active. [[K3 s. 32]]</li>
<li><b>Target proteins.</b> Phosphorylation of other proteins by the kinase affects metabolism, insertion of glucose transporters into the membrane and gene transcription. [[K3 s. 32]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a03a-gen">
<h2>From hormone binding to protein production</h2>
<p>Steroids and thyroid hormones regulate gene expression through intracellular receptors, and because they change protein production indirectly, their effects develop slowly. [[K3 s. 32]]</p>
<div class="viz"><div class="viz-head"><h3>Steps of transcription</h3></div><template data-aciklama="Resting">The cytoplasmic steroid receptor is a transcription factor that stays inactive while bound to an inhibitory protein. [[K3 s. 32]]</template>
<template data-aciklama="Binding">Binding of the appropriate hormone changes the shape of the receptor and allows it to translocate. [[K3 s. 32]]</template>
<template data-aciklama="Transcription">The active receptor binds to specific DNA promoter sequences, altering mRNA production and then cellular protein production. [[K3 s. 32]]</template>
<div data-viz="a03a_gen"></div><p class="viz-cap"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 32]]</p></div>
<aside class="note plain"><b>Atlas note.</b> The book says the active steroid receptor moves into the nucleolus. The correct statement is that it moves into the nucleus.</aside>
<dl class="a03a-karsilastirma">
<dt>Glucocorticoid receptor (GR)</dt><dd>GR is present in many cells. [[K3 s. 32]] During stress, corticosteroids direct protein production in the liver towards acute phase proteins. [[K3 s. 32]]</dd>
<dt>Mineralocorticoid receptor (MR)</dt><dd>The book restricts MR to epithelia such as the renal collecting tubule and colon, and the same cells also express GR. [[K3 s. 32]] 11β-hydroxysteroid dehydrogenase, which provides local selectivity, converts cortisol to cortisone, and cortisone is inactive at GR. [[K3 s. 32]]</dd>
<dt>Target of pioglitazone</dt><dd>This antidiabetic drug is an agonist of the peroxisome proliferator-activated nuclear receptor. [[K3 s. 32]] The receptor regulates transcription of genes encoding proteins associated with increased insulin sensitivity in adipose tissue. [[K3 s. 32]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="a03a-p1"><h2>Part I · MTF</h2>
<p>Judge each statement separately as true or false.</p>
<div class="viz"><div data-viz="mtf" data-q="far03a-1"></div></div><div class="viz"><div data-viz="mtf" data-q="far03a-2"></div></div><div class="viz"><div data-viz="mtf" data-q="far03a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a03a-p2"><h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>Compare the action of acetylcholine at the neuromuscular junction with the signal transduction of a β-adrenergic agonist and of a steroid hormone. What is the step that starts the response in each?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li><b>Separate the targets.</b> The nicotinic receptor forms a channel, the β-adrenoceptor couples to a G protein, and the steroid receptor regulates transcription inside the cell. [[K3 s. 27–32]]</li>
<li><b>Show the current.</b> Two acetylcholine molecules bind to the two α subunits, the Na⁺ current rises and the membrane depolarises. [[K3 s. 27]]</li>
<li><b>Follow the signal.</b> The active GPCR facilitates exchange of GDP for GTP on the G protein. [[K3 s. 29–30]] Gs stimulates adenylyl cyclase, and cAMP releases the catalytic subunit of protein kinase A. [[K3 s. 31]]</li>
<li><b>Explain the amplification.</b> One receptor can activate more than one G protein, and each of these can activate various messengers. [[K3 s. 29]]</li>
<li><b>Justify the slow response.</b> The steroid-activated receptor regulates mRNA production through the DNA promoter, and the change in protein production takes time. [[K3 s. 32]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw three pathways side by side: the nicotinic channel and Na⁺ current, the Gs–adenylyl cyclase–cAMP chain, and the route from the steroid receptor to the promoter and mRNA. [[K3 s. 27–32]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> How is the G protein inactivated? [[K3 s. 29–30]] At which steps do milrinone and a β-agonist act? [[K3 s. 31]] Which insulin receptor subunit undergoes phosphorylation at tyrosine residues? [[K3 s. 32]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a03a-ozet"><h2>Summary</h2><ul class="ozet">
<li>ACE inhibition slows two conversions: angiotensin II falls while bradykinin may accumulate. [[K3 s. 26]]</li>
<li>At the nicotinic receptor, Na⁺ current is linked to depolarisation, and at the GABA<sub>A</sub> receptor, Cl⁻ conductance is linked to hyperpolarisation. [[K3 s. 27]]</li>
<li>The α subunit of the G protein interacts with the effector when it binds GTP and returns to the inactive complex when it hydrolyses GTP. [[K3 s. 29–30]]</li>
<li>Gs and Gi have opposite effects on adenylyl cyclase, and Gq stimulates phospholipase C. [[K3 s. 31]]</li>
<li>Atrial natriuretic peptide and nitric oxide raise cGMP through guanylyl cyclases at different sites. [[K3 s. 31–32]]</li>
<li>Insulin signalling begins with tyrosine phosphorylation, whereas the steroid receptor works as a transcription factor. [[K3 s. 32]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="03a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/02c">← 02c · Elimination, disease and the extremes of life</a><a href="#/dersler/farmakoloji/03b">Next: 03b · Drug–receptor interaction: agonism, antagonism, tolerance →</a></nav>
</section>`
};
