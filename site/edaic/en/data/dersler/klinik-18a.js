VERI.sorular = VERI.sorular || {};
VERI.sorular['kl18a-1'] = {
  no: 1, kok: 'Obstetric risk and preparation', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1602–1606]]',
  onermeler: [
    {t:'The denominator of the maternal mortality ratio is all pregnancies.', d:false, n:'The denominator is usually the number of live births. [[K7 s. 1602]]'},
    {t:'Severe obstetric morbidity may be more useful than mortality for assessing peripartum outcomes.', d:true, n:'In UK data, severe morbidity is about 100 times more common than death. [[K7 s. 1603]]'},
    {t:'For elective caesarean section after a light meal, the typical fasting recommendation is eight hours.', d:false, n:'Six hours are recommended for a light meal and eight hours for a heavy meal. [[K7 s. 1605]]'},
    {t:'Metoclopramide increases the tone of the lower oesophageal sphincter.', d:true, n:'Sphincter tone increases while gastric emptying is accelerated and gastric volume falls. [[K7 s. 1605]]'},
    {t:'To displace the uterus to the left, the wedge is placed under the left hip.', d:false, n:'The wedge raises the patient\'s right hip. [[K7 s. 1605–1606]]'}
  ]
};
VERI.sorular['kl18a-2'] = {
  no: 2, kok: 'Labour pain and fetal assessment', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1606–1607]]',
  onermeler: [
    {t:'In the latent phase, pain is initially usually confined to the T11–T12 dermatomes.', d:true, n:'With the transition to the active phase, the area involved widens to T10–L1. [[K7 s. 1606]]'},
    {t:'In the first stage, visceral afferents first reach the inferior hypogastric plexus.', d:false, n:'The afferents pass first through the uterovaginal plexus and then through the inferior hypogastric plexus. [[K7 s. 1606]]'},
    {t:'The onset of perineal pain may indicate descent of the fetus.', d:true, n:'Perineal pain beginning at the end of the first stage heralds the transition to the second stage. [[K7 s. 1606]]'},
    {t:'Parenteral CNS depressants affect short-term fetal heart rate variability more than long-term variability.', d:false, n:'Long-term variability is affected more than short-term variability. [[K7 s. 1607]]'},
    {t:'Premature neonates are particularly sensitive to the effects of parenteral depressants.', d:true, n:'Sensitivity is related to fetal maturity and is highest in premature infants. [[K7 s. 1607]]'}
  ]
};
VERI.sorular['kl18a-3'] = {
  no: 3, kok: 'Options other than neuraxial analgesia', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1607–1609]]',
  onermeler: [
    {t:'Maternal respiratory depression caused by fentanyl resolves before its analgesic effect wears off.', d:false, n:'Respiratory depression may persist in the mother after analgesia has worn off. [[K7 s. 1608]]'},
    {t:'Patient-controlled analgesia with remifentanil requires one-to-one monitoring.', d:true, n:'Although remifentanil is short-acting, the mother requires close one-to-one monitoring. [[K7 s. 1608]]'},
    {t:'Ketorolac may promote closure of the fetal ductus arteriosus.', d:true, n:'Ductal closure and suppression of uterine contractions are reasons to avoid antepartum use. [[K7 s. 1608]]'},
    {t:'The proximity of the paracervical injection site to the uterine artery may be associated with fetal bradycardia.', d:true, n:'With paracervical block, uterine artery vasoconstriction and uteroplacental insufficiency may develop. [[K7 s. 1609]]'},
    {t:'The pudendal block guide helps to limit the depth of injection.', d:true, n:'The guide limits depth and protects the vagina and fetus from the needle. [[K7 s. 1609]]'}
  ]
};

const KL18A_NAV = [
  ['risk','Risk to the mother'], ['hazirlik','Admission to the labour ward'], ['agri','Pain pathways'],
  ['solunum','Non-pharmacological analgesia'], ['ilac','Systemic analgesia'], ['blok','Perineal anaesthesia'],
  ['baglanti','Neuraxial options'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
const KL18A_OKUMA = {
  risk: [
    'Women who die during pregnancy or within 42 days of its ending are counted; accidental deaths and causes unrelated to pregnancy are excluded. [[K7 s. 1602]] This number is usually expressed relative to the number of live births. [[K7 s. 1602]] The value of 17.4 given for the USA is the number of maternal deaths per 100,000 live births in 2018. [[K7 s. 1602]] The maternal mortality indicator has fallen about 100-fold since 1900. [[K7 s. 1602]]',
    'In UK data, severe obstetric morbidity occurred in 12 of every 1000 births. [[K7 s. 1603]] Because it is about 100 times more common than death, it may be a more useful indicator for assessing the outcome of peripartum care. [[K7 s. 1603]] The numerator counts women who experience a severe obstetric complication. [[K7 s. 1603]]',
    'In data from 1985–1990, anaesthesia-related death was reported as 32 per million live births with general anaesthesia and 1.9 with regional anaesthesia. [[K7 s. 1604]] This comparison gives the frequency of death by technique, whereas the percentages from later periods show how much of pregnancy-related mortality is attributed to anaesthesia. [[K7 s. 1604]] This share was estimated at about 0.9% in 2006–2010 data and 0.4% in 2014–2017 data. [[K7 s. 1604]]'
  ],
  kama: [
    'With the patient supine, find the wedge between the right hip and the table. [[K7 s. 1605–1606]]',
    'The wedge is placed under the right hip. [[K7 s. 1606]]',
    'To prevent hypotension, the book describes a wedge with a tilt greater than 15°. [[K7 s. 1606]]',
    'When the right hip is raised, the uterus is displaced to the left. [[K7 s. 1606]]'
  ],
  agri: [
    'In the latent phase, myometrial contraction and cervical dilatation cause mainly visceral pain. [[K7 s. 1606]] The pain is felt initially in the lower abdomen and is usually confined to the T11–T12 dermatomes. [[K7 s. 1606]]',
    'In the active phase, the area of visceral pain widens to T10–L1. [[K7 s. 1606]] Afferents accompanying sympathetic fibres pass first through the uterovaginal and then the inferior hypogastric plexus and enter the spinal cord with the T10–L1 roots. [[K7 s. 1606]]',
    'As the fetus descends, tissues in the pelvis and perineum are stretched and compressed. [[K7 s. 1606]] The pudendal nerves (S2–S4) carry perineal sensation, so in the second stage analgesia must cover the T10–S4 area. [[K7 s. 1606]] The neural block level required in the first stage is T10–L1. [[K7 s. 1600]] Giving perineal anaesthesia alone at this stage does not cover the pathway for the visceral pain that began in the first stage. [[K7 s. 1606]]'
  ],
  dermatom: [
    'In the latent phase, pain begins in the lower abdomen in the T11–T12 area; in the active phase it spreads to T10–L1 and the lumbosacral region. [[K7 s. 1606]]',
    'With fetal descent, S2–S4 perineal pain is added; in the second stage, analgesia must cover the T10–S4 dermatomes. [[K7 s. 1606]]'
  ],
  lamaze: [
    'The woman is taught to take a deep breath when a contraction begins. [[K7 s. 1607]]',
    'As the contraction continues, the deep breath is followed by rapid, shallow breaths. [[K7 s. 1607]] The breathing lines are schematic; the change described in this method is in the rate and depth of the breaths. [[K7 s. 1607]]',
    'The woman tries to distract herself from the pain by focusing on an object in the room. [[K7 s. 1607]] Focusing on an object is an attention technique used together with breathing. [[K7 s. 1607]]'
  ],
  ilac: [
    'After intravenous pethidine, respiratory depression of the mother and fetus is most pronounced at 10–20 minutes. [[K7 s. 1607]]',
    'With intramuscular pethidine, the most pronounced respiratory depression is seen after 1–3 hours. [[K7 s. 1607]] Timing is important with both routes; an early stage with at least 4 hours expected until delivery is usually chosen. [[K7 s. 1607–1608]]',
    'With fentanyl, the analgesic effect of a 25–100 microgram dose begins in 3–10 minutes, and the effect of the first dose lasts about 60 minutes. [[K7 s. 1608]] With repeated doses analgesia is prolonged, while maternal respiratory depression outlasts the analgesia. [[K7 s. 1608]]'
  ],
  pudendal: [
    'In the close-up of one side, first find the ischial spine, then the sacrospinous ligament and the needle guide. [[K7 s. 1609]]',
    'In the transvaginal approach, the needle is directed just below the ischial spine on each side. [[K7 s. 1609]]',
    'The needle is advanced 1–1.5 cm through the sacrospinous ligament. [[K7 s. 1609]]',
    'The guide has two functions. [[K7 s. 1609]] It limits the depth to which the needle advances and, during transvaginal passage, protects both the vagina and the fetus from the needle. [[K7 s. 1609]]',
    'Aspiration with the needle is performed before injection. [[K7 s. 1609]] Perineal anaesthesia is targeted by injection following negative aspiration. [[K7 s. 1609]]'
  ],
  secim: [
    'A continuous lumbar epidural catheter placed for analgesia in the first stage of labour can also be used for analgesia or anaesthesia for vaginal delivery or caesarean section. [[K7 s. 1601]]',
    'Patients with severe pain in early labour, or those who need analgesia or anaesthesia immediately before delivery, may benefit particularly from the combined spinal–epidural technique. [[K7 s. 1601]]',
    'For caesarean section, spinal block has a faster and more predictable onset and may give a denser block. [[K7 s. 1601]] With continuous epidural, it is easier to control the sensory level. [[K7 s. 1601]]'
  ],
  kse_res: [
    'A lumbar epidural catheter meets different needs from the first stage to delivery. [[K7 s. 1601]]',
    'The spinal needle passes through the Tuohy needle into the subarachnoid space. After the spinal injection, the fine needle is withdrawn and the epidural catheter is inserted. [[K7 s. 1622–1623]]'
  ]
};
const kl18aSekil = (ad, baslik, alt) => `<div class="viz kl18a-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl18a_${ad}">${KL18A_OKUMA[ad].map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
SAYFALAR['dersler/klinik/18a'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 18 · Lesson 18a', baslik:'Obstetric anaesthetic risk and non-neuraxial labour analgesia',
  lede:'What risks do you look for on admission to the labour ward? How do the site of pain and your choice of analgesia change as labour progresses?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL18A_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="kl18a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl18a-risk"><h2>How is maternal risk measured?</h2>
<p class="intro">Although surgical risk in women of childbearing age is generally low, pregnancy, maternal and fetal factors and pre-existing disease increase obstetric and surgical risk. [[K7 s. 1602]]</p>
${kl18aSekil('risk','Which outcome, which denominator? Five measures on one scale','Values were converted from the book\'s denominators to per 100,000 births: 12/1000 = 1200, 32/1,000,000 = 3.2, 1.9/1,000,000 = 0.19. The denominator for severe morbidity is births; for the others it is live births. [[K7 s. 1602–1604]]')}
<p>The maternal mortality index has fallen about a hundredfold since 1900. [[K7 s. 1602]] In the USA in 2018, 17.4 maternal deaths per 100,000 live births were reported, whereas the 2017 world average was 211. [[K7 s. 1602]] 99% of maternal deaths worldwide occur in Africa, Asia, Latin America and the Caribbean. [[K7 s. 1602]]</p>
<div class="kl18a-kartlar"><article class="card"><h3>Pregnancy-related deaths in the USA</h3>
<p>The rates below show the share of pregnancy-related deaths in the USA in 2017 by cause. [[K7 s. 1600]]</p>
<ul class="kl18a-nedenler">
${[ ['Cardiovascular disease','14'],['Infection or sepsis','13'],['Cardiomyopathy','12'],['Haemorrhage','11'],['Embolism','10'],['Stroke','8'],['Hypertensive disorders of pregnancy','7'],['Amniotic fluid embolism','6'],['Homicide','3'],['Unintentional injury','3'],['Autoimmune disease','2'] ].map(([ad,pay])=>`<li><span>${ad}</span><span>${pay}% [[K7 s. 1600]]</span></li>`).join('')}</ul>
<p>The remainder is made up of miscellaneous causes; only 0.4% of deaths are related to anaesthesia. [[K7 s. 1603]]</p></article>
<article class="card"><h3>Which patient characteristics change the risk?</h3>
<p>In the USA, the risk of death is higher in women over 40, in Black women and in those who receive no antenatal care. [[K7 s. 1603]] Among pregnancy-related deaths, the share due to pre-eclampsia/eclampsia is 12% and 5% in Black and White women respectively, and the share due to mental health conditions is 1% and 11%. [[K7 s. 1603]]</p>
<p>Risk factors for severe morbidity are age over 34, non-White ethnicity, multiple pregnancy, a history of hypertension or previous postpartum haemorrhage, and emergency caesarean section. [[K7 s. 1603]]</p></article></div>
<table class="tbl kl18a-tablo"><caption>Severe obstetric morbidity in UK data [[K7 s. 1603–1604]]</caption><thead><tr><th scope="col">Clinical condition</th><th scope="col">Per 1000 births</th></tr></thead><tbody>
${[ ['Severe haemorrhage','6.7'],['Severe pre-eclampsia','3.9'],['HELLP syndrome','0.5'],['Severe sepsis','0.4'],['Eclampsia','0.2'],['Uterine rupture','0.2'] ].map(([ad,n])=>`<tr><th scope="row">${ad}</th><td>${n} [[K7 s. 1604]]</td></tr>`).join('')}</tbody></table>
<p>When reading the table, state the outcome and the region together. For example, the value of 6.7 for severe haemorrhage is the estimated number of severe haemorrhage cases per 1000 births in UK data. [[K7 s. 1603–1604]]</p>
<p>The two most common severe morbidities are haemorrhage and pre-eclampsia. [[K7 s. 1603–1604]] HELLP is the combination of haemolysis, elevated liver enzymes and low platelets. [[K7 s. 1604]] Because non-fatal cases are difficult to diagnose, thromboembolic disease is left out of the table. [[K7 s. 1603–1604]]</p>
<h3>Deaths attributed to anaesthesia and lapses in care</h3>
<p>Among pregnancy-related deaths, the share attributed to anaesthesia is estimated at 0.9% in 2006–2010 and 0.4% in 2014–2017. [[K7 s. 1604]] The wider use of regional techniques for labour analgesia and caesarean section may explain this decline. [[K7 s. 1604]] Most deaths occur during or after caesarean section, and the risk of an adverse outcome is much higher with emergency than with elective caesarean section. [[K7 s. 1604]]</p>
<p>In the American Society of Anesthesiologists (ASA) Closed Claims database, about 3% of claims from 2000–2012 relate to obstetric anaesthesia. [[K7 s. 1604]] The number of caesarean-related claims did not change significantly compared with 1993–1999. [[K7 s. 1604]]</p>
<p>In claims that resulted in payment, delays in care, miscommunication about the urgency of caesarean section, concerns about the management of difficult intubation or a high block, and deficiencies in care or documentation stand out. [[K7 s. 1604–1605]]</p></section>
<section class="wrap blk ders-sec" id="kl18a-hazirlik"><h2>What do you assess on admission to the labour ward?</h2>
<p class="intro">Every woman who arrives on the labour ward may need anaesthetic services. [[K7 s. 1605]] A focused anaesthetic assessment for labour analgesia or caesarean section is performed as early as possible. [[K7 s. 1605]]</p>
${kl18aSekil('kama','Support under the right hip in a supine pregnant woman')}
<p>To prevent hypotension, the supine position is avoided unless the uterus is displaced to the left. [[K7 s. 1605–1606]] For details of adaptation to pregnancy, see the lesson <a href="#/dersler/fizyoloji/82">Maternal physiology in pregnancy</a>.</p>
<div class="kl18a-kartlar"><article class="card"><h3>History and examination</h3><p>Ask about the mother's general health, medical and surgical history, previous anaesthetics and obstetric anaesthesia history. [[K7 s. 1605]] Assess vital signs and the airway, examine the back for possible regional intervention, and record the body mass index. [[K7 s. 1605]]</p>
<p>Obesity, which is becoming increasingly common in the USA, is associated with an increased risk of gestational hypertension, pre-eclampsia, gestational diabetes, large-for-gestational-age infants and congenital anomalies. [[K7 s. 1605]]</p></article>
<article class="card"><h3>Oral intake and aspiration</h3><p>Regardless of the time of last oral intake, all obstetric patients are assessed as having a full stomach and a risk of pulmonary aspiration. [[K7 s. 1600]] Because labour may be prolonged, small amounts of clear fluid are generally permitted in uncomplicated labour. [[K7 s. 1605]]</p>
<p>The minimum fasting time for elective caesarean section is debated, but 6 hours after a light meal and 8 hours after a heavy meal are generally recommended. [[K7 s. 1605]]</p></article></div>
<p>When assessing oral intake, answer two separate questions. Which fluids may be permitted in uncomplicated labour? When an elective caesarean section is planned, how does the nature of the last meal change the waiting time? Having observed the fasting time before elective caesarean section does not change the fact that the pregnant woman is considered to have a full stomach. [[K7 s. 1605]]</p>
<h3>Aspiration prophylaxis before caesarean section</h3>
<ul><li><b>Clear antacid.</b> Giving 15–30 mL of 0.3 M sodium citrate orally every 30 minutes before caesarean section can help keep gastric pH above 2.5 and reduce the likelihood of severe aspiration pneumonitis. [[K7 s. 1605]]</li>
<li><b>H₂ receptor antagonist.</b> In high-risk patients or when general anaesthesia is expected, the example given by K7 is ranitidine, 100–150 mg orally or 50 mg intravenously. [[K7 s. 1605]] Sodium citrate is an antacid directed at gastric contents, whereas an H₂ blocker reduces the volume of secretion and does not act on the contents already in the stomach. [[K7 s. 1605]]</li>
<li><b>Prokinetic.</b> In the same situations, metoclopramide 10 mg orally or intravenously may be considered. [[K7 s. 1605]] It speeds gastric emptying, reduces gastric volume and increases lower oesophageal sphincter tone. [[K7 s. 1605]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book says that an H₂ blocker lowers gastric pH; the correct statement is that gastric pH rises when acid secretion is reduced. [[K7 s. 1605]] See <a href="#/dersler/farmakoloji/20">Drugs affecting gastric acidity</a>.</div></section>
<section class="wrap blk ders-sec" id="kl18a-agri"><h2>Why does the site of pain change as labour progresses?</h2>
<p class="intro">Labour pain arises from contraction of the myometrium against the resistance of the cervix and perineum, from dilatation of the cervix and lower uterine segment, and from stretching and compression of structures in the pelvis and perineum. [[K7 s. 1606]] The onset of perineal pain at the end of the first stage heralds fetal descent and the transition to the second stage. [[K7 s. 1606]]</p>
${kl18aSekil('agri','From the source of pain to the spinal cord segment','Organs and nerve pathways are schematic; segments are drawn at equal intervals. Selecting a stage highlights the segments that need blocking. [[K7 s. 1600]] [[K7 s. 1606]]')}
${kl18aSekil('dermatom','Pain dermatomes by stage of labour','The distribution of T10–L1 visceral pain and S2–S4 perineal pain is schematic. [[K7 s. 1600]] [[K7 s. 1606]]')}
<p>As the cervix dilates and contractions become more frequent and stronger, pain increases and may spread to the lumbosacral region, buttocks and thighs. [[K7 s. 1606]] In the first stage, nulliparous women generally feel more pain than women who have given birth before. [[K7 s. 1606]]</p></section>
<section class="wrap blk ders-sec" id="kl18a-solunum"><h2>Breathing and attention during a contraction</h2>
<p class="intro">Fear of the unknown or previous negative experiences can increase labour pain. [[K7 s. 1607]] Expectations about labour and the woman's previous negative experiences are therefore important during education. [[K7 s. 1607]] The common approach in the Bradley, Dick-Read, Lamaze and LeBoyer methods is to educate the woman about the birth process and support positive conditioning. [[K7 s. 1607]]</p>
${kl18aSekil('lamaze','One contraction in the Lamaze method','Contraction and breathing traces are schematic; the book gives no value for duration, rate or volume. [[K7 s. 1607]]')}
<p>Lamaze is among the most widely used methods. [[K7 s. 1607]] Less commonly used options are hypnosis, transcutaneous electrical nerve stimulation, biofeedback and acupuncture. [[K7 s. 1607]] The response varies markedly from woman to woman, and many women need additional analgesia. [[K7 s. 1607]]</p></section>
<section class="wrap blk ders-sec" id="kl18a-ilac"><h2>Drug, timing and monitoring in systemic analgesia</h2>
<p class="intro">Almost all parenteral opioids and sedatives readily cross the placenta and may affect the fetus. [[K7 s. 1600]] Regional methods are preferred for labour pain; concern about fetal depression restricts parenteral use to early labour or to situations in which a regional technique is unavailable or unsuitable. [[K7 s. 1607]]</p>
${kl18aSekil('ilac','Which effect do you expect after the dose, and when?','Curve shapes are schematic. The coloured windows (10–20 min, 1–3 h, 3–10 min), the approximately 60 min duration of analgesia and the 4 h limit are values from the book. [[K7 s. 1607–1608]]')}
<div class="kl18a-kartlar"><article class="card"><h3>Fetus and neonate</h3><p>Central nervous system depression may present in the neonate as delay in the onset of regular breathing, respiratory acidosis or abnormal neurobehavioural examination findings. [[K7 s. 1607]]</p>
<p>Most central depressants reduce beat-to-beat variability of the fetal heart rate, while sedation reduces fetal movements and makes assessment of well-being difficult. [[K7 s. 1607]] Long-term variability is affected more than short-term variability. [[K7 s. 1607]]</p></article><article class="card"><h3>Mother and time of delivery</h3>
<p>The importance of the effect depends on the drug used, the dose, the time between administration and delivery, and fetal maturity. [[K7 s. 1607]] Premature neonates are the most sensitive group. [[K7 s. 1607]] Opioids may depress maternal respiration, cause nausea and vomiting, and delay gastric emptying. [[K7 s. 1607]]</p></article></div>
<div class="note plain"><b>Read the time window.</b> The time given for pethidine describes the peak of respiratory depression in the mother and fetus, whereas the onset time given for fentanyl describes the onset of analgesia. [[K7 s. 1607–1608]] The return of pain in a mother given fentanyl does not mean that respiratory depression has resolved. [[K7 s. 1608]]</div>
<h3>Choice of opioid</h3><dl class="kl18a-doz">
<dt>Pethidine (meperidine)</dt><dd>This commonly used opioid can be given as 10–25 mg intravenously or 25–50 mg intramuscularly; the total dose is generally up to 100 mg. [[K7 s. 1607]]</dd>
<dt>Fentanyl</dt><dd>Intravenous administration of 25–100 micrograms/h has also been used for labour analgesia. [[K7 s. 1608]] At lower doses, neonatal respiratory depression may be minimal or absent, and Apgar scores have been reported to be unaffected. [[K7 s. 1608]]</dd>
<dt>Remifentanil</dt><dd>There is a large body of evidence supporting the use of this very short-acting opioid for labour analgesia. [[K7 s. 1608]] Its analgesia may be as strong as or stronger than that of other parenteral opioids or inhalational options, but it does not reach the level of neuraxial analgesia. [[K7 s. 1608]] In patient-controlled administration, a commonly used setting is a 40 microgram bolus with a 2-minute lockout, and careful one-to-one patient monitoring is mandatory. [[K7 s. 1608]]</dd>
<dt>Butorphanol and nalbuphine</dt><dd>Of the mixed agonist–antagonists, butorphanol 1–2 mg and nalbuphine 10–20 mg can be given intravenously or intramuscularly. [[K7 s. 1608]] Both are effective and cause little or no cumulative respiratory depression, but repeated doses may cause excessive sedation. [[K7 s. 1608]]</dd></dl>
<h3>Adjuvant drugs and inhalation</h3><dl class="kl18a-doz">
<dt>Promethazine and hydroxyzine</dt><dd>Promethazine 25–50 mg or hydroxyzine 50–100 mg can be used intramuscularly alone or with an opioid. [[K7 s. 1608]] Both reduce anxiety, opioid requirements and the frequency of nausea, and do not contribute significantly to neonatal depression. [[K7 s. 1608]] Intramuscular injection of hydroxyzine is painful. [[K7 s. 1608]]</dd>
<dt>Non-steroidal anti-inflammatory drugs</dt><dd>Drugs such as ketorolac are not recommended for antepartum treatment because they suppress uterine contractions and promote closure of the fetal ductus arteriosus. [[K7 s. 1608]]</dd>
<dt>Benzodiazepines</dt><dd>In a healthy term pregnant woman, intravenous midazolam (at most 2 mg) may be given with low-dose intravenous fentanyl (at most 100 micrograms) to supplement the analgesia of a neuraxial block. [[K7 s. 1608]] No maternal amnesia has been observed at these doses, whereas chronic use of the longer-acting diazepam has been associated with fetal depression. [[K7 s. 1608]]</dd>
<dt>Ketamine</dt><dd>Intravenous 10–15 mg can provide good analgesia within 2–5 minutes without loss of consciousness. [[K7 s. 1608]] Large boluses (&gt;1 mg/kg) may be associated with hypertonic uterine contractions. [[K7 s. 1608]] The possible effect on the uterus of low-dose administration should therefore be distinguished from that of large boluses. [[K7 s. 1608]] Low doses are most useful immediately before delivery or as an adjunct to regional anaesthesia. [[K7 s. 1608–1609]]</dd>
<dt>Nitrous oxide and oxygen</dt><dd>Inhalation of this mixture is widely used for mild labour pain. [[K7 s. 1609]] Nitrous oxide has very little effect on uterine blood flow and contractions. [[K7 s. 1609]]</dd></dl></section>
<section class="wrap blk ders-sec" id="kl18a-blok"><h2>Perineal anaesthesia in the second stage</h2>
<p class="intro">When other methods are not used or are insufficient, pudendal block is often combined with local anaesthetic infiltration of the perineum to provide perineal anaesthesia in the second stage. [[K7 s. 1609]]</p>
${kl18aSekil('pudendal','Ligament, needle and guide below the ischial spine')}
<ul><li><b>Placement.</b> A bilateral transvaginal approach is used with a needle guide called a Koback needle or Iowa trumpet. [[K7 s. 1609]]</li>
<li><b>Injection.</b> After the ligament has been passed and aspiration is negative, 10 mL of 1% lidocaine or 2% chloroprocaine is injected. [[K7 s. 1609]]</li>
<li><b>Possible complications.</b> Intravascular injection, retroperitoneal haematoma, and retropsoas or subgluteal abscess may develop. [[K7 s. 1609]]</li></ul>
<p>In the second stage, name the target. Pudendal block is directed at the nerve that carries perineal sensation and may be supplemented with perineal infiltration. [[K7 s. 1606–1609]]</p>
<p><b>Why was paracervical plexus block abandoned?</b> The rate of fetal bradycardia is relatively high. [[K7 s. 1609]] The proximity of the injection site to the uterine artery may lead to arterial vasoconstriction, uteroplacental insufficiency and increased local anaesthetic levels in fetal blood. [[K7 s. 1609]]</p></section>
<section class="wrap blk ders-sec" id="kl18a-baglanti"><h2>How do the chapter's key concepts change the birth plan?</h2>
<p class="intro">Continuous lumbar epidural is the most widely used and most versatile technique because it can meet different needs from the first stage to delivery. [[K7 s. 1601]]</p>
${kl18aSekil('secim','Examine the neuraxial option according to the clinical situation','The lumbar sagittal section and block–time curves are schematic; for caesarean section the epidural dose is given in 5 mL increments. [[K7 s. 1601–1602]]')}
${kl18aSekil('kse_res','Combined spinal–epidural (CSE) · Needle-through-needle technique','The vertebral bodies are on the left and the skin is on the right. The section shows the stage before epidural catheter placement. [[K7 s. 1622–1623]]')}
<ul><li><b><a href="#/dersler/klinik/18b">Labour analgesia</a>.</b> Combining a local anaesthetic with an opioid in the epidural markedly reduces the drug requirement compared with using either alone. [[K7 s. 1600]] Epidural analgesia with a dilute mixture does not increase the rate of operative delivery and has little or no effect on the progress of labour. [[K7 s. 1601]]</li>
<li><b>Placement and hypotension.</b> The absence of blood or cerebrospinal fluid on aspiration does not exclude intravascular or intrathecal placement of the epidural needle or catheter. [[K7 s. 1601]] Hypotension is common with regional techniques; to protect the fetus, intravenous phenylephrine boluses (40–120 micrograms), supplemental oxygen, left displacement of the uterus and an intravenous fluid bolus may be used. [[K7 s. 1601]]</li>
<li><b><a href="#/dersler/klinik/18c">Anaesthesia for caesarean section</a>.</b> Spinal or epidural anaesthesia is preferred to general anaesthesia because of less haemodynamic fluctuation, slower resolution of analgesia in recovery and lower maternal mortality. [[K7 s. 1601]] With spinal anaesthesia, the low local anaesthetic dose avoids the risk of serious systemic toxicity. [[K7 s. 1601]] With epidural anaesthesia, the risk of systemic toxicity is reduced by giving dilute solution slowly in labour and, for caesarean section, by dividing the total dose into 5 mL increments. [[K7 s. 1601–1602]]</li>
<li><b><a href="#/dersler/klinik/18d">Maternal haemorrhage</a>.</b> Haemorrhage, one of the common causes of maternal morbidity, may be due before delivery to placenta praevia, placental abruption or uterine rupture. [[K7 s. 1602]] After delivery, uterine atony, retained placenta, obstetric tears, uterine inversion and tocolytic use before delivery are among the common causes. [[K7 s. 1602]]</li>
<li><b><a href="#/dersler/klinik/18e">Fetal monitoring and the neonate</a>.</b> Intrauterine asphyxia during labour is the most common cause of neonatal depression. [[K7 s. 1602]] The benefit of continuous fetal heart rate monitoring throughout labour is debated, but it is used routinely together with other methods of fetal surveillance to guide clinical management. [[K7 s. 1602]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl18a-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl18a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl18a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl18a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl18a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><b>Opening question</b><p>You are asked to assess a pregnant woman in early labour in whom regional analgesia cannot be given. What information do you gather and how do you discuss the analgesia options? How does your approach change when perineal pain begins?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Take a history, assess vital signs and body mass index, and examine the airway and back, and take aspiration risk into account irrespective of the time of the last meal. [[K7 s. 1605]]</li>
<li>Explain the pain expected at each stage and discuss focusing and controlled breathing, as well as the nitrous oxide–oxygen option for mild pain. [[K7 s. 1606–1609]]</li>
<li>Relate the choice of parenteral drug to the time remaining until delivery, fetal maturity, and respiratory depression in the mother and neonate. [[K7 s. 1607–1608]] If remifentanil is chosen, one-to-one monitoring is required. [[K7 s. 1608]]</li>
<li>In the second stage, stretching of perineal tissues is added to the pain; where other methods are insufficient, discuss pudendal block and perineal infiltration. [[K7 s. 1606–1609]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Draw the pathway from the uterovaginal and inferior hypogastric plexuses to the spinal cord in the first stage, and add the S2–S4 contribution of the pudendal nerve in the second stage. [[K7 s. 1606]]</div>
<div class="note plain"><b>Follow-up questions</b><ul><li>When do you expect the most pronounced respiratory depression when you give pethidine intravenously or intramuscularly? [[K7 s. 1607]]</li><li>What mechanism may explain fetal bradycardia with paracervical block? [[K7 s. 1609]]</li><li>How would you describe the bolus and lockout time on a remifentanil pump? [[K7 s. 1608]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl18a-ozet"><h2>Summary</h2><ul class="ozet">
<li>In severe obstetric morbidity, haemorrhage and pre-eclampsia stand out. [[K7 s. 1603–1604]]</li>
<li>The time of the last oral intake in a pregnant woman does not remove the risk of aspiration. [[K7 s. 1605]]</li>
<li>Perineal pain carried by the pudendal nerve in the second stage is added to the visceral pain of the first stage. [[K7 s. 1606]]</li>
<li>In choosing parenteral analgesia, placental transfer of the drug, time remaining until delivery and maternal respiratory depression are assessed together. [[K7 s. 1607–1608]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="18a"></div>
<div class="ders-gec"><a href="#/dersler/klinik/17b">← Total hip and knee arthroplasty, upper limb and blood conservation (Jehovah's Witness)</a><a href="#/dersler/klinik/18b">Next: Neuraxial analgesia in labour: epidural, CSE and complications →</a></div></section>`
};
