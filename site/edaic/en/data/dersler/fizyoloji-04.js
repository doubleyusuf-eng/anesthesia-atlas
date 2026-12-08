/* Fizyoloji Bölüm 4 · Hücre zarı (K1 s. 13–17) · ders sayfası ve soruları.
   Metinler, sorular ve çizimler bu atlas için yazılmıştır; kitaptan metin ya da şekil kopyalanmaz. Her bilgi [[K1 s. n]] ile İngilizce özgün sayfaya bağlıdır. */
(function () {
  VERI.sorular = VERI.sorular || {};
  VERI.sorular['fiz04-1'] = {
    no: 1, kok: 'Regarding the structure of the cell membrane:', kagit: 'Paper A · physiology, Chapter 4', kaynak: '[[K1 s. 13–14]]',
    onermeler: [
      { t: 'The polar phosphate heads of phospholipids face the inside of the bilayer and the fatty acid tails face outwards.', d: false, n: 'False. It is the other way round: the polar (hydrophilic) heads face the ECF and ICF, while the non-polar (hydrophobic) tails stay inside the bilayer and form the hydrophobic core. [[K1 s. 13]]' },
      { t: 'Phospholipids can move freely within their own half of the bilayer.', d: true, n: 'True. The bilayer is not solid but a two-dimensional fluid. This fluidity also allows cells to change shape; erythrocytes deform to squeeze through the small capillaries of the pulmonary circulation. [[K1 s. 13]]' },
      { t: 'Cholesterol increases the permeability of the bilayer to water.', d: false, n: 'False. Cholesterol strengthens the bilayer and reduces its permeability to water even further. [[K1 s. 14]]' },
      { t: 'The carbohydrate chains of glycoproteins and glycolipids allow the cell to be recognised by other cells, including immune cells.', d: true, n: 'True. The short carbohydrate chains on the outer surface of the membrane act like labels; attachment to a protein forms a glycoprotein, and attachment to a lipid forms a glycolipid. [[K1 s. 14]]' },
      { t: 'Peripheral proteins on the inner surface of the membrane can be linked to the cytoskeleton through proteins such as ankyrin.', d: true, n: 'True. Peripheral proteins do not span the membrane; those on the inner surface are often linked to the cytoskeleton by proteins such as ankyrin and so maintain the shape of the cell. [[K1 s. 14]]' },
    ],
  };
  VERI.sorular['fiz04-2'] = {
    no: 2, kok: 'Regarding transport across the cell membrane:', kagit: 'Paper A · physiology, Chapter 4', kaynak: '[[K1 s. 14–16]]',
    onermeler: [
      { t: 'O₂ and CO₂ cross the cell membrane by simple diffusion.', d: true, n: 'True. Lipophilic substances (O₂, CO₂, steroid hormones) are not held up by the hydrophobic core; they diffuse down the concentration or partial pressure gradient. [[K1 s. 14]]' },
      { t: 'Glucose enters the cell via GLUT by primary active transport.', d: false, n: 'False. Entry via GLUT is facilitated diffusion: it is passive, down the concentration gradient, and needs no ATP. [[K1 s. 15]]' },
      { t: 'The rate of facilitated diffusion is limited by the amount of carrier protein in the membrane.', d: true, n: 'True. Facilitated diffusion is much faster than simple diffusion but is limited by the amount of carrier in the membrane. [[K1 s. 15]]' },
      { t: 'For each ATP molecule, the Na⁺/K⁺-ATPase moves three Na⁺ ions out of the cell and two K⁺ ions into the cell.', d: true, n: 'True. This is the book\'s basic example of primary active transport. In the same paragraph the book has a sentence that gives the directions the wrong way round; this is the correct direction (see the Atlas note in the Active transport section). [[K1 s. 16]]' },
      { t: 'In secondary active transport, the carrier protein itself hydrolyses ATP.', d: false, n: 'False. Transport in which the carrier itself hydrolyses ATP is primary active transport. The secondary active carrier uses the low intracellular Na⁺ concentration created by the Na⁺/K⁺-ATPase; it depends on ATP indirectly. [[K1 s. 16]]' },
    ],
  };
  VERI.sorular['fiz04-3'] = {
    no: 3, kok: 'Regarding ion channels and vesicular transport:', kagit: 'Paper A · physiology, Chapter 4', kaynak: '[[K1 s. 15–17]]',
    onermeler: [
      { t: 'The nicotinic ACh receptor at the neuromuscular junction is a ligand-gated cation channel.', d: true, n: 'True. When ACh binds to the receptor, the cation channel within the receptor\'s structure opens. [[K1 s. 15]]' },
      { t: 'Leak channels open only when the membrane is depolarised.', d: false, n: 'False. Leak channels are always open; the ion moves continuously down its own gradient. The channels that open with depolarisation are voltage-gated channels. [[K1 s. 15]]' },
      { t: 'Mechanically gated channels that open when arteriolar smooth muscle is stretched are the basis of the myogenic response.', d: true, n: 'True. The book\'s example is mechanically gated Ca²⁺ channels: they open when arteriolar smooth muscle is stretched and start the myogenic response (Chapters 34 and 56). Atlas note: these channels are largely stretch-sensitive nonselective cation channels; the depolarisation they cause opens L-type voltage-gated Ca²⁺ channels, and Ca²⁺ mainly enters by this route. [[K1 s. 15]]' },
      { t: 'When a voltage-gated channel is inactivated, ions continue to pass through it.', d: false, n: 'False. Ions pass through the channel only while it is open; they do not pass when it is closed or inactivated, and the membrane is impermeable to that ion via this channel. [[K1 s. 15]]' },
      { t: 'Iron and cholesterol are examples of substances taken into the cell by receptor-mediated endocytosis.', d: true, n: 'True. The substance first binds its receptor on the outer surface of the membrane; the receptor–substance complex is taken in by endocytosis. The book\'s two examples are iron and cholesterol (Atlas note: iron is taken up bound to transferrin by the transferrin receptor, and cholesterol within LDL by the LDL receptor). [[K1 s. 17]]' },
    ],
  };

  const NAV = [['d04-yapi', 'Membrane structure'], ['d04-yollar', 'Transport routes'], ['d04-kanal', 'Ion channels'], ['d04-kolay', 'Facilitated diffusion'], ['d04-aktif', 'Active transport'], ['d04-vezikul', 'Vesicular transport'], ['d04-p1', 'Part I'], ['d04-p2', 'Part II'], ['d04-ozet', 'Summary']];

  SAYFALAR['dersler/fizyoloji/04'] = {
    grup: 'dersler', eyebrow: 'Physiology · Part 1 · Basic knowledge · Chapter 4', baslik: 'Cell membrane',
    lede: 'The phospholipid bilayer that separates the inside of the cell from the outside: its structure, the proteins within it and the routes by which substances cross it, from simple diffusion to active and vesicular transport. [[K1 s. 13–17]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d04-yapi">
  <h2>Membrane structure</h2>
  <p class="intro">The cell membrane is a phospholipid bilayer that separates the inside of the cell from the outside and controls the entry and exit of substances. [[K1 s. 13]]</p>
  <div class="viz"><div data-viz="f04_zar"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>By controlling what enters and leaves the cell, the membrane allows the cell to regulate, among other variables, its intracellular ion and solute concentrations, water balance and pH; the integrity of the membrane is vital for cell function and survival. [[K1 s. 13]]</p>
    <p>The polar (hydrophilic) phosphate head of the phospholipid attracts water, and the non-polar (hydrophobic) fatty acid tail repels it. The heads face outwards: the outer surface is in contact with the extracellular fluid (ECF) and the inner surface with the intracellular fluid (ICF). The tails, facing inwards, form the hydrophobic core that prevents the free passage of water; different solute concentrations can exist inside and outside the cell because of this barrier. [[K1 s. 13]]</p>
    <p>The bilayer is not solid but a two-dimensional fluid: phospholipids move freely within their own half, and transmembrane proteins float like icebergs in a sea of lipid. This fluidity allows the cell to change shape; erythrocytes deform to squeeze through the small capillaries of the pulmonary circulation. [[K1 s. 13–14]]</p>
    <p>The other structures in the figure: <b>peripheral proteins</b> do not span the membrane and lie mostly on the inner surface; those on the inner surface are linked to the cytoskeleton by proteins such as ankyrin and maintain the shape of the cell, and the book's outer-surface example is cell adhesion molecules, which bind cells to one another. On the outer surface, a short carbohydrate chain attached to a protein forms a <b>glycoprotein</b>, and one attached to a lipid forms a <b>glycolipid</b>. These chains allow the cell to be recognised by other cells, including immune cells. <b>Cholesterol</b> strengthens the bilayer and reduces its permeability to water even further. [[K1 s. 14]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d04-yollar">
  <h2>How do substances cross the membrane?</h2>
  <p class="intro">Lipophilic substances pass directly through the bilayer; hydrophilic substances can cross the hydrophobic core only with the help of transmembrane proteins. [[K1 s. 14]]</p>
  <div class="viz"><div data-viz="f04_tasima"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p><b>Lipophilic</b> substances (O₂, CO₂, steroid hormones) cross by simple diffusion, down the concentration or partial pressure gradient (Chapter 10). <b>Hydrophilic</b> substances (electrolytes, glucose) cross the membrane through channels or by binding to carriers, by passive or active routes. [[K1 s. 14]]</p>
    <p>Transmembrane proteins provide the controlled passage of large or charged solutes and of water. By changing the number, permeability and transport activity of these proteins, the cell regulates its intracellular solute concentrations. The main classes are: [[K1 s. 14]]</p>
  </div>
  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Class</th><th>Function</th></tr></thead>
      <tbody>
        <tr><th>Ion channels</th><td>Water-filled pores; they let specific ions through down their gradients. [[K1 s. 14]]</td></tr>
        <tr><th>Carriers</th><td>They let specific substances through by facilitated diffusion. [[K1 s. 14]]</td></tr>
        <tr><th>Pumps (ATPases)</th><td>They move ions against their gradients using the energy of ATP hydrolysis. [[K1 s. 14]]</td></tr>
        <tr><th>Receptors</th><td>They bind an extracellular ligand and start an intracellular response through a second messenger system (metabotropic) or through an ion channel (ionotropic). [[K1 s. 14]]</td></tr>
        <tr><th>Enzymes</th><td>They catalyse intracellular or extracellular reactions. [[K1 s. 14]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d04-kanal">
  <h2>Passive transport: ion channels</h2>
  <p class="intro">There are two types of passive transport, ion channels and facilitated diffusion; in both, the hydrophilic substance moves down its own concentration gradient. [[K1 s. 14]]</p>
  <div class="viz"><div data-viz="f04_kanal"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>An ion channel is a water-filled pore highly specific for one ion: owing to its size and charge, the pore of the voltage-gated Na⁺ channel lets Na⁺ through 100 times more often than K⁺. It is easy to understand that a large ion does not fit in the channel of a small ion; but a small ion also cannot pass through the channel of a large ion, because the shell of water surrounding it (the hydration sphere) is larger. [[K1 s. 14–15]]</p>
    <p>The four types in the figure: the <b>leak</b> channel is always open; the <b>voltage-gated</b> channel opens in response to an electrical stimulus, typically depolarisation (Chapter 52), and the ion cannot cross the membrane through this channel when the channel is closed or inactivated; the inward rectifier K⁺ channels of the heart, by contrast, open with repolarisation (Chapter 57). The <b>ligand-gated</b> channel is opened or closed by the binding of a small molecule: when ACh binds to the nicotinic ACh receptor at the neuromuscular junction (a ligand-gated cation channel), the channel opens (Chapter 53). The <b>mechanically gated</b> channel responds to stretch: Ca²⁺ channels that open when arteriolar smooth muscle is stretched are the basis of the myogenic response (Chapters 34 and 56). [[K1 s. 15]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In measurements, the voltage-gated Na⁺ channel is about 10–12 times more permeable to Na⁺ than to K⁺ (PK/PNa ≈ 0.08–0.09); the book's "100 times" is too high. This channel is the target of local anaesthetics, and the nicotinic ACh receptor is the target of neuromuscular blockers.</div>
</section>

<section class="wrap blk ders-sec" id="d04-kolay">
  <h2>Passive transport: facilitated diffusion</h2>
  <p class="intro">The carrier protein binds the substance, changes shape to carry it to the other surface of the membrane and releases it; the substance still moves down its gradient, without the expenditure of energy. [[K1 s. 15]]</p>
  <div class="viz"><div data-viz="f04_kolay"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>Facilitated diffusion is much faster than simple diffusion, but is limited by the amount of carrier in the membrane. The most important example is the entry of glucose into the cell via the glucose transporter (GLUT). Passive counter-transport also occurs: the Cl⁻/HCO₃⁻ antiporter in the renal tubule moves the two ions at the same time in opposite directions, each down its own gradient. [[K1 s. 15]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d04-aktif">
  <h2>Active transport</h2>
  <p class="intro">Active transport uses the energy of ATP hydrolysis and, unlike passive transport, is generally unidirectional regardless of the gradient. [[K1 s. 15–16]]</p>
  <div class="viz"><div data-viz="f04_sekonder"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>In <b>primary active transport</b> the carrier itself hydrolyses ATP. Examples are the plasma membrane Ca²⁺-ATPase, which pumps Ca²⁺ out and keeps intracellular Ca²⁺ very low, and the more complex Na⁺/K⁺-ATPase; with one ATP, <b>3 Na⁺</b> are moved from the ICF to the ECF and <b>2 K⁺</b> from the ECF to the ICF. [[K1 s. 16]]</p>
    <p><b>Secondary active transport</b> is a combination of primary active transport and facilitated diffusion: substances are carried together with Na⁺, using the low intracellular Na⁺ concentration created by the Na⁺/K⁺-ATPase. The carrier does not hydrolyse ATP but depends on the pump, which consumes ATP. It has two forms: [[K1 s. 16]]</p>
    <ul>
      <li><b>Co-transport (symport):</b> two substances in the same direction; e.g. uptake of glucose together with Na⁺ via SGLT-2 in the apical membrane of the proximal convoluted tubule. Glucose then leaves across the basolateral membrane via GLUT-2, by facilitated diffusion that needs no ATP (figure). [[K1 s. 16]]</li>
      <li><b>Counter-transport (antiport):</b> two substances in opposite directions; the book's example is the Na⁺/K⁺ antiporter in the principal cells of the collecting duct. [[K1 s. 16]]</li>
    </ul>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In the same paragraph the book also states that the Na⁺/K⁺-ATPase can move Na⁺ only in and K⁺ only out; the directions are reversed. The correct version is the definition above: Na⁺ only out (ICF → ECF), K⁺ only in (ECF → ICF).</div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> There is no single Na⁺/K⁺ antiporter in the principal cell: Na⁺ enters through the apical ENaC channel, K⁺ leaves through the apical ROMK channel, and the two gradients are established by the basolateral Na⁺/K⁺-ATPase. The established examples of secondary active counter-transport are the Na⁺/H⁺ exchanger (NHE3) in the proximal tubule and the cardiac muscle Na⁺/Ca²⁺ exchanger, which is used in the figure (3 Na⁺ in, 1 Ca²⁺ out).</div>
</section>

<section class="wrap blk ders-sec" id="d04-vezikul">
  <h2>Vesicular transport</h2>
  <p class="intro">Large substances are carried across the membrane, with the expenditure of energy, in vesicles formed from a piece of membrane. [[K1 s. 16–17]]</p>
  <div class="viz"><div data-viz="f04_vezikul"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>In <b>endocytosis</b> the membrane engulfs a large extracellular substance, and the vesicle carries it into the cytoplasm together with a small amount of ECF. There are three subtypes, depending on the substance carried: [[K1 s. 16–17]]</p>
    <ul>
      <li><b>Phagocytosis:</b> uptake of particles (microbes such as bacteria and viruses, cells, debris); neutrophils and macrophages engulf and kill microbes in this way (Chapter 75). [[K1 s. 17]]</li>
      <li><b>Pinocytosis:</b> uptake of macromolecules; the book's example is the passage of IgA in breast milk across the membrane in the neonatal gut. [[K1 s. 17]]</li>
      <li><b>Receptor-mediated endocytosis:</b> the substance binds its receptor on the outer surface and the complex is taken in; e.g. iron and cholesterol. [[K1 s. 17]]</li>
    </ul>
    <p><b>Exocytosis</b> is the reverse of endocytosis and also consumes energy: when the vesicle reaches the membrane, it fuses with the bilayer through SNARE protein interactions and releases its contents into the ECF; it is an important route for the release of neurotransmitters and hormones. In <b>transcytosis</b> the substance is taken up by endocytosis at one surface, crosses the cell and is released by exocytosis at the other surface. [[K1 s. 17]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d04-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is mostly tested through classifications and small numbers: the location and function of structures in the membrane, which substance crosses by which route, examples of channel types, the ratio and directions in which the Na⁺/K⁺-ATPase transports ions, the difference between primary and secondary active transport, and the subtypes of endocytosis. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz04-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz04-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz04-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d04-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Draw and describe the structure of the cell membrane. By what routes do substances cross the cell membrane?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition and importance.</b> A lipid bilayer that separates the inside from the outside; it controls the passage of substances; ion and solute concentrations, water balance and pH are regulated by this means; its integrity is vital for the life of the cell. [[K1 s. 13]]</li>
    <li><b>Draw the structure.</b> Phospholipid: polar head, non-polar tail; heads outwards, tails inwards. The hydrophobic core prevents the free passage of water and hydrophilic substances. A two-dimensional fluid: lipids move within their own halves, and erythrocytes change shape. [[K1 s. 13–14]]</li>
    <li><b>Other structures in the membrane.</b> Transmembrane proteins (the iceberg analogy), peripheral proteins (mostly on the inner surface, linked to the cytoskeleton by ankyrin), glycoprotein and glycolipid (recognition), cholesterol (strength, reduces water permeability). [[K1 s. 14]]</li>
    <li><b>Classify the transport.</b> Lipophilic substances by simple diffusion (O₂, CO₂, steroid hormones); hydrophilic substances by channel or carrier, passively or actively. [[K1 s. 14]]</li>
    <li><b>Passive transport.</b> Ion channels: leak, voltage-gated, ligand-gated (nicotinic ACh receptor), mechanically gated (myogenic response). Facilitated diffusion: GLUT; fast but limited by the amount of carrier. [[K1 s. 14–15]]</li>
    <li><b>Active transport.</b> Primary: Na⁺/K⁺-ATPase (one ATP, 3 Na⁺ out, 2 K⁺ in), plasma membrane Ca²⁺-ATPase. Secondary: symport (SGLT-2) and antiport using the Na⁺ gradient; dependent on the pump. [[K1 s. 16]]</li>
    <li><b>Vesicular transport and conclusion.</b> Endocytosis (phagocytosis, pinocytosis, receptor-mediated: iron, cholesterol), exocytosis (SNARE; neurotransmitter and hormone release), transcytosis. Finish with a clinical link: the nicotinic ACh receptor and the voltage-gated Na⁺ channel are drug targets in anaesthesia (Atlas note). [[K1 s. 15–17]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Two drawings are enough here: a cross-section of the bilayer with its heads, tails and embedded proteins; and beneath it a single membrane strip showing the transport routes side by side (simple diffusion, channel, carrier, pump, symport, antiport).</div>
    <div class="note plain"><b>Possible follow-up questions.</b> How does facilitated diffusion differ from simple diffusion? Why does secondary active transport depend on ATP? How many ions of each type does the Na⁺/K⁺-ATPase transport, and in which direction does each move? Why is an ion channel specific for a particular ion? All the answers are above. [[K1 s. 14–16]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d04-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The membrane is a phospholipid bilayer with the polar heads facing outwards and the non-polar tails inwards; the hydrophobic core prevents the free passage of water and hydrophilic substances. [[K1 s. 13–14]]</li>
    <li>The bilayer is a two-dimensional fluid: phospholipids move within their own halves, and transmembrane proteins drift like icebergs. [[K1 s. 13–14]]</li>
    <li>Peripheral proteins lie on the surface (mostly on the inside, linked to the cytoskeleton by ankyrin); carbohydrate chains on the outer surface allow recognition; cholesterol strengthens the membrane and reduces water permeability. [[K1 s. 14]]</li>
    <li>The classes of transmembrane proteins: ion channels, carriers, pumps, receptors (metabotropic, ionotropic) and enzymes. [[K1 s. 14]]</li>
    <li>Lipophilic substances (O₂, CO₂, steroid hormones) cross by simple diffusion; hydrophilic substances (electrolytes, glucose) cross via channels or carriers. [[K1 s. 14]]</li>
    <li>Channels: leak, voltage-gated, ligand-gated (nicotinic ACh receptor), mechanically gated (myogenic response). Facilitated diffusion is fast but limited by the amount of carrier (GLUT). [[K1 s. 14–15]]</li>
    <li>Primary active transport: the Na⁺/K⁺-ATPase moves 3 Na⁺ out and 2 K⁺ in with one ATP. Secondary active transport uses the Na⁺ gradient: symport (SGLT-2) or antiport. [[K1 s. 16]]</li>
    <li>Vesicular transport: endocytosis (phagocytosis, pinocytosis, receptor-mediated: iron, cholesterol), exocytosis (SNARE; neurotransmitters, hormones) and transcytosis. [[K1 s. 16–17]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="4"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/03">← Chapter 3 · Genetics</a>
    <a href="#/dersler/fizyoloji/05">Next: Chapter 5 · Enzymes →</a>
  </nav>
</section>`,
  };
})();
