(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/18b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 18 · Lesson 18b',
    baslik: 'Neuraxial labour analgesia: epidural, CSE and complications',
    lede: 'Sensory block by stage of labour, spinal opioids alone, lumbar epidural technique, activation protocol, management of complications and CSE/DPE approaches.',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-yolak">Nerve blocks and stages</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-opioid">Opioids and contraindications</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-teknik">Epidural technique and catheter</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-aktivasyon">Activation and test dose</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-komplikasyon">Management of complications</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-kse">CSE, DPE and emergency GA</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-p1">Part I</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-p2">Part II</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-ozet">Summary</a>
</nav>

<section class="wrap blk ders-sec" id="kl18b-yolak">
  <h2>Pain pathways and block level by stage of labour</h2>
  <p class="intro">The target sensory block in labour analgesia varies with the stage of labour. On moving into the second stage, the analgesia provided in the first stage is maintained and the block is extended to the sacral dermatomes so that it also covers the perineum [[K7 s. 1612, 1618]].</p>

  <p>Epidural and intrathecal techniques, used alone or in combination, are today the most commonly preferred methods because they can provide excellent analgesia while keeping the mother awake and cooperative during labour and delivery [[K7 s. 1609]]. For the basic physiology of pregnancy and uterotonic pharmacology, see the lessons <a href="#/dersler/fizyoloji/82">Physiology 82</a> and <a href="#/dersler/farmakoloji/26b">Pharmacology 26b</a>.</p>

  <p>Pudendal and paracervical blocks were covered in the previous lesson: <a href="#/dersler/klinik/18a">18a</a>.</p>

  <p>Obstetric caudal injections have largely been abandoned because they are less versatile than lumbar epidurals [[K7 s. 1612]]. Although they are effective for perineal anaesthesia, they require a large volume of local anaesthetic to block the upper lumbar and lower thoracic dermatomes [[K7 s. 1612]]. Caudal injections have also been associated with early pelvic muscle paralysis, which can impair normal rotation of the fetal head, and with a small risk of accidental fetal puncture [[K7 s. 1612]].</p>

  <div class="card">
    <p><strong>Neural blockade targets by stage of labour and choice of technique:</strong></p>
    <ul>
      <li><strong>First-stage analgesia (T10–L1):</strong> To relieve the visceral pain of cervical dilatation and uterine contractions, neural blockade with a sensory level of <code>T10–L1</code> is required [[K7 s. 1612]].</li>
      <li><strong>Second-stage analgesia (T10–S4):</strong> Because perineal stretching is added in the second stage, pain control must cover the <code>T10–S4</code> dermatomes [[K7 s. 1612]].</li>
      <li><strong>Most effective techniques:</strong> Programmed intermittent epidural bolus (PIEB) and continuous epidural analgesia are the most effective methods for labour pain; besides relieving the first stage, they can also be used for the vaginal delivery or caesarean section anaesthesia that may follow [[K7 s. 1612]].</li>
      <li><strong>Late-presenting parturients:</strong> If pain relief is started just before vaginal delivery (in the second stage), single-shot epidural, spinal or combined spinal–epidural (CSE) analgesia may be appropriate [[K7 s. 1612]].</li>
    </ul>
  </div>

  ${sekil('kl18b_sinir', 'Spinal entry levels of labour pain: stage 1, stage 2 and caudal block', [
    'In the first stage, a sensory block at T10–L1 is sufficient for the pain caused by uterine contractions and cervical dilatation. Continuous epidural analgesia started in this stage can also be used for vaginal delivery [[K7 s. 1612]].',
    'In the second stage, when the perineum is stretched, the lower limit of the sensory block must extend to S4. A parturient with an epidural catheter is positioned semi-sitting or sitting before the top-up dose [[K7 s. 1612, 1618–1619]].',
    'Caudal block provides analgesia of the perineum. A large volume is needed to reach the upper lumbar and lower thoracic dermatomes. Early paralysis of the pelvic muscles can prevent normal rotation of the fetal head [[K7 s. 1612]].'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-opioid">
  <h2>Spinal opioids, local anaesthetic synergy and contraindications</h2>
  <p class="intro">Spinal opioids or local anaesthetics alone can also provide analgesia; however, techniques that combine the two reduce the dose requirement through synergy and offer safer, more satisfactory pain control in most parturients.</p>

  <p>The synergy between opioids and local anaesthetics arises from their different mechanisms of action, so it lowers both the drug doses and maternal side effects, and it does not cause significant depression in the newborn [[K7 s. 1609–1610]]. In contrast, when opioids are given alone as a single intrathecal injection or as intermittent boluses through an epidural/intrathecal catheter, relatively high doses are required for labour [[K7 s. 1610]]. For example, the <code>ED50</code> in labour pain is <code>124 mcg</code> for epidural fentanyl and <code>21 mcg</code> for epidural sufentanil [[K7 s. 1610]]. High opioid doses increase the risk of side effects such as respiratory depression in particular, as well as pruritus, nausea, vomiting and sedation; the side effects that develop can be relieved with low-dose intravenous naloxone (<code>0.1–0.2 mg/h</code>) [[K7 s. 1610]].</p>

  <p>Opioid-only techniques are most valuable in high-risk patients who cannot tolerate the functional sympathectomy produced by spinal or epidural anaesthesia [[K7 s. 1610]]. This group includes parturients with hypovolaemia or severe cardiovascular disease such as moderate–severe aortic stenosis, tetralogy of Fallot, Eisenmenger syndrome or pulmonary hypertension [[K7 s. 1610]]. Except for pethidine, which has local anaesthetic properties, spinal opioids alone produce no motor block or sympathectomy and preserve the woman's ability to push [[K7 s. 1610]]. On the other hand, the most important disadvantages are that analgesia may be inadequate and that perineal relaxation cannot be achieved [[K7 s. 1610]].</p>

  <table class="tablo kl18b-tablo">
    <thead>
      <tr>
        <th>Route and agent</th>
        <th>Dose, onset and duration</th>
        <th>Clinical effect and warnings</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Intrathecal morphine (single dose)</td>
        <td><code>0.1–0.3 mg</code> · Onset <code>45–60 min</code> · Duration <code>4–6 h</code></td>
        <td>Provides long-lasting analgesia in the first stage; however, its onset is slow and it may be inadequate in many parturients; because higher doses increase side effects, morphine is rarely used alone [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Intrathecal combined regimen</td>
        <td>Morphine <code>0.1–0.25 mg</code> + fentanyl <code>12.5 mcg</code> or sufentanil <code>5 mcg</code> · Onset <code>5 min</code></td>
        <td>Adding a lipophilic opioid makes analgesia start much faster (5 min); earlier reports of fetal bradycardia after sufentanil have not been confirmed by later studies [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Intrathecal catheter (intermittent)</td>
        <td>Pethidine <code>10–15 mg</code>, fentanyl <code>12.5–25 mcg</code> or sufentanil <code>3–10 mcg</code></td>
        <td>Provides adequate intermittent analgesia throughout labour; hypotension that can develop after intrathecal opioid may be due to analgesia and a fall in circulating catecholamines [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Epidural morphine (single dose)</td>
        <td>Morphine <code>≥7.5 mg</code> · Onset <code>30–60 min</code> · Duration <code>12–24 h</code></td>
        <td>Not recommended because analgesia is adequate only in early first stage and because it increases the risk of delayed respiratory depression, which can last up to 12–24 hours [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Epidural lipophilic opioids</td>
        <td>Pethidine <code>50–100 mg</code> (<code>1–3 h</code>); fentanyl <code>50–150 mcg</code> or sufentanil <code>10–20 mcg</code> (<code>5–10 min</code>; <code>1–2 h</code>)</td>
        <td>Fentanyl and sufentanil give analgesia in 5–10 minutes with few side effects; although single-injection epidural opioids do not appear to cause significant neonatal depression, caution is needed with repeated doses [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Epidural combined regimen</td>
        <td>Morphine <code>2.5 mg</code> + fentanyl <code>25–50 mcg</code> or sufentanil <code>7.5–10 mcg</code> · Duration <code>4–5 h</code></td>
        <td>Gives faster-onset and prolonged analgesia with fewer side effects than high-dose morphine alone [[K7 s. 1611]]</td>
      </tr>
    </tbody>
  </table>

  <div class="card">
    <p><strong>Contraindications to regional anaesthesia, anticoagulant intervals and mandatory resuscitation preparedness:</strong></p>
    <ul>
      <li><strong>Absolute contraindications:</strong> Patient refusal, infection at the injection site, coagulopathy, marked hypovolaemia and true allergy to the chosen local anaesthetic are absolute barriers to regional block; in addition, the patient's inability to cooperate may prevent successful performance [[K7 s. 1612]].</li>
      <li><strong>Anticoagulation and haemostasis:</strong> Full anticoagulation markedly increases the risks associated with neuraxial block; as a general rule, regional anaesthesia should not be performed within <code>4–6 hours</code> of subcutaneous unfractionated heparin or within <code>10–12 hours</code> of low-molecular-weight heparin (LMWH) [[K7 s. 1612]]. Thrombocytopenia and concurrent use of antiplatelet agents also raise the risk of spinal haematoma [[K7 s. 1612]].</li>
      <li><strong>VBAC (vaginal birth after caesarean):</strong> It is not a contraindication to regional analgesia during labour [[K7 s. 1612]]. The concern that an epidural may mask the pain of uterine rupture is not in itself a justification, because even without analgesia not all dehiscences cause pain, and changes in uterine tone and contraction pattern may be more reliable indicators of rupture [[K7 s. 1612]].</li>
      <li><strong>Mandatory resuscitation equipment and monitors:</strong> Whenever any regional block is performed, oxygen, suction, a face mask with a device for positive-pressure ventilation, a working laryngoscope and blades, <code>6 or 6.5 mm</code> endotracheal tubes, oral/nasal airways, IV fluids, ephedrine, atropine, propofol and suxamethonium must be immediately available [[K7 s. 1612–1613]]. Blood pressure and heart rate monitoring are mandatory; a pulse oximeter and capnograph should be kept ready, and a videolaryngoscope or an intubating laryngeal mask should be available for a difficult airway [[K7 s. 1613]].</li>
    </ul>
  </div>

  ${sekil('kl18b_opioid', 'Onset–duration chart of spinal opioids and waiting interval after heparin', [
    'Spinal opioids given alone provide analgesia in parturients at high cardiac risk without sympathetic or motor blockade.',
    'The slow onset (45–60 min) of intrathecal morphine is shortened to 5 minutes by adding 12.5 mcg fentanyl or 5 mcg sufentanil.',
    'Epidural morphine ≥7.5 mg is not recommended because of the risk of delayed respiratory depression lasting up to 12–24 hours.',
    'The block is delayed 4–6 hours after SC UFH and 10–12 hours after LMWH; VBAC is not a contraindication.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-teknik">
  <h2>Lumbar epidural analgesia: timing, technique and catheter selection</h2>
  <p class="intro">When dilute local anaesthetic–opioid mixtures are used, epidural analgesia started in early labour does not slow labour and makes it possible to avoid general anaesthesia in a possible emergency caesarean section.</p>

  <p>After the obstetrician's assessment, epidural analgesia can be started in early labour [[K7 s. 1613]]. When dilute local anaesthetic–opioid mixtures are used, epidural analgesia does not increase the rate of operative (for example forceps) delivery or the oxytocin requirement; it does not increase caesarean rates and has minimal effect, if any, on the progress of labour [[K7 s. 1613]]. Recent reports suggesting a link between epidural analgesia and autism spectrum disorders are misleading because they do not take into account other intrapartum risk factors that can affect the duration of labour and the child's development [[K7 s. 1613]]. Placing the catheter while the patient is still in less pain makes positioning easier and, if an emergency caesarean section becomes necessary, a ready functioning catheter allows general anaesthesia to be avoided [[K7 s. 1613]].</p>

  <p>During the procedure, the patient can be placed in the lateral or sitting position [[K7 s. 1613]]. The sitting position often makes it easier to identify the midline and spinal structures, especially in obese patients; it also promotes sacral spread of epidural doses given for vaginal delivery in the second stage [[K7 s. 1613]]. Because identifying the epidural space can be difficult even in experienced hands, the incidence of accidental dural puncture ("wet tap") in obstetric patients ranges from <code>0.25–9%</code> depending on the clinician's experience [[K7 s. 1613]]. For the ligamentous and canal anatomy of the lumbar spine, see the lessons <a href="#/dersler/anatomi/03a">Anatomy 03a</a> and <a href="#/dersler/anatomi/03b">03b</a>.</p>

  <p>Most clinicians adopt the midline approach, whereas a few practitioners prefer the paramedian approach [[K7 s. 1614]]. In the parturient the mean depth of the lumbar epidural space from the skin is <code>6 cm</code>; the <code>L3–4</code> or <code>L4–5</code> interspace is generally the most suitable entry level for achieving <code>T10–S5</code> neural blockade [[K7 s. 1614]]. Two different methods, and ultrasound guidance when necessary, are used to recognise loss of resistance (LOR) while the needle is advanced [[K7 s. 1614–1615]]:</p>

  <div class="card">
    <p><strong>Loss-of-resistance techniques, ultrasound guidance and management of wet tap:</strong></p>
    <ul>
      <li><strong>One-handed continuous pressure technique:</strong> Most anaesthetists advance the epidural needle with the left hand braced against the patient's back while applying continuous pressure to the plunger of a glass syringe filled with sterile saline; many practitioners add a small compressible air bubble to the saline and gently tap the plunger to be sure that it slides freely without sticking to the syringe barrel [[K7 s. 1613–1615]].</li>
      <li><strong>Two-handed intermittent pressure (Weiss-winged needle) technique:</strong> Some clinicians hold the wings of the Weiss epidural needle with both hands and advance the needle <code>2–3 mm</code> at a time [[K7 s. 1614–1615]]. During these advances the resistance encountered by the needle is felt through tactile feedback, and between steps brief intermittent presses on the plunger of an air-filled LOR syringe distinguish different tissue densities more precisely [[K7 s. 1614–1615]].</li>
      <li><strong>Air volume limit:</strong> When air is used to detect loss of resistance, the injected volume should be limited; giving large volumes of air such as <code>&gt;2–3 mL</code> into the epidural space has been associated with patchy or unilateral analgesia and headache [[K7 s. 1614]].</li>
      <li><strong>Ultrasound guidance:</strong> Ultrasound guidance, recommended to assist epidural catheter placement, lets the practitioner predict the depth of the epidural space and determine the best needle angle [[K7 s. 1614]]. Its benefit is most evident in obese patients in whom anatomical landmarks are hard to identify; however, it has been adopted by few practitioners because it is highly operator dependent [[K7 s. 1614]].</li>
      <li><strong>Options after accidental dural puncture (wet tap):</strong> (1) The epidural catheter can be advanced into the subarachnoid space and used for continuous spinal analgesia and anaesthesia (the typical regimen is an infusion of <code>0.0625–0.125% bupivacaine + 2–3 mcg/mL fentanyl</code> started at <code>1–3 mL/h</code>); or (2) the needle is removed completely and epidural placement is attempted again at another spinal level [[K7 s. 1615–1616]].</li>
    </ul>
  </div>

  <table class="tablo kl18b-tablo">
    <thead>
      <tr>
        <th>Catheter parameter</th>
        <th>Choice and recommended size</th>
        <th>Physiological and technical rationale</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Orifice design</td>
        <td>Multi-orifice catheter</td>
        <td>Compared with a single-orifice catheter, it causes fewer unilateral blocks and greatly reduces the incidence of false-negative aspiration when assessing intravascular or intrathecal placement [[K7 s. 1616]]</td>
      </tr>
      <tr>
        <td>Length within the epidural space</td>
        <td>Multi-orifice <code>4–6 cm</code>; single-orifice <code>3–5 cm</code></td>
        <td>Short lengths such as <code>&lt;5 cm</code> may allow the catheter to slip out of the epidural space with flexion/extension movements of the spine in obese patients; excessive insertion increases the risk of unilateral analgesia, entry into an epidural vein or catheter knotting [[K7 s. 1616]]</td>
      </tr>
      <tr>
        <td>Shaft and tip structure</td>
        <td>Spiral-wire-reinforced catheter, spring/spiral tip without stylet</td>
        <td>The spiral-wire-reinforced shaft is very resistant to kinking; a spiral or spring-shaped tip, especially when used without a stylet, is associated with less frequent and milder paraesthesia [[K7 s. 1616]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl18b_epidural', 'Layers, epidural needle and catheter position in adult lumbar epidural placement')}
  ${sekil('kl18b_lor', 'Loss-of-resistance techniques: continuous pressure and intermittent advancement with Weiss wings', 'Left: hand braced against the back with continuous saline pressure; right: two-handed advancement in 2–3 mm steps with Weiss wings. [[K7 s. 1613–1615]]')}
</section>

<section class="wrap blk ders-sec" id="kl18b-aktivasyon">
  <h2>Choice of solution, stage 1–2 activation and test doses</h2>
  <p class="intro">The synergy between local anaesthetic and opioid provides strong analgesia with very dilute mixtures while preserving motor strength; however, because negative aspiration does not exclude misplacement, every dose should be given slowly and fractionated like a test dose.</p>

  <p>Adding opioids to local anaesthetic solutions for epidural anaesthesia has radically changed obstetric practice [[K7 s. 1616]]. Opioids act on spinal opioid receptors and local anaesthetics on neuronal axons, producing synergy; in this way excellent analgesia is achieved with very low concentrations of both agents while hypotension and drug toxicity are reduced [[K7 s. 1616]]. Without an added opioid, the higher concentrations required for adequate analgesia, such as <code>0.25% bupivacaine</code> or <code>0.2% ropivacaine</code>, can impair the patient's ability to push effectively as labour progresses [[K7 s. 1616]].</p>

  <p>The most common mixture in labour analgesia is bupivacaine or ropivacaine at a concentration of <code>0.0625–0.125%</code> combined with <code>2–3 mcg/mL fentanyl</code> or <code>0.3–0.5 mcg/mL sufentanil</code>; as a general rule, the lower the local anaesthetic concentration, the higher the opioid concentration required [[K7 s. 1616]]. Very dilute <code>0.0625%</code> solutions usually do not produce motor block and allow selected parturients to walk ("walking" or "mobile" epidural) [[K7 s. 1617]]. Bupivacaine is popular for its long duration of action; ropivacaine may be preferred for its lower cardiotoxicity potential, but at equianalgesic doses the two produce a similar degree of motor block [[K7 s. 1617]]. Although the use of adrenaline other than in the test dose (very dilute ratios such as <code>1:800 000</code> or <code>1:400 000</code>) is controversial because of concern that it may slow labour, comparative studies have shown no difference in neonatal Apgar scores, acid–base status or neurobehavioural assessments [[K7 s. 1617]].</p>

  <p>The first epidural injections can be made through the needle (to ease catheter passage) or after the catheter has been placed (to confirm that the catheter works properly) [[K7 s. 1617]]. The recommended sequence for activation and second-stage extension is summarised below [[K7 s. 1617–1619]]:</p>

  <div class="card">
    <p><strong>First- and second-stage epidural activation protocol:</strong></p>
    <ol>
      <li><strong>Test dose (between contractions):</strong> To test for subarachnoid or intravascular placement of the needle or catheter, <code>3 mL of local anaesthetic with 1:200 000 adrenaline</code> is given [[K7 s. 1617]]. Many clinicians use <code>1.5% lidocaine</code> because it causes less toxicity with accidental intravascular injection and faster spinal onset with accidental intrathecal injection; the test dose is given between contractions so that tachycardia due to a painful contraction is not mistaken for a positive test [[K7 s. 1617]].</li>
      <li><strong>First-stage initial bolus:</strong> After <code>5 minutes</code>, if there are no intravascular or intrathecal signs, a total of <code>10 mL</code> of mixture (<code>0.1–0.2% ropivacaine</code> or <code>0.0625–0.125% bupivacaine</code> + <code>50–100 mcg fentanyl</code> or <code>10–20 mcg sufentanil</code>) is given in <code>5 mL</code> increments, waiting <code>1–2 minutes</code> between doses, with the patient supine and the uterus displaced to the left, to reach a <code>T10–L1</code> sensory level [[K7 s. 1617–1618]].</li>
      <li><strong>Monitoring after activation:</strong> Vital signs are assessed frequently for <code>20–30 minutes</code> or until the patient is stable; pulse oximetry should be used, and if a significant fall in blood pressure or SpO2 develops, oxygen by face mask should be started [[K7 s. 1618]].</li>
      <li><strong>Maintenance methods:</strong> As pain returns, the bolus and monitoring steps above can be repeated; alternatively, continuous infusion (<code>0.0625–0.125%</code> local anaesthetic + <code>1–5 mcg/mL fentanyl</code> or <code>0.2–0.5 mcg/mL sufentanil</code>; start <code>10 mL/h</code>, range <code>5–15 mL/h</code>), patient-controlled epidural analgesia (PCEA: typically <code>5 mL</code> bolus, <code>5–10 min</code> lockout, <code>0–12 mL/h</code> basal rate, <code>15–25 mL</code> 1-hour limit — may reduce total drug consumption and increase patient satisfaction) or programmed intermittent bolus (PIEB: for example <code>6 mL of 0.0625% bupivacaine</code> every 30 min without a basal infusion — may increase satisfaction compared with basal infusion) can be used [[K7 s. 1618]].</li>
      <li><strong>Second-stage (S2–4) extension:</strong> If there is no catheter beforehand the patient sits; if a catheter is already in place she is positioned semi-sitting or sitting; after a <code>3 mL</code> test dose between contractions and <code>5 min</code> of observation, <code>10–15 mL</code> of additional mixture is given at a rate of at most <code>5 mL</code> every <code>1–2 min</code>, followed by supine position + left uterine displacement with vital sign monitoring every <code>1–2 min</code> for the first 15 min and every <code>5 min</code> thereafter [[K7 s. 1618–1619]].</li>
    </ol>
  </div>

  <p>Loss of effective analgesia during continuous infusion may be a sign that the epidural catheter has migrated into a blood vessel; because obvious signs of systemic toxicity may not yet have appeared, a high index of suspicion is needed [[K7 s. 1618]]. A catheter eroding through the dura presents with slowly progressive motor block in the lower limbs and a rising sensory level [[K7 s. 1618]]. Even when no blood or CSF returns on aspiration, the rate of accidental intravascular placement is <code>5–15%</code> and of intrathecal placement <code>0.5–2.5%</code>; because even a correctly placed catheter may later erode into a vessel or the dura, <strong>every dose given through the catheter</strong> should be regarded as a test dose [[K7 s. 1619]].</p>

  <p>Test doses of <code>45–60 mg lidocaine</code>, <code>7.5–10 mg bupivacaine</code>, <code>6–8 mg ropivacaine</code> or <code>100 mg chloroprocaine</code> given to exclude intrathecal placement produce signs of sensory block within <code>2–3 min</code> and motor block within <code>3–5 min</code> if the injection is intrathecal [[K7 s. 1619]]. In patients not taking β-adrenergic antagonists, intravascular injection of a test dose containing <code>15–20 mcg adrenaline</code> consistently raises the heart rate by <code>20–30 beats/min</code> within <code>30–60 s</code>; however, in parturients spontaneous heart rate changes related to contractions make this response not always reliable [[K7 s. 1619]]. For this reason, asking about early symptoms of CNS toxicity such as tinnitus, dizziness, perioral numbness and metallic taste, and injecting dilute solutions slowly in volumes of at most <code>5 mL</code> each time, may make detection easier before catastrophic complications [[K7 s. 1619–1620]].</p>

  ${sekil('kl18b_aktivasyon', 'Heart rate and block response to the test dose; volume–time in maintenance regimens', [
    'The test dose of 3 mL of 1.5% lidocaine + 1:200 000 adrenaline is given between contractions to distinguish the heart rate response from tachycardia caused by pain.',
    'After 5 min of safety observation, fractionated loading with 5+5 mL is given for T10–L1 and the patient is monitored closely for 20–30 min.',
    'PCEA may reduce total drug consumption and PIEB may improve patient satisfaction; loss of analgesia suggests intravascular migration and a rising motor block suggests dural erosion.',
    'Because intravascular (5–15%) and intrathecal (0.5–2.5%) placement can occur despite negative aspiration, every dose is given in increments of ≤5 mL.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-komplikasyon">
  <h2>Management of neuraxial complications</h2>
  <p class="intro">Hypotension, intravascular local anaesthetic toxicity, accidental high spinal or subdural block and post-dural puncture headache require early recognition and specific emergency treatment protocols.</p>

  <p><strong>Hypotension</strong> is usually defined as a fall of <code>&gt;20%</code> from baseline systolic blood pressure or a systolic blood pressure of <code>&lt;100 mm Hg</code> [[K7 s. 1620]]. It is mainly due to reduced sympathetic tone and is markedly aggravated by aortocaval compression and by upright or semi-upright positions [[K7 s. 1620]]. Treatment consists of IV <code>phenylephrine boluses (40–120 mcg)</code>, supplemental oxygen, displacement of the uterus to the left and an IV fluid bolus [[K7 s. 1620]]. Although a routine crystalloid fluid bolus before giving drugs through the epidural catheter is not effective in preventing hypotension, adequate intravenous hydration of the parturient is important [[K7 s. 1620]]. Use of the head-down (Trendelenburg) position is controversial because of its potentially harmful effects on pulmonary gas exchange [[K7 s. 1620]].</p>

  <p><strong>Intravascular injection</strong> can be detected early, before a catastrophe develops, by using small, repeated doses instead of a single large bolus [[K7 s. 1620]]. Intravascular injection of toxic doses of lidocaine or chloroprocaine usually presents with seizures; <code>20–50 mg IV propofol</code> terminates seizure activity, and although maintaining a patent airway and adequate oxygenation is critical, suxamethonium and endotracheal intubation are rarely needed [[K7 s. 1620]]. In contrast, intravascular injection of bupivacaine can cause rapidly developing cardiovascular collapse along with seizures [[K7 s. 1620]]. In this situation cardiac resuscitation is extremely difficult and acidosis and hypoxia make resuscitation even more difficult; a <code>20% Intralipid</code> infusion started immediately together with graded adrenaline doses is effective in reversing bupivacaine cardiotoxicity, and the agent of choice for treating ventricular arrhythmias is <code>amiodarone</code> [[K7 s. 1620]].</p>

  <p class="atlas-not"><strong>Atlas note:</strong> The emphasis in K7 on graded low-dose adrenaline in local anaesthetic systemic toxicity (LAST) is consistent with the fact that standard cardiac arrest boluses (≥1 mg) can worsen hypoxaemia and arrhythmias and reduce the effectiveness of resuscitation with 20% Intralipid.</p>

  <p><strong>Accidental intrathecal (high spinal) and subdural injection:</strong> Even if dural puncture is recognised immediately after injection, attempts to aspirate the local anaesthetic back are usually unsuccessful [[K7 s. 1621]]. The patient should be laid flat supine with the uterus displaced to the left; <strong>raising the head</strong> must be strictly avoided because it worsens the adverse effects of hypotension on cerebral blood flow [[K7 s. 1621]]. Hypotension is treated promptly with phenylephrine and IV fluids; in moderate–severe hypotension, IV <code>adrenaline (10–50 mcg)</code> or <code>vasopressin (0.4–2.0 units)</code> may be required [[K7 s. 1621]]. If a high spinal level causes diaphragmatic and intercostal muscle paralysis, endotracheal intubation and ventilation with <code>100% oxygen</code> are essential [[K7 s. 1621]]. A block with delayed onset, unexpected height and often patchy or unilateral distribution may be due to an unrecognised <strong>subdural injection</strong> and is managed by the same principles [[K7 s. 1621]].</p>

  <table class="tablo kl18b-tablo">
    <thead>
      <tr>
        <th>Complication</th>
        <th>Mechanism / differential diagnosis</th>
        <th>Treatment and clinical follow-up</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Post-dural puncture headache (PDPH)</td>
        <td>After accidental dural puncture with a large epidural needle, intracranial pressure falls and compensatory cerebral vasodilatation develops; caffeine withdrawal and migraine headaches are also not rare [[K7 s. 1621]]</td>
        <td>In mild cases and as temporary treatment, bed rest, hydration, oral analgesics and caffeine sodium benzoate (<code>500 mg</code> added to <code>1000 mL</code> IV fluid at <code>200 mL/h</code>) may be effective [[K7 s. 1621]]</td>
      </tr>
      <tr>
        <td>PDPH — additional pharmacology and blood patch</td>
        <td>K7 reports that IV gabapentin*, hydrocortisone and oral theophylline have been successful in some studies (*although K7 mentions IV gabapentin, it should be known that licensed preparations are oral) [[K7 s. 1621]]</td>
        <td>In moderate–severe cases a <code>10–20 mL</code> epidural blood patch is needed; because it will not be needed in <code>25–50%</code> of patients, a prophylactic patch is not recommended; although delaying it by 24 hours increases efficacy, 24 hours of supine rest is uncomfortable and difficult for a new mother [[K7 s. 1621]]</td>
      </tr>
      <tr>
        <td>Intracranial subdural haematoma</td>
        <td>Rare late complication</td>
        <td>Reported as a rare complication <code>1–6 weeks</code> after accidental dural puncture in obstetric patients [[K7 s. 1621]]</td>
      </tr>
      <tr>
        <td>Maternal fever</td>
        <td>Often interpreted as chorioamnionitis and may trigger a neonatal sepsis work-up [[K7 s. 1621]]</td>
        <td>K7 states that, contrary to some reports, there is no clear evidence that epidural anaesthesia affects maternal temperature or increases neonatal sepsis; the rise in temperature is associated with high BMI, nulliparity and prolonged labour [[K7 s. 1621–1622]]</td>
      </tr>
    </tbody>
  </table>

  <p class="atlas-not"><strong>Atlas note:</strong> K7 says there is no clear evidence that epidural affects maternal temperature; current evidence, however, shows that epidural analgesia increases the frequency of mostly non-infectious (inflammatory) intrapartum fever; for the exam it is important to know K7's emphasis on high BMI, nulliparity and prolonged labour.</p>

  ${sekil('kl18b_komplikasyon', 'Hypotension threshold, LAST algorithm, high spinal and PDPH mechanism', [
    'Hypotension (>20% fall or SBP <100 mm Hg): phenylephrine 40–120 mcg + left uterine displacement + O2 + IV fluid.',
    'LAST: propofol 20–50 mg for lidocaine-induced seizures; 20% Intralipid + graded adrenaline + amiodarone for bupivacaine-induced collapse.',
    'High spinal: head is not raised; phenylephrine/adrenaline/vasopressin + intubation and 100% O2 in respiratory paralysis.',
    'PDPH: 10–20 mL blood patch (prophylactic patch not recommended); consider subdural haematoma as a late complication at 1–6 weeks.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-kse">
  <h2>CSE, DPE, saddle block and general anaesthesia for vaginal delivery</h2>
  <p class="intro">Combined spinal–epidural (CSE) and dural puncture epidural (DPE) techniques combine rapid analgesia with the flexibility of an epidural catheter for subsequent dosing; general anaesthesia for vaginal delivery is chosen only in true emergencies because of the aspiration risk.</p>

  <p>Combined spinal and epidural (CSE) techniques are particularly beneficial for patients with severe pain in early labour and for parturients in whom analgesia/anaesthesia is started just before delivery [[K7 s. 1622]]. After intrathecal opioid and local anaesthetic are injected through the spinal needle, the spinal needle is withdrawn and an epidural catheter is placed through the epidural needle [[K7 s. 1622]]. Thus the intrathecal drugs provide almost immediate pain control with minimal effect on the early progress of labour, while the epidural catheter provides a route for subsequent analgesia during labour and delivery or, if needed, anaesthesia for caesarean section [[K7 s. 1622]].</p>

  <p>Because adding a small dose of local anaesthetic to intrathecal opioid markedly potentiates opioid efficacy and lowers the opioid requirement, <code>2.5 mg preservative-free bupivacaine</code> or <code>3–4 mg ropivacaine</code> together with <code>10–12.5 mcg fentanyl</code> or <code>5 mcg sufentanil</code> is often used for first-stage analgesia [[K7 s. 1622]]. Some studies suggest that the CSE technique may be associated with higher patient satisfaction and a lower PDPH incidence than epidural analgesia alone [[K7 s. 1622]]. The <strong>dural puncture epidural (DPE)</strong> technique is a modification of CSE in which a hole is made in the dura with a spinal needle but no intrathecal drug is given; it may improve the quality of labour analgesia with fewer side effects [[K7 s. 1622]].</p>

  <p>In both CSE and DPE, a <code>24–27G</code> pencil-point spinal needle (Whitacre, Sprotte or Gertie Marx) is chosen to minimise the risk of PDPH [[K7 s. 1622]]. Although CSE can be performed at separate vertebral interspaces, most clinicians use the <strong>needle-through-needle</strong> technique at the same interspace [[K7 s. 1622]]. Using saline to identify the epidural space can sometimes cause the fluid to be confused with CSF [[K7 s. 1622]]. In the needle-through-needle technique, the epidural needle is first seated in the epidural space, then a long spinal needle is passed through it and advanced into the subarachnoid space; after the intrathecal injection and removal of the spinal needle, the epidural catheter is placed and the epidural needle withdrawn [[K7 s. 1622–1623]]. When a <code>25G</code> or finer spinal needle is used, the risk of the epidural catheter passing in through the dural hole made by the spinal needle is negligible; still, careful aspiration before use and slow fractionated dosing are essential because the dural hole can facilitate entry of epidural drugs into the intrathecal space and potentiate their effects [[K7 s. 1623]].</p>

  <p>Spinal anaesthesia given just before delivery for an instrumental vaginal delivery, known as a <strong>saddle block</strong>, provides deep perineal anaesthesia [[K7 s. 1623]]. A <code>22G</code> or finer pencil-point needle (Whitacre, Sprotte or Gertie Marx) lowers the likelihood of PDPH [[K7 s. 1623]]. Hyperbaric <code>3–4 mg tetracaine</code>, <code>2.5–5 mg bupivacaine</code> or <code>20–40 mg lidocaine</code> gives excellent perineal anaesthesia; adding <code>12.5–25 mcg fentanyl</code> or <code>5–7.5 mcg sufentanil</code> markedly strengthens the block [[K7 s. 1623]]. A <code>T10</code> sensory level can be obtained with a slightly larger amount of local anaesthetic; <code>3 minutes</code> after the hyperbaric injection, the patient is placed in the lithotomy position with left uterine displacement [[K7 s. 1623]].</p>

  <div class="card">
    <p><strong>Indications for general anaesthesia in vaginal delivery (Table 41–3):</strong></p>
    <p>Because of the increased aspiration risk, general anaesthesia is avoided for vaginal delivery except in a true emergency; if a functioning epidural catheter is in place and time permits, a rapid regional block can be established with alkalinised <code>2% lidocaine</code> or <code>3% chloroprocaine</code> [[K7 s. 1623]]. The six rare indications that mostly require emergency uterine relaxation are [[K7 s. 1623–1624]]:</p>
    <ul>
      <li>Fetal distress in the second stage and tetanic uterine contractions</li>
      <li>Breech extraction and version and extraction</li>
      <li>Manual removal of a retained placenta and replacement of an inverted uterus</li>
    </ul>
  </div>

  ${sekil('kl18b_kse', 'Needle-through-needle CSE/DPE and hyperbaric saddle block', [
    'CSE: with a 24–27G pencil-point needle, 2.5 mg bupivacaine or 3–4 mg ropivacaine + 10–12.5 mcg fentanyl / 5 mcg sufentanil.',
    'DPE: the dura is punctured with a pencil-point needle but no intrathecal drug is given; because of the dural opening, epidural titration is done slowly.',
    'Saddle block: after a hyperbaric block with a 22G or finer pencil-point needle, wait 3 minutes before placing the patient in lithotomy with left uterine displacement.',
    'General anaesthesia for vaginal delivery (Table 41–3): second-stage fetal distress, tetanic contractions, breech extraction, version-extraction, retained placenta and inverted uterus.'
  ])}
  ${sekil('kl18b_kse_set', 'Anatomy of the CSE needle set and multi-orifice spring-tipped catheter', 'A 24–27G pencil-point spinal needle passing through a Tuohy needle and an epidural catheter with three side holes. [[K7 s. 1616]] [[K7 s. 1622–1623]]')}
</section>

<section class="wrap blk ders-sec" id="kl18b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-statement T/F questions based on neuraxial labour analgesia, doses and management of complications in K7 Chapter 41.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18b-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18b-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl18b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <p><strong>Scenario.</strong> A 29-year-old primigravida at term, whose pain has intensified in the first stage of labour, is to receive epidural analgesia at the L3–4 interspace. After the epidural catheter is placed, she develops tinnitus and perioral numbness following a test dose of 3 mL of 1.5% lidocaine + 1:200 000 adrenaline. At a second attempt the catheter is re-sited, but two days after the procedure a severe frontal–occipital headache develops that worsens on standing up.</p>
    <p><strong>Question.</strong> Describe the safe epidural activation protocol in labour, the clinical picture at the first test dose, and the differential diagnosis and management of the headache that developed two days later.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Target by stage and preparation:</strong> A sensory block of T10–L1 is needed for the first stage and T10–S4 for the second stage; oxygen, suction, endotracheal tubes (6–6.5 mm), videolaryngoscope, propofol, suxamethonium, ephedrine/atropine and 20% Intralipid are kept ready [[K7 s. 1612–1613, 1620]].</li>
    <li><strong>Safe activation and interpretation of the test dose:</strong> Even when aspiration is negative, 5–15% intravascular and 0.5–2.5% intrathecal placement is possible; the test dose is given between contractions to avoid a false-positive result from contraction-related tachycardia [[K7 s. 1617, 1619]]. Tinnitus and perioral numbness indicate early intravascular local anaesthetic toxicity; no further dose is given, propofol 20–50 mg is given if a seizure occurs, and for bupivacaine collapse 20% Intralipid + graded adrenaline + amiodarone are given [[K7 s. 1619–1620]].</li>
    <li><strong>Maintenance and second-stage extension:</strong> The new multi-orifice catheter is advanced 4–6 cm into the epidural space; if the test dose is negative at 5 min, the loading dose is 10 mL (5+5 mL) of 0.0625–0.125% bupivacaine/ropivacaine + opioid for T10–L1, and analgesia is maintained with PCEA or PIEB [[K7 s. 1616–1618]]. Every additional dose is given in increments of ≤5 mL like a test dose [[K7 s. 1619]].</li>
    <li><strong>Differential diagnosis of the headache and PDPH management:</strong> A postural character suggests PDPH due to reduced ICP and compensatory vasodilatation after accidental dural puncture; caffeine withdrawal and migraine are also considered [[K7 s. 1621]]. In mild cases bed rest, hydration, analgesics and caffeine sodium benzoate (500 mg/1 L at 200 mL/h) are tried; in moderate–severe cases a 10–20 mL epidural blood patch (not prophylactic, preferably after 24 hours) is given [[K7 s. 1621]]. In atypical headache in the late period (1–6 weeks), the rare intracranial subdural haematoma should be kept in mind [[K7 s. 1621]].</li>
  </ol>
  <div class="note"><b>Draw/Describe.</b> In the exam, state the order of ligaments traversed in the loss-of-resistance technique (skin → subcutaneous → supraspinous ligament → interspinous ligament → ligamentum flavum → epidural space) and the timing of both the intravascular and intrathecal arms of the test dose.</div>
  <div class="note plain"><b>Further questions.</b> The examiner may ask about subdural injection if a unilateral, patchy, high block develops in the patient, and about the 6 emergency indications in Table 41–3 for vaginal delivery requiring general anaesthesia.</div>
</section>

<section class="wrap blk ders-sec" id="kl18b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>First-stage analgesia requires a <code>T10–L1</code> sensory block and second-stage a <code>T10–S4</code> block. Obstetric caudal block has largely been abandoned [[K7 s. 1612]].</li>
    <li>Spinal opioids alone are useful in patients with severe heart disease who cannot tolerate sympathectomy; in standard labour analgesia, the synergy of <code>0.0625–0.125%</code> bupivacaine/ropivacaine + low-dose opioid reduces motor block [[K7 s. 1610, 1616]].</li>
    <li>In the parturient the epidural space lies at a mean depth of <code>6 cm</code>; a multi-orifice catheter is advanced <code>4–6 cm</code>, air for loss of resistance is limited to <code>≤2–3 mL</code>, and the wait is <code>4–6 hours</code> for SC UFH and <code>10–12 hours</code> for LMWH [[K7 s. 1612, 1614, 1616]].</li>
    <li>Negative aspiration does not exclude misplacement; every dose is given like a test dose in increments of <code>≤5 mL</code>; for hypotension IV phenylephrine (<code>40–120 mcg</code>) + left displacement, and for bupivacaine LAST <code>20% Intralipid</code> immediately [[K7 s. 1619–1620]].</li>
    <li>In CSE and DPE a <code>24–27G</code> pencil-point spinal needle is used; after a saddle block wait <code>3 minutes</code> before lithotomy, and general anaesthesia for vaginal delivery is chosen only for emergency uterine relaxation/distress [[K7 s. 1622–1624]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="18b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/18a">← Previous: Obstetric anaesthesia risk and non-neuraxial labour analgesia</a>
    <a href="#/dersler/klinik/18c">Next: Anaesthesia for caesarean section: regional, general and emergency caesarean →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl18b-1'] = soru(
    1,
    'Which of the following statements about the extent of sensory block in labour and spinal opioid analgesia are true?',
    'K7 Chapter 41 · Obstetric anaesthesia',
    [
      {
        t: 'In the second stage of labour, a sensory block limited to T10–L1 is sufficient to relieve perineal pain.',
        d: false,
        n: 'False. T10–L1 is sufficient in the first stage. As perineal pain also occurs in the second stage, the block must cover the T10–S4 dermatomes [[K7 s. 1612]].'
      },
      {
        t: 'Adding a local anaesthetic to a neuraxial opioid in labour analgesia reduces the opioid dose requirement.',
        d: true,
        n: 'True. The synergy between opioid and local anaesthetic allows both drugs to be effective at lower doses [[K7 s. 1609–1610]].'
      },
      {
        t: 'Spinal opioid techniques alone are useful in patients who cannot tolerate functional sympathectomy, such as those with severe aortic stenosis or Eisenmenger syndrome.',
        d: true,
        n: 'True. Except for pethidine, which has local anaesthetic properties, opioids alone do not cause sympathectomy or motor block and can be preferred in this high-risk group [[K7 s. 1610]].'
      },
      {
        t: 'Epidural morphine doses of 7.5 mg or more are routinely recommended for labour analgesia because they provide excellent long-lasting pain control.',
        d: false,
        n: 'False. Epidural morphine ≥7.5 mg is not recommended because of the risk of delayed respiratory depression that can last up to 12–24 hours and because it is effective only in early stage 1 [[K7 s. 1611]].'
      },
      {
        t: 'Analgesia from intrathecal morphine 0.1–0.3 mg alone starts in about 5 minutes.',
        d: false,
        n: 'False. The onset of intrathecal morphine alone is 45–60 minutes; a 5-minute onset is obtained only when 12.5 mcg fentanyl or 5 mcg sufentanil is added to 0.1–0.25 mg morphine [[K7 s. 1611]].'
      }
    ]
  );

  VERI.sorular['kl18b-2'] = soru(
    2,
    'Which of the following are true about lumbar epidural analgesia technique, catheter selection and anticoagulation rules in labour?',
    'K7 Chapter 41 · Obstetric anaesthesia',
    [
      {
        t: 'Neuraxial block should not be performed until 4–6 hours after a subcutaneous unfractionated heparin dose or 10–12 hours after low-molecular-weight heparin.',
        d: true,
        n: 'True. Because anticoagulation and thrombocytopenia increase the risk of spinal haematoma, these waiting times must be observed [[K7 s. 1612]].'
      },
      {
        t: 'In women attempting vaginal birth after caesarean (VBAC), epidural analgesia is absolutely contraindicated because it masks the pain of uterine rupture.',
        d: false,
        n: 'False. VBAC is not a contraindication to regional analgesia; changes in uterine tone and contraction pattern may be more reliable than pain [[K7 s. 1612]].'
      },
      {
        t: 'Injecting more than 2–3 mL of air into the epidural space during the loss-of-resistance technique can cause patchy or unilateral analgesia and headache.',
        d: true,
        n: 'True. If air is used to seek loss of resistance, the volume of air given should be limited to 2–3 mL [[K7 s. 1614]].'
      },
      {
        t: 'Multi-orifice epidural catheters reduce the false-negative aspiration rate, and advancing them 4–6 cm in the epidural space appears optimal.',
        d: true,
        n: 'True. Multi-orifice catheters greatly reduce false-negative aspiration and may cause fewer unilateral blocks; 4–6 cm is the optimal length for an adequate sensory level [[K7 s. 1616]].'
      },
      {
        t: 'When accidental dural puncture occurs, using the epidural catheter intrathecally for continuous spinal analgesia is strictly forbidden.',
        d: false,
        n: 'False. After accidental dural puncture, one of two options is to try the needle at another level; the other is to place the catheter in the subarachnoid space and give continuous spinal analgesia (0.0625–0.125% bupivacaine + 2–3 mcg/mL fentanyl, 1–3 mL/h) [[K7 s. 1615–1616]].'
      }
    ]
  );

  VERI.sorular['kl18b-3'] = soru(
    3,
    'Which of the following are true about management of complications in labour analgesia, CSE/DPE and general anaesthesia for vaginal delivery?',
    'K7 Chapter 41 · Obstetric anaesthesia',
    [
      {
        t: 'A routine crystalloid fluid bolus before epidural activation reliably prevents neuraxial hypotension on its own.',
        d: false,
        n: 'False. Although adequate hydration is important, a routine crystalloid bolus before the epidural has not been found effective in preventing hypotension; treatment uses phenylephrine (40–120 mcg), left displacement and O2 [[K7 s. 1620]].'
      },
      {
        t: 'In cardiovascular collapse due to intravascular bupivacaine injection, a 20% Intralipid infusion and graded adrenaline should be started immediately.',
        d: true,
        n: 'True. In bupivacaine toxicity, a 20% Intralipid infusion and graded adrenaline are effective; amiodarone is preferred for ventricular arrhythmias [[K7 s. 1620]].'
      },
      {
        t: 'When an accidental high spinal block develops, the patient\'s head should be raised 30–45 degrees to restore cerebral blood flow.',
        d: false,
        n: 'False. Raising the head worsens the adverse effect of hypotension on cerebral blood flow and should be avoided; the patient is laid flat supine with the uterus displaced to the left [[K7 s. 1621]].'
      },
      {
        t: 'A prophylactic epidural blood patch is not recommended for post-dural puncture headache (PDPH) because it is not needed in 25–50% of patients.',
        d: true,
        n: 'True. In moderate–severe PDPH, a 10–20 mL epidural blood patch is given; a prophylactic patch is not recommended, and waiting 24 hours increases efficacy [[K7 s. 1621]].'
      },
      {
        t: 'In a hyperbaric saddle block, the patient is placed in the lithotomy position with left uterine displacement 3 minutes after the intrathecal injection.',
        d: true,
        n: 'True. 3 minutes after a hyperbaric block given with a 22G or finer pencil-point needle, the patient is placed in lithotomy with left uterine displacement [[K7 s. 1623]].'
      }
    ]
  );
})();
