/* Fizyoloji Bölüm 51 · İstirahat membran potansiyeli (K1 İngilizce baskı s. 221–224).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz51-1'] = {
  no: 1, kok: 'For the resting membrane potential (RMP) and ion distribution:', kagit: 'Paper A · physiology, Chapter 51', kaynak: '[[K1 s. 221–222]]',
  onermeler: [
    { t: 'The membrane potential is the electrical potential outside the cell relative to that inside.', d: false, n: 'False. It is the reverse: the voltage of the inside of the cell relative to the outside. [[K1 s. 221]]' },
    { t: 'The RMP of a skeletal muscle cell is more negative than that of a nerve cell.', d: true, n: 'True. About −70 mV in nerve, about −90 mV in skeletal muscle, and about −30 mV in non-excitable cells. [[K1 s. 221]]' },
    { t: 'K⁺ ions leave the cell by passing directly through the phospholipid bilayer.', d: false, n: 'False. Being polar, they cannot cross the bilayer; they leave through open K⁺ leak channels (two-pore-domain K⁺ channels). [[K1 s. 221]]' },
    { t: 'The Na⁺ permeability of the resting membrane is about one hundredth of its K⁺ permeability.', d: true, n: 'True. Because K⁺ leak channels are not fully specific for K⁺, a small amount of Na⁺ passes; the membrane is about 100 times more permeable to K⁺ than to Na⁺. [[K1 s. 221]]' },
    { t: 'In muscle cells, Cl⁻ movement is the main determinant of the RMP.', d: false, n: 'False. Cl⁻ channels in muscle are open, but Cl⁻ distributes passively according to its electrochemical gradient: the RMP drives Cl⁻, not the reverse. Cl⁻ acts only like a "ballast" that makes changes in the RMP harder. [[K1 s. 221–222]]' },
  ],
};
VERI.sorular['fiz51-2'] = {
  no: 2, kok: 'For the Nernst and Goldman–Hodgkin–Katz (GHK) equations:', kagit: 'Paper A · physiology, Chapter 51', kaynak: '[[K1 s. 222–223]]',
  onermeler: [
    { t: 'The Nernst equation uses the valency of an ion, its concentrations on the two sides of the membrane, and temperature.', d: true, n: 'True. E<sub>X</sub> = (RT/zF) · ln([X]o/[X]i). [[K1 s. 222]]' },
    { t: 'At 37 °C, with ICF K⁺ 150 and ECF K⁺ 5 mmol/L, E<sub>K</sub> is about +90 mV.', d: false, n: 'False. Because ln(5/150) is negative, E<sub>K</sub> ≈ −90 mV. [[K1 s. 222]]' },
    { t: 'In the GHK equation, the intracellular and extracellular concentrations of Cl⁻ appear in the opposite order to those of K⁺ and Na⁺ because Cl⁻ has a negative valency.', d: true, n: 'True. [Cl⁻]i appears in the numerator and [Cl⁻]o in the denominator. [[K1 s. 223]]' },
    { t: 'The GHK equation contains a valency term because Ca²⁺ is also taken into account.', d: false, n: 'False. Only monovalent ions (K⁺, Na⁺, Cl⁻) are included, so there is no valency term. [[K1 s. 223]]' },
    { t: 'If P<sub>Na</sub> and P<sub>Cl</sub> are set to zero, the GHK equation reduces to the Nernst equation for K⁺.', d: true, n: 'True. The membrane becomes permeable to K⁺ only. [[K1 s. 223]]' },
  ],
};
VERI.sorular['fiz51-3'] = {
  no: 3, kok: 'For the Na⁺/K⁺-ATPase and the effect of electrolyte disturbances on the RMP:', kagit: 'Paper A · physiology, Chapter 51', kaynak: '[[K1 s. 223–224]]',
  onermeler: [
    { t: 'In each cycle the Na⁺/K⁺-ATPase takes three K⁺ into the cell and pumps two Na⁺ out.', d: false, n: 'False. Three Na⁺ out, two K⁺ in; in each cycle the cell loses one positive charge. [[K1 s. 223]]' },
    { t: 'The electrogenic effect of the pump makes the inside of the cell about 3–6 mV more negative.', d: true, n: 'True. The size of the effect depends on the total resistance of the membrane. [[K1 s. 223]]' },
    { t: 'Hypokalaemia hyperpolarises the membrane and causes weakness in skeletal muscle.', d: true, n: 'True. Generating and propagating an action potential becomes harder; in the heart, direct inhibition of K⁺ channels prolongs the QT interval. [[K1 s. 223]]' },
    { t: 'Hyponatraemia directly hyperpolarises the RMP because ECF Na⁺ falls.', d: false, n: 'False. At rest the membrane is relatively impermeable to Na⁺, so the direct effect is small; the cell swells, intracellular K⁺ is diluted, and the membrane depolarises towards threshold. [[K1 s. 224]]' },
    { t: 'Hypocalcaemia brings the threshold potential closer to the RMP, predisposing to tetany, paraesthesia and arrhythmia.', d: true, n: 'True. Ca²⁺ does not contribute directly to the RMP at rest; it stabilises the membrane through surface charge. [[K1 s. 224]]' },
  ],
};

const D51_NAV = [
  ['d51-olusum', 'How does the potential arise?'], ['d51-iyon', 'K⁺, Na⁺, Cl⁻'], ['d51-nernst', 'Nernst equation'], ['d51-ghk', 'RMP and GHK'],
  ['d51-pompa', 'Na⁺/K⁺-ATPase'], ['d51-kalyum', 'Potassium disorders'], ['d51-naca', 'Sodium and calcium'],
  ['d51-p1', 'Part I'], ['d51-p2', 'Part II'], ['d51-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/51'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Neurophysiology · Chapter 51', baslik: 'Resting membrane potential',
  lede: 'The inside of a resting cell is negative relative to the outside; this is created by ion concentration differences, the selective permeability of the membrane, and the Na⁺/K⁺-ATPase. Potassium is the main determinant, which is why electrolyte disturbances change excitability. [[K1 s. 221–224]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D51_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d51-olusum">
  <h2>How does the membrane potential arise?</h2>
  <p class="intro">The membrane potential is the voltage of the inside of the cell relative to the outside; it differs from zero when charged ions are not equally distributed on the two sides of the membrane. [[K1 s. 221]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Charge separation and the sign of the potential</h3></div>
    <div data-viz="f51_yuk"></div>
    <p class="viz-cap" aria-live="polite"><b>Equal distribution.</b> If positive and negative charges are exactly equal on the two sides of the membrane, the potential is 0 mV. Shift the cations or choose a cell type. [[K1 s. 221]]</p>
    <p class="viz-foot">Schematic: ion numbers are representative; RMP values are from the book [[K1 s. 221]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Three things determine the distribution: the different ionic composition of ICF and ECF, the selective permeability of the membrane to ions, and the large negatively charged proteins inside the cell. Proteins cannot cross the membrane; they retain cations and repel anions. If there is more positive charge outside, the potential is negative; if there is more inside, it is positive. [[K1 s. 221]]</p>
    <p>The RMP of a resting cell is negative and is more negative in excitable cells: −70 mV in nerve, −90 mV in skeletal muscle, and about −30 mV in non-excitable cells. In an excited cell the action potential is a transient swing from the RMP to a positive value (depolarisation) (Chapter 52). [[K1 s. 221]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-iyon">
  <h2>Three main ions: concentration difference and permeability</h2>
  <p class="intro">The RMP is determined mostly by the concentrations of K⁺, Na⁺ and Cl⁻ and by the permeability of the membrane to them; at rest the membrane is most permeable to K⁺. [[K1 s. 221]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which ion is where, and by which route does it cross?</h3></div>
    <div data-viz="f51_iyon"></div>
    <p class="viz-cap" aria-live="polite"><b>K⁺.</b> 150 inside, 5 mmol/L outside. Being polar, it cannot cross the bilayer; it leaves down its gradient through open leak channels. Choose an ion. [[K1 s. 221]]</p>
    <p class="viz-foot">Permeability bars are logarithmic and relative to K⁺; concentrations and ratios are from the book [[K1 s. 221]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>K⁺ leak channels are also called two-pore-domain K⁺ channels. Na⁺ is 140 mmol/L outside and 20 mmol/L inside; Na⁺ channels are closed at the RMP. Even so, the membrane is not completely closed to Na⁺: because the leak channels are not fully specific for K⁺, the Na⁺ permeability is about one hundredth of that of K⁺. [[K1 s. 221]]</p>
    <p>Cl⁻ permeability varies with the cell type. In the neurone it is about one-thousandth of that of K⁺ and is often ignored. Muscle has open Cl⁻ channels: Cl⁻ distributes passively according to its electrochemical gradient; at the RMP the negative interior pushes it out, and during depolarisation it moves in. So the RMP drives Cl⁻; Cl⁻ acts like a "ballast" that makes the RMP harder to change and stabilises the membrane. [[K1 s. 221–222]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-nernst">
  <h2>Nernst equation: the equilibrium potential of a single ion</h2>
  <p class="intro">An ion that can cross the membrane moves until its chemical and electrical gradients cancel each other, that is, until it reaches electrochemical equilibrium; the voltage at that point is the Nernst potential. [[K1 s. 222]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>K⁺ leaves, the inside becomes negative, the current stops</h3></div>
    <div data-viz="f51_nernst"></div>
    <p class="viz-cap" aria-live="polite"><b>Start.</b> Only K⁺ channels are open; there is 150 mmol/L K⁺ inside and 5 mmol/L outside. Press play or change ECF K⁺. [[K1 s. 222]]</p>
    <p class="viz-foot">Model: 37 °C (310 K), RT/F ≈ 26.7 mV; calculated values are obtained from the equation. The book gives E<sub>K</sub> ≈ −90, E<sub>Na</sub> ≈ +50, E<sub>Cl</sub> ≈ −70 mV [[K1 s. 222]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <div class="card f51-denk" style="text-align:center;font-size:18px;margin:4px 0 12px"><span class="tag basic">Key equation · Nernst</span><p style="margin-top:8px">E<sub>X</sub> = (RT / zF) · ln ([X]<sub>o</sub> / [X]<sub>i</sub>)</p></div>
    <p>E<sub>X</sub> is the Nernst potential in mV; R is the universal gas constant (8.314 J K⁻¹ mol⁻¹), T is absolute temperature (K), F is the Faraday constant (the charge of one mole of electrons, 96 500 C/mol), z is the valency, and [X]<sub>o</sub> and [X]<sub>i</sub> are the extracellular and intracellular concentrations (mmol/L). At 37 °C, ln(5/150) gives E<sub>K</sub> ≈ −90 mV for K⁺; +50 mV is found for Na⁺ and −70 mV for Cl⁻. [[K1 s. 222]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-ghk">
  <h2>Why is the RMP close to E<sub>K</sub>? The Goldman–Hodgkin–Katz equation</h2>
  <p class="intro">The membrane potential is pulled towards the Nernst potential of the ion to which the membrane is most permeable; at rest this is K⁺. [[K1 s. 222]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Change the permeabilities: where does E<sub>m</sub> go?</h3></div>
    <div data-viz="f51_ghk"></div>
    <p class="viz-cap" aria-live="polite"><b>Resting neurone.</b> P<sub>K</sub> high, P<sub>Na</sub> and P<sub>Cl</sub> low: E<sub>m</sub> is close to E<sub>K</sub>. Choose a preset or move the permeability sliders. [[K1 s. 222–223]]</p>
    <p class="viz-foot">Model: 37 °C, K⁺ and Na⁺ concentrations from the book; Cl⁻ concentrations are not in the book, so representative values that give E<sub>Cl</sub> = −70 mV (outside 110, inside 8 mmol/L) were used. With the book's ratios (P<sub>Na</sub>/P<sub>K</sub> 0.01, P<sub>Cl</sub>/P<sub>K</sub> 0.001) the model gives ≈ −84 mV; the measured neuronal RMP is −70 mV [[K1 s. 221–223]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>As K⁺ leaves down its gradient, the inside becomes negative, and the resulting opposing electrical gradient limits further efflux; the potential approaches E<sub>K</sub>. Because the Na⁺ permeability is very low, the contribution of the Na⁺ distribution is small. This is why the measured neuronal RMP (−70 mV) is close to E<sub>K</sub>. [[K1 s. 222]]</p>
    <p>The Nernst equation assumes that the membrane is permeable only to that ion. Because the membrane has different permeabilities to different ions, the GHK equation, which takes all permeabilities and concentrations into account, gives the RMP more accurately: [[K1 s. 222]]</p>
    <div class="card f51-denk" style="text-align:center;font-size:16px;margin:4px 0 12px;overflow-wrap:anywhere"><span class="tag basic">Key equation · Goldman–Hodgkin–Katz</span><p style="margin-top:8px">E<sub>m</sub> = (RT / F) · ln [(P<sub>K</sub>[K⁺]<sub>o</sub> + P<sub>Na</sub>[Na⁺]<sub>o</sub> + P<sub>Cl</sub>[Cl⁻]<sub>i</sub>) / (P<sub>K</sub>[K⁺]<sub>i</sub> + P<sub>Na</sub>[Na⁺]<sub>i</sub> + P<sub>Cl</sub>[Cl⁻]<sub>o</sub>)]</p></div>
    <p>P<sub>X</sub> is the permeability of the membrane to ion X. If P<sub>Na</sub> = P<sub>Cl</sub> = 0, the equation reduces to the Nernst equation for K⁺. Because only monovalent ions are included, there is no valency term; the intracellular and extracellular concentrations of Cl⁻ appear in the opposite order to those of K⁺ and Na⁺ because Cl⁻ has a negative valency. [[K1 s. 222–223]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-pompa">
  <h2>How does the Na⁺/K⁺-ATPase contribute to the RMP?</h2>
  <p class="intro">In each cycle the pump moves three Na⁺ out and two K⁺ in; it maintains the concentration gradients primarily responsible for the RMP and also makes the cell interior slightly more negative. [[K1 s. 223]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The pump cycle and its three consequences</h3></div>
    <div data-viz="f51_pompa"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Three Na⁺ ions bind.</b> They bind to the intracellular face of the pump. Advance through the cycle one step at a time. [[K1 s. 223]]</p>
    <p class="viz-foot">Schematic cycle; the shape of the pump and the division into steps are representative. The 3:2 ratio and −3 to −6 mV are from the book [[K1 s. 223]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Concentration gradients:</b> high Na⁺ outside and high K⁺ inside are maintained by the pump and ultimately create the RMP. <b>Osmotic balance:</b> the osmotic effect of the impermeant extracellular Na⁺ balances that of the high intracellular concentration of negatively charged protein. <b>Electrogenic effect:</b> each cycle removes a net positive charge from the cell and hyperpolarises the inside by about 3–6 mV, depending on the total resistance of the membrane. [[K1 s. 223]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-kalyum">
  <h2>Clinical importance: potassium disorders</h2>
  <p class="intro">Because the RMP depends on ion concentrations, changes in ECF ions shift the RMP; the strongest effect comes from K⁺. [[K1 s. 223]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>RMP, threshold and ECG when ECF K⁺ changes</h3></div>
    <div data-viz="f51_kalyum"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> There is a safe margin between the RMP and the threshold potential. Adjust the ECF K⁺ concentration using the slider. [[K1 s. 223]]</p>
    <p class="viz-foot">Model: E<sub>K</sub> is calculated with the Nernst equation (37 °C, ICF K⁺ 150 mmol/L); the RMP, threshold and ECG shapes are schematic (inspired by Figure 51.1) [[K1 s. 223]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Hyperkalaemia</b> depolarises the RMP: according to the book, when ECF K⁺ rises from 4.0 to 7.5 mmol/L, E<sub>K</sub> goes from −90 to −80 mV. The RMP approaches the threshold potential (the voltage at which an action potential is triggered), and spontaneous action potentials are transiently facilitated. ECF K⁺ also changes the kinetics of other channels, especially in the heart during the repolarisation phase: tall, peaked T waves; dangerous arrhythmias such as ventricular fibrillation may develop. [[K1 s. 223]]</p>
    <p><b>Hypokalaemia</b> hyperpolarises the membrane: generating and propagating an action potential becomes harder, and skeletal muscle becomes weak. By directly inhibiting K⁺ channels in the heart, it prolongs the QT interval in a proarrhythmic manner. [[K1 s. 223]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> With the book's own equation (37 °C, ICF K⁺ 150 mmol/L), E<sub>K</sub> ≈ −97 mV at ECF K⁺ 4.0 mmol/L; −90 mV is the value at 5 mmol/L. The −80 mV at 7.5 mmol/L is correct, so the shift is about 17 mV.</div>
</section>

<section class="wrap blk ders-sec" id="d51-naca">
  <h2>Clinical importance: sodium and calcium</h2>
  <p class="intro">Because Na⁺ and Ca²⁺ barely cross the membrane at rest, they do not contribute directly to the RMP; their effects are indirect: Na⁺ through cell water, Ca²⁺ through surface charge. [[K1 s. 224]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Hyponatraemia and hypocalcaemia: two indirect routes</h3></div>
    <div data-viz="f51_naca"></div>
    <p class="viz-cap" aria-live="polite"><b>Hyponatraemia · 1.</b> ECF osmolarity falls, water enters the cell and the cell swells. Step through it or switch to hypocalcaemia. [[K1 s. 224]]</p>
    <p class="viz-foot">Schematic; cell volume and voltage shifts are representative [[K1 s. 223–224]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Hyponatraemia</b> changes the distribution of water in the body (Chapter 69). Low ECF osmolarity swells cells; in severe hyponatraemia there is cerebral oedema. Water entering the cell dilutes the K⁺ inside, the membrane depolarises towards threshold, and spontaneous action potentials are facilitated. This partly explains the association of cerebral oedema due to hyponatraemia with seizures. [[K1 s. 224]]</p>
    <p><b>Ca²⁺</b> stabilises the membrane according to the "surface charge hypothesis": it binds to glycoproteins on the outer surface of the membrane, increases the positive charge adjacent to the membrane, and hyperpolarises the membrane relative to the overall RMP. <b>In hypocalcaemia</b> the threshold potential approaches the RMP and excitability increases: tetany, paraesthesia and arrhythmia. In hyperkalaemia, Ca²⁺ is given for cardioprotection and buys time to correct the underlying cause. [[K1 s. 224]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions: the definition of the RMP and its values in different cell types, K⁺, Na⁺ and Cl⁻ concentrations and permeability ratios, the terms of the Nernst and GHK equations, E<sub>K</sub>, E<sub>Na</sub>, E<sub>Cl</sub>, the 3:2 ratio of the Na⁺/K⁺-ATPase and its three consequences, and the effect of K⁺, Na⁺ and Ca²⁺ disorders on the RMP and threshold. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz51-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz51-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz51-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d51-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is the resting membrane potential and how does it arise? What happens to the RMP in a patient with a serum potassium of 7.5 mmol/L, and why would you give calcium?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> The voltage of the inside of the cell relative to the outside; it arises from unequal charge distribution. Nerve −70, skeletal muscle −90, non-excitable cell ≈ −30 mV. [[K1 s. 221]]</li>
    <li><b>Three factors.</b> ICF/ECF compositional difference, selective permeability, impermeant negative proteins inside the cell. K⁺ 150 inside/5 outside, Na⁺ 20/140 mmol/L; P<sub>Na</sub> ≈ P<sub>K</sub>/100, in the neurone P<sub>Cl</sub> ≈ P<sub>K</sub>/1000; in muscle Cl⁻ is passive, a ballast. [[K1 s. 221–222]]</li>
    <li><b>Nernst.</b> E<sub>X</sub> = (RT/zF) ln([X]o/[X]i); E<sub>K</sub> ≈ −90, E<sub>Na</sub> ≈ +50, E<sub>Cl</sub> ≈ −70 mV. K⁺ efflux is limited by the opposing electrical gradient; the RMP is close to E<sub>K</sub>. [[K1 s. 222]]</li>
    <li><b>GHK.</b> All permeabilities and concentrations; no valency term, Cl⁻ inverted; if P<sub>Na</sub> = P<sub>Cl</sub> = 0 it reduces to Nernst. [[K1 s. 222–223]]</li>
    <li><b>Na⁺/K⁺-ATPase.</b> 3 Na⁺ out, 2 K⁺ in: maintains the gradients, osmotic balance, electrogenic −3 to −6 mV. [[K1 s. 223]]</li>
    <li><b>Hyperkalaemia.</b> E<sub>K</sub> shifts to −80 mV, the RMP approaches threshold; peaked T, risk of VF. Hypokalaemia is the reverse: hyperpolarisation, weakness, long QT. [[K1 s. 223]]</li>
    <li><b>Ca²⁺.</b> Stabilises the membrane through surface charge; in hypocalcaemia the threshold approaches the RMP (tetany, paraesthesia, arrhythmia); in hyperkalaemia it gives cardioprotection and buys time. Hyponatraemia: cell swelling, K⁺ dilution, seizures. [[K1 s. 224]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a membrane: K⁺ 150, Na⁺ 20, protein⁻ inside; K⁺ 5, Na⁺ 140 mmol/L outside. Show an open K⁺ leak channel, a closed Na⁺ channel and a 3 Na⁺/2 K⁺ pump. Next to it add a vertical voltage axis from −100 to +60 mV and mark E<sub>K</sub> −90, RMP −70, E<sub>Cl</sub> −70, E<sub>Na</sub> +50 mV. [[K1 s. 221–223]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is the RMP not equal to E<sub>K</sub>? Why is there no valency term in the GHK equation? What happens to the RMP if the pump stops? Why does hypokalaemia cause weakness? Why does hyponatraemia cause seizures? Why is Cl⁻ a "ballast"? All the answers are in the sections above. [[K1 s. 221–224]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d51-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The RMP is the voltage of the inside of the cell relative to the outside: nerve −70, skeletal muscle −90, non-excitable cell ≈ −30 mV. [[K1 s. 221]]</li>
    <li>At rest the membrane is most permeable to K⁺ (leak channels); P<sub>Na</sub> ≈ P<sub>K</sub>/100, in the neurone P<sub>Cl</sub> ≈ P<sub>K</sub>/1000. [[K1 s. 221]]</li>
    <li>The Nernst equation gives the equilibrium potential of a single ion: E<sub>K</sub> ≈ −90, E<sub>Na</sub> ≈ +50, E<sub>Cl</sub> ≈ −70 mV; the RMP is close to E<sub>K</sub>. [[K1 s. 222]]</li>
    <li>The GHK equation combines all the permeabilities; if P<sub>Na</sub> and P<sub>Cl</sub> are zero, it reduces to Nernst. [[K1 s. 222–223]]</li>
    <li>The Na⁺/K⁺-ATPase (3 Na⁺ out, 2 K⁺ in) maintains the gradients and osmotic balance and adds ≈ 3–6 mV of negativity electrogenically. [[K1 s. 223]]</li>
    <li>Hyperkalaemia depolarises (peaked T, VF); hypokalaemia hyperpolarises (weakness, long QT). [[K1 s. 223]]</li>
    <li>Hyponatraemia depolarises through cell swelling (seizures); hypocalcaemia brings the threshold closer to the RMP (tetany); Ca²⁺ protects the heart in hyperkalaemia. [[K1 s. 224]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="51"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/50">← Chapter 50 · Spinal cord</a>
    <a href="#/dersler/fizyoloji/52">Next: Chapter 52 · The nerve action potential and its propagation →</a>
  </nav>
</section>`,
};
