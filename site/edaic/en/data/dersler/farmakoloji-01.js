VERI.sorular = VERI.sorular || {};
VERI.sorular['far01-1'] = {
  no: 1, kok: 'Membrane structure and ion channels', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 1–3]]',
  onermeler: [
    { t: 'The hydrophilic heads of phospholipids meet in the middle of the bilayer.', d: false, n: 'The lipophilic chains meet in the middle and the heads face the two surfaces. [[K3 s. 1]]' },
    { t: 'Tight junctions limit the lateral movement of glycoproteins within the membrane.', d: true, n: 'This limit may help specialised transporters stay on the surface where they work. [[K3 s. 2]]' },
    { t: 'The channel of the acetylcholine receptor is specific for Na⁺.', d: false, n: 'The channel is selective for small cations and allows those other than Na⁺ to pass as well. [[K3 s. 2]]' },
    { t: 'At the mature neuromuscular junction, the ε subunit replaces the fetal γ subunit.', d: true, n: 'This change in the receptor occurs as the junction matures after birth. [[K3 s. 3]]' },
    { t: 'Local anaesthetics bind to the outer surface of the fast Na⁺ channel.', d: false, n: 'By binding to the inner surface, they prevent the conformational change needed for the channel to open. [[K3 s. 3]]' },
  ],
};
VERI.sorular['far01-2'] = {
  no: 2, kok: 'Carriers, active transport and pinocytosis', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 3–5]]',
  onermeler: [
    { t: 'SLC family 2 transporters mediate the facilitated diffusion of glucose.', d: true, n: 'These carriers speed up the passage of polar glucose down its gradient. [[K3 s. 3]]' },
    { t: 'Na⁺/K⁺ ATPase is an example of a symport.', d: false, n: 'Because the ions are transported in opposite directions, this pump is an example of an antiport. [[K3 s. 4]]' },
    { t: 'In the Na⁺/amino acid symport, Na⁺ moves down its own gradient.', d: true, n: 'When Na⁺ binds to the carrier and moves down its gradient, the amino acid also crosses the membrane. [[K3 s. 4]]' },
    { t: 'Verapamil increases the bioavailability of dabigatran.', d: true, n: 'Verapamil inhibits P-glycoprotein, and the risk of bleeding rises with dabigatran, a substrate of this transporter. [[K3 s. 4]]' },
    { t: 'A molecule taken up by pinocytosis must be released from the vacuole into the cell.', d: false, n: 'The molecule may also stay in the vacuole until it is released on the opposite side by the reverse process. [[K3 s. 5]]' },
  ],
};
VERI.sorular['far01-3'] = {
  no: 3, kok: 'Diffusion and free drug', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 5–8]]',
  onermeler: [
    { t: 'When pH is below the pKa, the uncharged form of a weak base predominates.', d: false, n: 'Under this condition, the protonated, positively charged form of the weak base predominates. [[K3 s. 6]]' },
    { t: 'A larger difference in free drug concentration between plasma and the site of action speeds up the onset of effect.', d: true, n: 'According to Fick\'s law, passage across the membrane becomes faster as the gradient increases. [[K3 s. 5]]' },
    { t: 'At physiological pH, the uncharged fraction of alfentanil is larger than that of fentanyl.', d: true, n: 'Both are weak bases, and the pKa of alfentanil is lower. [[K3 s. 7]]' },
    { t: 'Reduced protein binding can raise the free phenytoin concentration into the toxic range.', d: true, n: 'When the metabolism of highly bound phenytoin is close to saturation, it may be unable to keep up with the rise in free drug. [[K3 s. 7]]' },
    { t: 'In severe hypoalbuminaemia, the pharmacological effect of the same dose may increase markedly.', d: true, n: 'The unbound fraction of the drug rises, and the magnitude of the effect may be hard to predict. [[K3 s. 8]]' },
  ],
};

const A01_NAV = [
  ['zar', 'Membrane structure'], ['kanal', 'Ion channels'], ['tasima', 'Transport pathways'],
  ['hiz', 'Diffusion rate'], ['ph', 'pH and pKa'], ['lipit', 'Lipid solubility'],
  ['protein', 'Protein binding'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/01'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 1', baslik: 'Passage of drugs across the cell membrane',
  lede: 'Many drugs cross one or several cell membranes on their way to the site of action. [[K3 s. 1]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A01_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a01-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a01-zar">
<h2>Which part of the membrane is crossed?</h2>
<p class="intro">The two faces of the phospholipid bilayer, about 10 nm thick, are hydrophilic and its middle is hydrophobic. [[K3 s. 1]]</p>
<div class="viz"><div class="viz-head"><h3>Read the bilayer from outside to inside</h3></div><div data-viz="a01_zar"></div><p class="viz-cap"></p><p class="viz-foot">Schematic/qualitative, not drawn to scale. [[K3 s. 1]]</p></div>
<p>Glycoproteins may span the whole membrane or attach to the inner or outer leaflet. [[K3 s. 1]] The membrane may contain carriers, enzymes, G proteins, G protein-coupled receptors, and ligand-gated or voltage-gated ion channels. [[K3 s. 1]]</p>
<p>Because phosphoglycerides and glycoproteins can move about, the membrane is a "fluid mosaic". [[K3 s. 1]] G proteins may act as intermediaries in signal transduction. [[K3 s. 1]] The postsynaptic receptors lined up opposite the motor nerve terminal are an example of limited mobility. [[K3 s. 1]]</p>
<ul class="ozet">
<li><b>Capillary fenestrations.</b> The two membranes of an endothelial cell fuse without cytosol in between, and fluid in particular can pass rapidly through the cell. [[K3 s. 1]]</li>
<li><b>Glomerular slits.</b> The gaps between neighbouring endothelial cells allow larger molecules to pass during filtration. [[K3 s. 1–2]]</li>
<li><b>Tight junction.</b> In cerebral vessels, these junctions between endothelial cells form the blood–brain barrier. [[K3 s. 2]] Junctions also found in the intestinal mucosa and renal tubules limit the passage of polar molecules and the lateral movement of glycoproteins. [[K3 s. 2]] In this way they may help carriers stay on the luminal face in the gut. [[K3 s. 2]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="a01-kanal">
<h2>Passive diffusion and ion channels</h2>
<p class="intro">The most common route of passage is passive diffusion: molecules move from high to low concentration without expending energy. [[K3 s. 2]]</p>
<div class="viz"><div class="viz-head"><h3>How does the channel open when acetylcholine binds?</h3></div><div data-viz="a01_ach"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 2–3]]</p></div>
<p>Many drugs are weak acids or bases. [[K3 s. 2]] The uncharged form dissolves in the lipid layer and crosses easily, so pH and the pKa of the drug affect the rate of passage. [[K3 s. 2]]</p>
<p>When selective channels open, ions flow rapidly for a few milliseconds down large concentration and electrical gradients. [[K3 s. 2]] This property makes ligand-gated or voltage-gated channels suitable for propagating the action potential in nerve and muscle. [[K3 s. 2]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Receptor</th><th>Structure and selectivity</th></tr></thead><tbody>
<tr><th>Acetylcholine (ACh)</th><td>Five subunits surround the central channel, and the two α subunits are identical. [[K3 s. 2]] Small cations, including Na⁺, pass through the open channel at about 10⁷ s⁻¹. [[K3 s. 2]] If the flow reaches threshold, depolarisation ensures impulse conduction. [[K3 s. 2]] As the junction matures after birth, the fetal γ subunit gives way to the ε subunit. [[K3 s. 3]]</td></tr>
<tr><th>GABA<sub>A</sub></th><td>This ligand-gated pentamer passes anions, particularly Cl⁻. [[K3 s. 2]]</td></tr>
<tr><th>NMDA</th><td>The N-methyl-D-aspartate receptor belongs to a different channel family and prefers Ca²⁺ as the cation mediating membrane depolarisation. [[K3 s. 2]] The book describes the structure as a "dimer". [[K3 s. 2]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Atlas note.</b> The book calls the NMDA receptor a dimer. The functional receptor is a heterotetramer made up of two heterodimers.</div>
<p>Endogenous compounds and drugs can change channel permeability. [[K3 s. 3]]</p>
<ul class="ozet"><li><b>Local anaesthetic:</b> Binds to the inner face of the fast Na⁺ channel and prevents the conformational change needed for activation. [[K3 s. 3]]</li>
<li><b>Non-depolarising muscle relaxant:</b> Competes with ACh at the binding site and prevents receptor activation. [[K3 s. 3]]</li></ul></section>

<section class="wrap blk ders-sec" id="a01-tasima">
<h2>Carrier, pump or vacuole</h2>
<p class="intro">For carrier-mediated passage, look at the direction first: facilitated diffusion follows the gradient, whereas active transport uses energy to move the substance against its gradient. [[K3 s. 3]]</p>
<div class="viz"><div class="viz-head"><h3>What provides the energy for amino acid transport?</h3></div><div data-viz="a01_pompa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 3–4]]</p></div>
<ul class="ozet"><li><b>Facilitated diffusion.</b> The molecule binds to a carrier in the membrane, and the complex moves down the gradient, speeding up passage. [[K3 s. 3]] For example, the solute carrier (SLC) family 2 speeds up the absorption of polar glucose, which would otherwise be slow. [[K3 s. 3]]</li>
<li><b>Synaptic transporters.</b> Within SLC family 6, the book pairs dopamine with SLC6A3, serotonin with SLC6A4 and noradrenaline with SLC6A5. [[K3 s. 3]] Among the antidepressants that target these transporters, selective serotonin reuptake inhibitors (SSRIs) inhibit SLC6A4. [[K3 s. 3]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book gives the noradrenaline transporter as SLC6A5. In current nomenclature, the noradrenaline transporter (NET) is SLC6A2, whereas the glycine transporter GlyT2 is SLC6A5.</div>
<p>Active transport is widespread in the intestinal mucosa, liver, renal tubules and the blood–brain barrier. [[K3 s. 4]]</p>
<ul class="ozet"><li><b>Primary active transport.</b> Na⁺/K⁺ ATPase directly couples hydrolysis of the high-energy phosphate bond of ATP to the transport of both ion species against their respective gradients. [[K3 s. 4]] Because the ions move in opposite directions, this is an antiport. [[K3 s. 4]]</li>
<li><b>Secondary active transport.</b> On the luminal face of the small intestinal mucosa and the proximal renal tubule, an amino acid crosses when Na⁺ binds to the carrier and moves down its gradient. [[K3 s. 4]] The two go in the same direction (symport), and the energy comes indirectly from the Na⁺ gradient maintained by the pump. [[K3 s. 3–4]]</li>
<li><b>Pinocytosis.</b> The membrane invaginates around a molecule that is usually too large to cross easily by other routes, forming a vacuole. [[K3 s. 5]] The molecule may be released into the cell or carried in the vacuole to the opposite face and released there by the reverse process. [[K3 s. 5]]</li></ul>
<h3>P-glycoprotein and dabigatran</h3>
<p>Among the primary active transporters, the ABC (ATP-binding cassette) family carries essential nutrients in and toxins out. [[K3 s. 4]] The multidrug resistance transporter P-glycoprotein (PGP), from this family, is found in the intestinal mucosa and the blood–brain barrier. [[K3 s. 4]] Many cytotoxic, antimicrobial and other drugs that are its substrates cannot cross the blood–brain barrier. [[K3 s. 4]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Co-administered drug</th><th>Effect on the anticoagulant dabigatran, a PGP substrate</th></tr></thead><tbody>
<tr><th>Amiodarone, verapamil</th><td>PGP inhibition increases bioavailability and the risk of bleeding. [[K3 s. 4]]</td></tr>
<tr><th>Rifampicin</th><td>PGP induction reduces bioavailability, and anticoagulation is inadequate. [[K3 s. 4]]</td></tr></tbody></table></div>
<p>PGP inhibitors and inducers usually affect CYP3A4 in the same direction too, and they interact strongly with drugs that are substrates of both. [[K3 s. 5]]</p></section>

<section class="wrap blk ders-sec" id="a01-hiz">
<h2>Diffusion rate: size and gradient</h2>
<p class="intro">Small molecules cross more easily, and passage becomes faster as the difference in free drug concentration between the two sides grows. [[K3 s. 5]]</p>
<div class="viz"><div class="viz-head"><h3>How does the flow change as the gradient grows?</h3></div><div data-viz="a01_gradyan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative; the dots are not concentration measurements. [[K3 s. 5]]</p></div>
<ul class="ozet"><li><b>Graham's law.</b> The rate of passive diffusion is inversely proportional to the square root of molecular size. [[K3 s. 5]] The relatively small molecular weight of anaesthetics allows them to cross the lipid membrane rapidly and exert their effect. [[K3 s. 5]]</li>
<li><b>Fick's law.</b> The rate of passage is directly proportional to the concentration gradient. [[K3 s. 5]] Raising the concentration of unbound drug in plasma speeds up passage and the onset of the pharmacological effect. [[K3 s. 5]]</li>
<li><b>Bowman’s principle.</b> A larger dose of a low-potency non-depolarising muscle relaxant is needed to achieve the same effect. [[K3 s. 5]] This enlarges the gradient between plasma and the site of action, so the effect starts faster. [[K3 s. 5]]</li></ul></section>

<section class="wrap blk ders-sec" id="a01-ph">
<h2>pH and pKa: which form can cross?</h2>
<p class="intro">Only the uncharged fraction can cross the lipid layer, and this fraction is determined by the molecular structure of the drug and the pH of the medium. [[K3 s. 6]]</p>
<div class="viz"><div class="viz-head"><h3>Compare a weak acid and a weak base at the same pH</h3></div><div data-viz="a01_iyon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curves are calculated from the Henderson–Hasselbalch equation. [[K3 s. 6]]</p></div>
<p>The pKa is the pH at which 50% of the molecules are ionised: the charged and uncharged forms are at equal concentration. [[K3 s. 6]] The pKa depends on molecular structure and does not by itself show whether a drug is an acid or a base. [[K3 s. 6]]</p>
<div class="note"><b>Henderson–Hasselbalch equation.</b> pH = pKa + log([proton acceptor]/[proton donor]). [[K3 s. 6]] Expressing the ratio in terms of the proton-accepting and proton-donating forms makes it easier to find ionisation from pH and pKa. [[K3 s. 6]]</div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Molecule</th><th>Equation and clinical example</th></tr></thead><tbody>
<tr><th>Weak acid</th><td>pH = pKa + log([X⁻]/[XH]), and the charged form is X⁻. [[K3 s. 6]] Aspirin (pKa 3.0) is almost entirely charged at physiological pH. [[K3 s. 6]] In the acidic stomach, the uncharged form predominates and absorption is faster. [[K3 s. 6]] Because the surface area of the stomach is limited, more aspirin in total is absorbed in the small intestine. [[K3 s. 6]]</td></tr>
<tr><th>Weak base</th><td>pH = pKa + log([X]/[XH⁺]), and the charged form is XH⁺. [[K3 s. 6]] The tertiary amine nitrogen in the piperidine ring of bupivacaine can accept a proton. [[K3 s. 6]] With a pKa of 8.1, bupivacaine is 83% ionised at physiological pH. [[K3 s. 6]]</td></tr></tbody></table></div></section>

<section class="wrap blk ders-sec" id="a01-lipit">
<h2>Lipid solubility and onset of action</h2>
<p class="intro">Lipid solubility is defined only for the uncharged form, so it is independent of pKa and by itself does not determine how fast the effect starts. [[K3 s. 7]]</p>
<div class="viz"><div class="viz-head"><h3>Why does alfentanil act faster?</h3></div><div data-viz="a01_opioid"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curves are calculated from the pKa values of the two drugs. [[K3 s. 6]] [[K3 s. 7]]</p></div>
<p>Both drugs are weak bases. [[K3 s. 7]] Alfentanil is about one-seventh as lipid-soluble as fentanyl, but its lower potency and smaller volume of distribution enlarge the initial plasma–effect-site gradient. [[K3 s. 7]] Because the pKa of alfentanil is 6.5 and that of fentanyl is 8.4, the fraction of alfentanil able to cross the membrane at physiological pH is larger. [[K3 s. 7]]</p>
<p>Lipid solubility also affects the rate of absorption from the site of administration. [[K3 s. 7]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Administration</th><th>Consequence of solubility</th></tr></thead><tbody>
<tr><th>Transdermal fentanyl</th><td>High lipid solubility allows effective passage through the skin. [[K3 s. 7]]</td></tr>
<tr><th>Intrathecal diamorphine</th><td>It dissolves readily in the lipid tissues of the region and binds to them. [[K3 s. 7]]</td></tr>
<tr><th>Intrathecal morphine</th><td>Being less lipophilic, it stays longer in the cerebrospinal fluid and tends to spread cranially, which increases the risk of respiratory depression. [[K3 s. 7]]</td></tr></tbody></table></div></section>

<section class="wrap blk ders-sec" id="a01-protein">
<h2>Protein binding: when does free drug increase?</h2>
<p class="intro">The part of the drug that can cross the membrane freely from plasma is the unbound drug, and the degree of protein binding varies greatly between drugs. [[K3 s. 7]]</p>
<div class="viz"><div class="viz-head"><h3>Two possible outcomes when binding decreases</h3></div><div data-viz="a01_serbest"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 7]]</p></div>
<p>The degree of binding matters in practice only for drugs that are more than 90% bound: a small change in the bound portion can change the free amount considerably. [[K3 s. 7]]</p>
<ul class="ozet"><li><b>Albumin.</b> It generally binds neutral or acidic drugs (for example barbiturates). [[K3 s. 7]] Two important binding sites are named after warfarin and diazepam. [[K3 s. 7]]</li>
<li><b>Globulins.</b> In particular, α₁-acid glycoprotein binds basic drugs such as morphine. [[K3 s. 7]] Other globulins bind specific ions and molecules, especially metals: iron binds to β₁-globulin and copper to α₂-globulin. [[K3 s. 7]]</li>
<li><b>Binding sites.</b> The number and properties of the many binding sites on albumin and globulins depend on plasma pH. [[K3 s. 7]] Binding is generally readily reversible, and the active, free fractions of drugs competing for the same site may change. [[K3 s. 7]] Binding at another site can change the shape of the protein and indirectly affect the warfarin and diazepam sites. [[K3 s. 7]]</li></ul>
<p>Faster metabolism usually establishes a new equilibrium. [[K3 s. 7]] For a few highly protein-bound drugs, such as phenytoin, this equilibrium cannot be established if metabolism is close to saturation, and free drug concentrations may reach toxic levels. [[K3 s. 7]]</p>
<p>In acute infection and inflammation, the relative proportions of plasma proteins change and albumin falls. [[K3 s. 8]] This fall is not due to protein loss and is independent of any reduction in the synthetic capacity of the liver. [[K3 s. 8]]</p>
<p>In burns or end-stage cirrhosis, severe hypoalbuminaemia may markedly increase the free fraction. [[K3 s. 8]] The same dose may have a much stronger effect, and because the magnitude of the effect is hard to predict, the dose is titrated to clinical effect. [[K3 s. 8]]</p></section>

<section class="wrap blk ders-sec" id="a01-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="far01-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far01-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far01-3"></div></div></section>
<section class="wrap blk ders-sec" id="a01-p2"><h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>What properties determine whether a drug in plasma reaches its site of action by passive diffusion? Explain by comparing alfentanil and fentanyl.</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Determine the fraction that is not protein-bound in plasma. [[K3 s. 7]]</li>
<li>Look for the uncharged form for passage across the lipid layer: pH and pKa together determine ionisation. [[K3 s. 6]]</li>
<li>A small molecule crosses more easily, and passage becomes faster as the free concentration gradient grows. [[K3 s. 5]]</li>
<li>Uncharged fentanyl dissolves better in lipid, but the low potency and small volume of distribution of alfentanil enlarge the initial gradient. [[K3 s. 7]]</li>
<li>Because the pKa of alfentanil is lower, its uncharged fraction at physiological pH is larger and its effect starts faster than that of fentanyl. [[K3 s. 7]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw a bilayer between plasma and the site of action. Separate the bound and free fractions in plasma. Mark the uncharged form of the free drug and draw an arrow from higher to lower concentration. [[K3 s. 2]] [[K3 s. 7]]</div>
<div class="note plain"><b>Likely follow-up questions.</b> How would you distinguish the rate of aspirin absorption in the stomach from the total amount absorbed? [[K3 s. 6]] When phenytoin binding decreases, why might metabolism fail to keep pace with the rise in free drug concentration? [[K3 s. 7]]</div></div></section>
<section class="wrap blk ders-sec" id="a01-ozet"><h2>Summary</h2><ul class="ozet">
<li>Passive diffusion follows the gradient, and when an ion channel opens it passes the ions it is selective for. [[K3 s. 2]]</li>
<li>Facilitated diffusion uses a carrier, whereas active transport takes its energy directly or from an ion gradient. [[K3 s. 3–4]]</li>
<li>Pinocytosis carries a large molecule inside a vacuole. [[K3 s. 5]]</li>
<li>When pH is below the pKa, the uncharged form of a weak acid predominates; when it is above, the uncharged form of a weak base predominates. [[K3 s. 6]]</li>
<li>With alfentanil, a large initial gradient and a high uncharged fraction speed up the onset of effect. [[K3 s. 7]]</li>
<li>In severe hypoalbuminaemia, the effect of the same dose may increase. [[K3 s. 8]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="01"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji">← Contents</a><a href="#/dersler/farmakoloji/02a">Next: 02a · Absorption and routes of administration →</a></nav>
</section>`,
};
