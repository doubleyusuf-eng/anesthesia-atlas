(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra, foot) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
  }

  SAYFALAR['dersler/klinik/19a'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 19 · Lesson 19a',
    baslik: 'Paediatric anatomical and physiological development and pharmacological differences',
    lede: 'Upper airway anatomy in neonates and infants, respiratory–cardiovascular maturation, thermoregulation, renal/glucose balance, and the pharmacokinetics of inhalational agents, intravenous agents and muscle relaxants.',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-solunum">Respiration and upper airway</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-kardiyo">Cardiovascular system</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-termo">Thermoregulation, kidney and glucose</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-farmako">PK/PD, inhalational and IV agents</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-kas">Muscle relaxants and suxamethonium</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-p1">Part I</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-p2">Part II</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-ozet">Summary</a>
</nav>

<section class="wrap blk ders-sec" id="kl19a-solunum">
  <h2>Respiratory system and upper airway anatomy</h2>
  <p class="intro">Paediatric anaesthesia is not merely a matter of scaling down doses and equipment; anaesthetic risk is inversely related to age, and infants in particular carry a markedly higher risk of morbidity and mortality than older children [[K7 s. 1672]].</p>

  <p>Clinically, paediatric patients are classified as neonates (<code>0–1 month</code>), infants (<code>1–12 months</code>), toddlers (<code>12–24 months</code>) and young children (<code>2–12 years</code>), and each group has different anaesthetic requirements [[K7 s. 1672]]. For basic paediatric respiratory–circulatory physiology see <a href="#/dersler/fizyoloji/84">Physiology 84</a>, and for upper airway anatomy see <a href="#/dersler/anatomi/01c">Anatomy 01c</a>. In neonates and infants the intercostal muscles and diaphragm are weaker because of the paucity of type I muscle fibres; the ribs are more compliant and the abdomen is protuberant [[K7 s. 1673]].</p>

  <p>The alveoli reach full maturity at about <code>8 years</code>; in young children the small number and size of alveoli lower lung compliance, whereas the cartilaginous rib cage makes the chest wall excessively compliant and increases airway resistance [[K7 s. 1670, 1673]]. This contrast increases the work of breathing and fatigues the muscles rapidly, leading to inward collapse of the chest wall during inspiration and a fall in residual lung volume during expiration [[K7 s. 1673]]. As a result, the reduced functional residual capacity (FRC) narrows the oxygen reserve during apnoea and, combined with an oxygen consumption reaching <code>6–8 mL/kg/min</code> compared with <code>3–4 mL/kg/min</code> in adults, rapidly drives infants into atelectasis and hypoxaemia; tidal volume and dead space per kilogram, by contrast, remain almost constant throughout development [[K7 s. 1670, 1673]].</p>

  <p>Moreover, unlike in adults, the hypoxic and hypercapnic ventilatory responses of neonates and infants are not yet fully developed; hypoxia and hypercapnia may therefore directly depress breathing instead of stimulating it [[K7 s. 1673]]. Anatomically, the head and tongue of neonates and infants are proportionally larger [[K7 s. 1673]]. Their nasal passages are narrower, the larynx is more anterior and higher (the glottis lies at the <code>C4</code> vertebral level instead of <code>C6</code> as in adults), the epiglottis is longer, the adenoids and tonsils are more prominent, and the trachea and neck are shorter [[K7 s. 1673, 1675]]. These anatomical features make neonates and young infants obligate nasal breathers until about <code>5 months</code> of age [[K7 s. 1670, 1673]]. In children <code>under 5 years</code> the narrowest point of the airway is not the glottis but the <strong>cricoid cartilage</strong> (in adults it is the vocal cords/glottis) [[K7 s. 1673]]. Because the tracheal diameter in children is much smaller, even <code>1 mm</code> of mucosal oedema produces a greater reduction in tracheal cross-sectional area and gas flow than in adults [[K7 s. 1673]]. In addition, the respiratory rate is high in the neonate and falls gradually to adult values by adolescence [[K7 s. 1673]].</p>

  ${sekil('kl19a_havayolu', 'Sagittal anatomical comparison of the infant and adult upper airway', [
    'The infant has a proportionally large head/tongue, narrow nasal passages (obligate nasal breathing until ~5 months) and an anterior larynx at the C4 level.',
    'In the infant the epiglottis is longer, the trachea and neck are shorter, and the adenoids and tonsils are more prominent.',
    'Below 5 years the narrowest point is the subglottic cricoid cartilage (the glottis in adults); 1 mm of oedema dramatically reduces flow.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19a-kardiyo">
  <h2>Cardiovascular system and perioperative risk dynamics</h2>
  <p class="intro">Because the left ventricle of neonates and infants is immature and stiff, stroke volume is relatively fixed; this makes cardiac output directly dependent on heart rate.</p>

  <p>Because the immature, poorly compliant left ventricle limits any increase in stroke volume, even though the baseline heart rate of neonates and infants is higher than in adults, vagal stimulation, an excessive anaesthetic dose or hypoxia rapidly triggers severe bradycardia with an abrupt fall in cardiac output [[K7 s. 1670, 1675]]. Sick infants undergoing emergency or prolonged surgery appear particularly susceptible to episodes of bradycardia that can progress to hypotension, asystole and intraoperative death; the presence of residual fetal circulation and difficulty with venous and arterial cannulation further complicate management [[K7 s. 1675]].</p>

  <p>In neonates and infants the sympathetic nervous system and baroreceptor reflexes are not yet fully mature [[K7 s. 1675–1676]]. The infant's cardiovascular system has a blunted response to exogenous catecholamines; the immature heart is more sensitive to the depressant effects of volatile anaesthetics and to opioid-induced bradycardia [[K7 s. 1676]]. Because the ability to respond to hypovolaemia with compensatory vasoconstriction is also low, intravascular volume loss in neonates and infants often presents as <strong>hypotension without tachycardia</strong> [[K7 s. 1676]]. In addition, among the basic safety principles before anaesthesia in paediatric patients are enquiring about previous viral respiratory tract infections and planning extubation [[K7 s. 1671–1672]].</p>

  <div class="card">
    <p><strong>Key physiological and clinical headings from Table 42–1:</strong></p>
    <ul>
      <li><strong>Respiration and airway:</strong> Low lung compliance, high chest wall compliance, reduced FRC, high metabolic rate (<code>6–8 mL/kg/min</code>), prominent adenoids/tonsils and high airway resistance [[K7 s. 1673–1675]].</li>
      <li><strong>Cardiovascular and neurohumoral:</strong> Heart-rate-dependent cardiac output, reduced baseline blood pressure, poorly compliant left ventricle, possible residual fetal circulation and difficult venous/arterial cannulation [[K7 s. 1674–1675]].</li>
      <li><strong>Clinical warnings (Key Concepts):</strong> A viral infection within <code>2–4 weeks</code> before surgery increases the risk of wheezing, laryngospasm, hypoxaemia and atelectasis; to prevent laryngospasm, the patient should be extubated either when fully awake or under deep anaesthesia (the light plane in between is the most dangerous) [[K7 s. 1671–1672]].</li>
    </ul>
  </div>

  <table class="tablo kl19a-tablo">
    <caption>Average vital signs by age (Table 42–2; the normal range may deviate 25–50% from these values) [[K7 s. 1676]]</caption>
    <thead><tr><th>Age</th><th>Respiratory rate (/min)</th><th>Heart rate (/min)</th><th>Systolic / diastolic BP (mm Hg)</th></tr></thead>
    <tbody>
      <tr><td>Neonate</td><td>40</td><td>140</td><td>65 / 40</td></tr>
      <tr><td>12 months</td><td>30</td><td>120</td><td>95 / 65</td></tr>
      <tr><td>3 years</td><td>25</td><td>100</td><td>100 / 70</td></tr>
      <tr><td>12 years</td><td>20</td><td>80</td><td>110 / 60</td></tr>
    </tbody>
  </table>

  ${sekil('kl19a_solunum_kardiyo', 'Respiratory mechanics, cardiac output and extubation risk in the neonate and infant', [
    'Low FRC + VO₂ of 6–8 mL/kg/min cause rapid hypoxaemia during apnoea; 1 mm of oedema narrows the small trachea [[K7 s. 1670, 1673]].',
    'Because stroke volume is fixed, cardiac output depends on HR; hypovolaemia may cause hypotension without tachycardia [[K7 s. 1675–1676]].',
    'A viral URTI within the preceding 2–4 weeks increases the risk; the patient is extubated either when fully awake or under deep anaesthesia [[K7 s. 1671–1672]].'
  ], 'Schematic sections and animation; vital and metabolic values are taken from K7 Table 42–1/42–2 and the text [[K7 s. 1670–1676]].')}
</section>

<section class="wrap blk ders-sec" id="kl19a-termo">
  <h2>Metabolism, temperature regulation, kidney and glucose</h2>
  <p class="intro">Because of the large body surface area per kilogram, thin skin and limited renal and glycogen reserves, the margin for error in heat and fluid–glucose management is extremely narrow in neonates.</p>

  <p>In paediatric patients the surface area per kilogram is greater than in adults (the body mass index is lower); metabolic parameters such as oxygen consumption, CO2 production, cardiac output and alveolar ventilation correlate more closely with body surface area than with weight [[K7 s. 1676]]. Because of thin skin, low subcutaneous fat and a large surface area, exposure to a cold operating theatre, IV/irrigation fluids at room temperature, unhumidified anaesthetic gases and the impairment of thermoregulation by anaesthetics rapidly lead to hypothermia [[K7 s. 1670–1671, 1676]]. Even mild hypothermia causes delayed emergence from anaesthesia, cardiac arrhythmias, respiratory depression, an <strong>increase in pulmonary vascular resistance</strong> and increased sensitivity to anaesthetics and muscle relaxants [[K7 s. 1671, 1676–1677]]. Neonates produce heat mainly through <strong>brown fat metabolism (non-shivering thermogenesis)</strong> and by shifting hepatic oxidative phosphorylation towards thermogenesis; however, this mechanism is limited in premature and sick neonates with inadequate fat stores, and volatile anaesthetics suppress brown fat thermogenesis [[K7 s. 1677]]. Furthermore, because the risks of malignant hyperthermia and of intraoperative hypothermia/hyperthermia are high in children, body temperature must be monitored closely [[K7 s. 1672]].</p>

  <p>Heat conservation should therefore begin with warming the operating theatre environment, and warmed and humidified gases and warmed IV and irrigation fluids should be used [[K7 s. 1676]]. Renal and metabolic immaturity also directly determines the choice of fluids and drugs: in premature infants, reduced creatinine clearance, impaired sodium retention, glucose excretion and bicarbonate reabsorption make fluid–electrolyte balance fragile; although renal function relative to body size generally approaches normal at <code>6 months</code>, full maturation may extend up to <code>2 years</code> [[K7 s. 1677]]. Because the margin for error is very narrow in young children, all fluids and drugs should be given via a programmable infusion pump or a burette with a microdrip chamber, and drugs should be pushed through low-dead-space lines with minimal flushing to avoid unnecessary fluid load [[K7 s. 1672, 1677]]. In addition, because of an increased tendency to gastro-oesophageal reflux, immature hepatic conjugation and reduced glycogen stores, the risk of hypoglycaemia is high, particularly in premature infants, SGA infants, those receiving TPN and infants of diabetic mothers [[K7 s. 1677]].</p>

  <table class="tablo kl19a-tablo">
    <thead>
      <tr>
        <th>Organ system</th>
        <th>Developmental feature and timeline</th>
        <th>Clinical and anaesthetic consequence</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Renal function</td>
        <td>Relative to body size, it generally approaches normal at <code>6 months</code>; however, full maturation may be delayed until <code>2 years</code> [[K7 s. 1677]]</td>
        <td>In premature infants, reduced creatinine clearance, impaired sodium retention, glucose excretion and bicarbonate reabsorption, and a reduced ability to dilute/concentrate urine are seen [[K7 s. 1677]]</td>
      </tr>
      <tr>
        <td>Fluid administration</td>
        <td>The margin for error is very narrow in young children [[K7 s. 1672, 1677]]</td>
        <td>A programmable infusion pump or a burette with a microdrip chamber should be used; drugs should be given by flushing through low-dead-space lines to avoid unnecessary fluid load [[K7 s. 1672]]</td>
      </tr>
      <tr>
        <td>Gastrointestinal &amp; Liver</td>
        <td>In neonates the likelihood of gastro-oesophageal reflux is increased and hepatic conjugation is immature [[K7 s. 1677]]</td>
        <td>Expect a risk of regurgitation and slow clearance of drugs that are metabolised/conjugated by the liver [[K7 s. 1677, 1686]]</td>
      </tr>
      <tr>
        <td>Glucose homeostasis</td>
        <td>The glycogen stores of neonates are relatively reduced [[K7 s. 1677]]</td>
        <td>The risk of hypoglycaemia is highest in premature infants, small-for-gestational-age (SGA) infants, those receiving total parenteral nutrition and infants of diabetic mothers [[K7 s. 1677]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19a_termo_renal', 'Paediatric heat-conservation equipment, microdrip burette and low-dead-space line', [
    'A large surface area/kg + thin skin cause rapid heat loss; mild hypothermia causes increased PVR, arrhythmia and delayed emergence [[K7 s. 1671, 1676–1677]].',
    'The kidney matures between 6 months and 2 years; because the margin for error is narrow, a microdrip burette/programmable pump and a low-dead-space line are used [[K7 s. 1672, 1677]].'
  ], 'Schematic equipment illustration; the principles of heat and fluid/glucose management are taken from the K7 text [[K7 s. 1670–1677]].')}
</section>

<section class="wrap blk ders-sec" id="kl19a-farmako">
  <h2>Paediatric pharmacokinetics, inhalational and intravenous agents</h2>
  <p class="intro">A high proportion of body water, low muscle and fat mass, low plasma protein binding and a high minute ventilation/FRC ratio markedly alter both the distribution and the duration of action of drugs in children.</p>

  <p>Although paediatric drug doses are in practice usually adjusted per kilogram, non-linear <strong>allometric dosing</strong>, which takes into account the large intravascular/extracellular compartment, immature hepatic biotransformation, high organ blood flow, reduced protein binding and high metabolic rate, is also strongly advocated [[K7 s. 1677, 1683]]. Total body water (<code>70–75%</code>) is proportionally higher in neonates and infants than in adults (<code>50–60%</code>); with age, water decreases while muscle and fat increase [[K7 s. 1683]]. For this reason the volume of distribution of many water-soluble drugs (for example muscle relaxants) is large, and the initial dose per kilogram is generally higher [[K7 s. 1683]]. Conversely, low fat and muscle mass delays redistribution and prolongs the clinical duration of lipid-soluble agents such as propofol and fentanyl [[K7 s. 1683]]. In neonates, low GFR, low hepatic blood flow (further reduced by raised intra-abdominal pressure and abdominal surgery), impaired tubular/biliary excretion and immature enzymes also slow drug clearance; because the plasma protein binding of local anaesthetics (especially <strong>bupivacaine</strong>) and antibiotics is also reduced, the increase in free drug raises the risk of systemic toxicity [[K7 s. 1683]].</p>

  <p>For <strong>inhalational anaesthetics</strong>, compared with older children and adults, neonates, infants and young children have a relatively high alveolar ventilation and a low FRC; this high minute ventilation/FRC ratio contributes to a rapid rise in alveolar anaesthetic concentration relative to inspired concentration (<code>FA/FI</code>) and, together with the high blood flow to the brain, speeds inhalational induction [[K7 s. 1671, 1684]]. Moreover, because the blood/gas partition coefficients of volatile agents are lower in neonates than in adults, induction times are shortened further, but the risk of inadvertent overdose increases [[K7 s. 1684]]. <strong>The MAC of halogenated agents is higher in infants than in neonates and adults; in contrast, no increase in MAC between neonates and infants can be demonstrated for sevoflurane</strong>, and nitrous oxide appears to reduce the MAC of sevoflurane or desflurane in children less than it does for other agents [[K7 s. 1671, 1684]].</p>

  <table class="tablo kl19a-tablo">
    <caption>Approximate paediatric MAC values, % atm (Table 42–4) [[K7 s. 1684]]</caption>
    <thead><tr><th>Agent</th><th>Neonate</th><th>Infant</th><th>Young child</th><th>Adult</th></tr></thead>
    <tbody>
      <tr><td>Halothane</td><td>0.90</td><td>1.1–1.2</td><td>0.9</td><td>0.75</td></tr>
      <tr><td>Sevoflurane</td><td>3.2</td><td>3.2</td><td>2.5</td><td>2</td></tr>
      <tr><td>Isoflurane</td><td>1.6</td><td>1.8–1.9</td><td>1.3–1.6</td><td>1.2</td></tr>
      <tr><td>Desflurane</td><td>8–9</td><td>9–10</td><td>7–8</td><td>6</td></tr>
    </tbody>
  </table>

  <p>The blood pressure of neonates and infants is very sensitive to volatiles because of the lack of compensatory vasoconstriction/tachycardia responses and the high sensitivity of the immature myocardium to depressants [[K7 s. 1684]]. Halothane, which is rarely used today, limits the maximum dose of adrenaline (epinephrine) in local anaesthetics because it sensitises the heart to catecholamines; cardiovascular depression, bradycardia and arrhythmias are more frequent with halothane than with sevoflurane; halothane-related hepatic dysfunction is much rarer in prepubertal children than in adults [[K7 s. 1684–1685]]. Volatiles depress ventilation more in infants than in older children [[K7 s. 1685]]. Sevoflurane, in contrast, has a higher therapeutic index than halothane, causes less cardiac depression and fewer arrhythmias, is less likely to cause airway irritation/breath-holding/laryngospasm during induction, depresses ventilation the least, and fluoride nephrotoxicity has not been reported in children; it is therefore the preferred agent for paediatric inhalational induction [[K7 s. 1671, 1685]]. Emergence is rapid after sevoflurane and desflurane, but both are associated with <strong>emergence agitation or delirium</strong>, especially in young children; for this reason some clinicians switch to isoflurane for maintenance after sevoflurane induction [[K7 s. 1685]].</p>

  <p>In infants and young children, because of the large volume of distribution, the propofol requirement per kilogram is higher than in adults; on the other hand, prolonged propofol sedation in critically ill children in intensive care is not recommended because of propofol infusion syndrome, which is associated with mortality [[K7 s. 1685]]. In neonates, who are sensitive to barbiturates, thiopental clearance and protein binding are low, so the preferred induction dose is lower than in infants (<code>3–4 mg/kg</code> vs <code>5–6 mg/kg</code>) [[K7 s. 1685–1686]]. Opioids are more potent in the neonate; because hepatic conjugation and renal metabolite clearance are reduced, morphine (especially with repeated doses) must be used with caution; in older children high hepatic blood flow accelerates biotransformation, whereas remifentanil, despite its high clearance, has an elimination half-life similar to that in adults [[K7 s. 1686]]. In children without IV access, intranasal dexmedetomidine <code>1–2 mcg/kg</code> is a practical sedation option [[K7 s. 1686]].</p>

  <table class="tablo kl19a-tablo">
    <thead>
      <tr>
        <th>Intravenous agent</th>
        <th>Paediatric pharmacokinetic difference</th>
        <th>Dose and critical safety warning</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Propofol</td>
        <td>Large volume of distribution, short elimination half-life and high plasma clearance in infants and young children [[K7 s. 1685]]</td>
        <td>Higher induction doses and maintenance infusion rates (up to <code>250 mcg/kg/min</code>) are required; recovery from a single bolus is no different from that in adults and may be faster after an infusion. Prolonged sedation in critically ill children in the ICU is not recommended because of <strong>propofol infusion syndrome</strong> (rhabdomyolysis, metabolic acidosis, haemodynamic instability, hepatomegaly, multiple organ failure; mortality); in adults it has been reported especially at doses <code>&gt;5 mg/kg/h</code> [[K7 s. 1685]]</td>
      </tr>
      <tr>
        <td>Thiopental</td>
        <td>Shorter half-life and higher clearance in older children; in neonates, however, protein binding is low, half-life is long and clearance is low [[K7 s. 1685–1686]]</td>
        <td>The induction dose is <code>5–6 mg/kg</code> in infants, whereas it is <code>3–4 mg/kg</code> in neonates, who are sensitive to barbiturates [[K7 s. 1686]]</td>
      </tr>
      <tr>
        <td>Opioids (Morphine, Remifentanil)</td>
        <td>Opioids are more potent in the neonate; CYP450 matures at the end of the neonatal period, and morphine conjugation and renal metabolite clearance are low in the neonate [[K7 s. 1686]]</td>
        <td>In the neonate morphine should be used with caution, especially with repeated doses; remifentanil clearance is increased in neonates and infants, but its elimination half-life is similar to that in adults [[K7 s. 1686]]</td>
      </tr>
      <tr>
        <td>Ketamine, Midazolam, Dexmedetomidine, Etomidate</td>
        <td>Ketamine may require a slightly higher dose in neonates/infants with minimal difference, and its pharmacokinetics are not markedly different from those in adults; although midazolam has the fastest clearance among the benzodiazepines, its clearance is markedly low in the neonate; etomidate has not been adequately studied below 10 years of age (its profile in older children is similar to that in adults) [[K7 s. 1686]]</td>
        <td>For sedation in children without IV access, dexmedetomidine can be given intranasally at <code>1–2 mcg/kg</code> [[K7 s. 1686]]</td>
      </tr>
    </tbody>
  </table>

  <p class="atlas-not"><strong>Atlas note:</strong> In Table 42–3 the book gives the therapeutic level of aminophylline as <code>10–20 mg/mL</code>; the correct value is <code>10–20 mcg/mL</code> [[K7 s. 1678]].</p>

  ${sekil('kl19a_inh_iv', 'Approximate paediatric MAC values by age (Table 42–4) and PK differences', [
    'Sevoflurane is the only agent that shows no increase in MAC between neonate and infant, and it is chosen for induction [[K7 s. 1671, 1684–1685]].',
    'Total body water of 70–75% increases Vd. Reduced protein binding increases the free fraction of bupivacaine and the risk of toxicity. Prolonged propofol use in intensive care carries a risk of PRIS [[K7 s. 1683, 1685]].'
  ], 'MAC values are plotted from the midpoints in K7 Table 42–4; the ranges are given in the reading box [[K7 s. 1684]].')}
</section>

<section class="wrap blk ders-sec" id="kl19a-kas">
  <h2>Muscle relaxants and paediatric suxamethonium safety</h2>
  <p class="intro">The short circulation time speeds the onset of all muscle relaxants; however, because of the risk of life-threatening arrhythmia and hyperkalaemia in children, suxamethonium is avoided for routine intubation.</p>

  <p>In North America, muscle relaxants are used less often for paediatric induction than in adults; in most children an LMA or ETT is placed after inhalational induction and IV cannulation, using combinations of propofol, opioid or lidocaine [[K7 s. 1686]]. Because of the short circulation time in children, the onset of all muscle relaxants is up to <code>50%</code> faster than in adults [[K7 s. 1686]].</p>

  <p>The response of neonates to non-depolarising muscle relaxants is variable: although it has been suggested that the immature neuromuscular junction increases sensitivity in premature neonates (unproven), this is offset by a disproportionately large extracellular compartment that lowers the concentration (proven) [[K7 s. 1687]]. Infants generally require lower non-depolarising doses than older children (cisatracurium may be an exception), whereas older children may require higher doses on a weight basis than adults for agents such as atracurium [[K7 s. 1687]]. In the neonate, whose liver function is immature, the action of <code>rocuronium</code>, <code>vecuronium</code> and <code>pancuronium</code>, which are cleared mainly by hepatic metabolism, is prolonged, whereas <code>atracurium</code> and <code>cisatracurium</code>, which are broken down independently of the liver, reliably show a short-to-intermediate duration of action even in young infants undergoing short procedures [[K7 s. 1687–1688]]. Children with scoliosis due to muscular dystrophy are prone to cardiac arrhythmias and to the undesirable effects of suxamethonium (hyperkalaemia, myoglobinuria, sustained muscle contracture) [[K7 s. 1672]].</p>

  <table class="tablo kl19a-tablo">
    <caption>Approximate ED95 (the dose that suppresses evoked twitch by 95%), under N2O/O2 anaesthesia, mg/kg (Table 42–5) [[K7 s. 1686–1687]]</caption>
    <thead><tr><th>Agent</th><th>Infant</th><th>Child</th></tr></thead>
    <tbody>
      <tr><td>Suxamethonium</td><td>0.7</td><td>0.4</td></tr>
      <tr><td>Atracurium</td><td>0.25</td><td>0.35</td></tr>
      <tr><td>Cisatracurium</td><td>0.05</td><td>0.06</td></tr>
      <tr><td>Rocuronium</td><td>0.25</td><td>0.4</td></tr>
      <tr><td>Vecuronium</td><td>0.05</td><td>0.08</td></tr>
      <tr><td>Pancuronium</td><td>0.07</td><td>0.09</td></tr>
    </tbody>
  </table>

  <div class="card">
    <p><strong>Suxamethonium safety rules, rocuronium and reversal of neuromuscular block:</strong></p>
    <ul>
      <li><strong>Suxamethonium doses:</strong> In children and adults IV <code>1–1.5 mg/kg</code> gives the fastest onset, whereas infants are given <code>2–3 mg/kg IV</code> because of the larger volume of distribution per kilogram (the difference disappears when calculated on the basis of body surface area) [[K7 s. 1686]]. When there is no IV access, in emergencies such as a full stomach, <code>4–6 mg/kg IM suxamethonium</code> (+ <code>0.02 mg/kg IM atropine</code>) or a <code>2 mg/kg intralingual</code> dose in the midline can be used [[K7 s. 1688]].</li>
      <li><strong>Serious complications and the ban on routine use:</strong> Children are much more prone than adults to suxamethonium-induced cardiac arrhythmias, <strong>hyperkalaemia</strong>, rhabdomyolysis, myoglobinaemia, masseter spasm and malignant hyperthermia (especially those with scoliosis due to muscular dystrophy!) [[K7 s. 1671–1672, 1687]]. If cardiac arrest develops after suxamethonium in a child, treatment of hyperkalaemia must be started immediately and, if necessary, prolonged resuscitation including cardiopulmonary bypass must be carried out [[K7 s. 1671, 1688]]. Because profound bradycardia and sinus node arrest may occur with the first dose without prior atropine, <strong>at least 0.1 mg of atropine</strong> is given before suxamethonium in children [[K7 s. 1671, 1688]]. For these reasons suxamethonium is avoided for routine elective intubation in children and adolescents; the generally accepted IV indications are "full-stomach" rapid-sequence induction and <strong>laryngospasm</strong> that does not respond to positive-pressure ventilation [[K7 s. 1688]].</li>
      <li><strong>Rocuronium and reversal:</strong> Because rocuronium has the fastest onset among non-depolarising agents, <code>0.6 mg/kg rocuronium</code> is preferred for routine paediatric intubation with an IV muscle relaxant; for rapid-sequence induction, <code>0.9–1.2 mg/kg</code> is used if the long duration of action (up to <code>90 min</code>) is not a problem, and as the only non-depolarising agent studied intramuscularly, <code>1.0–1.5 mg/kg IM</code> (onset <code>3–4 min</code>) can be given [[K7 s. 1688]]. Neuromuscular block must always be monitored with a peripheral nerve stimulator; whereas neostigmine (<code>0.03–0.07 mg/kg</code>) or edrophonium (<code>0.5–1 mg/kg</code>) combined in either case with glycopyrronium bromide (<code>0.01 mg/kg</code>) or atropine (<code>0.01–0.02 mg/kg</code>) used to be given, today the specific antagonist <strong>sugammadex</strong> is the preferred agent for rocuronium and vecuronium [[K7 s. 1688]].</li>
    </ul>
  </div>

  <p class="atlas-not"><strong>Atlas note:</strong> The book (p. 1672) states that patients with scoliosis due to muscular dystrophy are prone to "malignant hypertension"; this is a printing error, and the correct term is malignant hyperthermia [[K7 s. 1672]].</p>

  ${sekil('kl19a_kasgevsetici', 'Choice of paediatric muscle relaxant and suxamethonium safety algorithm', [
    'Because of the short circulation time, onset is up to 50% faster; suxamethonium is avoided for routine elective intubation in children [[K7 s. 1686–1688]].',
    'For emergency RSI in a patient with a full stomach or for refractory laryngospasm, ≥0.1 mg of atropine is given before suxamethonium; for routine intubation rocuronium is chosen (atracurium/cisatracurium in the neonate) [[K7 s. 1687–1688]].'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-item T/F questions based on the paediatric anatomy–physiology, inhalational/IV agent and muscle relaxant differences in K7 Chapter 42.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19a-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19a-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl19a-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <p><strong>Scenario.</strong> A 4-week-old neonate weighing 3.2 kg is taken to theatre for emergency inguinal hernia repair. The operating theatre temperature is measured as 20°C and the patient has no IV access beforehand. Inhalational induction is planned.</p>
    <p><strong>Question.</strong> Explain the main physiological vulnerabilities of this neonate in terms of respiration, airway, cardiovascular system and thermoregulation, and describe how you would provide inhalational anaesthesia, conserve heat and choose a muscle relaxant if one is needed.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Airway and respiratory vulnerability:</strong> The neonate has a large head/tongue, an anterior larynx at the C4 level, a long epiglottis and the cricoid cartilage as the narrowest part; it is an obligate nasal breather until ~5 months [[K7 s. 1673]]. Because of the weak diaphragm/intercostals and a compliant rib cage, FRC is low; because of the high O2 consumption of 6–8 mL/kg/min and the depression of breathing by hypoxia, hypoxaemia develops rapidly during apnoea [[K7 s. 1673]].</li>
    <li><strong>Cardiovascular management:</strong> Because the stiff left ventricle fixes stroke volume, cardiac output depends directly on heart rate; because of immature baroreceptors and poor compensatory vasoconstriction, hypovolaemia presents as hypotension without tachycardia, and bradycardia–asystole may develop rapidly with vagal stimulation or hypoxia [[K7 s. 1675–1676]].</li>
    <li><strong>Heat and metabolic protection:</strong> A 20°C environment, room-temperature fluids and dry gases rapidly cause hypothermia; brown fat thermogenesis is limited in the neonate and is suppressed by volatiles; even mild hypothermia causes increased PVR, arrhythmias, respiratory depression and delayed emergence [[K7 s. 1671, 1676–1677]]. Temperature should be monitored, the environment/gases/fluids should be warmed, and, because glycogen stores are limited, blood glucose should be monitored for hypoglycaemia [[K7 s. 1672, 1677]].</li>
    <li><strong>Inhalational and pharmacological choice:</strong> Because of the high minute ventilation/FRC and low blood/gas coefficient, FA/FI rises rapidly and creates a risk of overdose; sevoflurane is preferred because it shows no increase in MAC between neonate and infant and causes minimal airway/cardiac depression [[K7 s. 1671, 1684–1685]]. The Vd of water-soluble drugs is large (70–75% total water); because hepatic clearance is immature, atracurium or cisatracurium, which are liver-independent, may be preferred for a short procedure, and suxamethonium is avoided for routine intubation (if it is to be given, ≥0.1 mg atropine beforehand is mandatory) [[K7 s. 1683, 1687–1688]].</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> In the exam, state clearly the 5 key anatomical differences between the infant and adult airway (large head/tongue, obligate nasal breathing, anterior larynx at C4, long epiglottis, cricoid narrowing) and the MAC exception of sevoflurane.</div>
  <div class="note plain"><b>Follow-up questions.</b> The examiner may ask what the first treatment is in a child who develops cardiac arrest after suxamethonium (treatment of hyperkalaemia + prolonged CPR/CPB) or the features of propofol infusion syndrome in the ICU.</div>
</section>

<section class="wrap blk ders-sec" id="kl19a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Neonates are obligate nasal breathers until <code>~5 months</code>, the narrowest point at <code>&lt;5 years</code> is the <strong>cricoid cartilage</strong>, and because of low FRC + a VO2 of <code>6–8 mL/kg/min</code> they desaturate rapidly during apnoea; hypoxia/hypercapnia may depress breathing [[K7 s. 1670, 1673]].</li>
    <li>Because stroke volume is fixed in the immature left ventricle, cardiac output is <strong>heart-rate-dependent</strong>; bradycardia rapidly progresses to asystole, and hypovolaemia may present as hypotension without tachycardia [[K7 s. 1675–1676]].</li>
    <li>A large surface area facilitates hypothermia (↑ PVR, arrhythmia, delayed emergence); brown fat thermogenesis is suppressed by volatiles, the kidney matures between <code>6 months and 2 years</code>, and drugs are given through low-dead-space lines [[K7 s. 1671–1672, 1677]].</li>
    <li>A high total water content (<code>70–75%</code>) enlarges the Vd of water-soluble drugs; sevoflurane is the only agent that shows no increase in MAC between neonate and infant and is chosen for inhalational induction; prolonged propofol sedation in the ICU is not recommended because of the risk of PRIS [[K7 s. 1683–1685]].</li>
    <li>Suxamethonium is not used for routine intubation in children (hyperkalaemia, rhabdomyolysis, sinus arrest → ≥0.1 mg atropine; IV indications: full-stomach RSI, laryngospasm unresponsive to PPV); the infant dose is <code>2–3 mg/kg</code>, rocuronium is <code>0.6–1.2 mg/kg</code>, and sugammadex is the preferred agent for reversal [[K7 s. 1686–1688]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="19a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/18e">← Previous: Fetal and neonatal resuscitation and non-obstetric surgery in the pregnant patient</a>
    <a href="#/dersler/klinik/19b">Next: Paediatric risk, preoperative preparation, induction and airway →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl19a-1'] = soru(
    1,
    'Which of the following statements about respiration, the upper airway and cardiovascular development in neonates and infants are true?',
    'K7 Chapter 42 · Paediatric anaesthesia',
    [
      {
        t: 'In children under 5 years of age the narrowest point of the airway is the subglottic cricoid cartilage, not the glottic opening (vocal cords).',
        d: true,
        n: 'True. Below 5 years the narrowest part of the airway is the cricoid cartilage; in adults it is the vocal cords/glottis [[K7 s. 1673]].'
      },
      {
        t: 'In neonates and infants, hypoxia and hypercapnia, as in adults, strongly increase minute ventilation and so preserve breathing.',
        d: false,
        n: 'False. The hypoxic and hypercapnic ventilatory responses of neonates and infants are not fully developed; unlike in adults, hypoxia and hypercapnia may depress breathing [[K7 s. 1673]].'
      },
      {
        t: 'In neonates, because of the immature and poorly compliant left ventricle, stroke volume is relatively fixed and cardiac output depends largely on heart rate.',
        d: true,
        n: 'True. Vagal stimulation, hypoxia or an excessive anaesthetic dose therefore rapidly lead to bradycardia and a severe fall in cardiac output [[K7 s. 1670, 1675]].'
      },
      {
        t: 'In neonates and infants the glottis lies at the C6 vertebral level, as in adults.',
        d: false,
        n: 'False. In the infant the larynx is more anterior and higher: the glottis is at the C4 level, in the adult at C6 [[K7 s. 1673]].'
      },
      {
        t: 'Mild hypothermia markedly lowers pulmonary vascular resistance in neonates and speeds emergence from anaesthesia.',
        d: false,
        n: 'False. Even mild hypothermia increases pulmonary vascular resistance, delays emergence from anaesthesia, and leads to arrhythmias and increased drug sensitivity [[K7 s. 1671, 1676–1677]].'
      }
    ]
  );

  VERI.sorular['kl19a-2'] = soru(
    2,
    'Which of the following are true regarding pharmacokinetic differences, inhalational agents and intravenous anaesthetics in paediatric patients?',
    'K7 Chapter 42 · Paediatric anaesthesia',
    [
      {
        t: 'Because total body water (70–75%) is higher in neonates than in adults, the volume of distribution (Vd) of water-soluble drugs is small.',
        d: false,
        n: 'False. Because of the high total body water, the volume of distribution of many water-soluble drugs (for example muscle relaxants) is proportionally LARGER in neonates and infants [[K7 s. 1683]].'
      },
      {
        t: 'Unlike other halogenated agents, sevoflurane has shown no increase in MAC from neonates to infants.',
        d: true,
        n: 'True. With the other halogenated agents the MAC is higher in infants than in neonates, whereas this increase is not seen with sevoflurane; because of its high therapeutic index it is preferred for induction [[K7 s. 1671, 1684–1685]].'
      },
      {
        t: 'In neonates, because the plasma protein binding of local anaesthetics (especially bupivacaine) is reduced, the increase in free drug may raise the risk of systemic toxicity.',
        d: true,
        n: 'True. Reduced protein binding increases the free bupivacaine fraction and so raises the risk of toxicity [[K7 s. 1683]].'
      },
      {
        t: 'The induction dose of thiopental is 5–6 mg/kg in infants, whereas it is 3–4 mg/kg in neonates, who have high sensitivity to barbiturates and impaired clearance.',
        d: true,
        n: 'True. Whereas older children require higher thiopental doses than adults, the dose is lower in neonates because protein binding is low and the half-life is long [[K7 s. 1685–1686]].'
      },
      {
        t: 'Because it is rapidly metabolised, propofol is the first choice for prolonged sedation in critically ill children in the intensive care unit, at doses above 5 mg/kg/h.',
        d: false,
        n: 'False. Prolonged propofol sedation in critically ill children in intensive care is not recommended because of propofol infusion syndrome (rhabdomyolysis, acidosis, multiple organ failure), which is associated with mortality; doses >5 mg/kg/h are emphasised in adult cases [[K7 s. 1685]].'
      }
    ]
  );

  VERI.sorular['kl19a-3'] = soru(
    3,
    'Which of the following statements about the use of neuromuscular blockers and suxamethonium safety in children are true?',
    'K7 Chapter 42 · Paediatric anaesthesia',
    [
      {
        t: 'If cardiac arrest develops in a child immediately after suxamethonium administration, standard adrenaline alone is sufficient; treatment of hyperkalaemia should be deferred until the laboratory result is available.',
        d: false,
        n: 'False. In a child who develops cardiac arrest after suxamethonium, treatment of hyperkalaemia must be started immediately and, if necessary, prolonged resuscitation including CPB must be carried out [[K7 s. 1671, 1688]].'
      },
      {
        t: 'Because the circulation time in children is shorter than in adults, the onset of all muscle relaxants is up to 50% faster.',
        d: true,
        n: 'True. The short circulation time reduces the onset delay of all muscle relaxants by up to 50% [[K7 s. 1686]].'
      },
      {
        t: 'In children, suxamethonium is the first choice for routine elective intubation, and there is no need whatsoever to give atropine beforehand.',
        d: false,
        n: 'False. Because of the risk of hyperkalaemia, arrhythmia, rhabdomyolysis and MH, suxamethonium is avoided for routine elective intubation; if it is to be given, ≥0.1 mg atropine is given beforehand to prevent sinus arrest [[K7 s. 1671, 1687–1688]].'
      },
      {
        t: 'Because of the large volume of distribution per kilogram in infants, the intravenous suxamethonium dose is 2–3 mg/kg (1–1.5 mg/kg in older children).',
        d: true,
        n: 'True. When the dose is calculated on the basis of body surface area, however, this difference between infants and older children disappears [[K7 s. 1686]].'
      },
      {
        t: 'Because liver function is immature in neonates, atracurium or cisatracurium provides a more predictable duration of action in short procedures than rocuronium and vecuronium, which depend on hepatic metabolism.',
        d: true,
        n: 'True. Atracurium and cisatracurium are independent of hepatic biotransformation and reliably maintain a short-to-intermediate duration in young infants [[K7 s. 1687–1688]].'
      }
    ]
  );
})();
