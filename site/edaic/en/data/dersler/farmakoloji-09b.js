VERI.sorular = VERI.sorular || {};
(function () {
  const kagit = 'Paper A · Pharmacology';
  VERI.sorular['far09b-1'] = {
    no: 1, kagit, kok: 'Preparation and distribution of thiopental', kaynak: '[[K3 s. 109–112]]',
    onermeler: [
      {t:'An alkaline medium favours the keto form of thiopental.', d:false, n:'Alkaline pH favours the enol form, which is more water soluble. [[K3 s. 110]]'},
      {t:'Of the total thiopental in plasma, 12% is both free and non-ionised.', d:true, n:'The free fraction accounts for 20% of the total. Of this fraction, 60% is non-ionised. [[K3 s. 111–112]]'},
      {t:'Hepatic oxidation is the main reason for early awakening after a single bolus.', d:false, n:'Redistribution to the tissues explains early awakening. [[K3 s. 112]]'},
      {t:'Non-steroidal anti-inflammatory drugs can increase the free fraction of thiopental.', d:true, n:'Fewer protein-binding sites may be available. [[K3 s. 112]]'},
      {t:'All metabolites of thiopental are inactive.', d:false, n:'Most metabolites are inactive, but pentobarbital is an active metabolite. [[K3 s. 112]] [[K3 s. 115]]'}
    ]
  };
  VERI.sorular['far09b-2'] = {
    no: 2, kagit, kok: 'Clinical effects and kinetics of propofol', kaynak: '[[K3 s. 113–114]]',
    onermeler: [
      {t:'Cough and laryngospasm are uncommon with propofol.', d:true, n:'This property facilitates insertion of a supraglottic airway. [[K3 s. 113]]'},
      {t:'Bradycardia may occur when it is given together with an opioid.', d:true, n:'Propofol is associated with bradycardia, especially in the presence of an opioid. [[K3 s. 113]]'},
      {t:'Dystonic movements usually indicate cortical seizure activity.', d:false, n:'The book suggests that an imbalance between subcortical excitation and inhibition may explain these movements. [[K3 s. 113]]'},
      {t:'The clearance of propofol exceeds hepatic blood flow.', d:true, n:'A clearance of about 2.2 l.min⁻¹ points to extrahepatic metabolism. [[K3 s. 114]]'},
      {t:'With prolonged infusion, the context-sensitive half-time becomes shorter.', d:false, n:'This time becomes longer, but with careful titration awakening can be relatively rapid. [[K3 s. 114]]'}
    ]
  };
  VERI.sorular['far09b-3'] = {
    no: 3, kagit, kok: 'Propofol infusion syndrome and safety of administration', kaynak: '[[K3 s. 115–116]]',
    onermeler: [
      {t:'Propofol infusion syndrome has been reported only in children.', d:false, n:'It has also been reported in adults during intensive care sedation. [[K3 s. 115]]'},
      {t:'Brugada-like ECG changes may appear before cardiac dysfunction.', d:true, n:'ECG changes can precede new-onset acidosis and cardiac deterioration. [[K3 s. 115]]'},
      {t:'Sepsis and burns are associated with high risk.', d:true, n:'Both are listed among the high-risk conditions in the book. [[K3 s. 116]]'},
      {t:'A deep subcutaneous injection may first be recognised when induction fails.', d:true, n:'The injection may not cause marked pain initially. [[K3 s. 116]]'},
      {t:'Unused propofol is set aside for incineration.', d:true, n:'Waste is collected in a separate container to prevent environmental contamination. [[K3 s. 116]]'}
    ]
  };

  const nav = [['ajan','Choice of agent'],['flakon','Thiopental vial'],['etki','Clinical effects'],['kinetik','Distribution and clearance'],['risk','Propofol safety'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  const sekil = (id, ad, dip) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="a09b_${id}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${dip}</p></div>`;
  SAYFALAR['dersler/farmakoloji/09b'] = {
    grup:'dersler', eyebrow:'Pharmacology · Part 2 · Chapter 9 · Lesson 09b', baslik:'Intravenous anaesthetics: barbiturates and propofol',
    lede:'Intravenous anaesthetics are defined by their ability to induce loss of consciousness within one arm–brain circulation time. [[K3 s. 108]]',
    html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad])=>`<button type="button" data-scroll="a09b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a09b-ajan"><h2>What do we expect from an ideal agent?</h2>
<p class="intro">An ideal agent should act rapidly and allow quick recovery without accumulating during a long infusion. [[K3 s. 109]]</p>
<ul class="a09b-liste">
<li><b>Preparation and administration.</b> Water solubility, a long shelf life at room temperature, painless injection, no interaction with other agents, and safety even if accidentally injected into an artery. [[K3 s. 109]]</li>
<li><b>Induction.</b> Largely non-ionised at physiological pH, high lipid solubility, rapid onset, analgesia at subanaesthetic levels, and minimal circulatory and respiratory depression. [[K3 s. 109]]</li>
<li><b>Recovery and safety.</b> Rapid awakening without accumulation during long infusion. No excitation, emergence phenomena, emesis, toxicity, histamine release or hypersensitivity is expected. The environmental effect should be minimal. [[K3 s. 109]]</li></ul>
${sekil('ideal','How is the lipid barrier crossed for rapid onset?','Schematic/qualitative · Properties of the ideal agent. [[K3 s. 109]]')}
<p>The book divides current agents into barbiturates (thiopental) and non-barbiturates (propofol, ketamine, etomidate). [[K3 s. 109]] For the effect of barbiturates and propofol at the general anaesthetic site on the GABA<sub>A</sub> receptor, see <a href="#/dersler/farmakoloji/09a">lesson 09a</a>. [[K3 s. 108]]</p>
<ul class="a09b-liste">
<li><b>Barbiturates.</b> They came to the fore in the 1930s with their rapid onset and relatively short duration of action. [[K3 s. 108]] They entered clinical use in the order hexobarbitone, thiopental and methohexitone. [[K3 s. 108]]</li>
<li><b>Other options.</b> Serious psychotomimetic reactions ended the use of phencyclidine (angel dust), while its chemical relative ketamine remained in use. [[K3 s. 108]] The imidazole ester etomidate provides circulatory stability, but its side effects limit its use. [[K3 s. 108]]</li>
<li><b>Propofol and steroids.</b> Propofol, a phenolic compound, is the most widely used agent because of its ready-to-use formulation, recovery profile and suitability for target-controlled infusion (TCI). [[K3 s. 108]] The poor solubility of pregnanolone and the anaphylaxis associated with Cremophor EL, the solvent used in Althesin, led to steroid agents being abandoned. [[K3 s. 108]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09b-flakon"><h2>Why is thiopental prepared in alkaline form?</h2>
<p class="intro">Barbiturates are poorly soluble in water at neutral pH, whereas an alkaline medium shifts the keto–enol balance towards the water-soluble enol form. [[K3 s. 109–110]]</p>
${sekil('ortam','What changes when thiopental passes from the vial into a blood vessel?','Schematic/qualitative · Concentration and pH values from the translation. [[K3 s. 110]] [[K3 s. 112]]')}
<p>The pale yellow powder in the vial is the sodium salt of thiopental. [[K3 s. 109]] It contains 6% sodium carbonate by weight, which reacts with water: Na₂CO₃ + H₂O → NaHCO₃ + Na⁺ + OH⁻. [[K3 s. 109–110]]</p>
<ul class="a09b-liste"><li><b>Why nitrogen?</b> CO₂ in air can form bicarbonate and H⁺ with water, which may reduce alkalinity and increase the keto form. [[K3 s. 110]] Nitrogen is used in the vial instead of air. [[K3 s. 109–110]] A 2.5% solution is stable for days and, because of its alkaline pH, is expected to be bacteriostatic. [[K3 s. 110]]</li>
<li><b>Structure.</b> Condensation of urea with malonic acid gives barbituric acid and water. [[K3 s. 109–110]] When sulphur replaces oxygen at C2, the oxybarbiturate becomes a thiobarbiturate. [[K3 s. 109]] Thiopental is the sulphur analogue of pentobarbital. [[K3 s. 109]]</li>
<li><b>Consequence of the structure.</b> Thiobarbiturates are generally highly lipid soluble, strongly protein bound and completely metabolised in the liver. [[K3 s. 109]] Oxybarbiturates have lower lipid solubility and binding, and some pass into the urine almost entirely unchanged. [[K3 s. 109]]</li>
<li><b>Arterial injection.</b> According to the book, treatment starts immediately and may include intra-arterial papaverine or procaine, analgesia, sympathetic block of the limb and anticoagulation. [[K3 s. 112]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09b-etki"><h2>What changes after induction?</h2>
<p class="intro">Both drugs reduce systemic vascular resistance, but the heart rate response may differ. [[K3 s. 111]] [[K3 s. 113]]</p>
${sekil('dolasim','Change the drug and watch the heart rate response','Schematic/qualitative · The interval between pulses shows the change in heart rate. [[K3 s. 111]] [[K3 s. 113]]')}
<h3>Thiopental</h3><ul class="a09b-liste">
<li><b>Use.</b> Induction with 3–7 mg.kg⁻¹ intravenously is rapid, and the effect of a single dose lasts about 5–10 minutes. [[K3 s. 111]] By the rectal route, formerly used, onset is slow. [[K3 s. 111]]</li>
<li><b>Circulation.</b> These reductions are more frequent in hypovolaemic and acidotic patients and in those with reduced plasma protein binding. [[K3 s. 111]]</li>
<li><b>Brain.</b> Cerebral oxygen consumption, blood flow, blood volume and cerebrospinal fluid pressure fall. [[K3 s. 111]] It is antianalgesic at very low doses. [[K3 s. 111]] It is sometimes used in status epilepticus. [[K3 s. 111]] An isoelectric EEG at an adequate plasma level, which is more easily maintained by continuous infusion, shows that cerebral oxygen requirement has fallen to its lowest level. [[K3 s. 111]] Inotropic support may be needed for adequate cerebral perfusion at these doses. [[K3 s. 111]]</li>
<li><b>Respiration and kidney.</b> Respiratory depression is dose dependent, and laryngospasm and bronchospasm may develop. [[K3 s. 111]] Low cardiac output and increased antidiuretic hormone release secondary to central depression can reduce urine output. [[K3 s. 111]]</li>
<li><b>Anaphylaxis and porphyria.</b> Severe anaphylaxis occurs in about 1 in 20000 administrations. [[K3 s. 111]] Because it can trigger an acute attack, thiopental is absolutely contraindicated in porphyria. [[K3 s. 111]] Among other possible triggers the book lists other barbiturates, etomidate, halothane, cocaine, lidocaine, prilocaine, clonidine, metoclopramide, hyoscine, diclofenac and ranitidine, and it describes bupivacaine as safe. [[K3 s. 111]]</li></ul>
<h3>Propofol</h3><ul class="a09b-liste">
<li><b>Emulsion.</b> Because 2,6-diisopropylphenol is highly lipid soluble and poorly water soluble, it is presented as a 1% or 2% lipid–water emulsion. [[K3 s. 112]] Although the excipients of generics vary, soybean oil, egg lecithin and glycerol are common to all. [[K3 s. 112–113]] The aim of adding medium-chain triglyceride is to reduce free propofol and injection pain. [[K3 s. 113]] It is a weak organic acid (pKa 11), and at pH 7.4 almost all of it is non-ionised. [[K3 s. 113]]</li>
<li><b>Use.</b> The induction dose for general anaesthesia is 1–2 mg.kg⁻¹, and the maintenance plasma concentration is 4–8 µg.ml⁻¹. [[K3 s. 113]] It is also used for sedation of ventilated patients in intensive care. [[K3 s. 113]]</li>
<li><b>Circulation.</b> Systemic vascular resistance falls and arterial pressure decreases; sympathetic activity and myocardial contractility also decrease. [[K3 s. 113]]</li>
<li><b>Airway.</b> Respiratory depression is common and may progress to apnoea. [[K3 s. 113]] Because cough and laryngospasm are uncommon, it is often chosen for inserting a supraglottic airway. [[K3 s. 113]]</li>
<li><b>Movements.</b> In up to 10% of patients, excitatory effects such as dystonia with a choreiform component and opisthotonus may occur. [[K3 s. 113]] One possible explanation is an imbalance between subcortical excitatory and inhibitory centres rather than cortical seizure activity. [[K3 s. 113]] Propofol has also been used to control status epilepticus. [[K3 s. 113]]</li>
<li><b>Nausea and pain.</b> Evidence for an antiemetic effect when propofol is used for induction, for maintenance or at subhypnotic doses postoperatively is limited, and dopamine D₂ receptor antagonism is one possible mechanism. [[K3 s. 113]] Pain on injection into a small vein can be reduced by mixing lidocaine with propofol or by elevating the limb for venous drainage. [[K3 s. 114]]</li>
<li><b>Other effects.</b> Prolonged infusion may be followed by fat overload, with hyperlipidaemia and fatty infiltration of the heart, liver, kidney and lung. [[K3 s. 114]] Urine and hair may be stained green. [[K3 s. 114]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09b-kinetik"><h2>Onset, awakening and elimination</h2>
<p class="intro">To understand early awakening after a single bolus, identify the first tissue the drug reaches and trace its subsequent distribution. [[K3 s. 112]] [[K3 s. 114]]</p>
${sekil('fraksiyon','How much of the thiopental is immediately available?','The whole circle shows the total thiopental in plasma. [[K3 s. 111–112]]')}
<p>Protein-bound and free thiopental are in dynamic equilibrium. [[K3 s. 111]] Lipid solubility and the large share of cardiac output received by the brain speed onset despite the small available fraction. [[K3 s. 111]]</p>
<ul class="a09b-liste"><li><b>If binding changes.</b> In a critically ill patient, acidosis increases the non-ionised fraction. This, together with reduced protein binding, lowers the dose needed for induction. [[K3 s. 111–112]] Non-steroidal anti-inflammatory drugs can reduce the number of available binding sites and increase the free fraction. [[K3 s. 112]]</li>
<li><b>Triexponential decline of thiopental.</b> Distribution occurs first to the well-perfused brain and liver, then to muscle and skin. [[K3 s. 112]] Early awakening is explained by redistribution, and the final decline by hepatic oxidation. [[K3 s. 112]] Most metabolites are inactive, and pentobarbital is the active exception. [[K3 s. 112]] [[K3 s. 115]] If hepatic enzymes become saturated during infusion, metabolism may shift to zero order, and even a single dose induces the mixed-function oxidase system (cytochrome P450). [[K3 s. 112]]</li>
<li><b>Onset of propofol.</b> It is strongly bound mainly to albumin and also to erythrocytes, and 1–2% is free in plasma. [[K3 s. 114]] Because it crosses the blood–brain barrier easily, the speed of induction is determined mainly by cardiac output and the rate of administration. [[K3 s. 114]] Distribution to well-perfused tissues rapidly lowers the plasma level after a bolus and shortens the effect. [[K3 s. 114]]</li></ul>
<h3>Pharmacokinetic properties of induction agents</h3>
<div class="tbl-wrap a09b-tablo"><table class="tbl"><thead><tr><th scope="col">Property</th><th scope="col">Thiopental</th><th scope="col">Propofol</th><th scope="col">Ketamine</th><th scope="col">Etomidate</th></tr></thead><tbody>
<tr><th>Dose (mg.kg⁻¹) [[K3 s. 114]]</th><td>3–7</td><td>1–2</td><td>1–2</td><td>0.3</td></tr>
<tr><th>Volume of distribution (l.kg⁻¹) [[K3 s. 114]]</th><td>2.5</td><td>4.0</td><td>3.0</td><td>3.0</td></tr>
<tr><th>Clearance (ml.kg⁻¹.min⁻¹) [[K3 s. 114]]</th><td>3.5</td><td>30–60</td><td>17</td><td>10–20</td></tr>
<tr><th>Elimination half-life (h) [[K3 s. 115]]</th><td>6–15</td><td>5–12</td><td>2</td><td>1–4</td></tr>
<tr><th>Protein binding (%) [[K3 s. 115]]</th><td>80</td><td>98</td><td>25</td><td>75</td></tr>
<tr><th>Metabolite [[K3 s. 115]]</th><td>At least one active</td><td>Inactive</td><td>Active</td><td>Inactive</td></tr>
</tbody></table></div>
<h3>What removes propofol from plasma?</h3>
<ul class="a09b-liste"><li><b>Stores.</b> High lipid solubility gives propofol the largest volume of distribution among induction agents. [[K3 s. 114]] Because return from fat is slow relative to metabolism and excretion, the effect ends relatively quickly even after prolonged administration. [[K3 s. 114]]</li>
<li><b>Two metabolic pathways.</b> Mainly in the liver, about 70% is directly conjugated to propofol glucuronide. [[K3 s. 114–115]] The remaining 30% is converted in phase 1 by CYP2B6 and CYP2C9 to 4-hydroxypropofol. [[K3 s. 114]] 4-Hydroxypropofol sulphate, 4-hydroxypropofol glucuronide and 1-hydroxypropofol glucuronide are then formed. [[K3 s. 114–115]] The main metabolites are not hypnotic, the conjugates pass into the urine, and less than 1% of propofol is excreted unchanged. [[K3 s. 114]]</li>
<li><b>Extraction and clearance.</b> Hepatic extraction is 90%, and if liver blood flow falls, metabolism slows. [[K3 s. 114]] A clearance of about 2.2 l.min⁻¹ exceeds hepatic blood flow, and extrahepatic metabolism can reach 40%. [[K3 s. 114]] The kidneys' share of metabolism may be as high as 30%. [[K3 s. 114]] Because of its high clearance, the plasma concentration falls faster than that of thiopental after initial distribution. [[K3 s. 114]]</li>
<li><b>Sampling time.</b> The terminal half-life is 5–12 hours, but with sampling beyond 24 hours it has been suggested that it may approach 60 hours. [[K3 s. 114]] This may reflect slow release from fat. [[K3 s. 114]] Although the context-sensitive half-time increases with long infusion, with careful titration awakening can be relatively rapid. [[K3 s. 114]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a09b-risk"><h2>How do we recognise propofol infusion syndrome?</h2>
<p class="intro">Propofol infusion syndrome (PRIS) was first described in children and has since also been reported in adults receiving intensive care sedation. [[K3 s. 115]]</p>
${sekil('pris','From energy production to muscle damage','Schematic/qualitative · Mechanism described in animal and human models. [[K3 s. 115]]')}
<ul class="a09b-liste"><li><b>Clinical pattern.</b> It usually appears after day 3 of sedation and is associated with higher mortality than other sedatives. [[K3 s. 115]] It most often presents with new-onset metabolic acidosis and cardiac dysfunction. These are preceded by ECG changes, which may include a Brugada-like pattern. [[K3 s. 115]] With muscle necrosis, CK may be > 10000 units.l⁻¹. [[K3 s. 115]]</li>
<li><b>The book's definition.</b> Acute refractory bradycardia progressing to asystole is accompanied by at least one of the following: metabolic acidosis (in the book BE > −10 mmol.l⁻¹), rhabdomyolysis or myoglobinuria, lipaemic plasma, an enlarged or fatty liver. [[K3 s. 115]]</li></ul>
<aside class="note plain"><b>Atlas note</b><p>The book gives BE &gt; −10 mmol.l⁻¹ for metabolic acidosis. For severe metabolic acidosis the correct statement should be BE &lt; −10 mmol.l⁻¹ (base deficit &gt; 10 mmol.l⁻¹).</p></aside>
<ul class="a09b-liste"><li><b>Monitoring.</b> For sedation longer than 48 hours, the book states that a dose of 4 mg.kg⁻¹.h⁻¹ should not be exceeded and that CK (creatine kinase), lactate and triglycerides should be monitored regularly. [[K3 s. 116]] Sepsis, burns, trauma, pancreatitis and neurological injury are associated with high risk. [[K3 s. 116]] It is contraindicated for intensive care sedation at 16 years of age and under. [[K3 s. 116]]</li></ul>
<h3>Other safety questions</h3>
<ul class="a09b-liste"><li><b>Food allergy.</b> Pruritus in a patient with egg allergy and two reports of bronchospasm after propofol made soybean oil and egg yolk lecithin suspect. [[K3 s. 116]] Hypotension and bronchospasm were reported in a child allergic to egg and peanut but not to soya. [[K3 s. 116]] These reports include no allergy testing. [[K3 s. 116]]</li>
<li><b>Limits of the evidence.</b> In the analysis of larger cohorts with egg, soya or peanut allergy, propofol was found to be safe. [[K3 s. 116]] There is no convincing evidence of lack of safety in children with soya and peanut allergy, whereas for egg allergy more evidence is needed to assess safety. [[K3 s. 116]]</li>
<li><b>Position of the cannula.</b> With intra-arterial propofol, onset is delayed and no other adverse effect appears to occur. [[K3 s. 116]] With a peripheral cannula whose tip is not in a superficial vein, a deep subcutaneous injection may not cause marked pain and may be noticed only when induction fails. [[K3 s. 116]] Erythema, pain and swelling over the following 24 hours appear dose related. [[K3 s. 116]]</li>
<li><b>Environment.</b> Propofol has no direct global warming potential. [[K3 s. 116]] When production, transport and pump electricity are taken into account, its warming potential is four orders of magnitude lower than that of inhalational agents. [[K3 s. 116]] It is toxic to aquatic organisms and moderately persistent in the environment, but the overall risk is low. [[K3 s. 116]] Unused propofol is not poured down the sink; it is collected in a separate container for incineration. [[K3 s. 116]]</li></ul></section>
<section class="wrap blk ders-sec" id="a09b-p1"><h2>Part I · Multiple true–false</h2><p>Mark each statement as true or false independently.</p>
<div class="viz"><div data-viz="mtf" data-q="far09b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far09b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far09b-3"></div></div></section>
<section class="wrap blk ders-sec" id="a09b-p2"><h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>Compare induction with thiopental and propofol. Why does the patient wake early after a single bolus, and how does the response change when the infusion is prolonged?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li><b>Preparation and dose.</b> Thiopental is given intravenously as an alkaline sodium salt at 3–7 mg.kg⁻¹, and propofol as a lipid emulsion at 1–2 mg.kg⁻¹. [[K3 s. 109–113]]</li>
<li><b>Onset.</b> For thiopental, explain lipid solubility and brain perfusion; for propofol, cardiac output and the rate of administration. [[K3 s. 111]] [[K3 s. 114]]</li>
<li><b>Circulatory response.</b> Thiopental can cause compensatory tachycardia, whereas with propofol bradycardia may occur, especially with an opioid. [[K3 s. 111]] [[K3 s. 113]]</li>
<li><b>Bolus.</b> For both agents, show how distribution into tissues accounts for the early fall in plasma concentration. [[K3 s. 112]] [[K3 s. 114]]</li>
<li><b>Infusion.</b> With thiopental, enzymes may become saturated; with propofol, although the context-sensitive half-time increases, awakening can be relatively rapid because of high clearance and careful titration. [[K3 s. 112]] [[K3 s. 114]]</li></ol>
<p class="note"><b>Draw.</b> For thiopental, show the order of distribution from the brain and liver to muscle and skin. [[K3 s. 112]] For propofol, add slow return from the fat store and hepatic and extrahepatic metabolism. [[K3 s. 114]]</p>
<h3>Possible follow-up questions</h3><ul><li>How would you explain the pain and ischaemia if thiopental is injected into an artery?</li><li>Which findings accompanying bradycardia with propofol would make you think of PRIS?</li><li>How do you distinguish terminal half-life from the duration of effect of a bolus?</li></ul></section>
<section class="wrap blk ders-sec" id="a09b-ozet"><h2>Summary</h2><ul class="ozet">
<li>The alkaline solution in the vial favours the enol form of thiopental. Arterial blood favours the keto form, which can crystallise. [[K3 s. 110]] [[K3 s. 112]]</li>
<li>In induction with propofol, cardiac output and the rate of administration determine the onset of effect. [[K3 s. 114]]</li>
<li>Only 12% of the thiopental in plasma is immediately available, yet its access to the brain is rapid. [[K3 s. 111–112]]</li>
<li>Distribution determines early recovery after a bolus, and high clearance determines the later fall in plasma propofol. [[K3 s. 112]] [[K3 s. 114]]</li>
<li>New-onset acidosis and cardiac deterioration during propofol sedation should raise suspicion of PRIS. [[K3 s. 115]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="09b"></div>
<nav class="ders-gec a09b-gecis" aria-label="Lesson navigation"><a href="#/dersler/farmakoloji/09a">← 09a · Mechanisms of general anaesthetic action</a><a href="#/dersler/farmakoloji/09c">Next: 09c · Ketamine and etomidate →</a></nav></section>`
  };
})();
