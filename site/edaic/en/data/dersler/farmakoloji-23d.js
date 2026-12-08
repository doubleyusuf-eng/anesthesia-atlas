/* Farmakoloji · Bölüm 23 · Ders 23d: Direnç, antiviraller ve antifungaller (K3 s. 359–370, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far23d-1'] = {
  no: 1, kok: 'Antibiotic resistance, aciclovir, ganciclovir and neuraminidase inhibitors', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 359–363]]',
  onermeler: [
    { t: 'A common mechanism of carbapenem resistance in Pseudomonas species is an increase in the number of porins through which the drug enters the cell.', d: false, n: 'False. Fewer porins reduce drug penetration, a common mechanism of resistance; efflux pumps are prominent in tetracycline and fluoroquinolone resistance. [[K3 s. 359]]' },
    { t: 'Vancomycin-resistant enterococci (VRE) acquire resistance by altering peptidoglycan precursors so that affinity for the drug falls markedly.', d: true, n: 'True. In addition, β-lactamases cleave the amide bond, and ESBL-producing Enterobacteriaceae and carbapenemase-producing Enterobacteriaceae (CPE) pose major clinical resistance problems. [[K3 s. 359]]' },
    { t: 'Aciclovir is also highly effective against cytomegalovirus (CMV), which does not encode viral thymidine kinase, and completely eradicates herpes viruses.', d: false, n: 'False. Because CMV does not encode thymidine kinase, aciclovir is ineffective; it also does not eradicate HSV/VZV infections and is effective only if given at the start. [[K3 s. 362]]' },
    { t: 'Ganciclovir and valganciclovir are activated by a viral kinase produced in CMV-infected cells; the triphosphate concentration in infected cells is 10 times that in uninfected cells.', d: true, n: 'True. Ganciclovir is more toxic than aciclovir and is associated with bone marrow suppression and renal toxicity; the dose needs adjusting in renal failure. [[K3 s. 363]]' },
    { t: 'Zanamivir (inhaled) and oseltamivir (oral) are used to treat influenza in at-risk people if started within 48 hours of symptom onset.', d: true, n: 'True. Neuraminidase inhibitors reduce viral budding from the infected cell and can also be used for post-exposure prophylaxis in high-risk people. [[K3 s. 363]]' },
  ],
};
VERI.sorular['far23d-2'] = {
  no: 2, kok: 'HIV antiretrovirals', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 363–364]]',
  onermeler: [
    { t: 'Highly active antiretroviral therapy (HAART) typically consists of an NNRTI, a protease inhibitor or an integrase inhibitor added to two nucleoside reverse transcriptase inhibitors (NRTIs).', d: true, n: 'True. HIV treatment involves using several antiviral drugs in combination. [[K3 s. 363–364]]' },
    { t: 'Zidovudine has an affinity for host DNA polymerase that is 100 times its affinity for HIV reverse transcriptase, and it does not enter the CSF.', d: false, n: 'False. Both claims are incorrect. Zidovudine has 100 times the affinity for HIV reverse transcriptase that it has for host DNA polymerase. It enters the CSF via the choroid plexus, reaching 50% of its plasma concentration. [[K3 s. 364]]' },
    { t: 'NNRTIs such as nevirapine and efavirenz first need phosphorylation by intracellular kinases to become active.', d: false, n: 'False. NRTIs require intracellular activation. NNRTIs inhibit viral reverse transcriptase directly and non-competitively without prior activation. [[K3 s. 364]]' },
    { t: 'Protease inhibitors such as atazanavir, darunavir and ritonavir have been associated with inhibition of insulin-dependent glucose transporters and with insulin resistance.', d: true, n: 'True. By preventing cleavage of viral polypeptides, they leave the resulting viral particles immature and non-infectious. [[K3 s. 364]]' },
    { t: 'Zidovudine is not conjugated in the liver, is excreted unchanged in the urine, and does not require dose reduction in renal failure.', d: false, n: 'False. Zidovudine is conjugated in the liver, and up to 80% is excreted in the urine as the glucuronide; it accumulates in renal failure and the dose needs reducing. [[K3 s. 364]]' },
  ],
};
VERI.sorular['far23d-3'] = {
  no: 3, kok: 'Antifungal drugs', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 365–367]]',
  onermeler: [
    { t: 'Polyene antifungals (amphotericin B and nystatin) bind ergosterol in the fungal cell membrane and form a transmembrane channel, causing leakage of intracellular components.', d: true, n: 'True. They target fungal ergosterol rather than host membrane cholesterol. This explains their lack of activity against bacteria and viruses. [[K3 s. 365]]' },
    { t: 'The renal toxicity of amphotericin B is limited by rapidly reaching the full dose within the first 48 hours and is always reversible even if treatment is stopped late.', d: false, n: 'False. Renal dysfunction may be reversible only if treatment is stopped early, and renal toxicity can be limited by gradual dose escalation over the first 48 hours or by liposomal formulations (AmBisome). [[K3 s. 365–366]]' },
    { t: 'Fluconazole penetrates the CSF well, is not metabolised and is excreted unchanged in the urine, whereas itraconazole, ketoconazole and miconazole are 99% protein bound and do not enter the CSF.', d: true, n: 'True. Itraconazole and miconazole also cover Aspergillus; azoles inhibit 14-α demethylase in the conversion of lanosterol to ergosterol and are potent CYP450 inhibitors. [[K3 s. 366–367]]' },
    { t: 'Echinocandins (caspofungin, micafungin, anidulafungin) impair β-glucan synthesis in the fungal cell wall and are first-line agents particularly for fungal infections of the CNS.', d: false, n: 'False. They are glucan synthase inhibitors and are used to treat invasive Aspergillus or Candida infections, but they are not active against CNS infections. [[K3 s. 367]]' },
    { t: 'Flucytosine is a pyrimidine antimetabolite that inhibits thymidylate synthase and is used only in combination with other antifungals.', d: true, n: 'True. It is synergistic with amphotericin; it is often used in combination in systemic candidiasis and cryptococcal meningitis; bone marrow suppression may limit its use. [[K3 s. 367]]' },
  ],
};

const A23D_NAV = [
  ['direnc', 'Resistance'], ['viral', 'Viral targets'],
  ['herpes', 'Herpes / CMV / Influenza'], ['hiv', 'HIV & HAART'], ['antifungal', 'Antifungals'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/23d'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 23 · Lesson 23d', baslik: 'Resistance, antivirals and antifungals',
  lede: 'After the other antibacterial classes (<a href="#/dersler/farmakoloji/23c">23c</a>), this lesson covers the mechanisms of bacterial antibiotic resistance, targets of antiviral drugs in the viral replication cycle (herpes, CMV, influenza, HIV) and antifungal agents. [[K3 s. 359–367]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A23D_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a23d-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a23d-direnc">
  <h2>Mechanisms of bacterial resistance</h2>
  <p class="intro">Bacterial resistance is a complex subject; the book summarises four general mechanisms that are important to understand. [[K3 s. 359]]</p>
  <ul class="ozet">
    <li><b>Four resistance pathways.</b> (1) <b>Modification of the antibiotic molecule:</b> aminoglycoside-modifying enzymes reduce efficacy, and rifampicin can be inactivated by glycosylation. (2) <b>Destruction of the antibiotic molecule:</b> the main route of β-lactam resistance; β-lactamases cleave the amide bond (ESBL from <i>K. pneumoniae</i> and <i>E. coli</i>, and carbapenemase-producing Enterobacteriaceae [CPE], are a serious clinical problem). (3) <b>Reduced penetration or active efflux:</b> Gram-negative bacteria may have fewer porins in their outer membrane, particularly in carbapenem-resistant <i>Pseudomonas</i>; efflux pumps are common in tetracycline and fluoroquinolone resistance. (4) <b>Target site alteration:</b> in VRE, peptidoglycan precursors have markedly reduced affinity for vancomycin; modification of ribosomal subunits confers resistance to macrolides, tetracyclines and aminoglycosides. [[K3 s. 359]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Antibiotic structure, passage and target binding</h3></div><div data-viz="a23d_direnc"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Qualitative comparison based on Figure 23.4. [[K3 s. 359–360]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a23d-viral">
  <h2>Viruses and antiviral drug targets</h2>
  <p class="intro">Viruses are obligate intracellular parasites, smaller than bacteria, that cannot replicate without a host (and can remain dormant for a long time); because they use host enzymes in replication, it is difficult to target the virus without harming the host cell. [[K3 s. 360]]</p>
  <ul class="ozet">
    <li><b>Structure and principle of action.</b> They carry DNA or RNA (single- or double-stranded); some acquire an envelope made of viral protein and lipid/carbohydrate from the host membrane. They damage cells by diverting energy, competing for the protein synthesis machinery, integrating their genomes, inducing mutations and triggering inflammation and immune responses. In immunocompetent people, host defences clear most infections; antivirals target the replication steps in hepatitis B/C, HIV, influenza and herpes viruses, reducing viral load and the duration and severity of disease: (a) attachment/entry (<b>enfuvirtide</b> — HIV); (b) uncoating (<b>amantadine</b>); (c) genome replication (<b>NRTIs, NNRTIs, integrase and DNA polymerase inhibitors</b>); (d) protein synthesis and assembly (<b>interferon alfa, protease inhibitors</b>); (e) budding/release (<b>neuraminidase inhibitors</b>). [[K3 s. 360–362]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Site of antiviral action in the viral cycle</h3></div><div data-viz="a23d_viral"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Qualitative comparison based on Figure 23.6. [[K3 s. 361–362]]</p></div>
  <div class="note plain"><b>Atlas note.</b> In label “c” of Figure 23.6 the book says “reverse transcriptors”; the correct term, as in the text, is “reverse transcriptase inhibitors”.</div>
</section>

<section class="wrap blk ders-sec" id="a23d-herpes">
  <h2>Aciclovir, ganciclovir, foscarnet and neuraminidase inhibitors</h2>
  <p class="intro">In HSV, VZV and CMV infections, nucleoside analogues target viral DNA polymerase through viral kinase-mediated phosphorylation, whereas neuraminidase inhibitors reduce the release of influenza virus particles from infected cells. [[K3 s. 362–363]]</p>
  <ul class="ozet">
    <li><b>Aciclovir.</b> A nucleoside analogue; used in HSV type I/II, VZV and EBV, but it does not eradicate the viruses and is effective only at the start of infection. Viral thymidine kinase in infected cells converts aciclovir to the monophosphate. Further phosphorylation produces the active triphosphate, which inhibits DNA polymerase and terminates the chain. Host thymidine kinase has low affinity for aciclovir, so the drug acts only in infected cells. <b>Aciclovir is ineffective against CMV because the virus does not encode thymidine kinase</b> (resistance: loss/reduction of thymidine kinase or reduced affinity). Oral bioavailability is low (15–30%; IV is preferred in severe disease). <b>Valaciclovir</b> is a prodrug of aciclovir with improved oral bioavailability; <b>famciclovir</b>, a prodrug of penciclovir, has a similar profile. Aciclovir is excreted unchanged in the urine by glomerular filtration and tubular secretion. It is fairly well tolerated; however, AKI and neurological toxicity have been reported with dehydration, renal impairment or rapid injection; in suspected viral encephalitis, early high-dose treatment (<b>10 mg/kg</b>) may improve long-term neurological outcome. [[K3 s. 362]]</li>
    <li><b>Ganciclovir and foscarnet sodium.</b> The nucleoside analogue <b>ganciclovir</b> is used mainly for CMV infection and also for herpes. It is available in oral and IV preparations. Its ester <b>valganciclovir</b> markedly improves oral absorption. A viral kinase in CMV-infected cells converts ganciclovir to its monophosphate. Cellular kinases then form the triphosphate, whose concentration in CMV- or HSV-infected cells is 10 times that in uninfected cells. Ganciclovir is excreted unchanged in the urine (dose adjustment in renal failure); it is more toxic than aciclovir (associated with bone marrow suppression and renal toxicity). <b>Foscarnet sodium</b> is a polymerase/RT inhibitor in CMV that does not require viral kinase activation; it has marked toxicity and can cause renal failure. [[K3 s. 363]]</li>
    <li><b>Neuraminidase inhibitors.</b> <b>Zanamivir</b> (inhaled) and <b>oseltamivir</b> (oral) reduce budding; they are used in influenza A and B for post-exposure prophylaxis in high-risk people and, if started within <b>48 hours</b> of symptom onset, for high-dose treatment (GI symptoms are common). [[K3 s. 363]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Where does antiviral action begin?</h3></div><div data-viz="a23d_herpes"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Kinase, polymerase and release targets are schematic. [[K3 s. 362–363]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a23d-hiv">
  <h2>HIV antiretrovirals (HAART)</h2>
  <p class="intro">HAART (highly active antiretroviral therapy) usually consists of two NRTIs combined with an NNRTI, a protease inhibitor or an integrase inhibitor. [[K3 s. 363–364]]</p>
  <ul class="ozet">
    <li><b>NRTIs (zidovudine, lamivudine, emtricitabine, abacavir, stavudine).</b> Because they must be activated by intracellular kinases, efficacy depends on kinase level. Zidovudine triphosphate has 100 times the affinity for HIV RT that it has for host DNA polymerase and terminates the chain. Zidovudine is given orally or intravenously. It enters the CSF via the choroid plexus, reaching 50% of its plasma concentration; it is conjugated in the liver and up to 80% is excreted in the urine as the glucuronide (accumulates in renal failure → dose ↓). Adverse effects: anaemia, neutropenia, GI upset/anorexia/abnormal LFTs/steatorrhoea/<b>lactic acidosis</b>, headache/myalgia/paraesthesia, nail/oral mucosal pigmentation and HIV-associated <b>lipodystrophy</b>. [[K3 s. 364]]</li>
    <li><b>NNRTIs, protease and integrase inhibitors.</b> <b>NNRTIs</b> (nevirapine, efavirenz) are direct non-competitive RT inhibitors that do not require intracellular activation. <b>Protease inhibitors</b> (atazanavir, darunavir, ritonavir) prevent cleavage of viral polypeptides, leaving the resulting viral particles immature and non-infectious; they have been associated with inhibition of insulin-dependent glucose transporters, impaired glucose tolerance and <b>insulin resistance</b>. <b>Integrase inhibitors</b> (raltegravir, dolutegravir) prevent insertion of the viral genome into host DNA. [[K3 s. 364]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>HIV enzymes and antiretroviral action</h3></div><div data-viz="a23d_hiv"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Antiretroviral drug targets are schematic. [[K3 s. 363–364]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a23d-antifungal">
  <h2>Fungi and antifungal drugs</h2>
  <p class="intro">Fungi are eukaryotic cells with a cell wall, and their membranes contain <b>ergosterol</b>, a specific sterol, in place of mammalian cholesterol. [[K3 s. 365]]</p>
  <ul class="ozet">
    <li><b>Polyenes (amphotericin B, nystatin).</b> Macrocyclic rings with lipophilic and hydrophilic faces; because of very low oral absorption, amphotericin is used systemically (parenteral only) and nystatin for oral infections. They bind ergosterol and open a transmembrane channel (ineffective against bacteria/viruses). Of A and B, isolated from South American soil samples, only <b>amphotericin B</b> is antifungal; it covers <i>Aspergillus</i>, <i>Candida</i> and <i>Cryptococcus</i> (often combined with flucytosine in cryptococcosis and occasionally in systemic candidiasis; treatment resistance is rare). It is highly protein bound, with poor tissue/CSF/urine penetration; it is metabolised in the liver and plasma levels do not rise in renal failure, but dose reduction is considered because of the risk of nephrotoxicity. Renal damage, which may be reversible only if treatment is stopped early, can be limited by gradual dose escalation over the first 48 hours or by liposomal preparations (<b>AmBisome</b>). [[K3 s. 365–366]]</li>
    <li><b>Azoles.</b> Triazoles (<b>fluconazole, itraconazole</b>) and imidazoles (<b>ketoconazole, miconazole</b>) are active against <i>Candida</i>, <i>Coccidioides</i>, <i>Cryptococcus</i> and <i>Histoplasma</i>, and itraconazole and miconazole also against <i>Aspergillus</i>. They inhibit the CYP450 enzyme <b>14-α demethylase</b> in the conversion of lanosterol to ergosterol; ergosterol ↓ → permeability ↑ and cell contents leak. Resistance is rarely a problem, although isolates may be resistant to more than one agent. They are well absorbed orally, apart from miconazole, which also has a parenteral form. <b>Fluconazole</b> penetrates the CSF well and is excreted unchanged in the urine without metabolism; itraconazole, ketoconazole and miconazole are 99% protein bound, do not enter the CSF, and are broken down in the liver and excreted in the bile. They are potent <b>CYP450 inhibitors</b> (PT ↑ with warfarin, QT prolongation with cisapride). [[K3 s. 366–367]]</li>
    <li><b>Echinocandins and flucytosine.</b> <b>Echinocandins</b> (anidulafungin, caspofungin, micafungin) inhibit <b>glucan synthase</b> and so impair cell wall β-glucan synthesis; they are used to treat invasive <i>Aspergillus</i> and <i>Candida</i> infections but are not active in CNS infections. The pyrimidine antimetabolite <b>flucytosine</b> inhibits thymidylate synthase and so impairs nucleic acid and protein synthesis; it is used only in combination with other antifungals (often in systemic candidiasis and cryptococcal meningitis) and is synergistic with amphotericin; bone marrow suppression may limit its use. [[K3 s. 367]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Drug targets in the fungal membrane, wall and cell interior</h3></div><div data-viz="a23d_antifungal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Qualitative comparison based on Figure 23.7. [[K3 s. 365–367]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a23d-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far23d-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far23d-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far23d-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a23d-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>You suspect viral encephalitis or an invasive fungal infection in a patient who is HIV-positive or who is immunosuppressed and in intensive care. Compare the mechanisms of action and toxicity of aciclovir and ganciclovir, describe the metabolic adverse effects of HAART, and explain how amphotericin B differs from fluconazole and the echinocandins.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Aciclovir is activated by HSV/VZV thymidine kinase, is ineffective in CMV, and may improve long-term outcomes in viral encephalitis when given early at 10 mg/kg (AKI and neurotoxicity with dehydration or rapid IV injection). Options for CMV include ganciclovir (activated by a viral kinase, associated with bone marrow suppression) and foscarnet (kinase-independent, associated with renal toxicity). [[K3 s. 362–363]]</li>
    <li>HAART is typically 2 NRTIs + 1 NNRTI/protease/integrase inhibitor; the CSF concentration of zidovudine reaches 50% of its plasma concentration but can cause anaemia, neutropenia, lactic acidosis and lipodystrophy, whereas protease inhibitors are associated with insulin resistance. [[K3 s. 363–364]]</li>
    <li>Amphotericin B binds ergosterol in the fungal membrane and opens a channel; although its level does not rise in renal failure, dose ↓ is considered because of nephrotoxicity, and the liposomal form and gradual escalation over the first 48 hours limit the damage (synergistic with flucytosine). [[K3 s. 365–367]]</li>
    <li>Azoles inhibit 14-α demethylase and are potent CYP450 inhibitors (warfarin PT ↑, cisapride QT ↑); fluconazole penetrates the CSF well and is excreted unchanged in the urine, whereas the other 3 are 99% protein bound and do not enter the CSF. [[K3 s. 366–367]]</li>
    <li>Echinocandins inhibit glucan synthase and are effective against invasive Aspergillus and Candida infections but are not active in CNS infections. [[K3 s. 367]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw a comparative diagram of the 5 antiviral targets (a–e) in the viral replication cycle and the targets of the polyene (ergosterol channel), azole (14-α demethylase), echinocandin (β-glucan) and flucytosine (thymidylate synthase) in the fungal cell. [[K3 s. 361–362]] [[K3 s. 365–367]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> What are the four general mechanisms of bacterial resistance? Within what time window should zanamivir and oseltamivir be started for treatment? [[K3 s. 359]] [[K3 s. 363]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a23d-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Bacterial resistance develops by four routes: modification, destruction (β-lactamase/ESBL/CPE), reduced porin / efflux pump, and target change (VRE/ribosome). [[K3 s. 359]]</li>
    <li>Aciclovir is ineffective in CMV (no thymidine kinase); in CMV, ganciclovir/valganciclovir (bone marrow) or kinase-independent foscarnet (nephrotoxicity) is chosen; neuraminidase inhibitors are used for treatment of influenza if started within 48 hours of symptom onset. [[K3 s. 362–363]]</li>
    <li>HAART contains 2 NRTIs + NNRTI/PI/integrase inhibitor; zidovudine is associated with lactic acidosis/anaemia/lipodystrophy, and protease inhibitors with insulin resistance. [[K3 s. 363–364]]</li>
    <li>Amphotericin B opens an ergosterol channel (AmBisome and gradual escalation over the first 48 hours limit nephrotoxicity); azoles strongly inhibit 14-α demethylase and CYP450 (fluconazole penetrates the CSF well). [[K3 s. 365–367]]</li>
    <li>Echinocandins inhibit glucan synthase (ineffective in the CNS); flucytosine is a thymidylate synthase inhibitor, given only in combination and synergistic with amphotericin. [[K3 s. 367]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="23d"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/23c">← 23c · Other antibacterial drugs</a><a href="#/dersler/farmakoloji/24a">Next: 24a · Coagulation physiology and antiplatelets →</a></nav>
</section>`,
};
