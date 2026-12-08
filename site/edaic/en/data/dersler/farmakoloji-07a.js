VERI.sorular = VERI.sorular || {};
VERI.sorular['far07a-1'] = {
  no: 1, kok: 'TIVA and infusion pumps', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 75]] [[K3 s. 78]]',
  onermeler: [
    { t: 'The definition of TIVA requires an analgesic infusion together with the hypnotic.', d: false, n: 'Induction and maintenance can also be achieved with a hypnotic infusion alone. [[K3 s. 75]]' },
    { t: 'Giving propofol and remifentanil with separate pumps allows one to be adjusted independently of the other.', d: true, n: 'Because each drug is given from its own pump, the settings are independent. [[K3 s. 75]]' },
    { t: 'When propofol and alfentanil are mixed in a single pump, the alfentanil target can be controlled directly.', d: false, n: 'The mixture has been used in short cases, but the target concentration of alfentanil cannot be controlled directly. [[K3 s. 75]]' },
    { t: 'The ideal intravenous anaesthetic should be stable in a plastic syringe.', d: true, n: 'Stability in a plastic syringe is one of the properties sought for induction and maintenance. [[K3 s. 75]]' },
    { t: 'The plasma concentration shown on the TCI display is measured directly in the patient.', d: false, n: 'The device calculates this value from a pharmacokinetic model and the patient data entered. [[K3 s. 78]]' }
  ]
};
VERI.sorular['far07a-2'] = {
  no: 2, kok: 'Distribution and effect after a propofol bolus', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 76–77]]',
  onermeler: [
    { t: 'At an induction dose, 98% of propofol is bound to albumin.', d: true, n: 'After an intravenous induction dose, albumin binding is 98%. [[K3 s. 76]]' },
    { t: 'Emergence after a bolus is determined mainly by the terminal elimination half-life.', d: false, n: 'Distribution to peripheral tissues lowers the brain concentration within a few minutes. The terminal phase contributes little to the offset of the bolus effect. [[K3 s. 76]]' },
    { t: 'During induction the brain concentration is lower than the plasma concentration.', d: true, n: 'Because propofol enters the brain with a delay, the plasma level rises first. [[K3 s. 76]]' },
    { t: 'The time from bolus to peak effect varies with the model.', d: true, n: 'The models give this time as 1.7–3.9 minutes. [[K3 s. 76]]' },
    { t: 'In the model, the effect compartment is assumed to have no volume.', d: true, n: 'The effect compartment, which has no volume, equilibrates with the central compartment. [[K3 s. 77]]' }
  ]
};
VERI.sorular['far07a-3'] = {
  no: 3, kok: 'Remifentanil and the Bristol scheme', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 77–78]]',
  onermeler: [
    { t: 'The metabolites of remifentanil show marked pharmacodynamic activity.', d: false, n: 'The metabolites have very little pharmacodynamic activity. [[K3 s. 77]]' },
    { t: 'Esterases in muscle tissue are important in remifentanil metabolism.', d: true, n: 'The ester bond is rapidly broken down by plasma esterases and especially by non-specific tissue esterases in muscle. [[K3 s. 77]]' },
    { t: 'The context-sensitive half-time of remifentanil remains relatively constant at 3–8 minutes.', d: true, n: 'Infusion duration has little influence on how quickly the effect wears off. [[K3 s. 77]]' },
    { t: 'In the Bristol scheme, the propofol rate in the second 10 minutes is 6 mg/kg/h.', d: false, n: 'In the second 10 minutes the rate is 8 mg/kg/h, and it then falls to 6 mg/kg/h. [[K3 s. 78]]' },
    { t: 'Nitrous oxide was used in the patients in whom the Bristol scheme was developed.', d: true, n: 'Nitrous oxide was added to the scheme and the patients were ventilated. [[K3 s. 78]]' }
  ]
};

const A07A_NAV = [['tiva','TIVA'], ['propofol','Propofol'], ['remifentanil','Remifentanil'], ['bristol','Bristol model'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']];
SAYFALAR['dersler/farmakoloji/07a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 7 · Lesson 07a', baslik: 'Propofol, remifentanil and manual TIVA',
  lede: 'Which processes explain emergence after a propofol bolus and the loss of analgesia when a remifentanil infusion is stopped? How do you change the infusion rate over time in the Bristol scheme?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A07A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a07a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a07a-tiva">
  <h2>Which drug and which pump in TIVA?</h2>
  <p class="intro">In total intravenous anaesthesia (TIVA), induction and maintenance are provided by intravenous infusions alone, and an oxygen/air mixture is used as the breathing gas. [[K3 s. 75]] [[K3 s. 78]]</p>
  <div class="viz"><div class="viz-head"><h3>Adjusting hypnosis and analgesia</h3></div><div data-viz="a07a_pompa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative pump arrangements. [[K3 s. 75]]</p></div>
  <p>For induction and maintenance, the hypnotic can be given alone or with an analgesic. [[K3 s. 75]] The most commonly used pair is propofol and remifentanil. [[K3 s. 75]] Nitrous oxide has been used as an adjuvant, but its use has become less frequent as experience with TIVA and knowledge of the environmental impact of nitrous oxide have grown. [[K3 s. 78]]</p>
  <h3>What is expected of an ideal intravenous drug?</h3>
  <ul class="ozet">
    <li><b>Predictability.</b> A known model should be able to predict the plasma concentration, and the relationship between kinetics and pharmacodynamic effect should also be predictable. [[K3 s. 75]]</li>
    <li><b>Time.</b> The effect should begin rapidly and end rapidly. [[K3 s. 75]]</li>
    <li><b>Metabolite and preparation.</b> It should have no active metabolite and should remain stable in a plastic syringe. [[K3 s. 75]]</li>
  </ul>
  <p>The infusion can be adjusted manually, or target-controlled infusion (TCI) can be used. [[K3 s. 78]] Compartment models predict the plasma concentration, and commercial pumps developed for drugs with suitable kinetics have also improved the delivery of TIVA through drug-specific algorithms. [[K3 s. 75]]</p>
  <p>A TCI pump infuses so as to maintain a constant target concentration in plasma or at the effect site (brain). [[K3 s. 75]] [[K3 s. 78]] For propofol and remifentanil there is no measurement equivalent to end-tidal measurement of inhalational agents. [[K3 s. 78]] The plasma value on the display is an estimate that the model calculates using some or all of the weight, height, age and sex data. [[K3 s. 78]]</p>
</section>
<section class="wrap blk ders-sec" id="a07a-propofol">
  <h2>Why does the patient wake early after a propofol bolus?</h2>
  <p class="intro">The favourable emergence profile of propofol allows it to be used for both induction and maintenance. [[K3 s. 75]] Knowing its kinetics is not essential to give a bolus, but understanding its distribution and elimination is necessary to manage an infusion sensibly. [[K3 s. 75]]</p>
  <div class="viz"><div class="viz-head"><h3>Do propofol concentrations in plasma and brain peak at the same time?</h3></div><div data-viz="a07a_bolus"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic curves. The dot shows the peak brain concentration. [[K3 s. 76]]</p></div>
  <p>98% of the induction dose is bound to albumin. [[K3 s. 76]] After the bolus, the lipophilic drug rapidly enters the lipid-rich tissue of the central nervous system and loss of consciousness develops. [[K3 s. 76]] Within a few minutes, peripheral distribution lowers the brain level, and unless an additional dose or another anaesthetic is given, the patient wakes. [[K3 s. 76]]</p>
  <ul class="ozet">
    <li><b>Early fall.</b> A distribution half-life of 1–2 minutes explains the brief duration of action and the rapid fall in plasma concentration. [[K3 s. 76]] Very rapid hepatic and extrahepatic metabolism also contributes substantially to this fall. [[K3 s. 76]]</li>
    <li><b>Terminal phase.</b> The elimination half-life is 5–12 hours, because return from fat to plasma is slow. [[K3 s. 76]] The contribution of this phase to the end of the effect after a single bolus is small. [[K3 s. 76]]</li>
  </ul>
  <h3>Why is adipose tissue important?</h3>
  <p>Propofol is a sterically hindered phenol. [[K3 s. 75]] The electron clouds of the isopropyl groups ((CH₃)₂CH–) shield the hydroxyl group (–OH) and reduce its reactivity. [[K3 s. 75]] Unlike phenol, it is insoluble in water, very soluble in fat, and is prepared as a lipid emulsion. [[K3 s. 75–76]]</p>
  <p>The phenolic hydroxyl makes propofol a weak acid; significant ionisation is seen only above pH 10. [[K3 s. 76]] High fat solubility creates a risk of accumulation in fat during long infusions and, together with low ionisation, slows redistribution from fat back to plasma. [[K3 s. 76]]</p>
  <p>The main source of the very large volume of distribution is the third compartment. [[K3 s. 76]] Even when many milligrams of drug pass into it, the concentration rises slowly. [[K3 s. 76]]</p>
  <h3>How does the model account for the delay?</h3>
  <p>Because entry into and exit from the brain take time, the effect lags behind the plasma level, and the time from bolus to peak effect is 1.7–3.9 minutes depending on the model. [[K3 s. 76]] At equilibrium the plasma level is related to the effect, but the delay before equilibrium has to be modelled separately. [[K3 s. 76]]</p>
  <p>For modelling, the brain concentration is assessed indirectly with a depth-of-anaesthesia monitor, usually a bispectral index (BIS) monitor. [[K3 s. 76]] An effect compartment of zero volume that equilibrates with the central compartment is added to the three-compartment model, which can be used for induction and maintenance. [[K3 s. 77]] Here k<sub>e0</sub> is the elimination rate constant and t<sub>½ke0</sub> is the equilibration half-time. [[K3 s. 77]]</p>
</section>
<section class="wrap blk ders-sec" id="a07a-remifentanil">
  <h2>What happens to analgesia when remifentanil is stopped?</h2>
  <p class="intro">Remifentanil is a fentanyl derivative that acts as a pure µ-receptor agonist. Its clinical effect wears off rapidly even after a prolonged infusion. [[K3 s. 77]]</p>
  <ul><li>Before surgery ends, analgesia can be provided with a regional technique or a longer-acting opioid. [[K3 s. 77]]</li><li>If analgesia is inadequate at the time of stopping, hyperalgesia may be seen in recovery. [[K3 s. 77]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>When does the plasma level halve after remifentanil is stopped?</h3></div><div data-viz="a07a_analjezi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic transition. The dot shows the time at which the plasma level has halved. [[K3 s. 77]]</p></div>
  <p>Plasma esterases, and especially the non-specific tissue esterases found in muscle, break down the ester bond of remifentanil very rapidly. [[K3 s. 77]] The age-related reduction in muscle mass affects the rate of metabolism significantly. [[K3 s. 77]]</p>
  <div class="tbl-wrap"><table class="tbl a07a-karsilastirma"><caption>Kinetic differences between propofol and remifentanil</caption><thead><tr><th>Feature</th><th>Propofol</th><th>Remifentanil</th></tr></thead><tbody>
  <tr><th>Metabolite</th><td>It has no active metabolite. [[K3 s. 76]]</td><td>Its metabolites show very little pharmacodynamic activity. [[K3 s. 77]]</td></tr>
  <tr><th>Long infusion</th><td>It may accumulate in fat. [[K3 s. 76]]</td><td>It can provide surgical analgesia for a long time without the significant accumulation seen with other opioids. [[K3 s. 77]]</td></tr>
  </tbody></table></div>
  <p>The context-sensitive half-time of remifentanil is relatively constant at 3–8 minutes, and infusion duration has little influence on how quickly the effect wears off. [[K3 s. 77]] As soon as the operation ends, pain can be a significant problem. [[K3 s. 77]]</p>
  <p>Failure to provide adequate analgesia before stopping may be associated with hyperalgesia. [[K3 s. 77]] In recovery, high doses of other opiates may be needed to relieve this pain, and these doses may have adverse consequences. [[K3 s. 77]]</p>
</section>
<section class="wrap blk ders-sec" id="a07a-bristol">
  <h2>Manual propofol infusion · Bristol model</h2>
  <p class="intro">The Bristol scheme aims to reach a blood concentration of about 3 µg/mL within 2 minutes by reducing the infusion rate step by step after the bolus, and to maintain this level throughout surgery. [[K3 s. 78]]</p>
  <div class="viz"><div class="viz-head"><h3>10–8–6 after the bolus</h3></div><div data-viz="a07a_bristol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The vertical steps show the change in rate, and the arrow shows maintenance continuing at 6 mg/kg/h. [[K3 s. 78]]</p></div>
  <ul class="ozet">
    <li><b>Basis of the scheme.</b> Plasma concentrations were measured in healthy patients premedicated with temazepam. [[K3 s. 78]] At induction, a 1 mg/kg propofol bolus was given after 3 µg/kg fentanyl. [[K3 s. 78]]</li>
    <li><b>Other measures used.</b> The patients were given nitrous oxide and ventilated. [[K3 s. 78]]</li>
    <li><b>If a higher level is needed.</b> For adequate anaesthesia the 10–8–6 rates are adjusted, or an intravenous adjunct such as a remifentanil infusion is added. [[K3 s. 78]]</li>
  </ul>
  <p>In studies comparing TCI with manual administration, TCI used a lower total propofol dose and was associated with better haemodynamic stability and faster emergence. [[K3 s. 79]]</p>
</section>
<section class="wrap blk ders-sec" id="a07a-p1"><h2>Part I · Multiple true–false</h2>
  <div class="viz"><div data-viz="mtf" data-q="far07a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far07a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far07a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a07a-p2"><h2>Part II · SOE 2 · Pharmacology</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>Describe the conditions under which the Bristol scheme was developed and how the propofol rate changes after the bolus. If you are using remifentanil, how do you plan analgesia at the end of the operation?</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Healthy patients received temazepam premedication, then 3 µg/kg fentanyl followed by a 1 mg/kg propofol bolus. They received nitrous oxide and were ventilated. [[K3 s. 78]]</li>
    <li>The aim was to reach a blood level of about 3 µg/mL in 2 minutes and to maintain it. [[K3 s. 78]] 10 mg/kg/h was given for the first 10 minutes, 8 mg/kg/h for the next 10 minutes, and then 6 mg/kg/h. [[K3 s. 78]]</li>
    <li>The effect of remifentanil is lost rapidly even after a long infusion, and if analgesia is inadequate before stopping, hyperalgesia can develop. [[K3 s. 77]] To provide analgesia before stopping, a regional technique can be used or a long-acting opioid can be given before surgery ends. [[K3 s. 77]]</li>
  </ol>
  <div class="note"><b>Draw.</b> Put time on the horizontal axis and the propofol infusion rate on the vertical axis, and draw the 10–8–6 steps, separating the first and second 10 minutes. [[K3 s. 78]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Which half-life explains early emergence after a propofol bolus? [[K3 s. 76]] How is the metabolism of remifentanil related to muscle mass? [[K3 s. 77]] How is the plasma value on the pump obtained? [[K3 s. 78]]</div>
</section>
<section class="wrap blk ders-sec" id="a07a-ozet"><h2>Summary</h2><ul class="ozet">
  <li>Separate pumps allow independent adjustment of hypnosis and analgesia. [[K3 s. 75]]</li>
  <li>The effect of a propofol bolus is short because of peripheral distribution; return from fat explains the terminal phase, which lasts for hours. [[K3 s. 76]]</li>
  <li>When remifentanil is stopped, analgesia is lost rapidly, so postoperative analgesia must be planned in advance. [[K3 s. 77]]</li>
  <li>In the Bristol model, the bolus is followed by rates of 10–8–6 mg/kg/h. [[K3 s. 78]]</li>
  </ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="07a"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/06c">← 06c · Non-compartmental models and measurement of parameters</a><a href="#/dersler/farmakoloji/07b">Next: 07b · Target-controlled infusion and context-sensitive half-time →</a></nav>
</section>`
};
