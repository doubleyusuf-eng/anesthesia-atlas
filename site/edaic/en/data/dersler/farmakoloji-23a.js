/* Farmakoloji · Bölüm 23 · Ders 23a: Bakteriler ve antibiyotik tedavisinin ilkeleri (K3 s. 335–342, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far23a-1'] = {
  no: 1, kok: 'Eukaryote–prokaryote differences, classification of bacteria and antibiotic targets', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 335–338]]',
  onermeler: [
    { t: 'Prokaryotic ribosomes consist of 30S and 50S subunits; eukaryotic ribosomes consist of 60S and 40S subunits.', d: true, n: 'True. In addition, eukaryotic membranes contain sterols, and eukaryotes have membrane-bound organelles, including a nucleus. [[K3 s. 336]]' },
    { t: 'In Gram-positive bacteria, the peptidoglycan layer is covered by an outer membrane rich in lipopolysaccharide.', d: false, n: 'False. Gram-negative bacteria have a thin peptidoglycan layer covered by an LPS-containing outer membrane. Gram-positive bacteria have a thick peptidoglycan layer and no outer membrane. [[K3 s. 336]]' },
    { t: 'Lipopolysaccharide (endotoxin) released when Gram-negative bacteria are killed can cause an excessive cytokine response.', d: true, n: 'True. Gram-negative cell lysis can release large amounts of LPS and trigger an excessive cytokine response in the patient. [[K3 s. 336]]' },
    { t: 'Plant, algal and fungal cell walls contain peptidoglycan, whereas human cell walls contain sterols.', d: false, n: 'False. Eukaryotic cell walls never contain peptidoglycan, and animal/human cells have no cell wall. [[K3 s. 336]]' },
    { t: 'Polymyxins, colistins and daptomycin act by blocking bacterial cell wall synthesis.', d: false, n: 'False. These drugs disrupt the integrity of the cytoplasmic membrane; those that inhibit cell wall synthesis are the β-lactams and glycopeptides. [[K3 s. 337–338]]' },
  ],
};
VERI.sorular['far23a-2'] = {
  no: 2, kok: 'Antibiotic pharmacokinetics and local tissue factors', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 338–339]]',
  onermeler: [
    { t: 'At the site of infection, the plasma protein-bound and free fractions of an antibiotic are equally active.', d: false, n: 'False. Only unbound (free) drug is active; passive capillary diffusion into tissue depends on local perfusion and barriers. [[K3 s. 338–339]]' },
    { t: 'Because passage of aminoglycosides across the bacterial cell wall is oxygen-dependent, their efficacy is reduced in anaerobic environments.', d: true, n: 'True. In addition, low pH in infected tissue can inactivate gentamicin and erythromycin; the Ca²⁺ concentration can adversely affect gentamicin. [[K3 s. 339]]' },
    { t: 'Erythromycin, azithromycin, moxifloxacin, clindamycin and rifampicin are excreted mainly in the bile.', d: true, n: 'True. In contrast, β-lactams are excreted by the kidney through glomerular filtration and tubular secretion (probenecid reduces secretion competitively). [[K3 s. 339]]' },
    { t: 'The brain, kidney, liver and heart are the organs with the poorest antibiotic penetration because of their low perfusion.', d: false, n: 'False. These organs have the highest perfusion (in the brain, penetration is limited by the blood–brain barrier). Perfusion is low in tendons and in tissues affected by conditions such as distal diabetic osteomyelitis. [[K3 s. 338]]' },
    { t: 'Biofilm formed by bacteria and their secretions adheres to foreign bodies and protects the bacteria from both the host response and antibiotics.', d: true, n: 'True. It is one of the five local factors in infected tissue. [[K3 s. 339]]' },
  ],
};
VERI.sorular['far23a-3'] = {
  no: 3, kok: 'MIC, MBC, killing profiles and drug interactions', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 339–341]]',
  onermeler: [
    { t: 'For bactericidal antibiotics, the minimum bactericidal concentration (MBC) is markedly higher than the minimum inhibitory concentration (MIC).', d: false, n: 'False. For bactericidal agents MBC ≈ MIC, whereas for bacteriostatic drugs the MBC is many times the MIC. [[K3 s. 340]]' },
    { t: 'Bacteriostatic antibiotic therapy alone is generally inadequate in immunodeficiency or in early infection of sites such as the CSF.', d: true, n: 'True. Bacteriostatic drugs arrest growth and rely on host defences for clearance. These defences are ineffective in the situations described. Bactericidal drugs kill bacteria independently of host defences. [[K3 s. 339–340]]' },
    { t: 'Penicillins and vancomycin are time-dependent bactericidal drugs; the aim is to keep the blood concentration above the MIC for at least 50% of the dosing interval.', d: true, n: 'True. They have a minimal post-antibiotic effect (PAE), and a higher peak concentration does not increase bacterial killing; for vancomycin and teicoplanin, keeping the free trough level above the MIC is recommended. [[K3 s. 341]]' },
    { t: 'Combining a slowly bactericidal β-lactam with an aminoglycoside increases aminoglycoside entry through wall damage and produces rapid bactericidal synergy.', d: true, n: 'True. When an aminoglycoside alone is only bacteriostatic at the serum concentration achieved with a standard dose, the combination produces a rapid bactericidal effect. [[K3 s. 341]]' },
    { t: 'When tetracycline and penicillin are given together, they accelerate bacterial growth and enhance the lytic effect of penicillin.', d: false, n: 'False. Antagonism occurs; penicillin requires a growing organism, and tetracycline prevents growth and so reduces the penicillin sensitivity of some bacteria. [[K3 s. 341]]' },
  ],
};

const A23A_NAV = [
  ['yapi', 'Structure & Classification'], ['hedefler', 'Targets'],
  ['pk', 'Pharmacokinetics'], ['pd', 'Pharmacodynamics'], ['kombinasyon', 'Combinations'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/23a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 23 · Lesson 23a', baslik: 'Bacteria and principles of antibiotic therapy',
  lede: 'This first lesson of the antimicrobials chapter covers differences between eukaryotes and prokaryotes, bacterial classification by staining pattern and O₂ requirement, the four antibiotic targets, tissue pharmacokinetics and pharmacodynamic principles based on MIC/MBC. [[K3 s. 335–342]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A23A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a23a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a23a-yapi">
  <h2>Eukaryotes, prokaryotes and classification of bacteria</h2>
  <p class="intro">Microorganisms that cause disease in humans fall into five classes: bacteria, viruses, fungi, protozoa and algae; bacteria are prokaryotes, whereas the other cellular classes and humans are eukaryotes. [[K3 s. 335]]</p>
  <div class="viz"><div class="viz-head"><h3>How do Gram-positive and Gram-negative bacteria differ in cell wall structure and staining?</h3></div><div data-viz="a23a_gram"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The schematic sections are shown from the same direction. [[K3 s. 335–336]]</p></div>
  <ul class="ozet">
    <li><b>Selective toxicity.</b> Eukaryotes are larger, more complex and have a larger internal volume than prokaryotes; these are the key differences that allow antimicrobial drugs to be toxic to the microorganism without harming the host. [[K3 s. 335]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Structural component</th><th>Eukaryotes (humans, fungi, plants, algae, protozoa)</th><th>Prokaryotes (bacteria)</th></tr></thead>
    <tbody>
      <tr><td><b>Cell membrane</b></td><td>Phospholipid bilayer containing sterols</td><td>Phospholipid bilayer without sterols</td></tr>
      <tr><td><b>Ribosomes</b></td><td>60S and 40S</td><td>30S and 50S</td></tr>
      <tr><td><b>Cell wall</b></td><td>Present in plants, algae and fungi. Never contains peptidoglycan. Absent in animals, including humans.</td><td>All have a cell wall containing peptidoglycan</td></tr>
      <tr><td><b>Organelles</b></td><td>Membrane-bound organelles, including a nucleus</td><td>No nucleus or membrane-bound organelles</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Atlas note.</b> The book states that all prokaryotes have a peptidoglycan wall and a sterol-free membrane; mycoplasmas have no cell wall and contain sterols in their plasma membrane. In Gram staining, the counterstain is called "sufenin" in the book; the standard term is safranin. [[K3 s. 335–336]]</div>
  <ul class="ozet" style="margin-top:14px">
    <li><b>Classification criteria.</b> Bacteria are classified by morphology (coccus, rod, etc.), colony arrangement (clusters, chains), staining and aerobic/anaerobic growth; the staining pattern guides antibiotic choice and three groups are defined: (1) <b>Gram-positive:</b> these bacteria have a thick peptidoglycan wall and no outer membrane. They retain crystal violet and stain purple; (2) <b>Gram-negative:</b> these bacteria have a thin peptidoglycan layer covered by an outer membrane rich in lipopolysaccharide (LPS). They stain pink with the counterstain. LPS (endotoxin) released on bacterial lysis can cause an excessive cytokine response; (3) <b>Acid-fast bacilli:</b> retain the red dye even after exposure to an acid/alcohol mixture. Aerobic bacteria need oxygen and anaerobes do not; combined with Gram staining, this property allows almost all bacteria to be classified. [[K3 s. 335–336]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Group</th><th>Examples of bacteria (Table 23.2)</th></tr></thead>
    <tbody>
      <tr><td><b>Aerobic Gram-positive cocci</b></td><td><i>S. aureus, S. epidermidis, S. pneumoniae, E. faecalis</i></td></tr>
      <tr><td><b>Aerobic Gram-positive bacilli</b></td><td><i>B. anthracis</i></td></tr>
      <tr><td><b>Aerobic Gram-negative cocci</b></td><td><i>N. gonorrhoeae, N. meningitidis, M. catarrhalis</i></td></tr>
      <tr><td><b>Aerobic Gram-negative bacilli</b></td><td><i>H. influenzae, Klebsiella, P. aeruginosa, Enterobacter, Campylobacter, Salmonella, Legionella, Proteus, Citrobacter, Serratia, M. tuberculosis, M. avium, Y. pestis</i></td></tr>
      <tr><td><b>Anaerobic Gram-positive cocci</b></td><td><i>Streptococcus viridians</i></td></tr>
      <tr><td><b>Anaerobic Gram-positive bacilli</b></td><td><i>Actinomyces, C. difficile, C. perfringens, Lactobacillus, Listeria</i></td></tr>
      <tr><td><b>Anaerobic Gram-negative bacilli</b></td><td><i>Bacteroides, E. coli</i></td></tr>
      <tr><td><b>Anaerobic Gram-negative cocci</b></td><td>—</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Atlas note.</b> In Table 23.2 the book lists <i>Mycobacteria</i> species under Gram-negative bacilli and <i>E. coli</i> in the anaerobic row; mycobacteria are acid-fast aerobic/weakly Gram-positive rods, and <i>E. coli</i> is a facultative anaerobe. [[K3 s. 337]]</div>
</section>

<section class="wrap blk ders-sec" id="a23a-hedefler">
  <h2>Antibiotic definitions and the four main targets</h2>
  <p class="intro">Natural antibiotics are chemicals produced by one microorganism against another, whereas synthetic antimicrobials are chemotherapeutic agents (for simplicity, the book calls them all "antibiotics"). [[K3 s. 337]]</p>
  <ul class="ozet">
    <li><b>Four therapeutic targets.</b> Antibiotics are classified by mechanism of action (more simply, bactericidal or bacteriostatic) or by chemical structure: (1) <b>Inhibition of cell wall synthesis:</b> β-lactams and glycopeptides (Gram-positives depend on the thick peptidoglycan layer and carry no outer LPS membrane, so they are more sensitive than Gram-negatives); (2) <b>Inhibition of protein synthesis:</b> aminoglycosides, tetracyclines, macrolides and oxazolidinones; (3) <b>Disruption of cytoplasmic membrane integrity:</b> polymyxins, colistins and daptomycin; (4) <b>Inhibition of nucleic acid replication:</b> fluoroquinolones, sulphonamides, rifampicin and metronidazole. [[K3 s. 337–338]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Where in the bacterium does an antibiotic act?</h3></div><div data-viz="a23a_hedefler"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The bacterial section is schematic. [[K3 s. 337–338]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a23a-pk">
  <h2>Pharmacokinetics of antibiotics and local tissue factors</h2>
  <p class="intro">The most common route of reaching tissue is passive capillary diffusion; this depends on local perfusion, the capillary barrier, drug protein binding, lipid solubility and pKa. [[K3 s. 338]]</p>
  <ul class="ozet">
    <li><b>Perfusion, barriers and protein binding.</b> Perfusion is highest in the brain, kidney, liver and heart; it is low in tendons and in tissues affected by conditions such as distal diabetic osteomyelitis. The non-fenestrated blood–brain barrier (BBB) limits passage of water-soluble β-lactams compared with lipophilic metronidazole, but increasing the β-lactam dose can overcome this difficulty; although meningeal inflammation makes the barrier more permeable, high β-lactam doses are used in CNS infection. Only unbound (free) drug is effective; for a highly protein-bound drug, the total level may appear adequate while the free drug concentration remains below the bactericidal concentration. [[K3 s. 338–339]]</li>
    <li><b>Five local tissue factors.</b> (1) Low pH in infected tissue can inactivate gentamicin and erythromycin; (2) local hypoxia: because aminoglycoside penetration of the wall is O₂-dependent, efficacy falls in an anaerobic environment; (3) bacteria produce substances that inactivate antibiotics (e.g. β-lactams); (4) the Ca²⁺ concentration can adversely affect, for example, gentamicin; (5) biofilm, made up of microorganisms and secretions adhering to foreign bodies, protects bacteria from the host and from antibiotics. [[K3 s. 339]]</li>
    <li><b>Elimination.</b> After an IV bolus, the serum level first falls through distribution to tissues, then through elimination (metabolism and excretion); hepatic and renal routes may give the clinician an advantage, but cause difficulty in multi-organ failure. β-lactams are excreted by glomerular filtration + tubular secretion; probenecid reduces excretion by competitively inhibiting active secretion of penicillin, cephalosporins and some β-lactams. Following glomerular filtration, gentamicin can reach urinary concentrations sufficient to treat infection with an organism considered "resistant" in other tissues. Erythromycin, azithromycin, moxifloxacin, clindamycin and rifampicin are excreted mainly from the liver into bile. [[K3 s. 339]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>How does protein binding affect passage into tissue?</h3></div><div data-viz="a23a_yerel"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">In the schematic, the dots trace free and bound drug. [[K3 s. 338–339]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a23a-pd">
  <h2>Pharmacodynamics: MIC, MBC, PAE and killing profiles</h2>
  <p class="intro">An appropriate regimen is critical both for success and for preventing resistance. Bacteriostatics stop growth and leave clearance to host defences (inadequate in immunodeficiency or early in CSF infection), whereas bactericidal agents kill bacteria independently of host defences. [[K3 s. 339–340]]</p>
  <div class="viz"><div class="viz-head"><h3>Time above MIC and peak level</h3></div><div data-viz="a23a_pd"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The curves are qualitative. Half of the dosing interval shows the time criterion in K3. [[K3 s. 340–341]]</p></div>
  <ul class="ozet">
    <li><b>MIC, MBC and breakpoints.</b> The MIC is the lowest drug concentration that prevents visible turbidity on overnight incubation under standard conditions (low-protein medium, pH 7.2, standard temperature, fixed aerobic inoculum — quite different from the site of infection) and is a measure of potency (low if sensitive, high if resistant). The MBC is the lowest concentration needed for bacterial death (≈ MIC for bactericidal drugs, ≫ MIC for bacteriostatic drugs). The "breakthrough MIC" is the cut-off that separates sensitive from resistant. Drug concentrations are low in abscess cavities and poorly perfused tissues. Active accumulation produces high concentrations in bile and urine. [[K3 s. 340]]</li>
    <li><b>Concentration zones and PAE.</b> At levels &gt;MBC, bacteria are killed; between MBC and MIC there is stasis or decline depending on host response. Below the MIC, suppression continues through three mechanisms: <b>PAE</b> (suppression of growth after brief exposure, without host defences), <b>PALE</b> (increased sensitivity to leucocytes and host defences) and <b>MAC</b> (minimum antibacterial concentration: in the range &gt;MAC and &lt;MIC, bacterial morphology changes, division slows and PAE is prolonged). In immunosuppressed patients or at certain sites of infection, rapidly dividing bacteria can double every 20 min; the rate of regrowth depends on host defences and the bacterial species, and the next dose must be given before significant regrowth. [[K3 s. 340]]</li>
    <li><b>Three pharmacodynamic classes.</b> (1) <i>Time-dependent bactericidal</i> (penicillins, vancomycin): kill slowly; the time above the MIC (≥50% of the dosing interval) matters rather than the peak increase, PAE is minimal and frequent dosing is required. Although continuous infusion after a loading dose seems appropriate, the book notes there is little evidence of better results; for vancomycin and teicoplanin, keeping the free trough level above the MIC is recommended. (2) <i>Concentration-dependent bactericidal</i> (aminoglycosides, fluoroquinolones, daptomycin, colistin, metronidazole): a high peak kills more bacteria, PAE is long, efficacy depends on Cmax and the time &gt;MIC, and the amount of drug rather than the dosing frequency is decisive; if adverse effects are not also concentration-dependent, increasing the dose maximises the speed and degree of killing. (3) <i>Mainly bacteriostatic</i>: have a prolonged PAE and efficacy is determined by the time &gt;MIC. [[K3 s. 340–341]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The threshold separating sensitive from resistant, called "breakthrough MIC" in the book, is termed "clinical breakpoint" in standard microbiology terminology. [[K3 s. 340]]</div>
</section>

<section class="wrap blk ders-sec" id="a23a-kombinasyon">
  <h2>Antibiotic combinations and transition to β-lactams</h2>
  <p class="intro">Using antibiotics together does not always give a simple additive effect; depending on the mechanism of action and growth rate, synergism or antagonism may develop. [[K3 s. 341]]</p>
  <div class="viz"><div class="viz-head"><h3>Synergy and antagonism with penicillin</h3></div><div data-viz="a23a_komb"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic wall section and intracellular target. [[K3 s. 341]]</p></div>
  <ul class="ozet">
    <li><b>Synergism and antagonism.</b> When a slowly bactericidal β-lactam or glycopeptide is combined with an aminoglycoside that is only bacteriostatic at standard-dose serum levels, wall damage increases aminoglycoside passage and rapid bactericidal synergy results. Conversely, penicillin needs a growing organism to cause lysis; tetracycline stops cell growth and so reduces the sensitivity of some bacteria to penicillin (antagonism). [[K3 s. 341]]</li>
    <li><b>Beta-lactam subclasses.</b> The four main classes of β-lactam antibiotics that inhibit cell wall synthesis — penicillins, cephalosporins, carbapenems and monobactams — are covered in detail in the next lesson (<a href="#/dersler/farmakoloji/23b">23b</a>). [[K3 s. 342]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a23a-p1">
  <h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far23a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far23a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far23a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a23a-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>An intensive care patient starts treatment with gentamicin and a β-lactam antibiotic for an infection associated with a catheter (a foreign body). Explain the local factors that reduce aminoglycoside efficacy at the site of infection, the concepts of MIC/PAE, and how the different pharmacodynamic profiles of these two drugs help explain their synergy.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Low pH in infected tissue can inactivate gentamicin, local hypoxia reduces O₂-dependent uptake of the aminoglycoside across the bacterial cell wall, the Ca²⁺ concentration can adversely affect gentamicin, and biofilm on the catheter protects bacteria from both the host and drugs. [[K3 s. 339]]</li>
    <li>The MIC is the lowest level that prevents visible growth (turbidity) under standard conditions, and the MBC is the killing threshold (MBC ≈ MIC for bactericidal drugs); below the MIC, suppression can continue through PAE, PALE and morphological changes at concentrations &gt;MAC. [[K3 s. 340]]</li>
    <li>Penicillins (β-lactams) are time-dependent bactericidal agents: what matters is not a high peak but keeping the free level above the MIC for ≥50% of the dosing interval, and PAE is minimal. [[K3 s. 341]]</li>
    <li>Aminoglycosides are concentration-dependent bactericidal agents: a high Cmax increases killing, there is a markedly prolonged PAE, and high urinary concentrations are reached by glomerular filtration. [[K3 s. 339–341]]</li>
    <li>An aminoglycoside, which may be only bacteriostatic at standard-dose serum level, shows rapid bactericidal synergy because the β-lactam damages the cell wall and increases intracellular entry (whereas agents that stop growth, such as tetracycline, are antagonistic with penicillin). [[K3 s. 341]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Show the time-dependent (≥50% time above MIC, low PAE) and concentration-dependent (high Cmax, long PAE) free concentration–time curves against a horizontal MIC line. [[K3 s. 341]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Which differences between prokaryotes and eukaryotes account for selective toxicity? Why can an excessive cytokine response develop on Gram-negative lysis, and which antibiotics are excreted in bile? [[K3 s. 335–336]] [[K3 s. 339]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a23a-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Selective toxicity rests on prokaryote–eukaryote differences (30S/50S ribosome, sterol-free membrane, peptidoglycan wall); G− lysis can release LPS (endotoxin) and cause an excessive cytokine response. [[K3 s. 335–336]]</li>
    <li>The four antibiotic targets are cell wall synthesis, protein synthesis, the cytoplasmic membrane and nucleic acid replication. [[K3 s. 337–338]]</li>
    <li>Only unbound free drug is active; low pH, hypoxia, bacterial enzymes, Ca²⁺ and biofilm limit local efficacy. [[K3 s. 338–339]]</li>
    <li>Penicillin and vancomycin are time-dependent (concentration &gt;MIC for ≥50% of the dosing interval, minimal PAE); aminoglycosides and fluoroquinolones are concentration-dependent (high Cmax + marked PAE). [[K3 s. 341]]</li>
    <li>β-lactam/glycopeptide + aminoglycoside is synergistic through wall damage, whereas tetracycline + penicillin is antagonistic through growth arrest. [[K3 s. 341]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="23a"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/22">← 22 · Diuretics</a><a href="#/dersler/farmakoloji/23b">Next: 23b · Beta-lactam antibiotics →</a></nav>
</section>`,
};
