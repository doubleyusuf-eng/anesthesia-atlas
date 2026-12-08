/* Fizyoloji Bölüm 27 · Kalbin anatomisi ve işlevi (K1 İngilizce baskı s. 111–116).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz27-1'] = {
  no: 1, kok: 'Consider the structure of the heart and the junctions between myocardial cells.', kagit: 'Paper A · physiology, Chapter 27', kaynak: '[[K1 s. 111–112]]',
  onermeler: [
    { t: 'Like the other three heart valves, the mitral valve has three leaflets.', d: false, n: 'False. The mitral valve has two leaflets; the tricuspid, pulmonary and aortic valves have three. [[K1 s. 111]]' },
    { t: 'Estimating right ventricular volume by echocardiography is harder than estimating left ventricular volume.', d: true, n: 'True. The RV is crescent-shaped in transverse section and triangular in longitudinal section, so it is hard to model mathematically; the LV is circular in transverse section and conical in longitudinal section, which allows accurate volume estimation. [[K1 s. 111]]' },
    { t: 'Gap junction complexes in the intercalated discs allow the action potential to propagate directly from cell to cell by electrical conduction.', d: true, n: 'True. Gap junctions are electrical synapses through which intracellular ions and larger molecules pass directly into the neighbouring cell. [[K1 s. 112]]' },
    { t: 'The macula adherens (desmosome) links the actin filaments of the sarcomere to the cell membrane.', d: false, n: 'False. It is the fascia adherens that links actin filaments to the cell membrane; the macula adherens (desmosome) holds cardiac cells together. [[K1 s. 112]]' },
    { t: 'The heart is technically not a true pump because it does not suck blood from the venous system.', d: true, n: 'True. If negative pressure developed on the venous side, these compliant vessels would collapse; the term "pump" is nevertheless widely used. [[K1 s. 111]]' },
  ],
};
VERI.sorular['fiz27-2'] = {
  no: 2, kok: 'Consider the anatomy of the coronary arteries and cardiac veins.', kagit: 'Paper A · physiology, Chapter 27', kaynak: '[[K1 s. 112–113]]',
  onermeler: [
    { t: 'In about 60% of people a branch of the right coronary artery supplies the SA node.', d: true, n: 'True. The SA branch of the right coronary is present in 60% of people; in the remaining 40% the left circumflex artery supplies the SA node. [[K1 s. 113]]' },
    { t: 'The left anterior descending artery runs in the left atrioventricular groove and gives off obtuse marginal branches.', d: false, n: 'False. That describes the left circumflex artery. The LAD descends in the anterior interventricular groove and gives off septal and diagonal branches. [[K1 s. 112–113]]' },
    { t: 'In left dominance the posterior interventricular artery is a continuation of the left anterior descending artery.', d: false, n: 'False. In left dominance (about 15% of people) the posterior interventricular artery arises from the left circumflex artery. The LAD passes the apex and usually only anastomoses with the posterior interventricular artery. [[K1 s. 112–113]]' },
    { t: 'The few Thebesian veins that open into the left heart chambers contribute to the anatomical shunt.', d: true, n: 'True. These veins add deoxygenated blood directly to the fully oxygenated blood returning from the lungs. Most Thebesian veins open into the RA and RV. [[K1 s. 113]] [[K1 s. 64]]' },
    { t: 'The coronary sinus opens into the left atrium, near the orifices of the pulmonary veins.', d: false, n: 'False. The coronary sinus opens into the right atrium, between the inferior vena cava and the tricuspid valve. This is why the LV lead of a CRT device can be passed from the RA into the coronary sinus. [[K1 s. 113–114]]' },
  ],
};
VERI.sorular['fiz27-3'] = {
  no: 3, kok: 'Consider coronary blood flow and its regulation.', kagit: 'Paper A · physiology, Chapter 27', kaynak: '[[K1 s. 114–115]]',
  onermeler: [
    { t: 'At rest, myocardial O₂ extraction is about 25%, like that of resting skeletal muscle.', d: false, n: 'False. At rest, myocardial O₂ extraction is about 70%, higher than in any other organ; in resting skeletal muscle it is only 25%. An increase in demand must therefore be met by an increase in flow. [[K1 s. 114]]' },
    { t: 'When heart rate rises, left coronary flow falls while right coronary flow is relatively unaffected.', d: true, n: 'True. Tachycardia shortens diastole much more than systole. The LV myocardium is perfused mostly in diastole; the RV myocardium is perfused throughout the whole cycle. [[K1 s. 114–115]]' },
    { t: 'If coronary perfusion pressure falls below 60 mmHg, coronary flow decreases because the arterioles are already maximally dilated.', d: true, n: 'True. Coronary flow is autoregulated over the range 60–180 mmHg; at 60 mmHg the arterioles are maximally dilated. [[K1 s. 115]]' },
    { t: 'The rise in coronary flow that accompanies sympathetic activity is mainly due to the O₂ demand created by increased inotropy and heart rate.', d: true, n: 'True. The direct effect of the autonomic nervous system on coronary flow is small; the vasodilator effect of parasympathetic activity is also weak. [[K1 s. 115]]' },
    { t: 'Nicorandil dilates both normal and stenotic segments of a coronary artery.', d: true, n: 'True. Nicorandil increases K⁺ efflux from smooth muscle cells; the cell hyperpolarises, cytosolic Ca²⁺ falls and smooth muscle relaxes. [[K1 s. 115]]' },
  ],
};

const D27_NAV = [
  ['d27-yapi', 'Function and structure'], ['d27-sinsityum', 'Functional syncytium'], ['d27-koroner', 'Coronary arteries'],
  ['d27-ven', 'Veins and CRT'], ['d27-akim', 'Intermittent flow'], ['d27-duzen', 'Regulation of flow'], ['d27-ilac', 'Drugs'],
  ['d27-p1', 'Part I'], ['d27-p2', 'Part II'], ['d27-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/27'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 27', baslik: 'Anatomy and function of the heart',
  lede: 'The right side of the heart generates flow and the left side generates pressure. Its own muscle is supplied by the coronary circulation; in the left ventricle this flow is intermittent and closely tied to O₂ demand, which is why the heart is very sensitive to ischaemia. [[K1 s. 111–115]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D27_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d27-yapi">
  <h2>Functions and structure of the heart</h2>
  <p class="intro">The heart is a muscular organ that ejects blood into the vascular system, its two sides supplying separate circulations; it is also an endocrine organ that regulates plasma volume. [[K1 s. 111]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The path of blood through the heart</h3></div>
    <div data-viz="f27_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Right atrium.</b> Deoxygenated blood reaches the right atrium from the superior and inferior venae cavae. Move step by step, or tap a chamber, valve or wall layer. [[K1 s. 111]]</p>
    <p class="viz-foot">Schematic anterior section; sizes are not to scale. Chamber and valve names, leaflet numbers, layers and section shapes are from the book [[K1 s. 111]].</p>
  </div>
  <p>The right side carries deoxygenated blood to the lungs in the pulmonary circulation: its job is to generate flow. The left side sends oxygenated blood under pressure to the organs in the arterial circulation; each organ's flow is then adjusted to tissue needs. The heart is in fact not a true pump: it does not suck from the venous system, because negative pressure would collapse these compliant vessels; it is nevertheless called a "pump". [[K1 s. 111]]</p>
  <p>Stretch receptors in the atrial and ventricular walls sense a rise in plasma volume and trigger the release of ANP (atrial natriuretic peptide) and BNP (brain natriuretic peptide); both cause natriuresis in the kidney and return volume to normal. [[K1 s. 111]]</p>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Structure</th><th>Point stressed by the book</th></tr></thead>
      <tbody>
        <tr><td><b>Pericardium</b></td><td>The heart lies in the thorax inside this fibrous sac; the pericardium attaches to surrounding structures and holds the heart in place. [[K1 s. 111]]</td></tr>
        <tr><td><b>Epicardium · myocardium · endocardium</b></td><td>Connective tissue on the outside (epicardium); a small amount of pericardial fluid separating it from the pericardium reduces friction during movement. Cardiac muscle in the middle (myocardium). On the inside, epithelial cells in contact with blood and continuous with the endothelium of the vessels (endocardium). [[K1 s. 111]]</td></tr>
        <tr><td><b>Chambers and valves</b></td><td>Each side consists of one atrium and one ventricle; the interatrial and interventricular septa separate the two sides. There are four pulmonary veins (normal variation 3–5). The tricuspid, pulmonary and aortic valves have three leaflets, the mitral valve two. [[K1 s. 111]]</td></tr>
        <tr><td><b>Right ventricle</b></td><td>Crescent-shaped in transverse section, triangular in longitudinal section; because it is hard to model mathematically, its volume is difficult to estimate by echocardiography. [[K1 s. 111]]</td></tr>
        <tr><td><b>Left ventricle</b></td><td>Circular in transverse section, conical in longitudinal section; its volume can be estimated accurately by echocardiography. [[K1 s. 111]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d27-sinsityum">
  <h2>What does "functional syncytium" mean?</h2>
  <p class="intro">Cardiac muscle cells are linked to each other electrically, chemically and mechanically; the myocardium therefore behaves as a single, coordinated unit. [[K1 s. 112]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The three junctions in the intercalated disc</h3></div>
    <div data-viz="f27_disk"></div>
    <p class="viz-cap" aria-live="polite"><b>Press play.</b> The action potential that starts in the first cell passes directly through the gap junctions to neighbouring cells, and the cells contract together. Tap the junction types. [[K1 s. 112]]</p>
    <p class="viz-foot">Schematic; cell and disc sizes are not to scale, and the animation illustrates only the direction of propagation [[K1 s. 112]].</p>
  </div>
  <p>Striated cardiac muscle cells are arranged in networks and linked by intercalated discs. The gap junction complexes in the disc are electrical synapses through which ions and larger molecules pass; the fascia adherens links the actin filaments of the sarcomere to the cell membrane; the macula adherens (desmosome) holds cells together. [[K1 s. 112]]</p>
</section>

<section class="wrap blk ders-sec" id="d27-koroner">
  <h2>Coronary arteries</h2>
  <p class="intro">The ventricular wall is too thick for O₂ to pass by diffusion; only the endocardium is nourished by blood in the cavity, and the muscle mass is supplied by the coronary arteries. [[K1 s. 112]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which artery supplies which region?</h3></div>
    <div data-viz="f27_koroner"></div>
    <p class="viz-cap" aria-live="polite"><b>Right dominance (most people).</b> Tap an artery: its course, the region it supplies and what happens if it is occluded are shown. [[K1 s. 112–113]]</p>
    <p class="viz-foot">Schematic anterior view and ventricular short-axis section; region borders are approximate. Branches, grooves, supply areas and percentages are from the book [[K1 s. 112–113]].</p>
  </div>
  <p>The coronary arteries are end arteries: they are the sole blood supply to the downstream myocardium and have few natural anastomoses. Acute occlusion therefore causes myocardial infarction. [[K1 s. 112]]</p>
  <p>Both arteries arise from the aortic root. The three dilatations just above the aortic valve, the aortic (Valsalva) sinuses, produce eddy currents: these keep the leaflets away from the aortic wall so that the valve closes smoothly, and prevent occlusion of the coronary ostia that arise from the sinuses. The left coronary arises from the left posterior sinus, the right coronary from the anterior sinus. [[K1 s. 112]]</p>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Artery</th><th>Course</th><th>Supplies</th></tr></thead>
      <tbody>
        <tr><td><b>Left main coronary</b></td><td>From above the left leaflet of the aortic valve; runs &lt; 2.5 cm in the left AV groove and divides in two. [[K1 s. 112]]</td><td>Via the LAD and circumflex</td></tr>
        <tr><td><b>Left anterior descending (LAD; left interventricular)</b></td><td>Descends in the anterior interventricular groove; gives septal and diagonal branches; passes the apex and usually anastomoses with the posterior interventricular artery. [[K1 s. 112]]</td><td>Most of the LV: anterolateral wall, apex, interventricular septum</td></tr>
        <tr><td><b>Left circumflex</b></td><td>Runs in the left AV groove, gives one or more obtuse marginal branches; its end anastomoses with the right coronary in the AV groove. [[K1 s. 113]]</td><td>Posterolateral LV; SA node in 40% of people</td></tr>
        <tr><td><b>Right coronary</b></td><td>From above the right leaflet of the aortic valve; runs in the right AV groove, gives the SA branch (in 60% of people) and the right marginal artery; on reaching the posterior interventricular groove it gives off its posterior branch and continues in the AV groove until it anastomoses with the circumflex. [[K1 s. 113]]</td><td>SA branch: SA node. Right marginal (from the right border to the apex; the right-sided counterpart of the LAD): RV</td></tr>
        <tr><td><b>Posterior interventricular (posterior descending)</b></td><td>Arises from the right coronary in most people and descends in the posterior interventricular groove. [[K1 s. 113]]</td><td>Posterior part of the septum and the AV node; right coronary occlusion therefore predisposes to bradycardia and AV block</td></tr>
      </tbody>
    </table>
  </div>
  <p>The most common variant is left dominance: in about 15% of people the posterior interventricular artery arises from the left circumflex rather than the right coronary. [[K1 s. 113]]</p>
</section>

<section class="wrap blk ders-sec" id="d27-ven">
  <h2>Venous drainage of the heart and CRT</h2>
  <p class="intro">The venous blood of the myocardium drains through three systems: the coronary sinus, the anterior cardiac veins and the Thebesian veins. [[K1 s. 113]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The three venous systems and the path of the CRT leads</h3></div>
    <div data-viz="f27_ven"></div>
    <p class="viz-cap" aria-live="polite"><b>Coronary sinus.</b> Venous blood from the LV is collected in the cardiac veins; the veins join to form the coronary sinus, which opens into the right atrium. Select a system or "CRT leads". [[K1 s. 113]]</p>
    <p class="viz-foot">Schematic posterior and anterior views; the course of the veins in the grooves and where they open are from the book [[K1 s. 113–114]].</p>
  </div>
  <p>Blood draining into the coronary sinus comes from the LV and makes up about 85% of cardiac venous return. The cardiac veins run in the grooves between the atria and ventricles, along the same path as the arteries; the sinus opens into the RA between the inferior vena cava and the tricuspid valve. [[K1 s. 113]]</p>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Vein</th><th>Course</th></tr></thead>
      <tbody>
        <tr><td><b>Great cardiac vein</b></td><td>Beside the LAD, in the anterior interventricular groove</td></tr>
        <tr><td><b>Middle cardiac vein</b></td><td>Beside the posterior interventricular artery, in the posterior interventricular groove</td></tr>
        <tr><td><b>Small cardiac vein</b></td><td>Beside the right coronary, in the posterior AV groove</td></tr>
        <tr><td><b>Oblique vein</b></td><td>Crosses the posterior surface of the LA [[K1 s. 113]]</td></tr>
      </tbody>
    </table>
  </div>
  <p>The anterior cardiac veins are small veins that arise from the anterior surface of the RV and open into the RA. The Thebesian veins, the smallest veins, open directly into the four chambers, mostly the RA and RV. The few that open into the left chambers add deoxygenated blood to fully oxygenated blood: they are part of the anatomical shunt. [[K1 s. 113]] [[K1 s. 64]]</p>
  <div class="card" style="margin-top:14px"><span class="tag clin">Clinical significance</span>
    <p style="margin-top:8px"><b>Cardiac resynchronisation therapy (CRT).</b> Indicated in a heart failure patient in sinus rhythm with an ejection fraction below 35% whose right and left ventricles contract asynchronously because of a conduction defect (wide QRS). With its atrial, RV and LV leads, the device restores atrial and ventricular synchrony. The leads enter through the subclavian vein, as with standard pacemakers; the route by which the LV lead reaches the myocardium is the coronary sinus ("CRT leads" in the figure). [[K1 s. 113–114]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In the current ESC guideline (2021) the CRT thresholds are LVEF ≤ 35% and QRS ≥ 130 ms; the strongest evidence is in patients with left bundle branch block.</div>
</section>

<section class="wrap blk ders-sec" id="d27-akim">
  <h2>Is myocardial blood flow continuous or intermittent?</h2>
  <p class="intro">The left ventricular myocardium is well perfused only in diastole; the right ventricular myocardium is perfused throughout the cycle. [[K1 s. 114]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Left and right coronary flow during the cardiac cycle</h3></div>
    <div data-viz="f27_akim"></div>
    <p class="viz-cap" aria-live="polite"><b>Heart rate 60/min.</b> In systole the pressure in the LV wall exceeds coronary artery pressure and compresses the intramural arterioles; left coronary flow is highest in diastole. Increase the heart rate and watch how diastole shortens. [[K1 s. 114–115]]</p>
    <p class="viz-foot">The shape of the curves and the axis ranges follow the book's diagram (aorta 80–120 mmHg; left coronary 0–200, right coronary 0–30 mL/100 g/min) [[K1 s. 114]]; the durations and flow values that change with heart rate are modelled.</p>
  </div>
  <p>Because the heart never stops, it needs a great deal of O₂ even at rest. At rest it receives 250 mL/min of blood, 5% of cardiac output; in heavy exercise this can rise five-fold. O₂ extraction at rest is about 70%, higher than in any other organ (25% in resting skeletal muscle). The high flow requirement and efficient extraction make the heart very sensitive to ischaemia. [[K1 s. 114]]</p>
  <p>The coronary arteries run on the epicardial surface; their arterioles enter the myocardium at roughly a right angle. Flow stops in systole and restarts in diastole when the muscle relaxes and the pressure falls: LV flow is intermittent. Because RV pressure is much lower, RV muscle receives blood in systole too. When heart rate rises, diastole shortens much more than systole; left coronary flow falls, whereas right coronary flow is relatively unaffected. [[K1 s. 114–115]]</p>
</section>

<section class="wrap blk ders-sec" id="d27-duzen">
  <h2>What else affects coronary flow?</h2>
  <p class="intro">Coronary flow is closely tied to O₂ demand, is autoregulated over a wide pressure range and depends on vessel patency; the direct effect of the autonomic nervous system is small. [[K1 s. 114–115]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Autoregulation, O₂ demand and stenosis</h3></div>
    <div data-viz="f27_otoreg"></div>
    <p class="viz-cap" aria-live="polite"><b>Coronary perfusion pressure 80 mmHg.</b> Aortic pressure 90, LVEDP 10 mmHg; as long as perfusion pressure stays within the 60–180 mmHg range the arterioles change their diameter to keep flow constant. Vary the pressure, the O₂ demand and the stenosis. [[K1 s. 115]]</p>
    <p class="viz-foot">Schematic autoregulation curve; the plateau limits (60 and 180 mmHg) and the definition of perfusion pressure are from the book [[K1 s. 115]], flow values are modelled.</p>
  </div>
  <p><b>O₂ demand.</b> Because extraction is already high, an increase in demand must be met by an increase in flow. Possible mechanism: increased cardiac work (e.g. exercise) lowers cytosolic ATP and raises AMP, and adenosine released from myocytes dilates the coronary arterioles. Other possible vasodilator mediators are K⁺, CO₂, H⁺ and NO. [[K1 s. 114–115]]</p>
  <p><b>Autoregulation.</b> As in the brain and kidney, the coronary arterioles keep flow constant as perfusion pressure varies within the 60–180 mmHg range. At 60 mmHg the arterioles are maximally dilated; if pressure falls further, flow falls. Coronary perfusion pressure = aortic blood pressure − LV end-diastolic pressure (LVEDP). [[K1 s. 115]]</p>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Because LV perfusion occurs largely in diastole, the aortic <i>diastolic</i> pressure is used in this difference in clinical practice. Diastolic hypotension and a high LVEDP together therefore impair LV perfusion the most.</div>
  <p><b>Vessel patency.</b> An atheromatous artery cannot dilate in response to increased demand, and the myocardium beyond it becomes ischaemic. Acute occlusion by thrombosis, embolism or vasospasm causes ischaemia even without an increase in demand. Chronic atheroma provides ischaemic preconditioning of the tissue beyond it and collaterals may develop from other coronary arteries; a slowly developing stenosis is therefore tolerated to a greater degree than acute occlusion. [[K1 s. 115]]</p>
  <p><b>Autonomic control.</b> The vasodilator effect of parasympathetic activity on the arterioles is weak. Sympathetic activity increases flow, but mostly through the O₂ demand created by increased inotropy and heart rate. The effect of heart rate is shown in the previous figure. [[K1 s. 115]]</p>
</section>

<section class="wrap blk ders-sec" id="d27-ilac">
  <h2>Clinical significance: drugs and coronary flow</h2>
  <p class="intro">Antianginal drugs increase O₂ supply or reduce O₂ demand; antiplatelet drugs and statins prevent vessel occlusion. [[K1 s. 115–116]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The balance between myocardial O₂ supply and demand</h3></div>
    <div data-viz="f27_ilac"></div>
    <p class="viz-cap" aria-live="polite"><b>No drug.</b> On one pan of the balance is the O₂ supply delivered by coronary flow; on the other is the O₂ demand determined by heart rate, contractility, preload and afterload. Select a drug. [[K1 s. 114–115]]</p>
    <p class="viz-foot">Schematic; the direction of the arrows is from the book, their sizes do not allow comparison [[K1 s. 115–116]].</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Drug</th><th>Mechanism and result</th></tr></thead>
      <tbody>
        <tr><td><b>Nitrates</b> (glyceryl trinitrate)</td><td>Dilate the coronary arteries like other arterial beds. Venodilatation reduces preload and peripheral vasodilatation reduces afterload; because O₂ demand falls, total coronary flow decreases. [[K1 s. 115]]</td></tr>
        <tr><td><b>β-blockers</b> (bisoprolol)</td><td>Reduce heart rate, so diastole lengthens and LV coronary flow rises; by preventing the catecholamine-driven rise in contractility seen in exercise, they limit the increase in demand. [[K1 s. 115]]</td></tr>
        <tr><td><b>Ca²⁺ channel blockers</b> (nifedipine)</td><td>Dilate the coronary arterioles and increase flow; through peripheral vasodilatation they reduce afterload and O₂ demand. [[K1 s. 115]]</td></tr>
        <tr><td><b>K⁺ channel openers</b> (nicorandil)</td><td>K⁺ efflux from arteriolar smooth muscle increases, the cell hyperpolarises, cytosolic Ca²⁺ falls and smooth muscle relaxes: coronary flow rises. Dilates normal and stenotic segments. [[K1 s. 115]]</td></tr>
        <tr><td><b>Ranolazine</b></td><td>Inhibits the late Na⁺ current of the action potential. As the intracellular Na⁺ load falls, Ca²⁺ efflux via the Na⁺/Ca²⁺ exchanger is facilitated; myocyte tension falls, relaxation is easier and O₂ demand decreases. [[K1 s. 115]]</td></tr>
        <tr><td><b>Antiplatelet drugs</b> (aspirin, clopidogrel)</td><td>Prevent the formation of an occlusive thrombus in the coronary artery. [[K1 s. 115]]</td></tr>
        <tr><td><b>Statins</b></td><td>Lower cholesterol, regarded as the driving force of atheroma formation; through anti-inflammatory and antithrombotic effects they also stabilise plaque acutely, improving coronary flow after myocardial infarction. [[K1 s. 115–116]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d27-p1">
  <h2>In Part I (MTF)</h2>
  <p>Questions from this chapter come from three areas: the structure of the valves and ventricles and the intercalated disc; the branches and supply areas of the coronary arteries and the percentages (SA branch 60%, left dominance 15%, 85% of cardiac venous return); and the numbers for coronary flow (250 mL/min, 5%, 70%, 60–180 mmHg), the factors that change it, and drugs. For each statement choose true or false. [[K1 s. 111–116]]</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz27-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz27-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz27-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d27-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the blood supply to the left ventricular myocardium. Why is flow intermittent, how is it regulated, and why is perfusion at risk in a patient with coronary disease who becomes tachycardic and hypotensive after induction?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Why a separate circulation?</b> The ventricular wall is too thick for diffusion; only the endocardium is nourished by blood in the cavity. The coronary arteries are end arteries; acute occlusion causes infarction. [[K1 s. 112]]</li>
    <li><b>Anatomy.</b> The left coronary arises from the left posterior sinus and the right coronary from the anterior sinus; eddy currents in the Valsalva sinuses keep the ostia open. LAD: anterolateral LV, apex, septum. Circumflex: posterolateral LV, SA node in 40%. Right coronary: RV, SA node in 60%, and in most people the posterior septum and AV node via the posterior descending artery; left dominance 15%. [[K1 s. 112–113]]</li>
    <li><b>Venous return.</b> Describe LV drainage via the coronary sinus into the RA (85% of cardiac venous return). Then discuss the anterior cardiac veins, the Thebesian veins and the anatomical shunt. [[K1 s. 113]]</li>
    <li><b>Demand and supply.</b> 250 mL/min at rest (5% of cardiac output), up to five times that in exercise; extraction 70% (skeletal muscle 25%): an increase in demand can be met only by an increase in flow. [[K1 s. 114]]</li>
    <li><b>Intermittent flow.</b> In systole intramural pressure exceeds coronary pressure and the arterioles are compressed; LV flow occurs in diastole, RV flow is continuous. Tachycardia shortens diastole much more than systole and reduces left coronary flow. [[K1 s. 114–115]]</li>
    <li><b>Regulation.</b> Metabolic (ATP → AMP → adenosine; K⁺, CO₂, H⁺, NO), autoregulation 60–180 mmHg, CPP = aortic pressure − LVEDP, vessel patency (atheroma, acute occlusion, preconditioning and collaterals), weak autonomic effect. [[K1 s. 114–115]]</li>
    <li><b>Apply it to the case.</b> Hypotension lowers CPP (below 60 mmHg flow becomes pressure-dependent), tachycardia shortens diastole and raises demand, and an atheromatous vessel cannot dilate. Slow the rate (a β-blocker lengthens diastole), restore perfusion pressure, reduce demand. [[K1 s. 115]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide suggests starting the answer with a diagram [[S6 s. 11]]. The most productive drawing here is the book's coronary flow diagram: aortic pressure at the top (80–120 mmHg, dicrotic notch), left coronary flow in the middle (sharp fall during isovolumetric contraction, peak in diastole), and small-scale right coronary flow at the bottom (higher in systole); draw the systole and diastole boundaries over it as dashed lines. Add beside it the autoregulation curve with its 60–180 mmHg plateau. [[K1 s. 114–115]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does right coronary occlusion cause bradycardia and AV block? What is left dominance? How does the LV lead of a CRT device reach the LV? Why do nitrates reduce total coronary flow? How do β-blockers and nicorandil act? Why is chronic stenosis tolerated better than acute occlusion? How do the Thebesian veins contribute to the shunt? [[K1 s. 113–115]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d27-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The right heart generates flow in the pulmonary circulation and the left heart generates pressure in the arterial circulation; because the heart does not suck, it is technically not a pump. Stretched atria and ventricles release ANP and BNP, and the natriuresis corrects plasma volume. [[K1 s. 111]]</li>
    <li>Within the pericardium lie the epicardium, myocardium and endocardium; the mitral valve has two leaflets, the other three valves have three; because the RV is crescent- and triangle-shaped its volume is hard to estimate by echo, whereas LV volume is estimated accurately. [[K1 s. 111]]</li>
    <li>The gap junction (electrical synapse), fascia adherens (actin–membrane) and macula adherens (cell–cell) in the intercalated disc make the myocardium a functional syncytium. [[K1 s. 112]]</li>
    <li>The coronary arteries are end arteries. LAD: anterolateral LV, apex, septum; circumflex: posterolateral LV, SA node in 40%; right coronary: RV, SA node in 60%, posterior septum and AV node via the posterior descending artery; left dominance 15%. [[K1 s. 112–113]]</li>
    <li>LV venous blood (85%) drains through the cardiac veins into the coronary sinus and from there into the RA; the anterior cardiac veins drain into the RA; the Thebesian veins open into all four chambers and those on the left form an anatomical shunt. The LV lead of a CRT device passes through the coronary sinus and the great cardiac vein. [[K1 s. 113–114]]</li>
    <li>At rest the heart receives 250 mL/min (5%) and O₂ extraction is 70%. Flow to the LV myocardium stops in systole because of intramural compression and resumes in diastole; RV flow is continuous; tachycardia reduces left coronary flow. [[K1 s. 114–115]]</li>
    <li>Flow depends on O₂ demand (adenosine), is autoregulated over the range 60–180 mmHg (CPP = aortic pressure − LVEDP) and is impaired by atheroma and acute occlusion; the autonomic effect is small. [[K1 s. 114–115]]</li>
    <li>Nitrates, β-blockers, Ca²⁺ channel blockers, nicorandil and ranolazine correct the supply–demand balance; antiplatelet drugs prevent thrombus formation and statins stabilise the plaque. [[K1 s. 115–116]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="27"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/26">← Chapter 26 · Anaesthesia and the lung</a>
    <a href="#/dersler/fizyoloji/28">Next: Chapter 28 · The cardiac cycle →</a>
  </nav>
</section>`,
};
