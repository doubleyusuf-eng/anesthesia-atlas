VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl41a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['ilkeler', 'Ethical principles'],
    ['kapasite', 'Capacity and consent'],
    ['ozel', 'Special groups and tests'],
    ['gebe', 'Pregnancy and restraint'],
    ['hata', 'Disclosure of error and apology'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/41a'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 41 · Lesson 41a · Miller supplement',
    baslik: 'Ethical principles in anaesthetic care, decision-making capacity, informed consent/refusal and disclosure of medical error',
    lede: `Modern anaesthesia ethics replaces classical physician paternalism with respect for patient autonomy, beneficence, non-maleficence and justice; decision-making capacity is assessed for the specific task, and open disclosure of errors preserves shared decision-making. ${K8('274–275, 281')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl41a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl41a-ilkeler">
<h2>Who decides who gets the intensive care bed?</h2>
<p class="intro">The physician at the bedside considers what will benefit this patient. Deciding which patient gets the bed raises a question of fairness in allocating a scarce resource. [[K8 C1 s. 274–275]]</p>
<h3>Which obligation comes to the fore in the decision?</h3>
<ul>
<li><strong>Respect for autonomy.</strong> Support the patient in deciding about their own body with understanding and without coercion. Correcting false information and treating a reversible condition that prevents participation in the decision are part of this obligation. [[K8 C1 s. 274–276]]</li>
<li><strong>Beneficence.</strong> Determine the benefit that the proposed intervention can offer this patient. Asking what use the information from a test will have in patient care is one example. [[K8 C1 s. 274, 278]]</li>
<li><strong>Non-maleficence.</strong> Take into account the harm that an intervention may cause. This principle covers harm arising from error, accident or system failure as well as intentional harm. [[K8 C1 s. 274, 280]]</li>
<li><strong>Justice.</strong> Ask who benefits from care and who bears its burdens. Intensive care facilities, organs for transplantation and resources needed during a disaster concern more than one patient. [[K8 C1 s. 274–275]]</li>
</ul>
${sekil('etik', 'Individual preference and resource sharing in intensive care', 'The patient, the physician and the empty bed bring three separate ethical questions into view. [[K8 C1 s. 274–275]]')}
<h3>Character, consequences and duty</h3>
<p>In classical virtue ethics, trust rested on the character of the physician. Professional competence, sincerity, confidentiality and self-sacrifice were regarded as the qualities of a good physician. The assumption that the patient, having no medical training, would leave the right choice to the physician fed paternalistic practice. The present-day physician has great power, social standing and economic interactions; the ASA has set out principles for the ethical management of patients. [[K8 C1 s. 274]]</p>
<p>In utilitarianism, when options are compared, equal weight is given to the interests of everyone affected by the decision. The criterion is the total benefit and harm that an action produces. When there are simultaneous obligations to several people, this viewpoint helps with resource allocation. [[K8 C1 s. 274]]</p>
<p>This calculation has two difficulties. The patient and society may evaluate the same outcome differently. Moreover, outcomes may change over time. How a life saved today will affect others twenty years from now cannot be known at the time of the decision. Another limit is the means used. An increase in total benefit does not make every method that harms an innocent person morally acceptable. [[K8 C1 s. 274]]</p>
<p>In duty-based ethics, the intention guiding the action and the duty owed to the person are what matter. Using a person as a means to someone else's end without their autonomous consent is incompatible with this view. The aim of saving another person does not justify killing an innocent person. [[K8 C1 s. 274]]</p>
<p>These two approaches may lead to different conclusions, especially when an individual's wish for treatment meets a health policy. End-of-life care, organ transplantation, mass-casualty triage and the care of elderly or poor patients funded from public resources are examples in the book. Both the wish of a particular patient and the interests of other patients who will use the same resource are part of the debate. [[K8 C1 s. 275]]</p>
<h3>The scale of the problem facing the physician</h3>
<table class="tbl"><thead><tr><th>Where the decision is made</th><th>The question that changes the decision</th></tr></thead><tbody>
<tr><th>At the bedside</th><td>The physician knows that a treatment may prolong life. The patient, however, finds independence or privacy more important. The subject of the conversation is where the medical outcome the physician expects and the outcome the patient values diverge. Determining the "best" outcome on the patient's behalf without listening to the patient's reasons returns to paternalism. [[K8 C1 s. 274–275]]</td></tr>
<tr><th>Care of more than one patient</th><td>Allocating an organ or a limited intensive care facility creates an obligation towards other people awaiting care. Giving equal weight to everyone's interests and giving everyone the same treatment are different claims. The utilitarian assessment starts from the former and weighs the total consequences of the options. [[K8 C1 s. 274–275]]</td></tr>
<tr><th>Health policy</th><td>A reduction in expenditure does not by itself show that fair distribution has been achieved. When discussing which care will be funded, we also ask who will benefit from the resource gained and which group will bear the burden. The conflict between one patient's will and a population-level spending target is therefore not merely an economic problem. [[K8 C1 s. 274–275]]</td></tr>
</tbody></table>
<p><strong>Ask by whose standard benefit is defined.</strong> Weighing interests equally in the utilitarian calculation leaves open the question of which outcome is called "good". Defining a possible good according to the population average, and defining it from the values of the person who will undergo the treatment, may not lead to the same option. In Miller's discussion, this uncertainty is one of the fundamental problems that outcome calculation cannot resolve alone. [[K8 C1 s. 274]]</p>
<p><strong>Separate the justification of a decision from its method.</strong> The thought that many people will benefit from an action does not explain whether the method used for that action is acceptable. At this point, duty-based assessment asks whether the affected person is seen as a subject with their own ends. This is the reason for the weight given to autonomous consent when physician authority and the patient's personal goals conflict in Western medicine. [[K8 C1 s. 274–275]]</p>
<p><strong>How are the same principles applied in research?</strong> In research involving people, the possible benefit to future patients, the rights of today's participant and the financial or professional interests of the researcher may conflict. Respect for autonomy also includes protecting people whose capacity to decide is limited. The duty of beneficence requires reducing risks and designing the research to be scientifically sound. Justice raises together the questions of who will share in the benefits of the research and who will carry its burden. When the participation of children in research is assessed, these three questions meet in the same decision. [[K8 C1 s. 274, 277–278]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-kapasite">
<h2>Can the patient make this decision?</h2>
<p class="intro">First establish which decision is to be made. A person who has difficulty managing their finances may be able to understand and choose their own treatment. Loss of function in one area cannot be taken to mean incapacity for all decisions. [[K8 C1 s. 275]]</p>
<h3>The four functions to look for in the interview</h3>
<table class="tbl"><thead><tr><th>Function</th><th>What is asked of the patient?</th></tr></thead><tbody>
<tr><th>Understanding</th><td>"How would you describe the proposed procedure in your own words?" Information reaching the patient and being understood by the patient are assessed separately. [[K8 C1 s. 276]]</td></tr>
<tr><th>Appreciation</th><td>"What does this situation mean for you? How could the treatment benefit you?" The patient relates the illness and the options to their own situation. [[K8 C1 s. 276]]</td></tr>
<tr><th>Reasoning</th><td>"Which risks and benefits influenced your decision when comparing the options?" The physician listens to the patient's reasons and the way they weigh the options. [[K8 C1 s. 276]]</td></tr>
<tr><th>Expressing a choice</th><td>"Which path are you choosing now?" The patient shows that they can reach a decision and communicate it. [[K8 C1 s. 273, 276]]</td></tr>
</tbody></table>
${sekil('kapasite', 'Four abilities that turn information into a decision', 'Schematic flow: select a situation; follow which function the obstacle blocks and how the assessment continues once a removable obstacle is lifted. [[K8 C1 s. 275–276]]')}
<h3>Clinical assessment and legal competence</h3>
<p>In the US framework described by Miller, competence is a legal determination. Capacity is a clinical assessment of the skills needed to take part in a medical decision. Using the terms interchangeably can blur this distinction. Showing a deficit in a skill is not enough on its own to show that the patient cannot make the decision in question. [[K8 C1 s. 275]]</p>
<p>Autonomous choice requires assessing both external pressure and personal limitations that prevent meaningful choice. Explaining to a patient who lacks information, correcting a misunderstanding and removing a communication barrier all serve the patient's ability to decide. Hearing loss, aphasia or lack of a common language can make the interview difficult. In these situations, interpreting an absent response as cognitive incapacity is wrong. [[K8 C1 s. 275]]</p>
<p>Some mental illnesses, dementia, developmental immaturity, pain and anxiety affect capacity to varying degrees. The effect may be temporary or permanent. The commission described by Miller adopts a sliding-scale approach that takes the nature of the decision into account, rather than declaring a person competent or incompetent for all decisions. The book gives no score or numerical threshold for this approach. [[K8 C1 s. 275]]</p>
<p>Disagreement with the physician is one of the situations in which capacity assessment is most liable to error. The patient's priority may be to preserve dignity, privacy or independence rather than to prolong life. At other times an emotion such as fear, which can be addressed, influences the decision. The patient's own account helps the clinician distinguish between these possibilities. [[K8 C1 s. 275]]</p>
<p>In the referrals examined by Katz and colleagues, a team requesting serious or urgent treatment could expect the psychiatry consultant to deliver a finding of incapacity that would make intervention possible. Yet most patients whose competence is questioned are found competent. Passing a clinical disagreement on to the consultant is no substitute for examining the patient's decision-making ability. [[K8 C1 s. 275]]</p>
<p>The elderly, people with disabilities and children are groups whose preferences are easily overlooked by others. In the studies described, physicians underestimated elderly patients' wishes for life-prolonging treatment in 30–40% of cases. Personal judgements about disability can also affect the assessment that healthcare staff make on the patient's behalf. [[K8 C1 s. 275]]</p>
<h3>Consent after premedication</h3>
<p>The effect of a drug is assessed through the patient's attention and reasoning. If merely taking a benzodiazepine or opioid were a sufficient criterion, many patients taking regular medication for chronic pain would be excluded from the decision process. In a study of geriatric surgical patients, 37.5% of patients were taking medications of their own choosing. More than a quarter of these drugs were analgesics or benzodiazepines. [[K8 C1 s. 276]]</p>
<p>While premedication makes speech difficult in some patients, treating severe pain allows another patient to listen carefully to the risks and options. After the pain is relieved, the patient is reassessed. If necessary, an elective procedure is postponed to obtain a specialist opinion or to treat a correctable obstacle. One does not wait until the point at which the delay would render the necessary treatment useless. [[K8 C1 s. 276]]</p>
<p>In an emergency, who makes the decision again depends on capacity. If the patient can decide, they may accept or refuse treatment. If they cannot and the procedure cannot wait, it may be necessary to turn to a surrogate or, when this is not possible, to act in the patient's interest. Who the surrogate will be and how prior directives are assessed are covered <a href="#/dersler/klinik/41b">in the next lesson</a>. [[K8 C1 s. 276, 282]]</p>
<h3>What must the patient know in order to decide?</h3>
<p>The 1914 Schloendorff decision in the US affirmed the right of an adult with decision-making capacity to decide what procedures are performed on their body. The concept of informed consent, used in the Salgo case in 1957, made clearer the physician's duty to explain the procedure, its consequences, its risks and the alternatives. For the legal basis of malpractice, see lesson <a href="#/dersler/klinik/27a">Clinical 27a</a>. [[K8 C1 s. 275]]</p>
<ul>
<li><strong>Reasonable person standard.</strong> Disclose the information that could influence whether a person in the same situation would accept the recommendation. Include common risks in the discussion because of their likelihood, and severe risks because of the seriousness of their consequences. Listing every technical detail is not expected. [[K8 C1 s. 276]]</li>
<li><strong>Patient-specific standard.</strong> Ask about any particular concerns related to anaesthesia and whether there is anything the patient would want the physician to know. Nerve injury after an axillary block may be decisive for a concert violinist, and an effect of intubation on the voice for an opera singer. [[K8 C1 s. 276]]</li>
<li><strong>Alternatives.</strong> Discuss the proposed treatment and its alternatives, as well as what will happen if no treatment is given. This comparison is especially important when the patient refuses the usual approach or chooses a riskier path. [[K8 C1 s. 276–277]]</li>
</ul>
<p>A patient stating that they do not want to hear the risks and a physician withholding information so that the patient will "not worry" are different situations. In the first, the patient may limit the scope of the interview. In the second, the physician is deciding in place of the patient by claiming therapeutic privilege. The studies reported in the book show that a discussion of risk reduced stress in most patients. [[K8 C1 s. 276]]</p>
<p>The physician's knowledge, authority and the patient's dependence on care create a power imbalance in the interview. Justifying a recommendation is appropriate. Withholding important information, misreporting it or steering the patient with real or invented threats removes voluntary choice. A signature obtained in this way does not establish that the patient was properly informed. [[K8 C1 s. 276]]</p>
<p>Consent does not automatically relieve the physician of liability when an adverse outcome develops. Consent was mentioned in about 1% of the ASA's closed claims. Inadequate consent documents are associated with higher payouts. Even a brief preoperative interview is an opportunity to build trust between anaesthetist and patient. [[K8 C1 s. 276]]</p>
<p>Informed refusal may include not starting or withdrawing life support in intensive care, declining resuscitation in the operating theatre, or refusing a blood transfusion or a test. A well-informed patient may choose a path the physician would not prefer. On the other hand, if a technique would jeopardise the operation or carry unreasonable risk, the anaesthetist is not obliged to perform that technique. [[K8 C1 s. 276–277]]</p>
<h3>Finding the source of the problem when the interview stalls</h3>
<table class="tbl"><thead><tr><th>Difficulty met in the interview</th><th>The next conversation</th></tr></thead><tbody>
<tr><th>The patient repeats the recommendation but cannot relate it to themselves.</th><td>Being able to state the name of the procedure and its risks shows that the information has been received. Ask separately what meaning the patient gives to their own illness, the possible gain from treatment and the consequences that could arise without treatment. This distinction prevents confusing repetition of words heard with insight into the illness. [[K8 C1 s. 276]]</td></tr>
<tr><th>The patient explains their reasoning but chooses an option different from the one the clinician expected.</th><td>Listen to what they prioritise when comparing the possible outcomes. Their reasoning may be to protect their freedom or human dignity. If the choice reached is the only criterion, everyone who agrees with the physician is counted as competent and everyone who objects as incompetent. Such an assessment renders the patient's autonomy meaningless. [[K8 C1 s. 275–276]]</td></tr>
<tr><th>The patient focuses on their pain during the explanation.</th><td>There are two separate questions here. Can the treatment of pain itself impair attention? Is it possible to focus on the options without the pain being relieved? Test both possibilities against that patient's functioning in the interview. Identifying a previously taken drug does not show which of these applies. [[K8 C1 s. 276]]</td></tr>
<tr><th>The physician is unsure whether to discuss a particular risk.</th><td>Asking about the patient's occupation and the functions they value personalises the general risk disclosure. For example, the meaning of a voice change may be broader for an opera singer than a temporary discomfort. The weight the patient gives to this outcome changes how much information they need about a rare risk. [[K8 C1 s. 276]]</td></tr>
</tbody></table>
<p><strong>Clarify the refusal.</strong> Refusing a treatment that the physician considers beneficial and demanding an intervention that cannot be performed medically are different situations. In the first, the key question is whether the patient understands the consequences of the options and refuses the unwanted intervention. In the second, the physician assesses whether the requested technique can be offered safely. The patient's informed choice does not remove professional responsibility for an unacceptable risk. [[K8 C1 s. 276–277]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-ozel">
<h2>Refusal of blood, children's participation and preoperative tests</h2>
<p class="intro">A patient's religious affiliation does not by itself tell you which blood products they will accept, and age does not by itself tell you how far they can take part in the interview. Learn the information that influences the decision and the patient's own preference directly from the patient. [[K8 C1 s. 277–278]]</p>
<h3>When blood transfusion is refused</h3>
<ul>
<li><strong>Learn the reason.</strong> Among Jehovah's Witnesses, the interpretation of religious teaching varies from person to person. That the teaching has changed over time, or that another patient has decided differently, does not justify disregarding this patient's clear preference. [[K8 C1 s. 277]]</li>
<li><strong>Make the decision concrete.</strong> Discuss in detail with the patient before surgery which treatments are acceptable. Record the limits of acceptance and refusal in the notes. The right to refuse blood does not depend on religious belief. Some patients decline transfusion because they are worried about infection or other complications. [[K8 C1 s. 277]]</li>
<li><strong>Ensure continuity of care.</strong> A physician who cannot comply with the preference of a competent adult should, when possible, find another physician who can take over care. Blood conservation techniques are covered in lesson <a href="#/dersler/klinik/17b">Clinical 17b</a>. [[K8 C1 s. 277]]</li>
<li><strong>Distinguish on whose behalf the decision is made.</strong> The courts described by Miller have generally protected an adult's refusal of blood for themselves. Decisions about pregnant patients are inconsistent. Although court-ordered transfusion is common in children, the development of bloodless alternatives and a better understanding of children's capacity may change the ethical assessment of this practice. [[K8 C1 s. 277]]</li>
</ul>
<h3>How does a child's age change the interview?</h3>
<p>In a patient who has previously been able to decide for themselves, earlier preferences or directives may guide care. In the care of a person who has never reached the capacity for autonomous decision, the principles of protecting dignity, beneficence, preventing harm and justice come to the fore. The space in which the child can express their own views is protected in this process. [[K8 C1 s. 277–278]]</p>
<table class="tbl"><thead><tr><th>Observation in the book</th><th>Effect on the interview</th></tr></thead><tbody>
<tr><th>Age 2 and early school age</th><td>Most two-year-olds cannot make medical decisions. At seven or eight years, there are marked differences among children. Every child takes part in the decision to the extent that their capacity allows. [[K8 C1 s. 277–278]]</td></tr>
<tr><th>Ages 6–9</th><td>Children invited to an influenza vaccine study were able to ask not only about the risks and benefits to themselves but also whether the research would benefit other children or their communities. [[K8 C1 s. 277]]</td></tr>
<tr><th>About 12 years</th><td>On average, the skills needed for medical decisions may be seen. The different rates at which the reward system and the systems responsible for behavioural control mature make the same adolescent's decision sensitive to circumstances. This age does not by itself confer legal authority. [[K8 C1 s. 277]]</td></tr>
<tr><th>Ages 7–17</th><td>Children in this age range have said that they want detail about how the anaesthetic and the procedure will be carried out, and about the risks and complications. Giving information only to the parent does not meet this need of the child. [[K8 C1 s. 278]]</td></tr>
</tbody></table>
<p>In Miller's US examples, the legal age for independent medical decisions is 18 in most states. A court may determine that a minor can make their own decisions under emancipated status. For a child who does not have this status but has decision-making ability, a judge may recognise "mature minor" status for a particular decision. If there is doubt about capacity, formal consultation and assessment may be required. [[K8 C1 s. 277–278]]</p>
<p>Seeking parental permission can sometimes prevent a child from reaching help, and may even put them in danger. The book reports that a quarter of pregnant adolescents are at risk of physical or sexual assault, with the perpetrator often being from the family. In this context, exceptions to parental consent in some states for substance dependence, sexually transmitted disease, mental illness, pregnancy care and abortion are discussed. [[K8 C1 s. 277]]</p>
<p><em>Assent</em> means that a child understands and agrees to the proposed treatment, even though they lack legal authority to give consent themselves. The American Academy of Pediatrics (AAP) asks that every child's ability to take part in the decision be taken into account. Those who recommend obtaining informed consent instead of assent from age 12 upwards in research are authors cited in the book. This recommendation is not a general legal age limit. [[K8 C1 s. 278]]</p>
<p>If a child objects, one should find out what they fear and ask what they understand. A child's persistent refusal to take part in research may carry binding ethical weight. In clinical care too, resistance is taken seriously if the intervention is not essential for the child's well-being or can be postponed without significant risk. [[K8 C1 s. 278]]</p>
<h3>The cost of learning the result of a test</h3>
<p>A preoperative test may reveal an overlooked disease that could increase anaesthetic risk. When discussing the indication, it is not enough to consider only the direct risk of taking blood or performing imaging. The real question is which decision the result will change and what evidence supports the claim that this change will benefit the patient. [[K8 C1 s. 278–279]]</p>
<ul>
<li>A <strong>false-positive result</strong> can lead to a healthy person being diagnosed with a disease, to new tests, to unnecessary treatment and to their complications. A <strong>false-negative result</strong> can give unwarranted reassurance and deprive the patient of a treatment from which they would have benefited. [[K8 C1 s. 278]]</li>
<li><strong>Resource use</strong> affects other patients as much as the patient. Money spent on low-yield tests is withdrawn from other needs. If the physician ordering the test has a financial relationship with the organisation performing it, a conflict of interest also arises. [[K8 C1 s. 278]]</li>
<li><strong>Validity</strong> is not measured by how often something is traditionally used. In large studies, routine coagulation screening, chest radiography and ECG increased cost and showed no benefit in perioperative outcomes. The ASA task force accepts that most routine tests are unnecessary. Where a clinically validated selective testing algorithm exists, it guides the decision. [[K8 C1 s. 279]]</li>
</ul>
<p>Evidence-based medicine combines the best evidence from systematic research with clinical experience and the individual's decision. Anecdote or an untested theory is not enough to show that a widespread practice benefits the patient. In a review given in the book as a historical example, administration of human albumin in shock was discussed as a practice that may be associated with increased mortality. [[K8 C1 s. 278]]</p>
<p>Another example is the benefit and harm falling on the same people in a screening programme. In the mammography review described, over ten years one in 2000 women screened had her life prolonged, while ten women were wrongly diagnosed with cancer and treated. These figures come from screening rather than preoperative testing. They explain why both the expected benefit and unnecessary treatment should be discussed before recommending a test. [[K8 C1 s. 278]]</p>
<p>It also matters from whom the evidence was obtained. The effects of poverty, ethnicity, spirituality and gender on the experience of illness may not be adequately represented in research design. Rogers draws attention to the fact that groups with a heavy burden of disease may be under-represented in research and may also have difficulty accessing effective treatment. A technically correct result does not by itself describe these conditions. [[K8 C1 s. 278]]</p>
${sekil('ozel', 'What does the test offer, and whose result is it?', 'The dot array was drawn with the screening figures reported in the book; the pregnancy-test panel is schematic. The dashed ring shows the situation in which disclosing a pregnancy to the parent is unlawful in many US states. [[K8 C1 s. 278–279]]')}
<h3>Confidentiality in HIV and pregnancy testing</h3>
<p>Requesting mandatory HIV testing in order to protect the operating theatre team is no substitute for universal precautions and is more costly. Relying on a negative result and relaxing precautions may increase the risk of transmission. Staff requesting a test does not mean that the patient has consented. [[K8 C1 s. 279]]</p>
<p>Disclosure of HIV status may lead to loss of employment or insurance. Abandonment, the end of a marriage, and verbal or physical violence have been reported in seropositive women. Even the possibility of mandatory testing may deter some patients from seeking the surgery they need. [[K8 C1 s. 279]]</p>
<p>In the studies summarised in Miller, no definite causal relationship has been shown between early pregnancy loss and anaesthetics, and no particular anaesthetic has been clearly linked to teratogenic effects in humans. A patient who learns she is pregnant may nevertheless choose to postpone elective surgery. It is the patient who decides whether she wants to have access to this information. [[K8 C1 s. 279]]</p>
<p>Adolescents interviewed alone can often report the possibility of pregnancy accurately. In fewer than a third of the US practices reported by the book, routine preoperative pregnancy testing was mandatory, and not performing the test only very rarely had legal consequences. The physician's wish to protect themselves is not a sufficient justification for violating the patient's privacy. [[K8 C1 s. 279]]</p>
<p>The book reports that two thirds of victims of sexual assault are minors. Disclosing a positive result to the family may expose some adolescents to the risk of abandonment or violence. Miller reminds us to consider referral to child protective services, and that in many states there are legal limits on telling, or even hinting to, the parent. These examples belong to the US context that the book covers. [[K8 C1 s. 279]]</p>
<p>The approach attributed to the ASA task force and Ethics Committee is to offer testing to patients who may want it, to discuss the possible benefits and harms, and to obtain informed consent or refusal. Social consequences outside the operating theatre are also part of this conversation. [[K8 C1 s. 279]]</p>
<h3>Assessing a test request together with the patient</h3>
<p><strong>Will the result change care?</strong> The existence of a standard order list does not answer this question. For example, knowing pregnancy status before elective surgery offers a meaningful option to a patient who would want to postpone the operation. Making the same request only to reduce the institution's legal risk, on the other hand, rests on no demonstrated benefit to the patient. A single test has different ethical justifications in these two cases. [[K8 C1 s. 278–279]]</p>
<p><strong>Who may learn the result?</strong> Asking about the possibility of pregnancy with relatives present and offering the adolescent a private interview in which they can express themselves safely may not yield the same information. That the person who wants to know the result is a parent or physician does not show that they are authorised to receive the disclosure. Consent to the test and disclosure of the result to others are separate decisions. [[K8 C1 s. 279]]</p>
<p><strong>Whose experience do the findings reflect?</strong> The population-level yield of a test does not mean that every patient will benefit from it equally. For example, for a person with limited access to follow-up or treatment, the disease having been investigated is not a solution on its own. In the individual interview, the yield of the test, the patient's options and the social burden they will carry are considered together. [[K8 C1 s. 278–279]]</p>
<p><strong>What will the team do with a negative result?</strong> If the reason for requesting an HIV test is to decide in which patients precautions will be applied, the request rests on a faulty assumption. Universal precautions apply to every patient. Here, the behaviour that secures the team's safety can be separated from the patient's personal decision about learning their HIV status. [[K8 C1 s. 279]]</p>
<p><strong>Separate the justification for research from that for necessary treatment.</strong> In the vaccine research example, the child can also assess a social benefit by asking whether other children will benefit. Voicing such a thought does not mean that they have agreed to take part in the research. When faced with persistent objection, how much the child understands, what frightens them and whether the intervention can be postponed are treated as separate questions. [[K8 C1 s. 277–278]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-gebe">
<h2>Bodily integrity in pregnancy, preference in labour and the limit of coercion</h2>
<p class="intro">Ask the patient in labour directly what she wants. Pain, the time pressure of the setting and a previously stated preference can influence the interview. None of these alone shows that the patient cannot decide at that moment. [[K8 C1 s. 279–280]]</p>
<ul>
<li><strong>Refusal in pregnancy.</strong> Before the fetus is viable, the mother's rights come to the fore. As viability approaches and is passed, possible irreversible harm to the fetus carries more weight. Pregnancy does not remove the woman's position as a medical decision-maker or her bodily integrity. [[K8 C1 s. 279]]</li>
<li><strong>The view of the AAP Ethics Committee.</strong> The conditions that the committee jointly looks for when discussing overriding a refusal are that the fetus would suffer irreversible harm without treatment, that there is a clearly indicated and probably effective treatment, and that the risk to the woman is low. [[K8 C1 s. 279]]</li>
<li><strong>The view of ACOG.</strong> The professional organisation of obstetricians and gynaecologists condemns coercion in treatment choice. It advocates careful counselling about risks and consulting an ethics committee. The positions of the two committees do not make up a single algorithm for compulsory intervention. [[K8 C1 s. 279]]</li>
</ul>
${sekil('gebe', 'When the request for an epidural changes in labour', 'Select the parties to the interview to examine the patient\'s earlier preference, her current experience and the physician\'s role. [[K8 C1 s. 279–280]]')}
<p>In the historical US court examples in the book, refusal of blood in early pregnancy, declining a drug test and decisions to terminate pregnancy were protected. Most attempts to hold women criminally liable for behaviour thought to harm the fetus came to nothing. The common ethical question in these examples is who holds the authority to decide about the woman's body. [[K8 C1 s. 279]]</p>
<h3>When should epidural analgesia be discussed?</h3>
<p>Ideal conditions cannot always be met. This is also true for interviews before elective surgery. An interview in labour being far from ideal therefore does not invalidate it automatically. In most of the studies examined in the book, the capacity of women in labour to consent was found to be similar to that of general surgical patients. [[K8 C1 s. 280]]</p>
<p>Women were able to recall the details of the consent interview even long after delivery. The presence of pain had very little effect on their later recall of the risks of analgesia and the other elements of the interview. Some authors, on the other hand, point out that the patient can obtain the most direct knowledge of the severity of the pain and of what continuing without analgesia would mean for her only in active labour. [[K8 C1 s. 280]]</p>
<p>A <strong>Ulysses directive</strong> goes further than an ordinary birth preference. Before labour, the woman states that she does not want an epidural and asks that a new request be disregarded even if she later changes her mind. The conflict is between two preferences expressed at different times by a person who has capacity. [[K8 C1 s. 280]]</p>
<p>Those who give weight to the earlier directive stress respect for the long-term preference. Those who put the current request first note that the woman now has an experience she did not have when she made her first decision. Miller does not report a universal solution. If an institution will not routinely honour these directives, it should explain its approach to the patient before labour whenever possible. [[K8 C1 s. 280]]</p>
<h3>When the team asks for restraint</h3>
<p>The use of physical restraint in research has been discussed in the context of the Nuremberg Code, following the 1947–1949 Doctors' Trial. The anaesthetist is often asked to use medication to control behaviour. That the method is chemical does not change the obligation to assess its necessity independently. Forcing a refused treatment on an adult able to decide is ethically and legally unacceptable. [[K8 C1 s. 280]]</p>
<ol><li>Does the patient have a neurological disorder, acute intoxication or severe mental dysfunction that truly indicates incapacity to decide? Anger, fear and non-cooperation are not sufficient evidence by themselves. [[K8 C1 s. 280]]</li>
<li>Is the patient in imminent danger? How soon would harm occur if intervention were delayed? [[K8 C1 s. 280]]</li>
<li>Is there a direct threat to staff or other patients? [[K8 C1 s. 280]]</li>
<li>Does a life-threatening injury need to be treated immediately? If there is no time to assess capacity or to seek a surrogate, the care that a reasonable person would want in those circumstances is the guide. [[K8 C1 s. 280]]</li></ol>
<p>If none of these four situations exists, coercion or physical or chemical restraint is neither ethical nor lawful. This questioning prevents force from being used merely to make care easier to deliver. Even towards a patient who lacks capacity, the obligations of beneficence, preventing harm and preserving human dignity continue. [[K8 C1 s. 280]]</p>
<p>Restraint of a child can cause physical harm. The fear and anger experienced may lead later to distrust of healthcare workers and avoidance of necessary care. The AAP committee recommends that restraint not be used in a sick child unless it is necessary for correct diagnosis or treatment. The necessary examination of a child with a high fever and a possible ear infection is the example given in the source. [[K8 C1 s. 280]]</p>
<p>One can try offering the child choices about how they are put to sleep, or using imagination or hypnotic suggestion. Rescheduling an elective procedure can reduce stress, buy time for appropriate premedication and make induction safe. Schedule and cost pressures do not justify coercion. If the treatment is urgent or waiting would bring no benefit, one proceeds while protecting the patient's safety and dignity. [[K8 C1 s. 280]]</p>
<h3>Two conversations: before and during labour</h3>
<p>In the conversation before labour, it is important to unpack what the words "I do not want an epidural" mean. Is the patient stating her current preference, or is she requesting that an epidural not be given in labour even if she herself asks for it? Only the second statement raises the specific problem of the Ulysses directive. Explaining at that stage how the unit would respond to such a directive lets the patient know what she can rely on when making her plan. [[K8 C1 s. 280]]</p>
<p>In the conversation during labour, first-hand experience is added to the information given earlier. The anaesthetist listens both to the current request and to the meaning the patient gave to her earlier request. Rejecting the new request merely because it was voiced in pain is not supported by the studies on the effect of pain on consent capacity. On following or overriding the earlier directive, the book allows for an assessment dependent on circumstances. [[K8 C1 s. 280]]</p>
<p>This conflict of preference arising in labour must not be confused with the separate matter of maternal–fetal conflict. In the first, the values the same woman expressed at two different times are compared. In the other, there is tension between the woman's refusal of treatment and the benefit expected for the fetus. The criteria of fetal harm and maternal risk in the second debate do not form a test of the validity of an epidural request. [[K8 C1 s. 279–280]]</p>
<p><strong>Weigh the benefit of waiting.</strong> The reason for postponing an elective procedure is not merely finding another slot in the schedule. If the waiting period allows the child to cope with their fear and allows safer induction under appropriate premedication, it changes the quality of care. Conversely, where waiting will not improve the outcome or the condition needs immediate treatment, the same gain in time cannot be expected. This distinction determines the response to a request for behavioural control. [[K8 C1 s. 280]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-hata">
<h2>When an error occurs, what should the patient know?</h2>
<p class="intro">Assess the definition of an error and the duty to disclose separately. An error can occur without causing harm. If harm has occurred, the patient needs information that lets them understand what has happened to them and why the new treatment is being proposed. [[K8 C1 s. 280–281]]</p>
<ul>
<li><strong>Error.</strong> In the definition of Wu and colleagues, the criterion is that colleagues who are competent, with the information available at the time of the event, would judge the conduct wrong and that it carries potential for harm to the patient. Omitting what should have been done falls under this definition as much as a wrong action. [[K8 C1 s. 280]]</li>
<li><strong>Harm.</strong> Unexpected complications, accidents, system problems and errors can cause harm. The occurrence of a complication does not by itself prove an error. That the harm was unintentional also does not remove the responsibility to prevent it. [[K8 C1 s. 280]]</li>
<li><strong>Frequency.</strong> In the studies described, errors were seen in 3–5% of hospital admissions. More than 40% of errors appeared preventable and more than 15% resulted in death. The first percentage refers to admissions, the next two to errors. The 1999 report of the US Institute of Medicine brought the problem to public attention. [[K8 C1 s. 280–281]]</li>
</ul>
${sekil('hata', 'How often do errors occur, and whom do they affect?', 'Dots and bars were drawn with the proportions reported in the book. The percentages come from different studies; their denominators are not the same. [[K8 C1 s. 280–281]]')}
<h3>Protecting the patient's later decision</h3>
<p>The physician both has expert knowledge of the event and carries the patient's trust. This makes it easier to hide the true cause of a complication. The patient may attribute the outcome to their own behaviour or to an unrelated cause. For example, if a new treatment is recommended for the complication, it matters for informed consent that the patient knows why this treatment is needed. [[K8 C1 s. 281]]</p>
<p>The ethical code of the American Medical Association (AMA), as described in the book, requires that the facts necessary to understand the harm be shared. According to the book, there is also no minimum standard of disclosure. Because the code focuses on harm, the same obligation for every error that did not cause harm cannot be derived from this text. Even so, sharing a near miss can serve to open a conversation about care and strengthen trust. [[K8 C1 s. 281]]</p>
<p>Some jurists see this as a continuation of the principle of consent. A person who has the right to know what could go wrong before an intervention should also be able to learn of a problem that has occurred. Accurate disclosure can help the patient take part in subsequent care and also obtain fair compensation for economic harm such as loss of work or pay. [[K8 C1 s. 281]]</p>
<h3>Why does the physician hesitate to disclose?</h3>
<p>In one study, 76% of physicians reported having made a serious error that they had not disclosed to the patient. In another study, 22% said they would not disclose an error that resulted in death. The first is past behaviour, the second a stated attitude. The percentages should not be read as two answers to the same question. [[K8 C1 s. 281]]</p>
<p>Shame, loss of reputation or fear of retaliation, little experience in breaking bad news, and worry about causing the family more pain make disclosure harder. Fear of litigation and legal advice given to physicians at times have also encouraged silence. Disclosure can create stress, and the physician's professional liability insurance and employment prospects may be affected. These personal consequences are weighed together with the duty to the patient. [[K8 C1 s. 281]]</p>
<p>The concern that full disclosure would generally increase lawsuits or reduce trust in the physician has not been confirmed in the studies described. Patients who received open information reported more trust and satisfaction and were less inclined to change physician. Some of the patients who sued wanted to learn the truth and to trust that the physician had learnt from the event and that work was being done to prevent the same harm to other patients. [[K8 C1 s. 281]]</p>
<h3>The team after a serious event</h3>
<p>An unexpected death or serious injury can create fear, anger, guilt, shame, disappointment and doubt about one's own skills in those involved. The effects on physicians and nurses can be long-lasting. The book also reports consequences after serious events that extend to substance use and suicide. [[K8 C1 s. 281]]</p>
<table class="tbl"><thead><tr><th>Topic asked in the anaesthetist survey</th><th>Reported response</th></tr></thead><tbody>
<tr><th>Professional experience</th><td>84% of respondents had been involved in at least one unexpected death or serious injury. This proportion does not mean that the anaesthetist made an error in every event. [[K8 C1 s. 281]]</td></tr>
<tr><th>Recovery</th><td>88% reported needing a longer time to recover, and 19% never recovered fully. [[K8 C1 s. 281]]</td></tr>
<tr><th>Return to patient care</th><td>67% thought their ability to provide care was affected in the first four hours. The proportion who were given leave was 7%. These are answers to separate questions. [[K8 C1 s. 281]]</td></tr>
<tr><th>Long-term consequences</th><td>12% considered changing profession. 5% reported using alcohol or substances to cope. Most found the support they received from the institution or colleagues inadequate. [[K8 C1 s. 281]]</td></tr>
</tbody></table>
<p>From the physician's point of view, disclosure itself can also contribute to healing. Some physicians reported feeling relieved after the conversation and that the patient had forgiven them. From the institution's point of view, sharing the error and its possible remedy prevents the same event in future. An error that could be repeated and is kept hidden also concerns patients who have not yet suffered that harm. [[K8 C1 s. 281]]</p>
<h3>Another physician's error, and apology</h3>
<p>A physician who witnesses an event may not know all of its details. Interfering in a colleague's relationship with the patient, referrals or performance evaluations being affected, and worry about a defamation suit can make reporting difficult. Some North American courts described in the book have not imposed a general legal duty to report on a witness. In the ethical assessment, what is decisive is that the patient can understand what happened in their care. [[K8 C1 s. 281]]</p>
<p>Miller lists the options observed, including silence. The physician may encourage the colleague involved in the event to disclose, may approach the institution's risk management unit, or may speak to the patient directly. Silence is one possible behaviour. If it leads the patient to make later decisions on the basis of a false medical history, it conflicts with the ethical aim. [[K8 C1 s. 281]]</p>
<p>Disclosure tells the patient what happened. An apology is a separate act of communication that acknowledges the harm the patient has experienced. Physicians are sometimes concerned that an apology will be taken as an admission of negligence. In contrast, an apology appears in most cases to reduce the risk of litigation, and not hearing an apology is among the reasons patients often give for suing. A significant number of claimants said that an apology would have kept them from suing. [[K8 C1 s. 281–282]]</p>
<p>Many US states have enacted laws that limit the use of various expressions of apology against the physician in a malpractice suit. Which statements these laws cover and the effect of apology on the frequency and outcome of lawsuits are separate questions. Miller does not reach a firm conclusion on the net effect on lawsuits. [[K8 C1 s. 281–282]]</p>
<h3>The purpose of three different conversations</h3>
<table class="tbl"><thead><tr><th>Conversation</th><th>The question awaiting an answer</th></tr></thead><tbody>
<tr><th>Disclosure with the patient</th><td>"What caused the problem I experienced, and why are you now recommending this treatment to me?" The physician expressing sorrow about the event is no substitute for explaining the cause of the complication. In deciding whether to accept a corrective intervention, the patient should be able to understand both the event and the option now facing them. [[K8 C1 s. 281–282]]</td></tr>
<tr><th>Conversation with a colleague</th><td>"Has the event been disclosed to the patient, and how certain is the information at hand?" It is important to distinguish suspicion about someone else's care from a verified event. Suggesting disclosure or turning to risk management are ways of addressing the difficulties of the relationship with the colleague and of incomplete information without losing sight of the patient's need for information. [[K8 C1 s. 281]]</td></tr>
<tr><th>Reporting within the institution</th><td>"What could prevent the same mistake being repeated in another patient?" A clinician noticing their own error does not inform the institution automatically. The error, what has been learnt from it and the possible solution need to be communicated to others. The change staff feel in their ability to provide care after the event, and the support they receive from the institution, are also part of this safety discussion. [[K8 C1 s. 281]]</td></tr>
</tbody></table>
<p><strong>Separate the survey from the clinical record.</strong> Anaesthetists who reported that their ability to provide care was affected were describing their own experience. The phrase "first four hours" belongs to this self-assessment. The book does not say that everyone can return to duty at the end of four hours. The low proportion given leave, and the high proportion reporting that they needed longer for emotional recovery, show why institutional support is discussed separately. [[K8 C1 s. 281]]</p>
<p><strong>Separate the patient's question from the physician's worry.</strong> A physician's worry about how their apology will be treated in court does not answer the patient's question of whether they have been treated honestly. What the patient expects from disclosure and apology is sometimes recognition of past harm, and sometimes knowing that a lesson has been drawn from it. The existence of this expectation does not make it possible to predict the outcome of a future lawsuit from a single conversation. [[K8 C1 s. 281–282]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-statement true–false questions on ethical theories, decision-making capacity, special tests, restraint and disclosure of medical error.</p>
  <div data-viz="mtf" data-q="kl41a-1"></div>
  <div data-viz="mtf" data-q="kl41a-2"></div>
  <div data-viz="mtf" data-q="kl41a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl41a-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A 72-year-old patient who takes regular oral opioids and benzodiazepines for chronic pain is in severe pain before elective knee surgery. A member of the surgical team says "the patient lacks capacity to consent because of the medication" and wants a signature from a surrogate. The patient is also refusing routine preoperative HIV testing. How would you manage this situation within ethical and legal principles?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Distinguishing capacity from premedication:</strong> Capacity is task-specific and functional; use of opioids or benzodiazepines, or advanced age, does not automatically invalidate consent. Conversely, treating severe pain may improve the patient's concentration and decision-making capacity. ${K8('275–276')}</li>
    <li><strong>Assessing the four functional elements:</strong> The patient's ability to (1) understand the information, (2) appreciate the illness and the options, (3) reason about risks and benefits and (4) express a choice is tested; remember that physicians underestimate elderly patients' wishes for life-prolonging treatment in 30–40% of cases. ${K8('275–276')}</li>
    <li><strong>Disclosure standard and consent:</strong> Discuss the risks a reasonable person would want to know, any risks of particular concern to this patient (the subjective standard), and the alternatives, including no treatment; if the patient is competent, no surrogate is sought, but if there is a temporary or reversible obstacle, elective surgery may be postponed. ${K8(276)}</li>
    <li><strong>Refusal of preoperative HIV testing:</strong> Mandatory HIV testing does not always provide safer anaesthetic management, is more costly than universal precautions (a false negative may paradoxically increase transmission risk) and causes serious social and economic harm; universal precautions are taken as the basis and the patient's informed refusal is respected. ${K8('277, 279')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Diagram the 4 functional elements of decision-making capacity and the branching "postpone elective surgery + treat" versus "emergency: surrogate / reasonable person" in the case of a temporary obstacle. ${K8('276, 280')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> The examiner may ask the following questions: (1) What would you do if a patient in labour who signed a "Ulysses directive" before labour now asks for epidural analgesia? ${K8(280)} (2) How would you handle the persistent refusal of an elective procedure by a mature 14-year-old? ${K8('277–278')} (3) Why are disclosure and apology important after a medical error that harms a patient in the operating theatre? ${K8('281–282')}</div>
</section>

<section class="wrap blk ders-sec" id="kl41a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The four pillars of medical ethics are respect for autonomy, beneficence, non-maleficence and justice; in resource allocation, the utilitarian approach and deontology, which protects individual rights, often conflict. ${K8('274–275')}</li>
    <li>Capacity is task-specific and variable (evidence of understanding, appreciation, reasoning and choice); premedication, pain or age alone does not invalidate consent, and an emergency does not remove a competent patient's right to refuse. ${K8('275–276')}</li>
    <li>Routine preoperative coagulation tests, radiographs and ECGs do not improve outcomes; HIV testing requires informed consent, and a pregnancy test is offered as an option to the patient who requests it. ${K8('278–279')}</li>
    <li>Women in labour and general surgical patients have a similar capacity to consent; treatment cannot be forced on a competent patient against their wishes, and in a child, whether restraint is necessary for diagnosis or treatment is assessed. ${K8('279–280')}</li>
    <li>Open sharing of errors that cause harm follows from autonomy and has not been shown to increase the risk of litigation; of the anaesthetists surveyed, 67% reported that their ability to provide care was affected in the first four hours after the event, and only 7% were given leave. ${K8('281–282')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="41a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/40b">← Sacrococcygeal teratoma, CPAM, direct fetal anaesthesia, open fetal surgery and the EXIT procedure</a>
    <a href="#/dersler/klinik/41b">Next: Advance directives, surrogate decision-makers, reassessment of DNAR in the operating theatre, end of life and conscientious objection →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl41a-1'] = soru(
    1,
    'Which of the following are true about ethical theories, decision-making capacity and informed consent?',
    'K8 C1 B8 · Ethical principles and capacity',
    [
      {
        t: 'Every patient who has received opioid or benzodiazepine premedication automatically loses the competence to give informed consent.',
        d: false,
        n: 'False. Capacity is functional and task-specific; the presence of a drug does not automatically invalidate consent, and treating severe pain may improve capacity [[K8 C1 s. 276]].'
      },
      {
        t: 'The four functional elements of competent decision-making are understanding, appreciation (grasping what the information means for one\'s own situation), reasoning and evidence of a choice.',
        d: true,
        n: 'True. Miller defines these four core functional elements in the assessment of competence/capacity [[K8 C1 s. 273, 276]].'
      },
      {
        t: 'When an emergency clinical situation arises, the physician may automatically disregard a competent patient\'s decision to refuse treatment.',
        d: false,
        n: 'False. The existence of an emergency alone does not override a competent patient\'s right to accept or refuse treatment [[K8 C1 s. 276]].'
      },
      {
        t: 'The subjective disclosure standard takes account of the need to know risks specific to particular patients\' occupations or lives (for example, the risk to an opera singer\'s voice).',
        d: true,
        n: 'True. The subjective standard requires that this information be shared when the patient\'s particular concerns and needs are brought to the physician\'s attention [[K8 C1 s. 276]].'
      },
      {
        t: 'If the physician thinks that learning the risks will make the patient anxious, the physician may skip the risk discussion without consulting the patient.',
        d: false,
        n: 'False. Studies show that a discussion of risk generally reduces stress; unilateral concealment of risk by the physician is neither ethical nor lawful [[K8 C1 s. 276]].'
      }
    ]
  );

  VERI.sorular['kl41a-2'] = soru(
    2,
    'Which of the following are true about special patient groups, the ethics of preoperative testing and restraint?',
    'K8 C1 B8 · Special groups, tests and restraint',
    [
      {
        t: 'Mandatory preoperative HIV testing may lead to relaxation of operating theatre precautions and increased transmission risk if a false-negative result is relied upon.',
        d: true,
        n: 'True. False-negative results give false reassurance and may cause deviation from universal precautions and a paradoxical increase in transmission [[K8 C1 s. 279]].'
      },
      {
        t: 'ASA guidelines recommend mandatory routine pregnancy testing of all women of childbearing age without obtaining informed consent or refusal.',
        d: false,
        n: 'False. The ASA task force on preoperative testing and the Committee on Ethics recommend that pregnancy testing not be forced, but offered as an option, with informed consent or refusal obtained [[K8 C1 s. 279]].'
      },
      {
        t: 'Women in labour have been shown to have capacity for informed consent similar to that of general surgical patients, and pain has minimal effect on recall of the details of consent.',
        d: true,
        n: 'True. Studies have shown that the effect of labour pain on capacity to consent and on later recall is minimal [[K8 C1 s. 279–280]].'
      },
      {
        t: 'A competent patient\'s angry refusal of medical treatment is by itself sufficient grounds to declare the patient incompetent and restrain them chemically.',
        d: false,
        n: 'False. Angry behaviour and refusal of care are not evidence of incapacity; coercing a competent patient by physical or chemical means is unethical and unlawful [[K8 C1 s. 280]].'
      },
      {
        t: 'When an adult Jehovah\'s Witness patient refuses a blood transfusion, the physician is obliged either to comply with this wish or, when possible, to find an alternative physician.',
        d: true,
        n: 'True. The refusal of transfusion by a competent adult is strongly protected by the courts, and a physician who does not comply must find an alternative physician [[K8 C1 s. 277]].'
      }
    ]
  );

  VERI.sorular['kl41a-3'] = soru(
    3,
    'Which of the following are true about disclosure of medical errors, the second-victim effect and apology laws?',
    'K8 C1 B8 · Medical error and apology',
    [
      {
        t: 'Full disclosure of a medical error that has harmed the patient increases the likelihood that patients will change doctors and reduces trust in the physician.',
        d: false,
        n: 'False. Studies have shown that full disclosure reduces the likelihood of changing doctors and increases satisfaction and trust [[K8 C1 s. 281]].'
      },
      {
        t: 'The Code of Medical Ethics of the American Medical Association (AMA) requires disclosure of situations that cause harm, but does not impose the same requirement for errors that cause no harm.',
        d: true,
        n: 'True. The AMA Code of Medical Ethics refers to "harms"; however, disclosure of harmless errors/near misses may also strengthen trust [[K8 C1 s. 281]].'
      },
      {
        t: 'In anaesthetist surveys, almost all of those who thought their ability to care for patients was impaired in the first 4 hours after an unexpected death or serious injury were given leave by the institution.',
        d: false,
        n: 'False. In the survey, although 67% felt that their ability to care for patients was compromised in the first 4 hours, only 7% were given leave [[K8 C1 s. 281]].'
      },
      {
        t: 'A significant proportion of patients who file malpractice suits start legal action because they want assurance that the physician has learnt from the error and acted honestly.',
        d: true,
        n: 'True. Studies show that patients\' expectation of honesty and of assurance that future patients will not suffer the same harm is one of the reasons for lawsuits [[K8 C1 s. 281]].'
      },
      {
        t: 'Although many states have enacted "apology laws" that prevent an apology from being treated as evidence of negligence in court, the net effect of these laws on the frequency of lawsuits remains uncertain.',
        d: true,
        n: 'True. Although failure to apologise is a common reason for lawsuits, the net effect of apology laws on the frequency and outcome of lawsuits remains uncertain [[K8 C1 s. 281–282]].'
      }
    ]
  );
})();
