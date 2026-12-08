VERI.sorular = VERI.sorular || {};
VERI.sorular['far12c-1'] = {
  no: 1, kok: 'Non-depolarising block and its interactions', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 191–194]]',
  onermeler: [
    { t: 'Non-depolarising relaxants compete with ACh at the α subunit of the nicotinic receptor.', d: true, n: 'The quaternary ammonium group binds competitively to the postjunctional receptor. [[K3 s. 191]]' },
    { t: 'Exactly 70% receptor occupancy is sufficient for a block to be detected with a peripheral nerve stimulator.', d: false, n: 'Because of the safety margin of the junction, occupancy must exceed 70%. [[K3 s. 192]]' },
    { t: 'Acute hypokalaemia potentiates non-depolarising block.', d: true, n: 'The resting potential becomes more negative and the effect of non-depolarising relaxants increases. [[K3 s. 194]]' },
    { t: 'Acidosis prolongs the effect of gallamine.', d: false, n: 'Acidosis prolongs the effect of most relaxants but shortens that of gallamine. [[K3 s. 194]]' },
    { t: 'Lithium prolongs the muscle relaxant effect by blocking Na⁺ channels.', d: true, n: 'K3 attributes the prolongation of block by lithium to sodium channel blockade. [[K3 s. 194]]' }
  ]
};
VERI.sorular['far12c-2'] = {
  no: 2, kok: 'Onset, circulatory effects and excretion of the aminosteroids', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 193–196]]',
  onermeler: [
    { t: 'The rapid onset of rocuronium results from its high potency.', d: false, n: 'Low potency requires a higher dose, and the increased concentration gradient accelerates diffusion to the junction. [[K3 s. 195]]' },
    { t: 'Vecuronium may leave fentanyl-associated bradycardia unopposed.', d: true, n: 'Vecuronium has no direct cardiac effect. [[K3 s. 193]]' },
    { t: 'The main route of excretion of unchanged pancuronium is bile.', d: false, n: 'The parent drug passes mostly into urine and its metabolites into bile. [[K3 s. 196]]' },
    { t: 'Pancuronium causes tachycardia by blocking cardiac muscarinic receptors.', d: true, n: 'The rise in heart rate is explained by cardiac muscarinic blockade. [[K3 s. 196]]' },
    { t: 'When the dose of rocuronium is increased, the duration of action shortens.', d: false, n: 'With a higher dose onset is faster, but the duration of action is markedly prolonged. [[K3 s. 195]]' }
  ]
};
VERI.sorular['far12c-3'] = {
  no: 3, kok: 'Breakdown of the benzylisoquinoliniums and their metabolites', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 197–199]]',
  onermeler: [
    { t: 'Plasma cholinesterase catalyses ester hydrolysis of atracurium.', d: false, n: 'Non-specific esterases unrelated to plasma cholinesterase are responsible for this pathway. [[K3 s. 197]]' },
    { t: 'Hypothermia slows the Hofmann elimination of atracurium.', d: true, n: 'Spontaneous breakdown slows in hypothermia and acidosis. [[K3 s. 197]]' },
    { t: 'The metabolites of cisatracurium have no neuromuscular blocking effect.', d: true, n: 'Hofmann elimination followed by ester hydrolysis does not produce a metabolite that causes neuromuscular block. [[K3 s. 197]]' },
    { t: 'The half-life of the cis-cis isomer of mivacurium is ten times that of the other two isomers.', d: true, n: 'The cis-cis isomer, which is not metabolised enzymatically, has low potency and a half-life 10 times that of the others. [[K3 s. 198]]' },
    { t: 'In end-stage liver disease the effect of mivacurium is prolonged.', d: true, n: 'This prolongation is mainly due to reduced plasma cholinesterase activity. [[K3 s. 199]]' }
  ]
};

(function () {
  const nav = [['blok','Block and classes'],['etki','Interactions'],['amino','Aminosteroids'],['yikim','Atracurium and cisatracurium'],['miva','Mivacurium'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  function tablo(ad, basliklar, satirlar, sayfa) {
    return '<div class="tbl-wrap a12c-tablo"><table class="tbl"><caption>' + ad + '</caption><thead><tr>' +
      basliklar.map(b => '<th scope="col">' + b + '</th>').join('') + '</tr></thead><tbody>' +
      satirlar.map(([ilac, ...deger]) => '<tr><th scope="row">' + ilac + '</th>' +
        deger.map((d, i) => '<td data-alan="' + basliklar[i + 1] + '"><span>' + d + (i === deger.length - 1 ? ' [[K3 s. ' + sayfa + ']]' : '') + '</span></td>').join('') +
        '</tr>').join('') + '</tbody></table></div>';
  }
  SAYFALAR['dersler/farmakoloji/12c'] = {
    grup: 'dersler', eyebrow: 'Pharmacology · Part 2 · Chapter 12 · Lesson 12c', baslik: 'Non-depolarising muscle relaxants',
    lede: 'Non-depolarising relaxants compete with acetylcholine at the motor end-plate of the muscle. [[K3 s. 191]] Rapid onset distinguishes rocuronium, and short duration of action distinguishes mivacurium. [[K3 s. 195]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="a12c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a12c-blok">
<h2>When does binding become detectable block?</h2>
<p class="intro">Even when some of the receptors are occupied by the relaxant, the safety margin at the neuromuscular junction preserves contraction. [[K3 s. 192]]</p>
<div class="viz"><div class="viz-head"><h3>Competition, occupancy and detection</h3></div><div data-viz="a12c_blok"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative display. The detection threshold applies to the peripheral nerve stimulator. [[K3 s. 192]]</p></div>
<p>Bisquaternary compounds, which carry two quaternary ammonium groups, are more potent than monoquaternary compounds, which carry one. [[K3 s. 191]] The features of non-depolarising block are essentially the same as those of Phase II block. [[K3 s. 192]]</p>
<div class="cols"><div class="card"><h3>Aminosteroids</h3><p>Vecuronium, rocuronium and pancuronium belong to this group. [[K3 s. 192]]</p></div><div class="card"><h3>Benzylisoquinoliniums</h3><p>Atracurium, mivacurium and tubocurarine belong to this group. [[K3 s. 192]] Cisatracurium is one of the stereoisomers of atracurium. [[K3 s. 197]]</p></div></div>
<p>Because they are relatively polar, they cannot cross lipid membranes and their volumes of distribution are small. [[K3 s. 192]] Atracurium and mivacurium are hydrolysed in plasma, whereas pancuronium and vecuronium are partly metabolised in the liver. [[K3 s. 192]] Drug that remains unchanged is excreted in urine or bile. [[K3 s. 192]]</p>
${tablo('Intubating dose, time profile and systemic effects', ['Drug','Dose (mg/kg)','Onset / duration','Cardiovascular effect / histamine release'], [
  ['Rocuronium','0,6','Rapid / intermediate','None / rare'], ['Vecuronium','0,1','Intermediate / intermediate','None or bradycardia / rare'],
  ['Pancuronium','0,1','Intermediate / long','Tachycardia / rare'], ['Atracurium','0,5','Intermediate / intermediate','None / mild'],
  ['Cisatracurium','0,2','Intermediate / intermediate','None / rare'], ['Mivacurium','0,2','Intermediate / short','None / mild']
], '195')}
</section>

<section class="wrap blk ders-sec" id="a12c-etki">
<h2>Which conditions alter the block?</h2>
<p class="intro">Because muscle relaxants are not given alone, the effect of co-administered drugs on the block must also be taken into account. [[K3 s. 192]]</p>
<div class="viz"><div class="viz-head"><h3>Change the potassium level and compare the two types of block</h3></div><div data-viz="a12c_potasyum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. The arrows show the direction of change in block intensity. [[K3 s. 194]]</p></div>
<p>The direction of the potassium effect depends on the type of relaxant. [[K3 s. 194]] To distinguish between the other interactions, look at the metabolism of the drug, ACh release from the nerve terminal and effects on the membrane. [[K3 s. 194]]</p>
${tablo('Drug interactions', ['Agent','Block','Mechanism'], [
  ['Volatile anaesthetics','Prolonged','Suppression of somatic reflexes in the central nervous system reduces transmitter release at the junction.'],
  ['Aminoglycosides (high intraperitoneal doses), polymyxins and tetracycline','Prolonged','Competition with Ca²⁺ probably reduces ACh release. [[K3 s. 194]] Reversal with calcium is unpredictable.'],
  ['Local anaesthetics','Variable','At low doses, partial Na⁺ channel blockade may enhance the effect of the relaxant.'],
  ['Lithium','Prolonged','Blocks Na⁺ channels.'], ['Diuretics','Variable','The effect on cAMP is variable. [[K3 s. 194]] They may also act via serum K⁺ levels.'],
  ['Ca²⁺ channel antagonists','Prolonged','When Ca²⁺ entry into the nerve terminal falls, ACh release is reduced.']
], '194')}
<ul class="a12c-liste"><li><b>Hypothermia.</b> The metabolism of the relaxant slows and the block is prolonged. [[K3 s. 194]]</li>
<li><b>Acidosis.</b> It prolongs the block produced by most relaxants but shortens the block produced by gallamine. [[K3 s. 194]] When the tertiary amine of tubocurarine (dTC) is protonated, its affinity for the ACh receptor increases. [[K3 s. 194]]</li>
<li><b>Hypermagnesaemia.</b> Mg²⁺ competes with Ca²⁺ to reduce ACh release and stabilises the postjunctional membrane, so the block is prolonged. [[K3 s. 194]] For example, in pre-eclampsia magnesium levels above normal can cause apnoea by a similar mechanism. [[K3 s. 194]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a12c-amino">
<h2>Onset of action, circulatory effects and excretion of aminosteroids</h2>
<p class="intro">The low potency of rocuronium means that more molecules must be given at an effective dose. [[K3 s. 195]]</p>
<div class="viz"><div class="viz-head"><h3>Change the rocuronium dose</h3></div><div data-viz="a12c_doz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The times show when intubating conditions are reached at the chosen dose. [[K3 s. 195]]</p></div>
<p>The larger the concentration difference between plasma and the neuromuscular junction, the faster diffusion occurs and the sooner the effect begins. [[K3 s. 195]] The book generally reports 60–90 seconds for rocuronium and links the "RO" in its name to rapid onset. [[K3 s. 195]]</p>
<article class="card a12c-kart"><h3>Vecuronium</h3><ul class="a12c-liste">
<li><b>Structure and preparation.</b> It is a monoquaternary analogue that differs from pancuronium by a single methyl group. [[K3 s. 192]] Because it can be unstable in solution, it is supplied as 10 mg of lyophilised powder containing mannitol and sodium hydroxide and is dissolved in 5 mL of water before administration. [[K3 s. 192]]</li>
<li><b>Onset.</b> With 0.1 mg/kg, intubating conditions are achieved in about 90–120 seconds and the duration of action is intermediate. [[K3 s. 192]]</li>
<li><b>Circulation.</b> Because no cardiovascular effect or histamine release is expected, it is called "clean". [[K3 s. 192]] Unlike pancuronium and tubocurarine, it may not counteract the bradycardia associated with fentanyl or propofol. [[K3 s. 193]]</li>
<li><b>Muscle.</b> Critical illness myopathy is seen most often in critically ill patients given corticosteroids, muscle relaxants or both, and recovery can be prolonged. [[K3 s. 193]]</li>
<li><b>Kinetics.</b> Deacetylation in the liver yields the 3-hydroxy, 17-hydroxy and 3,17-dihydroxy derivatives. [[K3 s. 194]] Unlike the corresponding pancuronium metabolite, active 3-hydroxyvecuronium has a very short half-life and little clinical importance when renal function is normal. [[K3 s. 194]]</li>
<li><b>Excretion.</b> Because of its single charged group it is more lipophilic than pancuronium, and although similar proportions of the two drugs are metabolised in the liver, a larger proportion of vecuronium is excreted in bile. [[K3 s. 194–195]] It may accumulate during infusion. [[K3 s. 195]]</li></ul></article>
<article class="card a12c-kart"><h3>Rocuronium</h3><ul class="a12c-liste">
<li><b>Structure and presentation.</b> It was developed from vecuronium and its structure differs at four positions. [[K3 s. 195]] Each 5 mL of the colourless solution contains 50 mg. [[K3 s. 195]]</li>
<li><b>Dose and duration.</b> With 0.6 mg/kg, intubating conditions are achieved in 100–120 seconds. [[K3 s. 195]] With 0.9–1.2 mg/kg the time can fall to 60 seconds, but relaxation is markedly prolonged. [[K3 s. 195]]</li>
<li><b>Circulation and reversal.</b> Like vecuronium, rocuronium has minimal circulatory effects, but at high doses the heart rate may increase. [[K3 s. 196]] The block can be reversed with anticholinesterases or sugammadex. [[K3 s. 195]]</li>
<li><b>Excretion.</b> Although some deacetylated metabolites may form, most of the drug passes unchanged into bile and a smaller share into urine. [[K3 s. 196]] The effect may be prolonged in hepatic and renal failure. [[K3 s. 196]]</li></ul></article>
<article class="card a12c-kart"><h3>Pancuronium</h3><ul class="a12c-liste">
<li><b>Presentation and time profile.</b> The colourless solution of this bisquaternary aminosteroid contains 4 mg in 2 mL and is stored at 4 °C. [[K3 s. 196]] With 0.1 mg/kg, intubating conditions occur in 90–150 seconds and the effect lasts about 45 minutes. [[K3 s. 196]]</li>
<li><b>Tachycardia.</b> It blocks muscarinic receptors in the heart. [[K3 s. 196]] By preventing noradrenaline uptake at postganglionic nerve terminals it may also have an indirect sympathomimetic effect. [[K3 s. 196]]</li>
<li><b>Kinetics.</b> The volume of distribution is low. [[K3 s. 196]] In the book's account, plasma protein binding is 10–40% and deacetylation in the liver is about 35%. [[K3 s. 196]] The 3-hydroxy, 17-hydroxy and 3,17-dihydroxy derivatives are formed, and the potency of the first is half that of the parent drug. [[K3 s. 196]] Unchanged drug is excreted mainly in urine and metabolites in bile. [[K3 s. 196]]</li></ul></article>
</section>

<section class="wrap blk ders-sec" id="a12c-yikim">
<h2>How are atracurium and cisatracurium broken down?</h2>
<p class="intro">Atracurium is broken down by two pathways, whereas the main pathway for cisatracurium is Hofmann elimination. [[K3 s. 197]]</p>
<div class="viz"><div class="viz-head"><h3>Follow the parent drug and its breakdown products</h3></div><div data-viz="a12c_yikim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The schematic display focuses on the bond that changes in the chosen pathway. [[K3 s. 197]]</p></div>
<p>Note the step at which the esterase comes into play. Cisatracurium is not hydrolysed directly by plasma esterases, but the acrylate formed in the Hofmann pathway is a substrate for these enzymes. [[K3 s. 197]]</p>
<article class="card a12c-kart"><h3>Atracurium</h3><ul class="a12c-liste">
<li><b>Structure and presentation.</b> It has four chiral centres and the preparation contains 10 stereoisomers. [[K3 s. 196]] The colourless 10 mg/mL solution is supplied in 2.5, 5 and 25 mL vials and stored at 4 °C. [[K3 s. 196]] With 0.5 mg/kg, intubating conditions are achieved in 90–120 seconds. [[K3 s. 196]]</li>
<li><b>Speed of administration.</b> With rapid injection, histamine release may remain limited to the injection site or spread, causing bronchospasm and hypotension. [[K3 s. 196]] Slow intravenous injection minimises these effects. [[K3 s. 196]] Like vecuronium, it is associated with critical illness myopathy. [[K3 s. 197]]</li>
<li><b>Ester hydrolysis.</b> The non-specific esterases are unrelated to plasma cholinesterase. [[K3 s. 197]] An acidic environment accelerates hydrolysis, but pH changes within the clinical range seem unlikely to affect the rate. [[K3 s. 197]]</li>
<li><b>Hofmann elimination.</b> The drug is stable at pH 4 and 4 °C. [[K3 s. 197]] Acidosis and hypothermia slow spontaneous breakdown. [[K3 s. 197]] Both Hofmann products can cause seizures at concentrations higher than those encountered clinically. [[K3 s. 197]]</li>
<li><b>Organ function.</b> Elimination of the parent drug is independent of liver and kidney function, which is an advantage in some clinical situations. [[K3 s. 197]] Laudanosine, on the other hand, is a glycine antagonist cleared by the kidney and does not cause neuromuscular block. [[K3 s. 197]]</li></ul></article>
<article class="card a12c-kart"><h3>Cisatracurium</h3><ul class="a12c-liste">
<li><b>Presentation.</b> Cisatracurium, one of the 10 stereoisomers of atracurium, is supplied as a colourless solution containing 2 or 5 mg/mL and stored at 4 °C. [[K3 s. 197]]</li>
<li><b>Potency.</b> Because it is about three to four times more potent than atracurium, its onset is slower. [[K3 s. 197]] Because the likelihood of histamine release is very low, onset can be hastened by increasing the dose. [[K3 s. 197]]</li>
<li><b>Kinetics.</b> Its pharmacokinetics are broadly similar to those of atracurium and its metabolites do not cause neuromuscular block. [[K3 s. 197]] It has been used safely in children from two years of age and in the elderly, with very little change in kinetics. [[K3 s. 197]] The kinetic profile is unchanged in end-stage renal or hepatic dysfunction. [[K3 s. 197]]</li></ul></article>
</section>

<section class="wrap blk ders-sec" id="a12c-miva">
<h2>When is the effect of mivacurium prolonged?</h2>
<p class="intro">This benzylisoquinolinium ester, which resembles atracurium, is short-acting, but its three stereoisomers are not metabolised at the same rate. [[K3 s. 198–199]]</p>
<ul class="a12c-liste"><li>Cis-trans · 36% [[K3 s. 198]]</li><li>Trans-trans · 58% [[K3 s. 198]]</li><li>Cis-cis · 6% [[K3 s. 198]]</li></ul>
<div class="viz"><div class="viz-head"><h3>Which isomer takes longest to reach half its initial concentration?</h3></div><div data-viz="a12c_izomer"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curve is a relative model drawn on the assumption of a constant half-life. The book states only that the half-life of the cis-cis isomer is 10 times that of the other two. The cis-trans and trans-trans isomers are shown with the same curve. The dot shows the half-life. [[K3 s. 198]]</p></div>
<p>Plasma cholinesterase breaks down the cis-trans and trans-trans isomers, which make up most of the mixture. [[K3 s. 198–199]] The block is prolonged at genetically low enzyme levels. [[K3 s. 199]] In end-stage liver disease, the effect is also markedly prolonged, mainly because enzyme activity is reduced. [[K3 s. 199]]</p>
<ul class="a12c-liste">
<li><b>Presentation and storage.</b> The acidic aqueous solution (pH 3.5–5.0) contains 2 mg/mL and is supplied in 5 or 10 mL ampoules. [[K3 s. 198]] Below 25 °C the shelf life is 18 months. [[K3 s. 198]]</li>
<li><b>Circulation and respiration.</b> A high dose can cause a fall in blood pressure and bronchospasm through histamine release. [[K3 s. 199]]</li>
<li><b>Reversal.</b> Because of rapid enzymatic breakdown, routine neostigmine may not be needed. [[K3 s. 198]] Moreover, neostigmine inhibits plasma cholinesterase and may therefore impair mivacurium metabolism. [[K3 s. 198]] If the block is to be reversed, edrophonium may be more suitable. [[K3 s. 198]]</li></ul>
${tablo('Kinetics of six drugs · K3 Table 12.5', ['Drug','Protein-bound (%)','Volume of distribution (L/kg)','Metabolised (%)','Bile / urine (%)'], [
  ['Mivacurium','10','0.21–0.32 (isomer-specific)','90','0 / 5'],
  ['Atracurium','15','0,15','90','0 / 10'], ['Cisatracurium','15','0,15','95','0 / 5'],
  ['Rocuronium','10','0,20','&lt;5','60 / 40'], ['Vecuronium','10','0,23','20','70 / 30'],
  ['Pancuronium','20–60','0,27','30','20 / 80']
], '198')}
<p>The kinetics table in K3 gives protein binding for pancuronium as 20–60% and the fraction metabolised as 30%. [[K3 s. 198]] The corresponding figures in the drug account are 10–40% and about 35%, respectively. [[K3 s. 196]]</p>
</section>

<section class="wrap blk ders-sec" id="a12c-p1"><h2>Part I · MTF</h2><p>Mark each statement as true or false independently.</p>
<div class="viz"><div data-viz="mtf" data-q="far12c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far12c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far12c-3"></div></div></section>
<section class="wrap blk ders-sec" id="a12c-p2"><h2>Part II · SOE 2 (pharmacology)</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>How would you explain the rapid onset of rocuronium and the short action of mivacurium? Compare the behaviour of rocuronium, mivacurium and atracurium when organ function is impaired.</b></p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li><b>Target.</b> At the neuromuscular junction, the relaxant competes with ACh for binding to the α subunit of the postjunctional nicotinic receptor. [[K3 s. 191]]</li>
<li><b>Onset.</b> The low potency of rocuronium means more molecules must be given, and the increased gradient from plasma to junction accelerates diffusion. [[K3 s. 195]]</li>
<li><b>Duration of rocuronium.</b> It is excreted mainly unchanged in bile and to a lesser extent in urine, and its effect may be prolonged in hepatic or renal failure. [[K3 s. 196]]</li>
<li><b>Duration of mivacurium.</b> Plasma cholinesterase rapidly metabolises the two main isomers. [[K3 s. 198–199]] In end-stage liver disease, low enzyme activity prolongs the block. [[K3 s. 199]]</li>
<li><b>What sets atracurium apart.</b> Thanks to ester hydrolysis and Hofmann elimination, elimination of the parent drug is independent of renal and hepatic function. [[K3 s. 197]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> For rocuronium, show diffusion from plasma to the junction and excretion in bile/urine. [[K3 s. 195–196]] Link the two main isomers of mivacurium to cholinesterase. [[K3 s. 198–199]] For atracurium, draw the ester hydrolysis and Hofmann pathways side by side. [[K3 s. 197]]</div>
<div class="note plain"><b>Possible follow-up questions</b><ul><li>How do onset and duration of action change with high-dose rocuronium? [[K3 s. 195]]</li><li>Which breakdown pathway does hypothermia slow? [[K3 s. 197]]</li><li>How can neostigmine affect the breakdown of mivacurium? [[K3 s. 198]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a12c-ozet"><h2>Summary</h2><ul class="ozet">
<li>Because of the safety margin of the junction, receptor occupancy must exceed 70% for detection with a peripheral nerve stimulator. [[K3 s. 192]]</li>
<li>Acute hypokalaemia potentiates non-depolarising block, whereas hyperkalaemia weakens it. [[K3 s. 194]]</li>
<li>Rocuronium has a rapid onset, and its duration of action lengthens as the dose increases. [[K3 s. 195]]</li>
<li>Pancuronium causes tachycardia, whereas vecuronium may not counteract the bradycardia associated with fentanyl or propofol. [[K3 s. 193]] [[K3 s. 196]]</li>
<li>Breakdown of atracurium by ester hydrolysis and the Hofmann pathway gives organ-independent elimination. [[K3 s. 197]] In cisatracurium the Hofmann pathway predominates. [[K3 s. 197]]</li>
<li>Mivacurium is short-acting, but the block is prolonged if plasma cholinesterase is low. [[K3 s. 198–199]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="12c"></div>
<nav class="ders-gec" aria-label="Lesson navigation"><a href="#/dersler/farmakoloji/12b">← 12b · Depolarising muscle relaxants</a><a href="#/dersler/farmakoloji/12d">Next: 12d · Reversal agents →</a></nav>
</section>`
  };
})();
