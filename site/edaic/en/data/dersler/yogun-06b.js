VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb06b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['pompa', 'Pump and flow'],
    ['oksijenator', 'Oxygenator'],
    ['vv', 'VV physiology'],
    ['va', 'VA physiology'],
    ['kanulvv', 'VV cannulation'],
    ['kanulva', 'VA cannulation'],
    ['donusum', 'V-PA and conversion'],
    ['izlem', 'Monitoring'],
    ['antikoag', 'Anticoagulation'],
    ['weaning', 'Weaning'],
    ['komplikasyon', 'Complications'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/yogun/06b'] = {
    grup: 'dersler',
    eyebrow: 'Intensive care · Chapter 6 · Lesson 06b · Miller supplement',
    baslik: 'ECMO mechanics, gas exchange physiology (Harlequin syndrome, recirculation), cannulation, anticoagulation (HIT) and weaning',
    lede: `The patient's blood gas values reflect the mixing of blood from the circuit and blood that has passed through the patient's own heart and lungs. ${K8(1143)} Recirculation in VV and Harlequin syndrome in VA are two examples of impaired mixing. ${K8('1143–1144')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb06b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb06b-pompa">
  <h2>On the pump you set only the speed; flow depends on filling and resistance</h2>
  <p class="intro">An extracorporeal membrane oxygenation (ECMO) circuit is a centrifugal pump and a membrane oxygenator connected in series to the patient by tubing. ${K8(1142)} Cannulae are named relative to the pump: the <strong>drainage (inflow)</strong> cannula draws venous blood from the patient, and the <strong>return (outflow)</strong> cannula gives arterialised blood back to the patient. ${K8(1142)} Indications and choice of mode are in <a href="#/dersler/yogun/06a">Lesson 06a</a>.</p>
  ${sekil('pompa', 'Why does flow change at the same speed?', `Sliders show relative settings from low to high. The relationship between preload, afterload and speed ${K8(1142)}`)}
  <p>The only variable adjustable on the console is the number of revolutions per minute (RPM). The flow produced at a given speed depends on filling (preload) and ejection impedance (afterload). ${K8(1142)}</p>
  <ul>
    <li><strong>Main determinants:</strong> the volume of the venous circulation and the internal diameter of the cannula. ${K8(1142)}</li>
    <li><strong>Mean arterial pressure (MAP) in VA ECMO:</strong> hypertension reduces pump flow. ${K8(1142)}</li>
    <li><strong>Haemolysis:</strong> the pump causes relatively little red cell damage, but haemolysis can develop at high speed. ${K8(1142)} Aim for the highest flow at low speed by maintaining preload and reducing afterload. ${K8(1142)} The largest arterial cannula the vessel allows also reduces haemolysis. ${K8(1142)}</li>
    <li><strong>Laboratory monitoring:</strong> lactate dehydrogenase, haptoglobin, bilirubin and free haemoglobin. ${K8(1143)}</li>
  </ul>
  <p><strong>How much flow is needed?</strong> The answer varies with native cardiac function, body temperature, sepsis and ischaemia. Most centres start at <strong>2.2–2.4 L/min/m²</strong>; in a large patient, cannula size may not allow this. ${K8(1142)} The target is then adjusted according to mental status, lactate, mixed venous oxygen saturation, liver tests and creatinine. ${K8('1142–1143')} The circuit does not have to take over the patient's entire cardiac output. ${K8(1143)}</p>
  <div class="cols">
    <div class="card"><h3>Two common systems</h3><p>In the Maquet Cardiohelp, the pump head and the oxygenator are a single disposable unit. In the Thoratec CentriMag, the two can be used separately. Both have a magnetically driven rotor. ${K8(1142)} The most common membrane oxygenator in North America is the Quadrox, seen in both. ${K8(1143)}</p></div>
    <div class="card"><h3>The price of continuous flow</h3><p>Continuous-flow pumps have replaced pulsatile pumps because they are simple and durable and damage blood cells less. The book reports a lack of data on organ effects for ECMO lasting days or weeks. ${K8(1143)} With a durable left ventricular assist device (LVAD), aortic regurgitation (if the valve does not open), aortic stiffening, gastrointestinal mucosal changes associated with arteriovenous malformations, increased bleeding and acquired von Willebrand disease are seen. ${K8(1143)}</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="yb06b-oksijenator">
  <h2>Oxygenator: FiO₂ for O₂, sweep gas for CO₂</h2>
  <p class="intro">The membrane separates the gas in the microtubules from the blood flowing around them; an additional circuit provides heat exchange. In ECMO terminology, "flow" means blood flow, and the air–oxygen mixture passing through the oxygenator is called the <strong>sweep gas</strong>. ${K8(1143)}</p>
  ${sekil('oksijenator', 'Two separate controls on the membrane', `Schematic; dots represent gas molecules. Values ${K8(1143)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Aim</th><th>Main setting</th><th>What to know</th></tr></thead>
    <tbody>
      <tr><td>Oxygenate the blood</td><td>FiO₂ of the sweep gas ${K8(1143)}</td><td>With 100% O₂, post-oxygenator PO₂ is usually &gt;300 mmHg ${K8(1143)}</td></tr>
      <tr><td>Remove CO₂</td><td>Sweep gas flow, usual range 1–5 L/min ${K8(1143)}</td><td>Metabolic state, body size, the native lung and ventilator settings also have an effect ${K8(1143)}</td></tr>
    </tbody>
  </table></div>
  <p>Over days to weeks, fibrin and thrombus accumulate and membrane efficiency falls. If the FiO₂ or sweep gas requirement is rising, check the pressure drop across the membrane and the post-oxygenator blood gas. ${K8(1143)} A falling post-oxygenator PO₂ or a rising PCO₂ indicates that the oxygenator needs to be changed. ${K8('1147–1148')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-vv">
  <h2>VV ECMO: two causes of hypoxaemia, shunt and recirculation</h2>
  <p class="intro">The VV circuit oxygenates only part of the total venous return; the rest passes through the lungs poorly oxygenated. ${K8(1143)} So the patient may remain hypoxaemic even when the pump and oxygenator work perfectly. ${K8(1143)}</p>
  ${sekil('vv', 'Effective ECMO flow competes with cardiac output', `The slider settings are illustrative. In the model, any blood pumped in excess of cardiac output re-enters the circuit. SVC and IVC denote the superior and inferior venae cavae, respectively. ${K8(1146)} Position of the two cannulae and mixing ${K8('1143–1146')}`)}
  <div class="cols">
    <div class="card"><h3>1. High native cardiac output</h3><p>If cardiac output is equal to or higher than ECMO flow, the inadequately oxygenated blood passing through the lungs can form a large functional shunt. ${K8(1143)}</p></div>
    <div class="card"><h3>2. Recirculation</h3><p>The drainage and return tips may lie close to each other around the right atrium. ${K8(1143)} Some of the oxygenated blood is drawn back into the drainage cannula without passing through the tricuspid valve, and gas exchange is impaired. ${K8(1143)}</p></div>
  </div>
  <p><strong>If oxygenation is inadequate,</strong> consider increasing PEEP, prone positioning or transfusion to raise haemoglobin; a second ECMO circuit is also possible. ${K8(1143)}</p>
  <p>In VV, the left ventricle fills normally and arterial pulsatility is unaffected. Improved gas exchange may partly relieve pulmonary hypertension and may remove the need for V-PA or VA support for the right ventricle. ${K8(1143)}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-va">
  <h2>VA ECMO: two flows meet in the aorta</h2>
  <p class="intro">The retrograde ECMO flow from the femoral artery competes with the blood ejected by the left ventricle and increases the afterload of a failing left ventricle (LV). ${K8(1143)} This competition has two consequences: Harlequin syndrome and left ventricular distension. ${K8('1144, 1147')}</p>
  ${sekil('harlequin', 'Where is the mixing cloud? Harlequin (north–south) syndrome', `Schematic; colour shows only the direction of oxygenation. ${K8(1144)}`)}
  <p>The place where the two flows meet in the aorta is called the <strong>mixing cloud</strong>; ideally it lies as close to the heart as possible. If lung function is poor and LV ejection is strong, ECMO blood may fail to reach the arch. The lower body is well oxygenated while the coronary and cerebral vessels remain hypoxic. ${K8(1144)} The name comes from an autonomic disorder characterised by asymmetric upper-body sweating and flushing. ${K8(1144)}</p>
  <ul>
    <li><strong>The right radial artery is preferred for arterial blood gas (ABG) sampling.</strong> It reflects aortic flow closest to the heart and brain. ${K8(1144)} A sample from the left upper limb may not reflect coronary and cerebral blood, depending on the position of the cloud. ${K8(1148)}</li>
    <li><strong>Solution 1, central cannulation:</strong> the arterial cannula is placed in the ascending aorta; this requires sternotomy or thoracotomy. ${K8(1144)}</li>
    <li><strong>Solution 2, VAV ECMO:</strong> part of the return flow is directed to the right atrium through an additional cannula. Recirculation in the atrium may occur. Because pulmonary resistance is low, most of the flow may shift to this limb; partially clamping the additional cannula turns the flow back to the systemic cannula. ${K8(1144)}</li>
  </ul>
  ${sekil('lv', 'Left ventricular distension and unloading', `Schematic; pressure–volume numbers are not given. ${K8('1144, 1147–1148')}`)}
  <p>In heart failure the aim is to reduce wall stress, myocardial oxygen consumption and pulmonary pressures; VA ECMO can undermine this. If inotropes and a low systemic pressure are not enough, the ventricle is unloaded with an <strong>Impella</strong> or a surgical <strong>left ventricular vent</strong>. ${K8(1144)} The vent is usually placed in the left atrium or a pulmonary vein. ${K8(1147)}</p>
  <p><strong>What does pulsatility tell you?</strong> In VA ECMO the circuit is filled by venous blood, so the pulsatility in the arterial trace comes entirely from left ventricular ejection. It is very small at first and increases as the ventricle recovers. ${K8(1143)} The situation differs with a durable LVAD: because ventricular contraction increases filling of the device, pulsatility may be seen even when the aortic valve does not open. ${K8(1143)}</p>
  <p>In severe heart failure the circuit may supply most of the blood flow. As the heart recovers, native flow becomes a significant share of total flow, and blood passing through poorly functioning lungs reduces the contribution of ECMO to gas exchange. ${K8(1143)}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-kanulvv">
  <h2>VV cannulation: two cannulae or a single dual-lumen cannula</h2>
  <p class="intro">Site and technique are chosen according to the type of support, the patient's age, size and clinical condition, and the need for imaging. ${K8(1145)} The Avalon ELITE is the first choice of many centres where possible. ${K8(1146)}</p>
  ${sekil('avalon', 'Dual-lumen cannula in the right internal jugular vein', `Position of the ports and direction of the return jet ${K8('1144, 1146')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Route</th><th>Drainage</th><th>Return</th><th>Feature</th></tr></thead>
    <tbody>
      <tr><td>Standard two-cannula technique</td><td>From the right femoral vein to the junction of the inferior vena cava and right atrium ${K8(1146)}</td><td>From the right internal jugular vein (right IJV) through the superior vena cava to the right atrium ${K8(1146)}</td><td>The largest possible cannulae; recirculation is an important disadvantage ${K8(1146)}</td></tr>
      <tr><td>Bilateral femoral</td><td>Tip in the inferior vena cava ${K8(1146)}</td><td>Tip in the right atrium ${K8(1146)}</td><td>When the internal jugular vein cannot be used; recirculation still occurs ${K8(1146)}</td></tr>
      <tr><td>Avalon ELITE (right IJV)</td><td>Ports in the superior and inferior venae cavae, not in the right atrium ${K8(1146)}</td><td>In the right atrium, jet directed at the tricuspid valve ${K8(1146)}</td><td>Single access, reduced recirculation, comfort and easier mobilisation and rehabilitation; groin infection risk may be lower ${K8(1146)}</td></tr>
    </tbody>
  </table></div>
  <p>The main limit of the Avalon is the largest achievable internal diameter of the drainage lumen, which determines flow. ${K8(1146)}</p>
  <h3>Points common to every cannulation</h3>
  <ul>
    <li><strong>Technique:</strong> percutaneous puncture, guidewire, serial dilators, cannula (Seldinger). Alternatives: surgical cutdown of a peripheral vessel, or the right atrium, pulmonary artery and ascending aorta by sternotomy/thoracotomy. ${K8(1145)}</li>
    <li><strong>Ultrasound</strong> is very valuable for percutaneous access; ECMO-specific evidence is scarce, but the evidence from other fields is convincing. ${K8(1145)}</li>
    <li><strong>Transoesophageal echocardiography (TOE)</strong> confirms the position of the venous cannula in the right atrium or at the caval junction, and the guidewire in the aorta. ${K8('1145–1146')} With the Avalon, the wire can be guided by radiographic imaging; the position of the ports and the jet directed at the tricuspid valve are confirmed by TOE. ${K8(1146)}</li>
    <li><strong>Two operators and heparin:</strong> heparin is given, especially when the arterial cannula is placed; a second person is needed for the wire, the dilators and intermittent vessel occlusion. ${K8(1146)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06b-kanulva">
  <h2>VA cannulation: the femoral route and protecting the leg</h2>
  <p class="intro">The femoral artery is usually the first option. ${K8(1146)} The venous cannula is advanced from the femoral vein to the junction of the inferior vena cava and right atrium, and the tip of the arterial cannula to the common iliac artery. ${K8(1146)} The femoral arterial cannula can be placed by the Seldinger technique or surgically. ${K8(1146)} The highest achievable flow is usually determined by the internal diameter and length of the venous cannula. ${K8(1146)}</p>
  ${sekil('distal', 'Distal perfusion cannula: a second route for blood to the leg', `In the drawing the tip of the venous cannula is shown lower than its true target. The target is the junction of the inferior vena cava and the right atrium. ${K8(1146)}`)}
  <p>The book's description of femoral VA does not make imaging mandatory. ${K8(1146)} The venous cannula is placed by estimating the position of the junction and corrected later if necessary. ${K8(1146)}</p>
  <p><strong>Ways to reduce distal ischaemia:</strong></p>
  <ul>
    <li>A small <strong>distal perfusion catheter</strong> placed distal to the ECMO cannula, directed down the leg. The femoral artery is used most often; the superficial femoral and posterior tibial arteries have also been described. ${K8(1146)}</li>
    <li>Placing the cannula in a <strong>synthetic graft</strong> sewn to the femoral artery rather than into the vessel itself. ${K8(1146)}</li>
    <li>Placing the arterial and venous cannulae in <strong>separate legs</strong>: this prevents reduced arterial perfusion and venous congestion from combining in the same leg. Some centres still use the same side. ${K8(1146)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Option</th><th>When</th><th>Pros</th><th>Cons</th></tr></thead>
    <tbody>
      <tr><td>Subclavian/axillary artery</td><td>Burns, open wounds, significant peripheral vascular disease ${K8(1146)}</td><td>Atherosclerosis is rare, the collateral circulation is extensive, contamination is less likely; antegrade flow to the distal arch ${K8('1146–1147')} If the venous cannula is placed in the right IJV, the patient is more mobile ${K8(1147)}</td><td>Surgical exposure and a graft are always needed ${K8(1146)} Dissection is difficult in obesity and chest wall oedema; the vessel is small and there is a risk of hyperperfusion. Because it takes time, it is not used for emergency cannulation (unstable cardiogenic shock, arrest) ${K8(1147)}</td></tr>
      <tr><td>Central (right atrium → ascending aorta)</td><td>Usually a patient in the operating theatre who cannot be weaned from cardiopulmonary bypass (CPB), using the CPB cannulae; inadequate peripheral flow or upper-body oxygenation, peripheral vascular complication ${K8(1147)}</td><td>Excellent drainage with a short, wide venous cannula, less concern about upper-body hypoxaemia; mobilisation may be easier if the chest wall is stable ${K8(1147)}</td><td>Surgical access: sternotomy/thoracotomy ${K8(1145)}</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Atlas note.</b> The internal iliac artery appears in the text and in the legend of Figure 85.10. ${K8('1143, 1146')} Here the description in the VA cannulation section was followed. By the femoral route, the common iliac artery is reached via the external iliac artery. ${K8(1146)}</div>
</section>

<section class="wrap blk ders-sec" id="yb06b-donusum">
  <h2>Right heart support (V-PA) and changing mode</h2>
  <p class="intro">The initial mode is not permanent. Consider conversion if perfusion is inadequate, goals are not being met, or a cannulation-related complication arises. ${K8(1147)}</p>
  ${sekil('donusum', 'What is the problem, and which cannula is added?', `Conversion options ${K8('1143–1145, 1147')}`)}
  <ul>
    <li><strong>If haemodynamics deteriorate on VV</strong> (right, left or biventricular failure): a femoral or subclavian arterial cannula is added; this hybrid mode is called veno-arterio-venous (VAV) ECMO. ${K8(1147)}</li>
    <li><strong>If the upper body is hypoxic on femoral VA:</strong> an additional return cannula from the right IJV to the right atrium (VAV) or central cannulation. ${K8(1147)}</li>
    <li><strong>For left ventricular distension on VA unresponsive to inotropes:</strong> a left-sided vent or an Impella. ${K8(1147)}</li>
    <li>When requirements change, one can switch from VV to VA or from VA to VV. ${K8(1147)}</li>
  </ul>
  <p>It is rarer for only the right heart to need support. Two examples: right ventricular failure with pulmonary hypertension before lung transplantation, and right ventricular failure after an urgently placed durable LVAD. ${K8(1145)} If the left ventricle is preserved, it is ideal to avoid a peripheral arterial cannula. ${K8(1147)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Lung</th><th>Right ventricular support</th></tr></thead>
    <tbody>
      <tr><td>Adequate</td><td>An oxygenator may not be needed: a temporary percutaneous device (TandemHeart, Impella) or a surgical RVAD circuit ${K8('1145, 1147')}</td></tr>
      <tr><td>Inadequate</td><td><strong>V-PA ECMO:</strong> venous cannula in the right atrium, return to the pulmonary artery via a surgical graft ${K8(1145)}</td></tr>
      <tr><td>Inadequate, second option</td><td><strong>Protek Duo:</strong> a dual-lumen cannula placed through the right IJV; drainage port in the right atrium, return port in the pulmonary artery. No systemic arterial cannula is needed; there is less experience with this device than with the Avalon ${K8(1147)}</td></tr>
    </tbody>
  </table></div>
  <p>A right ventricular assist device (RVAD) with an added oxygenator, used together with an LVAD, allows the right ventricle, the lung and the left ventricle to be managed relatively independently. ${K8(1145)}</p>
  <p>Every additional cannula may increase the risk of bleeding and clotting; decide carefully and monitor the cannula's flow. ${K8(1147)}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-izlem">
  <h2>Monitoring: circuit pressures, the right radial catheter and the leg</h2>
  <p class="intro">The Cardiohelp measures pressure at three sites: before the pump (venous), between the pump and the oxygenator, and after the oxygenator (return). There is a flow probe on the return cannula and an air probe on the drainage cannula. ${K8(1147)}</p>
  ${sekil('basinc', 'Where is the fault? Read the three pressures together', `Gauges show direction, not numbers. ${K8('1147–1148')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Finding</th><th>Consider</th></tr></thead>
    <tbody>
      <tr><td>Venous pressure more negative</td><td>Hypovolaemia, cannula obstruction or poor position; a small cannula needs a more negative pressure for the same flow ${K8(1147)}</td></tr>
      <tr><td>Shaking (“chatter”) in the venous line, flow falling or stopping</td><td>Low volume: the drainage ports are sucking in the vein wall ${K8(1147)}</td></tr>
      <tr><td>Increased pressure difference across the oxygenator</td><td>Obstruction by fibrin or clot ${K8('1143, 1147')}</td></tr>
      <tr><td>High return pressure</td><td>Cannula obstruction or high arterial pressure; a small cannula requires a higher pressure ${K8(1147)}</td></tr>
      <tr><td>Sudden fall in flow in a side limb (distal perfusion cannula, left ventricular vent)</td><td>The limb is probably blocked by fibrin/thrombus; a separate flow probe can be attached to these limbs ${K8(1148)}</td></tr>
    </tbody>
  </table></div>
  <p>The Cardiohelp described in the book has a blood gas sampling port after the oxygenator. ${K8(1147)} There is no sampling port on the venous side. ${K8(1148)} A pre-pump sample is useful when recirculation is suspected in VV, but this access point is a possible source of air entry. ${K8(1148)}</p>
  <h3>Monitors on the patient</h3>
  <ul>
    <li><strong>Arterial catheter:</strong> provides continuous pressure monitoring and sampling for blood gases; in VA it shows in real time the contributions of the native heart (pulsatile) and the pump (nonpulsatile). A cuff may fail to measure pressure at all when there is no pulsatility. The book mentions the intra-aortic balloon pump separately from continuous-flow systems. ${K8(1148)}</li>
    <li><strong>Central venous catheter:</strong> the route for vasoactive and inotropic drugs. A large cannula in the right atrium can affect measurements; the trend is useful while flow is being interrupted. ${K8(1148)}</li>
    <li><strong>Pulmonary artery catheter (VA):</strong> a high or rising pulmonary artery pressure may be the first sign of left ventricular distension; pulmonary oedema, even pulmonary haemorrhage, may develop. It guides the decision on inotropes or an Impella and monitors the effect of treatment; in weaning it assesses both ventricles. ${K8(1148)}</li>
    <li><strong>Tissue oximetry (near-infrared spectroscopy, NIRS):</strong> in a sedated patient it monitors cerebral oxygenation and the difference in tissue oxygenation between the cannulated leg and the other leg. Together with clinical examination and flow probes, it guides changes in cannula site or flow. In oedema or compartment syndrome due to hyperperfusion, it may also be necessary to reduce perfusion of the cannulated leg. ${K8('1148, 1151')} The measurement principle is in <a href="#/dersler/fizik/15b">Physics 15b</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06b-antikoag">
  <h2>Anticoagulation: the circuit must not clot, the patient must not bleed</h2>
  <p class="intro">A foreign surface is thrombogenic; a clot both reduces pump efficiency and is a source of emboli. Heparin or heparin–albumin coating solves the problem only partly. The membrane oxygenator and the femoral distal perfusion line are places where clots are commonly reported. ${K8(1148)} In North America, the standard target is below the level used for cardiopulmonary bypass. ${K8(1148)}</p>
  ${sekil('antikoag', 'What can confound each test used to monitor heparin activity?', `Schematic; gauges show only whether a test is affected. ${K8('1148–1149')}`)}
  <p><strong>Unfractionated heparin (UFH)</strong> is the most commonly used drug: it forms a complex with antithrombin III (AT3) and inhibits thrombin and factor Xa. At cannulation a bolus of <strong>50–100 units/kg</strong> is usually given; subsequent dosing and targets are institution-specific. ${K8(1148)}</p>
  <ul>
    <li><strong>Factors that change the target:</strong> clot in the circuit, flow rate (a higher target at low flow), thrombocytopenia and other coagulation disorders. ${K8(1148)}</li>
    <li><strong>Problems with UFH:</strong> unpredictable bioavailability, the need for AT3, and heparin-induced thrombocytopenia with thrombosis (HITT). ${K8(1148)}</li>
    <li><strong>If the dose requirement is rising, check AT3.</strong> If AT3 is low, clots can form even with high-dose heparin. Treatment is fresh frozen plasma or recombinant AT3. ${K8(1148)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Test</th><th>Role in ECMO</th><th>Limitation</th></tr></thead>
    <tbody>
      <tr><td><strong>Activated clotting time (ACT)</strong></td><td>The most widely used test, performed at the bedside on whole blood with immediate results ${K8('1148–1149')} The target is usually 1.5 times normal: <strong>180–220 s</strong> ${K8(1149)}</td><td>Affected by anaemia, hypofibrinogenaemia, thrombocytopenia, factor deficiency, hypothermia and haemodilution ${K8(1149)}</td></tr>
      <tr><td><strong>Activated partial thromboplastin time (aPTT)</strong></td><td>The standard laboratory test for monitoring moderate doses of UFH; in intensive care it appears to reflect heparin effect more accurately ${K8(1149)}</td><td>The result is delayed; bedside whole-blood tests may be less reliable than laboratory tests. Factor deficiencies or inhibitors can affect the result. High platelet or leucocyte counts or hypercoagulability may necessitate high doses of heparin; with thrombocytopenia, renal failure or fibrin degradation products the target may be lowered ${K8(1149)}</td></tr>
      <tr><td><strong>Anti-Xa</strong></td><td>The gold standard in some institutions. It measures not the heparin level but the ability of the UFH–AT3 complex to inhibit Xa ${K8(1149)}</td><td>According to the book it is specific to the effect of UFH and is not affected by coagulopathy, thrombocytopenia or dilution. Its correlation with ACT is poor; in many situations it is more accurate and reproducible than aPTT ${K8(1149)}</td></tr>
    </tbody>
  </table></div>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Anticoagulation options ${K8(1149)}</caption>
    <thead><tr><th>Strategy</th><th>Place</th><th>Absolute/relative contraindication or limitation</th></tr></thead>
    <tbody>
      <tr><td>No anticoagulant</td><td>At high risk, such as haemorrhagic stroke or postoperative bleeding ${K8(1149)} It is possible to run with no or low-level anticoagulation, but this is not well studied ${K8(1148)}</td><td>High risk of thrombus formation, embolism and reduced circuit lifespan ${K8(1149)}</td></tr>
      <tr><td>UFH</td><td>Most common ${K8(1149)}</td><td>HITT ${K8(1149)}</td></tr>
      <tr><td>Low molecular weight heparin</td><td>Uncommon ${K8(1149)}</td><td>Strongly dependent on renal function and weight; HITT ${K8(1149)}</td></tr>
      <tr><td>Argatroban</td><td>No HITT concern ${K8(1149)}</td><td>Cleared by the liver ${K8(1149)}</td></tr>
      <tr><td>Bivalirudin</td><td>No HITT concern, short half-life ${K8(1149)}</td><td>The kidney also contributes to its elimination ${K8(1149)}</td></tr>
      <tr><td>Heparin-coated circuit</td><td>Reduces fibrin deposition ${K8(1149)}</td><td>HITT ${K8(1149)}</td></tr>
    </tbody>
  </table></div>
  <h3>Heparin-induced thrombocytopenia (HIT) in ECMO</h3>
  <p>It is rare but serious. Diagnosis is difficult because other causes of thrombocytopenia are common: multiple organ failure, sepsis, activation and consumption in the circuit, bleeding, haemodilution. ${K8(1149)} The PF4 mechanism and diagnostic tests are in <a href="#/dersler/klinik/34b">Lesson 34b</a>, and heparin pharmacology is in <a href="#/dersler/farmakoloji/24b">Pharmacology 24b</a>.</p>
  <div class="cols">
    <div class="card"><h3>Type I</h3><p>Non-immune, early onset, relatively benign. It does not cause thrombosis and usually resolves spontaneously while heparin continues. ${K8(1149)}</p></div>
    <div class="card"><h3>Type II (immune HIT)</h3><p>Immune, late onset, life-threatening; it can lead to venous or arterial thrombosis. ${K8(1149)} When thrombosis accompanies it, it is called HITT. ${K8(1149)}</p></div>
  </div>
  <ul>
    <li>Stop the UFH infusion and all contact with heparin in any form. ${K8(1149)}</li>
    <li>Avoid routine platelet transfusion. ${K8(1149)}</li>
    <li>Start argatroban or bivalirudin as a direct thrombin inhibitor; adjust the dose carefully and monitor. ${K8(1149)}</li>
    <li><strong>Do not forget the circuit:</strong> the book is contradictory about coating. In the HITT section, Maquet is cited as an example of a heparin-coated circuit and CentriMag as an example of an uncoated circuit. ${K8('1148–1149')} Because the effect on HITT is uncertain, try to switch to a circuit confirmed to have no heparin coating. ${K8(1149)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06b-weaning">
  <h2>Weaning: reduce blood flow in VA, sweep gas in VV</h2>
  <p class="intro">In VA, cardiac function is assessed along with lung function if necessary. In VV, because the pump does not support the heart, only the gas going to the membrane is changed. ${K8('1149–1150')} Most principles of separation from bypass also apply to VA (<a href="#/dersler/klinik/04d">Lesson 04d</a>). ${K8(1149)}</p>
  ${sekil('rampa', 'Ramp trial: reduce support and watch the response', `The traces and the starting value of 4 L/min are examples. The book’s limits for blood flow in bedside VA trials and gas flow in VV trials ${K8(1150)}`)}
  <h3>VA ramp trial</h3>
  <ol>
    <li><strong>First,</strong> pulmonary congestion or oedema must have resolved. ${K8(1149)} Ensure adequate anticoagulation; a small heparin bolus (e.g. <strong>1000 units</strong>) is usually given. ${K8(1150)}</li>
    <li><strong>Reduce flow gradually.</strong> ${K8(1149)} According to the book's general rule for bedside trials in intensive care, flow is <strong>not reduced below 2 L/min</strong>. ${K8(1150)} Monitor blood pressure, filling pressures, oxygenation and the arterial trace throughout the trial. Continuous echocardiography is also usually used. ${K8(1149)}</li>
    <li><strong>Desired response:</strong> stable blood pressure and pulsatility with minimal inotropic and vasopressor support, no significant rise in filling pressures, and preserved ventricular function. ${K8(1149)}</li>
    <li><strong>Assess lung function too:</strong> in a patient ready for weaning, pulsatility is good, the ascending aorta is supplied by native output, and right radial blood gases reflect native lung function. If necessary, reduce the FiO₂ and flow of the sweep gas and repeat the blood gas analysis. ${K8(1150)}</li>
    <li><strong>Watch the side limbs:</strong> the flow of the distal perfusion cannula and the left ventricular vent also falls; pay particular attention to any limb at risk. ${K8(1150)}</li>
    <li><strong>Decannulation:</strong> the trial is usually repeated in the operating theatre with TOE. Some institutions perform arterial repair at the bedside with a theatre-like set-up. ${K8(1150)}</li>
  </ol>
  <p><strong>In V-PA</strong> the method is similar; the focus is the right heart and, at least as much, gas exchange in the lung rather than the left heart. ${K8(1150)}</p>
  <h3>VV ramp trial</h3>
  <ul>
    <li>Blood flow does not change. Lower the sweep gas FiO₂ to reduce oxygenation support and the sweep gas flow to reduce CO₂ removal. ${K8(1150)}</li>
    <li>In the last step the gas can be cut off completely; this test, in which a cap is fitted to the gas inlet, is called the <strong>“capping” trial</strong>. It may damage the oxygenator, and if the trial fails the oxygenator may need to be changed. ${K8(1150)}</li>
    <li>The book recommends that the sweep gas is not kept <strong>below 0.8 L/min</strong> for more than a few minutes. ${K8(1150)}</li>
    <li>Venous cannulae are usually removed in intensive care without needing vessel repair. ${K8(1150)}</li>
  </ul>
  <p><strong>LVAD + RVAD + oxygenator:</strong> in biventricular failure and pulmonary oedema, the lung, right heart and left heart are tested separately. For the lung, the FiO₂ and flow of the sweep gas are reduced without changing the pump flows, and the blood gas shows whether the oxygenator can be removed. RVAD and LVAD support are reduced independently according to the function of the respective ventricles. ${K8(1150)}</p>
  <div class="note plain"><b>Atlas note.</b> The book's warnings of 2 L/min for VA and 0.8 L/min for VV apply specifically to the trial protocol it describes. ${K8(1150)} In current practice the VA flow limit varies with the protocol, and ELSO also describes a longer trial with the gas completely cut off in a suitable VV patient.</div>
</section>

<section class="wrap blk ders-sec" id="yb06b-komplikasyon">
  <h2>Complications and the role of the anaesthetist</h2>
  <p class="intro">In all modes there are four main problems: vascular injury related to cannulation, bleeding or clotting, neurological injury (e.g. intracerebral haemorrhage) and infection. ${K8(1150)} Overall, complications are more frequent with VA than with VV. There is less experience with V-PA and VAV. ${K8(1150)}</p>
  ${sekil('oranlar', 'Reported complication rates in VV and VA ECMO', `The series come from different patient groups; the bars are not for direct comparison. ${K8('1150–1151')}`)}
  <ul>
    <li><strong>VV in ARDS</strong> (Vaquer, 12 studies, 1042 patients, 2000–2015): mean hospital mortality 38%, complication-related mortality 7%. Medical complications 40%, bleeding 29%, intracerebral haemorrhage 5%, infection 17%. ${K8(1150)}</li>
    <li><strong>ELSO 2016, respiratory:</strong> similar bleeding rate, cannula infection 10%. The book reports overall mortality as 38% and hospital mortality as 42%. Denominators and follow-up times are unclear. ${K8(1150)}</li>
    <li><strong>ELSO 2016, cardiac:</strong> bleeding 42% (32% in VV). Infection is similar; renal failure and hyperbilirubinaemia are more frequent. ${K8(1150)}</li>
    <li><strong>VA in arrest or cardiogenic shock</strong> (Cheng, 1866 patients, 2005–2012): major bleeding 40%; the rate of re-thoracotomy in central ECMO after cardiotomy is close to this. ${K8('1150–1151')} Significant infection 30%, acute kidney injury 55%, dialysis 46%. Lower limb ischaemia 17%, compartment syndrome requiring fasciotomy 10%, amputation 5%. ${K8(1151)}</li>
    <li><strong>Factors found to be associated with hospital mortality</strong> (Kaushal, single centre): advanced age, ECMO during arrest, long ECMO duration, pre-ECMO dialysis (not dialysis started during ECMO) and limb ischaemia. ${K8(1151)} Kidney injury developing before or during ECMO is also associated with a poor outcome. ${K8(1150)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The Turkish text could be read as implying that 46% of patients who developed acute kidney injury required dialysis. ${K8(1151)} The meta-analysis reports two separate rates for kidney injury and renal replacement therapy.</div>
  <p>Most vascular complications in VA are arterial. In VV, especially with the dual-lumen Avalon, vascular complications are fewer. ${K8(1150)}</p>
  <h3>The cannulated limb: too little blood and too much blood both do harm</h3>
  <div class="cols">
    <div class="card"><h3>Ischaemia</h3><p>Choose the cannula size carefully, apply meticulous technique, and use a distal perfusion cannula or a graft. ${K8(1151)} These reduce ischaemia; they do not abolish it. Monitor the pulse, oedema, pain, tissue tension and temperature; change the strategy early if ischaemia develops. ${K8(1151)}</p></div>
    <div class="card"><h3>Hyperperfusion</h3><p>It is less common, usually associated with a graft in the femoral or axillary artery; it can cause hyperaemia, discomfort and compartment syndrome. In an axillary series in which the cannula remained in a graft sewn to the artery, it developed in 20% of patients, and 20% of those had compartment syndrome; this is one reason why the axillary artery is not the first choice. It has also been seen in a small patient with a cannula in the ipsilateral femoral vein and a graft on the artery. ${K8(1151)}</p></div>
  </div>
  <p>A mismatch between arterial inflow and venous outflow also causes compartment syndrome; placing the cannulae in separate legs may prevent this. ${K8(1151)}</p>
  <h3>What is the anaesthetist’s role?</h3>
  <ul>
    <li>In many institutions the whole process is run by cardiac or thoracic surgeons, and in some respiratory ECMO is run by the medical intensive care team. Cardiologists, chest physicians and intensivists are also on the team. ${K8(1151)}</li>
    <li>Many aspects of ECMO are shared with cardiopulmonary bypass (<a href="#/dersler/klinik/04a">Lesson 04a</a>). An intensive care anaesthetist trained in cardiac anaesthesia is therefore an ideal team member; outcomes have been reported to improve with strong anaesthetist involvement. ${K8(1151)}</li>
    <li>With TOE they assess cardiac function and guide the advancement and positioning of the cannula; in cardiac ECMO they assess the heart during and after decannulation. ${K8(1151)}</li>
    <li>The ECMO transfer team can start support at an outside hospital and manage it en route. In Europe the role of anaesthetists in this process is stronger than in the USA. ${K8(1151)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on the circuit and gas exchange, cannulation and monitoring, and anticoagulation and weaning. Judge each statement separately.</p>
  <div data-viz="mtf" data-q="yb06b-1"></div>
  <div data-viz="mtf" data-q="yb06b-2"></div>
  <div data-viz="mtf" data-q="yb06b-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb06b-p2">
  <h2>Part II · SOE 4 · Intensive care and resuscitation</h2>
  <div class="card soe-soru"><h3>Opening question</h3><p>On femoral VA ECMO, left ventricular ejection is increasing while lung function is still poor. The lower body is well oxygenated while oxygenation of right radial blood is low. ${K8('1143–1144')} How do you explain, confirm and manage this difference?</p></div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>State the diagnosis:</strong> Harlequin (north–south) syndrome. The left ventricle ejects blood that is not adequately oxygenated in the lung into the arch; ECMO blood stays in the lower body. ${K8('1143–1144')}</li>
    <li><strong>State the danger:</strong> the coronary and cerebral circulations may remain hypoxic. ${K8(1144)}</li>
    <li><strong>Confirm:</strong> take a blood gas from the right radial artery; a sample from the left arm may be misleading. ${K8('1144, 1148')} Cerebral tissue oximetry helps. ${K8(1148)}</li>
    <li><strong>Rule out a circuit fault:</strong> post-oxygenator blood gas, pressure difference across the oxygenator, flow and venous pressure. ${K8('1143, 1147')}</li>
    <li><strong>Look for left ventricular distension:</strong> rising pulmonary artery pressure, pulmonary oedema. If inotropes and lowering systemic pressure are not enough, an Impella or a vent. ${K8('1144, 1148')}</li>
    <li><strong>Treat Harlequin syndrome:</strong> convert to VAV with an additional return cannula from the right IJV to the right atrium, or move the arterial cannula to a central (ascending aorta) position. ${K8('1144, 1147')} In VAV, use partial clamping to limit flow diversion into the pulmonary limb. ${K8(1144)}</li>
    <li><strong>Plan ahead:</strong> a VA ramp trial once the lung improves and congestion resolves; conversion to VV if the heart is adequate but the lung is not. ${K8('1147, 1149')}</li>
  </ol>
  <p class="note"><b>Draw/Explain.</b> Draw the aorta with the heart, the arch and the femoral arterial cannula. Place the mixing cloud first in the ascending, then in the descending aorta; mark which blood the right radial, left radial and femoral samples show. ${K8('1144, 1148')}</p>
  <p class="note plain"><b>Possible follow-up questions.</b> (1) Why does hypoxaemia persist on VV ECMO when the pump and oxygenator are normal, and what do you do? ${K8(1143)} (2) Heparin requirement is steadily rising and there is clot in the circuit; what do you check? ${K8(1148)} (3) When HITT is diagnosed, which circuit and which drug do you choose? ${K8(1149)} (4) The venous line is shaking; what is your first thought? ${K8(1147)} (5) How do VV and VA weaning trials differ? ${K8('1149–1150')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Only the speed is set on the pump; flow is determined by preload, afterload and cannula diameter. The starting target is 2.2–2.4 L/min/m². ${K8(1142)}</li>
    <li>In the oxygenator, O₂ is managed by the FiO₂ of the sweep gas and CO₂ by the sweep gas flow (1–5 L/min). ${K8(1143)}</li>
    <li>Hypoxaemia on VV: blood flow that is inadequate relative to cardiac output, or recirculation. The Avalon reduces recirculation. ${K8('1143, 1146')}</li>
    <li>On femoral VA, monitor the upper body from the right radial artery. For Harlequin syndrome, use VAV or central cannulation. For LV distension, use an Impella or a vent. ${K8('1144, 1147')}</li>
    <li>In the book's description the UFH bolus is 50–100 units/kg and ACT is usually 180–220 s; anti-Xa is not affected by coagulopathy, thrombocytopenia or dilution. ${K8('1148–1149')}</li>
    <li>In HITT, heparin in every form is stopped, argatroban or bivalirudin is started, and a switch to an uncoated circuit is attempted. ${K8(1149)}</li>
    <li>In the book's bedside VA trial, blood flow is kept at ≥2 L/min. In VV, blood flow stays constant and the sweep gas is reduced. ${K8(1150)}</li>
    <li>Major complications of VA are bleeding, kidney injury and leg ischaemia; a distal perfusion cannula reduces the risk of ischaemia but does not eliminate it. ${K8('1150–1151')}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="06b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/yogun/06a">← ECMO principles, VV/VA/V-PA indications, bridging concepts, ethics and survival scores (RESP/SAVE)</a>
    <a href="#/dersler/yogun/07a">Next: Neurointensive care: ICP/CPP, severe traumatic brain injury and advanced neuromonitoring (PbtO₂, SjvO₂, microdialysis, NIRS) →</a>
  </nav>
</section>`
  };

  VERI.sorular['yb06b-1'] = {
    no: 1, kok: 'Which of the following are true about the ECMO circuit and gas exchange?', kagit: 'Paper B · Intensive care', kaynak: K8('1142–1144'),
    onermeler: [
      { t: 'In a centrifugal pump the desired blood flow is set directly on the console and remains constant irrespective of the patient\'s volume status.', d: false, n: `False. The only adjustable variable is the speed; flow varies with preload and afterload. ${K8(1142)}` },
      { t: 'In VA ECMO, systemic hypertension can reduce pump flow without any change in speed.', d: true, n: `True. The flow of a centrifugal pump depends on afterload. ${K8(1142)}` },
      { t: 'In VV ECMO, if the patient\'s cardiac output is equal to or higher than the ECMO flow, hypoxaemia can persist even when the oxygenator works normally.', d: true, n: `True. Venous blood bypassing the circuit flows through the lungs and constitutes a large functional shunt. ${K8(1143)}` },
      { t: 'Recirculation is the return of blood ejected from the left ventricle to the femoral cannula in VA ECMO.', d: false, n: `False. In VV ECMO, recirculation occurs when oxygenated blood returning to the right atrium is drawn back into the drainage cannula before crossing the tricuspid valve. ${K8(1143)}` },
      { t: 'Sweep gas flow mainly determines CO₂ removal, and the FiO₂ of the sweep gas determines oxygenation of the blood.', d: true, n: `True. Sweep gas flow is commonly in the range of 1–5 L/min. ${K8(1143)}` }
    ]
  };

  VERI.sorular['yb06b-2'] = {
    no: 2, kok: 'Which of the following are true about ECMO cannulation and monitoring?', kagit: 'Paper B · Intensive care', kaynak: K8('1143–1148'),
    onermeler: [
      { t: 'In femoral VA ECMO, the arterial sample that best reflects blood going to the coronary and cerebral circulation is taken from the right radial artery.', d: true, n: `True. The right radial artery reflects the aortic flow closest to the heart and brain. ${K8(1144)}` },
      { t: 'The drainage ports of the dual-lumen Avalon cannula should be in the middle of the right atrium and the return port in the inferior vena cava.', d: false, n: `False. The drainage ports are in the superior and inferior venae cavae, and the return port is in the right atrium facing the tricuspid valve. ${K8(1146)}` },
      { t: 'An increase in arterial pulsatility in VA ECMO indicates that the pump speed has risen.', d: false, n: `False. In VA ECMO pulsatility depends entirely on left ventricular ejection. ${K8(1143)}` },
      { t: 'Axillary artery cannulation is preferred to the femoral route because it can be done quickly in cardiac arrest.', d: false, n: `False. Because surgical exposure of the vessel and graft placement take time, it is not used for emergency cannulation. ${K8('1146–1147')}` },
      { t: 'In VA ECMO, a rising pulmonary artery pressure can be the first indicator of left ventricular distension.', d: true, n: `True. Afterload stress distends the ventricle; pulmonary oedema and even pulmonary haemorrhage may develop. ${K8(1148)}` }
    ]
  };

  VERI.sorular['yb06b-3'] = {
    no: 3, kok: 'Which of the following are true about anticoagulation and weaning in ECMO?', kagit: 'Paper B · Intensive care', kaynak: K8('1148–1150'),
    onermeler: [
      { t: 'If the antithrombin III level is low, clots can form even while high-dose unfractionated heparin is given.', d: true, n: `True. Heparin acts through AT3; the deficiency can be treated with fresh frozen plasma or recombinant AT3. ${K8(1148)}` },
      { t: 'According to Miller, unlike ACT, the anti-Xa test is not affected by thrombocytopenia or haemodilution.', d: true, n: `True. The anti-Xa test is specific to the anticoagulant effect of heparin. ${K8(1149)}` },
      { t: 'In VV ECMO, the first step of a weaning trial is to reduce pump flow to 2 L/min.', d: false, n: `False. In VV the FiO₂ and flow of the sweep gas are reduced without changing blood flow; the 2 L/min limit applies to the bedside VA trial described in the book. ${K8(1150)}` },
      { t: 'According to Miller, in a patient diagnosed with HITT one should try to switch to a circuit that is not heparin-coated.', d: true, n: `True. The effect of the coating on the development or persistence of HITT is not fully understood. ${K8(1149)}` },
      { t: 'According to Miller, pulmonary congestion or oedema must have resolved before a VA ramp trial.', d: true, n: `True. In addition, adequate anticoagulation is ensured; usually a small heparin bolus is given. ${K8('1149–1150')}` }
    ]
  };
})();
