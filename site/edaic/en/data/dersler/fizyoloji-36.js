/* Fizyoloji Bölüm 36 · Kapillerler ve endotel (K1 İngilizce baskı s. 158–162).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz36-1'] = {
  no: 1, kok: 'Capillary types and capillary–tissue exchange:', kagit: 'Paper A · physiology, Chapter 36', kaynak: '[[K1 s. 158–159]]',
  onermeler: [
    { t: 'Renal glomerular capillaries are continuous capillaries.', d: false, n: 'False. Capillaries of the glomerulus, intestinal mucosa and choroid plexus are fenestrated; continuous capillaries are found in muscle, brain and connective tissue. [[K1 s. 158]]' },
    { t: 'Discontinuous sinusoidal capillaries in the liver and spleen lack tight junctions.', d: true, n: 'True. In these organs tight junctions are absent in addition to the large fenestrae, so cells pass even more easily. [[K1 s. 158]]' },
    { t: 'The fenestrae of bone marrow sinusoidal capillaries are large enough for red and white cells to pass.', d: true, n: 'True. These fenestrae reach up to 10 μm; cells can pass in the bone marrow and lymph nodes. [[K1 s. 158]]' },
    { t: 'Pinocytosis is the main route of capillary–tissue exchange.', d: false, n: 'False. Pinocytosis is an energy-dependent form of endocytosis and makes only a small contribution to exchange; the main routes are diffusion and bulk flow. [[K1 s. 159]]' },
    { t: 'Small lipophilic molecules such as inhalational anaesthetics cross the phospholipid bilayer of the endothelial cell by diffusion.', d: true, n: 'True. O₂, CO₂ and small lipophilic molecules (e.g. anaesthetic agents) diffuse directly across the cell membrane. [[K1 s. 158]]' },
  ],
};
VERI.sorular['fiz36-2'] = {
  no: 2, kok: 'Regarding the Starling filtration forces (using the normal values in the book):', kagit: 'Paper A · physiology, Chapter 36', kaynak: '[[K1 s. 159–161]]',
  onermeler: [
    { t: 'The oncotic pressure of the interstitial fluid draws fluid into the capillary.', d: false, n: 'False. Interstitial oncotic pressure (πi) is a force that pulls fluid out of the capillary; the forces pulling it in are interstitial hydrostatic pressure (Pi) and plasma oncotic pressure (πc). [[K1 s. 159]]' },
    { t: 'At the venous end of the capillary (Pc 10 mmHg) the net pressure is about −13 mmHg; fluid returns to the capillary.', d: true, n: 'True. (10 − 2) − (24 − 3) = −13 mmHg: reabsorption. At the arteriolar end, (36 − 2) − (24 − 3) = +13 mmHg, filtration. [[K1 s. 159–160]]' },
    { t: 'If the reflection coefficient σ = 1, the capillary wall is completely permeable to proteins.', d: false, n: 'False. σ = 1 means the wall is 100% impermeable to proteins; as σ falls, protein leaks through (e.g. proteinuria in glomerular disease). [[K1 s. 159, 161]]' },
    { t: 'Normally all the fluid filtered each day is reabsorbed at the venous end of the capillary.', d: false, n: 'False. Filtration and reabsorption do not match exactly: about 4 L/day of net filtrate returns to the circulation via the lymphatic system and the thoracic duct. [[K1 s. 160–161]]' },
    { t: 'Arteriolar vasodilatation and venular venoconstriction raise capillary hydrostatic pressure and cause net filtration.', d: true, n: 'True. Both raise Pc; arteriolar vasoconstriction and venular venodilatation lower Pc and cause reabsorption. [[K1 s. 161]]' },
  ],
};
VERI.sorular['fiz36-3'] = {
  no: 3, kok: 'Control of the microcirculation and endothelial functions:', kagit: 'Paper A · physiology, Chapter 36', kaynak: '[[K1 s. 161–162]]',
  onermeler: [
    { t: 'At rest only about a quarter of the capillaries are open.', d: true, n: 'True. When the metabolic activity of the tissues is low, most precapillary sphincters are closed. [[K1 s. 161]]' },
    { t: 'A precapillary sphincter is one or two smooth muscle cells surrounding the venous end of the capillary.', d: false, n: 'False. The sphincter forms a cuff at the arteriolar end of the capillary; when it contracts, blood cannot enter the network and is diverted to other capillaries or, via metarterioles, to the venules. [[K1 s. 161]]' },
    { t: 'Endothelin is a potent vasodilator.', d: false, n: 'False. Endothelin is a potent vasoconstrictor; NO and prostacyclin (PGI₂) are vasodilators. [[K1 s. 162]]' },
    { t: 'The thrombomodulin–thrombin complex activates protein C.', d: true, n: 'True. Thrombomodulin binds thrombin and removes it from the circulation; the complex activates protein C, a potent anticoagulant. [[K1 s. 162]]' },
    { t: 'Heparan sulphate activates antithrombin III; antithrombin III in turn inactivates thrombin and factor Xa.', d: true, n: 'True. Heparan sulphate is a molecule bound to the endothelial membrane and exerts its anticoagulant effect in this way. [[K1 s. 162]]' },
  ],
};

const D36_NAV = [
  ['d36-tip', 'Function and types'], ['d36-degisim', 'Exchange routes'], ['d36-starling', 'Starling forces'],
  ['d36-klinik', 'Starling in the clinic'], ['d36-sfinkter', 'Precapillary sphincter'], ['d36-endotel', 'Endothelium'],
  ['d36-p1', 'Part I'], ['d36-p2', 'Part II'], ['d36-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/36'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 36', baslik: 'Capillaries and endothelium',
  lede: 'With walls one cell thick, capillaries deliver nutrients to the tissues, remove waste products and distribute body water between the intravascular space and the interstitium; the endothelium that forms this wall also governs vascular tone, coagulation and inflammation. [[K1 s. 158, 162]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D36_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d36-tip">
  <h2>The function of the capillary and its three types</h2>
  <p class="intro">Unlike the walls of arteries and veins, the capillary wall consists almost entirely of endothelium: a single layer of cells supported by a basement membrane. How "leaky" this layer is varies with the tissue. [[K1 s. 158]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>What passes through which capillary?</h3></div>
    <div data-viz="f36_tip"></div>
    <p class="viz-cap" aria-live="polite"><b>Continuous capillary.</b> Uninterrupted basement membrane, endothelial cells joined by tight junctions. Select a capillary type to see its wall structure and which particles can pass through. [[K1 s. 158]]</p>
    <p class="viz-foot">Schematic sections; sizes are not to scale. The sizes of the fenestrae (60–80 nm) and sinusoidal openings (≤ 10 μm) are taken from the book [[K1 s. 158]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Capillaries are 5–10 μm in diameter and form an interwoven network, the capillary bed. They have two functions: bringing nutrients to the tissues and removing metabolites, and distributing body water between the intravascular and interstitial fluid compartments. [[K1 s. 158]]</p>
    <p><b>Continuous capillaries</b> are the commonest type (muscle, brain, connective tissue). In the brain, tight junctions hold the cells especially tightly together and astrocyte foot processes surround them: the blood–brain barrier (Chapter 47). Here only the smallest molecules, such as water, O₂ and CO₂, pass freely; nutrients, metabolites and drugs depend on carrier-mediated transport. [[K1 s. 158]]</p>
    <p><b>Fenestrated capillaries</b> (renal glomerulus, intestinal mucosa, choroid plexus) have pores 60–80 nm wide (fenestrae) within the endothelial cell; they are much more permeable and let almost everything through except the largest plasma proteins (e.g. albumin). <b>Sinusoidal capillaries</b> are a special fenestrated type: in the bone marrow and lymph nodes, red and white cells pass through openings of up to 10 μm. In the liver and spleen the tight junctions are also absent: <b>discontinuous sinusoidal capillaries</b>. [[K1 s. 158]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d36-degisim">
  <h2>Capillary–tissue exchange: three routes and bolus flow</h2>
  <p class="intro">Exchange depends both on the matrix properties of the basement membrane and on the endothelial layer, and occurs by three routes: simple diffusion, bulk flow and pinocytosis. [[K1 s. 158]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How does a substance cross the capillary wall?</h3></div>
    <div data-viz="f36_yol"></div>
    <p class="viz-cap" aria-live="polite"><b>Simple diffusion.</b> Small lipophilic molecules such as O₂, CO₂ and anaesthetics cross the cell membrane; small water-soluble molecules cross through pores or between cells. Follow the routes and bolus flow in turn. [[K1 s. 158]]</p>
    <p class="viz-foot">Schematic; particle numbers and speeds are representative. Capillary and red cell diameter ≈ 7 μm and the ≈ 30% rise in effective viscosity with bolus flow are from the book [[K1 s. 159]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The rate of <b>diffusion</b> is determined mainly by the concentration (or partial pressure) difference of the substance across the wall: Fick's law (Chapter 10). In <b>bulk flow</b>, water is filtered through fluid-filled pores in the cell (fenestrae) or between cells (tight junctions) and carries dissolved substances (e.g. electrolytes) with it; it is particularly important in the fenestrated glomerular capillaries and is governed by Starling forces. <b>Pinocytosis</b> is an energy-dependent form of endocytosis in which material in the lumen is enclosed by the membrane and carried across the cell as a vesicle (Chapter 4); its contribution is small. [[K1 s. 158–159]]</p>
    <p>The capillary diameter is the same as that of a red cell (≈ 7 μm): the cell fits only by deforming, and flow becomes alternating "boluses" of red cells and plasma. This is an example of the non-Newtonian behaviour of blood. Turbulence, which is undesirable in large vessels because it increases resistance and reduces flow, here mixes the plasma and facilitates exchange; the effective viscosity rises by only ≈ 30%, much less than expected with turbulent flow. [[K1 s. 159]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The red cell is a biconcave disc (both faces are dished); the book says "biconvex". The Reynolds number in a capillary is very low; the book's "controlled turbulence" refers to the small eddies that circulate in the plasma bolus between red cells.</div>
</section>

<section class="wrap blk ders-sec" id="d36-starling">
  <h2>Starling forces: why does fluid first leave and then return?</h2>
  <p class="intro">Net fluid movement across the capillary wall depends on the balance of four opposing Starling forces; three of them stay constant, so the direction is determined by the capillary hydrostatic pressure (Pc). [[K1 s. 159]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four forces and the net pressure along the capillary</h3></div>
    <div data-viz="f36_starling"></div>
    <p class="viz-cap" aria-live="polite"><b>Arteriolar end.</b> Pc 36 mmHg: (36 − 2) − (24 − 3) = 13 mmHg outwards, filtration. Move the slider towards the venular end. [[K1 s. 159]]</p>
    <p class="viz-foot">Pc is assumed to fall linearly between the ends (schematic); 36, 10, 24, 2 and 3 mmHg are from the book [[K1 s. 159–160]]. The book calls the result of the equation the "net filtration pressure"; when multiplied by Kf the result is not a pressure but the volume of fluid filtered per unit time.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The forces pushing fluid out are the capillary hydrostatic pressure (Pc) and the interstitial oncotic pressure (πi); those pulling it in are the interstitial hydrostatic pressure (Pi) and the plasma oncotic pressure (πc). The Starling equation: net filtration = Kf [(Pc − Pi) − σ(πc − πi)]. Kf is the filtration coefficient and reflects the water permeability of the wall (high Kf, high permeability). σ is the reflection coefficient and reflects the permeability of the wall to proteins (σ = 1: proteins do not pass at all). Because the wall is normally relatively impermeable to proteins, the equation simplifies to (Pc − Pi) − (πc − πi); pressures are usually measured in mmHg. [[K1 s. 159]]</p>
    <p>πc is 24, Pi 2 and πi 3 mmHg. With Pc 36 mmHg at the arteriolar end the net pressure is +13 mmHg (filtration), and with Pc 10 mmHg at the venous end it is −13 mmHg (reabsorption). The two do not match exactly: about 4 L/day of net filtrate is formed and returns to the circulation via the lymphatic system and the thoracic duct. [[K1 s. 159–161]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d36-klinik">
  <h2>What regulates Pc? Starling forces in the clinic</h2>
  <p class="intro">The body controls bulk flow through Pc; the same four forces explain renal filtration, oedema, why alveoli stay dry and how fluid returns to the circulation during haemorrhage. [[K1 s. 161]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The area between Pc and πc: filtration or reabsorption?</h3></div>
    <div data-viz="f36_klinik"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> Pc falls from 36 to 10 mmHg, while πc stays flat at 24 mmHg. Area 1, where Pc is above πc, represents filtration. Area 2, where Pc is below πc, represents reabsorption. Select a condition. [[K1 s. 160]]</p>
    <p class="viz-foot">As in the book's graph, Pi and πi are not shown (they are small and close to each other). The numbers for curves other than normal (36, 10, 24) and lung (mean Pc 8, πc ≈ 24) are representative; only the direction of change is from the book [[K1 s. 160–161]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Arteriolar and venular tone is regulated by the sympathetic nervous system. Arteriolar vasodilatation and venular venoconstriction raise Pc (net filtration); arteriolar vasoconstriction and venular venodilatation lower Pc (net reabsorption). [[K1 s. 161]]</p>
    <p><b>Kidney:</b> the arrangement of afferent and efferent arterioles keeps Pc high in the glomerular capillaries; the kidney thereby filters 180 L of plasma a day. In glomerular disease σ falls and albumin passes into the filtrate: proteinuria. <b>Critical illness:</b> hypoalbuminaemia lowers πc, net filtration increases and peripheral oedema develops. <b>Congestive cardiac failure:</b> venous pressure rises, net filtration again increases and peripheral oedema results. [[K1 s. 161]]</p>
    <p><b>Lung:</b> the pulmonary circulation is low pressure; mean Pc is only 8 mmHg while πc is the same (≈ 24 mmHg). Net reabsorption keeps the alveoli dry. In left ventricular failure the pulmonary venous pressure, and therefore Pc, rises; if it rises enough, fluid is filtered into the alveoli: pulmonary oedema. [[K1 s. 161]]</p>
  </div>
  <div class="card" style="margin-top:14px"><span class="tag clin">Clinical relevance · haemorrhage</span>
    <p style="margin-top:8px">Sudden blood loss risks organ hypoperfusion. Through many reflexes and mechanisms the body greatly increases sympathetic outflow (Chapter 40); arteriolar vasoconstriction both raises SVR, preserving mean arterial pressure and therefore organ perfusion pressure, and lowers Pc in the capillaries downstream. According to the Starling equation, fluid is reabsorbed from the interstitium: ≈ 500 mL moves into the vessels in 30 minutes. This autotransfusion is an important compensation that transiently increases the circulating volume. [[K1 s. 161]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> According to the revised Starling principle in the book's suggested reading, in most tissues there is no sustained reabsorption at the venous end; the oncotic pressure difference arises between plasma and the fluid beneath the endothelial glycocalyx and the filtered fluid returns mainly via the lymphatics. In situations where Pc falls suddenly, such as haemorrhage, transient reabsorption does still occur; for the exam, you should know the classical model presented in the book.</div>
</section>

<section class="wrap blk ders-sec" id="d36-sfinkter">
  <h2>Blood does not always pass through all the capillaries</h2>
  <p class="intro">At rest only about a quarter of the capillaries are open; the precapillary sphincters determine which network receives blood. [[K1 s. 161]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The sphincters open as metabolic activity increases</h3></div>
    <div data-viz="f36_sfinkter"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> Most sphincters are closed; blood flows through open capillaries and the metarteriole to reach the venule. Increase the activity of the tissue. [[K1 s. 161]]</p>
    <p class="viz-foot">Schematic network; the proportion of open capillaries at rest ≈ 1/4 (from the book [[K1 s. 161]]), the intermediate proportions are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Blood can pass from arteriole to venule through short shunt vessels called metarterioles without entering the capillary network at all. A precapillary sphincter is one or two smooth muscle cells that form a cuff around the arteriolar end of the capillary. When it contracts, blood cannot enter the network and is diverted to other capillaries or, via the metarteriole, to the venules; when it relaxes, blood passing through the network carries O₂ and nutrients to the tissue. [[K1 s. 161]]</p>
    <p>Sphincter tone, like that of arterioles (Chapter 34), is controlled by neural and local metabolic factors. At rest the tissue's O₂ and nutrient requirement is low and most sphincters are closed. In active tissues such as exercising muscle, neural stimulation, low O₂ tension and high concentrations of metabolites (e.g. H⁺, CO₂) open most of the sphincters; O₂ and substrate again reach the tissue. [[K1 s. 161]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d36-endotel">
  <h2>The endothelium: not a passive lining</h2>
  <p class="intro">In an adult the endothelium is ≈ 1 kg of cells; as a semipermeable membrane it controls the passage of gases, nutrients and metabolites, and in addition it governs vascular tone, haemostasis and inflammation. [[K1 s. 162]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The three jobs of the endothelial cell</h3></div>
    <div data-viz="f36_endotel"></div>
    <p class="viz-cap" aria-live="polite"><b>Vasoactive substances.</b> NO and PGI₂ relax smooth muscle, whereas endothelin causes it to contract. Select a function; in haemostasis, switch between "intact" and "damaged". [[K1 s. 162]]</p>
    <p class="viz-foot">Schematic cell; the size and arrangement of the molecules are representative [[K1 s. 162]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Vasoactive substances.</b> The most important are nitric oxide (NO), prostacyclin (PGI₂) and endothelin (ET); they are released in response to local metabolic and mechanical stimuli and largely determine vascular tone. NO is made from L-arginine by NO synthase (NOS). Three aspects matter to the anaesthetist: inhaled NO dilates the pulmonary arterioles and lowers PVR in neonatal and adult pulmonary hypertension and in ARDS; NO released when a vein is traumatised (e.g. by tapping) causes local venodilatation and makes cannulation easier; NO donors such as glyceryl trinitrate dilate the capacitance veins and reduce venous return and preload, so myocardial O₂ demand falls and angina resolves. [[K1 s. 162]]</p>
    <p><b>Haemostasis</b> (Chapter 72). Intact endothelium is anticoagulant: thrombomodulin binds thrombin and removes it from the circulation, and the complex activates protein C, a potent anticoagulant; NO and PGI₂ suppress platelet aggregation; membrane-bound heparan sulphate activates antithrombin III, which inactivates thrombin and factor Xa. Damaged endothelium becomes procoagulant: von Willebrand factor (vWF), made by the endothelium, binds factor VIII in plasma; when the vessel is injured it acts as an adhesion molecule that binds platelets to the exposed basement membrane collagen and activates the platelets. [[K1 s. 162]]</p>
    <p><b>Inflammation</b> (Chapter 75). Cytokines such as interleukin 1 and TNF stimulate expression of adhesion molecules on the endothelium; neutrophils and lymphocytes roll along the surface and then migrate through the endothelial layer. [[K1 s. 162]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book says "tissue necrosis factor"; the correct name of the cytokine is tumour necrosis factor (TNF).</div>
</section>

<section class="wrap blk ders-sec" id="d36-p1">
  <h2>In Part I</h2>
  <p class="intro">MTFs most often ask about numbers and directions: the location and features of the capillary types, the three exchange routes, the direction of the four Starling forces and the equation, 36/10/24/2/3 mmHg and ±13 mmHg, the meaning of Kf and σ, ≈ 4 L/day of lymph, the changes in Pc and πc in clinical situations, one quarter of capillaries open at rest, and the vasoactive, coagulation and inflammatory molecules of the endothelium. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz36-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz36-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz36-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d36-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the forces that determine fluid movement across the capillary wall. How does this balance change in hypoalbuminaemia and in haemorrhage?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opener. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Define capillaries.</b> 5–10 μm, endothelium one cell thick on a basement membrane; their functions are nutrient–metabolite exchange and distribution of body water between the intravascular space and the interstitium. Three types: continuous, fenestrated, sinusoidal. [[K1 s. 158]]</li>
    <li><b>Exchange routes.</b> Diffusion (Fick), bulk flow (Starling forces), pinocytosis (small contribution). [[K1 s. 158–159]]</li>
    <li><b>Four forces and the equation.</b> Outwards: Pc, πi; inwards: Pi, πc. Net filtration = Kf [(Pc − Pi) − σ(πc − πi)]; Kf is water permeability, σ the protein reflection coefficient (σ = 1: protein does not pass). [[K1 s. 159]]</li>
    <li><b>Illustrate with numbers.</b> πc 24, Pi 2, πi 3 mmHg; at the arteriolar end Pc 36 → +13 mmHg filtration, at the venous end Pc 10 → −13 mmHg reabsorption; the difference of ≈ 4 L/day returns via the lymphatics and the thoracic duct. [[K1 s. 159–161]]</li>
    <li><b>Hypoalbuminaemia.</b> πc falls, net filtration increases, peripheral oedema. For comparison, CCF (venous pressure ↑), kidney (high Pc; proteinuria if σ ↓) and lung (Pc 8 mmHg, dry alveolus; pulmonary oedema in LV failure). [[K1 s. 161]]</li>
    <li><b>Haemorrhage.</b> Sympathetic outflow ↑ → arteriolar vasoconstriction → SVR ↑ maintains MAP, and with Pc ↓ interstitial fluid is reabsorbed: ≈ 500 mL autotransfusion in 30 minutes. [[K1 s. 161]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. First draw a horizontal capillary and place arrows for the four forces at the arteriolar and venular ends. Below it add a graph with position along the capillary on the x axis and pressure (mmHg) on the y axis: the Pc line falling from 36 to 10, the flat πc line at 24; shade the upper area between them as "1 · filtration" and the lower area as "2 · reabsorption". For hypoalbuminaemia, lower the πc line.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What do σ and Kf describe? Why do the alveoli stay dry and how does pulmonary oedema develop? Why does the kidney filter so much, and why does proteinuria occur? How does sympathetic tone change Pc? What opens the precapillary sphincter? What are the anticoagulant and procoagulant properties of the endothelium? All the answers are in the sections above. [[K1 s. 159–162]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d36-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Capillaries: 5–10 μm, a single layer of endothelium + basement membrane. Continuous (muscle, brain, connective tissue; tight junctions; blood–brain barrier in the brain), fenestrated (glomerulus, intestine, choroid plexus; 60–80 nm), sinusoidal (bone marrow, lymph node; ≤ 10 μm; discontinuous without tight junctions in the liver and spleen). [[K1 s. 158]]</li>
    <li>Exchange: diffusion (gradient-dependent, Fick), bulk flow (Starling), pinocytosis (small contribution). Bolus flow mixes the plasma and increases viscosity by only ≈ 30%. [[K1 s. 158–159]]</li>
    <li>Net filtration = Kf [(Pc − Pi) − σ(πc − πi)]; outwards Pc and πi, inwards Pi and πc. Normally +13 mmHg (Pc 36) → −13 mmHg (Pc 10); ≈ 4 L/day of net filtrate returns via the lymphatics. [[K1 s. 159–161]]</li>
    <li>Arteriolar dilatation or venular constriction raises Pc; high Pc allows the kidney to filter 180 L/day, hypoalbuminaemia and CCF cause oedema, and in the lung a Pc of 8 mmHg keeps the alveoli dry. [[K1 s. 161]]</li>
    <li>In haemorrhage, sympathetic arteriolar constriction lowers Pc: ≈ 500 mL autotransfusion in 30 minutes. [[K1 s. 161]]</li>
    <li>At rest ≈ a quarter of capillaries are open; precapillary sphincters open in response to neural stimulation, low O₂ tension and high concentrations of H⁺ and CO₂; metarterioles bypass the network. [[K1 s. 161]]</li>
    <li>Endothelium (≈ 1 kg): NO and PGI₂ are vasodilators, and ET is a vasoconstrictor; anticoagulant through thrombomodulin, protein C and heparan sulphate–antithrombin III, procoagulant through vWF; adhesion molecules with IL-1 and TNF. [[K1 s. 162]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="36"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/35">← Chapter 35 · Arterial pressure waveforms</a>
    <a href="#/dersler/fizyoloji/37">Next: Chapter 37 · The venous system →</a>
  </nav>
</section>`,
};
