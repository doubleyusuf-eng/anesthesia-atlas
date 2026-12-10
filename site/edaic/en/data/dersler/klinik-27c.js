VERI.sorular = VERI.sorular || {};
VERI.sorular['kl27c-1'] = {
  no: 1, kok: 'Awareness and postoperative visual loss', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 2347–2349]]',
  onermeler: [
    { t: 'BIS monitoring reduced awareness compared with using an appropriate volatile agent concentration.', d: false, n: 'This superiority has not been shown in randomised trials. [[K7 s. 2348]]' },
    { t: 'Ischaemic optic neuropathy can develop when the head is fixed with pins and there is no pressure on the eyes.', d: true, n: 'ION has been reported even without direct pressure on the eye. [[K7 s. 2349]]' },
    { t: 'A patient receiving moderate sedation during monitored anaesthesia care can be expected to remember the procedure.', d: true, n: 'This possibility should be explained to the patient before the procedure. [[K7 s. 2347]]' },
    { t: 'In ischaemic optic neuropathy, visual complaints always begin at the moment of waking.', d: false, n: 'Although symptoms are usually seen on waking, cases have been reported 12 days after surgery. [[K7 s. 2349]]' },
    { t: 'Corneal abrasion usually results in permanent damage.', d: false, n: 'Most abrasions heal within 72 hours. [[K7 s. 2349]]' },
  ],
};
VERI.sorular['kl27c-2'] = {
  no: 2, kok: 'Arrest and hearing loss in spinal anaesthesia', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 2350–2351]]',
  onermeler: [
    { t: 'In the first case series of cardiac arrests during spinal anaesthesia, heart rate and blood pressure fell progressively before arrest.', d: true, n: 'This course was seen in all 14 patients in the series. [[K7 s. 2350]]' },
    { t: 'All the patients in this series were given an overdose of local anaesthetic.', d: false, n: 'The block reached T4 despite appropriate doses of local anaesthetic. [[K7 s. 2350]]' },
    { t: 'An extensive sympathetic block can leave vagal tone dominant.', d: true, n: 'This mechanism has been associated with profound bradycardia in spinal anaesthesia. [[K7 s. 2350]]' },
    { t: 'Low-frequency hearing loss can develop after dural puncture.', d: true, n: 'This loss has been attributed to a CSF leak. [[K7 s. 2351]]' },
    { t: 'Middle-ear barotrauma may be considered in hearing loss after general anaesthesia.', d: true, n: 'Other possible causes are vascular damage and drug ototoxicity. [[K7 s. 2351]]' },
  ],
};
VERI.sorular['kl27c-3'] = {
  no: 3, kok: 'Perioperative hypersensitivity', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 2352–2361]]',
  onermeler: [
    { t: 'Cross-linking of IgE on the cell surface defines a type IV reaction.', d: false, n: 'Antigen-sensitised CD4+ T lymphocytes mediate the type IV response. [[K7 s. 2352]]' },
    { t: 'A raised tryptase level, together with compatible clinical findings, supports mast cell activation.', d: true, n: 'Serum tryptase is used to support the diagnosis of anaphylaxis. [[K7 s. 2353]]' },
    { t: 'ACE inhibition accelerates the breakdown of bradykinin.', d: false, n: 'Because ACE inactivates bradykinin, bradykinin can accumulate with ACE inhibition. [[K7 s. 2355]]' },
    { t: 'The symptoms of latex anaphylaxis can begin later than an hour after first contact.', d: true, n: 'Because of the delay, a drug or blood product may be mistaken for the responsible agent. [[K7 s. 2360]]' },
    { t: 'In an anaphylactoid reaction to protamine, pulmonary hypertension and systemic hypotension can be seen together.', d: true, n: 'This presentation differs from the more common hypotension caused by protamine-induced vasodilatation. [[K7 s. 2361]]' },
  ],
};
SAYFALAR['dersler/klinik/27c'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 27 · Lesson 27c',
  baslik: 'Awareness under anaesthesia, postoperative visual loss (POVL), cardiac arrest during spinal anaesthesia and anaphylaxis',
  lede: 'What do you ask when a patient says they remember the operation? How does a slowing pulse during spinal anaesthesia, or bronchospasm starting after induction, change your approach?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
<button type="button" data-scroll="kl27c-fark">Awareness</button>
<button type="button" data-scroll="kl27c-kornea">Cornea</button>
<button type="button" data-scroll="kl27c-povl">Visual loss</button>
<button type="button" data-scroll="kl27c-spinal">Cardiac arrest during spinal anaesthesia</button>
<button type="button" data-scroll="kl27c-isitme">Hearing</button>
<button type="button" data-scroll="kl27c-tip">Hypersensitivity</button>
<button type="button" data-scroll="kl27c-odem">Angioedema</button>
<button type="button" data-scroll="kl27c-ana">Anaphylaxis</button>
<button type="button" data-scroll="kl27c-tetik">Triggers</button>
<button type="button" data-scroll="kl27c-p1">Part I</button>
<button type="button" data-scroll="kl27c-p2">Part II</button>
<button type="button" data-scroll="kl27c-ozet">Summary</button>
</nav>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-fark">
<h2>What can be remembered during general anaesthesia?</h2>
<p class="intro">Being aware of the surroundings during paralysis and being unable to show it is among patients' main fears about general anaesthesia. [[K7 s. 2346]]</p>
<div class="viz"><div class="viz-head"><h3>How can drug sequencing and volatile anaesthetic delivery leave a patient aware?</h3></div>
<div data-viz="kl27c_fark"><p><b>General anaesthesia.</b> When recall during general anaesthesia is reported, review volatile agent delivery, a possible vaporiser failure and the drug administration record. [[K7 s. 2347–2348]]</p>
<p><b>Awake paralysis.</b> Giving a neuromuscular blocker before induction should raise suspicion of an error in labelling or drug administration. [[K7 s. 2347]]</p>
<p><b>Sedation.</b> Perception may be preserved during sedation in monitored care; the patient's expectations should be clarified before the procedure. [[K7 s. 2347]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Media reports have contributed to the spread of this fear. [[K7 s. 2346]] After unintended awareness, symptoms ranging from mild anxiety to post-traumatic stress disorder may occur. [[K7 s. 2346]] Sleep disturbance, nightmares and difficulty in social life are complaints that can be asked about at the postoperative visit. [[K7 s. 2346]]</p>
<h3>What is the denominator for each rate?</h3>
<ul>
<li><b>Closed claims.</b> The true incidence is difficult to measure. [[K7 s. 2346]] About 2% of closed claims in the ASA database concern awareness. [[K7 s. 2346–2347]] Of 93 relevant claims in NHS records for England between 1995 and 2007, 19 concerned awake paralysis. [[K7 s. 2347]]</li>
<li><b>Type of surgery.</b> Major trauma, obstetrics and major cardiac surgery are the procedures most often associated with awareness. [[K7 s. 2347]] Some patients can tolerate only light anaesthesia, which may account for awareness. [[K7 s. 2347]] In older studies, recall of surgery reached 43% in major trauma surgery. [[K7 s. 2347]] Awareness has been reported at 1.5% in cardiac surgery and 0.4% in caesarean section. [[K7 s. 2347]]</li>
<li><b>What the patient experienced.</b> In about 20% of the 79 claims the ASA collected up to 1999, the patient was paralysed while awake. [[K7 s. 2347]] The remaining claims concern recall of events under general anaesthesia. [[K7 s. 2347]] A further 71 cases were added to the database later. [[K7 s. 2347]]</li>
</ul>
<h3>First distinguish the cause and the expectation</h3>
<ul>
<li><b>Drug and equipment.</b> Most awake paralysis claims were attributed to a labelling error or an error in the order of administration, for example a muscle relaxant given before induction. [[K7 s. 2347]] Inadequate delivery of the inhalational anaesthetic because of a vaporiser failure is also a specific cause. [[K7 s. 2347]]</li>
<li><b>Requirement.</b> Long-term substance use may increase anaesthetic requirements, and awareness may develop if this increase is not met. [[K7 s. 2347]] Claims related to recall were more frequent in women who received general anaesthesia without a volatile agent. [[K7 s. 2347]]</li>
<li><b>Consent.</b> Some clinicians explain the possibility of recall and the measures they will take to reduce it when obtaining consent for general anaesthesia. [[K7 s. 2347]] This conversation is particularly relevant in operations more often associated with awareness. [[K7 s. 2347]]</li>
<li><b>Sedation.</b> In local or regional anaesthesia, discuss beforehand what the patient wants to hear or remember. [[K7 s. 2347]] Perception of the surroundings can be expected during moderate sedation or monitored anaesthesia care. [[K7 s. 2347]] Conversely, a patient who wants to watch the procedure and stay in control may be upset if sedation erases the memories. [[K7 s. 2347]]</li>
</ul>
<h3>Prevention in theatre and the follow-up conversation</h3>
<p>Deliver the volatile agent at a level that provides amnesia. [[K7 s. 2347]] If this level cannot be reached, a benzodiazepine, scopolamine or both may be considered. [[K7 s. 2347–2348]] Patient movement may indicate inadequate depth of anaesthesia. [[K7 s. 2348]] Record end-tidal anaesthetic gas concentrations, if available, and the doses of amnestic drugs given. [[K7 s. 2348]]</p>
<p>The bispectral index (BIS) and similar monitors may help. [[K7 s. 2348]] In randomised trials, BIS did not reduce the incidence of awareness compared with using an appropriate volatile agent concentration. [[K7 s. 2348]]</p>
<p>At the postoperative visit, if the patient remembers an event, give them the opportunity to describe the experience in detail in their own words, be empathetic, answer their questions and refer for psychological counselling if necessary. [[K7 s. 2348]] Most patients who reported to the North American awareness registry were dissatisfied with the way their concerns were handled. [[K7 s. 2348]]</p>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-kornea">
<h2>How is the ocular surface protected?</h2>
<p class="intro">The most common perioperative eye injury is corneal abrasion, which is usually transient. [[K7 s. 2348]]</p>
<div class="viz"><div class="viz-head"><h3>When and how do you protect the eyelids?</h3></div>
<div data-viz="kl27c_goz"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Claims for corneal abrasion are few in the ASA series. [[K7 s. 2348]] A cause was identified in only 20% of these files, and permanent damage was reported in 16%. [[K7 s. 2348]] Blindness claims related to patient movement in ophthalmic surgery include events during both general anaesthesia and monitored anaesthesia care. [[K7 s. 2348]]</p>
<ul>
<li><b>Induction and transport.</b> After loss of consciousness and before intubation, close the eyelids securely with tape or a transparent adhesive dressing. [[K7 s. 2348]] Prevent the oxygen mask, drapes, lines and pillows from touching the eyes. [[K7 s. 2348]] Pay particular attention to this contact during monitored care, during transport and in positions other than supine. [[K7 s. 2348]]</li>
<li><b>Eye surgery.</b> Under general anaesthesia, provide a depth that prevents movement and, in most cases, muscle relaxation. [[K7 s. 2348]] In monitored care, explain to the patient the danger of moving. [[K7 s. 2348]] Only minimal sedation may be given so that the patient can cooperate. [[K7 s. 2348]]</li>
<li><b>Emergence and follow-up.</b> Lubricating ointment left in the eye can cause blurred vision, which can lead to the urge to rub the eye. [[K7 s. 2348–2349]] The book lists topical anaesthetic, antibiotic prophylaxis and lubricating drops for the initial treatment of an abrasion. [[K7 s. 2349]] Most abrasions heal within 72 hours. [[K7 s. 2349]] If healing is delayed or symptoms worsen, an ophthalmological assessment is needed. [[K7 s. 2349]]</li>
</ul>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-povl">
<h2>Postoperative visual loss (POVL)</h2>
<p class="intro">Loss ranging from reduced visual acuity to complete blindness has been reported most often after cardiopulmonary bypass, radical neck dissection and prone spine surgery. [[K7 s. 2349]]</p>
<div class="viz"><div class="viz-head"><h3>Examine the relationship between the eyes and the abdomen in the prone patient</h3></div>
<div data-viz="kl27c_pron"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Ischaemic optic neuropathy (ION)</b> is the most common cause of postoperative visual loss. [[K7 s. 2349]] In 83 of the 93 cases sent to the ASA visual loss registry, the cause was identified as ION. [[K7 s. 2349]] Symptoms are usually present as soon as the patient wakes up, but they have been reported even 12 days after surgery. [[K7 s. 2349]]</p>
<ul>
<li><b>Vascular background.</b> In case reports, pre-existing hypertension, diabetes, coronary artery disease and a smoking history stand out. [[K7 s. 2349]] These suggest that preoperative vascular changes may play a role. [[K7 s. 2349]]</li>
<li><b>Oxygen delivery.</b> In spine surgery, controlled hypotension and anaemia have been associated with ION because they can reduce oxygen delivery. [[K7 s. 2349]] In patients undergoing instrumentation, an association was found between ION and surgery lasting more than 6 hours and blood loss exceeding 1 L. [[K7 s. 2349]]</li>
<li><b>Venous return.</b> Prone or head-down positioning and pressure on the abdomen can impair venous outflow, and prolonged surgery in these positions may contribute to the risk. [[K7 s. 2349]] Increased venous pressure in the Trendelenburg position can reduce optic nerve blood flow. [[K7 s. 2349]] ION has also been seen in cases where the head was fixed with pins and there was no pressure on the eyes. [[K7 s. 2349]]</li>
<li><b>Limits of prevention.</b> It is difficult to avoid all risks. [[K7 s. 2349]] The degree and duration of controlled hypotension can be limited, and transfusion may be considered in a patient at risk and severely anaemic. [[K7 s. 2349]] In high-risk cases, discuss with the surgeon the possibility of a staged procedure to shorten the uninterrupted operating time. [[K7 s. 2349]]</li>
<li><b>Other causes.</b> Profound hypoperfusion or embolic load can cause cortical blindness, and the likelihood of recovery is higher than for other causes of perioperative visual loss. [[K7 s. 2349]] Angle-closure glaucoma, emboli to the cortex or retina and posterior reversible encephalopathy syndrome (PRES) should also be considered. [[K7 s. 2350]] PRES is associated with cerebral oedema in the parieto-occipital regions. [[K7 s. 2350]] New visual loss requires urgent assessment. [[K7 s. 2350]]</li>
</ul>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-spinal">
<h2>When pulse and pressure fall together during spinal anaesthesia</h2>
<p class="intro">Sudden arrest during a seemingly routine spinal anaesthetic is rare, but the progressive bradycardia and hypotension before arrest give an opportunity to intervene. [[K7 s. 2350]]</p>
<div class="viz"><div class="viz-head"><h3>With a block reaching T4, heart rate and pressure fall together</h3></div>
<div data-viz="kl27c_spinal"><p><b>Early warning.</b> A progressive fall in pressure together with heart rate is the course described before arrest. [[K7 s. 2350]]</p>
<p><b>Bradycardia.</b> Early atropine may interrupt the cycle of progressively worsening bradycardia. [[K7 s. 2350]]</p>
<p><b>Hypotension.</b> For hypotension, the book describes graded doses of ephedrine, adrenaline (epinephrine) or other vasoactive drugs. [[K7 s. 2350]]</p>
<p><b>Arrest.</b> For cardiac arrest during spinal anaesthesia, K7 reports atropine and adrenaline at full resuscitation doses without delay, together with ventilation and CPR. [[K7 s. 2350]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="card"><h3>Case card · 14 closed claims</h3>
<p>In the first series the mean age of the patients was 36 and their physical status was ASA I–II. [[K7 s. 2350]] Despite appropriate local anaesthetic doses, the block had reached T4 before the arrest. [[K7 s. 2350]] The mean interval between spinal induction and arrest was 36 minutes, and in all cases heart rate and blood pressure had fallen progressively beforehand. [[K7 s. 2350]] Immediately before the arrest, bradycardia, hypotension and cyanosis were the most common findings. [[K7 s. 2350]]</p>
<p>Ventilatory support, ephedrine, atropine, cardiopulmonary resuscitation and adrenaline were given. [[K7 s. 2350]] Resuscitation lasted a mean of 10.9 minutes, 10 patients remained comatose, and the 4 patients who regained consciousness had significant neurological deficits. [[K7 s. 2350]]</p>
</div>
<p>In the first review it was thought that sedatives might have contributed through respiratory insufficiency and hypercarbia. [[K7 s. 2350]] A later study reported that the association with sedation was weak and that vagal tone, unopposed under an extensive sympathetic block, led to profound bradycardia. [[K7 s. 2350]] Prompt correction of bradycardia and hypotension may reduce the likelihood of progression to severe bradycardia, complete heart block or arrest. [[K7 s. 2350]]</p>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-isitme">
<h2>If hearing is reduced after surgery</h2>
<p class="intro">Perioperative hearing loss is usually transient and may go unnoticed. [[K7 s. 2351]]</p>
<div class="viz"><div class="viz-head"><h3>From the dural hole to the inner ear: a possible mechanism suggested by the history</h3></div>
<div data-viz="kl27c_isitme"><p><b>Dural puncture.</b> If low-frequency hearing loss persists after dural puncture, an epidural blood patch may relieve the complaint. [[K7 s. 2351]]</p>
<p><b>General anaesthesia.</b> In addition to barotrauma and vascular damage, look for exposure to drugs such as aminoglycosides or loop diuretics. [[K7 s. 2351]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>The incidence of low-frequency hearing loss after dural puncture can reach 50%. [[K7 s. 2351]] A cerebrospinal fluid (CSF) leak is a possible cause. If hearing loss persists, an epidural blood patch may help. [[K7 s. 2351]]</p>
<p>Loss after general anaesthesia is less predictable. [[K7 s. 2351]] Middle-ear barotrauma, vascular damage or drug ototoxicity are considered. [[K7 s. 2351]] Aminoglycosides, loop diuretics, non-steroidal anti-inflammatory drugs and antineoplastics are among the ototoxic examples. [[K7 s. 2351]]</p>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-tip">
<h2>Which immune pathway is active in hypersensitivity?</h2>
<p class="intro">Hypersensitivity is an exaggerated immune response to encountering an antigen in a previously sensitised person. [[K7 s. 2351]]</p>
<div class="viz"><div class="viz-head"><h3>The cellular mechanism of the four reaction types</h3></div>
<div data-viz="kl27c_tip"><p><b>Type I.</b> In immediate urticaria, the antigen may bring adjacent IgE molecules on the mast cell together and trigger mediator release. [[K7 s. 2351–2353]]</p>
<p><b>Type II.</b> A haemolytic transfusion reaction is an example of a cytotoxic reaction targeting the cell surface. [[K7 s. 2351]]</p>
<p><b>Type III.</b> As in serum sickness, precipitating immune complexes can damage tissue through complement and neutrophils. [[K7 s. 2351–2352]]</p>
<p><b>Type IV.</b> Contact dermatitis is one example of a delayed cellular reaction. [[K7 s. 2352]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>An allergen may be a protein, a polypeptide or a smaller molecule. [[K7 s. 2351]] The substance that starts the response is sometimes the parent compound, sometimes its metabolite or breakdown product. [[K7 s. 2351]] The antigen can be encountered in the respiratory and digestive tracts, the eye or the skin. [[K7 s. 2351]] Previous intravenous, intramuscular and peritoneal administrations are also routes of exposure. [[K7 s. 2351]] A single allergen such as latex can cause different types of reaction. [[K7 s. 2351]]</p>
<ul>
<li><b>Type I · Immediate.</b> The antigen cross-links IgE molecules on the mast cell and inflammatory mediators are released. [[K7 s. 2351]] Atopy, urticaria, angioedema and anaphylaxis are examples of this group. [[K7 s. 2352]]</li>
<li><b>Type II · Cytotoxic.</b> IgG bound to a cell surface antigen binds C1, activates the classical complement pathway and cell lysis may follow. [[K7 s. 2351]] Haemolytic transfusion reaction, autoimmune haemolytic anaemia and heparin-induced thrombocytopenia are counted in this group. [[K7 s. 2351–2352]]</li>
<li><b>Type III · Immune complex.</b> Complexes formed by antigen with IgG or IgM are deposited in tissue and activate complement. [[K7 s. 2351]] Neutrophils attracted by chemotactic factors release lysosomal enzymes and toxic products and damage the tissue. [[K7 s. 2351–2352]] Arthus reaction, serum sickness and acute hypersensitivity pneumonitis are examples. [[K7 s. 2352]]</li>
<li><b>Type IV · Delayed.</b> CD4+ T lymphocytes sensitised at a previous encounter mediate the cellular response. [[K7 s. 2352]] Contact dermatitis, the tuberculin-type response and chronic hypersensitivity pneumonitis belong to this group. [[K7 s. 2352]] This type of reaction is also seen in tuberculosis, histoplasmosis, schistosomiasis and some autoimmune diseases. [[K7 s. 2352]]</li>
</ul>
<h3>From the first encounter to re-exposure</h3>
<p>In a susceptible person, the first encounter leads to lymphokine release from CD4+ T cells, and specific B lymphocytes become plasma cells. [[K7 s. 2352]] The Fc end of the specific IgE produced attaches to the high-affinity receptors of tissue mast cells and circulating basophils. [[K7 s. 2352]]</p>
<p>On re-exposure, the same antigen cross-links the Fab regions of adjacent IgE molecules. [[K7 s. 2353]] In the mast cell, lipid mediators and additional cytokines are released along with degranulation. [[K7 s. 2353]] The products released include histamine, tryptase, carboxypeptidases and, among the proteoglycans, heparin and chondroitin sulphate. [[K7 s. 2353]] A raised serum tryptase level, together with the clinical findings, indicates mast cell activation. Measuring serum tryptase is the preferred test to confirm anaphylaxis. [[K7 s. 2353]]</p>
<p>In the book's mechanism diagram, a small drug molecule can combine with a carrier such as albumin and take part in the antibody response through a macrophage. [[K7 s. 2354]] Prednisone is shown at the point where it suppresses the development of antibody-producing cells. [[K7 s. 2354]] Isoprenaline (isoproterenol), theophylline, adrenaline (epinephrine) and sodium cromoglicate (cromolyn) can partly suppress mediator release, and antihistamines can suppress part of the target organ response. [[K7 s. 2354]] The released kinins, leukotrienes, prostaglandins, serotonin and platelet-activating factor also contribute to the end-organ response. [[K7 s. 2354]]</p>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-odem">
<h2>The airway decision in urticaria and angioedema</h2>
<p class="intro">Angioedema involving the pharyngeal or laryngeal mucosa can narrow the airway rapidly and is a frequent reason for calling the anaesthetic team for help in the emergency department. [[K7 s. 2355]]</p>
<div class="viz"><div class="viz-head"><h3>After the airway: kinin or mast cell? (Figure 54–8)</h3></div>
<div data-viz="kl27c_odem"><p><b>Mast cell findings.</b> Secure the airway if necessary and, with mast cell findings, consider adrenaline and fluid support while removing the likely trigger. [[K7 s. 2356]]</p>
<p><b>C1-INH deficiency.</b> When insufficient C1 inhibitor is suspected, options include C1-INH replacement or treatment targeting the bradykinin receptor or kallikrein. [[K7 s. 2355–2356]]</p>
<p><b>ACE inhibitor / ARB.</b> In an attack associated with an ACE inhibitor or angiotensin receptor blocker (ARB), the responsible drug is stopped and further management depends on the patient’s airway needs. [[K7 s. 2356]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="viz"><div class="viz-head"><h3>Upper airway section in angioedema</h3></div><div data-viz="kl27c_odem_resim"></div><p class="viz-cap" aria-live="polite">Swollen tongue, soft palate, epiglottis and narrowed glottic opening. [[K7 s. 2355]]</p></div>
<p>The atopic type I response usually involves the skin or respiratory tract; examples are allergic rhinitis, atopic dermatitis and allergic asthma. [[K7 s. 2354]] A mild non-atopic reaction may appear as urticaria in the skin, a moderate reaction as angioedema under the skin, and a severe, generalised reaction as life-threatening anaphylaxis. [[K7 s. 2354–2355]]</p>
<p>An urticarial plaque is sharply demarcated and intensely itchy, with a red, raised edge and a pale centre. [[K7 s. 2355]] In angioedema, dilatation of the subcutaneous vessels and increased permeability produce deep, non-pitting swelling. [[K7 s. 2355]] In extensive involvement, a significant amount of fluid may move out of the vessels. [[K7 s. 2355]]</p>
<ul>
<li><b>If there are mast cell findings.</b> Urticaria, itching, flushing, hypotension or feeling faint support this pathway. [[K7 s. 2356]] Identify and remove the trigger, such as a drug, a non-steroidal anti-inflammatory drug, contrast or latex. [[K7 s. 2356]] The book's diagram includes venous access, adrenaline, IV fluid, inhaled salbutamol, antihistamines and glucocorticoids. [[K7 s. 2356]]</li>
<li><b>If C1 inhibitor is insufficient.</b> Insufficiency of functional C1 inhibitor (C1-INH) can cause hereditary angioedema. [[K7 s. 2355]] Icatibant blocks the bradykinin receptor, C1-INH replacement reduces kinin synthesis, and the kallikrein inhibitor ecallantide reduces bradykinin production. [[K7 s. 2355]] The diagram gives the options icatibant 30 mg subcutaneously, C1-INH replacement protein 20 units/kg and ecallantide 30 mg subcutaneously. [[K7 s. 2356]] When replacement is unavailable, success has been reported with fresh frozen plasma, but it is also noted that it could theoretically worsen the attack. [[K7 s. 2356]]</li>
<li><b>If an ACE inhibitor or angiotensin receptor blocker is involved.</b> ACE normally inactivates bradykinin, so ACE inhibition can lead to bradykinin accumulation and angioedema. [[K7 s. 2355]] The responsible drug is stopped. [[K7 s. 2356]] In this mechanism, adrenaline, antihistamines and glucocorticoids may be used, but their efficacy is unproven. [[K7 s. 2356]] If a contribution from ACE inhibition is suspected, fresh frozen plasma may be given to increase ACE levels. [[K7 s. 2355]] Improvement with plasma or C1-INH replacement rests on case reports. [[K7 s. 2356]]</li>
</ul>
<aside class="note plain"><b>Atlas note.</b> In the book's angioedema diagram, if no C1-INH replacement is available, doubling the dose of an "androgen or fibrinolytic" is written. [[K7 s. 2356]] The word "fibrinolytic" here is an error; the group used in hereditary angioedema is the antifibrinolytics (e.g. tranexamic acid).</aside>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-ana">
<h2>How is anaphylaxis recognised and treated?</h2>
<p class="intro">Minutes after encountering the specific antigen, a sensitised person can develop acute respiratory distress, circulatory shock or both. [[K7 s. 2356]]</p>
<div class="viz"><div class="viz-head"><h3>How do mediators narrow and dilate the airway and the vessels?</h3></div>
<div data-viz="kl27c_ana"><p><b>Upper airway.</b> Oedema in the upper airway can progress to asphyxia. [[K7 s. 2356–2357]]</p>
<p><b>Lower airway.</b> H1 receptor-mediated contraction and mucosal oedema limit airflow. [[K7 s. 2357]]</p>
<p><b>Circulation.</b> If arterial hypoxaemia accompanies coronary hypoperfusion, ischaemia and arrhythmia can develop. [[K7 s. 2357]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>An IgE-mediated type I reaction to an antibiotic is an example of this picture. [[K7 s. 2356]] Death may be due to asphyxia or irreversible circulatory shock. [[K7 s. 2356]] The estimated incidence of anaphylaxis during anaesthesia is one in 3,500–20,000 anaesthetics. [[K7 s. 2356]] In a study of 789 cases including anaphylactic and anaphylactoid reactions, the most common sources were neuromuscular blockers (58%), latex (17%) and antibiotics (15%). [[K7 s. 2356]]</p>
<h3>Read the findings by organ system</h3>
<ul>
<li><b>Circulation.</b> Hypotension, tachycardia and arrhythmia may be seen. [[K7 s. 2357]] Fluid leak into the skin and viscera causes hypovolaemia, and dilatation of the arterioles causes a fall in systemic vascular resistance. [[K7 s. 2357]] Coronary hypoperfusion and arterial hypoxaemia predispose to myocardial ischaemia and arrhythmia. [[K7 s. 2357]] Leukotrienes and prostaglandins can also cause coronary spasm. [[K7 s. 2357]] In prolonged shock, lactic acidosis progresses and ischaemic damage occurs in vital organs. [[K7 s. 2357]]</li>
<li><b>Respiratory.</b> Oedema in the pharynx, larynx and trachea narrows the upper airway, and bronchospasm with mucosal oedema narrows the lower airway. [[K7 s. 2357]] Cough, dyspnoea, pulmonary oedema, laryngeal oedema and hypoxia may accompany the picture. [[K7 s. 2357]]</li>
<li><b>Skin.</b> Urticaria, facial oedema and itching may be seen. [[K7 s. 2357]] Under general anaesthesia, hypotension, bronchospasm and urticaria in particular are noteworthy. [[K7 s. 2357]]</li>
</ul>
<h3>From one mediator to multiple findings</h3>
<p>Histamine, leukotrienes, basophil kallikrein (BK-A) and platelet-activating factor increase vascular permeability and contribute to smooth muscle contraction. [[K7 s. 2356–2357]] The action of histamine through the H1 receptor contracts bronchial smooth muscle. [[K7 s. 2357]] H2 stimulation is associated with vasodilatation, mucus secretion, tachycardia and increased myocardial contractility. [[K7 s. 2357]]</p>
<p>BK-A releases bradykinin from kininogen, so vasodilatation, increased permeability and smooth muscle contraction develop. [[K7 s. 2357]] Activation of Hageman factor can start intravascular coagulation. [[K7 s. 2357]] Eosinophil and neutrophil chemotactic factors and leukotriene B4 attract inflammatory cells to the site, and tissue damage may increase. [[K7 s. 2357]]</p>
<h3>How does the same picture develop without IgE?</h3>
<p>The book calls reactions with similar clinical features without an IgE–antigen interaction <i>anaphylactoid</i>. [[K7 s. 2351]] Activation of complement, directly or through IgG, can lead to the release of similar mediators. [[K7 s. 2351]] A drug can also release histamine directly from the mast cell; urticaria after a high dose of morphine sulphate is an example. [[K7 s. 2357]] The two pictures are generally indistinguishable clinically, and both are life-threatening. [[K7 s. 2357–2358]]</p>
<h3>Acute treatment in K7 · Table 54–8</h3>
<div class="viz"><div class="viz-head"><h3>Acute treatment steps and the equipment used</h3></div>
<div data-viz="kl27c_tedavi"><p><b>Exposure.</b> Serum tryptase supports the diagnosis, and treatment is started immediately according to the severity of the reaction. [[K7 s. 2358]]</p>
<p><b>Adrenaline.</b> The book makes the choice of dose and route depend on the severity of the reaction, and an adrenaline infusion may be needed in adults. [[K7 s. 2358–2359]]</p>
<p><b>Support.</b> The book's acute treatment table includes an assessment of the airway together with an intravenous fluid bolus. [[K7 s. 2358]]</p>
<p><b>Adjunct treatment.</b> K7 lists antihistamines and corticosteroids after adrenaline, oxygen, airway and fluid support. [[K7 s. 2358–2359]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="viz"><div class="viz-head"><h3>Equipment layout for the acute treatment of anaphylaxis</h3></div><div data-viz="kl27c_tedavi_resim"></div><p class="viz-cap" aria-live="polite">Stopping the trigger, 100% oxygen, pressurised fluid, adrenaline and adjunct drugs. [[K7 s. 2358–2359]]</p></div>
<p>Treatment is started immediately, and the route and dose of adrenaline are chosen according to the severity of the reaction. [[K7 s. 2358–2359]]</p>
<ul>
<li><b>Exposure and oxygen.</b> Stop giving the responsible drug and give 100% oxygen. [[K7 s. 2358]]</li>
<li><b>Adrenaline and circulation.</b> The K7 table gives a range of 0.01–0.5 mg IV or IM for adrenaline. [[K7 s. 2358]] An infusion of 1–5 micrograms/min may be needed in adults. [[K7 s. 2359]] Assess the need for intubation and give an intravenous fluid bolus. [[K7 s. 2358]]</li>
<li><b>Adjunct drugs.</b> In the K7 table, diphenhydramine 50–75 mg IV and ranitidine 150 mg IV are listed. [[K7 s. 2358]] The steroid options are hydrocortisone up to 200 mg IV or methylprednisolone 1–2 mg/kg. [[K7 s. 2359]]</li>
</ul>
<aside class="note plain"><b>Atlas note.</b> The book lists the IV and IM doses of adrenaline in one shared range, and ranitidine as 150 mg IV. [[K7 s. 2358–2359]] In current recommendations, the IM dose in adults is 0.5 mg and the IV dose under anaesthesia is a titrated bolus of 50 micrograms; the IV dose of ranitidine was 50 mg, and the drug was withdrawn from the market in 2020.</aside>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-tetik">
<h2>Which trigger does the exposure history suggest?</h2>
<p class="intro">True anaphylaxis to anaesthetics is rare, and the book notes that anaphylactoid reactions are more common. [[K7 s. 2359]]</p>
<div class="viz"><div class="viz-head"><h3>Share, frequency and time of onset of the triggers</h3></div>
<div data-viz="kl27c_tetik"><p><b>Muscle relaxant.</b> Sensitisation through ammonium ions in other products has been proposed even in a person receiving a muscle relaxant for the first time. [[K7 s. 2359]]</p>
<p><b>Latex.</b> A reaction beginning more than an hour after first latex contact may be wrongly attributed to drugs or blood products. [[K7 s. 2360]]</p>
<p><b>Vancomycin.</b> Besides flushing and hypotension during a vancomycin infusion, true anaphylaxis is also possible. [[K7 s. 2361]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Female sex, atopy, known allergy and previous anaesthetic exposures have been associated with hypersensitivity. [[K7 s. 2359]] When taking the history, it is important to ask about repeated procedures and contacts in daily life as well as previously used drugs. [[K7 s. 2359–2360]]</p>
<h3>Causes in K7 · Table 54–7</h3>
<ul>
<li><b>Polypeptides and natural allergens.</b> Examples are the venoms of bees and other Hymenoptera, fire ants, snakes and jellyfish, pollen, mould, animal dander and latex. [[K7 s. 2358]] Foods include peanut, milk, egg, seafood and cereals. [[K7 s. 2358]]</li>
<li><b>Biological products.</b> Enzymes such as trypsin, streptokinase, chymopapain and asparaginase, or heterologous sera such as tetanus antitoxin, antilymphocyte globulin and antivenom, may be responsible. [[K7 s. 2358]] Human-derived examples are insulin, corticotropin, vasopressin, and serum and seminal fluid proteins. [[K7 s. 2358]]</li>
<li><b>Haptens and carriers.</b> Penicillin, cephalosporin, sulphonamide, ethylene oxide, chlorhexidine and, among local anaesthetics, procaine are listed in this group. [[K7 s. 2358]]</li>
<li><b>Anaphylactoid examples.</b> The table includes polyionic substances such as radiocontrast and polymyxin B, morphine, pethidine (meperidine), propofol, thiopental, rocuronium, suxamethonium (succinylcholine) and cisatracurium. [[K7 s. 2358]] Synthetic dialysis membranes, non-steroidal anti-inflammatory drugs, preservative sulphites and benzoates, protamine, dextran and steroids are also counted. [[K7 s. 2358]] Exercise-related and idiopathic reactions have also been reported. [[K7 s. 2358]]</li>
</ul>
<h3>When a reaction to an anaesthetic drug is reported</h3>
<ul>
<li><b>Muscle relaxants.</b> An allergic reaction occurs in about one in 6,500 patients, and many patients have not previously received the responsible agent. [[K7 s. 2359]] It has been proposed that tertiary or quaternary ammonium ions in over-the-counter drugs, cosmetics and foods may pre-sensitise susceptible people. [[K7 s. 2359]]</li>
<li><b>Hypnotics and opioids.</b> Anaphylaxis has been reported in one in 60,000 with propofol and one in 30,000 with thiopental. [[K7 s. 2359]] Allergic reactions to etomidate, ketamine and benzodiazepines are extremely rare. [[K7 s. 2359]] With opioids, histamine release independent of an immune response is far more common than true anaphylaxis. [[K7 s. 2359]] Volatile anaesthetics are not expected to trigger anaphylaxis. [[K7 s. 2359]]</li>
<li><b>Local anaesthetics.</b> A vasovagal response, toxicity from inadvertent intravascular injection, or the effects of absorbed or intravascular adrenaline (epinephrine) are more common than true anaphylaxis. [[K7 s. 2359]] An IgE-mediated response to the para-aminobenzoic acid metabolite has been described with esters such as procaine and benzocaine. [[K7 s. 2359]] True anaphylaxis is very rare with amide agents, and cross-reaction between them appears low. [[K7 s. 2359]] Preservatives such as paraben or methylparaben have been blamed for some apparent anaphylactoid reactions. [[K7 s. 2359]] <a href="#/dersler/farmakoloji/11a">Action and toxicity of local anaesthetics →</a></li>
</ul>
<h3>Recognise latex risk before surgery</h3>
<p>Latex exposure can cause reactions ranging from mild contact dermatitis to life-threatening anaphylaxis. [[K7 s. 2359]] Removing latex products from the medical environment has made latex anaphylaxis during anaesthesia much rarer. [[K7 s. 2359–2360]] In most severe reactions, a direct IgE response to polypeptides in natural latex is thought to be responsible. [[K7 s. 2360]]</p>
<ul>
<li><b>Skin history.</b> Chemicals added during manufacture can cause type IV contact dermatitis. [[K7 s. 2360]] An association between a history of contact dermatitis and later anaphylaxis has been proposed. [[K7 s. 2360]]</li>
<li><b>Repeated contact.</b> Atopy and chronic exposure increase the risk of sensitisation. [[K7 s. 2360]] Healthcare workers, and patients undergoing repeated bladder catheterisation or barium enema examinations, are at risk. [[K7 s. 2360]] Latex allergy is markedly more common in spina bifida, spinal cord injury and congenital genitourinary anomalies. [[K7 s. 2360]] Latex anaphylaxis in children has been estimated at about one in 10,000. [[K7 s. 2360]]</li>
<li><b>Interview.</b> Ask every patient before anaesthesia whether they have had allergic symptoms on contact with latex. [[K7 s. 2360]] Mango, kiwi, chestnut, avocado, passion fruit and banana may cross-react with latex. [[K7 s. 2360]] Single nucleotide polymorphisms of IL-18 and IL-13 may influence susceptibility and the allergic response. [[K7 s. 2360]]</li>
<li><b>Timing.</b> Because symptoms may begin more than an hour after first contact, a drug or blood product may be wrongly blamed. [[K7 s. 2360]] Acute treatment is the same as for other anaphylactic reactions. [[K7 s. 2360]]</li>
<li><b>Preparation.</b> In a sensitised patient, avoid latex completely. [[K7 s. 2360]] Although it has been suggested that preoperative H1 and H2 antagonists and steroids may offer partial protection, their use is controversial. [[K7 s. 2360]] Although most devices do not contain latex, check the manufacturer's label and choose only a product known to be latex-free. [[K7 s. 2360]] Polyvinyl or neoprene gloves, silicone endotracheal tubes or laryngeal masks, and plastic face masks are examples. [[K7 s. 2360]]</li>
</ul>
<h3>How does allergy history affect the risk of a reaction to antibiotics?</h3>
<ul>
<li><b>β-lactams.</b> A significant proportion of true drug allergies in surgical patients are due to antibiotics such as penicillin and cephalosporin. [[K7 s. 2360]] While an allergic reaction is reported in 1–4% of β-lactam administrations, the book states that 0.004–0.015% of these reactions result in anaphylaxis. [[K7 s. 2360–2361]] Penicillin allergy is reported in up to 2% of the general population, and 0.01% of penicillin administrations result in anaphylaxis. [[K7 s. 2361]]</li>
<li><b>Cross-sensitivity.</b> Cross-sensitivity to cephalosporins in penicillin allergy has been estimated at 2–7%, and up to 50% has been reported in those with a history of penicillin anaphylaxis. [[K7 s. 2361]] These rates probably overstate IgE-mediated cross-reaction with some cephalosporins, such as cefazolin, that are structurally different from penicillin. [[K7 s. 2361]] Vancomycin, chosen as an alternative, may carry a greater risk than a cephalosporin in some patients. [[K7 s. 2361]]</li>
<li><b>Sulphonamides.</b> Sulphonamide allergy is relatively common in surgical patients. [[K7 s. 2361]] The book lists furosemide, hydrochlorothiazide and captopril together with the sulphonamide antibiotics and reports that cross-reaction among these agents is rare. [[K7 s. 2361]]</li>
<li><b>Vancomycin.</b> Vancomycin, commonly used in surgical prophylaxis, can cause intense itching, flushing and erythema of the head and upper trunk, as well as arterial hypotension. [[K7 s. 2361]] The book calls this infusion reaction "red man" or "red neck" syndrome. [[K7 s. 2361]] In isolated hypotension, histamine release appears to be the main mechanism, and prior administration of H1 and H2 antagonists may prevent hypotension even with rapid infusion. [[K7 s. 2361]] A true anaphylactic or anaphylactoid reaction to vancomycin can also develop. [[K7 s. 2361]]</li>
<li><b>Protamine.</b> It most commonly causes hypotension due to vasodilatation. [[K7 s. 2361]] In the rarer anaphylactoid picture, pulmonary hypertension and systemic hypotension occur together. [[K7 s. 2361]]</li>
</ul>
<aside class="note plain"><b>Atlas note.</b> The book lists captopril together with the sulphonamides. [[K7 s. 2361]] Captopril is an ACE inhibitor that carries a sulphydryl group and does not belong to the sulphonamide class.</aside>
<h3>Two separate pictures associated with blood products and heparin</h3>
<p>Hypersensitivity triggered by antibodies in donor plasma can cause infiltration and hypoxaemia in transfusion-related acute lung injury. [[K7 s. 2361]] IgG directed against the heparin–platelet factor 4 (PF4) complex, on the other hand, leads to platelet activation, thrombosis and heparin-induced thrombocytopenia. [[K7 s. 2361]]</p>
</section>
<section class="wrap blk ders-sec" id="kl27c-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="kl27c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl27c-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card"><h3>Case opening · Slowing pulse after a spinal block</h3>
<p>In K7's case series, after a spinal anaesthetic with an appropriate dose, the block reached T4 and heart rate and arterial pressure fell together. [[K7 s. 2350]] With cyanosis added, how would you describe the likely mechanism and your intervention?</p></div>
<details><summary>Answer outline</summary><ol>
<li>Link the extent of the block with reduced sympathetic support and unopposed vagal tone. [[K7 s. 2350]] In the first series, hypercarbia due to sedatives was also considered a possible contributor. [[K7 s. 2350]]</li>
<li>Treat bradycardia with early atropine and hypotension with graded doses of ephedrine, adrenaline (epinephrine) or other vasoactive drugs. [[K7 s. 2350]]</li>
<li>When arrest develops, start ventilatory support and CPR without delay. [[K7 s. 2350]] K7's account of this series also includes adrenaline and atropine at full resuscitation doses. [[K7 s. 2350]]</li>
</ol></details>
<p><b>Draw/Explain.</b> Draw the pathway from an extensive sympathetic block to profound bradycardia and arrest, and mark the points at which you can intervene while heart rate and pressure are falling. [[K7 s. 2350]]</p>
<h3>Additional questions</h3>
<details><summary>If low-frequency hearing loss persists, which mechanism and treatment come to mind?</summary><p>A CSF leak from the dural puncture is considered, and an epidural blood patch may give relief. [[K7 s. 2351]]</p></details>
<details><summary>If bronchospasm and urticaria accompany hypotension, which diagnosis would you consider?</summary><p>These three findings help in recognising anaphylaxis under general anaesthesia. [[K7 s. 2357]] Tryptase supports the diagnosis, and treatment is started without delay. [[K7 s. 2358]]</p></details>
<details><summary>How is visual loss without pressure on the eyes explained after prone spine surgery?</summary><p>Ischaemic optic neuropathy can develop even without pressure; anaemia, hypotension and impaired venous outflow are possible contributors. [[K7 s. 2349]]</p></details></section>
<section class="wrap blk ders-sec" id="kl27c-ozet"><h2>Summary</h2><ul>
<li>Evaluate a history of recall together with the anaesthetic technique the patient received, and listen to their experience in detail. [[K7 s. 2347–2348]]</li>
<li>Protect the eyelids after loss of consciousness and before intubation. [[K7 s. 2348]] New visual loss requires urgent assessment. [[K7 s. 2350]]</li>
<li>Early intervention for a falling pulse and pressure during a spinal block may prevent progression to profound bradycardia and arrest. [[K7 s. 2350]]</li>
<li>In angioedema, assess the airway; in anaphylaxis, stop the trigger and do not delay oxygen, adrenaline and circulatory support. [[K7 s. 2356–2358]]</li>
</ul></section>
<div data-viz="tamam" data-modul="klinik" data-bolum="27c"></div>
<nav class="wrap kl27c-gecis" aria-label="Lesson navigation"><a href="#/dersler/klinik/27b">← Mortality, cannulation, equipment, airway and positioning/nerve injuries</a>
<a href="#/dersler/klinik/27d">Next: Quality management, occupational hazards and an intraoperative tachycardia case →</a></nav>
`,
};
