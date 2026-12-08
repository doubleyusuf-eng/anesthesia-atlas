/* Farmakoloji · Bölüm 19 · Ders 19a: Bulantı-kusma fizyolojisi ve dopamin antagonistleri (K3 s. 295–300, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far19a-1'] = {
  no: 1, kok: 'Physiology of nausea and vomiting and phenothiazines', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 295–298]]',
  onermeler: [
    { t: 'The chemoreceptor trigger zone (CTZ) lies functionally outside the blood–brain barrier.', d: true, n: 'True. It is in the area postrema in the floor of the fourth ventricle and is rich in D₂ and 5-HT receptors. [[K3 s. 295]]' },
    { t: 'The vomiting centre is a single, sharply demarcated, separate anatomical nucleus in the medulla.', d: false, n: 'False. It has no separate anatomical location; it can be thought of as a group of effector neurons in the medulla. [[K3 s. 295]]' },
    { t: 'Prochlorperazine belongs to the propylamine subgroup of phenothiazines.', d: false, n: 'False. Chlorpromazine is in the propylamine group; prochlorperazine and perphenazine are piperazines, and thioridazine is a piperidine. [[K3 s. 296]]' },
    { t: 'Chlorpromazine increases prolactin release by blocking dopamine receptors in the hypothalamus.', d: true, n: 'True. Dopamine is the prolactin release-inhibiting factor; chlorpromazine increases prolactin and decreases GH. [[K3 s. 297]]' },
    { t: 'Chlorpromazine has an oral bioavailability of about 30% because of extensive hepatic first-pass metabolism.', d: true, n: 'True. It is well absorbed from the GI tract, but extensive first-pass metabolism means it is often given parenterally. [[K3 s. 297]]' },
  ],
};
VERI.sorular['far19a-2'] = {
  no: 2, kok: 'Droperidol and domperidone', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 298–299]]',
  onermeler: [
    { t: 'Droperidol does not cause extrapyramidal side effects because it cannot cross the blood–brain barrier.', d: false, n: 'False. Extrapyramidal effects are more frequent at higher doses and may develop >12 h after administration. Domperidone does not cross the BBB. [[K3 s. 298–299]]' },
    { t: 'Droperidol may cause hypotension as a result of peripheral α-adrenoceptor blockade.', d: true, n: 'True. It was also withdrawn for a time because of concern about QT prolongation and VT, but later regained its UK licence for use at low doses (0.625–1.25 mg) for PONV. [[K3 s. 298–299]]' },
    { t: 'Domperidone is available only as tablets or suppositories; the intravenous preparation has been withdrawn from the market.', d: true, n: 'True. The IV preparation was withdrawn after serious arrhythmias occurred during administration of high doses. [[K3 s. 299]]' },
    { t: 'Domperidone has an unrestricted licence for routine treatment of PONV in children.', d: false, n: 'False. Its use in children is limited to nausea and vomiting after chemotherapy or radiotherapy. [[K3 s. 299]]' },
    { t: 'Droperidol is excreted largely unchanged in urine.', d: false, n: 'False. It is extensively metabolised in the liver; only 1% is excreted unchanged in urine. [[K3 s. 299]]' },
  ],
};
VERI.sorular['far19a-3'] = {
  no: 3, kok: 'Comparison of metoclopramide and the dopamine antagonists', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 298–300]]',
  onermeler: [
    { t: 'Metoclopramide exerts its antiemetic effect solely through D₂ antagonism in the CTZ and does not act on 5-HT₃ receptors.', d: false, n: 'False. Its main action is D₂ receptor antagonism in the CTZ. It also blocks 5-HT₃ receptors, which may explain part of its antiemetic effect. [[K3 s. 299]]' },
    { t: 'Metoclopramide seems most effective when 20 mg is given at the end of anaesthesia rather than at induction.', d: true, n: 'True. In about half of the clinical studies, placebo was found to be as effective as metoclopramide. [[K3 s. 299]]' },
    { t: 'Extrapyramidal effects due to metoclopramide are much more common in elderly men than in young women.', d: false, n: 'False. Extrapyramidal effects are more common in young women (1 in 5000) and may appear up to 72 h later. [[K3 s. 299]]' },
    { t: 'Hypotension, tachycardia and bradycardia have been reported after rapid intravenous metoclopramide administration.', d: true, n: 'True. Agitation is also occasionally seen after IM premedication (10–20 mg). [[K3 s. 299]]' },
    { t: 'The oral bioavailability of metoclopramide is 30–90% because of variable first-pass metabolism.', d: true, n: 'True. It is conjugated in the liver and excreted in urine together with unchanged drug. [[K3 s. 299–300]]' },
  ],
};

const A19A_NAV = [
  ['fizyoloji', 'Physiology of Vomiting'], ['fenotiyazin', 'Phenothiazines'],
  ['butirofenon', 'Droperidol & Domperidone'], ['metoklopramid', 'Metoclopramide'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/19a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 19 · Lesson 19a', baslik: 'Physiology of nausea and vomiting and dopamine antagonists',
  lede: 'Despite newer agents, postoperative nausea and vomiting (PONV) has not been completely eliminated; treatment aims to reduce afferent input reaching the vomiting centre, and dopamine antagonists are the first class discussed. [[K3 s. 295]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A19A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a19a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a19a-fizyoloji">
  <h2>Physiology of nausea and vomiting and principles of PONV management</h2>
  <p class="intro">Drugs, motion sickness, fear, pregnancy, vestibular disease and migraine cause vomiting; the incidence has fallen with newer anaesthetics and more aggressive treatment. [[K3 s. 295]]</p>
  <div class="viz"><div class="viz-head"><h3>Neural inputs and outputs of the vomiting reflex</h3></div><div data-viz="a19a_refleks"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The selected afferent pathway is shown in colour and the other as a dashed line. A qualitative interpretation of Figure 19.1. [[K3 s. 295–296]]</p></div>
  <ul class="ozet">
    <li><b>Central organisation.</b> The vomiting centre (VC) is a group of effector neurons in the medulla with no separate anatomical location; it projects to the vagus, the phrenic nerves and the spinal motor neurons innervating the abdominal muscles, and so produces the vomiting reflex. [[K3 s. 295]]</li>
    <li><b>CTZ and vestibular inputs.</b> The CTZ lies in the area postrema in the floor of the fourth ventricle, functionally outside the BBB, and is rich in D₂ and 5-HT receptors. ACh is important in transmission from the vestibular apparatus. [[K3 s. 295]]</li>
    <li><b>Anaesthetic principles.</b> The aim is to reduce afferent input to the VC; opioids should be minimised by using NSAIDs, unnecessary use of anticholinesterases should be avoided, and in minor surgery with limited opioid use, maintenance with propofol may reduce the incidence of PONV. [[K3 s. 295]]</li>
    <li><b>Six antiemetic classes.</b> Dopamine antagonists, anticholinergics, antihistamines, 5-HT₃ antagonists, neurokinin (NK) antagonists and others are used (the next five groups are in <a href="#/dersler/farmakoloji/19b">19b</a>). [[K3 s. 295]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a19a-fenotiyazin">
  <h2>Phenothiazines: chlorpromazine, prochlorperazine and perphenazine</h2>
  <p class="intro">Phenothiazines are the main group of antipsychotic (neuroleptic) drugs; they have a limited role in treating vomiting and, by chemical structure, are divided into three groups: propylamine (chlorpromazine), piperidine (thioridazine) and piperazine (prochlorperazine, perphenazine). [[K3 s. 296]]</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Grades of side effects · Table 19.2 [[K3 s. 298]]</caption><thead><tr><th>Drug</th><th>Sedation</th><th>Anticholinergic</th><th>Extrapyramidal</th></tr></thead><tbody>
    <tr><th scope="row">Chlorpromazine</th><td>+++</td><td>++</td><td>++</td></tr>
    <tr><th scope="row">Prochlorperazine</th><td>+</td><td>+</td><td>+++</td></tr>
    <tr><th scope="row">Droperidol</th><td>+</td><td>0</td><td>++</td></tr>
    <tr><th scope="row">Domperidone</th><td>+</td><td>0</td><td>0</td></tr>
    <tr><th scope="row">Metoclopramide</th><td>+</td><td>0</td><td>++</td></tr>
  </tbody></table></div>
  <div class="viz"><div class="viz-head"><h3>How does chlorpromazine dilate a peripheral vessel?</h3></div><div data-viz="a19a_etkiler"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Cross-section of the vessel. The change in lumen diameter is shown qualitatively. [[K3 s. 297]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Chlorpromazine (“Largactil”)</span><ul class="ozet" style="margin-top:8px">
      <li><b>Use.</b> Used in schizophrenia (thought to isolate the RAS from afferents, producing sedation, indifference to external stimuli and reduced motor activity = neurolepsis), in vomiting/pain unresponsive to other treatment in terminal care, in prevention of PONV, and occasionally in hiccups. [[K3 s. 296–297]]</li>
      <li><b>Mechanism.</b> Antagonises D₂, muscarinic, α₁, α₂, H₁ and 5-HT receptors; stabilises membranes and blocks noradrenaline uptake into sympathetic nerves (uptake 1). [[K3 s. 297]]</li>
      <li><b>Effects.</b> Central D₂ blockade can cause extrapyramidal effects and, rarely, NMS; its hypothalamic effects include reduced GH secretion and increased prolactin release, and temperature regulation is altered so that hypothermia may occur. α blockade causes vasodilatation, hypotension and increased heat loss; there is moderate anticholinergic activity; appetite and weight increase (worsened by inactivity). Although chlorpromazine is an effective antiemetic, its other effects limit this use. [[K3 s. 297]]</li>
      <li><b>Other effects and pharmacokinetics.</b> Direct contact should be avoided because of contact sensitisation; cholestatic jaundice, agranulocytosis, leucopenia, leucocytosis and haemolytic anaemia have been reported. It is well absorbed from the GI tract, but oral bioavailability is ~30% because of extensive hepatic first-pass metabolism, so it is often given parenterally; many metabolites are excreted in urine/bile, and a small variable fraction is excreted unchanged in urine. [[K3 s. 297]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">Prochlorperazine and perphenazine</span><ul class="ozet" style="margin-top:8px">
      <li><b>Prochlorperazine use.</b> Effective in the prevention/treatment of PONV and vertigo, and in schizophrenia and other psychoses. [[K3 s. 297]]</li>
      <li><b>Prochlorperazine effects.</b> Extrapyramidal effects are more common in this class (most often acute dystonias and akathisia; children and young adults are most affected). Perioperative use causes only mild sedation and may slightly prolong recovery. [[K3 s. 297]] As with other phenothiazines, cholestatic jaundice, haematological abnormalities, skin sensitisation, hyperprolactinaemia and, rarely, NMS may develop. [[K3 s. 298]]</li>
      <li><b>Prochlorperazine kinetics.</b> Oral absorption is erratic and oral bioavailability is very low because of extensive first-pass metabolism; it can be given by suppository, IV or IM. [[K3 s. 298]]</li>
      <li><b>Perphenazine.</b> Its indications and pharmacokinetics are similar to those of prochlorperazine, and it is effective in PONV; it is associated with a higher incidence of extrapyramidal effects and increased postoperative sedation. [[K3 s. 298]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a19a-butirofenon">
  <h2>Butyrophenones: droperidol and domperidone</h2>
  <p class="intro">Droperidol is the only butyrophenone used in anaesthesia and has extrapyramidal effects; the D₂ antagonist domperidone, which does not cross the BBB, carries a lower risk of extrapyramidal effects. [[K3 s. 298–299]]</p>
  <div class="viz"><div class="viz-head"><h3>Blood–brain barrier passage and extrapyramidal risk</h3></div><div data-viz="a19a_kbb"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The dots show the path of the selected drug. Passage is schematic. [[K3 s. 298–299]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag clin">Droperidol</span><ul class="ozet" style="margin-top:8px">
      <li><b>Use and mechanism.</b> Used at doses of 0.25–5 mg for prevention/treatment of PONV (the incidence of side effects rises with dose), for neuroleptanalgesia and for control of mania; it acts as a central D₂ antagonist in the CTZ. [[K3 s. 298]]</li>
      <li><b>Effects.</b> Similar to those of the phenothiazines; sedation is more marked with droperidol. An adequate dose produces neurolepsis, and hyperprolactinaemia may occur. The true incidence of extrapyramidal effects is unknown. These effects are more frequent at higher doses and may develop &gt;12 h after administration; up to 25% of patients may experience anxiety for up to 48 h. Peripheral α blockade may cause hypotension; after concerns about QT prolongation and VT, droperidol regained its UK licence for use at low doses (0.625–1.25 mg) for PONV. [[K3 s. 298–299]]</li>
      <li><b>Kinetics.</b> Although easily absorbed IM, it is usually given IV; it is ~90% protein bound and is metabolised in the liver and excreted in urine (1% unchanged). [[K3 s. 299]]</li>
    </ul></div>
    <div class="card"><span class="tag basic">Domperidone</span><ul class="ozet" style="margin-top:8px">
      <li><b>BBB and use.</b> Because it does not cross the BBB, it is less likely to cause extrapyramidal effects; in children its use is limited to nausea and vomiting after chemotherapy or radiotherapy. [[K3 s. 299]]</li>
      <li><b>Effects and preparation.</b> By raising prolactin levels it may cause galactorrhoea and gynaecomastia. The IV preparation was withdrawn after serious arrhythmias at high doses. Domperidone is available only as tablets or suppositories. [[K3 s. 299]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a19a-metoklopramid">
  <h2>Benzamides: metoclopramide</h2>
  <p class="intro">Metoclopramide is used as an antiemetic and a prokinetic; it seems to be most effective when 20 mg is given at the end of anaesthesia rather than at induction. [[K3 s. 299]]</p>
  <ul class="ozet">
    <li>20 mg at the end of anaesthesia seems most effective. In about half of the studies placebo showed a similar effect. [[K3 s. 299]]</li>
    <li>The main antiemetic target is the D₂ receptor in the CTZ. 5-HT₃ blockade may also contribute. A prokinetic effect is seen in the stomach. [[K3 s. 299]]</li>
    <li>Hypotension, tachycardia or bradycardia have been reported with rapid IV administration. Agitation is occasionally seen with 10–20 mg IM premedication. [[K3 s. 299]]</li>
    <li>Extrapyramidal effects may develop up to 72 h after administration. In young women the frequency is 1 in 5000. [[K3 s. 299]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Oral metoclopramide and first-pass metabolism</h3></div><div data-viz="a19a_meto"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The whole bar represents the oral dose and the coloured part the fraction reaching the systemic circulation. [[K3 s. 299–300]]</p></div>
  <ul class="ozet">
    <li><b>Efficacy and mechanism.</b> In about half of the studies placebo was as effective as metoclopramide. Besides its prokinetic effects on the stomach (see Chapter 20), it acts mainly by D₂ antagonism in the CTZ and also blocks 5-HT₃ receptors. [[K3 s. 299]]</li>
    <li><b>CNS and CVS effects.</b> It crosses the BBB and can trigger extrapyramidal effects up to 72 h after administration (1 in 5000 in young women) and, rarely, NMS; sedation is more common with prolonged use, and agitation is occasionally seen after 10–20 mg IM premedication. Hypotension, tachycardia and bradycardia have been reported after rapid IV administration. [[K3 s. 299]]</li>
    <li><b>Kinetics.</b> Well absorbed from the GI tract; variable first-pass metabolism results in oral bioavailability of 30–90%; it can be given IV, is conjugated in the liver and is excreted in urine together with unchanged drug. [[K3 s. 299–300]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Drug</th><th>Oral bioavailability / route</th><th>Sedation</th><th>Anticholinergic</th><th>Extrapyramidal</th></tr></thead>
    <tbody>
      <tr><td><b>Chlorpromazine</b></td><td>~30% [[K3 s. 297]]</td><td>+++</td><td>++</td><td>++ [[K3 s. 298]]</td></tr>
      <tr><td><b>Prochlorperazine</b></td><td>Very low [[K3 s. 298]]</td><td>+</td><td>+</td><td>+++ [[K3 s. 298]]</td></tr>
      <tr><td><b>Droperidol</b></td><td>Usually IV (easily absorbed IM) [[K3 s. 299]]</td><td>+</td><td>0</td><td>++ [[K3 s. 298]]</td></tr>
      <tr><td><b>Domperidone</b></td><td>Tablet / suppository [[K3 s. 299]]</td><td>+</td><td>0</td><td>0 [[K3 s. 298]]</td></tr>
      <tr><td><b>Metoclopramide</b></td><td>30–90% [[K3 s. 299]]</td><td>+</td><td>0</td><td>++ [[K3 s. 298]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="a19a-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far19a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far19a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far19a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a19a-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>You want to use dopamine antagonists to prevent postoperative nausea and vomiting. Describe the physiology of the vomiting reflex and the main differences between droperidol, domperidone, prochlorperazine and metoclopramide.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>The VC, a group of effector neurons in the medulla, produces the vomiting reflex through the vagus, the phrenic nerves and the spinal motor neurons that innervate the abdominal muscles; the CTZ (outside the BBB, D₂/5-HT) and the vestibular apparatus (ACh) provide input to it. [[K3 s. 295]]</li>
    <li>The general approach is to minimise opioids by using NSAIDs, to avoid unnecessary use of anticholinesterases and to use propofol in suitable minor cases. [[K3 s. 295]]</li>
    <li>Extrapyramidal effects are more common with the piperazine phenothiazines: prochlorperazine +++ (acute dystonia, akathisia; mostly children and young adults), and the incidence is higher still with perphenazine. [[K3 s. 297–298]]</li>
    <li>Droperidol is a D₂ antagonist in the CTZ (low dose of 0.625–1.25 mg for PONV); extrapyramidal symptoms (EPS) may develop &gt;12 h after administration, anxiety may last up to 48 h and QT prolongation is a concern; domperidone does not cross the BBB so EPS are less likely, and its IV form was withdrawn because of arrhythmias. [[K3 s. 298–299]]</li>
    <li>Metoclopramide blocks D₂ + 5-HT₃ and seems most effective when 20 mg is given at the end of anaesthesia; EPS may develop up to 72 h after administration (1 in 5000 in young women), and rapid IV administration carries a risk of haemodynamic side effects. [[K3 s. 299]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw the diagram of the vomiting reflex: CTZ in the area postrema (outside the BBB, D₂ and 5-HT) and the vestibular apparatus (ACh) → vomiting centre in the medulla → output through the vagus, the phrenic nerves and the spinal motor neurons that innervate the abdominal muscles. [[K3 s. 295]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> What are the effects of chlorpromazine on prolactin, temperature and alpha receptors? How does perphenazine differ from prochlorperazine? [[K3 s. 297–298]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a19a-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>The vomiting centre in the medulla projects to the vagus, the phrenic nerves and spinal motor neurons; the CTZ (D₂, 5-HT), outside the BBB, and the vestibular apparatus (ACh) are the main inputs. [[K3 s. 295]]</li>
    <li>Through multiple receptor blockade, chlorpromazine can cause sedation, hypotension, hypothermia and hyperprolactinaemia (~30% oral bioavailability). [[K3 s. 297]]</li>
    <li>Prochlorperazine and perphenazine carry a high risk of extrapyramidal side effects; dystonia/akathisia are common in children and young adults. [[K3 s. 297–298]]</li>
    <li>Droperidol (low dose of 0.625–1.25 mg for PONV) crosses the BBB, whereas domperidone does not, and its IV form was withdrawn because of arrhythmias. [[K3 s. 298–299]]</li>
    <li>Metoclopramide (D₂ + 5-HT₃ + prokinetic) seems most effective at 20 mg at the end of anaesthesia; EPS may develop up to 72 h after administration, and rapid IV administration can cause cardiovascular effects. [[K3 s. 299]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="19a"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/18c">← 18c · Anticonvulsants</a><a href="#/dersler/farmakoloji/19b">Next: 19b · Anticholinergics, antihistamines and other antiemetics →</a></nav>
</section>`,
};
