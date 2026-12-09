VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const kagit = 'Paper B · Clinical anaesthesia';
  const ref = (n) => '[[L04 s. ' + n + ']]';
  function oner(kod, drc, sayfa, metin) {
    return `<li><strong>${kod}</strong> <span class="lt06-derece">${drc}</span> ${metin} ${ref(sayfa)}</li>`;
  }
  function sekil(ad, baslik, cap) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="lt06_${ad}"></div><p class="viz-cap"></p><p class="viz-foot">${cap}</p></div>`;
  }
  const nav = [
    ['anemi','Anaemia and the 2017 principles'], ['antitrombotik','Antithrombotics'], ['komorbid','Comorbidity and inherited disorders'],
    ['kalp-ort','Cardiac and orthopaedic surgery'], ['visseral-gis','Visceral surgery, GI bleeding and gynaecology'], ['obst-masif','Obstetrics and massive bleeding'],
    ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
  ];

  SAYFALAR['dersler/literatur/06'] = {
    grup: 'dersler',
    eyebrow: 'Current literature · ESAIC · 2023',
    baslik: 'ESAIC 2023: management of severe perioperative bleeding',
    lede: 'From preoperative anaemia and antithrombotics to goal-directed coagulation therapy: 16 groups of systematic recommendations and 4 retained principles. [[L04 s. 1, 5–10]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad]) => `<button type="button" data-scroll="lt06-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="lt06-anemi"><h2>Preoperative anaemia and the reaffirmed 2017 principles</h2>
<aside class="note"><b>Guideline details.</b> The 2022 second update, prepared by Kietaibl, Ahmed, Afshari and colleagues on behalf of the European Society of Anaesthesiology and Intensive Care (ESAIC), was published in 2023 in the <i>European Journal of Anaesthesiology</i> (40, 226–304). [[L04 s. 1]] It covers adults and children undergoing elective or (semi-)urgent surgery, excluding trauma patients, and pregnant women at risk of peripartum bleeding; by the 2017 definition, severe bleeding is a loss of more than 20% of the peri-interventional blood volume. [[L04 s. 2]] In the GRADE system, 1 denotes a strong and 2 a weak recommendation; A denotes high, B moderate and C low-quality evidence (letters without a grade are clinical statements). [[L04 s. 4]] From 137,999 records screened and 5,131 studies, 16 new/updated recommendation groups (R1–R16) and 4 groups of principles retained from 2017 (G1–G4) were derived; of 253 guideline statements, Delphi voting reached strong consensus (&gt;90%) in 97% and consensus (75–90%) in 3%. [[L04 s. 1, 4, 11]]</aside>

<ul>
<li>In elective major non-cancer surgery, the operation is postponed until the anaemia is corrected (1A). [[L04 s. 5]]</li>
<li>The retained principles include a structured bleeding history, intervention based on viscoelastic tests, and maintenance of normothermia. [[L04 s. 10]]</li>
</ul>
${sekil('anemi', 'How much time is allowed for treating anaemia?', 'The ends of the lines show the shortest and longest recommended time (2C). [[L04 s. 5]]')}

<h3>R1 · Patients with preoperative anaemia</h3>
<ul class="lt06-liste">
${oner('R1.1', 'A', 5, 'In adults and children, preoperative anaemia is a strong predictor of perioperative blood transfusion and is associated with adverse events.')}
${oner('R1.2', '1B', 5, 'Patients at risk of bleeding should be assessed for anaemia early enough before surgery to allow time for treatment if needed.')}
${oner('R1.3', '2C', 5, 'Allow 1–2 weeks after parenteral stimulation of erythropoiesis in uncomplicated anaemia, and 3–8 weeks for oral treatment of iron-deficiency anaemia (IDA) or for anaemia with complex causes.')}
${oner('R1.4', '1A', 5, 'In non-cancer patients with preoperative anaemia scheduled for elective major surgery, postponing surgery until the anaemia is corrected is recommended.')}
${oner('R1.5', '1C', 5, 'If preoperative anaemia is present, identifying its cause (iron deficiency, renal failure or inflammation) is recommended.')}
${oner('R1.6', '1C', 5, 'Defining an in-hospital algorithm for the comprehensive differential diagnosis of preoperative anaemia is recommended.')}
${oner('R1.7', '1A', 5, 'Treating iron-deficiency anaemia with weight-based iron supplementation, taking contraindications into account, is recommended.')}
${oner('R1.8', '1C', 5, 'Intravenous iron is recommended in preference to oral iron.')}
${oner('R1.9', '2A', 5, 'Erythropoiesis-stimulating agents (ESAs) are recommended if preoperative anaemia is present and other causes (autoimmune, bone marrow dysfunction, nutritional deficiencies) have been excluded and treated.')}
${oner('R1.10', '1C', 5, 'The guideline advises against preoperative red blood cell (RBC) transfusion to mask mild to moderate preoperative anaemia.')}
${oner('R1.11', '2C', 5, 'RBC transfusion may be considered in preoperative anaemia that cannot be corrected with comprehensive haematological treatment.')}
${oner('R1.12', 'C', 5, 'Using non-invasive haemoglobin monitoring early, when surgery is first indicated or at the pre-anaesthetic clinic, may speed up the detection and treatment of preoperative anaemia.')}
${oner('R1.13', '2C', 5, 'If autologous blood donation is performed, concurrent iron and/or ESA therapy is recommended to prevent preoperative anaemia and an increase in total transfusion.')}
</ul>

<h3>G1–G4 · Principles reaffirmed from the 2017 guideline</h3>
<ul class="lt06-liste">
${oner('G1.1', 'G1', 10, 'A structured patient interview or standard questionnaire covering the clinical and family bleeding history and detailed drug information should be used before surgery or an intervention.')}
${oner('G1.2', 'G1', 10, 'In elective surgery, standard questionnaires on bleeding and medication history are preferred to conventional screening tests such as routine aPTT, INR and platelet count.')}
${oner('G1.3', 'G1', 10, 'Algorithms with predefined intervention thresholds and targets based on viscoelastic haemostatic assays (VHA) are recommended to guide individualised haemostatic treatment during perioperative bleeding.')}
${oner('G1.4', 'G1', 10, 'If VHA is not available, intervention algorithms with predefined thresholds based on conventional coagulation tests should be used.')}
${oner('G1.5', 'G1', 10, 'Preoperative platelet function testing is recommended only together with a positive bleeding history and to detect reduced platelet function due to medical conditions or antiplatelet drugs.')}
${oner('G1.6', 'G1', 10, 'Bleeding time is affected by many variables and is not useful for classifying bleeding risk.')}
${oner('G2.1', 'G2', 10, 'Perioperative normothermia should be maintained because it reduces blood loss and transfusion requirements.')}
${oner('G2.2', 'G2', 10, 'In the treatment of acidotic coagulopathy, pH correction should be pursued even though it alone does not immediately correct the coagulopathy; recombinant factor VIIa (rFVIIa) should be considered only together with pH correction.')}
${oner('G2.3', 'G2', 10, 'In massive transfusion, calcium should be given if low in order to maintain normocalcaemia (&gt;0.9 mmol/L); plasma factor deficiencies should be treated early and in a targeted way.')}
${oner('G2.4', 'G2', 10, 'The guideline advises against antithrombin supplementation in patients who bleed during elective surgery.')}
${oner('G3.1', 'G3', 10, 'National haemovigilance quality systems, a restrictive transfusion strategy (allogeneic transfusion increases nosocomial infection), a first-in–first-out RBC policy, leucodepletion, and patient-identification/reaction SOPs should be implemented.')}
${oner('G3.2', 'G3', 10, 'Pathogen inactivation of fresh frozen plasma (FFP) and platelets, a male-donor-only policy for plasma-containing products to prevent TRALI, and irradiation of all RBCs/platelets/leucocytes for at-risk recipients, including those receiving donations from 1st- or 2nd-degree relatives, are recommended.')}
${oner('G3.3', 'G3', 10, 'Plasma transfusion alone is not sufficient to correct hypofibrinogenaemia; the guideline advises against indiscriminate plasma transfusion, including use to correct a mildly to moderately raised INR before a procedure or for volume replacement.')}
${oner('G4.1', 'G4', 10, 'Structured staff education and training are recommended.')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-antitrombotik"><h2>R2 · Antiplatelets, heparin/VKA and direct oral anticoagulants</h2>
<ul>
<li>The decision to stop antiplatelet therapy depends on the drug, the bleeding risk and the stent history. [[L04 s. 5]]</li>
<li>When VKA-associated coagulopathy contributes to bleeding, four-factor PCC with IV vitamin K is recommended (1B). [[L04 s. 6]]</li>
</ul>
${sekil('antitrombotik', 'How many days are left between the last dose of dabigatran and the intervention?', 'The tree covers patients scheduled for an intervention with a moderate or high bleeding risk and a creatinine clearance of at least 30 mL/min (1C). [[L04 s. 6]]')}

<h3>Antiplatelet agents</h3>
<ul class="lt06-liste">
${oner('R2.1', '1C', 5, 'Aspirin given for secondary prevention is recommended to be continued perioperatively in most surgical situations, especially cardiac surgery.')}
${oner('R2.2', '1B', 5, 'When prescribed for primary prevention, preoperative discontinuation of aspirin is recommended.')}
${oner('R2.3', '1C', 5, 'When stopping aspirin before surgery is considered, 3 days should be left between the last dose and the intervention; for high-bleeding-risk interventions, a longer (5-day) interruption may be considered.')}
${oner('R2.4', '1B', 5, 'In patients with vascular risk factors who were not previously taking antiplatelet drugs, starting aspirin preoperatively is recommended against (except for carotid endarterectomy).')}
${oner('R2.5', '1B', 5, 'In patients on chronic aspirin for secondary prevention (except those with coronary stents), aspirin may be stopped for very high-bleeding-risk procedures, whereas for low and moderate bleeding-risk procedures it should be continued.')}
${oner('R2.6', '2C', 5, 'To reduce postoperative bleeding complications, the timing/dose of the first postprocedural anticoagulant and the timing of restarting aspirin should be discussed carefully.')}
${oner('R2.7', '2C', 5, 'In intraoperative or postoperative bleeding thought to be associated with aspirin (e.g. neurosurgery), platelet transfusion at a dose of 0.7 × 10¹¹ / 10 kg body weight may be considered in adults.')}
${oner('R2.8', '1A', 5, 'Unless the risk of life-threatening surgical bleeding is unacceptably high, continuing aspirin for at least 4 weeks after a bare-metal stent and 3–12 months after a drug-eluting stent is recommended.')}
${oner('R2.9', '2A', 5, 'Continuing P2Y12 inhibitor therapy should be considered for at least 4 weeks after a bare-metal stent and 3–6 months after a drug-eluting stent (except where the bleeding risk is unacceptable).')}
${oner('R2.10', '2B', 5, 'Unless the risk of an ischaemic event is high, and if clinically feasible, postponing surgery for at least 5 days after stopping ticagrelor and clopidogrel, and 7 days for prasugrel, should be considered.')}
${oner('R2.11', '1C', 5, 'To prevent platelet activation and ischaemic events, restarting antiplatelet therapy as soon as possible after surgery is recommended.')}
${oner('R2.12', '2C', 5, 'P2Y12 inhibitors that have to be stopped perioperatively should, because of the increased thrombotic risk, be restarted early with the same agent, if possible within 24–72 hours (there is no recommendation on a loading dose).')}
${oner('R2.13', '1C', 5, 'The guideline advises against perioperative NSAIDs in patients on dual antiplatelet therapy. A coxib may be used.')}
${oner('R2.14', '1C', 5, 'In urgent and semi-urgent surgery, the decision on antiplatelet use should be made by the multidisciplinary team at a meeting.')}
${oner('R2.15', '1A', 5, 'Non-cardiac elective surgery should be postponed until the full course of dual antiplatelet therapy has been completed.')}
${oner('R2.16', '2C', 5, 'It is recommended that urgent or semi-urgent surgery be performed, if possible, while the patient continues aspirin with clopidogrel or prasugrel, or at least aspirin alone.')}
${oner('R2.17', '2C', 5, 'In perioperative bleeding due to clopidogrel or prasugrel, a platelet transfusion at a higher dose than that given to neutralise aspirin may be considered.')}
${oner('R2.18', 'C', 5, 'If ticagrelor has been taken within the last 12 hours, platelet transfusion may be ineffective for bleeding due to it.')}
${oner('R2.19', '2C', 5, 'In patients at high thrombotic risk on dual antiplatelet therapy, if stopping the P2Y12 inhibitor is judged unacceptable by the team, bridging with the ultra-short-acting cangrelor or short-acting GPIIbIIIa inhibitors may be considered.')}
</ul>

<h3>Heparin, fondaparinux, VKA and DOACs</h3>
<ul class="lt06-liste">
${oner('R2.20', '1A', 5, 'In severe bleeding due to intravenous UFH, 1 mg IV protamine per 100 IU of UFH given in the previous 2–3 hours is recommended.')}
${oner('R2.21', '2C', 5, 'In subcutaneous UFH bleeding unresponsive to a single IV protamine dose, continuous IV protamine guided by anti-Xa activity (or aPTT if unavailable); in subcutaneous LMWH bleeding, 1 mg IV protamine per 100 anti-FXa units (anti-Xa measurement if unresponsive); and in subcutaneous fondaparinux bleeding, off-label rFVIIa may be considered.')}
${oner('R2.22', '1C', 5, 'VKAs should not be stopped for low-bleeding-risk procedures (skin, dental/oral, GI endoscopy with biopsy but without polypectomy, and most eye surgery such as anterior chamber/cataract).')}
${oner('R2.23', '1C', 5, 'In patients at low, moderate and high thrombotic risk, for procedures requiring an INR &lt;1.5, 3–5 days should be left between the last VKA dose and the intervention; if the INR is &gt;1.5 on the day before surgery, 5 mg oral vitamin K is recommended.')}
${oner('R2.24', '2C', 6, 'In patients at low, moderate and high thrombotic risk, bridging of VKAs with LMWH or UFH is recommended against; very specific high-risk cases are assessed individually.')}
${oner('R2.25', '1C', 6, 'In patients on a preoperative VKA, the VKA should be restarted within 24 hours after the procedure and prophylactic-dose LMWH given until the target INR is seen on two consecutive measurements; in selected cases unable to take oral medication, postoperative bridging with therapeutic LMWH may be started at 48–72 hours once haemostasis is secured.')}
${oner('R2.26', '1B', 6, 'In a VKA patient taken for an urgent procedure with a moderate–high bleeding risk, the INR should be measured on admission and four-factor PCC (starting at 25 IU FIX/kg at an INR of 4) rather than plasma should be given to reverse the VKA effect.')}
${oner('R2.27', '1B', 6, 'When VKA-associated coagulopathy contributes to bleeding, four-factor PCC at 25–50 IU FIX/kg plus 5–10 mg IV vitamin K is recommended; if PCC is unavailable, 15–20 mL/kg plasma + 5–10 mg IV vitamin K is given (1C).')}
${oner('R2.28', '1B', 6, 'Creatinine clearance should be assessed in DOAC users scheduled for surgery.')}
${oner('R2.29', '2C', 6, 'In low-bleeding-risk procedures (skin, dental, endoscopy without polypectomy, most ophthalmic surgery), DOACs may be given up to the day before surgery.')}
${oner('R2.30', '1C', 6, 'In moderate and high-bleeding-risk procedures, rivaroxaban, apixaban and edoxaban are stopped for 3 days after the last dose when the Cockcroft–Gault creatinine clearance is &gt;30 mL/min; dabigatran is stopped for 3 days when it is &gt;50 mL/min and 5 days when it is 30–50 mL/min, and bridging is recommended for none of them.')}
${oner('R2.31', '2C', 6, 'For severe bleeding in a patient taking dabigatran, consider its specific antidote, idarucizumab. For bleeding associated with a factor Xa inhibitor, PCC (25 IU/kg) may be considered before andexanet alfa.')}
${oner('R2.32', '2C', 6, 'After low-risk procedures, restart DOACs ~6 hours after the procedure without LMWH once haemostasis is secure. After moderate- or high-risk procedures, give prophylactic LMWH or a DOAC postoperatively if indicated. Resume the full therapeutic DOAC dose ≤72 hours after the procedure once surgical haemostasis is secure.')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-komorbid"><h2>R3–R6 · Haemostatic comorbidities, drugs, inherited disorders and critically ill patients</h2>
<ul>
<li>In cirrhosis, mild or moderate prolongation of PT/INR does not reliably predict bleeding during an intervention. [[L04 s. 6]]</li>
<li>In COVID-19 coagulopathy, avoiding major elective surgery is recommended (1C). [[L04 s. 6]]</li>
</ul>
${sekil('komorbid', 'Haemophilia A and B in major bleeding or surgery', 'In an inherited bleeding disorder, treatment is planned together with a haematologist, preferably in an experienced centre (1B). [[L04 s. 6]]')}

<h3>R3–R4 · Uraemia, liver disease and chronic medication</h3>
<ul class="lt06-liste">
${oner('R3.1', '2C', 6, 'In uraemic patients, POC platelet function tests and bleeding time are not useful for predicting bleeding risk before an invasive procedure; desmopressin may be considered to reduce bleeding in high-risk uraemic patients and conjugated oestrogens in platelet dysfunction.')}
${oner('R3.2', 'C', 6, 'In stable chronic liver disease, haemostasis may be balanced even though standard tests are abnormal; mild–moderate PT/INR prolongation and moderate thrombocytopenia before a procedure do not predict bleeding.')}
${oner('R3.3', '2C', 6, 'In advanced liver disease, the fibrinogen level should be assessed before an invasive procedure.')}
${oner('R3.4', '1C', 6, 'In cirrhotic patients undergoing an invasive procedure, VHA guidance is recommended to reduce allogeneic blood product transfusion.')}
${oner('R3.5', '2B', 6, 'In cirrhotic patients with severe thrombocytopenia scheduled for a high-bleeding-risk intervention, thrombopoietin receptor agonists (avatrombopag or lusutrombopag) may be considered.')}
${oner('R3.6', '1C', 6, 'People with chronic liver disease are not auto-anticoagulated; an individualised thromboprophylaxis strategy is recommended.')}
${oner('R3.7', '1C', 6, 'In acute liver failure, a high INR does not predict bleeding risk (C); a moderately raised INR should not be corrected before invasive procedures, except for the placement of an intracranial pressure monitor.')}
${oner('R4.1', '2B/2C', 6, 'The perioperative management of selective serotonin reuptake inhibitors (SSRIs · 2B) and of antiepileptics that can increase bleeding, such as valproic acid (2C), should be individualised.')}
${oner('R4.2', '1B', 6, 'Stopping Ginkgo biloba extracts before surgery is not recommended.')}
</ul>

<h3>R5 · Inherited bleeding disorders</h3>
<ul class="lt06-liste">
${oner('R5.1', '2B/1B', 6, 'In suspected or confirmed inherited bleeding disorders, bleeding assessment tools are recommended for risk identification (2B); patients should preferably be managed in coagulopathy centres of expertise in collaboration with a haematologist (1B).')}
${oner('R5.2', '2C', 6, 'Individualised preoperative haemostatic correction according to the type of disorder, the surgery and the bleeding phenotype is recommended.')}
${oner('R5.3', '1C', 6, 'In major bleeding/surgery in von Willebrand disease (vWD) or haemophilia A or B, replacement with plasma-derived or recombinant factor concentrates is recommended; in haemophilia with inhibitors, rFVIIa or activated PCCs are considered (2C).')}
${oner('R5.4', '1C', 6, 'Routine perioperative platelet transfusion is recommended against in inherited platelet disorders.')}
${oner('R5.5', '2C/2B', 6, 'In minor bleeding/surgery in vWD or mild haemophilia A, desmopressin after a test dose is first-line if there are no contraindications (2C); an additional antifibrinolytic is recommended in haemophilia/vWD (2B), and antifibrinolytic monotherapy for minor mucosal/dental procedures and platelet defects (2C).')}
${oner('R5.6', '2C', 6, 'rFVIIa is recommended for patients with Glanzmann thrombasthenia undergoing surgery and in perioperative bleeding due to inherited factor VII deficiency.')}
</ul>

<h3>R6 · Critical illness, COVID-19 coagulopathy and the recovery period</h3>
<ul class="lt06-liste">
${oner('R6.1', '1C', 6, 'Major elective surgery is recommended against in patients with COVID-19 coagulopathy.')}
${oner('R6.2', '2C', '6–7', 'In a patient with COVID-19 coagulopathy undergoing (semi-)urgent surgery, prophylactic tranexamic acid (TXA) should be avoided; in acquired coagulopathic bleeding, targeted procoagulant therapy guided by VHA should be given, avoiding overcorrection.')}
${oner('R6.3', '2C', 7, 'Perioperative monitoring of LMWH used as standard anticoagulation in patients receiving intensive care for COVID-19 is recommended; in clinical bleeding, reversal with protamine may be considered if the anti-Xa activity is &gt;0.3 IU/mL.')}
${oner('R6.4', '2C/1C', 7, 'In COVID-19 too, a restrictive RBC strategy is followed (2C); in those who have recovered and are now symptom-free, the general principles apply (2C); postoperative thromboprophylaxis is given as early as possible (1C).')}
${oner('R6.5', '1C/2C', '7, 11', 'In critical illness, a restrictive RBC, plasma and platelet strategy is recommended (1C); in ongoing bleeding, a targeted algorithm using laboratory tests + VHA is applied (2C); in unresponsive bleeding or impaired wound healing, FXIII is monitored and any deficiency corrected (2C; the 60% threshold was removed in the Delphi), TXA is given restrictively in fibrinolytic shutdown (2C), and thromboprophylaxis is started immediately once the risk of thromboembolism predominates (1C).')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-kalp-ort"><h2>R7–R8 · Cardiovascular and orthopaedic surgery</h2>
<ul>
<li>In major cardiac surgery, recovery of the patient’s own red cells (cell salvage) is recommended (1B). [[L04 s. 7]]</li>
<li>In major orthopaedic surgery with a significant bleeding risk, prophylactic tranexamic acid is recommended (1A). [[L04 s. 7]]</li>
</ul>
${sekil('kalp_ort', 'Nail and fracture line in a trochanteric fracture', 'The frontal section shows the relationship of the proximal intramedullary nail to the fracture line. [[L04 s. 7]]')}

<h3>R7 · Cardiovascular surgery</h3>
<ul class="lt06-liste">
${oner('R7.1', 'B', 7, 'Stopping aspirin before surgery may increase the risk of coronary thrombosis, whereas continuing it increases the risk of bleeding; similarly, stopping a P2Y12 inhibitor increases the risk of thrombosis, whereas continuing clopidogrel increases bleeding.')}
${oner('R7.2', '2B/B', 7, 'For patients on DAPT who need non-urgent cardiac surgery, consider delaying surgery for ≥5 days after stopping ticagrelor or clopidogrel and for 7 days after stopping prasugrel (2B). In patients who have recently taken a P2Y12 inhibitor, platelet function testing may help guide surgical timing (B).')}
${oner('R7.3', '1A/2B', 7, 'Bridging oral antiplatelets with LMWH is not recommended (1A); in high ischaemic risk, P2Y12 bridging with a GPIIbIIIa inhibitor or cangrelor may be considered (2B). Starting aspirin/P2Y12 inhibitors in the early postoperative period can be done without increasing the bleeding risk (2C).')}
${oner('R7.4', '1B/2C', 7, 'Before cardiopulmonary bypass (CPB), low-dose IV prophylactic TXA (or ε-aminocaproic acid if unavailable) is recommended to reduce postoperative blood loss and transfusion (1B); if systemic TXA is contraindicated (e.g. refractory seizures), topical TXA is recommended (2C).')}
${oner('R7.5', '2B', 7, 'Heparin monitoring is recommended to prevent the protamine/heparin dose ratio from exceeding 1 when weaning from CPB.')}
${oner('R7.6', '1B', 7, 'If bleeding is accompanied by hypofibrinogenaemia (functional fibrinogen deficiency on VHA or plasma Clauss fibrinogen ≤1.5 g/L), fibrinogen concentrate or cryoprecipitate is recommended; if there are signs of factor deficiency (on VHA or a high PT ratio), PCC is recommended rather than FFP.')}
${oner('R7.7', '2B', 7, 'In bleeding that is refractory to conventional haemostatic treatment, rFVIIa may be considered, weighing the risk of thrombosis.')}
${oner('R7.8', '1B/2C', 7, 'To manage coagulopathy in cardiac surgery, use standardised haemostatic algorithms with predefined triggers for intervention in preference to clinical discretion alone (1B). Point-of-care haemostatic tests are preferred to conventional tests (2C).')}
${oner('R7.9', '2C/1B', '7, 11', 'In CPB patients undergoing urgent cardiac/aortic surgery on ticagrelor or rivaroxaban, adjuvant haemoadsorption may be considered (2C · the sentence on ECMO cytokine haemoadsorption was deleted in the Delphi). Acute normovolaemic haemodilution at normal/high baseline Hb (2C) and cell salvage in major cardiac surgery (1B) are recommended; routine intraoperative platelet-rich plasmapheresis during CPB is recommended against (1B).')}
</ul>

<h3>R8 · Orthopaedic surgery</h3>
<ul class="lt06-liste">
${oner('R8.1', '1A/1B', 7, 'In major orthopaedic surgery with a significant bleeding risk, prophylactic TXA is safe and is recommended (1A); it may be given orally, IV and/or topically, and a systemic + topical combination further reduces blood loss (1B); ε-aminocaproic acid is an alternative if it is unavailable (2B).')}
${oner('R8.2', 'C', 7, 'In primary knee arthroplasty, a tourniquet may not reduce overall bleeding and transfusion; the use of drains in knee/hip/spine surgery and the type of surgical approach in total hip arthroplasty may not reduce blood loss.')}
${oner('R8.3', '1B/B', 7, 'To prevent overall complications, a hip fracture should be treated within ≤48 hours (1B); in trochanteric femoral fractures, proximal intramedullary nailing may reduce blood loss (1B). Allogeneic blood transfusion is associated with increased surgical site infections (B).')}
${oner('R8.4', '2C/2B', 7, 'Restrictive transfusion thresholds are recommended for hip fractures (2C). In ongoing bleeding, monitor FXIII and correct deficiency as part of a goal-directed coagulation algorithm (2C). In major orthopaedic surgery with a high bleeding risk, intraoperative and postoperative cell salvage is recommended (2B).')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-visseral-gis"><h2>R9–R11 · Visceral and transplant surgery, acute upper GI bleeding and gynaecological surgery</h2>
<ul>
<li>To reduce bleeding in liver resection, low central venous pressure and restricted fluid administration are recommended (1A). [[L04 s. 7]]</li>
<li>Systemic tranexamic acid is not recommended for the treatment of gastrointestinal bleeding (1B). [[L04 s. 8]]</li>
</ul>
${sekil('visseral_gis', 'Oesophageal varix and ligation band on endoscopy', 'The band encircles the base of the varix. If there is no response to initial treatment in acute variceal bleeding, a rescue shunt may be considered (2C). [[L04 s. 8]]')}

<h3>R9 · Visceral and transplant surgery</h3>
<ul class="lt06-liste">
${oner('R9.1', '1A/2C/2B', '7–8', 'To reduce bleeding in liver resection, low central venous pressure (CVP) and restrictive fluid management are recommended (1A); in selected cases, hypovolaemic phlebotomy or infrahepatic IVC clamping (2C), ventilation with a low tidal volume and low airway pressure without PEEP (2B), and topical haemostatic agents (2C) are recommended; high stroke volume variation (10–20% · 2B) and terlipressin infusion (2B) may be considered. Continuing preoperative aspirin monotherapy (2C), VHA for hypercoagulability in cholangiocarcinoma/chronic liver disease (2C), and TXA during liver resection in patients with cirrhosis (2C) may be considered.')}
${oner('R9.2', '1C', 8, 'In orthotopic liver transplantation (OLT), high blood loss and transfusion reduce survival (C); a strategy to lower portal pressure during dissection and resection and VHA-guided transfusion are recommended (1C). Conventional tests do not predict bleeding and do not exclude hypercoagulability; preoperative VHA may predict blood loss (C).')}
${oner('R9.3', '1C/2C', 8, 'During OLT and in the postoperative period, VHA guidance is recommended for fibrinogen replacement and factor management (1C/2C); fibrinogen concentrate should be used only in documented hypofibrinogenaemia, and pre-emptive fibrinogen before transplantation is not recommended (1C).')}
${oner('R9.4', '1C/2C', 8, 'In OLT, TXA for the treatment of fibrinolysis rather than for routine prophylaxis (1C; the risk of fibrinolysis is increased with marginal/DCD grafts), low-dose PCC with VHA (2C), rFVIIa only as rescue in uncontrolled bleeding (1C), and cell salvage/autotransfusion with a leucodepletion filter, including in HCC patients (2C), are recommended.')}
${oner('R9.5', '2B/1C/2C', 8, 'TXA is recommended in percutaneous nephrolithotomy and prostate surgery (2B); the guideline advises against prophylactic fibrinogen in prostate surgery (1C). For late bleeding after pancreatectomy, CT/angiography and primary endovascular treatment are recommended (2C); in HPB surgery, chronic antithrombotics and chemical prophylaxis do not appear to increase bleeding (C). In cancer surgery, cell salvage is not contraindicated if aspiration near the tumour is avoided and a leucodepletion filter is used (2C).')}
</ul>

<h3>R10–R11 · Acute upper GI bleeding and gynaecological surgery</h3>
<ul class="lt06-liste">
${oner('R10.1', '1C/1B', 8, 'In high-risk oesophageal varices, a beta-blocker, band ligation, sclerotherapy or beta-blocker + nitrate is recommended for primary prophylaxis (1C); a beta-blocker + band ligation for secondary prophylaxis (1C). In acute variceal bleeding, a multidisciplinary team and a multimodal protocol (1C) are used with early interventional endoscopy (1B) under somatostatin/terlipressin/octreotide; in failure, rescue TIPS or a surgical shunt, or in selected high-risk cases early TIPS within 72 hours after endoscopy, is considered (2C).')}
${oner('R10.2', '1B/1C', 8, 'The use of FFP in cirrhotic variceal bleeding is associated with increased mortality and uncontrolled bleeding (C); restrictive transfusion targeting Hb 7–8 g/dL is recommended for haemodynamically stable patients with upper GI bleeding (1B). The guideline strongly advises against systemic TXA in GI bleeding (1B). Treat non-variceal peptic ulcer bleeding with endoscopy and a high-dose PPI (1C). If this fails, use angiographic embolisation or surgery (2C).')}
${oner('R11.1', '2B/1C', 8, 'In gynaecological cancer, normovolaemic haemodilution (2B) and, in gynaecological surgery, cell salvage (B) may reduce allogeneic transfusion. Preoperative IV iron in anaemic gynaecological cancer patients receiving chemotherapy (1C) and in menorrhagia (2B), EPO + iron combination in IDA (1C), and preoperative misoprostol in myomectomy (1C) are recommended.')}
${oner('R11.2', '1C/C', 8, 'TXA is recommended in all gynaecological cancer surgery and in myomectomy and hysterectomy by any route (1C; single 1000 mg IV, 10–15 mg/kg or topical · 1C); it is not routinely recommended in hysteroscopy and ectopic pregnancy (C).')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-obst-masif"><h2>R12–R16 · Obstetrics, neurosurgery, paediatrics, volume and postoperative anaemia</h2>
<ul>
<li>In postpartum haemorrhage, 1 g IV tranexamic acid is given as early as possible, within the first 3 hours (1B). [[L04 s. 9]]</li>
<li>In active bleeding, the haemoglobin target is 7–9 g/dL (1B). [[L04 s. 9]]</li>
</ul>
${sekil('obst_masif', 'Fibrinogen decision in ongoing postpartum haemorrhage', 'A fibrinogen level below 2 g/L in a bleeding patient may indicate a risk of severe postpartum haemorrhage (1C). [[L04 s. 9]]')}

<h3>R12 · Obstetric surgery and postpartum haemorrhage (PPH)</h3>
<ul class="lt06-liste">
${oner('R12.1', '1C/1B/2C', 9, 'PPH should be managed by a multidisciplinary team (1C) and with a stepwise protocol including uterotonics, surgical/endovascular interventions and procoagulants (1B); risk awareness and early diagnosis are essential (C). In patients with known placenta accreta spectrum (PAS), multidisciplinary care (2C) and obstetric PBM (2B) are recommended.')}
${oner('R12.2', '1B/2B', 9, 'In haemodynamically stable anaemic patients, a single-unit rather than 2-unit RBC strategy (1B), and in high-bleeding-risk caesarean section, cell salvage with Rh isoimmunisation precautions (C/2B), are recommended. Postpartum IV iron gives faster recovery and fewer GI side effects than oral iron (1B) and improves fatigue/depression scores (B).')}
${oner('R12.3', '1C/1B', 9, 'In a bleeding pregnant woman, a fibrinogen level &lt;2 g/L and a falling platelet count or a count &lt;150 × 10⁹/L may indicate the risk of severe PPH (1C/C), whereas PT/aPTT at the start of labour are not predictive (C); the risk of coagulopathy is assessed not by the estimated blood loss alone but by the obstetric situation (1C), and high-volume crystalloid/colloid worsens coagulopathy (C). VHA detects obstetric coagulopathy and reduces the need for blood products (B/2C); pre-emptive fibrinogen is recommended against, replacement is given in ongoing PPH with hypofibrinogenaemia, but it is not indicated if fibrinogen is &gt;2 g/L or FIBTEM A5 is &gt;12 mm (1B).')}
${oner('R12.4', '1B/2B/2C', 9, 'In PPH, 1 g IV TXA as soon as possible within 3 hours is recommended and may be repeated if bleeding continues (1B); in high-risk caesarean section/vaginal delivery and antepartum haemorrhage, TXA given beforehand may be considered (2B). In life-threatening PPH that does not stop with standard/surgical/radiological treatment, rFVIIa may be considered (2C), but its prophylactic/general use is recommended against because of the risk of fatal thrombosis (1C).')}
</ul>

<h3>R13–R14 · Neurosurgery and paediatric surgery</h3>
<ul class="lt06-liste">
${oner('R13.1', '1B/2C', 9, 'PCC is recommended (1B) and plasma transfusion recommended against (1B) for VKA reversal in non-traumatic intracranial haemorrhage (n-ICH). Intracranial surgery can be performed safely under low-dose aspirin (2C); in antiplatelet-associated n-ICH, platelets or desmopressin are recommended (2C). In elective intracranial and spinal surgery, IV prophylactic TXA as a bolus ± infusion from induction to the end of surgery is recommended (1B).')}
${oner('R14.1', '2C/1C/1B/2B', 9, 'VHA guidance is recommended in neonates and children undergoing cardiac and non-cardiac surgery (2C); the decision to give RBCs should be based not only on laboratory results but also on the clinical situation and the balance of benefits and harms (1C). Transfusion is recommended against if the child is haemodynamically stable and Hb is ≥7 g/dL (1B); fibrinogen concentrate in a bleeding child with hypofibrinogenaemia (2B) and prophylactic antifibrinolytics in non-cardiac surgery at high bleeding risk (1C) are recommended.')}
</ul>

<h3>R15–R16 · Intraoperative transfusion thresholds, volume and postoperative anaemia</h3>
<ul class="lt06-liste">
${oner('R15.1', '1B/1C/2C', 9, 'The target haemoglobin in active bleeding is 7–9 g/dL (1B); if a CVC is present, monitor ScvO₂ or the arteriovenous oxygen difference (AVDO₂) (1C). Monitor haematocrit/Hb, lactate and base deficit (1C), as well as cardiac output, SVV/PPV and the CO₂ gap (1C). Extracellular fluid loss is replaced with isotonic crystalloids according to protocol (1B); although iso-oncotic colloids achieve stabilisation with less volume and oedema, they may impair fibrin polymerisation and platelet aggregation in severe bleeding (C), and balanced solutions are recommended as crystalloid and carrier (2C).')}
${oner('R16.1', '2C/1C/1A', '9–10', 'In the early phase of uncontrolled massive elective surgical bleeding, massive transfusion with a high plasma:RBC ratio (1:1) (6–10 units · 2C) and a switch to a goal-directed strategy as soon as possible (1C) are recommended. In high-risk surgery and where occult bleeding is suspected, Hb should be monitored before, during and after surgery and in the first postoperative days (1A/1C); continuous non-invasive Hb may be considered in children to reduce blood sampling (2C).')}
${oner('R16.2', '2C/1B/1C', 10, 'In postoperative anaemia, weight-based IV iron is recommended when Hb is ≥10 g/dL and either ferritin is &lt;100 µg/L or both ferritin is &lt;300 µg/L and transferrin saturation is &lt;20% (2C). If Hb is &lt;10 g/dL, timely IV iron (1B) ± ESA (2C) is given; if Hb is &lt;6–8 g/dL or below the physiological ischaemia thresholds, transfusion of a single unit of red cells is recommended (1C). Postoperative IV iron is preferred to oral (1B); high single-dose formulations such as isomaltoside and carboxymaltose may be more effective than iron sucrose (B).')}
</ul>

<aside class="note"><h3>Differences from the book</h3><ul>
<li>While <a href="#/dersler/klinik/25b">Clinical 25b · Blood groups and blood components</a> describes the 1:1:1 approach in trauma resuscitation and the role of plasma in factor replacement, ESAIC 2023 favours PCC (1B) over FFP for bleeding during non-trauma surgery in patients taking a VKA or undergoing cardiac surgery, and advises against plasma for a mildly to moderately raised INR before a procedure or for volume replacement. [[L04 s. 6–7, 10]]</li>
<li>While <a href="#/dersler/klinik/25c">Clinical 25c · Massive transfusion and blood conservation</a> describes the concurrent administration of blood components used in trauma and the benefit of viscoelastic analysis, the guideline clarifies that in bleeding during non-trauma elective surgery one starts early with 6–10 units at a 1:1 plasma:RBC ratio and moves to a goal-directed strategy as soon as possible (2C/1C), and that in cancer surgery cell salvage is acceptable with a leucodepletion filter (2C). [[L04 s. 8–10]]</li>
<li>While <a href="#/dersler/klinik/18d">Clinical 18d · Postpartum haemorrhage and abruption</a> describes a fall in fibrinogen to &lt;150 mg/dL in abruption as an indicator of DIC, ESAIC 2023 regards a level of &lt;2 g/L in a bleeding pregnant woman as an indicator of the risk of severe PPH (1C), advises against fibrinogen when FIBTEM A5 is &gt;12 mm or the level is &gt;2 g/L (1B), and recommends 1 g IV TXA in PPH as soon as possible, within 3 hours (1B). [[L04 s. 9]]</li>
</ul></aside>
</section>

<section class="wrap blk ders-sec" id="lt06-p1"><h2>Part I · Multiple true–false</h2>
<p>Judge each statement against the recommendation grade and numerical thresholds of the ESAIC 2023 guideline on severe perioperative bleeding.</p>
<div data-viz="mtf" data-q="lt06-1"></div>
<div data-viz="mtf" data-q="lt06-2"></div>
<div data-viz="mtf" data-q="lt06-3"></div>
</section>

<section class="wrap blk ders-sec" id="lt06-p2"><h2>Part II · SOE 3 · Goal-directed haemostasis in a patient on chronic antithrombotics or one who develops PPH</h2>
<div class="card soe-soru"><b>Case opening</b><p>A 68-year-old patient on a VKA, without high thrombotic risk, is taken for urgent abdominal surgery with a moderate–high bleeding risk, and the INR is 4.0; as a second case, a pregnant woman who develops severe postpartum haemorrhage after a caesarean section has an estimated loss of 1600 mL and a plasma fibrinogen of 1.6 g/L. [[L04 s. 6, 9]] What anticoagulant reversal, TXA and factor strategies would you use in the two patients, respectively?</p></div>
<h3>Answer outline</h3>
<ol class="iskelet">
<li>For the patient taking a VKA who needs emergency surgery, I give four-factor PCC instead of plasma (starting at 25 IU FIX/kg at an INR of 4; 25–50 IU/kg in active bleeding) and 5–10 mg IV vitamin K, and I do not routinely bridge with LMWH. [[L04 s. 6]]</li>
<li>Had the patient been taking apixaban or rivaroxaban and elective moderate–high-risk surgery been planned, I would wait 3 days from the last dose (without bridging) provided CrCl is &gt;30 mL/min, and for bleeding associated with a factor Xa inhibitor I would consider PCC first (25 IU/kg) rather than andexanet. [[L04 s. 6]]</li>
<li>In the caesarean PPH case, in addition to the stepwise protocol, I give 1 g IV TXA within 3 hours of the onset of bleeding (repeatable if it continues). [[L04 s. 9]]</li>
<li>As fibrinogen is &lt;2 g/L, I give fibrinogen replacement for documented hypofibrinogenaemia rather than pre-emptively; I avoid high-volume crystalloid, manage with VHA guidance (FIBTEM A5 ≤12 mm), and plan to transfuse a single unit of red cells and give IV iron. [[L04 s. 9]]</li>
<li>In intraoperative active bleeding, I maintain the general target of Hb 7–9 g/dL, calcium &gt;0.9 mmol/L and normothermia. [[L04 s. 9–10]]</li>
</ol>
<div class="note"><b>Draw/Explain.</b> On the left, compare urgent VKA reversal (4F-PCC + IV vitamin K) with the DOAC stopping/reversal times (Xa 3 days; dabigatran 3 vs 5 days); on the right, compare PPH TXA (1 g IV within 3 h) with the fibrinogen threshold (&lt;2 g/L / FIBTEM A5 ≤12 mm). [[L04 s. 6, 9]]</div>
<h3>Possible follow-up questions</h3>
<ul><li>Why is systemic TXA not given in acute upper GI bleeding as it is in obstetric or orthopaedic surgery? [[L04 s. 8]]</li><li>In a cirrhotic patient with a mildly prolonged INR and moderate thrombocytopenia before a procedure, is FFP transfusion needed? [[L04 s. 6, 10]]</li><li>What would you recommend for a patient with a postoperative Hb of 10.5 g/dL but a ferritin of 75 µg/L? [[L04 s. 10]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="lt06-ozet"><h2>Recommendations to remember</h2>
<ul class="ozet">
<li>In major elective non-cancer surgery, the operation is postponed until preoperative anaemia is corrected (1A), and weight-based IV iron is preferred over oral iron (1A/1C). [[L04 s. 5]]</li>
<li>At low to high thrombotic risk, VKAs and DOACs are not routinely bridged; in urgent VKA bleeding, 4F-PCC + IV vitamin K is given instead of FFP (1B). [[L04 s. 6]]</li>
<li>In cardiac surgery: low-dose TXA before CPB, fibrinogen at Clauss ≤1.5 g/L, and PCC rather than FFP (1B); in PPH: 1 g IV TXA within 3 hours and the &lt;2 g/L (FIBTEM A5 ≤12 mm) threshold (1B). [[L04 s. 7, 9]]</li>
<li>The guideline strongly advises against systemic TXA in acute upper GI bleeding (1B), recommends VHA guidance in cirrhosis (1C), and advises against transfusion in haemodynamically stable children with Hb ≥7 g/dL (1B). [[L04 s. 6, 8–9]]</li>
<li>In active bleeding the target is Hb 7–9 g/dL (1B); in massive bleeding, after 6–10 units (1:1) a switch to a goal-directed transfusion strategy as soon as possible (1C); and IV iron for postoperative Hb &lt;10 g/dL (1B). [[L04 s. 9–10]]</li>
</ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="06"></div>
<nav class="ders-gec"><a href="#/dersler/literatur/05">← ESAIC 2024: evaluation of adults before elective non-cardiac surgery</a><a href="#/dersler/literatur/07">Next: ESAIC/ESRA 2022: regional anaesthesia in patients on antithrombotic drugs →</a></nav>
</section>`
  };

  function soru(no, kok, sayfa, satirlar) {
    return {
      no, kok, kagit, kaynak: ref(sayfa),
      onermeler: satirlar.map(([t, d, n, s]) => ({ t, d, n: n + ' ' + ref(s) }))
    };
  }

  VERI.sorular['lt06-1'] = soru(1, 'Preoperative anaemia and antithrombotic management', '5–6', [
    ['In a patient with preoperative anaemia scheduled for cancer surgery, surgery must be postponed until the anaemia is corrected.', false, 'The postponement recommendation, at grade 1A, is for patients undergoing elective major non-cancer surgery.', 5],
    ['For a patient with creatinine clearance >30 mL/min undergoing surgery with a moderate to high bleeding risk, allow 3 days between the last apixaban dose and surgery without bridging.', true, 'For rivaroxaban, apixaban and edoxaban, waiting 3 days without bridging is recommended when CrCl is >30 mL/min.', 6],
    ['In a VKA patient taken to urgent surgery with an INR of 4, fresh frozen plasma should be given for reversal in preference to 4-factor PCC.', false, 'R2 recommends 4-factor PCC (starting at 25 IU FIX/kg) rather than plasma for urgent reversal.', 6],
    ['After a drug-eluting stent is placed, aspirin should be continued for 3–12 months if there is no unacceptable bleeding risk.', true, 'R2 recommends continuing aspirin for at least 4 weeks with a bare-metal stent and 3–12 months with a drug-eluting stent (1A).', 5],
    ['Platelet transfusion is always effective for bleeding in a patient who has taken ticagrelor within the last 12 hours.', false, 'Platelet transfusion may be ineffective with ticagrelor taken within the last 12 hours.', 5]
  ]);

  VERI.sorular['lt06-2'] = soru(2, 'Comorbidities, cardiac and visceral surgery', '6–8', [
    ['In cirrhotic patients before an invasive procedure, VHA guidance is recommended to reduce allogeneic blood product transfusion.', true, 'R3 recommends VHA guidance before procedures in cirrhotic patients at grade 1C.', 6],
    ['In acute liver failure, a moderately raised INR should be corrected before the procedure even if an intracranial pressure monitor is not being placed.', false, 'A high INR does not predict bleeding risk and should not be corrected, except for the placement of an ICP monitor.', 6],
    ['Low-dose prophylactic tranexamic acid before cardiopulmonary bypass is recommended.', true, 'R7 recommends giving low-dose IV TXA (or EACA if unavailable) before CPB at grade 1B.', 7],
    ['In bleeding due to factor deficiency in cardiovascular surgery, fresh frozen plasma is preferred to PCC.', false, 'R7 recommends giving PCC rather than FFP in factor deficiency where possible (1B).', 7],
    ['The guideline strongly recommends against systemic tranexamic acid for acute upper GI bleeding.', true, 'R10 recommends against the use of systemic TXA in GI bleeding at grade 1B.', 8]
  ]);

  VERI.sorular['lt06-3'] = soru(3, 'Obstetric bleeding, paediatrics and transfusion thresholds', '9–10', [
    ['In postpartum haemorrhage, prophylactic fibrinogen should be given even if the plasma fibrinogen is above 2 g/L or the FIBTEM A5 above 12 mm.', false, 'Fibrinogen >2 g/L or FIBTEM A5 >12 mm: replacement is not indicated. Pre-emptive fibrinogen replacement is also not indicated.', 9],
    ['In postpartum haemorrhage, tranexamic acid should be given at a dose of 1 g IV as soon as possible and within 3 hours.', true, 'R12 recommends giving 1 g IV TXA in PPH as soon as possible, within 3 hours, and repeating it if bleeding continues, at grade 1B.', 9],
    ['The haemoglobin concentration targeted during active perioperative bleeding is 7–9 g/dL.', true, 'R15 recommends a haemoglobin target of 7–9 g/dL in active bleeding at grade 1B.', 9],
    ['A red cell transfusion should be given to a haemodynamically stable child undergoing cardiac or non-cardiac surgery whose haemoglobin is 7 g/dL.', false, 'R14 recommends against transfusion in a haemodynamically stable child with Hb ≥7 g/dL at grade 1B.', 9],
    ['In patients with a postoperative haemoglobin below 10 g/dL, timely intravenous iron should be given if there is no contraindication.', true, 'R16 recommends timely IV iron rather than oral iron in postoperative anaemia with Hb <10 g/dL at grade 1B.', 10]
  ]);
})();
