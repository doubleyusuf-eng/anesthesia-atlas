VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl41b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['direktif', 'Directive and agent'],
    ['dnar', 'DNAR in the operating theatre'],
    ['yasamsonu', 'End of life and NMB'],
    ['cied', 'CIED, PAS and organs'],
    ['ret', 'Research and conscientious objection'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/41b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 41 · Lesson 41b · Miller supplement',
    baslik: 'Advance directives, surrogate decision-makers, reconsideration of DNAR in theatre, end of life and conscientious objection',
    lede: `Advance directives are legally and ethically binding; DNAR orders in the operating theatre are not automatically suspended but must always be reconsidered, and the use of neuromuscular blockers in end-of-life care and CIED deactivation are subject to special ethical rules. ${K8('282–285')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl41b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl41b-direktif">
  <h2>Advance directives and surrogate decision-makers</h2>
  <p class="intro">An advance directive is a legally and ethically binding document that the patient prepares before becoming unable to decide for themselves; it contains the living will, the DNAR order and other preferences about medical care. ${K8('282–283')} The 1990 Patient Self-Determination Act (PSDA) requires institutions receiving Medicare and Medicaid payment to inform patients of their right to refuse treatment and to ask about their preferences. ${K8(283)}</p>

  <ul>
    <li>The <b>living will</b> records the treatments the patient wants or refuses in the terminal phase. ${K8(282)}</li>
    <li><b>DNAR</b> states the preference about resuscitation. ${K8(282)}</li>
    <li>The <b>durable power of attorney for health care</b> (a document separate from the directive) determines who will speak for the patient if decision-making capacity is lost. ${K8(282)}</li>
  </ul>
  ${sekil('vekil', 'When is the agent\'s consent sufficient?', K8('282'))}

  <div class="cols">
    <div class="card">
      <h3>Durable power of attorney and the hierarchy</h3>
      <ul>
        <li>The agent appointed by durable power of attorney for health care (DPOAHC) takes the place of all family members except a court-appointed legal guardian. ${K8(282)}</li>
        <li>If there is no appointed agent, the legal hierarchy generally follows this order: spouse or legally recognised partner → children (if all agree) → both parents (by agreement) → all siblings (by agreement). ${K8(282)}</li>
        <li>In many states, procedures that restrict fundamental liberties or have a history of misuse, such as sterilisation and electroconvulsive therapy (ECT), are decided by court review, not by the agent's consent alone. ${K8(282)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Substituted judgement and the preoperative check</h3>
      <ul>
        <li>Surrogates use <strong>substituted judgement</strong> to decide <em>what the patient would want</em> if they could decide for themselves; however, family biases, emotional burden and conflicts of interest can lead agents to depart from the patient's true preference. ${K8(282)}</li>
        <li><strong>Pre-theatre record review:</strong> Look for the directive and verify the agent's identity. Check whether the procedure can be performed with the agent's consent. If a court order is required, see the document. ${K8(282)}</li>
      </ul>
    </div>
  </div>

  <h3>Which of the patient's decisions does the agent represent?</h3>
  <p>The living will and the health care power of attorney answer different questions. The will describes which treatments the patient would accept or refuse if unable to express a decision in the terminal phase. The power of attorney names the person who will speak for the patient when they cannot decide. Seeing one is not enough to know the content of the other. ${K8('282')}</p>
  <p>A surrogate’s authority can arise in two ways. The patient may have appointed a specific person while able to decide. If there is no such appointment, the relationship between a relative and the patient may give that person authority under local law. To determine which family member can decide, the anaesthetist needs to know the regulations where they work. ${K8('282')}</p>
  <p>When talking to a relative who wants life-sustaining treatment withdrawn, separate two questions. Is this relative authorised to make such a decision? What is there to show that the patient would not want this treatment? The first asks about authority to represent, the second about whether the decision really reflects the patient's values. ${K8('282')}</p>
  <p>An authorised relative may be expected to have discussed these matters with the patient beforehand. Yet studies have found that families rarely talk about life support and the values that guide it. Especially regarding the patient's emotional state or satisfaction with life, the relative's assessment can differ from the patient's own. ${K8('282')}</p>
  <p>The number of relatives in the same rank also matters. For example, obtaining the view of only one of several adult children does not always show the joint decision of that tier. The source describes agreement of the group for children and siblings, and agreement of both for father and mother. Before the decision, this agreement and the order applicable in that place should be checked. ${K8(282)}</p>
  <p>A relative may be deciding under a heavy caregiving burden. The financial and emotional consequences of the illness can affect both which outcome seems desirable and how the relative recalls earlier conversations. Knowing the patient does not remove the possibility of this error. Physicians too have been shown to be unable to predict the patient's life-support preference accurately. ${K8('282')}</p>
  <p>These limitations do not require the agent to be set aside. If the patient has not stated a preference in a specific directive, talking to the agent may be the only way to reach the patient's perspective. In the discussion, ask less what the relative would choose for their own life than how the patient's words and values bear on the decision at hand. ${K8('282')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-dnar">
  <h2>Reconsideration of DNAR directives in the operating theatre</h2>
  <p class="intro">About 60% of anaesthetists wrongly believe that a DNAR directive is automatically suspended during surgery; yet the ASA, ACS, AORN and Joint Commission guidelines all recommend required <strong>reconsideration</strong> in the perioperative period. ${K8(282)}</p>



  <p>In 2006 in New Mexico, the ACLU sued orthopaedic surgeons who made surgery conditional on lifting the DNAR. The ACLU argued that this violated both the 1990 law and constitutional rights. The surgeons had to abandon the practice, announce the change and bear the financial consequences of the suit. ${K8(283)} The causes and outcomes of cardiac arrests in the operating theatre differ from those in other settings. In the series Miller reports, survival is about 25%. Some patients fear living with permanent neurological disability more than the procedure. ${K8(282)} Moreover, a DNAR decision never means "not caring" for the patient (for example, avoiding intensive monitoring, a pulmonary artery catheter or standard perioperative care). ${K8(283)}</p>

  <div class="card">
    <p><strong>The 4 steps the anaesthetist should take with the patient and the team:</strong> ${K8('282–283')}</p>
    <ol>
      <li>Determine the patient's goals regarding the surgical intervention and possible resuscitation. ${K8(282)}</li>
      <li>Discuss intubation, vasoactive drugs, DC shocks and chest compressions individually. Clarify where the patient draws the line between planned anaesthetic support and resuscitation. ${K8(282)}</li>
      <li>Explain honestly to the patient the success rate (about 25% survival in the source), risks, benefits and possible neurological outcomes of resuscitation if cardiac arrest occurs in the operating theatre. ${K8(282)}</li>
      <li>Document the agreement on which interventions are acceptable (all, some or none of the interventions) and share it with the theatre team so that team members with a conscientious objection can withdraw. ${K8('282–283')}</li>
    </ol>
  </div>
  ${sekil('dnar', 'From the discussion to the perioperative resuscitation plan', K8('282–283'))}

  <h3>The purpose of the same intervention can change</h3>
  <p>From the patient's perspective, the scope of "I do not want resuscitation" may not be clear. For example, intubation may arise as part of planned anaesthesia. The same intervention may also be proposed during an arrest. Merely recording the name of the procedure does not show that the patient and the anaesthetist interpret these two situations in the same way. ${K8('282')}</p>
  <p>First listen to the benefit the patient expects from surgery in their own words. Then ask which outcome they would find acceptable if the circulation stops during surgery. If the discussion is reduced to obtaining permission for a series of technical procedures, the patient's real concern, for example the possibility of living with permanent neurological impairment, may not emerge. ${K8('282')}</p>
  <p>If the patient cares about having a chance of a recovery they would find meaningful after resuscitation, the limits of postoperative support are also part of the discussion. Giving an intervention a chance and continuing support once it is clear it brings no benefit are separate decisions. The conditions under which postoperative interventions will be given up can be discussed beforehand. ${K8('282–283')}</p>
  <p>The surgeon, the anaesthetist and the theatre nurse each bear professional responsibility towards the patient. Sharing the recorded agreement with those who will intervene prevents different interpretations from colliding for the first time during an arrest when a quick decision is needed. The withdrawal of a person with a serious conscientious objection can also be arranged only if the plan is known in time. ${K8('283')}</p>
  <p>The assumption that the directive does not bind the physician in the operating theatre, or that its application is at the physician's discretion, can have serious consequences. Families have brought lawsuits over the continuing care costs, suffering and psychological distress of patients who survived after a directive was ignored. ${K8('283')}</p>
  <p>Assess the monitoring decision on its own merits. In Miller's example, in a fragile patient a pulmonary artery catheter can make haemodynamic management easier. This monitoring may help prevent the patient from deteriorating to the point where a resuscitation intervention the patient refused would be needed. Inferring from a DNAR entry alone that the patient does not want the catheter extends the patient's preference. ${K8('283')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-yasamsonu">
  <h2>End-of-life decisions: withdrawing treatment, double effect, CDS and the NMB prohibition</h2>
  <p class="intro">In the US in 2000–2010, about one third of deaths occurred during short hospital stays. Miller reports that most intensive care deaths follow an explicit decision to withhold or withdraw treatment. Physiological life support can be ended while the patient's comfort is maintained. ${K8('283–284')}</p>

  <ul>
    <li><strong>Physiological support.</strong> Reassess the balance of benefit and burden for the patient. That an invasive treatment was started in good time does not show that it still serves the same purpose. ${K8('283–284')}</li>
    <li><strong>Comfort.</strong> Identify which interventions relieve pain, breathlessness or other distress. Even when support is withdrawn, care given for this purpose continues. ${K8(284)}</li>
    <li><strong>Involvement of relatives.</strong> Find out the family's preferences about staying with the patient and privacy. Discuss beforehand what they expect to see and the changes they may observe, depending on the patient's dependence on support. ${K8(284)}</li>
  </ul>
  ${sekil('yasamsonu', 'Which goals do the ventilator and the infusion pump serve?', K8('284'))}

  <ul>
    <li><strong>Legal basis and proportionality:</strong> The 1976 <em>Quinlan</em>, <em>Conroy</em>, <em>Cruzan</em> (clear and convincing evidence standard) and 2005 <em>Schiavo</em> cases reinforced the right of a competent patient, or of a surrogate with clear evidence, to end life-saving treatment. ${K8(283)} Instead of the distinction between "active killing" and "letting die", the <strong>principle of proportionality</strong> is applied, which looks for the benefit of treatment to exceed the burden it places on the patient; it is explained clearly to the family that death may not occur immediately once support is withdrawn, and when discussing artificial hydration and nutrition the emotional meaning it holds for the family should be taken into account. ${K8('283–284')}</li>
    <li><strong>Principle of double effect:</strong> The possibility that high-dose opioids and sedatives given to relieve pain and breathlessness will secondarily depress respiration and hasten death is accepted as ethical and legal by all major medical, legal and religious authorities (the main intention is symptom relief); by contrast, giving a drug with the intention of killing the patient or deliberately hastening death is active euthanasia. ${K8(284)}</li>
    <li><strong>Continuous deep sedation (CDS / terminal sedation):</strong> In patients with intolerable end-of-life symptoms who do not respond to intermittent palliative treatment, it provides permanent unconsciousness without the intention of causing death; the AMA opposes it when the reason is existential suffering, the Royal Dutch Medical Association and the Harvard Committee support it, and the VHA largely takes an opposing stance. ${K8(284)}</li>
    <li><strong>Prohibition of neuromuscular blockers (NMB):</strong> NMBs have no anaesthetic, analgesic or sedative properties; giving an NMB while respiratory support is withdrawn, to hide the patient's respiratory effort or agonal movements and so "comfort" the family, is absolutely unacceptable because it masks signs of distress and prevents relief of suffering with adequate doses of opioids or sedatives; except in exceptional circumstances, NMBs must never be used in the withdrawal of end-of-life support. ${K8(284)}</li>
  </ul>

  <h3>The bedside discussion before support is withdrawn</h3>
  <p>Among the matters patients value in the AMA's 1996 review are having a say over where and when they die, relief of pain and breathlessness, and management of anxiety and depression. The financial burden of care and being able to keep treatment options at the end of life can also matter to the patient. ${K8('283')}</p>
  <p>Not starting life support and withdrawing a treatment already started can feel different to relatives and to the physician. When preventing death was previously regarded as the main measure of good, stopping a device raised the worry that the physician would be held responsible for the death. Recognition of the patient's right to refuse treatment changed how this dilemma is assessed. ${K8('283')}</p>
  <p>When weighing proportionality, do not ask only about the physiological response. Find out how the patient assesses the medical, social and psychological benefit of a treatment and the corresponding burdens. Even if the physician expects medical benefit, a patient able to decide may refuse a life-saving treatment. The same assessment applies in intensive care and in the operating theatre before organ donation. ${K8('283')}</p>
  <p>Miller does not treat withdrawal of support merely as a procedure requiring experience in operating a device. The team needs to recognise the changes expected in a dying patient, treat symptoms, counsel the family and respect privacy. Preparing an environment consistent with religious and cultural preferences is part of this care. ${K8('283–284')}</p>
  <p>First assess the patient's physiological state, which support they depend on and to what extent, and their level of consciousness. Find out their analgesia and sedation preferences. In the family meeting, ask who wants to stay with the patient and what privacy they need. After setting the new goals, review the current treatment orders one by one. ${K8('284')}</p>
  <p>A treatment that only maintains physiological function can be withdrawn, while treatments that give the patient comfort are generally continued. Explain beforehand to the family the physical and mental changes they may observe once support is withdrawn. Do not create a firm expectation about how quickly death will come. After support is stopped, the patient may live for some time longer. ${K8('284')}</p>
  <p>Fluid and nutrition support may require a separate discussion. Establishing and maintaining vascular or enteral access can cause complications or distress. Support sometimes prolongs the dying process. On the other hand, being able to feed can be a concrete sign for the family and the care team of continuing to look after the patient. Learning this meaning makes it easier to talk about the feeling of abandonment. ${K8('284')}</p>
  <p>When assessing drugs given for pain and dyspnoea, state the intended effect clearly. Respiratory depression is foreseeable while the patient's distress is being relieved. The principle of double effect explains treating symptoms in awareness of this risk. The same ethical justification cannot be used for a practice in which death itself is intended. ${K8('284')}</p>
  <h3>What uncertainties exist in the decision for continuous sedation?</h3>
  <p>If drugs given as symptoms arise prove inadequate, another goal can be discussed with the patient or the appropriate surrogate. In continuous deep sedation, the patient is kept unconscious by intravenous infusion until death. The decision discussed here is not merely increasing a dose given when needed. The patient is giving up the opportunity to spend the rest of their time conscious. ${K8('284')}</p>
  <p>The lack of standardised terms and practices, the scarcity of outcome research and the difficulty of assessing a physician's intention from outside feed the ethical debate. Some criticisms focus on continuous unconsciousness permanently removing the ability to express personality. That in some studies physicians reported also aiming to hasten death shows the importance of explicitly questioning intention. ${K8('284')}</p>
  <p>Loneliness, fear and spiritual crisis can be as distressing as a physical symptom. Nevertheless, professional bodies have not taken a common position on continuous sedation for existential distress alone. The AAHPM and ACP do not state a clear view on this specific indication. The VHA does not completely exclude the possibility but gives weight to the arguments against use. In children the decision is additionally contested. ${K8('284')}</p>
  <p>If the patient is already receiving a neuromuscular blocker, Miller advises that it not be continued except in extraordinary circumstances; management of existing block before extubation is in <a href="#/dersler/agri/02b">Lesson 02b</a>. ${K8('284')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-cied">
  <h2>CIED deactivation, PAS / euthanasia and the ethics of organ donation</h2>
  <p class="intro">In patients nearing the end of life, deactivation of cardiac implantable electronic devices (CIEDs), the distinction between physician-assisted suicide (PAS) and euthanasia, and the definition of death in organ donation require particular ethical sensitivity. ${K8('284–287')}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Three separate observations about ICDs at the end of life</caption>
    <thead><tr><th scope="col">Question asked in the study</th><th scope="col">How to read the finding</th></tr></thead>
    <tbody>
      <tr><td>In MADIT II, in what proportion of patients who died after receiving multiple shocks in their last days had the ICD been switched off?</td><td>In this group the rate was 15%. The denominator was not all ICD carriers in the study. ${K8(284)}</td></tr>
      <tr><td>When device records were examined after death, how often were shocks detected in the last 24 hours?</td><td>31% of the patients examined had a record of shocks. This was not a survey based on events recalled by relatives. ${K8(284)}</td></tr>
      <tr><td>In another study, what proportion of patients had discussed deactivating the device at the end of life?</td><td>27%. The outcome measured was not switching the device off but that this option was raised. ${K8(284)}</td></tr>
    </tbody></table></div>
  ${sekil('cied', 'A separate decision for ICD shocks', K8('284–285'))}

  <div class="cols">
    <div class="card">
      <h3>CIED/ICD and the PAS–euthanasia distinction</h3>
      <ul>
        <li><strong>ICD shock burden and the "biofixture" fallacy:</strong> Despite the objection that an implant is an integral part of the body ("biofixture"), deactivating a pacemaker or ICD at the request of a competent patient or surrogate is ethically equivalent to switching off a mechanical ventilator; however, a DNAR decision does not in itself constitute a request for ICD deactivation. Deactivation must be discussed separately. ${K8('284–285')}</li>
        <li><strong>PAS and euthanasia:</strong> In PAS, at the competent patient’s request, the physician supplies or prescribes the drug that the patient will take themselves. ${K8(285)} In euthanasia, by contrast, the physician or another person directly administers the lethal drug. ${K8(285)} The preferences of the public and patients about PAS/euthanasia and the views of physicians working in end-of-life care can differ markedly. ${K8(285)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Brain death and the ethics of DCD</h3>
      <ul>
        <li><strong>Brain death (BD):</strong> Under the 1968 Harvard Ad Hoc Committee and the 1980 Uniform Determination of Death Act, it is the irreversible loss of all functions of the entire brain, including the brainstem, in the absence of sedative drugs, neuromuscular blockers and hypothermia; the declaration of death of the patient reported to have met the criteria was contested in the <em>Aden Hailu</em> case. ${K8(286)} Before donor care, the anaesthetist must personally review the documentation of the determination of brain death and the diagnostic criteria on which the declaration rests (if there is any discrepancy, donation is postponed). ${K8(286)}</li>
        <li><strong>Donation after circulatory death (DCD):</strong> As discussed in the IOM reports (1997 and 2000), the time required to wait for irreversible cessation of circulation (2 minutes in some protocols, a few seconds in at least one centre) and the risk to the donor from drugs given before death to preserve organs are major areas of ethical debate. ${K8('286–287')} By the prohibition on killing one person to benefit another, the interests of a dying patient may never be sacrificed in favour of the recipient, and an anaesthetist who lacks experience in end-of-life care or DCD should not take part in these procedures. ${K8('286–287')}</li>
      </ul>
    </div>
  </div>

  <h3>Addressing device therapy while the patient can still talk</h3>
  <p>A patient who continues to receive shock therapy may be unable to describe the pain they experience in the last hours of life. At that moment the equipment or experience needed to switch it off may also not be immediately reachable. So leaving the discussion until the first painful shock may waste the opportunity available to learn and carry out the patient's wishes. ${K8('284–285')}</p>
  <p>Some authors argue that an implanted device has become an integral part of the body. Miller compares this view with artificial joints, intraocular lenses and drug delivery devices, which can be removed once they lose their function or benefit for the patient. Implantation in itself does not oblige the patient to accept the therapy offered by that device for life. ${K8('285')}</p>
  <p>One patient may depend on a pacemaker, another on mechanical ventilation. After withdrawal of either support, death can come quickly. What matters in the ethical assessment is identifying the treatment the patient no longer wants, understanding who made the decision and with what information, and preparing a comfort plan for any distress that may arise. ${K8('285')}</p>
  <p>The reported views of cardiology, rhythm and palliative care bodies in the United Kingdom, Europe and Canada favour discussing device deactivation with the patient at the end of life. In the discussion, decision-making capacity and informed consent are assessed. Stopping shock therapy on the basis of a DNAR document without separately learning the patient's wishes about the device skips this process. ${K8('285')}</p>
  <h3>Reading end-of-life preferences through numbers</h3>
  <p>When distinguishing physician-assisted suicide from euthanasia, ask who made the request, whether the person can communicate their decision, and who performs the act. The definition of PAS requires the person to express their own wish and to be able to administer the drug themselves. In euthanasia, someone else administers the drug. In both definitions death is intended. The aim of withdrawing an unwanted support, by contrast, is to end the burden of that treatment. ${K8('285')}</p>
  <p>In the period the book describes, the Netherlands, Belgium and Luxembourg are examples of countries allowing both practices, and Germany and Switzerland of those allowing PAS. Reports about Colombia can confuse the two concepts. When evaluating a practice, define the person's request and who performs the act, rather than relying on the label in a news headline. ${K8('285')}</p>
  <p>In Miller's US examples from 2018, Oregon, Washington, Montana, Vermont, Colorado, California and the District of Columbia are listed among the places where PAS was permitted. The book reports that 37 of the other states had an explicit prohibition and four had no specific regulation. It also gives the legislative debates in New Mexico and Hawaii as examples. These are legal data from the period when the book was prepared for publication. ${K8('285')}</p>
  <p>In the book's US example, euthanasia was prohibited under any circumstances. The PAS debate, however, proceeded at state level. In New Mexico the initiative came to the brink of acceptance in 2017. In Hawaii it passed the state House of Representatives in March 2018. Passage of a bill by one chamber does not mean the practice is in force. ${K8(285)}</p>
  <p>Those who support PAS place importance on privacy and autonomy in determining the circumstances of death. Loss of control or of the ability to continue valued activities, loss of dignity and unrelieved symptoms are among patients' concerns. The opposing view stresses that medicalisation of death may lead to conflict of interest or loss of trust between physician and patient. ${K8('285')}</p>
  <p>If a person who is financially disadvantaged, older or disabled cannot access adequate palliative and social support, freedom of choice may be weakened. It is particularly worrying that a cheaper option might take precedence over long-term care needs. The book reports that in the period it examined there was insufficient evidence of systematic abuse where regulation existed. This observation does not mean that pressure is excluded in every individual. ${K8('285–286')}</p>
  <p>In US surveys, more than two thirds of respondents supported legalising PAS and about 70% supported legalising euthanasia. About 65% of oncology patients wanted such an option in end-of-life care. Opposition is marked among intensive care, oncology and palliative care physicians. Generalising a group's response to a single patient's preference would not be reliable. ${K8('285')}</p>
  <p>In the 2015 data of Oregon's programme, which began in 1997, 78% of patients were over 65 years of age and 72% had cancer. The proportion with insurance was above 99.2%. Of these patients, 92.2% were enrolled in hospice care. It was reported that white applicants with relatively high levels of education and economic advantage were more frequently represented. ${K8('285')}</p>
  <p>Of the total of 1545 prescription recipients reported in the book, 36% never took the drug and died of their underlying disease. Some lived longer than expected. The proportion citing loss of autonomy among their reasons for joining the programme was over 92%. The view that the existence of the option may prevent some early deaths is an author's comment. These data alone do not show causation. ${K8('285–286')}</p>
  <h3>Separating the determination of death from the donation decision</h3>
  <p>As mechanical ventilation and resuscitation capabilities advanced, observing heartbeat and breathing could no longer answer in every case the question of when death had occurred. The two bases the Harvard committee discussed are irreversible loss of cardiorespiratory functions and irreversible loss of all brain functions, including the brainstem. ${K8('286')}</p>
  <p>The 1968 proposal had two rationales. Once death is determined, ending support with machines allows grieving and allocates resources to patients who can benefit. Also, organ donation may be possible before the circulation has stopped. Because the declaration of death also has consequences such as inheritance, tax, burial and criminal investigation, a consistent definition across states was sought. ${K8('286')}</p>
  <p>It can be hard for a family to grasp that a person whose chest is moving with a ventilator has died. Relatives trust the physician for accurate and honest information about the death of their loved one. Fulfilment of neurological criteria may not by itself remove public uncertainty. The contesting of the declaration of death of Aden Hailu in Nevada exemplifies this difficulty. ${K8('286')}</p>
  <p>The source describes the clinical assessment of absent cortical function and brainstem reflexes after reversible confounders have been excluded, as well as tests that can demonstrate complete absence of cerebral blood flow. Verifying the declaration of brain death and verifying the patient's or surrogate's consent for donation are separate responsibilities. ${K8('286')}</p>
  <p>In donation after circulatory death, the patient wants both withdrawal of life support and organ donation after death. Discussing the two decisions in advance gives time for informed consent and may shorten the organ's ischaemic time. However, a timing that is beneficial for the recipient does not justify exposing the donor to additional risk before death has occurred. ${K8('286–287')}</p>
  <p>The reviews in 1997 and 2000 raised, besides the time between asystole and organ retrieval, the question of whose benefit the drugs given before death solely to preserve the organ serve. The patient's wish to donate organs is valuable. Nevertheless, the team continues its responsibility towards the still living person regardless of that person's status as a potential donor. ${K8(286)}</p>
  <p>The rapid loss of consciousness after asystole and the emergence of irreversible brain damage are not the same moment. The waiting times reported by different centres should be read in the context of this uncertainty. When assessing an intervention before death solely to preserve the organ, consider separately the burden the donor would bear from it. ${K8('286–287')}</p>
  <p>Even when brain death criteria are clear, diagnostic errors have been reported. Because there is less agreement on common clinical criteria in donation after circulatory death, concern about error increases. Loss of trust may also reduce future donations. The anaesthetist can contribute to developing their hospital's ethical donation policies. Taking a direct role, however, requires end-of-life experience and command of the relevant ethical, medical and legal issues. ${K8('287')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-ret">
  <h2>Research ethics, participation in executions and conscientious objection</h2>
  <p class="intro">In clinical research the welfare of the individual always takes precedence over the interests of science and society; while professional bodies firmly reject physician participation in executions, conscientious objection is limited by established professional standards. ${K8('287–289')}</p>



  <ul>
    <li><strong>Human research:</strong> Research on human subjects follows three principles: respect for autonomy, beneficence and justice. ${K8(287)} Situational coercion (pressure to be a "volunteer" for fear of disrupted care) must be avoided in prisoners and hospital inpatients; in pain and nausea studies, when effective standard treatment exists, an active comparator and rapid rescue analgesia are used instead of placebo alone; describing US practice, Miller notes that age-appropriate <em>assent</em> is sought from children aged ≥7 years. ${K8('287–288')}</li>
    <li><strong>Animal research (3Rs):</strong> Russell and Burch (1959) regarded humane treatment as a condition of quality research; researchers adhere to the <strong>Three Rs</strong>: <em>Replacement</em> (seeking a non-living substitute), <em>Reduction</em> (using animals only when necessary) and <em>Refinement</em> (minimising distress); with the 1985 regulations, protocols in the US are overseen by IACUCs (Institutional Animal Care and Use Committees). ${K8(288)}</li>
    <li><strong>Physician participation in executions:</strong> The AMA (1980) deems any form of physician participation in capital punishment (including direct assistance or supervision) unethical; in 2010 the American Board of Anesthesiology (ABA) became the first physician organisation to state that it could apply disciplinary sanctions, including cancellation of board certification or diplomate status, to physicians who take part in lethal injection (objections in the book: acting on behalf of the state, slippery slope, moral disengagement). ${K8(288)}</li>
    <li><strong>Conscientious objection:</strong> The ASA, the BMA and the Hastings Center recognise the clinician's right to withdraw from care when there is serious conflict with personal moral or religious values (for example, DNAR practice, abortion, PAS); however, objection to established standards such as informed consent is not reasonable. ${K8(289)} While the US Department of Health and Human Services (HHS 2018) issued regulations expanding physician conscientious-objection protection, a court in Ontario held that requiring physicians to make an "effective referral" of the patient to another physician, even for legal treatments they object to, is a legitimate and reasonable limit on freedom of religion. ${K8(289)}</li>
  </ul>

  <h3>Assessing voluntariness in research consent</h3>
  <p>In clinical care, the justification for an intervention is the benefit of the single patient. In research, future patients can benefit from the knowledge gained, while the participant may receive no direct benefit. Healthy-volunteer studies and phase I cancer trials whose main purpose is to assess toxicity are examples. Giving a patient invited to a study the expectation of being treated blurs this distinction. ${K8('287')}</p>
  <p>The researcher's expectation of promotion, prestige or financial gain, and the interests of the institution or sponsor, can affect the responsibility to protect the volunteer and the impartial interpretation of results. For this reason, in the consent discussion, besides the benefits and risks of the intervention, possible commercialisation, financial relationships and actual or perceived conflicts of interest are also disclosed. ${K8('287')}</p>
  <p>After the Second World War, the Nuremberg and Helsinki texts set the limits of research on humans. The observations reported by Fox and Beecher showed that researchers knowing the principles does not mean they always follow them. The commission established by the 1974 law in the US laid the foundation of the institutional structure that extends to independent board review of human research. ${K8('287')}</p>
  <p>Respect for autonomy requires additional protection of participants whose decisions are open to the influence of others. A volunteer should be able to choose not to take part in research at all and to leave, once started, without penalty. For a prisoner, the feeling that housing conditions depend on the decision, and for an inpatient that quality of care does, can create pressure even in the absence of an explicit threat. ${K8('287')}</p>
  <p>Payment is acceptable if it is at a level that does not impair the volunteer's freedom to refuse. A very high reward may encourage a person to hide health information that would exclude them. In this case two separate harms arise. The participant takes more risk than anticipated, and the researcher draws conclusions from unreliable data. ${K8('287')}</p>
  <p>The principle of beneficence requires a scientifically sound design as well as good intentions. The question should be worth the risk the participant takes on, and the study should be conducted according to the approved protocol. Besides possible physical harms, psychological, social, legal and financial harms are assessed. Findings are reported promptly and accurately. When harm to participants is suspected, the study is stopped. ${K8('287')}</p>
  <p>Justice requires that one group not bear the burden of a study while being excluded from access to its possible benefits. In anaesthesia research, another obligation as concrete as this is not to withhold effective treatment. If effective treatment for pain or nausea is known, make the comparison between active options. Provide rescue analgesia or an antiemetic when the patient requests it. ${K8('287')}</p>
  <p>A child may hide their objection in front of authority. In acute illness the pressure for a quick decision makes understanding difficult. On the other hand, excluding a child able to decide from the discussion solely because of age also harms their autonomy. Obtain assent in a way the child understands. Some ethicists argue that the child's dissent should be respected, especially in research from which no direct benefit is expected. ${K8('287–288')}</p>
  <h3>The justification and oversight of animal experiments</h3>
  <p>In Russell and Burch's approach, humane treatment of animals is also a condition of high-quality research. Pain, fear or inadequate care cause the animal harm. The expected scientific benefit is weighed together with these harms. Providing clean housing conditions and appropriate veterinary care is among the researcher's responsibilities. ${K8('288')}</p>
  <p>At the two ends of the debate on animal experiments there are different assumptions. At one end it is argued that since medical progress depends on experiments, moral reservations are misplaced. At the other end, using an animal in an experiment is seen as carrying the same moral weight as using a human. Miller notes that neither view alone is enough to explain which research is defensible. ${K8(288)}</p>
  <p>Besides being able to perceive pain, animals' capacity to experience expectation, fear and pleasure is also important. Many bioethicists argue that this awareness gives moral weight to the animal's interests. Suffering does not arise only during the experiment. Illness, fear and inadequate housing conditions also increase the total burden of the research. These should be included in the evaluation of the protocol. ${K8(288)}</p>
  <p>In the US, the 1966 law on the welfare of laboratory animals was followed in 1985 by regulations requiring the establishment of committees. The committee inspects housing conditions, and reviews and approves protocols. It trains researchers in anaesthesia, analgesia and euthanasia, and liaises with the public. Poorly designed or repetitive experiments that place an unnecessary burden on the animal must not be permitted. ${K8('288')}</p>
  <p>When preparing a protocol, look for the possibility of answering the question by a non-living method. If animals must be used, limiting the number and reducing the distress each animal is exposed to are separate obligations. The responsibility of the scientific community does not end with reviewing a single experiment. It should also support the development and use of alternative methods. ${K8('288')}</p>
  ${sekil('ret', 'Continuity of care in conscientious objection', K8('289'))}
  <h3>Professional role in executions and the limit of conscientious objection</h3>
  <p>Those who support participation in executions argue that the physician's skill could reduce suffering. The basic objection Miller discusses is that the physician, while appearing to care for the person, is in fact acting on behalf of the state. Using their authority for this purpose can erode patients' trust in the medical profession and also carries the risk of taking part in the death of an innocent person. ${K8('288')}</p>
  <p>Regarding anaesthetists as especially suited to executions because of their skills confuses professional competence with the ethical acceptability of a task. The source reports that, although US professional bodies reject participation, research found that some physicians might accept such a task. Professional position and individual preference diverge in this example. ${K8(288)}</p>
  <p>Treating the argument of social benefit as sufficient on its own can also weaken the ethical limit against physician participation in torture and coercion. Placing the responsibility entirely on the court or the law makes the physician's own share in the act invisible. In the process the book calls moral disengagement, the value of the condemned person as a human being is lost from view. ${K8('288')}</p>
  <p>The AMA's 1980 definition of participation covers, besides acts that directly cause death, assisting another in doing so and supervising the process. This view did not specify direct sanctions. The ABA's 2010 statement, however, added to the ethical assessment disciplinary sanctions, including revocation of certification, for board-certified anaesthetists. ${K8('288')}</p>
  <p>When the grounds of a conscientious objection are assessed, the physician's personal belief is considered together with ethical standards accepted within the profession. Avoiding an established duty to obtain consent and seeking to withdraw from a practice over which there is legitimate ethical debate lead to different results. Withdrawal must also be assessed in terms of the patient's access to care. ${K8('289')}</p>
  <p>Personal beliefs overriding the patient's values can create a barrier especially for women, adolescents and older people. Miller reports the AMA's objection to the 2018 attempt in the US to expand the right to refuse referral. One aspect of the criticism is the difference between the physician's institutional power and the vulnerability of a patient who is ill and frightened. ${K8('289')}</p>
  <p>In the Ontario ruling, the court assessed the same tension through referral. The obligation to ensure the patient's access to a legal treatment to which the physician objects was accepted as a reasonable limit that can be placed on freedom of religion to prevent harm and unequal access. The examples from the two countries illustrate the historical debate the book discusses. ${K8('289')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-statement true–false questions on advance directives, DNAR in the operating theatre, end-of-life care, CIED, organ donation and conscientious objection.</p>
  <div data-viz="mtf" data-q="kl41b-1"></div>
  <div data-viz="mtf" data-q="kl41b-2"></div>
  <div data-viz="mtf" data-q="kl41b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl41b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A competent 74-year-old patient with advanced metastatic cancer and a permanent DNAR directive, who also has an implantable cardioverter-defibrillator (ICD), is to be taken to theatre for palliative bowel obstruction surgery. The surgeon says "all DNARs are automatically cancelled during surgery anyway". Explain the perioperative DNAR and ICD management, and the course you would follow if a member of the operating team declared a conscientious objection.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>The fallacy of automatic DNAR cancellation:</strong> DNAR directives are not automatically suspended for anaesthesia and surgery (about 60% of anaesthetists in the source mistakenly believed they were); the ASA, ACS, AORN and Joint Commission recommend required reconsideration, and in the New Mexico example surgeons had to abandon the practice of requiring cancellation. ${K8('282–283')}</li>
    <li><strong>The four-step DNAR discussion:</strong> (1) The patient's surgical/resuscitation goals are determined, (2) the boundary between routine anaesthesia and resuscitation (intubation, vasoactive drugs, DC shocks, chest compressions) is drawn, (3) theatre arrest survival (~25%) and risks/benefits are explained, (4) the agreement is documented; DNAR is never a reason to avoid routine monitoring/care. ${K8('282–283')}</li>
    <li><strong>The ICD deactivation distinction:</strong> A DNAR directive is not counted as an automatic request to stop ICD therapy; however, if the patient or surrogate asks for deactivation in connection with end-of-life or surgical goals, this is ethically equivalent to switching off a ventilator and must be discussed and documented separately. ${K8('284–285')}</li>
    <li><strong>Team communication and conscientious objection:</strong> The resuscitation agreement is shared with the whole theatre team; withdrawal of a conscientiously objecting member is allowed for in advance; established standards (for example, informed consent) cannot be the subject of objection. ${K8(283)} ${K8(289)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw as a flow chart the 4 steps of preoperative DNAR reconsideration and the 3 possible final agreements (suspension / limited to accepted interventions / maintaining the DNAR). ${K8('282–283')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> The examiner may ask: (1) Why should a neuromuscular blocking agent not be used during withdrawal of life support? ${K8(284)} (2) What is the moral and legal boundary between the principle of double effect and euthanasia? ${K8('284–285')} (3) What is the anaesthetist's first duty before taking over the care of an organ donor who has become brain dead? ${K8('286–287')}</div>
</section>

<section class="wrap blk ders-sec" id="kl41b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>A durable power of attorney for health care takes precedence over family members other than a court-appointed guardian; the agent decides by "substituted judgement", based on what the patient would want rather than their own opinion. ${K8(282)}</li>
    <li>DNAR directives are not automatically suspended in the operating theatre; in a 4-step reconsideration discussion the limits of resuscitation are determined, documented and shared with the team. ${K8('282–283')}</li>
    <li>The principle of double effect allows the use of opioids/sedatives, which may have the side effect of hastening death, to relieve suffering; by contrast, giving an NMB while respiratory support is withdrawn is absolutely unacceptable because it masks distress. ${K8(284)}</li>
    <li>Deactivating an ICD/pacemaker at the request of a competent patient/surrogate is ethically no different from switching off a ventilator, but the presence of a DNAR is not an automatic request to switch off the device. ${K8('284–285')}</li>
    <li>The anaesthetist should not take over donor care without verifying the brain death documentation; since 2010 the ABA has provided for sanctions, including revocation of certification, for those taking part in executions by lethal injection. Conscientious objection is limited by established professional standards. ${K8('286–289')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="41b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/41a">← Ethical principles in anaesthetic care, decision-making capacity, informed consent/refusal and disclosure of medical error</a>
    <a href="#/dersler/klinik/41c">Next: Perioperative neurocognitive disorders (PND, 2018 nomenclature), CAM diagnosis, preventive strategies and biomarkers →</a>
  </nav>
</section>
`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl41b-1'] = soru(
    1,
    'Which of the following are true about advance directives, surrogate decision-makers and DNAR management in the operating theatre?',
    'K8 C1 B8 · Directive, agent and DNAR',
    [
      {
        t: 'A durable power of attorney for health care decisions takes precedence over the decision-making authority of family members other than a court-appointed guardian.',
        d: true,
        n: 'True. The agent appointed by durable power of attorney takes precedence over other family members, except a court-appointed guardian [[K8 C1 s. 282]].'
      },
      {
        t: 'Procedures that restrict individual freedoms, such as sterilisation and electroconvulsive therapy, can be performed with the surrogate decision-maker\'s consent alone, without court review.',
        d: false,
        n: 'False. Procedures with particular cultural significance or a history of misuse require court review. A surrogate cannot authorise them alone [[K8 C1 s. 282]].'
      },
      {
        t: 'The ASA and Joint Commission guidelines recommend that all preoperative DNAR directives be automatically suspended for the duration of anaesthesia.',
        d: false,
        n: 'False. All major guidelines (ASA, ACS, AORN, Joint Commission) recommend perioperative reconsideration instead of automatic suspension [[K8 C1 s. 282]].'
      },
      {
        t: 'If a patient has a DNAR directive, the team must avoid beneficial monitoring or care interventions during surgery, such as pulmonary artery catheterisation.',
        d: false,
        n: 'False. DNAR is never an excuse for "not caring" for the patient; forgoing resuscitation does not mean avoiding other useful interventions [[K8 C1 s. 283]].'
      },
      {
        t: 'Surrogate decision-makers are expected to use "substituted judgement": they should make the choice the patient would have made if able to decide, regardless of their own preferences.',
        d: true,
        n: 'True. Surrogates try to reflect what the patient would want, by the principle of substituted judgement [[K8 C1 s. 282]].'
      }
    ]
  );

  VERI.sorular['kl41b-2'] = soru(
    2,
    'Which of the following are true about end-of-life care, the principle of double effect, the use of NMBs and CIED deactivation?',
    'K8 C1 B8 · End of life and CIED',
    [
      {
        t: 'While respiratory support is being withdrawn, it is appropriate to give a neuromuscular blocker to hide the patient\'s distressing respiratory movements in order to comfort the family.',
        d: false,
        n: 'False. NMBs have no analgesic/sedative effect; since they mask signs of distress and prevent relief of suffering, they are not started while life support is being withdrawn and are not continued except in extraordinary circumstances [[K8 C1 s. 284]].'
      },
      {
        t: 'According to the principle of double effect, giving high-dose opioids to relieve pain and dyspnoea in a dying patient is ethical and legal even if it has the side effect of hastening death.',
        d: true,
        n: 'True. If the aim is to relieve suffering, the secondary risk of hastening death is considered ethical and legal; giving drugs with the explicit aim of hastening death is euthanasia [[K8 C1 s. 284]].'
      },
      {
        t: 'The presence of a DNAR directive in a patient means an automatic request to deactivate the implantable cardioverter-defibrillator (ICD).',
        d: false,
        n: 'False. A DNAR order does not in itself request withdrawal of device therapy. ICD deactivation requires a separate discussion with the competent patient or their surrogate and their consent [[K8 C1 s. 285]].'
      },
      {
        t: 'The ethical difference between deactivating an implanted pacemaker or ICD and switching off a ventilator, when requested by a competent patient or surrogate, is minimal.',
        d: true,
        n: 'True. Both acts end artificial therapies the patient no longer wants and should be managed with comfort measures [[K8 C1 s. 285]].'
      },
      {
        t: 'In physician-assisted suicide (PAS) the patient administers the drug themselves, whereas in euthanasia a person other than the patient administers it.',
        d: true,
        n: 'True. In PAS, the patient requests the drug or a prescription and takes the drug themselves. In euthanasia, someone else administers the drug to cause death [[K8 C1 s. 285]].'
      }
    ]
  );

  VERI.sorular['kl41b-3'] = soru(
    3,
    'Which of the following are true about organ donation ethics, research ethics, executions and conscientious objection?',
    'K8 C1 B8 · Organ donation, research and conscientious objection',
    [
      {
        t: 'Before taking over the care of a brain-dead organ donor, the anaesthetist should review the declaration of brain death and the criteria on which it rests.',
        d: true,
        n: 'True. If there is any discrepancy in the diagnosis, organ donation should be postponed until the concerns are resolved [[K8 C1 s. 286]].'
      },
      {
        t: 'In animal research the "Three Rs" principle means replacement, reduction and refinement.',
        d: true,
        n: 'True. The Three Rs mean using animals only when necessary, minimising distress and seeking non-living substitutes [[K8 C1 s. 288]].'
      },
      {
        t: 'The American Board of Anesthesiology (ABA) has announced disciplinary sanctions, including revocation of diplomate status, for board-certified anaesthetists who take part in executions by lethal injection.',
        d: true,
        n: 'True. In 2010 the ABA became the first physician organisation to deem participation in executions unethical and to provide for disciplinary penalties including revocation of diplomate status [[K8 C1 s. 288]].'
      },
      {
        t: 'In the US practice reported by Miller, parental permission alone is sufficient when enrolling a child aged 7 years or older in research.',
        d: false,
        n: 'False. Describing US practice, Miller specifies age 7 years and older for the child\'s assent in addition to the permission of the legal representative [[K8 C1 s. 287–288]].'
      },
      {
        t: 'A physician\'s right to conscientious objection is unlimited and can also be used to refuse established professional standards such as obtaining informed consent from the patient.',
        d: false,
        n: 'False. Objections to established standards such as informed consent are not reasonable, whereas objections on controversial matters such as abortion or PAS may be reasonable [[K8 C1 s. 289]].'
      }
    ]
  );
})();
