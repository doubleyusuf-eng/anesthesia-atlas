/* ---------- Bölüm 5 · Enzimler (K1 s. 18–20) ----------
   Ders metni, sorular ve animasyonlar bu atlas için yazılmıştır; kitaptan metin ya da şekil kopyalanmaz.
   Kitapta olmayan kısa açıklamalar "Atlas notu" olarak işaretlidir. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz05-1'] = {
  no: 1, kok: 'Regarding enzymes:', kagit: 'Paper A · Physiology, Chapter 5', kaynak: '[[K1 s. 18–19]]',
  onermeler: [
    { t: 'Because a catalyst is not consumed in the reaction, a relatively small number of catalyst molecules is enough.', d: true, n: 'True. A catalyst emerges chemically unchanged and the same molecule can take part in the reaction again and again. [[K1 s. 18]]' },
    { t: 'Enzymes speed up a reaction by increasing its activation energy.', d: false, n: 'False. An enzyme lowers the activation energy by binding substrates in a suitable orientation; this is why the reaction rate rises dramatically. [[K1 s. 18]]' },
    { t: 'The active site can distinguish between different stereoisomers of the same molecule.', d: true, n: 'True. The complex three-dimensional structure of the enzyme forms a highly specific binding site; the site can distinguish between stereoisomers. [[K1 s. 18]]' },
    { t: 'The enzyme that controls the rate-limiting step of glycolysis is hexokinase.', d: false, n: 'False. The enzyme that controls the rate-limiting step in glycolysis is phosphofructokinase. Hexokinase appears in the book as an example of an enzyme containing Mg²⁺. [[K1 s. 18–19]]' },
    { t: 'If the three-dimensional shape of the active site is distorted, for example by a rise in temperature, the function of the enzyme may be impaired and the reaction slows.', d: true, n: 'True. The shape of the active site is critically important; if temperature or pH changes the shape, the reaction slows. [[K1 s. 18]]' },
  ],
};
VERI.sorular['fiz05-2'] = {
  no: 2, kok: 'Regarding carbonic anhydrase (CA) and cofactors:', kagit: 'Paper A · Physiology, Chapter 5', kaynak: '[[K1 s. 18–19]]',
  onermeler: [
    { t: 'The active site of CA contains a zinc ion (Zn²⁺).', d: true, n: 'True. CA contains Zn²⁺ in its active site as an inorganic cofactor. [[K1 s. 18–19]]' },
    { t: 'A neighbouring histidine residue removes an H⁺ ion from the water bound to the zinc; a highly reactive hydroxide ion (OH⁻) remains bound to the zinc.', d: true, n: 'True. CO₂ then fits into the active-site pocket, where its proximity to OH⁻ allows the two to react rapidly. [[K1 s. 18]]' },
    { t: 'CA catalyses only the formation of H₂CO₃ from CO₂ and water; it does not catalyse the reverse reaction.', d: false, n: 'False. The same enzyme also catalyses the reverse reaction, i.e. the conversion of H₂CO₃ to water and CO₂. The net direction of the reaction follows Le Chatelier\'s principle. [[K1 s. 18]]' },
    { t: 'An organic cofactor is called a coenzyme.', d: true, n: 'True. Examples: coenzyme A, which carries an acyl group, and NAD⁺, which accepts a hydride (H⁻) ion. [[K1 s. 19]]' },
    { t: 'The enzymes of the cytochrome P450 group contain copper as a cofactor.', d: false, n: 'False. Cytochrome P450 enzymes contain iron (Fe²⁺ in the book). In the book\'s list, the enzyme containing copper (Cu²⁺) is superoxide dismutase. [[K1 s. 19]]' },
  ],
};
VERI.sorular['fiz05-3'] = {
  no: 3, kok: 'Regarding enzymes in anaesthesia:', kagit: 'Paper A · Physiology, Chapter 5', kaynak: '[[K1 s. 20]]',
  onermeler: [
    { t: 'Atracurium and cisatracurium are mainly metabolised by cytochrome P450.', d: false, n: 'False. Both are mainly broken down by Hofmann elimination (ester hydrolysis is also an important route for atracurium; Atlas note); they are among the exceptions listed in the book to the P450 system, which metabolises most anaesthetic drugs. [[K1 s. 20]]' },
    { t: 'In a patient with reduced pseudocholinesterase activity, muscle paralysis is prolonged after suxamethonium.', d: true, n: 'True. The plasma enzyme pseudocholinesterase breaks down suxamethonium and mivacurium. In patients who lack the enzyme or have reduced activity, paralysis is prolonged: suxamethonium apnoea. [[K1 s. 20]]' },
    { t: 'Neostigmine reversibly inhibits acetylcholinesterase.', d: true, n: 'True. ACh accumulates in the synaptic cleft and competitively displaces non-depolarising muscle relaxants from their receptors. [[K1 s. 20]]' },
    { t: 'Esmolol is mainly broken down by plasma pseudocholinesterase.', d: false, n: 'False. Esmolol is rapidly broken down by erythrocyte esterases; this is why its effect ends quickly when the infusion is stopped. [[K1 s. 20]]' },
    { t: 'In a patient taking an MAO inhibitor, indirectly acting sympathomimetics can cause a potentially fatal hypertensive crisis.', d: true, n: 'True. Indirectly acting drugs release noradrenaline from the nerve terminal; because MAO inhibition enlarges this store, the response is exaggerated (Atlas note). If necessary, directly acting sympathomimetics can be used at a reduced dose; these are also broken down by COMT. [[K1 s. 20]]' },
  ],
};

{
  const NAV = [['d05-tanim', 'Catalyst'], ['d05-aktif', 'Active site'], ['d05-ca', 'Carbonic anhydrase'], ['d05-sinif', 'Classes'], ['d05-kofaktor', 'Cofactor and coenzyme'], ['d05-klinik', 'Clinical importance'], ['d05-p1', 'Part I'], ['d05-p2', 'Part II'], ['d05-ozet', 'Summary']];

  SAYFALAR['dersler/fizyoloji/05'] = {
    grup: 'dersler', eyebrow: 'Physiology · Part 1 · The Basics · Chapter 5', baslik: 'Enzymes',
    lede: 'Enzymes are biological catalysts that speed up metabolic reactions. This chapter covers how an enzyme works, how enzymes are classified, and how they terminate the action of many drugs we use in anaesthesia. [[K1 s. 18–20]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d05-tanim">
  <h2>Enzyme: a biological catalyst</h2>
  <p class="intro">Enzymes are biological catalysts that speed up metabolic reactions: they lower the activation energy of the reaction and emerge unchanged. [[K1 s. 18]]</p>
  <div class="viz"><div data-viz="f05_enerji"></div></div>
  <div class="blk-body">
    <p>A <b>catalyst</b> is a substance that increases the rate of a reaction without being chemically changed itself. Because it is not consumed, the same molecule works again and again; relatively few molecules are enough. An enzyme binds substrates in a specific orientation and brings them into the most favourable position to react; the activation energy falls and the rate rises dramatically. [[K1 s. 18]]</p>
    <p>Enzymes are complex, three-dimensional proteins with three important properties: <b>catalysis</b>, <b>specificity</b> (the active site, below) and <b>regulation</b>. Many reactions in biochemical pathways (e.g. glycolysis) are very slow without enzymes; the rate of the pathway is therefore controlled by regulating the activity of enzymes, especially the enzyme that controls the rate-limiting step. In glycolysis this enzyme is <b>phosphofructokinase</b>. [[K1 s. 18]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> An enzyme does not change the free energy difference (ΔG) between the starting and final states, and therefore does not change the position of equilibrium; it only shortens the time needed to reach it. An energetically unfavourable reaction proceeds only when coupled to a favourable one such as ATP hydrolysis (ligases, [[K1 s. 19]]).</div>
</section>

<section class="wrap blk ders-sec" id="d05-aktif">
  <h2>Active site: specificity and shape</h2>
  <p class="intro">The three-dimensional structure of the enzyme forms a highly specific binding region for substrates, the <b>active site</b>; if the shape of this region is distorted, the enzyme cannot function. [[K1 s. 18]]</p>
  <div class="viz"><div data-viz="f05_aktif"></div></div>
  <p style="margin-top:12px">The active site can distinguish between different stereoisomers of the same molecule. If the shape of the active site is distorted, for example by a rise in temperature or a change in pH, the function of the enzyme may be impaired and the reaction slows. [[K1 s. 18]] As seen in Chapter 1, enzymes work efficiently within a narrow range of pH and temperature; extreme pH disrupts the tertiary or quaternary structure of the protein (denaturation). [[K1 s. 2–3]]</p>
</section>

<section class="wrap blk ders-sec" id="d05-ca">
  <h2>Example: carbonic anhydrase and bidirectional catalysis</h2>
  <p class="intro">The very slow reaction in which CO₂ and water form carbonic acid (H₂CO₃) is markedly accelerated by <b>carbonic anhydrase</b> (CA), which has a zinc atom in its active site; the same enzyme also catalyses the reverse reaction. [[K1 s. 18]]</p>
  <div class="viz"><div data-viz="f05_ca"></div></div>
  <div class="blk-body">
    <p>First, water binds to the zinc; a neighbouring histidine residue removes an H⁺ from the water, leaving a highly reactive hydroxide ion (OH⁻) bound to the zinc. CO₂ sits in a pocket in the active site that fits it exactly and, being next to the OH⁻, reacts rapidly. The product leaves the enzyme; the enzyme remains chemically unchanged. [[K1 s. 18]]</p>
    <p>CA also accelerates the reverse reaction (H₂CO₃ → H₂O + CO₂). Fizzy drinks lose gas quite slowly when the container is opened, but very quickly on contact with saliva, which contains CA; the book attributes the "fizzing" sensation of a drink on the tongue to this. [[K1 s. 18]]</p>
    <p>The net direction is determined by <b>Le Chatelier's principle</b>: if the concentration or partial pressure changes in a system at equilibrium, the equilibrium shifts in the direction that counteracts the change and a new equilibrium is established. The enzyme determines not the direction but the speed of reaching equilibrium. [[K1 s. 18]] In blood the reaction therefore runs forwards in the tissues and in reverse in the lungs (Chapter 9). [[K1 s. 37–38]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d05-sinif">
  <h2>Enzyme classes</h2>
  <p class="intro">Enzymes are divided into six classes according to the type of reaction they catalyse. [[K1 s. 19]]</p>
  <div class="viz"><div data-viz="f05_sinif"></div></div>
  <p style="margin-top:12px"><b>Oxidoreductases</b> catalyse redox reactions. <b>Transferases</b> transfer a functional group from one molecule to another (e.g. a kinase transfers a phosphate group). <b>Hydrolases</b> catalyse hydrolysis reactions; <b>lyases</b> break bonds by means other than hydrolysis and oxidation. <b>Isomerases</b> catalyse the interconversion of isomers. <b>Ligases</b> join two molecules with a covalent bond using energy from ATP hydrolysis. [[K1 s. 19]] The figure also marks example reactions and the seventh class that is not in the book (translocases, IUBMB 2018).</p>
</section>

<section class="wrap blk ders-sec" id="d05-kofaktor">
  <h2>Cofactor and coenzyme</h2>
  <p class="intro">Some enzymes consist of protein alone and catalyse the reaction on their own; others need non-protein helper molecules, <b>cofactors</b>. [[K1 s. 19]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Cofactor: inorganic metal ion or organic coenzyme</h3></div>
    <div data-viz="f05_kofaktor"></div>
    <p class="viz-cap" aria-live="polite">Tap a cofactor: the enzyme it occurs in and what it does are shown. [[K1 s. 19]]</p>
  </div>
  <p style="margin-top:12px">A cofactor is inorganic or organic; an organic cofactor is called a <b>coenzyme</b>. Inorganic cofactors are metal ions in the active site: Zn²⁺ in CA, Fe²⁺ in all of the cytochrome P450 group, Co²⁺ in vitamin B₁₂, Cu²⁺ in superoxide dismutase, Mg²⁺ in hexokinase. Examples of coenzymes: <b>coenzyme A</b> (CoA), used by many enzymes (e.g. acetyl-CoA carboxylase) to transfer an acyl group, and <b>NAD⁺</b> (nicotinamide adenine dinucleotide), which accepts a hydride (H⁻) ion and works, for example, with alcohol dehydrogenase. [[K1 s. 19]]</p>
  <div class="note plain" style="margin-top:12px"><b>Atlas note · the book's list is simplified.</b> The haem iron in P450 is Fe³⁺ at rest and is reduced to Fe²⁺ in the catalytic cycle; B₁₂ (cobalamin) is not an enzyme but a cofactor containing cobalt (Co³⁺ in its stable forms), and nitrous oxide oxidises this cobalt and inactivates methionine synthase. Cytoplasmic superoxide dismutase contains zinc together with copper, and the mitochondrial form contains manganese; in hexokinase, Mg²⁺ works as a complex with ATP (MgATP).</div>
</section>

<section class="wrap blk ders-sec" id="d05-klinik">
  <h2>Clinical importance: enzymes and the anaesthetist</h2>
  <p class="intro">Enzymes terminate the action of many drugs we use. Some drugs act by directly inhibiting an enzyme. Reduced enzyme activity can also cause disease. [[K1 s. 20]]</p>
  <div class="viz"><div data-viz="f05_kolin"></div></div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Enzyme</th><th>What does it do?</th><th>Clinical point</th></tr></thead>
      <tbody>
        <tr><th>Cytochrome P450 (superfamily)</th><td>Metabolises most anaesthetic drugs.</td><td>Exceptions: atracurium and cisatracurium (mainly Hofmann elimination), catecholamines, suxamethonium, mivacurium, remifentanil. [[K1 s. 20]]</td></tr>
        <tr><th>Monoamine oxidase (MAO, mitochondrial)</th><td>Breaks down the monoamine catecholamines (adrenaline, dopamine, noradrenaline).</td><td>MAO inhibitors are antidepressants: indirectly acting sympathomimetics can cause a potentially fatal hypertensive crisis. If necessary, directly acting sympathomimetics are given at a reduced dose; these are also broken down by catechol-O-methyltransferase (COMT). Serotonin syndrome may occur with serotonergic drugs such as pethidine. [[K1 s. 20]]</td></tr>
        <tr><th>Pseudocholinesterase (plasma cholinesterase, butyrylcholinesterase)</th><td>Breaks down suxamethonium and mivacurium in plasma.</td><td>In a patient who lacks the enzyme or has reduced activity, muscle paralysis is prolonged after these drugs: "suxamethonium apnoea". [[K1 s. 20]]</td></tr>
        <tr><th>Acetylcholinesterase (AChE)</th><td>Hydrolyses ACh in the synaptic cleft of the neuromuscular junction and terminates transmission.</td><td>Its reversible inhibitor neostigmine increases ACh in the cleft; ACh competitively displaces non-depolarising muscle relaxants from their receptors. [[K1 s. 20]]</td></tr>
        <tr><th>Non-specific tissue and plasma esterases</th><td>Rapidly hydrolyse the ultra-short-acting opioid remifentanil.</td><td>It does not accumulate; the context-sensitive half-time remains 4 min even after a long infusion. [[K1 s. 20]]</td></tr>
        <tr><th>Erythrocyte esterases</th><td>Rapidly break down esmolol, a "cardioselective" β₁ antagonist.</td><td>Its effect ends quickly when stopped; in anaesthesia it is used for tachyarrhythmias and for heart rate and blood pressure control in cardiac surgery. [[K1 s. 20]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note · MAO and serotonin.</b> The book says "MAO inhibitors are involved in the breakdown of serotonin"; it is MAO itself that breaks down serotonin, and the inhibitor blocks this breakdown. The risk of serotonin syndrome comes from this accumulation of serotonin.</div>
</section>

<section class="wrap blk ders-sec" id="d05-p1">
  <h2>In Part I</h2>
  <p class="intro">This chapter is tested in MTF questions through definitions, classes, cofactor examples and above all clinical matching: which enzyme breaks down which drug, what the exceptions to P450 are, how neostigmine works, and why esmolol and remifentanil are short-acting. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz05-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz05-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz05-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d05-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is an enzyme and how does it accelerate a reaction? Describe the importance of enzymes with examples from anaesthetic practice."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> An enzyme is a biological catalyst: it speeds up the reaction and is itself unchanged and not used up; a small amount is enough. [[K1 s. 18]]</li>
    <li><b>Three properties.</b> Catalysis; specificity (active site, stereoisomer discrimination); regulation (rate-limiting step, phosphofructokinase in glycolysis). [[K1 s. 18]]</li>
    <li><b>Mechanism, with a drawing.</b> It binds the substrate in the right orientation and the activation energy falls. The shape of the active site is critical; if temperature and pH distort it, the rate falls. The enzyme increases the speed of reaching equilibrium, and the net direction follows Le Chatelier's principle. [[K1 s. 18]]</li>
    <li><b>Example: carbonic anhydrase.</b> Water bound to Zn²⁺, histidine taking up H⁺, active OH⁻ on the zinc, the CO₂ pocket; bidirectional catalysis. Forward in the tissues, reverse in the lungs. [[K1 s. 18]] [[K1 s. 37–38]]</li>
    <li><b>Classes and cofactors.</b> Oxidoreductase, transferase, hydrolase, lyase, isomerase, ligase. Inorganic cofactors (Zn²⁺, Fe, Co, Cu²⁺, Mg²⁺) and coenzymes (CoA, NAD⁺). [[K1 s. 19]]</li>
    <li><b>Finish with the clinical link.</b> P450 and its exceptions; MAO, MAO inhibitors and COMT; pseudocholinesterase and suxamethonium apnoea; AChE and neostigmine; remifentanil and esmolol esterases. [[K1 s. 20]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. The most useful diagram here is the energy profile: substrate and product levels, a high barrier without the enzyme and a low one with it, and an unchanged ΔG.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Does an enzyme change the position of equilibrium? Why is the effect of suxamethonium prolonged in some patients? How does neostigmine reverse a non-depolarising block? Why does remifentanil not accumulate after a long infusion? Which vasopressor would you choose in a patient taking an MAO inhibitor? Answers above. [[K1 s. 18–20]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d05-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>An enzyme is a biological catalyst: it speeds up the reaction, emerges unchanged, and a small amount is enough. Three properties: catalysis, specificity, regulation (phosphofructokinase in glycolysis). [[K1 s. 18]]</li>
    <li>It binds the substrate in the right orientation and lowers the activation energy. The shape of the active site is critical; temperature and pH can distort it. [[K1 s. 18]]</li>
    <li>Carbonic anhydrase: Zn²⁺, histidine, active OH⁻ on the zinc and the CO₂ pocket. The same enzyme catalyses both directions; the net direction follows Le Chatelier's principle, and the enzyme increases the speed of reaching equilibrium. [[K1 s. 18]]</li>
    <li>The six classes in the book: oxidoreductase, transferase, hydrolase, lyase, isomerase, ligase. [[K1 s. 19]] In the current IUBMB classification, translocases form the seventh class (Atlas note).</li>
    <li>Cofactor: inorganic (Zn²⁺ CA, Fe P450, Co B₁₂, Cu²⁺ SOD, Mg²⁺ hexokinase) or organic, i.e. a coenzyme (CoA, NAD⁺). [[K1 s. 19]]</li>
    <li>P450 breaks down most anaesthetic drugs; the exceptions are atracurium, cisatracurium, catecholamines, suxamethonium, mivacurium, remifentanil. [[K1 s. 20]]</li>
    <li>MAO inhibitor + indirectly acting sympathomimetic: hypertensive crisis; serotonin syndrome with pethidine. Pseudocholinesterase deficiency: suxamethonium apnoea. Neostigmine reversibly inhibits AChE. Remifentanil (tissue and plasma esterases, context-sensitive half-time 4 min) and esmolol (erythrocyte esterases) are short-acting. [[K1 s. 20]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="5"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/04">← Chapter 4 · Cell membrane</a>
    <a href="#/dersler/fizyoloji/06">Next: Chapter 6 · Upper airway →</a>
  </nav>
</section>`,
  };
}
