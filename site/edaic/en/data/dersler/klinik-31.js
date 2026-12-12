VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl31_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['sistem', 'Robot and theatre'],
    ['co2', 'CO₂ insufflation'],
    ['hazirlik', 'Before docking'],
    ['trend', 'Steep Trendelenburg'],
    ['uroloji', 'Urology and fluids'],
    ['karin', 'Gynaecology and general surgery'],
    ['kbb', 'ENT and transoral'],
    ['kalp', 'Robotic cardiac surgery'],
    ['rats', 'RATS'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/31'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 31 · Miller supplement',
    baslik: 'Anaesthesia for robotic surgery: system safety, physiological effects and multi-specialty management',
    lede: `Once the robot is docked, access to the patient is greatly restricted. ${K8(682)} Before docking, establish vascular access, isolate the lung if needed, apply padding and plan neuromuscular blockade. Afterwards, manage the effects of CO₂ and positioning. ${K8('682, 688–689')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl31-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl31-sistem">
  <h2>What does the robot do, and where does it stand in the theatre?</h2>
  <p class="intro">The surgical robot does not work autonomously. ${K8(676)} It is a set of mechanical “helping hands” directed by the surgeon from a console. ${K8(676)}</p>
  ${sekil('ameliyathane', 'Overhead view of a robotic operating theatre', `The layout is schematic; it shows a general surgery arrangement. ${K8(678)}`)}
  <p>The da Vinci system has four components: the surgeon console, the EndoWrist instruments, the optical vision cart and the patient cart with four movable arms. ${K8(676)} The surgeon receives a three-dimensional image from two high-resolution monitors. ${K8(677)} The fingers control the instrument joints; foot pedals control electrocautery, the camera and instrument disengagement. ${K8(677)} The rest of the team follows the procedure on the vision cart screen. ${K8(677)} A second console is usually available for training and collaboration. ${K8(677)}</p>
  ${sekil('bilek', 'Laparoscopic instrument and EndoWrist: in how many directions does each move?', `Instrument shapes are schematic. ${K8('679–681')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>The seven degrees of freedom of the robotic arm ${K8(681)}</caption>
    <thead><tr><th scope="col">Major arm (3)</th><th scope="col">Wrist (3)</th><th scope="col">Surgical action (1)</th></tr></thead>
    <tbody><tr><td>In–out, up–down, side to side</td><td>Yaw (right–left), pitch (up–down), rotation–roll</td><td>Grasping or cutting</td></tr></tbody></table></div>
  <div class="cols">
    <div class="card"><h3>Why is it preferred?</h3><ul>
      <li>Less tissue manipulation and fewer adhesions, possibly faster recovery. ${K8(677)}</li>
      <li>Fewer wound complications (infection, incisional hernia) and a shorter hospital stay. ${K8(677)} With single-port robotic cholecystectomy, however, the risk of incisional hernia is higher. ${K8(685)}</li>
      <li>Motion scaling and reduction of hand tremor. ${K8(679)}</li>
      <li>It is most valuable for organs that need microsurgery and are hard to reach, or when it turns an open procedure into a minimally invasive one. ${K8(679)}</li>
    </ul></div>
    <div class="card"><h3>Brief history</h3><ul>
      <li>1980s: NASA’s remotely controlled robot; then the US Department of Defense’s search for remote surgery. ${K8(676)}</li>
      <li>Early 1990s: the first medical robot to mill bone for hip replacement. ${K8(676)} Mid-decade: AESOP, which positioned the laparoscope by voice command. ${K8(676)}</li>
      <li>1991: a model in which the surgeon sits apart from the patient. ${K8(676)} The rights to ZEUS passed to the manufacturer of da Vinci and production of ZEUS ceased. ${K8(676)}</li>
      <li>By 2018, more than 3 million procedures had been performed with da Vinci. ${K8(676)}</li>
    </ul></div>
  </div>
  <h3>Can a robot intubate?</h3>
  <p>The Kepler Intubation System (KIS) consists of a joystick, a robotic arm, a Pentax videolaryngoscope and software. ${K8(680)} On a manikin, first-attempt success was 100% and the time was 40–60 seconds. ${K8(680)} In the semi-automatic mode, which repeats pre-recorded movements, success was also 100% and the time was under 45 seconds. ${K8(680)} Of the twelve patients, 11 were intubated on the first attempt. ${K8(680)} Successful intubations took about 93 seconds. ${K8(680)} One attempt could not be completed because the equipment fogged up. ${K8(680)} Whether it will become widespread is uncertain. ${K8(680)} It could be used in settings where taking an anaesthetist along is difficult, such as deep-space missions. ${K8(680)}</p>
  <p>Future developments are expected to include smaller, flexible, “snake-like” arms, advances supported by imaging and artificial intelligence, and semi-autonomous surgery. ${K8(679)}</p>
</section>

<section class="wrap blk ders-sec" id="kl31-co2">
  <h2>CO₂ insufflation: absorbed gas and rising pressure</h2>
  <p class="intro">In robotic procedures other than ENT, gas is usually insufflated into a body cavity to improve the surgical view. ${K8('680–681')} CO₂ is preferred: it diffuses quickly and is easily eliminated by breathing, which minimises the risk of gas embolism. ${K8('680–681')}</p>
  ${sekil('co2', 'From the pneumoperitoneum to the lung, vessels and brain', `The pressure scale is an example. ${K8('681–682')} Vessel diameters, flows and lung volumes are schematic. ${K8('681–682')}`)}
  <p>The surgeon tries to keep the intra-abdominal pressure below 20 cmH₂O. ${K8(681)} This reduces vagal stimulation. ${K8(681)} In a patient with a high resting vagal tone or a marked vagal response to insufflation, it may be necessary to give a drug or reduce the pneumoperitoneum. ${K8(681)} CO₂ is absorbed through the lymphatic and venous network. ${K8(681)} Because blood CO₂ levels can rise abruptly, minute ventilation is increased to maintain normocapnia. ${K8(681)}</p>
  <h3>Why is ventilation–perfusion matching disturbed?</h3>
  <p>Pulmonary vasoconstriction has two sources: hypercapnia and acidosis produced by absorbed CO₂, and the physical compression of the lung. ${K8(681)} Functional residual capacity falls and compression atelectasis develops; Trendelenburg increases this. ${K8(681)} The result is V/Q mismatch and a fall in oxygenation. ${K8('681–682')} Atelectasis also triggers hypoxic pulmonary vasoconstriction. ${K8(682)} This response supports gas exchange by redirecting blood to better-ventilated areas. ${K8(682)} Mitochondrial sensors are thought to open voltage-gated calcium channels and raise cytosolic calcium. ${K8(682)} Details: <a href="#/dersler/fizyoloji/23">pulmonary circulation</a>.</p>
  <p>A nasogastric or orogastric tube empties the stomach. ${K8(681)} It can reduce the intra-abdominal pressure but does not eliminate it. ${K8(681)}</p>
  <h3>VCV or PCV?</h3>
  <p>Insufflation lowers compliance, raises airway pressure and worsens hypercapnia. ${K8(682)} Miller recommends switching from volume-controlled ventilation (VCV) to pressure-controlled ventilation (PCV). ${K8(682)} In the randomised study in robotic prostatectomy, the benefit was limited to two parameters. ${K8(682)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>PCV in robotic radical prostatectomy ${K8(682)}</caption>
    <thead><tr><th scope="col">Improved with PCV</th><th scope="col">No benefit shown</th></tr></thead>
    <tbody><tr><td>Lower peak airway pressure, higher compliance</td><td>Central venous pressure, mean pulmonary artery pressure, wedge pressure, cardiac index, PaO₂, mean airway pressure, physiological dead space, shunt fraction</td></tr></tbody></table></div>
  <h3>Other effects of hypercapnia</h3>
  <ul>
    <li><b>Brain.</b> Cerebral vessels dilate and intracranial pressure (ICP) may rise. ${K8(682)} Steep Trendelenburg increases this. ${K8(682)} Take particular care in a patient with a ventriculoperitoneal shunt. ${K8(682)}</li>
    <li><b>Consciousness.</b> The anaesthetic effect increases. ${K8(682)} Miller describes depression of consciousness when PaCO₂ exceeds 80 mmHg in acute hypercapnia. ${K8(682)}</li>
    <li><b>Heart.</b> Myocyte contractility falls and the tendency to arrhythmia may increase. ${K8(682)}</li>
    <li><b>Acid–base.</b> Bicarbonate cannot buffer the CO₂-induced acidosis effectively; respiratory acidosis results. ${K8(682)}</li>
    <li><b>Oxygen delivery.</b> The oxyhaemoglobin curve shifts to the right, release of O₂ to the tissues is easier and, according to Miller, ischaemia may be milder than expected. ${K8(682)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book states that CO₂ shifts the oxyhaemoglobin curve to the right by the Haldane effect. ${K8(682)} This shift is the <b>Bohr effect</b>, whereas the Haldane effect describes how oxygenation reduces the blood’s CO₂ carriage (<a href="#/dersler/fizyoloji/09">CO₂ transport</a>).</div>
  <h3>If the gas goes to the wrong place</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Complications of CO₂ insufflation ${K8(681)}</caption>
    <thead><tr><th scope="col">Complication</th><th scope="col">Frequency</th><th scope="col">Significance</th></tr></thead>
    <tbody>
      <tr><td>Gas embolism</td><td>Rare</td><td>It can be devastating if it lodges in the pulmonary circulation. With an atrial or ventricular septal defect it can reach the brain.</td></tr>
      <tr><td>Atelectasis</td><td>More common</td><td>Less devastating; the effect of insufflation on the diaphragm makes it worse.</td></tr>
      <tr><td>Pneumomediastinum, subcutaneous emphysema</td><td>0.43–2.3%</td><td>Mostly without clinical consequence. Prolonged CO₂ elimination may cause postoperative hypercapnia and acidosis.</td></tr>
      <tr><td>Pneumothorax</td><td>0.03%</td><td>Gas passes into the pleural space through congenital channels in the diaphragm.</td></tr>
    </tbody></table></div>
  <p><b>Factors that increase gas leak:</b> numerous or large-diameter trocars, a loose trocar, difficult placement, long surgery, high gas flow and high gas pressure. ${K8(681)} Limited external visibility and reduced tactile feedback also make gas leaks more frequent in robotic surgery. ${K8(681)} General respiratory management of laparoscopy is in <a href="#/dersler/klinik/05c">Lesson 05c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl31-hazirlik">
  <h2>What must be finished before the robot is docked</h2>
  <p class="intro">The arms are usually tucked at the sides of the trunk and the robot is positioned over the patient. ${K8(682)} Establishing new vascular access afterwards is very difficult. ${K8(682)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Order of tasks relative to docking</caption>
    <thead><tr><th scope="col">Phase</th><th scope="col">To do</th></tr></thead>
    <tbody>
      <tr><td>After induction, before docking</td><td>At least two intravenous cannulae; an arterial line if planned. ${K8(682)} One line can be reserved for boluses of drugs and fluid, the other for vasoactive and neuromuscular blocker infusions. ${K8(682)}</td></tr>
      <tr><td></td><td>A second non-invasive blood pressure cuff with its connector and tubing ready; in prostatectomy it is applied to the other arm. ${K8('682–683')}</td></tr>
      <tr><td></td><td>Foam padding and a silicone pad for the nerves; extra padding for the face, head and neck against the robot arm. ${K8(682)}</td></tr>
      <tr><td>While docked</td><td>Uninterrupted neuromuscular block and continuous monitoring of the block. ${K8(682)} The table is not moved in a way that is incompatible with the robot arms. ${K8(682)}</td></tr>
      <tr><td>Until the robot is undocked</td><td>The block is maintained. ${K8(686)} In mitral surgery, keeping the patient fully paralysed is considered essential. ${K8(686)}</td></tr>
    </tbody></table></div>
  ${sekil('masa', 'What happens if you move the table with the robot docked?', `Angle and strain are schematic; the book gives no figures. ${K8(682)}`)}
  <p>A patient who moves under inadequate anaesthesia or inadequate block can be seriously injured. ${K8(682)} For this reason many clinicians titrate the neuromuscular blocker by infusion. ${K8(682)}</p>
  <p>Because the surgeon is not at the patient’s side, most of the usual feedback is lost. ${K8(682)} Speaking from inside the console also makes team communication harder. ${K8(682)} Miller notes that the risk of iatrogenic injury is much higher than in non-robotic surgery. ${K8(682)}</p>
  <div class="note plain"><b>Atlas note.</b> K8 does not give an emergency undocking protocol in this chapter. In the rehearsal below, the emergency protocols for the device and the institution guide task allocation and the undocking technique.</div>
  ${sekil('ayirma', 'Crisis and emergency undocking with the robot docked', 'Schematic rehearsal example. The arrow shows the direction in which the cart moves away from the table in the overhead drawing.')}
  <div class="note plain"><b>Atlas note.</b> Miller’s statements about da Vinci and AESOP reflect the period in which the book was written. ${K8(676)} Do not move the table if the docked arms do not move with it. ${K8(682)}</div>
</section>

<section class="wrap blk ders-sec" id="kl31-trend">
  <h2>Steep Trendelenburg: what changes from head to foot?</h2>
  <p class="intro">In pelvic surgery the patient lies steeply head-down; for abdominal wall surgery the supine position is usually enough. ${K8(682)}</p>
  ${sekil('trend', 'Head-down patient: sites to protect and physiological effects', `The tilt and the intraocular pressure gauge are schematic. ${K8('682–683')}`)}
  <ul>
    <li><b>Heart.</b> Blood shifts from the legs to the right atrium and preload rises. ${K8(683)} Studies of cardiac index and output have conflicting results. ${K8(683)} In healthy patients, output usually does not change. ${K8(683)} An increase is typically seen only in euvolaemic patients. ${K8(683)} Comorbidity, anaesthesia and preoperative medication can change the response. ${K8(683)}</li>
    <li><b>Eye.</b> The steeper the tilt and the longer the duration, the more intraocular pressure rises. ${K8(683)} Pre-existing eye disease may worsen. ${K8(683)} A few cases of postoperative blindness and visual field loss have been reported. ${K8(683)} See <a href="#/dersler/klinik/15a">intraocular pressure</a> and <a href="#/dersler/klinik/27c">POVL</a>.</li>
    <li><b>Kidney.</b> Pneumoperitoneum markedly reduces urine output. ${K8(683)} This reduction has not been shown to impair renal function over time, but it complicates decisions about fluid management. ${K8(683)}</li>
    <li><b>Brachial plexus.</b> Securing the arms at the sides reduces the risk of hyperextension and makes room for the robot. ${K8(682)} If the arm is abducted, take particular care to avoid hyperextension. ${K8(682)}</li>
    <li><b>Afterwards.</b> Urinary retention, urinary tract infection and subcutaneous emphysema are more common after robotic operations in steep Trendelenburg than after ordinary laparoscopy. ${K8(683)}</li>
  </ul>
  <p>Physiology of the other surgical positions: <a href="#/dersler/klinik/32a">Lesson 32a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl31-uroloji">
  <h2>Urology: fluid balance in robotic prostatectomy</h2>
  <p class="intro">Robot-assisted retropubic prostatectomy (RARP) is probably the most frequent robotic urological procedure. ${K8(683)} Its basic management is in <a href="#/dersler/klinik/12b">Lesson 12b</a>. Here are the additions from Miller.</p>
  ${sekil('sivi', 'Too little fluid, too much fluid: which tissue is harmed?', `The slider is a qualitative model; the book gives no mL value. ${K8(683)}`)}
  <ul>
    <li><b>Preparation.</b> Standard intravenous induction and tracheal intubation. ${K8(683)} Once the patient is placed in the lithotomy position the arms are wrapped; establish both lines beforehand. ${K8(683)} Because a trocar may enter a large vessel, send a sample to the blood bank. ${K8(683)}</li>
    <li><b>Stomach.</b> Many clinicians recommend decompression with an orogastric tube. ${K8(683)} Gastric contents can run into the eye by gravity and cause damage; an empty stomach may also reduce the risk of trocar injury. ${K8(683)}</li>
    <li><b>Face and eyes.</b> Use a face and eye guard against impact. ${K8(683)}</li>
    <li><b>Brain.</b> A raised ICP can cause stroke or bleeding in a fragile patient. ${K8(683)}</li>
    <li><b>Leg.</b> The risk of compartment syndrome is probably below 0.5%. ${K8(683)} Long surgery, obesity and poor positioning increase the risk. ${K8(683)}</li>
  </ul>
  <p>Compared with open or laparoscopic approaches, RARP appears to be associated with fewer transfusions, earlier return of continence and less erectile dysfunction. ${K8(683)} It also appears easier to learn than the laparoscopic technique. ${K8(683)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Other robotic urological procedures</caption>
    <thead><tr><th scope="col">Procedure</th><th scope="col">What to know</th></tr></thead>
    <tbody>
      <tr><td>Radical cystectomy</td><td>Performed robotically since 2003. ${K8(684)} The difficulties are fluid shifts and comorbidities. ${K8(684)} About 1 in 4 patients is readmitted, usually for a week. ${K8(684)} Compared with open surgery, blood loss appears lower and operating time longer with the robot. ${K8(684)} Miller reports no difference in length of stay or in 2-week readmission. ${K8(684)} The data are heterogeneous. ${K8(684)} As in RARP, attention is paid to rises in intracranial and intraocular pressure during CO₂ insufflation and steep Trendelenburg. ${K8(684)}</td></tr>
      <tr><td>Radical nephrectomy</td><td>Miller describes the past use of radical nephrectomy for T1 and T2 renal tumours. ${K8(684)} The robot can improve vision and instrument movement. ${K8(684)} Meta-analyses found similar results. ${K8(684)} Compared with laparoscopy, the robotic approach increases cost and duration. ${K8(684)} Prospective comparisons are few. ${K8(684)}</td></tr>
      <tr><td>Robotic TURP (1980s)</td><td>The six-axis Unimate Puma shortened the duration. ${K8(683)} Less irrigation fluid was absorbed and the risk of TURP syndrome fell. ${K8(683)} The syndrome: <a href="#/dersler/klinik/12a">Lesson 12a</a>.</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl31-karin">
  <h2>Gynaecology and general surgery: what does the robot add?</h2>
  <p class="intro">Compared with laparoscopy, the results are mostly similar; duration and cost often increase. ${K8('684–685')} The difficulty for the anaesthetist is the combination of CO₂ and steep Trendelenburg. ${K8(684)}</p>
  ${sekil('obez', 'When pneumoperitoneum, steep tilt and obesity add up', `The relationships between BMI and pressure, volume and diaphragm movement are schematic. ${K8('681–682, 684')}`)}
  <p>Placing a morbidly obese patient in steep Trendelenburg can be very difficult. ${K8(684)} Pneumoperitoneum exacerbates ventilatory and circulatory problems. ${K8(684)} Even so, a patient who would otherwise need open surgery (BMI &gt; 40) may benefit from a minimally invasive approach. ${K8(684)} Drug doses and airway: <a href="#/dersler/klinik/30b">Lesson 30b</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Comparison of robotic surgery by specialty</caption>
    <thead><tr><th scope="col">Procedure</th><th scope="col">What Miller reports</th></tr></thead>
    <tbody>
      <tr><td>Hysterectomy</td><td>In the period Miller reports, it was the second most frequently performed operation in the USA. ${K8(684)} The robot’s superiority over laparoscopy is uncertain. ${K8(684)} The ACOG recommendation reported by Miller is the <b>vaginal</b> route where possible in benign disease. ${K8(684)}</td></tr>
      <tr><td>Endometrial cancer</td><td>Judged by operating time, proficiency may improve after about 20–30 cases. ${K8(684)} One meta-analysis found similar operating times to those for laparoscopy, shorter hospital stays, less blood loss, fewer conversions to laparotomy, fewer complications and higher costs. ${K8(684)} Other data report a longer duration. ${K8(684)}</td></tr>
      <tr><td>Other gynaecological malignancies</td><td>In the retrospective comparisons reported by Miller, cost, length of stay and complication rate are lower than with open surgery. ${K8(684)}</td></tr>
      <tr><td>Sacrocolpopexy</td><td>The outcome is similar to laparoscopy; duration, postoperative pain and cost may increase. ${K8(684)}</td></tr>
      <tr><td>Myomectomy</td><td>Despite the location of the fibroid and a high BMI, it can allow minimally invasive surgery. ${K8(684)}</td></tr>
      <tr><td>Short, simple procedures</td><td>The ACOG opinion reported by Miller does not recommend the robot for tubal ligation, simple ovarian cyst excision, ectopic pregnancy and bilateral salpingo-oophorectomy. ${K8(684)}</td></tr>
      <tr><td>Colectomy</td><td>No important difference from laparoscopy was found; the studies are small and heterogeneous. ${K8(685)} Duration and cost increase. ${K8(685)} According to a database of 17,000 cases, the shorter stay may offset the cost. ${K8(685)}</td></tr>
      <tr><td>Cholecystectomy</td><td>It can be done through a single incision; the single-port technique has been used in Europe since 2011. ${K8(685)} Most of the increase in duration is before the incision. ${K8(685)} The risk of incisional hernia is higher (about 7–20%). ${K8(685)}</td></tr>
      <tr><td>Liver surgery</td><td>The liver’s deep location and rich blood supply slowed the adoption of laparoscopy. ${K8(685)} No difference in recurrence, spread or survival is seen in laparoscopic hepatectomy; blood loss is lower with minimally invasive techniques than with open surgery. ${K8(685)} The robot adds articulation and three-dimensional vision; an experienced surgeon usually has no difficulty in the transition; the shorter stay may offset the cost. ${K8(685)}</td></tr>
    </tbody></table></div>
  <p>Robotic surgery in gynaecology began with tubal reanastomosis in 1999; it is also used in vesicovaginal fistula repair, salpingo-oophorectomy and ovarian cyst excision. ${K8(684)} In general surgery, the first robotic cholecystectomy was performed in Belgium in 1997. ${K8(684)}</p>
</section>

<section class="wrap blk ders-sec" id="kl31-kbb">
  <h2>ENT and transoral robotic surgery (TORS)</h2>
  <p class="intro">In transoral robotic surgery the arms reach the pharynx through the mouth. ${K8(685)} The aim is to offer a less invasive route in place of large neck dissections. ${K8(685)}</p>
  ${sekil('tors', 'Regions reached with the transoral robot', `The schematic section also shows lateral wall structures. ${K8(685)} Airway management is not drawn. ${K8(685)}`)}
  <ul>
    <li><b>No gas.</b> ENT procedures do not require gas insufflation to obtain a clear surgical view. ${K8(680)} However, Miller also mentions the oral cavity when listing rises in intracompartmental pressure. ${K8(680)}</li>
    <li><b>Use.</b> Lesions of the base of the tongue, pharynx, piriform sinus and nasopharynx; tonsillectomy, adenoid tissue, uvulopalatopharyngoplasty. ${K8(685)} Miller describes the transaxillary approach for the thyroid and parathyroid. ${K8(685)}</li>
    <li><b>Patient.</b> Tonsillectomy is now also performed for refractory tonsillitis and in older patients. ${K8(685)} In children, look for rarely seen comorbidities. ${K8(685)}</li>
    <li><b>Approval.</b> The first use in the maxillofacial field was in 1994. ${K8(685)} The FDA approved the transoral approach to oropharyngeal cancer in 2009. ${K8(685)}</li>
  </ul>
  <p>Miller does not describe an airway plan specific to transoral surgery in this chapter. ${K8(685)} In general preparation, access is planned before docking. ${K8(682)} At the time the book was written, use in the USA was limited and European studies were promising. ${K8(685)}</p>
</section>

<section class="wrap blk ders-sec" id="kl31-kalp">
  <h2>Robotic cardiac surgery: one lung, femoral bypass, TEE</h2>
  <p class="intro">The anaesthetist must know both cardiac and thoracic anaesthesia. The ability to conduct one-lung ventilation (OLV) is essential; the strategy is similar to that in thoracic surgery (<a href="#/dersler/klinik/06b">Lesson 06b</a>). ${K8(686)}</p>
  ${sekil('port', 'Mitral valve and coronary bypass: position and port sites', `The rib cage is schematic. ${K8('686–688')}`)}
  <p>The robot is used for atrial septal defect closure, mitral repair, ductus ligation, totally endoscopic coronary artery bypass (TECAB), atrial fibrillation surgery and left ventricular pacing lead placement. ${K8('685–686')} The team must be ready to convert to open sternotomy at any moment. ${K8(686)} Poor pulmonary function test results or pulmonary hypertension may be contraindications because the patient may be unable to tolerate prolonged OLV. ${K8(686)}</p>
  <p>The internal mammary artery was harvested endoscopically in 1997, and the first totally endoscopic coronary bypass was reported the following year. ${K8(685)} The first reports of robotic mitral valve replacement are also from 1997; FDA approval came in November 2002. ${K8(686)}</p>
  <h3>Femoral cannulation and TEE</h3>
  <ul>
    <li>The femoral vessels are usually used for cardiopulmonary bypass (CPB). ${K8(686)} Because femoral artery dissection can occur, some centres perform preoperative imaging for atherosclerosis. ${K8(686)}</li>
    <li>Transoesophageal echocardiography (TEE) guides the venous cannula to the right atrium–inferior vena cava junction or to the superior vena cava (bicaval view). ${K8(686)}</li>
    <li>Miller reports that a flush with 5000 units of heparin or a heparin infusion is generally used to keep the cannula patent. ${K8(686)}</li>
    <li>An additional vent cannula is advanced into the pulmonary artery; it drains the heart and improves the surgical view. ${K8(686)} TEE guides this too. ${K8(686)}</li>
  </ul>
  <p>Bypass physiology is in <a href="#/dersler/klinik/04a">Lesson 04a</a>.</p>
  <div class="cols">
    <div class="card"><h3>Robotic mitral valve: the sequence</h3><ol>
      <li>Induction, double-lumen tube and OLV. ${K8(686)}</li>
      <li>The right shoulder is raised 30°; the pelvis stays supine for femoral access. ${K8(686)}</li>
      <li>The trocars are inserted through the 4th or 5th intercostal space. Once the operative field is visible, the robot is docked. ${K8(686)} Full paralysis from this moment until undocking. ${K8(686)}</li>
      <li>Valve replacement on CPB through femoral cannulae, with aortic cross-clamp and cardioplegia. ${K8(686)}</li>
      <li>Valve function is assessed with TEE. ${K8(686)} The clamp is removed and the patient is weaned from CPB. ${K8(686)}</li>
      <li>If the patient will stay intubated, the double-lumen tube is exchanged for a single-lumen tube. ${K8(686)}</li>
    </ol></div>
    <div class="card"><h3>Robotic coronary artery bypass grafting (CABG)</h3><ol>
      <li>Preparation and monitoring are as for mitral surgery. ${K8('686–687')} TEE; a pulmonary artery catheter if appropriate. ${K8('686–687')}</li>
      <li>OLV with a double-lumen tube or bronchial blocker. ${K8(687)}</li>
      <li>Modified right lateral decubitus: 30° tilt to the right from supine. ${K8(687)}</li>
      <li>Defibrillation/pacing pads: left posterior chest and right anterolateral chest. ${K8(687)}</li>
      <li>The left arm is raised for the left internal mammary artery, and the right arm for the right. ${K8(687)}</li>
      <li>CO₂ insufflation pressure is usually 5–10 mmHg; it displaces mediastinal fat. ${K8(687)} When the left hemithorax is inflated, both mammary arteries can often be seen. ${K8(687)} The pericardium is opened; amiodarone and a β-blocker may help manage arrhythmias, which are common early after surgery. ${K8(688)}</li>
    </ol></div>
  </div>
  <p>The source gives two descriptions of the port sites: in the coronary bypass figure, the 3rd, 6th and 8th intercostal spaces; in the text, after the right lung is collapsed and the right hemithorax filled with CO₂, three 1 cm ports in the 3rd, 4th and 5th spaces along the anterior axillary line. ${K8('687–688')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Possible exclusion criteria reported by Miller</caption>
    <thead><tr><th scope="col">Mitral valve repair ${K8(686)}</th><th scope="col">Endoscopic coronary bypass ${K8(687)}</th></tr></thead>
    <tbody><tr>
      <td><ul><li>Severe mitral annular calcification</li><li>Severe pulmonary hypertension</li><li>Ischaemic heart disease</li><li>Need to repair more than one valve</li><li>Previous right hemithorax surgery</li><li>Severe aortic and peripheral atherosclerosis</li></ul></td>
      <td><ul><li>Contraindication to OLV</li><li>EF &lt; 30% or decompensated heart failure (NYHA III–IV)</li><li>Moderate–severe aortic and mitral valve disease</li><li>MI within the last 30 days; MI requiring emergency CABG or post-infarction angina</li><li>Calcified, intramyocardial or diffusely diseased LAD</li><li>Large heart on the left of the chest</li><li>Morbid obesity (BMI &gt; 35 kg/m²)</li><li>Severe peripheral vascular disease</li><li>Severe non-cardiac disease</li><li>History of thoracic surgery, pleural adhesions, mediastinal or chest radiotherapy</li></ul></td>
    </tr></tbody></table></div>
  <h3>The balloon that clamps the aorta from inside</h3>
  ${sekil('balon', 'Which monitor alerts you if the endoaortic balloon migrates?', `The pressure traces show only the presence of a signal. Waveform and migration distance are schematic. ${K8('687–688')}`)}
  <ul>
    <li>If bypass is planned, a perfusion catheter with an aortic occlusion balloon, 17 or 21 Fr, is placed through the left femoral artery. ${K8('687–688')} It delivers 4 or 5 L/min of antegrade flow. ${K8('687–688')}</li>
    <li>With TEE, the balloon is placed in the ascending aorta, about 2 cm (2–4 cm in the figure) distal to the valve. ${K8(688)}</li>
    <li>Miller relates the balloon volume (mL) to the sinotubular junction diameter, but because the unit of the diameter is missing, the inflation volume cannot be calculated from this statement. ${K8(688)} A balloon pressure above 300 mmHg usually achieves complete occlusion. ${K8(688)} Colour flow Doppler on TEE is used to check for leakage. ${K8(688)}</li>
    <li><b>Two radial arterial lines:</b> if the balloon occludes the origin of the innominate artery, the right radial pressure signal is lost. ${K8(688)} Proximal migration, towards the valve, is most easily seen with TEE. ${K8(688)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl31-rats">
  <h2>Robotic thoracoscopic surgery (RATS)</h2>
  <p class="intro">RATS combines two physiological challenges, namely prolonged one-lung ventilation and CO₂ insufflation into the hemithorax. ${K8(688)} The rigid chest wall together with the moving heart, lung and mediastinum also makes the surgeon’s work harder. ${K8(688)}</p>
  ${sekil('rats', 'CO₂ in the hemithorax: when does useful compression turn into a crisis?', `The diagram shows possible pressure changes and mediastinal movement. ${K8(689)}`)}
  <p>CO₂ compresses the lung, displaces the mediastinum and improves the surgical view. ${K8(689)} Haemodynamic instability and hypercapnia during OLV may develop. ${K8(689)} Venous gas embolism, reduced venous return and right heart failure can lead to a severe cardiac event. ${K8(689)}</p>
  <p><b>The invisible danger.</b> If the pleura is damaged, CO₂ can pass to the side of the ventilated lung. ${K8(689)} Ventilation becomes difficult; tension pneumothorax or severe subcutaneous emphysema may develop. ${K8(689)} Either can impair the circulation. ${K8(689)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Position by target ${K8(688)}</caption>
    <thead><tr><th scope="col">Target</th><th scope="col">Position</th></tr></thead>
    <tbody>
      <tr><td>Anterior mediastinum</td><td>Supine or slightly lateral; one side is raised 15–30°. The arm on the raised side is held as far back as possible; hyperabduction can injure the brachial plexus.</td></tr>
      <tr><td>Hilar mass, lobectomy</td><td>Full lateral decubitus (90°)</td></tr>
      <tr><td>Posterior mediastinum</td><td>Prone or slightly modified prone</td></tr>
    </tbody></table></div>
  <h3>Before the robot docks</h3>
  <ol>
    <li>Because the patient is usually turned 90°, isolate the lung before turning. ${K8(688)} Methods: <a href="#/dersler/klinik/06a">Lesson 06a</a>.</li>
    <li>If necessary, use extensions for the circuit, the vascular lines and the arterial line. ${K8(688)} Bundle the circuit and lines together and keep them clear of the team and monitors. ${K8('688–689')}</li>
    <li>Insert two large-bore IV cannulae. ${K8(689)} An arterial line is usually inserted to monitor blood pressure and PaCO₂. ${K8(689)}</li>
    <li>Decide beforehand how you will reach the airway with a fibreoptic bronchoscope. ${K8(689)} It is difficult to confirm isolation afterwards; if isolation fails, the operation cannot be completed with RATS. ${K8(689)}</li>
    <li>Prepare for conversion to thoracotomy because of bleeding or poor surgical visibility. ${K8(689)} The conversion rate in pulmonary resection is 0–19%. ${K8(689)} In a new surgeon’s first 20 cases the learning curve is steep; expect more problems. ${K8(689)}</li>
  </ol>
  <p>VATS is established for tumour resection, oesophagectomy, hiatus hernia and lung volume reduction; if the outcome is equivalent, it is preferred to open surgery to shorten hospital stay and reduce, blood loss, pain and morbidity. ${K8(688)} Complex procedures such as pneumonectomy and thymectomy are difficult with VATS; RATS targets this gap, but it generally increases duration and cost. ${K8(688)} Anaesthesia for VATS: <a href="#/dersler/klinik/06c">Lesson 06c</a>.</p>
  <p>Segmentectomy with RATS has also been investigated. ${K8(688)} Robotic surgery is used for thymectomy, management of mediastinal masses, fundoplication, oesophageal surgery and lobectomy. ${K8(688)} Robotic pneumonectomy has been reported from only a few pioneering centres. ${K8(688)} In RATS lobectomy, results are better in high-volume centres. ${K8(689)} Comparisons with VATS have reported similar results. ${K8(689)} Miller draws attention to the higher cost of the robotic approach. ${K8(689)} In early-stage thymoma, hospital stays are shorter and complications are similar to those seen with VATS. ${K8(689)} Oesophagectomy takes a long time, and its results are similar to those of the minimally invasive method. ${K8(689)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Key preparation before the robot is docked</caption>
    <thead><tr><th>Procedure</th><th>Preparation</th><th>Caution</th></tr></thead><tbody>
      <tr><td>RARP</td><td>Steep Trendelenburg; face and eye protection</td><td>Excess fluid is associated with oedema and anastomotic leak, and excessive restriction with tubular necrosis and possible compartment syndrome. ${K8(683)}</td></tr>
      <tr><td>RATS</td><td>Lung isolation before turning; plan for access with a bronchoscope</td><td>Once the robot is docked, confirming isolation becomes difficult. Extensions may be needed for the circuit and lines. ${K8('688–689')}</td></tr>
      <tr><td>Mitral</td><td>Right shoulder 30° up, pelvis supine</td><td>Femoral access is preserved. Full neuromuscular block is maintained until the robot is undocked. ${K8(686)}</td></tr>
      <tr><td>TECAB</td><td>30° tilt to the right; one-lung ventilation</td><td>If an endoaortic balloon is used, two radial lines help to detect innominate artery occlusion, and TEE helps to detect proximal migration. ${K8('687–688')}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl31-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on CO₂ and positioning physiology, docking safety, and robotic cardiac and thoracic surgery. Judge each statement on its own.</p>
  <div data-viz="mtf" data-q="kl31-1"></div>
  <div data-viz="mtf" data-q="kl31-2"></div>
  <div data-viz="mtf" data-q="kl31-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl31-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A robot-assisted retropubic prostatectomy is planned for an obese patient with a ventriculoperitoneal shunt. Describe your anaesthetic plan. During the prolonged operation, with the robot docked, airway pressure rises and hypercapnia and subcutaneous emphysema develop. What do you suspect and how would you manage it?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>Name the risks:</b> pneumoperitoneum + steep Trendelenburg; raised ICP (shunt), intraocular pressure, compartment syndrome with long duration and obesity. ${K8('682–683')}</li>
    <li><b>Before docking:</b> two IV lines, a spare blood pressure cuff, an arterial line if needed, an orogastric tube, a blood sample; protection of nerves, face and eyes. ${K8('682–683')}</li>
    <li><b>Maintenance:</b> neuromuscular block titrated by infusion and continuously monitored; increased minute ventilation for normocapnia. ${K8('681–682')} In the study quoted, PCV lowered peak pressure but showed no benefit in PaO₂. ${K8('681–682')}</li>
    <li><b>Fluid:</b> before the anastomosis, excess fluid carries a risk of leak and oedema, and excessive restriction a risk of acute tubular necrosis and compartment syndrome. ${K8(683)}</li>
    <li><b>Diagnosis of the crisis:</b> the CO₂ leak may be accompanied by pneumomediastinum or pneumothorax. ${K8(681)} Also assess for atelectasis. ${K8(681)} A loose trocar, high gas pressure and long duration increase the risk. ${K8(681)}</li>
    <li><b>Managing the crisis:</b> alert the surgeon and increase minute ventilation for normocapnia. ${K8(681)} Review with the surgeon the factors associated with the leak (gas pressure, flow rate, loose trocar). ${K8(681)} Prevent any movement of the table that is incompatible with the robot arms. ${K8(682)}</li>
    <li><b>Afterwards:</b> elimination of the absorbed CO₂ may be prolonged; monitor for hypercapnia and acidosis. ${K8(681)} Include the possibility of glottic oedema in the extubation decision. ${K8(683)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw a patient lying head-down. ${K8('681–682')} Draw two arrows from the pneumoperitoneum: “absorption” (hypercapnia → pulmonary vasoconstriction, cerebral vasodilatation) and “pressure” (FRC ↓ → atelectasis → V/Q mismatch). ${K8('681–682')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) Why might two radial arterial lines be requested when an endoaortic balloon is used? ${K8(688)} (2) Why is lung isolation confirmed before the robot docks in RATS? ${K8('688–689')} (3) Does steep Trendelenburg increase cardiac output in every patient? ${K8(683)} (4) Which patient is not suitable for endoscopic coronary bypass? ${K8(687)}</div>
</section>

<section class="wrap blk ders-sec" id="kl31-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Once the robot is docked, access is restricted. ${K8(682)} Therefore at least two IV lines, a spare blood pressure cuff, padding and, if needed, an arterial line are ready beforehand. ${K8(682)}</li>
    <li>While docked, patient movement and movement of the table that is incompatible with the arms are prevented. ${K8(682)} The neuromuscular block continues without interruption and is monitored. ${K8(682)}</li>
    <li>CO₂ acts in two ways: absorption causes hypercapnia and pressure causes atelectasis. ${K8(681)} Subcutaneous emphysema or pneumomediastinum occurs in 0.43–2.3% of cases and pneumothorax in 0.03%. ${K8(681)}</li>
    <li>Steep Trendelenburg raises ICP and intraocular pressure; the cardiac output response depends on volume status and the patient. ${K8('682–683')}</li>
    <li>In RARP, excess fluid is associated with anastomotic leak and glottic oedema, and excessive restriction with acute tubular necrosis and possible compartment syndrome. ${K8(683)}</li>
    <li>In robotic cardiac surgery, OLV is planned. ${K8(686)} If CPB is needed, femoral cannulation is usually performed and TEE guides it. ${K8(686)} If the balloon occludes the origin of the innominate artery, the right radial signal is lost. ${K8(688)}</li>
    <li>In RATS, the lung is isolated before turning. ${K8('688–689')} If ventilation becomes difficult and the circulation is impaired, think of tension pneumothorax. ${K8('688–689')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="31"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/30b">← Anaesthetic management, drug dosing and complications in obesity and bariatric surgery</a>
    <a href="#/dersler/klinik/32a">Next: Physiology of surgical positions and position-specific risks (supine, lithotomy, lateral, prone) →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl31-1'] = soru(1, 'Regarding CO₂ insufflation and steep Trendelenburg positioning in robotic surgery:', 'K8 C2 B71 · Physiology', [
    { t: 'In the randomised prostatectomy study reported by Miller, pressure-controlled ventilation was shown to raise arterial oxygen tension compared with volume-controlled ventilation.', d: false,
      n: 'False. In the randomised study only the peak airway pressure fell and compliance rose; there was no benefit in PaO₂, dead space or shunt [[K8 C2 s. 682]].' },
    { t: 'Absorbed CO₂ causes vasoconstriction in the pulmonary vessels and vasodilatation in the cerebral vessels.', d: true,
      n: 'True. Hypercapnia constricts pulmonary vessels, dilates cerebral vessels and can raise ICP [[K8 C2 s. 681–682]].' },
    { t: 'Steep Trendelenburg positioning increases cardiac output in every patient, regardless of volume status.', d: false,
      n: 'False. The study results are conflicting; an increase in output is typically seen only in euvolaemic patients [[K8 C2 s. 683]].' },
    { t: 'The fall in urine output caused by pneumoperitoneum indicates permanent renal impairment.', d: false,
      n: 'False. Urine output falls markedly, but this fall has not been shown to impair renal function over time [[K8 C2 s. 683]].' },
    { t: 'With CO₂ insufflation, pneumothorax has been reported less often than subcutaneous emphysema or pneumomediastinum.', d: true,
      n: 'True. Pneumothorax occurs in 0.03% of cases and subcutaneous emphysema or pneumomediastinum in 0.43–2.3% [[K8 C2 s. 681]].' }
  ]);

  VERI.sorular['kl31-2'] = soru(2, 'Regarding robot docking and anaesthetic management in robot-assisted prostatectomy:', 'K8 C2 B71 · Safety and urology', [
    { t: 'The tilt of an operating table that does not move in synchrony with the robotic arms can be changed while the robot arms are inside the patient, because the trocars move with the table.', d: false,
      n: 'False. The robot arms do not move with the table; if the table is moved, the tissues inside the patient can tear [[K8 C2 s. 682]].' },
    { t: 'It is recommended that at least two intravenous cannulae and a spare non-invasive blood pressure cuff be prepared before the robot is positioned.', d: true,
      n: 'True. Once the robot is docked, access to the patient is obstructed. Spare equipment allows greater flexibility in monitoring [[K8 C2 s. 682]].' },
    { t: 'Giving excess fluid before the bladder and urethra are reconnected is associated with an increased risk of anastomotic leak.', d: true,
      n: 'True. Excess fluid is also associated with glottic and periocular oedema [[K8 C2 s. 683]].' },
    { t: 'Severe fluid restriction in robot-assisted prostatectomy eliminates the risk of compartment syndrome.', d: false,
      n: 'False. Excessive restriction can be associated with acute tubular necrosis and possible compartment syndrome due to low blood pressure in the legs [[K8 C2 s. 683]].' },
    { t: 'Emptying the stomach with an orogastric tube is also considered protective against gastric contents running into the eye.', d: true,
      n: 'True. In a head-down patient gastric contents can run into the eye; an empty stomach may also reduce the risk of trocar injury [[K8 C2 s. 683]].' }
  ]);

  VERI.sorular['kl31-3'] = soru(3, 'Regarding anaesthesia for robotic cardiac and thoracic surgery:', 'K8 C2 B71 · Cardiac surgery and RATS', [
    { t: 'Occlusion of the origin of the innominate artery by the endoaortic balloon can be detected by loss of the right radial arterial pressure signal.', d: true,
      n: 'True. For this reason bilateral radial arterial lines are useful [[K8 C2 s. 688]].' },
    { t: 'Among the possible exclusion criteria for endoscopic coronary bypass is an ejection fraction below 30%.', d: true,
      n: 'True. Box 71.2 lists EF < 30% or decompensated heart failure [[K8 C2 s. 687]].' },
    { t: 'In RATS, lung isolation should be achieved after the patient has been turned and the robot docked.', d: false,
      n: 'False. The lung is isolated before the patient is turned. Isolation is difficult to confirm once the robot is docked [[K8 C2 s. 688–689]].' },
    { t: 'During RATS, pleural damage can lead to CO₂ spreading to the side of the ventilated lung and to tension pneumothorax.', d: true,
      n: 'True. Ventilation becomes difficult and haemodynamic instability may develop [[K8 C2 s. 689]].' },
    { t: 'In robotic mitral valve surgery, keeping the pelvis supine makes access to the femoral vessels easier.', d: true,
      n: 'True. The right shoulder is raised 30° while the pelvis stays supine [[K8 C2 s. 686]].' }
  ]);
})();
