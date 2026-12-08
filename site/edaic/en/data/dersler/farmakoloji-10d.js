VERI.sorular = VERI.sorular || {};
VERI.sorular['far10d-1'] = {
  no: 1, kok: 'Evaluate the effects and kinetics of NSAIDs.', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 161–163]]',
  onermeler: [
    { t: 'Most inactive metabolites of diclofenac are excreted in the bile.', d: false, n: 'Urine accounts for 60% and bile for 40%. [[K3 s. 161]]' },
    { t: 'Ketorolac has a strong analgesic effect.', d: true, n: 'It has strong analgesic and antipyretic effects but limited anti-inflammatory activity. [[K3 s. 161]]' },
    { t: 'The active enantiomer of ibuprofen is the R form.', d: false, n: 'The active form is S-dexibuprofen. [[K3 s. 162]]' },
    { t: 'The long elimination half-life of tenoxicam allows once-daily dosing.', d: true, n: 'The elimination half-life is 72 hours. [[K3 s. 162]]' },
    { t: 'Meloxicam is rapidly absorbed from the gut.', d: false, n: 'Absorption is slow and almost complete. [[K3 s. 163]]' },
  ],
};
VERI.sorular['far10d-2'] = {
  no: 2, kok: 'Compare the specific COX-2 inhibitors.', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 163–166]]',
  onermeler: [
    { t: 'The COX-1:COX-2 inhibition ratio of celecoxib is 1:30.', d: true, n: 'The book gives a ratio of 1:30 for celecoxib. [[K3 s. 163]]' },
    { t: 'Parecoxib itself is pharmacologically active.', d: false, n: 'The effect arises when the prodrug is converted to valdecoxib. [[K3 s. 164–165]]' },
    { t: 'The elimination half-life of valdecoxib is 8 hours.', d: true, n: 'The reported half-lives are 8 hours for valdecoxib and 20 minutes for parecoxib. [[K3 s. 166]]' },
    { t: 'The main isoenzyme in the metabolism of etoricoxib is CYP3A4.', d: true, n: 'CYP3A4 makes the largest contribution to hepatic oxidation. [[K3 s. 166]]' },
    { t: 'The half-life of etoricoxib is prolonged in isolated renal failure.', d: false, n: 'The half-life is unchanged in isolated renal failure and prolonged in hepatic failure. [[K3 s. 166]]' },
  ],
};
VERI.sorular['far10d-3'] = {
  no: 3, kok: 'Evaluate the mechanisms and monitoring of antirheumatic drugs.', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 167–168]]',
  onermeler: [
    { t: 'In rheumatoid arthritis, the active component of sulfasalazine is 5-ASA.', d: false, n: 'In rheumatoid arthritis sulfapyridine is active; in inflammatory bowel disease 5-ASA is active. [[K3 s. 168]]' },
    { t: 'When used in rheumatology, methotrexate is given once a week.', d: true, n: 'Oral or parenteral methotrexate is given weekly. [[K3 s. 167]]' },
    { t: 'Retinal screening is recommended in long-term users of hydroxychloroquine.', d: true, n: 'Retinal screening is part of monitoring long-term use. [[K3 s. 168]]' },
    { t: 'Biological DMARDs may cause reactivation of latent tuberculosis.', d: true, n: 'Latent infections may reactivate and susceptibility to new infections may increase. [[K3 s. 168]]' },
    { t: 'In patients taking tocilizumab, the rise in CRP during postoperative infection may be delayed.', d: true, n: 'When infection begins, the CRP response may not yet be evident. [[K3 s. 168]]' },
  ],
};

const A10D_NAV = [
  ['agri','Diclofenac and other NSAIDs'], ['oksikam','Oxicams'], ['cox','COX-2 selectivity'],
  ['pare','Parecoxib'], ['dmard','Conventional DMARDs'], ['ameliyat','Perioperative management'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
];
SAYFALAR['dersler/farmakoloji/10d'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 2 · Chapter 10 · Lesson 10d',
  baslik: 'Individual NSAIDs and COX-2 inhibitors',
  lede: 'Ketorolac provides strong analgesia, but its effect on inflammation is limited. [[K3 s. 161]] Antirheumatic drugs, in contrast, can reduce pain by modifying the course of the disease. [[K3 s. 167]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A10D_NAV.map(([id, ad]) => `<button type="button" data-scroll="a10d-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a10d-agri">
  <h2>Diclofenac, ketorolac, phenylbutazone and ibuprofen</h2>
  <p class="intro">These four drugs differ in analgesic potency, anti-inflammatory activity and toxicity. [[K3 s. 161–162]]</p>
  <ul class="ozet">
    <li><b>Diclofenac.</b> Used in postoperative pain and renal colic. [[K3 s. 161]]</li>
    <li><b>Ketorolac.</b> It provides strong analgesia but has limited anti-inflammatory activity. [[K3 s. 161]]</li>
    <li><b>Phenylbutazone.</b> A strong anti-inflammatory effect is accompanied by a serious haematological risk. [[K3 s. 162]]</li>
    <li><b>Ibuprofen.</b> Fewer side effects than many other NSAIDs, and a weaker anti-inflammatory effect. [[K3 s. 162]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Which enantiomer of ibuprofen is active?</h3></div><div data-viz="a10d_profil"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Fischer projection of the chiral centre. [[K3 s. 162]]</p></div>
  <h3>Diclofenac</h3>
  <ul class="ozet">
    <li><b>Use.</b> This phenylacetic acid derivative can be used alone for mild–moderate postoperative pain, and in severe pain to reduce opioid requirements. [[K3 s. 161]] It is particularly useful in renal colic. [[K3 s. 161]]</li>
    <li><b>Presentation and dose.</b> It is given orally, rectally or parenterally. [[K3 s. 161]] The maximum adult dose is 150 mg/day in divided doses. For pain after minor surgery in children (tonsillectomy or inguinal herniotomy), the dose is 1 mg/kg three times daily. [[K3 s. 161]]</li>
    <li><b>Organ effects.</b> In major surgery side effects limit its use, and renal function in particular may deteriorate. [[K3 s. 161]] Because the increase in coronary event risk with chronic use is similar to that of COX-2 inhibitors, the book does not recommend it as a first choice. [[K3 s. 161]] Gastric irritation is less than with indometacin and aspirin. [[K3 s. 161]]</li>
    <li><b>Injection.</b> Intramuscular injection of the irritant preparation can be very painful and is associated with muscle damage. [[K3 s. 161]] Intravenous injection causes local thrombosis. [[K3 s. 161]]</li>
    <li><b>Interactions.</b> Lithium and digoxin levels may rise. [[K3 s. 161]] Oral anticoagulants and oral hypoglycaemics are generally not affected, but isolated reports support close monitoring. [[K3 s. 161]]</li>
    <li><b>Kinetics.</b> It is well absorbed from the gut, 99% protein bound, with a small volume of distribution (0.15 L/kg). [[K3 s. 161]] Of the inactive metabolites formed by hepatic hydroxylation and conjugation, 60% are excreted in urine and 40% in bile. [[K3 s. 161]]</li>
  </ul>
  <div class="cols">
    <div class="card"><h3>Ketorolac</h3><p>An acetic acid derivative with strong analgesic and antipyretic effects but limited anti-inflammatory action. [[K3 s. 161]] It can be given orally or parenterally and its effect lasts up to 6 hours. [[K3 s. 161–162]] Its side effects are shared with the NSAID class. [[K3 s. 162]]</p></div>
    <div class="card"><h3>Phenylbutazone</h3><p>The risk of agranulocytosis and aplastic anaemia restricts its use to hospital-treated patients with ankylosing spondylitis. [[K3 s. 162]] It is highly protein bound and interacts with other highly protein-bound drugs. [[K3 s. 162]] Hepatic dysfunction, rash and sodium and water retention may develop. [[K3 s. 162]]</p></div>
  </div>
  <h3>Ibuprofen</h3><ul class="ozet">
    <li><b>Active form.</b> Like other propionates, it is a racemate with one chiral centre and two enantiomers. [[K3 s. 162]] An isomerase in the gut and liver converts most of the inactive R form to active S-dexibuprofen. [[K3 s. 162]]</li>
    <li><b>Use and presentation.</b> As the adverse effects of other NSAIDs have become more evident, the use of ibuprofen has increased. [[K3 s. 162]] The book lists tablets, oral suspension and topical preparations, and states that no parenteral or rectal form is available. [[K3 s. 162]]</li>
    <li><b>Dose.</b> Adults receive 400 mg three times daily, and if necessary 800 mg three times daily. [[K3 s. 162]] The paediatric dose is 10 mg/kg three times daily. [[K3 s. 162]]</li>
    <li><b>Effect and risk.</b> Low doses are not associated with the increase in prothrombotic events that changed the NSAID prescribing approach. [[K3 s. 162]] It has fewer side effects and a weaker anti-inflammatory effect than many NSAIDs, and below 1.2 g/day it may be inadequate in chronic inflammatory diseases. [[K3 s. 162]]</li>
    <li><b>Kinetics.</b> It is rapidly absorbed from the gut and highly protein bound. [[K3 s. 162]] P450 in the liver forms inactive hydroxy and carboxy metabolites; glucuronidation contributes little. [[K3 s. 162]] All metabolites are excreted by the kidney. [[K3 s. 162]]</li></ul>
  <div class="note plain"><b>Atlas note.</b> The book says there is no parenteral or rectal preparation of ibuprofen. Intravenous and rectal ibuprofen preparations do exist; availability varies by country.</div>
</section>
<section class="wrap blk ders-sec" id="a10d-oksikam">
  <h2>Tenoxicam and meloxicam</h2>
  <p class="intro">Tenoxicam has a rapid onset after intravenous administration and a long duration of action, both advantages in perioperative use, whereas the distinguishing feature of meloxicam is its preferential inhibition of COX-2. [[K3 s. 162–163]]</p>
  <div class="viz"><div class="viz-head"><h3>By which route are the inactive metabolites excreted?</h3></div><div data-viz="a10d_atilim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Branch thickness shows the proportion excreted by each route, as reported in the source. [[K3 s. 163]]</p></div>
  <div class="cols"><div class="card"><h3>Tenoxicam</h3><ul>
    <li>It shares many features with other NSAIDs. [[K3 s. 162]] It acts rapidly when given intravenously, and its 72-hour elimination half-life accounts for its long duration of action and allows once-daily dosing. [[K3 s. 162]] When side effects become evident, the long action can be a disadvantage. [[K3 s. 162]]</li>
    <li>It is well absorbed from the gut, has high oral bioavailability and is 99% bound to plasma proteins. [[K3 s. 163]] The dose is 20 mg/day. [[K3 s. 163]]</li></ul></div>
  <div class="card"><h3>Meloxicam</h3><ul>
    <li>The starting dose by tablet or suppository is 7.5 mg/day and may be doubled. [[K3 s. 163]] Its potency against COX-2 is reported to be 3–50 times higher; its selectivity is limited. [[K3 s. 163]]</li>
    <li>Its renal side effects appear similar to those of other NSAIDs, but at 7.5 mg/day the gastrointestinal profile is more favourable than that of diclofenac. [[K3 s. 163]]</li>
    <li>It is slowly and almost completely absorbed, with an oral bioavailability of 90%. [[K3 s. 163]] It is 99% bound to proteins, mainly albumin, and its elimination half-life is 20 hours. [[K3 s. 163]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a10d-cox">
  <h2>Specific COX-2 inhibitors</h2>
  <p class="intro">The hoped-for gastrointestinal benefit from COX-2 selectivity proved limited, and major vascular events became evident. [[K3 s. 163]]</p>
  <div class="viz"><div class="viz-head"><h3>COX-2 inhibition relative to COX-1</h3></div><div data-viz="a10d_oran"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">COX-1:COX-2 inhibition ratios. [[K3 s. 163–164]] [[K3 s. 166]]</p></div>
  <p>The discovery of COX-2 in 1988 raised the expectation of an NSAID without gastrointestinal side effects. [[K3 s. 163]] The first licensed agent, rofecoxib, was prescribed to 80 million patients in five years and generated 2.5 billion US dollars a year in revenue. [[K3 s. 163]] The drug was withdrawn in 2004, and the manufacturer paid hundreds of millions of dollars in compensation, settlements and penalties. [[K3 s. 163]]</p>
  <div class="note"><b>Vascular risk.</b> The Committee on Safety of Medicines, as cited in the book, regards ischaemic heart disease, cerebrovascular disease, mild heart failure and peripheral vascular disease as contraindications. [[K3 s. 163]] Hypertension, hyperlipidaemia, diabetes and smoking should be carefully assessed before treatment. [[K3 s. 163]]</div>
  <h3>Celecoxib</h3><ul class="ozet">
    <li><b>Use.</b> The book lists a 100 mg tablet. [[K3 s. 163]] For chronic pain due to osteoarthritis or rheumatoid arthritis, doses of up to 200 mg twice daily are used. It has also been found effective after surgery. [[K3 s. 163]]</li>
    <li><b>CLASS.</b> Ulcer complications were as frequent as with non-specific NSAIDs, but concurrent aspirin may have affected the result. [[K3 s. 164]] Rates of stroke and myocardial infarction did not increase, whereas meta-analyses examining the class showed an increase in coronary events. [[K3 s. 164]] The book advises avoiding celecoxib in those with ischaemic heart or cerebrovascular disease and in those at risk. [[K3 s. 164]]</li>
    <li><b>Kinetics.</b> Peak plasma level occurs at 2–3 hours and the elimination half-life is 8–12 hours. [[K3 s. 164]] Protein binding is 97% and the volume of distribution is 5.7 L/kg. [[K3 s. 164]] Hepatic CYP2C9 forms inactive metabolites, and a small amount of unchanged drug is found in urine. [[K3 s. 164]]</li>
    <li><b>Interactions and allergy.</b> The book gives two examples: omeprazole raises celecoxib levels by inhibiting CYP2C9, and carbamazepine lowers them by enzyme induction. [[K3 s. 164]] Because it contains a sulphonamide group, the book states it should not be used in sulphonamide allergy. [[K3 s. 164]]</li></ul>
  <h3>Etoricoxib</h3><ul class="ozet">
    <li><b>Profile.</b> It is a highly COX-2-selective methylsulfone and has provided effective analgesia compared with COX-1 inhibitors. [[K3 s. 166]] The book reports that it is licensed in the United Kingdom and not approved in the USA. [[K3 s. 166]]</li>
    <li><b>Kinetics.</b> It is well absorbed, with oral bioavailability &gt;95%, a volume of distribution of 1.5 L/kg and 90% protein binding. [[K3 s. 166]] The elimination half-life is 22 hours, prolonged in hepatic failure and unchanged in isolated renal failure. [[K3 s. 166]]</li>
    <li><b>Enzymes.</b> CYP3A4 predominates in hepatic P450 oxidation; with specific inhibition, the contribution of other isoenzymes may increase. [[K3 s. 166]] Etoricoxib weakly inhibits CYP2D6, CYP3A and CYP2C9. [[K3 s. 166]]</li>
    <li><b>Safety.</b> The degree of gastric irritation is similar to that seen with placebo and significantly less than with COX-1 inhibitors, but this advantage diminishes with treatment beyond 9–12 months. [[K3 s. 166]] Limited data suggest that the risk of major vascular events is similar to that of diclofenac. [[K3 s. 166]]</li></ul>
  <div class="note plain"><b>Atlas note.</b> Figure 10.6 of the book shows a sulphonamide group in etoricoxib. The correct structure contains a methylsulfone, as also stated in the text.</div>
</section>
<section class="wrap blk ders-sec" id="a10d-pare">
  <h2>From parecoxib to valdecoxib</h2>
  <p class="intro">Parenteral parecoxib is an inactive prodrug, and its effect depends on conversion to valdecoxib in the liver. [[K3 s. 164–165]]</p>
  <div class="viz"><div class="viz-head"><h3>Which group is cleaved off in the hydrolysis of parecoxib?</h3></div><div data-viz="a10d_hidroliz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic partial structure. Ar denotes the common aromatic backbone. [[K3 s. 164–166]]</p></div>
  <ul class="ozet">
    <li><b>Preparation and dose.</b> The parenteral COX-2 antagonist parecoxib is reconstituted with 0.9% saline. [[K3 s. 164]] The initial dose is 40 mg, followed by 20–40 mg every 6–12 hours, with an upper limit of 80 mg/day. [[K3 s. 164]]</li>
    <li><b>Organ function.</b> Because elimination is hepatic, renal dysfunction does not affect kinetics; use is not recommended in severe hepatic dysfunction. [[K3 s. 165]]</li>
    <li><b>Co-administered drugs.</b> Fluconazole inhibits CYP2C9, so the dose is reduced. [[K3 s. 165]] No dose adjustment is needed with ketoconazole or with midazolam, a CYP3A4 substrate. [[K3 s. 165]]</li>
    <li><b>Drugs affected by valdecoxib.</b> By inhibiting CYP2D6, valdecoxib may raise plasma levels of flecainide and metoprolol. By inhibiting CYP2C19, it may raise levels of omeprazole, phenytoin and diazepam. [[K3 s. 165–166]]</li>
    <li><b>Skin reactions.</b> Valdecoxib was withdrawn from the market in April 2005 because of serious dermatological side effects. [[K3 s. 164]] That no similar association has been found with parecoxib, which remains in use, may be due to its short-term use. [[K3 s. 164]]</li>
    <li><b>Hypersensitivity.</b> Exfoliative dermatitis, Stevens–Johnson syndrome, toxic epidermal necrolysis and angioedema have been reported with valdecoxib in sulphonamide-sensitive individuals. [[K3 s. 166]] The overall reported frequency is about eight per million, and valdecoxib is contraindicated in this patient group. [[K3 s. 166]]</li>
    <li><b>Structure.</b> The non-aromatic sulphonamide group of parecoxib resembles that in furosemide and tolbutamide. [[K3 s. 166]] The book states that furosemide and tolbutamide are not contraindicated in sulphonamide sensitivity. [[K3 s. 166]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a10d-dmard">
  <h2>Conventional antirheumatic drugs</h2>
  <p class="intro">Disease-modifying antirheumatic drugs (DMARDs) suppress immunity and reduce pain by altering the course of painful disease. [[K3 s. 167]]</p>
  <div class="viz"><div class="viz-head"><h3>Active component of sulfasalazine by disease</h3></div><div data-viz="a10d_bilesen"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic partial structures. Wavy ends indicate the parts of the components left outside the drawing. [[K3 s. 168]]</p></div>
  <p>DMARDs are used in rheumatoid arthritis, vasculitis and inflammatory bowel disease. [[K3 s. 167]] Methotrexate, leflunomide, hydroxychloroquine and sulfasalazine are long-established conventional agents; cyclophosphamide, ciclosporin and tacrolimus also belong to this group. [[K3 s. 167]]</p>
  <h3>Methotrexate</h3><ul class="ozet">
    <li><b>Administration.</b> Methotrexate is given weekly by either route, oral or parenteral. Prescribing errors have led to serious medication errors in the past. [[K3 s. 167]]</li>
    <li><b>Folate pathway.</b> Owing to its structural similarity to folate, it competes with dihydrofolate for binding to dihydrofolate reductase. [[K3 s. 167]] The active folate available for purine and pyrimidine metabolism and for amino acid and polyamine synthesis is reduced. [[K3 s. 167]]</li>
    <li><b>Adenosine.</b> Extracellular dephosphorylation of adenine nucleosides increases the extracellular level of adenosine, which is strongly anti-inflammatory. [[K3 s. 167]] Methotrexate also has widespread effects on T cells and mononuclear cells. [[K3 s. 167]]</li>
    <li><b>Pregnancy and organ toxicity.</b> Because of teratogenicity it should be avoided in pregnancy and when planning pregnancy. [[K3 s. 167]] Its direct embryotoxic effect has been used in the treatment of ectopic pregnancy. [[K3 s. 167]] It is contraindicated in renal disease, and pulmonary and hepatic toxicity may occur. [[K3 s. 167]]</li>
    <li><b>Monitoring.</b> Regular blood tests are needed because bone marrow suppression can occur suddenly. [[K3 s. 167]] Signs of infection, bruising, mouth ulcers and breathlessness should be reported, as they may indicate marrow suppression, infection or gastrointestinal mucosal problems. [[K3 s. 167–168]] Folate supplementation may relieve symptoms without reducing the effectiveness of the dose. [[K3 s. 168]]</li></ul>
  <div class="cols"><div class="card"><h3>Sulfasalazine</h3><p>Its mechanism of action is not fully elucidated. [[K3 s. 168]] Insomnia, taste disturbance and tinnitus are common. [[K3 s. 168]] Because of rare but serious agranulocytosis, blood counts are monitored regularly, and patients are asked to report unexplained bruising, bleeding and signs of infection. [[K3 s. 168]]</p></div>
  <div class="card"><h3>Hydroxychloroquine</h3><p>An antimalarial that is also useful in rheumatoid arthritis and systemic lupus. [[K3 s. 168]] Abdominal pain, diarrhoea and emotional lability are common, and retinal screening is recommended with long-term use. [[K3 s. 168]]</p>
  <p>Overdose is extremely toxic. [[K3 s. 168]] Sodium channel blockade causes neurological signs including coma and early cardiac signs (QTc prolongation, Torsades des Pointes, cardiac arrest). [[K3 s. 168]] The severity of toxicity is closely related to the dose taken and the degree of hypokalaemia at presentation. [[K3 s. 168]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="a10d-ameliyat">
  <h2>Biological agents and perioperative management</h2>
  <p class="intro">In a patient taking DMARDs, the decision to restart after surgery depends on wound healing and signs of infection. [[K3 s. 168]]</p>
  <div class="viz"><div class="viz-head"><h3>Can treatment be restarted in the second week?</h3></div><div data-viz="a10d_yara"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative decision tree, the book's approach. [[K3 s. 168]]</p></div>
  <ul class="ozet">
    <li><b>Targets.</b> The newer biological DMARDs target specific stages of the immune response. [[K3 s. 168]] They may interfere with the function, signalling or production of cytokines, suppress T-cell activation or deplete B cells. [[K3 s. 168]]</li>
    <li><b>Risks.</b> All may cause potentially life-threatening myelosuppression and its related symptoms, reactivation of latent infections (including tuberculosis) and susceptibility to new infections. [[K3 s. 168]] Wound healing may be impaired. [[K3 s. 168]]</li>
    <li><b>Before surgery.</b> The book's scheme gives the withholding periods of particular drugs in weeks, and multiplies these by 2.5 for high-risk abdominal surgery and revision arthroplasty. [[K3 s. 167]]</li>
    <li><b>Infection monitoring.</b> The book writes that tocilizumab suppresses the production of IL-6, which is important for CRP production, and spells out CRP as "C-reactive peptide". [[K3 s. 168]] The CRP rise in postoperative infection may be delayed. [[K3 s. 168]]</li></ul>
  <div class="note plain"><b>Atlas note.</b> The book says tocilizumab suppresses IL-6 production and calls CRP a peptide. Tocilizumab blocks signalling through soluble and membrane-bound IL-6 receptors, and CRP is C-reactive protein.</div>
</section>

<section class="wrap blk ders-sec" id="a10d-p1">
  <h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently.</p>
  <div class="viz"><div data-viz="mtf" data-q="far10d-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far10d-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far10d-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a10d-p2">
  <h2>Part II · SOE 2 · Pharmacology</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>Describe parenteral parecoxib from preparation to elimination. How do organ function and concurrent drugs affect your decision?</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>It is reconstituted with 0.9% saline, and the first dose is 40 mg. [[K3 s. 164]] This is followed by 20–40 mg every 6–12 hours, not exceeding a total of 80 mg/day. [[K3 s. 164]]</li>
    <li>The inactive prodrug has a plasma half-life of 20 minutes, and hepatic hydrolysis forms active valdecoxib. [[K3 s. 164–165]]</li>
    <li>The elimination half-life of valdecoxib is 8 hours. [[K3 s. 166]] One of the metabolites formed by CYP2C9, CYP3A4 and glucuronidation is a COX-2 antagonist. [[K3 s. 165]]</li>
    <li>Renal dysfunction does not affect kinetics; use is not recommended in severe hepatic dysfunction. [[K3 s. 165]]</li>
    <li>The dose is reduced with fluconazole; no dose change is needed with ketoconazole or midazolam. [[K3 s. 165]]</li>
    <li>Through CYP2D6 and CYP2C19 inhibition, valdecoxib may raise the levels of some co-administered drugs. [[K3 s. 165–166]]</li>
  </ol>
  <div class="note"><b>Draw.</b> Draw an arrow showing hepatic hydrolysis of parecoxib to valdecoxib. Label each drug with its half-life and identify which of the metabolites acts on COX-2. [[K3 s. 164–166]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Why was valdecoxib withdrawn from the market? [[K3 s. 164]] Which reactions have been reported in sulphonamide sensitivity? [[K3 s. 166]] What made the ulcer results of the CLASS study difficult to interpret? [[K3 s. 164]]</div>
</section>
<section class="wrap blk ders-sec" id="a10d-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Diclofenac is useful in renal colic, but in major surgery it may impair renal function. [[K3 s. 161]]</li>
    <li>In ibuprofen, most of the R form is converted to the active S form. [[K3 s. 162]]</li>
    <li>The 72-hour half-life of tenoxicam can become a disadvantage when side effects develop. [[K3 s. 162]]</li>
    <li>COX-2 selectivity requires assessment of vascular risk. [[K3 s. 163–164]]</li>
    <li>Parecoxib is converted by hepatic hydrolysis to active valdecoxib. [[K3 s. 165]]</li>
    <li>To restart a DMARD, wound healing and signs of infection are assessed together. [[K3 s. 168]]</li></ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="10d"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/10c">← 10c · NSAIDs: mechanism of action, non-specific COX inhibitors and paracetamol</a><a href="#/dersler/farmakoloji/11a">Next: 11a · Physiology, action and toxicity of local anaesthetics →</a></nav>
</section>`,
};
