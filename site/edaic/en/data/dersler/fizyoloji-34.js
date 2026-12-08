/* Fizyoloji Bölüm 34 · Arteriyel sistem (K1 İngilizce baskı s. 148–154).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz34-1'] = {
  no: 1, kok: 'Regarding the arterial wall, types of artery and resistance to blood flow:', kagit: 'Paper A · physiology, Chapter 34', kaynak: '[[K1 s. 148–149]]',
  onermeler: [
    { t: 'Recoil of the elastic arteries in diastole helps to maintain diastolic pressure.', d: true, n: 'True. Elastic arteries expand in systole to accept the ejected blood and recoil in diastole, sustaining diastolic pressure and damping pulsatile flow. [[K1 s. 148]]' },
    { t: 'The tunica intima is the outermost layer, made of loose connective tissue such as collagen fibres.', d: false, n: 'False. The outermost layer is the tunica externa (formerly adventitia); the intima is the innermost single layer of endothelial cells. [[K1 s. 148]]' },
    { t: 'According to the Hagen–Poiseuille equation, doubling the radius, with the other variables constant, increases flow 16-fold.', d: true, n: 'True. Flow is proportional to the fourth power of the radius: 2⁴ = 16. [[K1 s. 149]]' },
    { t: 'The Fahraeus–Lindqvist effect reduces resistance to flow in vessels narrower than 300 μm.', d: true, n: 'True. Red cells flow in the centre of the vessel, leaving plasma of lower viscosity along the wall; resistance falls. [[K1 s. 149]]' },
    { t: 'A fall in body temperature reduces the viscosity of blood.', d: false, n: 'False. Viscosity rises as temperature falls; flow in patients cooled after cardiac arrest was reduced for this reason. [[K1 s. 149]]' },
  ],
};
VERI.sorular['fiz34-2'] = {
  no: 2, kok: 'Regarding the control of arteriolar smooth muscle tone:', kagit: 'Paper A · physiology, Chapter 34', kaynak: '[[K1 s. 150–151]]',
  onermeler: [
    { t: 'In myogenic autoregulation, a rise in intravascular pressure causes vasoconstriction through stretch-activated channels and voltage-gated Ca²⁺ channels.', d: true, n: 'True. Stretch opens mechanically gated ion channels, then voltage-gated Ca²⁺ channels open; Ca²⁺ entry contracts arteriolar smooth muscle. [[K1 s. 150]]' },
    { t: 'Myogenic autoregulation is an important feature of skin arterioles.', d: false, n: 'False. Autoregulation is important in the arterioles of the brain, heart and kidney; it is not seen in the skin. [[K1 s. 150]]' },
    { t: 'Adrenaline causes vasodilatation in skin and gut arterioles because β2-adrenoceptors predominate there.', d: false, n: 'False. Skin and gut arterioles have a high density of α1-adrenoceptors; adrenaline causes vasoconstriction there. β2-adrenoceptors predominate in the heart and skeletal muscle. [[K1 s. 151]]' },
    { t: 'Parasympathetic control of arteriolar tone is prominent in the cerebral and coronary vessels.', d: false, n: 'False. Parasympathetic control of arteriolar smooth muscle exists only in the penis (vasodilatation and erection). [[K1 s. 151]]' },
    { t: 'Serotonin and thromboxane A₂ released from activated platelets constrict arterioles.', d: true, n: 'True. Local flow falls and the clot can form without being washed away. [[K1 s. 151]]' },
  ],
};
VERI.sorular['fiz34-3'] = {
  no: 3, kok: 'Regarding systemic vascular resistance and the measurement of arterial pressure:', kagit: 'Paper A · physiology, Chapter 34', kaynak: '[[K1 s. 151–153]]',
  onermeler: [
    { t: 'If MAP is 100 mmHg, RAP 2 mmHg and cardiac output 5 L/min, SVR is approximately 2000 dyn·s·cm⁻⁵.', d: false, n: 'False. SVR = 80 × (100 − 2)/5 = 1568 dyn·s·cm⁻⁵. [[K1 s. 152]]' },
    { t: 'At resting heart rate, MAP can be calculated by adding one third of the pulse pressure to DBP.', d: true, n: 'True. At rest diastole lasts twice as long as systole: MAP = DBP + 1/3 PP. [[K1 s. 152]]' },
    { t: 'In the automated oscillometric method, MAP is the pressure at which the oscillations are greatest.', d: true, n: 'True. The oscillometric device measures MAP at the point of greatest oscillation. [[K1 s. 152]]' },
    { t: 'With a cuff and manometer, DBP is the pressure at which the first Korotkoff sound begins.', d: false, n: 'False. The first Korotkoff sound indicates SBP and the fifth indicates DBP. [[K1 s. 152]]' },
    { t: 'In invasive measurement, calculating MAP from the area under the curve gives the correct result even in tachycardia.', d: true, n: 'True. Dividing the area by the cycle time is correct at any heart rate, whereas the DBP + 1/3 PP formula is wrong in tachycardia. [[K1 s. 152–153]]' },
  ],
};

const D34_NAV = [
  ['d34-duvar', 'Arterial wall'], ['d34-tip', 'Elastic and muscular'], ['d34-hp', 'Hagen–Poiseuille'],
  ['d34-viskozite', 'Viscosity'], ['d34-esneme', 'Distensibility and autoregulation'], ['d34-arteriol', 'Arterioles'],
  ['d34-kontrol', 'Factors affecting tone'], ['d34-svr', 'SVR'], ['d34-olcum', 'Pressure measurement'],
  ['d34-klinik', 'MAP and clinical practice'], ['d34-p1', 'Part I'], ['d34-p2', 'Part II'], ['d34-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/34'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 34', baslik: 'Arterial system',
  lede: 'The arterial system is the high-pressure part of the systemic circulation: the aorta branches into large arteries, then small arteries and arterioles, and the arterioles connect to capillary networks. Arterioles are the main site of resistance, and arterial pressure is determined by cardiac output and SVR. [[K1 s. 148]] [[K1 s. 153]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D34_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d34-duvar">
  <h2>Arterial wall: three layers</h2>
  <p class="intro">From inside out the arterial wall consists of the intima, media and externa; what determines the vessel type is the ratio of elastic tissue to smooth muscle in the middle layer, the tunica media. [[K1 s. 148]] [[K1 s. 150]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Arterial cross-section: layers and vessel types</h3></div>
    <div data-viz="f34_kesit"></div>
    <p class="viz-cap" aria-live="polite"><b>Elastic artery.</b> Touch a layer or change the vessel type. In the muscular artery and the arteriole, change sympathetic activity and watch the lumen. [[K1 s. 148]]</p>
    <p class="viz-foot">Schematic section; layer thicknesses and lumen diameter are not to scale [[K1 s. 148]] [[K1 s. 150]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>A thick, muscular wall surrounds the lumen, which is normally circular. On the outside is the tunica externa (formerly tunica adventitia) of loose connective tissue (e.g. collagen fibres); in the middle the thick tunica media of circumferential smooth muscle and elastic tissue; on the inside the tunica intima, a single layer of endothelial cells. In some large vessels there is a subendothelium of connective tissue and basement membrane beneath the intima. [[K1 s. 148]]</p>
    <p>The outer layers of the wall of large arteries are supplied by their own small network of vessels, the vasa vasorum. Arteries normally carry fully oxygenated blood to the capillaries; the two exceptions are the pulmonary arteries and the umbilical arteries in the foetus. [[K1 s. 148]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-tip">
  <h2>Elastic and muscular arteries: conduction and distribution</h2>
  <p class="intro">The proximal elastic arteries conduct blood and smooth the pulse; the muscular arteries that follow distribute blood to the organs and constrict and dilate with sympathetic tone. [[K1 s. 148]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>An elastic artery expands in systole and recoils in diastole</h3></div>
    <div data-viz="f34_elastik"></div>
    <p class="viz-cap" aria-live="polite"><b>Systole.</b> As its wall expands, the aorta temporarily holds some of the blood ejected by the heart. Play the animation or switch to the rigid tube to compare diastolic flow. [[K1 s. 148]]</p>
    <p class="viz-foot">Schematic model; the pressure and flow curves are representative and contain no numerical values. The rigid tube is for comparison.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Elastic arteries</b> are the aorta and its first branches; their function is to conduct blood. Because their radius is large, their resistance to flow is low. Their tunica media contains more elastic tissue than muscle: in systole they withstand the high pressure produced by the heart and accept the ejected blood, and in diastole they recoil and sustain diastolic pressure. This expansion and recoil damps the pulsatile arterial flow. [[K1 s. 148]]</p>
    <p><b>Muscular arteries</b> are the medium-sized arteries that follow the elastic arteries; they supply individual organs (e.g. the renal and coronary arteries) and branch into the small "resistance" vessels, the arterioles. Most of their tunica media is smooth muscle and their diameter is controlled tonically by the sympathetic nervous system. When sympathetic activity increases, smooth muscle contracts (vasoconstriction), the lumen narrows and flow falls; when it decreases, vasodilatation occurs, the lumen widens and flow increases. [[K1 s. 148]]</p>
    <p>According to the book, the mediator of this vasodilatation is shear stress produced by the rise in intravascular pressure: endothelial Ca²⁺ rises, nitric oxide synthase activity and nitric oxide (NO) production increase; NO strongly relaxes vascular smooth muscle. Parasympathetic innervation of arterioles is almost absent; muscarinic acetylcholine (ACh) receptors in the wall may mediate some local, paracrine effects. [[K1 s. 148]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Shear stress is produced not by pressure but by flow (the velocity gradient at the wall); the stimulus for NO release is increased flow. In the myogenic response, the dilatation when pressure falls is likewise explained not by shear stress but by closure of stretch-sensitive channels.</div>
</section>

<section class="wrap blk ders-sec" id="d34-hp">
  <h2>Hagen–Poiseuille: the fourth power of the radius</h2>
  <p class="intro">The Hagen–Poiseuille equation describes laminar flow of an incompressible Newtonian fluid of constant viscosity in a rigid tube of circular cross-section; the variable with the greatest effect on flow is the radius. [[K1 s. 148–149]]</p>
  <div class="note" style="margin-top:12px"><b>Basic equation.</b> ΔP = 8Q̇ηl / πr⁴, that is Q̇ = ΔPπr⁴ / 8ηl. By Darcy's law, pressure = flow × resistance, so resistance R = 8ηl / πr⁴. [[K1 s. 149]]</div>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How do radius, viscosity and length change flow?</h3></div>
    <div data-viz="f34_poiseuille"></div>
    <p class="viz-cap" aria-live="polite"><b>Baseline.</b> All variables are 1 (relative). Double the radius: flow increases 16-fold. [[K1 s. 149]]</p>
    <p class="viz-foot">Relative units; the pressure difference is held constant. Assumes a rigid tube and a Newtonian fluid [[K1 s. 149]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>ΔP is the pressure drop along the tube, Q̇ the flow, η the viscosity, l the length of the tube and r the radius. Because the radius enters as the fourth power, doubling it increases flow 16-fold. [[K1 s. 149]]</p>
    <p>The equation gives blood flow only approximately: the pressure drop along a vessel is not continuous but has a pulsatile component; blood does not behave as a Newtonian fluid; and vessels are not uniform rigid tubes. The last two points are covered in the next two sections. [[K1 s. 149]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-viskozite">
  <h2>The viscosity of blood is not constant</h2>
  <p class="intro">The viscosity of blood changes with flow rate, haematocrit and temperature; in narrow vessels the Fahraeus–Lindqvist effect reduces resistance. [[K1 s. 149]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four factors that change viscosity</h3></div>
    <div data-viz="f34_viskozite"></div>
    <p class="viz-cap" aria-live="polite"><b>Flow rate.</b> Slow the flow: red cells form rouleaux and viscosity rises. Choose the other factors from the tabs. [[K1 s. 149]]</p>
    <p class="viz-foot">Schematic; the viscosity gauge shows direction only. The haematocrit of 0.3 and the 300 μm threshold are from the book [[K1 s. 149]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Flow rate.</b> At low flow, red cells interact more with one another and form rouleaux; viscosity and resistance to flow increase. At normal flow, negatively charged sialic acid residues on the red cell surface repel the cells from one another and prevent aggregation. [[K1 s. 149]]</p>
    <p><b>Haematocrit.</b> Because of interactions between red cells, a high haematocrit increases viscosity; a low haematocrit, as in anaemia, increases flow. The best balance between flow and O₂-carrying capacity is taken to be a haematocrit of ≈ 0.3. [[K1 s. 149]]</p>
    <p><b>Temperature.</b> Viscosity rises as temperature falls. Until recently, in patients cooled after cardiac arrest viscosity rose and further reduced flow that may already have been low because of cardiogenic shock. [[K1 s. 149]]</p>
    <p><b>Fahraeus–Lindqvist effect.</b> In vessels with a diameter smaller than 300 μm (arterioles), red cells flow in the centre of the vessel and plasma remains along the wall. Because the viscosity of plasma is lower than that of whole blood, resistance falls; this opposes the tendency of resistance to rise as the radius becomes smaller, particularly in arterioles and capillaries. [[K1 s. 149]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-esneme">
  <h2>Vessels are not rigid tubes: distensibility and autoregulation</h2>
  <p class="intro">Vessels are non-uniform and distensible; the pressure–flow relationship is therefore not linear as in a rigid tube, and arterioles keep flow constant by myogenic autoregulation. [[K1 s. 149–150]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Pressure–flow: rigid tube, distensible vessel, autoregulation</h3></div>
    <div data-viz="f34_basinc_akim"></div>
    <p class="viz-cap" aria-live="polite"><b>Rigid tube.</b> Resistance is constant and flow is directly proportional to pressure. Adjust the pressure with the slider and display the other curves. [[K1 s. 149]]</p>
    <p class="viz-foot">Schematic curves based on the comparison in Figure 34.1 of the book; the axes carry no numbers [[K1 s. 149]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Vessels branch, form bends, or become narrowed by atherosclerotic plaque or external compression; these increase the risk of turbulence. In a rigid tube resistance is constant. Large vessels, however, are distensible: as pressure rises the radius grows, resistance falls and flow increases. If pressure approaches zero (as may happen in veins) the vessel collapses and flow stops. [[K1 s. 149–150]]</p>
    <p><b>Myogenic autoregulation</b> is an intrinsic property of arteriolar smooth muscle: when intravascular pressure rises, stretch opens mechanically gated ion channels in the wall, then voltage-gated Ca²⁺ channels open, Ca²⁺ enters and smooth muscle contracts. When pressure falls the arteriole dilates (the book again attributes this to shear stress). The result is a relatively constant flow over a certain range of pressures. Autoregulation is important in the arterioles of the brain, heart and kidney; it is absent in the skin. [[K1 s. 150]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-arteriol">
  <h2>Arterioles: resistance, distribution and capillary pressure</h2>
  <p class="intro">Arterioles are the vessels of smallest radius in the arterial tree and so are the main source of resistance to flow; because of the r⁴ relationship, a small change in their tone changes resistance a great deal. [[K1 s. 150]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Arteriolar tone: flow distribution, SVR and capillary pressure</h3></div>
    <div data-viz="f34_agac"></div>
    <p class="viz-cap" aria-live="polite"><b>Resting tone.</b> The pulse is prominent in arteries and lost in capillaries. Constrict the arteriole of organ A: flow and capillary pressure in that organ fall and total resistance rises. [[K1 s. 150]]</p>
    <p class="viz-foot">Schematic parallel model with two vascular beds; numbers are relative [[K1 s. 150]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The tunica media of an arteriole is one or two layers of circumferential smooth muscle; unlike arteries it contains no elastin. Vasoconstriction increases resistance and vasodilatation reduces it. Pulsatile flow is damped in the arterioles and is continuous by the time it reaches the capillaries. [[K1 s. 150]]</p>
    <p>Besides conducting blood from the small arteries to the capillaries, arterioles have three functions: to control the distribution of blood to the organs by changing organ vascular resistance, to control total systemic vascular resistance (SVR), and to regulate bulk water flow between the intravascular and interstitial fluid compartments by changing capillary hydrostatic pressure (Chapter 36). [[K1 s. 150]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-kontrol">
  <h2>What changes arteriolar tone?</h2>
  <p class="intro">Arteriolar smooth muscle is controlled together by local, humoral and neural factors; the same factor constricts in one place and dilates in another, depending on the distribution of receptors in the organ. [[K1 s. 150–151]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Choose a factor: does the arteriole constrict or dilate, and where?</h3></div>
    <div data-viz="f34_kontrol"></div>
    <p class="viz-cap" aria-live="polite"><b>Choose a factor.</b> The arteriolar diameter and the affected organs appear in the diagram. For adrenaline and sympathetic stimulation, look at the organ map. [[K1 s. 150–151]]</p>
    <p class="viz-foot">Classification map; the change in diameter shows direction only, and the receptor bars represent only high or low density [[K1 s. 150–151]].</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Factor</th><th>Source / stimulus</th><th>Effect on the arteriole and detail</th></tr></thead>
      <tbody>
        <tr><td colspan="3"><b>Local</b></td></tr>
        <tr><td>Myogenic autoregulation</td><td>Intravascular pressure</td><td>Pressure ↑ → constriction, pressure ↓ → dilatation (see above) [[K1 s. 150]]</td></tr>
        <tr><td>Metabolites</td><td>Metabolism ↑: tissue PO₂ ↓; CO₂, H⁺, lactate ↑</td><td>Dilatation: flow and O₂ delivery increase in proportion to metabolism. Reactive hyperaemia most likely occurs by this route: the large increase in flow after perfusion has been temporarily interrupted (e.g. critical limb ischaemia, release of a tourniquet) [[K1 s. 150]]</td></tr>
        <tr><td colspan="3"><b>Humoral</b></td></tr>
        <tr><td>Kinins (e.g. bradykinin)</td><td>Local</td><td>Dilatation: salivary glands, gut, skin [[K1 s. 150]]</td></tr>
        <tr><td>Histamine</td><td>Basophils and mast cells; inflammation</td><td>Dilatation, flow ↑ to the affected tissue; in an allergic reaction, systemic release causes widespread arteriolar dilatation [[K1 s. 150]]</td></tr>
        <tr><td>NO (formerly endothelium-derived relaxing factor)</td><td>Endothelium; shear stress</td><td>Powerful dilatation, flow ↑ to the damaged area; also dilates veins: the mechanism behind slapping the skin over a vein before cannulation [[K1 s. 150]]</td></tr>
        <tr><td>Serotonin, thromboxane A₂</td><td>Activated platelets (e.g. when a vessel is cut)</td><td>Constriction: local flow falls and the clot forms without being washed away [[K1 s. 151]]</td></tr>
        <tr><td>Adrenaline</td><td>Circulating hormone</td><td>α1 → constriction, β2 → dilatation; the result depends on the organ's α1/β2 ratio: in the gut and skin α1 predominates (constriction, flow ↓), in the heart and skeletal muscle β2 predominates (dilatation) [[K1 s. 151]]</td></tr>
        <tr><td>ADH (arginine vasopressin)</td><td>Synthesised in the hypothalamus, released from the posterior pituitary; low plasma volume, high plasma osmolarity</td><td>In addition to its antidiuretic effect on the collecting ducts, powerful constriction: unimportant in health, maintains pressure in haemorrhage. Used as a vasoconstrictor in intensive care; ADH levels have been found to be relatively low in septic shock [[K1 s. 151]]</td></tr>
        <tr><td>Angiotensin II; atrial natriuretic peptide (ANP)</td><td>Hormones</td><td>Angiotensin II constricts powerfully; ANP dilates and reduces the sensitivity of arterioles to other vasoconstrictors. Together with ADH, their main role is control of blood volume and total body water [[K1 s. 151]]</td></tr>
        <tr><td colspan="3"><b>Neural</b></td></tr>
        <tr><td>Sympathetic</td><td>Rich innervation; basal output sets the resting tone. Noradrenaline from the postganglionic terminal</td><td>α1 → constriction; weakly stimulates β2, so dilatation is very slight. Arterioles constrict in the skin, kidneys and gut, where α1-adrenoceptors are abundant. Arterioles in the brain and heart, where α1-adrenoceptors are sparse, are little affected: blood is directed to the vital organs [[K1 s. 151]]</td></tr>
        <tr><td>Parasympathetic</td><td>Penis only</td><td>Dilatation and erection [[K1 s. 151]]</td></tr>
        <tr><td>Sympathetic cholinergic (skeletal muscle)</td><td>Onset or anticipation of exercise, fear, anger, pain; ACh instead of noradrenaline from the postganglionic terminal</td><td>Dilatation, skeletal muscle flow increases markedly. Eccrine sweat glands also receive sympathetic cholinergic innervation [[K1 s. 151]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-svr">
  <h2>SVR: the total resistance of all the arterioles</h2>
  <p class="intro">The combined resistance of all the arterioles is the SVR; it is calculated with Darcy's law, treating the systemic circulation as a single circuit. [[K1 s. 151]]</p>
  <div class="note" style="margin-top:12px"><b>Basic equation.</b> Pressure difference = flow × resistance → MAP − RAP = CO × SVR → SVR = 80 × (MAP − RAP) / CO. [[K1 s. 151–152]]</div>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>SVR calculator</h3></div>
    <div data-viz="f34_svr"></div>
    <p class="viz-cap" aria-live="polite"><b>Typical values.</b> MAP 100 mmHg, RAP 2 mmHg, CO 5 L/min: SVR = 80 × 98 / 5 = 1568 dyn·s·cm⁻⁵. Change the values. [[K1 s. 152]]</p>
    <p class="viz-foot">80 is the factor that converts mmHg·min/L to dyn·s·cm⁻⁵ [[K1 s. 152]]. The ready-made examples are for calculation practice.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The pressure difference is the hydraulic pressure difference between the arterial and venous circulation; flow is cardiac output (CO, L/min) and resistance is SVR (dyn·s·cm⁻⁵). MAP is mean arterial pressure and RAP is right atrial pressure (mmHg). The equation is a simplification that treats the circulation as a whole, without dividing it into arterial and venous parts. [[K1 s. 151–152]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-olcum">
  <h2>Systolic, diastolic and mean pressure</h2>
  <p class="intro">In each cycle the peak pressure is the systolic pressure (SBP) and the lowest is the diastolic pressure (DBP); the MAP in between is the most important, because after the pulse has been damped, MAP is the pressure in the arterioles that drives organ perfusion. [[K1 s. 152]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Arterial pressure wave: why is MAP not a simple average?</h3></div>
    <div data-viz="f34_dalga"></div>
    <p class="viz-cap" aria-live="polite"><b>Heart rate 60/min.</b> At rest diastole lasts about twice as long as systole; MAP from DBP + 1/3 PP and MAP from the area under the curve roughly coincide. Increase the heart rate. [[K1 s. 152]]</p>
    <p class="viz-foot">Schematic wave (120/80 mmHg; the range in Figure 34.2 of the book). The size of the formula's error in tachycardia comes from the model [[K1 s. 152]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>MAP is not the simple average of SBP and DBP: at rest systole is the short part of the cycle and diastole lasts twice as long. Hence MAP = 2/3 DBP + 1/3 SBP, or MAP = DBP + 1/3 PP, where PP is the pulse pressure (SBP − DBP). In tachycardia the assumption that "one third of the cycle is systole" fails and the calculated MAP may be wrong. Which value is measured and which is calculated depends on the method: [[K1 s. 152]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px">
    <table class="tbl">
      <thead><tr><th>Method</th><th>SBP</th><th>DBP</th><th>MAP</th></tr></thead>
      <tbody>
        <tr><td><b>Cuff and manometer</b> (non-invasive)</td><td>Pressure at which the first Korotkoff sound begins</td><td>Fifth Korotkoff sound</td><td>Calculated by formula</td></tr>
        <tr><td><b>Automated oscillometric</b> (DINAMAP; non-invasive)</td><td>When the transducer first detects oscillations</td><td>Calculated by formula; because it is not measured, it may be wrong in tachycardia</td><td>Pressure at which the oscillations are greatest</td></tr>
        <tr><td><b>Invasive</b></td><td>Peak of the wave</td><td>Trough of the wave</td><td>Area under the curve ÷ cycle time; correct at any heart rate</td></tr>
      </tbody>
    </table>
  </div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 152–153]]</p>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Oscillometric devices also do not measure SBP directly but calculate it from the oscillation envelope with a manufacturer-specific algorithm; only MAP is measured directly. Both SBP and DBP can therefore deviate in arrhythmia and tachycardia.</div>
</section>

<section class="wrap blk ders-sec" id="d34-klinik">
  <h2>What determines MAP? Managing pressure in clinical practice</h2>
  <p class="intro">MAP − RAP = CO × SVR; in adults RAP is much smaller than MAP, so MAP ≈ CO × SVR (RAP may become important in right ventricular failure). [[K1 s. 153]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The determinants of MAP and four clinical scenarios</h3></div>
    <div data-viz="f34_map"></div>
    <p class="viz-cap" aria-live="polite"><b>Five factors.</b> MAP ≈ CO × SVR; CO = HR × SV; SV depends on preload, contractility and afterload. Choose a clinical scenario. Which factors change, and which drugs counteract those changes? [[K1 s. 153]]</p>
    <p class="viz-foot">Schematic tree; the arrows show increase or decrease, and magnitude is representative [[K1 s. 153]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>SVR depends on the degree of arteriolar smooth muscle contraction, which in turn depends on the interaction of local, humoral and neural factors. CO = HR × SV (Chapter 29); SV is determined by the interaction of preload, myocardial contractility and afterload; HR depends on the balance between sympathetic output, which speeds the heart, and parasympathetic output, which slows it. The anaesthetist raises or lowers MAP by altering these five factors (preload, contractility, afterload, HR, SVR) by pharmacological or non-pharmacological means. [[K1 s. 153]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag clin">Neuraxial block</span><p style="margin-top:8px">Below the level of the block sympathetic activity falls, arterioles dilate, and SVR and MAP fall. Vasopressors that raise SVR are given: phenylephrine (α1 agonist) or metaraminol (direct and indirect α1 agonist, with some β effect). [[K1 s. 153]]</p></div>
    <div class="card"><span class="tag clin">Septic shock</span><p style="margin-top:8px">Two mechanisms: leakage of fluid from the vessels into the interstitium lowers preload, SV and CO; systemic release of vasodilator inflammatory mediators lowers SVR. Treatment: fluid resuscitation to replace volume and a vasopressor against arteriolar dilatation; two commonly used are noradrenaline (in the book a "selective α1 agonist") and vasopressin. [[K1 s. 153]]</p></div>
    <div class="card"><span class="tag clin">Cardiogenic shock</span><p style="margin-top:8px">In hypotension due to LV dysfunction, positive inotropes increase contractility and MAP: dobutamine (β1 agonist), adrenaline (at low-to-medium dose mainly a β1 and β2 agonist). The intra-aortic balloon pump increases forward flow, reduces LV afterload and improves coronary perfusion. [[K1 s. 153]]</p></div>
    <div class="card"><span class="tag clin">Hypotensive anaesthesia</span><p style="margin-top:8px">Controlled hypotension for a bloodless surgical field (largely historical; particularly in middle ear surgery). Methods: reverse Trendelenburg position (venous return and LV preload ↓); arteriolar dilators that lower SVR (volatile anaesthetics, glyceryl trinitrate, sodium nitroprusside); agents that lower HR and contractility (esmolol: β1 antagonist; labetalol: mixed α1 and β antagonist). [[K1 s. 153]]</p></div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Noradrenaline is not a selective α1 agonist: alongside its strong α1 effect it has a marked β1 effect and a weak β2 effect. This β1 effect is why it can also support contractility in septic shock.</div>
</section>

<section class="wrap blk ders-sec" id="d34-p1">
  <h2>In Part I</h2>
  <p class="intro">In the MTF, the most frequently asked topics from this chapter are: wall layers, the difference between elastic and muscular arteries, the Hagen–Poiseuille equation and r⁴ (double the radius = 16-fold flow), the factors that change viscosity and the Fahraeus–Lindqvist effect, the mechanism of myogenic autoregulation and the organs in which it is seen, the direction of effect of the factors that change arteriolar tone, the SVR calculation (1568 dyn·s·cm⁻⁵), the MAP formula and the measurement methods. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz34-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz34-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz34-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d34-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the structure and functions of arterioles. What factors determine resistance to blood flow in a vessel, and how is arteriolar tone controlled?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Place it in context.</b> Arterial system: aorta → elastic arteries (conduction, pulse damping) → muscular arteries (distribution) → arterioles → capillaries. Wall: intima, media, externa; arteriolar media is 1–2 layers of smooth muscle, no elastin. [[K1 s. 148]] [[K1 s. 150]]</li>
    <li><b>Resistance.</b> Hagen–Poiseuille: R = 8ηl/πr⁴; radius is the determinant, double the radius gives 16-fold flow. Limitations: pulsatile flow, non-Newtonian blood (flow rate and rouleaux, haematocrit ≈ 0.3, temperature, Fahraeus–Lindqvist &lt; 300 μm), non-uniform and distensible vessels. [[K1 s. 149]]</li>
    <li><b>Arteriolar functions.</b> Main resistance and pulse damping; control of distribution to the organs, SVR and capillary hydrostatic pressure (fluid exchange). [[K1 s. 150]]</li>
    <li><b>Local control.</b> Myogenic autoregulation (stretch-activated channels → voltage-gated Ca²⁺ channels → contraction; brain, heart, kidney; absent in skin); metabolites and reactive hyperaemia. [[K1 s. 150]]</li>
    <li><b>Humoral and neural control.</b> Dilators: kinins, histamine, NO, ANP, β2 (adrenaline). Constrictors: serotonin, TXA₂, ADH, angiotensin II, α1. Sympathetic noradrenaline constricts arterioles in the skin, kidneys and gut while sparing those in the brain and heart; parasympathetic only in the penis; sympathetic cholinergic dilatation in skeletal muscle. [[K1 s. 150–151]]</li>
    <li><b>Link to clinical practice.</b> SVR = 80 × (MAP − RAP)/CO (typical 1568 dyn·s·cm⁻⁵); MAP ≈ CO × SVR. In neuraxial block and sepsis SVR falls: phenylephrine, metaraminol, noradrenaline, vasopressin. [[K1 s. 151–153]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Pressure on the x axis, flow on the y axis: for a rigid tube, a straight line through the origin; for a distensible vessel, a curve that bends upwards and, at low pressure, collapses and falls to zero; for myogenic autoregulation, a horizontal plateau over the middle pressure range. Write R = 8ηl/πr⁴ beside it.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What happens to flow if the radius is halved? Why does flow increase in anaemia, and what is the best haematocrit? In which organs is autoregulation absent? Why does sympathetic stimulation direct blood to the brain and heart? What does an oscillometric device measure and what does it calculate? How would you correct hypotension after spinal anaesthesia? All the answers are in the sections above. [[K1 s. 149–153]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d34-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Wall: externa (connective tissue), media (smooth muscle and elastic tissue), intima (endothelium); large arteries are supplied by the vasa vasorum. Except for the pulmonary and umbilical arteries, arteries carry oxygenated blood. [[K1 s. 148]]</li>
    <li>Elastic arteries conduct, sustain diastolic pressure and damp the pulse; muscular arteries distribute to the organs and constrict with sympathetic tone. [[K1 s. 148]]</li>
    <li>R = 8ηl/πr⁴: when the radius doubles, flow increases 16-fold. Blood is not Newtonian: rouleaux formation at low flow, a high haematocrit and a low temperature all increase viscosity (best balance ≈ 0.3 haematocrit); below 300 μm the Fahraeus–Lindqvist effect reduces resistance. [[K1 s. 149]]</li>
    <li>In a distensible vessel resistance falls as pressure rises, and at pressures near zero the vessel collapses; myogenic autoregulation keeps flow constant in the brain, heart and kidney and is absent in skin. [[K1 s. 149–150]]</li>
    <li>Arterioles are the main site of resistance: they control organ flow, SVR and capillary hydrostatic pressure; their tone is set by local, humoral and neural factors. [[K1 s. 150–151]]</li>
    <li>SVR = 80 × (MAP − RAP)/CO ≈ 1568 dyn·s·cm⁻⁵; MAP = DBP + 1/3 PP, which fails in tachycardia; MAP calculated from the area under the invasive pressure waveform is accurate at any heart rate. [[K1 s. 152–153]]</li>
    <li>MAP ≈ CO × SVR: the anaesthetist manages pressure through preload, contractility, afterload, HR and SVR (neuraxial block, septic and cardiogenic shock, hypotensive anaesthesia). [[K1 s. 153]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="34"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/33">← Chapter 33 · Systemic circulation</a>
    <a href="#/dersler/fizyoloji/35">Next: Chapter 35 · Arterial pressure waveforms →</a>
  </nav>
</section>`,
};
