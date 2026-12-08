VERI.sorular = VERI.sorular || {};
VERI.sorular['far09c-1'] = {
  no: 1, kok: 'Ketamine: formulation, administration and effects', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 116–117]]',
  onermeler: [
    { t: 'R(−) ketamine is more potent than S(+) ketamine.', d: false, n: 'The S(+) enantiomer is two to three times as potent as the R(−) form. [[K3 s. 116]]' },
    { t: 'The intramuscular induction dose of ketamine is 5–10 mg/kg.', d: true, n: 'For induction, 5–10 mg/kg intramuscularly or 1–2 mg/kg intravenously can be given. [[K3 s. 116]]' },
    { t: 'The central effects of ketamine become apparent one arm–brain circulation time after the intravenous dose.', d: false, n: 'This time is too short for ketamine; the central effects become apparent after 90 seconds. [[K3 s. 117]]' },
    { t: 'S(+) ketamine reduces the frequency of emergence phenomena.', d: false, n: 'With the S(+) form the severity of emergence phenomena is reduced, but the frequency is similar. [[K3 s. 117]]' },
    { t: 'Under ketamine, increased tone of the jaw muscles can obstruct the airway.', d: true, n: 'Although the airway often remains patent, increased jaw muscle tone can precipitate obstruction. [[K3 s. 117]]' },
  ],
};
VERI.sorular['far09c-2'] = {
  no: 2, kok: 'Effects of etomidate on the circulation, adrenal cortex and other systems', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 118–119]]',
  onermeler: [
    { t: 'Myocardial oxygen delivery is largely preserved during induction with etomidate.', d: true, n: 'Oxygen delivery, contractility and blood pressure change very little. [[K3 s. 118]]' },
    { t: 'Etomidate inhibits 11β-hydroxylase.', d: true, n: 'Inhibition of 11β-hydroxylase and 17α-hydroxylase suppresses adrenal steroid synthesis. [[K3 s. 118]]' },
    { t: 'Etomidate increases aldosterone synthesis.', d: false, n: 'Etomidate decreases the synthesis of both aldosterone and cortisol. [[K3 s. 118]]' },
    { t: 'A single dose of etomidate can affect adrenocortical function.', d: true, n: 'The effect of a single dose probably has little clinical importance in an otherwise healthy patient. [[K3 s. 118–119]]' },
    { t: 'Etomidate can precipitate a porphyric crisis.', d: true, n: 'A porphyric crisis is a possible adverse effect of etomidate. [[K3 s. 119]]' },
  ],
};
VERI.sorular['far09c-3'] = {
  no: 3, kok: 'Distribution and elimination of ketamine and etomidate', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 118–119]]',
  onermeler: [
    { t: 'Norketamine is an inactive metabolite.', d: false, n: 'Norketamine is active and its potency is 30% of that of ketamine. [[K3 s. 118]]' },
    { t: 'The initial fall in the plasma concentration of ketamine is due to distribution.', d: true, n: 'Ketamine is first distributed through lipid membranes; the slow decline is determined by hepatic metabolism. [[K3 s. 118]]' },
    { t: 'The effect of etomidate is terminated by rapid distribution to the tissues.', d: true, n: 'Distribution terminates the effect, whereas elimination occurs through hepatic metabolism and renal excretion. [[K3 s. 119]]' },
    { t: 'About 75% of ketamine is protein-bound.', d: false, n: 'About 25% of ketamine is bound to protein. [[K3 s. 118]]' },
    { t: 'Etomidate can inhibit plasma cholinesterase.', d: true, n: 'Plasma cholinesterase, which probably takes part in the hydrolysis of etomidate, can also be inhibited by etomidate. [[K3 s. 119]]' },
  ],
};

const A09C_NAV = [['ketamin','Ketamine'], ['etomidat','Etomidate'], ['kinetik','Kinetics'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']];
SAYFALAR['dersler/farmakoloji/09c'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 2 · Chapter 9 · Lesson 09c', baslik: 'Ketamine and etomidate',
  lede: 'With ketamine induction heart rate and blood pressure rise, whereas with etomidate the circulation is largely preserved. [[K3 s. 117–118]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A09C_NAV.map(([id,ad], i) => `<button type="button" data-scroll="a09c-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a09c-ketamin">
  <h2>Ketamine</h2>
  <p class="intro">The direct effect of ketamine on the heart and the circulatory response observed in the patient go in opposite directions. [[K3 s. 117]]</p>
  <div class="viz"><div class="viz-head"><h3>How does ketamine increase heart rate and cardiac output?</h3></div><div data-viz="a09c_kalp"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 117]]</p></div>
  <p>This indirect stimulation also increases myocardial oxygen requirement, but ketamine does not appear to precipitate arrhythmias. [[K3 s. 117]]</p>
  <div class="cols">
    <div class="card"><h3>Formulation and isomers</h3><ul>
      <li>It is a phencyclidine derivative. [[K3 s. 116]] It forms an acidic solution in water (pH 3.5–5.5). [[K3 s. 116]] Concentrations are 10, 50 and 100 mg/mL. [[K3 s. 116]]</li>
      <li>It is supplied as a racemic mixture or as pure S(+). [[K3 s. 116]] S(+) is two to three times as potent as the R(−) form. [[K3 s. 116]]</li>
      <li>In vitro, S(+) causes less direct cardiac depression than R(−). [[K3 s. 117]] Racemic ketamine blocks ATP-sensitive potassium channels, which play a key role in ischaemic preconditioning. [[K3 s. 117]] Because S(+) does not block these channels, it is considered advantageous in ischaemic heart disease. [[K3 s. 117]]</li>
    </ul></div>
    <div class="card"><h3>Route of administration and purpose</h3><ul>
      <li><b>Induction.</b> Intravenous (IV) 1–2 mg/kg or intramuscular 5–10 mg/kg. [[K3 s. 116]]</li>
      <li><b>Positioning.</b> In a patient with a fracture, IV 0.2–0.5 mg/kg can be used before regional anaesthesia. [[K3 s. 116]]</li>
      <li><b>Other routes.</b> Oral and rectal routes have been used for sedation, and intrathecal and epidural administration for analgesia. [[K3 s. 116]]</li>
      <li><b>Treatment-resistant depression.</b> The S(+) nasal spray has received FDA approval for this indication. [[K3 s. 118]]</li>
    </ul></div>
  </div>
  <h3>Anaesthesia and recovery</h3>
  <ul class="ozet">
    <li><b>Dissociation.</b> The EEG shows dissociation between thalamocortical and limbic activity, and the α rhythm is replaced by θ and δ waves. [[K3 s. 117]] Profound analgesia is accompanied by amnesia. [[K3 s. 117]] The central effects become apparent 90 seconds after an IV dose, longer than one arm–brain circulation time. [[K3 s. 117]]</li>
    <li><b>Brain and muscle.</b> Cerebral blood flow, oxygen consumption and intracranial pressure increase. [[K3 s. 117]] Muscle tone increases and jerking movements of the limbs may be seen. [[K3 s. 117–118]]</li>
    <li><b>Emergence.</b> Vivid, unpleasant dreams, hallucinations or delirium may develop. [[K3 s. 117]] Concurrent benzodiazepines or opioids can reduce them. [[K3 s. 117]] With S(+) the frequency is similar, but the symptoms are milder. [[K3 s. 117]] These phenomena are less frequent in the young, in the elderly and in those who are left undisturbed during recovery. [[K3 s. 117]]</li>
    <li><b>Airway.</b> The respiratory rate may increase, and laryngeal reflexes may be relatively preserved. [[K3 s. 117]] The airway often remains patent, but increased jaw muscle tone can lead to obstruction. [[K3 s. 117]] Bronchodilatation may be useful in asthma. [[K3 s. 117]]</li>
    <li><b>Analgesia.</b> Side effects have limited its use in the past. [[K3 s. 116]] Its use at low doses with other analgesics has become widespread and may be particularly useful when there is a chronic pain component. [[K3 s. 116–117]] Infusion doses low enough to avoid side effects can preserve analgesia and reduce morphine consumption. [[K3 s. 118]]</li>
    <li><b>Gastrointestinal system.</b> Nausea and vomiting are more frequent than with propofol and thiopental. [[K3 s. 118]] Increased salivation requires anticholinergic premedication. [[K3 s. 118]]</li>
    <li><b>Bladder.</b> High-dose use without a prescription has been associated with severe interstitial cystitis that may require cystectomy. [[K3 s. 118]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a09c-etomidat">
  <h2>Etomidate</h2>
  <p class="intro">Etomidate preserves circulatory stability in patients in poor general condition, but these patients are probably also the most vulnerable to harm from suppression of steroid synthesis. [[K3 s. 118–119]]</p>
  <div class="viz"><div class="viz-head"><h3>How does etomidate affect steroid synthesis in the adrenal cortex?</h3></div><div data-viz="a09c_adrenal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 118–119]]</p></div>
  <p>The book regards induction with etomidate in an elective patient as unlikely. [[K3 s. 119]]</p>
  <ul class="ozet">
    <li><b>Presentation.</b> Etomidate is an imidazole-derived ester. [[K3 s. 118]] The pH of the 0.2% solution is 4.1. [[K3 s. 118]] Propylene glycol 35% by volume increases stability and reduces irritation on injection. [[K3 s. 118]] A lipid formulation is also available. [[K3 s. 118]]</li>
    <li><b>Induction.</b> The dose for general anaesthesia is 0.3 mg/kg. [[K3 s. 118]] Side effects limit its use. [[K3 s. 118]] In the period described in the book it was rarely used in the United Kingdom, and had been withdrawn from use in North America and Australia. [[K3 s. 118]]</li>
    <li><b>Circulation.</b> Among the common IV anaesthetics, it is the agent that affects the circulation least. [[K3 s. 118]] Peripheral vascular resistance may fall slightly, less than with other induction agents. [[K3 s. 118]] Myocardial oxygen delivery, contractility and blood pressure are largely preserved. [[K3 s. 118]]</li>
    <li><b>Undesirable effects.</b> Hypersensitivity is less common, and histamine release is rare. [[K3 s. 118]] Pain on injection, excitatory movements and nausea and vomiting can occur in up to 25% of patients. [[K3 s. 119]] It can also precipitate a porphyric crisis. [[K3 s. 119]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book states that etomidate has been withdrawn from use in North America; in fact, etomidate continues to be widely used in the USA, particularly for rapid sequence induction in emergencies.</div>
  <h3>Compare the induction agents</h3>
  <div class="tbl-wrap a09c-tablo"><table class="tbl"><caption>Typical directions of change in Table 9.3. A double arrow indicates a more marked change and → indicates little or no change. [[K3 s. 117]]</caption>
  <thead><tr><th scope="col">Feature</th><th scope="col">Ketamine</th><th scope="col">Etomidate</th><th scope="col">Thiopental</th><th scope="col">Propofol</th></tr></thead><tbody>
  <tr><th scope="row">Blood pressure and cardiac output</th><td data-ilac="Ketamin">↑</td><td data-ilac="Etomidat">→</td><td data-ilac="Tiyopental">↓</td><td data-ilac="Propofol">↓↓</td></tr>
  <tr><th scope="row">Heart rate</th><td data-ilac="Ketamin">↑</td><td data-ilac="Etomidat">→</td><td data-ilac="Tiyopental">↑</td><td data-ilac="Propofol">↓ or →</td></tr>
  <tr><th scope="row">Systemic vascular resistance</th><td data-ilac="Ketamin">→</td><td data-ilac="Etomidat">→</td><td data-ilac="Tiyopental">↑ or ↓</td><td data-ilac="Propofol">↓↓</td></tr>
  <tr><th scope="row">Respiratory rate</th><td data-ilac="Ketamin">↑</td><td data-ilac="Etomidat">↓</td><td data-ilac="Tiyopental">↓</td><td data-ilac="Propofol">↓</td></tr>
  <tr><th scope="row">Intracranial and intraocular pressure</th><td data-ilac="Ketamin">↑</td><td data-ilac="Etomidat">→</td><td data-ilac="Tiyopental">↓</td><td data-ilac="Propofol">↓</td></tr>
  <tr><th scope="row">Pain on injection</th><td data-ilac="Ketamin">None</td><td data-ilac="Etomidat">Present</td><td data-ilac="Tiyopental">None</td><td data-ilac="Propofol">Present</td></tr>
  <tr><th scope="row">Nausea and vomiting</th><td data-ilac="Ketamin">Present</td><td data-ilac="Etomidat">Present</td><td data-ilac="Tiyopental">None</td><td data-ilac="Propofol">May be reduced</td></tr>
  </tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="a09c-kinetik">
  <h2>Distribution, metabolism and excretion</h2>
  <p class="intro">Distribution explains the initial fall in the plasma level of ketamine and the rapid termination of the effect of etomidate. [[K3 s. 118–119]]</p>
  <div class="a09c-tablo"><table class="tbl"><caption>The path of the two drugs from distribution to excretion</caption>
    <thead><tr><th scope="col">Step</th><th scope="col">Ketamine</th><th scope="col">Etomidate</th></tr></thead>
    <tbody><tr><th scope="row">Distribution</th><td data-ilac="Ketamin">The plasma level falls biexponentially. The rapid phase reflects distribution across lipid membranes and the slow phase reflects hepatic metabolism. [[K3 s. 118]]</td><td data-ilac="Etomidat">Rapid distribution to the tissues terminates the effect. [[K3 s. 119]]</td></tr>
    <tr><th scope="row">Metabolism</th><td data-ilac="Ketamin">Demethylation by hepatic P450 produces active norketamine. Its potency is 30% of that of ketamine. [[K3 s. 118]]</td><td data-ilac="Etomidat">Non-specific hepatic esterases and probably plasma cholinesterase hydrolyse the ester bond. Ethanol and a carboxylic acid metabolite are formed. Etomidate can inhibit plasma cholinesterase. [[K3 s. 119]]</td></tr>
    <tr><th scope="row">Excretion</th><td data-ilac="Ketamin">Inactive glucuronides formed from norketamine are excreted in the urine. [[K3 s. 118]]</td><td data-ilac="Etomidat">Elimination depends on hepatic metabolism and renal excretion. [[K3 s. 119]]</td></tr></tbody>
  </table></div>
  <div class="viz"><div class="viz-head"><h3>How much of the drug in plasma is bound to protein?</h3></div><div data-viz="a09c_kinetik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Each drug particle represents one quarter of the total drug in plasma. [[K3 s. 118–119]]</p></div>
  <p>Among the IV anaesthetics, ketamine is the least protein-bound (about 25%). [[K3 s. 118]] 75% of etomidate is bound to albumin. [[K3 s. 119]]</p>
</section>
<section class="wrap blk ders-sec" id="a09c-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement independently.</p>
  <div class="viz"><div data-viz="mtf" data-q="far09c-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far09c-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far09c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a09c-p2">
  <h2>Part II · SOE 2 · Pharmacology</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Compare ketamine and etomidate in terms of IV induction doses and circulatory responses. Why is etomidate’s circulatory profile alone insufficient to guide the choice of induction agent in a patient in poor general condition?</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>The IV induction dose is 1–2 mg/kg for ketamine and 0.3 mg/kg for etomidate. [[K3 s. 116]] [[K3 s. 118]]</li>
    <li>With ketamine, sympathetic stimulation masks mild direct myocardial depression, and both heart rate and cardiac output increase. [[K3 s. 117]]</li>
    <li>With etomidate, blood pressure, myocardial contractility and oxygen delivery are largely preserved. [[K3 s. 118]]</li>
    <li>Etomidate inhibits two hydroxylases and so decreases the synthesis of cortisol and aldosterone. [[K3 s. 118]]</li>
    <li>The harm of steroid suppression may matter more in a patient in poor general condition. [[K3 s. 119]] In intensive care patients with sepsis, etomidate infusion for sedation has been associated with increased mortality. [[K3 s. 118]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> For ketamine, draw the pathway from sympathetic stimulation to increased output; for etomidate, the pathway from hydroxylase inhibition to decreased steroid synthesis. [[K3 s. 117–118]]</div><div class="note plain"><b>Possible follow-up questions.</b> How does S(+) ketamine alter emergence phenomena? [[K3 s. 117]] What process terminates the effect of etomidate? [[K3 s. 119]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a09c-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Ketamine provides dissociative anaesthesia, analgesia and amnesia. [[K3 s. 117]]</li>
    <li>Although laryngeal reflexes may be preserved, increased tone of the jaw muscles can obstruct the airway. [[K3 s. 117]]</li>
    <li>The sympathetic effect of ketamine increases myocardial oxygen requirement. [[K3 s. 117]]</li>
    <li>Etomidate affects the circulation little, but suppresses adrenal steroid synthesis. [[K3 s. 118]]</li>
    <li>Ketamine is converted to active norketamine. [[K3 s. 118]] Etomidate is metabolised by ester hydrolysis. [[K3 s. 119]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="09c"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/09b">← 09b · Intravenous anaesthetics: barbiturates and propofol</a><a href="#/dersler/farmakoloji/09d">Next: 09d · Inhalational agents: MAC, physical properties and kinetics →</a></nav>
</section>`,
};
