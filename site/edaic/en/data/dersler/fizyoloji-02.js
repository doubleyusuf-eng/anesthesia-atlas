/* ---------- Bölüm 2 · Hücrenin bileşenleri ve işlevi (K1 s. 6–8) ----------
   Metin, sorular ve animasyonlar bu atlas için yazılmıştır; kitaptan metin ya da şekil kopyalanmaz.
   Kitapta olmayan kısa açıklamalar ve kitaptaki düzeltmeler "Atlas notu" olarak işaretlidir. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz02-1'] = {
  no: 1, kok: 'Regarding the cell nucleus:', kagit: 'Paper A · physiology, Chapter 2', kaynak: '[[K1 s. 7]]',
  onermeler: [
    { t: 'Mature erythrocytes contain no nucleus.', d: true, n: 'True. Almost all body cells have a single nucleus; mature erythrocytes are the anucleate exception to this rule. [[K1 s. 7]]' },
    { t: 'Skeletal muscle cells are mononucleate.', d: false, n: 'False. Skeletal muscle cells are multinucleate. The giant cells formed by fused macrophages are also multinucleate. [[K1 s. 7]]' },
    { t: 'The nuclear envelope is a single-layered membrane.', d: false, n: 'False. The nuclear envelope is a double membrane; the nuclear pores in it allow controlled passage of selected molecules. [[K1 s. 7]]' },
    { t: 'Nucleoli are more abundant in cells that synthesise large amounts of protein.', d: true, n: 'True. The nucleolus is the densely staining area of the nucleus where RNA is synthesised; nucleoli are more numerous in cells that synthesise large amounts of protein. [[K1 s. 7]] Atlas note: in these cells the nucleolus is especially large and prominent.' },
    { t: 'In the nucleus, mRNA is synthesised by transcription of DNA.', d: true, n: 'True. The nucleus is where mRNA is synthesised by transcription of DNA; the cell\'s activities are directed in this way. [[K1 s. 7]] Atlas note: the mRNA for the few proteins encoded by mtDNA is synthesised in the mitochondrion.' },
  ],
};
VERI.sorular['fiz02-2'] = {
  no: 2, kok: 'Regarding the mitochondrion:', kagit: 'Paper A · physiology, Chapter 2', kaynak: '[[K1 s. 7]]',
  onermeler: [
    { t: 'The citric acid cycle takes place in the intermembrane space.', d: false, n: 'False. The citric acid cycle runs in the matrix, enclosed by the inner membrane; the book also lists fatty acid metabolism and the urea cycle among the matrix processes. The intermembrane space is the compartment into which the ETC pumps H⁺. [[K1 s. 7]]' },
    { t: 'Mature erythrocytes contain mitochondria.', d: false, n: 'False. Mitochondria are present in almost all cells; the exception given by the book is the mature erythrocyte, which obtains its ATP from glycolysis alone. [[K1 s. 7]]' },
    { t: 'The electron transport chain is located in the inner mitochondrial membrane.', d: true, n: 'True. Proteins bound to the inner membrane take part in redox reactions, and ATP is ultimately synthesised. [[K1 s. 7]]' },
    { t: 'Molecules smaller than 5 kDa, such as pyruvate, diffuse freely through porins in the outer mitochondrial membrane.', d: true, n: 'True. Porins are transmembrane proteins with a central pore; they allow free passage of dissolved substances smaller than 5 kDa, such as pyruvate, amino acids and short-chain fatty acids. [[K1 s. 7]]' },
    { t: 'Long-chain fatty acids can enter the mitochondrion without the carnitine shuttle.', d: false, n: 'False. Long-chain fatty acids cannot diffuse freely through porins; they need the carnitine shuttle to enter the mitochondrion. [[K1 s. 7]] According to the figure in Chapter 77, the main barrier the shuttle crosses is the inner membrane. [[K1 s. 379]]' },
  ],
};
VERI.sorular['fiz02-3'] = {
  no: 3, kok: 'Regarding the endoplasmic reticulum (ER), Golgi apparatus and lysosomes:', kagit: 'Paper A · physiology, Chapter 2', kaynak: '[[K1 s. 8]]',
  onermeler: [
    { t: 'Sarcoplasmic reticulum is the name given to rough ER in muscle cells.', d: false, n: 'False. In muscle cells it is smooth ER that is called the sarcoplasmic reticulum; it is the intracellular Ca²⁺ store that releases Ca²⁺ after membrane depolarisation. [[K1 s. 8]]' },
    { t: 'The granular appearance of rough ER is due to ribosomes.', d: true, n: 'True. Its granular (rough) appearance comes from the ribosomes, where amino acids are joined in sequence to build the new protein. [[K1 s. 8]]' },
    { t: 'Smooth ER is particularly abundant in adrenal cortical cells.', d: true, n: 'True. Smooth ER is the site of steroid and lipid synthesis; it is especially abundant in cells that produce steroid hormones, such as those of the adrenal cortex. [[K1 s. 8]]' },
    { t: 'Addition of a phosphate group to a protein in the Golgi apparatus is called glycosylation.', d: false, n: 'False. Addition of a phosphate group is phosphorylation; glycosylation is the addition of a carbohydrate group. [[K1 s. 8]]' },
    { t: 'Lysosomes are particularly common in macrophages and neutrophils.', d: true, n: 'True. Lysosomes are particularly common in phagocytic cells (macrophages and neutrophils); with digestive enzymes, acid and free radicals they destroy phagocytosed microorganisms. [[K1 s. 8]]' },
  ],
};

const D02_NAV = [['d02-plan', 'Basic plan'], ['d02-zar', 'Cell membrane'], ['d02-cekirdek', 'Nucleus'], ['d02-mito', 'Mitochondrion'], ['d02-er', 'ER and Golgi'], ['d02-lizozom', 'Lysosomes'], ['d02-tip', 'Cell types'], ['d02-p1', 'Part I'], ['d02-p2', 'Part II'], ['d02-ozet', 'Summary']];

SAYFALAR['dersler/fizyoloji/02'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 1 · Fundamentals · Chapter 2', baslik: 'Cell components and function',
  lede: 'Cells specialise for different jobs but share a common plan: a membrane, a nucleus and cytoplasm full of organelles. This chapter describes that plan and what each organelle does. [[K1 s. 6–8]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D02_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d02-plan">
  <h2>The basic plan of the cell: membrane, nucleus, cytoplasm</h2>
  <p class="intro">Although cells specialise for different jobs, they all share the same three-part plan: the cell surface membrane, the nucleus and the cytoplasm. [[K1 s. 6–7]]</p>
  <div class="viz"><div data-viz="f02_hucre"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>The <b>membrane</b> separates the cell interior from the extracellular fluid (ECF); the <b>nucleus</b> carries the genetic material. The <b>cytoplasm</b> is the part of the cell interior outside the nucleus: the gel-like <b>cytosol</b>, the <b>cytoskeleton</b> (the protein framework that gives the cell shape and support) and the <b>organelles</b>. [[K1 s. 6–7]]</p>
    <p>An <b>organelle</b> ("little organ") is a permanent, specialised functional unit of the cell, usually enclosed by its own phospholipid bilayer membrane; the organelle's place in the cell is like the organ's place in the body. Most cells contain mitochondria, endoplasmic reticulum, a Golgi apparatus and lysosomes. [[K1 s. 7–8]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In the book's Figure 2.1, the label "Lysozyme" next to the secretory vesicles should read <b>lysosome</b>; lysozyme is not an organelle but an enzyme that breaks down the bacterial cell wall. Likewise "Christae" in the same figure should be read as cristae. [[K1 s. 6]]</div>
</section>

<section class="wrap blk ders-sec" id="d02-zar">
  <h2>The cell membrane: a selective barrier</h2>
  <p class="intro">The cell membrane is a selective barrier that stops hydrophilic substances and lets small, lipophilic molecules through. [[K1 s. 6]]</p>
  <div class="viz"><div data-viz="f02_zar"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>The membrane is a phospholipid bilayer in which glycoproteins are embedded like icebergs in the sea. The charged phosphate heads are hydrophilic and form a stable lipid–water interface on both faces; the lipid tails in the middle form a hydrophobic barrier to hydrophilic substances. [[K1 s. 6]]</p>
    <p>The membrane's most important job is to mediate and regulate the passage of substances between the ECF and the intracellular fluid (ICF). Small, gaseous and lipophilic substances cross the lipid layer unregulated; large molecules or charged particles mostly need glycoproteins that act as channels or carriers (Chapter 4). [[K1 s. 6]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d02-cekirdek">
  <h2>The nucleus: the control centre of the cell</h2>
  <p class="intro">The nucleus carries most of the cell's DNA and directs the work of the organelles through gene, and therefore protein, expression. [[K1 s. 7]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Structure of the nucleus and number of nuclei per cell</h3></div>
    <div data-viz="f02_cekirdek"></div>
    <p class="viz-cap" aria-live="polite">Select a structure. The bottom row shows cells with one nucleus, none, or many. [[K1 s. 7]]</p>
    <p class="viz-foot">Schematic drawing; sizes are not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>The nucleus is usually a spherical structure in the middle of the cytoplasm. The double-layered <b>nuclear envelope</b> separates it from the cytoplasm; the <b>nuclear pores</b> in the envelope, as at the cell surface membrane, allow controlled passage of selected molecules into the nucleoplasm. The <b>nucleoplasm</b> is the gel surrounding the DNA (the nuclear counterpart of the cytoplasm). The <b>nucleolus</b> is the densely staining area where RNA is synthesised; nucleoli are more numerous in cells that synthesise large amounts of protein. [[K1 s. 7]]</p>
    <p>DNA carries the individual's "genetic code", that is, the blueprint for all body proteins; mRNA is synthesised in the nucleus by transcription of DNA (Chapter 3). Almost all body cells have a single nucleus; the exceptions are the anucleate mature erythrocyte, the multinucleate skeletal muscle cell and the giant cells formed by fused macrophages. [[K1 s. 6–7]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d02-mito">
  <h2>The mitochondrion: two membranes, two compartments</h2>
  <p class="intro">The mitochondrion is the "powerhouse of the cell", producing ATP by aerobic metabolism; unusually, it has two membranes and, between and within them, two compartments with different jobs. [[K1 s. 7]]</p>
  <div class="viz"><div data-viz="f02_mito"></div></div>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Component</th><th>What happens?</th></tr></thead>
    <tbody>
      <tr><th>Outer membrane</th><td>Phospholipid bilayer; substances smaller than 5 kDa (pyruvate, amino acids, short-chain fatty acids) diffuse freely through porins, transmembrane proteins with a pore. Long-chain fatty acids need the carnitine shuttle (Chapter 77). [[K1 s. 7]]</td></tr>
      <tr><th>Intermembrane space</th><td>Protein complexes of the electron transport chain (ETC) pump H⁺ into it; the resulting electrochemical gradient is used for ATP synthesis. [[K1 s. 7]]</td></tr>
      <tr><th>Inner membrane</th><td>Site of the ETC: membrane-bound proteins take part in redox reactions, and the result is ATP synthesis. [[K1 s. 7]]</td></tr>
      <tr><th>Matrix</th><td>The area enclosed by the inner membrane contains many enzymes and is the site of the citric acid cycle, fatty acid metabolism and the urea cycle. [[K1 s. 7]]</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:14px">
    <p>Mitochondria are ellipsoid; they are larger and more numerous in metabolically very active cells such as red skeletal muscle fibres fibres. Since every cell needs ATP, they are found in almost every cell; the exception is the mature erythrocyte, which obtains its ATP from glycolysis alone. [[K1 s. 7]]</p>
    <p>The mitochondrion has a small amount of its own DNA, which suggests that it may once have been an independent microorganism before joining larger cells in evolution. The cytoplasm, and hence the mitochondria, come only from the mother; this is why mitochondrial diseases are inherited maternally. [[K1 s. 7–8]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The main barrier crossed by the carnitine shuttle is the inner membrane (figure in Chapter 77 [[K1 s. 379]]). The fatty acid process in the matrix is β-oxidation (synthesis takes place in the cytosol); of the urea cycle, only the first two steps occur in the matrix and the rest in the cytosol.</div>
</section>

<section class="wrap blk ders-sec" id="d02-er">
  <h2>Endoplasmic reticulum and Golgi: the production and distribution line</h2>
  <p class="intro">The endoplasmic reticulum (ER) makes proteins and lipids; the Golgi apparatus modifies, packages and dispatches the proteins. [[K1 s. 8]]</p>
  <div class="viz"><div data-viz="f02_salgi"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>The ER is an extensive network of vesicles and tubules covering much of the cytosol (hence its name); it has two interconnected types. [[K1 s. 8]]</p>
  </div>
  <div class="cols" style="margin:12px 0 14px">
    <div class="card clin"><span class="tag clin">Protein</span><h3>Rough (granular) ER</h3><p>The site of protein synthesis. Its granular appearance comes from the ribosomes, where amino acids are joined in sequence; synthesis ends when the protein folds into its three-dimensional structure. Prominent in endocrine cells and in antibody-producing plasma cells. [[K1 s. 8]]</p></div>
    <div class="card"><span class="tag ok">Steroid · lipid · Ca²⁺</span><h3>Smooth ER</h3><p>Smooth in appearance because it has no ribosomes; it is the site of steroid and lipid synthesis and is abundant in steroid hormone-producing cells such as those of the adrenal cortex. In muscle it is called the <b>sarcoplasmic reticulum</b>: the intracellular Ca²⁺ store that releases Ca²⁺ when the cell membrane is depolarised. [[K1 s. 8]]</p></div>
  </div>
  <div class="blk-body">
    <p>The <b>Golgi apparatus</b> is a stack of tubules beside the ER and works like the cell's "post office": it adds carbohydrate (<b>glycosylation</b>) or phosphate (<b>phosphorylation</b>) to the protein arriving from the ER, sorts the protein by destination and packages it into labelled vesicles. The vesicles go to other parts of the cell or to the cell membrane, where releasing their contents outside is called <b>exocytosis</b>. [[K1 s. 8]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d02-lizozom">
  <h2>Lysosomes: the cell's digestion and clean-up unit</h2>
  <p class="intro">Lysosomes are the cell's demolition units, filled with digestive enzymes, acid and free radical species. [[K1 s. 8]]</p>
  <div class="viz">
    <div class="viz-head"><h3>A lysosome and its three jobs</h3></div>
    <div data-viz="f02_lizozom"></div>
    <p class="viz-cap" aria-live="polite">Select a function to see what the lysosome breaks down and how. [[K1 s. 8]]</p>
    <p class="viz-foot">Schematic drawing.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Lysosomes are found in all cells but are especially numerous in phagocytic cells, that is, macrophages and neutrophils. They have three jobs: cell maintenance (breaking down old, damaged or no longer needed proteins), programmed cell death (apoptosis) and destroying phagocytosed microorganisms. [[K1 s. 8]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The mature erythrocyte has no membrane-bound organelles at all, lysosomes included. The vesicle containing a phagocytosed microorganism (phagosome) fuses with a lysosome to form a phagolysosome; digestion takes place there.</div>
</section>

<section class="wrap blk ders-sec" id="d02-tip">
  <h2>Structure follows function: organelles in different cell types</h2>
  <p class="intro">Whichever job a cell does most, the organelle for that job becomes prominent; choose the cells the book gives as examples and compare them. [[K1 s. 7–8]]</p>
  <div class="viz"><div data-viz="f02_tip"></div></div>
</section>

<section class="wrap blk ders-sec" id="d02-p1">
  <h2>In Part I</h2>
  <p class="intro">The topics from this chapter that suit MTF are details of the "where does it happen?" and "in which cell?" kind: which process runs in which compartment of the mitochondrion, which organelle is prominent in which cell, which cells are anucleate or multinucleate, what the Golgi does to a protein. The questions below were written for this atlas; the explanation of each statement is tied to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz02-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz02-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz02-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d02-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Draw a typical cell and describe its components. How does the structure of the mitochondrion support its function?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Common plan.</b> Cells specialise but share a plan: the cell surface membrane, the nucleus and the cytoplasm (cytosol, cytoskeleton, organelles). [[K1 s. 6–7]]</li>
    <li><b>Cell membrane.</b> A phospholipid bilayer with embedded glycoproteins; hydrophilic heads facing outwards, hydrophobic tails inwards. Small, gaseous and lipophilic substances cross unregulated; large or charged ones mostly need channels or carriers. [[K1 s. 6]] [[K1 s. 13]]</li>
    <li><b>Nucleus.</b> Double envelope and pores, nucleoplasm, nucleolus; mRNA is synthesised here by transcription. The one-nucleus rule and its exceptions: erythrocyte, skeletal muscle, giant cell. [[K1 s. 7]]</li>
    <li><b>Draw the mitochondrion.</b> Outer membrane (porins, molecules smaller than 5 kDa; carnitine shuttle for long-chain fatty acids), intermembrane space (H⁺ accumulates), inner membrane (ETC, redox), matrix (citric acid cycle, fatty acid metabolism, urea cycle). [[K1 s. 7]]</li>
    <li><b>Structure–function link.</b> The ETC in the inner membrane pumps H⁺ into the intermembrane space, and the electrochemical gradient so created drives ATP synthesis; in metabolically active cells mitochondria are large and numerous. Mitochondrial DNA is maternal; the mature erythrocyte has no mitochondria and makes ATP by glycolysis alone. [[K1 s. 7–8]]</li>
    <li><b>Other organelles.</b> Rough ER makes protein, smooth ER makes steroids and lipids (in muscle, the sarcoplasmic reticulum, a Ca²⁺ store); the Golgi modifies proteins by glycosylation and phosphorylation and packages them for exocytosis. Lysosomes contribute to cell maintenance and apoptosis and destroy phagocytosed microorganisms. [[K1 s. 8]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Two drawings are enough here: a cell with its membrane, nucleus and main organelles; and beside it a mitochondrion in section with its four components labelled.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Which substances cross the cell membrane freely, and which need a protein? How does the erythrocyte produce ATP? How are mitochondrial diseases inherited? What does the Golgi apparatus do to a protein? What is the sarcoplasmic reticulum? All the answers are above. [[K1 s. 6–8]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d02-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Every cell has three main parts: the cell surface membrane, the nucleus and the cytoplasm (cytosol, cytoskeleton, organelles). [[K1 s. 6–7]]</li>
    <li>The membrane is a phospholipid bilayer with glycoproteins: small, gaseous and lipophilic substances cross unregulated; large or charged ones mostly need a channel or carrier glycoprotein. [[K1 s. 6]]</li>
    <li>Nucleus: double envelope and pores, nucleoplasm, nucleolus; mRNA is synthesised here. The erythrocyte is anucleate; skeletal muscle fibres and giant cells formed by fused macrophages are multinucleate. [[K1 s. 7]]</li>
    <li>Mitochondrion: outer membrane (porins, molecules smaller than 5 kDa), intermembrane space (H⁺ accumulates), inner membrane (ETC), matrix (citric acid cycle, fatty acid metabolism, urea cycle). [[K1 s. 7]]</li>
    <li>The mitochondrion has its own DNA and is inherited from the mother; the mature erythrocyte has no mitochondria and makes ATP by glycolysis alone. [[K1 s. 7–8]]</li>
    <li>Rough ER makes protein (plasma and endocrine cells), smooth ER makes steroids and lipids (adrenal cortex); in muscle, smooth ER is the sarcoplasmic reticulum. [[K1 s. 8]]</li>
    <li>Golgi: glycosylation, phosphorylation, sorting, labelled vesicles and exocytosis. Lysosome: cell maintenance, apoptosis and destruction of phagocytosed microorganisms; numerous in phagocytes. [[K1 s. 8]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="2"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/01">← Chapter 1 · General organisation of the body</a>
    <a href="#/dersler/fizyoloji/03">Next: Chapter 3 · Genetics →</a>
  </nav>
</section>`,
};
