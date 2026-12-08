/* Fizyoloji Bölüm 84 · Pediatrik fizyoloji (K1 İngilizce baskı s. 418–421).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz84-1'] = {
  no: 1, kok: 'For paediatric airway anatomy, ETT selection and respiratory physiology:', kagit: 'Paper A · physiology, Chapter 84', kaynak: '[[K1 s. 418–419]]',
  onermeler: [
    { t: 'Neonates and infants are obligate nasal breathers; this risk decreases after 4 months of age.', d: true, n: 'True. Secretions or nasogastric tubes causing nasal obstruction can markedly impair breathing. [[K1 s. 418]]' },
    { t: 'In prepubertal children the narrowest part of the trachea is at the level of the vocal cords.', d: false, n: 'False. The narrowest point is the cricoid ring; its loosely attached pseudostratified ciliated epithelium is very prone to oedema after trauma. [[K1 s. 418]]' },
    { t: 'The size of a low-pressure, high-volume cuffed paediatric ETT is calculated by the formula (age/4) + 3.5.', d: true, n: 'True. It is half a size smaller than the size calculated for an uncuffed ETT using (age/4) + 4; however, the narrowed internal diameter increases airway resistance. [[K1 s. 418–419]]' },
    { t: 'The increased alveolar ventilation requirement of the neonate is met mainly by a tidal volume higher than the adult\'s.', d: false, n: 'False. Tidal volume is similar to the adult\'s (6–8 mL/kg); the increased V̇A requirement is met by increasing respiratory rate. [[K1 s. 419]]' },
    { t: 'In the neonate, closing capacity (CC) exceeds FRC, causing marked V̇/Q̇ mismatch.', d: true, n: 'True. Soft ribs increase chest wall compliance and lower FRC; O₂ consumption is also twice the adult\'s (6 mL/kg/min), so desaturation is faster. [[K1 s. 419]]' },
  ],
};
VERI.sorular['fiz84-2'] = {
  no: 2, kok: 'For paediatric cardiovascular, neurological, renal and haematological physiology:', kagit: 'Paper A · physiology, Chapter 84', kaynak: '[[K1 s. 419–420]]',
  onermeler: [
    { t: 'In children, sinus arrhythmia, in which heart rate varies with respiration, is pathological and requires further cardiac investigation.', d: false, n: 'False. Sinus arrhythmia is not pathological; it is thought to be due to suppression of vagal tone during inspiration with a rise in heart rate, and it is common in prepubertal children. [[K1 s. 419]]' },
    { t: 'In bradycardia due to hypoxia in the neonate, the first treatment is oxygen and ventilation rather than atropine.', d: true, n: 'True. Because the parasympathetic system is mature and the sympathetic system immature, stress causes bradycardia; because stroke volume is fixed, HR <60/min is an indication for CPR. [[K1 s. 419–420]]' },
    { t: 'The spinal cord ends at L3 in the neonate and reaches the adult level of L1/2 at about 8 years of age.', d: true, n: 'True. At 1 year it is at L2/3; because of the immature sympathetic system, hypotension is uncommon with central neuraxial blocks. [[K1 s. 420]]' },
    { t: 'Blood volume is about 70 mL/kg in the neonate and rises to 90 mL/kg at 1 year.', d: false, n: 'False. It is the reverse: ~90 mL/kg in the neonate, 80 mL/kg at 6 months, and the adult value of 70 mL/kg at 1 year. [[K1 s. 420]]' },
    { t: 'Neonates are relatively deficient in vitamin K and synthesis of factors II, VII, IX, X may be impaired, so prophylactic vitamin K is given after birth.', d: true, n: 'True. Fat-soluble vitamin K crosses the placenta very little and is low in breast milk. [[K1 s. 420]]' },
  ],
};
VERI.sorular['fiz84-3'] = {
  no: 3, kok: 'For paediatric metabolism, thermoregulation, fluid compartments and pharmacokinetics:', kagit: 'Paper A · physiology, Chapter 84', kaynak: '[[K1 s. 420–421]]',
  onermeler: [
    { t: 'In the neonate, total body water is 75% of body weight (up to 85% in preterm neonates) and extracellular fluid is 40%.', d: true, n: 'True. In the adult, total body water is 60% and ECF is 20%; the volume of distribution of water-soluble drugs is therefore larger in children. [[K1 s. 421]]' },
    { t: 'Because of their large volume of distribution, water-soluble non-depolarising muscle relaxants require markedly higher doses per kilogram in small children.', d: false, n: 'False. Non-depolarising agents are the exception to this rule: because less ACh is released at the NMJ in small children, the required dose is about the same (whereas the loading dose of suxamethonium is high). [[K1 s. 421]]' },
    { t: 'The main mechanism of heat loss in neonates under general anaesthesia is radiation.', d: true, n: 'True. In non-shivering thermogenesis, brown fat produces heat by uncoupling oxidative phosphorylation but markedly increases O₂ consumption. [[K1 s. 421]]' },
    { t: 'The MAC of volatile anaesthetics is the same as the adult\'s at birth, 50% higher in the infant, and falls to the adult level by adolescence.', d: true, n: 'True. In addition, because of the small FRC, high cerebral blood flow and high V̇A, gas induction and emergence are faster. [[K1 s. 421]]' },
    { t: 'Because the basal metabolic rate of neonates is half that of adults, they easily tolerate prolonged preoperative fasting.', d: false, n: 'False. The neonatal BMR is twice the adult\'s (50 vs 25 kcal/kg/day); because of low liver glycogen and immature gluconeogenesis they are very prone to hypoglycaemia. [[K1 s. 420–421]]' },
  ],
};

const D84_NAV = [
  ['d84-havayolu', 'Airway and ETT'], ['d84-solunum', 'Respiratory reserve'], ['d84-kardiyo', 'Cardiovascular'],
  ['d84-organlar', 'CNS, kidney, blood, liver'], ['d84-metab', 'Metabolism and heat'], ['d84-pk', 'Pharmacokinetics'],
  ['d84-p1', 'Part I'], ['d84-p2', 'Part II'], ['d84-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/84'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 10 · Chapter 84', baslik: 'Paediatric physiology',
  lede: 'Children are not simply "small adults"; the anatomical and physiological differences are especially marked under 1 year of age. High O₂ consumption, low FRC, heart-rate-dependent cardiac output, heat loss and a large ECF volume directly determine anaesthetic management. [[K1 s. 418–421]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D84_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d84-havayolu">
  <h2>Age groups, airway anatomy and ETT selection</h2>
  <p class="intro">Childhood is divided into four age groups; the narrow cricoid ring, short trachea and high larynx change airway management especially under 1 year of age. [[K1 s. 418]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Airway differences and ETT size by age</h3></div>
    <div data-viz="f84_havayolu"></div>
    <p class="viz-cap" aria-live="polite"><b>Age-based ETT calculator (4 years).</b> Uncuffed ETT = (age/4) + 4 = 5.0 mm; low-pressure high-volume cuffed ETT = (age/4) + 3.5 = 4.5 mm. Change the age or switch to the anatomy view. [[K1 s. 418–419]]</p>
    <p class="viz-foot">The formulae apply to children under 10 years; Hagen–Poiseuille resistance is inversely proportional to r⁴ [[K1 s. 418–419]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Age groups and anatomical differences</h3>
      <p><b>Neonate:</b> first 28 days (more precisely postconceptional age <b>&lt;44 weeks</b>); <b>infant:</b> 28 days–1 year; <b>child:</b> 1–12 years; <b>adolescent:</b> 13–17 years. [[K1 s. 418]]</p>
      <ul>
        <li>Large head, prominent occiput, short neck, large tongue → <b>neutral head position</b> instead of the adult "sniffing" position. [[K1 s. 418]]</li>
        <li><b>Obligate nasal breathing</b> (risk decreases at <b>&gt;4 months</b>); large <b>U-shaped epiglottis</b> (a straight-blade laryngoscope may be needed). [[K1 s. 418]]</li>
        <li>Higher larynx: <b>C3</b> in the neonate, <b>C4</b> in the child (C5–C6 in the adult). [[K1 s. 418]]</li>
        <li>Short trachea (can be as short as <b>4 cm</b>) and similar bronchial angles at the carina → either main bronchus is equally likely to be intubated. The ETT is kept <b>≥1 cm</b> above the carina and secured to the <b>maxilla</b>. [[K1 s. 418]]</li>
        <li>Before puberty the narrowest point is the <b>cricoid ring</b>; the loosely attached pseudostratified ciliated epithelium swells easily with trauma. [[K1 s. 418]]</li>
      </ul>
    </div>
    <div class="card"><h3>Clinical relevance: choosing an ETT in children</h3>
      <p>In a narrow trachea even slight oedema reduces the radius and, according to the Hagen–Poiseuille law, raises resistance dramatically (1/r⁴) (Chapter 21). [[K1 s. 418]]</p>
      <p>Because traditional high-pressure, low-volume cuffs cause oedema after extubation, <b>uncuffed ETTs</b> — <b>(age/4) + 4</b>, with a slight leak at positive pressure — were traditionally used in children under 10 years of age. Modern <b>low-pressure, high-volume cuffed ETTs</b> — <b>(age/4) + 3.5</b> — avoid large leaks and tube changes; however, the narrower internal diameter increases airway resistance and can make spontaneous breathing harder. [[K1 s. 418–419]]</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d84-solunum">
  <h2>Respiratory physiology and limited reserve</h2>
  <p class="intro">In neonates and infants, twofold higher O₂ consumption, a small FRC and a closing capacity exceeding FRC lead to very rapid desaturation during apnoea. [[K1 s. 419]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Respiratory balance in the neonate and adult</h3></div>
    <div data-viz="f84_solunum"></div>
    <p class="viz-cap" aria-live="polite"><b>O₂ consumption and ventilation.</b> The neonate's O₂ consumption is twice the adult's (6 vs 3 mL/kg/min); because VT is similar (6–8 mL/kg), a higher respiratory rate provides the increased V̇A. Switch to the FRC view. [[K1 s. 419]]</p>
    <p class="viz-foot">The values 6 vs 3 mL/kg/min and 6–8 mL/kg are from the book [[K1 s. 419]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>High O₂ consumption and V̇A:</b> because of the high BMR, O₂ consumption is <b>6 mL/kg/min</b> in the neonate (3 mL/kg/min in the adult). VT is similar to the adult's (<b>6–8 mL/kg</b>); the high V̇A needed for a normal PaCO₂ is achieved by increasing <b>respiratory rate</b>. [[K1 s. 419]]</li>
      <li><b>Diaphragm and ribs:</b> the diaphragm is the main inspiratory muscle; the ribs are soft and horizontal, so there is no "bucket-handle" movement; the high intrapleural pressure causes <b>intercostal recession</b> instead of lung expansion. An acute abdomen or gastric distension from gas restricts diaphragmatic movement. [[K1 s. 419]]</li>
      <li><b>Low FRC and CC &gt; FRC:</b> high chest wall compliance reduces FRC; general anaesthesia abolishes the mechanisms that preserve FRC (partial vocal cord adduction during expiration and inspiratory muscle tone) and lowers FRC further. Because <b>CC &gt; FRC</b> in the neonate, small airways close easily and marked V̇/Q̇ mismatch results. [[K1 s. 419]]</li>
      <li><b>Muscle fatigue:</b> with a high work of breathing and a <b>paucity of type I fibres</b> in the diaphragm and intercostals, the respiratory muscles tire quickly. [[K1 s. 419]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d84-kardiyo">
  <h2>Cardiovascular system and autonomic reflexes</h2>
  <p class="intro">Because the neonate has a limited Frank–Starling response, cardiac output depends on heart rate; the mature parasympathetic system predisposes to bradycardia in hypoxia. [[K1 s. 419–420]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Heart rate and systolic pressure across ages</h3></div>
    <div data-viz="f84_kardiyo"></div>
    <p class="viz-cap" aria-live="polite"><b>HR and SBP with age.</b> Typical heart rate falls from 120/min in the neonate to 75/min in the adult, while systolic pressure rises from 70 mmHg to 120 mmHg; in the neonate an HR <60/min is an indication for CPR. [[K1 s. 419–420]]</p>
    <p class="viz-foot">Schematic age profile; 120→75/min, 70→120 mmHg, the 30–60% increase in cardiac index and the <60/min threshold are from the book [[K1 s. 419–420]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Output, rate and blood pressure</h3>
      <p>To meet the high metabolic demand, the neonate's <b>cardiac index is 30–60% higher</b>. Because the proportion of contractile protein is low, the Frank–Starling response is limited, stroke volume is relatively fixed and cardiac output depends on HR; bradycardia is therefore poorly tolerated, and <b>an HR &lt;60/min in the neonate is an indication for CPR</b>. [[K1 s. 419]]</p>
      <p>With age, the typical HR falls <b>120 → 75/min</b> and systolic pressure rises <b>70 → 120 mmHg</b>. [[K1 s. 419–420]]</p>
    </div>
    <div class="card"><h3>Autonomic reflexes and sinus arrhythmia</h3>
      <p>In the neonate the parasympathetic system and baroreceptors are mature, while the sympathetic system is relatively immature. Stresses such as hypoxia cause <b>bradycardia</b>; the first treatment is <b>oxygen and ventilation</b>, not atropine. [[K1 s. 420]]</p>
      <p><b>Sinus arrhythmia</b> (sinusoidal R–R variation with respiration) is not pathological; HR is thought to rise during inspiration through vagal withdrawal, and it is seen in children and in adult athletes with high vagal tone. [[K1 s. 419]]</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d84-organlar">
  <h2>CNS, kidney, haematology and liver</h2>
  <p class="intro">The immature blood–brain barrier, renal tubules, vitamin K deficiency and liver enzymes make drug and fluid management especially delicate in the neonate. [[K1 s. 420]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Maturation timeline in four systems</h3></div>
    <div data-viz="f84_organlar"></div>
    <p class="viz-cap" aria-live="polite"><b>1/4 · Central nervous system.</b> The anterior fontanelle and sutures partly compensate for raised ICP; the BBB is immature (sensitivity to opioids/barbiturates); the spinal cord ends at L3 in the neonate, L2/3 at 1 year and L1/2 at ~8 years. Move on to the next step. [[K1 s. 420]]</p>
    <p class="viz-foot">The numerical values are from the book; for GFR, HbA and liver maturation see the Atlas notes below [[K1 s. 420]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>CNS and kidney</h3>
      <ul>
        <li><b>CNS:</b> the wide <b>anterior fontanelle</b> (palpation is used to assess ICP) and separation of the sutures partly compensate for raised ICP. The immature <b>BBB</b> is permeable to bilirubin, opioids and barbiturates (sensitivity to respiratory depressants ↑). The spinal cord ends at <b>L3</b> (neonate) → <b>L2/3</b> (1 year) → <b>L1/2</b> (~8 years); incomplete myelination increases local anaesthetic penetration (the dose can be reduced slightly), and because of the immature sympathetic system hypotension is uncommon with neuraxial block. [[K1 s. 420]]</li>
        <li><b>Kidney (adult level at ~2 years):</b> in the infant GFR is about half the adult value (<b>65 vs 120 mL/min</b> in the book). Tubular function and the ability to concentrate urine are low, especially in the first week; <b>preterm neonates</b> cannot markedly increase Na⁺ excretion when given excess crystalloid. [[K1 s. 420]]</li>
      </ul>
    </div>
    <div class="card"><h3>Haematology and liver</h3>
      <ul>
        <li><b>Hb and blood volume:</b> HbF (~<b>180 g/L</b>) predominates at birth. Total Hb rises by <b>10–20 g/L</b> in the first days through fluid loss, falls to <b>100 g/L</b> in the first 3 months (according to the book, 95% HbA at month 3), and reaches adult levels by puberty. Blood volume: neonate <b>~90</b>, 6 months <b>80</b>, 1 year <b>70 mL/kg</b>. [[K1 s. 420]]</li>
        <li><b>Vitamin K:</b> it crosses the placenta very little and is low in breast milk; prophylactic vitamin K is given after birth to prevent haemorrhagic disease of the newborn due to deficiency of factors <b>II, VII, IX, X</b>. [[K1 s. 420]]</li>
        <li><b>Liver:</b> insufficient <b>glucuronosyltransferase</b> raises unconjugated bilirubin, which can cross the immature BBB and cause <b>kernicterus</b>. The effect of drugs broken down by phase 1–2 reactions (barbiturates, opioids) is prolonged; the book states that adult function is reached at 3 months. [[K1 s. 420]]</li>
      </ul>
    </div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The GFR values of 65 and 120 mL/min in the book are corrected to a body surface area of 1.73 m². In addition, the switch from HbF to HbA can continue beyond month 3, and the rate of maturation of hepatic enzymes varies with the metabolic pathway (not all functions reach adult levels by 3 months). [[K1 s. 420]]</div>
</section>

<section class="wrap blk ders-sec" id="d84-metab">
  <h2>Metabolism, thermoregulation and fluid compartments</h2>
  <p class="intro">A twofold higher basal metabolic rate, low glycogen stores, rapid heat loss and a large extracellular fluid volume make the neonate prone to hypoglycaemia, hypothermia and dehydration. [[K1 s. 420–421]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Fluid compartments (TBW, ECF) and heat balance</h3></div>
    <div data-viz="f84_metab"></div>
    <p class="viz-cap" aria-live="polite"><b>Fluid compartments.</b> Total body water reaches 85% in preterm neonates and 75% in the term neonate (adult 60%), and ECF reaches 40% in the neonate (adult 20%). Switch to the metabolism and heat view. [[K1 s. 421]]</p>
    <p class="viz-foot">The values are from the book: BMR 50 vs 25 kcal/kg/day, TBW 85%/75%/60%, ECF 40%/20% [[K1 s. 420–421]].</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><h3>Metabolism and hypoglycaemia</h3>
      <p>The neonatal <b>BMR is 50 kcal/kg/day</b> (twice the adult's 25 kcal/kg/day). It is even higher than the fetal BMR because of the energy cost of growth, heat production and gas exchange (which accounts for <b>up to 25%</b> of neonatal BMR and occurs passively in utero). [[K1 s. 420–421]]</p>
      <p>Because of the high BMR, low liver glycogen and immature gluconeogenic enzymes, neonates are prone to <b>hypoglycaemia</b>; prolonged fasting is avoided, and in most centres an IV glucose infusion is started. [[K1 s. 421]]</p>
    </div>
    <div class="card"><h3>Thermoregulation and dehydration</h3>
      <p>A large surface area/weight ratio, thin subcutaneous fat and inadequate shivering/vasoconstriction increase heat loss. With sympathetic stimulation, free fatty acid oxidation in <b>brown fat</b> (uncoupling of oxidative phosphorylation) provides <b>non-shivering thermogenesis</b> but greatly increases O₂ consumption (Chapter 77). [[K1 s. 421]]</p>
      <p>Hypothermia causes acidosis, respiratory depression and a fall in CO; the main route of heat loss under general anaesthesia is <b>radiation</b> (forced-air warming blankets, HME and a high theatre temperature are needed). A fasted neonate dehydrates quickly because of high evaporation, water vapour loss through high V̇E and poor urinary concentration. [[K1 s. 421]]</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d84-pk">
  <h2>Clinical relevance: pharmacokinetic differences in children</h2>
  <p class="intro">Differences in drug kinetics between children and adults are most marked under 6 months of age; volume of distribution, protein binding and MAC change with age. [[K1 s. 421]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Age-related changes in volatile anaesthetic MAC and pharmacokinetics</h3></div>
    <div data-viz="f84_pk"></div>
    <p class="viz-cap" aria-live="polite"><b>Volatile anaesthetic MAC by age.</b> MAC is the same as the adult's at birth, rises by 50% in infancy and falls gradually to the adult level by adolescence; a small FRC, high CBF and high V̇A speed up gas induction. [[K1 s. 421]]</p>
    <p class="viz-foot">Schematic age curve; the values birth = 100%, infant = 150% and adolescence = 100% are from the book [[K1 s. 421]].</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Physiological factor</th><th>Pharmacokinetic consequence and example</th></tr></thead>
    <tbody>
      <tr><td><b>Large ECF and total water volume</b></td><td>The volume of distribution of water-soluble drugs (e.g. <b>suxamethonium</b>) is large → a higher loading dose per kg is needed. <b>Exception:</b> non-depolarising muscle relaxants are also water-soluble, but because less ACh is released at the NMJ in small children, the total dose is about the same. [[K1 s. 421]]</td></tr>
      <tr><td><b>Reduced muscle and fat tissue</b></td><td>The effect of drugs that redistribute into fat (e.g. <b>thiopental</b>) is prolonged. [[K1 s. 421]]</td></tr>
      <tr><td><b>Immature liver and kidney</b></td><td>Because metabolism and excretion are slower in the neonate, drug effect is prolonged. [[K1 s. 421]]</td></tr>
      <tr><td><b>Low plasma proteins</b></td><td>The free fraction of highly protein-bound drugs (<b>barbiturates, phenytoin, bupivacaine, diazepam</b>) can be higher. [[K1 s. 421]]</td></tr>
      <tr><td><b>Inhalational anaesthetics</b></td><td>MAC is the same as the adult's at birth, <b>+50%</b> in the infant, and at the adult level in adolescence. Because of the small FRC, high cerebral blood flow and high V̇A, gas induction and emergence are faster. [[K1 s. 421]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="d84-p1">
  <h2>In Part I</h2>
  <p class="intro">Asked in MTFs: age definitions (<44 wk), airway features (C3/C4, 4 cm trachea, cricoid ring, obligate nasal breathing, first 4 months), ETT formulae (+4 vs +3.5), O₂ consumption (6 mL/kg/min), VT/RR, CC>FRC, fixed SV and CPR at <60/min, sinus arrhythmia, hypoxic bradycardia, spinal cord L3→L1/2, GFR/vitamin K/blood volume (90→80→70), BMR (50 kcal/kg/day), brown fat, radiation, TBW/ECF and pharmacokinetics (suxamethonium vs non-depolarising agents, MAC +50%). The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz84-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz84-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz84-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d84-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How do the airway, respiratory and cardiovascular physiology of a neonate differ from those of an adult? What do these differences mean for anaesthetic induction and monitoring?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening question. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Airway and ETT.</b> Large occiput (neutral position), large tongue, obligate nasal breathing (&lt;4 months), U-shaped epiglottis, C3 larynx, 4 cm trachea (ETT tip ≥1 cm above the carina, tube secured to the maxilla), narrowest point the cricoid ring (R ∝ 1/r⁴); uncuffed (age/4)+4 vs low-pressure cuffed (age/4)+3.5. [[K1 s. 418–419]]</li>
    <li><b>Respiratory reserve.</b> O₂ consumption 6 mL/kg/min (2×), VT 6–8 mL/kg, increase in V̇A via RR; soft horizontal ribs (intercostal recession), low FRC, CC &gt; FRC (V̇/Q̇ mismatch), paucity of type I fibres → rapid desaturation. [[K1 s. 419]]</li>
    <li><b>Cardiovascular.</b> Cardiac index +30–60%, limited Frank–Starling → fixed SV, HR-dependent CO (HR 120/min, SBP 70 mmHg; HR &lt;60/min = CPR); mature parasympathetic / immature sympathetic → in hypoxic bradycardia the first treatment is O₂ + ventilation. [[K1 s. 419–420]]</li>
    <li><b>Fluid, heat and metabolism.</b> BMR 50 kcal/kg/day, risk of hypoglycaemia; TBW 75% (preterm 85%), ECF 40%, blood volume 90 mL/kg; heat loss by radiation and non-shivering thermogenesis in brown fat (O₂ consumption ↑). [[K1 s. 420–421]]</li>
    <li><b>Pharmacokinetics.</b> Marked at &lt;6 months: suxamethonium dose ↑ (large Vd), non-depolarising muscle relaxant dose ≈ unchanged (less ACh), thiopental effect prolonged (less fat), free fraction ↑ (low protein), MAC +50% in the infant, rapid gas induction (small FRC, high CBF and V̇A). [[K1 s. 421]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw the neonate and the adult in a two-column comparison scheme: for respiration, O₂ consumption (6 vs 3) up, FRC down (CC &gt; FRC); for circulation, HR (120 vs 75) and SBP (70 vs 120); for fluids, bars for TBW (75% vs 60%) and ECF (40% vs 20%). [[K1 s. 419–421]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What are the advantages and disadvantages of cuffed and uncuffed ETTs in a child? What causes sinus arrhythmia? At what level does the spinal cord end at different ages? Why is the dose of a non-depolarising muscle relaxant not increased like that of suxamethonium? All the answers are above. [[K1 s. 418–421]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d84-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Neonate &lt;28 days (&lt;44 wk postconceptional); neutral position, obligate nasal breathing (&lt;4 months), C3 larynx, 4 cm trachea and the cricoid ring as the narrowest point; ETT uncuffed (age/4)+4, cuffed (age/4)+3.5. [[K1 s. 418–419]]</li>
    <li>Neonatal O₂ consumption 6 mL/kg/min (2× adult), VT 6–8 mL/kg (V̇A increase via RR), low FRC and CC &gt; FRC → desaturates rapidly, tires quickly because of the paucity of type I fibres. [[K1 s. 419]]</li>
    <li>Cardiac index +30–60%, Frank–Starling limited (fixed SV → HR-dependent CO; HR &lt;60/min = CPR); in hypoxic bradycardia the first treatment is O₂ and ventilation, not atropine. [[K1 s. 419–420]]</li>
    <li>The immature BBB increases sensitivity to opioids/barbiturates; spinal cord L3 (neonate) → L2/3 (1 year) → L1/2 (~8 years); hypotension is uncommon with neuraxial block. [[K1 s. 420]]</li>
    <li>The kidney matures at 2 years; blood volume 90→80→70 mL/kg; vitamin K (F II, VII, IX, X) is given routinely; insufficient glucuronosyltransferase carries a risk of kernicterus. [[K1 s. 420]]</li>
    <li>BMR 50 kcal/kg/day (risk of hypoglycaemia); non-shivering thermogenesis in brown fat increases O₂ consumption; the main heat loss under anaesthesia is radiation; TBW 75% (preterm 85%), ECF 40%. [[K1 s. 420–421]]</li>
    <li>Pharmacokinetic differences are marked at &lt;6 months: suxamethonium dose ↑, non-depolarising muscle relaxant dose ≈ unchanged, thiopental effect prolonged, MAC +50% in the infant, gas induction rapid. [[K1 s. 421]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="84"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/83">← Chapter 83 · Fetal physiology</a>
    <a href="#/dersler/fizyoloji/85">Next: Chapter 85 · Physiology of ageing →</a>
  </nav>
</section>`,
};
