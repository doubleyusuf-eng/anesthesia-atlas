/* Fizyoloji Ek ders 75 · Transplantasyon immünolojisi ve anestezinin bağışıklık işlevine etkisi
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, s. 320–324).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K2 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek75-1'] = {
  no: 1, kok: 'Regarding graft rejection and the allograft reaction:', kagit: 'Paper A · physiology, Extra lesson 75', kaynak: '[[K2 s. 320]]',
  onermeler: [
    { t: 'Hyperacute rejection develops within the first 4 days after transplantation in a previously sensitised recipient.', d: false, n: 'False. That describes accelerated rejection. Hyperacute rejection develops within minutes, when pre-existing cytotoxic antibodies in the host bind to HLA class I antigens on the graft endothelium. [[K2 s. 320]]' },
    { t: 'During the sensitisation phase, HLA class II antigens interact with helper T lymphocytes and HLA class I antigens with cytotoxic T lymphocytes.', d: true, n: 'True. Macrophages release IL-1 at this stage. [[K2 s. 320]]' },
    { t: 'IL-2, released by helper T lymphocytes stimulated by antigen and IL-1, activates cytotoxic T lymphocytes.', d: true, n: 'True. Activated cytotoxic T cells are directly toxic to graft cells in the destruction phase. [[K2 s. 320]]' },
    { t: 'Acute graft-versus-host reaction (GVHR) typically begins 100 days or more after transplantation.', d: false, n: 'False. Acute GVHR can appear within the first 4 weeks; from 100 days onwards it is chronic GVHR. [[K2 s. 320]]' },
    { t: 'In chronic rejection, tissue function is lost slowly over months to years; arteriolar narrowing leads to graft ischaemia.', d: true, n: 'True. A cellular response, an antibody response or both may be responsible. [[K2 s. 320]]' },
  ],
};
VERI.sorular['fizek75-2'] = {
  no: 2, kok: 'Regarding the assessment of immune function:', kagit: 'Paper A · physiology, Extra lesson 75', kaynak: '[[K2 s. 321–323]]',
  onermeler: [
    { t: 'In the skin prick test, a very small amount of allergen enters the dermis and reacts with IgE bound to skin mast cells.', d: true, n: 'True. A positive test produces a wheal (local oedema) and flare (erythema) within minutes. [[K2 s. 321]]' },
    { t: 'The patch test demonstrates IgE-mediated immediate hypersensitivity.', d: false, n: 'False. The patch test detects cell-mediated hypersensitivity: the allergen reacts with sensitised T lymphocytes, lymphokines are released at the contact site and allergic contact dermatitis develops. [[K2 s. 321]]' },
    { t: 'Total serum IgE is often useful in diagnosing anaphylaxis that occurs during anaesthesia.', d: false, n: 'False. Total IgE is rarely useful in this diagnosis; specific IgE is measured by RAST. [[K2 s. 321]]' },
    { t: 'Serum mast cell tryptase remains raised for 1–5 hours after an anaphylactic reaction begins.', d: true, n: 'True. Plasma histamine is less useful because it rises only transiently. [[K2 s. 323]]' },
    { t: 'T lymphocyte function is assessed with staphylococcal protein A and pokeweed mitogen.', d: false, n: 'False. These are B lymphocyte mitogens; T lymphocyte function is assessed with phytohaemagglutinin and concanavalin A, through DNA synthesis measured by tritiated thymidine uptake. [[K2 s. 322–323]]' },
  ],
};
VERI.sorular['fizek75-3'] = {
  no: 3, kok: 'Regarding the effect of anaesthesia on immune function and drug allergy in anaesthesia:', kagit: 'Paper A · physiology, Extra lesson 75', kaynak: '[[K2 s. 323–324]]',
  onermeler: [
    { t: 'The suppression of immune function by anaesthesia is permanent.', d: false, n: 'False. The suppression is reversible. [[K2 s. 323]]' },
    { t: 'Specific immunity decreases after surgery because the rise in cortisol during the stress response suppresses lymphocyte function.', d: true, n: 'True. Both the number and the activity of T lymphocytes fall. [[K2 s. 323]]' },
    { t: 'NK cell activity first rises rapidly and transiently, then falls after surgery as suppressor monocytes are released.', d: true, n: 'True. The early rise is due to recruitment of NK cells from the extravascular space, lymph nodes and spleen. [[K2 s. 323]]' },
    { t: 'Haemaccel triggers direct histamine release from mast cells, without complement activation or IgE production.', d: true, n: 'True. The reaction rate with gelatin products is about 1/1000. [[K2 s. 323]]' },
    { t: 'The β-lactam ring of penicillin opens spontaneously; the resulting penicilloyl group binds to plasma proteins and IgE production begins.', d: true, n: 'True. Among antibiotics used intraoperatively, penicillin is the most frequent cause of allergic reactions (1/2500–1/10 000; mortality ≈10% in those affected). [[K2 s. 323–324]]' },
  ],
};

const DEK75_NAV = [
  ['dek75-ret', 'HLA and graft rejection'], ['dek75-tip', 'Types of rejection and GVHR'], ['dek75-test', 'Immunological tests'],
  ['dek75-anes', 'Anaesthesia and immunity'], ['dek75-alerji', 'Drug allergies'],
  ['dek75-p1', 'Part I'], ['dek75-p2', 'Part II'], ['dek75-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/ek75'] = {
  grup: 'dersler', eyebrow: 'Physiology · Extra lesson · After Chapter 75', baslik: 'Transplant immunology and the effect of anaesthesia on immune function',
  lede: 'Transplanted tissue is foreign to the recipient\'s immune system; immune effector cells mediate both graft rejection and drug allergy during anaesthesia. This extra lesson covers the types of rejection, how immunity is measured and the effect of anaesthesia on immunity. [[K2 s. 320–324]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${DEK75_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek75-ret">
  <h2>HLA and graft rejection: sensitisation, then destruction</h2>
  <p class="intro">The main problem in transplantation is that the recipient's immune system reacts to the donor's antigens and rejects the graft; the major histocompatibility antigens, HLA in humans, are important determinants of this. [[K2 s. 320]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Graft rejection step by step</h3></div>
    <div data-viz="fek75_ret"></div>
    <p class="viz-cap" aria-live="polite"><b>Sensitisation.</b> HLA class II antigens on graft cells interact with helper T lymphocytes and class I antigens with cytotoxic T lymphocytes; macrophages release IL-1. Move on to the next step. [[K2 s. 320]]</p>
    <p class="viz-foot">Schematic flow; cell numbers and distances are not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>HLA molecules are found on the surface of nucleated cells; they bind foreign antigen and present it to cytotoxic and helper T lymphocytes. Rejection can arise by four routes: cytotoxic lymphocytes, cytokines released by helper T cells, complement activation and NK cells. [[K2 s. 320]]</p>
    <p>The figure follows two phases. In <b>sensitisation</b>, the host's lymphocytes meet the foreign antigen and are primed to attack. The <b>destruction phase</b> proceeds along two arms, cellular and humoral; HLA class II expression in the graft also increases. [[K2 s. 320]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek75-tip">
  <h2>Allograft reaction: four types of rejection and GVHR</h2>
  <p class="intro">The allograft reaction is triggered by transplanted cells and can proceed in either direction: either the host attacks the graft (host-versus-graft reaction, HVGR) or immunocompetent graft cells attack the host's tissues (graft-versus-host reaction, GVHR). [[K2 s. 320]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which reaction occurs after transplantation, and when?</h3></div>
    <div data-viz="fek75_zaman"></div>
    <p class="viz-cap" aria-live="polite"><b>Minutes.</b> Hyperacute rejection occurs within minutes: pre-existing antibodies bind to HLA class I on the graft endothelium. Advance the time. [[K2 s. 320]]</p>
    <p class="viz-foot">The time axis is logarithmic (1 min–3 years). The bands are not probabilities of occurrence; the 1-hour limit for hyperacute rejection, the 30-day month and the 2-month starting point shown for chronic rejection are schematic. 4 weeks ≈ 1 month. The classification belongs to the 2015 edition; it is not a current diagnostic criterion.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Type</th><th>Time</th><th>Mechanism and result</th></tr></thead>
    <tbody>
      <tr><td><b>Hyperacute</b></td><td>minutes</td><td>Pre-formed cytotoxic antibody in the host + HLA class I on the graft endothelium → complement, coagulation, microvascular thrombosis, graft infarction [[K2 s. 320]]</td></tr>
      <tr><td><b>Accelerated</b></td><td>first 4 days</td><td>Recipient previously sensitised to the donor; cellular + humoral [[K2 s. 320]]</td></tr>
      <tr><td><b>Acute</b></td><td>first month</td><td>T lymphocyte-mediated [[K2 s. 320]]</td></tr>
      <tr><td><b>Chronic</b></td><td>months–years</td><td>Cellular immunity, an antibody response or both; persistent immune damage and arteriolar narrowing → graft ischaemia, slow loss of function [[K2 s. 320]]</td></tr>
      <tr><td><b>GVHR</b></td><td>acute ≤4 weeks; chronic ≥100 days</td><td>Active donor lymphocytes attack the recipient's foreign antigens (e.g. bone marrow transplantation). Acute: dermatitis, jaundice, hepatosplenomegaly, severe infection. Chronic: hepatitis, pericarditis, myositis, death from opportunistic infection [[K2 s. 320]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="dek75-test">
  <h2>Assessment of immune function</h2>
  <p class="intro">In most immune disorders, the history and physical examination give the most valuable information; the full blood count, erythrocyte sedimentation rate and plasma immunoglobulin levels are simple but useful tests. [[K2 s. 320]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How do the tests work?</h3></div>
    <div data-viz="fek75_test"></div>
    <p class="viz-cap" aria-live="polite"><b>Skin prick test.</b> A very small amount of allergen enters the dermis and reacts with IgE bound to skin mast cells; within minutes there is a wheal (oedema) and flare (erythema). Move on to the other tests. [[K2 s. 321]]</p>
    <p class="viz-foot">Schematic drawings; plate, well and cell sizes are not to scale. Protein peaks and mediator curves are qualitative; the source reports that tryptase remains raised for 1–5 hours.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Skin tests</b> (in vivo) show the response to a particular allergen as a transient, visible lesion; they are simple, cheap and relatively safe. They are the main tests for investigating allergy to muscle relaxants, intravenous induction agents, local anaesthetics, latex and antibiotics. The intradermal test provokes an IgE-, IgG- or T lymphocyte-mediated response with a measured amount of allergen; the patch test produces allergic contact dermatitis through lymphokine release from sensitised T lymphocytes. [[K2 s. 321]]</p>
    <p><b>In vitro</b> tests measure components of hypersensitivity events: serum electrophoresis, total IgE (radioimmunosorbent test; rarely useful in diagnosing anaphylaxis in anaesthesia), specific IgE (RAST), immunodiffusion, ELISA and radioimmunoassay. [[K2 s. 321–322]]</p>
    <p><b>Complement</b> is measured by radial immunodiffusion: it is often raised in acute inflammation; it falls in primary genetic deficiency, when antigen–antibody complexes consume complement, and in liver or kidney disease. In allergy, C3 or C4 decreases and C3a, C4a and C5a increase. Immune complexes are detected in tissue by immunohistochemistry and quantified using radiolabelled C1q; they are not routinely measured in serum. [[K2 s. 322]]</p>
    <p><b>Lymphocytes</b> are counted with monoclonal antibodies; the ratio of helper to cytotoxic T cells guides follow-up, e.g. in acquired immunodeficiency. Mitogens: phytohaemagglutinin and concanavalin A for T cells, staphylococcal protein A and pokeweed for B cells; plasma cell markers are PCA1 and PC1. [[K2 s. 322–323]]</p>
    <p><b>Mediators:</b> measuring histamine release from the patient's basophils in vitro avoids the danger of provoking anaphylaxis, but it is limited to research laboratories and cannot exclude non-immune release. During a reaction, plasma histamine rises only transiently; <b>tryptase</b>, the neutral protease in mast cell granules, stays raised for 1–5 hours and is more useful. [[K2 s. 323]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek75-anes">
  <h2>Anaesthesia reversibly suppresses immunity</h2>
  <p class="intro">Anaesthesia and surgery temporarily weaken both innate defence and specific immunity; the depth of suppression depends largely on the surgical stress. [[K2 s. 323]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Arms of defence throughout surgery</h3></div>
    <div data-viz="fek75_anes"></div>
    <p class="viz-cap" aria-live="polite"><b>Moderate surgical stress.</b> T lymphocyte function falls after surgery; NK activity first peaks briefly, then is suppressed. Change the stress level. [[K2 s. 323]]</p>
    <p class="viz-foot">Qualitative model: percentages, curve amplitudes and time units are schematic; they are not measured clinical values. 100 represents the preoperative baseline.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>During and after anaesthesia, physicochemical barriers may be disrupted and tracheal ciliary activity decreases; suppression of phagocytosis is proportional to the surgical stress. Specific immunity falls after surgery: cortisol, raised in the stress response, suppresses lymphocyte function, and the number and activity of T lymphocytes decrease. [[K2 s. 323]]</p>
    <p>The NK cell response has two phases. Recruitment from the extravascular space, lymph nodes and spleen initially causes a rapid, transient rise in NK cell numbers. After surgery, NK cell activity falls with the release of suppressor monocytes. [[K2 s. 323]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek75-alerji">
  <h2>Allergic drug reactions in anaesthesia</h2>
  <p class="intro">The drug or its metabolites usually bind to host proteins; the resulting drug–protein complex initiates the immune response. Anaphylaxis occurs in 1/5000–1/25 000 anaesthetic cases, with a mortality of 3.4%. [[K2 s. 323]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Reported reaction rates</h3></div>
    <div data-viz="fek75_alerji"></div>
    <p class="viz-cap" aria-live="polite"><b>Muscle relaxants.</b> The most common cause of life-threatening reactions; up to 1/1200 exposures. Most are IgE-mediated and the most common agent is suxamethonium. Tap another bar. [[K2 s. 323]]</p>
    <p class="viz-foot">On the logarithmic axis, the rate falls as N increases; the ranges are the values reported in the book and vary between studies. For muscle relaxants, the single point is the highest reported rate. Propanidid and althesin are a historical comparison. Tap a row or a drug button.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Among induction agents, propanidid (1/540–1/1700) and althesin (1/900–1/1100) have caused reactions much more often than thiopental (1/14 000). Among muscle relaxants, alcuronium and atracurium cause reactions more often than pancuronium and vecuronium. [[K2 s. 323]]</p>
    <p>True allergy to local anaesthetics is rare and IgE-mediated; IgE-mediated allergy to the preservative methylparaben has also been reported. Protamine causes IgE-, IgG- or complement-mediated reactions: classic anaphylaxis, or acute pulmonary hypertension and right ventricular failure. [[K2 s. 323]]</p>
    <p>Among plasma expanders, the rate is 1/1000 for gelatins and 1/10 000 for plasma protein products; Haemaccel triggers direct histamine release from mast cells without complement activation or IgE production. The antibiotic most often responsible is penicillin (1/2500–1/10 000; mortality ≈10% in those affected): the β-lactam ring opens spontaneously, the penicilloyl group binds to plasma proteins and IgE is made. [[K2 s. 323–324]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The book gives "non-depolarising" muscle relaxants as the most common cause but names the depolarising agent suxamethonium as the most common agent; the sentence should be read as applying to muscle relaxants as a whole. [[K2 s. 323]]</div>
  <div class="note plain" style="margin-top:10px"><b>Atlas note.</b> Propanidid and althesin were withdrawn from use in the 1980s because of anaphylactoid reactions; read their figures as a historical comparison. [[K2 s. 323]]</div>
</section>

<section class="wrap blk ders-sec" id="dek75-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF topics include which T cell subsets interact with each HLA class, the IL-1/IL-2 chain, the timing and mechanism of the four types of rejection, acute and chronic forms of GVHR, the types of skin test, total and specific IgE, tryptase versus histamine, T and B mitogens, the effect of anaesthesia on immunity, the two phases of the NK cell response, and drug allergy rates. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek75-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek75-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek75-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek75-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Why and how is a graft rejected after kidney transplantation? In the same patient, severe hypotension and bronchospasm develop immediately after induction: how would you confirm allergy and which agents would you suspect?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening question. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>HLA.</b> On the surface of nucleated cells; presents foreign antigen to T lymphocytes. Routes of rejection: cytotoxic T cells, helper T cytokines, complement, NK cells. [[K2 s. 320]]</li>
    <li><b>Sensitisation.</b> HLA II → helper T, HLA I → cytotoxic T; macrophage IL-1; IL-2 released by helper T cells activates cytotoxic T cells. [[K2 s. 320]]</li>
    <li><b>Destruction.</b> Cellular: cytotoxic T cells, lymphokine → macrophage, TNF, IFN-γ, increased HLA II. Humoral: soluble antigen → B cell → antibody → complement. [[K2 s. 320]]</li>
    <li><b>Types.</b> Hyperacute (minutes, pre-formed antibody), accelerated (4 days, previously sensitised), acute (first month, T cell), chronic (months–years, arteriolar narrowing); GVHR acute ≤4 weeks, chronic ≥100 days. [[K2 s. 320]]</li>
    <li><b>Diagnosis of anaphylaxis.</b> Tryptase raised for 1–5 hours (histamine is transient); then skin tests (prick, intradermal), RAST for specific IgE; total IgE is rarely useful. [[K2 s. 321–323]]</li>
    <li><b>Suspected agents.</b> Muscle relaxants (most common; up to 1/1200 exposures, mostly IgE-mediated; suxamethonium most common), penicillin, gelatin (1/1000), protamine; local anaesthetic allergy is rare. Overall rate 1/5000–1/25 000, mortality 3.4%. [[K2 s. 323–324]]</li>
    <li><b>Postoperative immunity.</b> Barriers and ciliary activity are impaired, phagocytosis falls in proportion to stress; cortisol suppresses lymphocytes, NK cell activity first rises then falls; all of this is reversible. [[K2 s. 323]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. On the left the graft cell (HLA I and II), in the middle helper and cytotoxic T cells, below the macrophage (IL-1) and the B cell (antibody → complement); arrows for IL-2 and TNF/IFN-γ. Beneath it a logarithmic timeline: minutes (hyperacute), 4 days, 1 month, months–years; for GVHR 4 weeks and 100 days. [[K2 s. 320]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is hyperacute rejection so fast? In which transplants is GVHR expected? Why is tryptase measured rather than histamine? What is the difference between the prick and patch tests? Why is the Haemaccel reaction not an allergy? How does surgical stress suppress immunity? All the answers are in the sections above. [[K2 s. 320–323]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek75-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>HLA is an important determinant of rejection; in sensitisation HLA II pairs with helper T cells and HLA I with cytotoxic T cells, and the IL-1 → IL-2 chain activates cytotoxic T cells. [[K2 s. 320]]</li>
    <li>Destruction is both cellular (cytotoxic T cells, macrophages, TNF, IFN-γ) and humoral (antibody and complement). [[K2 s. 320]]</li>
    <li>HVGR has four types: hyperacute (minutes), accelerated (4 days), acute (first month), chronic (months–years); GVHR occurs in bone marrow transplantation, acute ≤4 weeks, chronic ≥100 days. [[K2 s. 320]]</li>
    <li>Skin tests are the main method for investigating allergy during anaesthesia. RAST detects specific IgE, and a raised tryptase level indicates mast cell activation. Tryptase remains raised for 1–5 hours. [[K2 s. 321–323]]</li>
    <li>Anaesthesia and surgery reversibly suppress immunity: cortisol suppresses lymphocyte function, and NK cell activity initially rises and is then suppressed. [[K2 s. 323]]</li>
    <li>Anaphylaxis occurs in 1/5000–1/25 000 anaesthetic cases (mortality 3.4%); muscle relaxants are the most frequent cause, and penicillin is the antibiotic most often responsible. [[K2 s. 323–324]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek75"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/75">← Chapter 75 · The immune system</a>
    <a href="#/dersler/fizyoloji/76">Next: Chapter 76 · Plasma components →</a>
  </nav>
</section>`,
};
