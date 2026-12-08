/* Fizyoloji Bölüm 59 · Otonom sinir sistemi (K1 İngilizce baskı s. 267–271).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz59-1'] = {
  no: 1, kok: 'Regarding the anatomy of the autonomic nervous system:', kagit: 'Paper A · physiology, Chapter 59', kaynak: '[[K1 s. 267–270]]',
  onermeler: [
    { t: 'The cell bodies of sympathetic preganglionic neurones lie in the posterior horn of spinal cord segments T1–L2/3.', d: false, n: 'False. The cell bodies lie in the lateral horn; this is the thoracolumbar outflow. [[K1 s. 267]]' },
    { t: 'White rami communicantes consist of preganglionic fibres; they look white because myelinated fibres predominate.', d: true, n: 'True. Preganglionic fibres are type B fibres. The grey rami carry unmyelinated postganglionic (type C) fibres. [[K1 s. 267–268]]' },
    { t: 'Parasympathetic preganglionic fibres leave with cranial nerves III, VII, IX and X and with spinal nerves S2–4.', d: true, n: 'True. This is the craniosacral outflow. [[K1 s. 269]]' },
    { t: 'Cranial parasympathetic fibres innervate the whole of the large bowel.', d: false, n: 'False. Cranial fibres extend only to the junction of midgut and hindgut (just before the splenic flexure); the sacral outflow supplies the lower half. [[K1 s. 269]]' },
    { t: 'Postganglionic neurones are long in the sympathetic system and short in the parasympathetic system.', d: true, n: 'True. Parasympathetic ganglia lie close to the target organ; sympathetic ganglia lie in the chain or are prevertebral. [[K1 s. 269–270]]' },
  ],
};
VERI.sorular['fiz59-2'] = {
  no: 2, kok: 'Regarding autonomic neurotransmitters and exceptions:', kagit: 'Paper A · physiology, Chapter 59', kaynak: '[[K1 s. 268–270]]',
  onermeler: [
    { t: 'Sympathetic fibres innervating sweat glands release ACh and act through muscarinic receptors.', d: true, n: 'True. These are sympathetic cholinergic neurones. [[K1 s. 268]]' },
    { t: 'The adrenal medulla is stimulated by noradrenaline released from sympathetic postganglionic neurones.', d: false, n: 'False. The adrenal medulla is innervated directly by preganglionic neurones using ACh; the gland is a modified sympathetic ganglion. [[K1 s. 268]]' },
    { t: 'Parasympathetic stimulation causes marked vasodilatation in arterioles.', d: false, n: 'False. Parasympathetic innervation of arterioles is insignificant (except in the penis); the table shows no effect. [[K1 s. 268]]' },
    { t: 'In both autonomic divisions the neurotransmitter in the ganglion is ACh and the receptor is nicotinic.', d: true, n: 'True. The divisions use the same transmitter and receptor in the ganglion. At the target organ, sympathetic fibres release noradrenaline and parasympathetic fibres release ACh, which acts on muscarinic receptors. [[K1 s. 268–270]]' },
    { t: 'Ventricular muscle receives dense parasympathetic innervation; the main effect of parasympathetic stimulation on the heart is reduced contractility.', d: false, n: 'False. Ventricular muscle receives very little parasympathetic innervation; the main effect is a reduction in heart rate. [[K1 s. 268]]' },
  ],
};
VERI.sorular['fiz59-3'] = {
  no: 3, kok: 'Regarding cholinergic and adrenergic receptors:', kagit: 'Paper A · physiology, Chapter 59', kaynak: '[[K1 s. 270–271]]',
  onermeler: [
    { t: 'M2 receptors are found in the heart and M3 receptors in bronchiolar and arteriolar smooth muscle.', d: true, n: 'True. M1 is in secretory glands and the CNS; M4 and M5 are in the CNS. [[K1 s. 270]]' },
    { t: 'Muscarinic receptors are ionotropic.', d: false, n: 'False. Muscarinic receptors are G protein-coupled and metabotropic; the nicotinic receptor is the ionotropic one. [[K1 s. 270]]' },
    { t: 'β2 adrenoceptors are stimulated mainly by adrenaline; salbutamol is used as a bronchodilator in acute asthma and as a tocolytic in premature labour.', d: true, n: 'True. β2 is coupled to Gs and is found in bronchiolar and uterine smooth muscle. [[K1 s. 271]]' },
    { t: 'α1 adrenoceptors are coupled to Gs; tamsulosin is a selective α1 agonist.', d: false, n: 'False. α1 is coupled to Gq; doxazosin and tamsulosin are selective α1 antagonists (hypertension, benign prostatic hypertrophy). [[K1 s. 270]]' },
    { t: 'The subunit arrangement of the nicotinic receptor at the adult neuromuscular junction is α2βεδ, and that of the foetal receptor is α2βγδ.', d: true, n: 'True. The ganglionic nicotinic receptor (α2β3) is made of different isoforms and is therefore affected by different drugs. [[K1 s. 270]]' },
  ],
};

const D59_NAV = [
  ['d59-genel', 'The two divisions and their effects'], ['d59-harita', 'Outflow pathways'], ['d59-yol', 'The two-neurone pathway'],
  ['d59-blok', 'Sympathetic block'], ['d59-ach', 'ACh receptors'], ['d59-adr', 'Adrenoceptors'],
  ['d59-p1', 'Part I'], ['d59-p2', 'Part II'], ['d59-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/59'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Chapter 59', baslik: 'Autonomic nervous system',
  lede: 'The autonomic nervous system innervates smooth muscle and glands and regulates heart rate, blood pressure, digestion, micturition, defaecation, sweating and sexual function. Its two divisions differ in their anatomy, neurotransmitters and receptors. [[K1 s. 267–271]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D59_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d59-genel">
  <h2>The two divisions and their effects on organs</h2>
  <p class="intro">The autonomic nervous system (ANS) consists of two divisions, sympathetic and parasympathetic; most internal organs are innervated by both divisions, which usually have opposing effects. [[K1 s. 267]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Fight or flight, or rest and digest?</h3></div>
    <div data-viz="f59_organ"></div>
    <p class="viz-cap" aria-live="polite"><b>Sympathetic.</b> The body prepares for stress: the heart beats faster and harder, the bronchi widen, the pupil dilates. Select "Parasympathetic" or touch an organ. [[K1 s. 267–268]]</p>
    <p class="viz-foot">Schematic body; organ positions are representative.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Organ</th><th>Sympathetic stimulation</th><th>Parasympathetic stimulation</th></tr></thead>
    <tbody>
      <tr><td><b>Heart</b></td><td>Rate and contractility increase</td><td>Rate decreases (ventricular muscle receives very few parasympathetic fibres, Chapter 57)</td></tr>
      <tr><td><b>Lung</b></td><td>Bronchodilatation</td><td>Bronchoconstriction, increased mucus production</td></tr>
      <tr><td><b>Pupil</b></td><td>Dilatation</td><td>Constriction</td></tr>
      <tr><td><b>Salivary glands</b></td><td>Secretion inhibited</td><td>Secretion stimulated</td></tr>
      <tr><td><b>Arterioles</b></td><td>Vasoconstriction</td><td>No effect (innervation insignificant except in the penis)</td></tr>
      <tr><td><b>Sweat glands</b></td><td>Sweating begins</td><td>No effect</td></tr>
      <tr><td><b>Adrenal gland</b></td><td>Adrenaline and noradrenaline are released</td><td>No effect</td></tr>
      <tr><td><b>Gastrointestinal tract</b></td><td>Peristalsis inhibited</td><td>Peristalsis stimulated</td></tr>
      <tr><td><b>Bladder</b></td><td>Relaxes</td><td>Contracts</td></tr>
      <tr><td><b>Penis</b></td><td>Ejaculation</td><td>Erection</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 268]]</p>
  <div class="blk-body" style="margin-top:16px">
    <p>The <b>sympathetic</b> system is the "fight, flight or fright" system: it raises cardiac output by increasing heart rate, stroke volume and contractility; it constricts arteries and veins and mobilises glucose stores. The <b>parasympathetic</b> system is the "rest and digest" system: it carries out the essential housekeeping needed for life. [[K1 s. 267]]</p>
    <p>Some sources count the <b>enteric nervous system</b> as a third subdivision. The higher control centre of the ANS is the hypothalamus (Chapter 80). [[K1 s. 267]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d59-harita">
  <h2>Outflow pathways: thoracolumbar and craniosacral</h2>
  <p class="intro">Sympathetic fibres leave from the thoracolumbar spinal cord, parasympathetic fibres from the brainstem and the sacral spinal cord. [[K1 s. 267–269]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Map of the ANS</h3></div>
    <div data-viz="f59_harita"></div>
    <p class="viz-cap" aria-live="polite"><b>Sympathetic outflow.</b> Preganglionic neurones arise in the lateral horn of segments T1–L2/3. Touch a division or a ganglion. [[K1 s. 267]]</p>
    <p class="viz-foot">Schematic; drawn independently of the book's figure, and ganglion and organ positions are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Sympathetic:</b> fibres leave with the spinal nerve through the white rami, separate at once and go either to the <b>paravertebral</b> ganglia beside the vertebral column (the sympathetic chain) or to the <b>prevertebral</b> ganglia in front of it (coeliac, superior and inferior mesenteric). The chain has four parts: cervical (head and neck), thoracic (T1–5 heart, lungs, aorta; T6–12 foregut and midgut), lumbar (hindgut) and sacral (pelvic organs). [[K1 s. 267]]</p>
    <p><b>Parasympathetic:</b> fibres leave with cranial nerves III, VII, IX and X and with spinal nerves S2–4. Cranial fibres supply the upper half of the body down to the junction of midgut and hindgut (in the transverse colon, just before the splenic flexure); the sacral outflow supplies the lower half. [[K1 s. 269]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d59-yol">
  <h2>The two-neurone pathway, neurotransmitters and exceptions</h2>
  <p class="intro">In both divisions the stimulus reaches the organ through two neurones, preganglionic and postganglionic; the divisions differ in neurone length, ganglion position and the neurotransmitter at the target. [[K1 s. 267–270]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The action potential from spinal cord to organ</h3></div>
    <div data-viz="f59_yol"></div>
    <p class="viz-cap" aria-live="polite"><b>Typical sympathetic pathway.</b> Short preganglionic fibre → ACh in the ganglion, nicotinic receptor → long postganglionic fibre → noradrenaline in the organ, adrenergic receptor. Press "Play" or choose another pathway. [[K1 s. 268]]</p>
    <p class="viz-foot">Schematic; fibre lengths are relative and conduction speed is representative.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Sympathetic</th><th>Parasympathetic</th></tr></thead>
    <tbody>
      <tr><td><b>Preganglionic cell body</b></td><td>T1–L3 lateral horn</td><td>Brainstem; S2–4 lateral grey matter</td></tr>
      <tr><td><b>Preganglionic fibre</b></td><td>Short</td><td>Long</td></tr>
      <tr><td><b>Ganglion</b></td><td>Sympathetic chain; prevertebral</td><td>Close to the target organ</td></tr>
      <tr><td><b>In the ganglion</b></td><td>ACh, nicotinic</td><td>ACh, nicotinic</td></tr>
      <tr><td><b>Postganglionic fibre</b></td><td>Long</td><td>Short</td></tr>
      <tr><td><b>In the organ</b></td><td>Noradrenaline, adrenergic (with exceptions)</td><td>ACh, muscarinic</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Sympathetic postganglionic fibres leave the ganglion through the <b>grey rami</b> and reach the organ within peripheral nerves. Preganglionic fibres are myelinated type B fibres (white rami), whereas postganglionic fibres are unmyelinated type C fibres (grey rami). [[K1 s. 267–268]]</p>
    <p>There are three exceptions: the <b>adrenal medulla</b> is stimulated directly by preganglionic fibres (ACh) because it is a modified sympathetic ganglion that secretes into the blood; <b>sweat glands</b> and the <b>metarterioles</b> in skeletal muscle receive sympathetic cholinergic fibres (ACh, muscarinic). Metarterioles form a functional arteriovenous shunt and prevent mean arterial pressure rising excessively at the start of exercise. [[K1 s. 268]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d59-blok">
  <h2>Clinical relevance: sympathetic block</h2>
  <p class="intro">The sympathetic system plays a role in chronic neuropathic, vascular and visceral pain; the sympathetic chain can be blocked for diagnosis or treatment. [[K1 s. 268]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Three blocks, three levels</h3></div>
    <div data-viz="f59_blok"></div>
    <p class="viz-cap" aria-live="polite"><b>Stellate ganglion (C7).</b> Fusion of the inferior cervical ganglion and the first thoracic ganglion. Touch a block. [[K1 s. 268]]</p>
    <p class="viz-foot">Schematic vertebral column; levels are from the book, structure sizes are representative.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Block</th><th>Site</th><th>Use</th></tr></thead>
    <tbody>
      <tr><td><b>Stellate ganglion</b></td><td>C7</td><td>Sympathetically mediated pain of the upper limb (e.g. Raynaud's), complex regional pain syndrome, sympathetically driven arrhythmias such as long QT syndrome, hyperhidrosis</td></tr>
      <tr><td><b>Coeliac plexus</b></td><td>Either side of the body of L1; sympathetic supply of most abdominal organs</td><td>Pain of pancreatic cancer and chronic pancreatitis; phenol under fluoroscopy</td></tr>
      <tr><td><b>Lumbar sympathectomy</b></td><td>Anterolateral to the body of L3; under fluoroscopy</td><td>Diagnosis and treatment of sympathetically mediated pain of the lower limb</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>A temporary block is performed with local anaesthetic, a semi-permanent block with phenol or alcohol. The importance of sympathetic blockade in treating acute pain and in reducing the risk of developing chronic pain is increasingly well understood; in practice it is achieved with a spinal, epidural or paravertebral block. [[K1 s. 268–269]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d59-ach">
  <h2>Acetylcholine receptors</h2>
  <p class="intro">ACh has two receptors: the nicotinic receptor, directly linked to an ion channel (ionotropic), and the muscarinic receptor, linked to a G protein (metabotropic). [[K1 s. 270]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Ionotropic and metabotropic</h3></div>
    <div data-viz="f59_ach"></div>
    <p class="viz-cap" aria-live="polite"><b>Nicotinic.</b> The receptor itself is an ion channel that opens when ACh binds. Press "Play" or select "Muscarinic". [[K1 s. 270]]</p>
    <p class="viz-foot">Schematic; the time scale is relative and the book gives no durations.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The <b>nicotinic</b> receptor is found at the neuromuscular junction (NMJ), in autonomic ganglia and in the brain; nicotine also stimulates it. The foetal and adult NMJ receptors have the subunit compositions α2βγδ and α2βεδ respectively, whereas the ganglionic receptor has the composition α2β3; because the isoforms differ, different drugs act on them. [[K1 s. 270]]</p>
    <p>The <b>muscarinic</b> receptor works through a second messenger system; muscarine, a mushroom alkaloid, also stimulates it. It has five subtypes: M1 secretory glands (e.g. salivary gland) and CNS; M2 heart; M3 bronchiolar and arteriolar smooth muscle; M4 and M5 CNS. [[K1 s. 270]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> "α2β3" denotes two α and three β subunits; in the ganglionic receptor these are the α3 and β4 isoforms, i.e. (α3)2(β4)3.</div>
</section>

<section class="wrap blk ders-sec" id="d59-adr">
  <h2>Adrenergic receptors</h2>
  <p class="intro">Adrenoceptors are G protein-coupled (metabotropic) receptors whose ligands are catecholamines; there are four main subtypes. [[K1 s. 270]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four adrenoceptors: G protein, location, effect, drug</h3></div>
    <div data-viz="f59_adr"></div>
    <p class="viz-cap" aria-live="polite"><b>α1 · Gq.</b> Arteriolar smooth muscle and urethral sphincter: vasoconstriction. Agonists: noradrenaline, metaraminol, phenylephrine; antagonists: doxazosin, tamsulosin. Select another receptor. [[K1 s. 270]]</p>
    <p class="viz-foot">Schematic; the second messenger steps beyond the G protein are not shown.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>α1</b> antagonists are used in hypertension and benign prostatic hypertrophy. <b>α2</b> is presynaptic and coupled to Gi (pancreas, arterioles, CNS); when stimulated by noradrenaline and adrenaline, according to the book, it causes vasodilatation, inhibition of insulin secretion from the pancreas, sedation and analgesia; clonidine is a sedative and analgesic through this pathway. [[K1 s. 270]]</p>
    <p><b>β1</b> (Gs; heart and kidney) causes positive chronotropy, inotropy and renin secretion with adrenaline and noradrenaline; bisoprolol reduces heart rate and contractility in ischaemic heart disease. <b>β2</b> (Gs; bronchiolar and uterine smooth muscle) is stimulated mainly by adrenaline: bronchodilatation and uterine relaxation; salbutamol is a bronchodilator in acute asthma and a tocolytic in premature labour. [[K1 s. 270–271]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> α2 receptors are not only presynaptic; α2 stimulation in vascular smooth muscle causes vasoconstriction (the initial hypertension after a rapid bolus of clonidine or dexmedetomidine). The fall in blood pressure results from reduced sympathetic outflow in the CNS.</div>
</section>

<section class="wrap blk ders-sec" id="d59-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF topics: thoracolumbar and craniosacral outflow, white and grey rami, neurone lengths, ganglion positions, neurotransmitters and receptors, the three exceptions, organ effects, sympathetic blocks, nicotinic subunits, muscarinic and adrenergic subtypes with drug examples. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz59-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz59-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz59-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d59-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Compare the anatomy of the sympathetic and parasympathetic nervous systems. What are the neurotransmitters and receptors at the organ, and when is stellate ganglion blockade used?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> The system innervating smooth muscle and glands; sympathetic (fight or flight) and parasympathetic (rest and digest), mostly with opposite effects; controlled by the hypothalamus; the enteric system may be counted separately. [[K1 s. 267]]</li>
    <li><b>Sympathetic anatomy.</b> T1–L2/3 lateral horn; white rami (type B) → paravertebral chain or prevertebral ganglion (coeliac, superior/inferior mesenteric); grey rami (type C) → organ. [[K1 s. 267–268]]</li>
    <li><b>Parasympathetic anatomy.</b> III, VII, IX, X and S2–4; long preganglionic fibre, ganglion close to the organ, short postganglionic fibre; cranial fibres reach as far as the splenic flexure. [[K1 s. 269]]</li>
    <li><b>Neurotransmitters.</b> In the ganglion ACh–nicotinic; at the organ sympathetic noradrenaline–adrenergic, parasympathetic ACh–muscarinic. Exceptions: adrenal medulla, sweat glands, muscle metarterioles. [[K1 s. 268–270]]</li>
    <li><b>Receptors.</b> Nicotinic ionotropic (NMJ, ganglion, brain); M1–M5; α1 Gq, α2 Gi, β1 and β2 Gs, with drug examples. [[K1 s. 270–271]]</li>
    <li><b>Stellate ganglion.</b> C7, inferior cervical + first thoracic ganglion; sympathetic pain of the upper limb (Raynaud's), CRPS, long QT syndrome, hyperhidrosis. LA temporary, phenol/alcohol semi-permanent. [[K1 s. 268]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw the spinal cord in the middle and mark T1–L2/3 and S2–4, with the brainstem (III, VII, IX, X) above. Add the sympathetic pathway on the right (short pre → chain → long post, ACh/N → NA/α-β) and the parasympathetic pathway on the left (long pre → ganglion near the organ → short post, ACh/N → ACh/M). [[K1 s. 269–270]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does the adrenal medulla receive preganglionic fibres? What is the difference between white and grey rami? In which organs is there no parasympathetic effect? What is the indication for coeliac plexus block? How does clonidine cause sedation? All the answers are in the sections above. [[K1 s. 267–271]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d59-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Sympathetic: fight or flight, thoracolumbar (T1–L2/3); parasympathetic: rest and digest, craniosacral (III, VII, IX, X; S2–4). [[K1 s. 267–269]]</li>
    <li>Sympathetic preganglionic fibres are short and postganglionic fibres are long. In the parasympathetic pathway the preganglionic fibres are long, the ganglion lies near the organ and the postganglionic fibres are short. [[K1 s. 270]]</li>
    <li>White rami: myelinated preganglionic type B; grey rami: unmyelinated postganglionic type C. [[K1 s. 267–268]]</li>
    <li>In the ganglion both divisions use ACh–nicotinic; at the organ NA–adrenergic or ACh–muscarinic. Adrenal medulla, sweat glands and muscle metarterioles are exceptions. [[K1 s. 268–270]]</li>
    <li>Parasympathetic stimulation has no effect on sweat glands, the adrenal gland or arterioles (except in the penis); ventricular muscle receives very few parasympathetic fibres. [[K1 s. 268]]</li>
    <li>Stellate (C7), coeliac (L1) and lumbar (L3) sympathetic blocks are used in sympathetically mediated pain. [[K1 s. 268–269]]</li>
    <li>Nicotinic receptors are ionotropic and muscarinic receptors (M1–M5) are metabotropic; α1 Gq, α2 Gi, β1 and β2 Gs. [[K1 s. 270–271]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="59"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/58">← Chapter 58 · Electrocardiogram</a>
    <a href="#/dersler/fizyoloji/60">Next: Chapter 60 · Physiology of pain →</a>
  </nav>
</section>`,
};
