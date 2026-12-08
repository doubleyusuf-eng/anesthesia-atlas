/* Farmakoloji · Bölüm 18 · Ders 18b: Antidepresanlar (K3 s. 284–289, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far18b-1'] = {
  no: 1, kok: 'Tricyclic antidepressants (TCAs) and overdose', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 285–286]]',
  onermeler: [
    { t: 'Tricyclic antidepressants competitively block the neuronal uptake of noradrenaline and serotonin (uptake 1).', d: true, n: 'True. They increase the transmitter concentration in the synapse; the antidepressant effect may take up to 2 weeks. [[K3 s. 285]]' },
    { t: 'The antidepressant effect develops fully on the day synaptic neurotransmitter levels rise.', d: false, n: 'False. The antidepressant effect may take up to 2 weeks to appear. [[K3 s. 285]]' },
    { t: 'In TCA overdose, ventricular arrhythmias are more likely if the QRS duration exceeds 0.16 seconds.', d: true, n: 'True. Seizures are associated with a QRS duration over 0.1 s and ventricular arrhythmias with a QRS duration over 0.16 s. [[K3 s. 285–286]]' },
    { t: 'In TCA overdose, increasing intravascular volume is usually sufficient to correct hypotension.', d: true, n: 'True. Inotropes should be avoided where possible because they may trigger arrhythmias. [[K3 s. 286]]' },
    { t: 'An anticholinesterase should be given routinely to reverse the anticholinergic features of TCA overdose.', d: false, n: 'False. An anticholinesterase is not recommended because it may trigger seizures, bradycardia and cardiac failure. [[K3 s. 286]]' },
  ],
};
VERI.sorular['far18b-2'] = {
  no: 2, kok: 'SSRIs and serotonin syndrome', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 286]]',
  onermeler: [
    { t: 'SSRIs are more effective in treating depression than standard antidepressants.', d: false, n: 'False. They are no more effective than standard antidepressants, but they are less sedative and less anticholinergic. [[K3 s. 286]]' },
    { t: 'SSRIs may impair platelet function by inhibiting 5-HT uptake in platelets.', d: true, n: 'True. This may become important in the presence of other antiplatelet agents. [[K3 s. 286]]' },
    { t: 'Serotonin syndrome is characterised by bradycardia and profound hypothermia.', d: false, n: 'False. It is characterised by hyperreflexia, agitation, clonus and hyperthermia. [[K3 s. 286]]' },
    { t: 'Among the phenylpiperidine opioids, pethidine in particular may trigger serotonin syndrome.', d: true, n: 'True. Pethidine weakly inhibits serotonin reuptake. [[K3 s. 286]]' },
    { t: 'Fluoxetine is a 50:50 mixture of two equally active isomers.', d: true, n: 'True. It is an effective antidepressant that causes minimal sedation. [[K3 s. 286]]' },
  ],
};
VERI.sorular['far18b-3'] = {
  no: 3, kok: 'MAOIs, mianserin and lithium carbonate', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 287–288]]',
  onermeler: [
    { t: 'The MAO-B isoenzyme preferentially deaminates serotonin (5-HT) and catecholamines.', d: false, n: 'False. MAO-A preferentially deaminates 5-HT and catecholamines; MAO-B preferentially deaminates tyramine and phenylethylamine. [[K3 s. 287]]' },
    { t: 'The antibiotic linezolid is also an MAOI and therefore carries similar warnings and contraindications.', d: true, n: 'True. Linezolid, used in the treatment of MRSA and VRE, is an MAOI. [[K3 s. 287]]' },
    { t: 'Mianserin exerts its antidepressant effect by blocking presynaptic α₂-adrenoceptors.', d: true, n: 'True. It reduces negative feedback, increasing neurotransmitter levels in the synaptic cleft. It does not block reuptake. [[K3 s. 288]]' },
    { t: 'Lithium carbonate markedly shortens the duration of neuromuscular blockade.', d: false, n: 'False. Lithium prolongs neuromuscular blockade and, by blocking the release of NA and dopamine from the brainstem, may reduce anaesthetic requirements. [[K3 s. 288]]' },
    { t: 'Lithium potentiates the action of antidiuretic hormone and increases urine concentration.', d: false, n: 'False. Many patients develop polyuria and polydipsia due to antagonism of antidiuretic hormone. [[K3 s. 288]]' },
  ],
};

const A18B_NAV = [
  ['tca', 'TCA'], ['dozasimi', 'TCA overdose'], ['ssri', 'SSRI'],
  ['maoi', 'MAOIs & anaesthesia'], ['atipik', 'Mianserin & lithium'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/18b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 18 · Lesson 18b', baslik: 'Antidepressants',
  lede: 'Tricyclics (TCAs), SSRIs, MAOIs and atypical agents are used to treat depression. Their potential for serious drug interactions and toxicity in overdose is important in anaesthetic practice. [[K3 s. 284–288]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A18B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a18b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a18b-tca">
  <h2>Tricyclic antidepressants (TCAs)</h2>
  <p class="intro">Chapter 18 introduces central inhibition in <a href="#/dersler/farmakoloji/18a">18a · Hypnotics</a>. This lesson begins with TCAs such as amitriptyline, nortriptyline, imipramine and dosulepin. [[K3 s. 284–285]]</p>
  <div class="viz"><div class="viz-head"><h3>Where in the synapse do antidepressants act?</h3></div><div data-viz="a18b_sinaps"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the schematic section, morphology and particle numbers are qualitative. The angular drug symbol marks the blocked target. [[K3 s. 285–288]]</p></div>
  <ul class="ozet">
    <li><b>Structure and use.</b> The original drugs had a three-ring structure. Many second-generation drugs have a different number of rings. They are used for depressive illness, nocturnal enuresis and as adjuvants in chronic pain. [[K3 s. 285]]</li>
    <li><b>Mechanism.</b> They competitively block neuronal reuptake of NA and 5-HT (uptake 1), but the antidepressant effect may take up to 2 weeks. They cause non-specific sedation through muscarinic, histaminergic and α-adrenoceptor blockade. [[K3 s. 285]]</li>
    <li><b>Systemic effects.</b> Central nervous system effects include sedation and, in patients with epilepsy, occasional seizures. Anticholinergic effects include dry mouth, constipation, urinary retention and blurred vision. Postural hypotension occurs particularly in older patients. [[K3 s. 285]]</li>
    <li><b>Kinetics.</b> Their high lipid solubility accounts for good absorption from the gut. They are extensively bound to plasma proteins and have a large volume of distribution. Hepatic metabolism varies between patients and often produces active metabolites (book example: imipramine is converted to desipramine and nortriptyline). [[K3 s. 285]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Drug</th><th>Anticholinergic</th><th>Sedation</th><th>Postural hypotension</th></tr></thead>
    <tbody>
      <tr><td><b>Amitriptyline (TCA)</b></td><td>++++</td><td>++++</td><td>++</td></tr>
      <tr><td><b>Imipramine (TCA)</b></td><td>++</td><td>++</td><td>+++</td></tr>
      <tr><td><b>Nortriptyline (TCA)</b></td><td>++</td><td>++</td><td>+</td></tr>
      <tr><td><b>Desipramine (TCA)</b></td><td>+</td><td>+</td><td>+</td></tr>
      <tr><td><b>Fluoxetine (SSRI)</b></td><td>+</td><td>None</td><td>+</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Atlas note.</b> The book states that imipramine is converted to desipramine and nortriptyline; desipramine is the active metabolite of imipramine, and nortriptyline is the active metabolite of amitriptyline.</div>
</section>

<section class="wrap blk ders-sec" id="a18b-dozasimi">
  <h2>Tricyclic overdose and its management</h2>
  <p class="intro">TCA overdose, not uncommon in depressed patients, involves a mixture of cardiovascular, central and anticholinergic features. [[K3 s. 285]]</p>
  <div class="viz"><div class="viz-head"><h3>Which points mark the start and end of the QRS interval?</h3></div><div data-viz="a18b_qrs"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The coloured area lies between the start and the end of the QRS. The time axis is to scale; the waveform is schematic. [[K3 s. 285–286]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag clin">Cardiovascular and central features</span><ul class="ozet" style="margin-top:8px">
      <li>Sinus tachycardia is common; dose-related QT prolongation, QRS widening and right bundle branch block occur. [[K3 s. 285–286]]</li>
      <li>When QRS is &gt;0.16 s, ventricular arrhythmias are more likely. Blood pressure may be high or low; severe overdose may result in refractory hypotension and pulseless electrical activity. [[K3 s. 285–286]]</li>
      <li>Excitation, seizures (associated with QRS &gt;0.1 s) and then depression occur; mydriasis and hyperthermia are characteristic. [[K3 s. 286]]</li>
    </ul></div>
    <div class="card"><span class="tag basic">Principles of treatment</span><ul class="ozet" style="margin-top:8px">
      <li>Management includes gastric lavage followed by activated charcoal, as well as supportive care and specific treatment. [[K3 s. 286]]</li>
      <li>According to the book, seizures may be treated with benzodiazepines or phenytoin, and ventricular arrhythmias with phenytoin or lidocaine. [[K3 s. 286]]</li>
      <li>Inotropes are avoided if possible because they may trigger arrhythmias; increasing intravascular volume is usually sufficient to correct hypotension. [[K3 s. 286]]</li>
      <li>Anticholinergic effects can be reversed with an anticholinesterase, but this is not recommended because it may trigger seizures, bradycardia and cardiac failure. [[K3 s. 286]]</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The book lists phenytoin for the treatment of seizures and ventricular arrhythmias in TCA overdose; because of the risk of additional sodium channel blockade, current practice avoids phenytoin, and sodium bicarbonate is the mainstay of treatment for QRS widening and ventricular arrhythmias.</div>
</section>

<section class="wrap blk ders-sec" id="a18b-ssri">
  <h2>SSRIs and serotonin syndrome</h2>
  <p class="intro">Selective serotonin reuptake inhibitors such as fluoxetine, paroxetine and sertraline selectively inhibit neuronal 5-HT reuptake. The book also lists venlafaxine under this heading. [[K3 s. 286]]</p>
  <ul><li>The features of serotonin syndrome are hyperreflexia, agitation, clonus and hyperthermia. [[K3 s. 286]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>When serotonin reuptake and breakdown are blocked together</h3></div><div data-viz="a18b_serotonin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the schematic section, large particles represent serotonin and small particles represent deamination products. [[K3 s. 286–287]]</p></div>
  <ul class="ozet">
    <li><b>Clinical profile.</b> They are no more effective than standard antidepressants, but are less sedative, less anticholinergic and appear less cardiotoxic in overdose. Gastrointestinal adverse effects include nausea and constipation. Some evidence suggests that SSRIs impair platelet function by inhibiting platelet 5-HT uptake. This may be important in patients taking other antiplatelet agents. [[K3 s. 286]]</li>
    <li><b>Serotonin syndrome.</b> This potentially fatal condition is characterised by hyperreflexia, agitation, clonus and hyperthermia. The most common cause is the combination of an MAOI with an SSRI; phenylpiperidine opioids (especially pethidine) are weak 5-HT reuptake inhibitors and can trigger the syndrome. [[K3 s. 286]]</li>
    <li><b>Fluoxetine.</b> It causes minimal sedation and is a 50:50 mixture of two equally active isomers. It is well absorbed and metabolised in the liver by CYP450 enzymes and by non-saturable enzymes that prevent uncontrolled rises in fluoxetine levels; because accumulation may occur, the book advises dose reduction in renal failure. [[K3 s. 286]] Its side effects are nausea, vomiting, headache, insomnia, decreased libido and mania/hypomania in up to 1%. [[K3 s. 286]]</li>
    <li><b>Venlafaxine.</b> It appears to block the reuptake of both NA and 5-HT (and, to a lesser extent, dopamine), while having very little effect at muscarinic, histaminergic or α-adrenoceptors. [[K3 s. 286]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book heading lists venlafaxine in the SSRI group; because it blocks the reuptake of both serotonin and noradrenaline, it is classified as an SNRI.</div>
</section>

<section class="wrap blk ders-sec" id="a18b-maoi">
  <h2>Monoamine oxidase inhibitors and general anaesthesia</h2>
  <p class="intro">MAOIs are used orally in resistant depression, obsessive compulsive disorder, chronic pain syndromes and migraine; because of serious side effects and the risk of hepatotoxicity they are not first-line. [[K3 s. 287]]</p>
  <ul><li>Pethidine must not be given to a patient taking an MAOI in emergency surgery. An interaction with fentanyl has also been reported. [[K3 s. 287–288]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>Choice of vasopressor in a patient taking an MAOI in emergency surgery</h3></div><div data-viz="a18b_maoi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Both branches apply to the situation in which cardiovascular support is needed. [[K3 s. 288]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag clin">Non-selective irreversible agents and RIMA</span><ul class="ozet" style="margin-top:8px">
      <li>MAO-A preferentially deaminates 5-HT and catecholamines; MAO-B deaminates tyramine and phenylethylamine. [[K3 s. 287]]</li>
      <li>1st generation (MAO-A and -B, irreversible): hydrazines (phenelzine, isocarboxazid; hepatotoxicity) and the non-hydrazine, tranylcypromine, which has stimulant activity (potentially the most dangerous). [[K3 s. 287]]</li>
      <li>Effects: sedation, blurred vision, orthostatic hypotension, hepatic enzyme inhibition; hypertensive crisis with tyramine-rich foods (cheese, pickled herring, chicken liver, Bovril, chocolate) and indirectly acting sympathomimetics. With pethidine: cerebral irritability, hyperpyrexia, CVS instability; an interaction with fentanyl has also been reported. [[K3 s. 287]]</li>
      <li>RIMA (moclobemide): selective, reversible inhibition of MAO-A only. The tyramine effect is potentiated less and the same dietary restrictions are generally not required; however, because some patients are particularly sensitive to tyramine, patients are advised to avoid tyramine and indirectly acting sympathomimetics. Moclobemide is completely absorbed after oral administration. First-pass metabolism limits its bioavailability to 60–80%. CYP450 metabolises moclobemide. Poor metabolisers account for 2% of white people and up to 15% of people of Asian ancestry. The metabolites are excreted in the urine. [[K3 s. 287]]</li>
      <li>The antibiotic linezolid (MRSA, VRE) is also an MAOI and carries the same warnings. [[K3 s. 287]]</li>
    </ul></div>
    <div class="card"><span class="tag basic">General anaesthesia and drug switching</span><ul class="ozet" style="margin-top:8px">
      <li>In emergency surgery, avoid pethidine and indirectly acting sympathomimetic amines (e.g. ephedrine). These amines rely largely on MAO for metabolism and can cause severe hypertension and arrhythmias in patients taking an MAOI. [[K3 s. 288]]</li>
      <li>If CVS support is required, directly acting agents should be used (they are also metabolised by COMT), but extreme caution is needed because of the risk of excessive hypertension. [[K3 s. 288]]</li>
      <li>In elective surgery, stopping the MAOI 14–21 days beforehand may lead to a devastating relapse of depression; newer agents may reduce the potential for interaction. [[K3 s. 288]]</li>
      <li>Allow 2 weeks after stopping an MAOI before starting another antidepressant. Also allow 2 weeks after stopping a TCA before starting an MAOI. [[K3 s. 288]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a18b-atipik">
  <h2>Atypical agents: mianserin and lithium carbonate</h2>
  <p class="intro">The tetracyclic mianserin acts by presynaptic α₂ blockade, whereas lithium carbonate, with a narrow therapeutic index, reduces neurotransmitter release and carries perioperative risks. [[K3 s. 288]]</p>
  <ul><li><b>The therapeutic plasma level</b> is 0.5–1.5 mmol/L. [[K3 s. 288]]</li><li><b>Above this range</b> vomiting, abdominal pain, ataxia, convulsions, arrhythmias and death may occur. [[K3 s. 288]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>How does lithium alter neurotransmitter release?</h3></div><div data-viz="a18b_lityum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the schematic comparison, the particle number shows the direction of change in release. [[K3 s. 288]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Mianserin</span><ul class="ozet" style="margin-top:8px">
      <li>A tetracyclic compound used in depressive illness, particularly when sedation is required. [[K3 s. 288]]</li>
      <li>It does not block neuronal reuptake; by blocking presynaptic α₂-adrenoceptors it reduces negative feedback and increases neurotransmitter levels in the synaptic cleft. [[K3 s. 288]]</li>
      <li>Because its muscarinic and peripheral α blockade is very low, antimuscarinic effects and postural hypotension are minor. [[K3 s. 288]]</li>
      <li>Its important side effects are agranulocytosis and aplastic anaemia, which are more common in the elderly. [[K3 s. 288]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">Lithium carbonate</span><ul class="ozet" style="margin-top:8px">
      <li>Used in bipolar depression, mania and recurrent affective disorders; the plasma level must be kept at 0.5–1.5 mmol/L. It mimics Na⁺ in excitable cells and reduces neurotransmitter release. [[K3 s. 288]]</li>
      <li>It may increase muscle tone and lower the seizure threshold in epilepsy; polyuria and polydipsia due to ADH antagonism, and increases in serum Na⁺, Mg²⁺ and Ca²⁺ may occur. [[K3 s. 288]]</li>
      <li>It prolongs neuromuscular blockade and, by blocking the release of NA and dopamine from the brainstem, may reduce anaesthetic requirements; it may cause thyroid enlargement, hypothyroidism, weight gain and tremor. [[K3 s. 288]]</li>
      <li>Above the therapeutic level, vomiting, abdominal pain, ataxia, convulsions, arrhythmias and death occur. [[K3 s. 288]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a18b-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far18b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far18b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far18b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a18b-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>A patient taking a non-selective MAOI presents for emergency appendicectomy. Describe the mechanism of action of this drug, the drug interactions that are critical for anaesthesia, and the difference in approach between an emergency and an elective case.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>MAOIs inhibit presynaptic MAO and thereby reduce deamination of amine neurotransmitters (MAO-A: 5-HT, catecholamines; MAO-B: tyramine, phenylethylamine). [[K3 s. 287]]</li>
    <li>Pethidine is not given: because of weak 5-HT reuptake inhibition, serotonin syndrome or cerebral irritability, hyperpyrexia and CVS instability may develop (an interaction with fentanyl has also been reported). [[K3 s. 286–288]]</li>
    <li>Indirectly acting sympathomimetics such as ephedrine are contraindicated because they depend on MAO (excessive hypertension, arrhythmia); for CVS support, directly acting agents, which are also broken down by COMT, are used with great caution. [[K3 s. 288]]</li>
    <li>Emergency surgery cannot wait for the washout period. Before elective surgery, weigh the risks of stopping the MAOI 14–21 days beforehand, as depression may relapse with devastating consequences. [[K3 s. 288]]</li>
    <li>Remember that linezolid also has MAOI properties and that a 2-week wait is required when switching from an MAOI to another antidepressant or from a TCA to an MAOI. [[K3 s. 287–288]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> At a monoaminergic synapse, draw the sites of action of the TCA (uptake 1), SSRI (5-HT reuptake), MAOI (presynaptic breakdown) and mianserin (presynaptic α₂), together with the breakdown pathways of indirectly versus directly acting sympathomimetics. [[K3 s. 285–288]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> What do the QRS thresholds of 0.1 s and 0.16 s predict in TCA overdose? What are the two main effects of lithium on anaesthesia? [[K3 s. 285–286]] [[K3 s. 288]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a18b-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>In addition to NA/5-HT uptake 1 blockade, TCAs cause muscarinic, histaminergic and α blockade; in overdose, QRS &gt;0.1 s is associated with seizures and &gt;0.16 s with ventricular arrhythmia. [[K3 s. 285–286]]</li>
    <li>SSRIs are less sedative and less anticholinergic, but may impair platelet function and may cause serotonin syndrome with MAOIs or pethidine. [[K3 s. 286]]</li>
    <li>In a patient taking an MAOI, pethidine and indirectly acting sympathomimetics are contraindicated; directly acting agents are used with caution. [[K3 s. 288]]</li>
    <li>Mianserin acts by presynaptic α₂ blockade and has little antimuscarinic effect, but carries a risk of agranulocytosis/aplastic anaemia in the elderly. [[K3 s. 288]]</li>
    <li>Lithium (0.5–1.5 mmol/L) prolongs neuromuscular blockade, may reduce anaesthetic requirements and causes polyuria through ADH antagonism. [[K3 s. 288]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="18b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/18a">← 18a · Hypnotics and anxiolytics</a><a href="#/dersler/farmakoloji/18c">Next: 18c · Anticonvulsants →</a></nav>
</section>`,
};
