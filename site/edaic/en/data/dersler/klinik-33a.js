VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl33a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['kf', 'Cystic fibrosis'],
    ['porfiri', 'Porphyrias'],
    ['hao', 'Hereditary angioedema'],
    ['iga', 'IgA and mastocytosis'],
    ['omurga', 'RA and ankylosing spondylitis'],
    ['sle', 'Lupus'],
    ['ssk', 'Sclerosis and Raynaud'],
    ['kalitsal', 'Ehlers–Danlos and Marfan'],
    ['komsu', 'Withdrawal and neuromuscular disorders'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/33a'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 33 · Lesson 33a · Miller supplement',
    baslik: 'Porphyrias, primary immunodeficiencies (hereditary angioedema, IgA deficiency), mastocytosis, cystic fibrosis and connective tissue diseases',
    lede: `Findings that change the anaesthetic plan include airways obstructed by mucus, bradykinin-mediated oedema, drug sensitivity and restricted neck movement. ${K8(996)} ${K8('1016–1018')} ${K8(1079)} ${K8('1083–1084')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl33a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl33a-kf">
  <h2>Cystic fibrosis</h2>
  <p class="intro">Cystic fibrosis is an autosomal recessive disease arising from altered chloride and water transport in epithelial cells. ${K8(996)}</p>
  ${sekil('kf', 'Epithelial chloride and water transport in health and cystic fibrosis', `Layer thicknesses are schematic. ${K8(996)}`)}
  <p>The bronchial glands enlarge and hypertrophy, and the peripheral airways become obstructed with mucus. Bronchitis, bronchiectasis and bronchiolectasis often coexist. ${K8(1078)} The result is a chronic airway disease that progresses with frequent infections and destruction. ${K8(996)}</p>
  <div class="cols">
    <div class="card">
      <h3>What should be sought outside the lungs?</h3>
      <ul>
        <li><b>Exocrine pancreatic insufficiency:</b> malnutrition, diabetes mellitus, pancreatitis. ${K8(996)}</li>
        <li><b>Liver:</b> biliary cirrhosis, portal hypertension. ${K8(996)}</li>
        <li><b>Other:</b> intestinal obstruction, sinusitis. ${K8(996)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Diagnosis</h3>
      <ul>
        <li>Compatible findings in at least one organ system, such as chronic airway disease, exocrine pancreatic insufficiency or chronic pansinusitis. ${K8(996)}</li>
        <li><b>And</b> confirmation: sweat chloride ≥ 60 mmol/L or identification of mutations known to cause the disease. ${K8(996)}</li>
      </ul>
    </div>
  </div>
  <h3>Preoperative preparation</h3>
  <ol>
    <li>Assess respiratory, hepatic and nutritional status. ${K8(996)}</li>
    <li>Electrolytes, liver function tests, chest X-ray and pulmonary function tests (PFTs) are useful. ${K8(996)}</li>
    <li>Together with a chest physician or cystic fibrosis specialist, ensure clearance of secretions and treat infection and bronchospasm. ${K8(996)}</li>
    <li>Ensure adequate hydration to help clear secretions. ${K8(1078)}</li>
    <li>Continue most cystic fibrosis medications in the perioperative period. ${K8(996)}</li>
  </ol>
  <p>For induction, depth of anaesthesia at intubation and airway suctioning, see <a href="#/dersler/klinik/19d">the lesson on special paediatric situations</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33a-porfiri">
  <h2>Porphyrias: blocks in haem synthesis and drug-triggered attacks</h2>
  <p class="intro">In the porphyrias the enzymes involved in haem synthesis are impaired. Miller covers the autosomally inherited enzyme deficiencies. The site of the block determines the substance accumulating in urine, the likelihood of neurological sequelae and the drug sensitivity. ${K8(1083)}</p>
  ${sekil('hem', 'Where is the block in the haem pathway?', `The diagram follows the steps in Miller. The molecules are symbolic; not all enzymes are shown. ${K8(1083)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Porphyria</th><th>In urine</th><th>Neurological sequelae</th><th>Drug sensitivity</th></tr></thead>
    <tbody>
      <tr><td><b>Acute intermittent porphyria</b></td><td>ALA, PBG</td><td>Yes</td><td>Yes ${K8(1083)}</td></tr>
      <tr><td><b>Porphyria cutanea tarda</b></td><td>Uroporphyrin</td><td>No</td><td>No ${K8(1083)}</td></tr>
      <tr><td><b>Hereditary coproporphyria</b></td><td>ALA, PBG</td><td>Yes</td><td>Yes ${K8(1083)}</td></tr>
      <tr><td><b>Variegate porphyria</b></td><td>ALA, PBG</td><td>Yes</td><td>Yes ${K8(1083)}</td></tr>
    </tbody>
  </table></div>
  <p>In the acute porphyrias, if aminolevulinic acid (ALA), porphobilinogen (PBG) or both are raised in urine, life-threatening neurological manifestations may occur. In porphyria cutanea tarda these substances are not seen and no neurological sequelae develop. ${K8('1083–1084')}</p>

  <h3>What does an attack of acute intermittent porphyria look like?</h3>
  <ul>
    <li><b>Abdomen:</b> colicky pain, nausea, vomiting and severe constipation. These patients have often undergone several operations before. ${K8(1084)}</li>
    <li><b>Nervous system:</b> psychiatric disturbances and lower motor neurone lesions that can progress to bulbar paralysis. ${K8(1084)}</li>
  </ul>
  ${sekil('alas', 'ALA synthase: factors that open and close the pathway', `The amounts shown flowing through the pathway are schematic. ${K8(1084)}`)}
  <p>Some drugs exacerbate the disease by inducing ALA synthase. An attack can also develop during infection, fasting and menstruation. ${K8(1084)} Glucose suppresses ALA synthase activity and can help prevent or terminate an attack. ${K8(1084)} Avoiding unnecessary fasting is therefore part of the anaesthetic plan. ${K8(1084)}</p>

  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Miller’s classification</th><th>Drugs in acute porphyria</th></tr></thead>
    <tbody>
      <tr><td><b>Not safe</b></td><td>All barbiturates, phenytoin, valproic acid, carbamazepine, primidone, oral contraceptives, progestins, carisoprodol, spironolactone ${K8(1084)}</td></tr>
      <tr><td><b>Probably unsafe, use with caution</b></td><td>Clonazepam, <b>ketamine</b>, imipramine, sulfonamide antibiotics, erythromycin, fluconazole, nitrofurantoin, rifampicin ${K8(1084)}</td></tr>
      <tr><td><b>Reported to be safe</b></td><td><b>Hypnotic and gas:</b> propofol, nitrous oxide (for etomidate see the note below). <b>Opioid:</b> fentanyl, morphine, pethidine (meperidine). <b>Muscle relaxant and reversal:</b> suxamethonium (succinylcholine), neostigmine, atropine. <b>Local anaesthetic:</b> procaine. <b>Other:</b> droperidol, promazine, promethazine, chlorpromazine ${K8(1084)}</td></tr>
    </tbody>
  </table></div>
  <p>Ketamine has a second drawback: if postoperative psychosis develops, it may not be possible to tell whether the cause is the disease or the drug. Propofol has been used in at least two susceptible patients without triggering porphyria. ${K8(1084)}</p>
  <div class="note plain"><b>Atlas note.</b> Miller lists etomidate among the drugs reported to be safe ${K8(1084)}, but the <a href="#/dersler/farmakoloji/09c">lesson on ketamine and etomidate</a> states that it can trigger a porphyric crisis. Because the sources conflict, in acute porphyria it is safer to avoid etomidate and choose propofol.</div>
</section>

<section class="wrap blk ders-sec" id="kl33a-hao">
  <h2>Hereditary angioedema: bradykinin-mediated oedema</h2>
  <p class="intro">Hereditary angioedema (HAE), as described by Miller in association with C1 inhibitor deficiency, is inherited in an autosomal dominant manner. C1 inhibitor (C1-INH) is low or dysfunctional; excess bradykinin increases vascular permeability. ${K8(1079)}</p>
  ${sekil('hao', 'From C1-INH deficiency to airway oedema', `The oedema and the possible response to treatment are schematic. Duration and magnitude of effect are not comparable. ${K8(1079)}`)}
  <p>The oedema involves the subcutaneous tissue and the submucosa of the gastrointestinal tract and airway, and often presents with abdominal pain. For the anaesthetist the most feared consequence is airway oedema, which can lead to an unexpected difficult airway. ${K8(1079)}</p>
  <div class="cols">
    <div class="card">
      <h3>Acute attack</h3>
      <ul>
        <li>Miller emphasises supportive treatment. ${K8(1079)} Adrenaline (epinephrine), antihistamines and corticosteroids are often ineffective. ${K8(1079)}</li>
        <li>If oedema develops despite prophylaxis, the C1-INH dose can be repeated. ${K8(1079)}</li>
        <li>Fresh frozen plasma (FFP) contains C1-INH and has been used successfully in attacks. Because it also carries the other complement components, it can theoretically worsen the attack; it is given only if no other treatment is available. ${K8(1079)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Before elective surgery</h3>
      <ul>
        <li>Trauma can precipitate an attack, so prophylaxis is recommended. ${K8(1079)}</li>
        <li>The options listed by Miller are plasma-derived C1-INH, attenuated androgens (danazol, stanozolol) and antifibrinolytics (ε-aminocaproic acid, tranexamic acid); all three can also be given together. ${K8(1079)}</li>
        <li>Androgens and antifibrinolytics can prevent attacks or reduce their severity. ${K8(1079)}</li>
      </ul>
    </div>
  </div>
  <p>For targeted treatment of attacks with a bradykinin receptor antagonist and a kallikrein inhibitor, ACE inhibitor-induced angioedema and decisions on airway management, see <a href="#/dersler/klinik/27c">the lesson on anaphylaxis and angioedema</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33a-iga">
  <h2>IgA deficiency, mastocytosis and the patient prone to anaphylaxis</h2>
  <p class="intro">Primary immunodeficiencies usually begin with recurrent infections at an early age. As antibiotic and antibody treatment has prolonged survival, cancer, allergic and autoimmune disorders have come to the fore. ${K8(1079)}</p>
  ${sekil('iga', 'How common is selective IgA deficiency?', `Each dot represents one person. ${K8(1079)}`)}
  <h3>Selective IgA deficiency</h3>
  <ul>
    <li><b>Definition and frequency:</b> Miller defines selective IgA deficiency as an IgA concentration below 5 mg/dL. It affects about 1 in 700 people. ${K8(1079)}</li>
    <li><b>Clinical features:</b> recurrent serious infections or connective tissue disorders may be seen. Infection usually involves the respiratory tract (sinusitis, otitis) or the gastrointestinal tract (diarrhoea, malabsorption). ${K8(1079)}</li>
    <li><b>When should you suspect it?</b> Isolated IgA deficiency should come to mind in rheumatoid arthritis, Sjogren syndrome or lupus. ${K8(1079)}</li>
  </ul>
  <p>For anti-IgA-associated anaphylaxis and the choice of blood products, see <a href="#/dersler/klinik/25c">the lesson on transfusion complications</a>.</p>

  <h3>Mastocytosis and other predispositions</h3>
  <p>Systemic mastocytosis is listed in Miller among the risk factors for perioperative anaphylactic and anaphylactoid reactions. ${K8(1079)} Prepare accordingly: avoid trigger drugs, keep treatment ready, and take blood for tryptase in the event of a reaction. ${K8(1079)}</p>
  <div class="cols">
    <div class="card">
      <h3>Risk factors to look for in the history</h3>
      <ul>
        <li>A personal history of anaphylaxis is the best predictor. ${K8(1078)}</li>
        <li>Atopy, allergic rhinitis, asthma, many previous procedures, spina bifida, systemic mastocytosis and HAE. ${K8(1079)}</li>
        <li>Foods associated with latex allergy: avocado, kiwi, banana, pineapple, papaya, chestnut, buckwheat. The operating theatre must be free of latex products for patients with latex allergy. ${K8(1079)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>If there is a history of contrast reaction (Miller’s approach)</h3>
      <ul>
        <li>A further reaction is 5–10 times as likely. Miller discusses choosing a low-osmolality agent and giving H1 and H2 receptor antagonists 16–24 hours beforehand. The evidence is mostly anecdotal. ${K8(1079)}</li>
        <li>The book mentions 1 g of intravenous methylprednisolone for contrast, and 1 g of hydrocortisone for high-risk exposures in general. The efficacy of high-dose steroid has not been verified. ${K8(1079)}</li>
        <li>Miller does not find routine skin testing before contrast useful. ${K8(1079)}</li>
      </ul>
    </div>
  </div>
  <p>The mechanism and treatment of the reaction are covered in <a href="#/dersler/klinik/27c">the anaphylaxis lesson</a>. The figures Miller adds are as follows:</p>
  <ul>
    <li>Haemodynamically significant anaphylaxis occurs in about 1 in 8400 cases. ${K8(1078)}</li>
    <li>After parenteral exposure, symptoms usually begin immediately but may be delayed by 2–15 minutes or, rarely, by 2.5 hours. After oral ingestion the time of onset is unpredictable. ${K8(1078)}</li>
    <li>A second wave of mast cell degranulation after 6–8 hours may cause severe symptoms to recur; some authors recommend observation at intensive care level for at least 8 hours. ${K8(1078)}</li>
    <li>Intravenous contrast is probably the most frequent cause of anaphylactoid reactions. The evidence also supports an increased risk with protamine and antibiotics. ${K8(1079)}</li>
    <li>The elderly and those taking β-blockers respond less well to treatment and also have more treatment complications. Care is needed especially with vigorous hydration. In patients on β-blockers, glucagon may help if the patient is resistant to adrenaline. ${K8(1079)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33a-omurga">
  <h2>Rheumatoid arthritis and ankylosing spondylitis: the neck first</h2>
  <p class="intro">In connective tissue diseases, deformity affects the airway and regional anaesthesia, while chronic inflammation affects the vessels and many organs. ${K8(1016)} In rheumatoid arthritis (RA) the neck can be unstable; in ankylosing spondylitis (AS) it may not move at all. ${K8('1016–1017')}</p>
  ${sekil('servikal', 'C1–C2 interval: which measurement calls for consultation?', `The measurements are independent examples. Bone sizes are schematic; the consultation thresholds are from Miller. ${K8(1016)}`)}
  <h3>Rheumatoid arthritis: what Miller adds</h3>
  <p>Organ involvement in RA and intubation with an unstable neck are described in <a href="#/dersler/klinik/17b">the arthroplasty lesson</a>. Here are the preoperative decision points.</p>
  <ul>
    <li><b>Frequency:</b> about 1% of the population; 2–3 times more common in women. In this chronic autoimmune disease the distal joints are often symmetrically involved. Ligamentous laxity can lead to subluxation. ${K8(1016)}</li>
    <li><b>Airway:</b> involvement of the temporomandibular joint and cricoarytenoid cartilage limits mouth opening and causes hoarseness. If hoarseness is marked, obtain an ear, nose and throat opinion. ${K8(1016)}</li>
    <li><b>Who needs cervical X-rays?</b> Patients with neurological signs or long-standing, severely deforming disease, and those undergoing procedures that require prone positioning or neck manipulation. ${K8(1016)}</li>
    <li><b>Which films?</b> Anteroposterior and lateral cervical X-rays with flexion, extension and open-mouth odontoid views. ${K8(1016)}</li>
    <li><b>Neurology or neurosurgery consultation:</b> anterior atlantodental interval &gt; 9 mm or posterior interval &lt; 14 mm. ${K8(1016)}</li>
    <li><b>History and examination:</b> ask about neck and arm pain and crepitus on neck movement. Record deformity and neurological deficits before surgery for comparison. ${K8(1016)}</li>
    <li><b>Pitfall:</b> the duration, severity and symptoms of the disease are not related to subluxation. ${K8(1016)}</li>
    <li><b>Heart:</b> ischaemic heart disease is very common, but because joint disease limits exertion, ischaemic symptoms may be masked. Muffled heart sounds, a pericardial friction rub or low voltage on the ECG suggest a pericardial effusion. In this case, or with a suspicious murmur, echocardiography is needed. ${K8(1016)}</li>
    <li><b>Other investigations:</b> full blood count, creatinine; ECG and stress test when indicated. Pulse oximetry, chest X-ray and PFTs for new or worsening respiratory symptoms. ${K8(1016)}</li>
    <li><b>Plan:</b> discuss regional anaesthesia options and the possibility of awake fibreoptic intubation with the patient in advance. ${K8('1016–1017')}</li>
    <li><b>Kidney:</b> vasculitis and long-term use of non-steroidal anti-inflammatory drugs (NSAIDs) increase the risk of dysfunction. ${K8(1016)}</li>
  </ul>

  ${sekil('as', 'Kyphosis and the airway in ankylosing spondylitis', `The degree of curvature is schematic. ${K8(1017)}`)}
  <h3>Ankylosing spondylitis</h3>
  <p>AS is a progressive inflammatory arthropathy seen mainly in men. It primarily affects the spine and sacroiliac joints; peripheral joints may also be involved. ${K8(1017)}</p>
  <ul>
    <li><b>Extra-articular:</b> uveitis, vasculitis, aortitis, aortic regurgitation. If a murmur is heard, echocardiography is needed. ${K8(1017)}</li>
    <li><b>Lung:</b> pulmonary fibrosis or restricted chest wall movement causes restrictive disease. Measure saturation on room air; if you suspect respiratory failure, request a chest X-ray and PFTs. ${K8(1017)}</li>
    <li><b>Airway:</b> in advanced kyphosis the patient cannot look forward; mask ventilation, direct laryngoscopy and intubation are very difficult. Discuss the possibility of awake fibreoptic intubation with the patient in advance. ${K8(1017)}</li>
    <li><b>Regional:</b> a peripheral nerve block is an option. With severe spinal involvement, neuraxial anaesthesia usually fails. ${K8(1017)}</li>
  </ul>

  <h3>Drugs in the two diseases</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Drug</th><th>Preoperatively</th></tr></thead>
    <tbody>
      <tr><td><b>Analgesics, corticosteroid</b></td><td>Continued if possible. In an RA patient taking steroids, stress-related adrenal insufficiency may develop; assess the need for a stress dose. ${K8(1017)}</td></tr>
      <tr><td><b>Non-biological disease-modifying drugs</b></td><td>Methotrexate, leflunomide, hydroxychloroquine, sulfasalazine are continued if possible. ${K8(1017)}</td></tr>
      <tr><td><b>NSAIDs</b></td><td>Stopping 2–3 days beforehand may be considered. ${K8(1017)}</td></tr>
      <tr><td><b>Biologics (TNF-α antagonists)</b></td><td>May predispose to postoperative infection. Some guidelines recommend temporarily withholding treatment, but the timing is uncertain; decide together with the rheumatologist and surgeon. ${K8(1017)}</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="kl33a-sle">
  <h2>Systemic lupus erythematosus and thrombosis risk</h2>
  <p class="intro">Systemic lupus erythematosus (SLE) is an autoimmune disease, caused largely by vasculitis, characterised by flares and remissions. It is seven times more common in adult women; it is also more frequent in people of East Asian origin and in African Americans. ${K8(1017)}</p>
  ${sekil('sle', 'Antiphospholipid antibody: in the tube and in the vessel', `Clotting times are schematic. ${K8(1017)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>System</th><th>Findings</th></tr></thead>
    <tbody>
      <tr><td><b>General</b></td><td>Fever, chronic fatigue. The cause of fever may be disease activity or infection due to immunosuppression. ${K8(1017)}</td></tr>
      <tr><td><b>Musculoskeletal, skin</b></td><td>Migratory arthritis of the small joints of the hands and feet; alopecia, photosensitivity, butterfly rash on the cheeks and nose. Raynaud’s phenomenon can make it difficult to obtain pulse oximetry readings. ${K8(1017)}</td></tr>
      <tr><td><b>Lung</b></td><td>Interstitial lung disease, pleural effusion, frequent infections, pulmonary hypertension (high perioperative risk). Pulmonary hypertension may result from recurrent emboli, vasculopathy or interstitial disease. ${K8(1017)}</td></tr>
      <tr><td><b>Cardiovascular</b></td><td>Hypertension that is difficult to control, premature ischaemic heart disease, pericarditis, myocarditis, coronary vasculitis, cardiomyopathy, aseptic endocarditis. ${K8(1017)}</td></tr>
      <tr><td><b>Nervous</b></td><td>Cerebral vasculitis, stroke, cognitive impairment, seizures, peripheral neuropathy, headache, neuropsychiatric symptoms. ${K8(1017)}</td></tr>
      <tr><td><b>Kidney</b></td><td>Lupus nephritis is common, has a poor prognosis and often progresses to end-stage renal disease. ${K8(1017)}</td></tr>
      <tr><td><b>Blood</b></td><td>Anaemia, leucopenia, thrombocytopenia, antiphospholipid antibodies. ${K8(1017)}</td></tr>
    </tbody>
  </table></div>
  <p>In a patient with antiphospholipid antibodies the activated partial thromboplastin time (aPTT) is typically prolonged. Nevertheless, the patient is prone to pulmonary embolism, stroke and recurrent venous or arterial thrombosis. ${K8(1017)}</p>
  <h3>Preoperatively</h3>
  <ul>
    <li><b>Drugs:</b> review the treatment. In severe disease, infection or a flare, plan together with the rheumatologist or the physician following the patient. ${K8(1017)}</li>
    <li><b>History:</b> typical flare (symptoms, timing, treatment), fever, dyspnoea, chest pain, orthopnoea, stroke, seizures, kidney disease, previous thromboembolism. Review earlier stress test, echo, CT and MRI results. ${K8(1017)}</li>
    <li><b>Examination:</b> crackles and reduced breath sounds; friction rub, murmur, arrhythmia, jugular venous distension, oedema; motor, sensory and visual deficits. ${K8('1017–1018')}</li>
    <li><b>Ancillary tests:</b> electrolytes, glucose, creatinine, ECG, and aPTT if there is no known antiphospholipid syndrome. ${K8(1018)}</li>
    <li><b>According to findings:</b> INR in those taking warfarin; echo if a murmur, heart failure or effusion is suspected; X-ray for respiratory symptoms or suspected heart failure; PFTs for unexplained or increasing dyspnoea. Conduction delay, arrhythmia, Q waves or low voltage call for further investigation. ${K8(1018)}</li>
    <li><b>High risk:</b> advanced cardiomyopathy, decompensated heart failure, pulmonary hypertension, systemic vasculitis, recent or recurrent thromboembolism. Manage these patients together with the relevant specialists. ${K8(1018)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33a-ssk">
  <h2>Systemic sclerosis and Raynaud’s phenomenon</h2>
  <p class="intro">Systemic sclerosis (formerly scleroderma) is an autoimmune disease with widespread fibrosis, more common in women. Besides skin thickening, the most frequent skin manifestation is Raynaud’s phenomenon. ${K8(1018)}</p>
  ${sekil('ssk', 'Preoperative assessment in systemic sclerosis')}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Type</th><th>Involvement</th></tr></thead>
    <tbody>
      <tr><td><b>Localised scleroderma</b></td><td>Skin only. ${K8(1018)}</td></tr>
      <tr><td><b>Limited systemic sclerosis</b></td><td>Skin of the face and upper limbs; also the gastrointestinal tract (dysphagia, reflux) and lung (interstitial disease, pulmonary hypertension). ${K8(1018)}</td></tr>
      <tr><td><b>Diffuse systemic sclerosis</b></td><td>Widespread skin involvement and multi-organ damage: myocardial fibrosis, pericarditis, right and left heart failure, coronary artery fibrosis, severe hypertension, end-stage renal disease, dysphagia, reflux, fatigue, weight loss. ${K8(1018)}</td></tr>
    </tbody>
  </table></div>
  <p>Pulmonary hypertension is the leading cause of death and increases perioperative risk. It may result from interstitial lung disease or vasculopathy. Ask about cough, dyspnoea, orthopnoea and chest pain. ${K8(1018)}</p>
  <ul>
    <li><b>Airway:</b> patients may have limited mouth opening and neck movement, poor dentition and oropharyngeal lesions. Reflux raises the risk of aspiration. Discuss awake fibreoptic intubation with the patient. ${K8(1018)}</li>
    <li><b>Vascular access and block:</b> skin involvement, oedema and contracture make both difficult. Discuss central venous access in advance; interventional radiology is sometimes needed for the catheter. ${K8(1018)}</li>
    <li><b>Investigations:</b> ECG, full blood count (especially if taking immunosuppressants), creatinine. Chest X-ray and PFTs if interstitial disease is suspected. ${K8(1018)}</li>
    <li><b>If pulmonary hypertension is suspected:</b> right ventricular size, function and estimated systolic pressure on echo. ${K8(1018)}</li>
    <li><b>Drugs:</b> antihypertensives (including the calcium channel blockers given for Raynaud’s phenomenon) and immunosuppressants are continued. ${K8(1018)}</li>
  </ul>

  <h3>Raynaud’s phenomenon</h3>
  ${sekil('raynaud', 'Vasospasm in a finger: white, purple, red', `The duration of the attack phases, vessel diameters, drug response and pulse oximetry trace are schematic. ${K8('1017–1018')}`)}
  <p>Raynaud’s phenomenon is an exaggerated vascular response to cold or emotional stress. In the fingers the typical sequence is pallor, cyanosis and redness. The fingers may suddenly become cold, and the colour change is sharply demarcated. The hands are most often involved; the face and ears may also be affected, causing pain and numbness. ${K8(1018)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th></th><th>Primary (Raynaud’s disease)</th><th>Secondary (Raynaud’s phenomenon)</th></tr></thead>
    <tbody>
      <tr><td><b>Background</b></td><td>No underlying disease ${K8(1018)}</td><td>Systemic sclerosis, Sjogren, SLE, possibly RA; other autoimmune diseases, drugs, vibrating tools ${K8(1018)}</td></tr>
      <tr><td><b>Findings</b></td><td>Symmetric episodic attacks; no peripheral arterial disease or tissue damage; normal nailfold capillaries and erythrocyte sedimentation rate, negative antinuclear antibody test ${K8(1018)}</td><td>Findings of the associated disease ${K8(1018)}</td></tr>
      <tr><td><b>Preoperatively</b></td><td>No additional special assessment needed ${K8(1018)}</td><td>Associated diseases are assessed ${K8(1018)}</td></tr>
    </tbody>
  </table></div>
  <p>Because the accompanying diseases differ, it is important to distinguish Raynaud’s phenomenon from peripheral arterial disease. Calcium channel blockers are useful in many patients and are continued in the perioperative period. ${K8(1018)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33a-kalitsal">
  <h2>Ehlers–Danlos and Marfan: easily torn tissue</h2>
  <p class="intro">In both syndromes, vascular complications and pneumothorax may occur. ${K8(1018)}</p>
  ${sekil('marfan', 'Outwardly visible and hidden findings in Marfan syndrome', `Body proportions and aortic diameter are schematic. ${K8(1018)}`)}
  <div class="cols">
    <div class="card">
      <h3>Marfan syndrome</h3>
      <ul>
        <li><b>Skeleton:</b> tall stature, arachnodactyly, scoliosis, pectus excavatum. ${K8(1018)}</li>
        <li><b>Cardiovascular:</b> ascending aortic dilatation, aortic regurgitation, mitral prolapse and regurgitation, arrhythmia. <b>There is a risk of aortic dissection.</b> ${K8(1018)}</li>
        <li><b>Eye and lung:</b> ectopia lentis, strabismus, glaucoma; spontaneous pneumothorax. ${K8(1018)}</li>
        <li><b>Airway:</b> retrognathia, high-arched palate. ${K8(1018)}</li>
        <li><b>Examination:</b> listen carefully for the diastolic murmur of aortic regurgitation. If you hear it, request echocardiography and a chest X-ray. ${K8(1018)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ehlers–Danlos syndrome</h3>
      <ul>
        <li>A disorder of collagen synthesis. There are many subtypes, and joint hypermobility is present in nearly all. ${K8(1018)}</li>
        <li><b>Type IV is more serious:</b> vessels and skin are fragile; there may be a predisposition to rupture of vessels and viscera and to pneumothorax. ${K8(1018)}</li>
        <li><b>Type VI:</b> muscle weakness, scoliosis, ocular fragility, fragile skin, osteopenia. ${K8(1018)}</li>
      </ul>
    </div>
  </div>
  <p>Management of dissection is in <a href="#/dersler/klinik/04f">the aortic surgery lesson</a>, and the haemodynamic goals in aortic regurgitation are in <a href="#/dersler/klinik/03f">the aortic valve disease lesson</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33a-komsu">
  <h2>Withdrawal, neuropathy and neuromuscular diseases: what Miller adds</h2>
  <p class="intro">Most of these topics are covered in other lessons. This section summarises only those points from Miller that affect perioperative decisions. ${K8('1083–1084')}</p>
  ${sekil('yoksunluk', 'Alcohol withdrawal timeline', `The typical onset times are from Miller. The curves and monitor traces show one possible course; they are not diagnostic limits. ${K8(1083)}`)}
  <p><b>Alcohol.</b> The components of delirium tremens are perceptual distortions, insomnia, psychomotor disturbance and autonomic hyperactivity; in a significant proportion of patients there is a second, potentially fatal illness such as bowel ischaemia or subdural haematoma. If a focal seizure occurs, look for another cause. Treatment is a benzodiazepine. ${K8(1083)}</p>
  <ul>
    <li>Nutritional disorders: hypoglycaemia, hypothermia, polyneuropathy, Wernicke–Korsakoff syndrome, cerebellar degeneration. ${K8(1083)}</li>
    <li>About 20% of patients also have respiratory tract disease. Wound healing is impaired, and delirium may occur and adequate analgesia may be difficult to achieve. ${K8(1083)}</li>
    <li>In patients with alcoholic hepatitis who drank at least 12 beers or 1/8 gallon of spirits or the equivalent per day, the book reports no further deterioration in liver enzyme levels following emergency surgery and anaesthesia. A multisystem assessment is needed before surgery. ${K8(1083)} For the effect of substance use on anaesthetic requirements: <a href="#/dersler/klinik/09c">09c</a>.</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Disease</th><th>Key point for anaesthesia</th><th>Lesson</th></tr></thead>
    <tbody>
      <tr><td><b>Uraemic polyneuropathy</b></td><td>Distal, symmetric, sensory and motor; may improve with dialysis. Because of the possibility of exaggerated hyperkalaemia, avoiding suxamethonium is recommended. Liver failure does not cause chronic polyneuropathy. ${K8(1083)}</td><td><a href="#/dersler/klinik/11a">11a</a></td></tr>
      <tr><td><b>B12 deficiency</b></td><td>Subacute combined degeneration resembles chronic nitrous oxide toxicity and may occur without anaemia. Peripheral nerves, pyramidal tracts and posterior columns may be affected. Although folate alone corrects the anaemia, neurological damage may progress. With features of combined degeneration, Miller discusses giving 100 µg B12 intramuscularly or 800 µg orally before folate. ${K8(1083)}</td><td><a href="#/dersler/farmakoloji/09e">N₂O</a></td></tr>
      <tr><td><b>Myasthenia gravis</b></td><td>The anticholinesterase dose is reassessed according to muscle strength. Block and reversal are managed with neuromuscular monitoring. If regional or inhalational anaesthesia does not provide adequate relaxation, very small doses of a non-depolarising agent may be needed. After rocuronium, sugammadex has restored function rapidly. ${K8(1084)}</td><td><a href="#/dersler/klinik/10a">10a</a></td></tr>
      <tr><td><b>Risk of needing ventilation in myasthenia gravis</b></td><td>Preoperative PFTs are important. Early extubation has become widespread in place of the formerly common 24–48 hours of ventilation. Risk indicators include disease duration &gt; 6 years, COPD, a daily pyridostigmine dose of 750 mg with marked bulbar weakness, and vital capacity &lt; 40 mL/kg. In thymectomy, epidural analgesia may have reduced the need for ventilation (retrospective data). ${K8(1084)}</td><td><a href="#/dersler/klinik/10a">10a</a></td></tr>
      <tr><td><b>Lambert–Eaton syndrome</b></td><td>Antibodies against presynaptic voltage-gated calcium channels and reduced acetylcholine release are associated with proximal weakness. With repeated effort, acetylcholine at the junction, strength and reflexes may increase. Sensitivity to depolarising and non-depolarising relaxants is increased, and prolonged weakness and respiratory failure may occur. Gastroparesis, orthostatic hypotension and urinary retention accompany it. In men, look for a malignancy, usually small cell lung cancer; in women, besides malignancy, look for sarcoidosis, thyroiditis or collagen-vascular disease. ${K8(1084)}</td><td><a href="#/dersler/klinik/10b">10b</a></td></tr>
      <tr><td><b>Dermatomyositis, polymyositis</b></td><td>Proximal weakness and dysphagia; respiratory and cardiac muscle are frequently involved. Associated with malignancy and collagen-vascular disease. ${K8(1084)}</td><td>Here</td></tr>
      <tr><td><b>Periodic paralysis</b></td><td>Begins in childhood or adolescence. Rest after exertion, sleep, surgery or pregnancy may trigger an attack. There are hypokalaemic and hyperkalaemic forms. Miller notes that sensitivity to relaxants may be increased. Arrhythmia may occur; respiratory muscles are usually spared. Reduce stress and maintain fluid and electrolyte balance and body temperature. ${K8(1084)}</td><td><a href="#/dersler/klinik/10b">10b</a></td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="kl33a-p1">
  <h2>Part I: MTF questions</h2>
  <p class="intro">Assess each statement separately. A referenced explanation appears after each answer.</p>
  <div data-viz="mtf" data-q="kl33a-1"></div>
  <div data-viz="mtf" data-q="kl33a-2"></div>
  <div data-viz="mtf" data-q="kl33a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl33a-p2">
  <h2>Part II: SOE 3</h2>
  <div class="card soe-soru"><span class="tag">Part II · SOE 3 · Clinical anaesthesia</span>
    <h3>Acute abdominal pain and previous operations</h3>
    <p>A patient presenting with colicky abdominal pain, vomiting and severe constipation has a history of several operations. You suspect acute intermittent porphyria. How would you plan the anaesthetic? ${K8(1084)}</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>Consider the diagnosis.</b> Colicky pain, constipation and a history of many operations can be seen in acute intermittent porphyria. ${K8(1084)} Include HAE in the differential diagnosis when it presents initially with abdominal pain. ${K8(1079)}</li>
    <li><b>Investigate.</b> Look for raised ALA and PBG in urine. ${K8(1083)} These findings suggest the types with a risk of neurological sequelae. ${K8(1083)} Record strength, bulbar function and mental state. ${K8(1084)}</li>
    <li><b>Remove triggers.</b> Avoid prolonged fasting. Remember that glucose suppresses ALA synthase. Look for infection and check the patient’s medication list for unsafe drugs. ${K8(1084)}</li>
    <li><b>Choose safe drugs.</b> Propofol, fentanyl, suxamethonium and nitrous oxide are among those reported to be safe; neostigmine and atropine are also on this list. Do not give barbiturates; avoid ketamine. ${K8(1084)}</li>
    <li><b>Consider the airway implications of HAE as well.</b> If the diagnosis turns out to be HAE, do not rely on adrenaline, antihistamines and corticosteroids; keep C1-INH ready and prepare for a difficult airway. ${K8(1079)}</li>
    <li><b>Plan postoperative care.</b> Weakness can progress to bulbar paralysis, so assess muscle strength before extubation. ${K8(1084)}</li>
  </ol>
  <div class="note"><b>Draw.</b> Draw the pathway from ALA to protoporphyrin; mark the four blocks and write beneath each one the urinary finding and whether there are neurological sequelae. Place a plus above ALA synthase for drug induction and a minus for glucose. ${K8('1083–1084')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) What would you prepare for vascular access, the airway and the right heart in a patient with systemic sclerosis? ${K8(1018)} (2) Which atlantodental measurement requires consultation in RA? ${K8(1016)} (3) In which connective tissue diseases would you think of selective IgA deficiency? ${K8(1079)} (4) Why might a prolonged aPTT in lupus not mean a bleeding tendency? ${K8(1017)}</div>
</section>

<section class="wrap blk ders-sec" id="kl33a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In acute porphyria, ALA or PBG may be raised in urine. ${K8(1083)} Avoid barbiturates. Propofol is reported to be safe. Glucose suppresses ALA synthase. ${K8(1084)}</li>
    <li>HAE is mediated by bradykinin; adrenaline, antihistamines and corticosteroids are often insufficient. Give prophylaxis before elective surgery. ${K8(1079)}</li>
    <li>Consider selective IgA deficiency in RA, Sjogren syndrome or SLE. ${K8(1079)} In systemic mastocytosis, keep anaphylaxis treatment ready. ${K8(1079)}</li>
    <li>Cystic fibrosis is autosomal recessive. Assess respiratory, hepatic and nutritional status, ensure clearance of secretions before surgery and treat infection. ${K8(996)}</li>
    <li>In RA, an anterior atlantodental interval &gt; 9 mm or a posterior interval &lt; 14 mm calls for consultation. ${K8(1016)} In advanced kyphosis, mask ventilation and laryngoscopy are difficult. With severe spinal involvement, a neuraxial block often fails. ${K8(1017)}</li>
    <li>In SLE, a prolonged aPTT does not exclude thrombosis. ${K8(1017)} In systemic sclerosis, think first of pulmonary hypertension, then of mouth opening, reflux and vascular access. ${K8(1018)}</li>
    <li>In Marfan syndrome, look for a diastolic murmur. In Ehlers–Danlos type IV, be prepared for rupture of vessels and viscera. ${K8(1018)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="33a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/32c">← Perioperative visual loss (POVL): retinal ischaemia, ischaemic optic neuropathy and the ASA prevention guideline</a>
    <a href="#/dersler/klinik/33b">Next: Rare haematological disorders (haemolytic anaemias, ITP/TTP/HIT, haemophilia/vWD) and toxic effects of cancer chemotherapy and radiotherapy →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl33a-1'] = soru(1, 'Regarding anaesthesia in patients with porphyria:', 'K8 C1 B32 · Porphyrias', [
    { t: 'In porphyria cutanea tarda, porphobilinogen accumulates in urine and neurological sequelae are expected.', d: false, n: 'False. In this type uroporphyrin is found in urine; ALA and PBG are not seen and no neurological sequelae occur. [[K8 C1 s. 1083–1084]]' },
    { t: 'Giving glucose suppresses ALA synthase activity.', d: true, n: 'True. Miller states that this suppression can help prevent or terminate an attack. [[K8 C1 s. 1084]]' },
    { t: 'In acute porphyria, carbamazepine is among the drugs considered unsafe.', d: true, n: 'True. Like phenytoin, valproic acid and primidone, carbamazepine is not considered safe. [[K8 C1 s. 1084]]' },
    { t: 'In acute porphyria, only long-acting barbiturates are unsafe.', d: false, n: 'False. All types of barbiturates are in the unsafe group. [[K8 C1 s. 1084]]' },
    { t: 'Fasting and infection can predispose to an acute attack.', d: true, n: 'True. An attack can develop during infection, fasting and menstruation. [[K8 C1 s. 1084]]' }
  ]);

  VERI.sorular['kl33a-2'] = soru(2, 'Regarding immunodeficiencies, mastocytosis and cystic fibrosis:', 'K8 C1 B31–32 · Immunodeficiency and cystic fibrosis', [
    { t: 'In hereditary angioedema due to C1 inhibitor deficiency, the cause of the oedema is excessive bradykinin production.', d: true, n: 'True. C1 inhibitor deficiency or dysfunction increases bradykinin levels and vascular permeability. [[K8 C1 s. 1079]]' },
    { t: 'In an attack of hereditary angioedema, fresh frozen plasma is the first-choice treatment.', d: false, n: 'False. Because it can theoretically worsen the attack, it is used only if no other treatment is available. [[K8 C1 s. 1079]]' },
    { t: 'In selective IgA deficiency, recurrent infections involve only the respiratory tract.', d: false, n: 'False. The gastrointestinal tract can also be involved. Diarrhoea or malabsorption may occur. [[K8 C1 s. 1079]]' },
    { t: 'Cystic fibrosis is inherited in an autosomal dominant manner.', d: false, n: 'False. Cystic fibrosis is an autosomal recessive disease. [[K8 C1 s. 996]]' },
    { t: 'Systemic mastocytosis should be considered a risk factor for perioperative anaphylactic reactions.', d: true, n: 'True. Miller lists mastocytosis together with factors such as hereditary angioedema and spina bifida. [[K8 C1 s. 1079]]' }
  ]);

  VERI.sorular['kl33a-3'] = soru(3, 'Regarding preoperative assessment in connective tissue diseases:', 'K8 C1 B31 · Musculoskeletal and connective tissue diseases', [
    { t: 'In rheumatoid arthritis, an anterior atlantodental interval exceeding 9 mm requires neurology or neurosurgery consultation.', d: true, n: 'True. The same consultation is required if the posterior interval is less than 14 mm. [[K8 C1 s. 1016]]' },
    { t: 'In rheumatoid arthritis, cervical subluxation is proportional to the duration and severity of the disease.', d: false, n: 'False. Duration, severity and symptoms are not related to cervical subluxation. [[K8 C1 s. 1016]]' },
    { t: 'In a lupus patient with antiphospholipid antibodies, there is a predisposition to thrombosis even though the aPTT is prolonged.', d: true, n: 'True. In these patients pulmonary embolism, stroke and recurrent venous or arterial thrombosis may occur. [[K8 C1 s. 1017]]' },
    { t: 'In systemic sclerosis, pulmonary hypertension is the leading cause of death.', d: true, n: 'True. It is also associated with increased perioperative risk. [[K8 C1 s. 1018]]' },
    { t: 'In Marfan syndrome, if a diastolic murmur is heard, echocardiography and a chest X-ray are requested.', d: true, n: 'True. The murmur suggests aortic regurgitation and calls for these two investigations. [[K8 C1 s. 1018]]' }
  ]);
})();
