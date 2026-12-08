/* Fizyoloji Bölüm 21 · Solunum işi (K1 İngilizce baskı s. 88–92).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz21.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz21-1'] = {
  no: 1, kok: 'Work of breathing and its components:', kagit: 'Paper A · physiology, Chapter 21', kaynak: '[[K1 s. 88]]',
  onermeler: [
    { t: 'The energy requirement of quiet tidal breathing is about 10% of the basal metabolic rate.', d: false, n: 'False. Quiet tidal breathing is very efficient: the energy required is usually less than 2% of the basal metabolic rate. In lung disease this share can rise to 30% of BMR. [[K1 s. 88]]' },
    { t: 'The term "work of breathing" usually describes the rate at which work is done; it therefore refers to power, measured in watts.', d: true, n: 'True. The term usually refers not to the work of a single breath but to the work done per unit time; the precise term is the power of breathing, measured in watts (J/s). [[K1 s. 88]]' },
    { t: 'In the normal lung, resistive work makes up most of the total work of breathing.', d: false, n: 'False. In the normal lung most of the work, about 65%, is elastic work. [[K1 s. 88]]' },
    { t: 'Part of the elastic work is stored as potential energy and used in expiration.', d: true, n: 'True. Not all of the work done against elastic forces is lost as heat; part of it is stored as potential energy and drives expiration. The energy of resistive work, in contrast, is dissipated as heat (and sound). [[K1 s. 88]]' },
    { t: 'Pulmonary fibrosis increases both elastic work and the resistive work done against tissue resistance.', d: true, n: 'True. Fibrosis increases elastic work by reducing the compliance of the parenchyma, and the resistive work done against tissue resistance by increasing the amount of interstitial tissue. [[K1 s. 88]]' },
  ],
};
VERI.sorular['fiz21-2'] = {
  no: 2, kok: 'Airway resistance and gas flow:', kagit: 'Paper A · physiology, Chapter 21', kaynak: '[[K1 s. 88–90]]',
  onermeler: [
    { t: 'The Reynolds number decreases as gas density increases.', d: false, n: 'False. Re = vρd/η; density (ρ) is in the numerator of the fraction, not the denominator: as density increases, Re increases and turbulent flow becomes more likely. This is why turbulence increases in deep diving. [[K1 s. 89]]' },
    { t: 'The low density of heliox reduces the Reynolds number and reduces turbulent flow in upper airway obstruction.', d: true, n: 'True. The increased gas velocity around an obstruction causes turbulence; the low density of a helium–O₂ mixture reduces Re and turbulence. [[K1 s. 89]]' },
    { t: 'In laminar flow, if the radius of an airway is halved, its resistance increases 16-fold.', d: true, n: 'True. According to the Hagen–Poiseuille equation, R = 8ηl/πr⁴; resistance is inversely proportional to the fourth power of the radius: (1/0.5)⁴ = 16. [[K1 s. 89]]' },
    { t: 'The main site of airway resistance is the terminal bronchioles, which have the smallest radii.', d: false, n: 'False. Although each terminal bronchiole is narrow, they are numerous and arranged in parallel; their total cross-sectional area is very large. The main site of resistance is between the lobar bronchi and the subsegmental bronchi. [[K1 s. 89]]' },
    { t: 'In forced expiration, dynamic airway compression narrows mainly the large bronchi with cartilage support.', d: false, n: 'False. Positive intrapleural pressure compresses airways without cartilage support, especially the bronchioles. In COPD, destruction of elastic tissue reduces radial traction, so these patients are particularly susceptible. [[K1 s. 89–90]]' },
  ],
};
VERI.sorular['fiz21-3'] = {
  no: 3, kok: 'The pressure–volume loop, lung disease and anaesthesia:', kagit: 'Paper A · physiology, Chapter 21', kaynak: '[[K1 s. 90–91]]',
  onermeler: [
    { t: 'On the inspiratory graph, the triangular area X represents elastic work, which is stored as potential energy.', d: true, n: 'True. Triangle X, bounded by the dashed diagonal, represents the elastic work stored as potential energy; the remaining area Y is resistive work, dissipated as heat. [[K1 s. 90]]' },
    { t: 'In restrictive lung disease, expiratory resistive work exceeds the stored potential energy and expiration becomes active.', d: false, n: 'False. In restrictive disease it is elastic work that increases; because airway resistance is unchanged, resistive work is similar to normal and stays within the potential energy area. Expiration remains passive. [[K1 s. 90]]' },
    { t: 'In obstructive lung disease, both inspiratory and expiratory work increase and the pressure–volume loop widens.', d: true, n: 'True. To overcome the increased airway resistance, the work of both phases must increase; on the graph this is a wider loop. If resistance is high enough, the expiratory curve bulges to the left. [[K1 s. 90–91]]' },
    { t: 'Extrinsic PEEP reduces resistance by increasing lung volume and enlarging airway radius through radial traction.', d: true, n: 'True. It is one of three ways of reducing resistance in anaesthesia; the others are bronchodilatation by volatile anaesthetics and the LMA in a patient prone to pharyngeal collapse. [[K1 s. 91]]' },
    { t: 'Volatile anaesthetics at high concentration increase the density of the gas mixture and slightly reduce its viscosity; both effects increase turbulence and resistance.', d: true, n: 'True. In Re = vρd/η, density is in the numerator and viscosity in the denominator: both an increase in density and a decrease in viscosity raise Re; turbulence and resistance increase. The bronchodilator effect of volatiles partly offsets this. [[K1 s. 89, 91]]' },
  ],
};

const D21_NAV = [
  ['d21-tanim', 'Definition and components'], ['d21-turbulans', 'Turbulence'], ['d21-yaricap', 'Radius'],
  ['d21-artiran', 'Factors that reduce radius'], ['d21-grafik', 'Pressure–volume loop'], ['d21-hastalik', 'Restrictive and obstructive'],
  ['d21-anestezi', 'Anaesthesia'], ['d21-p1', 'Part I'], ['d21-p2', 'Part II'], ['d21-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/21'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 21', baslik: 'Work of breathing',
  lede: 'What do the respiratory muscles work against in every breath, and what happens to the energy they expend? This chapter covers elastic and resistive work, turbulence and radius (which determine airway resistance), how the pressure–volume loop represents work, restrictive and obstructive disease, and the effect of anaesthesia on airway resistance. [[K1 s. 88–92]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D21_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d21-tanim">
  <h2>Work of breathing and its two components</h2>
  <p class="intro">The work of breathing is the energy expended by the respiratory muscles over the respiratory cycle; it consists of elastic work and resistive work. [[K1 s. 88]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Where does the muscles' energy go?</h3></div>
    <div data-viz="f21_bilesen"></div>
    <p class="viz-cap" aria-live="polite">In the normal lung about 65% of the work is elastic work, and part of it is stored as potential energy for expiration; resistive work is dissipated as heat (and sound). Tap a disease to highlight the force it increases. [[K1 s. 88]]</p>
  </div>
  <div class="blk-body">
    <p>The work of a single breath is pressure × volume. "Work of breathing" more often describes the rate at which work is done; its correct name is the <b>power of breathing</b>, measured in watts (J/s). Quiet tidal breathing is efficient: it uses less than 2% of the basal metabolic rate (BMR). In lung disease this share can rise to 30% of BMR; respiratory muscle fatigue and respiratory failure may develop. [[K1 s. 88]]</p>
    <p><b>Elastic work</b> is done in inspiration against the elastic forces of the chest wall (outward), the lung parenchyma (inward) and alveolar surface tension (inward). There is a disease that increases each of them: obesity opposes the outward recoil of the chest wall, pulmonary fibrosis reduces the compliance of the parenchyma, and in infant respiratory distress syndrome surfactant deficiency increases alveolar surface tension. [[K1 s. 88]]</p>
    <p><b>Resistive work</b> is done against friction; its energy is dissipated as heat and sound, so it is "lost". Tissue resistance is the friction of tissues against each other as the lung inflates and deflates; it makes up about 10% of resistive work and increases in conditions that increase interstitial tissue, such as pulmonary fibrosis. The other component is airway resistance: gas molecules rub against each other and against the airway walls. [[K1 s. 88]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book writes the equation as Work (J) = Pressure (Pa) × Volume (L); with these units the result is in millijoules, and for joules the pressure must be in kPa or the volume in m³ (1 kPa × 1 L = 1 J). In clinical units, 1 cmH₂O × 1 L ≈ 0.098 J.</div>
</section>

<section class="wrap blk ders-sec" id="d21-turbulans">
  <h2>Airway resistance (1): turbulence and the Reynolds number</h2>
  <p class="intro">Turbulence and airway radius determine airway resistance; turbulent flow has much higher resistance than laminar flow. [[K1 s. 88]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The Reynolds number: laminar or turbulent?</h3></div>
    <div data-viz="f21_reynolds"></div>
    <p class="viz-cap" aria-live="polite">Change the gas, the flow and the airway diameter: the mean velocity and Reynolds number are calculated, and the streamlines in the tube look orderly or swirling according to the book's thresholds. The preset conditions correspond to the book's examples. [[K1 s. 88–89]]</p>
    <p class="viz-foot">The Re formula and the 200/2000 thresholds are from the book [[K1 s. 89]]. Gas densities and viscosities, diameters and flows are approximate values chosen for the atlas (the small decrease in viscosity with desflurane is not in the model); mean velocity = flow / cross-sectional area, so at the same flow, as the diameter increases, velocity and Re fall. The flow display is schematic.</p>
  </div>
  <div class="card basic" role="img" aria-label="Reynolds number equals velocity times density times diameter divided by viscosity" style="margin:14px 0">
    <span class="tag basic">Basic equation · Reynolds number</span>
    <p style="margin-top:10px;font:700 clamp(18px,2.4vw,24px)/1.3 var(--f-mono)">Re = v · ρ · d / η</p>
    <p class="small" style="margin-top:6px">It predicts the point at which flow changes from laminar to turbulent. v is the velocity of gas flow, ρ the gas density, d the airway diameter, η the gas viscosity. At Re 2000 the probability of turbulent flow is 80%; at Re 200 the probability of laminar flow is 80%. [[K1 s. 89]]</p>
  </div>
  <div class="blk-body">
    <p>In normal tidal breathing flow is usually turbulent only in the trachea; at peak inspiratory flow it may become turbulent in the large bronchi too. Factors that increase turbulence: [[K1 s. 88–89]]</p>
    <ul>
      <li><b>High RR:</b> gas velocity increases; in the large bronchi flow is turbulent for a longer part of the cycle and resistance rises. [[K1 s. 88–89]]</li>
      <li><b>Wide airway:</b> turbulence is common in the large upper airways such as the trachea; this is why bronchial breath sounds are normally heard over these airways. Sympathetic bronchodilatation allows higher alveolar ventilation but also increases turbulent flow. [[K1 s. 89]]</li>
      <li><b>Upper airway obstruction</b> (laryngeal oedema, foreign body): gas accelerates around the narrowing. Heliox, a helium–O₂ mixture, reduces Re through its low density and is sometimes used in treatment. [[K1 s. 89]]</li>
      <li><b>Deep diving:</b> as depth increases, barometric pressure and air density rise; Re predicts turbulence at a lower gas velocity, and even in normal tidal breathing flow in the bronchi becomes turbulent. The He–O₂ mixture used by divers favours laminar flow and reduces the work of breathing. [[K1 s. 89]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d21-yaricap">
  <h2>Airway resistance (2): radius and the site of resistance</h2>
  <p class="intro">According to the Hagen–Poiseuille equation, resistance is inversely proportional to the fourth power of the radius; a small decrease in radius increases resistance greatly. [[K1 s. 89]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The fourth power of the radius: tube, ETT and parallel branches</h3></div>
    <div data-viz="f21_yaricap"></div>
    <p class="viz-cap" aria-live="polite">Adjust the radius using the slider, choose a tube size or change the number of parallel branches: in laminar flow resistance is calculated as R = 8ηl/πr⁴ and the fold change from baseline is shown. [[K1 s. 89]]</p>
    <p class="viz-foot">Length and viscosity are constant, values are relative [[K1 s. 89]]. In the parallel-branch model each branch has half the radius of the main tube and the same length (schematic); in real tubes, junctions and turbulence increase resistance further.</p>
  </div>
  <div class="cols" style="margin:14px 0">
    <div class="card basic" role="img" aria-label="Delta P equals 8 times flow times viscosity times length divided by the product of pi and the fourth power of the radius">
      <span class="tag basic">Hagen–Poiseuille</span>
      <p style="margin-top:10px;font:700 clamp(18px,2.4vw,23px)/1.3 var(--f-mono)">ΔP = 8 Q̇ η l / π r⁴</p>
      <p class="small" style="margin-top:6px">ΔP is the pressure drop along the tube, Q̇ flow, η viscosity, l tube length, r radius. [[K1 s. 89]]</p>
    </div>
    <div class="card clin" role="img" aria-label="Delta P equals flow times resistance; resistance equals 8 times viscosity times length divided by the product of pi and the fourth power of the radius">
      <span class="tag clin">Darcy's law · resistance</span>
      <p style="margin-top:10px;font:700 clamp(18px,2.4vw,23px)/1.3 var(--f-mono)">ΔP = Q̇ × R → R = 8 η l / π r⁴</p>
      <p class="small" style="margin-top:6px">The counterpart of Ohm's law: potential difference = current × resistance. [[K1 s. 89]]</p>
    </div>
  </div>
  <div class="blk-body">
    <p>Looking at the equation alone, the highest resistance would be expected in the narrowest passages, the terminal bronchioles. However, the terminal bronchioles are numerous and in parallel; their total cross-sectional area is much larger than that of the proximal airways. The main site of resistance is <b>between the lobar bronchi and the subsegmental bronchi</b>. [[K1 s. 89]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In one sentence the book writes that resistance is "proportional" to r⁴; as its own equation shows, resistance is inversely proportional to r⁴ (R ∝ 1/r⁴). If the radius falls by 10%, resistance rises by about 50%; if it is halved, resistance rises 16-fold.</div>
</section>

<section class="wrap blk ders-sec" id="d21-artiran">
  <h2>What reduces radius: bronchoconstriction, lung volume, dynamic compression</h2>
  <p class="intro">Three conditions reduce airway radius and increase resistance: bronchoconstriction, low lung volume and dynamic airway compression. [[K1 s. 89–90]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Radial traction and dynamic airway compression</h3></div>
    <div data-viz="f21_cekim"></div>
    <p class="viz-cap" aria-live="polite">Choose a condition or adjust the lung volume slider, then toggle forced expiration and COPD. In the small airway without cartilaginous support, the radius changes and so does the resistance. The cartilage-supported bronchus stays open. [[K1 s. 89–90]]</p>
    <p class="viz-foot">Schematic model: radius and resistance are relative to a healthy small airway at FRC, and resistance is calculated as 1/r⁴ [[K1 s. 89]]; the volume, traction and compression coefficients are atlas choices, not measurements.</p>
  </div>
  <div class="blk-body">
    <p><b>Bronchoconstriction</b> narrows the small airways physiologically with parasympathetic activation and pathologically in asthma and chronic obstructive pulmonary disease (COPD). [[K1 s. 89]]</p>
    <p><b>Lung volume</b> determines radius through radial traction: in inspiration the parenchyma holds the airways open; in expiration the radius shrinks and resistance rises. This is one reason why patients with asthma and COPD struggle more in expiration than in inspiration. [[K1 s. 89]]</p>
    <p><b>Dynamic airway compression:</b> in forced expiration the muscles generate positive intrapleural pressure, which compresses airways without cartilage support, especially the bronchioles. In COPD the supporting elastic tissue of the parenchyma is destroyed, so radial traction is reduced; these patients are particularly susceptible to dynamic compression. [[K1 s. 89–90]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d21-grafik">
  <h2>Work on the graph: the pressure–volume loop</h2>
  <p class="intro">Because work = pressure × volume, the work of a breath is an area on the pressure–volume graph. [[K1 s. 90]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The work of one breath: read the loop step by step</h3></div>
    <div data-viz="f21_halka"></div>
    <p class="viz-cap" aria-live="polite">Use the Next button to move through one tidal breath: first the ideal line, then inspiration with areas X and Y, then expiration and area Z. The energy bars at the side show how the energy represented by each area is used or dissipated. [[K1 s. 90]]</p>
    <p class="viz-foot">A schematic drawing inspired by Figure 21.1 of the book: intrapleural pressure at FRC −5 cmH₂O [[K1 s. 27]], VT 0.5 L, compliance 0.2 L/cmH₂O [[K1 s. 82]]; the X:Y ratio is set to the 65% elastic share [[K1 s. 88]]. The curve shape and mJ values are modelled (1 cmH₂O·L ≈ 0.098 J); because the horizontal axis is intrapleural pressure, the contribution of the chest wall is not included.</p>
  </div>
  <div class="blk-body">
    <p>The loop shows hysteresis: the inspiratory and expiratory curves follow different paths (Chapter 20), and the area between them is the energy spent against resistance and lost as heat. The dashed diagonal is the ideal lung without resistance; the deviation of the real curve from it shows the resistance to lung inflation. [[K1 s. 85, 90]]</p>
    <p>In inspiration the triangle <b>X</b> is elastic work and is stored as potential energy; the remaining area <b>Y</b> is resistive work lost as heat. In expiration the energy of X is used and the resistive work <b>Z</b> is met from it: as long as Z stays within X, expiration is passive. The potential energy not used by the end of expiration is lost as heat. [[K1 s. 90]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d21-hastalik">
  <h2>The loop in restrictive and obstructive disease</h2>
  <p class="intro">Restrictive disease flattens the slope of the loop and increases elastic work; obstructive disease widens the loop and increases resistive work. [[K1 s. 90–91]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Compliance and resistance: change the loop yourself</h3></div>
    <div data-viz="f21_hastalik"></div>
    <p class="viz-cap" aria-live="polite">Choose a patient type or adjust the compliance and airway resistance sliders. The display redraws the loop, calculates areas X, Y, Z and, where applicable, A, and shows whether expiration is passive or active. [[K1 s. 90–91]]</p>
    <p class="viz-foot">Schematic model (inspired by Figures 21.1 and 21.2); baseline values are the same as in the loop above. Elastic work X = VT² / 2C, resistive areas are proportional to the resistance multiplier; the values of the preset conditions, mJ and power (12 breaths/min) are the atlas model. As long as Z stays within X, expiration is considered passive [[K1 s. 90]].</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag warn">Restrictive lung disease</span>
      <p style="margin-top:8px">Lung compliance is reduced: a more negative intrapleural pressure is needed for a VT of 500 mL, and elastic work increases. Because airway resistance is unchanged, resistive work is similar to normal and stays within the potential energy area: expiration is passive. [[K1 s. 90]]</p>
    </div>
    <div class="card"><span class="tag crit">Obstructive lung disease</span>
      <p style="margin-top:8px">Airway resistance is increased: inspiratory and expiratory work increase and the loop widens. If resistance is high enough, expiratory work exceeds the stored energy and the expiratory curve bulges to the left. If compliance is also increased, as in COPD (little energy is stored because inflation requires little work [[K1 s. 82]]), expiration becomes active; the shaded area <b>A</b> is the work of the expiratory muscles. [[K1 s. 90–91]]</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d21-anestezi">
  <h2>Clinical importance: anaesthesia and airway resistance</h2>
  <p class="intro">General anaesthesia inevitably increases resistance to gas flow; some of the causes reduce radius and some increase turbulence. [[K1 s. 91]]</p>
  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Factor</th><th>What happens?</th><th>Mechanism</th></tr></thead>
      <tbody>
        <tr><td colspan="3" class="small muted"><b>Increase resistance</b> [[K1 s. 91]]</td></tr>
        <tr><th>Low lung volume</th><td>Loss of respiratory muscle tone, the supine position and loss of physiological PEEP. [[K1 s. 91]]</td><td>Radial traction ↓, radius ↓</td></tr>
        <tr><th>Pharyngeal resistance</th><td>In some non-intubated patients, relaxation of the pharyngeal muscles causes partial or complete upper airway obstruction. [[K1 s. 91]]</td><td>Upper airway narrows</td></tr>
        <tr><th>Airway devices</th><td>The ETT is narrow in order to fit in the trachea. Because the work of breathing rises so much in small children, they are often not allowed to breathe spontaneously while intubated; critically ill patients are intubated with the widest possible ETT so that resistance is low when weaning from the ventilator. [[K1 s. 91]]</td><td>Radius ↓ (1/r⁴)</td></tr>
        <tr><th>Anaesthetic circuits</th><td>They raise resistance from negligible to significant: corrugated tubing, the elbow piece and high gas flow cause turbulence; the heat and moisture exchanger (HME) and the APL valve increase resistance further. [[K1 s. 91]]</td><td>Turbulence, added resistance</td></tr>
        <tr><th>Increased inspiratory flow</th><td>Devices and circuits increase mechanical dead space; to maintain V̇A, V̇E and inspiratory flow increase. [[K1 s. 91]]</td><td>Turbulence</td></tr>
        <tr><th>Volatile anaesthetics</th><td>Especially at high concentration they markedly increase the density of the gas mixture and slightly reduce its viscosity. [[K1 s. 91]]</td><td>Re ↑ (ρ ↑, η ↓): turbulence</td></tr>
        <tr><td colspan="3" class="small muted"><b>Reduce resistance</b> [[K1 s. 91–92]]</td></tr>
        <tr><th>Bronchodilatation</th><td>All current volatiles are potent bronchodilators; this partly offsets the effect of anaesthesia on lung volume and of volatiles on gas density. Halothane is particularly potent through its effect on vagal tone. [[K1 s. 91]]</td><td>Small airway radius ↑</td></tr>
        <tr><th>Extrinsic PEEP</th><td>Increases lung volume. [[K1 s. 91]]</td><td>Radial traction ↑, radius ↑</td></tr>
        <tr><th>Laryngeal mask airway (LMA)</th><td>In a patient prone to pharyngeal collapse it holds the pharyngeal tissues open (stents them). [[K1 s. 91–92]]</td><td>Upper airway opens</td></tr>
      </tbody>
    </table>
  </div>
  <p style="margin-top:14px">In a patient who will breathe spontaneously under general anaesthesia, airway resistance should be reduced as far as possible; LMAs are designed for this and have wide tubes. [[K1 s. 92]]</p>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book regards all current volatiles as potent bronchodilators; desflurane, however, irritates the airway and, especially in smokers and at high concentration, may increase rather than reduce resistance. The preferred volatile for bronchodilatation in a reactive airway is sevoflurane.</div>
</section>

<section class="wrap blk ders-sec" id="d21-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is most often tested through numbers, directions and classifications: the proportion of BMR used for quiet breathing and the 65% contribution of elastic work; the diseases that increase elastic and resistive work; how each variable affects the Reynolds number; the inverse proportionality of resistance to the fourth power of the radius and where it mainly arises; which airways are susceptible to dynamic compression; the areas in the pressure–volume loop and their differences in restrictive and obstructive disease; the factors in anaesthesia that increase and reduce resistance. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz21-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz21-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz21-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d21-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is the work of breathing and what components does it consist of? Show the work of a normal breath on a pressure–volume graph. How does the graph change in obstructive and restrictive disease?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> The energy expended by the respiratory muscles over the respiratory cycle; for a single breath, work = pressure × volume. The term often describes the rate of work: it is actually power (W). In quiet breathing &lt;2% of BMR, in lung disease up to 30%; the result may be muscle fatigue and respiratory failure. [[K1 s. 88]]</li>
    <li><b>Two components.</b> Elastic work (about 65%): chest wall, parenchyma, surface tension; obesity, fibrosis and infant respiratory distress syndrome increase elastic work. Part of this work is stored as potential energy. Resistive work: friction, heat and sound; tissue resistance (about 10%, increased by fibrosis) and airway resistance. [[K1 s. 88]]</li>
    <li><b>What determines airway resistance?</b> Turbulence: Re = vρd/η, at Re 2000 flow is 80% likely to be turbulent. Radius: Hagen–Poiseuille, R = 8ηl/πr⁴; resistance is proportional to 1/r⁴. Because of the parallel arrangement, the main site of resistance is between the lobar and subsegmental bronchi. [[K1 s. 88–89]]</li>
    <li><b>What increases resistance?</b> Turbulence: high RR, wide airway, upper airway obstruction (heliox reduces it), diving. Radius: bronchoconstriction, low lung volume (radial traction), dynamic compression (COPD). [[K1 s. 89–90]]</li>
    <li><b>Draw the graph.</b> Horizontal axis intrapleural pressure, vertical axis volume. The dashed diagonal is the ideal lung; in inspiration the triangle X is elastic work (stored), Y is resistive work (heat). In expiration, as long as Z stays within X, expiration is passive; unused energy goes to heat. The hysteresis area between the two curves is resistive work lost as heat. [[K1 s. 90]]</li>
    <li><b>Change in disease.</b> Restrictive: slope decreases, more negative pressure, elastic work increases, resistive work the same, expiration passive. Obstructive: loop widens; if resistance is high the expiratory curve bulges to the left; in COPD compliance is also increased, so expiration becomes active (area A). [[K1 s. 90–91]]</li>
    <li><b>Finish with anaesthesia.</b> General anaesthesia increases resistance: low lung volume, pharynx, ETT, circuit, increased flow, gas density. Reducing factors: bronchodilatation by volatiles, extrinsic PEEP, LMA. In spontaneous breathing resistance should be minimised; use a wide-bore ETT in children and during ventilator weaning. [[K1 s. 91–92]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most efficient drawing is two pressure–volume graphs. The first is the normal breath: the dashed diagonal from FRC to VT, to its right the inspiratory curve (Y), to its left the expiratory curve (Z), and the triangle X at the upper left of the diagonal. The second shows, on the same axes, the restrictive (flatter diagonal, larger X) and obstructive (wide loop, expiratory curve spilling to the left and area A) curves.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is work pressure × volume, and what is its unit? What are the variables in the Reynolds number, and why does heliox work? How does reducing the ETT radius change resistance? Why do the narrowest airways not produce the most resistance? Why does an asthmatic patient struggle more in expiration? What is dynamic airway compression, and why is it prominent in COPD? Why is spontaneous breathing undesirable in small intubated children? In what ways do volatile anaesthetics affect airway resistance? All the answers are above. [[K1 s. 88–92]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d21-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The work of breathing is the energy expended by the respiratory muscles over the respiratory cycle; work = pressure × volume, but the term often describes power (W). &lt;2% of BMR in quiet breathing, up to 30% in disease. [[K1 s. 88]]</li>
    <li>Elastic work (about 65%): chest wall, parenchyma, surface tension; part is stored. Resistive work: tissue (about 10%) and airway resistance; dissipated as heat. [[K1 s. 88]]</li>
    <li>Turbulent flow has much higher resistance than laminar flow; Re = vρd/η. In normal tidal breathing turbulence is usually only in the trachea. [[K1 s. 88–89]]</li>
    <li>In laminar flow R = 8ηl/πr⁴: resistance is inversely proportional to the fourth power of the radius. The main site of resistance is between the lobar and subsegmental bronchi. [[K1 s. 89]]</li>
    <li>Factors that increase resistance: high RR, wide airway, upper airway obstruction (heliox reduces it), diving; bronchoconstriction, low lung volume, dynamic airway compression (COPD). [[K1 s. 89–90]]</li>
    <li>On the pressure–volume graph X is elastic work and is stored, Y and Z are resistive work; as long as Z stays within X, expiration is passive. [[K1 s. 90]]</li>
    <li>In restrictive disease elastic work increases and expiration stays passive; in obstructive disease the loop widens, and in COPD expiration becomes active (area A). [[K1 s. 90–91]]</li>
    <li>General anaesthesia increases resistance (lung volume, pharynx, ETT, circuit, flow, density); volatiles, extrinsic PEEP and the LMA reduce it. [[K1 s. 91–92]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="21"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/20">← Chapter 20 · Lung compliance</a>
    <a href="#/dersler/fizyoloji/22">Next: Chapter 22 · Control of ventilation →</a>
  </nav>
</section>`,
};
