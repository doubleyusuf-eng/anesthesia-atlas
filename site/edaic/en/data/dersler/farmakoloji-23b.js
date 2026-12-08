/* Farmakoloji · Bölüm 23 · Ders 23b: Beta-laktam antibiyotikler (K3 s. 342–347, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far23b-1'] = {
  no: 1, kok: 'Penicillins: structure, mechanism of action and pharmacokinetics', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 342–344]]',
  onermeler: [
    { t: 'All penicillins used clinically occur naturally, and since all are resistant to gastric acid they are absorbed equally well orally.', d: false, n: 'False. Only penicillin V (acid-resistant) and penicillin G (very acid-labile, parenteral only) are natural; the others are semi-synthetic, and amoxicillin is absorbed more readily than ampicillin. [[K3 s. 342–344]]' },
    { t: 'Penicillins mimic the D-ala-D-ala sequence in the peptidoglycan side chain and bind covalently to the active-site serine of the PBP transpeptidases.', d: true, n: 'True. The β-lactam ring opens and the transpeptidases are irreversibly inactivated, disrupting cell wall cross-linking. [[K3 s. 343]]' },
    { t: 'Clavulanic acid and tazobactam, when used alone, show broad and potent intrinsic antibacterial activity.', d: false, n: 'False. Clavulanic acid has weak intrinsic antibacterial activity, and tazobactam has none; each is combined with a penicillin to inhibit β-lactamases. [[K3 s. 344]]' },
    { t: 'Penicillin G can cause convulsions and encephalopathy when given intrathecally or when given at high IV doses to patients with both meningitis and renal failure.', d: true, n: 'True. Benzylpenicillin is the most proconvulsant of all β-lactam antibiotics; concurrent probenecid can also raise CSF levels to the toxic range. [[K3 s. 344]]' },
    { t: 'The plasma half-life of penicillin G is about 30 minutes, whereas that of ampicillin is about 2 hours, and 60–90% of the dose is excreted by the kidney, mainly by tubular secretion.', d: true, n: 'True. About 10% is excreted in the bile and up to 20% is metabolised. [[K3 s. 344]]' },
  ],
};
VERI.sorular['far23b-2'] = {
  no: 2, kok: 'Cephalosporins, carbapenems and monobactams', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 344–346]]',
  onermeler: [
    { t: 'Among the cephalosporins, the half-life of drugs other than ceftriaxone is generally short, at 1–1.5 hours, whereas the t½ of ceftriaxone is 5.5–11 hours.', d: true, n: 'True. The long half-life allows ceftriaxone to be given as a single daily dose. [[K3 s. 345]]' },
    { t: 'Because imipenem is not broken down by dehydropeptidase, it can be used alone, like meropenem, and safely in bacterial meningitis.', d: false, n: 'False. Imipenem is metabolised by renal dehydropeptidase and is therefore given with cilastatin. Neurotoxicity at high doses limits its use in meningitis. Meropenem does not require cilastatin and appears suitable for treating meningitis. [[K3 s. 346]]' },
    { t: 'The fifth-generation cephalosporins ceftaroline and ceftobiprole are active against multidrug-resistant S. aureus strains such as MRSA, VISA and VRSA.', d: true, n: 'True. In Table 23.4 these two fifth-generation drugs are listed as also active against multidrug-resistant S. aureus. [[K3 s. 345]]' },
    { t: 'Ertapenem has broader activity against P. aeruginosa than imipenem and meropenem.', d: false, n: 'False. The spectrum of ertapenem is narrower than that of meropenem and imipenem; it is less active against P. aeruginosa and some Gram-positive organisms. [[K3 s. 346]]' },
    { t: 'All carbapenems require dose reduction in renal failure, while the spectrum of the monobactam aztreonam is limited to aerobic Gram-negative bacteria.', d: true, n: 'True. Aztreonam is the only monobactam in clinical use; in severe Pseudomonas infection it is often combined with gentamicin, and in cystic fibrosis it is given by nebuliser. [[K3 s. 346–347]]' },
  ],
};
VERI.sorular['far23b-3'] = {
  no: 3, kok: 'Penicillin allergy and cross-reactivity between β-lactams', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 346–347]]',
  onermeler: [
    { t: 'Since true IgE sensitisation is confirmed on skin testing in the great majority of patients reporting penicillin allergy, taking a history before anaesthesia is unnecessary.', d: false, n: 'False. In >90% of those reporting allergy there is no IgE sensitisation on skin testing; however, because penicillins remain among the most common causes of anaphylaxis during anaesthesia and in intensive care, it is important to take a history and, where possible, arrange allergy testing. [[K3 s. 346–347]]' },
    { t: 'Up to 10% of patients with true penicillin allergy may also react to cephalosporins.', d: true, n: 'True. The molecule has more than one antigenic part, and there is some degree of cross-reactivity between the groups. [[K3 s. 347]]' },
    { t: 'Only about half of patients with a positive penicillin skin prick test tolerate carbapenems.', d: false, n: 'False. The figures suggest that 99% of those with a positive skin prick test will tolerate carbapenems. [[K3 s. 347]]' },
    { t: 'Because aztreonam shows a high degree of cross-reactivity with penicillins, it is contraindicated in patients with penicillin allergy.', d: false, n: 'False. There is no evidence of immunological cross-reactivity between penicillins and monobactams; aztreonam can be given normally to patients allergic to penicillin. [[K3 s. 346–347]]' },
    { t: 'When taking an allergy history, distinguish IgE-mediated anaphylaxis from severe non-IgE reactions such as Stevens–Johnson syndrome and from gastrointestinal side effects such as nausea/diarrhoea.', d: true, n: 'True. The strategy recommended by the book is to distinguish these three situations by history and, ideally, to perform allergy testing. [[K3 s. 347]]' },
  ],
};

const A23B_NAV = [
  ['penisilin', 'Penicillins'], ['pen-farm', 'Kinetics & inhibitors'],
  ['sef', 'Cephalosporins'], ['karba', 'Carbapenems & aztreonam'], ['alerji', 'Allergy & cross-reactivity'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/23b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 23 · Lesson 23b', baslik: 'Beta-lactam antibiotics',
  lede: 'The four β-lactam classes that target cell wall synthesis (<a href="#/dersler/farmakoloji/23a">23a</a>) — penicillins, cephalosporins, carbapenems and monobactams — are discussed in terms of their mechanisms of action, pharmacokinetics and allergic cross-reactivity. [[K3 s. 342–347]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A23B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a23b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a23b-penisilin">
  <h2>Penicillins: classification and mechanism of action</h2>
  <p class="intro">Penicillins consist of a β-lactam ring fused to a thiazolidine ring; the acyl side chain determines susceptibility to breakdown in gastric acid and the antibacterial spectrum (an intact β-lactam ring is essential for activity). [[K3 s. 342]]</p>
  <div class="viz"><div class="viz-head"><h3>What changes in the cell wall when the PBP is bound?</h3></div><div data-viz="a23b_pbp"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration. Follow the ring and the bonds between the peptidoglycan chains. [[K3 s. 342–343]]</p></div>
  <ul class="ozet">
    <li><b>Natural and semi-synthetic groups.</b> Only penicillin V (acid-resistant) and penicillin G (acid-labile) are synthesised naturally; the others are semi-synthetic. Penicillins are most active against Gram-positive bacteria. [[K3 s. 342]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Class</th><th>Examples</th><th>Activity</th></tr></thead>
    <tbody>
      <tr><td><b>Narrow-spectrum, natural</b></td><td>Benzylpenicillin (penicillin G), phenoxymethylpenicillin (penicillin V)</td><td>Gram-positive cocci (meningococcal infections)</td></tr>
      <tr><td><b>Narrow-spectrum, semi-synthetic</b></td><td>Flucloxacillin</td><td>Infections caused by penicillinase-producing staphylococci</td></tr>
      <tr><td><b>Narrow-spectrum, resistant to staphylococcal β-lactamase</b></td><td>Temocillin</td><td>β-lactamase-producing Gram-negative bacteria (except Pseudomonas)</td></tr>
      <tr><td><b>Broad-spectrum</b></td><td>Ampicillin, amoxicillin, co-amoxiclav</td><td>Gram-positive and some Gram-negative organisms (resistance reduces the efficacy of ampicillin/amoxicillin; co-amoxiclav = amoxicillin + clavulanic acid)</td></tr>
      <tr><td><b>Antipseudomonal</b></td><td>Piperacillin, ticarcillin</td><td>Broad spectrum against Gram-positive, Gram-negative and anaerobic organisms</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Atlas note.</b> Although Table 23.3 lists meningococci in the Gram-positive cocci row, <i>Neisseria meningitidis</i> is Gram-negative; and although temocillin is written under the heading "resistant to staphylococcal β-lactamase", it is active only against susceptible Gram-negative bacilli (Gram-positives and anaerobes are naturally resistant). [[K3 s. 342]]</div>
  <ul class="ozet" style="margin-top:14px">
    <li><b>PBP inactivation and differences in lysis.</b> The β-lactam ring, which mimics the <b>D-ala-D-ala</b> substrate on the peptidoglycan side chain, binds covalently to the active-site serine of the <b>PBP (penicillin-binding protein / transpeptidase)</b> that builds the cross-links; the ring opens and the enzyme is irreversibly inactivated. <b>β-lactamases</b>, which are encoded on chromosomes and plasmids and can spread, hydrolyse the β-lactam ring and cause acquired resistance. Gram-positive cocci grow with a weakened wall and undergo lysis, but β-lactams rarely achieve complete eradication: <i>persister</i> cells stay dormant until the drug is withdrawn; because wall damage increases entry of gentamicin into the cell, adding this synergistic drug can achieve complete eradication. In Gram-negative bacilli the thin peptidoglycan is damaged but the outer LPS layer stays intact, so hydrostatic pressure produces a <b>spheroplast</b> and lysis may follow; in <i>H. influenzae</i>, low intracellular osmolality makes lysis rare. Once the drug is withdrawn, the bacteria can regain their rod shape and resume division. [[K3 s. 343]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a23b-pen-farm">
  <h2>Penicillin pharmacokinetics, inhibitors and adverse effects</h2>
  <p class="intro">Penicillins are time-dependent bactericidal antibiotics: the concentration must remain above the MIC for as long as possible (<a href="#/dersler/farmakoloji/23a">23a</a>); their oral absorption varies with their susceptibility to gastric acid. [[K3 s. 344]]</p>
  <ul><li>The main route of elimination is renal tubular secretion. [[K3 s. 344]]</li><li>Amoxicillin is combined with clavulanic acid, and piperacillin with tazobactam. [[K3 s. 344]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>When does the plasma level fall by half?</h3></div><div data-viz="a23b_pen_farm"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curve is calculated from the half-life given in the book. The starting level is set equal to one for both drugs. [[K3 s. 344]]</p></div>
  <ul class="ozet">
    <li><b>Pharmacokinetics and β-lactamase inhibitors.</b> Amoxicillin is absorbed more readily than ampicillin, whereas benzylpenicillin (penicillin G) is very acid-labile and is therefore given only parenterally. Plasma t½ is short (benzylpenicillin 30 min, ampicillin 2 h). Distribution to tissues is generally good, but inflammation is needed for penicillins to penetrate bone and cross the blood–brain barrier. 60–90% is excreted unchanged by the kidney (mainly by tubular secretion), 10% in the bile, and up to 20% is metabolised. Of the β-lactamase inhibitors, <b>clavulanic acid</b> (with amoxicillin, as co-amoxiclav) has weak intrinsic antibacterial activity, whereas <b>tazobactam</b> (with piperacillin) has no intrinsic activity; these combinations can restore susceptibility in β-lactamase-producing bacteria. [[K3 s. 344]]</li>
    <li><b>Adverse effects.</b> Hypersensitivity (allergy in up to 10%; anaphylaxis 0.01% [1 in 10,000]). Benzylpenicillin is the most proconvulsant of the β-lactams: intrathecal injection, high IV doses in renal failure + meningitis, or concurrent probenecid can cause convulsions and encephalopathy through toxic CSF levels. Diarrhoea is common with oral therapy; with ampicillin, pseudomembranous colitis occurs in 0.3–0.7% and a maculopapular rash in 10%. [[K3 s. 344]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a23b-sef">
  <h2>Cephalosporins</h2>
  <p class="intro">The <b>cephem</b> nucleus, a β-lactam ring fused to a dihydrothiazine ring, is more resistant to hydrolysis by β-lactamases. Cephalosporins are bactericidal and disrupt peptidoglycan. Successive generations retain Gram-positive cover and show increasing activity against Gram-negative organisms. Cephalosporins are used to treat a wide range of Gram-positive infections. [[K3 s. 344–345]]</p>
  <div class="viz"><div class="viz-head"><h3>The same β-lactam ring, two different nuclei</h3></div><div data-viz="a23b_sef"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Original nucleus diagram based on Figure 23.3. The R symbols indicate variable groups. [[K3 s. 343–344]]</p></div>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Generation</th><th>Examples</th><th>Key feature</th></tr></thead>
    <tbody>
      <tr><td><b>1st generation</b></td><td>Cefaclor, cefalexin, cefradine</td><td>Narrow spectrum; against Gram-positive cocci</td></tr>
      <tr><td><b>2nd generation</b></td><td>Cefuroxime, cefaclor, cefoxitin</td><td>Narrow spectrum against Gram-positive cocci; cefuroxime is also active against <i>H. influenzae</i></td></tr>
      <tr><td><b>3rd generation</b></td><td>Cefotaxime, ceftazidime, ceftriaxone</td><td>Broad spectrum, β-lactamase resistance ↑, G+ potency ↓, <i>Pseudomonas</i> susceptible, crosses the blood–brain barrier</td></tr>
      <tr><td><b>4th generation</b> (unavailable in the UK)</td><td>Cefepime, cefpirome</td><td>Active against <i>Enterobacter</i> and <i>Pseudomonas</i></td></tr>
      <tr><td><b>5th generation</b></td><td>Ceftaroline, ceftobiprole</td><td>Active against multidrug-resistant <i>S. aureus</i>, including MRSA, VISA and VRSA</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Atlas note.</b> Table 23.4 counts cefaclor in both the 1st and 2nd generations and uses the spelling "ceftobripole" in the 5th generation; cefaclor is a second-generation agent in the standard classification, and the standard generic name is ceftobiprole. [[K3 s. 345]]</div>
  <ul class="ozet" style="margin-top:14px">
    <li><b>Pharmacokinetics and adverse effects.</b> They distribute widely and cross the placenta readily; the 1st and 2nd generations enter the CSF poorly, whereas the 3rd generation (ceftriaxone, cefotaxime) crosses well, especially when the meninges are inflamed. Most have a half-life of 1–1.5 h, whereas <b>ceftriaxone</b>, with a t½ of 5.5–11 h, is given once daily. Cefradine, cefuroxime and ceftazidime are excreted unchanged in the urine; <b>cefotaxime</b> is broken down in the liver to metabolites with 10% of the activity of the parent drug (50% is excreted unchanged in the urine). They are eliminated by renal filtration and tubular secretion; probenecid raises peak concentration and t½, but less than with penicillins. Cross-sensitivity with penicillins and antibiotic-associated colitis, especially with the 3rd generation, may develop. [[K3 s. 345]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a23b-karba">
  <h2>Carbapenems and monobactams</h2>
  <p class="intro">In carbapenems, the modified fused β-lactam ring confers resistance to most β-lactamases (although carbapenem-hydrolysing β-lactamases are increasing and may limit treatment); they are bactericidal drugs that disrupt cell wall synthesis. Monobactams, by contrast, are monocyclic. [[K3 s. 345–346]]</p>
  <ul><li>The long half-life of ertapenem allows once-daily dosing. [[K3 s. 346]]</li><li>The spectrum of aztreonam is limited to aerobic Gram-negative bacteria. [[K3 s. 346]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>How does cilastatin protect imipenem?</h3></div><div data-viz="a23b_karba"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic illustration. The opening ring represents breakdown of the drug. [[K3 s. 346]]</p></div>
  <ul class="ozet">
    <li><b>Carbapenems (dose reduction in renal failure for all).</b> They are active against aerobic G+, aerobic G− (especially <i>P. aeruginosa</i>) and anaerobes; the book states that, as a class, they do not cover MRSA or <i>E. faecalis</i>, and notes that <i>Pseudomonas</i> resistance may increase when they are used alone. <b>Imipenem:</b> resistant to β-lactamase; moderately active against <i>C. perfringens</i>; induces β-lactamase expression in <i>Pseudomonas</i>, reducing the efficacy of other β-lactams; because it is broken down by renal dehydropeptidase it is combined with <b>cilastatin</b>; its very high doses are neurotoxic, especially when the meninges are inflamed, which limits its use in meningitis. <b>Meropenem:</b> not broken down by renal dehydropeptidase (cilastatin is not needed) and appears less neurotoxic; suitable for the treatment of bacterial meningitis. <b>Ertapenem:</b> narrower spectrum than meropenem and imipenem (less active against <i>Pseudomonas</i> and some G+ organisms); given once daily because of its long t½. [[K3 s. 346]]</li>
    <li><b>Monobactam (aztreonam).</b> It is the only monobactam in clinical use; its spectrum is limited to aerobic Gram-negative bacteria (<i>Enterobacter</i> and <i>Pseudomonas</i> are susceptible). In severe <i>Pseudomonas</i> infection it is often combined with gentamicin; in cystic fibrosis it is given by nebuliser for chronic <i>Pseudomonas</i> infection. It can be used in patients allergic to penicillin. [[K3 s. 346–347]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book generalises that no carbapenem covers <i>E. faecalis</i>; imipenem–cilastatin is effective against some susceptible <i>E. faecalis</i> strains. [[K3 s. 346]]</div>
</section>

<section class="wrap blk ders-sec" id="a23b-alerji">
  <h2>Allergy to penicillin and related drugs</h2>
  <p class="intro">In more than 90% of patients reporting penicillin allergy, true IgE sensitisation is not found on skin testing (mislabelling, misinterpretation of side effects, or, rarely, resolution over time); nevertheless, penicillins are among the most common causes of anaphylaxis in anaesthesia and intensive care. [[K3 s. 346–347]]</p>
  <ul><li>In true penicillin allergy, the rate of a similar reaction to cephalosporins can be as high as 10%. [[K3 s. 347]]</li><li>It is reported that 99% of those with a positive penicillin skin prick test can tolerate carbapenems. [[K3 s. 347]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>How can the history help distinguish reactions reported as penicillin allergy?</h3></div><div data-viz="a23b_alerji"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The diagram shows how to distinguish reactions from the history. The book recommends that reported allergy ideally be evaluated by testing. [[K3 s. 346–347]]</p></div>
  <ul class="ozet">
    <li><b>History, confirmation and cross-reactivity.</b> Because of multiple antigenic sites, cross-reactivity can develop between β-lactams. The history should distinguish IgE-mediated anaphylaxis from severe non-IgE reactions such as Stevens–Johnson syndrome and from GI side effects such as nausea/diarrhoea, and allergy testing should ideally be performed. In true penicillin allergy, <b>up to 10%</b> of patients may react to cephalosporins; <b>99%</b> of patients with a positive penicillin skin prick test are thought to tolerate carbapenems; and there is no evidence of immunological cross-reactivity between penicillins and monobactams, so <b>aztreonam</b> can be given normally. [[K3 s. 346–347]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a23b-p1">
  <h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far23b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far23b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far23b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a23b-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>An intensive care patient with a penicillin allergy label develops bacterial meningitis or severe Gram-negative sepsis. Explain the assessment of the allergy history, cross-reactivity between β-lactams, and the key pharmacological differences between meropenem and imipenem.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Skin testing shows no evidence of IgE-mediated sensitisation in more than 90% of patients reporting penicillin allergy. Even so, penicillins are among the most common causes of anaphylaxis during anaesthesia and in intensive care. Use the history to distinguish IgE-mediated anaphylaxis from severe non-IgE-mediated reactions such as Stevens–Johnson syndrome and from GI side effects. Ideally, confirm the suspected allergy by testing. [[K3 s. 346–347]]</li>
    <li>In true penicillin allergy, cross-reaction with cephalosporins of up to 10% may be seen, whereas 99% of those with a positive skin prick test tolerate carbapenems; there is no evidence of immunological cross-reactivity for aztreonam (monocyclic, aerobic G− only) and it can be given normally. [[K3 s. 346–347]]</li>
    <li>Penicillin and the other β-lactams mimic D-ala-D-ala and irreversibly inactivate the PBP transpeptidases; resistance develops through hydrolysis by chromosome- or plasmid-derived β-lactamases. [[K3 s. 343]]</li>
    <li>All carbapenems require dose reduction in renal failure; imipenem is broken down by renal dehydropeptidase and is therefore combined with cilastatin, and it is neurotoxic at high doses/in meningitis, whereas meropenem does not require cilastatin, appears less neurotoxic and is suitable for meningitis. [[K3 s. 345–346]]</li>
    <li>If cephalosporin options are being considered, 3rd-generation ceftriaxone (t½ 5.5–11 h, once daily) and cefotaxime penetrate the CSF well when the meninges are inflamed, but cross-sensitivity with penicillin and the risk of colitis must be taken into account. [[K3 s. 345]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> In a summary diagram, show penicillin (thiazolidine + β-lactam), cephalosporin (dihydrothiazine + β-lactam) and aztreonam (monocyclic), together with the cross-reactivity rates in true allergy (10% cephalosporin, 99% carbapenem tolerance, no monobactam cross-reactivity). [[K3 s. 342–347]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> What is the difference between clavulanic acid and tazobactam? How do persister formation in G+ cocci and spheroplast formation in G− bacilli differ? [[K3 s. 343–344]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a23b-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>β-lactams mimic D-ala-D-ala, bind covalently to the active-site serine of the PBP and irreversibly inhibit the transpeptidase; clavulanic acid (weak intrinsic activity) and tazobactam (no antibacterial effect of its own) are β-lactamase inhibitors. [[K3 s. 343–344]]</li>
    <li>Benzylpenicillin is the most proconvulsant β-lactam (t½ 30 min vs 2 h for ampicillin); 60–90% is excreted unchanged by the kidney, mainly by tubular secretion. [[K3 s. 344]]</li>
    <li>Among the cephalosporins, 3rd-generation agents penetrate the CSF. Ceftriaxone has a t½ of 5.5–11 h and is given once daily; the 5th generation (ceftaroline, ceftobiprole) is active against MRSA/VISA/VRSA. [[K3 s. 344–345]]</li>
    <li>Imipenem is combined with cilastatin and is limited by neurotoxicity in meningitis; meropenem does not require cilastatin and suitable for meningitis; dose is reduced in renal failure for all carbapenems. [[K3 s. 345–346]]</li>
    <li>In true penicillin allergy, the following apply: ≤10% cephalosporin reaction, 99% carbapenem tolerance, and no evidence of cross-reactivity with aztreonam. [[K3 s. 346–347]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="23b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/23a">← 23a · Bacteria and principles of antibiotic therapy</a><a href="#/dersler/farmakoloji/23c">Next: 23c · Other antibacterial drugs →</a></nav>
</section>`,
};
