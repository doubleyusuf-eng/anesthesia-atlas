VERI.sorular = VERI.sorular || {};
VERI.sorular['kl09c-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Antidepressants, MAO inhibitors and lithium', kaynak: '[[K7 s. 1165–1168]]',
  onermeler: [
    {t:'In a patient who develops hypotension while taking a tricyclic antidepressant, an indirect-acting vasopressor is the first choice.', d:false, n:'Because an exaggerated response to indirect-acting vasopressors may occur, small doses of a direct-acting vasopressor should be used for hypotension. [[K7 s. 1166]]'},
    {t:'Phenelzine may prolong the duration of action of suxamethonium by reducing plasma cholinesterase activity.', d:true, n:'The book reports that phenelzine can reduce plasma cholinesterase activity and prolong the action of suxamethonium. [[K7 s. 1167]]'},
    {t:'Cardiac output measurement by lithium dilution can be safely performed in patients taking lithium whose levels are within the therapeutic range.', d:false, n:'Cardiac output measurement by lithium dilution is contraindicated in patients receiving lithium therapy. [[K7 s. 1168]]'},
    {t:'Sodium loss secondary to loop or thiazide diuretics can reduce renal lithium excretion and lead to toxicity.', d:true, n:'Because sodium loss lowers lithium clearance, fluid restriction and excessive diuresis should be avoided. [[K7 s. 1168]]'},
    {t:'Pethidine should not be given to patients taking MAO inhibitors.', d:true, n:'Pethidine is contraindicated because it can cause serious reactions with hyperthermia, seizures and coma. [[K7 s. 1167]]'}
  ]
};
VERI.sorular['kl09c-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Antipsychotics, neuroleptic malignant syndrome and substance use', kaynak: '[[K7 s. 1168–1171]]',
  onermeler: [
    {t:'Although clozapine has little extrapyramidal effect, it is associated with a significant incidence of granulocytopenia.', d:true, n:'The extrapyramidal activity of risperidone and clozapine is low, but the risk of granulocytopenia is marked with clozapine. [[K7 s. 1168]]'},
    {t:'Neuroleptic malignant syndrome occurs only in the first few hours of antipsychotic treatment.', d:false, n:'The syndrome may develop hours or weeks after drug administration; it can also be triggered by abrupt withdrawal of Parkinson\'s medication or by exposure to pethidine or metoclopramide. [[K7 s. 1169]]'},
    {t:'In a patient with physical opioid dependence, mixed agonist–antagonist opioids should be preferred to prevent acute withdrawal.', d:false, n:'Opioids with mixed agonist–antagonist activity may precipitate acute withdrawal; nevertheless, buprenorphine is widely used in substance use disorders. [[K7 s. 1170]]'},
    {t:'Hypotension may develop in chronic cocaine users because of depletion of sympathomimetic neurotransmitter stores.', d:true, n:'Acute cocaine intoxication causes hypertension and arrhythmia, whereas chronic use may predispose to hypotension by depleting the stores. [[K7 s. 1171]]'},
    {t:'In patients with alcohol dependence, a direct ethanol infusion is generally chosen rather than a benzodiazepine for withdrawal prophylaxis.', d:false, n:'Because hospital pharmacies are reluctant to supply alcoholic drinks, a benzodiazepine is usually substituted for alcohol, and vitamin B/folate supplementation is given to prevent Korsakoff syndrome. [[K7 s. 1170]]'}
  ]
};
VERI.sorular['kl09c-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Electroconvulsive therapy (ECT) and anaesthesia', kaynak: '[[K7 s. 1171–1174]]',
  onermeler: [
    {t:'Ketamine is not used for ECT induction because it shortens seizure duration.', d:false, n:'Ketamine increases seizure duration; however, it is generally not preferred because it increases the risk of delayed awakening, nausea, ataxia and hallucinations on emergence. [[K7 s. 1173]]'},
    {t:'In an ECT-induced seizure, the initial parasympathetic discharge can cause bradycardia that may progress to transient asystole.', d:true, n:'In the first phase, bradycardia (<30 beats/min), transient asystole and increased secretions may be seen; hypertension and tachycardia lasting a few minutes then develop. [[K7 s. 1172]]'},
    {t:'Hyperventilation and slow intravenous caffeine can prolong seizure duration without increasing the electrical stimulus.', d:true, n:'Some centres use hyperventilation routinely. IV caffeine (125–250 mg) given slowly can also prolong seizure duration. [[K7 s. 1173]]'},
    {t:'High-dose esmolol can reduce ECT seizure duration.', d:true, n:'Glyceryl trinitrate, nifedipine and α-/β-blockers can control the sympathetic response, but high-dose β-blockers (e.g. esmolol 200 mg) have been reported to reduce seizure duration. [[K7 s. 1174]]'},
    {t:'Inflating a tourniquet on one arm before the suxamethonium injection allows motor seizure activity to be observed in the isolated limb.', d:true, n:'The tourniquet prevents the muscle relaxant from reaching that arm, allowing direct observation of motor seizure activity in addition to raw EEG monitoring. [[K7 s. 1173]]'}
  ]
};

const KL09C_NAV = [
  ['depresyon', 'Depression and antidepressants'],
  ['maoi', 'MAOIs and serotonin syndrome'],
  ['bipolar', 'Bipolar disorder and lithium'],
  ['sizofreni', 'Schizophrenia and antipsychotics'],
  ['nms', 'Neuroleptic malignant syndrome'],
  ['madde', 'Substance use'],
  ['ekt', 'Case: ECT physiology'],
  ['ekt_yonetim', 'ECT drugs and monitoring'],
  ['p1', 'Part I'],
  ['p2', 'Part II'],
  ['ozet', 'Summary']
];

function kl09cSekil(ad, baslik, cap, foot) {
  return `<figure class="viz kl09c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl09c_${ad}"></div><figcaption class="viz-cap" aria-live="polite">${cap}</figcaption>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</figure>`;
}

SAYFALAR['dersler/klinik/09c'] = {
  grup: 'dersler',
  eyebrow: 'Clinical · Chapter 9 · Lesson 09c',
  baslik: 'Psychiatric disorders, neuroleptic malignant syndrome, substance use and ECT',
  lede: 'With which antidepressant is pethidine absolutely contraindicated, which diuretics precipitate lithium toxicity, and how is the biphasic autonomic storm of ECT managed?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL09C_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl09c-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl09c-depresyon"><h2>Depression, antidepressants and herbal medicines</h2>
<p class="intro">Drugs used to treat depression increase monoamines at synapses and can lead to perioperative drug and vasopressor interactions that may be serious. [[K7 s. 1164]]</p>
${kl09cSekil('depresyon', 'Effect of antidepressants at the synapse', 'Select a condition: watch how SSRIs and TCAs block the reuptake pump and why an indirect vasopressor produces an exaggerated response. [[K7 s. 1164–1166]]', 'The synapse and amine indicator are schematic; class features are in the table below.')}
<p>Depression is a very common mood disorder characterised by sadness and pessimism; its cause is multifactorial. [[K7 s. 1164]] Pharmacological treatment rests on the assumption that the symptoms are due to a deficiency of dopamine, noradrenaline and serotonin in the brain or to altered receptor activity. [[K7 s. 1164]] An imbalance of glutamatergic and GABAergic activity in the brain leading to structural changes may also contribute to its development. [[K7 s. 1165]]</p>
<p>In up to 50% of patients with major depression, cortisol is secreted in excess and its circadian secretion pattern is abnormal. [[K7 s. 1165]] In resistant cases, electroconvulsive therapy (ECT) is used increasingly often and can be continued prophylactically after mood improves; the safety and wide acceptance of the treatment depend largely on the use of general anaesthesia. [[K7 s. 1165]] Ketamine has also shown efficacy in treating depression. [[K7 s. 1165]] <a href="#/dersler/farmakoloji/18b">Pharmacology of antidepressants →</a></p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Class / agent</th><th>Examples and use</th><th>Main side effect and perioperative feature</th></tr></thead><tbody>
<tr><th>SSRIs, SNRIs and NDRIs</th><td>Fluoxetine, sertraline, paroxetine (first line for some clinicians); a surprisingly large proportion of elective surgical patients take one of these agents; SNRIs and NDRIs are also used [[K7 s. 1165]]</td><td>Anticholinergic effect is minimal or absent; generally no effect on cardiac conduction; main side effects are headache, agitation and insomnia [[K7 s. 1165]]</td></tr>
<tr><th>Less sedating TCAs</th><td>Desipramine and nortriptyline in depression and chronic pain syndromes [[K7 s. 1165]]</td><td>Block neuronal reuptake of catecholamines, serotonin or both at nerve synapses; tend to cause less sedation and fewer side effects [[K7 s. 1165]]</td></tr>
<tr><th>Sedating TCAs and OCD</th><td>Amitriptyline, imipramine, protriptyline, amoxapine, doxepin, trimipramine; clomipramine in obsessive–compulsive disorder [[K7 s. 1165]]</td><td>Marked anticholinergic (most with amitriptyline) and quinidine-like cardiac effects (least with doxepin) are seen [[K7 s. 1165]]</td></tr>
<tr><th>St John's wort</th><td>An over-the-counter (OTC) herbal remedy increasingly used in depression [[K7 s. 1166]]</td><td>May induce liver enzymes and lower the levels of other drugs, causing serious complications; increases the risk of serotonin syndrome [[K7 s. 1166–1167]]</td></tr>
</tbody></table></div>
<h3>TCA effects and perioperative management</h3>
<ul><li><b>Anticholinergic load.</b> Most tricyclic antidepressants cause dry mouth, blurred vision, delayed gastric emptying and urinary retention; this effect is most marked with amitriptyline. [[K7 s. 1165]]</li>
<li><b>Quinidine-like cardiac effects.</b> Tachycardia, flattening or inversion of the T wave, and prolongation of the PR, QRS and QT intervals may be seen; the cardiac effects of doxepin are the least. [[K7 s. 1165]]</li>
<li><b>Continuation of the drug and anaesthetic requirement.</b> Antidepressants are generally continued perioperatively; an increase in anaesthetic requirement, thought to be due to increased catecholamine activity in the brain, has been reported. [[K7 s. 1166]]</li>
<li><b>Choice of vasopressor.</b> The most important interaction between anaesthetics and TCAs is an exaggerated response to indirect-acting vasopressors and sympathetic stimulation; on the other hand, chronic TCA therapy may deplete cardiac catecholamines and theoretically potentiate the cardiac depressant effect of anaesthetics. [[K7 s. 1166]] If hypotension develops, small doses of a direct-acting vasopressor should be used instead of an indirect agent. [[K7 s. 1166]]</li>
<li><b>Central anticholinergics.</b> Potentiation of centrally acting anticholinergics (atropine and hyoscine) may increase the likelihood of postoperative sedation, confusion, delirium, blurred vision and urinary retention; amitriptyline may also occasionally contribute to postoperative delirium. [[K7 s. 1166]]</li>
<li><b>Over-the-counter products.</b> The use of all over-the-counter drugs and herbal products must always be reviewed at preoperative assessment. [[K7 s. 1166]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl09c-maoi"><h2>MAO inhibitors and serotonin syndrome</h2>
<p class="intro">Although MAO inhibitors are rarely used today, they require special attention in the anaesthetic plan because of tyramine-induced hypertensive crisis and serious interactions with pethidine. [[K7 s. 1166–1167]]</p>
${kl09cSekil('maoi', 'MAO inhibitors: synapse, tyramine and interactions', 'Follow the breakdown of amines by mitochondrial MAO, then explore MAO inhibition, tyramine-induced hypertensive crisis, interactions with suxamethonium and pethidine, and serotonin syndrome. [[K7 s. 1166–1167]]', 'The molecules and indicators are schematic.')}
<p>MAO inhibitors were the first drugs shown to be effective in depression; however, because of their side effects they are no longer considered first- or second-line and are rarely used today. [[K7 s. 1166–1167]] They block the oxidative deamination of naturally occurring amines; at least two isoenzymes with different substrate selectivity have been identified: MAO-A is selective for serotonin, dopamine and noradrenaline, and MAO-B for dopamine and phenylethylamine. [[K7 s. 1166]]</p>
<ul><li><b>Drug subtypes.</b> Phenelzine, isocarboxazid and tranylcypromine are nonselective agents; selective MAO-B inhibitors are useful in Parkinson's disease, and, unlike the older irreversible agents, reversible MAO-A inhibitors have been developed. [[K7 s. 1166]] <a href="#/dersler/klinik/09b">Anaesthesia in Parkinson's disease →</a></li>
<li><b>Side effects and tyramine crisis.</b> Orthostatic hypotension, agitation, tremor, seizures, muscle spasms, urinary retention, paraesthesia and jaundice may occur; the most serious consequence is a hypertensive crisis after ingestion of tyramine-containing foods such as cheese and red wine. [[K7 s. 1166–1167]]</li>
<li><b>Suxamethonium and opioids.</b> Phenelzine may reduce plasma cholinesterase activity and prolong the duration of action of suxamethonium. [[K7 s. 1167]] Because rare but serious reactions to opioids have been reported, opioids should generally be used with caution; the most serious reactions, causing hyperthermia, seizures and coma, are associated with pethidine, and pethidine should not be given to patients taking MAOIs. [[K7 s. 1167]]</li>
<li><b>Vasopressor rule.</b> As with TCAs, an exaggerated response to vasopressors and sympathetic stimulation should be expected; if a vasopressor is needed, small doses of a direct-acting agent should be used. [[K7 s. 1167]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book states that tyramine causes a hypertensive crisis because it is used in noradrenaline production [[K7 s. 1167]]; in fact, tyramine triggers the crisis by increasing the release of stored noradrenaline from adrenergic nerve terminals.</div>
<div class="card"><h4>Serotonin syndrome</h4><p>The risk of serotonin syndrome is increased in patients taking St John's wort, as in those taking drugs with similar action such as MAO inhibitors or pethidine. [[K7 s. 1167]] Symptoms include agitation, hypertension, hyperthermia, tremor, acidosis and autonomic instability; treatment is supportive care together with a 5-HT antagonist such as cyproheptadine. [[K7 s. 1167]]</p></div></section>

<section class="wrap blk ders-sec" id="kl09c-bipolar"><h2>Bipolar disorder and lithium management</h2>
<p class="intro">Lithium, the mainstay drug in bipolar disorder, has a narrow therapeutic range, and its renal excretion depends directly on sodium and fluid balance. [[K7 s. 1167–1168]]</p>
${kl09cSekil('lityum', 'Lithium excretion in the nephron and blood level', 'Increase Na⁺ loss: urinary lithium excretion falls and the blood level moves from the target range into the toxic zone. [[K7 s. 1167–1168]]', 'The nephron and the bands showing lithium levels are schematic. The book gives only the 0.8–1.0 mEq/L range and states that Na⁺ loss reduces renal lithium excretion.')}
<p>Mania is characterised by exuberance, hyperactivity and flight of ideas; in bipolar (formerly manic–depressive) disorder, manic episodes may alternate with depression and are thought to be associated with excessive noradrenaline activity in the brain. [[K7 s. 1167]] For maintenance therapy, lithium, valproate, quetiapine and lamotrigine are most often used; if the first group fails, aripiprazole, olanzapine and risperidone are chosen. [[K7 s. 1167]]</p>
<div class="cols"><div class="card"><h4>Findings by lithium level</h4><ul>
<li><b>Desired range (0.8–1.0 mEq/L).</b> The mechanism of action is poorly understood; reversible T-wave changes, mild leucocytosis and, rarely, hypothyroidism or a syndrome resembling vasopressin-resistant diabetes insipidus may be seen. [[K7 s. 1167]]</li>
<li><b>Toxic levels.</b> Confusion, sedation, muscle weakness, tremor and slurred speech occur. [[K7 s. 1167]]</li>
<li><b>Higher levels.</b> QRS widening, atrioventricular block, hypotension and seizures develop. [[K7 s. 1167]]</li></ul></div>
<div class="card"><h4>Perioperative interactions</h4><ul>
<li><b>Effects on anaesthetic requirements and neuromuscular blockade.</b> Although it has been reported to reduce MAC and prolong the action of some neuromuscular blockers, these effects appear small in practice. [[K7 s. 1168]]</li>
<li><b>Sodium and hydration.</b> Blood levels should be checked perioperatively; sodium loss secondary to loop or thiazide diuretics may reduce renal excretion and trigger toxicity. [[K7 s. 1168]]</li>
<li><b>Precaution and contraindication.</b> Fluid restriction and excessive diuresis should be avoided, and lithium dilution cardiac output measurement should not be performed in patients taking lithium. [[K7 s. 1168]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="kl09c-sizofreni"><h2>Schizophrenia and antipsychotic drugs</h2>
<p class="intro">Antipsychotic drugs are continued perioperatively, but monitoring is needed for hypotension and PR and QT prolongation. [[K7 s. 1168]]</p>
${kl09cSekil('antipsikotik', 'ECG changes with antipsychotics', 'Select a trace: compare T-wave flattening, ST depression, PR and QT prolongation and the risk of torsades. [[K7 s. 1168]]', 'The ECG traces are schematic; intervals are not to scale.')}
<p>Schizophrenia presents with delusions, hallucinations, disorganised or withdrawn behaviour, disorganised speech and severe emotional withdrawal; schizoaffective disorder, bipolar disorder and severe depression must be excluded. [[K7 s. 1168]] The disease is thought to result from excess dopaminergic activity in the brain. [[K7 s. 1168]]</p>
<ul><li><b>Classes.</b> Phenothiazines, thioxanthenes, phenylbutylpiperidines, dihydroindolones, dibenzapines, benzisoxazoles and butyrophenones are the main antipsychotic groups. [[K7 s. 1168]]</li>
<li><b>Differences between 1st- and 2nd-generation antipsychotics.</b> First-generation agents, through potent dopamine antagonism, cause extrapyramidal side effects that can progress to muscle rigidity and tardive dyskinesia; these effects are less with second-generation agents, but efficacy still appears to depend on dopamine antagonism. [[K7 s. 1168]]</li>
<li><b>Common side effects and clozapine.</b> Most cause weight gain, sedation, mild anxiolysis, mild α-blockade and an anticholinergic effect; orthostatic hypotension, acute dystonia and parkinsonism may develop. [[K7 s. 1168]] Extrapyramidal activity is low with risperidone and clozapine, but clozapine is associated with a significant incidence of granulocytopenia. [[K7 s. 1168]]</li>
<li><b>ECG and anaesthesia.</b> T-wave flattening, ST depression and PR/QT prolongation may increase the risk of torsades de pointes. [[K7 s. 1168]] The drugs are continued perioperatively; in some patients anaesthetic requirement may be reduced and hypotension may be seen. [[K7 s. 1168]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl09c-nms"><h2>Neuroleptic malignant syndrome (NMS)</h2>
<p class="intro">NMS is an emergency syndrome triggered by central dopamine blockade that can clinically mimic malignant hyperthermia and has a mortality approaching 20–30%. [[K7 s. 1169]]</p>
${kl09cSekil('nms', 'Neuroleptic malignant syndrome: from D2 blockade to organ effects', 'Move from the trigger to D2 blockade, the effects on body temperature, muscles and kidneys, and treatment. [[K7 s. 1169]]', 'The organ drawings are schematic.')}
<p>NMS is a rare, life-threatening complication of antipsychotic therapy that can appear hours or weeks after the drug is started. [[K7 s. 1169]] Other triggers include abrupt withdrawal of Parkinson's medication and exposure to pethidine or metoclopramide. [[K7 s. 1169]] <a href="#/dersler/klinik/26">Compare with malignant hyperthermia →</a></p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Heading</th><th>Features in the book</th></tr></thead><tbody>
<tr><th>Mechanism</th><td>Dopamine blockade in the basal ganglia and hypothalamus with impaired thermoregulation [[K7 s. 1169]]</td></tr>
<tr><th>Clinical and laboratory</th><td>Muscle rigidity, hyperthermia, rhabdomyolysis, autonomic instability, altered consciousness, often a high CK; in severe form resembles malignant hyperthermia [[K7 s. 1169]]</td></tr>
<tr><th>Mortality</th><td>Approaches 20–30%; deaths are mainly from renal failure or arrhythmias [[K7 s. 1169]]</td></tr>
<tr><th>Treatment</th><td>Immediate withdrawal of the responsible agent and starting supportive care; dantrolene and bromocriptine have been used [[K7 s. 1169]]</td></tr>
<tr><th>Differential diagnosis</th><td>Serotonin syndrome, malignant hyperthermia, malignant catatonia and some acute intoxications (e.g. cocaine) [[K7 s. 1169]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl09c-madde"><h2>Substance misuse and perioperative management</h2>
<p class="intro">Asking directly about substance use history prevents drug interactions, allows unpredictable tolerance to be managed and catches life-threatening withdrawal early. [[K7 s. 1169–1170]]</p>
${kl09cSekil('madde', 'Anaesthetic requirement in acute and chronic substance use', 'Select the exposure: compare how each substance affects anaesthetic requirements (Table 28–4). [[K7 s. 1170]]', 'Directions are from the table in the book; bar length shows direction only.')}
<p>Misuse of psychotropic (mind-altering) substances includes socially accepted alcohol, medically prescribed opioids or diazepam, and illicit substances such as cocaine, heroin and methamphetamine; the patient usually gives the history only when asked directly or may deliberately conceal it. [[K7 s. 1169]]</p>
<p>With chronic misuse, tolerance to the substance and varying degrees of psychological and physical dependence develop; physical dependence is most common with opioids, barbiturates, alcohol and benzodiazepines, and on withdrawal life-threatening complications due mainly to sympathetic overactivity may develop. [[K7 s. 1169]]</p>
<ul><li><b>Timing and exposure.</b> If there are signs of acute intoxication or withdrawal, elective procedures should be postponed. [[K7 s. 1169]] Anaesthetic requirements vary according to whether exposure is acute or chronic (table below). [[K7 s. 1169–1170]]</li>
<li><b>Preventing withdrawal in unavoidable surgery.</b> When surgery is required in patients with physical dependence, perioperative doses of the misused substance should be provided or specific agents given to prevent withdrawal. [[K7 s. 1170]] In opioid dependence any opioid can be used, whereas in alcohol dependence, because hospital pharmacies are reluctant to supply alcoholic drinks, a benzodiazepine is usually substituted and vitamin B/folate support is given to prevent Korsakoff syndrome. [[K7 s. 1170]]</li>
<li><b>Anaesthetic technique and adjuvants.</b> Tolerance to most anaesthetics is common but unpredictable; in general anaesthesia, a technique based primarily on a volatile inhalational agent may be preferred so that depth can easily be adjusted to the individual requirement, and awareness monitoring should also be considered. [[K7 s. 1170]] Opioids with mixed agonist–antagonist action may precipitate acute withdrawal; nevertheless, buprenorphine is frequently used in the treatment of substance use disorders, and clonidine is a useful adjuvant in postoperative withdrawal syndromes. [[K7 s. 1170]]</li>
<li><b>Trauma, cocaine and amphetamine.</b> Trauma patients routinely present for emergency surgery in a state of acute intoxication and may have taken more than one substance. [[K7 s. 1171]] Acute cocaine intoxication may cause hypertension and perioperative arrhythmias because of increased central neurotransmitters such as noradrenaline and dopamine, whereas chronic use may deplete sympathomimetic neurotransmitters and cause hypotension; amphetamines also affect the sympathetic nervous system and so raise similar anaesthetic concerns. [[K7 s. 1171]]</li>
<li><b>Chronic opioid use and pain management.</b> In patients receiving chronic prescribed opioid therapy or using opioids illicitly, postoperative opioid requirements are markedly increased; multimodal approaches are strongly recommended for perioperative pain control, patients should continue maintenance methadone or buprenorphine therapy when possible, and consultation with pain management and addiction specialists is often needed. [[K7 s. 1171]]</li></ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Substance (anaesthetic requirement)</th><th>Acute</th><th>Chronic</th></tr></thead><tbody><tr><th>Opioids</th><td>↓</td><td>↑</td></tr><tr><th>Barbiturates</th><td>↓</td><td>↑</td></tr><tr><th>Alcohol</th><td>↓</td><td>↑</td></tr><tr><th>Cannabis</th><td>↓</td><td>0</td></tr><tr><th>Benzodiazepines</th><td>↓</td><td>↑</td></tr><tr><th>Amphetamines</th><td>↑*</td><td>↓</td></tr><tr><th>Cocaine</th><td>↑*</td><td>0</td></tr><tr><th>Phencyclidine</th><td>↓</td><td>?</td></tr></tbody></table></div>
<p>↓ decreases, ↑ increases, 0 no effect, ? unknown; * associated with marked sympathetic stimulation. [[K7 s. 1170]]</p>
<details class="kl09c-sinama"><summary>How are NMS, malignant hyperthermia and serotonin syndrome distinguished?</summary><p>NMS develops hours to weeks after starting antipsychotics, after abrupt withdrawal of Parkinson's medication, or after exposure to pethidine or metoclopramide, as a result of basal ganglia/hypothalamic dopamine blockade, and in severe form resembles malignant hyperthermia; the differential diagnosis includes serotonin syndrome, malignant hyperthermia, malignant catatonia and acute intoxication with substances such as cocaine. [[K7 s. 1169]]</p></details></section>

<section class="wrap blk ders-sec" id="kl09c-ekt"><h2>Case discussion · ECT physiology and contraindications</h2>
<div class="kl09c-olgu-bas"><p class="intro"><b>Case (K7 s. 1171):</b> A 64-year-old man with depression resistant to drug therapy is scheduled for electroconvulsive therapy (ECT). [[K7 s. 1171]]</p></div>
${kl09cSekil('ekt_faz', 'Biphasic course of heart rate during an ECT seizure', 'Select an intervention: watch how the parasympathetic bradycardia and sympathetic tachycardia phases change. [[K7 s. 1172–1174]]', 'The curve is schematic; the <30 beats/min threshold, the 30–60 s seizure target (green band: seizure end 30–60 s after the stimulus) and the sympathetic phase lasting “a few minutes” are from the book.')}
<p>The electroconvulsive shock is applied to one or both cerebral hemispheres; the pattern, amplitude and duration of the stimulus vary, and the aim is to produce a therapeutic generalised seizure lasting 30–60 seconds. [[K7 s. 1171]] Electrical stimuli are given until a therapeutic seizure occurs; a good therapeutic effect is generally not achieved until a total of 400–700 seizure seconds has been reached. [[K7 s. 1171]]</p>
<p>Because only one treatment is given per day, patients are usually scheduled for a course of treatment, typically two or three a week; progressive memory loss is common as the number of sessions increases, especially when the electrodes are placed bilaterally. [[K7 s. 1171]]</p>
<p>When the efficacy of ECT was first discovered, no drug was used to control the severe seizures, so musculoskeletal injuries were common, and when an NMB was given alone, patients could recall being awake and paralysed just before the shock; the routine use of general anaesthesia for amnesia and of an NMB to prevent injuries has revived interest in ECT (current mortality is 1 death per 10 000 treatments). [[K7 s. 1172]]</p>
<div class="cols"><div class="card"><h4>Biphasic autonomic response</h4><ul>
<li><b>1. Parasympathetic discharge.</b> Bradycardia (<30 beats/min and sometimes transient asystole) and increased secretions are seen. [[K7 s. 1172]]</li>
<li><b>2. Sympathetic discharge.</b> Hypertension and tachycardia typically lasting a few minutes then develop; arrhythmias and T-wave abnormalities may occur. [[K7 s. 1172]]</li>
<li><b>Pressure increases.</b> Cerebral blood flow, ICP, intragastric pressure and intraocular pressure transiently increase. [[K7 s. 1172]]</li></ul></div>
<div class="card"><h4>Contraindications</h4><ul>
<li><b>Contraindications.</b> Recent MI (generally <3 months), recent stroke (generally <1 month), intracranial mass or aneurysm, or raised ICP for any reason. [[K7 s. 1172]]</li>
<li><b>Relative contraindications.</b> Angina, poorly controlled heart failure, significant lung disease, bone fractures, severe osteoporosis, pregnancy, glaucoma and retinal detachment. [[K7 s. 1172]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="kl09c-ekt_yonetim"><h2>Anaesthetic choice, monitoring and pacemaker in ECT</h2>
<p class="intro">Because amnesia is needed only for the 1–5 minutes between injection of the neuromuscular blocker and seizure onset, small doses of short-acting induction agents with minimal effects on seizure threshold are chosen. [[K7 s. 1172–1173]]</p>
${kl09cSekil('ekt_ilac', 'ECT seizure duration: EEG and isolated arm', 'Select an agent: see how seizure duration on the raw EEG and in the arm with the tourniquet shortens or lengthens relative to the 30–60 s target. [[K7 s. 1172–1174]]', 'Seizure durations are schematic relative values; doses and directions are from the book.')}
${kl09cSekil('ekt_duzen', 'ECT preparation and isolated-arm tourniquet technique', 'Examine the patient positioning, the temporal/EEG electrodes and the arm isolated with a tourniquet before suxamethonium. [[K7 s. 1171–1174]]')}
<p>Because the seizure itself causes brief anterograde amnesia, somnolence and confusion, only a short-acting induction agent is needed; barbiturates, etomidate, benzodiazepines and propofol are anticonvulsant and raise the seizure threshold, so small doses should be used. [[K7 s. 1172–1173]] A rise in seizure threshold with each successive ECT session is commonly observed. [[K7 s. 1173]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Agent / method</th><th>Dose or role</th><th>Seizure duration and clinical note</th></tr></thead><tbody>
<tr><th>Methohexital</th><td>0.5–1 mg/kg (most often chosen) [[K7 s. 1173]]</td><td>Given after adequate preoxygenation; in very small doses it may increase seizure activity [[K7 s. 1173]]</td></tr>
<tr><th>Propofol</th><td>1–1.5 mg/kg [[K7 s. 1173]]</td><td>May be used, but higher doses reduce seizure duration [[K7 s. 1173]]</td></tr>
<tr><th>Benzodiazepine / etomidate / ketamine</th><td>Alternative induction agents [[K7 s. 1173]]</td><td>Benzodiazepines raise the threshold and shorten the duration; etomidate prolongs recovery; ketamine prolongs the duration but is generally not used because of delayed awakening, nausea, ataxia and hallucinations [[K7 s. 1173]]</td></tr>
<tr><th>Suxamethonium and ventilation</th><td>0.25–0.5 mg/kg [[K7 s. 1173]]</td><td>Provides neuromuscular blockade from the stimulus to the end of the seizure; controlled mask ventilation with a bag or circle system is needed until spontaneous breathing returns [[K7 s. 1173]]</td></tr>
<tr><th>Prolonging duration and monitoring</th><td>Hyperventilation; slow IV caffeine 125–250 mg [[K7 s. 1173]]</td><td>In addition to standard monitoring, convulsive activity can be observed on the raw EEG or in the arm isolated with a tourniquet before suxamethonium [[K7 s. 1173]]</td></tr>
<tr><th>Haemodynamic control</th><td>Atropine, glycopyrronium; GTN, nifedipine, α/β-blockers [[K7 s. 1173–1174]]</td><td>Glycopyrronium reduces secretions and bradycardia; atropine is given for an exaggerated parasympathetic response; high-dose esmolol (200 mg) may shorten seizure duration [[K7 s. 1173–1174]]</td></tr>
</tbody></table></div>
<p>Patients with a pacemaker can safely receive ECT; however, a magnet should be immediately available so that the pacemaker can be switched to fixed-rate pacing if necessary. [[K7 s. 1174]]</p>
<div class="note plain"><b>Atlas note.</b> The book recommends having a magnet ready to switch the pacemaker to fixed-rate pacing [[K7 s. 1174]]; the current recommendation is to assess the device characteristics and the patient's pacemaker dependence before ECT, bearing in mind that the response to a magnet varies with the type and programming of the device.</div>
<details class="kl09c-sinama"><summary>In a 64-year-old patient, if the seizure ends at 20 seconds at the first ECT, what would you review?</summary><p>Check whether the dose of the induction agent (especially propofol or a benzodiazepine) is higher than necessary and whether the patient is taking a high-dose β-blocker such as esmolol. [[K7 s. 1173–1174]] Hyperventilation or slow IV caffeine (125–250 mg) can help prolong the duration without increasing the electrical stimulus. [[K7 s. 1173]]</p></details></section>

<section class="wrap blk ders-sec" id="kl09c-p1"><h2>Part I · Multiple true–false</h2>
<p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl09c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl09c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl09c-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl09c-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A 64-year-old man scheduled for ECT because of depression resistant to drug therapy has long been taking amitriptyline and has had a permanent pacemaker fitted in recent months; in addition, a history of phenelzine use at another centre has been reported. [[K7 s. 1165–1167]][[K7 s. 1171–1174]] What do you ask about at preoperative assessment, and how do you plan the anaesthesia for ECT?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I ask about over-the-counter products taken alongside amitriptyline, including St John's wort. I check for contraindications such as recent MI (<3 months), stroke (<1 month), an intracranial mass or aneurysm, or raised ICP. I review the ECG for PR/QRS/QT prolongation. [[K7 s. 1165–1166]][[K7 s. 1172]]</li>
<li>Knowing that a patient with a pacemaker can receive ECT, I keep a magnet ready so that the device can be switched to fixed-rate pacing. [[K7 s. 1174]]</li>
<li>Taking cardiac reserve into account, I plan glycopyrronium premedication to reduce excessive secretions and bradycardia, and prepare atropine for an exaggerated parasympathetic response and glyceryl trinitrate, nifedipine or a low-dose β-blocker for the sympathetic discharge (knowing that high-dose esmolol will shorten the seizure). [[K7 s. 1173–1174]]</li>
<li>After adequate preoxygenation, I give methohexital (0.5–1 mg/kg) as a low-dose, short-acting induction agent and suxamethonium (0.25–0.5 mg/kg) for muscle relaxation until the end of the seizure; however, if there is active phenelzine use, I allow for a prolonged suxamethonium effect due to reduced plasma cholinesterase activity and strictly avoid pethidine and indirect vasopressors. [[K7 s. 1166–1167]][[K7 s. 1173]]</li>
<li>In addition to standard monitoring, I monitor the 30–60 s seizure on the raw EEG or in the arm isolated with a tourniquet before suxamethonium, and provide controlled mask ventilation until spontaneous breathing returns. [[K7 s. 1171]][[K7 s. 1173]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw the biphasic (parasympathetic → sympathetic) course of heart rate and blood pressure during ECT; mark on it the increases in CBF and in pressure (ICP, intragastric and intraocular pressures) in each phase and the anaesthetic/adjuvant interventions that lengthen and shorten seizure duration. [[K7 s. 1172–1174]]</div>
<h3>Additional questions</h3><ul><li>If hypotension develops during a procedure in a patient taking a TCA or MAOI, which vasopressor would you choose and with what approach?</li><li>If the patient with schizophrenia presented with high fever, muscle rigidity and a high CK, how would you distinguish NMS from serotonin syndrome and malignant hyperthermia?</li><li>Why does starting a thiazide diuretic or fluid restriction trigger toxicity in a patient taking lithium?</li><li>How do the haemodynamic risks differ between a trauma patient presenting for emergency surgery with acute cocaine intoxication and a chronic cocaine user?</li></ul></section>

<section class="wrap blk ders-sec" id="kl09c-ozet"><h2>Summary</h2><ul class="ozet">
<li>TCAs have anticholinergic effects and cause quinidine-like ECG changes. For hypotension, use a small dose of a direct-acting vasopressor instead of an indirect agent. Ask about all over-the-counter medicines, including St John's wort. [[K7 s. 1165–1166]]</li>
<li>Pethidine is not given to those taking MAO inhibitors (hyperthermia, seizures, coma); phenelzine may prolong the effect of suxamethonium, while St John's wort, MAOIs and pethidine increase the risk of serotonin syndrome, treated with cyproheptadine and supportive care. [[K7 s. 1167]]</li>
<li>The target range for lithium is 0.8–1.0 mEq/L; loop/thiazide diuretics and fluid restriction may trigger toxicity, and cardiac output measurement by lithium dilution is contraindicated. [[K7 s. 1167–1168]]</li>
<li>Antipsychotics are continued perioperatively (risk of QT prolongation, torsades and, with clozapine, granulocytopenia); in NMS the responsible agent is stopped and support, dantrolene or bromocriptine are considered. [[K7 s. 1168–1169]]</li>
<li>In acute intoxication or withdrawal, elective surgery is postponed; in unavoidable surgery withdrawal is prevented by substitution (benzodiazepine + vitamin B/folate in alcohol); acute cocaine may cause hypertension/arrhythmia and chronic cocaine hypotension. [[K7 s. 1169–1171]]</li>
<li>For a 30–60 s seizure in ECT, methohexital (0.5–1 mg/kg) and suxamethonium (0.25–0.5 mg/kg) are commonly chosen; the initial parasympathetic bradycardia is followed by sympathetic hypertension and tachycardia lasting a few minutes. [[K7 s. 1171–1173]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="09c"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/09b">← Neurodegenerative and demyelinating diseases, autonomic dysfunction and spinal cord injury</a><a href="#/dersler/klinik/10a">Next: Myasthenia gravis: pathophysiology, drug interactions and anaesthetic management →</a></nav></section>`
};
