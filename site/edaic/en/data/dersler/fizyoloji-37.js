/* Fizyoloji Bölüm 37 · Venöz sistem (K1 İngilizce baskı s. 163–165).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz37-1'] = {
  no: 1, kok: 'Regarding the roles of the venous system and the structure of the venous wall:', kagit: 'Paper A · physiology, Chapter 37', kaynak: '[[K1 s. 163]]',
  onermeler: [
    { t: 'Pulmonary veins carry oxygenated blood from the pulmonary capillaries to the left side of the heart.', d: true, n: 'True. This is one of the exceptions to the rule that veins carry deoxygenated blood; the other example is the umbilical vein, which runs from the placenta to the foetus. [[K1 s. 163]]' },
    { t: 'The thickest layer of the wall in veins is the tunica media, which is rich in smooth muscle.', d: false, n: 'False. The thickest layer of a vein is the tunica externa, which contains elastin and collagen; its media has little smooth muscle. A thick, muscular media is characteristic of arteries. [[K1 s. 163]]' },
    { t: 'The hepatic portal vein carries deoxygenated blood between two capillary beds, in the gut and in the liver.', d: true, n: 'True. A portal vein is a vein that connects two capillary networks; the hypophyseal portal veins are of this type too. [[K1 s. 163]]' },
    { t: 'Venous valves are also found in the venae cavae, the portal veins and the cerebral veins.', d: false, n: 'False. Valves formed from folds of the tunica intima are absent in these three groups of veins. [[K1 s. 163]]' },
    { t: 'Arteriovenous anastomoses connect arterioles to venules, bypassing the capillary network, and open when body temperature rises.', d: true, n: 'True. They are abundant in the skin; when they open, a large amount of blood flows through the skin and heat is lost to the environment. [[K1 s. 163]]' },
  ],
};
VERI.sorular['fiz37-2'] = {
  no: 2, kok: 'Regarding venous compliance and venous return:', kagit: 'Paper A · physiology, Chapter 37', kaynak: '[[K1 s. 163–164]]',
  onermeler: [
    { t: 'The compliance of the venous system is about 3 times that of the arterial system.', d: false, n: 'False. The venous system is about 30 times more compliant than the arterial system; this is why it holds 65% of the circulating blood. [[K1 s. 163]]' },
    { t: 'When the same volume of blood is transferred into a low-compliance compartment, it generates a greater pressure than in a high-compliance compartment.', d: true, n: 'True. ΔP = ΔV/C; the left ventricle generates pressure by moving the stroke volume from the highly compliant veins to the low-compliance arteries. [[K1 s. 164]]' },
    { t: 'In venous smooth muscle, sympathetic stimulation causes venodilatation via β2-adrenoceptors.', d: false, n: 'False. Postganglionic sympathetic neurones act on α1-adrenoceptors and cause venoconstriction; wall compliance decreases. [[K1 s. 164]]' },
    { t: 'Loss of sympathetic tone after a central neuraxial block reduces venous pressure and venous return.', d: true, n: 'True. Venous pressure (the mean systemic filling pressure) falls with haemorrhage or loss of sympathetic tone. [[K1 s. 164]]' },
    { t: 'In a spontaneously breathing patient, venous return increases during expiration.', d: false, n: 'False. During inspiration, negative intrathoracic pressure opens up the venae cavae and the rising intra-abdominal pressure pushes blood towards the heart; venous return increases during inspiration. [[K1 s. 164]]' },
  ],
};
VERI.sorular['fiz37-3'] = {
  no: 3, kok: 'Regarding venous return and resistance to venous flow during anaesthesia:', kagit: 'Paper A · physiology, Chapter 37', kaynak: '[[K1 s. 164–165]]',
  onermeler: [
    { t: 'By raising intrathoracic pressure, PEEP further reduces venous return during positive pressure ventilation.', d: true, n: 'True. During inspiration PPV raises intrathoracic pressure and lowers venous return, right ventricular preload and cardiac output; PEEP increases this effect. [[K1 s. 164]]' },
    { t: 'At an intraluminal pressure of 4 mmHg, the vein lumen is circular and resistance to flow is low.', d: false, n: 'False. Above 12 mmHg the lumen is circular; at 4 mmHg it is elliptical and resistance is increased. [[K1 s. 165]]' },
    { t: 'Typical IVC pressure is 10–15 mmHg.', d: false, n: 'False. 10–15 mmHg is the typical pressure in venules; it is 4–8 mmHg in veins and 0–2 mmHg in the IVC. [[K1 s. 165]]' },
    { t: 'During exercise, increased sympathetic outflow makes the vein lumen more circular and so reduces resistance to venous flow.', d: true, n: 'True. Venomotor tone and intraluminal pressure rise, and the lumen becomes more circular. [[K1 s. 165]]' },
    { t: 'In a pregnant patient under anaesthesia, from mid-pregnancy onwards a lateral tilt or a full lateral position is necessary to reduce IVC compression.', d: true, n: 'True. In the supine position the gravid uterus compresses the IVC and venous return falls; an anaesthetised patient cannot change her own position. Tilt is especially important during resuscitation. [[K1 s. 164–165]]' },
  ],
};

const D37_NAV = [
  ['d37-rol', 'Roles'], ['d37-yapi', 'Vein structure'], ['d37-komp', 'Compliance'], ['d37-donus', 'Venous return'],
  ['d37-klinik', 'Anaesthesia'], ['d37-direnc', 'Pressure and resistance'], ['d37-p1', 'Part I'], ['d37-p2', 'Part II'], ['d37-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/37'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 37', baslik: 'Venous system',
  lede: 'Veins carry blood back to the heart, store 65% of the circulating blood and determine cardiac output through venous return; they owe this to their compliance, which is about 30 times that of the arteries. [[K1 s. 163]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D37_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d37-rol">
  <h2>Roles of the venous system</h2>
  <p class="intro">The venous system has four roles: carrying blood back to the heart, storing blood, determining cardiac output through venous return, and contributing to thermoregulation. [[K1 s. 163]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The four roles and the exceptions to the transport rule</h3></div>
    <div data-viz="f37_rol"></div>
    <p class="viz-cap" aria-live="polite"><b>Transport.</b> Veins carry deoxygenated blood from the capillaries to the right side of the heart; this is the main role. Select a role. [[K1 s. 163]]</p>
    <p class="viz-foot">Schematic map of the circulation; the positions of organs are not to scale [[K1 s. 163]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Exceptions to the rule: the pulmonary veins carry oxygenated blood from the pulmonary capillaries to the left heart (Chapter 23), and the umbilical vein carries it from the placenta to the foetus (Chapter 83). A portal vein connects two capillary networks: the hepatic portal vein carries deoxygenated blood from the gut to the liver (Chapter 65); the long hypophyseal portal veins connect the lower hypothalamus, and the short hypophyseal portal veins connect the posterior pituitary, to the capillary network of the anterior pituitary (Chapter 80). [[K1 s. 163]]</p>
    <p>The rate at which blood returns to the right atrium determines the preload of the heart; venous return is therefore one of the main determinants of cardiac output (CO). Arteriovenous anastomoses are short channels that connect arterioles to venules, bypassing the capillary network; they are abundant in the skin and open when body temperature rises, and the increased blood flow through the skin allows heat to dissipate into the environment. [[K1 s. 163]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d37-yapi">
  <h2>How does the vein wall differ from the artery wall?</h2>
  <p class="intro">Arteries and veins are built from the same three layers (tunica externa, media, intima); the difference lies in the thickness and content of the layers. [[K1 s. 163]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cross-section of an artery and a vein of equal size</h3></div>
    <div data-viz="f37_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Three layers.</b> Touch a layer, or open and close the valve: intimal folds stop backflow. [[K1 s. 163]]</p>
    <p class="viz-foot">Schematic section; wall thicknesses are not proportional.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In an artery the thickest layer is the tunica media, and it contains far more smooth muscle than elastin (Chapter 34). A vein of the same size, by contrast, has a thinner wall and a wider lumen: its media has very little smooth muscle and more elastin, and its thickest layer is the tunica externa, which contains elastin and collagen. Veins are therefore far more distensible than arteries and are often collapsed. [[K1 s. 163]]</p>
    <p>Valves formed by folds of the tunica intima prevent backflow; there are no valves in the venae cavae, the portal veins or the cerebral veins. [[K1 s. 163]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d37-komp">
  <h2>Compliance: veins carry volume, arteries carry pressure</h2>
  <p class="intro">Compliance is the change in volume produced by a unit change in distending pressure (C = ΔV/ΔP); the venous system is about 30 times more compliant than the arterial system. [[K1 s. 163]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Same volume, different pressure: ΔP = ΔV/C</h3></div>
    <div data-viz="f37_komp"></div>
    <p class="viz-cap" aria-live="polite"><b>One heartbeat.</b> The left ventricle moves one stroke volume from the veins to the arteries: venous pressure changes very little, while arterial pressure rises markedly. Add volume or switch on venoconstriction. [[K1 s. 164]]</p>
    <p class="viz-foot">Model: the 30-fold difference in compliance is from the book [[K1 s. 163]]; the volume and pressure scales are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Veins hold a large volume for a small rise in intraluminal pressure: the venous system holds 65% of the circulating blood, whereas the arterial system, at a much higher pressure, holds only 15%. [[K1 s. 163]]</p>
    <p>This difference is the basis of the systemic circulation. The left ventricle, the pressure generator, moves one unit of blood (the stroke volume) from the highly compliant veins to the low-compliance arteries; because ΔP = ΔV/C, the same volume produces a low pressure in the veins and a much higher pressure in the arteries. [[K1 s. 164]]</p>
    <p>As in the arteries, venous smooth muscle is innervated by postganglionic sympathetic neurones acting on α1-adrenoceptors. Sympathetic stimulation causes venoconstriction and reduces wall compliance; because the radius of veins is relatively large, resistance to flow rises only slightly. [[K1 s. 164]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d37-donus">
  <h2>What determines venous return?</h2>
  <p class="intro">In the upright position most of the venous blood lies below the heart and must return to it against gravity; this is determined by the valves, venous pressure, three pumps and body position. [[K1 s. 164]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Mechanisms that bring blood back to the heart</h3></div>
    <div data-viz="f37_pompa"></div>
    <p class="viz-cap" aria-live="polite"><b>Skeletal muscle pump.</b> When the calf relaxes, blood is drawn from the superficial veins into the deep veins; when it contracts, the deep veins are squeezed and the valves let blood pass only towards the heart. [[K1 s. 164]]</p>
    <p class="viz-foot">Schematic; pressure and flow arrows are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Besides gravity, fluctuations in abdominal and thoracic pressure and diseases such as congestive cardiac failure also make venous return more difficult. The following mechanisms support venous return: [[K1 s. 164]]</p>
    <ul>
      <li><b>Valves:</b> one-way valves placed every few centimetres; with an intact valve system, blood can only be pushed forwards. [[K1 s. 164]]</li>
      <li><b>Venous pressure</b> (strictly, the mean systemic filling pressure): it rises as the capacitance vessels fill and increases return. It rises when blood volume or sympathetic venous tone increases; it falls with haemorrhage or with loss of sympathetic tone after a central neuraxial block. [[K1 s. 164]]</li>
      <li><b>Respiratory (abdominothoracic) pump:</b> in spontaneous inspiration, negative intrathoracic pressure opens up the distensible venae cavae by radial traction and reduces their resistance, while the rising intra-abdominal pressure pushes blood towards the heart; return increases during inspiration. The effect grows as the respiratory rate rises in exercise. [[K1 s. 164]]</li>
      <li><b>Cardiac pump:</b> as the ventricle contracts, the fibrous atrioventricular rings are pulled downwards, the atrium expands and its pressure sometimes falls below zero; flow from the venae cavae and pulmonary veins is facilitated, but venous collapse limits this. [[K1 s. 164]]</li>
      <li><b>Skeletal muscle pump:</b> rhythmic contraction and relaxation, especially of the calf, propels blood along the deep veins; it increases return during exercise. [[K1 s. 164]]</li>
      <li><b>Body position:</b> when standing, blood pools in the lower limbs; in the supine position venous pressure and return increase, and the Trendelenburg (head-down) position increases return further. [[K1 s. 164]]</li>
    </ul>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The contribution of the Trendelenburg position to venous return is small and transient; on its own it is not a reliable way to correct hypotension.</div>
</section>

<section class="wrap blk ders-sec" id="d37-klinik">
  <h2>Clinical importance: anaesthesia can reduce venous return</h2>
  <p class="intro">In anaesthesia, the main factors that lower venous return are positive pressure ventilation (PPV), PEEP and compression of the inferior vena cava (IVC). [[K1 s. 164]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How do ventilation, pregnancy and position change venous return?</h3></div>
    <div data-viz="f37_klinik"></div>
    <p class="viz-cap" aria-live="polite"><b>Spontaneous breathing, supine, not pregnant.</b> During inspiration intrathoracic pressure is negative and venous return increases. Change the ventilation mode, pregnancy status and body position. [[K1 s. 164]]</p>
    <p class="viz-foot">Schematic; the venous return indicator shows direction and relative magnitude, not a measured value.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>PPV raises intrathoracic pressure during inspiration; venous return, right ventricular preload and CO fall. The hypotension common at induction is caused partly by the arteriolar vasodilatation produced by propofol or thiopentone and partly by PPV. PEEP raises intrathoracic pressure further and reduces return still more. [[K1 s. 164]]</p>
    <p>From mid-pregnancy onwards, in a woman lying supine the gravid uterus compresses the IVC; venous return falls and hypotension develops (Chapter 82). The awake pregnant woman prefers any position other than supine; because an anaesthetised patient cannot change her position, a lateral tilt or a full lateral position is essential. Tilt is especially important during cardiopulmonary resuscitation of a pregnant woman. Large intra-abdominal masses (e.g. tumours) can have a similar effect. [[K1 s. 164–165]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d37-direnc">
  <h2>How does venous pressure affect resistance to flow?</h2>
  <p class="intro">The large radius of veins should keep resistance low, but because the shape of the lumen changes with intraluminal pressure, resistance rises markedly as pressure falls. [[K1 s. 165]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Intraluminal pressure, lumen shape and resistance</h3></div>
    <div data-viz="f37_lumen"></div>
    <p class="viz-cap" aria-live="polite"><b>Above 12 mmHg: circular lumen, relatively low resistance.</b> Reduce the pressure or select a venous level. [[K1 s. 165]]</p>
    <p class="viz-foot">The lumen shape and resistance bar are schematic; the threshold and typical pressures are from the book [[K1 s. 165]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Laminar flow obeys the Hagen–Poiseuille equation: resistance = 8ηl/πr⁴ (Chapter 34). Because resistance is inversely proportional to the fourth power of the radius, resistance should be much lower in veins and venules, whose radius is larger than that of arteries; however, the vein lumen is not always circular. [[K1 s. 165]]</p>
    <p>Pressure falls along the venous system: 10–15 mmHg in venules, 4–8 mmHg in veins and 0–2 mmHg in the IVC. The circular lumen of the venules minimises resistance, whereas a collapsed IVC can raise it markedly. In exercise, increased sympathetic outflow raises venomotor tone and intraluminal pressure; the lumen becomes more circular and resistance falls. [[K1 s. 165]]</p>
    <p>The heart contributes a negligible pressure to the venous system and intravascular resistance is low; the local pressure gradients generated by the skeletal muscle and respiratory pumps therefore make the greatest contribution to venous return. In exercise, these pumps reduce the effective resistance to venous return. [[K1 s. 165]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book calls these gradients the "greatest contribution to venous resistance"; a gradient is not resistance but a driving pressure difference. The correct reading is that the pumps increase flow and so reduce the effective resistance to venous return.</div>
</section>

<section class="wrap blk ders-sec" id="d37-p1">
  <h2>In Part I</h2>
  <p class="intro">What is asked in MTFs: the exceptions to the transport rule (pulmonary, umbilical and portal veins), the difference between vein and artery walls, veins without valves, the 30-fold difference in compliance and the 65%/15% distribution, ΔP = ΔV/C, α1-mediated venoconstriction, the mechanisms of venous return, PPV and PEEP, aortocaval compression, the pressure thresholds that determine lumen shape (12, 4, 1 mmHg) and typical venous pressures. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz37-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz37-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz37-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d37-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What are the roles of the venous system? What factors determine venous return to the heart, and how does general anaesthesia affect it?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening question. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Roles.</b> Carrying deoxygenated blood to the right heart (exceptions: pulmonary, umbilical and portal veins), storing 65% of the blood, venous return determining preload and CO, heat loss through AV anastomoses. [[K1 s. 163]]</li>
    <li><b>Structure.</b> Thin wall, wide lumen, little smooth muscle and much elastin in the media, thickest layer the tunica externa; distensible, often collapsed; intimal valves (absent in the venae cavae and in portal and cerebral veins). [[K1 s. 163]]</li>
    <li><b>Compliance.</b> C = ΔV/ΔP; veins are ≈ 30 times more compliant than arteries. The LV moves the stroke volume from veins to arteries: ΔP = ΔV/C. Sympathetic α1 stimulation reduces compliance and raises resistance slightly. [[K1 s. 163–164]]</li>
    <li><b>Venous return.</b> Made difficult by gravity, pressure fluctuations and cardiac failure; ensured by valves, mean systemic filling pressure (volume, tone), respiratory, cardiac and skeletal muscle pumps, and position. [[K1 s. 164]]</li>
    <li><b>Anaesthesia.</b> PPV and PEEP raise intrathoracic pressure, and return and CO fall; induction hypotension = arteriolar vasodilatation + PPV. Neuraxial block and haemorrhage lower the filling pressure. IVC compression in pregnancy and with large abdominal masses: lateral tilt, especially during resuscitation. [[K1 s. 164–165]]</li>
    <li><b>Resistance.</b> R = 8ηl/πr⁴ but lumen shape depends on pressure: &gt; 12 mmHg circular, 4 mmHg elliptical, 1 mmHg collapsed. Venules 10–15, veins 4–8, IVC 0–2 mmHg. In exercise, tone and pumps reduce the effective resistance. [[K1 s. 165]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Plot volume on the vertical axis against pressure on the horizontal axis. Draw a shallow arterial line and a venous line with a slope ≈ 30 times as steep; show that the same ΔV produces a much larger ΔP in the artery. Beside it, draw a deep vein with valves and the calf muscle around it, and mark the direction of the valves during contraction. [[K1 s. 163–164]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does venous return determine cardiac output? Why does hypotension occur after spinal anaesthesia? Why does venous return increase during inspiration and decrease with PPV? Why would you place a pregnant woman on her left side? Why does venous resistance rise at low pressure? All the answers are in the sections above. [[K1 s. 163–165]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d37-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Roles of the venous system: carrying blood to the right heart, storing 65% of the circulating blood, venous return determining preload and CO, heat loss through AV anastomoses in the skin. Veins carrying oxygenated blood: pulmonary and umbilical; portal veins connect two capillary networks. [[K1 s. 163]]</li>
    <li>Vein: thin wall, wide lumen, little smooth muscle, thickest layer the tunica externa; intimal valves are absent in the venae cavae and in portal and cerebral veins. [[K1 s. 163]]</li>
    <li>Veins are ≈ 30 times more compliant than arteries; they hold 65% of the blood against 15% in arteries. By ΔP = ΔV/C, the LV generates pressure by moving volume from veins to arteries. [[K1 s. 163–164]]</li>
    <li>Sympathetic α1 stimulation reduces compliance through venoconstriction and raises the filling pressure; haemorrhage and neuraxial block lower it. [[K1 s. 164]]</li>
    <li>Valves, the respiratory, cardiac and skeletal muscle pumps, and the supine and Trendelenburg positions increase venous return; standing pools blood in the legs. [[K1 s. 164]]</li>
    <li>PPV and PEEP reduce venous return and CO; in pregnancy and with large abdominal masses, use a lateral tilt or lateral position against IVC compression. [[K1 s. 164–165]]</li>
    <li>Lumen &gt; 12 mmHg circular, 4 mmHg elliptical, 1 mmHg collapsed; venule 10–15, vein 4–8, IVC 0–2 mmHg. [[K1 s. 165]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="37"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/36">← Chapter 36 · Capillaries and endothelium</a>
    <a href="#/dersler/fizyoloji/ek37">Next: Supplementary lesson · Venous return, mean systemic filling pressure and its relation to cardiac output →</a>
  </nav>
</section>`,
};
