VERI.sorular = VERI.sorular || {};
VERI.sorular['fk11a-1'] = {
  no: 1, kok: 'Sampling from the breathing system', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 195–197]]',
  onermeler: [
    { t: 'In main-stream sampling, the sample gas is carried to the monitor through a thin line.', d: false, n: 'A main-stream detector measures the gas in the circuit and sends the data to the monitor by cable. [[K6 s. 195]]' },
    { t: 'A side-stream module can accommodate an oxygen analyser in series with the infrared analyser.', d: true, n: 'Because the module is remote from the circuit, there is room for two analysers. [[K6 s. 196]]' },
    { t: 'In side-stream sampling, the water trap is downstream of the measurement module.', d: false, n: 'The water trap lies immediately before the module and prevents condensed water from entering the analyser. [[K6 s. 196]]' },
    { t: 'Mixing of gases in the sample line may reduce the precision of the measurement.', d: true, n: 'Gases can mix in the sample line, which leads to less precise data. [[K6 s. 196–197]]' },
    { t: 'The dead space added by a main-stream adapter is clinically insignificant in children as well.', d: false, n: 'A small increase in dead space may matter in children or in patients with reduced lung volumes. [[K6 s. 196]]' },
  ],
};
VERI.sorular['fk11a-2'] = {
  no: 2, kok: 'Infrared gas analyser', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 197–198]]',
  onermeler: [
    { t: 'The selective absorption peak of carbon dioxide is at 4.28 µm.', d: true, n: 'At this wavelength CO₂ absorption is pronounced enough to be measured. [[K6 s. 197]]' },
    { t: 'Glass is used in the sample window because it transmits infrared.', d: false, n: 'Glass absorbs infrared radiation, so the window must be made of a material that transmits it, such as sapphire. [[K6 s. 198]]' },
    { t: 'Collision broadening may also change the wavelength of the peak.', d: true, n: 'Interaction of the molecules in the mixture broadens the peak and may shift its position. [[K6 s. 197]]' },
    { t: 'The photodetector measures the intensity of the radiation passing through the chamber.', d: true, n: 'The radiation remaining after absorption by the sample gas reaches the detector. [[K6 s. 198]]' },
    { t: 'The main function of the parallel chamber containing air is to collect water from the sample line.', d: false, n: 'The parallel chamber serves to compensate for changes in the intensity of the light source. [[K6 s. 198]]' },
  ],
};
VERI.sorular['fk11a-3'] = {
  no: 3, kok: 'Reading the capnogram', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 198–199]]',
  onermeler: [
    { t: 'EtCO₂ is the mean of the concentrations measured along the expiratory plateau.', d: false, n: 'The monitor takes the highest value of the curve as EtCO₂. [[K6 s. 199]]' },
    { t: 'Mixing in the sample chamber contributes to the S shape of the expiratory upstroke.', d: true, n: 'Mixing in the chamber makes the largest contribution to the rise time. [[K6 s. 199]]' },
    { t: 'The D–E baseline continues until the end of inspiration.', d: true, n: 'The C–D fall is followed by a flat baseline for the rest of inspiration. [[K6 s. 199]]' },
    { t: 'The partial pressure of CO₂ may be displayed in kPa.', d: true, n: 'For partial pressure display, either mmHg or kPa can be selected. [[K6 s. 199]]' },
    { t: 'The trend display may cover several hours of data.', d: true, n: 'A short time scale shows a single breath, while a trend display shows changes over minutes or hours. [[K6 s. 199]]' },
  ],
};

const FK11A_NAV = [
  ['ornek', 'Sampling'], ['beer', 'Beer\'s law'], ['optik', 'Optical arrangement'],
  ['kapno', 'Capnogram'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/fizik/11a'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 11 · Lesson 11a',
  baslik: 'Respiratory gas monitoring, infrared spectroscopy and capnography',
  lede: 'In one breath the CO₂ concentration rises to its highest level towards the end of expiration and falls to just above zero during inspiration. [[K6 s. 195]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${FK11A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="fk11a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk11a-ornek">
  <h2>Where is the gas measured?</h2>
  <p class="intro">In the anaesthetic room and the operating theatre, it is necessary to know quickly which gas is present and at what concentration. [[K6 s. 195]] Because the concentration at the mouth or nose changes rapidly within a single breath, the monitor's response must also be fast. [[K6 s. 195]]</p>
  <div class="viz"><div class="viz-head"><h3>Choose the route from the circuit to the monitor</h3></div><div data-viz="fk11a_yol"></div><p class="viz-cap" aria-live="polite">In main-stream sampling, the cable to the monitor carries the measurement data. [[K6 s. 195]] In side-stream sampling, the thin line leaving the circuit carries the gas to be measured. [[K6 s. 196]]</p></div>
  <p>Modern monitors can measure nitrous oxide (N₂O) and volatile anaesthetics as well as O₂ and CO₂. [[K6 s. 195]] There are usually two sensing modules. [[K6 s. 195]] The oxygen module makes use of the paramagnetic property of oxygen, and the other module uses infrared absorption. [[K6 s. 195]]</p>
  <div class="viz"><div class="viz-head"><h3>Find the detector and the sample line</h3></div><div data-viz="fk11a_ornekcihaz"></div><p class="viz-cap" aria-live="polite">In main-stream sampling, find the detector fitted to the adapter; in side-stream sampling, find the water trap just before the point where the sample line enters the module. [[K6 s. 195–196]]</p></div>
  <div class="fk11a-kartlar">
    <div class="card"><h3>Main-stream</h3><ul>
      <li>The detector clips onto a special piece of the circuit tubing. [[K6 s. 195]] A data cable transmits the measurement to the monitor. [[K6 s. 195]]</li>
      <li>Because the gas does not have to be transported to the measurement site, a change in concentration can in principle be followed instantly. [[K6 s. 195]]</li>
      <li>Older sensors were bulky, heavy and easily damaged, and they became hot during prolonged use. [[K6 s. 195–196]] In newer designs these problems have been reduced. [[K6 s. 196]]</li>
      <li>The additional piece increases dead space slightly. [[K6 s. 196]] This is particularly important in children and in patients with reduced lung volumes. [[K6 s. 196]] Because sensor size is limited, oxygen generally cannot be monitored. [[K6 s. 196]]</li>
    </ul></div>
    <div class="card"><h3>Side-stream</h3><ul>
      <li>A thin sample line connects the circuit to the measurement module in the monitor. [[K6 s. 196]] A small fan at the module end of the sampling line creates a slight negative pressure and draws gas at a constant flow, usually 150–200 mL·min<sup>−1</sup>. [[K6 s. 196]]</li>
      <li>The water trap just before the module keeps condensed water away from the analyser. [[K6 s. 196]]</li>
      <li>There is no bulky sensor on the breathing tube. [[K6 s. 196]] Room can be made in the module for an oxygen analyser in series with the infrared analyser. [[K6 s. 196]]</li>
      <li>When the gases in the line mix, the precision of the measurement may fall. [[K6 s. 196–197]] The line may become blocked, and transport of the sample delays the value on the screen by a few seconds. [[K6 s. 197]]</li>
    </ul></div>
  </div>
  <p>The book explains the lowest concentration seen during inspiration by the roughly 0.1% CO₂ in the atmosphere. [[K6 s. 195]]</p>
  <div class="note plain"><b>Atlas note.</b> The book gives about 0.1% for atmospheric CO₂. [[K6 s. 195]] The typical outdoor level is about 0.04% and varies with the setting.</div>
</section>

<section class="wrap blk ders-sec" id="fk11a-beer">
  <h2>Beer's law and the choice of wavelength</h2>
  <p class="intro">Air transmits visible light easily, but some gases absorb electromagnetic radiation strongly enough at particular wavelengths to be measured. [[K6 s. 197]] The molecular structure determines which wavelengths a gas will absorb. [[K6 s. 197]]</p>
  <div class="viz"><div class="viz-head"><h3>Change the CO₂ concentration</h3></div><div data-viz="fk11a_beer"></div><p class="viz-cap" aria-live="polite">At one wavelength and under the same measuring conditions, absorbance changes in the same proportion as the concentration of the gas. [[K6 s. 197]]</p><p class="viz-foot">The absorbance axis is on a relative scale. [[K6 s. 197]]</p></div>
  <p>Beer's law applies to gases as it does to liquids. [[K6 s. 197]] Under constant measuring conditions, in the relationship <i>A</i> ∝ <i>c</i>, <i>A</i> is the absorbance (dimensionless) and <i>c</i> is the concentration of the gas (here the percentage by volume). [[K6 s. 197–198]] The book calculates the CO₂ percentage as follows: CO₂ percentage = (<i>P</i><sub>CO₂</sub> / <i>P</i><sub>atm</sub>) × 100%; <i>P</i><sub>CO₂</sub> is the partial pressure of CO₂ and <i>P</i><sub>atm</sub> is atmospheric pressure (both in the same unit, e.g. kPa). [[K6 s. 197]]</p>
  <ul class="ozet">
    <li><b>Absorbing gases.</b> The polyatomic gases CO₂, N₂O and water vapour absorb infrared radiation. [[K6 s. 197]] The selective absorption peak of CO₂ is at 4.28 µm. [[K6 s. 197]]</li>
    <li><b>Examples of non-absorbing gases.</b> Single atoms and, in general, elemental gases such as O₂, N₂ and helium do not absorb infrared. [[K6 s. 197]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How does a mixture change the absorption peak?</h3></div><div data-viz="fk11a_tepe"></div><p class="viz-cap" aria-live="polite">Choose a wavelength and compare the absorption of the two samples. [[K6 s. 197–198]]</p><p class="viz-foot">The peak shape is schematic. No numerical scale is given for the direction or size of the shift. [[K6 s. 197–198]]</p></div>
  <p>Interaction between the molecules in a mixture flattens and broadens the absorption peak. [[K6 s. 197]] This effect, called <b>collision broadening</b>, may also shift the wavelength at which the peak is seen. [[K6 s. 197]] CO₂ and N₂O may affect each other's absorption wavelength. [[K6 s. 197–198]] If N₂O is known to be present in the expired gas, the analyser must take this effect into account when calculating end-tidal CO₂ (EtCO₂). [[K6 s. 198]]</p>
</section>

<section class="wrap blk ders-sec" id="fk11a-optik">
  <h2>From the source wire to the photodetector</h2>
  <p class="intro">The analyser selects the wavelength absorbed by the target gas and, after the radiation has passed through the sample gas, measures its intensity. [[K6 s. 198]]</p>
  <div class="viz"><div class="viz-head"><h3>Follow the path of the light through the components</h3></div><div data-viz="fk11a_optik"></div><p class="viz-cap" aria-live="polite">Infrared radiation is produced at the first point, and at the last point the intensity of the transmitted radiation is measured. [[K6 s. 198]]</p></div>
  <div class="viz"><div class="viz-head"><h3>How does CO₂ concentration change the beam reaching the detector?</h3></div><div data-viz="fk11a_hucre3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Drag the scene to rotate it. Beam intensity and molecule sizes are schematic. [[K6 s. 197–198]]</p></div>
  <ol class="iskelet">
    <li>The heated wire produces infrared radiation. [[K6 s. 198]] A filter passes a single wavelength that is absorbed by the target gas. [[K6 s. 198]]</li>
    <li>The radiation enters the sample chamber through a window made of an infrared-transmitting material such as sapphire. [[K6 s. 198]] Glass cannot be used as the window material because it would absorb infrared. [[K6 s. 198]]</li>
    <li>The photodetector beyond the exit window measures the intensity of the radiation that has passed through the sample. [[K6 s. 198]]</li>
  </ol>
  <div class="note plain"><b>Reference chamber.</b> In some systems there is a second chamber parallel to the sample chamber. [[K6 s. 198]] The air in this chamber is assumed to contain no CO₂, and the reference signal is used to compensate for changes in the intensity of the source. [[K6 s. 198]]</div>
</section>

<section class="wrap blk ders-sec" id="fk11a-kapno">
  <h2>Reading one breath on the capnogram</h2>
  <p class="intro">A capnometer measures the concentration of exhaled CO₂. [[K6 s. 198]] Most devices plot the concentration against time for each breath. [[K6 s. 198]] This curve is called a capnogram, and the device that displays it is often called a capnograph. [[K6 s. 198]]</p>
  <div class="viz"><div class="viz-head"><h3>Find EtCO₂ and the phases of respiration</h3></div><div data-viz="fk11a_kapno"></div><p class="viz-cap" aria-live="polite">Find the end-expiratory concentration at point C. [[K6 s. 199]] The rise and plateau to the left of C belong to expiration, and the fall and baseline to the right belong to inspiration. [[K6 s. 199]]</p><p class="viz-foot">Schematic time plot of one breath. [[K6 s. 199]]</p></div>
  <ol class="iskelet">
    <li><b>A–B · Expiratory upstroke.</b> CO₂ rises as expiration begins. [[K6 s. 199]] The short delay caused mainly by mixing in the sample chamber gives the rise its S shape. [[K6 s. 199]] This is called the rise time. [[K6 s. 199]]</li>
    <li><b>B–C · Expiratory plateau.</b> The book explains the slight upward slope by continued diffusion of CO₂ across the alveolar membrane during expiration. [[K6 s. 199]]</li>
    <li><b>C · End-expiration.</b> The monitor automatically determines the highest value as EtCO₂ and usually updates it with each breath. [[K6 s. 198–199]]</li>
    <li><b>C–D and D–E · Inspiration.</b> CO₂ falls rapidly, and then the baseline remains flat until the end of inspiration. [[K6 s. 199]]</li>
  </ol>
  <div class="note plain"><b>Atlas note.</b> The book explains the slope of the plateau by continued diffusion across the alveolar membrane. [[K6 s. 199]] In fact, the slope is caused mainly by the sequential emptying of alveoli with different ventilation/perfusion ratios; continued CO₂ elimination during expiration also contributes.</div>
  <div class="fk11a-kartlar"><div class="card"><h3>Display unit</h3><p>If the CO₂ volume fraction on the monitor is 0.05, the volume percentage is 0.05 × 100 = 5%. [[K6 s. 198]] The user can also choose to display the partial pressure of CO₂ in the exhaled gas in mmHg or kPa. [[K6 s. 199]]</p></div>
  <div class="card"><h3>Time scale</h3><p>A short time scale shows the waveform of each breath. [[K6 s. 199]] Data collected over minutes or even hours, in contrast, are used to follow the trend. [[K6 s. 199]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="fk11a-p1"><h2>Part I · Multiple true–false</h2>
  <p>Assess each statement independently.</p>
  <div class="viz"><div data-viz="mtf" data-q="fk11a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk11a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk11a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk11a-p2"><h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>You are monitoring CO₂ by side-stream sampling. Why does the curve on the screen lag after expiration begins? Explain by following the sample from the circuit to the detector.</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>The fan draws gas through the thin line at a constant flow, and the water trap protects the module inlet. [[K6 s. 196]] The transport delay of the line is a few seconds. [[K6 s. 197]]</li>
    <li>Filtered radiation passes through the sample, and the photodetector measures the remaining intensity. [[K6 s. 198]] The absorption peak of CO₂ is at 4.28 µm. [[K6 s. 197]]</li>
    <li>The rise time is caused mainly by mixing in the sample chamber. [[K6 s. 199]] The expiratory upstroke is S-shaped, and EtCO₂ is the maximum at the end of the plateau. [[K6 s. 199]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw the CO₂–time curve of one breath. Mark the A–B upstroke, the B–C plateau, EtCO₂ at C, the C–D fall and the D–E baseline. [[K6 s. 199]]</div>
  <div class="note plain"><b>Additional questions.</b> Why does the presence of N₂O affect the calculation? [[K6 s. 197–198]] How can changes in source intensity be compensated for? [[K6 s. 198]] Which feature of a main-stream adapter matters in a child? [[K6 s. 196]]</div></div>
</section>
<section class="wrap blk ders-sec" id="fk11a-ozet"><h2>Summary</h2><ul class="ozet">
  <li>In main-stream sampling, measurement is made in the circuit. [[K6 s. 195]] In side-stream sampling, the sample gas is carried to the module and the value is delayed by a few seconds. [[K6 s. 196–197]]</li>
  <li>Gas concentration is directly proportional to absorbance. [[K6 s. 197]] When N₂O is present, the EtCO₂ calculation must take the intermolecular interaction into account. [[K6 s. 197–198]]</li>
  <li>On the capnogram, the expiratory upstroke is followed by a gently sloping plateau, and with inspiration the concentration returns to the baseline. [[K6 s. 199]]</li>
  </ul><div data-viz="tamam" data-modul="fizik" data-bolum="11a"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/10">← Diffusion, osmosis and solubility</a><a href="#/dersler/fizik/11b">Next: Paramagnetic oxygen analyser, electrochemical cells and blood gas electrodes →</a></nav>
</section>`,
};
