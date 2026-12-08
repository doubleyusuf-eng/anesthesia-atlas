/* Fizyoloji Bölüm 14 · Hipoksi ve şantlar (K1 İngilizce baskı s. 63–67). Ders sayfası ve soruları.
   Metinler, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz14.md. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz14-1'] = {
  no: 1, kok: 'For hypoxia and hypoxaemia:', kagit: 'Paper A · physiology, Chapter 14', kaynak: '[[K1 s. 63]]',
  onermeler: [
    { t: 'In anaemic hypoxia PaO₂ is low.', d: false, n: 'False. In anaemic hypoxia PaO₂ is normal; what is impaired is the O₂-carrying capacity of the blood. The type in which PaO₂ is low is hypoxaemic hypoxia. [[K1 s. 63]]' },
    { t: 'Carbon monoxide poisoning is an example of anaemic hypoxia.', d: true, n: 'True. The book gives severe anaemia and carbon monoxide poisoning as examples of anaemic hypoxia: PaO₂ is normal and O₂-carrying capacity is reduced. [[K1 s. 63]]' },
    { t: 'Cyanide poisoning is an example of stagnant hypoxia.', d: false, n: 'False. Cyanide poisoning, together with severe sepsis, is an example of cytotoxic hypoxia: PaO₂, carrying capacity and O₂ delivery are normal, but the mitochondria cannot use O₂. Examples of stagnant hypoxia are cardiogenic shock and acute limb ischaemia after arterial embolism. [[K1 s. 63]]' },
    { t: 'Hypoventilation causes hypoxaemia by lowering alveolar PO₂.', d: true, n: 'True. In hypoventilation PaCO₂ rises; according to the alveolar gas equation PAO₂ falls, the O₂ gradient across the alveolar–capillary barrier narrows and PaO₂ decreases. [[K1 s. 63]]' },
    { t: 'In the normal lung, alveolar PO₂ and pulmonary capillary PO₂ equilibrate before the red cell has travelled a third of the way along the capillary.', d: true, n: 'True. This is why diffusion limitation is rarely a cause of hypoxaemia; a thickened barrier, low inspired O₂ tension, or exercise when either abnormality is mild can use up this reserve. [[K1 s. 63–64]]' },
  ],
};
VERI.sorular['fiz14-2'] = {
  no: 2, kok: 'For shunts:', kagit: 'Paper A · physiology, Chapter 14', kaynak: '[[K1 s. 64]]',
  onermeler: [
    { t: 'About half of the normal physiological shunt is anatomical and half is functional.', d: true, n: 'True. The normal physiological shunt fraction is 2–5%; about half is anatomical (bronchial circulation, Thebesian veins) and half is functional (poorly ventilated alveoli at the lung bases). [[K1 s. 64]]' },
    { t: 'Coronary venous blood draining into the right atrium through the Thebesian veins contributes to the anatomical shunt.', d: false, n: 'False. The Thebesian veins drain into all four chambers of the heart, but only blood draining into the left atrium and left ventricle contributes to the anatomical shunt; blood draining into the right chambers is ordinary venous return. [[K1 s. 64]]' },
    { t: 'In a ventricular septal defect, blood normally flows from right to left.', d: false, n: 'False. Because left ventricular pressure is normally higher than right ventricular pressure, flow is from left to right. If right ventricular pressure rises (Eisenmenger syndrome, right ventricular outflow tract obstruction in tetralogy of Fallot), flow can reverse and produce a right-to-left pathological shunt. [[K1 s. 64]]' },
    { t: 'In a pulmonary arteriovenous malformation, blood flows from right to left.', d: true, n: 'True. Because pulmonary artery pressure is higher than pulmonary vein pressure, blood bypasses the capillaries and passes from right to left: a pathological shunt. Multiple AVMs in liver cirrhosis cause hepatopulmonary syndrome. [[K1 s. 64]]' },
    { t: 'The most common cause of pathological shunts is intracardiac shunts.', d: false, n: 'False. By far the most common cause of pathological shunts is intrapulmonary shunts: fluid-filled alveoli in pulmonary oedema or pneumonia, or proximal airway obstruction in bronchial obstruction or one-lung ventilation. [[K1 s. 64]]' },
  ],
};
VERI.sorular['fiz14-3'] = {
  no: 3, kok: 'For shunt and ventilation–perfusion mismatch:', kagit: 'Paper A · physiology, Chapter 14', kaynak: '[[K1 s. 65–67]]',
  onermeler: [
    { t: 'In hypoxaemia due to shunt, giving additional O₂ does not raise PaO₂ at all.', d: false, n: 'False. The response is poor but not zero: although shunted blood bypasses the aerated alveoli, the small amount of extra O₂ dissolved in the blood passing through ventilated alveoli raises PaO₂ slightly. [[K1 s. 65]]' },
    { t: 'Alveolar dead space increases in regions where the V̇/Q̇ ratio is greater than 1.', d: true, n: 'True. Part of the ventilation that is excessive relative to perfusion is wasted; this is an increase in alveolar dead space and increases the work of breathing. The blood leaving these regions has a normal PaO₂. [[K1 s. 65]]' },
    { t: 'In the presence of a shunt PaCO₂ usually stays within the normal range, because alveolar ventilation increases.', d: true, n: 'True. Shunted blood cannot release its CO₂, but the respiratory centre responds to any rise in PaCO₂ by increasing V̇A. [[K1 s. 65]]' },
    { t: 'In the shunt equation, the O₂ content of end-capillary blood is measured in a blood sample taken from a pulmonary artery catheter.', d: false, n: 'False. End-capillary O₂ content cannot be measured directly. It is estimated by assuming a saturation of 100% and a PO₂ equal to PAO₂ (PAO₂ from the alveolar gas equation with PaCO₂). The pulmonary artery catheter is the definitive source of mixed venous blood for CvO₂. [[K1 s. 66]]' },
    { t: 'As the shunt fraction increases, the effect of a rise in FiO₂ on PaO₂ diminishes.', d: true, n: 'True. Blood bypassing the ventilated alveoli does not meet the added O₂; as the shunt grows, the share of this blood increases and a high FiO₂ affects PaO₂ less and less. [[K1 s. 67]]' },
  ],
};

const D14_NAV = [
  ['d14-hipoksi', 'Hypoxia and hypoxaemia'], ['d14-nedenler', 'Causes of hypoxaemia'], ['d14-sant', 'Shunts'],
  ['d14-vq', 'Shunt or mismatch?'], ['d14-co2', 'PaCO₂ in shunt'], ['d14-denklem', 'The shunt equation'],
  ['d14-fio2', 'Shunt and FiO₂'], ['d14-p1', 'Part I'], ['d14-p2', 'Part II'], ['d14-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/14'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 14', baslik: 'Hypoxia and shunts',
  lede: 'The difference between hypoxia and hypoxaemia, the four types of hypoxia and the four causes of hypoxaemia; then shunts: their physiological and pathological types, how they differ from V̇/Q̇ mismatch, the shunt equation and why supplemental oxygen loses its effect as the shunt grows. [[K1 s. 63–67]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D14_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d14-hipoksi">
  <h2>Hypoxia and hypoxaemia are not the same thing</h2>
  <p class="intro"><b>Hypoxia</b> is the failure of the tissues to carry out aerobic metabolism; <b>hypoxaemia</b> is simply a low arterial O₂ tension (PaO₂) and is one of the causes of hypoxia. [[K1 s. 63]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The oxygen chain: which link is broken?</h3></div>
    <div data-viz="f14_zincir"></div>
    <p class="viz-cap" aria-live="polite">For the cell to use O₂, four links must be intact: the blood leaving the lung is adequately oxygenated (PaO₂), the Hb concentration is adequate (carrying capacity), cardiac output and arterial flow deliver O₂ to the tissue, and the mitochondria use O₂ effectively. Select a type, or in “Predict” mode find which link each example breaks. [[K1 s. 63]]</p>
    <p class="viz-foot">Schematic; the particle flow is qualitative and the inner curve shows only the 8 kPa threshold. Conditions, types and examples from [[K1 s. 63]]; bright red venous blood in cyanide poisoning from Chapter 8 [[K1 s. 36]].</p>
  </div>
  <div class="blk-body">
    <p>Hypoxia arises when O₂ cannot be delivered to the tissue or cannot be used; the type is named according to the broken link. In the hypoxaemic type, when PaO₂ falls below 8 kPa the steep part of the dissociation curve is reached and Hb saturation falls rapidly (Chapter 8, Figure 8.2). [[K1 s. 63]]</p>
  </div>
  <div class="tbl-wrap" style="margin-bottom:14px">
    <table class="tbl">
      <thead><tr><th>Type</th><th>Impaired · remains normal</th><th>Examples</th></tr></thead>
      <tbody>
        <tr><th>Hypoxaemic</th><td>PaO₂ low</td><td>Four causes below [[K1 s. 63]]</td></tr>
        <tr><th>Anaemic</th><td>O₂-carrying capacity · PaO₂ normal</td><td>Severe anaemia, carbon monoxide poisoning (Chapter 8) [[K1 s. 63]]</td></tr>
        <tr><th>Stagnant</th><td>Circulation inadequate, O₂ delivery to the tissue reduced · PaO₂ and [Hb] normal</td><td>Cardiogenic shock, acute limb ischaemia after arterial embolism [[K1 s. 63]]</td></tr>
        <tr><th>Cytotoxic</th><td>Mitochondria cannot use O₂ · PaO₂, carrying capacity and O₂ delivery normal</td><td>Severe sepsis, cyanide poisoning [[K1 s. 63]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain"><b>Atlas note.</b> The book says that the fall in saturation below 8 kPa reduces the O₂-carrying capacity; in strict terminology, what falls is the O₂ <b>content</b> of the blood. Carrying capacity (1.34 × Hb able to bind O₂) falls only in the anaemic type; this is what distinguishes the hypoxaemic type from the anaemic.</div>
</section>

<section class="wrap blk ders-sec" id="d14-nedenler">
  <h2>The four causes of hypoxaemia</h2>
  <p class="intro">Four causes lower PaO₂: hypoventilation, diffusion limitation, shunt and V̇/Q̇ mismatch; the first two are covered in their own chapters, the last two are the subject of this chapter. [[K1 s. 63]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Four causes, four lung units</h3></div>
    <div data-viz="f14_nedenler"></div>
    <p class="viz-cap" aria-live="polite">Each panel shows an alveolus and the capillary beneath it. The colour of the blood leaving the capillary shows how well it has been oxygenated. The curve in the diffusion panel shows that capillary PO₂ normally reaches PAO₂ in the first third of the capillary. [[K1 s. 63–65]]</p>
    <p class="viz-foot">Schematic; thicknesses and colour intensities are for qualitative comparison. Causes and conditions are from the book [[K1 s. 63–65]].</p>
  </div>
  <div class="blk-body">
    <p><b>Hypoventilation</b> (Chapter 18): V̇A and PaCO₂ are inversely proportional (Chapter 11), so PaCO₂ rises. According to the alveolar gas equation (AGE), PAO₂ falls, the O₂ gradient across the barrier narrows and PaO₂ falls. [[K1 s. 63]]</p>
    <p><b>Diffusion limitation</b> (Chapter 10) is a rare cause, because equilibrium is reached before the red cell has travelled a third of the way along the capillary. Hypoxaemia appears only when the barrier is thickened (pulmonary fibrosis, severe pulmonary oedema), when inspired O₂ tension is low (high altitude; altitude can also cause pulmonary oedema, Chapter 87), or during exercise when either abnormality is mild. [[K1 s. 63–64]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d14-sant">
  <h2>Shunt: physiological and pathological</h2>
  <p class="intro"><b>Shunt</b> is the passage of blood from the right to the left side of the heart without taking part in gas exchange: deoxygenated venous blood mixes with arterial blood and lowers PaO₂. [[K1 s. 64]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Shunt map: where does blood bypass gas exchange?</h3></div>
    <div data-viz="f14_harita"></div>
    <p class="viz-cap" aria-live="polite">Tap a shunt site. 1–3 are the physiological shunts present in every healthy person; 4–7 are pathological shunts and are classified by site. In VSD and PDA, change the pressure and reverse the direction of flow. [[K1 s. 64]]</p>
    <p class="viz-foot">Schematic; the sizes of chambers and vessels and the amounts of flow are not to scale. Shunt sites, flow directions and examples are from the book [[K1 s. 64]].</p>
  </div>
  <div class="blk-body">
    <p><b>Physiological shunt</b> is normally 2–5% of cardiac output; about half is anatomical and half functional. The anatomical shunt has two sources: most of the venous blood from the large airways drains from the bronchial circulation directly into the pulmonary veins; a small proportion of coronary venous blood drains through the Thebesian veins into the four chambers of the heart, and only the part draining into the left atrium and left ventricle (LV) contributes to the shunt. Functional shunt is blood that passes through poorly ventilated alveoli at the lung bases and is not fully oxygenated (local V̇/Q̇ mismatch, Chapter 15). [[K1 s. 64]]</p>
    <p>Physiological shunt is the blood-side counterpart of physiological dead space: anatomical shunt corresponds to anatomical dead space and functional shunt to alveolar dead space. <b>Pathological shunt</b> is classified by site; in intracardiac and great-vessel connections the direction is determined by the pressure difference between the two sides. [[K1 s. 64]]</p>
  </div>
  <div class="tbl-wrap" style="margin-bottom:14px">
    <table class="tbl">
      <thead><tr><th>Site</th><th>Example</th><th>Direction of flow</th></tr></thead>
      <tbody>
        <tr><th>Intracardiac</th><td>Ventricular septal defect (VSD)</td><td>Normally left to right (LV pressure exceeds right ventricular pressure). If right ventricular pressure rises (Eisenmenger syndrome; right ventricular outflow tract obstruction in tetralogy of Fallot), right to left: pathological shunt [[K1 s. 64]]</td></tr>
        <tr><th>Great vessel</th><td>Pulmonary arteriovenous malformation (AVM): pulmonary artery → pulmonary vein</td><td>Always right to left (pulmonary arterial pressure exceeds pulmonary venous pressure). Congenital or acquired; multiple AVMs in cirrhosis cause hepatopulmonary syndrome [[K1 s. 64]]</td></tr>
        <tr><th>Great vessel</th><td>Patent ductus arteriosus (PDA): pulmonary artery ↔ aorta</td><td>Usually left to right (aortic pressure higher). In pulmonary arterial hypertension, e.g. in the newborn with hypoxic pulmonary vasoconstriction, it can reverse to right to left [[K1 s. 64]]</td></tr>
        <tr><th>Great vessel · iatrogenic</th><td>Blalock–Taussig shunt (palliation of Fallot)</td><td>Depends on the pressure difference, as in VSD [[K1 s. 64]]</td></tr>
        <tr><th>Intrapulmonary · by far the most common</th><td>Alveolus that is perfused but cannot take part in gas exchange</td><td>Alveolus fluid-filled (pulmonary oedema, pneumonia) or proximal airway blocked (bronchial obstruction, one-lung ventilation) [[K1 s. 64]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain"><b>Atlas note.</b> The venous blood of the large bronchi near the hilum actually returns to the azygos system, that is, to the right heart; the blood that contributes to shunt is that of the intrapulmonary airways draining into the pulmonary veins. The basic lesion of hepatopulmonary syndrome is also widespread intrapulmonary vascular dilatation rather than discrete AVMs; in a Blalock–Taussig shunt the blood flows from the subclavian artery to the pulmonary artery, from left to right.</div>
</section>

<section class="wrap blk ders-sec" id="d14-vq">
  <h2>Shunt or ventilation–perfusion mismatch?</h2>
  <p class="intro">What distinguishes shunt from ventilation–perfusion (V̇/Q̇) mismatch is the response to additional oxygen. [[K1 s. 65]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Oxygen test: does oxygenation of the blood leaving the unit improve?</h3></div>
    <div data-viz="f14_vq"></div>
    <p class="viz-cap" aria-live="polite">Select a lung unit, then increase FiO₂. In a unit with V̇/Q̇ &lt; 1, alveolar O₂ rises and the blood leaving the unit is better oxygenated; in shunt (V̇/Q̇ = 0), no gas enters the alveolus, so oxygenation of the blood leaving the unit is unchanged. [[K1 s. 65]]</p>
    <p class="viz-foot">Schematic: a single lung unit; colour intensities and arrow thicknesses are for qualitative comparison. Response patterns are from the book [[K1 s. 65]].</p>
  </div>
  <div class="blk-body">
    <p>Ideally, the ventilation of a region (V̇, L/min) is approximately equal to its perfusion (Q̇, L/min) and V̇/Q̇ = 1. In a region with <b>V̇/Q̇ &gt; 1</b>, gas exchange occurs and PaO₂ is normal; but part of the excess ventilation is wasted: alveolar dead space and the work of breathing increase. In a region with <b>V̇/Q̇ &lt; 1</b>, part of the blood passes through unventilated alveoli; venous blood mixes into the arterial circulation (<b>venous admixture</b>), PaO₂ falls and the arterial blood is desaturated. [[K1 s. 65]]</p>
  </div>
  <div class="tbl-wrap" style="margin-bottom:14px">
    <table class="tbl">
      <thead><tr><th>Cause</th><th>Response to O₂</th><th>Why?</th></tr></thead>
      <tbody>
        <tr><th>Pathological shunt</th><td>Poor</td><td>By definition, shunted blood bypasses the aerated alveoli. The small rise in PaO₂ comes from the small amount of extra O₂ dissolved in the blood. [[K1 s. 65]]</td></tr>
        <tr><th>Mild mismatch</th><td>Present</td><td>When FiO₂ rises, PAO₂ rises according to the AGE; there is more O₂ available for diffusion in the poorly ventilated alveolus and PaO₂ increases. [[K1 s. 65]]</td></tr>
        <tr><th>Severe mismatch <span class="num">(V̇/Q̇ → 0)</span></th><td>Poor</td><td>Behaves like a right-to-left shunt. The difference is largely academic: clinically, neither responds to O₂ therapy. [[K1 s. 65]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d14-co2">
  <h2>Why does PaCO₂ not rise in shunt?</h2>
  <p class="intro">Shunt lowers PaO₂ but PaCO₂ usually stays normal; the price is increased alveolar ventilation (V̇A). [[K1 s. 65]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The respiratory centre compensates for the CO₂ of the shunt</h3></div>
    <div data-viz="f14_co2"></div>
    <p class="viz-cap" aria-live="polite">(1) Shunted blood mixes into arterial blood without releasing its CO₂ and (2) tends to raise PaCO₂. (3) The respiratory centre increases V̇A; (4) more CO₂ is eliminated from the ventilated alveoli and PaCO₂ stays normal. [[K1 s. 65]]</p>
    <p class="viz-foot">Schematic; flow and ventilation amounts are not to scale. The mechanism is from the book [[K1 s. 65]].</p>
  </div>
  <div class="blk-body">
    <p>PaCO₂ depends on two rates: CO₂ production, determined by the metabolic rate, and CO₂ elimination, which depends on V̇A. In shunt, CO₂ cannot diffuse out of the shunted blood, but the respiratory centre responds to any rise in PaCO₂ by increasing V̇A (Chapter 22). [[K1 s. 65]]</p>
  </div>
  <div class="note plain"><b>Atlas note.</b> The same compensation does not work for O₂: because the CO₂ dissociation curve is almost linear over the physiological range, excess ventilation lowers the PCO₂ of blood leaving ventilated alveoli and balances the excess from the shunt. The top of the oxyhaemoglobin curve, however, is flat; blood leaving the ventilated alveoli is already almost fully saturated and excess ventilation adds very little O₂ to it.</div>
</section>

<section class="wrap blk ders-sec" id="d14-denklem">
  <h2>The shunt equation</h2>
  <p class="intro">The shunt equation calculates the proportion of cardiac output shunted from the venous to the arterial system (<b>shunt fraction</b>) from the O₂ contents of end-capillary, arterial and mixed venous blood. [[K1 s. 65]]</p>
  <div class="card" style="margin-bottom:14px;text-align:center"><span class="tag gold">Key equation</span><p style="margin-top:10px;font-size:21px"><b>Q̇S / Q̇T = (CcO₂ − CaO₂) / (CcO₂ − CvO₂)</b></p><p class="small muted" style="margin-top:6px">Q̇S is the flow through the shunt, Q̇T the total flow, i.e. cardiac output (L/min); CcO₂, CaO₂ and CvO₂ are the O₂ content of end-capillary, arterial and mixed venous blood (mL O₂/100 mL blood). [[K1 s. 65]]</p></div>
  <div class="viz">
    <div class="viz-head"><h3>The shunt equation: derive it and calculate</h3></div>
    <div data-viz="f14_denklem"></div>
    <p class="viz-cap" aria-live="polite">In Derivation mode, build the equation step by step on the two-channel diagram: first the flows, then the O₂ carried by each channel, then the mass balance. In Calculation mode, start with the book's example and change the inputs. [[K1 s. 65–67]]</p>
    <p class="viz-foot">Equations, assumptions and example values are from the book [[K1 s. 65–66]]. PAO₂ is calculated from the alveolar gas equation with PB 101 kPa, water vapour pressure 6.3 kPa and R 0.8 [[K1 s. 66]].</p>
  </div>
  <div class="blk-body">
    <p>The <b>derivation</b> rests on O₂ balance: an amount Q̇S of Q̇T passes through unventilated alveoli with CvO₂, and Q̇T − Q̇S passes through ventilated alveoli with CcO₂, and the O₂ in the pulmonary vein is the sum of the two: Q̇T × CaO₂ = (Q̇T − Q̇S) × CcO₂ + Q̇S × CvO₂. Expanding the bracket and collecting the Q̇S terms on one side gives Q̇S (CcO₂ − CvO₂) = Q̇T (CcO₂ − CaO₂); both sides are divided by Q̇T (CcO₂ − CvO₂). [[K1 s. 66–67]]</p>
  </div>
  <div class="tbl-wrap" style="margin-bottom:14px">
    <table class="tbl">
      <thead><tr><th>Content</th><th>Calculation</th><th>From where?</th></tr></thead>
      <tbody>
        <tr><th>CaO₂</th><td>[Hb] × 1.34 × SaO₂ + PaO₂ × 0.023</td><td>Peripheral arterial blood gas (O₂ content equation, Chapter 8) [[K1 s. 65]]</td></tr>
        <tr><th>CvO₂</th><td>[Hb] × 1.34 × SvO₂ + PvO₂ × 0.023</td><td>A central venous catheter provides a venous sample. A true mixed venous sample requires a pulmonary artery catheter. SvO₂ and PvO₂ denote venous O₂ saturation and tension, respectively [[K1 s. 65–66]]</td></tr>
        <tr><th>CcO₂</th><td>[Hb] × 1.34 × 100% + PAO₂ × 0.023</td><td>Cannot be measured: because the blood has just left the alveolus, saturation is assumed to be 100% and PO₂ = PAO₂; PAO₂ is calculated from the AGE with PaCO₂ (Chapter 18) [[K1 s. 66]]</td></tr>
      </tbody>
    </table>
  </div>
  <p style="max-width:80ch;margin-bottom:10px">In this way the shunt fraction is calculated from the arterial and central venous blood gases and the Hb concentration. <b>The book's example:</b> [Hb] 15 g/dL; PaO₂ 13.0 kPa, SaO₂ 99%; PvO₂ 5.3 kPa, venous saturation 75%; PaCO₂ 5.3 kPa; PB 101 kPa, saturated vapour pressure of water 6.3 kPa, respiratory quotient R 0.8; room air (FiO₂ 0.21). [[K1 s. 66]]</p>
  <div class="tbl-wrap" style="margin-bottom:14px">
    <table class="tbl">
      <thead><tr><th>Step</th><th>Calculation and result</th></tr></thead>
      <tbody>
        <tr><th>CaO₂</th><td>15 × 1.34 × 0.99 + 13.0 × 0.023 = <b>20.2 mL/100 mL</b></td></tr>
        <tr><th>CvO₂</th><td>15 × 1.34 × 0.75 + 5.3 × 0.023 = <b>15.2 mL/100 mL</b></td></tr>
        <tr><th>PAO₂ (AGE)</th><td>0.21 × (101 − 6.3) − 5.3 / 0.8 = <b>13.3 kPa</b></td></tr>
        <tr><th>CcO₂</th><td>15 × 1.34 × 1.00 + 13.3 × 0.023 = <b>20.4 mL/100 mL</b></td></tr>
        <tr><th>Shunt fraction</th><td>(20.4 − 20.2) / (20.4 − 15.2) × 100 = <b>≈ 4%</b>: quite typical for a healthy lung [[K1 s. 66]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d14-fio2">
  <h2>As the shunt grows, oxygen loses its effect</h2>
  <p class="intro">As the shunt fraction increases, the power of a rise in FiO₂ to raise PaO₂ progressively diminishes. [[K1 s. 67]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Iso-shunt lines: how much does a rise in FiO₂ raise PaO₂?</h3></div>
    <div data-viz="f14_izosant"></div>
    <p class="viz-cap" aria-live="polite">Change the shunt fraction and FiO₂. With no shunt, PaO₂ rises together with PAO₂; as the shunt grows the lines flatten and with a high shunt even 100% O₂ raises PaO₂ very little. [[K1 s. 67]]</p>
    <p class="viz-foot">Model: PAO₂ = FiO₂ × (101 − 6.3) − 5.3 / 0.8; [Hb] 15 g/dL; end-capillary PO₂ = PAO₂; arterial–mixed venous O₂ content difference fixed at 5.0 mL/100 mL (20.2 − 15.2 in the book's example) [[K1 s. 66]]. Saturation is approximated with the Hill equation (n = 2.7; P50 3.5 kPa) [[K1 s. 32]]. Only true shunt is modelled; the values are schematic and reproduce the pattern in the book's Figure 14.2 [[K1 s. 67]].</p>
  </div>
  <div class="blk-body">
    <p>When FiO₂ rises, PAO₂ rises according to the AGE, the O₂ gradient across the alveolar–capillary barrier increases and faster diffusion raises PaO₂. Blood that bypasses the ventilated alveoli, however, never meets the added O₂; as the shunt grows, the share of this blood increases (the book's Figure 14.2). [[K1 s. 67]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d14-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is mostly tested through definitions, classifications and directions: the four types of hypoxia and their examples, the four causes of hypoxaemia, the components of physiological shunt and its 2–5% share, the direction of flow in VSD, PDA and pulmonary AVM, the most common cause of pathological shunt, the response of shunt and V̇/Q̇ mismatch to oxygen, PaCO₂ in shunt and the variables of the shunt equation. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz14-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz14-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz14-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d14-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is a shunt? Classify shunts, derive the shunt equation and explain the effect of giving oxygen on PaO₂ in a patient with a shunt."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Start with the framework.</b> The difference between hypoxia (tissues cannot carry out aerobic metabolism) and hypoxaemia (low PaO₂); the four types of hypoxia: hypoxaemic, anaemic, stagnant, cytotoxic. Shunt is one of the four causes of hypoxaemia (hypoventilation, diffusion limitation, shunt, V̇/Q̇ mismatch). [[K1 s. 63]]</li>
    <li><b>Definition.</b> Passage of blood from the right to the left side of the heart without taking part in gas exchange; deoxygenated blood mixes with arterial blood and lowers PaO₂. [[K1 s. 64]]</li>
    <li><b>Physiological shunt.</b> Anatomical (bronchial circulation; Thebesian veins opening into the left atrium and ventricle) and functional (poorly ventilated alveoli at the lung bases); total 2–5%, roughly half and half. The analogy with physiological dead space. [[K1 s. 64]]</li>
    <li><b>Pathological shunt, by site.</b> Intracardiac (VSD; right to left in Eisenmenger and Fallot), great vessels (pulmonary AVM always right to left, hepatopulmonary syndrome in cirrhosis; PDA normally left to right, can reverse in pulmonary hypertension; Blalock–Taussig), intrapulmonary (most common: pulmonary oedema, pneumonia, bronchial obstruction, one-lung ventilation). [[K1 s. 64]]</li>
    <li><b>Draw and derive the shunt equation.</b> Two-channel diagram: Q̇T − Q̇S through the ventilated alveoli (CcO₂), Q̇S through the shunt (CvO₂). Q̇T × CaO₂ = (Q̇T − Q̇S) × CcO₂ + Q̇S × CvO₂ → Q̇S/Q̇T = (CcO₂ − CaO₂)/(CcO₂ − CvO₂). For CcO₂, 100% saturation and PAO₂ (AGE); for CvO₂, ideally a pulmonary artery sample. ≈ 4% in a healthy lung. [[K1 s. 65–67]]</li>
    <li><b>Response to oxygen.</b> A rise in FiO₂ raises PAO₂ but shunted blood never meets this O₂; as the shunt grows, the effect of FiO₂ diminishes (iso-shunt lines). Mild V̇/Q̇ mismatch, by contrast, responds to O₂; as V̇/Q̇ approaches zero it behaves like a shunt. [[K1 s. 65, 67]]</li>
    <li><b>Finish with PaCO₂.</b> In shunt PaCO₂ is usually normal, because the respiratory centre increases V̇A. [[K1 s. 65]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Two drawings work well here: first a two-channel shunt diagram that leaves the pulmonary artery and rejoins in the pulmonary vein (write the flows and O₂ contents above each channel), then a few iso-shunt lines on FiO₂–PaO₂ axes (lines that flatten as the shunt grows, with room air marked).</div>
    <div class="note plain"><b>Likely follow-up questions.</b> Why does PaCO₂ not rise in shunt? Which part of Thebesian venous drainage contributes to the shunt? When does flow through a VSD become right-to-left? What is hepatopulmonary syndrome? Why can end-capillary O₂ content not be measured, and how is it estimated? Where should mixed venous blood be taken from? How is severe V̇/Q̇ mismatch distinguished from shunt? All the answers are in the sections above. [[K1 s. 63–67]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d14-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Hypoxia: the tissues cannot carry out aerobic metabolism; hypoxaemia: PaO₂ is low. Four conditions (PaO₂, carrying capacity, cardiac output and flow, mitochondria) correspond to four types: hypoxaemic, anaemic (severe anaemia, CO), stagnant (cardiogenic shock, arterial embolism), cytotoxic (severe sepsis, cyanide). [[K1 s. 63]]</li>
    <li>Four causes of hypoxaemia: hypoventilation (PaCO₂ rises, PAO₂ falls), diffusion limitation (rare; equilibrium is reached in the first third of the capillary; thick barrier, altitude, exercise), shunt, V̇/Q̇ mismatch. [[K1 s. 63–64]]</li>
    <li>Shunt: passage of blood from right to left without taking part in gas exchange. Physiological shunt is 2–5%: about half anatomical (bronchial circulation, Thebesian veins opening into the left chambers) and half functional (poorly ventilated alveoli at the lung bases); it is the counterpart of physiological dead space. [[K1 s. 64]]</li>
    <li>Pathological shunt: intracardiac (VSD, right to left when right-sided pressure rises), great vessel (pulmonary AVM always right to left; PDA normally left to right, can reverse in pulmonary hypertension) and, most commonly, intrapulmonary (oedema, pneumonia, bronchial obstruction, one-lung ventilation). [[K1 s. 64]]</li>
    <li>V̇/Q̇ &gt; 1 increases alveolar dead space and the work of breathing; V̇/Q̇ &lt; 1 causes venous admixture and lowers PaO₂. Mild V̇/Q̇ mismatch responds to O₂; shunt and mismatch with V̇/Q̇ approaching zero respond poorly. [[K1 s. 65]]</li>
    <li>In shunt PaCO₂ is usually normal, because the respiratory centre increases V̇A. [[K1 s. 65]]</li>
    <li>Q̇S/Q̇T = (CcO₂ − CaO₂)/(CcO₂ − CvO₂); for CcO₂, saturation is assumed to be 100% and PO₂ = PAO₂ (AGE); in the book's example, with 20.2, 15.2 and 20.4 mL/100 mL, ≈ 4%. [[K1 s. 65–67]]</li>
    <li>As the shunt fraction increases, the effect of a rise in FiO₂ on PaO₂ diminishes; with a high shunt even 100% O₂ raises PaO₂ very little. [[K1 s. 67]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="14"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/13">← Chapter 13 · Spirometry</a>
    <a href="#/dersler/fizyoloji/15">Next: Chapter 15 · Ventilation–perfusion relationships →</a>
  </nav>
</section>`,
};
