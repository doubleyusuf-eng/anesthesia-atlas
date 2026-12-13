VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl38a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['kod', 'Pacemakers and pacing codes'],
    ['icd', 'ICD and CRT'],
    ['tani', 'Identifying the device'],
    ['emi', 'EMI'],
    ['miknatis', 'Magnet'],
    ['elektif', 'Elective plan'],
    ['izlem', 'Monitoring and postoperative care'],
    ['acil', 'Emergency surgery'],
    ['ozel', 'Special procedures'],
    ['yeni', 'Micra and S-ICD'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/38a'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 38 · Lesson 38a · Miller supplement',
    baslik: 'Implantable cardiac pulse generators (CIEDs): NASPE code, device identification on chest X-ray, EMI and management of Micra/S-ICD',
    lede: `Before surgery, answer four questions. What device does the patient have? Patient pacemaker-dependent? Where is electromagnetic interference (EMI) expected? How does the device respond to a magnet? The answers determine whether the device needs reprogramming. ${K8('1273')} ${K8('1280–1281')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl38a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl38a-kod">
  <h2>What does a pacemaker do, and how is its code read?</h2>
  <p class="intro">The term cardiac implantable electronic device (CIED) covers three types of device: permanent pacemakers, implantable cardioverter-defibrillators (ICDs) and cardiac resynchronisation therapy (CRT) devices. The Turkish edition uses IEEC for CIED, IKD for ICD and KRT for CRT. ${K8('1274')} The book reports more than 3 million people with pacemakers and more than 300,000 people with ICDs in the USA, and about 1 million new pacemaker or ICD patients a year worldwide. ${K8('1274')}</p>
  ${sekil('mod', 'SVT or diathermy: what does each mode do?', `The strips are schematic; the behaviour of the modes is based on the definitions in the book. ${K8('1274–1275')}`)}

  <p>The pacemaker is the only effective treatment for symptomatic bradycardia due to sinus node dysfunction and for conduction defects such as complete block. ${K8('1274')} A standard pacemaker has one or two leads. ${K8('1274')} A dual-chamber pacemaker guarantees a minimum atrial rate and ensures that the ventricle contracts within a set time after each atrial contraction; the upper ventricular rate is limited by programming. ${K8('1274')} Pacemaker structure, EGM and VOO/VVI/DDD timing: <a href="#/dersler/fizik/21b">Physics 21b</a>.</p>

  <div class="cols">
    <div class="card"><h3>Capture threshold</h3>
      <p>It is the lowest electrical energy that consistently captures the heart outside the refractory period. ${K8('1274')} Three things determine it: myocardial excitability, current density at the electrode–tissue interface and pulse duration. ${K8('1274')}</p></div>
    <div class="card"><h3>Rate response and sleep function</h3>
      <p>Rate response raises the rate during exertion; the sleep function lowers it at rest. ${K8('1274')} The sensor is usually a piezoelectric type that detects body movement; some use bioimpedance to monitor respiratory rate and/or volume. ${K8('1274')}</p></div>
  </div>

  <div class="tbl-wrap"><table class="tbl"><caption>NASPE/BPEG generic code: first published in 1987, revised in 2002 ${K8('1274')}</caption>
    <thead><tr><th scope="col">I · Paced</th><th scope="col">II · Sensed</th><th scope="col">III · Response to sensing</th><th scope="col">IV · Rate modulation</th><th scope="col">V · Multisite pacing</th></tr></thead>
    <tbody><tr>
      <td>A atrium<br>V ventricle<br>D both (A+V)<br>O none</td>
      <td>A atrium<br>V ventricle<br>D both (A+V)<br>O none</td>
      <td>T triggered<br>I inhibited<br>D both (T+I)<br>O none</td>
      <td>R present<br>O none</td>
      <td>A atrium<br>V ventricle<br>D both (A+V)<br>O none</td>
    </tr></tbody></table></div>

  <div class="tbl-wrap"><table class="tbl"><caption>Modes encountered in the operating theatre ${K8('1274–1275')}</caption>
    <thead><tr><th scope="col">Mode</th><th scope="col">Behaviour</th><th scope="col">Typical use</th></tr></thead>
    <tbody>
      <tr><td><b>AAI</b></td><td>Paces the atrium; the patient’s own atrial beat inhibits the pacemaker. ${K8('1275')}</td><td>Sick sinus syndrome with intact AV conduction ${K8('1275')}</td></tr>
      <tr><td><b>DDDR</b></td><td>An intrinsic beat inhibits the output; if an atrial beat is not followed by a ventricular beat, the ventricle is paced. ${K8('1275')} Rate response is present. ${K8('1275')}</td><td>AV block and/or sick sinus syndrome ${K8('1274–1275')}</td></tr>
      <tr><td><b>DDIR</b></td><td>Paces and senses both chambers. ${K8('1275')} Rate response is enabled, but ventricular pacing does not track a rapid atrial rhythm. ${K8('1275')}</td><td>Patient with supraventricular tachyarrhythmia (SVT) ${K8('1275')}</td></tr>
      <tr><td><b>VVIRV</b></td><td>A ventricular beat inhibits the pacemaker; rate response is present and the ventricle is paced from more than one site. ${K8('1275')}</td><td>Prolonged QRS and heart failure ${K8('1275')}</td></tr>
      <tr><td><b>DOO</b></td><td>Asynchronous: senses nothing and paces both chambers at a fixed rate. ${K8('1275')}</td><td>Protection from perioperative EMI ${K8('1275')}</td></tr>
    </tbody></table></div>

  <p>In DDD mode, ventricular pacing tracks atrial activity; if SVT starts, the ventricle may also be paced rapidly. ${K8('1275')} Most modern pacemakers automatically switch to DDI in this situation (automatic mode switching). ${K8('1275')} Asynchronous mode, in contrast, prevents monopolar diathermy from being mistaken for a heartbeat and pacing from stopping in a pacemaker-dependent patient. ${K8('1275')}</p>
</section>

<section class="wrap blk ders-sec" id="kl38a-icd">
  <h2>ICD and CRT: how do they differ from a pacemaker?</h2>
  <p class="intro">The transvenous ICD has four functions. ${K8('1275')} The device senses atrial or ventricular activity, classifies it into programmed rate zones, terminates ventricular tachycardia (VT) or ventricular fibrillation (VF) with tiered therapy, and paces in bradycardia. ${K8('1275')}</p>
  ${sekil('atp', 'How does antitachycardia pacing break the VT circuit?', `The circuit, rhythm and timing are schematic. In K8 the slow VT limit is given as 188–200; the unit (/min) is inferred from the context. ${K8('1275')}`)}

  <div class="cols">
    <div class="card"><h3>Who is eligible for an ICD?</h3><ul>
      <li><b>Primary prevention:</b> a patient at risk who has not had a ventricular arrhythmia. ${K8('1275')} K8 reports a survival benefit in high-risk patients with a left ventricular ejection fraction (LVEF) below 40% despite optimal medical therapy. ${K8('1275')}</li>
      <li><b>Secondary prevention:</b> a patient who has had a ventricular arrhythmia. ${K8('1275')}</li>
      <li>In ischaemic and non-ischaemic cardiomyopathy, mortality falls by about 23–55%. ${K8('1275')}</li>
      <li>No benefit has been shown in some groups with recent myocardial infarction or coronary bypass. ${K8('1275')}</li>
      <li>In the pivotal trials the mean/median age was 58–67; at the time of the book’s publication many recipients were over 70. ${K8('1275')}</li>
    </ul></div>
    <div class="card"><h3>Inappropriate shock</h3><ul>
      <li>In the series reported by K8, 30–50% of all shocks are inappropriate. ${K8('1275')}</li>
      <li>Causes: SVT mistaken for VT, oversensing of the physiological T wave, lead fracture. ${K8('1275')}</li>
      <li>It is proarrhythmic; it can cause anxiety and depression and lowers quality of life. ${K8('1275')}</li>
    </ul></div>
  </div>

  <p><b>Order of therapy.</b> Antitachycardia pacing (ATP) blocks the re-entry circuit and terminates slow VT (&lt;188–200/min) in about 90% of cases. ${K8('1275')} ATP reduces inappropriate shocks and prolongs battery life. ${K8('1275')} Defibrillation is chosen for VT that does not respond to ATP and for VF. ${K8('1275')} The energy can be increased with each shock or set to the maximum from the start. ${K8('1275')}</p>
  <p><b>VT or SVT?</b> A single-chamber ICD looks at ventricular intervals and QRS morphology, a dual-chamber ICD at atrial intervals and the chamber in which the arrhythmia starts, and a subcutaneous ICD at the surface ECG. ${K8('1275')} The sensitivity and specificity of recognising VT by QRS morphology are above 90%. ${K8('1275')}</p>

  <h3>CRT: why aim for 100% pacing?</h3>
  <p>CRT adds a left ventricular lead, passed through the coronary sinus to the lateral wall, to the right ventricular lead and paces both ventricles together. ${K8('1276')} To see how CRT corrects delayed contraction of the lateral wall, play the animation in <a href="#/dersler/klinik/03d">03d</a>.</p>
  <ul>
    <li><b>Background:</b> in systolic heart failure about 25–40% of patients have a QRS &gt;120 ms; the septum contracts before the lateral wall, so filling and stroke volume fall. ${K8('1276')}</li>
    <li><b>Standard indication in K8:</b> QRS &gt;120 ms, LVEF &lt;35%, sinus rhythm and NYHA III–IV despite optimal medical therapy. ${K8('1276')} The most common conduction defect is left bundle branch block. ${K8('1276')}</li>
    <li><b>Benefits:</b> systolic pressure, stroke volume, cardiac output and dP/dt rise; unlike inotropes, CRT reduces myocardial metabolic demand. ${K8('1276')} Over time mitral regurgitation decreases, NYHA class improves, and admissions and mortality fall. ${K8('1276')}</li>
    <li><b>Non-response:</b> about 30% of suitable patients. ${K8('1276')} Risk factors: ischaemic cardiomyopathy, sustained VT, severe mitral regurgitation, a dilated left ventricle. ${K8('1276')}</li>
    <li><b>What it means for anaesthesia:</b> to preserve synchronisation, treat a CRT patient as pacemaker-dependent. ${K8('1276')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl38a-tani">
  <h2>Identifying the device and preoperative information</h2>
  <p class="intro">If there is no patient card, trace the leads on the chest radiograph (CXR). ${K8('1277')} If the ventricular lead has a thick shock coil, think of an ICD; if there is a lead in the coronary sinus, think of CRT. ${K8('1277')} In a subcutaneous ICD (S-ICD) the generator lies on the left lateral chest and the lead runs subcutaneously along the sternum. ${K8('1284')}</p>
  ${sekil('grafi', 'Pacemaker, ICD and CRT-D on the chest radiograph', `Teaching illustration; not a patient radiograph. ${K8('1277')}`)}

  <p>The lettering on the generator may also indicate the manufacturer. ${K8('1277')} Look for information in this order: the CIED team’s note or the patient card, the chest radiograph, and, if that fails, the manufacturer. ${K8('1277')} The manufacturer reports the device type, the implantation date and the initial settings; it usually cannot report the current battery life or dependence. ${K8('1277')}</p>

  <div class="cols">
    <div class="card"><h3>The anaesthesia team reports</h3><ul>
      <li>Will there be EMI? ${K8('1276')}</li>
      <li>Likelihood of cardioversion or defibrillation ${K8('1276')}</li>
      <li>Patient position ${K8('1276')}</li>
      <li>A surgical field that could damage the leads ${K8('1276')}</li>
      <li>Postoperative monitoring plan ${K8('1276')}</li>
    </ul></div>
    <div class="card"><h3>The CIED team reports</h3><ul>
      <li>Date of last interrogation, device type and reason for implantation ${K8('1276')}</li>
      <li>Battery life, pacemaker dependence, magnet response ${K8('1276')}</li>
      <li>A patient-specific plan; having the plan set by an industry representative is not recommended. ${K8('1276')}</li>
    </ul></div>
  </div>

  <div class="tbl-wrap"><table class="tbl"><caption>What must be known before surgery ${K8('1278')}</caption>
    <thead><tr><th scope="col">Information</th><th scope="col">Criterion</th></tr></thead>
    <tbody>
      <tr><td>Last interrogation</td><td>Pacemaker: within the last 12 months. ${K8('1276')} ICD and CRT: within the last 6 months. ${K8('1276')} The ICD/CRT group has a higher risk of heart failure and decompensation. ${K8('1276')} If the clinical picture has not changed, routine re-interrogation before surgery is not needed. ${K8('1276')} ${K8('1278')}</td></tr>
      <tr><td>Device type</td><td>Pacemaker, ICD, CRT or loop recorder ${K8('1278')}</td></tr>
      <tr><td>Manufacturer and model</td><td>Card, history, CIED note, radiograph or a call to the manufacturer ${K8('1278')}</td></tr>
      <tr><td>Battery life</td><td>Recommended remaining battery life &gt;3 months. ${K8('1277–1278')} Opioids, β-blockers and calcium channel blockers can increase the pacing requirement, and admission may be prolonged. ${K8('1277–1278')} If the battery is low, the generator is replaced before planned surgery. ${K8('1277–1278')}</td></tr>
      <tr><td>Dependence</td><td>The underlying rhythm; in CRT pacing must be 100% ${K8('1278')}</td></tr>
      <tr><td>Magnet response</td><td>Varies with the manufacturer and battery life. ${K8('1278')}</td></tr>
      <tr><td>Pacing threshold</td><td>For safety, the output is set at several times the threshold. ${K8('1278')}</td></tr>
    </tbody></table></div>

  <p>If major surgery or monopolar diathermy within 15 cm of the generator is planned and the device is already close to its replacement period, consider replacing the generator beforehand. ${K8('1273')}</p>

  <div class="card"><h3>Is the patient pacemaker-dependent?</h3><ul>
    <li><b>Definition:</b> there is no rhythm that provides perfusion without pacing. ${K8('1277')}</li>
    <li><b>History:</b> bradyarrhythmia causing syncope; AV node ablation for refractory SVT (it creates complete block, so the patient is dependent). ${K8('1277')}</li>
    <li><b>Test:</b> the CIED team lowers the pacing rate step by step. ${K8('1277–1278')} If an intrinsic rhythm does not appear at about 40–45/min, or symptoms occur, the patient is considered dependent. ${K8('1277–1278')}</li>
    <li><b>CRT:</b> may be considered dependent even if sinus rate and AV conduction are normal. ${K8('1277')}</li>
    <li>A patient who is not dependent can become dependent during surgery with drugs that suppress the SA and AV nodes. ${K8('1278')}</li>
  </ul></div>

  <p>Equipment and support for <b>backup pacing</b> must be ready before the procedure starts. ${K8('1278')} Transoesophageal pacing stimulates the left atrium, requires AV conduction and does not work in heart block. ${K8('1278')} Transcutaneous pacing needs correct pad placement and a high output, and is very uncomfortable for an awake patient. ${K8('1278')} Pacing through a transvenous wire or a pulmonary artery catheter takes time and is not ideal in an emergency. ${K8('1278')} Setting the temporary pacemaker: <a href="#/dersler/klinik/03h">03h</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl38a-emi">
  <h2>Electromagnetic interference (EMI): what does the device misread?</h2>
  <p class="intro">The most common source of EMI is monopolar diathermy. ${K8('1278')} If the diathermy signal is mistaken for a heartbeat, pacing may stop; if it is mistaken for an arrhythmia, the ICD may deliver an inappropriate shock. ${K8('1278')}</p>
  ${sekil('emi', 'The current path and the 15 cm rule', `The current field and traces are schematic; the 15 cm limit and the umbilical level are from the book. ${K8('1278–1279')}`)}

  <p>Monopolar current passes from the probe through the tissue to the return pad, so the position of the pad matters as much as the surgical field. ${K8('1278')} Bipolar current stays between the two tips. ${K8('1278')} EMI is not expected unless it is applied directly to the device. ${K8('1278')} Diathermy physics: <a href="#/dersler/fizik/20">Physics 20</a>.</p>

  <div class="cols">
    <div class="card"><h3>What can EMI do?</h3><ul>
      <li><b>Oversensing:</b> inhibition in a pacemaker and haemodynamic collapse in a dependent patient; inappropriate shock in an ICD. ${K8('1278')}</li>
      <li><b>Damage to the lead–tissue interface:</b> the threshold rises; arrhythmia or loss of capture develops. ${K8('1278–1279')}</li>
      <li><b>Generator damage.</b> Not common in modern devices. ${K8('1278–1279')}</li>
      <li><b>Electrical reset:</b> with ionising radiation or, rarely, with diathermy. ${K8('1279')}</li>
    </ul></div>
    <div class="card"><h3>A reset device</h3><ul>
      <li>A reset activates a manufacturer-specific backup safety mode. ${K8('1279')} The pacemaker usually operates in VVI mode at 65–70/min. ${K8('1279')}</li>
      <li>An ICD also typically paces in VVI mode at 65–70/min, but the VT detection limits change. ${K8('1279')}</li>
      <li>Neither a magnet nor reprogramming prevents a reset. ${K8('1279')} The best protection is keeping the source &gt;15 cm away. ${K8('1279')}</li>
      <li>The magnet response may change; confirm its function with the CIED team. ${K8('1279')}</li>
    </ul></div>
  </div>

  <h3>Using diathermy: what to discuss with the surgeon</h3>
  <ul>
    <li>Bipolar if possible; especially near the generator. ${K8('1273')} ${K8('1279')}</li>
    <li>If monopolar diathermy is needed, pure “cut” mode is preferable to “blend” or “coagulation” mode. ${K8('1273')}</li>
    <li>Short bursts: &lt;4 seconds, with at least 2 seconds between them. ${K8('1273')}</li>
    <li>The pad is placed so that the current does not pass through the generator–heart line. ${K8('1273')}</li>
    <li>If pacing stops or the pacing rate increases inappropriately during diathermy, shorten the bursts, reposition the pad, and use a magnet on a pacemaker whose response has been confirmed. ${K8('1273')} In an ICD the magnet does not prevent pacing inhibition. ${K8('1279')}</li>
  </ul>

  <p><b>The umbilical rule.</b> In a patient with a generator in the chest, if the surgical field and the return pad are below the umbilicus, no reprogramming or magnet is needed. ${K8('1280')} The same applies to procedures above the umbilicus that produce no EMI. ${K8('1278')} Because the plan may change, a magnet should be in the room for every CIED patient. ${K8('1278')} ${K8('1280')}</p>
  <div class="note plain"><b>Atlas note.</b> The text of the book says that for surgery below the umbilicus the patient “should not proceed” to surgery without a magnet or programming ${K8('1278')}; the correct statement is that these are not needed. The book’s own algorithm says the same ${K8('1280')}.</div>
</section>

<section class="wrap blk ders-sec" id="kl38a-miknatis">
  <h2>How magnet responses differ between pacemakers and ICDs</h2>
  <p class="intro">A magnet switches most pacemakers to asynchronous mode. ${K8('1279')} In an ICD, it only stops tachyarrhythmia detection and shocks; it does not make the underlying pacemaker asynchronous. ${K8('1279')}</p>
  ${sekil('miknatis', 'The magnet rate reveals battery life', `The rates are from the book; the horizontal axis and the shape of the decline in the St. Jude magnet rate are schematic. ${K8('1279')}`)}

  <div class="tbl-wrap"><table class="tbl"><caption>Magnet rate in a pacemaker ${K8('1278–1279')}</caption>
    <thead><tr><th scope="col">Manufacturer</th><th scope="col">Battery adequate</th><th scope="col">Elective replacement period</th><th scope="col">Transition</th></tr></thead>
    <tbody>
      <tr><td>Medtronic (paces one chamber in single-chamber devices and both in dual-chamber devices)</td><td>85/min, asynchronous</td><td>65/min</td><td>Two-step: 85 or 65 ${K8('1278–1279')}</td></tr>
      <tr><td>St. Jude (if the magnet response is on)</td><td>100/min, asynchronous</td><td>85/min</td><td>Gradual fall ${K8('1279')}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> One sentence in the book says that in Medtronic devices the rate rises from 65 to 85 as the battery runs down; the correct statement is that it falls from 85 to 65. The values in the same paragraph also show this ${K8('1279')}.</div>

  <p>In some pacemakers the magnet response has been turned off by programming and the magnet does nothing. ${K8('1279')} Confirm the effect before surgery. ${K8('1279')} The magnet rate is usually around 90/min: it may be too high in aortic stenosis or coronary disease, and too low in a patient who needs increased tissue oxygen delivery. ${K8('1279')}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Magnet or reprogramming? ${K8('1279')}</caption>
    <thead><tr><th scope="col"></th><th scope="col">Magnet</th><th scope="col">Reprogramming</th></tr></thead>
    <tbody>
      <tr><th scope="row">Advantage</th><td>Easy; when it is removed the device returns to its previous settings. ${K8('1279')}</td><td>The rate can be chosen to suit the patient, and the magnet does not have to be held in place. ${K8('1279')}</td></tr>
      <tr><th scope="row">Drawback</th><td>The rate cannot be chosen. ${K8('1279')} It is hard to keep in place in a patient who is not supine. ${K8('1279')} If the sinus rate rises with surgical stimulation, the pacemaker competes with the patient’s own beats, and a pulse falling in the refractory period can cause a serious arrhythmia. ${K8('1279')}</td><td>It cannot be reversed without a programmer and the CIED team. ${K8('1279')} Forgetting to turn tachyarrhythmia therapy back on after surgery can be catastrophic. ${K8('1279')}</td></tr>
      <tr><th scope="row">When?</th><td>Supine patient, a pacemaker with a known magnet function, suitable rate ${K8('1280')}</td><td>Significant EMI in a pacemaker-dependent ICD patient ${K8('1279–1280')}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl38a-elektif">
  <h2>Decision-making for non-emergency surgery</h2>
  <p class="intro">First determine whether EMI is expected above the umbilicus. Then identify the device type and finally assess pacemaker dependence. ${K8('1280')}</p>
  ${sekil('elektif', 'Take your patient through the algorithm', `The algorithm assumes that the device’s magnet function is on. ${K8('1280')}`)}

  <div class="cols">
    <div class="card"><h3>Common preparation</h3><ul>
      <li>Have a magnet and equipment for external pacing and defibrillation ready. ${K8('1280')}</li>
      <li>Turn off minute-ventilation-based rate response. ${K8('1273')} Disable rate response if you plan to use a magnet or reprogramme the device. ${K8('1280')} The ventilator can raise the rate by stimulating the minute ventilation sensor, and diathermy by stimulating the transthoracic impedance sensor. ${K8('1280')} This rise may be mistaken for a malfunction and can harm a patient who needs rate control. ${K8('1280')}</li>
      <li>Consider also turning off other rate-enhancement functions; the rhythm can be misinterpreted. ${K8('1273')}</li>
      <li>In major procedures, consider raising the lower rate limit for oxygen delivery. ${K8('1273')}</li>
    </ul></div>
    <div class="card"><h3>EMI above the umbilicus and a pacemaker</h3><ul>
      <li>Dependent patient: a magnet or programming to asynchronous mode. ${K8('1280')}</li>
      <li>Not dependent: if the source is &lt;15 cm from the generator, consider a magnet or programming; keep the magnet ready. ${K8('1280')}</li>
    </ul></div>
    <div class="card"><h3>ICD</h3><ul>
      <li>If the EMI or the return pad is above the umbilicus, tachyarrhythmia therapy is turned off with a magnet or the programmer. ${K8('1280')}</li>
      <li>If the patient is also pacemaker-dependent, the magnet is not enough: the device is programmed to asynchronous mode. ${K8('1280')}</li>
    </ul></div>
    <div class="card"><h3>CRT</h3><ul>
      <li>With EMI above the umbilicus, programme the device for asynchronous pacing above the patient’s intrinsic rate. ${K8('1280')}</li>
      <li>In CRT with a defibrillator (CRT-D), also turn off tachyarrhythmia therapy. ${K8('1280')} The magnet suspends this therapy but does not make pacing asynchronous. ${K8('1280')}</li>
      <li>The QRS may not show the typical wide appearance of right ventricular pacing alone. ${K8('1280')}</li>
      <li>If the device has not been reprogrammed, a patient with a normal sinus rate and conduction can tolerate a short burst of monopolar diathermy; prolonged use disturbs synchrony and worsens haemodynamics. ${K8('1280')}</li>
    </ul></div>
  </div>

  <p>The target depends on the device. ${K8('1276–1277')} In an ordinary dual-chamber pacemaker, right ventricular pacing stimulates the septum before the lateral wall; so, where possible, the patient’s own conduction is preserved. ${K8('1276–1277')} In CRT, the aim is 100% ventricular pacing. ${K8('1276–1277')} ${K8('1280')}</p>
</section>

<section class="wrap blk ders-sec" id="kl38a-izlem">
  <h2>Intraoperative monitoring and the postoperative period</h2>
  <p class="intro">Confirm the mechanical response from the pulse waveform. ${K8('1280–1281')} In ventricular pacing, the paced rate and the pulse rate on the oximeter should be the same. ${K8('1280–1281')}</p>
  ${sekil('nabiz', 'Does a pulse follow every ventricular stimulus?', `In the six-second example traces the rates are representative and correspond to the events counted. ${K8('1280–1281')}`)}

  <ul>
    <li><b>The ECG can be misleading.</b> Diathermy distorts the trace. ${K8('1280–1281')} The monitor may count the spike and the QRS separately and display double the rate. ${K8('1280–1281')} A low-voltage spike may not be visible; the spike enhancement function can also give a false reading. ${K8('1280–1281')}</li>
    <li><b>An arterial line</b> allows the mechanical response to be followed, but it is not routinely placed for a CIED alone. ${K8('1281')}</li>
    <li><b>Central venous or pulmonary artery catheter:</b> new leads placed 1–2 months before surgery are more easily dislodged. ${K8('1281')} The coronary sinus lead has no fixation mechanism and moves more easily than a single-chamber lead. ${K8('1281')}</li>
  </ul>

  <h3>When should the device be re-interrogated?</h3>
  <div class="cols">
    <div class="card"><h3>Most patients</h3><p>Immediate interrogation is not needed; outpatient assessment within 1 month after surgery is appropriate. ${K8('1281')} In the period reported by K8, the Heart Rhythm Society (HRS) accepted this flexibility in low-risk cases and the American Society of Anesthesiologists (ASA) did not. ${K8('1273')} A CIED alone does not warrant prolonged monitoring. The duration depends on the patient’s condition and the course of surgery. ${K8('1281')}</p></div>
    <div class="card"><h3>Before monitoring ends</h3><ul>
      <li>A patient whose tachyarrhythmia therapy has been turned off (monitored until it is turned back on) ${K8('1273')} ${K8('1281')}</li>
      <li>A major procedure with large volume shifts ${K8('1281')}</li>
      <li>Cardioversion, defibrillation or therapeutic radiation ${K8('1281')}</li>
      <li>Pay particular attention to devices reprogrammed before surgery. Reactivate rate-enhancement functions and select appropriate rate and pacing settings. ${K8('1273')}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl38a-acil">
  <h2>Emergency surgery: when the CIED team cannot be reached</h2>
  <p class="intro">Start monitoring with plethysmography or an arterial line, and apply external pacing and defibrillation pads. ${K8('1282')} Examine the ECG (12-lead) or a rhythm strip. ${K8('1281')} If there is a spike before most QRS complexes, treat the patient as pacemaker-dependent. ${K8('1281')}</p>
  ${sekil('acil', 'Emergency surgery with EMI expected above the umbilicus', `HRS/ASA algorithm for EMI above the umbilicus. ${K8('1282')} A low-voltage pacemaker stimulus (spike) may not be visible. ${K8('1280–1281')}`)}

  <div class="tbl-wrap"><table class="tbl"><caption>Four items of information, four sources ${K8('1281')}</caption>
    <thead><tr><th scope="col">What is needed?</th><th scope="col">Where can you find it?</th></tr></thead>
    <tbody>
      <tr><td>Device type</td><td>Patient card, medical record, chest radiograph, manufacturer (Medtronic, St. Jude, Boston Scientific, Biotronik), programmer</td></tr>
      <tr><td>Pacemaker dependence</td><td>Medical record, ECG, rhythm recording, programmer</td></tr>
      <tr><td>EMI risk</td><td>Discussion with the surgeon: monopolar/bipolar, the position of the diathermy and the pad</td></tr>
      <tr><td>Magnet function</td><td>Medical record, programmer</td></tr>
    </tbody></table></div>

  <ul>
    <li><b>Pacemaker-dependent, pacemaker:</b> place a magnet if the EMI is above the umbilicus. ${K8('1281')} In a few pacemakers the magnet function is off; use the pulse oximeter to check that pacing continues. ${K8('1281')}</li>
    <li><b>Not dependent, pacemaker:</b> keep a magnet at hand. ${K8('1281')}</li>
    <li><b>ICD:</b> apply the defibrillator pads, and place a magnet if the EMI is above the umbilicus. ${K8('1281')} Because the magnet will not make the pacemaker asynchronous, the surgeon uses monopolar diathermy in bursts of &lt;5 seconds. ${K8('1281')}</li>
    <li>Assess the device as soon as possible under the supervision of an experienced physician, before telemetry is discontinued. ${K8('1281–1282')}</li>
  </ul>

  <div class="card"><h3>Reading the programmer display without changing settings</h3>
    <p>Even if you have no experience in reprogramming, you can read the following on the main screen: the device type, the mode, the percentage of time paced, the battery status and the lead impedance. ${K8('1282')} The values below belong only to the example device in the book. ${K8('1283')}</p>
    <ul>
      <li><b>Mode:</b> DDD, 60/min; tachyarrhythmia therapy on. ${K8('1283')}</li>
      <li><b>Battery:</b> 3.1 V; in this device the elective replacement indicator (ERI) is 2.45 V. ${K8('1283')}</li>
      <li><b>Pacing burden:</b> atrium 87%, ventricle 95%. ${K8('1283')}</li>
      <li><b>Rate zones and order of therapy</b> (energies in J) ${K8('1283')}
        <ul>
          <li>VT-1 (140/min) → three ATP bursts → 30 → 36 → 36 × 2. ${K8('1283')}</li>
          <li>VT-2 (160/min) → 17.5 → 30 → 36 → 36 × 2. ${K8('1283')}</li>
          <li>VF (182/min) → 17.5 → 36 → 36 × 4. ${K8('1283')}</li>
        </ul></li>
      <li><b>Upper tracking and sensor rates</b> 90 and 110/min, AV delays after a paced and a sensed atrial beat 170 and 150 ms. ${K8('1283')}</li>
      <li><b>Latest capture thresholds</b> (atrium, right and left ventricle respectively) 1.0 / 1.25 / 1.5 V, current lead impedances 500 / 415 / 410 Ω. ${K8('1283')}</li>
      <li><b>Sensed signal</b> 2.2 mV in the atrium, 8.2 mV in the right ventricle. ${K8('1283')}</li>
    </ul></div>
</section>

<section class="wrap blk ders-sec" id="kl38a-ozel">
  <h2>Procedures that deliver high energy to the device</h2>
  <p class="intro">High energy can affect the device. ${K8('1282–1283')} Depending on the procedure, assess the current path, the beam field or the stimulus duration. ${K8('1282–1283')}</p>
  ${sekil('enerji', 'Move the energy source away from the device', `The distances are schematic examples measured from the centre. The dose indicator is representative and does not show a damage threshold. ${K8('1282–1283')}`)}

  <div class="tbl-wrap"><table class="tbl"><caption>Risk and precaution by procedure ${K8('1282–1283')}</caption>
    <thead><tr><th scope="col">Procedure</th><th scope="col">Problem</th><th scope="col">What to do?</th></tr></thead>
    <tbody>
      <tr><td><b>Cardioversion</b></td><td>In old unipolar leads the current circulates between the generator and the lead tip; loss of capture and reset have been reported with anterior–lateral pads. ${K8('1282')} It is rare with a bipolar lead. ${K8('1282')}</td><td>With anterior–posterior pads and the anterior pad &gt;8 cm from the generator, no malfunction was seen in a study of 44 patients. ${K8('1282')}</td></tr>
      <tr><td><b>Radiofrequency ablation</b></td><td>Rare malfunctions include reset, oversensing and undersensing. ${K8('1282')}</td><td>Avoid contact between the catheter and either the generator or the leads. Keep the current path from the tip to the return pad away from the device. ${K8('1282')}</td></tr>
      <tr><td><b>Shock wave lithotripsy</b></td><td>Initially a CIED was a contraindication; the new technology delivers less energy. ${K8('1282')}</td><td>The Canadian guideline reported by K8 recommends a distance of 15 cm and regards lithotripsy as contraindicated if the CIED is in the abdomen. ${K8('1282–1283')} In another study no complication was seen in most devices; if a problem arises, the device is reprogrammed immediately. ${K8('1282–1283')}</td></tr>
      <tr><td><b>Radiation</b></td><td>The diagnostic dose usually has no significant effect; a therapeutic beam can directly damage the circuitry. ${K8('1283')}</td><td>According to K8, the device stays outside the field and the cumulative dose is kept &lt;5 Gy. ${K8('1283')} Sometimes the generator is moved surgically beforehand. ${K8('1283')}</td></tr>
      <tr><td><b>Electroconvulsive therapy (ECT)</b></td><td>Direct device damage has not been reported. ${K8('1283')} Oversensing of the current or myopotentials can inhibit pacing in a dependent patient; inappropriate ICD therapy may occur. ${K8('1283')}</td><td>If the stimulus is &lt;5 seconds, significant oversensing and shock are not expected. ${K8('1283')} If it is longer: asynchronous mode + antitachycardia therapy off. ${K8('1283')} Have a magnet ready for every patient. ${K8('1283')}</td></tr>
      <tr><td><b>Endoscopy</b></td><td>Most endoscopic procedures do not involve diathermy. ${K8('1283')} Inappropriate ICD therapy has been reported when diathermy is used. ${K8('1283')}</td><td>If diathermy is planned, perform the same EMI assessment and discuss the procedure with the CIED team. ${K8('1283')}</td></tr>
    </tbody></table></div>
  <p>ECT is a repeated treatment; the CIED team and the psychiatrist build the plan together from the start. ${K8('1283')} Independently of the device, ECT can also cause sinus tachycardia and ventricular arrhythmia. ${K8('1283')} Anaesthesia for ECT: <a href="#/dersler/klinik/09c">09c</a>; ablation and device implantation: <a href="#/dersler/klinik/38b">38b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl38a-yeni">
  <h2>Micra and the subcutaneous ICD: where does the usual rule break?</h2>
  <p class="intro">The Micra has no magnet sensor; a magnet does nothing. ${K8('1284')} The S-ICD, however, responds to a magnet like other ICDs and signals this with a beep. ${K8('1284')}</p>
  ${sekil('yeni', 'Where are the leadless pacemaker and the subcutaneous ICD located?', `Teaching illustration. ${K8('1284')}`)}

  <div class="cols">
    <div class="card"><h3>Micra (leadless pacemaker)</h3><ul>
      <li>Developed to avoid lead complications such as lead fracture and infection. ${K8('1284')}</li>
      <li>The model described in the book is single-chamber and is placed in the right ventricle through the femoral vein. ${K8('1284')} Its modes are VVIR, VVI, VOO and OVO. ${K8('1284')}</li>
      <li>K8 recommends switching <b>to VOO with the programmer</b> if EMI is expected. ${K8('1284')} The device uses the same programmer as full-size pacemakers. ${K8('1284')} At the time of the book’s publication, perioperative data were limited. ${K8('1284')}</li>
    </ul></div>
    <div class="card"><h3>S-ICD</h3><ul>
      <li>Approved for defibrillation in 2012. ${K8('1284')} It is used in patients who need neither permanent bradycardia pacing nor ATP and who are at risk of malignant ventricular arrhythmia. ${K8('1284')} The S-ICD is advantageous when vascular access is difficult and avoids the need for transvenous lead extraction. ${K8('1284')}</li>
      <li>The entire system lies outside the thoracic cage. ${K8('1284')} The generator is on the left, in the sixth intercostal space between the anterior and mid-axillary lines; the lead is tunnelled to the xiphoid and from there upward along the left parasternal border. ${K8('1284')}</li>
      <li>It cannot provide long-term pacing. ${K8('1284')} It can pace at 50/min for 30 seconds only if profound bradycardia develops after a shock. ${K8('1284')}</li>
      <li>The magnet suspends tachyarrhythmia therapy; when it is removed, the previous setting returns. ${K8('1284')} If no beep is heard, slide the magnet until it is heard. ${K8('1284')}</li>
      <li>Because of its axillary position, reprogramming is best during surgery; once it is turned off, apply external defibrillator pads. ${K8('1284')}</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The book describes the Micra as the only leadless pacemaker approved in the USA ${K8('1284')}; the Micra VR and AV do not respond to a magnet, whereas the Aveir VR and DR may respond. In a pacemaker-dependent Micra patient, if EMI above the umbilicus is expected, plan asynchronous programming.</div>
</section>

<section class="wrap blk ders-sec" id="kl38a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on the pacing code, the magnet, EMI and special devices; mark each statement separately as true or false.</p>
  <div data-viz="mtf" data-q="kl38a-1"></div>
  <div data-viz="mtf" data-q="kl38a-2"></div>
  <div data-viz="mtf" data-q="kl38a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl38a-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>Elective surgery above the umbilicus is planned for a patient with a device on the left side of the chest. The patient does not have their device card with them. On the chest radiograph a thick segment is seen towards the tip of the right ventricular lead; on the ECG there is a spike before almost every QRS. The surgeon wants to use monopolar diathermy. How do you prepare this patient for surgery?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Identify the device:</strong> The thick segment is a shock coil; the device is an ICD. ${K8('1277')} I look for a lead in the coronary sinus to decide whether it is CRT. ${K8('1277')}</li>
    <li><strong>Determine dependence:</strong> I take precautions on the assumption of dependence, and confirm the underlying rhythm and dependence with the CIED team. ${K8('1277–1278')} ${K8('1281')}</li>
    <li><strong>Exchange information:</strong> An interrogation report from the last 6 months, the reason for implantation, battery life (&gt;3 months), threshold and magnet response; in return, the surgical field, EMI, the likelihood of cardioversion or defibrillation, position and the postoperative plan. ${K8('1276–1278')}</li>
    <li><strong>Weigh the EMI risk:</strong> For surgery above the umbilicus I ask for bipolar diathermy. ${K8('1278–1280')} If that is not possible, I ask for pure cut bursts shorter than 4 seconds with at least 2 seconds between them, and a pad that keeps the current away from the generator–heart line. ${K8('1273')} ${K8('1278')}</li>
    <li><strong>Device plan:</strong> Tachyarrhythmia therapy is turned off, pacing is programmed to asynchronous mode, and rate response is turned off. ${K8('1279–1280')} A magnet alone is not enough, because it does not make the ICD’s pacemaker asynchronous. ${K8('1279–1280')}</li>
    <li><strong>Monitoring and backup:</strong> External defibrillation/pacing pads, a magnet, plethysmography; I compare the paced rate with the pulse rate. ${K8('1280–1281')}</li>
    <li><strong>Postoperative:</strong> Continue monitoring the patient until the device is interrogated and tachyarrhythmia therapy is turned back on. ${K8('1273')} ${K8('1281')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the elective algorithm: is the EMI above the umbilicus → pacemaker or ICD → is the patient pacemaker-dependent → action. ${K8('1280')} In the ICD arm show two separate actions: turning off tachyarrhythmia therapy and, in a dependent patient, programming to asynchronous mode. ${K8('1280')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) What would you do if the same patient came for emergency surgery and the CIED team could not be reached? ${K8('1281–1282')} (2) During diathermy the ECG is unreadable and the pulse waveform has disappeared: what is your first request? ${K8('1273')} ${K8('1280–1281')} (3) What would the magnet do if the device were a pacemaker or a Micra? ${K8('1279')} ${K8('1284')} (4) If cardioversion is needed during surgery, where do you place the pads? ${K8('1282')}</div>
</section>

<section class="wrap blk ders-sec" id="kl38a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Code order: paced, sensed, response, rate modulation, multisite pacing. ${K8('1274–1275')} DOO is used to protect against EMI because sensing is disabled. ${K8('1274–1275')}</li>
    <li>On the radiograph a shock coil indicates an ICD and a coronary sinus lead indicates CRT. ${K8('1277–1278')} Interrogation: 12 months for a pacemaker, 6 months for ICD and CRT; battery life &gt;3 months. ${K8('1277–1278')}</li>
    <li>Magnet: asynchronous pacing in most pacemakers, suspension of tachyarrhythmia therapy with the pacing mode unchanged in an ICD, no effect in the Micra. ${K8('1279')} ${K8('1284')}</li>
    <li>With a device in the chest, if the diathermy and pad are below the umbilicus, no programming or magnet is needed; above the umbilicus, the decision depends first on the device type and then on dependence. ${K8('1280')}</li>
    <li>If EMI is expected above the umbilicus, reprogramme the device for asynchronous pacing in pacemaker-dependent patients with an ICD and in all patients with CRT. ${K8('1280')}</li>
    <li>In an emergency, if there is a spike before most QRS complexes, treat the patient as dependent and monitor the pulse. ${K8('1281')} With EMI above the umbilicus, use a magnet, external pads and bursts of &lt;5 seconds for an ICD. ${K8('1281–1282')}</li>
    <li>If tachyarrhythmia therapy has been switched off, continue monitoring until it is reactivated. ${K8('1281')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="38a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/37e">← Closed cardiac operations (PDA, coarctation, BT shunt), catheterisation, adult congenital heart disease (ACHD), paediatric EP and MRI</a>
    <a href="#/dersler/klinik/38b">Next: Anaesthesia in the electrophysiology laboratory: device implantation, laser lead extraction and catheter ablation (HFJV/ICE) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler });

  VERI.sorular['kl38a-1'] = soru(1, 'Which of the following are true about the NASPE/BPEG code, pacing modes and the function of devices?', 'K8 C1 B38 · Basic device function', [
    { t: 'The second letter of the NASPE/BPEG code indicates the chamber that is paced.', d: false, n: 'False. The first letter is the chamber paced and the second is the chamber sensed [[K8 C1 s. 1274]].' },
    { t: 'In DOO mode the pacemaker does not sense the heart’s own electrical activity.', d: true, n: 'True. DOO is asynchronous; it paces both chambers at a fixed rate independent of the underlying rhythm [[K8 C1 s. 1275]].' },
    { t: 'In DDI mode, during supraventricular tachycardia the ventricle is paced at the same rate as the atrium.', d: false, n: 'False. This risk applies to DDD mode; in DDI mode, ventricular pacing does not track a rapid atrial rhythm [[K8 C1 s. 1275]].' },
    { t: 'A transvenous ICD can also act as a pacemaker in bradycardia.', d: true, n: 'True. A transvenous ICD provides pacing in bradycardia [[K8 C1 s. 1275]]. In the S-ICD this support is limited to a short period after a shock [[K8 C1 s. 1284]].' },
    { t: 'In CRT the left ventricular lead is passed through the interatrial septum and placed in the left ventricular cavity.', d: false, n: 'False. The standard route is the coronary sinus; the lead is placed adjacent to the lateral wall [[K8 C1 s. 1276]].' }
  ]);

  VERI.sorular['kl38a-2'] = soru(2, 'Which of the following are true about the application of a magnet and electromagnetic interference (EMI)?', 'K8 C1 B38 · EMI and magnets', [
    { t: 'Applying a magnet to an ICD with an active magnet response stops tachyarrhythmia detection but does not make the device’s pacing mode asynchronous.', d: true, n: 'True. Shock therapy is prevented; the mode of the underlying pacemaker does not change [[K8 C1 s. 1279]].' },
    { t: 'In the transvenous Medtronic pacemaker described in K8, the magnet rate is 65/min when the battery life is adequate.', d: false, n: 'False. It is 85/min with an adequate battery and 65/min in the elective replacement period [[K8 C1 s. 1279]].' },
    { t: 'Applying a magnet prevents an electrical reset due to EMI.', d: false, n: 'False. Neither a magnet nor reprogramming prevents a reset; the source must be kept away from the generator [[K8 C1 s. 1279]].' },
    { t: 'When the generator is in the chest, if both the surgical field and the return pad are below the umbilicus, the device does not need to be reprogrammed.', d: true, n: 'True. In the algorithm, if there is no EMI above the umbilicus, no programming or magnet application is needed; the magnet is kept in the room [[K8 C1 s. 1280]].' },
    { t: 'Bipolar diathermy does not cause EMI unless it is applied directly to the device.', d: true, n: 'True. The current field is small and confined to the two poles of the tip [[K8 C1 s. 1278]].' }
  ]);

  VERI.sorular['kl38a-3'] = soru(3, 'Which of the following are true about the perioperative management of a patient with a CIED and about new devices?', 'K8 C1 B38 · Perioperative management and emerging technologies', [
    { t: 'The Micra leadless pacemaker switches to VOO mode when a magnet is placed on it.', d: false, n: 'False. The Micra has no magnet sensor; it is put into VOO mode with the programmer [[K8 C1 s. 1284]].' },
    { t: 'For patients with an ICD or CRT device, a report of device interrogation performed within the 6 months before surgery should be available.', d: true, n: 'True. For a pacemaker alone this period is 12 months [[K8 C1 s. 1276]].' },
    { t: 'A subcutaneous ICD can pace at 50/min for 30 seconds if profound bradycardia develops after a shock.', d: true, n: 'True. The device cannot provide long-term pacing; there is only this brief post-shock support [[K8 C1 s. 1284]].' },
    { t: 'Transoesophageal pacing requires intact AV conduction.', d: true, n: 'True. Because it stimulates the left atrium, it is ineffective in complete AV block [[K8 C1 s. 1278]].' },
    { t: 'A coronary sinus lead can be dislodged more easily than a single-chamber lead during central venous catheterisation.', d: true, n: 'True. There is no mechanism that fixes the lead in the coronary sinus [[K8 C1 s. 1281]].' }
  ]);
})();
