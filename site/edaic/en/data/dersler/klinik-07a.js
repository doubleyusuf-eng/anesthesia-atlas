VERI.sorular = VERI.sorular || {};
VERI.sorular['kl07a-1'] = {
  no: 1,
  kagit: 'Paper B · Clinical anaesthesia',
  kok: 'Regarding the effects of volatile anaesthetics and nitrous oxide on cerebral physiology:',
  kaynak: '[[K7 s. 1087–1090]]',
  onermeler: [
    {
      t: 'Giving a volatile anaesthetic above the dose that makes the EEG isoelectric further reduces the cerebral metabolic rate.',
      d: false,
      n: 'Anaesthetic doses above those that make the EEG isoelectric produce no further reduction in the cerebral metabolic rate. [[K7 s. 1087]]'
    },
    {
      t: 'To prevent the rise in cerebral blood flow that can occur with halothane, hyperventilation must be started before halothane is administered.',
      d: true,
      n: 'Halothane-related rises in CBF are prevented only if hyperventilation is started before halothane; with the other volatile agents, concurrent hyperventilation is sufficient. [[K7 s. 1088]]'
    },
    {
      t: 'In focal cerebral ischaemia, volatile anaesthetics divert blood flow from normal areas to ischaemic areas.',
      d: false,
      n: 'Because the arterioles in ischaemic areas are already maximally dilated, volatile agents produce vasodilatation only in normal areas and may steal blood away from ischaemic areas towards normal areas. [[K7 s. 1089]]'
    },
    {
      t: 'Isoflurane facilitates cerebrospinal fluid absorption, whereas halothane impedes it.',
      d: true,
      n: 'Halothane impedes CSF absorption and slows its formation minimally, whereas isoflurane facilitates CSF absorption. [[K7 s. 1089]]'
    },
    {
      t: 'When nitrous oxide is given together with intravenous agents, it has minimal effects on cerebral blood flow, metabolism and intracranial pressure.',
      d: true,
      n: 'Nitrous oxide alone may cause cerebral vasodilatation and raise ICP, but its effects are minimal when combined with IV agents. [[K7 s. 1090]]'
    }
  ]
};
VERI.sorular['kl07a-2'] = {
  no: 2,
  kagit: 'Paper B · Clinical anaesthesia',
  kok: 'Regarding the effects of intravenous induction agents and ketamine on the brain:',
  kaynak: '[[K7 s. 1090–1093]]',
  onermeler: [
    {
      t: 'Barbiturates reduce the cerebral metabolic rate homogeneously in all regions of the brain and produce a maximum reduction of about 50% when the EEG becomes isoelectric.',
      d: true,
      n: 'Unlike isoflurane, barbiturates reduce the metabolic rate homogeneously throughout the brain and produce a maximum reduction of about 50% when the EEG becomes isoelectric. [[K7 s. 1090]]'
    },
    {
      t: 'Etomidate depresses metabolism in the brainstem more than in the cerebral cortex.',
      d: false,
      n: 'The effect of etomidate on CMRO₂ is not homogeneous; it affects the cortex more than the brainstem. [[K7 s. 1091]]'
    },
    {
      t: 'In some patients with an intracranial tumour, giving an opioid may raise intracranial pressure through reflex cerebral vasodilatation due to a sudden fall in blood pressure.',
      d: true,
      n: 'Opioids have minimal effects at normocapnia, but if sudden hypotension develops, reflex cerebral vasodilatation may raise CBV and ICP. [[K7 s. 1091]]'
    },
    {
      t: 'Because propofol is associated with dystonic movements, it has no anticonvulsant activity.',
      d: false,
      n: 'Although propofol has been associated with dystonic and choreiform movements, it has marked anticonvulsant activity. [[K7 s. 1091]]'
    },
    {
      t: 'When ketamine is given with propofol or a benzodiazepine under controlled ventilation, it markedly raises intracranial pressure in a neurological patient.',
      d: false,
      n: 'Although ketamine alone may raise ICP, it does not raise ICP when given with propofol or a benzodiazepine under controlled ventilation. [[K7 s. 1092]]'
    }
  ]
};
VERI.sorular['kl07a-3'] = {
  no: 3,
  kagit: 'Paper B · Clinical anaesthesia',
  kok: 'Regarding anaesthetic adjuvants, vasoactive drugs and neuromuscular blockers:',
  kaynak: '[[K7 s. 1094–1095]]',
  onermeler: [
    {
      t: 'With normal autoregulation and an intact blood–brain barrier, vasopressors markedly increase cerebral blood flow when the mean arterial pressure is within the range of 80–120 mmHg.',
      d: false,
      n: 'With intact autoregulation and BBB, vasopressors increase CBF only when MAP is below 50–60 mmHg or above 150–160 mmHg. [[K7 s. 1094]]'
    },
    {
      t: 'Intravenous lidocaine reduces cerebral blood flow by increasing cerebral vascular resistance, without marked systemic haemodynamic effects.',
      d: true,
      n: 'The main advantage of IV lidocaine is that it lowers CBF by increasing cerebral vascular resistance without other marked haemodynamic effects. [[K7 s. 1094]]'
    },
    {
      t: 'When the blood–brain barrier is impaired, central β₁-receptor stimulation increases the cerebral metabolic rate and blood flow.',
      d: true,
      n: 'When the BBB is impaired, the effect of β-adrenergic agents on the brain increases, and central β₁ stimulation raises CMRO₂ and CBF; β-blockers, by contrast, have no direct effect. [[K7 s. 1094]]'
    },
    {
      t: 'Even when vasodilators lower systemic blood pressure, cerebral blood flow is generally maintained, and a rise in cerebral blood volume may raise intracranial pressure.',
      d: true,
      n: 'Because vasodilators cause cerebral vasodilatation, CBF is maintained or may increase even when BP falls; the increased CBV raises ICP with low compliance. [[K7 s. 1094]]'
    },
    {
      t: 'Most rises in intracranial pressure following administration of a neuromuscular blocker are due to the hypertensive response to laryngoscopy and intubation during light anaesthesia.',
      d: true,
      n: 'NMBs have no direct effect on the brain; suxamethonium raises ICP minimally, and the main increases result from the hypertensive response to intubation during light anaesthesia and from hypoxaemia/hypercapnia during apnoea. [[K7 s. 1095]]'
    }
  ]
};

const KL07A_NAV = [
  ['volatil', 'Volatile agents and N₂O'],
  ['iv', 'IV induction agents'],
  ['ketamin', 'Ketamine and adjuvants'],
  ['vazo', 'Vasoactive drugs and NMBs'],
  ['p1', 'Part I'],
  ['p2', 'Part II'],
  ['ozet', 'Summary']
];

function kl07aSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl07a_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/07a'] = {
  grup: 'dersler',
  eyebrow: 'Clinical · Chapter 7 · Lesson 07a',
  baslik: 'Effects of inhalational and intravenous anaesthetics on cerebral physiology',
  lede: 'Although most general anaesthetics lower brain energy consumption by reducing electrical activity, their effects on cerebral blood flow, autoregulation, CSF dynamics and intracranial pressure vary with the agent and the clinical circumstances. [[K7 s. 1086–1095]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL07A_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl07a-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl07a-volatil"><h2>Volatile anaesthetics and nitrous oxide</h2>
<p class="intro">Most general anaesthetics have a favourable effect on brain energy consumption by suppressing electrical activity, but volatile agents alter the metabolism–flow balance through concentration-dependent cerebral vasodilatation. [[K7 s. 1086–1088]]</p>
${kl07aSekil('volatil', 'Autoregulation curve of volatile agents (Figure 26–8), CMRO₂ and CBF response', 'Select a volatile agent and use the MAC and PaCO₂ sliders to watch the sloping of the autoregulation plateau, arteriolar diameter and the CSF effect. [[K7 s. 1087–1089]]', 'MAP–CBF curve family based on Figure 26–8; exact figures from the book: isoflurane reduces CMRO₂ by up to 50%, halothane by <25%; at equivalent MAC, halothane increases CBF by up to 200%, isoflurane/desflurane by 20%; CBV rises 10–12% [[K7 s. 1087–1089]].')}
<p>The basic principles of cerebral autoregulation, the CO₂ response and the Monro–Kellie doctrine are covered in the physiology lessons; here, the clinical changes produced by each agent alone are summarised. [[K7 s. 1086]] <a href="#/dersler/fizyoloji/48">Cerebral blood flow →</a> · <a href="#/dersler/fizyoloji/49">Intracranial pressure and Monro–Kellie →</a></p>
<p>The effect of a single agent is complicated by concurrently administered drugs, surgical stimulation, intracranial compliance, blood pressure and arterial CO₂ tension; for example, hypocapnia attenuates the expected rises in cerebral blood flow (CBF) and intracranial pressure (ICP) with ketamine and volatile agents. [[K7 s. 1086]]</p>
<h3>CMRO₂, CBF and autoregulation with volatile agents</h3>
<ul>
<li><b>Cerebral metabolic rate (CMRO₂, CMR).</b> Halothane, desflurane, sevoflurane and isoflurane produce a concentration-dependent reduction in CMRO₂. [[K7 s. 1087]] Isoflurane produces the greatest maximal depression (reduction of up to 50%); the effect of desflurane and sevoflurane is nearly the same as isoflurane, and that of halothane is the least (&lt;25% reduction). [[K7 s. 1087]] Going above the doses that make the EEG isoelectric produces no additional reduction in CMRO₂. [[K7 s. 1087]]</li>
<li><b>CBF, cerebral blood volume (CBV) and autoregulation.</b> At normocapnia, volatile agents dilate cerebral vessels and impair autoregulation in a dose-dependent manner: from low to high dose, the autoregulation plateau becomes progressively sloped and then disappears. [[K7 s. 1087–1088]] Halothane, which has the strongest effect, almost completely abolishes autoregulation at concentrations above 1% and increases blood flow diffusely in all regions of the brain. [[K7 s. 1088]] At equivalent MAC and blood pressure, halothane increases CBF by up to 200%, whereas isoflurane and desflurane increase it by 20%; sevoflurane is the agent producing the least cerebral vasodilatation. [[K7 s. 1088]]</li>
<li><b>Time dependence and CBV.</b> With continuous administration (2–5 hours), CBF begins to return to normal. [[K7 s. 1088]] Increases in CBV (10–12%) generally parallel the increase in CBF, but the relationship may be non-linear; this volume increase may markedly raise ICP in patients with reduced intracranial compliance. [[K7 s. 1089]]</li>
<li><b>CO₂ response and timing of hyperventilation.</b> The CO₂ response of the cerebral vessels is generally preserved with all volatile agents, and hypocapnia can attenuate the initial rises in CBF and CBV. [[K7 s. 1088–1089]] The rise in CBF due to halothane is prevented only if hyperventilation is started <em>before</em> halothane, whereas with the other volatile agents, concurrent hyperventilation can prevent rises in CBF and ICP. [[K7 s. 1088]]</li>
</ul>
<div class="cols">
<div class="card"><h4>Luxury perfusion and circulatory steal</h4><p>Volatile agents do not completely uncouple CBF and CMRO₂, but they alter the relationship: increased CBF despite reduced metabolic demand creates <b>luxury perfusion</b>, which may be beneficial in global ischaemia. [[K7 s. 1089]] In focal ischaemia, by contrast, flow cannot increase in the ischaemic region, whose arterioles are already maximally dilated, and the increased flow in normal areas may lead to the harmful phenomenon of <b>circulatory steal</b>, diverting blood from the ischaemic region to normal areas. [[K7 s. 1089]]</p></div>
<div class="card"><h4>CSF dynamics, net ICP and nitrous oxide</h4><p>Halothane impedes CSF absorption and slows its formation minimally; isoflurane, by contrast, facilitates CSF absorption, which is a favourable effect. [[K7 s. 1089]] The net effect of volatile agents on ICP is the result of the immediate change in CBV, delayed CSF dynamics and PaCO₂. [[K7 s. 1089]] <b>Nitrous oxide (N₂O)</b> alone may raise ICP through cerebral vasodilatation; its effects are minimal when combined with IV agents, but when added to a volatile agent it may theoretically increase CBF further. [[K7 s. 1089–1090]]</p></div>
</div></section>

<section class="wrap blk ders-sec" id="kl07a-iv"><h2>Intravenous induction agents</h2>
<p class="intro">With the exception of ketamine, all intravenous anaesthetics reduce CMRO₂ and CBF or affect them very little; with some exceptions, flow changes parallel the metabolic rate; cerebral autoregulation and CO₂ reactivity are preserved with all IV agents. [[K7 s. 1090]]</p>
${kl07aSekil('iv', 'Regional cerebral metabolism, vascular flow and Table 26–1 profile of IV agents', 'Select an IV agent to examine cortical/brainstem metabolism, arteriolar flow in normal and ischaemic areas, and the direction of change for each variable in Table 26–1. [[K7 s. 1087, 1090–1094]]', 'The brain and vessel cross-section is schematic; directions are from Table 26–1 [[K7 s. 1087]].')}
<p>As seen in the figure, barbiturates, etomidate and propofol suppress metabolism and lower ICP by vasoconstriction, but they differ in the regional distribution of their effects, CSF dynamics and seizure threshold. [[K7 s. 1090–1091]]</p>
<ul>
<li><b>Barbiturates.</b> Have four main effects on the central nervous system: hypnosis, CMRO₂ depression, reduced CBF through increased cerebral vascular resistance, and anticonvulsant activity. [[K7 s. 1090]] They reduce CMRO₂ and CBF in a dose-dependent manner until an isoelectric EEG is produced (maximum CMRO₂ reduction about 50%; additional doses produce no further reduction). [[K7 s. 1090]] Unlike isoflurane, they suppress metabolism homogeneously throughout the brain, and because they reduce CMRO₂ slightly more than CBF (as long as CPP is maintained), metabolic supply exceeds demand. [[K7 s. 1090]] Because areas of ischaemic vasomotor paralysis are already maximally dilated, vasoconstriction develops only in normal areas and diverts flow from normal to ischaemic areas; they also reduce ICP very effectively by facilitating CSF absorption and lowering CBV and CBF, and their anticonvulsant properties are an additional advantage in neurosurgical patients at increased risk of seizures. [[K7 s. 1090]]</li>
<li><b>Propofol.</b> Reduces CBF and CMRO₂ like barbiturates and etomidate; although dystonic and choreiform movements have been reported, it has marked anticonvulsant activity. [[K7 s. 1091]] Its short elimination half-life makes it useful in neuroanaesthesia; it is by far the most commonly used induction agent in neuroanaesthesia and is widely used for maintenance with total intravenous anaesthesia (TIVA) in patients with intracranial hypertension or at risk of it. [[K7 s. 1091]]</li>
<li><b>Etomidate.</b> Reduces CMRO₂, CBF and ICP very similarly to barbiturates, but its effect on CMRO₂ is not homogeneous (it affects the cortex more than the brainstem), and it decreases CSF production and increases its absorption. [[K7 s. 1091]] Although frequent myoclonic movements are seen on induction, no seizure activity is seen on the EEG in normal individuals; nevertheless, because of reports of seizures, it is better avoided in patients with a history of epilepsy. [[K7 s. 1091]]</li>
<li><b>Benzodiazepines.</b> Reduce CBF and CMRO₂ less than barbiturates, etomidate and propofol, and have useful anticonvulsant properties. [[K7 s. 1091]] With its short half-life, midazolam is the benzodiazepine of choice in neuroanaesthesia, but when used as an induction agent it may cause a fall in blood pressure and CPP and delayed emergence. [[K7 s. 1091–1092]]</li>
<li><b>Opioids.</b> Their effects on CBF, CMRO₂ and ICP are generally minimal unless PaCO₂ rises because of respiratory depression. [[K7 s. 1091]] A rise in ICP after opioids has been reported in some patients with intracranial tumours; the mechanism is an increase in intracranial blood volume and ICP through reflex cerebral vasodilatation secondary to a sudden fall in blood pressure. [[K7 s. 1091]] Regardless of the opioid chosen, marked hypotension may compromise cerebral perfusion pressure (CPP). [[K7 s. 1091]]</li>
</ul>
<p>Comparative cerebral effects of anaesthetics (Table 26–1; ↑ increase, ↓ decrease, ± little or no change, ? unknown). [[K7 s. 1087]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Agent</th><th>CMR</th><th>CBF</th><th>CSF production</th><th>CSF absorption</th><th>CBV</th><th>ICP</th><th>Note</th></tr></thead><tbody>
<tr><th>Halothane</th><td>↓↓</td><td>↑↑↑</td><td>↓</td><td>↓</td><td>↑↑</td><td>↑↑</td><td>Autoregulation almost lost at &gt;1%; CBF ↑ up to 200%; prior hyperventilation required [[K7 s. 1088]]</td></tr>
<tr><th>Isoflurane</th><td>↓↓↓</td><td>↑</td><td>±</td><td>↑</td><td>↑↑</td><td>↑</td><td>Greatest maximal CMR reduction (up to 50%); CBF ↑ 20% [[K7 s. 1087–1088]]</td></tr>
<tr><th>Desflurane</th><td>↓↓↓</td><td>↑</td><td>↑</td><td>↓</td><td>↑</td><td>↑</td><td>CMR effect close to isoflurane; CBF ↑ 20% [[K7 s. 1087–1088]]</td></tr>
<tr><th>Sevoflurane</th><td>↓↓↓</td><td>↑</td><td>?</td><td>?</td><td>↑</td><td>↑</td><td>Least cerebral vasodilatation [[K7 s. 1088]]</td></tr>
<tr><th>Nitrous oxide</th><td>↑</td><td>↑</td><td>±</td><td>±</td><td>±</td><td>↑</td><td>Minimal effect with IV agents; CBF theoretically ↑ if added to a volatile [[K7 s. 1090]]</td></tr>
<tr><th>Barbiturates</th><td>↓↓↓↓</td><td>↓↓↓</td><td>±</td><td>↑</td><td>↓↓</td><td>↓↓↓</td><td>≈50% homogeneous CMR reduction; diverts flow to the ischaemic area [[K7 s. 1090]]</td></tr>
<tr><th>Etomidate</th><td>↓↓↓</td><td>↓↓</td><td>±</td><td>↑</td><td>↓↓</td><td>↓↓</td><td>Cortex > brainstem; CSF production ↓ in the text; avoid in epilepsy [[K7 s. 1091]]</td></tr>
<tr><th>Propofol</th><td>↓↓↓</td><td>↓↓↓↓</td><td>?</td><td>?</td><td>↓↓</td><td>↓↓</td><td>Anticonvulsant; most commonly used induction agent in neuroanaesthesia [[K7 s. 1091]]</td></tr>
<tr><th>Benzodiazepines</th><td>↓↓</td><td>↓</td><td>±</td><td>↑</td><td>↓</td><td>↓</td><td>Midazolam preferred; CPP ↓ on induction, emergence may be delayed [[K7 s. 1091–1092]]</td></tr>
<tr><th>Ketamine</th><td>±</td><td>↑↑</td><td>±</td><td>↓</td><td>↑↑</td><td>↑↑</td><td>CBF ↑ 50–60%; ICP does not rise with controlled ventilation + propofol/BZD [[K7 s. 1092]]</td></tr>
<tr><th>Opioids</th><td>±</td><td>±</td><td>±</td><td>↑</td><td>±</td><td>±</td><td>Minimal effect unless PaCO₂ ↑ or sudden BP ↓ [[K7 s. 1091]]</td></tr>
<tr><th>Lidocaine</th><td>↓↓</td><td>↓↓</td><td>?</td><td>?</td><td>↓↓</td><td>↓↓</td><td>CBF ↓ without marked haemodynamic effects [[K7 s. 1094]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl07a-ketamin"><h2>Ketamine and anaesthetic adjuvants</h2>
<p class="intro">Ketamine is the only intravenous anaesthetic that dilates cerebral vessels and increases CBF; however, its effect on ICP varies with the accompanying IV agents and controlled ventilation, and NMDA blockade may provide neuroprotection. [[K7 s. 1092–1093]]</p>
${kl07aSekil('ketamin', 'NMDA blockade by ketamine at the synapse (Figure 26–9) and the ICP context', 'Select a view to follow excess Ca²⁺ influx in injury, the cascade of NMDA blockade with ketamine, and the effect on ICP when used alone versus in combination. [[K7 s. 1092–1093]]', 'The synapse/organelle drawing and steps (1–8, *S(+)-ketamine advantages) are based on Figure 26–9 [[K7 s. 1093]].')}
<p>Ketamine alone increases CBF by 50–60%; total CMRO₂ does not change because selective activation in limbic and reticular areas is partly balanced by depression in somatosensory and auditory areas. [[K7 s. 1092]] Seizure activity has been described in thalamic and limbic areas; its ability to impede CSF absorption without affecting formation, combined with the rise in CBF and CBV, may markedly raise ICP in patients with reduced intracranial compliance. [[K7 s. 1092]]</p>
<p>By contrast, when given with propofol or a benzodiazepine under controlled ventilation, it does not raise ICP in patients with neurological disorders, and in traumatic brain injury it has been used without harmful effects on ICP despite theoretical concerns. [[K7 s. 1092]] By blocking the overstimulation of NMDA receptors by the glutamate that increases in brain injury, it reduces Ca²⁺ influx and the non-physiological overactivation of postsynaptic density proteins and protein kinases; thus metabolism and the mitochondrial transmembrane potential are preserved. [[K7 s. 1092–1093]] As a result, pathological activation of transcription factors decreases, levels of proteins involved in apoptosis fall and DNA fragmentation decreases, while both synaptic proteins and the growth proteins that indicate regeneration in adult neurons increase, supporting cell survival, cellular integrity and synaptic integrity (S(+)-ketamine shows superiority at several steps). [[K7 s. 1093]]</p>
<h3>Anaesthetic adjuvants and antagonists</h3>
<div class="cols">
<div class="card"><h4>IV lidocaine and dexmedetomidine</h4><ul>
<li><b>Intravenous lidocaine.</b> Lowers CMRO₂, CBF and ICP to a lesser extent than other agents; its main advantage is that it reduces CBF by increasing cerebral vascular resistance without marked haemodynamic side effects. [[K7 s. 1094]] It may have neuroprotective effects and, in some centres, is given as an infusion in addition to general anaesthesia to reduce opioid requirements. [[K7 s. 1094]]</li>
<li><b>Dexmedetomidine.</b> Reduces both CBF and CMRO₂. [[K7 s. 1094]]</li>
</ul></div>
<div class="card"><h4>Droperidol and reversal agents</h4><ul>
<li><b>Droperidol.</b> Has little or no effect on CMRO₂ and minimally reduces CBF; although it was once one of the cornerstones of neuroanaesthesia with opioids, the risk of QT prolongation and fatal arrhythmia has limited its use. [[K7 s. 1094]]</li>
<li><b>Naloxone and flumazenil.</b> Reversal of opioids with naloxone or of benzodiazepines with flumazenil may reverse the beneficial reductions in CBF and CMRO₂ and may precipitate withdrawal in chronic users. [[K7 s. 1094]]</li>
</ul></div>
</div><div class="viz"><div class="viz-head"><h3>NMDA channel at the synapse</h3></div><div data-viz="kl07a_ketamin_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl07a-vazo"><h2>Vasopressors, vasodilators and neuromuscular blockers</h2>
<p class="intro">The effects of vasoactive drugs and neuromuscular blockers on the brain depend on the integrity of autoregulation, the state of the blood–brain barrier (BBB), the change in blood pressure and the intubation response. [[K7 s. 1094–1095]]</p>
${kl07aSekil('vazo', 'MAP, cerebral arteriole, blood–brain barrier (BBB) and NMB response', 'By changing the clinical situation and the MAP slider, observe the 50–60 / 150–160 mmHg limits, BBB permeability and how intubation and apnoea affect ICP. [[K7 s. 1094–1095]]', 'Schematic MAP–CBF curve and BBB cross-section; the 50–60 and 150–160 mmHg limits are from the book [[K7 s. 1094–1095]].')}
<p>As seen in the graph, when autoregulation and the BBB are intact, vasopressor-induced changes in MAP within the middle of the autoregulatory range do not alter CBF, whereas with loss of autoregulation or BBB damage, the same agents directly change CBF and metabolism. [[K7 s. 1094]]</p>
<ul>
<li><b>Vasopressors.</b> When autoregulation is normal and the BBB is intact, vasopressors increase CBF only when mean arterial pressure is below 50–60 mmHg or above 150–160 mmHg. [[K7 s. 1094]] If autoregulation is absent, they increase CBF by raising CPP, and CMRO₂ generally changes in parallel with flow. [[K7 s. 1094]] When the BBB is impaired, the effect of β-adrenergic agents on the brain is enhanced, and central β₁-receptor stimulation raises CMRO₂ and CBF; β-adrenergic blockers, by contrast, generally have no direct effect on CMRO₂ or CBF. [[K7 s. 1094]] An excessive rise in blood pressure with any agent may impair the BBB, and falls in cardiac output also reduce CBF. [[K7 s. 1094]]</li>
<li><b>Vasodilators.</b> In the absence of hypotension, most vasodilators increase CBF in a dose-dependent manner by causing cerebral vasodilatation; even when they lower blood pressure, CBF is generally maintained and may even increase. [[K7 s. 1094]] The resulting rise in CBV may raise ICP in patients with reduced intracranial compliance. [[K7 s. 1094]]</li>
<li><b>Neuromuscular blockers (NMBs).</b> They have no direct effects on the brain but may produce important secondary effects: hypertension and histamine-mediated cerebral vasodilatation raise ICP, whereas systemic hypotension due to histamine release or ganglion blockade lowers CPP. [[K7 s. 1095]] Suxamethonium may cause a small rise in ICP that is usually clinically unimportant; although a small defasciculating dose of a nondepolarising NMB appears to attenuate this rise, it is considered unnecessary. [[K7 s. 1095]] Most rises in ICP after NMBs result from the hypertensive response to laryngoscopy and tracheal intubation during light anaesthesia, or from hypercapnia or hypoxaemia caused by prolonged apnoea. [[K7 s. 1095]]</li>
</ul><div class="viz"><div class="viz-head"><h3>Blood–brain barrier integrity</h3></div><div data-viz="kl07a_vazo_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl07a-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl07a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl07a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl07a-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl07a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A craniotomy is planned in an adult with reduced intracranial compliance due to a supratentorial mass and a history of seizures. [[K7 s. 1089–1091]] How would you manage cerebral blood flow and intracranial pressure during induction of anaesthesia, airway management and maintenance?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>For induction, I prefer propofol or a barbiturate, which reduce ICP and CMRO₂; because of the history of epilepsy, I avoid etomidate, with its myoclonus and reports of seizures. [[K7 s. 1090–1091]]</li>
<li>Knowing that opioids have minimal effects at normocapnia, but that sudden hypotension may cause reflex cerebral vasodilatation and a fall in CPP, I maintain blood pressure. [[K7 s. 1091]]</li>
<li>Anticipating that during laryngoscopy and intubation, ICP is acutely raised not so much by the NMB itself as by the hypertensive response in light anaesthesia and by apnoeic hypercapnia/hypoxaemia, I ensure adequate depth of anaesthesia and normocapnia. [[K7 s. 1095]]</li>
<li>With a risk of intracranial hypertension, propofol TIVA is commonly chosen; if a volatile agent is to be used, I use sevoflurane, which produces the least vasodilatation, or isoflurane, which facilitates CSF absorption, at low–moderate concentration with concurrent hyperventilation, and I avoid halothane. [[K7 s. 1088–1091]]</li>
<li>With vasoactive drugs, I keep MAP between 50–60 and 150–160 mmHg when autoregulation is intact; I bear in mind that an excessive rise in blood pressure may impair the BBB, and that even vasodilators, which can cause hypotension, may raise ICP by increasing CBV. [[K7 s. 1094]]</li>
</ol>
<div class="note"><b>Draw / Explain.</b> Sketch the mean arterial pressure–CBF autoregulation curves at low, medium and high doses of volatile anaesthetics to show how the plateau progressively shortens and becomes sloped (pressure-dependent), and explain the loss of autoregulation at concentrations of halothane &gt;1% and the need for prior hyperventilation. [[K7 s. 1088]]</div>
<h3>Additional questions</h3><ul>
<li>What are the opposing effects of isoflurane and thiopental on the distribution of regional blood flow in focal cerebral ischaemia? [[K7 s. 1089–1090]]</li>
<li>Under what conditions does ketamine not raise ICP in a patient with a neurological disorder, and which protective pathways may it influence through the NMDA receptor? [[K7 s. 1092–1093]]</li>
<li>What are the effects of intravenous lidocaine and dexmedetomidine on cerebral blood flow, and what risk is involved in reversing the effect of an opioid or benzodiazepine with antagonists? [[K7 s. 1094]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl07a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Volatile agents reduce CMRO₂ down to the limit of an isoelectric EEG (isoflurane ≤50%, halothane &lt;25%) but increase CBF (halothane up to 200%, isoflurane/desflurane 20%, sevoflurane least) and impair autoregulation in a dose-dependent manner. [[K7 s. 1087–1088]]</li>
<li>The CO₂ response is preserved with volatile agents; with halothane, hyperventilation must be started beforehand, whereas with the others concurrent hyperventilation is sufficient; although N₂O alone causes vasodilatation, its effect is minimal with IV agents. [[K7 s. 1088–1090]]</li>
<li>Barbiturates, propofol and etomidate lower CMRO₂, CBF and ICP; barbiturates divert flow to the ischaemic area by vasoconstriction in normal areas, while etomidate is avoided with a history of epilepsy. [[K7 s. 1090–1091]]</li>
<li>Ketamine increases CBF by 50–60% and may impede CSF absorption, but it does not raise ICP with propofol or a benzodiazepine under controlled ventilation, and it may provide neuroprotection through NMDA blockade. [[K7 s. 1092–1093]]</li>
<li>IV lidocaine lowers CBF without marked haemodynamic effects, dexmedetomidine reduces CBF and CMRO₂; naloxone and flumazenil, however, may reverse the beneficial falls in CBF/CMRO₂. [[K7 s. 1094]]</li>
<li>The response to vasoactive drugs and NMBs depends on autoregulation, the BBB and depth of anaesthesia: with BBB damage, central β₁ stimulation raises CMRO₂ and CBF, and rises in ICP after NMBs are mostly due to the hypertensive response to laryngoscopy during light anaesthesia. [[K7 s. 1094–1095]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="07a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/06d">← Lung transplantation, oesophageal surgery and mediastinal mass</a><a href="#/dersler/klinik/07b">Next: Cerebral ischaemia, brain protection strategies and electrophysiological monitoring →</a></nav></section>`
};
