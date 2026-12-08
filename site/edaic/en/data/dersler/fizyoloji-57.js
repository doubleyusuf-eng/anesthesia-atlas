/* Fizyoloji Bölüm 57 · Kalp kası (K1 İngilizce baskı s. 252–261).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz57-1'] = {
  no: 1, kok: 'Regarding the resting membrane potential and action potential of a ventricular myocyte:', kagit: 'Paper A · physiology, Chapter 57', kaynak: '[[K1 s. 252–255]]',
  onermeler: [
    { t: 'Resting K⁺ permeability is provided by constitutively open two-pore-domain K⁺ leak channels, as in the neurone.', d: false, n: 'False. In the myocyte, K⁺ permeability is provided by inward rectifier K⁺ (Kir) channels, which are open at negative potentials and close with depolarisation; leak channels are specific to the neurone. [[K1 s. 252]]' },
    { t: 'In phase 0 the threshold is about −65 mV; Na⁺ entry opens more Na⁺ channels and amplifies itself.', d: true, n: 'True. This positive feedback depolarises the membrane to about +20 mV. [[K1 s. 253]]' },
    { t: 'The brief repolarisation in phase 1 is produced by inactivation of Na⁺ channels and the transient outward current (Ito) through fast voltage-gated K⁺ channels.', d: true, n: 'True. Together the two events create a brief repolarisation notch. [[K1 s. 253]]' },
    { t: 'Throughout the plateau, Kir channels stay open and pull the membrane towards the RMP.', d: false, n: 'False. Kir channels close with depolarisation; the outward current during the plateau is carried by slow delayed rectifier K⁺ channels. Kir reopens at the end of phase 3. [[K1 s. 253]]' },
    { t: 'Phase 2 corresponds to the ST segment of the ECG and phase 3 to the T wave.', d: true, n: 'True. The combined electrical activity of phases 0 and 1 in the septum and ventricular wall also produces the QRS complex. [[K1 s. 254–255]]' },
  ],
};
VERI.sorular['fiz57-2'] = {
  no: 2, kok: 'Refractory periods, pacemaker cells and the conducting system:', kagit: 'Paper A · physiology, Chapter 57', kaynak: '[[K1 s. 255–257]]',
  onermeler: [
    { t: 'The absolute refractory period of the cardiac action potential is about 200 ms.', d: true, n: 'True. The long plateau makes the ARP much longer than in a nerve fibre. A second impulse can arise only when contraction is almost over. [[K1 s. 255]]' },
    { t: 'In the relative refractory period, no new action potential can be initiated however strong the stimulus.', d: false, n: 'False. This is the definition of the absolute refractory period; in the relative refractory period an action potential can be initiated by a stronger-than-normal stimulus. [[K1 s. 255]]' },
    { t: 'The threshold potential of the SA node cell is about −65 mV.', d: false, n: 'False. In the SA node the threshold is about −40 mV; −65 mV is the threshold of the working myocyte. [[K1 s. 253, 256]]' },
    { t: 'The anterior internodal tract (Bachmann\'s tract) also carries the impulse to the left atrium via Bachmann\'s bundle.', d: true, n: 'True. The middle tract is Wenckebach\'s tract and the posterior tract is Thorel\'s tract. [[K1 s. 257]]' },
    { t: 'Purkinje fibres run through the full thickness of the ventricular wall and end beneath the epicardium.', d: false, n: 'False. Purkinje fibres end just beneath the endocardium; the myocytes then conduct the impulse onwards. [[K1 s. 257]]' },
  ],
};
VERI.sorular['fiz57-3'] = {
  no: 3, kok: 'Excitation–contraction coupling, autonomic effects and clinical points:', kagit: 'Paper A · physiology, Chapter 57', kaynak: '[[K1 s. 258–261]]',
  onermeler: [
    { t: 'In cardiac muscle, Ca²⁺ release from the SR is initiated by a physical link between the DHPR and the RyR.', d: false, n: 'False. Both receptors are present but there is no physical link between them; Ca²⁺ entering through the L-type channel opens the RyR (Ca²⁺-induced Ca²⁺ release). [[K1 s. 258]]' },
    { t: 'The Na⁺/Ca²⁺ exchanger removes one Ca²⁺ ion from the cell in exchange for three Na⁺ ions, and this is secondary active transport.', d: true, n: 'True. It takes its energy from the low intracellular Na⁺ concentration maintained by the Na⁺/K⁺-ATPase. [[K1 s. 258]]' },
    { t: 'With vagal stimulation, the Gαi subunit inhibits adenylate cyclase; cAMP falls and the slope of the pacemaker potential decreases.', d: true, n: 'True. The Gβγ subunit, in turn, opens G protein-coupled inward rectifier K⁺ channels and hyperpolarises the membrane. [[K1 s. 259]]' },
    { t: 'With bupivacaine, signs of cardiotoxicity can appear before signs of CNS toxicity.', d: true, n: 'True. For this reason there may be no "warning" before circulatory collapse. [[K1 s. 261]]' },
    { t: 'In the transplanted heart, atropine does not increase HR; isoprenaline can be used to increase HR.', d: true, n: 'True. Atropine is a competitive antagonist of the M2 ACh receptor; with no parasympathetic innervation there is no ACh for it to antagonise. [[K1 s. 261]]' },
  ],
};

const D57_NAV = [
  ['d57-yapi', 'Structure'], ['d57-dmp', 'RMP and differences from nerve'], ['d57-faz', 'The five phases'], ['d57-refrakter', 'Refractory periods'],
  ['d57-aritmi', 'Antiarrhythmics'], ['d57-pace', 'Pacemaker potential'], ['d57-iletim', 'Conducting system'], ['d57-euk', 'Excitation–contraction coupling'],
  ['d57-ots', 'Autonomic effects'], ['d57-lat', 'LA toxicity'], ['d57-nakil', 'Heart transplant'],
  ['d57-p1', 'Part I'], ['d57-p2', 'Part II'], ['d57-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/57'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Chapter 57', baslik: 'Cardiac muscle',
  lede: 'Cardiac muscle is striated like skeletal muscle, involuntary like smooth muscle, and works as a single unit through gap junctions. Three features set it apart: an action potential with a long plateau, pacemaker cells that fire spontaneously, and Ca²⁺-induced Ca²⁺ release. [[K1 s. 252–258]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D57_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d57-yapi">
  <h2>Structure: three cell types, two related muscles</h2>
  <p class="intro">The heart's job is to pump blood into the vascular system; to do this, cardiomyocytes are specialised to generate activity spontaneously (automaticity), to conduct that impulse and to respond to it by contracting. [[K1 s. 252]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cardiac cells and related muscles</h3></div>
    <div data-viz="f57_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Atrial and ventricular myocytes.</b> Both contract and conduct the action potential. Touch a cell or a feature. [[K1 s. 252]]</p>
    <p class="viz-foot">Schematic drawing; cell sizes and filament numbers are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Pacemaker and conducting cells are excitable but do not contract. Pacemaker cells lie in the sinoatrial (SA) and atrioventricular (AV) nodes and generate the action potential spontaneously; the conducting cells, the Purkinje fibres, spread it to the ventricles. [[K1 s. 252]]</p>
    <p>Two features are shared with skeletal muscle: the <b>striated appearance</b>, from regular rows of thick and thin filaments in the sarcoplasm, and the <b>sarcotubular system</b> (T tubules and sarcoplasmic reticulum, SR, in the ventricular myocyte; often less well developed than in skeletal muscle). Two features are shared with smooth muscle: <b>involuntary control</b> (the autonomic nervous system, ANS, and endocrine axes regulate myocyte function) and <b>gap junctions</b>. These low-resistance electrical connections, made of connexin channels, spread the action potential rapidly through the myocardium; the myocytes contract as a single unit, a <b>functional syncytium</b>. [[K1 s. 252]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-dmp">
  <h2>Resting membrane potential and differences from nerve</h2>
  <p class="intro">As in the neurone, the resting membrane potential (RMP) of the myocyte arises from two things: the large K⁺ and Na⁺ concentration differences between the inside and outside of the cell, and the greater permeability of the resting membrane to K⁺ than to Na⁺. [[K1 s. 252]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>RMP and action potential by region</h3></div>
    <div data-viz="f57_dmp"></div>
    <p class="viz-cap" aria-live="polite"><b>Ventricular myocyte.</b> RMP −90 mV; the action potential lasts 200–400 ms and has a long plateau. Select a region. [[K1 s. 252–253]]</p>
    <p class="viz-foot">Curves are schematic; RMP values and durations are from the book. The detail of the SA node curve is in the "Pacemaker potential" section.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The difference lies in the K⁺ channel. In the neurone, K⁺ permeability is provided by constitutively open leak channels (two-pore-domain K⁺ channels). In the myocyte it is provided by <b>inward rectifier K⁺ channels (Kir)</b>: open at negative potentials, closed by depolarisation. In both cells K⁺ moves out down its electrochemical gradient and the inside of the cell stays negative relative to the outside. [[K1 s. 252]]</p>
    <p>RMP varies by region: about −50 mV and unstable in the SA node, −70 mV in the atrial myocyte, −90 mV in the Purkinje fibre and ventricular myocyte; so in the ventricle it is more negative than in the neurone (−70 mV). The nerve action potential is a single spike lasting 1–2 ms in which Ca²⁺ plays no part. In the heart the shape ranges from the triangular wave of the atrium to the long plateau of the ventricle and Purkinje fibres; Ca²⁺ entry creates the plateau and the long duration. [[K1 s. 252–253]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-faz">
  <h2>The five phases of the ventricular action potential</h2>
  <p class="intro">The action potential passes through five phases (0–4) as channels open and close in sequence; the long plateau is maintained by the balance between inward Ca²⁺ current and outward K⁺ current. [[K1 s. 253]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Phases, channels and ion permeabilities</h3></div>
    <div data-viz="f57_faz"></div>
    <p class="viz-cap" aria-live="polite"><b>Phase 4 · electrical diastole.</b> K⁺ efflux through Kir channels holds the membrane at −90 mV; K⁺ permeability exceeds that of Na⁺ and Ca²⁺. Press "Next". [[K1 s. 253]]</p>
    <p class="viz-foot">Schematic; permeability curves are relative and on a logarithmic scale. Voltage and duration values are from the book.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Phase</th><th>What happens</th><th>Duration · ECG</th></tr></thead>
    <tbody>
      <tr><td><b>0</b> · rapid depolarisation</td><td>Local currents arriving from neighbouring myocytes through gap junctions bring the membrane to threshold (≈ −65 mV). Fast voltage-gated Na⁺ channels open; Na⁺ entry opens more channels (positive feedback). The membrane rises to ≈ +20 mV. [[K1 s. 253]]</td><td rowspan="2">Phases 0 + 1: 1–2 ms (as long as the nerve action potential); their combined electrical activity in the septum and ventricular wall produces the QRS complex [[K1 s. 254]]</td></tr>
      <tr><td><b>1</b> · early rapid repolarisation</td><td>Na⁺ channels inactivate and Na⁺ permeability falls rapidly; fast voltage-gated K⁺ channels open transiently (transient outward current, I<sub>to</sub>). The result is a brief repolarisation. [[K1 s. 253]]</td></tr>
      <tr><td><b>2</b> · plateau</td><td><b>Inward current:</b> L-type Ca²⁺ channels open slowly after depolarisation; Ca²⁺ moves from the ECF, where the ionised Ca²⁺ concentration is ≈ 1.2 mmol/L, into the ICF, where it is much lower (≈ 500 nmol/L). <b>Outward current:</b> Kir channels have closed and slow delayed rectifier K⁺ channels open. The net current is inward and sustains the plateau. [[K1 s. 253]]</td><td>≈ 200 ms · ST segment [[K1 s. 253, 255]]</td></tr>
      <tr><td><b>3</b> · repolarisation</td><td>Ca²⁺ channels progressively inactivate and the inward Ca²⁺ current falls. Rapid and slow delayed rectifier K⁺ channels carry the outward current (I<sub>Kr</sub>, I<sub>Ks</sub>); as the membrane becomes more negative, Kir reopens and increases K⁺ efflux. The membrane returns to the RMP. [[K1 s. 253]]</td><td>≈ 50 ms · T wave [[K1 s. 255]]</td></tr>
      <tr><td><b>4</b> · electrical diastole</td><td>K⁺ efflux through Kir holds the membrane at the RMP. The small net Na⁺, K⁺ and Ca²⁺ fluxes that occur during the action potential are corrected by the Na⁺/K⁺-ATPase and the Na⁺/Ca²⁺ exchanger. [[K1 s. 253]]</td><td>—</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>At a heart rate (HR) of 75/min the ventricular action potential lasts ≈ 250 ms. The duration shortens as HR rises: at 200/min it is only ≈ 150 ms. For this reason the QT interval is corrected (QTc) so that it can be compared at different rates. [[K1 s. 254–255]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-refrakter">
  <h2>Refractory periods and their relation to contraction</h2>
  <p class="intro">The long plateau gives the heart a long absolute refractory period; because a new action potential can arise only when contraction is almost over, cardiac muscle cannot be tetanised. [[K1 s. 255]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>When do you give the second stimulus?</h3></div>
    <div data-viz="f57_refrakter"></div>
    <p class="viz-cap" aria-live="polite"><b>Stimulus at 100 ms: absolute refractory period.</b> However strong the stimulus, no new action potential arises. Drag the stimulus. [[K1 s. 255]]</p>
    <p class="viz-foot">Schematic; period boundaries and the tension curve are drawn to the approximate durations in the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Absolute refractory period (ARP):</b> after depolarisation, fast Na⁺ channels inactivate and cannot return to the resting state until the membrane has repolarised. Because the plateau is long, the ARP is ≈ 200 ms, far longer than in nerve. A short ARP could lead to tetany in cardiac muscle, which is incompatible with diastolic filling. <b>Relative refractory period (RRP):</b> a new action potential can be initiated, but a stronger-than-normal stimulus is needed. [[K1 s. 255]]</p>
    <p>Contraction begins shortly after depolarisation and lasts until ≈ 50 ms after repolarisation has finished; in total ≈ 300 ms. [[K1 s. 258]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-aritmi">
  <h2>Clinical relevance: antiarrhythmic drugs</h2>
  <p class="intro">The Singh–Vaughan Williams classification divides antiarrhythmics into four classes by their ionic mechanism; Class V was added later for drugs whose mechanism does not resemble these. [[K1 s. 255]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Where does each class act on the action potential?</h3></div>
    <div data-viz="f57_vw"></div>
    <p class="viz-cap" aria-live="polite"><b>Class I · Na⁺ channel blockers.</b> They slow phase 0: membrane excitability and conduction velocity fall. Select a class. [[K1 s. 256]]</p>
    <p class="viz-foot">Schematic; the curve changes show direction, not magnitude.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Class</th><th>Mechanism</th><th>Example</th><th>Use</th><th>Physiological effect</th></tr></thead>
    <tbody>
      <tr><td><b>I</b></td><td>Na⁺ channel blockers</td><td></td><td></td><td>↓ membrane excitability and conduction velocity</td></tr>
      <tr><td>IA</td><td>Intermediate kinetics</td><td>Quinidine, procainamide</td><td>AF, SVT</td><td>↑ APD and ERP</td></tr>
      <tr><td>IB</td><td>Fast kinetics</td><td>Lidocaine</td><td>Digoxin toxicity (VF)</td><td>↓ APD and ERP</td></tr>
      <tr><td>IC</td><td>Slow kinetics</td><td>Flecainide</td><td>AF, SVT</td><td>APD normal</td></tr>
      <tr><td><b>II</b></td><td>β-blockers</td><td>Propranolol, bisoprolol</td><td>VT, AF, SVT</td><td>↓ sympathetic effect and AV node conduction</td></tr>
      <tr><td><b>III</b></td><td>K⁺ channel blockers</td><td>Amiodarone, sotalol</td><td>VT, AF, SVT, (VF)</td><td>↑ APD and ERP</td></tr>
      <tr><td><b>IV</b></td><td>Ca²⁺ channel blockers</td><td>Verapamil</td><td>AF, SVT</td><td>↓ AV node conduction without changing the sympathetic effect</td></tr>
      <tr><td rowspan="3"><b>V</b></td><td rowspan="3">Others</td><td>Adenosine</td><td>SVT</td><td>↓ AV node conduction</td></tr>
      <tr><td>Digoxin</td><td>AF</td><td>↓ AV node conduction and HR</td></tr>
      <tr><td>MgSO₄</td><td>TdP</td><td>↓ Ca²⁺ entry and EAD</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">APD: action potential duration; ERP: effective refractory period; EAD: early afterdepolarisation; TdP: torsades de pointes (polymorphic VT); VF: ventricular fibrillation. [[K1 s. 256]]</p>
  <div class="blk-body" style="margin-top:12px">
    <p>Few drugs fit a single class: flecainide (IC) also blocks K⁺ channels, amiodarone (III) also blocks Na⁺ and Ca²⁺ channels, and sotalol (III) is also a β-blocker. Few drugs are effective in ventricular fibrillation; for this reason cardioversion is required. [[K1 s. 255]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The Vaughan Williams classification was updated by Lei and colleagues in 2018: Class 0 was added for HCN channel blockers (ivabradine) and the classes were extended up to VII.</div>
</section>

<section class="wrap blk ders-sec" id="d57-pace">
  <h2>Pacemaker cells and the pacemaker potential</h2>
  <p class="intro">Pacemaker cells are specialised myocytes that generate action potentials spontaneously and at regular intervals; the rate they produce determines how often the heart contracts. [[K1 s. 255]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>One cycle in the SA node: which channel, when?</h3></div>
    <div data-viz="f57_pace"></div>
    <p class="viz-cap" aria-live="polite"><b>Phase 4 · HCN channels open.</b> Na⁺ entry slightly exceeds K⁺ efflux; the membrane depolarises slowly from −60 mV. Press play. [[K1 s. 256]]</p>
    <p class="viz-foot">Schematic; voltage values are from the book, the time axis is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Sites that can act as pacemakers: the <b>SA node</b> (junction of the superior vena cava and right atrium), the <b>AV node</b> (between the atrial septum and the tricuspid valve, just above the opening of the coronary sinus), the <b>bundle of His</b> (interventricular septum) and the <b>Purkinje fibres</b>. Because the SA node fires at a higher rate than the others, it normally determines HR. [[K1 s. 256]]</p>
    <p>The <b>pacemaker potential</b> is the spontaneous drift of the membrane in the SA node from about −60 mV to threshold (≈ −40 mV); the rate of drift determines HR, and this property is called <b>automaticity</b>. This drift was historically attributed to the "funny" current, I<sub>f</sub>; today it is explained by Na⁺ entry exceeding K⁺ efflux. [[K1 s. 256]]</p>
    <p>Two currents play a part. Hyperpolarisation-activated cyclic nucleotide-gated (<b>HCN</b>) channels are permeable to both Na⁺ and K⁺ and open with the hyperpolarisation after the action potential. When the membrane reaches ≈ −50 mV, <b>T-type (transient) Ca²⁺ channels</b> open; Ca²⁺ entering the ICF (≈ 500 nmol/L) from the ECF (≈ 1.2 mmol/L) accelerates depolarisation. At threshold, L-type Ca²⁺ channels open and produce phase 0; then HCN and Ca²⁺ channels close and voltage-gated K⁺ channels open (phase 3). [[K1 s. 256–257]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-iletim">
  <h2>Conducting system</h2>
  <p class="intro">Simultaneous contraction of the ventricular myocytes depends on an efficient conducting system; the action potential arising in the SA node reaches the ventricles by a defined route. [[K1 s. 257]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From the SA node to the ventricular myocyte</h3></div>
    <div data-viz="f57_iletim"></div>
    <p class="viz-cap" aria-live="polite"><b>SA node.</b> The impulse arises here and travels to the AV node along three internodal tracts. Press play or touch a structure. [[K1 s. 257]]</p>
    <p class="viz-foot">Schematic cross-section of the heart; conduction times are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Internodal tracts:</b> anterior (Bachmann's tract; it also carries the impulse to the left atrium via Bachmann's bundle), middle (Wenckebach's tract) and posterior (Thorel's tract). The <b>AV node</b> is the only physiological pathway between the atria and the ventricles; the rest of the junction is insulated by the annulus fibrosus. The AV node delays conduction, giving the atria time to contract; this delay accounts for most of the PR interval. [[K1 s. 257]]</p>
    <p>The <b>bundle of His</b> divides into right and left bundle branches shortly after leaving the AV node; the left bundle divides into the left anterior and left posterior fascicles. The branches form the <b>Purkinje fibres</b>, which spread the impulse rapidly to both ventricles, synchronising contraction, and end just beneath the endocardium. From there the myocytes take over conduction: they are joined end to end by <b>intercalated discs</b> and contract as a functional syncytium; the <b>gap junctions</b> beside the discs pass the action potential from one myocyte to the next. [[K1 s. 257–258]]</p>
  </div>
  <div class="card" style="margin-top:12px"><span class="tag clin">Clinical relevance · accessory pathways</span>
    <p style="margin-top:8px">Congenital accessory pathways between the atria and ventricles ("bundle of Kent") can let the impulse bypass the AV node; the resulting arrhythmias are called <b>Wolff–Parkinson–White syndrome</b>. Similar pathways within the AV node itself cause <b>AV nodal re-entrant tachycardia</b>. [[K1 s. 257]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-euk">
  <h2>Excitation–contraction coupling, contraction and relaxation</h2>
  <p class="intro">In cardiac muscle, intracellular Ca²⁺ rises not through a physical link between the T tubule, DHPR and RyR, as in skeletal muscle, but through <b>Ca²⁺-induced Ca²⁺ release</b>. [[K1 s. 258]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The journey of Ca²⁺: from entry to reuptake</h3></div>
    <div data-viz="f57_euk"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Depolarisation.</b> In the ventricular myocyte, the action potential travels deep into the cell along the T tubules. Press "Next". [[K1 s. 258]]</p>
    <p class="viz-foot">Schematic; channel and pump numbers are representative. Ca²⁺ concentrations are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Membrane structure differs in the two myocyte types. The T tubules of the <b>ventricular myocyte</b> contain L-type Ca²⁺ channels (DHPR) and carry the action potential deep into the cell. In the <b>atrial myocyte</b> the L-type channels lie in the surface membrane, and membrane area is increased by small invaginations called caveolae. In both, depolarisation opens L-type channels; Ca²⁺ enters the sarcoplasm from the ECF and opens the RyR in the SR, and the SR releases Ca²⁺. So both the DHPR and the RyR are at work, but there is no physical link between them. [[K1 s. 258]]</p>
    <p>What follows is the ATP-dependent cross-bridge cycle of skeletal muscle: Ca²⁺ binds troponin C, tropomyosin rolls deeper into the groove between the actin filaments, myosin binding sites are exposed, cross-bridges form and the myosin head pulls actin towards the centre of the sarcomere in the power stroke. The cycle continues until cytoplasmic Ca²⁺ falls during repolarisation. [[K1 s. 258]]</p>
    <p>Contraction ends with active removal of Ca²⁺: Ca²⁺ dissociates from troponin C, tropomyosin covers the binding site again, and relaxation occurs. In diastole intracellular Ca²⁺ is very low (≈ 0.1 μmol/L); three mechanisms ensure this: the <b>plasma membrane Ca²⁺-ATPase</b> (pumps out using ATP; primary active transport), the <b>Na⁺/Ca²⁺ exchanger</b> (removes 1 Ca²⁺ against its gradient in exchange for 3 Na⁺ entering; its energy comes from the low intracellular Na⁺ maintained by the Na⁺/K⁺-ATPase: secondary active transport) and the <b>sarcoplasmic/endoplasmic reticulum Ca²⁺-ATPase</b> (takes Ca²⁺ back into the SR using ATP). Diastolic relaxation is therefore also ATP-dependent. [[K1 s. 258]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book gives intracellular ionised Ca²⁺ during the plateau as ≈ 500 nmol/L, while the diastolic value is ≈ 0.1 μmol/L (100 nmol/L). The correct value for resting cytoplasmic Ca²⁺ is ≈ 100 nmol/L; 500 nmol/L should be read only as an indication of how large the gradient is.</div>
</section>

<section class="wrap blk ders-sec" id="d57-ots">
  <h2>How the autonomic nervous system regulates the heart</h2>
  <p class="intro">Thanks to HCN channels the heart generates action potentials without the nervous system; the ANS and endocrine axes regulate rate (chronotropy) and force of contraction (inotropy). [[K1 s. 258–259]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Vagal and sympathetic: the slope of the pacemaker potential</h3></div>
    <div data-viz="f57_ots"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest · vagal tone.</b> The intrinsic rate of the SA node is 90–120/min; continuous vagal discharge lowers HR to 60–80/min. Select a state. [[K1 s. 259]]</p>
    <p class="viz-foot">Schematic; the HR with sympathetic stimulation is representative (the book gives no figure). Other HR ranges are from the book.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Parasympathetic</th><th>Sympathetic</th></tr></thead>
    <tbody>
      <tr><td><b>Fibres</b></td><td>The right vagus goes to the SA node and the left vagus to the AV node; atrial muscle is innervated, ventricular muscle is not (little effect on force of contraction). [[K1 s. 259]]</td><td>Postganglionic fibres from the upper thoracic sympathetic chain (mostly T1–T3); noradrenaline is released at the endings and adrenaline from the adrenal medulla. [[K1 s. 259]]</td></tr>
      <tr><td><b>Receptor</b></td><td>ACh released by the postganglionic neurone binds an inhibitory G protein-coupled receptor; the G protein dissociates into Gαi and Gβγ subunits. [[K1 s. 259]]</td><td>β1-adrenergic receptor (G protein-coupled): intracellular cAMP and protein kinase A increase. [[K1 s. 259]]</td></tr>
      <tr><td><b>HR</b></td><td>Negative chronotropy: Gαi inhibits adenylate cyclase → cAMP ↓ → HCN less open → Na⁺ entry ↓ → pacemaker slope ↓. Gβγ opens G protein-coupled inward rectifier K⁺ channels → K⁺ efflux → hyperpolarisation. [[K1 s. 259]]</td><td>Positive chronotropy: cAMP opens HCN channels → Na⁺ entry ↑ → slope ↑ → threshold reached sooner. [[K1 s. 259]]</td></tr>
      <tr><td><b>AV node</b></td><td>Conduction velocity ↓, AV delay ↑; strong activity can block conduction completely. [[K1 s. 259]]</td><td>Conduction velocity ↑ (the opposite of parasympathetic). [[K1 s. 259]]</td></tr>
      <tr><td><b>Myocyte</b></td><td>No effect in the ventricle. [[K1 s. 259]]</td><td>Positive inotropy: PKA phosphorylates L-type Ca²⁺ channels → Ca²⁺ entry in the plateau ↑ → force of contraction ↑. APD shortens: PKA increases opening of delayed rectifier K⁺ channels in phase 3. [[K1 s. 259]]</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>If AV node conduction stops completely, pacemaker cells in the bundle of His and Purkinje system fire at a much lower rate, 15–40/min: a <b>ventricular escape rhythm</b>. [[K1 s. 259]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Clinically, an escape rhythm arising from the bundle of His (junctional) is usually 40–60/min, and a ventricular escape rhythm arising from the Purkinje system 20–40/min. The book's range of 15–40/min fits the latter better.</div>
</section>

<section class="wrap blk ders-sec" id="d57-lat">
  <h2>Clinical relevance: local anaesthetic toxicity</h2>
  <p class="intro">Local anaesthetics very effectively block the fast voltage-gated Na⁺ channels of peripheral nerves; because similar channels are present in CNS neurones and cardiac myocytes, toxicity has been recognised for more than 100 years. [[K1 s. 259]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>As plasma concentration rises: CNS first, or heart first?</h3></div>
    <div data-viz="f57_lat"></div>
    <p class="viz-cap" aria-live="polite"><b>Excitatory phase.</b> Na⁺ channels in inhibitory interneurones are blocked: tinnitus, perioral numbness, seizures. Increase the concentration. [[K1 s. 260]]</p>
    <p class="viz-foot">Schematic; the concentration axis is relative and the book gives no threshold values. The sequence and drug differences are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Toxicity falls under three headings. <b>Immunological:</b> allergy, especially to ester local anaesthetics; their metabolite para-aminobenzoic acid is highly allergenic. The allergy may be local (urticaria) or systemic (anaphylaxis). <b>CNS toxicity:</b> first an excitatory phase (blockade of inhibitory interneurones), then a depressive phase as excitatory interneurones are also blocked: coma, respiratory depression. <b>Cardiac toxicity:</b> K⁺ and Ca²⁺ channels are blocked as well as Na⁺ channels; the first signs are direct myocardial depression and bradycardia, and at higher concentrations refractory ventricular fibrillation. [[K1 s. 260]]</p>
    <p>Ion channels are <b>stereospecific</b>: one enantiomer is much more toxic than the other. Levobupivacaine, the pure S-enantiomer of bupivacaine, has lower cardiac and CNS toxicity than racemic bupivacaine. <b>Bupivacaine</b> is markedly more cardiotoxic than other local anaesthetics, and cardiac signs may precede CNS signs, so there may be no "warning" before circulatory collapse. The cause is its high affinity for cardiac Na⁺ channels and its binding to Ca²⁺ channels, which prevents Ca²⁺ release from the SR. [[K1 s. 261]]</p>
    <p>Alongside supportive treatment, the specific treatment is <b>Intralipid®</b>. It is thought to act as a "lipid sink", drawing lipophilic bupivacaine out of the plasma and away from cardiac ion channels; this mechanism has recently been disputed. [[K1 s. 261]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-nakil">
  <h2>Clinical relevance: heart transplantation</h2>
  <p class="intro">The transplanted heart is denervated: it has neither sympathetic nor parasympathetic innervation. At rest this is well tolerated; automaticity, intrinsic regulation through Starling's law and circulating adrenaline maintain cardiac function. [[K1 s. 261]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Normal heart and transplanted heart: two responses to the same stimulus</h3></div>
    <div data-viz="f57_nakil"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> Because vagal tone is lost, the resting HR of the transplanted heart is ≈ 100/min. Select a state. [[K1 s. 261]]</p>
    <p class="viz-foot">Schematic; the shape of the HR curves is representative, and only the resting value of ≈ 100/min is from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Physiological consequences:</b> loss of vagal tone (resting HR ≈ 100/min); loss of cardiovascular reflexes (there is no usual response to laryngoscopy or peritoneal traction; the fall in systemic vascular resistance caused by anaesthetic drugs is poorly tolerated, and severe hypotension may develop if preload is not maintained); a blunted response to exercise (HR rises slowly with exercise and falls slowly with rest; normally the change is rapid). This slow response is mediated by β1 receptors responding to circulating catecholamines released from the adrenal medulla; the Bainbridge reflex may also contribute. [[K1 s. 261]]</p>
    <p><b>Pharmacological consequences:</b> atropine and glycopyrronium are ineffective; they are competitive antagonists of the M2 ACh receptor and there is no ACh to antagonise. Isoprenaline can be used to increase HR. The effect of adrenaline and noradrenaline is increased: sympathetic denervation increases the number of β1 receptors (up-regulation). [[K1 s. 261]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-p1">
  <h2>In Part I</h2>
  <p class="intro">What MTFs ask: regional RMP values and Kir channels, the channels of the five phases and their ECG equivalents, ARP and RRP, the Vaughan Williams classes, the pacemaker potential and HCN, conduction pathways, Ca²⁺-induced Ca²⁺ release and Ca²⁺ reuptake, the mechanism of vagal and sympathetic effects, LA toxicity, and the drug responses of the transplanted heart. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz57-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz57-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz57-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d57-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Can you draw the action potential of the ventricular myocyte and describe its phases? How does the action potential of the SA node cell differ from this, and how does the autonomic nervous system change it?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>RMP.</b> K⁺ and Na⁺ concentration differences + high K⁺ permeability through Kir channels; ventricle and Purkinje −90, atrium −70, SA node ≈ −50 mV and unstable. [[K1 s. 252]]</li>
    <li><b>Phases 0–1.</b> Threshold ≈ −65 mV; fast Na⁺ channels, positive feedback, ≈ +20 mV; Na⁺ inactivation + I<sub>to</sub>. Total 1–2 ms, QRS. [[K1 s. 253–254]]</li>
    <li><b>Phases 2–4.</b> Plateau ≈ 200 ms: L-type Ca²⁺ inward, slow delayed rectifier K⁺ outward, Kir closed (ST). Phase 3 ≈ 50 ms: Ca²⁺ inactivation, I<sub>Kr</sub>/I<sub>Ks</sub>, Kir reopens (T). Phase 4: Kir, Na⁺/K⁺-ATPase, Na⁺/Ca²⁺ exchanger. [[K1 s. 253–255]]</li>
    <li><b>Significance.</b> ARP ≈ 200 ms → no tetany, diastolic filling preserved; a strong stimulus is needed in the RRP. At HR 75/min APD ≈ 250, at 200/min ≈ 150 ms → QTc. [[K1 s. 254–255]]</li>
    <li><b>SA node.</b> Unstable −60 mV; HCN (Na⁺ entry &gt; K⁺ efflux), T-type Ca²⁺ at −50 mV, threshold −40 mV; phase 0 L-type Ca²⁺, phase 3 K⁺. Slope = HR = automaticity. [[K1 s. 256–257]]</li>
    <li><b>Vagus.</b> ACh → Gαi (cAMP ↓, slope ↓) + Gβγ (K⁺ channel, hyperpolarisation); intrinsic 90–120 → 60–80/min; AV delay ↑. [[K1 s. 259]]</li>
    <li><b>Sympathetic.</b> β1 → cAMP/PKA: slope ↑, L-type Ca²⁺ channel phosphorylation (inotropy), delayed rectifier ↑ (APD shortens), AV conduction ↑. [[K1 s. 259]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. On the same voltage axis (−90 to +20 mV) draw the ventricular action potential, number the phases 0–4, mark the threshold (−65 mV) and write the channel name at each phase. Beside it add the SA node potential (phase 4 sloping from −60 to −40 mV); show the vagal and sympathetic effects with flatter and steeper slopes. [[K1 s. 253–260]]</div>
    <div class="note plain"><b>Likely follow-up questions.</b> Why is cardiac muscle not tetanised? How does the cardiac action potential differ from the nerve action potential? How does contraction start and how does it end? What is the function of the AV node? Why is bupivacaine more cardiotoxic? How would you treat bradycardia in a transplanted heart? The answers to all of these are in the sections above. [[K1 s. 255–261]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Cardiac muscle is striated with a sarcotubular system (like skeletal muscle), involuntary and forms a functional syncytium through gap junctions (like smooth muscle). [[K1 s. 252]]</li>
    <li>Kir channels set the RMP: ventricle and Purkinje −90, atrium −70, SA node ≈ −50 mV. [[K1 s. 252]]</li>
    <li>Ventricular action potential: phase 0 by Na⁺, phase 1 by I<sub>to</sub>, a plateau of ≈ 200 ms by L-type Ca²⁺, phase 3 by delayed rectifier K⁺; it shortens as HR rises. [[K1 s. 253–255]]</li>
    <li>The ARP lasts ≈ 200 ms and contraction ≈ 300 ms; a second impulse arises only when contraction is almost over, so the heart cannot be tetanised. [[K1 s. 255, 258]]</li>
    <li>In the SA node, HCN and T-type Ca²⁺ currents carry the membrane from −60 to the −40 mV threshold; the slope determines HR. [[K1 s. 256–257]]</li>
    <li>Conduction: SA → three internodal tracts → AV node (delay, PR) → His → bundle branches and fascicles → Purkinje → intercalated discs and gap junctions. [[K1 s. 257–258]]</li>
    <li>Ca²⁺ entering through the L-type channel opens the RyR (Ca²⁺-induced Ca²⁺ release); relaxation depends on PMCA, the Na⁺/Ca²⁺ exchanger and SERCA, and on ATP. [[K1 s. 258]]</li>
    <li>The vagus reduces the slope and hyperpolarises the membrane; β1 increases the slope, Ca²⁺ entry and AV conduction; bupivacaine can cause cardiotoxicity without warning; the transplanted heart does not respond to atropine. [[K1 s. 259–261]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="57"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/56">← Chapter 56 · Smooth muscle</a>
    <a href="#/dersler/fizyoloji/58">Next: Chapter 58 · Electrocardiogram →</a>
  </nav>
</section>`,
};
