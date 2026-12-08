VERI.sorular = VERI.sorular || {};
VERI.sorular['fk15b-1'] = {
  no: 1, kok: 'Beer\'s law and haemoglobin spectra', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 268–270]]',
  onermeler: [
    { t: 'At constant dye concentration, transmitted light intensity falls linearly along the optical path.', d: false, n: 'Transmitted light intensity falls exponentially with distance. [[K6 s. 268]]' },
    { t: 'At a fixed wavelength and optical path length, absorbance is directly proportional to concentration.', d: true, n: 'According to Beer\'s law, under these conditions, if the concentration doubles, absorbance also doubles. [[K6 s. 268–269]]' },
    { t: 'At 805 nm the molar extinction coefficients of oxyhaemoglobin and deoxyhaemoglobin are equal.', d: true, n: '805 nm is the isosbestic wavelength of these two species. [[K6 s. 269]]' },
    { t: 'Around 670 nm, oxyhaemoglobin absorbs red light more strongly than deoxyhaemoglobin.', d: false, n: 'In this region the molar extinction coefficient of deoxyhaemoglobin is greater. [[K6 s. 269]]' },
    { t: 'The molar extinction coefficient of a substance is independent of wavelength.', d: false, n: 'The variation of the coefficient with wavelength forms the absorption spectrum of the substance. [[K6 s. 268–269]]' },
  ],
};
VERI.sorular['fk15b-2'] = {
  no: 2, kok: 'Source and interpretation of the pulse oximeter signal', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 270–271]]',
  onermeler: [
    { t: 'The finger probe typically uses red and infrared light.', d: true, n: 'Typical bands are 650–670 nm and 940–960 nm. [[K6 s. 270]]' },
    { t: 'In systole, the optical path through the blood-filled arteries becomes shorter.', d: false, n: 'In systole the optical path lengthens because the amount of blood in arteries and arterioles increases. [[K6 s. 271]]' },
    { t: 'The pleth waveform shows the time-varying component of transmitted light intensity.', d: true, n: 'The transmitted light signal, which varies through the cardiac cycle, forms the photoplethysmogram. [[K6 s. 271]]' },
    { t: 'After smoke inhalation, a high carboxyhaemoglobin level can produce a normal-looking SpO₂ value.', d: true, n: 'The pulse oximeter may read high when true saturation is critically low. [[K6 s. 271]]' },
    { t: 'In hypothermia, reduced peripheral perfusion can affect the reliability of the measurement.', d: true, n: 'Poor peripheral perfusion in hypothermia is a source of error. [[K6 s. 271]]' },
  ],
};
VERI.sorular['fk15b-3'] = {
  no: 3, kok: 'Cerebral NIRS and CO-oximetry', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 271–273]]',
  onermeler: [
    { t: 'Cerebral NIRS detectors are on the opposite side of the head from the light source.', d: false, n: 'Both detectors are a few centimetres from the light source on the forehead and detect backscattered light. [[K6 s. 272]]' },
    { t: 'Venous blood also contributes to regional cerebral saturation.', d: true, n: 'The measurement includes contributions from arterial and venous blood under the probe. [[K6 s. 272]]' },
    { t: 'In CO-oximetry, the sample in the cuvette is haemolysed with ultrasound.', d: true, n: 'When the red cell contents mix with the plasma, an optically clear solution is obtained. [[K6 s. 273]]' },
    { t: 'The CO-oximeter monitors oxygen saturation continuously.', d: false, n: 'Because a blood sample is required, the result reflects oxygen saturation at the time of sampling. [[K6 s. 273]]' },
    { t: 'Some CO-oximeters can also measure bilirubin concentration.', d: true, n: 'Bilirubin measurement is available in some instruments. [[K6 s. 273]]' },
  ],
};

SAYFALAR['dersler/fizik/15b'] = {
  grup: 'dersler', eyebrow: 'Physics · Chapter 15 · Lesson 15b',
  baslik: 'Beer\'s law, haemoglobin spectra, pulse oximetry, NIRS and CO-oximetry',
  lede: 'The finger probe uses the arterial pulse, the forehead probe uses light backscattered from tissue, and the CO-oximeter uses light passing through a blood sample. [[K6 s. 270–273]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${[['beer','Beer\'s law'],['spektrum','Hb spectra'],['prob','Finger probe'],['nabiz','Pleth and errors'],['nirs','NIRS'],['co','CO-oximetry'],['p1','Part I'],['p2','Part II'],['ozet','Summary']].map(([id,ad],i) => `<button type="button" data-scroll="fk15b-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk15b-beer">
<h2>Beer's law: how much light gets through?</h2>
<p class="intro">According to Beer's (Beer–Lambert) law, as monochromatic light passes through a dye solution, its intensity falls exponentially as the distance travelled increases. [[K6 s. 268]]</p>
<div class="viz"><div class="viz-head"><h3>Change the optical thickness</h3></div><div data-viz="fk15b_beer"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The horizontal axis is the product of concentration, path length and molar extinction coefficient. [[K6 s. 268]] The dot shows the transmitted light fraction calculated from the equation for this product. [[K6 s. 268]]</p></div>
<div class="fk15b-kartlar"><div class="card"><h3>Transmitted light</h3><p class="fk15b-formul"><i>I</i><sub>1</sub> = <i>I</i><sub>0</sub> e<sup>−εcd</sup> [[K6 s. 268]]</p><p>The intensity of light entering the solution is <i>I</i><sub>0</sub> and that leaving it is <i>I</i><sub>1</sub>. [[K6 s. 268]] When both intensities are expressed in the same unit, their ratio gives the transmitted fraction. [[K6 s. 268]] The absorbed part is converted to heat. [[K6 s. 268]]</p></div>
<div class="card"><h3>Absorbance</h3><p class="fk15b-formul"><i>A</i> = ε<i>c</i><i>d</i> [[K6 s. 269]]</p><p>Absorbance is a dimensionless quantity showing how strongly the solution absorbs light. [[K6 s. 269]] At constant wavelength and path length, when the concentration doubles, absorbance also doubles. [[K6 s. 268–269]]</p></div></div>
<ul class="ozet"><li><b>ε, the molar extinction coefficient</b> (L·mol<sup>−1</sup>·cm<sup>−1</sup>), shows how strongly a substance absorbs light at the chosen wavelength. [[K6 s. 268]] Green dye absorbs red light much more strongly than green. [[K6 s. 268]] Because ε changes with wavelength, absorbance changes too. [[K6 s. 269]]</li>
<li><b><i>c</i>, the dye concentration</b> (mol·L<sup>−1</sup>): when it rises, less light passes through a solution of the same thickness. [[K6 s. 268]]</li>
<li><b><i>d</i>, the optical path length</b>, is conventionally measured in centimetres. [[K6 s. 268]] In the same solution, if the path the light follows gets longer, less light reaches the detector. [[K6 s. 268]]</li></ul>
<div class="card"><h3>Worked example · If the path doubles</h3><p>When ε<i>c</i><i>d</i> = 1 is selected on the slider, e<sup>−1</sup> ≈ 0.368 of the incident light passes through. [[K6 s. 268]] If you double the path in the same solution, the optical thickness becomes 2 and the transmitted fraction falls to e<sup>−2</sup> ≈ 0.135. [[K6 s. 268]] Because the second part of the path transmits the same fraction of the light that reaches it, the two fractions are multiplied. [[K6 s. 268]]</p></div>
<p>The darkness of red wine comes from tannins and other coloured compounds absorbing visible light strongly. [[K6 s. 268]] Red light is absorbed less than the other colours, so it reaches the eye. [[K6 s. 268]] In visible light, the absorbance of melanin and haemoglobin is also higher than that of water and fat. [[K6 s. 269]]</p>
<div class="note plain"><b>Atlas note.</b> The book writes transmittance with base e. [[K6 s. 268–269]] For decadic absorbance, <i>A</i><sub>10</sub> = log<sub>10</sub>(<i>I</i><sub>0</sub>/<i>I</i><sub>1</sub>) is used, and the base-e coefficient is ln(10) times the decadic coefficient. [[K6 s. 268–269]]</div>
</section>

<section class="wrap blk ders-sec" id="fk15b-spektrum">
<h2>At which wavelength can we distinguish the two forms of haemoglobin?</h2>
<p class="intro">The absorption spectra of oxyhaemoglobin and deoxyhaemoglobin cross at 805 nm in the transition from red to near-infrared light. [[K6 s. 269–270]]</p>
<div class="viz"><div class="viz-head"><h3>Compare the two sides of the isosbestic point</h3></div><div data-viz="fk15b_spektrum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The dashed curve shows deoxyhaemoglobin, the solid curve oxyhaemoglobin, and the shaded bands the typical measurement ranges of the pulse oximeter. [[K6 s. 269–270]] The vertical axis is logarithmic. The curves show the approximate course and the crossing at 805 nm. [[K6 s. 269–270]]</p></div>
<p>In an absorption spectrum, the horizontal axis is wavelength and the vertical axis is absorbance or molar extinction coefficient. [[K6 s. 269]] Spectroscopy uses this pattern to determine the identity and concentration of a compound. [[K6 s. 269]] Extending the measurement into the ultraviolet or infrared region can give additional information about the compound. [[K6 s. 269]]</p>
<ul class="ozet"><li><b>About 670 nm.</b> In the red region, the molar extinction coefficient of deoxyhaemoglobin is much greater than that of oxyhaemoglobin. [[K6 s. 269]]</li>
<li><b>805 nm.</b> At the same concentration and optical path length, the two species have the same absorbance. [[K6 s. 269]] This wavelength is called the isosbestic wavelength. [[K6 s. 269]]</li>
<li><b>From 805 nm towards 1000 nm.</b> Beyond the crossing point, deoxyhaemoglobin transmits more light. [[K6 s. 269]]</li></ul>
<p>Read the diagram first at 805 nm: a measurement at this point alone does not distinguish the two haemoglobin species at the same concentration. [[K6 s. 269]] Then move the slider to the two shaded bands in turn: deoxyhaemoglobin absorbs more light in one band and oxyhaemoglobin absorbs more in the other. [[K6 s. 269–270]]</p>
<p>Arterial blood has a higher oxygen saturation and oxyhaemoglobin predominates. [[K6 s. 269–270]] Because the spectra of the two haemoglobin species differ, arterial and venous blood look different in colour. [[K6 s. 269–270]]</p>
</section>

<section class="wrap blk ders-sec" id="fk15b-prob">
<h2>From the finger probe to arterial saturation</h2>
<p class="intro">The pulse oximeter uses light passing through a finger or earlobe to estimate arterial oxygen saturation continuously and non-invasively. [[K6 s. 270]]</p>
<div class="viz"><div class="viz-head"><h3>The path of light through the finger</h3></div><div data-viz="fk15b_prob"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="viz"><div class="viz-head"><h3>Two LEDs and a shared detector in the 3D probe</h3></div><div data-viz="fk15b_prob3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Drag the scene to rotate it. Follow how the light weakens from the upper jaw to the receiver in the lower jaw. Purple represents the infrared channel. [[K6 s. 268–271]]</p></div>
<p>The probe's light source illuminates the finger, and the detector on the opposite side senses the light passing through the tissue. [[K6 s. 270–271]] The monitor displays the estimated oxygen saturation (SpO<sub>2</sub>) and additional information such as heart rate. [[K6 s. 270]]</p>
<p>The two bands the device uses are typically <b>650–670 nm</b> in the visible red and <b>940–960 nm</b> in the infrared. [[K6 s. 270]] In both bands, the extinction coefficients of oxyhaemoglobin and deoxyhaemoglobin differ markedly. [[K6 s. 270]] The device estimates arterial saturation from the ratio of absorption at the two wavelengths. [[K6 s. 270]]</p>
<div class="note plain"><b>Atlas note.</b> The book summarises the calculation as the ratio of absorption at two wavelengths. [[K6 s. 270]] The conventional device first divides the pulsatile component of each channel by the constant component of that channel, then compares these two ratios. [[K6 s. 270–271]]</div>
<p>The book dates the invention of the pulse oximeter to 1971 and notes that it has become standard equipment in anaesthetic rooms, operating theatres, intensive care units and ambulances. [[K6 s. 270]]</p></section>

<section class="wrap blk ders-sec" id="fk15b-nabiz">
<h2>Which blood compartment generates the pleth waveform?</h2>
<p class="intro">Arterial pulsation serves to separate the variable optical signal of arterial blood from the contribution of the other absorbers in the tissue. [[K6 s. 271]]</p>
<div class="viz"><div class="viz-head"><h3>Compare systole with diastole</h3></div><div data-viz="fk15b_nabiz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The double-headed arrow shows the optical path within the blood, and the dot on the curve shows the light reaching the detector at that moment. [[K6 s. 271]] The vessel diameter and waveform are schematic. [[K6 s. 271]]</p></div>
<p>In systole, the arteries and arterioles contain more blood than in diastole. [[K6 s. 271]] The lengthening of the blood-filled optical path increases tissue absorbance. [[K6 s. 271]] This change repeats with every cardiac cycle, and the time-varying component of the transmitted light intensity forms the photoplethysmogram (the <i>pleth</i> waveform). [[K6 s. 271]]</p>
<p>In the figure, consider the positions of the source and detector fixed. The distance that changes is not the distance between the two ends of the probe but the path the light takes within arterial blood. [[K6 s. 270–271]] So in systole, while tissue absorbance increases, the intensity of light reaching the detector changes in the opposite direction. [[K6 s. 271]]</p>
<h3>What can cause a misleading reading?</h3>
<ul class="ozet"><li><b>Dysfunctional haemoglobin.</b> Carboxyhaemoglobin is often raised after smoke inhalation. [[K6 s. 271]] If it is high enough, the pulse oximeter may show a normal value while true saturation is critically low. [[K6 s. 271]]</li>
<li><b>Movement.</b> Excessive movement of the limb can disturb the measurement. [[K6 s. 271]]</li>
<li><b>Poor peripheral perfusion.</b> In hypovolaemia, hypothermia or low cardiac output, the reading may lose its reliability. [[K6 s. 271]]</li></ul>
<p>Some newer devices use more wavelengths to separate the absorption of carboxyhaemoglobin from that of the other haemoglobin species. [[K6 s. 271]] Advanced algorithms are used to correct the effect of movement and low perfusion on the measurement. [[K6 s. 271]]</p></section>

<section class="wrap blk ders-sec" id="fk15b-nirs">
<h2>NIRS: light backscattered from the cortex</h2>
<p class="intro">Transcranial near-infrared spectroscopy (NIRS) measures light directed into the head at the forehead and backscattered from brain tissue to the same surface. [[K6 s. 272]]</p>
<div class="viz"><div class="viz-head"><h3>One source and two detectors</h3></div><div data-viz="fk15b_nirs"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="fk15b-kartlar"><div class="card"><h3>Why not measure from the opposite side?</h3><p>The head is too large to be illuminated from one side and measured from the other, as with a finger probe. [[K6 s. 271]] Because of absorption and scattering, little visible light penetrates beyond about 1 cm in tissue, and bone in particular transmits light poorly. [[K6 s. 271]]</p></div>
<div class="card"><h3>Why these wavelengths?</h3><p>Water, the most abundant component of tissue, absorbs light above 1000 nm strongly. [[K6 s. 271]] In the 650–1000 nm window between visible red and near infrared, photons can travel deep enough to reach the cerebral cortex. [[K6 s. 271–272]]</p></div></div>
<p>Two detectors on the skin, a few centimetres from the forehead source, collect the backscattered light. [[K6 s. 272]] From the relative intensity detected at each wavelength, the device calculates the oxygen saturation of the blood under the probe. [[K6 s. 272]] Because arterial and venous blood both contribute to the signal, the result lies between the arterial and venous saturations of that region. [[K6 s. 272]]</p>
<ul class="ozet"><li><b>Measurement site.</b> NIRS can measure the oxygen saturation of blood in brain or muscle tissue, and its most common use is monitoring cerebral saturation. [[K6 s. 272]] It can also be used to estimate changes in blood volume, cerebral blood flow and oxygen consumption. [[K6 s. 272]]</li>
<li><b>Clinical use.</b> It has found a place in monitoring neurosurgical and head-injury patients, and it is a useful indicator of cerebral hypoxia in premature neonates. [[K6 s. 272]]</li>
<li><b>Monitoring setting.</b> NIRS has been used for years in adult and infant intensive care, and the book describes it as a technique that is becoming a standard monitoring method. [[K6 s. 272]] It has also been found useful for monitoring during major surgery. [[K6 s. 272]]</li></ul></section>

<section class="wrap blk ders-sec" id="fk15b-co">
<h2>CO-oximetry: haemoglobin species in a blood sample</h2>
<p class="intro">The CO-oximeter (haemoximeter) measures a blood sample at many wavelengths and so distinguishes haemoglobin species with different absorption spectra. [[K6 s. 273]]</p>
<div class="viz"><div class="viz-head"><h3>From the cuvette to the photodetector array</h3></div><div data-viz="fk15b_co"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The coloured paths represent different wavelengths. The number of receivers in the drawing is schematic. [[K6 s. 273]]</p></div>
<p>The CO-oximeter may be a stand-alone instrument or integrated into a blood gas analyser. [[K6 s. 273]] Because of its high accuracy and its ability to distinguish haemoglobin species, it is regarded as the gold standard for measuring oxygen saturation. [[K6 s. 273]] It is used in carboxyhaemoglobinaemia and other situations in which the pulse oximeter may read incorrectly. [[K6 s. 273]]</p>
<ol class="iskelet"><li><b>Preparing the sample.</b> 100 µL of heparinised blood introduced at the inlet port is transferred to the cuvette. [[K6 s. 273]] Ultrasound disrupts the red cell membranes, the cell contents mix with the plasma, and an optically clear solution forms. [[K6 s. 273]]</li>
<li><b>Separating the light.</b> A halogen lamp illuminates the cuvette, and an optical fibre carries the transmitted light to the spectrometer. [[K6 s. 273]] A diffraction grating splits the light into visible and near-infrared wavelengths. [[K6 s. 273]]</li>
<li><b>Calculating the result.</b> A photodetector array measures the intensity of each wavelength, and a computer calculates the concentrations of the haemoglobin species from these values. [[K6 s. 273]]</li></ol>
<p>In the spectrometer, distinguish two functions: the diffraction grating splits the light into wavelengths, while the intensity measurements are made by the photodetector array after the grating. [[K6 s. 273]] So the computer receives not a single total light intensity but a series of values measured at different wavelengths. [[K6 s. 273]]</p>
<p>As well as total haemoglobin concentration and oxygen saturation, the report contains separate concentrations of deoxyhaemoglobin, oxyhaemoglobin, carboxyhaemoglobin, methaemoglobin and other dysfunctional haemoglobins. [[K6 s. 273]] Some instruments can also measure bilirubin concentration. [[K6 s. 273]] Because it needs a blood sample, the result represents a single sample and does not provide continuous monitoring. [[K6 s. 273]]</p>
<h3>Which blood does each result represent?</h3><div class="fk15b-kartlar">
<div class="card"><h4>On the finger · arterial blood</h4><p>The signal that changes with every cardiac cycle allows continuous monitoring of arterial saturation. [[K6 s. 270–271]] In a patient who has inhaled smoke, a normal-looking number is not reassuring because of the effect of carboxyhaemoglobin on the measurement. [[K6 s. 271]]</p></div>
<div class="card"><h4>On the forehead · regional blood</h4><p>The reading reflects oxygen saturation in the brain tissue beneath the probe. [[K6 s. 272]] Because venous blood also contributes to the backscattered light, reading this value as arterial saturation alone is wrong. [[K6 s. 272]]</p></div>
<div class="card"><h4>In the cuvette · the sample taken</h4><p>The result, obtained from many wavelengths, also shows how much carboxyhaemoglobin the sample contains. [[K6 s. 273]] It is therefore preferred in carboxyhaemoglobinaemia and in situations where the pulse oximeter can be misleading. [[K6 s. 273]]</p></div></div></section>

<section class="wrap blk ders-sec" id="fk15b-p1"><h2>Part I · Multiple true–false</h2><p>Judge each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="fk15b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk15b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk15b-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk15b-p2"><h2>Part II · SOE 2 · Clinical measurement and equipment</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>In a patient who has inhaled smoke, the finger probe shows a normal SpO₂. How does the probe obtain this value? How do you interpret the result, and with which device would you verify the measurement?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>In the red and infrared bands, the molar extinction coefficients of the two haemoglobin species differ. [[K6 s. 269–270]]</li>
<li>Using arterial pulsation, the probe estimates SpO₂ from the absorption at two wavelengths. [[K6 s. 270–271]]</li>
<li>A raised carboxyhaemoglobin level can produce a normal reading even when true saturation is critically low. [[K6 s. 271]]</li>
<li>The CO-oximeter haemolyses 100 µL of heparinised blood, examines it at many wavelengths, and gives the saturation and the concentrations of the species, including carboxyhaemoglobin. [[K6 s. 273]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw the source and the opposing detector on the finger, and mark the red and infrared bands. [[K6 s. 270–271]] Next to it, draw the qualitative spectra of the two haemoglobins and mark the crossing at 805 nm. [[K6 s. 269–270]]</div>
<div class="note plain"><b>Likely follow-up questions.</b> Why might a finger probe give a misleading reading in hypothermia? [[K6 s. 271]] Where are the detectors on the forehead probe, and which blood compartments contribute to the result? [[K6 s. 272]] In the CO-oximeter, how does the light leaving the cuvette reach the detector array? [[K6 s. 273]]</div></div></section>
<section class="wrap blk ders-sec" id="fk15b-ozet"><h2>Summary</h2><ul class="ozet">
<li>In Beer's law, absorbance rises linearly with concentration, and transmitted light intensity falls exponentially along the optical path. [[K6 s. 268–269]]</li>
<li>At 805 nm the absorption of the two haemoglobin species is equal, and the pulse oximeter chooses its measurement bands from the two sides of this crossing. [[K6 s. 269–270]]</li>
<li>Pulsation isolates the arterial signal, whereas high carboxyhaemoglobin can give a misleadingly normal SpO₂. [[K6 s. 271]]</li>
<li>NIRS measures the combined contribution of arterial and venous blood under the probe. [[K6 s. 272]]</li>
<li>All three methods exploit the wavelength-dependent absorption of haemoglobin. [[K6 s. 274]] The CO-oximeter measures the different haemoglobin species separately in a single blood sample. [[K6 s. 273]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="15b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/15a">← Refraction, optical fibres and fibreoptic endoscopes</a><a href="#/dersler/fizik/16">Next: Measuring blood flow: indicator dilution, thermodilution and Doppler →</a></nav></section>`,
};
