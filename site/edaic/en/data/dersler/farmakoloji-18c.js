/* Farmakoloji · Bölüm 18 · Ders 18c: Antikonvülzanlar (K3 s. 289–294, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far18c-1'] = {
  no: 1, kok: 'Phenytoin and carbamazepine', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 289–290]]',
  onermeler: [
    { t: 'Phenytoin can safely be mixed with and infused in 5% dextrose solution.', d: false, n: 'False. It becomes gelatinous, so it is incompatible with 5% dextrose. [[K3 s. 289]]' },
    { t: 'Phenytoin shows zero-order kinetics just above the therapeutic range.', d: true, n: 'True. It undergoes saturable hepatic hydroxylation; the normal therapeutic level is 10–20 μg/mL. [[K3 s. 289]]' },
    { t: 'Metronidazole and isoniazid induce phenytoin metabolism and lower its plasma level.', d: false, n: 'False. Metronidazole, chloramphenicol and isoniazid inhibit phenytoin metabolism and can lead to toxic levels. [[K3 s. 289]]' },
    { t: 'The 10,11-epoxide metabolite of carbamazepine retains about 30% of the parent drug’s anticonvulsant activity.', d: true, n: 'True. Carbamazepine also strongly induces its own metabolism and hepatic enzymes. [[K3 s. 290]]' },
    { t: 'Carbamazepine causes marked osmotic diuresis and leads to hypovolaemia.', d: false, n: 'False. On the contrary, it can have an antidiuretic effect that leads to water retention. [[K3 s. 290]]' },
  ],
};
VERI.sorular['far18c-2'] = {
  no: 2, kok: 'Sodium valproate, lamotrigine and vigabatrin', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 290–292]]',
  onermeler: [
    { t: 'Sodium valproate is used in the treatment of absence (petit mal) seizures.', d: true, n: 'True. It is also used in the treatment of trigeminal neuralgia. [[K3 s. 290]]' },
    { t: 'Sodium valproate has no teratogenic effect and is not associated with neural tube defects in pregnancy.', d: false, n: 'False. It causes neural tube defects. [[K3 s. 290]]' },
    { t: 'The oral bioavailability of lamotrigine is 98% and its elimination half-life is 14 hours.', d: true, n: 'True. It is converted to an inactive metabolite by conjugation. [[K3 s. 291]]' },
    { t: 'The duration of action of vigabatrin is limited by its elimination half-life of about 6 hours.', d: false, n: 'False. The elimination half-life is 6 hours, but the duration of action is 24 hours; the mechanism is thought to be irreversible inhibition of GABA-transaminase. [[K3 s. 292]]' },
    { t: 'Vigabatrin reduces the phenytoin concentration by up to 25% by an unknown mechanism.', d: true, n: 'True. It is excreted unchanged in the urine. [[K3 s. 292]]' },
  ],
};
VERI.sorular['far18c-3'] = {
  no: 3, kok: 'Gabapentin and pregabalin', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 291–292]]',
  onermeler: [
    { t: 'Gabapentin and pregabalin are highly bound (90%) to plasma proteins.', d: false, n: 'False. Neither drug is bound to plasma proteins or metabolised. [[K3 s. 292]]' },
    { t: 'Gabapentin acts on the α₂δ subunit of voltage-gated Ca²⁺ channels in cortical neurones.', d: true, n: 'True. It also increases the synaptic GABA concentration and may have some NMDA antagonist activity. [[K3 s. 291]]' },
    { t: 'The oral bioavailability of pregabalin decreases as the dose increases.', d: false, n: 'False. Gabapentin has a bioavailability of ~60%, which falls as the dose increases. Pregabalin has a bioavailability of 90% regardless of dose. Food only delays its absorption. [[K3 s. 292]]' },
    { t: 'Like gabapentin, pregabalin markedly raises the synaptic GABA concentration.', d: false, n: 'False. Pregabalin binds to the α₂δ subunit of Ca²⁺ channels but does not appear to alter the synaptic GABA concentration. [[K3 s. 292]]' },
    { t: 'The oral bioavailability of gabapentin is about 60% and it is eliminated only by the kidneys.', d: true, n: 'True. The elimination half-life is 6 hours. [[K3 s. 292]]' },
  ],
};

const A18C_NAV = [
  ['klasik', 'Phenytoin & Carbamazepine'], ['valproat', 'Valproate, Phenobarbital & Benzodiazepines'],
  ['yeni', 'Lamotrigine & Vigabatrin'], ['gabapentinoid', 'Gabapentin & Pregabalin'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/18c'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 18 · Lesson 18c', baslik: 'Anticonvulsants',
  lede: 'To avoid drug interactions, and because a second agent rarely brings improvement, a single agent is used in epilepsy whenever possible; this lesson covers the classical and newer anticonvulsants. [[K3 s. 289–292]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A18C_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a18c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a18c-klasik">
  <h2>Phenytoin and carbamazepine</h2>
  <p class="intro">Both probably stabilise inactivated Na⁺ channels, preventing new action potentials, and induce hepatic enzymes (the Chapter 18 introduction is in <a href="#/dersler/farmakoloji/18a">18a</a>). [[K3 s. 289–290]]</p>
  <div class="viz"><div class="viz-head"><h3>Hepatic hydroxylation of phenytoin</h3></div><div data-viz="a18c_fenitoin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Hexagons represent phenytoin; the pocketed structures represent the enzymes that metabolise the drug. Molecule numbers are schematic. [[K3 s. 289]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag clin">Phenytoin</span><ul class="ozet" style="margin-top:8px">
      <li><b>Use.</b> Grand mal and partial seizures, trigeminal neuralgia, ventricular arrhythmias after TCA overdose. Given orally or IV; incompatible with 5% dextrose (becomes gelatinous). Because ~9% of patients are slow hydroxylators, monitoring blood levels helps guide individual dosing (therapeutic range 10–20 μg/mL). [[K3 s. 289]]</li>
      <li><b>Mechanism.</b> Stabilisation of the inactivated Na⁺ channel; it may also block transmitter release by reducing Ca²⁺ entry and may enhance the action of GABA. [[K3 s. 289]]</li>
      <li><b>Effects.</b> Idiosyncratic: acne, coarsening of the facial features, hirsutism, gum hyperplasia, folate-dependent megaloblastic anaemia, aplastic anaemia, rashes, peripheral neuropathy. Dose-related: ataxia, nystagmus, paraesthesia, vertigo, slurred speech; rapid undiluted IV injection is associated with hypotension and heart block. Teratogenicity: craniofacial anomalies, growth retardation, limb/cardiac defects, mental retardation. [[K3 s. 289]]</li>
      <li><b>Interaction.</b> Phenytoin induces mixed-function oxidases, increasing the metabolism of warfarin, benzodiazepines and oral contraceptives. Metronidazole, chloramphenicol and isoniazid inhibit phenytoin metabolism and cause toxicity. Carbamazepine and alcohol may induce phenytoin metabolism and lower its concentration. [[K3 s. 289]]</li>
    </ul></div>
    <div class="card"><span class="tag basic">Carbamazepine</span><ul class="ozet" style="margin-top:8px">
      <li><b>Use.</b> Also used in trigeminal neuralgia; its mode of action is similar to that of phenytoin; given orally or rectally. [[K3 s. 289]]</li>
      <li><b>Effects.</b> Headache, diplopia, ataxia, vomiting and drowsiness are common and often limit its use. An antidiuretic effect causes water retention; drug-induced hepatitis, rash (5–10%) and, rarely, agranulocytosis occur. [[K3 s. 290]]</li>
      <li><b>Teratogenicity.</b> Facial anomalies, intrauterine growth retardation, microcephaly and mental retardation (~1/300–2000 live births; the incidence increases with dose). [[K3 s. 290]]</li>
      <li><b>Interaction and kinetics.</b> Causes strong enzyme induction and autoinduction; when the two drugs are given together, phenytoin levels may rise or fall. Erythromycin may increase carbamazepine levels. It is converted to the 10,11-epoxide, which retains ~30% of the parent drug’s anticonvulsant activity, and is excreted in the urine as unconjugated metabolites. [[K3 s. 290]]</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The book lists phenytoin for ventricular arrhythmias caused by TCA overdose; because of the risk of additional Na⁺ channel blockade, current practice avoids phenytoin and prefers sodium bicarbonate.</div>
</section>

<section class="wrap blk ders-sec" id="a18c-valproat">
  <h2>Sodium valproate, phenobarbital and benzodiazepines</h2>
  <p class="intro">Sodium valproate acts on Na⁺ channels and central GABAergic pathways, and benzodiazepines act on the GABA-gated Cl⁻ channel; valproate is also used in absence (petit mal) seizures. [[K3 s. 290–291]]</p>
  <ul class="ozet">
    <li><b>Na⁺ channel.</b> Phenytoin, carbamazepine, valproate and lamotrigine. [[K3 s. 289–291]]</li>
    <li><b>GABA pathway.</b> Benzodiazepines enhance opening of the channel. Valproate appears to potentiate inhibitory pathways. Gabapentin increases synaptic GABA. Vigabatrin appears to inhibit the breakdown of GABA. [[K3 s. 290–292]]</li>
    <li><b>Ca²⁺ channel.</b> Gabapentin and pregabalin act on the α₂δ subunit. Phenytoin may also reduce Ca²⁺ entry into the neurone. [[K3 s. 289]] [[K3 s. 291–292]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Two different drug actions at Na⁺ and Cl⁻ channels</h3></div><div data-viz="a18c_mekanizma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic membrane section. The coloured hexagon represents the drug and the moving dots represent ions. [[K3 s. 289–292]]</p></div>
  <ul class="ozet">
    <li><b>Sodium valproate.</b> Used in various epilepsies (including absence) and trigeminal neuralgia; it appears to act by stabilising inactivated Na⁺ channels and potentiating central GABAergic pathways. [[K3 s. 290]] It is generally well tolerated; nausea, gastric irritation, pancreatitis, potentially fatal hepatotoxicity, thrombocytopenia, reduced platelet aggregation, transient hair loss and neural tube defects (teratogenicity) occur. [[K3 s. 290]]</li>
    <li><b>Phenobarbital and benzodiazepines.</b> The long-acting barbiturate phenobarbital is effective but limited by marked sedation; through enzyme induction it interacts with warfarin, oral contraceptives and other anticonvulsants. [[K3 s. 290–291]] In the emergency treatment of status epilepticus, benzodiazepines enhance GABA-mediated opening of the Cl⁻ channel (see <a href="#/dersler/farmakoloji/18a">18a</a>). [[K3 s. 291]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a18c-yeni">
  <h2>Lamotrigine and vigabatrin</h2>
  <p class="intro">Among the anticonvulsants used as adjunctive therapy, lamotrigine acts on the Na⁺ channels of excitatory neurones and vigabatrin on the GABA-degrading enzyme. [[K3 s. 291–292]]</p>
  <ul class="ozet">
    <li><b>Lamotrigine.</b> Oral bioavailability is 98%. It is converted to an inactive metabolite by conjugation. [[K3 s. 291]]</li>
    <li><b>Vigabatrin.</b> Excreted unchanged in the urine. [[K3 s. 292]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Half-life and duration of effect</h3></div><div data-viz="a18c_yeni"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The length of the lines shows the time elapsed from the start, in hours. [[K3 s. 291–292]]</p></div>
  <ul class="ozet">
    <li><b>Lamotrigine.</b> Used as adjunctive therapy for various seizure types in adults and children aged ≥2 years and as a mood stabiliser in bipolar disorder. It is chemically unrelated to the other anticonvulsants. [[K3 s. 291]] It inactivates voltage-sensitive Na⁺ channels in neurones that produce glutamate and aspartate (it may have other mechanisms). Hepatotoxicity, pancreatitis, nausea, life-threatening skin reactions and a few cases of neuroleptic malignant syndrome have been reported. [[K3 s. 291]]</li>
    <li><b>Vigabatrin.</b> Used as adjunctive therapy for complex partial seizures at up to 1.5 g per dose, 2 doses daily. [[K3 s. 292]] It is thought to inhibit GABA-transaminase irreversibly; although t½ is 6 h, the effect lasts 24 h, and it reduces the phenytoin level by up to 25% by an unknown mechanism. [[K3 s. 292]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a18c-gabapentinoid">
  <h2>Gabapentin, pregabalin and comparative pharmacokinetics</h2>
  <p class="intro">Gabapentin and pregabalin bind to the α₂δ subunit of cortical voltage-gated Ca²⁺ channels, are not protein bound and are excreted by the kidneys without being metabolised. [[K3 s. 291–292]]</p>
  <ul class="ozet">
    <li><b>Gabapentin.</b> Oral bioavailability is about 60% and decreases as the dose increases. [[K3 s. 292]]</li>
    <li><b>Pregabalin.</b> Oral bioavailability is 90% and does not change with dose. Food delays absorption. [[K3 s. 292]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How does synaptic GABA change at the same α₂δ target?</h3></div><div data-viz="a18c_gaba_preg"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic synapse section. The short lines in the cleft show the qualitative difference in GABA level. [[K3 s. 291–292]]</p></div>
  <ul class="ozet">
    <li><b>Gabapentin.</b> 900–1200 mg/day in focal seizures and 1800 mg/day in neuropathic pain (titrate the dose up when starting treatment and taper it when stopping); it has been used as premedication for postoperative pain. [[K3 s. 291]] In addition to its presynaptic α₂δ effect it increases synaptic GABA and may have NMDA antagonist activity. Viral infections are common. Ataxia, dizziness, fatigue, fever and psychiatric symptoms may also occur. [[K3 s. 291]]</li>
    <li><b>Pregabalin.</b> Used as adjunctive therapy for partial seizures in adults and also used for anxiety; it was designed to replace gabapentin. [[K3 s. 292]] It does not appear to change synaptic GABA; it frequently causes dizziness and drowsiness, and may also cause weight gain, confusion, ataxia, GI upset and erectile dysfunction. [[K3 s. 292]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Drug</th><th>Oral bioavailability</th><th>Protein binding</th><th>Metabolism / Excretion</th><th>t½</th></tr></thead>
    <tbody>
      <tr><td><b>Phenytoin</b></td><td>~90%</td><td>90%</td><td>Saturable hydroxylation (zero-order); autoinduction; urine</td><td>— [[K3 s. 289]]</td></tr>
      <tr><td><b>Carbamazepine</b></td><td>High (well absorbed)</td><td>~75%</td><td>10,11-epoxide (30% of parent drug activity); autoinduction; unconjugated metabolites excreted in urine</td><td>— [[K3 s. 290]]</td></tr>
      <tr><td><b>Sodium valproate</b></td><td>Well absorbed</td><td>~90%</td><td>Hepatic metabolism → metabolites (some active) excreted in urine</td><td>— [[K3 s. 290]]</td></tr>
      <tr><td><b>Lamotrigine</b></td><td>98%</td><td>—</td><td>Conjugation → inactive metabolite</td><td>14 h [[K3 s. 291]]</td></tr>
      <tr><td><b>Gabapentin</b></td><td>~60% (↓ with dose)</td><td>Not bound</td><td>Not metabolised (easy to use together with other drugs); renal only</td><td>6 h [[K3 s. 292]]</td></tr>
      <tr><td><b>Vigabatrin</b></td><td>—</td><td>—</td><td>Unchanged in urine (phenytoin ↓ 25%)</td><td>6 h [[K3 s. 292]]</td></tr>
      <tr><td><b>Pregabalin</b></td><td>90% regardless of dose (rapid absorption, delayed by food)</td><td>Not bound</td><td>Not metabolised; urine</td><td>— [[K3 s. 292]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="a18c-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far18c-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far18c-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far18c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a18c-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>A patient is on long-term phenytoin therapy. You plan to give additional intravenous phenytoin for seizure control. Describe the mechanism of action of phenytoin, its zero-order kinetics, its main drug interactions and the precautions for IV administration.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>It stabilises inactivated Na⁺ channels and so prevents new action potentials; it may reduce Ca²⁺ entry and enhance the action of GABA. [[K3 s. 289]]</li>
    <li>Because of saturable hepatic hydroxylation it shows zero-order kinetics just above the therapeutic range (10–20 μg/mL); ~9% are slow hydroxylators. [[K3 s. 289]]</li>
    <li>Oral bioavailability ~90%, protein binding 90%; by inducing hepatic mixed-function oxidases, it increases the metabolism of warfarin, benzodiazepines and oral contraceptives. [[K3 s. 289]]</li>
    <li>Metronidazole, chloramphenicol and isoniazid can inhibit its metabolism and cause toxicity; carbamazepine, alcohol and vigabatrin can lower its level. [[K3 s. 289–290]] [[K3 s. 292]]</li>
    <li>It is incompatible with 5% dextrose (gelatinous); rapid undiluted IV administration is associated with hypotension and heart block. [[K3 s. 289]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw the daily dose–plasma level curve for phenytoin; mark the 10–20 μg/mL therapeutic window and the steep rise after enzyme saturation. [[K3 s. 289]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> What are the haematological and teratogenic risks of sodium valproate? How do gabapentin and pregabalin differ in oral bioavailability? [[K3 s. 290]] [[K3 s. 292]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a18c-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>A single agent is used if possible; phenytoin (10–20 μg/mL) shows zero-order kinetics through saturable hydroxylation and is incompatible with 5% dextrose. [[K3 s. 289]]</li>
    <li>Carbamazepine is converted to the 10,11-epoxide with 30% activity, induces enzymes and may cause water retention through an antidiuretic effect. [[K3 s. 290]]</li>
    <li>Sodium valproate is used in absence seizures; it is associated with hepatotoxicity, thrombocytopenia and neural tube defects. [[K3 s. 290]]</li>
    <li>Lamotrigine (98% bioavailability, t½ 14 h) inactivates the Na⁺ channels of excitatory neurones; vigabatrin (t½ 6 h, effect 24 h) inhibits GABA-transaminase. [[K3 s. 291–292]]</li>
    <li>Gabapentin and pregabalin bind to the α₂δ subunit of Ca²⁺ channels, are not protein bound and are excreted by the kidneys without being metabolised. [[K3 s. 291–292]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="18c"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/18b">← 18b · Antidepressants</a><a href="#/dersler/farmakoloji/19a">Next: 19a · Physiology of nausea and vomiting and dopamine antagonists →</a></nav>
</section>`,
};
