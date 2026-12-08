/* Fizyoloji Bölüm 82 · Gebelikte maternal fizyoloji (K1 İngilizce baskı s. 405–410).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz82-1'] = {
  no: 1, kok: 'Regarding endocrine changes in pregnancy:', kagit: 'Paper A · physiology, Chapter 82', kaynak: '[[K1 s. 405–406]]',
  onermeler: [
    { t: 'β-hCG levels rise until week 20 of pregnancy and reach their highest value near term.', d: false, n: 'False. β-hCG doubles every 2 days and peaks at week 10; the hormone that peaks near term is human placental lactogen (hPL). [[K1 s. 405]]' },
    { t: 'Human placental lactogen (hPL) raises maternal plasma glucose by reducing peripheral insulin sensitivity.', d: true, n: 'True. It also increases lipolysis and helps the growing fetus obtain glucose, its main energy source; it plays a role in the development of gestational diabetes. [[K1 s. 405]]' },
    { t: 'Oestriol, the dominant oestrogen in pregnancy, is produced from the fetal adrenal precursor DHEAS.', d: true, n: 'True. Uteroplacental blood flow is therefore indirectly under the control of the growing fetus; in the menstrual cycle, by contrast, oestradiol predominates. [[K1 s. 406]]' },
    { t: 'Oestriol increases hepatic synthesis of thyroxine-binding globulin, which permanently lowers free T₃ and T₄ levels.', d: false, n: 'False. Through negative feedback TRH and TSH rise; the thyroid secretes more T₃ and T₄ and the free hormone fractions return to normal. [[K1 s. 406]]' },
    { t: 'In pregnancy the pituitary gland doubles in size and is susceptible to infarction (Sheehan’s syndrome) during prolonged hypotension caused by postpartum haemorrhage.', d: true, n: 'True. Additional oestrogen-stimulated lactotrophs increase the pituitary’s metabolic demand and its susceptibility to ischaemia. [[K1 s. 406]]' },
  ],
};
VERI.sorular['fiz82-2'] = {
  no: 2, kok: 'Regarding respiratory and cardiovascular physiology in pregnancy:', kagit: 'Paper A · physiology, Chapter 82', kaynak: '[[K1 s. 407–409]]',
  onermeler: [
    { t: 'Most of the 50% increase in minute ventilation at term results from the increase in tidal volume (40%).', d: true, n: 'True. Respiratory rate rises by only 10%; progesterone-driven hyperventilation typically lowers PaCO₂ to 4.3 kPa. [[K1 s. 407]]' },
    { t: 'In pregnancy both lung compliance and vital capacity decrease markedly.', d: false, n: 'False. Lung compliance and vital capacity are unchanged; as the diaphragm is pushed upwards, chest wall compliance falls by 20% and FRC falls by 20% when upright (a further 30% when supine). [[K1 s. 407]]' },
    { t: 'A marked increase in myocardial contractility in pregnancy raises cardiac output by 50% in the 3rd trimester.', d: false, n: 'False. Myocardial contractility is unchanged; the rise in cardiac output results from decreased SVR (−20%), increased heart rate (+25%) and increased stroke volume (+30%). [[K1 s. 408]]' },
    { t: 'The autotransfusion of about 500 mL immediately after delivery, with uterine involution, can increase cardiac output by 60–80%.', d: true, n: 'True. The early postpartum period is therefore particularly dangerous for pregnant women at risk of heart failure. [[K1 s. 408]]' },
    { t: 'General anaesthesia and neuraxial block abolish the sympathetic response to aortocaval compression and can cause severe hypotension in the supine position.', d: true, n: 'True. After week 20 the uterus must always be displaced laterally. Only the full lateral position reliably relieves compression. [[K1 s. 408–409]]' },
  ],
};
VERI.sorular['fiz82-3'] = {
  no: 3, kok: 'Regarding gastrointestinal, haematological, renal, CNS and hepatic changes in pregnancy:', kagit: 'Paper A · physiology, Chapter 82', kaynak: '[[K1 s. 409–410]]',
  onermeler: [
    { t: 'Gastric emptying is unaffected in normal pregnancy, but is markedly delayed in labour and slowed further by opioids.', d: true, n: 'True. The risk of reflux, however, is increased by reduced lower oesophageal sphincter tone, mechanical narrowing of the gastro-oesophageal angle, raised intragastric pressure and a fall in gastric pH due to placental gastrin. [[K1 s. 409]]' },
    { t: 'In pregnancy fibrinogen and clotting factors VII, X and XII increase while fibrinolysis decreases.', d: true, n: 'True. This hypercoagulability markedly increases the risk of venous thromboembolism. [[K1 s. 409]]' },
    { t: 'Urinary protein excretion of up to 300 mg in a 24-hour collection is abnormal in pregnancy and is itself diagnostic of pre-eclampsia.', d: false, n: 'False. Because GFR rises by 50%, tubular reabsorption cannot keep up; the normal upper limit in pregnancy is usually taken as 300 mg/24 h (150 mg/24 h in non-pregnant women). [[K1 s. 409–410]]' },
    { t: 'The MAC of volatile anaesthetics decreases by 30–40% in pregnancy.', d: true, n: 'True. The sedative effect of progesterone and placental β-endorphins are thought to play a role in this. [[K1 s. 410]]' },
    { t: 'Because plasma cholinesterase levels rise in pregnancy, the duration of action of suxamethonium is shortened.', d: false, n: 'False. Plasma cholinesterase falls by 25% because of reduced hepatic synthesis and increased plasma volume; this prolongs the effect of suxamethonium. [[K1 s. 410]]' },
  ],
};

const D82_NAV = [
  ['d82-endokrin', 'Endocrine'], ['d82-solunum', 'Respiratory and GA'], ['d82-kardiyo', 'Cardiovascular'],
  ['d82-aortokaval', 'Aortocaval compression'], ['d82-gi-hem', 'GI and haematology'], ['d82-renal', 'Renal'],
  ['d82-cns-hep', 'CNS, liver, muscle'], ['d82-p1', 'Part I'], ['d82-p2', 'Part II'], ['d82-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/82'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 10 · Chapter 82', baslik: 'Maternal physiology in pregnancy',
  lede: 'Hormonal changes in pregnancy affect almost every organ system. Reduced FRC, the risk of a difficult airway, aortocaval compression, reflux and a lower MAC are major physiological constraints in obstetric anaesthesia. [[K1 s. 405–410]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D82_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d82-endokrin">
  <h2>Endocrine changes</h2>
  <p class="intro">Most of the anatomical and physiological adaptations of pregnancy are triggered by hormones secreted by the placenta and the maternal glands. [[K1 s. 405]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Changes in major hormone levels by week of pregnancy</h3></div>
    <div data-viz="f82_endokrin"></div>
    <p class="viz-cap" aria-live="polite"><b>β-hCG.</b> Detectable from week 2 of pregnancy, it doubles every 2 days and peaks at week 10; it then falls as the placenta takes over steroid synthesis. Select another hormone. [[K1 s. 405]]</p>
    <p class="viz-foot">The curves are schematic. Detection at week 2 and the peaks at week 10 and near term are based on the book [[K1 s. 405–406]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>β-hCG and hPL</h3>
      <p><b>β-hCG</b> (a glycoprotein resembling LH, FSH and TSH) is secreted by the syncytiotrophoblast; it is detectable from week 2 and doubles every 2 days, peaking at <b>week 10</b>. Once the embryo has implanted (in the endometrium, or in the fallopian tube in ectopic pregnancy), β-hCG prevents the corpus luteum from regressing to the corpus albicans on day 14, maintains progesterone secretion and prevents shedding of the endometrium (miscarriage); after week 10 the placenta takes over oestrogen and progesterone synthesis, β-hCG falls and the corpus luteum regresses. It is thought to protect the embryo by suppressing the maternal immune response. [[K1 s. 405]]</p>
      <p><b>hPL</b> (a growth-hormone-like polypeptide from the syncytiotrophoblast) rises in proportion to placental and fetal growth and peaks near term. It increases maternal lipolysis, reduces peripheral insulin sensitivity and raises plasma glucose (playing a role in gestational diabetes), and its high levels are thought to contribute in part to breast development. [[K1 s. 405]]</p>
    </div>
    <div class="card"><h3>Progesterone and oestrogen</h3>
      <p><b>Progesterone</b> (the "hormone of pregnancy") is secreted by the corpus luteum in early pregnancy and by the placenta in the 2nd–3rd trimesters. It prepares the endometrium, relaxes the myometrium and prevents miscarriage, forms the cervical mucus plug that prevents ascending infection, and promotes mammary gland development. [[K1 s. 405–406]]</p>
      <p>The placenta produces three oestrogens (oestradiol, oestrone, oestriol; each in proportion to the amount of its own precursor supplied); whereas oestradiol predominates in the menstrual cycle, the main oestrogen of pregnancy is <b>oestriol</b>. Because it is produced from the fetal adrenal precursor <b>DHEAS</b>, oestriol, which increases uteroplacental blood flow, is under the control of the growing fetus; it also increases uterine growth, oxytocin sensitivity and the risk of thromboembolism. [[K1 s. 406]]</p>
    </div>
  </div>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Hormone / gland</th><th>Change in pregnancy</th><th>Clinical consequence</th></tr></thead>
    <tbody>
      <tr><td><b>Thyroid (T₃, T₄)</b></td><td>Oestriol increases hepatic thyroxine-binding globulin (TBG); through negative feedback TRH and TSH rise.</td><td>Additional T₃ and T₄ are secreted, so the <b>free fractions remain normal</b>. [[K1 s. 406]]</td></tr>
      <tr><td><b>Prolactin (PRL) and pituitary</b></td><td>Oestrogen markedly increases PRL secretion; because of additional lactotrophs the pituitary <b>doubles in size</b>.</td><td>High metabolic demand makes the pituitary sensitive to ischaemia; if postpartum haemorrhage or another cause leads to prolonged hypotension, <b>Sheehan’s syndrome</b> (pituitary infarction) may develop. [[K1 s. 406]]</td></tr>
      <tr><td><b>Parathyroid hormone (PTH)</b></td><td>According to the book, PTH rises when dietary intake cannot meet the demands of placental Ca²⁺ transfer (bone resorption, renal reabsorption, vitamin D activation).</td><td>In pregnant women at high risk of thromboembolism, such as those with prosthetic valves, <b>LMWH</b> may worsen PTH-related loss of bone mineral density and cause <b>osteopenia</b>. [[K1 s. 406]]</td></tr>
    </tbody>
  </table></div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In normal pregnancy the marked increase in intestinal Ca²⁺ absorption largely meets fetal requirements; in healthy pregnant women with adequate calcium intake PTH usually remains low–normal. [[K1 s. 406]]</div>
</section>

<section class="wrap blk ders-sec" id="d82-solunum">
  <h2>Respiratory system and risks of general anaesthesia</h2>
  <p class="intro">Respiratory changes begin from week 4 and become marked after week 20; increased O₂ consumption and reduced FRC make the patient desaturate rapidly at induction. [[K1 s. 406–407]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Ventilation, volumes and anaesthetic risk</h3></div>
    <div data-viz="f82_solunum"></div>
    <p class="viz-cap" aria-live="polite"><b>Ventilation and gases.</b> Progesterone stimulates the respiratory centre in the medulla: V̇E rises by 50% (VT +40%, respiratory rate +10%). PaCO₂ typically falls to 4.3 kPa and HCO₃⁻ to 20 mmol/L. Switch to the other tabs. [[K1 s. 407]]</p>
    <p class="viz-foot">The percentages and the 4.3 kPa / 20 mmol/L / 1:250 values are from the book [[K1 s. 407]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Ventilation, volumes and compliance</h3>
      <ul>
        <li><b>Minute ventilation (V̇E):</b> <b>+50%</b> at term (VT +40%, respiratory rate +10%); it rises further with labour pain. Progesterone-induced bronchodilatation increases anatomical dead space. [[K1 s. 407]]</li>
        <li><b>Blood gas target:</b> typical <b>PaCO₂ 4.3 kPa</b> and compensatory <b>HCO₃⁻ 20 mmol/L</b> (pH is usually normal). In anaesthesia ~4.3 kPa is targeted: maternal acidosis can cause fetal acidosis (the fetus cannot compensate through respiratory or renal mechanisms), while alkalosis shifts the oxyhaemoglobin dissociation curve to the left and can cause fetal hypoxia. [[K1 s. 407]]</li>
        <li><b>Volumes and compliance:</b> the enlarging uterus pushes up the diaphragm and widens the anteroposterior diameter of the lower rib cage by <b>2–3 cm</b>; diaphragmatic contraction is not restricted. <b>FRC</b> falls by <b>20%</b> when upright and by a further <b>30%</b> when supine (mainly through a reduction in residual volume); <b>vital capacity</b> and <b>lung compliance are unchanged</b>, while chest wall compliance falls by <b>20%</b>. [[K1 s. 407]]</li>
        <li><b>O₂ consumption:</b> rises by <b>20%</b> at term and rises further with labour contractions. [[K1 s. 407]]</li>
      </ul>
    </div>
    <div class="card"><h3>Clinical importance: general anaesthesia in pregnancy</h3>
      <ul>
        <li><b>Airway oedema:</b> capillary engorgement causes oedema of the oropharyngeal mucosa and larynx; it is markedly worse in pre-eclampsia. [[K1 s. 406]]</li>
        <li><b>Difficult airway:</b> incidence about <b>1 in 250</b> (<b>8 times</b> that of the general population). Causes: airway oedema; increased mucosal vascularity (bleeding with repeated laryngoscopy, worsened by the coagulopathy of pre-eclampsia); weight gain (large breasts, short neck); incorrect cricoid pressure. [[K1 s. 407]]</li>
        <li><b>Aspiration and preparation:</b> because of increasing reflux after week 12, rapid sequence induction and antacids are required. A good head–neck–shoulder position (ramping pillow), at least <b>3 minutes of preoxygenation</b> and an experienced assistant with airway equipment at hand are essential. [[K1 s. 407]]</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d82-kardiyo">
  <h2>Cardiovascular system and blood volume</h2>
  <p class="intro">Cardiac output rises from early pregnancy, increases further in labour and peaks in the early postpartum period, when the risk is greatest. [[K1 s. 407–408]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cardiac output from pregnancy to the early postpartum period</h3></div>
    <div data-viz="f82_kardiyo"></div>
    <p class="viz-cap" aria-live="polite"><b>Cardiac output (CO).</b> Starting from week 4 it rises to +50% in the 3rd trimester and higher during labour contractions; the 500 mL autotransfusion after delivery increases it by a further 60–80%. Switch to the physiological anaemia view. [[K1 s. 408]]</p>
    <p class="viz-foot">Schematic time profile, not to scale (the labour and postpartum increases are added to the antenatal output); the percentages and the Hb change from 150 to 120 g/L are from the book [[K1 s. 408]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Blood volume and physiological anaemia</h3>
      <p>Total blood volume increases by about <b>40%</b> in a singleton pregnancy (more in multiple pregnancy). Red cell mass rises by <b>20–30%</b> through erythropoietin and plasma volume by <b>45%</b> through oestrogen-stimulated RAAS; this difference produces the <b>physiological anaemia of pregnancy</b> (Hb ~150 → ~<b>120 g/L</b>, Hct ~<b>0.35</b>). [[K1 s. 408]]</p>
      <p>Each uterine contraction squeezes <b>300–500 mL</b> of blood into the systemic circulation. Typical blood loss is <b>300 mL</b> at vaginal delivery and <b>500 mL</b> at caesarean section; the <b>autotransfusion of about 500 mL</b> from uterine involution protects the mother from this loss. [[K1 s. 408]]</p>
    </div>
    <div class="card"><h3>Determinants of cardiac output and changes during labour</h3>
      <p>Cardiac output rises from week 4 and by <b>50%</b> in the 3rd trimester: <b>SVR −20%</b> through progesterone vasodilatation (SBP −5%, DBP −10%), reflex <b>HR +25%</b> and <b>SV +30%</b> with increased preload (mostly in the 1st trimester); <b>myocardial contractility is unchanged</b>. [[K1 s. 408]]</p>
      <p>In labour, catecholamines raise CO by a further <b>25–50%</b>. Contractions raise it by another <b>20–30%</b> (epidural analgesia reduces pain-induced catecholamine release). The 500 mL postpartum autotransfusion increases CO by <b>60–80%</b>; heart disease is the leading cause of indirect maternal death in pregnancy (MBRRACE-UK 2013–15 report). [[K1 s. 407–408]]</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d82-aortokaval">
  <h2>Aortocaval compression and position</h2>
  <p class="intro">From week 20, in a pregnant woman lying supine the enlarged uterus compresses the inferior vena cava (IVC) and the descending aorta, endangering both maternal output and placental perfusion. [[K1 s. 408]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Supine compression, sympathetic compensation and lateral tilt</h3></div>
    <div data-viz="f82_aortokaval"></div>
    <p class="viz-cap" aria-live="polite"><b>Supine (awake pregnant woman).</b> IVC compression reduces venous return and aortic compression reduces uteroplacental flow; most awake pregnant women partly compensate through increased sympathetic outflow and collateral veins. Switch to anaesthesia and the lateral position. [[K1 s. 408–409]]</p>
    <p class="viz-foot">Schematic cross-section of the great vessels; week 20 and the collateral pathways are from the book [[K1 s. 408–409]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>By reducing venous return and cardiac output, IVC compression causes nausea, pallor, hypotension or cardiovascular collapse in the supine position; the signs resolve in the lateral position. Placental blood flow is not autoregulated and is directly proportional to perfusion pressure (Chapter 83); compression of the IVC and descending aorta can impair fetal gas exchange to a lethal degree. [[K1 s. 408]]</p>
    <p>Most pregnant women without anaesthesia partly compensate in two ways: a reflex increase in sympathetic outflow (SVR and HR ↑) and return of blood to the heart through the <b>azygos, paravertebral and epidural veins</b>. General anaesthesia and neuraxial block remove the sympathetic response; for this reason a pregnant woman is never left fully supine, and the uterus is displaced to the left with a wedge/table tilt (including during CPR), but definite relief is guaranteed only in the <b>full lateral position</b>. [[K1 s. 408–409]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d82-gi-hem">
  <h2>Gastrointestinal and haematological changes</h2>
  <p class="intro">In pregnancy the combination of five factors raises the risk of aspiration, while the blood picture shows physiological leucocytosis, a mild fall in platelets and marked hypercoagulability. [[K1 s. 409]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Reflux mechanisms and haematological profile</h3></div>
    <div data-viz="f82_gihem"></div>
    <p class="viz-cap" aria-live="polite"><b>1/4 · Lower oesophageal sphincter and pressure.</b> Progesterone lowers LOS tone, the uterus distorts the gastro-oesophageal angle and in the 3rd trimester raises intragastric pressure. Go to the next step. [[K1 s. 409]]</p>
    <p class="viz-foot">Schematic summary; week 12, week 15, 6000–16,000/mm³ and 115×10⁹/L are from the book [[K1 s. 409]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Gastrointestinal system and aspiration</h3>
      <ul>
        <li><b>Reflux factors:</b> LOS tone lowered by progesterone; the uterus pushing up the stomach and diaphragm and reducing the acute angle of the oesophagus; increased intragastric pressure in the 3rd trimester. [[K1 s. 409]]</li>
        <li><b>Gastric emptying and pH:</b> emptying is unchanged in normal pregnancy, but is <b>markedly delayed in labour</b> (worsened by opioids). From week 15, placental <b>gastrin</b> increases gastric volume and lowers pH. [[K1 s. 409]]</li>
        <li><b>Anaesthetic consequence:</b> because of the risk of acid aspiration pneumonitis (<b>Mendelson’s syndrome</b>, Chapter 63), rapid sequence induction and a non-particulate antacid are required after the 1st trimester (the exact week is disputed). [[K1 s. 409]]</li>
      </ul>
    </div>
    <div class="card"><h3>Haematological changes</h3>
      <ul>
        <li><b>White cell count (WCC):</b> the count rises as neutrophils and monocytes increase. There is no universal reference range, but <b>6000–16,000/mm³</b> is often accepted after week 12. The count can reach <b>30,000/mm³</b> in labour. [[K1 s. 409]]</li>
        <li><b>Platelets:</b> progressively decrease because of haemodilution and shortened lifespan; the normal lower limit at term is <b>115 × 10⁹/L</b>. [[K1 s. 409]]</li>
        <li><b>Hypercoagulability:</b> <b>fibrinogen</b> and factors <b>VII, X, XII</b> rise and <b>fibrinolysis falls</b> → the risk of venous thromboembolism rises markedly. [[K1 s. 409]]</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d82-renal">
  <h2>Renal physiology</h2>
  <p class="intro">Increased cardiac output raises renal blood flow and glomerular filtration by half, while ureteric dilatation increases the tendency to infection. [[K1 s. 409]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The rise in RBF/GFR and its effect on urinary findings</h3></div>
    <div data-viz="f82_renal"></div>
    <p class="viz-cap" aria-live="polite"><b>RBF and GFR (+50%).</b> Reflecting the increase in cardiac output, they lower serum creatinine and urea; because tubular reabsorption cannot keep up, glycosuria and mild proteinuria become more frequent. Switch to the other view. [[K1 s. 409–410]]</p>
    <p class="viz-foot">Schematic comparison of kidney and tubule; +50% and 150 / 300 mg/24 h are from the book [[K1 s. 409–410]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Ureteric and pelvic dilatation:</b> mechanical pressure from the uterus and progesterone-induced smooth muscle relaxation make urinary tract infection and pyelonephritis more frequent. [[K1 s. 409]]</li>
      <li><b>RBF and GFR:</b> both rise by about <b>50%</b>; serum creatinine and urea fall. [[K1 s. 409]]</li>
      <li><b>Uric acid:</b> falls in early pregnancy with the high GFR; in the 3rd trimester, with increased tubular reabsorption, it rises above the pre-pregnancy level (hyperuricaemia is associated with pre-eclampsia; its relationship with severity is disputed). [[K1 s. 409]]</li>
      <li><b>Glycosuria and proteinuria:</b> tubular reabsorption cannot keep up with the 50% higher GFR. The urine dipstick becomes unreliable for diabetes screening; the usual upper limit of normal urinary protein excretion is <b>300 mg/24 h</b> (150 mg/24 h in non-pregnant women). Pre-eclampsia causes a pathological rise in urinary protein excretion. [[K1 s. 409–410]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d82-cns-hep">
  <h2>CNS, neuraxial spaces, liver and musculoskeletal system</h2>
  <p class="intro">Pregnancy reduces volatile and local anaesthetic requirements, engorges the epidural veins, lowers plasma cholinesterase and loosens connective tissue. [[K1 s. 410]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Epidural/CSF pressure, MAC and hepatic proteins</h3></div>
    <div data-viz="f82_cnshep"></div>
    <p class="viz-cap" aria-live="polite"><b>Epidural and CSF pressure.</b> Epidural veins engorged by IVC compression raise epidural pressure from −1 to +1 cmH₂O, to +4–10 in the 1st stage of labour and to +60 cmH₂O with pushing in the 2nd stage (CSF pressure to 70 cmH₂O). Switch to the other tab. [[K1 s. 410]]</p>
    <p class="viz-foot">Values are from the book (bar lengths are schematic): MAC −30–40%, albumin 35→25 g/L, cholinesterase −25% [[K1 s. 410]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>CNS and neuraxial spaces</h3>
      <p>The <b>MAC of volatile anaesthetics falls by 30–40%</b>. The sedative effect of <b>progesterone</b> and the release of placental <b>β-endorphins</b>, particularly during labour, are thought to contribute; β-endorphins are said to have an analgesic effect and, by increasing neural sensitivity to local anaesthetics, to partly reduce regional dose requirements. [[K1 s. 410]]</p>
      <p>Epidural veins engorged by IVC compression raise epidural pressure from <b>−1 cmH₂O</b> in non-pregnant women to about <b>+1 cmH₂O</b> (labour 1st stage +4–10, 2nd stage +60 cmH₂O with pushing) and make inadvertent venous cannulation more frequent. <b>CSF pressure</b>, which is unchanged at rest, rises to as much as <b>70 cmH₂O</b> in the 2nd stage. [[K1 s. 410]]</p>
    </div>
    <div class="card"><h3>Liver and musculoskeletal system</h3>
      <p>According to the book, GGT, ALT and LDH rise slightly; palmar erythema and spider naevi may normally be seen. Both the liver and the placenta contribute to the rise in <b>ALP</b>. [[K1 s. 410]]</p>
      <p>Because protein production cannot keep up with plasma volume, <b>albumin falls from ~35 g/L to 25 g/L</b> and <b>plasma cholinesterase</b> (low synthesis + haemodilution) falls by <b>25%</b>, so the <b>effect of suxamethonium is prolonged</b>. Because placental <b>relaxin</b> loosens ligaments, care is taken over positioning during general anaesthesia to prevent back and joint injury. [[K1 s. 410]]</p>
    </div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In normal pregnancy GGT usually does not rise (it may fall in the 2nd–3rd trimesters) and ALT stays within the normal reference limits; exceeding the upper limit should not be attributed to normal pregnancy alone. [[K1 s. 410]]</div>
</section>

<section class="wrap blk ders-sec" id="d82-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions: β-hCG / hPL / oestriol (DHEAS) / Sheehan / PTH–LMWH; V̇E +50% (VT +40%, RR +10%), PaCO₂ 4.3 kPa, HCO₃⁻ 20 mmol/L, FRC −20%/−30%, difficult airway 1/250; physiological anaemia, CO +50% and postpartum +60–80%, aortocaval compression and collaterals; reflux and gastric emptying; WCC, platelets 115×10⁹/L, factors VII/X/XII; RBF/GFR +50%, proteinuria 300 mg; MAC −30–40%, epidural/CSF pressures and cholinesterase −25%. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz82-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz82-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz82-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d82-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How do the respiratory and cardiovascular systems change in a pregnant woman at term? What are the implications of these changes for general anaesthesia during an emergency caesarean section?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Respiration and airway.</b> Changes that start from week 4 and become marked at week 20: mucosal oedema/vascularity (difficult airway ~1/250, 8×); V̇E +50% (VT +40%, RR +10%), PaCO₂ 4.3 kPa, HCO₃⁻ 20 mmol/L. [[K1 s. 406–407]]</li>
    <li><b>Volumes and desaturation.</b> FRC −20% upright, a further −30% supine (RV ↓); VC and lung compliance unchanged, chest wall compliance −20%; O₂ consumption +20% → rapid desaturation (≥3 min preoxygenation). [[K1 s. 407]]</li>
    <li><b>Blood volume and output.</b> Blood volume +40% (red cells +20–30%, plasma +45% → Hb ~120 g/L); CO +50% (SVR −20%, HR +25%, SV +30%, contractility unchanged); with the 500 mL postpartum autotransfusion CO +60–80%. [[K1 s. 408]]</li>
    <li><b>Aortocaval compression.</b> After week 20, IVC and aortic compression when supine; general/neuraxial anaesthesia removes the sympathetic response → severe hypotension and reduced (non-autoregulated) placental flow → lateral tilt / full lateral position. [[K1 s. 408–409]]</li>
    <li><b>Aspiration and pharmacology.</b> Low LOS tone, raised gastric pressure, gastrin and delayed emptying in labour → rapid sequence induction + non-particulate antacid; MAC −30–40%; plasma cholinesterase −25% (prolonged suxamethonium action); careful positioning because of relaxin. [[K1 s. 409–410]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw two simple graphs on a pregnancy-week axis: (1) in respiration, V̇E (+50%) and O₂ consumption (+20%) going up while FRC (−20% / a further −30%) goes down; (2) the curve of cardiac output, +50% in the 3rd trimester, higher in labour and jumping a further 60–80% in the early postpartum period with autotransfusion. Add beneath it the compression of the IVC and aorta by the uterus when the woman lies supine. [[K1 s. 407–408]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why should PaCO₂ be kept at 4.3 kPa in a pregnant woman? How does Sheehan’s syndrome arise? How does an awake pregnant woman compensate for aortocaval compression? Why is the urine dipstick unreliable for diabetes in pregnancy? What does the epidural pressure rise to in the 2nd stage of labour? All the answers are above. [[K1 s. 406–410]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d82-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>β-hCG peaks at week 10 and maintains the corpus luteum; hPL peaks near term and supplies glucose to the fetus through insulin resistance; oestriol is produced from fetal DHEAS and increases uteroplacental flow. [[K1 s. 405–406]]</li>
    <li>Free T₃/T₄ remain normal; the pituitary, which doubles in size, is vulnerable to Sheehan’s syndrome in hypotension; LMWH use may increase PTH-related bone loss. [[K1 s. 406]]</li>
    <li>At term V̇E +50% (VT +40%, RR +10%), PaCO₂ ~4.3 kPa, HCO₃⁻ ~20 mmol/L, O₂ consumption +20%, FRC −20% upright and a further −30% supine; difficult airway ~1/250 (8×). [[K1 s. 407]]</li>
    <li>Blood volume +40% (plasma +45%, red cells +20–30% → Hb ~120 g/L); CO +50% in the 3rd trimester (SVR −20%, HR +25%, SV +30%), and +60–80% in the early postpartum period with the 500 mL autotransfusion. [[K1 s. 408]]</li>
    <li>After week 20, supine aortocaval compression reduces venous return and non-autoregulated placental flow; because anaesthesia removes sympathetic compensation, the uterus is tilted to the side (the definite solution is the full lateral position). [[K1 s. 408–409]]</li>
    <li>Reflux (reduced LOS tone, a mechanically altered gastro-oesophageal angle, high pressure, gastrin) and gastric emptying delayed in labour create a risk of Mendelson’s syndrome; hypercoagulability (fibrinogen, F VII/X/XII ↑, fibrinolysis ↓) increases VTE risk. [[K1 s. 409]]</li>
    <li>RBF and GFR rise by 50% (glycosuria, upper limit of normal urinary protein excretion 300 mg/24 h); MAC falls by 30–40%, epidural pressure rises from +1 to +60 cmH₂O, and plasma cholinesterase falls by 25%. [[K1 s. 409–410]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="82"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/81">← Chapter 81 · Thyroid, parathyroid and adrenal glands</a>
    <a href="#/dersler/fizyoloji/83">Next: Chapter 83 · Fetal physiology →</a>
  </nav>
</section>
`,
};
