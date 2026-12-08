/* Fizyoloji Bölüm 33 · Sistemik dolaşım (K1 İngilizce baskı s. 145–147).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz33-1'] = {
  no: 1, kok: 'Consider the functions of the circulation and the distribution of circulating blood volume.', kagit: 'Paper A · physiology, Chapter 33', kaynak: '[[K1 s. 145]]',
  onermeler: [
    { t: 'More than half of the circulating blood volume is in the arterial system (arteries and arterioles).', d: false, n: 'False. The arterial system holds only 15% of the circulating blood; most (65%) is in the venous system. [[K1 s. 145]]' },
    { t: 'Most of the circulating blood is in the venous system because its compliance is greater.', d: true, n: 'True. The venous system contains 65% of the circulating blood and is an important blood reservoir. [[K1 s. 145]]' },
    { t: 'The capillaries contain about 20% of the circulating blood volume.', d: false, n: 'False. The capillaries hold about 5% of the blood; the remaining volume is shared between the pulmonary circulation (10%) and the heart chambers (5%). [[K1 s. 145]]' },
    { t: 'Production of atrial natriuretic peptide is among the functions of the circulation.', d: true, n: 'True. The circulation does not merely carry hormones; it produces some of them itself (e.g. atrial natriuretic peptide). [[K1 s. 145]]' },
    { t: 'Venous tone is responsible for maintaining venous return to the right atrium.', d: true, n: 'True. Veins act as a blood reservoir; venous tone maintains venous return to the right atrium. [[K1 s. 145]]' },
  ],
};
VERI.sorular['fiz33-2'] = {
  no: 2, kok: 'Comparing the systemic and pulmonary circulations:', kagit: 'Paper A · physiology, Chapter 33', kaynak: '[[K1 s. 145–146]]',
  onermeler: [
    { t: 'Typical systemic vascular resistance is about ten times typical pulmonary vascular resistance.', d: true, n: 'True. Typical SVR is 1600 and typical PVR 160 dyn·s·cm⁻⁵. [[K1 s. 146]]' },
    { t: 'Hypoxia causes vasoconstriction in the systemic arterioles.', d: false, n: 'False. Hypoxia dilates the systemic arterioles; in the pulmonary arterioles it causes vasoconstriction. [[K1 s. 146]]' },
    { t: 'In the pulmonary circulation, blood flow in the capillaries is still pulsatile.', d: true, n: 'True. Because the resistance of the pulmonary arteries and arterioles is low, the pulse persists as far as the capillaries; in the systemic capillaries flow is continuous because of the high arteriolar resistance. [[K1 s. 146]]' },
    { t: 'The right ventricle works as a pump generating pressure in the arterial system; this pressure drives blood flow to the tissues.', d: false, n: 'False. That is the role of the left ventricle in the systemic circulation. The right ventricle is a flow generator in the low-resistance pulmonary circulation. [[K1 s. 145]]' },
    { t: 'The pulmonary venous reservoir holds more blood than the systemic venous reservoir.', d: false, n: 'False. The pulmonary veins hold about 500 mL; the high-capacitance systemic veins hold more than 1000 mL of blood. Both can return blood to the circulation if needed. [[K1 s. 146]]' },
  ],
};
VERI.sorular['fiz33-3'] = {
  no: 3, kok: 'Blood velocity in the systemic circulation:', kagit: 'Paper A · physiology, Chapter 33', kaynak: '[[K1 s. 146–147]]',
  onermeler: [
    { t: 'As the arteries branch into arterioles and capillaries, the total cross-sectional area of the vessels at that level falls.', d: false, n: 'False. The cross-section of individual vessels becomes smaller but the total cross-sectional area increases dramatically; in the capillaries it reaches ≈ 4000 cm². [[K1 s. 146]]' },
    { t: 'If the aortic cross-sectional area is 4 cm² and the mean blood velocity 20 cm/s, aortic flow is 80 mL/s.', d: true, n: 'True. Q̇ = V × A = 20 cm/s × 4 cm² = 80 cm³/s = 80 mL/s. [[K1 s. 146]]' },
    { t: 'If aortic flow is 80 mL/s and the heart rate 60/min, the stroke volume is 80 mL.', d: true, n: 'True. At a heart rate of 60/min there is one cardiac cycle every second; the 80 mL that passes in one second is the volume of one beat. [[K1 s. 146]]' },
    { t: 'Mean blood velocity in the capillaries is about 0.2 mm/s.', d: true, n: 'True. V = Q̇/A = 80/4000 = 0.02 cm/s = 0.2 mm/s; slow enough for capillary–tissue exchange. [[K1 s. 146–147]]' },
    { t: 'From the venules towards the venae cavae, the cross-section of individual vessels grows while the total cross-sectional area falls and the blood speeds up.', d: true, n: 'True. The total cross-section of the venae cavae is 7 cm²; the velocity rises to 12 cm/s. [[K1 s. 147]]' },
  ],
};

const D33_NAV = [
  ['d33-islev', 'Functions'], ['d33-parca', 'Compartments and blood volume'], ['d33-fark', 'Systemic and pulmonary'],
  ['d33-hiz', 'Flow velocity'], ['d33-p1', 'Part I'], ['d33-p2', 'Part II'], ['d33-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/33'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 33', baslik: 'Systemic circulation',
  lede: 'The cardiovascular system distributes blood to the body and is divided into the pulmonary and systemic circulations; the systemic circulation is a "constant pressure, variable flow" system. [[K1 s. 145]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D33_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d33-islev">
  <h2>What is the circulation for?</h2>
  <p class="intro">The circulation is a transport and distribution system: it carries gases, nutrients, waste, water, immune components, hormones and heat from one part of the body to another. [[K1 s. 145]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>What does the blood carry, and between which organs?</h3></div>
    <div data-viz="f33_islev"></div>
    <p class="viz-cap" aria-live="polite"><b>Nine functions.</b> Select a function to see what the blood carries, where it comes from and where it goes. [[K1 s. 145]]</p>
    <p class="viz-foot">Schematic map; the position of the organs and the length of the pathways are not to scale [[K1 s. 145]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>What is carried: O₂ from the lung to the tissues, CO₂ from the tissues to the lung; metabolic waste from the tissues to the liver and kidney for elimination; nutrients from where they are absorbed (gut) or produced (liver) to the tissues. Body water and electrolytes are distributed between the intracellular, interstitial and intravascular compartments. Immune components such as antibodies, leucocytes and complement, and hormones (e.g. from the parathyroid gland to the kidney) are also carried in the blood. [[K1 s. 145]]</p>
    <p>The circulation produces some hormones itself (e.g. atrial natriuretic peptide) and helps regulate temperature by redistributing blood between the core organs and the skin. The anaesthetist exploits this transport property to give drugs, fluid, nutrition and heat. [[K1 s. 145]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d33-parca">
  <h2>Parts of the systemic circulation: where is the blood held?</h2>
  <p class="intro">The systemic circulation consists of a pump and three vascular compartments; most of the circulating blood is in the veins rather than the arteries because the veins have the greatest compliance. [[K1 s. 145]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How is the circulating blood volume distributed among the compartments?</h3></div>
    <div data-viz="f33_hacim"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> The area of each compartment is proportional to the blood volume it holds. Touch a compartment or increase venous tone: where does the blood in the reservoir go? [[K1 s. 145]]</p>
    <p class="viz-foot">The percentages are from the book [[K1 s. 145]]; venous reservoir &gt; 1000 mL [[K1 s. 146]]. The volume shifted when tone increases is illustrative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The pump is the left ventricle (LV): it drives blood along the vessels. The vascular compartments are the arterial system (arteries, arterioles), the capillaries and the venous system (venules, veins). [[K1 s. 145]]</p>
    <p>The arterial system holds only 15% of the circulating blood and the venous system 65%; the rest is shared between the pulmonary circulation (10%), the heart chambers (5%) and the capillaries (5%). Veins are therefore an important blood reservoir; venous tone maintains venous return to the right atrium. [[K1 s. 145]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d33-fark">
  <h2>Systemic and pulmonary circulations: pressure generator, flow generator</h2>
  <p class="intro">The LV generates pressure in the arterial system and each tissue draws the flow it needs from this pressure difference; the right ventricle (RV), in contrast, is a flow generator in the low-resistance pulmonary circulation. [[K1 s. 145]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How does pressure fall along the vascular tree?</h3></div>
    <div data-viz="f33_basinc"></div>
    <p class="viz-cap" aria-live="polite"><b>Two circulations side by side.</b> Systemic arterial pressure is 140/80 mmHg (mean 100), pulmonary 25/8 mmHg (mean 15). Increase tissue demand or simulate hypoxia. [[K1 s. 146]]</p>
    <p class="viz-foot">Schematic: the shape of the pressure fall between compartments and the flow bars are illustrative; arterial and venous pressures are from the book [[K1 s. 146]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The main function of the pulmonary circulation is to carry blood from the RV to the lungs for gas exchange (Chapter 23). In the systemic circulation, where the blood leaving the LV goes is determined by local tissue metabolism or stereotyped responses (e.g. increased sympathetic outflow). The main differences between the two circulations arise from this pressure difference. [[K1 s. 145]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Feature</th><th>Systemic circulation</th><th>Pulmonary circulation</th></tr></thead>
      <tbody>
        <tr><td><b>Arterial pressure</b> (systolic/diastolic; mean)</td><td>140/80 mmHg; 100 mmHg</td><td>25/8 mmHg; 15 mmHg</td></tr>
        <tr><td><b>Arterial wall</b>; resting tone</td><td>Thick, elastic; markedly constricted at rest</td><td>Thin, distensible; no vasoconstrictor tone at rest</td></tr>
        <tr><td><b>Arterioles</b>; resistance</td><td>Thick muscular wall, narrow lumen; high resistance, SVR ≈ 1600 dyn·s·cm⁻⁵</td><td>Thin wall, wide lumen; low resistance, PVR ≈ 160 dyn·s·cm⁻⁵</td></tr>
        <tr><td><b>Arteriolar response to hypoxia</b></td><td>Vasodilatation</td><td>Vasoconstriction</td></tr>
        <tr><td><b>Capillary wall</b></td><td>Thin: exchange of O₂, CO₂ and nutrients</td><td>Very thin: efficient gas exchange</td></tr>
        <tr><td><b>Capillary flow</b></td><td>Continuous because of the high arteriolar resistance</td><td>Still pulsatile because of the low arterial and arteriolar resistance</td></tr>
        <tr><td><b>Capillary distensibility</b></td><td>Internal and external pressures change little, so the radius changes little</td><td>Compressed when alveolar pressure rises, widened when pulmonary venous pressure rises</td></tr>
        <tr><td><b>Mean venous pressure</b></td><td>2 mmHg</td><td>5 mmHg</td></tr>
        <tr><td><b>Venous reservoir</b></td><td>High capacitance: &gt; 1000 mL</td><td>About 500 mL</td></tr>
      </tbody>
    </table>
  </div>
  <p class="small muted" style="margin-top:8px">Both venous reservoirs can return blood to the circulation when needed. [[K1 s. 146]]</p>
</section>

<section class="wrap blk ders-sec" id="d33-hiz">
  <h2>Blood velocity: the larger the cross-section, the slower the blood</h2>
  <p class="intro">The same flow passes through every level of the vascular tree; the velocity of the blood is therefore inversely proportional to the total cross-sectional area of all the vessels at that level: V = Q̇/A. [[K1 s. 146]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From the aorta to the venae cavae: total cross-sectional area and velocity</h3></div>
    <div data-viz="f33_hiz"></div>
    <p class="viz-cap" aria-live="polite"><b>Aorta.</b> Cross-sectional area 4 cm², mean velocity 20 cm/s: Q̇ = 20 × 4 = 80 mL/s. Change the vessel level and watch where the blood slows down. [[K1 s. 146]]</p>
    <p class="viz-foot">Cross-sectional area is on a logarithmic axis. The aortic, capillary and vena cava values are from the book [[K1 s. 146–147]]; the intermediate levels are illustrative values showing the shape of the curve.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In the equation, V is velocity (cm/s, the distance travelled per unit time), Q̇ is flow (mL/s, the volume of blood passing a point per unit time) and A is the cross-sectional area of the vessel (cm²). In the adult, aortic flow is 80 mL/s; at a heart rate of 60/min there is one cycle every second, so the stroke volume is 80 mL. [[K1 s. 146]]</p>
    <p>As the arteries branch, the cross-section of each vessel falls, but the total cross-sectional area of all the vessels at the same level rises dramatically. In the capillaries the total cross-section is ≈ 4000 cm² and the velocity is 80/4000 = 0.02 cm/s = 0.2 mm/s: slow enough for capillary–tissue exchange. [[K1 s. 146–147]]</p>
    <p>From the venules to the veins, the cross-section of a single vessel grows while the total cross-section of the system falls. Veins of the lower body join in the inferior vena cava and those of the upper body in the superior vena cava. Flow into the right atrium equals cardiac output, apart from a small amount that filters into the interstitium and is carried by the lymphatics; the combined cross-sectional area of the venae cavae is 7 cm² and blood velocity there is 12 cm/s. [[K1 s. 147]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> 80/7 ≈ 11.4 cm/s; the 12 cm/s in the book is a rounded value. The book refers to the comparison table as "Table 31.1"; the table in question is this chapter's table. Because the filtered fluid returns to the venae cavae through the subclavian veins as lymph, the flow into the right atrium is in practice equal to cardiac output.</div>
</section>

<section class="wrap blk ders-sec" id="d33-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF questions on this short chapter test numerical values as well as physiological principles: the distribution of blood volume (15% arterial, 65% venous, 10% pulmonary, 5% heart, 5% capillary), systemic and pulmonary pressures, SVR and PVR, the opposing arteriolar responses to hypoxia, pulsatile flow in the pulmonary capillaries, the volumes of the two venous reservoirs, and blood velocities in the aorta, capillaries and venae cavae calculated using V = Q̇/A. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz33-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz33-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz33-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d33-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the compartments of the systemic circulation and the distribution of blood volume among them. Why does the velocity of blood change as it travels from the aorta to the capillaries? How does the systemic circulation differ from the pulmonary circulation?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Start with a definition.</b> The circulation distributes blood to the body; the systemic circulation is a "constant pressure, variable flow" system. List its functions: transport of O₂, CO₂, waste, nutrients, water and electrolytes, immune components and hormones, ANP production, temperature regulation. [[K1 s. 145]]</li>
    <li><b>Parts.</b> Pump (LV), arterial system (arteries, arterioles), capillaries, venous system (venules, veins). [[K1 s. 145]]</li>
    <li><b>Blood volume.</b> 15% arterial, 65% venous (greatest compliance: a reservoir, and venous tone maintains venous return), 10% pulmonary, 5% heart chambers, 5% capillary. [[K1 s. 145]]</li>
    <li><b>Velocity.</b> V = Q̇/A. Aorta 4 cm² × 20 cm/s = 80 mL/s; at 60/min the stroke volume is 80 mL. In the capillaries the total cross-section is ≈ 4000 cm² and the velocity 0.2 mm/s: there is time for exchange. In the venae cavae 7 cm², 12 cm/s. [[K1 s. 146–147]]</li>
    <li><b>Difference from the pulmonary circulation.</b> The LV generates pressure, the RV generates flow. Pressures 140/80 (100) and 25/8 (15) mmHg; SVR 1600, PVR 160 dyn·s·cm⁻⁵; hypoxia dilates the systemic arterioles and constricts the pulmonary ones; flow in the pulmonary capillaries is pulsatile; venous reservoir &gt; 1000 mL and ≈ 500 mL. [[K1 s. 145–146]]</li>
    <li><b>Link it to anaesthesia.</b> Drugs, fluid, nutrition and heat are delivered through this distribution system; the venous reservoir can return blood to the circulation when needed. [[K1 s. 145–146]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. On the x axis, seven vessel levels from the aorta to the venae cavae; on the left y axis plot total cross-sectional area on a logarithmic scale (4 → 4000 → 7 cm²), on the right y axis the mean velocity (20 → 0.02 → 12 cm/s). Show that the curves follow opposite trends: total cross-sectional area is greatest in the capillaries, where velocity is lowest. Write V = Q̇/A underneath.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is most of the blood in the veins, and what is the use of this during haemorrhage? How do you calculate stroke volume from aortic cross-section and velocity? Why is flow pulsatile in the pulmonary capillaries? Why do the systemic and pulmonary vessels respond to hypoxia in opposite ways? How does the flow into the right atrium compare with cardiac output? All the answers are in the sections above. [[K1 s. 145–147]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d33-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The circulation carries gases, waste, nutrients, water and electrolytes, immune components and hormones, produces ANP and helps regulate temperature; the anaesthetist uses it to give drugs, fluid, nutrition and heat. [[K1 s. 145]]</li>
    <li>Systemic circulation: LV (pump), arterial system, capillaries, venous system; "constant pressure, variable flow". [[K1 s. 145]]</li>
    <li>Blood volume: 65% venous, 15% arterial, 10% pulmonary circulation, 5% heart chambers, 5% capillaries. Veins are the reservoir; venous tone maintains venous return. [[K1 s. 145]]</li>
    <li>The LV is the pressure generator and the RV the flow generator; the differences between the systemic and pulmonary circulations arise from this pressure difference. [[K1 s. 145]]</li>
    <li>Systemic / pulmonary: 140/80 (100) / 25/8 (15) mmHg; SVR 1600 / PVR 160 dyn·s·cm⁻⁵; dilatation / constriction in response to hypoxia; capillary flow continuous / pulsatile; venous pressure 2 / 5 mmHg; reservoir &gt; 1000 / ≈ 500 mL. [[K1 s. 146]]</li>
    <li>V = Q̇/A: in the aorta 4 cm², 20 cm/s, 80 mL/s (stroke volume 80 mL at 60/min); in the capillaries ≈ 4000 cm², 0.2 mm/s; in the venae cavae 7 cm², 12 cm/s. [[K1 s. 146–147]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="33"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/32">← Chapter 32 · Cardiac ischaemia</a>
    <a href="#/dersler/fizyoloji/34">Next: Chapter 34 · The arterial system →</a>
  </nav>
</section>`,
};
