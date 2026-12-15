VERI.sorular = VERI.sorular || {};
VERI.sorular['kl34c-1'] = {
  no: 1, kok: 'Interpretation of coagulation tests', kagit: 'Paper B · Clinical anaesthesia', kaynak: 'K8 C1 · B50',
  onermeler: [
    { t: 'Correction of the PT with normal plasma suggests the presence of an inhibitor.', d: false, n: 'Correction supports a factor deficiency. [[K8 C1 s. 1630]]' },
    { t: 'Hypothermia can make the ACT falsely high.', d: true, n: 'Hypothermia and haemodilution can prolong the time. [[K8 C1 s. 1631]]' },
    { t: 'A platelet function defect can reduce the MA.', d: true, n: 'MA reflects clot strength and is influenced by platelet function. [[K8 C1 s. 1632]]' },
    { t: 'In Figure 50.5 the K time of the low-fibrinogen sample is shorter than normal.', d: false, n: 'K rises from 1.9 min to 9.1 min. [[K8 C1 s. 1633]]' },
    { t: 'Multiplate measures light transmission.', d: false, n: 'It measures the rise in impedance as platelets adhere to the electrodes. [[K8 C1 s. 1632]]' },
  ],
};
VERI.sorular['kl34c-2'] = {
  no: 2, kok: 'Antifibrinolytics and replacement', kagit: 'Paper B · Clinical anaesthesia', kaynak: 'K8 C1 · B50',
  onermeler: [
    { t: 'TXA limits the attachment of plasminogen to fibrin.', d: true, n: 'Lysine analogues bind competitively to plasminogen. [[K8 C1 s. 1638]]' },
    { t: 'In CRASH-2, death from bleeding was reduced in the subgroup treated after 3 h.', d: false, n: 'In the late group the RR is 1.44. [[K8 C1 s. 1638]]' },
    { t: 'An association between high-dose TXA and seizures in cardiac surgery has been reported.', d: true, n: 'Blockade of central GABA-A receptor-mediated inhibition is a possible explanation. [[K8 C1 s. 1638]]' },
    { t: 'FEIBA contains activated factor VII.', d: true, n: 'FEIBA is a prothrombin complex concentrate that contains activated VII. [[K8 C1 s. 1639]]' },
    { t: 'An increase in arterial events has been reported with off-label rFVIIa.', d: true, n: 'In the study the rates are 5.5% with rFVIIa and 3.2% with placebo. [[K8 C1 s. 1638]]' },
  ],
};
VERI.sorular['kl34c-3'] = {
  no: 3, kok: 'Reversal of anticoagulant effect', kagit: 'Paper B · Clinical anaesthesia', kaynak: 'K8 C1 · B50',
  onermeler: [
    { t: 'Protamine fully neutralises fondaparinux.', d: false, n: 'A chain of five saccharides is too short for protamine to act. [[K8 C1 s. 1636]]' },
    { t: 'When correcting the VKA effect, adding vitamin K to PCC prolongs the response.', d: true, n: 'The factors given are shorter-lived than warfarin. [[K8 C1 s. 1641]]' },
    { t: 'Thrombin time reliably quantifies dabigatran.', d: false, n: 'The test detects the presence of dabigatran but cannot quantify it. [[K8 C1 s. 1637]]' },
    { t: 'Idarucizumab can reverse the effect of dabigatran within minutes.', d: true, n: 'It binds dabigatran with high affinity. [[K8 C1 s. 1641]]' },
    { t: 'The indication for andexanet in Miller does not include edoxaban.', d: true, n: 'The book lists acute bleeding with apixaban and rivaroxaban. [[K8 C1 s. 1641]]' },
  ],
};
SAYFALAR['dersler/klinik/34c'] = {
  grup: 'dersler',
  eyebrow: 'Clinical · Chapter 34 · Lesson 34c · Miller supplement',
  baslik: 'Viscoelastic coagulation tests (TEG/ROTEM algorithm), TXA, factor concentrates (4F-PCC, rFVIIa) and emergency anticoagulant reversal',
  lede: 'In a bleeding patient you can assess the initiation, strength and breakdown of the clot on the same trace. [[K8 C1 s. 1632]] In emergency reversal, the test and the treatment vary with the drug the patient is taking. [[K8 C1 s. 1641]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson"><button type="button" data-scroll="kl34c-lab"><span>01</span>Plasma tests</button>
<button type="button" data-scroll="kl34c-act"><span>02</span>ACT and protamine</button>
<button type="button" data-scroll="kl34c-cihaz"><span>03</span>TEG set-up</button>
<button type="button" data-scroll="kl34c-iz"><span>04</span>TEG and ROTEM</button>
<button type="button" data-scroll="kl34c-trombosit"><span>05</span>Platelet testing</button>
<button type="button" data-scroll="kl34c-anti"><span>06</span>Antiplatelets</button>
<button type="button" data-scroll="kl34c-hep"><span>07</span>Anticoagulants</button>
<button type="button" data-scroll="kl34c-lizis"><span>08</span>Thrombolysis</button>
<button type="button" data-scroll="kl34c-txa"><span>09</span>TXA</button>
<button type="button" data-scroll="kl34c-faktor"><span>10</span>Factor replacement</button>
<button type="button" data-scroll="kl34c-kopru"><span>11</span>Bridging</button>
<button type="button" data-scroll="kl34c-nor"><span>12</span>Neuraxial intervals</button>
<button type="button" data-scroll="kl34c-acil"><span>13</span>Emergency reversal</button>
<button type="button" data-scroll="kl34c-p1"><span>14</span>Part I</button>
<button type="button" data-scroll="kl34c-p2"><span>15</span>Part II</button>
<button type="button" data-scroll="kl34c-ozet"><span>16</span>Summary</button></nav>
<section class="wrap blk ders-sec" id="kl34c-lab">
<h2>What does a prolonged clotting time tell you?</h2>
<p class="intro">When the prothrombin time (PT) is prolonged, adding normal plasma helps to separate a factor deficiency from an inhibitor. [[K8 C1 s. 1630]]</p>
<div class="viz"><div class="viz-head"><h3>Mixing test · Missing factor or inhibitor?</h3></div>
<div data-viz="kl34c_lab"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Schematic illustration · [[K8 C1 s. 1630]]</p></div>
<h3>PT and international normalised ratio (INR)</h3>
<p>The laboratory adds tissue factor (thromboplastin) and calcium to the patient’s plasma and measures the time to clot formation in seconds. [[K8 C1 s. 1630]] The test is sensitive to deficiencies of fibrinogen and factors II, V, VII and X. [[K8 C1 s. 1630]] Because synthesis of II, VII and X depends on vitamin K, PT is used to monitor vitamin K antagonists (VKA) such as warfarin. [[K8 C1 s. 1630]]</p>
<p>Animal or recombinant thromboplastins differ in how strongly they bind factor VII and start clotting at different rates. [[K8 C1 s. 1630]] To reduce differences between laboratories, each reagent is calibrated against an international recombinant standard and given an international sensitivity index (ISI). [[K8 C1 s. 1630]]</p>
<div class="note plain"><b>INR = (patient PT / standard PT)<sup>ISI</sup></b>, where the standard PT is the geometric mean of several normal samples from the same laboratory. [[K8 C1 s. 1630]]</div>
<p>PT is more sensitive to reductions in VII and X than to reductions in fibrinogen, II and V. [[K8 C1 s. 1630]] Even so, depending on the reagent, a 40–50% reduction in factors may not prolong the time. [[K8 C1 s. 1630]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">After mixing</th><th scope="col">Interpretation of the prolonged PT</th></tr></thead><tbody>
<tr><td data-ad="Karıştırma sonrası">Time returns to normal</td><td data-ad="Uzamış PT’nin yorumu">Normal donor plasma supplies the factor that the patient lacks. [[K8 C1 s. 1630]]</td></tr>
<tr><td data-ad="Karıştırma sonrası">Prolongation persists</td><td data-ad="Uzamış PT’nin yorumu">An inhibitor is suspected, such as an antiphospholipid antibody or fibrin degradation products. [[K8 C1 s. 1630]]</td></tr>
</tbody></table>
<h3>Activated partial thromboplastin time (aPTT)</h3>
<p>The time to clot in plasma to which phospholipid, calcium and a contact activator (celite, kaolin, silica or ellagic acid) have been added reflects the intrinsic and common pathways. [[K8 C1 s. 1630]] It is particularly sensitive to VIII and IX deficiency. [[K8 C1 s. 1630]]</p>
<p>A 30–40% reduction is often detected, but with some reagents the time may not be prolonged until the factor level falls below 15%. [[K8 C1 s. 1630]] There is no INR-like standard; each centre sets its own reference ranges, and results cannot be compared directly. [[K8 C1 s. 1630]]</p>
<h3>Which test in a patient receiving heparin?</h3>
<p>In cardiac and vascular surgery, the response to the same dose varies with age, weight, intravascular volume, antithrombin (AT), heparin cofactor II, platelet factor 4 (PF4) and other binding proteins. [[K8 C1 s. 1630]] If the baseline aPTT is prolonged because of a lupus anticoagulant or a factor inhibitor, anti-Xa activity or the heparin concentration is assessed. [[K8 C1 s. 1630]]</p>
<p>In the anti-Xa test, Xa and an artificial substrate that gives a colour when cleaved are added to the plasma. [[K8 C1 s. 1630]] This functional test measures the heparin-mediated effect of AT and is not affected by factor deficiencies, inhibitors or lupus anticoagulant that disturb the aPTT. [[K8 C1 s. 1630]] Low-molecular-weight heparin (LMWH), fondaparinux and Xa inhibitors can also be assessed. [[K8 C1 s. 1630]]</p>
<p>Anti-Xa is not sufficiently standardised, and the result depends on the method and the patient group. [[K8 C1 s. 1630]] In hospitalised patients receiving heparin, the two tests can diverge markedly. [[K8 C1 s. 1630]] Because evidence of superiority is limited, anti-Xa for the heparin effect and aPTT for general coagulation may be useful together. [[K8 C1 s. 1630]]</p>
<details class="kl34c-okuma"><summary>If PT and aPTT use the same unit of measurement, why are they interpreted together?</summary>
<p>In both tubes the measured result is the time until the clot forms. [[K8 C1 s. 1630]] Look for the difference in the trigger. [[K8 C1 s. 1630]] PT assesses the response that starts with VII through tissue factor, whereas aPTT assesses the intrinsic pathway started by contact. [[K8 C1 s. 1630]]</p>
<p>A PT that is relatively sensitive to a fall in VII cannot be expected to be equally sensitive for VIII and IX. [[K8 C1 s. 1630]] Conversely, the test that is particularly sensitive when VIII and IX fall is the aPTT. [[K8 C1 s. 1630]] The sensitivity of both tests varies with the reagent used. [[K8 C1 s. 1630]]</p>
<p>Why are values in seconds alone insufficient when comparing PT results from different laboratories for a patient taking warfarin? [[K8 C1 s. 1630]] The difference in the ability of thromboplastin to bind VII has to be taken into account. [[K8 C1 s. 1630]] This is why the INR calculation uses the ratio of the patient’s PT to the local normal PT together with the reagent-specific ISI. [[K8 C1 s. 1630]]</p>
<p>A second problem arises in a patient whose baseline aPTT is already prolonged. [[K8 C1 s. 1630]] An inhibitor present before heparin can also change the clotting time while the drug effect is being monitored. [[K8 C1 s. 1630]] Anti-Xa testing can distinguish the functional effect of heparin from the confounding effect of the inhibitor. [[K8 C1 s. 1630]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-act">
<h2>How are the amount and the effect of heparin distinguished?</h2>
<p class="intro">At the bedside, functional clotting, heparin concentration, viscoelastic properties of the clot and platelet function can each be examined separately. [[K8 C1 s. 1631]] This may make it possible to monitor the response to blood components and haemostatic drugs without laboratory delay. [[K8 C1 s. 1631]]</p>
<div class="viz"><div class="viz-head"><h3>Activated clotting time · When does the sensor stop?</h3></div>
<div data-viz="kl34c_act"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Schematic illustration · [[K8 C1 s. 1631]]</p></div>
<p>The activated clotting time (ACT), developed by Hattersley in 1966 from the Lee–White whole-blood method, speeds up contact activation with celite (diatomaceous earth) or kaolin. [[K8 C1 s. 1631]] The device detects the clot automatically. [[K8 C1 s. 1631]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">System</th><th scope="col">Event that ends the timing</th></tr></thead><tbody>
<tr><td data-ad="Sistem">Hemochron Response</td><td data-ad="Süreyi sonlandıran olay">A glass tube containing a small magnet rotates slowly at 37 °C. [[K8 C1 s. 1631]] When fibrin catches the magnet and pulls it away from the proximity sensor, an alarm sounds. [[K8 C1 s. 1631]]</td></tr>
<tr><td data-ad="Sistem">Hepcon HMS Plus</td><td data-ad="Süreyi sonlandıran olay">The descent of a plunger that is continuously raised and lowered in blood and activator is slowed by the clot. [[K8 C1 s. 1631]] An optical sensor triggers the alarm. [[K8 C1 s. 1631]]</td></tr>
<tr><td data-ad="Sistem">i-STAT</td><td data-ad="Süreyi sonlandıran olay">With electrochemical ACT, a single measurement may be sufficiently precise. [[K8 C1 s. 1631]] With conventional measurement, repetition improves precision. [[K8 C1 s. 1631]]</td></tr>
</tbody></table>
<p>The book gives a normal ACT of 107 ± 13 s. [[K8 C1 s. 1631]] Heparin and other anticoagulants prolong this test of the intrinsic and common pathways. [[K8 C1 s. 1631]] The book states that platelet function defects and thrombocytopenia do not affect the ACT. [[K8 C1 s. 1631]]</p>
<p>The ACT, which is simple and inexpensive, responds linearly at high heparin concentrations, but values above 600 s fall outside the linear range. [[K8 C1 s. 1631]] Sensitivity is poor at low concentrations, and reproducibility is poor in general. [[K8 C1 s. 1631]] Haemodilution or hypothermia can give falsely high results. [[K8 C1 s. 1631]]</p>
<div class="viz"><div class="viz-head"><h3>Protamine titration · Which sample clots first?</h3></div>
<div data-viz="kl34c_titre"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Schematic illustration · [[K8 C1 s. 1631]]</p></div>
<p>A 1 mg dose of strongly basic, polycationic protamine inhibits 1 mg of heparin (about 100 units). [[K8 C1 s. 1631]] This ratio is the basis of the most commonly used bedside method of measuring heparin concentration. [[K8 C1 s. 1631]]</p>
<p>Progressively larger amounts of protamine are added to samples taken from the same blood. [[K8 C1 s. 1631]] Until the amount of heparin is exceeded the clotting time shortens, and the tube in which the amounts are closest clots first. [[K8 C1 s. 1631]] Hepcon can perform this comparison automatically. [[K8 C1 s. 1631]]</p>
<p>If the patient’s titration curve stays constant throughout the operation, the heparin needed for a target concentration, or the protamine needed for reversal, can be calculated. [[K8 C1 s. 1631]] The method is sensitive to low concentrations and is not affected by hypothermia or haemodilution. [[K8 C1 s. 1631]] In a homozygous AT defect, an adequate heparin level may mask an inadequate anticoagulant response. [[K8 C1 s. 1631]]</p>
<details class="kl34c-okuma"><summary>Why can heparin concentration be measured separately when the ACT is prolonged?</summary>
<p>The ACT gives the time until a clot is detected. [[K8 C1 s. 1631]] In the Hemochron, for example, the end point is the magnet becoming caught in fibrin. [[K8 C1 s. 1631]] Protamine titration on the same sample instead looks for the amount of protamine that best balances the heparin. [[K8 C1 s. 1631]]</p>
<p>In hypothermia or haemodilution the ACT can be high, whereas the concentration measured by protamine titration is independent of these two factors. [[K8 C1 s. 1631]] The sensitivity of titration is also preserved at low heparin concentrations. [[K8 C1 s. 1631]] This separates the two methods especially in the range where the ACT is least sensitive. [[K8 C1 s. 1631]]</p>
<p>A mismatch in the opposite direction is also possible. [[K8 C1 s. 1631]] Although heparin is present in the blood, the patient’s AT function may be severely impaired from birth. [[K8 C1 s. 1631]] The amount measured by titration alone cannot confirm that the expected anticoagulation has been achieved. [[K8 C1 s. 1631]]</p>
<p>This distinction becomes important when assessing an inadequate heparin response during cardiopulmonary bypass (CPB). [[K8 C1 s. 1636]] If the cause of resistance is AT deficiency, replacing what is missing may correct the response, whereas simply increasing the heparin dose is often not enough. [[K8 C1 s. 1636]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-cihaz">
<h2>From blood sample to electrical signal</h2>
<p class="intro">Mechanical changes, from the first fibrin strand to clot retraction and fibrinolysis, can be followed on the same recording. [[K8 C1 s. 1631]]</p>
<div class="viz"><div class="viz-head"><h3>TEG 5000 · Follow the movement from cup to recorder</h3></div>
<div data-viz="kl34c_cihaz"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Schematic illustration · [[K8 C1 s. 1631–1632]]</p></div>
<p>The method was developed in the 1940s. Modern TEG and rotational thromboelastometry (ROTEM) evolved from Hartert’s 1948 thromboelastograph. [[K8 C1 s. 1631]] In the TEG 5000, 0.35 mL of blood is placed in a disposable cup. [[K8 C1 s. 1631]] The cup rotates through about 5° at 37 °C. [[K8 C1 s. 1631]]</p>
<p>Kaolin or celite starts clotting. [[K8 C1 s. 1631]] As fibrin and platelets grip the pin immersed in the blood, the movement of the cup reaches the electronic recorder through the torsion wire. [[K8 C1 s. 1631]]</p>
<p>ROTEM measures viscoelastic change in whole blood with different activators. [[K8 C1 s. 1632]] Sonoclot, by contrast, immerses a probe vibrating at high frequency in 0.4 mL of blood. [[K8 C1 s. 1632]] As the clot develops, resistance to movement increases and a characteristic electrical trace is produced. [[K8 C1 s. 1632]] This trace allows the ACT to be calculated and clot strength and fibrinolysis to be assessed. [[K8 C1 s. 1632]]</p>
<details class="kl34c-okuma"><summary>Compare the mechanical signal of the three devices</summary>
<p>In the figure, first find the electronic recorder at the top, then the thin wire and the pin at the end of the wire. [[K8 C1 s. 1631]] Now follow it in the opposite direction. [[K8 C1 s. 1631]] The mechanical movement that starts the measurement comes from the cup, and the pin and wire carry this movement to the recorder. [[K8 C1 s. 1631]]</p>
<p>The blood sample forms the link between the rotation of the cup and the recording of this movement. [[K8 C1 s. 1631]] At the start the pin is merely immersed in blood. [[K8 C1 s. 1631]] When the developing fibrin and platelet plug grips the pin, the movement of the cup can be transmitted to the wire. [[K8 C1 s. 1631]]</p>
<p>For Sonoclot, consider the same question in relation to the probe. [[K8 C1 s. 1632]] Here the vibration is already present, and clot development makes the movement of the probe progressively harder. [[K8 C1 s. 1632]] The electrical trace drawn by the device reflects the change in the sample’s resistance to this movement. [[K8 C1 s. 1632]]</p>
<p>In ROTEM the choice of activator is different. [[K8 C1 s. 1632]] When comparing the methods, therefore, find the common physiological phase and distinguish time, angle and firmness expressed in millimetres. [[K8 C1 s. 1632]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-iz">
<h2>Is the clot starting late, staying weak or dissolving early?</h2>
<p class="intro">In three kaolin-activated TEG 5000 samples, look at the first divergence, the widest opening, and whether the trace then narrows. [[K8 C1 s. 1633]]</p>
<div class="viz"><div class="viz-head"><h3>Figure 50.5 · Compare the three recordings on the same scale</h3></div>
<div data-viz="kl34c_iz"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">The curves are schematic. The α angle is shown separately. The measurements come from the sample traces. [[K8 C1 s. 1633]]</p></div>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">TEG measurement</th><th scope="col">Reference</th><th scope="col">Normal</th><th scope="col">Hypofibrinogenaemia</th><th scope="col">Hyperfibrinolysis</th></tr></thead><tbody>
<tr><td data-ad="TEG ölçümü">SP (min)</td><td data-ad="Referans">—</td><td data-ad="Normal">5.3</td><td data-ad="Hipofibrinojenemi">8.3</td><td data-ad="Hiperfibrinoliz">4.4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">R (min)</td><td data-ad="Referans">5–10</td><td data-ad="Normal">5.8</td><td data-ad="Hipofibrinojenemi">9.2</td><td data-ad="Hiperfibrinoliz">5.9 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">K (min)</td><td data-ad="Referans">1–3</td><td data-ad="Normal">1.9</td><td data-ad="Hipofibrinojenemi">9.1</td><td data-ad="Hiperfibrinoliz">Not measurable [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">α (°)</td><td data-ad="Referans">53–72</td><td data-ad="Normal">65.2</td><td data-ad="Hipofibrinojenemi">31.1</td><td data-ad="Hiperfibrinoliz">24.4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">MA (mm)</td><td data-ad="Referans">50–70</td><td data-ad="Normal">55.9</td><td data-ad="Hipofibrinojenemi">30.9</td><td data-ad="Hiperfibrinoliz">7.7 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">G (K d/sc)</td><td data-ad="Referans">4.5–11.0</td><td data-ad="Normal">6.3</td><td data-ad="Hipofibrinojenemi">2.2</td><td data-ad="Hiperfibrinoliz">0.4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">EPL (%)</td><td data-ad="Referans">0–15</td><td data-ad="Normal">0</td><td data-ad="Hipofibrinojenemi">0</td><td data-ad="Hiperfibrinoliz">89.4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">LY30 (%)</td><td data-ad="Referans">0–8</td><td data-ad="Normal">0</td><td data-ad="Hipofibrinojenemi">0</td><td data-ad="Hiperfibrinoliz">89.4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">CI</td><td data-ad="Referans">−3–3</td><td data-ad="Normal">−0.5</td><td data-ad="Hipofibrinojenemi">−11.1</td><td data-ad="Hiperfibrinoliz">— [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">A (mm)</td><td data-ad="Referans">—</td><td data-ad="Normal">56.5</td><td data-ad="Hipofibrinojenemi">33.3</td><td data-ad="Hiperfibrinoliz">0.4 [[K8 C1 s. 1633]]</td></tr>
</tbody></table>
<div class="viz"><div class="viz-head"><h3>From trace to decision · Which finding raises which question?</h3></div>
<div data-viz="kl34c_yorum"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Schematic illustration · [[K8 C1 s. 1631–1633]] [[K8 C1 s. 1636]] [[K8 C1 s. 1638–1639]]</p></div>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Phase</th><th scope="col">Reading in TEG and ROTEM</th></tr></thead><tbody>
<tr><td data-ad="Evre">Initiation</td><td data-ad="TEG ve ROTEM’de okuma">The TEG reaction time R is the time until the first clot. [[K8 C1 s. 1631]] Prolongation may be due to deficiency of one or more factors or to an inhibitor such as heparin. [[K8 C1 s. 1632]] In ROTEM the clotting time (CT) is given in seconds. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Evre">Propagation</td><td data-ad="TEG ve ROTEM’de okuma">In TEG, K and the α angle reflect the rate of clot development. [[K8 C1 s. 1632]] Factor deficiency or heparin can slow development. [[K8 C1 s. 1632]] In ROTEM, the clot formation time (CFT) in seconds and the α angle in degrees describe this phase. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Evre">Firmness</td><td data-ad="TEG ve ROTEM’de okuma">The TEG maximum amplitude (MA) shows clot strength. [[K8 C1 s. 1632]] Low fibrinogen or a reduced platelet count or function can lower the MA. [[K8 C1 s. 1632]] In ROTEM the maximum clot firmness (MCF) is measured in mm. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Evre">Breakdown</td><td data-ad="TEG ve ROTEM’de okuma">In ROTEM the lysis time (LT) is expressed in seconds. [[K8 C1 s. 1632]] In the TEG example, LY30 rises to 89.4% with hyperfibrinolysis, whereas it is 0% in the normal recording. [[K8 C1 s. 1633]]</td></tr>
</tbody></table>
<p>By changing the activators, the contributions of fibrin and platelets to strength can be separated. [[K8 C1 s. 1632]] TEG results cannot be converted directly into equivalent standard laboratory test results. [[K8 C1 s. 1631]]</p>
<p>Excessive fibrinolysis in liver transplantation or cardiac surgery can be seen in real time. [[K8 C1 s. 1632]] The trace helps to distinguish surgical bleeding from coagulopathy, and when it is included in a diagnostic algorithm both methods can reduce the need for transfusion. [[K8 C1 s. 1632]]</p>
<p>The non-specificity of abnormal patterns and the difficulty of qualitative interpretation limit its use. [[K8 C1 s. 1632]] Automation makes interpretation easier and improves reproducibility. [[K8 C1 s. 1632]]</p>
<div class="note plain"><b>Limits of interpretation</b> · In hypofibrinogenaemia, some centres use fibrinogen concentrate guided by viscoelastic measurement. [[K8 C1 s. 1639]] If a UFH effect is confirmed, protamine can reverse it. [[K8 C1 s. 1636]] If fibrinolysis is to be suppressed, the target of tranexamic acid is plasminogen. [[K8 C1 s. 1638]] The values in Figure 50.5 come from sample traces. [[K8 C1 s. 1633]]</div>
<details class="kl34c-okuma"><summary>How would you tell the three recordings apart with their names hidden?</summary>
<p>First read only the R row. [[K8 C1 s. 1633]] In all three recordings the value lies in the 5–10 min range. [[K8 C1 s. 1633]] The 5.8 min of the normal sample and the 5.9 min of hyperfibrinolysis are almost identical. [[K8 C1 s. 1633]] The marked difference between these two appears after the first clot has formed. [[K8 C1 s. 1633]]</p>
<p>In the normal sample, K is within the reference range at 1.9 min. [[K8 C1 s. 1633]] In the hypofibrinogenaemia sample, K rises to 9.1 min while the angle is 31.1° instead of 65.2°. [[K8 C1 s. 1633]] In the drawing you can see the same change as the upper and lower limbs moving apart more slowly. [[K8 C1 s. 1633]]</p>
<p>Next compare the widest region. [[K8 C1 s. 1633]] The MA is 55.9 mm in the normal recording and 30.9 mm in the low-fibrinogen sample. [[K8 C1 s. 1633]] The second trace stays narrower, but LY30 is zero in both. [[K8 C1 s. 1633]] These two recordings show that a low maximum width and rapid breakdown are not the same finding. [[K8 C1 s. 1633]]</p>
<p>In the last sample the maximum opening is only 7.7 mm. [[K8 C1 s. 1633]] There is no numerical result for K. [[K8 C1 s. 1633]] Reading the 0.4 mm in the device’s A row together with the 89.4% in the LY30 row explains why the opening seen briefly disappears. [[K8 C1 s. 1633]]</p>
<p>Now go back from the result to the likely cause. [[K8 C1 s. 1632]] If you knew only the MA, a reduced platelet count or impaired platelet function would be possible as well as low fibrinogen. [[K8 C1 s. 1632]] The clinical value of measuring with different activators is that these two contributions can be tested separately. [[K8 C1 s. 1632]]</p>
<p>In cardiac surgery or liver transplantation, one can investigate whether ongoing bleeding comes from a surgical source or from coagulopathy. [[K8 C1 s. 1632]] The finding of real-time breakdown is useful in this distinction. [[K8 C1 s. 1632]] Because an abnormal shape can have more than one cause, it is important to interpret it within a diagnostic algorithm. [[K8 C1 s. 1632]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-trombosit">
<h2>Does the platelet count show function?</h2>
<p class="intro">Automated counting is optical or impedance based. [[K8 C1 s. 1630]] Although no exact optimum count has been defined, ≥100,000/µL is often associated with normal haemostasis. [[K8 C1 s. 1630]]</p>
<div class="viz"><div class="viz-head"><h3>Aggregation and closure · How does the measured signal change?</h3></div>
<div data-viz="kl34c_trombosit"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Schematic illustration · [[K8 C1 s. 1632]]</p></div>
<p>An unexpectedly low count needs confirmation with a blood film. [[K8 C1 s. 1630]] Dilution of the sample or platelet clumping can cause a falsely low count. [[K8 C1 s. 1630]]</p>
<p>The bleeding time test is time-consuming, has poor reproducibility and can leave a scar. [[K8 C1 s. 1630–1631]] Skin temperature and thickness, age, ethnic origin and the site of measurement affect the result. [[K8 C1 s. 1631]] Because it predicts bleeding poorly, it is not recommended for preoperative screening. [[K8 C1 s. 1631]]</p>
<p>A hereditary or acquired defect may lie in the adhesion and aggregation receptors, the granules, the intracellular activation pathways or the phospholipid membrane. [[K8 C1 s. 1632]] Without standard quality control, local donor blood is needed to establish the normal range. [[K8 C1 s. 1632]] During collection, transport, storage and processing, platelets can easily be activated or desensitised. [[K8 C1 s. 1632]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Method</th><th scope="col">Sample, signal and interpretation</th></tr></thead><tbody>
<tr><td data-ad="Yöntem">Optical aggregometry</td><td data-ad="Örnek, sinyal ve yorum">In the gold standard developed in the 1960s, platelet-rich plasma separated by centrifugation lies at 37 °C between a light source and a photocell. [[K8 C1 s. 1632]] With adrenaline, ADP, collagen or ristocetin, aggregation reduces turbidity and increases light transmission. [[K8 C1 s. 1632]] The speed and amplitude of the responses distinguish particular defects. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Yöntem">Whole-blood aggregometry</td><td data-ad="Örnek, sinyal ve yorum">It bypasses plasma preparation and includes the effect of red cells and plasma proteins. [[K8 C1 s. 1632]] With an agonist, impedance rises as platelets adhere to platinum electrodes. [[K8 C1 s. 1632]] The multichannel Multiplate monitors defects and antiplatelet therapy. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Yöntem">Flow cytometry</td><td data-ad="Örnek, sinyal ve yorum">Fluorescently labelled antibodies allow sensitive assessment of platelet activation, responses and surface receptors. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Yöntem">Platelet mapping with TEG</td><td data-ad="Örnek, sinyal ve yorum">The sensitivity and specificity of TEG and ROTEM alone are limited. [[K8 C1 s. 1632]] Mapping uses viscoelastic testing to measure drug-induced platelet inhibition and shows acceptable agreement with optical aggregometry. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Yöntem">PFA-100</td><td data-ad="Örnek, sinyal ve yorum">Under high shear force it mimics small-vessel injury with ADP or adrenaline. [[K8 C1 s. 1632]] It measures the time for the plug to close the aperture. [[K8 C1 s. 1632]] It can identify defects related to von Willebrand factor (vWF) and loss of function due to aspirin. [[K8 C1 s. 1632]] Thrombocytopenia and haemodilution affect the result. [[K8 C1 s. 1632]]</td></tr>
</tbody></table>
<p>Although laboratory methods are regarded as the standard of care, they are expensive and time-consuming. [[K8 C1 s. 1632]] The PFA-100, which has replaced the bleeding time in the assessment of primary haemostasis, can speed up diagnosis and classification when it is included in standard screening. [[K8 C1 s. 1632]]</p>
<p>The same sample can be classified by different devices anywhere from severe defect to normal function. [[K8 C1 s. 1632]] Check the method, its strengths and weaknesses, the quality requirements, and whether whole blood, plasma or processed platelets are used. [[K8 C1 s. 1632]] Point-of-care results may therefore not agree with the laboratory. [[K8 C1 s. 1632–1634]] Reagent sensitivity may vary with the manufacturer and the product. [[K8 C1 s. 1634]]</p>
<details class="kl34c-okuma"><summary>Why does platelet aggregation increase light transmission in one method and electrical resistance in the other?</summary>
<p>In the optical method, picture the photocell opposite the source. [[K8 C1 s. 1632]] At the start, the dispersed platelets in the plasma make the sample turbid. [[K8 C1 s. 1632]] When an agonist is added, turbidity falls as clumping increases and more light reaches the other side. [[K8 C1 s. 1632]]</p>
<p>Several responses are obtained with different agonists. [[K8 C1 s. 1632]] How quickly the response to different stimuli develops and how large it becomes are assessed together. [[K8 C1 s. 1632]] In this way response patterns associated with particular functional defects can emerge. [[K8 C1 s. 1632]]</p>
<p>In Multiplate the same process takes place on electrodes. [[K8 C1 s. 1632]] Platelets in whole blood are activated by the agonist and adhere more to the platinum surface. [[K8 C1 s. 1632]] The measured impedance rises over time, and the effects of red cells and plasma proteins are also preserved. [[K8 C1 s. 1632]]</p>
<p>In the PFA-100 the end point changes. [[K8 C1 s. 1632]] Because the time needed to close a small aperture is measured, the platelet count and the degree of dilution in the sample can also affect the result. [[K8 C1 s. 1632]] When choosing a method, therefore, you need to know which component is being measured. [[K8 C1 s. 1632]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-anti">
<h2>Where is the bridge between platelets cut?</h2>
<p class="intro">In coronary or cerebral atherosclerosis and in vascular thrombosis, antithrombotics reduce clot formation. [[K8 C1 s. 1634]] Antiplatelet drugs can suppress adhesion to damaged endothelium or to the clot, and aggregation, reversibly or permanently. [[K8 C1 s. 1634]]</p>
<div class="viz"><div class="viz-head"><h3>COX, P2Y12 and GPIIb/IIIa · Change the link</h3></div>
<div data-viz="kl34c_anti"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Schematic illustration · [[K8 C1 s. 1634–1635]]</p></div>
<p>The three main targets are cyclo-oxygenase (COX), P2Y12 and glycoprotein IIb/IIIa. [[K8 C1 s. 1634]] Phosphodiesterase, protease-activated receptor 1, adenosine reuptake and thromboxane are also targets of other drugs. [[K8 C1 s. 1634]]</p>
<h3>Drug map · Table 50.1</h3>
<p>The book groups drugs into those that alter the platelet response, those that suppress coagulation, those that dissolve the clot and those that help to control bleeding. [[K8 C1 s. 1634]] Examples encountered in the perioperative period follow. [[K8 C1 s. 1634]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Target or class</th><th scope="col">Examples</th></tr></thead><tbody>
<tr><td data-ad="Hedef veya sınıf">COX</td><td data-ad="Örnekler">Aspirin and other NSAIDs [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">P2Y12</td><td data-ad="Örnekler">Ticlopidine, clopidogrel, prasugrel, cangrelor and ticagrelor [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">GPIIb/IIIa</td><td data-ad="Örnekler">Abciximab, eptifibatide and tirofiban [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Vitamin K antagonism</td><td data-ad="Örnekler">Warfarin [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Heparin group</td><td data-ad="Örnekler">UFH, LMWH and fondaparinux [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Direct thrombin inhibition</td><td data-ad="Örnekler">Intravenous argatroban and bivalirudin, subcutaneous desirudin, oral dabigatran [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Xa inhibition</td><td data-ad="Örnekler">Rivaroxaban, apixaban and edoxaban [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Fibrin-specific thrombolysis</td><td data-ad="Örnekler">Alteplase, reteplase and tenecteplase [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Non-fibrin-specific thrombolysis</td><td data-ad="Örnekler">Streptokinase [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Antifibrinolytic lysine analogues</td><td data-ad="Örnekler">Tranexamic acid and epsilon-aminocaproic acid [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Factor replacement</td><td data-ad="Örnekler">Recombinant VIIa, VIII–vWF, three- or four-factor PCC, activated PCC (FEIBA) and fibrinogen concentrates [[K8 C1 s. 1634]]</td></tr>
</tbody></table>
<h3>Aspirin and other non-steroidal anti-inflammatory drugs (NSAIDs)</h3>
<p>COX-1 protects the gastric mucosa and renal blood flow, and starts thromboxane A₂ (TXA₂) production for aggregation. [[K8 C1 s. 1634]] COX-2 produces the prostaglandins involved in pain and inflammation. [[K8 C1 s. 1634]]</p>
<p>Aspirin is non-selective; by attaching an acetyl group to the serine of COX-1 it irreversibly stops TXA₂ synthesis. [[K8 C1 s. 1634]] According to the book, COX-2 is about 170 times less sensitive, and the two isoenzymes are suppressed together only at high doses. [[K8 C1 s. 1634]]</p>
<p>The anucleate platelet cannot resynthesise COX-1. [[K8 C1 s. 1634]] Although the half-life of aspirin is 15–20 min, its effect lasts for the lifespan of the platelet, 7–10 days. [[K8 C1 s. 1634]] Megakaryocytes renew 10–12% of the pool each day, and with normal turnover haemostasis may recover 2–3 days after the last dose. [[K8 C1 s. 1634]]</p>
<p>More frequent aspirin dosing may be needed if platelet production increases in essential thrombocythaemia or platelet consumption accelerates during inflammation. [[K8 C1 s. 1634]] The book lists platelet transfusion as a possible option to reverse the effect of aspirin in an emergency. [[K8 C1 s. 1634]]</p>
<p>Most NSAIDs reversibly inhibit both COX isoforms and reduce fever, pain and aggregation. [[K8 C1 s. 1634]] After they are stopped, function usually returns within 3 days. [[K8 C1 s. 1634]] Selective COX-2 inhibitors such as celecoxib came into use in the 1990s to reduce gastrointestinal complications. [[K8 C1 s. 1634]]</p>
<p>Because platelets do not synthesise COX-2, selective inhibitors do not impair platelet function. [[K8 C1 s. 1635]] Suppression of prostacyclin (PGI₂) while TXA₂ is preserved may explain thrombosis and the observed cardiovascular risk. [[K8 C1 s. 1635]] After weighing benefit and risk, the book recommends the lowest effective dose, for pain only. [[K8 C1 s. 1635]]</p>
<h3>ADP signalling and the final binding step</h3>
<p>P2Y12 antagonism limits GPIIb/IIIa-mediated adhesion and aggregation on the surface of the activated platelet. [[K8 C1 s. 1635]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Drug</th><th scope="col">Clinical difference</th></tr></thead><tbody>
<tr><td data-ad="İlaç">Ticlopidine, clopidogrel, prasugrel</td><td data-ad="Klinik fark">These thienopyridines are prodrugs activated in the liver. [[K8 C1 s. 1635]] The active metabolite irreversibly blocks the ADP binding site. [[K8 C1 s. 1635]] Function returns 7 days after clopidogrel is stopped and 14–21 days after ticlopidine. [[K8 C1 s. 1635]]</td></tr>
<tr><td data-ad="İlaç">Clopidogrel</td><td data-ad="Klinik fark">It is the most commonly prescribed drug of the group. [[K8 C1 s. 1635]] Because activation by CYP2C19 and intestinal permeability and bioavailability through ABCB1 vary, the ADP response differs. [[K8 C1 s. 1635]] Low enzyme and transporter activity is associated with more major cardiovascular events. [[K8 C1 s. 1635]]</td></tr>
<tr><td data-ad="İlaç">Ticagrelor</td><td data-ad="Klinik fark">By binding to a different site it reversibly alters the shape of the receptor. [[K8 C1 s. 1635]] Both the drug and its metabolite are active. [[K8 C1 s. 1635]] The book states that genetic polymorphism does not affect ticagrelor. [[K8 C1 s. 1635]] Because of its short action, twice-daily dosing may offer an advantage before surgery. [[K8 C1 s. 1635]]</td></tr>
<tr><td data-ad="İlaç">Cangrelor</td><td data-ad="Klinik fark">The only member of the group that can be given intravenously (IV), it reversibly alters the receptor shape and blocks the ADP response. [[K8 C1 s. 1635]] It was approved in 2015 for percutaneous coronary intervention (PCI) in adults. [[K8 C1 s. 1635]] It acts within seconds, and function returns 60 min after it is stopped. [[K8 C1 s. 1635]] It may be useful for bridging in patients with a drug-eluting stent. [[K8 C1 s. 1635]]</td></tr>
</tbody></table>
<p>The FDA has drawn attention to the risk of clopidogrel failure in patients with low CYP2C19 activity (approximately 14% of patients) and to the possible benefit of genotyping before treatment. [[K8 C1 s. 1635]]</p>
<h3>GPIIb/IIIa antagonists</h3>
<p>Abciximab, eptifibatide and tirofiban prevent the binding of vWF and fibrinogen to the activated platelet. [[K8 C1 s. 1635]] The aims of IV use are to stop existing arterial thrombosis and to prevent occlusive thrombus and restenosis by reducing excessive activation in the diseased vessel. [[K8 C1 s. 1635]]</p>
<p>They were often used after balloon angioplasty because of concern about acute occlusion. [[K8 C1 s. 1635]] Stents, P2Y12 antagonists and the risk of bleeding have reduced routine use. [[K8 C1 s. 1635]] The book highlights their use when angiographic risk is high or when the loading doses of dual antiplatelet therapy have yet to take effect. [[K8 C1 s. 1635]]</p>
<p>Although the plasma half-life of abciximab is about 10 min, its effect extends beyond the infusion. [[K8 C1 s. 1635]] Rarely, severe thrombocytopenia can develop immediately after administration. [[K8 C1 s. 1635]] The frequency of mild thrombocytopenia (&lt;100 × 10⁹/L) was 4.2% with the drug and 2.0% in controls (p&lt;0.001). [[K8 C1 s. 1635]]</p>
<details class="kl34c-okuma"><summary>Why does platelet function not return immediately when the drug is stopped?</summary>
<p>In the aspirin example there are three separate time scales. [[K8 C1 s. 1634]] The half-life of the drug in plasma is measured in minutes, the lifespan of the affected platelet in days. [[K8 C1 s. 1634]] Recovery of haemostasis, in turn, depends on how quickly new functioning platelets join the circulation. [[K8 C1 s. 1634]]</p>
<p>That haemostasis can recover within 2–3 days with normal production does not mean that all circulating platelets are renewed in that time. [[K8 C1 s. 1634]] A platelet exposed to aspirin cannot regenerate its own COX-1 and remains affected for its lifespan. [[K8 C1 s. 1634]]</p>
<p>In the P2Y12 group, first ask whether the binding is reversible. [[K8 C1 s. 1635]] With thienopyridines, the active metabolite permanently affects the ADP site of the receptor. [[K8 C1 s. 1635]] Ticagrelor and cangrelor, in contrast, bind differently and reversibly change the structure of the receptor. [[K8 C1 s. 1635]]</p>
<p>The second question is what the drug needs in order to become active. [[K8 C1 s. 1635]] Both intestinal absorption and hepatic activation of clopidogrel vary. [[K8 C1 s. 1635]] Because ticagrelor itself is also active, the book emphasises that the same genetic variability does not determine its effect. [[K8 C1 s. 1635]]</p>
<p>In the GPIIb/IIIa group the target is different. [[K8 C1 s. 1635]] The site on the surface of the activated platelet to which fibrinogen and vWF can bind is blocked. [[K8 C1 s. 1635]] The short plasma half-life of abciximab does not mean that platelet function will return immediately when the infusion ends. [[K8 C1 s. 1635]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-hep">
<h2>Which drug needs AT?</h2>
<p class="intro">Heparin acts through AT, whereas direct thrombin inhibitors (DTIs) inhibit free and fibrin-bound thrombin without a cofactor. [[K8 C1 s. 1636]]</p>
<div class="viz"><div class="viz-head"><h3>Chain length, thrombin and Xa · What does protamine reverse?</h3></div>
<div data-viz="kl34c_hep"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Schematic illustration · [[K8 C1 s. 1636]]</p></div>
<h3>Why is warfarin slow to act?</h3>
<p>Warfarin, a widely used oral VKA in the USA, inhibits the vitamin K-dependent carboxylation of factors II, VII and IX and proteins C and S. [[K8 C1 s. 1635]] Synthesis of factor X is also vitamin K dependent. [[K8 C1 s. 1630]] Warfarin reduces venous and arterial thromboembolism, and the book highlights its use in patients with valvular atrial fibrillation (AF) or mechanical heart valves. [[K8 C1 s. 1635]]</p>
<p>Because the half-life of warfarin is 40 h and that of factor II, the longest-lived factor, is about 60 h, the full effect takes 3–4 days. [[K8 C1 s. 1635]] In patients at high risk of thrombosis, bridging with unfractionated heparin (UFH) or LMWH is usually needed until the target INR is reached. [[K8 C1 s. 1635]]</p>
<p>When protein C falls early, transient hypercoagulability, thrombosis or skin necrosis can occur at the start. [[K8 C1 s. 1635]] The book gives the half-life of protein C as 3–6 h. [[K8 C1 s. 1635]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Monitoring</th><th scope="col">Comment</th></tr></thead><tbody>
<tr><td data-ad="İzlem">INR</td><td data-ad="Yorum">The general target is 2.0–3.0, and for mechanical valves the range given in the book is 2.5–3.5. [[K8 C1 s. 1635]] The INR is not calibrated for failure due to liver disease and is not suitable for monitoring other anticoagulants. [[K8 C1 s. 1635]]</td></tr>
<tr><td data-ad="İzlem">Therapeutic range</td><td data-ad="Yorum">A narrow window, drug interactions, individual differences and frequent measurement make adherence difficult. [[K8 C1 s. 1635]] In AF the time in therapeutic range has been reported as 65% ± 20%. [[K8 C1 s. 1635]]</td></tr>
</tbody></table>
<p>Genetic variants in CYP2C9 affect warfarin metabolism. [[K8 C1 s. 1635]] Variants in VKORC1, in turn, affect production of the epoxide reductase that reduces oxidised vitamin K. [[K8 C1 s. 1636]] In meta-analyses, pharmacogenetic testing did not reduce bleeding or thromboembolism. [[K8 C1 s. 1636]] The book limits testing to persistently out-of-range INR or adverse effects during treatment. [[K8 C1 s. 1636]]</p>
<h3>UFH and resistance</h3>
<p>UFH, obtained from porcine or bovine intestine, consists of polysaccharides of variable length (mean 15,000 daltons, 35–45 units). [[K8 C1 s. 1636]] Through AT it inhibits thrombin (IIa) and Xa. [[K8 C1 s. 1636]] Its half-life is short, it is fully reversible with protamine, and it does not dissolve an existing clot. [[K8 C1 s. 1636]]</p>
<p>In cardiac surgery the book reports a full dose of 300–400 U/kg as an IV bolus. [[K8 C1 s. 1636]] The book gives the ACT threshold that must be exceeded to begin CPB as 400–480 s. [[K8 C1 s. 1636]] The frequency of heparin resistance on CPB has been reported as 21%. [[K8 C1 s. 1636]]</p>
<p>When AT is reduced because of a genetic deficiency or prolonged heparin use, increasing the heparin is often ineffective. [[K8 C1 s. 1636]] Fresh frozen plasma (FFP) or AT concentrate can correct the level and the response. [[K8 C1 s. 1636]] Increased heparin clearance, binding proteins, fibrinogen and VIII may also contribute to resistance. [[K8 C1 s. 1636]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Feature</th><th scope="col">LMWH</th><th scope="col">Fondaparinux</th></tr></thead><tbody>
<tr><td data-ad="Özellik">Structure</td><td data-ad="DMAH">Fragments of UFH, mean 4,000 daltons and 15 saccharides</td><td data-ad="Fondaparinuks">Synthetic pentasaccharide of the AT-binding site, 1,700 daltons [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="Özellik">Administration</td><td data-ad="DMAH">With a longer half-life than UFH it can be given subcutaneously once or twice daily. [[K8 C1 s. 1636]] Because of renal excretion, its half-life is prolonged in renal failure. [[K8 C1 s. 1636]]</td><td data-ad="Fondaparinuks">With a half-life of 17–21 h it can be given once daily. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="Özellik">Protamine</td><td data-ad="DMAH">More than 14 saccharides are needed for binding. [[K8 C1 s. 1636]] It neutralises the larger fragments but cannot completely remove the anti-Xa effect. [[K8 C1 s. 1636]]</td><td data-ad="Fondaparinuks">Ineffective because of the five units. [[K8 C1 s. 1636]]</td></tr>
</tbody></table>
<p>About 25–50% of LMWH molecules, with at least 18 saccharides, can inhibit both Xa and thrombin. [[K8 C1 s. 1636]] The remaining 50–75% are shorter and inhibit only Xa. [[K8 C1 s. 1636]]</p>
<p>Both drugs produce more selective Xa inhibition through AT. [[K8 C1 s. 1636]] According to the book, the aPTT is unchanged and routine coagulation testing is usually unnecessary. [[K8 C1 s. 1636]] Anti-Xa may be needed where the level is unpredictable, such as renal failure, pregnancy, or weight &lt;50 kg or &gt;80 kg. [[K8 C1 s. 1636]]</p>
<p>Because the PF4–heparin antigen requires at least 8–10 units, heparin-induced thrombocytopenia (HIT) is not expected with fondaparinux, although the book reports eight possible cases. [[K8 C1 s. 1636]] Although there is no FDA approval for HIT, favourable experience such as less bleeding than with DTIs has been described. [[K8 C1 s. 1636]]</p>
<h3>Parenteral direct thrombin inhibitors</h3>
<p>Heparin acts only on free thrombin. [[K8 C1 s. 1636]] Because DTIs bind less to other plasma proteins, their effects are more predictable and they do not cause immune thrombocytopenia. [[K8 C1 s. 1636]] Hirudin occurs naturally in the leech; argatroban and bivalirudin are synthetic. [[K8 C1 s. 1636]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Drug</th><th scope="col">Choice and monitoring</th></tr></thead><tbody>
<tr><td data-ad="İlaç">Argatroban</td><td data-ad="Seçim ve izlem">It binds reversibly to the active site of thrombin and has a half-life of 45 min. [[K8 C1 s. 1636]] Hepatic elimination may be an advantage in renal failure. [[K8 C1 s. 1636]] In patients with HIT, it is approved for the prevention and treatment of thrombosis and for anticoagulation during PCI. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="İlaç">Argatroban monitoring</td><td data-ad="Seçim ve izlem">During surgery the ACT or aPTT is monitored, and the target aPTT is 1.5–3 times baseline. [[K8 C1 s. 1636]] Argatroban also prolongs PT and raises the INR, complicating the switch to warfarin. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="İlaç">Bivalirudin</td><td data-ad="Seçim ve izlem">It is a 20-amino-acid analogue of hirudin and binds reversibly to thrombin. [[K8 C1 s. 1636]] It is broken down by proteolysis and has the shortest half-life of the IV DTIs discussed in the book. [[K8 C1 s. 1636]] Dose adjustment may be needed in renal impairment. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="İlaç">Choosing bivalirudin</td><td data-ad="Seçim ve izlem">In coronary angioplasty for unstable or post-infarction angina, less bleeding than with UFH has been reported. [[K8 C1 s. 1636]] When PCI is planned in a patient with HIT, it can be an alternative to heparin. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="İlaç">Desirudin</td><td data-ad="Seçim ve izlem">Approved in 2010, it appears in the book as the only DTI that can be given subcutaneously. [[K8 C1 s. 1636]] An open-label study of 16 patients with suspected HIT suggested that desirudin might be a less costly alternative to argatroban. [[K8 C1 s. 1636]] Given the predictable kinetics of desirudin, the book states that no dose adjustment or aPTT monitoring is needed if creatinine clearance is ≥30 mL/min. [[K8 C1 s. 1636]]</td></tr>
</tbody></table>
<h3>Direct oral anticoagulants (DOACs)</h3>
<p>Thanks to predictable drug response and fewer drug interactions, daily laboratory monitoring is often unnecessary. [[K8 C1 s. 1636–1637]] The book reports a shorter half-life and similar efficacy compared with warfarin. [[K8 C1 s. 1637]] The limited availability of specific reversal agents is a disadvantage. [[K8 C1 s. 1637]]</p>
<p>Many DOACs are approved for the prevention and treatment of venous thromboembolism after knee or hip replacement, for secondary prevention, and for stroke prevention in non-valvular AF. [[K8 C1 s. 1637]] The book gives secondary prevention after acute coronary syndrome, elective PCI and thrombus prevention in mechanical valves as areas of research. [[K8 C1 s. 1637]] Favourable early findings rest on preclinical studies. [[K8 C1 s. 1637]]</p>
<p>In a meta-analysis of phase II and III trials in AF, compared with VKA the relative risk (RR) for major bleeding is 0.86 (95% confidence interval [CI] 0.72–1.02) and for intracranial bleeding 0.46 (95% CI 0.39–0.56). [[K8 C1 s. 1637]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Target</th><th scope="col">Efficacy and laboratory</th></tr></thead><tbody>
<tr><td data-ad="Hedef">Thrombin · Dabigatran</td><td data-ad="Etkinlik ve laboratuvar">It is the first new oral agent to be approved for stroke prevention in non-valvular AF after warfarin. [[K8 C1 s. 1637]] The book compares dabigatran 150 mg twice daily with warfarin at a target INR of 2.0–3.0. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Hedef">Bleeding and elimination</td><td data-ad="Etkinlik ve laboratuvar">According to the book, bleeding risk was similar, while major gastrointestinal bleeding was more frequent and intracranial bleeding less frequent. [[K8 C1 s. 1637]] Because of renal excretion, the book mentions dose reduction for creatinine clearance ≤30 mL/min. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Hedef">Measuring dabigatran</td><td data-ad="Etkinlik ve laboratuvar">As the book notes, there is no ideal monitoring test. [[K8 C1 s. 1637]] Quantification with the aPTT is unreliable; in the text &gt;200 ng/mL is given as a very high level. [[K8 C1 s. 1637]] The thrombin time is sensitive to its presence but does not give the amount. [[K8 C1 s. 1637]] The diluted thrombin time and the ecarin clotting time give a linear response at clinical levels. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Hedef">Active site of factor Xa · Rivaroxaban, apixaban, edoxaban</td><td data-ad="Etkinlik ve laboratuvar">Compared with warfarin they have been associated with fewer strokes, emboli, intracranial bleeds and deaths from all causes. [[K8 C1 s. 1637]] In AF, major bleeding and stroke are less frequent with apixaban. [[K8 C1 s. 1637]] Anti-Xa measurement must be calibrated separately for each drug. [[K8 C1 s. 1637]]</td></tr>
</tbody></table>
<div class="note plain"><b>Atlas note</b> · Miller mentions dose reduction for dabigatran. [[K8 C1 s. 1637]] According to the European product information, dabigatran is contraindicated in adults if creatinine clearance is &lt;30 mL/min or if there is a prosthetic heart valve requiring anticoagulation.</div>
<details class="kl34c-okuma"><summary>Which result can you trust when measuring anticoagulant effect?</summary>
<p>First determine whether the drug suppresses thrombin directly or through AT. [[K8 C1 s. 1636]] The UFH effect requires AT. [[K8 C1 s. 1636]] Argatroban and bivalirudin bind thrombin themselves, so in addition to free thrombin they can also inhibit fibrin-bound thrombin. [[K8 C1 s. 1636]]</p>
<p>Next, distinguish the two effects of chain length. [[K8 C1 s. 1636]] For the part of LMWH that can also inhibit thrombin, the limit is at least 18 saccharides. [[K8 C1 s. 1636]] The condition given for interaction with protamine is the presence of more than 14 saccharides. [[K8 C1 s. 1636]] These describe different interactions. [[K8 C1 s. 1636]]</p>
<p>The fact that fondaparinux consists of only five units explains two observations together. [[K8 C1 s. 1636]] It cannot interact adequately with protamine. [[K8 C1 s. 1636]] Nor does it reach the shortest chain needed to form an antigenic complex with PF4, so the probability of HIT is regarded as low. [[K8 C1 s. 1636]]</p>
<p>When switching from argatroban to warfarin, it becomes harder to interpret a rise in the INR. [[K8 C1 s. 1636]] Argatroban, which prolongs thrombin-mediated clotting, can prolong PT and thus raise the INR in addition to prolonging the aPTT or ACT monitored during treatment. [[K8 C1 s. 1636]]</p>
<p>If dabigatran is involved, ask two separate questions. [[K8 C1 s. 1637]] When investigating whether the drug is present in the sample, a sensitive thrombin time may be useful. [[K8 C1 s. 1637]] When investigating the amount, the diluted thrombin time or ecarin test, which gives a linear response at clinically relevant concentrations, is more suitable. [[K8 C1 s. 1637]]</p>
<p>With rivaroxaban, apixaban and edoxaban the target changes, so the measurement changes too. [[K8 C1 s. 1637]] The inhibited factor is Xa. [[K8 C1 s. 1637]] When an anti-Xa result is interpreted, the calibration used must be that of the drug the patient is taking. [[K8 C1 s. 1637]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-lizis">
<h2>When is dissolving the clot useful, and when is it risky?</h2>
<p class="intro">Most thrombolytics are serine proteases that convert plasminogen to plasmin. [[K8 C1 s. 1637]] Plasmin dissolves the clot by breaking down fibrinogen and fibrin. [[K8 C1 s. 1637]]</p>
<div class="viz"><div class="viz-head"><h3>Fibrin selectivity · Compare the clot with the circulation</h3></div>
<div data-viz="kl34c_lizis"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Schematic illustration · [[K8 C1 s. 1637]]</p></div>
<p>In acute myocardial infarction, ischaemic stroke, massive pulmonary embolism and arterial or venous thromboembolism, the drug can be given IV or directly at the site of occlusion. [[K8 C1 s. 1637]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Class</th><th scope="col">Effect</th></tr></thead><tbody>
<tr><td data-ad="Sınıf">Fibrin-specific</td><td data-ad="Etki">In the absence of fibrin, alteplase (tPA), reteplase and tenecteplase theoretically convert less plasminogen and consume less fibrinogen. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Sınıf">Non-fibrin-specific</td><td data-ad="Etki">Streptokinase, derived from haemolytic streptococci, produces systemic fibrinolysis. [[K8 C1 s. 1637]] It can cause sensitisation and allergy even when reused years later. [[K8 C1 s. 1637]] It is rarely used in the USA, and its low cost is an advantage in other countries. [[K8 C1 s. 1637]]</td></tr>
</tbody></table>
<p>Tissue plasminogen activators increase circulating fibrin degradation products and also inhibit platelet aggregation. [[K8 C1 s. 1637]] They therefore also show an anticoagulant effect. [[K8 C1 s. 1637]] The book regards surgery and puncture of non-compressible vessels as contraindicated for up to 10 days after thrombolysis. [[K8 C1 s. 1637]]</p>
<h3>Rapid screening · Table 50.2</h3>
<p>Miller describes a decision reached with a rapid history and examination, screening for absolute and relative contraindications, and the necessary laboratory investigations and consultations. [[K8 C1 s. 1637]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Class in the book</th><th scope="col">Findings</th></tr></thead><tbody>
<tr><td data-ad="Kitaptaki sınıf">Absolute</td><td data-ad="Bulgular">Vascular lesion, active bleeding, brain tumour or severe uncontrolled hypertension (systolic &gt;185 mmHg or diastolic &gt;110 mmHg). [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Kitaptaki sınıf">Absolute · Timing</td><td data-ad="Bulgular">Recent cranial surgery or trauma, ischaemic stroke less than 3 months earlier. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Kitaptaki sınıf">Relative</td><td data-ad="Bulgular">Active peptic ulcer, concurrent anticoagulant use, pregnancy, or ischaemic stroke more than 3 months earlier. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Kitaptaki sınıf">Relative · Past 3 weeks</td><td data-ad="Bulgular">Prolonged or traumatic cardiopulmonary resuscitation or major surgery. [[K8 C1 s. 1637]]</td></tr>
</tbody></table>
<h3>Three clinical situations</h3>
<ul>
<li>In haemodynamic instability due to pulmonary embolism, thrombolysis is indicated. [[K8 C1 s. 1637]] In massive embolism, death and recurrent thromboembolism with systemic therapy were 9.4% versus 19% (odds ratio [OR] 0.45, 95% CI 0.22–0.92). [[K8 C1 s. 1637]]</li>
<li>In ST-elevation myocardial infarction (STEMI), primary PCI is preferred if an experienced team can perform it within 2 h of arrival at the emergency department. [[K8 C1 s. 1637]] If access is limited, fibrinolysis is important. [[K8 C1 s. 1637]]</li>
</ul>
<ul>
<li>In STEMI, comparing &lt;2 h with &gt;4 h after onset of symptoms, 30-day mortality with early thrombolysis is 5.5% versus 9%. [[K8 C1 s. 1638]]</li>
<li>In ischaemic stroke the aim is to reduce morbidity and mortality through early reperfusion. [[K8 C1 s. 1638]] Alteplase is an option if it can be started within 4.5 h of onset. [[K8 C1 s. 1638]] Even if thrombolysis has been given, mechanical thrombectomy is considered. [[K8 C1 s. 1638]]</li>
</ul>
<details class="kl34c-okuma"><summary>From which event is time counted in the decision to give thrombolysis?</summary>
<p>For STEMI there are two separate comparisons in the book. [[K8 C1 s. 1637–1638]] When access to primary PCI is being discussed, the clock starts at the patient’s arrival at the emergency department. [[K8 C1 s. 1637]] What matters here is whether an experienced operator can perform the procedure within the first 2 h. [[K8 C1 s. 1637]]</p>
<p>In the mortality comparison of early and late thrombolysis, by contrast, the starting point is the onset of symptoms. [[K8 C1 s. 1638]] The result compares the 30-day mortality of those given a thrombolytic before the first 2 h had passed with those given it after 4 h had passed. [[K8 C1 s. 1638]]</p>
<p>In ischaemic stroke too, the starting point is the onset of symptoms. [[K8 C1 s. 1638]] When the alteplase option is being assessed, it matters that treatment can be started within 4.5 h. [[K8 C1 s. 1638]] The aim of treatment is to restore blood flow to the ischaemic tissue. [[K8 C1 s. 1638]]</p>
<p>In screening for contraindications, also distinguish the type of recent event. [[K8 C1 s. 1637]] The column into which a previous ischaemic stroke falls is judged in months, whereas a history of prolonged or traumatic resuscitation and major surgery is judged in weeks. [[K8 C1 s. 1637]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-txa">
<h2>Why is timing decisive with tranexamic acid?</h2>
<p class="intro">In a CRASH-2 subgroup analysis in trauma, the risk of death from bleeding with tranexamic acid (TXA) was reduced within the first 3 h and increased with later administration. [[K8 C1 s. 1638]]</p>
<div class="viz"><div class="viz-head"><h3>CRASH-2 · Relative risk and 95% CI by time of administration</h3></div>
<div data-viz="kl34c_txa"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Schematic illustration · [[K8 C1 s. 1638]]</p></div>
<p>With a risk of bleeding or surgical blood loss, the procoagulant approach is to limit fibrinolysis or to replace factors. [[K8 C1 s. 1638]] Among antifibrinolytics, TXA and epsilon-aminocaproic acid (EACA) are lysine analogues and aprotinin is a serine protease inhibitor. [[K8 C1 s. 1638]]</p>
<p>Lysine analogues bind competitively to plasminogen, preventing its activation and its attachment to fibrin. [[K8 C1 s. 1638]] Although TXA has been studied more, their effects on perioperative blood loss are similar. [[K8 C1 s. 1638]] The book reports that aprotinin was withdrawn from the US market because of concern about renal and cardiovascular toxicity and is used in Europe and Canada. [[K8 C1 s. 1638]]</p>
<h3>Trauma and childbirth</h3>
<p>In hospitalised trauma patients in CRASH-2, with no increase in occlusive vascular events reported, death from all causes was 14.5% with TXA and 16% in controls (p=0.0035). [[K8 C1 s. 1638]] Death due to bleeding was 4.9% and 5.8% respectively (p=0.0077). [[K8 C1 s. 1638]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">After trauma</th><th scope="col">Death from bleeding · RR (95% CI)</th></tr></thead><tbody>
<tr><td data-ad="Travmadan sonra">≤1 h</td><td data-ad="Kanamaya bağlı ölüm · RR (%95 GA)">0.68 (0.57–0.82), p&lt;0.0001 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Travmadan sonra">After 1 h–3 h</td><td data-ad="Kanamaya bağlı ölüm · RR (%95 GA)">0.79 (0.64–0.97), p=0.03 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Travmadan sonra">&gt;3 h</td><td data-ad="Kanamaya bağlı ölüm · RR (%95 GA)">1.44 (lower limit 1.12, printed upper limit unclear), p=0.004 [[K8 C1 s. 1638]]</td></tr>
</tbody></table>
<p>In the WOMAN trial, deaths due to bleeding were reduced with TXA, particularly within the first 3 h after delivery, and no association with adverse outcomes was found. [[K8 C1 s. 1638]] Its use has also been studied in cardiac, orthopaedic, obstetric and gynaecological, brain and liver surgery. [[K8 C1 s. 1638]]</p>
<h3>How should the surgical data be read?</h3>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Meta-analysis result</th><th scope="col">RR (95% CI)</th></tr></thead><tbody>
<tr><td data-ad="Meta-analiz sonucu">Need for transfusion</td><td data-ad="RR (%95 GA)">0.62 (0.58–0.65), p&lt;0.001 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Meta-analiz sonucu">Death</td><td data-ad="RR (%95 GA)">0.61 (0.38–0.98), p=0.04 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Meta-analiz sonucu">Myocardial infarction</td><td data-ad="RR (%95 GA)">0.68 (0.43–1.09), p=0.11 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Meta-analiz sonucu">Stroke</td><td data-ad="RR (%95 GA)">1.14 (0.65–2.0), p=0.65 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Meta-analiz sonucu">Deep vein thrombosis (DVT)</td><td data-ad="RR (%95 GA)">0.86 (0.53–1.39), p=0.54 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Meta-analiz sonucu">Pulmonary embolism</td><td data-ad="RR (%95 GA)">0.61 (0.25–1.47). [[K8 C1 s. 1638]] The printed p value is inconsistent with the confidence interval. [[K8 C1 s. 1638]] The book regards the effect as uncertain. [[K8 C1 s. 1638]]</td></tr>
</tbody></table>
<p>A separate Cochrane review found a 39% reduction in transfusion and showed no reduction in mortality. [[K8 C1 s. 1638]] Lysine analogues appear to be low-cost, low-risk adjuncts in major surgery and critical bleeding. [[K8 C1 s. 1638]] There is no clear evidence of an increase in thrombosis, but additional data are needed for a firm judgement. [[K8 C1 s. 1638]]</p>
<div class="note plain"><b>Seizures</b> · An association between high-dose TXA and seizures in cardiac surgery has been reported. [[K8 C1 s. 1638]] The possible mechanism is that TXA binds to GABA<sub>A</sub> receptors and blocks central inhibition. [[K8 C1 s. 1638]]</div>
<details class="kl34c-okuma"><summary>Can one mortality outcome be used in place of another?</summary>
<p>In CRASH-2, first look at two outcomes in all the hospitalised trauma patients. [[K8 C1 s. 1638]] The first comparison includes all deaths regardless of cause, the second only deaths attributed to bleeding. [[K8 C1 s. 1638]] In both outcomes the rate is lower in the TXA group. [[K8 C1 s. 1638]]</p>
<p>Then divide the patients by the time from trauma to administration of the drug. [[K8 C1 s. 1638]] In the subgroup plot, the horizontal lines show the confidence intervals of the first two groups. [[K8 C1 s. 1638]] In both, the risk of death from bleeding is reduced, but the relative risk is lower in the earliest group. [[K8 C1 s. 1638]]</p>
<p>In the last group the direction reverses. [[K8 C1 s. 1638]] Deaths from bleeding increased when TXA was given more than 3 h after injury. [[K8 C1 s. 1638]] Carrying the overall result of the trial over unchanged to this late-treatment subgroup would hide the effect of time. [[K8 C1 s. 1638]]</p>
<p>In WOMAN, time is measured from delivery. [[K8 C1 s. 1638]] The benefit that became apparent within the first 3 h was again assessed through deaths due to bleeding. [[K8 C1 s. 1638]] When reading the results of these two trials, both what the event was and when treatment started should be stated. [[K8 C1 s. 1638]]</p>
<p>The surgical studies answer a different question. [[K8 C1 s. 1638]] A reduction in the need for transfusion was reported in both the meta-analysis and the Cochrane review. [[K8 C1 s. 1638]] Because the mortality findings are inconsistent, a survival benefit cannot be inferred from the reduction in transfusion alone. [[K8 C1 s. 1638]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-faktor">
<h2>Which deficit is being targeted to strengthen the clot?</h2>
<p class="intro">Recombinant activated factor VII (rFVIIa) increases thrombin generation at the site of injury. [[K8 C1 s. 1638]] In hypofibrinogenaemia, fibrinogen replacement may be considered. [[K8 C1 s. 1639]]</p>
<div class="viz"><div class="viz-head"><h3>Injury site · Factor X activation and the fibrin network</h3></div>
<div data-viz="kl34c_faktor"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Schematic illustration · [[K8 C1 s. 1638–1639]]</p></div>
<h3>rFVIIa · The balance between haemostasis and thrombosis</h3>
<p>rFVIIa, initially approved by the FDA for haemophilia, binds to tissue factor and the activated platelet surface at the site of injury. [[K8 C1 s. 1638]] Through X activation, using the intrinsic and extrinsic pathways, it rapidly increases thrombin and fibrin production. [[K8 C1 s. 1638]] Because its half-life is 2–2.5 h, the initial dose may need to be repeated until bleeding is controlled. [[K8 C1 s. 1638]]</p>
<p>After its success in haemophilia with inhibitors, off-label use has been tried in intracranial haemorrhage, trauma, traumatic brain injury, cardiac surgery and liver transplantation. [[K8 C1 s. 1638]] Reduced haematoma expansion in intracranial haemorrhage and a reduced risk of acute respiratory distress syndrome in trauma have been reported. [[K8 C1 s. 1638]] For the second outcome the risk difference is −0.05 (95% CI −0.08 to −0.02). [[K8 C1 s. 1638]] Despite these results, no benefit in mortality or functional outcome has been shown. [[K8 C1 s. 1638]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Off-label use</th><th scope="col">Safety finding</th></tr></thead><tbody>
<tr><td data-ad="Endikasyon dışı kullanım">Arterial thromboembolism</td><td data-ad="Güvenlik bulgusu">5.5% with rFVIIa, 3.2% with placebo (p=0.003) [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Endikasyon dışı kullanım">Coronary event</td><td data-ad="Güvenlik bulgusu">2.9% versus 1.1% (p=0.002) [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Endikasyon dışı kullanım">Age and dose</td><td data-ad="Güvenlik bulgusu">Risk increases with dose and age. [[K8 C1 s. 1638]] OR 2.12 (95% CI 0.95–4.71) for ages 65–74 and 3.02 (95% CI 1.22–7.48) for ≥75 years. [[K8 C1 s. 1638]]</td></tr>
</tbody></table>
<p>Venous thromboses have also been reported. [[K8 C1 s. 1638]] In randomised trials, intensive care or hospital stay was not shortened and survival did not improve. [[K8 C1 s. 1638]] The guidelines cited in the book do not recommend off-label use to prevent or treat bleeding in the absence of haemophilia. [[K8 C1 s. 1638]]</p>
<p>The effect in massive bleeding has not been formally assessed. [[K8 C1 s. 1638]] If it is raised as a last resort in refractory bleeding, the possible benefit is weighed against the risk of thromboembolism. [[K8 C1 s. 1638]]</p>
<h3>Prothrombin complex concentrates (PCC)</h3>
<p>PCCs purified from human plasma contain varying amounts of vitamin K-dependent factors. [[K8 C1 s. 1639]] At least one viral reduction step lowers the risk of infection, and the small volume lowers the likelihood of transfusion-associated circulatory overload (TACO). [[K8 C1 s. 1639]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Product</th><th scope="col">Distinguishing feature</th></tr></thead><tbody>
<tr><td data-ad="Ürün">3F-PCC and 4F-PCC</td><td data-ad="Ayırt edici özellik">What separates the three- and four-factor products is the amount of VII. [[K8 C1 s. 1639]] To limit thrombogenicity, most of the factors are kept inactive. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Ürün">FEIBA</td><td data-ad="Ayırt edici özellik">It is an activated PCC that contains activated VII. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Ürün">Balance</td><td data-ad="Ayırt edici özellik">Products may also contain heparin, AT and proteins C and S to reduce the risk of thrombosis. [[K8 C1 s. 1639]] Although the risk is generally low, the level of II and its balance with inhibitors appear to be important. [[K8 C1 s. 1639]]</td></tr>
</tbody></table>
<h3>Fibrinogen concentrate</h3>
<p>It is produced from pooled human plasma with viral inactivation. [[K8 C1 s. 1639]] It is used in hypofibrinogenaemia to reduce coagulopathy, bleeding and the need for transfusion. [[K8 C1 s. 1639]] Compared with FFP and cryoprecipitate its content is standardised, and it can be given quickly in a small volume. [[K8 C1 s. 1639]]</p>
<p>Cryoprecipitate and FFP are cheaper and contain additional procoagulants that may be useful in massive bleeding. [[K8 C1 s. 1639]] In a meta-analysis of seven randomised trials, bleeding and transfusion were reduced, but the trials are heterogeneous and there are no mortality data. [[K8 C1 s. 1639]]</p>
<p>Despite this uncertainty, some hospitals have included fibrinogen replacement guided by viscoelastic measurement in their algorithms. [[K8 C1 s. 1639]] VIII–vWF also appears in the book’s replacement list. [[K8 C1 s. 1634]]</p>
<details class="kl34c-okuma"><summary>Which clinical end point has been shown with factor replacement?</summary>
<p>For rFVIIa, first weigh the mechanism of action and then the clinical outcome. [[K8 C1 s. 1638]] Binding to tissue factor and binding to the activated platelet surface are different starting points. [[K8 C1 s. 1638]] Both mechanisms meet at X activation and contribute to rapid thrombin generation. [[K8 C1 s. 1638]]</p>
<p>This effect has attracted interest beyond haemophilia. [[K8 C1 s. 1638]] However, observations on particular outcomes such as haematoma expansion in intracranial haemorrhage are not the same as survival or functional recovery. [[K8 C1 s. 1638]] In assessing off-label use, the increase in arterial events is of particular importance. [[K8 C1 s. 1638]]</p>
<p>For fibrinogen concentrate the clinical question is different. [[K8 C1 s. 1639]] The pooled assessment of seven trials examined bleeding and the need for transfusion. [[K8 C1 s. 1639]] The results are favourable for these two criteria, but the heterogeneity of the trials and the absence of mortality data limit interpretation. [[K8 C1 s. 1639]]</p>
<p>When choosing a product during massive bleeding, the advantage of giving the missing fibrinogen quickly in a small volume is compared with the possible contribution of other procoagulants in cryoprecipitate or plasma. [[K8 C1 s. 1639]] One of the most marked differences with the concentrate is that the fibrinogen content is standard in every administration. [[K8 C1 s. 1639]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-kopru">
<h2>Stopping before surgery and restarting</h2>
<p class="intro">Well before elective surgery, weigh the likelihood of surgical bleeding against the risk of postoperative thromboembolism. [[K8 C1 s. 1639]] Plan both when to stop the drug and when to restart it. [[K8 C1 s. 1639]]</p>
<div class="viz"><div class="viz-head"><h3>Bridging in Miller · Last and first dose relative to surgery</h3></div>
<div data-viz="kl34c_kopru"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Miller’s bridging examples · The time axis is schematic. [[K8 C1 s. 1639]]</p></div>
<h3>Thromboembolic risk in a patient taking a VKA · Table 50.3</h3>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Risk</th><th scope="col">Examples given in the book</th></tr></thead><tbody>
<tr><td data-ad="Risk">High</td><td data-ad="Kitapta verilen örnekler">Mechanical heart valve, rheumatic valve disease, CHADS &gt;5, DVT in the past 3 months or a history of DVT when the VKA was stopped. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Risk">Moderate</td><td data-ad="Kitapta verilen örnekler">CHADS 3 or 4, DVT 3–12 months ago, recurrent DVT or active cancer. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Risk">Low</td><td data-ad="Kitapta verilen örnekler">CHADS 0–2, DVT more than 12 months ago or no other risk factor. [[K8 C1 s. 1639]]</td></tr>
</tbody></table>
<p>The components of CHADS are congestive heart failure, hypertension, age ≥75, diabetes and a history of stroke. [[K8 C1 s. 1639]] Because the printed table states &gt;5 for high risk, a score of exactly 5 is not clearly classified. [[K8 C1 s. 1639]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Situation</th><th scope="col">Approach reported in Miller</th></tr></thead><tbody>
<tr><td data-ad="Durum">Low thromboembolic risk</td><td data-ad="Miller’de aktarılan yaklaşım">The VKA is stopped 5 days before surgery. [[K8 C1 s. 1639]] If haemostasis is adequate, it can be restarted 12–24 h after the operation. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Durum">Moderate risk</td><td data-ad="Miller’de aktarılan yaklaşım">Because there is no firm evidence, the decision is based on the risks of the patient and the operation. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Durum">High risk</td><td data-ad="Miller’de aktarılan yaklaşım">For this group, Miller reports a recommendation of bridging with UFH or LMWH when the VKA is stopped. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Durum">UFH bridge</td><td data-ad="Miller’de aktarılan yaklaşım">The infusion is stopped 4–6 h before surgery. If bleeding risk is low, it is restarted without a bolus within 12 h after surgery. [[K8 C1 s. 1639]] If bleeding risk is high, restarting UFH may be delayed for 48–72 h to allow adequate haemostasis. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Durum">LMWH bridge</td><td data-ad="Miller’de aktarılan yaklaşım">The last dose is given 24 h before surgery. [[K8 C1 s. 1639]] LMWH is restarted 24 h after surgery if bleeding risk is low and 48–72 h after surgery if it is high. [[K8 C1 s. 1639]]</td></tr>
</tbody></table>
<h3>Aspirin and coronary stents</h3>
<p>The decision is determined by perioperative cardiovascular risk, whether the procedure is minor, major or cardiac, and, with recent PCI, the type and date of the stent. [[K8 C1 s. 1639]] Low-dose acetylsalicylic acid (ASA) can reduce the risk of stroke and infarction by 25–30%. [[K8 C1 s. 1639]]</p>
<p>When it is stopped, thrombus stability and fibrin cross-links may increase and fibrinolysis may decrease. [[K8 C1 s. 1639]] Perioperative ASA may slightly increase major bleeding (2.9% versus 2.4%, p=0.04). [[K8 C1 s. 1639]]</p>
<p>In one study, when ASA was continued, myocardial infarction and other major cardiovascular events were 1.8% versus 9.0% (p=0.02). [[K8 C1 s. 1640]] Data are more limited for clopidogrel and for stented patients undergoing non-cardiac surgery. [[K8 C1 s. 1640]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Clinical situation</th><th scope="col">Recommendation in the book</th></tr></thead><tbody>
<tr><td data-ad="Klinik durum">Non-cardiac surgery</td><td data-ad="Kitaptaki öneri">If cardiovascular risk is moderate or high, ASA is continued; if low, it is stopped 7–10 days before. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Klinik durum">Minor dental or dermatological procedure, or cataract surgery</td><td data-ad="Kitaptaki öneri">In those taking ASA for secondary prevention, treatment is continued. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Klinik durum">Procedures in which bleeding could have severe consequences</td><td data-ad="Kitaptaki öneri">Intracranial and intraocular procedures, transurethral prostatectomy and surgery with a very high bleeding risk are exceptions to the general approach of continuing. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Klinik durum">Coronary stent</td><td data-ad="Kitaptaki öneri">Stopping treatment can cause stent thrombosis. [[K8 C1 s. 1640]] The book recommends deferral for at least 6 weeks after a bare-metal stent and at least 6 months after a drug-eluting stent. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Klinik durum">Earlier surgery</td><td data-ad="Kitaptaki öneri">Dual antiplatelet therapy is continued unless the bleeding risk outweighs the thrombotic risk. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Klinik durum">Very high risk of stent thrombosis</td><td data-ad="Kitaptaki öneri">Bridging with an IV reversible glycoprotein or P2Y12 inhibitor has been suggested. [[K8 C1 s. 1640]] Adding a parenteral anticoagulant to this is not recommended. [[K8 C1 s. 1640]]</td></tr>
</tbody></table>
<details class="kl34c-okuma"><summary>How is the decision to bridge separated from the decision to restart the bridge?</summary>
<p>In the first question, assess how prone the patient is to thromboembolism when the VKA is stopped. [[K8 C1 s. 1639]] In particular, DVT that developed when the VKA was previously stopped is assessed differently from a history of a remote DVT alone. [[K8 C1 s. 1639]] In the moderate group, the type of surgery also enters the decision. [[K8 C1 s. 1639]]</p>
<p>In the second question, assess the bleeding risk of the operation. [[K8 C1 s. 1639]] In a patient who needs bridging for thromboembolism, the surgical bleeding risk may be high. [[K8 C1 s. 1639]] In this case the book defines a longer postoperative waiting interval for both UFH and LMWH. [[K8 C1 s. 1639]]</p>
<p>If a coronary stent is involved, determine which thrombosis the discontinued treatment was preventing. [[K8 C1 s. 1640]] Stopping dual antiplatelet therapy early can lead to thrombus formation within the stent. [[K8 C1 s. 1640]] The type of stent and the time since its placement are therefore asked together. [[K8 C1 s. 1640]]</p>
<p>The short-acting IV options suggested for patients at very high risk of stent thrombosis target the platelet receptors. [[K8 C1 s. 1640]] Adding the heparin bridge mentioned for interruption of a VKA to this approach is not recommended in the book. [[K8 C1 s. 1640]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-nor">
<h2>How are the catheter placement and removal intervals in Miller read?</h2>
<p class="intro">In a neuraxial procedure, assess separately the time from the last dose to placement and the waiting time after the catheter is removed. [[K8 C1 s. 1640]]</p>
<div class="note plain"><b>Atlas note</b> · Miller’s local UCSF table allows 6 hours after placement for once-daily enoxaparin. [[K8 C1 s. 1640]] According to the 5th edition of the ASRA guidelines, when a single low daily dose of LMWH is used, at least 12 hours should elapse from needle or catheter placement before the first postoperative dose.</div>
<div class="viz"><div class="viz-head"><h3>UCSF example · Before placement and after removal</h3></div>
<div data-viz="kl34c_nor"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Schematic illustration of the local UCSF table in Miller · [[K8 C1 s. 1640]]</p></div>
<p>Many patients taking antithrombotics can benefit from neuraxial anaesthesia. [[K8 C1 s. 1640]] The growing use of DOACs complicates timing. [[K8 C1 s. 1640]] Because clinical experience and randomised trials are limited, many guidelines rely on kinetics and drug effect. [[K8 C1 s. 1640]]</p>
<div class="note plain"><b>Scope of Table 50.4</b> · These are the local UCSF minimum intervals reported by Miller. [[K8 C1 s. 1640]] Recommendations may change as new data on bleeding and thromboembolism become available. [[K8 C1 s. 1640]]</div>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Drug</th><th scope="col">Last dose → placement</th><th scope="col">Placement → drug</th><th scope="col">Last dose → removal</th><th scope="col">Removal → drug</th></tr></thead><tbody>
<tr><td data-ad="İlaç">NSAID or ASA</td><td data-ad="Son doz → yerleştirme">No restriction</td><td data-ad="Yerleştirme → ilaç">—</td><td data-ad="Son doz → çekme">No restriction</td><td data-ad="Çekme → ilaç">— [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Subcutaneous heparin twice daily</td><td data-ad="Son doz → yerleştirme">No restriction</td><td data-ad="Yerleştirme → ilaç">—</td><td data-ad="Son doz → çekme">No restriction</td><td data-ad="Çekme → ilaç">— [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Subcutaneous heparin three times daily</td><td data-ad="Son doz → yerleştirme">4 h</td><td data-ad="Yerleştirme → ilaç">2 h</td><td data-ad="Son doz → çekme">4 h</td><td data-ad="Çekme → ilaç">2 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Enoxaparin once daily</td><td data-ad="Son doz → yerleştirme">12 h</td><td data-ad="Yerleştirme → ilaç">6 h</td><td data-ad="Son doz → çekme">12 h</td><td data-ad="Çekme → ilaç">4 h [[K8 C1 s. 1640]]</td></tr>
</tbody></table>
<p>For all of the following drugs, the same table regards use while the catheter is in place as contraindicated. [[K8 C1 s. 1640]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Drug</th><th scope="col">Last dose → placement</th><th scope="col">Removal → new dose</th></tr></thead><tbody>
<tr><td data-ad="İlaç">Warfarin</td><td data-ad="Son doz → yerleştirme">5 days and INR &lt;1.5</td><td data-ad="Çekme → yeni doz">2 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Clopidogrel</td><td data-ad="Son doz → yerleştirme">7 days</td><td data-ad="Çekme → yeni doz">2 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Ticlopidine</td><td data-ad="Son doz → yerleştirme">14 days</td><td data-ad="Çekme → yeni doz">2 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Dabigatran</td><td data-ad="Son doz → yerleştirme">5 days</td><td data-ad="Çekme → yeni doz">6 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Rivaroxaban</td><td data-ad="Son doz → yerleştirme">3 days</td><td data-ad="Çekme → yeni doz">6 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Apixaban</td><td data-ad="Son doz → yerleştirme">3 days</td><td data-ad="Çekme → yeni doz">6 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Abciximab</td><td data-ad="Son doz → yerleştirme">48 h</td><td data-ad="Çekme → yeni doz">2 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Eptifibatide</td><td data-ad="Son doz → yerleştirme">8 h</td><td data-ad="Çekme → yeni doz">2 h [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Alteplase (full dose)</td><td data-ad="Son doz → yerleştirme">10 days</td><td data-ad="Çekme → yeni doz">10 days [[K8 C1 s. 1640]]</td></tr>
</tbody></table>
<p>The alteplase row refers to the full dose in stroke or myocardial infarction. [[K8 C1 s. 1640]] The footnote specifies no restriction on catheter placement or removal at a low dose (2 mg). [[K8 C1 s. 1640]]</p>
<details class="kl34c-okuma"><summary>If a dose can be given while the catheter is in place, how are the four intervals read?</summary>
<p>Follow the once-daily enoxaparin row from left to right. [[K8 C1 s. 1640]] At least 12 h must pass from the last administration to placement of the catheter. [[K8 C1 s. 1640]] After placement, a separate 6 h interval is shown in the table before the drug can be given. [[K8 C1 s. 1640]]</p>
<p>When removing the catheter, you now have to find the time of the last administration again. [[K8 C1 s. 1640]] From the last dose of the drug to removal, 12 h is specified, and from removal to the next dose, 4 h. [[K8 C1 s. 1640]] The interval after placement and the interval after removal differ. [[K8 C1 s. 1640]]</p>
<p>With subcutaneous heparin three times daily, by contrast, the intervals before placement and removal are equal. [[K8 C1 s. 1640]] The same time is given for the drug after both procedures. [[K8 C1 s. 1640]] In the twice-daily row there is no such restriction for placement and removal. [[K8 C1 s. 1640]]</p>
<p>For drugs regarded as contraindicated while a catheter is in place, the two middle columns are read together. [[K8 C1 s. 1640]] For warfarin, for example, the INR is needed together with the time at the initial assessment. [[K8 C1 s. 1640]] The interval after the catheter is removed is a separate decision. [[K8 C1 s. 1640]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-acil">
<h2>In bleeding or an emergency procedure, first identify the drug</h2>
<p class="intro">In patients taking VKAs the annual frequency of major bleeding is 1.1–8.1%, depending on study design. [[K8 C1 s. 1641]] Reversal of the effect may be needed to stop bleeding or to prepare for emergency surgery. [[K8 C1 s. 1641]]</p>
<div class="note plain"><b>Atlas note</b> · Miller describes andexanet alfa for acute bleeding with apixaban or rivaroxaban. [[K8 C1 s. 1641]] In 2025 the FDA announced that the risks exceeded the benefits because of thromboembolic events, and the manufacturer stopped sales in the USA.</div>
<div class="viz"><div class="viz-head"><h3>Emergency reversal in Miller · Test and effect by drug</h3></div>
<div data-viz="kl34c_acil"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">The options in Miller are schematic. Matching by drug is given in Table 50.5 below. [[K8 C1 s. 1637]] [[K8 C1 s. 1641]]</p></div>
<h3>Why are two interventions needed to reverse warfarin?</h3>
<p>To correct the oral VKA effect rapidly, Miller prefers 4F-PCC to 3F-PCC, rFVIIa and FFP. [[K8 C1 s. 1641]] Because the factors in the concentrate have shorter half-lives than warfarin, the correction is temporary. [[K8 C1 s. 1641]]</p>
<p>Concurrent vitamin K restores carboxylation in the liver and so maintains the correction after the administered factors have been metabolised. [[K8 C1 s. 1641]] The response to IV vitamin K is faster than that to oral or subcutaneous vitamin K. [[K8 C1 s. 1641]] The dose depends on the clinical situation and on how soon anticoagulation is to be resumed after surgery. [[K8 C1 s. 1641]]</p>
<div class="note plain"><b>Context of the dose</b> · The low-dose 3 mg example in the book is for a situation in which a quick return to a therapeutic INR is needed without creating warfarin resistance. [[K8 C1 s. 1641]]</div>
<p>Completely reversing the VKA effect with FFP is difficult and sometimes impossible. [[K8 C1 s. 1641]] Waiting for ABO-compatible FFP to thaw delays treatment. [[K8 C1 s. 1641]] The volume needed to raise vitamin K-dependent factors by 50% may not be tolerated by people prone to heart, lung or kidney disease. [[K8 C1 s. 1641]] Viral transmission, volume load, TACO and transfusion-related acute lung injury are also limiting. [[K8 C1 s. 1641]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Randomised comparison before emergency surgery or an invasive procedure</th><th scope="col">4F-PCC</th><th scope="col">FFP</th></tr></thead><tbody>
<tr><td data-ad="Acil cerrahi veya invaziv işlem öncesi randomize karşılaştırma">Effective haemostasis</td><td data-ad="4F-PCC">90%</td><td data-ad="TDP">75% [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Acil cerrahi veya invaziv işlem öncesi randomize karşılaştırma">Fluid overload</td><td data-ad="4F-PCC">3%</td><td data-ad="TDP">13% [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Acil cerrahi veya invaziv işlem öncesi randomize karşılaştırma">Thromboembolism</td><td data-ad="4F-PCC">7%</td><td data-ad="TDP">8% [[K8 C1 s. 1641]]</td></tr>
</tbody></table>
<h3>Direct inhibitors</h3>
<ul>
<li>There is no direct antidote for IV DTIs. [[K8 C1 s. 1641]] Because of their relatively short half-lives, time and supportive treatment are often sufficient. [[K8 C1 s. 1641]]</li>
<li>Idarucizumab is an agent modelled on a human antibody fragment. [[K8 C1 s. 1641]] Its affinity for dabigatran is 350 times the affinity of thrombin for dabigatran. [[K8 C1 s. 1641]] It received FDA approval in 2015 and can completely reverse the effect within minutes. [[K8 C1 s. 1641]]</li>
<li>Andexanet alfa is a recombinant Xa derivative and a decoy target that binds the inhibitors with higher affinity than native Xa. [[K8 C1 s. 1641]] The acute bleeding indication in the book covers apixaban and rivaroxaban, and does not cover edoxaban and enoxaparin. [[K8 C1 s. 1641]]</li>
<li>Ciraparantag (PER977) is a small, synthetic, water-soluble cationic molecule. [[K8 C1 s. 1641]] Through hydrogen bonds or charge interactions it can neutralise UFH, LMWH, fondaparinux, dabigatran and Xa inhibitors. [[K8 C1 s. 1641]] The book presents it as an investigational agent that has completed phase I in healthy volunteers. [[K8 C1 s. 1641]]</li>
</ul>
<h3>Pre-procedure interval, test and emergency option · Table 50.5</h3>
<p>The table shows how long each drug is withheld before a planned procedure. [[K8 C1 s. 1641]] The last column shows the possible emergency options listed by Miller. [[K8 C1 s. 1641]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Agent</th><th scope="col">Stop before procedure</th><th scope="col">Laboratory</th><th scope="col">Emergency option</th></tr></thead><tbody>
<tr><td data-ad="Ajan">ASA</td><td data-ad="İşlemden önce kesme">7 days</td><td data-ad="Laboratuvar">Not specified in the table</td><td data-ad="Acil seçenek">Platelet transfusion [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">P2Y12 antagonists</td><td data-ad="İşlemden önce kesme">7–14 days</td><td data-ad="Laboratuvar">Not specified in the table</td><td data-ad="Acil seçenek">Platelet transfusion [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">GPIIb/IIIa antagonists</td><td data-ad="İşlemden önce kesme">24–72 h</td><td data-ad="Laboratuvar">Not specified in the table</td><td data-ad="Acil seçenek">Platelet transfusion [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">Warfarin</td><td data-ad="İşlemden önce kesme">2–5 days</td><td data-ad="Laboratuvar">PT, INR</td><td data-ad="Acil seçenek">4F-PCC with concurrent vitamin K is preferred. [[K8 C1 s. 1641]] FFP is also listed in the table. [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">IV UFH</td><td data-ad="İşlemden önce kesme">6 h</td><td data-ad="Laboratuvar">aPTT</td><td data-ad="Acil seçenek">Protamine [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">LMWH</td><td data-ad="İşlemden önce kesme">12–24 h</td><td data-ad="Laboratuvar">Not routinely required; anti-Xa may be useful</td><td data-ad="Acil seçenek">Partial with protamine [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">Fondaparinux</td><td data-ad="İşlemden önce kesme">3 days for prophylaxis</td><td data-ad="Laboratuvar">Not routinely required; anti-Xa may be useful</td><td data-ad="Acil seçenek">None [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">Argatroban</td><td data-ad="İşlemden önce kesme">4–6 h</td><td data-ad="Laboratuvar">aPTT or ACT</td><td data-ad="Acil seçenek">None [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">Bivalirudin</td><td data-ad="İşlemden önce kesme">3 h</td><td data-ad="Laboratuvar">aPTT or ACT</td><td data-ad="Acil seçenek">None [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">Dabigatran</td><td data-ad="İşlemden önce kesme">2–4 days, longer in renal impairment</td><td data-ad="Laboratuvar">Not routinely required; thrombin time may be useful</td><td data-ad="Acil seçenek">Idarucizumab [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">Rivaroxaban, apixaban, edoxaban</td><td data-ad="İşlemden önce kesme">2–3 days each</td><td data-ad="Laboratuvar">Not routinely required; anti-Xa may be useful</td><td data-ad="Acil seçenek">Andexanet only for the first two [[K8 C1 s. 1641]]</td></tr>
</tbody></table>
<p>Early recognition of the patient at risk of bleeding makes it easier to manage acquired coagulopathy and blood loss during and after surgery. [[K8 C1 s. 1642]] The patient, primary physician, surgeon, haematologist and anaesthetist should plan together. [[K8 C1 s. 1642]]</p>
<details class="kl34c-okuma"><summary>Why are there different intervals for the same drug in different tables?</summary>
<p>First determine the intended procedure. [[K8 C1 s. 1641]] Table 50.5 gives a general interval of 2–4 days for withholding dabigatran before a procedure. [[K8 C1 s. 1641]] The interval may be longer if renal function is impaired. [[K8 C1 s. 1641]] Idarucizumab, listed in the same row, is an option for urgent reversal. [[K8 C1 s. 1641]]</p>
<p>Miller gives the dabigatran intervals for a neuraxial catheter in a separate local table. [[K8 C1 s. 1640]] Here the 5-day wait after the last dose and the 6 h wait after catheter removal are described for two different procedures. [[K8 C1 s. 1640]]</p>
<p>In the warfarin row too, separate a planned interruption from acute bleeding. [[K8 C1 s. 1641]] In emergency reversal, the factors given work within a short time, but the effect of warfarin may last longer. [[K8 C1 s. 1641]] Vitamin K allows new factors to become functional in the liver after the factors given as concentrate have been metabolised. [[K8 C1 s. 1641]]</p>
<p>Read the three results of the randomised trial separately. [[K8 C1 s. 1641]] The comparison favours 4F-PCC for both effective haemostasis and fluid overload. [[K8 C1 s. 1641]] The frequencies of thromboembolic events, however, are close to each other. [[K8 C1 s. 1641]] A lower rate of fluid overload does not imply that thromboembolic events are also prevented. [[K8 C1 s. 1641]]</p>
<p>Finally, explain the difference between specific binding and a decoy target. [[K8 C1 s. 1641]] Idarucizumab captures dabigatran with high affinity. [[K8 C1 s. 1641]] Andexanet, on the other hand, is a recombinant derivative to which an Xa inhibitor can bind in place of its natural target. [[K8 C1 s. 1641]] The indications listed in the book should not be extended to all Xa-acting drugs. [[K8 C1 s. 1641]]</p>
</details>
</section>
<section class="wrap blk ders-sec" id="kl34c-p1">
<h2>Part I · Judge each statement separately</h2>
<div data-viz="mtf" data-q="kl34c-1"></div>
<div data-viz="mtf" data-q="kl34c-2"></div>
<div data-viz="mtf" data-q="kl34c-3"></div>
</section>
<section class="wrap blk ders-sec" id="kl34c-p2">
<h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3>
<p>You need to reverse the anticoagulant effect in a patient taking warfarin before emergency surgery. [[K8 C1 s. 1641]] Which test would you request, which two interventions would you consider together, and why?</p></div>
<h3>Answer outline</h3>
<ol>
<li>I would ask about the indication and the thromboembolic risk, and assess both the bleeding and the urgency of the procedure. [[K8 C1 s. 1639]] [[K8 C1 s. 1641]]</li>
<li>I would request PT and INR. [[K8 C1 s. 1641]] I would not interpret the INR as the level of another anticoagulant. [[K8 C1 s. 1635]]</li>
<li>For rapid factor replacement I would prefer 4F-PCC, and for a lasting response I would give concurrent vitamin K. [[K8 C1 s. 1641]] The IV route is faster, and the need to resume anticoagulation also influences dose selection. [[K8 C1 s. 1641]]</li>
<li>I would explain the thawing time of FFP and the volume load. [[K8 C1 s. 1641]] I would set the plan for restarting with the team according to haemostasis and thrombotic risk. [[K8 C1 s. 1639–1640]]</li>
</ol>
<div class="note plain"><b>Draw/Explain</b> · Draw the normal TEG and the low-fibrinogen and rapid-lysis examples on the same axis. [[K8 C1 s. 1633]] Explain why a low MA alone does not prove fibrinogen deficiency. [[K8 C1 s. 1632]]</div>
<h3>Possible follow-up questions</h3>
<ul><li>If the drug were dabigatran, which tests would you use to detect it and which to quantify it? [[K8 C1 s. 1637]]</li>
<li>Which two Xa inhibitors does the book list for andexanet? [[K8 C1 s. 1641]]</li>
<li>How would you explain the time-dependent effect of TXA after trauma and the mechanism of seizures at high doses? [[K8 C1 s. 1638]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl34c-ozet">
<h2>Summary</h2>
<ul><li>R describes initiation, K and α describe development, and MA describes strength. [[K8 C1 s. 1631–1632]] Rapid narrowing and a high LY30 identify the hyperfibrinolysis example. [[K8 C1 s. 1633]]</li>
<li>In CRASH-2, the risk of death from bleeding with TXA was lower within the first 3 h and higher after 3 h had passed. [[K8 C1 s. 1638]]</li>
<li>3F-PCC and 4F-PCC are distinguished by the amount of VII, and FEIBA by activated VII. [[K8 C1 s. 1639]]</li>
<li>In emergency VKA reversal, 4F-PCC gives a rapid effect and concurrent vitamin K maintains the response. [[K8 C1 s. 1641]] The specific antidote for dabigatran is idarucizumab. [[K8 C1 s. 1641]]</li></ul>
<p>Related lessons · <a href="#/dersler/fizyoloji/72">Haemostasis</a>, <a href="#/dersler/fizyoloji/73">transfusion</a>, <a href="#/dersler/fizyoloji/74">anaemia and polycythaemia</a>, <a href="#/dersler/klinik/25b">blood compatibility</a>, <a href="#/dersler/klinik/25c">transfusion complications</a> and <a href="#/dersler/klinik/13a">hepatic haemostasis</a>.</p>
<div data-viz="tamam" data-modul="klinik" data-bolum="34c"></div>
<nav class="ders-gec" aria-label="Between lessons">
<a href="#/dersler/klinik/34b">← Severe perioperative bleeding, massive transfusion algorithm, CPB and trauma-induced coagulopathy (TIC)</a>
<a href="#/dersler/klinik/35a">Next: Perioperative TOE indications, quantitative ventricular–valve measurements and focused cardiac ultrasound (TTE / FoCUS) windows →</a>
</nav></section>`
};
