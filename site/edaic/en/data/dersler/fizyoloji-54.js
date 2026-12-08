/* Fizyoloji Bölüm 54 · İskelet kası (K1 İngilizce baskı s. 239–245).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz54-1'] = {
  no: 1, kok: 'For skeletal muscle structure and the sarcomere:', kagit: 'Paper A · physiology, Chapter 54', kaynak: '[[K1 s. 239–241]]',
  onermeler: [
    { t: 'The nuclei of skeletal muscle cells lie in the centre of the cell, as in cardiac and smooth muscle.', d: false, n: 'False. Skeletal myocytes are multinucleate. Their nuclei lie at the periphery, beneath the sarcolemma, unlike those of cardiac and smooth muscle cells. [[K1 s. 239]]' },
    { t: 'A bundle of about 100 myocytes surrounded by perimysium is called a fascicle.', d: true, n: 'True. Endomysium surrounds a single myocyte, perimysium the fascicle, and epimysium the whole muscle. [[K1 s. 239]]' },
    { t: 'The width of the A band decreases during contraction.', d: false, n: 'False. Because the thick filaments do not shorten, the A band is unchanged; the Z discs move closer together and the I band narrows. [[K1 s. 243]]' },
    { t: 'The H band is the part of the A band that contains only myosin.', d: true, n: 'True. The A band is the whole length of the thick filament; the part in its middle that does not overlap with thin filaments is the H band. [[K1 s. 240]]' },
    { t: 'Troponin C is the subunit that binds the troponin complex to tropomyosin.', d: false, n: 'False. Troponin T binds the complex to tropomyosin; troponin C carries the Ca²⁺-binding site. [[K1 s. 241]]' },
  ],
};
VERI.sorular['fiz54-2'] = {
  no: 2, kok: 'For excitation–contraction coupling and malignant hyperthermia:', kagit: 'Paper A · physiology, Chapter 54', kaynak: '[[K1 s. 241–242]]',
  onermeler: [
    { t: 'Ca²⁺ release from the SR raises the intracellular Ca²⁺ concentration about 2000-fold.', d: true, n: 'True. [[K1 s. 242]]' },
    { t: 'The genetic defect underlying malignant hyperthermia is a mutation in the RyR gene.', d: true, n: 'True. When triggered, the abnormal RyR allows uncontrolled Ca²⁺ release from the SR. [[K1 s. 242]]' },
    { t: 'In skeletal muscle, the Ca²⁺ that initiates contraction enters mainly from outside the cell through the DHPR channel.', d: false, n: 'False. The DHPR senses depolarisation but passes very little Ca²⁺; Ca²⁺ is released from the SR when the RyR, physically linked to the DHPR, opens. [[K1 s. 242]]' },
    { t: 'The universally accepted triggers of malignant hyperthermia are halogenated volatile anaesthetics and suxamethonium.', d: true, n: 'True. According to the book, these are the only accepted triggers. [[K1 s. 242]]' },
    { t: 'In malignant hyperthermia, the Ca²⁺-ATPase activity of the SR decreases, which reduces ATP consumption.', d: false, n: 'False. Ca²⁺ reuptake by the SR increases and raises ATP consumption even further; the result is hypermetabolism and metabolic acidosis. [[K1 s. 242]]' },
  ],
};
VERI.sorular['fiz54-3'] = {
  no: 3, kok: 'For the cross-bridge cycle, contractile force and muscle disease:', kagit: 'Paper A · physiology, Chapter 54', kaynak: '[[K1 s. 242–245]]',
  onermeler: [
    { t: 'In the quadriceps femoris, one motor unit contains more than 1000 myocytes.', d: true, n: 'True. In the extraocular muscles, which need fine control, this number falls to as low as 10. [[K1 s. 244]]' },
    { t: 'When ATP binds to the myosin head, the head\'s affinity for actin increases and a cross-bridge forms.', d: false, n: 'False. The myosin–ATP complex has a low affinity for actin; ATP binding breaks the cross-bridge. The bridge is formed by the head energised by ATP hydrolysis. [[K1 s. 242–243]]' },
    { t: 'In skeletal muscle, the refractory period is shorter than the time needed for tension to subside and for Ca²⁺ to be taken back up into the SR.', d: true, n: 'True. For this reason, frequent action potentials cause Ca²⁺ to accumulate in the cytoplasm and tetanus results. [[K1 s. 244]]' },
    { t: 'Duchenne muscular dystrophy is inherited in an autosomal dominant manner and usually begins in adolescence.', d: false, n: 'False. DMD is X-linked recessive; it begins at 3–5 years of age with proximal weakness. The milder dystrophy that begins in adolescence is Becker dystrophy. [[K1 s. 244–245]]' },
    { t: 'In intensive care unit-acquired weakness, the cranial nerves are relatively spared.', d: true, n: 'True. The weakness is symmetrical, flaccid and involves all muscle groups; patients lose on average 2–4% of muscle mass per day. [[K1 s. 245]]' },
  ],
};

const D54_NAV = [
  ['d54-islev', 'Functions'], ['d54-yapi', 'Muscle structure'], ['d54-sarkomer', 'Sarcomere'], ['d54-filaman', 'Filaments'],
  ['d54-ukm', 'Excitation–contraction'], ['d54-mh', 'Malignant hyperthermia'], ['d54-kopru', 'Cross-bridge'], ['d54-motor', 'Motor unit'],
  ['d54-kuvvet', 'Contractile force'], ['d54-hastalik', 'Muscle disease'], ['d54-atrofi', 'Atrophy and ICU'],
  ['d54-p1', 'Part I'], ['d54-p2', 'Part II'], ['d54-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/54'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Neurophysiology · Chapter 54', baslik: 'Skeletal muscle',
  lede: 'The action potential in the sarcolemma leads to Ca²⁺ release from the SR, and Ca²⁺ drives the ATP-consuming cross-bridge cycle between actin and myosin; this chain underlies many anaesthetic problems, from malignant hyperthermia to muscle disease. [[K1 s. 241–244]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D54_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d54-islev">
  <h2>What does skeletal muscle do?</h2>
  <p class="intro">In addition to producing movement, skeletal muscle maintains posture, supports internal organs, provides sphincter control, generates heat and aids venous return. [[K1 s. 239]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Six functions, shown on the body</h3></div>
    <div data-viz="f54_islev"></div>
    <p class="viz-cap" aria-live="polite"><b>Movement (locomotion).</b> When the muscle contracts, the distance between origin and insertion decreases and the joint moves. Select another function. [[K1 s. 239]]</p>
    <p class="viz-foot">Schematic human silhouette.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Posture and joint stability depend on the continuous (tonic) contraction of synergist and antagonist muscle groups. The muscles of the abdominal wall and pelvic floor support and protect the organs beneath them. Voluntary control of swallowing, defaecation and micturition is provided by skeletal muscle sphincters. [[K1 s. 239]]</p>
    <p>Heat is produced by changes in the basal metabolic rate of muscle and by shivering (repeated contraction and relaxation of muscle). As the leg muscles contract, they create local pressure differences and push venous blood towards the heart. [[K1 s. 239]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-yapi">
  <h2>From muscle to myofilament: macroscopic and microscopic structure</h2>
  <p class="intro">A muscle consists of many muscle fibres (myocytes) grouped by connective tissue sheaths; within each fibre lie parallel myofibrils, and within these the actin–myosin myofilaments. [[K1 s. 239]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Five levels of magnification</h3></div>
    <div data-viz="f54_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Muscle.</b> The thick epimysium surrounds the whole muscle; at both ends the connective tissue layers merge to form a tendon or aponeurosis, which usually attaches the muscle to bone. Zoom in. [[K1 s. 239]]</p>
    <p class="viz-foot">Schematic diagram, not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Blood vessels and nerves supply the muscle. The connective tissue has three layers: the thin <b>endomysium</b> around a single myocyte, the <b>perimysium</b> around bundles (fascicles) of about 100 myocytes, and the thick <b>epimysium</b> around the whole muscle. [[K1 s. 239]]</p>
    <p>The myocyte has three unusual features: a fibre can extend the whole length of the muscle and reach a diameter of 50 μm; the cell is multinucleate, and the nuclei are peripheral, unlike in cardiac and smooth muscle; and repeating sarcomeres give the cell a striated appearance (also present in cardiac muscle, absent in smooth muscle). [[K1 s. 239]]</p>
    <p>In addition to the Golgi apparatus, mitochondria and ribosomes, the myocyte contains specialised structures: the <b>sarcoplasmic reticulum</b> (SR, a modified endoplasmic reticulum), which stores Ca²⁺ and releases and takes it up rapidly; the <b>T-tubules</b>, invaginations of the sarcolemma that carry the action potential deep into the cell; the <b>myofibrils</b>, which are anchored at their ends to the sarcolemma and so shorten the whole cell when they contract; and <b>glycogen</b> stores that supply glucose for contraction. [[K1 s. 239]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-sarkomer">
  <h2>The sarcomere and its bands</h2>
  <p class="intro">The sarcomere is the functional unit of the skeletal muscle fibre: the regular repetition of interdigitating thick (myosin) and thin (actin) filaments forms the light and dark bands, that is, the striations. [[K1 s. 240]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Shorten the sarcomere: which band changes?</h3></div>
    <div data-viz="f54_sarkomer"></div>
    <p class="viz-cap" aria-live="polite"><b>Resting length.</b> The sarcomere lies between two Z discs: an A band in the middle and half an I band on each side. Shorten it with the slider. [[K1 s. 240]]</p>
    <p class="viz-foot">Schematic; filament lengths and sarcomere length are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The <b>Z disc</b> lies at each end of the sarcomere and bisects the I band; the thin filaments are attached to it at one end, and the thick filaments lie in the middle. The <b>I band</b> (isotropic, light) is the part of the thin filament that does not overlap with the thick filament. The <b>A band</b> (anisotropic, dark) is the whole length of the thick filament, including the overlapping regions; the <b>H band</b> (Heller) is the part of the A band that contains only myosin. Every mammalian sarcomere contains one A band and two half I bands. [[K1 s. 240]]</p>
    <p>In contraction, the thin filaments slide and the filaments themselves do not shorten: the Z discs move closer together and the sarcomere shortens; as overlap increases, the I band narrows and the A band is unchanged. [[K1 s. 243]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-filaman">
  <h2>Thick and thin filaments</h2>
  <p class="intro">The thick filament carries the myosin heads that form the cross-bridges; in the thin filament, tropomyosin covers the myosin-binding sites on actin, and troponin removes this cover when Ca²⁺ arrives. [[K1 s. 240–241]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Add Ca²⁺: the binding site opens</h3></div>
    <div data-viz="f54_filaman"></div>
    <p class="viz-cap" aria-live="polite"><b>No Ca²⁺.</b> Tropomyosin covers the myosin-binding sites on actin; a cross-bridge cannot form. Add Ca²⁺ or touch a protein. [[K1 s. 241]]</p>
    <p class="viz-foot">As in the book, the diagram shows only one of the two actin strands.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Thick filament:</b> myosin is a large protein with two globular heads and a long tail. The heads have separate binding sites for actin and ATP. Each thick filament is surrounded by six thin filaments in an approximately hexagonal arrangement. [[K1 s. 240–241]]</p>
    <p>The <b>thin filament</b> consists of three proteins. <b>Actin</b> is a globular protein; its chains form a double helix, and one thin filament has 300–400 actin molecules carrying regularly spaced myosin-binding sites. <b>Tropomyosin</b> is a fibrous chain lying in the groove between the two actin chains. The <b>troponin</b> complex sits at regular intervals along tropomyosin and has three subunits: troponin <b>T</b> binds the complex to tropomyosin; the role of troponin <b>I</b> is unclear according to the book, and it may inhibit myosin ATPase activity; troponin <b>C</b> carries the Ca²⁺-binding site, and when Ca²⁺ binds, tropomyosin rolls deep into the actin groove. [[K1 s. 241]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The function of troponin I is well understood today: at rest it binds to actin and holds tropomyosin in the blocking position, preventing actin–myosin interaction. When Ca²⁺ binds to troponin C, troponin I detaches from actin.</div>
</section>

<section class="wrap blk ders-sec" id="d54-ukm">
  <h2>Excitation–contraction coupling</h2>
  <p class="intro">Excitation–contraction coupling is the set of processes that links depolarisation of the muscle cell membrane to the initiation of contraction; in skeletal muscle, the mediator is a physical link between two channels. [[K1 s. 241–242]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From action potential to cross-bridge, then relaxation</h3></div>
    <div data-viz="f54_ukm"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Rest.</b> The resting membrane potential of the sarcolemma is about −90 mV; Ca²⁺ concentration is high in the SR and low in the sarcoplasm. Play, or step through. [[K1 s. 241–242]]</p>
    <p class="viz-foot">Schematic triad (T-tubule and SR); the 2000-fold increase is from the book, and the concentration bars are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The sarcolemma is excitable, like a neurone (Chapters 51–52): synaptic activity at the motor end plate depolarises the sarcolemma and initiates an action potential that spreads across the surface membrane. [[K1 s. 241–242]]</p>
    <p>The action potential travels along the T-tubule to the region adjacent to the SR. The <b>dihydropyridine receptor</b> (DHPR) is a modified subtype of the voltage-gated L-type Ca²⁺ channel: it changes shape with depolarisation but passes very little Ca²⁺. The DHPR is in allosteric (physical) contact with the cytoplasmic part of the <b>ryanodine receptor</b> (RyR) embedded in the SR membrane; when the DHPR changes shape, the RyR opens and Ca²⁺ flows from the SR into the sarcoplasm. [[K1 s. 242]]</p>
    <p>Ca²⁺ influx through the DHPR is too small and too slow to trigger contraction; its function is unclear, and it may regulate gene expression in the muscle fibre ("excitation–transcription coupling"). The arrangement in cardiac muscle is different: Ca²⁺ enters the cell during the plateau phase and triggers Ca²⁺-induced Ca²⁺ release from the SR (Chapter 57). [[K1 s. 242]]</p>
    <p>For relaxation, Ca²⁺ is taken back up into the SR by the SR/ER Ca²⁺-ATPase (<b>SERCA</b>). Ca²⁺ dissociates from troponin C, troponin T and tropomyosin return to their resting position, the binding sites are covered again; the muscle relaxes and the sarcomere returns to its former length. [[K1 s. 243]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-mh">
  <h2>Clinical relevance: malignant hyperthermia</h2>
  <p class="intro">Malignant hyperthermia (MH) is a potentially fatal inherited skeletal muscle disorder that can present with hypermetabolism (leading to hyperthermia), muscle rigidity and rhabdomyolysis. [[K1 s. 242]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From trigger to acidosis: where does dantrolene act?</h3></div>
    <div data-viz="f54_mh"></div>
    <p class="viz-cap" aria-live="polite"><b>Susceptible patient, no trigger.</b> The RyR mutation is silent; Ca²⁺ release is under normal control. Give a trigger. [[K1 s. 242]]</p>
    <p class="viz-foot">Schematic flow; the mortality rates are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Its importance for anaesthetists is that the only universally accepted triggers are halogenated volatile anaesthetics and suxamethonium. The underlying genetic defect is a mutation in the RyR gene: when triggered, the abnormal RyR releases Ca²⁺ from the SR in an uncontrolled manner. [[K1 s. 242]]</p>
    <p>The result is tetanic contraction, which consumes ATP and generates heat; prolonged tetany can lead to rhabdomyolysis. Meanwhile the SR takes up cytosolic Ca²⁺ faster with its Ca²⁺-ATPase, increasing ATP consumption even further. Hypermetabolism increases total O₂ consumption and CO₂ production, and metabolic acidosis develops. [[K1 s. 242]]</p>
    <p>Apart from supportive treatment, the only specific treatment is <b>dantrolene</b>; it is thought to bind to the RyR and stop Ca²⁺ release by preventing Ca²⁺ from passing through the channel. Untreated mortality is about 80%; with dantrolene and increased awareness it has fallen to 2–3%. [[K1 s. 242]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-kopru">
  <h2>How muscle contracts: the cross-bridge cycle</h2>
  <p class="intro">Once the binding site on actin is exposed, the myosin heads attach to actin in a four-step cycle, pull it towards the centre of the sarcomere and release it; one ATP molecule is used per cycle (sliding filament theory). [[K1 s. 242–243]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four steps and the three roles of ATP</h3></div>
    <div data-viz="f54_kopru"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · ATP bound.</b> The myosin head has bound ATP; in this state its affinity for actin is low. ATP is hydrolysed, and the released bond energy is transferred to the head. Play. [[K1 s. 242–243]]</p>
    <p class="viz-foot">Schematic single myosin head and actin filament; step durations are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The energised head (with ADP and Pi on it) binds to the neighbouring actin and a cross-bridge forms. The head bends on actin, and through its action on the tail the <b>power stroke</b> slides actin towards the centre of the sarcomere; during this, ADP and Pi are released. When another ATP molecule binds, the affinity of the myosin–ATP complex for actin falls and the head detaches; ATP is hydrolysed again and the cycle repeats. The cycle continues until intracellular Ca²⁺ falls. [[K1 s. 242–243]]</p>
    <p>The three critical roles of ATP: to <b>energise</b> the head for the power stroke, to <b>break</b> the bridge after the power stroke, and to provide <b>relaxation</b> by returning Ca²⁺ to the SR via SERCA. After death, ATP is rapidly depleted; SERCA cannot work, Ca²⁺ remains bound to troponin C, the bridges cannot break and muscle tone rises: <b>rigor mortis</b>. [[K1 s. 244]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The main cause of rigor mortis is the lack of ATP needed to break the bridge: the myosin heads lock in the actin-bound (rigor) state. The failure to take up Ca²⁺ keeps bridge formation going but does not explain the stiffness on its own.</div>
</section>

<section class="wrap blk ders-sec" id="d54-motor">
  <h2>The motor unit</h2>
  <p class="intro">A motor unit is a single α-motor neurone, its axon and all the muscle cells it stimulates; a single action potential in the neurone causes all the myocytes in the unit to contract. [[K1 s. 244]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Great force or fine control</h3></div>
    <div data-viz="f54_motor"></div>
    <p class="viz-cap" aria-live="polite"><b>Quadriceps femoris.</b> A large, powerful muscle that produces gross movements: one motor unit contains more than 1000 myocytes. Switch to the extraocular muscle or fire the neurone. [[K1 s. 244]]</p>
    <p class="viz-foot">Schematic; the number of fibres drawn represents the real numbers and does not show them individually.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>A motor unit stimulates only one type of myocyte (for example only type I fibres; Chapter 42). The contraction of a muscle is often regulated by many motor units together, and the force of the muscle is adjusted by the number of units activated. The number of fibres per unit varies greatly from muscle to muscle: muscles requiring fine control (the extraocular muscles) have proportionally more and smaller units, down to 10 myocytes per unit. [[K1 s. 244]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-kuvvet">
  <h2>What determines contractile force?</h2>
  <p class="intro">Muscle tension is determined by three main factors: motor unit recruitment, action potential frequency and initial muscle length. [[K1 s. 244]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Change the three factors and watch the tension</h3></div>
    <div data-viz="f54_kuvvet"></div>
    <p class="viz-cap" aria-live="polite"><b>Recruitment.</b> As the required tension increases, the smallest motor units are recruited first, then progressively larger ones. Move the slider to increase the required tension or select another factor. [[K1 s. 244]]</p>
    <p class="viz-foot">Schematic curves; tension values are representative. For the length–tension curve, see Chapter 30 and Figure 30.2.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Recruitment:</b> the force of the whole muscle depends on the number of myocytes contracting. <b>Frequency:</b> in nerve and skeletal muscle, the refractory period is shorter than the time needed for tension to subside and for Ca²⁺ to be taken back up into the SR; high-frequency action potentials cause Ca²⁺ to accumulate progressively in the cytoplasm and produce an increasing, sustained tension, that is, <b>tetanus</b>. [[K1 s. 244]]</p>
    <p><b>Initial length:</b> tension in a single fibre is related to the number of cross-bridges formed (Chapter 30). At the optimal sarcomere length, the overlap of the myosin heads with actin is greatest. Excessive stretch can abolish the overlap completely, so no bridges can form; with excessive shortening, the filaments collide, friction increases and the sarcomere is disrupted, so contraction cannot continue any further. In muscle, sarcomeres are normally close to the optimal length; therefore the contribution of initial length to tension is generally small. [[K1 s. 244]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-hastalik">
  <h2>Clinical relevance: skeletal muscle disease</h2>
  <p class="intro">Skeletal muscle disease is a broad term covering dystrophies, myotonias, myopathies and metabolic disorders; the four most common affect a myocyte in two different places: the dystrophin link or the sarcolemmal ion channels. [[K1 s. 244–245]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four diseases, site of the defect</h3></div>
    <div data-viz="f54_hastalik"></div>
    <p class="viz-cap" aria-live="polite"><b>Duchenne muscular dystrophy.</b> Dystrophin is absent: the link that attaches actin to the sarcolemma via a supporting protein is broken. Select a disease. [[K1 s. 244]]</p>
    <p class="viz-foot">Schematic cross-section of a myocyte.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Disease</th><th>Inheritance and defect</th><th>Clinical features</th></tr></thead>
    <tbody>
      <tr><td><b>Duchenne (DMD)</b></td><td>X-linked recessive; dystrophin deficiency. Sarcomeres are inadequately attached to the membrane and are replaced by fibrous tissue. [[K1 s. 244]]</td><td>Proximal weakness at 3–5 years; pseudohypertrophy; death usually in late adolescence from respiratory or cardiac failure. [[K1 s. 244]]</td></tr>
      <tr><td><b>Becker (BMD)</b></td><td>X-linked recessive; dystrophin reduced and structurally abnormal. [[K1 s. 244]]</td><td>Milder than DMD; onset in adolescence, death in the 30s–40s. [[K1 s. 244–245]]</td></tr>
      <tr><td><b>Myotonic dystrophy</b></td><td>Autosomal dominant trinucleotide repeat disease, may show anticipation. A DMPK (DM1) or CNBP (DM2) mutation leads to abnormal expression of Na⁺ or Cl⁻ channels in the sarcolemma; the myocyte is hyperexcitable, with repetitive action potentials and sustained contraction. [[K1 s. 245]]</td><td>Myotonia (prolonged or repeated contraction after voluntary relaxation or percussion), muscle wasting, insulin resistance, cardiomyopathy, cardiac conduction abnormalities. [[K1 s. 245]]</td></tr>
      <tr><td><b>Myotonia congenita</b></td><td>Autosomal dominant; the ClC-1 chloride channel of the sarcolemma is abnormal and the myocyte is hyperexcitable. [[K1 s. 245]]</td><td>Myotonia; no generalised weakness, but may cause dysphagia through palatopharyngeal dysfunction. [[K1 s. 245]]</td></tr>
    </tbody>
  </table></div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Only DM1 involves a trinucleotide (CTG) repeat; the CNBP repeat in DM2 is a tetranucleotide (CCTG), and in both the main cause of myotonia is a reduction in the number of ClC-1 chloride channels. There is also an autosomal recessive (Becker) form of myotonia congenita.</div>
</section>

<section class="wrap blk ders-sec" id="d54-atrofi">
  <h2>Clinical relevance: muscle atrophy and intensive care unit-acquired weakness</h2>
  <p class="intro">Muscle atrophy is a reduction in muscle mass; in intensive care this loss reaches a level within days that makes weaning from the ventilator difficult. [[K1 s. 245]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Days in intensive care and remaining muscle mass</h3></div>
    <div data-viz="f54_atrofi"></div>
    <p class="viz-cap" aria-live="polite"><b>Day 0.</b> Muscle mass is 100%. Increase the number of days spent in intensive care: the loss averages 2–4% per day. [[K1 s. 245]]</p>
    <p class="viz-foot">The 2–4% daily loss is from the book; the calculation assumes that the loss applies to the remaining mass each day (model).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Causes of atrophy: <b>inactivity</b> (immobilisation of a fractured limb, prolonged bed rest, space travel); <b>neurogenic atrophy</b> (denervation); <b>cachexia</b> (cancer, cystic fibrosis, COPD, HIV; most likely through inflammatory cytokines such as TNF-α, interferon-γ and interleukin-6); <b>drugs</b> (corticosteroids, which increase catabolism and wasting, particularly of proximal muscles); <b>starvation</b> (muscle catabolism); <b>ageing</b> (sarcopenia: a generalised reduction in muscle mass and function). [[K1 s. 245]]</p>
    <p><b>Intensive care unit-acquired weakness</b> (ICUAW) is a common cause of morbidity in the critically ill: a symmetrical, flaccid weakness that classically involves all muscle groups and relatively spares the cranial nerves. It is divided into three overlapping syndromes: critical illness polyneuropathy, myopathy and neuromyopathy. Its pathophysiology is complex: corticosteroid and neuromuscular blocker use, circulating cytokines in severe sepsis, and immobilisation. The loss makes weaning from the ventilator difficult and increases the risk of ventilator-associated pneumonia and venous thromboembolism. [[K1 s. 245]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions include connective tissue layers, peripheral nuclei, the definitions of the bands and which bands change during contraction, troponin subunits, the DHPR–RyR link and the 2000-fold Ca²⁺ increase, MH triggers and dantrolene, the role of ATP in the cross-bridge steps, rigor mortis, motor unit sizes, tetanus, inheritance of the dystrophies, and ICUAW. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz54-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz54-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz54-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d54-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How does an action potential starting at the motor end plate cause skeletal muscle to contract? Can you describe how this process is disrupted in malignant hyperthermia?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening question. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Structure.</b> Endomysium, perimysium (fascicle of ≈ 100 myocytes), epimysium; multinucleate myocyte with peripheral nuclei; SR, T-tubules, myofibrils, glycogen. [[K1 s. 239]]</li>
    <li><b>Sarcomere and filaments.</b> Z disc, A, I and H bands; myosin (two heads, actin and ATP sites), six thin filaments in a hexagonal arrangement; actin (300–400 molecules), tropomyosin, troponin T, I, C. [[K1 s. 240–241]]</li>
    <li><b>Excitation.</b> Resting potential ≈ −90 mV; end plate depolarisation → action potential spreading in the sarcolemma → T-tubule. [[K1 s. 241–242]]</li>
    <li><b>Coupling.</b> DHPR (modified L-type channel, passes little Ca²⁺) → RyR opens through the physical link → Ca²⁺ from the SR, concentration rises ≈ 2000-fold → troponin C → tropomyosin rolls away; in the heart, by contrast, Ca²⁺-induced Ca²⁺ release. [[K1 s. 242]]</li>
    <li><b>Cross-bridge cycle.</b> ATP hydrolysis → binding → power stroke, ADP + Pi released → detachment with new ATP; Z discs move closer, I band narrows, A band constant; relaxation by SERCA; the three roles of ATP, rigor mortis. [[K1 s. 242–244]]</li>
    <li><b>Malignant hyperthermia.</b> RyR mutation; volatile agents and suxamethonium; uncontrolled Ca²⁺ → tetany, heat, ATP consumption, increased SERCA activity → increased O₂ consumption and CO₂ production, metabolic acidosis, rhabdomyolysis; dantrolene blocks the RyR; mortality from 80% to 2–3%. [[K1 s. 242]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a triad: the T-tubule descending from the sarcolemma, with the DHPR in it; the RyR in the SR membrane touching it; an arrow of Ca²⁺ from the SR to the sarcoplasm and SERCA on the return. Add beside it the thin filament with troponin–tropomyosin and the four-step cross-bridge cycle. [[K1 s. 241–243]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Which bands change in contraction? Why is coupling different in cardiac muscle? Why does rigor mortis occur? What factors determine the force of a muscle, and how does tetanus arise? How does dantrolene act? What are the causes of intensive care unit-acquired weakness? All the answers are in the sections above. [[K1 s. 242–245]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Skeletal muscle provides movement, posture, organ support, sphincter control, heat production and venous return; it consists of multinucleate fibres enclosed by endomysium, perimysium and epimysium. [[K1 s. 239]]</li>
    <li>The sarcomere lies between two Z discs; in contraction the filaments slide: the sarcomere and I band shorten, and the A band stays constant. [[K1 s. 240, 243]]</li>
    <li>At rest, tropomyosin covers the myosin-binding site on actin; when Ca²⁺ binds to troponin C, the site opens. [[K1 s. 241]]</li>
    <li>The DHPR in the T-tubule opens the RyR in the SR through a physical link; sarcoplasmic Ca²⁺ rises about 2000-fold, and SERCA enables the muscle to relax. [[K1 s. 242–243]]</li>
    <li>MH results from a mutation in the RyR gene; volatile agents and suxamethonium trigger it, dantrolene is the only specific treatment, and it has reduced mortality from 80% to 2–3%. [[K1 s. 242]]</li>
    <li>ATP energises the myosin head, breaks the cross-bridge and powers SERCA; when ATP runs out, rigor mortis develops. [[K1 s. 243–244]]</li>
    <li>Force is determined by motor unit recruitment (small to large), action potential frequency (tetanus) and initial length; there are over 1000 fibres per motor unit in the quadriceps and about 10 in an extraocular muscle. [[K1 s. 244]]</li>
    <li>DMD and BMD are dystrophin disorders, while myotonic dystrophy and myotonia congenita are ion channel disorders; in ICUAW, a loss of 2–4% of muscle per day makes weaning from the ventilator difficult. [[K1 s. 244–245]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="54"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/53">← Chapter 53 · Synapses and the neuromuscular junction</a>
    <a href="#/dersler/fizyoloji/55">Next: Chapter 55 · Muscle spindles and Golgi tendon organs →</a>
  </nav>
</section>`,
};
