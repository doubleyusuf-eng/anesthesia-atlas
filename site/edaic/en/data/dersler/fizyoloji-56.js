/* Fizyoloji Bölüm 56 · Düz kas (K1 İngilizce baskı s. 249–251).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz56-1'] = {
  no: 1, kok: 'Consider the following statements about the types and structure of smooth muscle:', kagit: 'Paper A · physiology, Chapter 56', kaynak: '[[K1 s. 249]]',
  onermeler: [
    { t: 'The cells of multi-unit smooth muscle are linked by gap junctions and contract simultaneously as a sheet.', d: false, n: 'False. Multi-unit smooth muscle has no gap junctions; a single autonomic nerve branches and innervates many cells separately. The type with gap junctions that contracts simultaneously is single-unit smooth muscle. [[K1 s. 249]]' },
    { t: 'In single-unit smooth muscle the autonomic nerve innervates a single cell in the sheet; the action potential spreads to neighbouring cells through gap junctions.', d: true, n: 'True. This is why the sheet contracts simultaneously like a syncytial unit. [[K1 s. 249]]' },
    { t: 'The smooth muscle of the trachea and iris is of the multi-unit type.', d: true, n: 'True. Smooth muscle is also multi-unit in large elastic arteries and single-unit in the viscera and other vessels. [[K1 s. 249]]' },
    { t: 'Smooth muscle contains neither tropomyosin nor troponin.', d: false, n: 'False. Tropomyosin is present in both muscle types; what smooth muscle lacks is troponin. [[K1 s. 249]]' },
    { t: 'Smooth muscle has no T-tubules; instead it has shallow caveolae that increase the surface area/volume ratio.', d: true, n: 'True. Caveolae also facilitate Ca²⁺ entry. [[K1 s. 249–250]]' },
  ],
};
VERI.sorular['fiz56-2'] = {
  no: 2, kok: 'Consider the following statements about smooth muscle excitation and excitation–contraction coupling:', kagit: 'Paper A · physiology, Chapter 56', kaynak: '[[K1 s. 250]]',
  onermeler: [
    { t: 'Contraction of arterial smooth muscle in response to stretch is called the myogenic response and provides autoregulation of blood flow.', d: true, n: 'True. In the GI tract, luminal contents can also trigger peristalsis by stretching the gut wall. [[K1 s. 250]]' },
    { t: 'The number of pacemaker cycles per minute is higher in the colon than in the duodenum.', d: false, n: 'False. According to the book, it is ≈ 12 per minute in the duodenum and only 3 in the colon. [[K1 s. 250]]' },
    { t: 'In smooth muscle, sarcoplasmic Ca²⁺ binds to troponin C and initiates contraction.', d: false, n: 'False. Smooth muscle has no troponin; Ca²⁺ binds to calmodulin. [[K1 s. 250]]' },
    { t: 'The Ca²⁺–calmodulin complex activates myosin light-chain kinase (MLCK); MLCK phosphorylates the myosin light chains.', d: true, n: 'True. Phosphorylated myosin can form cross-bridges with actin. [[K1 s. 250]]' },
    { t: 'Like single-unit muscle, multi-unit smooth muscle can also be excited by pacemaker activity and by stretch.', d: false, n: 'False. According to the book, multi-unit smooth muscle, like skeletal muscle, is excited only by nerve impulses; the pacemaker and stretch pathways are specific to single-unit smooth muscle. [[K1 s. 250]]' },
  ],
};
VERI.sorular['fiz56-3'] = {
  no: 3, kok: 'Consider the following statements about contraction speed and energy use in smooth muscle:', kagit: 'Paper A · physiology, Chapter 56', kaynak: '[[K1 s. 251]]',
  onermeler: [
    { t: 'The tension produced by smooth muscle is about one tenth of that of skeletal muscle.', d: false, n: 'False. Smooth muscle contracts more slowly, but the tension it produces is equal to that of skeletal muscle. [[K1 s. 251]]' },
    { t: 'In smooth muscle, contraction is up to 10 times slower and lasts up to 30 times longer.', d: true, n: 'True. The slow action potential, the need for phosphorylation and the slow cross-bridge cycle are the reasons. [[K1 s. 251]]' },
    { t: 'If myosin is dephosphorylated while bound to actin, the cross-bridge stays in place; this is called a latch bridge.', d: true, n: 'True. Tension remains high without additional ATP consumption. [[K1 s. 251]]' },
    { t: 'Latch bridges are common in sphincters, which must remain tonically active for long periods.', d: true, n: 'True. Sphincter control is the example the book gives. [[K1 s. 251]]' },
    { t: 'The slow relaxation of smooth muscle depends on slow removal of Ca²⁺ from the sarcoplasm because there is no effective SR.', d: true, n: 'True. Ca²⁺ rises slowly and falls slowly. [[K1 s. 251]]' },
  ],
};

const D56_NAV = [
  ['d56-tip', 'Location and the two types'], ['d56-fark', 'How it differs from skeletal muscle'], ['d56-uyari', 'Excitation'],
  ['d56-eck', 'Excitation–contraction coupling'], ['d56-hiz', 'Slow contraction'], ['d56-latch', 'Latch bridge'],
  ['d56-p1', 'Part I'], ['d56-p2', 'Part II'], ['d56-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/56'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Chapter 56', baslik: 'Smooth muscle',
  lede: 'Smooth muscle is the involuntary, non-striated muscle of hollow organs and vessels. It uses the same actin–myosin cycle as skeletal muscle but senses Ca²⁺ via calmodulin, contracts slowly and maintains tension for a long time with little ATP. [[K1 s. 249–251]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D56_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d56-tip">
  <h2>Where it is found, and the two types</h2>
  <p class="intro">Smooth muscle is involuntary, non-striated muscle innervated by the autonomic nervous system; it lies in the walls of hollow organs and tubes. It is divided into two types according to how its cells are connected to one another. [[K1 s. 249]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Single-unit and multi-unit smooth muscle</h3></div>
    <div data-viz="f56_tip"></div>
    <p class="viz-cap" aria-live="polite"><b>Single-unit.</b> The nerve excites a single cell in the sheet; the action potential spreads rapidly to neighbouring cells through gap junctions and the sheet contracts simultaneously. Press "Stimulate". [[K1 s. 249]]</p>
    <p class="viz-foot">Schematic; cell number and speed of spread are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Single-unit</b> smooth muscle is found in the viscera and in vessels other than the large elastic arteries. <b>Multi-unit</b> smooth muscle is found in the large elastic arteries, the trachea and the iris; there are no gap junctions, and a single autonomic nerve branches and innervates many cells separately, like a motor unit in skeletal muscle. [[K1 s. 249]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Site</th><th>Result of smooth muscle contraction</th></tr></thead>
    <tbody>
      <tr><td><b>Uterus</b> (mostly smooth muscle)</td><td>Expulsive force at delivery; uterine haemostasis immediately after delivery</td></tr>
      <tr><td><b>Arteries</b> (tunica media)</td><td>Vessel radius decreases, resistance to flow increases</td></tr>
      <tr><td><b>Airways</b></td><td>Bronchiolar contraction: bronchoconstriction</td></tr>
      <tr><td><b>GI tract</b> (longitudinal and circular layers)</td><td>Coordinated segmentation and peristalsis: contents are mixed and propelled</td></tr>
    </tbody>
  </table></div>
  <div class="card" style="margin-top:12px"><span class="tag clin">Clinical relevance</span>
    <p style="margin-top:8px">If the uterus cannot contract after delivery (<b>uterine atony</b>), haemostasis cannot be achieved; atony is a common cause of postpartum haemorrhage. [[K1 s. 249]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d56-fark">
  <h2>How it differs from skeletal muscle</h2>
  <p class="intro">The smooth muscle cell is small, uninucleate and non-striated; some components involved in excitation–contraction coupling in skeletal muscle are absent or poorly developed in smooth muscle. [[K1 s. 249]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Two cells side by side</h3></div>
    <div data-viz="f56_hucre"></div>
    <p class="viz-cap" aria-live="polite"><b>Size.</b> The skeletal muscle cell is a large cylinder running the length of the muscle; smooth muscle cells are much smaller and spindle-shaped, and form syncytial sheets. Tap a feature. [[K1 s. 249]]</p>
    <p class="viz-foot">Schematic; sizes are not to scale.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Skeletal muscle</th><th>Smooth muscle</th></tr></thead>
    <tbody>
      <tr><td><b>Cell</b></td><td>Large, cylindrical, multinucleate</td><td>Small, spindle-shaped, uninucleate</td></tr>
      <tr><td><b>Actin / myosin</b></td><td>Arranged in sarcomeres: striated</td><td>No sarcomeres: non-striated</td></tr>
      <tr><td><b>Tropomyosin / troponin</b></td><td>Both present</td><td>Tropomyosin present, troponin absent</td></tr>
      <tr><td><b>Membrane invaginations</b></td><td>T-tubules</td><td>Shallow caveolae</td></tr>
      <tr><td><b>SR</b></td><td>Well developed (Chapter 54)</td><td>Poorly developed</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">In both muscles the main function is contraction; actin forms the thin and myosin the thick filaments. Caveolae increase the surface area/volume ratio. [[K1 s. 249]]</p>
</section>

<section class="wrap blk ders-sec" id="d56-uyari">
  <h2>How smooth muscle is excited</h2>
  <p class="intro">Excitatory signals depolarise the membrane and inhibitory signals hyperpolarise it; if the net effect brings the membrane to threshold potential, contraction occurs. Multi-unit smooth muscle, like skeletal muscle, is excited only by nerves; single-unit smooth muscle has four pathways. [[K1 s. 250]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Membrane potential: four inputs, one threshold</h3></div>
    <div data-viz="f56_uyari"></div>
    <p class="viz-cap" aria-live="polite"><b>Pacemaker.</b> The membrane potential oscillates spontaneously (slow wave); at every peak that exceeds threshold, an action potential and contraction occur. The slow-wave frequency is ≈ 12 cycles per minute in the duodenum and 3 in the colon. Select an input. [[K1 s. 250]]</p>
    <p class="viz-foot">Model: membrane potential values and waveform are representative; the book gives only the frequencies per minute.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Autonomic nerve:</b> single-unit smooth muscle often receives both sympathetic (noradrenaline) and parasympathetic (acetylcholine) fibres; these two inputs are usually opposed, one exciting and the other inhibiting. <b>Circulating molecules:</b> O₂, CO₂, NO, adrenaline, noradrenaline, histamine, prostaglandins and serotonin may excite or inhibit. [[K1 s. 250]]</p>
    <p><b>Stretch:</b> in arteries this is called the myogenic response and provides autoregulation of blood flow (Chapter 34); in the gut, stretch of the wall by luminal contents can initiate peristalsis. <b>Pacemaker:</b> the membrane of the interstitial cells of Cajal in the GI tract depolarises spontaneously, as in the heart. [[K1 s. 250]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book writes the slow-wave frequency as if it were a number of action potentials. A slow wave is not an action potential; spike-like action potentials and contraction occur only on the peaks that exceed threshold.</div>
</section>

<section class="wrap blk ders-sec" id="d56-eck">
  <h2>Excitation–contraction coupling</h2>
  <p class="intro">A rise in intracellular Ca²⁺ also triggers contraction in smooth muscle. Most of this Ca²⁺ enters from outside the cell and binds to calmodulin instead of troponin. [[K1 s. 250]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From Ca²⁺ to the cross-bridge, step by step</h3></div>
    <div data-viz="f56_eck"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Spread.</b> The action potential spreads rapidly between cells through gap junctions, but because there are no T-tubules it is not conducted directly into the interior of the cell. Press "Next". [[K1 s. 250]]</p>
    <p class="viz-foot">Schematic cross-section of a cell; molecule numbers are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Ca²⁺ enters through three kinds of channel: voltage-gated, ligand-gated and stretch-sensitive. Caveolae facilitate entry by increasing the surface area; cells with a functional SR release additional Ca²⁺. [[K1 s. 250]]</p>
    <p>Ca²⁺–calmodulin acts in three ways: <b>MLCK</b> phosphorylates the myosin light chains and myosin can bind actin; <b>caldesmon</b> holds tropomyosin over the binding site, as troponin does in skeletal muscle, and tropomyosin moves away when the complex changes the shape of caldesmon; <b>calponin</b> inhibits the ATPase activity of the myosin head and, according to the book, is activated by Ca²⁺–calmodulin or directly by Ca²⁺. This abundance of regulatory points reflects the major role of hormones and neurotransmitters in smooth muscle. [[K1 s. 250–251]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> For calponin the established view is the opposite: Ca²⁺–calmodulin (and phosphorylation of calponin) relieves the inhibition that calponin exerts on the ATPase. As Ca²⁺ rises, the inhibitory effect of calponin on contraction therefore decreases.</div>
</section>

<section class="wrap blk ders-sec" id="d56-hiz">
  <h2>The same cycle, slower contraction</h2>
  <p class="intro">The cross-bridge cycle is the same as in skeletal muscle: ATP binds to the myosin head, is hydrolysed, the power stroke follows, ADP and inorganic phosphate are released, and new ATP binds (Chapter 54). The difference is in speed. [[K1 s. 251]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Time course of a single contraction</h3></div>
    <div data-viz="f56_zaman"></div>
    <p class="viz-cap" aria-live="polite"><b>Comparison.</b> Smooth muscle contracts up to 10 times more slowly and its contraction lasts up to 30 times longer; peak tension is equal to that of skeletal muscle. Press "Play". [[K1 s. 251]]</p>
    <p class="viz-foot">Model: the time axis is qualitative; the ratios come from the book's upper limits of "up to 10 times" and "up to 30 times".</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Contraction is slow for three reasons: the action potential is slow and long, so Ca²⁺ rises slowly and falls slowly; myosin must be phosphorylated by an enzyme before it binds actin; and the cross-bridge cycle is itself slow. Relaxation is also slow, because without an effective SR, Ca²⁺ is removed from the sarcoplasm slowly. [[K1 s. 251]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d56-latch">
  <h2>Energy saving: the latch bridge</h2>
  <p class="intro">Smooth muscle must maintain tension for a long time and with little energy; it achieves this by contracting slowly and by forming latch bridges. [[K1 s. 251]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Phosphorylation falls, tension remains</h3></div>
    <div data-viz="f56_latch"></div>
    <p class="viz-cap" aria-live="polite"><b>Cycle.</b> Phosphorylated myosin binds actin, pulls, and detaches; each cycle consumes one ATP. Press "Dephosphorylate". [[K1 s. 251]]</p>
    <p class="viz-foot">Schematic; ATP and tension values are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Slow contraction saves energy: the power of a contraction is the product of force and velocity. If myosin is dephosphorylated while bound to actin, the cross-bridge stays in place: the <b>latch bridge</b>. Tension remains high without additional ATP consumption; latch bridges are common in sphincters, which must remain tonically active for long periods. [[K1 s. 251]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d56-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF questions cover the distribution of the two types and how they differ in their gap junctions, structural differences from skeletal muscle (troponin, T-tubule, caveola, SR), the four excitation pathways of single-unit smooth muscle and the slow-wave frequencies, Ca²⁺ channels, calmodulin, MLCK, caldesmon and calponin, speed of contraction and the latch bridge. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz56-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz56-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz56-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d56-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How does smooth muscle differ from skeletal muscle? Describe excitation–contraction coupling in smooth muscle and explain how sphincters maintain tension with little energy."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition and location.</b> Autonomically innervated, involuntary, non-striated; uterus, arteries, airways, GI tract. Clinical: uterine atony causes postpartum haemorrhage. [[K1 s. 249]]</li>
    <li><b>Two types.</b> Single-unit: viscera and most vessels, gap junctions, simultaneous contraction. Multi-unit: large elastic arteries, trachea, iris; no gap junctions, similar to a motor unit. [[K1 s. 249]]</li>
    <li><b>Structural differences.</b> Small, spindle-shaped, one nucleus; no sarcomeres and no troponin, tropomyosin present; caveolae instead of T-tubules; poorly developed SR. [[K1 s. 249]]</li>
    <li><b>Excitation.</b> If net depolarisation reaches threshold, contraction follows. Single-unit: autonomic nerve (sympathetic/parasympathetic, opposed), circulating molecules, stretch (myogenic response, peristalsis), pacemaker (Cajal cells; duodenum ≈ 12/min, colon 3/min). [[K1 s. 250]]</li>
    <li><b>Excitation–contraction coupling.</b> Ca²⁺ enters through voltage-, ligand- and stretch-gated channels, with a small SR contribution. Ca²⁺–calmodulin → MLCK (light chain phosphorylation), caldesmon (tropomyosin slides), calponin (ATPase inhibition). [[K1 s. 250]]</li>
    <li><b>Speed.</b> The same cross-bridge cycle; up to 10 times slower, up to 30 times longer, equal tension. Reasons: a slow action potential and slow changes in Ca²⁺ concentration, the need for phosphorylation, a slow cycle; relaxation is slow because Ca²⁺ is removed slowly. [[K1 s. 251]]</li>
    <li><b>Energy economy.</b> Power = force × velocity: slow contraction uses little energy. Latch bridge: dephosphorylated myosin stays bound, tension is maintained without ATP consumption; sphincters. [[K1 s. 251]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a smooth muscle cell: caveolae and three kinds of Ca²⁺ channel in the membrane, a small SR inside. Add arrows for Ca²⁺ → calmodulin → MLCK → phosphorylated myosin → actin; beside it add the caldesmon and calponin branches. Below, draw the tension–time curves of skeletal and smooth muscle: the same peak, slow and long in smooth muscle. [[K1 s. 250–251]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Which proteins fulfil the role of troponin in smooth muscle? What is the myogenic response in arteries? Where are single-unit and multi-unit smooth muscle found? Why does smooth muscle relax slowly? Why does the latch bridge not consume ATP? All the answers are in the sections above. [[K1 s. 249–251]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d56-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Single-unit smooth muscle contracts simultaneously through gap junctions; in multi-unit muscle a nerve branch goes to every cell. [[K1 s. 249]]</li>
    <li>Smooth muscle has no sarcomeres, troponin or T-tubules; it has caveolae, and the SR is poorly developed. [[K1 s. 249]]</li>
    <li>Single-unit smooth muscle is excited by nerves, circulating molecules, stretch and pacemaker activity; multi-unit muscle only by nerves. [[K1 s. 250]]</li>
    <li>Ca²⁺ mostly enters from outside and binds calmodulin; it acts through MLCK, caldesmon and calponin. [[K1 s. 250]]</li>
    <li>Contraction is up to 10 times slower and up to 30 times longer; tension equals that of skeletal muscle. [[K1 s. 251]]</li>
    <li>The latch bridge maintains tension without ATP consumption; this is how sphincters work. [[K1 s. 251]]</li>
    <li>Uterine atony is a common cause of postpartum haemorrhage. [[K1 s. 249]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="56"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/ek55">← Supplementary lesson · Spinal reflexes, muscle tone and posture</a>
    <a href="#/dersler/fizyoloji/57">Next: Chapter 57 · Cardiac muscle →</a>
  </nav>
</section>`,
};
