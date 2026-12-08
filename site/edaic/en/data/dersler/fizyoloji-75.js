/* Fizyoloji Bölüm 75 · Bağışıklık sistemi (K1 İngilizce baskı s. 360–370).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz75-1'] = {
  no: 1, kok: 'Antigens, innate immunity and inflammation:', kagit: 'Paper A · physiology, Chapter 75', kaynak: '[[K1 s. 360–362]]',
  onermeler: [
    { t: 'A hapten can stimulate an immune response on its own, without binding to a carrier protein.', d: false, n: 'False. A hapten is a small molecule and stimulates a response only when bound to a large carrier protein; the antibodies produced can then also bind free hapten. [[K1 s. 360]]' },
    { t: 'A neutrophil phagocytoses about 5–20 bacteria before it dies.', d: true, n: 'True. Neutrophils make up 60% of white blood cells; a macrophage can phagocytose up to 100 bacteria before dying. [[K1 s. 360–361]]' },
    { t: 'Increased permeability of the postcapillary venules is sufficient on its own to signal leucocytes to migrate into the interstitium.', d: false, n: 'False. Endothelial cells must also display adhesion molecules; these slow the leucocyte and allow transmigration, while chemotactic molecules give direction. [[K1 s. 361–362]]' },
    { t: 'Like histamine, bradykinin causes arteriolar vasodilatation and increases postcapillary venule permeability.', d: true, n: 'True. In acute inflammation it is formed by breakdown of inactive precursors and sensitises peripheral pain fibres. [[K1 s. 362]]' },
    { t: 'A patient with a heart rate of 95/min and a respiratory rate of 24/min meets the SIRS criteria by the book\'s definition.', d: true, n: 'True. Two of the four findings (temperature > 38 °C or < 36 °C, heart rate > 90/min, respiratory rate > 20/min, white cell count > 12 or < 4 × 10⁹/L) are enough. [[K1 s. 362]]' },
  ],
};
VERI.sorular['fiz75-2'] = {
  no: 2, kok: 'Complement, lymphoid tissue and antibody production:', kagit: 'Paper A · physiology, Chapter 75', kaynak: '[[K1 s. 362–365]]',
  onermeler: [
    { t: 'The classical pathway of complement is activated by an antibody–antigen complex, and the alternative pathway by contact with a certain type of bacterial cell wall.', d: true, n: 'True. Complement consists of 25 plasma proteins; it is part of innate immunity but also complements the action of antibodies. [[K1 s. 362]]' },
    { t: 'About 98% of immature T cells arriving in the thymus survive selection and enter the circulation.', d: false, n: 'False. About 98% die by apoptosis; only 2% mature, yet ≈ 100 million different TCRs remain. [[K1 s. 363]]' },
    { t: 'T helper cells interact with the MHC class I molecule on the APC through the CD8 receptor.', d: false, n: 'False. T helper cells are CD4+ cells and interact with MHC class II; CD8 on cytotoxic T cells interacts with MHC class I. [[K1 s. 365–366]]' },
    { t: 'A plasma cell produces about 2000 antibody molecules per second and lives for about a week.', d: true, n: 'True. Antibody synthesis interferes with the cell\'s own protein synthesis, so its life is short. [[K1 s. 365]]' },
    { t: 'The main immunoglobulin produced by plasma cells in the primary immune response is IgG.', d: false, n: 'False. The primary response produces mainly IgM, then some IgG; IgG predominates in the secondary response. [[K1 s. 365]]' },
  ],
};
VERI.sorular['fiz75-3'] = {
  no: 3, kok: 'Immunoglobulins, hypersensitivity and perioperative immunity:', kagit: 'Paper A · physiology, Chapter 75', kaynak: '[[K1 s. 367–370]]',
  onermeler: [
    { t: 'IgA is the only immunoglobulin that can cross the placenta.', d: false, n: 'False. The only Ig that crosses the placenta is monomeric IgG; dimeric IgA is found in mucosa, saliva, tears and breast milk. [[K1 s. 367]]' },
    { t: 'Type II hypersensitivity is T cell mediated, not antibody mediated, and develops in 2–3 days.', d: false, n: 'False. This description is of type IV (delayed type); in type II, antibodies bind to the body\'s own cell surface antigens. [[K1 s. 369]]' },
    { t: 'In Goodpasture\'s disease, IgG binds to type IV collagen in the glomerular and alveolar basement membranes.', d: true, n: 'True. The result is acute kidney injury and pulmonary haemorrhage; it is an example of type II hypersensitivity. [[K1 s. 369]]' },
    { t: 'In NAP6, the largest share (47%) of perioperative anaphylaxis cases was due to antibiotics.', d: true, n: 'True. Muscle relaxants followed with 33% and antiseptics (including chlorhexidine) with 9%; anaphylaxis occurred in 1/10 000 general anaesthetics. [[K1 s. 369]]' },
    { t: 'Volatile anaesthetics do not affect NK cell function, whereas propofol reduces it.', d: false, n: 'False. The reverse: volatile anaesthetics reduce NK cell function, and propofol has no effect on NK activity. [[K1 s. 370]]' },
  ],
};

const D75_NAV = [
  ['d75-temel', 'Antigens and innate and acquired immunity'], ['d75-hucre', 'Innate immune cells'], ['d75-inflamasyon', 'Inflammation'],
  ['d75-sirs', 'SIRS'], ['d75-kompleman', 'Complement'], ['d75-lenfoid', 'Lymphoid tissue and thymus'],
  ['d75-antikor', 'Antibody production'], ['d75-yanit', 'Primary and secondary responses, vaccination'], ['d75-hucresel', 'Cell-mediated immunity'],
  ['d75-ig', 'Immunoglobulins'], ['d75-hiper', 'Hypersensitivity'], ['d75-yetmezlik', 'Immunodeficiency'],
  ['d75-anestezi', 'Anaesthesia and surgery'],
  ['d75-p1', 'Part I'], ['d75-p2', 'Part II'], ['d75-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/75'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 7 · Chapter 75', baslik: 'Immune system',
  lede: 'The immune system defends the body against micro-organisms, abnormal host cells, toxins and foreign substances: the innate response provides rapid, non-specific initial protection. The acquired response acts more slowly, is specific to the threat and has memory. [[K1 s. 360]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D75_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d75-temel">
  <h2>Antigen, hapten, allergen; innate and acquired immunity</h2>
  <p class="intro">The substance that starts an immune response is called an antigen; the response is carried out by two arms: innate (inborn) and adaptive (acquired) immunity. [[K1 s. 360]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Who recognises what, and who defends with what?</h3></div>
    <div data-viz="f75_sistem"></div>
    <p class="viz-cap" aria-live="polite"><b>Antigen, hapten, allergen.</b> An antigen is a protein or polysaccharide; antibodies bind to it specifically. A hapten stimulates a response only when bound to a carrier protein. An allergen is an environmental antigen that is often harmless yet causes a severe response. Open the other tabs. [[K1 s. 360]]</p>
    <p class="viz-foot">Schematic classification map; the size of the boxes does not indicate importance or number.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Antibodies formed against a hapten are in fact directed at the hapten–carrier complex; even so, they can also bind free hapten separated from the carrier. [[K1 s. 360]]</p>
    <p><b>Innate immunity</b> is the first line of defence: it works immediately and non-specifically and needs no previous encounter. Its components are anatomical and biochemical barriers (skin, the mucociliary escalator of the airway, low gastric pH, peristalsis and bile secretion; lysozyme in saliva and tears dissolves the bacterial wall, and transferrin in mucosa lowers iron and prevents bacterial multiplication), inflammation, complement, cells (neutrophil, macrophage, NK cell, mast cell, basophil, eosinophil) and acute phase proteins (C-reactive protein, α1-antitrypsin). [[K1 s. 360]]</p>
    <p><b>Acquired immunity</b> is slower but specific to the invading micro-organism and carries <b>memory</b>: when the same microbe comes a second time, the response is much faster. In the cell-mediated arm, cytotoxic T cells fight intracellular pathogens and abnormal host cells; in the humoral arm, B cells and T helper cells run the antibody response against pathogens in body fluids. [[K1 s. 360]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d75-hucre">
  <h2>Cells of innate immunity</h2>
  <p class="intro">Different types of white blood cell carry out the innate response; each has its own target and capacity. [[K1 s. 360–361]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Six cells, six tasks</h3></div>
    <div data-viz="f75_hucreler"></div>
    <p class="viz-cap" aria-live="polite"><b>Neutrophil.</b> 60% of white blood cells; it phagocytoses (engulfs and digests) bacteria and fungi, ≈ 5–20 bacteria before it dies. Choose another cell. [[K1 s. 360]]</p>
    <p class="viz-foot">Schematic cells and speeds; the 12 bacteria in the neutrophil cycle are a representative value from the book's ≈ 5–20 range; the macrophage counter stops at 100.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Monocytes pass from the blood into tissue and turn into macrophages; a macrophage engulfs both micro-organisms and cell debris. Eosinophils kill multicellular organisms such as helminths and parasites; together with mast cells they take part in the development of allergy and asthma, and the serum eosinophil count rises in both. [[K1 s. 361]]</p>
    <p>The basophil is the least abundant white blood cell and behaves like a circulating mast cell: its granules carry histamine and heparin, and it acts in allergy and defence against parasites. NK (natural killer) cells are counted as lymphocytes but, unlike B and T cells, are not specific; they destroy tumour cells and virus-infected cells, and in pregnancy they are thought to help protect the fetus by suppressing the mother's immunity. [[K1 s. 361]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d75-inflamasyon">
  <h2>Inflammation</h2>
  <p class="intro">Inflammation is a non-specific, stereotyped response triggered by the entry of microbes or by tissue damage; redness, increased heat, swelling and pain have been known as its signs for more than 2000 years. [[K1 s. 361]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From damage to transmigration: local inflammation step by step</h3></div>
    <div data-viz="f75_inflamasyon"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Recognition.</b> In trauma a vessel is torn and mast cells degranulate; in infection a tissue macrophage recognises the microbe, engulfs it and releases IL-1, IL-6 and TNF-α. Advance the steps. [[K1 s. 361]]</p>
    <p class="viz-foot">Schematic section: arteriole → capillary → postcapillary venule, with the interstitium beneath; not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Three processes explain the signs: <b>vasodilatation</b> increases blood flow (redness, heat); <b>increased vascular permeability</b> allows plasma proteins to leak into the tissue (oedema); <b>phagocyte migration</b> brings cells that kill microbes and clear debris so the tissue can heal. The initiating mechanisms are complex and not fully understood; the figure shows a simplified sequence. [[K1 s. 361]]</p>
    <p>Whatever the trigger, the local response follows the same sequence. Arterioles dilate with histamine and bring leucocytes and plasma proteins to the area. Postcapillary venules, with very thin walls and little muscle and connective tissue, swell with TNF-α and histamine, gaps open between endothelial cells, and abundant plasma passes into the interstitium together with large molecules such as complement, clotting proteins and, later, antibodies. Here complement degranulates mast cells further and opsonises microbes (coats them). [[K1 s. 361]]</p>
    <p>Increased permeability alone is not enough to draw leucocytes into the tissue: in response to inflammatory mediators, endothelial cells display adhesion molecules on their surface. These slow the circulating neutrophils and macrophages, the cells pass between the endothelial cells (<b>transmigration</b>) and head to the focus drawn by chemotactic molecules. [[K1 s. 361–362]]</p>
    <p>In trauma, the torn vessel activates platelets and the clotting cascade (Chapter 72). In infection, macrophage cytokines degranulate mast cells, leading to the release of more cytokines. In severe inflammation, or when microbes escape from the site, cytokines enter the circulation: fever (which increases phagocytosis and disrupts bacterial multiplication), release of neutrophils from the bone marrow and of acute phase proteins from the liver; the plasma CRP level correlates with the degree of inflammation. [[K1 s. 361–362]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><b>Eicosanoids.</b> Signalling molecules derived from arachidonic acid, whose main role is as pro-inflammatory cytokines: prostaglandins, prostacyclins, thromboxanes and leukotrienes. One of the enzymes in the synthesis of the first three is cyclo-oxygenase (COX, prostaglandin endoperoxide synthase); COX-1 and COX-2 are targets of anti-inflammatory treatment. [[K1 s. 362]]</div>
    <div class="card"><b>Kinins.</b> Poorly understood. In acute inflammation bradykinin is formed by breakdown of inactive precursors; like histamine it dilates arterioles, increases postcapillary venule permeability and sensitises peripheral pain fibres. [[K1 s. 362]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d75-sirs">
  <h2>Clinical relevance: systemic inflammatory response syndrome (SIRS)</h2>
  <p class="intro">If cytokines spill into the circulation after severe tissue damage or infection, the pattern of local inflammation spreads to the whole body; the clinical picture of this "cytokine storm" is SIRS. [[K1 s. 362]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Two of four findings: SIRS calculator</h3></div>
    <div data-viz="f75_sirs"></div>
    <p class="viz-cap" aria-live="polite"><b>0/4 criteria.</b> Temperature 37 °C, heart rate 80/min, respiratory rate 14/min, white cell count 8 × 10⁹/L: no SIRS. Move the sliders; when two criteria are met, the systemic consequences light up. [[K1 s. 362]]</p>
    <p class="viz-foot">The thresholds are the book's definition; the chain of consequences is schematic.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Widespread vasodilatation causes systemic hypotension, and leaking venules cause loss of intravascular fluid. Neutrophils migrate to distant organs; the tendency to clotting causes microvascular thrombosis. The myocardium is depressed, most likely through delayed Ca²⁺ uptake and release by the sarcoplasmic reticulum; mitochondrial dysfunction leaves oxidative phosphorylation inadequate. [[K1 s. 362]]</p>
    <p>Because most of these consequences reduce O₂ delivery to the tissues, SIRS can progress to multiple organ dysfunction; the dysfunction is usually a combination of macrovascular and microvascular ischaemia. The most commonly affected organ is the lung: acute respiratory distress syndrome (ARDS). SIRS is most often triggered by severe infection (especially Gram-negative); non-infective causes such as acute pancreatitis and severe trauma can also cause it. [[K1 s. 362]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The 2016 Sepsis-3 consensus defines sepsis as life-threatening organ dysfunction caused by a dysregulated host response and removed the SIRS criteria from the definition. The SIRS concept is still useful for explaining the physiology of inflammation.</div>
</section>

<section class="wrap blk ders-sec" id="d75-kompleman">
  <h2>The complement system</h2>
  <p class="intro">Complement is a system of 25 plasma proteins; it is counted as innate immunity but also contributes to acquired immunity because it "complements" the action of antibodies. [[K1 s. 362]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Two entry gates, four tasks</h3></div>
    <div data-viz="f75_kompleman"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Activation.</b> Alternative pathway: contact with a certain type of bacterial cell wall. Classical pathway: an antibody–antigen complex. Advance the steps. [[K1 s. 362]]</p>
    <p class="viz-foot">Schematic; the individual names of the complement proteins are not given in the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Activated complement does four jobs. Many of its proteins join to build the <b>membrane attack complex</b> and punch holes in the bacterial membrane; water enters along the osmotic gradient and the bacterium swells and bursts. In <b>opsonisation</b>, protein fragments coat the microbe and become attachment sites for neutrophils and macrophages. In <b>chemotaxis</b>, it directs leucocytes that have passed into the tissue towards the focus of infection. Finally, it degranulates mast cells and increases inflammation through vasoactive mediators such as histamine. [[K1 s. 363]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d75-lenfoid">
  <h2>Lymphoid tissue and T cell selection in the thymus</h2>
  <p class="intro">Lymphoid tissue is the collective name for the tissues that produce (bone marrow), process (thymus) and store (lymph nodes, spleen, tonsils, appendix, gut-associated lymphoid tissue: Peyer's patches) lymphocytes. [[K1 s. 363]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Thymic screening: random receptor, strict exam</h3></div>
    <div data-viz="f75_timus"></div>
    <p class="viz-cap" aria-live="polite"><b>Selection in progress.</b> Each T cell arrives with a random TCR; the thymic epithelium displays all the body's proteins, and a cell that binds strongly to a self protein dies by apoptosis. About 98% are eliminated and 2% mature. [[K1 s. 363]]</p>
    <p class="viz-foot">The model is schematic: the flow of cells is representative, only the 98%/2% ratio is from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The bone marrow produces naïve B and T lymphocytes from common lymphoid progenitor stem cells. B cells mature inside the marrow; T cells migrate to the thymus and mature there. Even though only 2% survive, T cells with ≈ 100 million different TCRs remain. [[K1 s. 363]]</p>
    <p>The importance of the thymus is seen in its absence: <b>DiGeorge syndrome</b> is a genetic disease causing a midline congenital defect that usually includes thymic aplasia; children born without a thymus have severe immunodeficiency. B cells are also tested for self-reactivity in the bone marrow: a cell carrying a BCR (an antibody bound to the cell surface) that binds strongly to a self antigen cannot mature and is eliminated by apoptosis; the rest mature, enter the circulation and are stored in lymphoid tissue. [[K1 s. 363]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d75-antikor">
  <h2>Antibodies and antibody production</h2>
  <p class="intro">An antibody (an example is immunoglobulin, Ig) is a Y-shaped protein produced by acquired immunity and specific to the invading pathogen; its production follows a chain running from the APC to the plasma cell. [[K1 s. 363–365]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From the focus of infection to the lymph node and back</h3></div>
    <div data-viz="f75_antikor"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Phagocytosis.</b> A macrophage or dendritic cell (each an antigen-presenting cell, or APC) engulfs the bacterium and displays small pieces of it (antigen) on its surface with MHC class II. Advance the steps. [[K1 s. 365]]</p>
    <p class="viz-foot">Schematic flow; cell numbers are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>An antibody has four jobs. <b>Opsonisation:</b> it tags the pathogen; the Fc region forming the tail faces outwards from the pathogen and becomes an attachment site for the leucocyte. <b>Agglutination:</b> multiple binding sites cluster several pathogens together, making a bigger target. <b>Inactivation:</b> it binds a part important for the microbe's function, or the toxin it secretes, and neutralises it. <b>Complement activation:</b> it starts the classical pathway. [[K1 s. 363]]</p>
    <p>Activation of a B cell (usually) requires the support of a matching T helper cell. This is a safety mechanism: the APC's antigen must match both a T helper cell and a B cell exactly. A plasma cell produces ≈ 2000 antibodies per second; because it does this at the expense of its own protein synthesis, it lives for only about a week. [[K1 s. 365]]</p>
  </div>
  <p style="margin-top:12px">The links in the chain are as follows. The APC carries the antigen from the focus of infection to nearby lymphoid tissue, often a lymph node. The lymph node contains many B cells and T helper cells with distinct receptors (BCRs on B cells and TCRs on T helper cells); the APC presents the antigen to every cell passing by and eventually finds those whose receptor matches exactly. The T helper cell whose TCR matches (<b>CD4+</b>: the CD4 receptor interacts with the APC's MHC class II molecule) turns into a blast cell and multiplies rapidly, building a clone specific to the same antigen; a small proportion become dormant memory T helper cells, waiting to be activated quickly if the same pathogen returns. [[K1 s. 365]]</p>
  <p>A B cell whose surface Ig (BCR) matches and which receives T helper support produces a clone carrying the same membrane Ig; most daughter cells differentiate into plasma cells and the rest into memory cells. Memory cells are dormant cells ready to be activated at once if the same pathogen returns. [[K1 s. 365]]</p>
</section>

<section class="wrap blk ders-sec" id="d75-yanit">
  <h2>Primary and secondary response; active and passive immunisation</h2>
  <p class="intro">The response at the first encounter is slow; at the second encounter, thanks to memory cells, the response is both much faster and stronger. [[K1 s. 365]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Antibody level against time: first and second encounter</h3></div>
    <div data-viz="f75_yanit"></div>
    <p class="viz-cap" aria-live="polite"><b>Primary response.</b> ≈ 5 days from pathogen entry to antibody production; mainly IgM, then some IgG. In the 5 days after the pathogen has been destroyed, most plasma cells and T helper cells die. Select "Second encounter". [[K1 s. 365]]</p>
    <p class="viz-foot">The curves are qualitative and their onsets are smoothed; peak heights, widths and day 20 of the second encounter are representative. Only ≈ 5 days and "within hours" are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In the secondary response, APCs again carry the antigen to the lymph node, but this time the memory T helper and memory B cells formed during the clonal expansion of the primary response are activated; antibody is produced within hours, mostly IgG. The pathogen is killed without making the person ill: this protection, based on the previous encounter, is called <b>active immunity</b>. [[K1 s. 365]]</p>
    <p><b>Immunisation</b> means making a person resistant to an infection. In active immunisation (vaccination), an inactive part of a virus or bacterium is given, usually by injection; antibody and memory B and T helper cells are formed, and when the real pathogen arrives a rapid secondary response follows. For this, the patient must be able to respond to the vaccine (be immunocompetent). [[K1 s. 365–366]]</p>
    <p>In passive immunisation, ready-made antibody is given. Physiological example: IgG crosses the placenta to the fetus, and after birth IgA reaches the baby through breast milk; the baby, whose immunity cannot yet respond, is protected in this way. Clinical example: parenteral administration of recombinant antibodies; varicella zoster Ig to a pregnant woman at risk to prevent fetal infection, tetanus Ig in severe tetanus to neutralise the toxin. [[K1 s. 366]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d75-hucresel">
  <h2>Cell-mediated immunity and cytotoxic T cells</h2>
  <p class="intro">Some pathogens (some viruses, parasites, yeasts and some bacteria such as <i>Mycobacterium tuberculosis</i>) hide inside the host cell and multiply using its protein synthesis; they are countered by cytotoxic T cells, without antibody or complement. [[K1 s. 366–367]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The MHC class I shop window and the patrolling Tc</h3></div>
    <div data-viz="f75_tc"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Shop window.</b> All the body's cells sample their intracellular proteins, process them and display them on their membrane on MHC class I; in an infected cell, foreign protein is also put in the window. Advance the steps. [[K1 s. 366]]</p>
    <p class="viz-foot">Schematic; cell and virus sizes not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Tc cells patrol the body and check that no cell is displaying foreign material. A Tc whose TCR matches a foreign protein in a cell is activated: it starts apoptosis in the cell, the pathogen remains inside the dying cell, and tissue macrophages engulf the dead cell, killing the intracellular pathogen as well. The activated Tc divides rapidly and produces many daughter cells carrying the same TCR; these circulate in search of other infected cells. [[K1 s. 366–367]]</p>
    <p>Cytotoxic T cells (Tc) are <b>CD8+</b> cells: MHC class I interacts with the CD8 receptor. Because only Tc cells whose TCR does not bind normal host proteins can leave the thymus, any host cell to which a Tc binds is very probably infected. Malignant cells also display abnormal protein on their membrane, and Tc cells start apoptosis in these too. [[K1 s. 366–367]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d75-ig">
  <h2>Structure and classes of immunoglobulin</h2>
  <p class="intro">An antibody is a large Y-shaped protein made of two identical heavy and two identical light chains joined by disulphide bridges; all five classes carry this basic Y, and some form polymers. [[K1 s. 367]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Fab, Fc and the five Ig classes</h3></div>
    <div data-viz="f75_ig"></div>
    <p class="viz-cap" aria-live="polite"><b>Basic structure.</b> The variable region (Fab) recognises and binds the antigen; every antibody has a different Fab. The constant region (Fc) binds to phagocytes and complement; all antibodies of the same class (IgG, IgM …) have the same Fc. Choose an Ig class. [[K1 s. 367]]</p>
    <p class="viz-foot">Schematic; molecule sizes not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <table class="tbl" style="margin-top:4px"><thead><tr><th>Class</th><th>Structure</th><th>Key feature</th></tr></thead><tbody>
      <tr><td>IgM</td><td>Pentamer (largest)</td><td>First produced in the primary response; binds large antigens well. [[K1 s. 367]]</td></tr>
      <tr><td>IgG</td><td>Monomer</td><td>Most abundant Ig; the only Ig that crosses the placenta. [[K1 s. 367]]</td></tr>
      <tr><td>IgA</td><td>Dimer</td><td>Mucosa (airway, gut), saliva, tears, breast milk. [[K1 s. 367]]</td></tr>
      <tr><td>IgE</td><td>Monomer</td><td>On the mast cell surface; degranulation when antigen binds (type I hypersensitivity). Low in plasma; raised in atopy (e.g. asthma), parasitic infection and hypersensitivity. [[K1 s. 367]]</td></tr>
      <tr><td>IgD</td><td>Monomer</td><td>On the naïve B cell membrane alongside IgM; function unclear. It disappears when the B cell is activated, and IgM then covers the whole membrane. [[K1 s. 367]]</td></tr>
    </tbody></table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d75-hiper">
  <h2>Hypersensitivity and its types</h2>
  <p class="intro">Hypersensitivity is an exaggerated or inappropriate immune response that causes discomfort, tissue damage or even death; there are four types. [[K1 s. 368]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Types I–IV: who causes the damage, and how quickly?</h3></div>
    <div data-viz="f75_hiper"></div>
    <p class="viz-cap" aria-live="polite"><b>Type I · immediate.</b> At the first encounter, allergen-specific IgE is formed and coats mast cells; at re-exposure the allergen binds to the IgE, and the mast cell rapidly degranulates, releasing histamine, leukotrienes and prostaglandins. Select the other types. [[K1 s. 368]]</p>
    <p class="viz-foot">Schematic mechanisms; the time bar is qualitative (only the 2–3 days of type IV is from the book).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The clinical picture of <b>type I</b> depends on the location of the mast cells and the route of entry of the allergen. In asthma, inhaled allergen degranulates mast cells in bronchial smooth muscle; histamine and leukotrienes cause bronchospasm. In allergic rhinitis (hay fever; e.g. grass pollen), histamine released in the nasopharyngeal mucosa causes itchy eyes, inflammation of the nasal mucosa and increased mucus. In anaphylaxis, the allergen reaches the circulation; widespread degranulation causes life-threatening vasodilatation, bronchospasm and fluid extravasation. It is worst when the allergen is injected directly into the circulation; this is why it is most often seen in anaesthesia. [[K1 s. 368–369]]</p>
    <p>In <b>type II</b> (cytotoxic), antibodies bind to the body's own cell surface antigens; the complex activates complement, triggering inflammation and phagocytosis by macrophages. In idiopathic thrombocytopenic purpura, IgG coats platelets and their precursors, the megakaryocytes. Macrophages in the spleen and liver engulf the coated cells, causing a marked fall in the platelet count. In Goodpasture's disease, IgG binds to type IV collagen in the glomerular and alveolar basement membranes: acute kidney injury and pulmonary haemorrhage. [[K1 s. 369]]</p>
    <p>In <b>type III</b> (immune complex disease), antibody (usually IgG) binds to antigen, but according to the book, especially when antibody is scarce, the complexes are not enough to activate complement; circulating complexes lodge in small vessels, joints and glomeruli and cause inflammation. Examples: systemic lupus erythematosus (antinuclear antibody + nuclear antigen; skin, glomeruli, joints) and farmer's lung (hypersensitivity pneumonitis to inhaled mould spores; complexes are deposited in the lung). [[K1 s. 369]]</p>
    <p><b>Type IV</b> (delayed type) is T cell mediated, not antibody mediated, and develops in 2–3 days: T helper cells that recognise antigen presented by the APC multiply and release cytokines; the damage is done by macrophages activated by these cytokines. The classic example is tuberculosis: macrophages fuse and form giant cells around the antigen, and the centre may become necrotic (caseating granuloma); Patients with AIDS who lack T helper cells are very susceptible to intracellular pathogens such as <i>M. tuberculosis</i>. In contact dermatitis (e.g. nickel), the skin reaction is delayed. [[K1 s. 369]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d75-yetmezlik">
  <h2>Classification of immunodeficiency</h2>
  <p class="intro">In immunodeficiency the immune system is defective or absent; the result depends on which component is affected, but opportunistic infection and an increase in some cancers are generally seen. [[K1 s. 367]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tree of primary and secondary immunodeficiency</h3></div>
    <div data-viz="f75_yetmezlik"></div>
    <p class="viz-cap" aria-live="polite"><b>Primary.</b> A developmental defect of the immune system: T cell (DiGeorge), combined B and T (severe combined immunodeficiency), B cell (X-linked agammaglobulinaemia), complement deficiency. Touch a branch. [[K1 s. 367]]</p>
    <p class="viz-foot">Schematic classification tree; the details of the selected branch are shown.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In X-linked agammaglobulinaemia, genetically defective B cells cannot synthesise antibody. In complement deficiency, absence of a single complement protein leads to infection or autoimmune disease. Secondary causes: iatrogenic (most often steroids, chemotherapy drugs, radiotherapy and immunosuppressants that prevent transplant rejection), ageing and malnutrition (general reduction in function), and specific diseases: cancer (especially those involving immune cells, such as leukaemia and myeloma) and acquired immunodeficiency syndrome (AIDS). [[K1 s. 367]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d75-anestezi">
  <h2>Clinical relevance: effects of anaesthesia and surgery on immunity</h2>
  <p class="intro">In the perioperative period, immunity is affected in three ways: physicochemical barriers are breached, the patient is exposed to allergens, and the immune system is suppressed. [[K1 s. 369–370]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Barrier, allergen, suppression</h3></div>
    <div data-viz="f75_anestezi"></div>
    <p class="viz-cap" aria-live="polite"><b>Allergens (NAP6).</b> Anaphylaxis occurs in 1 in 10 000 general anaesthetics, and 4% of cases are fatal. Causes: antibiotics 47% (especially penicillins, teicoplanin), muscle relaxants 33% (especially suxamethonium), antiseptics 9% (including chlorhexidine-impregnated central catheters). Open the other tabs. [[K1 s. 369]]</p>
    <p class="viz-foot">Schematic display; the percentages are the values given in the book from the UK 6th National Audit Project (NAP6); the three causes shown do not make up the whole total.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Barriers.</b> The most obvious route of entry is the surgical site, where skin or mucosa is opened. In addition, endotracheal intubation and breathing dry gas impair tracheobronchial ciliary function and predispose to pneumonia. <b>Rare allergens:</b> latex, colloids, blood products, amide local anaesthetics and induction agents. [[K1 s. 369]]</p>
    <p><b>Suppression.</b> The stress response to surgery suppresses lymphocyte function and phagocytosis. Opioids impair macrophage, neutrophil and NK cell function, lymphocyte proliferation and cytokine release. NK cells matter in cancer surgery because they kill tumour cells that escape the surgeon: in small retrospective studies, regional anaesthesia (e.g. a paravertebral block instead of systemic opioid in breast surgery) was associated with better survival. Volatile anaesthetics reduce NK function, propofol has no effect; in a large retrospective study, TIVA clearly reduced recurrence in cancer surgery. [[K1 s. 369–370]]</p>
    <p>Allogeneic blood transfusion temporarily suppresses immunity (transfusion-related immunomodulation, TRIM); this is sometimes beneficial: graft survival is better in patients transfused before kidney transplantation. Perioperative hypothermia suppresses both innate and acquired immunity and may reduce survival in cancer surgery. [[K1 s. 370]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The book states that allergy to ester local anaesthetics is very rare; the truth is the opposite: esters, which are broken down to PABA, cause allergy more often than amides, and amide allergy is very rare.</div>
  <div class="note plain" style="margin-top:10px"><b>Atlas note.</b> The survival data in the book are retrospective. In a later large randomised trial (Sessler et al., Lancet 2019, breast cancer, n = 2108), regional anaesthesia with a paravertebral block and propofol did not reduce recurrence compared with volatile anaesthetic and opioid.</div>
</section>

<section class="wrap blk ders-sec" id="d75-p1">
  <h2>In Part I (MTF)</h2>
  <p>Part I questions on this chapter cover the antigen–hapten distinction, cell numbers (60% neutrophils, 5–20 and 100 bacteria, 98% elimination during thymic selection, 2000 antibodies/s), SIRS thresholds, the properties of the Ig classes, examples of the types of hypersensitivity and the NAP6 percentages. Mark each statement as true or false on its own. [[K1 s. 360–370]]</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz75-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz75-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz75-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d75-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"A few minutes after antibiotic prophylaxis and induction, your patient develops severe hypotension and bronchospasm. Explain the immunological mechanism underlying this presentation, starting from antibody structure; how does it differ from the other types of hypersensitivity?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Framework.</b> Innate (fast, non-specific) and acquired (slow, specific, with memory; cell-mediated and humoral) immunity; allergen = an environmental antigen that is often harmless but causes a severe response. [[K1 s. 360]]</li>
    <li><b>Sensitisation.</b> First encounter: the APC presents the antigen with MHC II; the CD4+ T helper cell and the B cell are activated by double matching, and plasma cells make allergen-specific IgE. [[K1 s. 365, 368]]</li>
    <li><b>Antibody structure.</b> Two heavy + two light chains, disulphide bridges; Fab binds antigen, Fc binds cells and complement; IgE is a monomer and sits on the mast cell surface. [[K1 s. 367]]</li>
    <li><b>Triggering.</b> At re-exposure, the allergen binds to the IgE on the mast cell; rapid degranulation: histamine, leukotriene, prostaglandin. [[K1 s. 368]]</li>
    <li><b>Clinical picture.</b> Allergen given intravenously causes widespread degranulation: vasodilatation, bronchospasm, fluid extravasation; it is worst with intravascular entry, which is why it is most often seen in anaesthesia. [[K1 s. 368–369]]</li>
    <li><b>Perioperative causes.</b> NAP6: 1/10 000, 4% fatal; antibiotic 47% (penicillin, teicoplanin), muscle relaxant 33% (suxamethonium), antiseptic 9% (chlorhexidine); rarely latex, colloid, blood product. [[K1 s. 369]]</li>
    <li><b>Differentiation.</b> Type II: antibody + complement on the cell surface (ITP, Goodpasture); type III: immune complex deposition (SLE, farmer's lung); type IV: T cell and macrophage, 2–3 days (tuberculosis, nickel dermatitis). [[K1 s. 369]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide suggests starting the answer with a diagram [[S6 s. 11]]. Draw a Y in the middle: two heavy and two light chains, Fab on the arms, Fc on the stem. Next to it add a mast cell carrying IgE sitting on the membrane by its Fc; when the allergen cross-links two IgE molecules, histamine, leukotriene and prostaglandin leave the granules; link them with arrows to vasodilatation, bronchospasm and oedema. [[K1 s. 367–368]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What is a hapten? Which Ig crosses the placenta? How are the primary and secondary responses distinguished? How is complement activated, and what does it do? Why does the thymus kill so many T cells? How do opioids and volatile anaesthetics affect NK cells? What is TRIM? All the answers are in the sections above. [[K1 s. 360–370]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d75-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>An antigen is a protein or polysaccharide; a hapten causes a response only when bound to a carrier protein, and an allergen is harmless yet causes a severe response. Innate immunity is fast and non-specific; acquired immunity is slow, specific and has memory. [[K1 s. 360]]</li>
    <li>The neutrophil (60%, 5–20 bacteria), macrophage (100 bacteria), eosinophil (helminths, allergy), basophil (histamine, heparin) and NK cell (tumour, virus-infected cell) are the cells of the innate response. [[K1 s. 360–361]]</li>
    <li>Inflammation: arteriolar vasodilatation with histamine, venule leakage with TNF-α and histamine, transmigration and chemotaxis with adhesion molecules; systemic spillover can lead to SIRS and multiple organ dysfunction (most often ARDS). [[K1 s. 361–362]]</li>
    <li>Complement (25 proteins; alternative and classical pathways) punches holes in bacteria, opsonises them, attracts leucocytes and degranulates mast cells. [[K1 s. 362–363]]</li>
    <li>≈ 98% of T cells are eliminated in the thymus; antibody production requires the antigen presented by the APC to match receptors on both a CD4+ T helper cell and a B cell; a plasma cell makes 2000 antibodies per second and lives for a week. [[K1 s. 363–365]]</li>
    <li>The primary response takes ≈ 5 days and is IgM-dominant, the secondary response takes hours and is IgG-dominant; vaccination is active, and maternal IgG and IgA and Ig therapy are passive immunisation. A CD8+ cytotoxic T cell induces apoptosis in a cell displaying foreign protein on MHC I. [[K1 s. 365–367]]</li>
    <li>IgM is a pentamer and the first antibody produced; IgG is the most abundant and crosses the placenta; IgA is a dimer and mucosal; IgE is on the mast cell; IgD is on the naïve B cell. Hypersensitivity: I IgE–mast cell, II antibody to cell, III immune complex, IV T cell (2–3 days). [[K1 s. 367–369]]</li>
    <li>In the perioperative period barriers are breached, there is a risk of anaphylaxis (antibiotic 47%, muscle relaxant 33%, chlorhexidine 9%), and stress, opioid, volatile agent, transfusion (TRIM) and hypothermia suppress immunity. [[K1 s. 369–370]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="75"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/74">← Chapter 74 · Anaemia and polycythaemia</a>
    <a href="#/dersler/fizyoloji/ek75">Next: Extra lesson · Transplant immunology and the effect of anaesthesia on immune function →</a>
  </nav>
</section>`,
};
