VERI.sorular = VERI.sorular || {};
VERI.sorular['far10c-1'] = {
  no: 1, kok: 'Cyclo-oxygenase and the vessel–platelet balance', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 154–157]]',
  onermeler: [
    { t: 'Endothelial prostacyclin increases platelet aggregation.', d: false, n: 'Prostacyclin suppresses aggregation and dilates vessels. [[K3 s. 154]]' },
    { t: 'Low-dose aspirin affects a platelet for the rest of its lifespan.', d: true, n: 'The inhibition is irreversible, and the anucleate platelet cannot synthesise new COX. [[K3 s. 154]] [[K3 s. 157]]' },
    { t: 'COX-1 takes part in the synthesis of prostaglandins that regulate renal blood flow.', d: true, n: 'Constitutive COX-1 contributes to control of renal blood flow and to protection of the gastric mucosa. [[K3 s. 156]]' },
    { t: 'NSAIDs directly inhibit lipoxygenase.', d: false, n: 'The enzyme inhibited by NSAIDs is cyclo-oxygenase. [[K3 s. 154]]' },
    { t: 'COX-2 inhibition can shift the thromboxane–prostacyclin balance towards thromboembolism.', d: true, n: 'When endothelial prostacyclin production falls, vasoconstriction and aggregation may predominate. [[K3 s. 156]]' }
  ]
};
VERI.sorular['far10c-2'] = {
  no: 2, kok: 'Aspirin kinetics, urate excretion and overdose', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 157–159]]',
  onermeler: [
    { t: 'The total amount of aspirin absorbed is greater in the small intestine than in the stomach.', d: true, n: 'The large surface area of the small intestine determines total absorption. [[K3 s. 159]]' },
    { t: 'At low doses of aspirin, tubular secretion of urate increases.', d: false, n: 'Below 2 g/day, secretion is suppressed and urate is retained. [[K3 s. 157]]' },
    { t: 'Urinary excretion of salicylate increases in acidic urine.', d: false, n: 'Alkaline urine increases salicylate excretion. [[K3 s. 159]]' },
    { t: 'In overdose, glycine conjugation may become saturated.', d: true, n: 'Saturation can shift salicylate elimination to zero-order kinetics. [[K3 s. 159]]' },
    { t: 'In a child, the respiratory centre is stimulated as the aspirin level rises.', d: false, n: 'In a child the respiratory centre is depressed and mixed acidosis is more common. [[K3 s. 158]]' }
  ]
};
VERI.sorular['far10c-3'] = {
  no: 3, kok: 'Paracetamol absorption, metabolism and toxicity', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 160]]',
  onermeler: [
    { t: 'The oral bioavailability of paracetamol is 80%.', d: true, n: 'Paracetamol is well absorbed from the small intestine and its oral bioavailability reaches 80%. [[K3 s. 160]]' },
    { t: 'The proportion of paracetamol bound to plasma proteins is 85%.', d: false, n: 'The protein binding of paracetamol is 10%. [[K3 s. 160]]' },
    { t: 'A small amount of toxic metabolite is formed even at therapeutic doses.', d: true, n: 'Hepatic glutathione rapidly conjugates the small amount of toxic metabolite formed. [[K3 s. 160]]' },
    { t: 'Hydrolysis of acetylcysteine provides cysteine for glutathione synthesis.', d: true, n: 'Cysteine is a precursor of glutathione. [[K3 s. 160]]' },
    { t: 'After an overdose, liver function and coagulation are most severely impaired on days 3–5.', d: true, n: 'Liver failure may appear after 48 h, and dysfunction is most severe on days 3–5. [[K3 s. 160]]' }
  ]
};

(function () {
  const nav = [['cox','COX and selectivity'], ['risk','Clinical risk'], ['aspirin','Aspirin'], ['parasetamol','Paracetamol'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']];
  function sekil(id, baslik, sayfa, ekKaynak = '') {
    return '<div class="viz"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="a10c_' + id + '"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. ' + sayfa + ']]' + ekKaynak + '</p></div>';
  }
  // Her ilacın kinetik ve klinik satırları aynı kayıttan okunur.
  const ilaclar = [
    ['Aspirin','4 g','Variable','85','+++','–','–'],
    ['Paracetamol','4 g','2 sa','10','0','0','0'],
    ['Ibuprofen','1.2 g / 2.4 g','2–3 sa','99','++/++++','+/+++','+'],
    ['Naproxen','1 g','12–17 sa','99','++++','0','0'],
    ['Ketorolac','40 mg','5 sa','99','++++','?','+'],
    ['Diclofenac','150 mg','1–2 sa','99','++','+++','+'],
    ['Tenoxicam','20 mg','72 sa','99','+','?','0'],
    ['Meloxicam','15 mg','20 sa','99','+','?','0'],
    ['Celecoxib','400 mg','11 sa','97','+','+++','0'],
    ['Etoricoxib','120 mg','22 sa','92','+','+++','0'],
    ['Parecoxib','80 mg','22 dk','98','+','+++','0']
  ];
  function tablo(ad, basliklar, ilk) {
    return '<table class="tbl"><caption>' + ad + ' [[K3 s. 155]]</caption><thead><tr><th scope="col">Drug</th>' +
      basliklar.map(b => '<th scope="col">' + b + '</th>').join('') + '</tr></thead><tbody>' +
      ilaclar.map(r => '<tr><th scope="row">' + r[0] + '</th>' + r.slice(ilk, ilk + 3).map(v => '<td>' + v + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
  }

  SAYFALAR['dersler/farmakoloji/10c'] = {
    grup: 'dersler', eyebrow: 'Pharmacology · Part 2 · Chapter 10 · Lesson 10c',
    baslik: 'NSAIDs: mechanism of action, non-specific COX inhibitors and paracetamol',
    lede: 'Non-steroidal anti-inflammatory drugs (NSAIDs) are widely used for mild to moderate pain and reduce perioperative opioid requirements. [[K3 s. 153]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad]) => '<button type="button" data-scroll="a10c-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="a10c-cox">
<h2>How does COX inhibition affect vessels and platelets?</h2>
<p class="intro">Cyclo-oxygenase (COX) inhibition prevents the synthesis of prostaglandins (including prostacyclin) and thromboxanes from membrane phospholipids. [[K3 s. 154]]</p>
${sekil('denge','The same vessel, two opposing signals','154–158')}
<p>Low-dose aspirin shifts this balance in the direction that prevents arterial thromboembolism. [[K3 s. 154]] With other NSAIDs, inhibition is reversible and COX activity returns as the plasma drug concentration falls. [[K3 s. 154]]</p>
<div class="cols"><div class="card"><h3>COX-1 · constitutive</h3><p>Mediates production of the prostaglandins that regulate renal blood flow and protect the gastric mucosa, and also thromboxane synthesis. [[K3 s. 156]]</p></div>
<div class="card"><h3>COX-2 · inducible</h3><p>Its production increases with tissue injury and it facilitates inflammation. [[K3 s. 156]] If PGI₂ synthesis in the endothelium is suppressed, the balance may shift towards aggregation, vasoconstriction and thromboembolism. [[K3 s. 156]]</p></div></div>
<p>The valine–isoleucine difference between the isoenzymes alters access to the hydrophobic side pocket to which a drug can bind. [[K3 s. 156]] COX selectivity is relative. [[K3 s. 156]]</p>
<ul><li><b>Inflammation and fever.</b> Reduced synthesis of PGE₂ and PGF₂α explains the anti-inflammatory effect, and reduced central prostaglandins that generate fever explain the antipyretic effect. [[K3 s. 154]]</li>
<li><b>Haemostasis and mucosa.</b> When thromboxane falls, platelet adhesion and aggregation decrease. [[K3 s. 154]] Loss of prostaglandins in the gastric mucosa can lead to ulceration. [[K3 s. 154]]</li>
<li><b>The other synthetic pathway.</b> NSAIDs do not inhibit lipoxygenase and generally leave leukotriene production unchanged. [[K3 s. 154]]</li></ul>
<h3>Classify the drugs by COX selectivity</h3>
<div class="cols"><div class="card"><h3>Non-specific COX inhibitors</h3><ul>
<li>Salicylate: aspirin. [[K3 s. 154]]</li>
<li>Acetic acid derivatives: diclofenac, ketorolac, indometacin. [[K3 s. 154]]</li>
<li>Anthranilic acid: mefenamic acid. [[K3 s. 154]]</li>
<li>Pyrazolone: phenylbutazone. [[K3 s. 154]]</li>
<li>Propionic acid derivatives: ibuprofen, naproxen. [[K3 s. 154]]</li>
<li>Para-aminophenol: paracetamol. [[K3 s. 154]]</li>
<li>Oxicams: tenoxicam, piroxicam. [[K3 s. 154]]</li></ul></div>
<div class="card"><h3>COX-2-directed drugs</h3><ul>
<li><b>Preferential:</b> meloxicam (an oxicam). [[K3 s. 154]]</li>
<li><b>Specific:</b> parecoxib, celecoxib and, given in parentheses in the book, rofecoxib (pyrazoles). [[K3 s. 154]]</li>
<li><b>Specific:</b> etoricoxib (a methylsulfone) and lumiracoxib (a phenylacetic acid derivative). [[K3 s. 154]]</li></ul></div></div>
<h3>Administration and distribution in the body</h3>
<ul><li>They are usually given orally or rectally, but diclofenac, ketorolac and parecoxib can also be given intravenously. [[K3 s. 153]]</li>
<li>They are rapidly absorbed from the small intestine, are usually highly bound to plasma proteins and have small volumes of distribution. [[K3 s. 153]]</li>
<li>Typically hepatic metabolism is followed by excretion of the inactive products in urine and bile. [[K3 s. 153]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a10c-risk">
<h2>Benefit and risk by organ</h2>
<p class="intro">The consequence of prostaglandin loss depends on the tissue: perfusion may suffer in the kidney, and mucosal defence in the gut. [[K3 s. 156–157]]</p>
${sekil('bobrek','How is the kidney protected against vasoconstriction?','157')}
<p>When assessing the effect on the kidney, also take into account fluid retention and the heart failure it may precipitate. [[K3 s. 157]]</p>
<div class="cols"><div class="card"><h3>Gastrointestinal system</h3><ul>
<li>Mucus, bicarbonate, rapid cell turnover and a rich blood supply protect the mucosa from acid and enzymes. [[K3 s. 156]]</li>
<li>Prostaglandins support most of these defences. [[K3 s. 156]] With prolonged use, erosions, which are common outside the stomach too, may result in mild pain, iron-deficiency anaemia or fatal bleeding. [[K3 s. 156]]</li>
<li>With aspirin, acetylsalicylate and salicylate ions become trapped in the alkaline mucosal cell, and impaired platelet function also increases the likelihood of bleeding. [[K3 s. 156]]</li>
<li>The risk of serious gastrointestinal (GI) adverse effects is highest with ketorolac and piroxicam, intermediate with diclofenac and naproxen, and lowest with ibuprofen (&lt; 1.2 g/day). [[K3 s. 156–157]]</li>
<li>The GI risk with COX-2 inhibitors is lower than with non-selective drugs. [[K3 s. 157]]</li></ul></div>
<div class="card"><h3>Heart and vessels</h3><ul>
<li>Major events include myocardial infarction, stroke, atrial fibrillation and heart failure. [[K3 s. 157]]</li>
<li>Diclofenac (150 mg/day) and ibuprofen (2.4 g/day) carry a risk of major coronary events similar to that of COX-2 inhibitors. [[K3 s. 157]]</li>
<li>Among 1000 patients treated for one year, three additional coronary events, one of them fatal, are expected. [[K3 s. 157]] According to the warnings cited in the book, there is no duration of use that is exempt from the increased risk. [[K3 s. 157]]</li>
<li>The risk of stroke appears higher in younger men and in those with a history of stroke or transient ischaemic attack (TIA). [[K3 s. 157]]</li></ul></div>
<div class="card"><h3>Airways</h3><ul>
<li>NSAIDs can trigger acute severe asthma in up to 20% of patients with asthma. [[K3 s. 157]] Patients may also have chronic rhinitis or nasal polyps. Most of those affected are middle-aged, and children are relatively spared. [[K3 s. 157]]</li>
<li>In a susceptible patient, when COX is suppressed, more arachidonic acid is diverted towards the synthesis of leukotrienes that cause bronchospasm. [[K3 s. 157]] Aspirin also causes release of a cytotoxic mediator from the platelets of these patients through an abnormal response. [[K3 s. 157]]</li></ul></div>
<div class="card"><h3>Haemostasis and interactions</h3><ul>
<li>When the cyclic endoperoxide products and TXA₂ fall, aggregation and vasoconstriction are suppressed and perioperative blood loss may increase. [[K3 s. 157]]</li>
<li>Even at high doses, COX-2 inhibition does not affect platelet function. [[K3 s. 157]]</li>
<li>Concurrent use with heparin or warfarin requires caution. [[K3 s. 157]] If highly protein-bound drugs such as warfarin are displaced from their binding sites, their effects may be potentiated. [[K3 s. 153]] [[K3 s. 157]]</li>
<li>Serum lithium may rise, so its level is monitored. [[K3 s. 157]]</li></ul></div></div>
<p><b>Liver.</b> Hepatotoxicity usually occurs with prolonged or excessive use, but even with short courses transaminases may rise in up to 15% of patients. [[K3 s. 157]]</p>
<h3>Compare the kinetics and clinical profile of the same drug</h3>
<p>In the ibuprofen row, values on either side of a slash refer to the low and high doses, respectively. [[K3 s. 155]] The clinical columns keep the book's qualitative symbols: the number of plus signs indicates the degree of increase, – a decrease, 0 no change, and ? uncertainty. [[K3 s. 155]]</p>
<div class="a10c-veriler">${tablo('Dose and kinetics',['Maximum daily dose','Elimination half-life','Protein binding (%)'],1)}${tablo('Clinical profile',['Upper GI erosion','Coronary event','Stroke'],4)}</div>
</section>
<section class="wrap blk ders-sec" id="a10c-aspirin">
<h2>Aspirin: from the platelet to acid–base balance</h2>
<p class="intro">Aspirin (acetylsalicylic acid) is used in pain and inflammation, and its metabolic effects become important especially in overdose. [[K3 s. 158]]</p>
${sekil('solunum','How does the response to an increased CO₂ load change with age?','158–159')}
<p>When interpreting the breathing pattern, consider both CO₂ production and the response of the respiratory centre. [[K3 s. 158]]</p>
<div class="cols"><div class="card"><h3>Why does the platelet effect last?</h3><p>Aspirin irreversibly suppresses COX in the anucleate platelet, and the platelet cannot renew the enzyme. [[K3 s. 154]] [[K3 s. 157]] According to the book, it can take up to 14 days for new platelets to form. [[K3 s. 157]] This antiplatelet effect is exploited in acute myocardial infarction and in the prevention of stroke. [[K3 s. 158]]</p></div>
<div class="card"><h3>How does dose change urate excretion?</h3><ul>
<li><b>&lt; 2 g/day:</b> tubular secretion falls and urate is retained. [[K3 s. 157]]</li>
<li><b>&gt; 5 g/day:</b> suppression of reabsorption predominates and uricosuria develops. [[K3 s. 157]] Because of the adverse effects of high doses, it is rarely used for this purpose. [[K3 s. 157]]</li>
<li>After prolonged use, analgesic nephropathy may occur with papillary necrosis and interstitial fibrosis. [[K3 s. 157]]</li></ul></div></div>
<h3>From absorption to excretion</h3>
<ol><li>Aspirin is a weak acid (pKa 3). [[K3 s. 159]] It is mostly non-ionised in the stomach and so can be absorbed, but salicylate trapped in the alkaline mucosal cell may not reach the systemic circulation. [[K3 s. 159]] With its large surface area, the small intestine absorbs more drug in total. [[K3 s. 159]]</li>
<li>85% of circulating aspirin is bound, mainly to albumin. [[K3 s. 159]] Gut and liver esterases rapidly hydrolyse aspirin to salicylate, and then salicyluric acid and glucuronide derivatives are formed in the liver. [[K3 s. 159]]</li>
<li>With first-order kinetics, the half-life of aspirin is 15–30 min. [[K3 s. 155]] In overdose, glycine conjugation, which converts salicylate to salicyluric acid, may become saturated, elimination may shift to zero order, and the half-life is markedly prolonged. [[K3 s. 155]] [[K3 s. 159]]</li>
<li>Salicylate and its metabolites are excreted in urine, and alkalinisation of the urine increases excretion. [[K3 s. 159]]</li></ol>
<h3>Recognising overdose</h3>
<div class="cols"><div class="card"><h3>Common features</h3><ul>
<li>Consciousness is usually preserved, and its loss suggests massive overdose. [[K3 s. 158]]</li>
<li>Sweating, tinnitus, blurred vision and tachycardia. [[K3 s. 158]]</li>
<li>Fever, hyperventilation and respiratory alkalosis, later accompanied by metabolic acidosis. [[K3 s. 159]]</li></ul></div>
<div class="card"><h3>Rare features</h3><ul>
<li>Nausea, vomiting, epigastric pain, GI bleeding or oliguria. [[K3 s. 159]]</li>
<li>Pulmonary oedema due to increased capillary permeability, coagulopathy or hypokalaemia. [[K3 s. 159]]</li>
<li>Hypo- or hyperglycaemia, encephalopathy and loss of consciousness. [[K3 s. 159]]</li></ul></div></div>
<p><b>Treatment.</b> The book lists activated charcoal, forced alkaline diuresis and haemofiltration/haemodialysis. [[K3 s. 159]]</p>
<p><b>Reye's syndrome.</b> This rare syndrome, associated with aspirin, mainly affects children. [[K3 s. 159]] There is widespread mitochondrial damage, fatty liver progressing to failure, and encephalopathy with cerebral oedema, and mortality may reach 40%. [[K3 s. 159]] The book reserves aspirin under 12 years of age for special indications such as juvenile arthritis (Still's disease). [[K3 s. 159]]</p>
</section>
<section class="wrap blk ders-sec" id="a10c-parasetamol">
<h2>Paracetamol: from conjugation to liver damage</h2>
<p class="intro">A small fraction of paracetamol is converted to a highly toxic metabolite, and the fate of this metabolite is determined by the liver's glutathione reserve. [[K3 s. 160]]</p>
${sekil('glutatyon','What happens to the metabolite when the dose or treatment changes?','160',' Structure of paracetamol [[K3 s. 158]].')}
<p>The toxic product in the figure is N-acetyl-p-benzoquinone imine. [[K3 s. 160]] The liver normally converts most paracetamol to its glucuronide conjugate and conjugates some of the remainder with sulphate and cysteine. [[K3 s. 160]] The conjugates are actively excreted in urine, and only a small fraction of the drug is excreted unchanged. [[K3 s. 160]]</p>
<div class="cols"><div class="card"><h3>Action and kinetics</h3><ul>
<li>Paracetamol has negligible effects on COX in vitro, but because of its moderate analgesic and antipyretic effects the book places paracetamol in the NSAID class. [[K3 s. 159]]</li>
<li>Reduced prostaglandin synthesis through inhibition of COX-3, a central COX-1 variant, is a proposed mechanism for the effects on pain and fever. [[K3 s. 156]] [[K3 s. 159]]</li>
<li>It is well absorbed from the small intestine, and oral bioavailability is 80%. [[K3 s. 160]] Compared with other NSAIDs, protein binding is low (10%), the volume of distribution is large and there is no gastric irritation. [[K3 s. 160]]</li></ul></div>
<div class="card"><h3>Preparations</h3><ul>
<li>500 mg tablets are available alone or combined with a weak opioid. [[K3 s. 160]]</li>
<li>Suppositories contain 125 mg or 1 g, and the paediatric elixir contains 120 mg in 5 mL. [[K3 s. 160]]</li>
<li>A preparation combining 500 mg paracetamol with 100 mg methionine is more expensive. [[K3 s. 160]]</li>
<li>Intravenous solutions contain 1 g or 500 mg in 100 mL. [[K3 s. 160]]</li></ul></div></div>
<h3>Dosing schedules in the book</h3><ul>
<li><b>Under 50 kg:</b> intravenous dose 15 mg/kg, daily upper limit 60 mg/kg/day. [[K3 s. 160]]</li>
<li><b>Paediatric:</b> initially 15–30 mg/kg, then 10–15 mg/kg every 4 h, at most 60 mg/kg/day. [[K3 s. 160]]</li></ul>
<h3>Clinical course of overdose</h3><ul>
<li><b>Presenting features.</b> Consciousness is usually preserved; nausea, vomiting, epigastric pain and sweating may be seen. [[K3 s. 160]]</li>
<li><b>Skin, blood and circulation.</b> Erythema, urticaria, mucosal lesions and acute haemolytic anaemia may occur. [[K3 s. 160]] At very high doses, peripheral vasodilatation and shock may develop. [[K3 s. 160]]</li>
<li><b>Metabolic and hepatic features.</b> Delayed hyperglycaemia and cholestasis may occur. [[K3 s. 160]]</li>
<li><b>Timeline.</b> Liver failure may appear after 48 h, and liver function and coagulation are at their worst on days 3–5. [[K3 s. 160]] Fulminant hepatic failure may develop on days 3–7. [[K3 s. 160]]</li></ul>
<p><b>Treatment.</b> The book specifies activated charcoal within 1 h of ingestion, early intravenous acetylcysteine, fluids and antiemetics, and early referral to a specialist centre. [[K3 s. 161]]</p>
</section>
<section class="wrap blk ders-sec" id="a10c-p1"><h2>Part I · MTF</h2><p>Mark each statement as true or false.</p>
<div class="viz"><div data-viz="mtf" data-q="far10c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far10c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far10c-3"></div></div></section>
<section class="wrap blk ders-sec" id="a10c-p2"><h2>Part II · SOE 2 (pharmacology)</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>Why is the effect of aspirin on platelets permanent? Compare aspirin and paracetamol overdose in terms of mechanism, clinical course and treatment.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Low-dose aspirin spares endothelial prostacyclin while suppressing platelet TXA₂ production. [[K3 s. 154]] The inhibition is irreversible, and the anucleate platelet cannot produce new enzyme. [[K3 s. 154]] [[K3 s. 157]]</li>
<li>With aspirin, oxidative phosphorylation becomes uncoupled and the CO₂ load increases. [[K3 s. 158]] In adults, stimulation of the respiratory centre causes alkalosis, and metabolic acidosis develops later. [[K3 s. 158–159]]</li>
<li>Tinnitus and hyperventilation suggest aspirin overdose. [[K3 s. 158–159]] The treatment options in the book are activated charcoal, forced alkaline diuresis and haemofiltration/haemodialysis. [[K3 s. 159]]</li>
<li>With paracetamol, conjugation becomes saturated, the toxic metabolite depletes glutathione, and centrilobular necrosis may develop. [[K3 s. 160]] Patients usually remain conscious, and hepatic failure may be delayed. [[K3 s. 160]]</li>
<li>Methionine increases glutathione synthesis, and acetylcysteine supplies cysteine. [[K3 s. 160]] The book specifies activated charcoal in the first hour, early IV acetylcysteine, fluids, an antiemetic and early referral to a specialist centre. [[K3 s. 161]]</li></ol>
<div class="cols"><div class="note"><b>Draw.</b> Draw two opposing arrows for platelet TXA₂ and endothelial PGI₂ and mark the target of low-dose aspirin. [[K3 s. 154]] Below this, show the change in ventilation with aspirin and the depletion of glutathione with paracetamol as separate pathways. [[K3 s. 158]] [[K3 s. 160]]</div>
<div class="note plain"><b>Possible follow-up questions.</b> How does acid–base balance change in a child with aspirin overdose? [[K3 s. 158]] How does urinary pH affect salicylate excretion? [[K3 s. 159]] Why is intravenous administration of acetylcysteine preferred in paracetamol overdose? [[K3 s. 160]]</div></div></section>
<section class="wrap blk ders-sec" id="a10c-ozet"><h2>Summary</h2><ul class="ozet">
<li>Platelet TXA₂ promotes aggregation, whereas endothelial PGI₂ limits it. [[K3 s. 154]]</li>
<li>Suppression of prostaglandin synthesis can impair protection of the gut mucosa and renal perfusion. [[K3 s. 156–157]]</li>
<li>The effect of aspirin on the platelet is permanent, whereas the COX inhibition of other NSAIDs wears off as the plasma level falls. [[K3 s. 154]]</li>
<li>In salicylate toxicity, mixed acidosis is more common in children. [[K3 s. 158]]</li>
<li>In paracetamol overdose, more of the toxic metabolite forms and depletes glutathione, and acetylcysteine helps to regenerate glutathione by supplying cysteine. [[K3 s. 160]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="10c"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/10b">← 10b · Other opioids and opioid antagonists</a><a href="#/dersler/farmakoloji/10d">Next: 10d · Individual NSAIDs and COX-2 inhibitors →</a></nav></section>`
  };
})();
