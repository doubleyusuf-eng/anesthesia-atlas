VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl39a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['aday', 'Candidate and matching'],
    ['sdbh', 'The burden of ESRD'],
    ['kah', 'CAD screening'],
    ['gun', 'Day of surgery and induction'],
    ['greft', 'From clamp to reperfusion'],
    ['dgf', 'The graft makes no urine'],
    ['nakildisi', 'Non-transplant surgery'],
    ['turler', 'SPK, PAK, PTA'],
    ['phazirlik', 'Pancreas candidate'],
    ['drenaj', 'Pancreas surgery'],
    ['glukoz', 'Glucose and the clamp'],
    ['kayip', 'After pancreas transplantation'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/39a'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 39 · Lesson 39a · Miller supplement',
    baslik: 'Renal transplantation in depth (DGF, non-transplant surgery) and pancreas / simultaneous pancreas–kidney (SPK) transplantation',
    lede: `Two priorities in kidney transplantation are to detect silent coronary disease preoperatively and maintain graft perfusion pressure at clamp release. ${K8('400, 404')} Pancreas transplantation adds a third: the graft may release insulin within minutes, and glucose management must be reassessed. ${K8('411–412')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl39a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl39a-aday">
  <h2>Who is the candidate, and where does the organ come from?</h2>
  <p class="intro">The kidney is the most frequently transplanted organ. ${K8(400)} End-stage renal disease (ESRD) of any cause is an indication for transplantation. ${K8(403)} In the period the book covers, recipients are older than in the past and have more chronic conditions. ${K8(400)}</p>
  ${sekil('neden', 'Diabetes accounts for a growing proportion of patients on the waiting list', `USA, adult waiting list. ${K8(403)} The points are approximate values read from the curve. ${K8(403)}`)}
  <p>In young patients glomerular, congenital and polycystic diseases predominate. ${K8(403)} In the USA the most common causes are hypertensive and diabetic nephropathies. ${K8(403)} Graft failure is also a growing indication: in 2015, 16% of candidates on the list were waiting for a repeat transplant. ${K8(403)}</p>

  <h3>Supply lags behind demand</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Measure</th><th>Value in the book</th></tr></thead>
    <tbody>
      <tr><td>Organ transplants, world 2015 / USA 2016</td><td>126,670 / 33,610 ${K8(400)}</td></tr>
      <tr><td>Kidney transplants as a proportion of all transplants, world 2015 / USA 2016</td><td>67% / 56.7% ${K8(401)}</td></tr>
      <tr><td>Kidney–pancreas / pancreas alone, USA 2016</td><td>2.4% / 0.6% ${K8(401)}</td></tr>
      <tr><td>ESRD, USA end of 2015</td><td>703,243 patients (3.4% increase on the previous year); 30% have a functioning graft ${K8(402)}</td></tr>
      <tr><td>Kidney transplants, USA 2016</td><td>19,060; deceased donors accounted for the increase, with about 5000 living donors a year ${K8('402–403')}</td></tr>
      <tr><td>Kidney waiting list, USA 2016</td><td>30,869 patients added, 33,291 patients removed ${K8(402)}</td></tr>
      <tr><td>1-year deceased-donor kidney graft survival</td><td>&gt;90% in the USA, Europe, Canada and Australia/New Zealand ${K8(403)}</td></tr>
    </tbody>
  </table></div>
  <p>The source of donors varies by country: many countries in Africa and Asia rely only on living donation, while some European countries rely mainly on deceased donors. ${K8(402)} Five-year graft survival of a kidney from a deceased donor is slightly better in Europe, Canada and Australia/New Zealand than in the USA; the reason is not fully known. ${K8(403)} Ways to close the gap are as follows:</p>
  <ul>
    <li><strong>Living donor:</strong> graft survival is better than with deceased donors. ${K8(403)} In <strong>paired exchange</strong>, two incompatible donor–recipient pairs swap kidneys to form two compatible pairs. ${K8(403)}</li>
    <li><strong>Expanded-criteria donor:</strong> marginal grafts retrieved after brain death, and donation after circulatory death. ${K8(400)} Graft perfusion techniques improve outcomes with marginal organs. ${K8(400)}</li>
    <li><strong>Allocation policy:</strong> the 2014 US system increased access for minority groups, patients with blood group B, highly sensitised patients and those on dialysis for a long time. ${K8(403)} In the first 18 months the number of transplants rose by 7%. ${K8(403)} In highly sensitised patients the transplant rate increased fourfold in one year; 6-month graft survival in the sensitised group stayed the same as in the previous 11 years. ${K8('403, 409')}</li>
  </ul>

  <h3>The decision to list</h3>
  <p>The committee includes a nephrologist, a transplant surgeon, a psychiatrist, a dietitian and a social worker. ${K8(401)} Three questions are asked: Is there an indication for transplantation? Does a comorbidity prevent transplantation? Can the patient, mentally and socially, tolerate high-risk surgery, rehabilitation and long-term immunosuppression? ${K8(401)} The anaesthetist is consulted about the following candidates: ${K8(401)}</p>
  <ul>
    <li>significant cardiovascular or respiratory disease, or multiple organ failure ${K8(401)}</li>
    <li>poor nutrition and functional status ${K8(401)}</li>
    <li>a vascular access problem or a known anaesthetic risk ${K8(401)}</li>
  </ul>
  <p>Conditions that some centres regard as contraindications to abdominal organ transplantation: severe coronary artery disease (CAD), moderate–severe pulmonary hypertension, metastatic disease, uncontrolled intracranial hypertension and untreated sepsis. ${K8('401–402')} Alcohol or substance use and a lack of social support that would impair adherence to treatment are psychosocial barriers. ${K8(402)} Age alone is generally not a barrier; the comorbidities that accumulate with age are. ${K8(402)} After transplantation, survival is low in a critically ill patient who needs life support, vasopressors or dialysis. ${K8(401)}</p>

  <h3>Matching has three steps</h3>
  <ol>
    <li><strong>ABO</strong> blood group compatibility is determined. ${K8(408)}</li>
    <li>Human leucocyte antigen (<strong>HLA</strong>) profiles are compared. ${K8('408–409')} Rejection is initiated by the recipient's immune system when it recognises mismatched HLA; graft loss in a mismatched kidney is still higher despite modern immunosuppression. ${K8('408–409')}</li>
    <li><strong>Crossmatch:</strong> before surgery the recipient's blood is mixed with donor cells and tested for antibodies against donor antigens. ${K8(408)}</li>
  </ol>
  <p>With a deceased donor, the HLA profiles of the candidates are compared to find the best match. ${K8(409)} With a living donor, HLA matching is completed long before surgery. ${K8(409)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39a-sdbh">
  <h2>How does ESRD affect surgical risk?</h2>
  <p class="intro">The organ effects of uraemia and dialysis were covered in <a href="#/dersler/klinik/11b">11b</a>. The heart comes first: 35–40% of deaths in haemodialysis patients are cardiovascular. ${K8('403–404')}</p>
  ${sekil('pht', 'How do fistula flow and uraemia raise pulmonary pressure?', `The flows are schematic; the source gives no numbers for this relationship. ${K8(405)}`)}
  <p>In one series, up to 40% of dialysis patients had occult pulmonary hypertension. ${K8(405)} It is associated with reduced survival, so it should be looked for; it may regress after transplantation. ${K8(405)}</p>
  <div class="cols">
    <div class="card">
      <h3>Heart and vessels</h3>
      <ul>
        <li>Atherosclerosis is accelerated; coronary, cerebral and peripheral vessels are involved. ${K8(404)} As the glomerular filtration rate (GFR) falls, the risk of cardiac death rises. ${K8(404)}</li>
        <li>The two most common echo findings are concentric left ventricular hypertrophy and diastolic dysfunction. ${K8(404)} A volume load unmasks diastolic failure. ${K8(404)}</li>
        <li>Dilated cardiomyopathy, pericarditis and effusion may also be seen. ${K8(404)}</li>
        <li>Hypertension may be the cause of ESRD in 30% of patients; it may also be the result, through hyperreninaemia, hypervolaemia and renovascular changes. ${K8(404)}</li>
        <li><strong>Cardiorenal syndrome:</strong> failure of one organ impairs the other. ${K8(404)} Transplantation can reverse systolic dysfunction, ventricular dilatation and hypertrophy. ${K8(404)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Rhythm and stroke</h3>
      <ul>
        <li>Atrial fibrillation is present in about 27% of haemodialysis patients; it is associated with stroke, heart failure and haemodynamic deterioration. ${K8(404)}</li>
        <li>The risk of stroke in ESRD is about 50% higher than in the general population. ${K8(404)} The decision on anticoagulation is difficult in these patients. ${K8(404)}</li>
        <li>The most serious electrolyte disturbance is hyperkalaemia. ${K8(403)} The acidosis is an anion-gap acidosis due to accumulation of organic acids. ${K8(403)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Bleeding and clotting together</h3>
      <ul>
        <li>Platelet activity, adhesion and aggregation are reduced. ${K8(404)}</li>
        <li>In the same patient fibrinogen is high and antithrombin is low; acquired thrombophilia and endothelial changes also occur. ${K8(404)} Deep vein thrombosis, pulmonary embolism, and fistula and catheter thrombosis are seen. ${K8(404)}</li>
        <li>Most of these changes improve after transplantation. ${K8(404)}</li>
        <li>The anaemia due to erythropoietin deficiency is normochromic and normocytic; iron deficiency, inflammation and bone marrow fibrosis make it worse. ${K8(404)} The book reports that haemoglobin of 11–12 g/dL can be reached with erythropoiesis-stimulating drugs and iron. ${K8(404)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Stomach and nerves</h3>
      <ul>
        <li>The stomach may be full regardless of when the patient last ate. ${K8(404)} Dyspepsia is present in 50–70% of haemodialysis patients; diabetes and obesity delay emptying further. ${K8(404)}</li>
        <li>In dialysis patients peripheral neuropathy occurs in 90% and autonomic dysfunction in about 50%: orthostatic hypotension, arrhythmia, gastric dysmotility. ${K8(404)}</li>
        <li>Asterixis, seizures and mental impairment are rare with regular dialysis. ${K8(404)} The most effective treatment of neurological findings is transplantation. ${K8(404)}</li>
      </ul>
    </div>
  </div>
  <div class="note"><b>Atlas note.</b> The book states that production of von Willebrand factor and factor VIII is reduced in uraemia. ${K8(404)} In uraemia, platelet function may be impaired while von Willebrand factor and factor VIII levels may be high.</div>
</section>

<section class="wrap blk ders-sec" id="kl39a-kah">
  <h2>How do you screen for silent coronary disease?</h2>
  <p class="intro">The main aim of cardiac assessment is to detect occult ischaemic heart disease. ${K8(404)} The general algorithm looks at functional capacity, whereas the transplant statement looks at the number of risk factors. ${K8(405)} The two approaches may lead to different decisions for the same patient. ${K8(405)}</p>
  ${sekil('tarama', 'The same candidate, two guidelines: is testing indicated?', K8(405))}
  <div class="cols">
    <div class="card">
      <h3>2014 ACC/AHA: non-cardiac surgery</h3>
      <p>CAD or risk factors, clinical and surgical risk, and functional capacity are assessed step by step. ${K8(405)} In the algorithm the book reports, if capacity is 4–10 METs or &gt;10 METs, no further testing is advised. ${K8(405)} If &lt;4 METs or unknown, ischaemia testing may be considered. ${K8(405)} Details: <a href="#/dersler/klinik/03a">03a</a>.</p>
    </div>
    <div class="card">
      <h3>2012 AHA/ACC: transplant candidate</h3>
      <p>Regardless of functional status, non-invasive testing is considered if <strong>three or more</strong> of the following eight factors are present: ${K8(405)}</p>
      <ul>
        <li>known cardiovascular disease, diabetes, hypertension, dyslipidaemia ${K8(405)}</li>
        <li>dialysis &gt;1 year, age &gt;60, tobacco use, left ventricular hypertrophy ${K8(405)}</li>
      </ul>
    </div>
  </div>
  <h3>Why can the metabolic equivalent (MET) be misleading?</h3>
  <p>Most ESRD patients cannot exercise anyway because of deconditioning. ${K8(405)} Low exercise capacity in METs is not specific to cardiac disease. ${K8(405)} Kidney failure itself is a risk factor for CAD. ${K8(405)} Symptoms are also unreliable: in acute myocardial infarction, chest pain was present in 44% of dialysis patients and 68% of those not on dialysis. ${K8(405)} Of asymptomatic candidates with ischaemia shown on non-invasive testing, only a small proportion could have been picked up by the 2014 guideline. ${K8(405)}</p>
  <h3>Limitations of ischaemia tests</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Test</th><th>Problem in ESRD</th></tr></thead>
    <tbody>
      <tr><td>Myocardial perfusion imaging</td><td>In diabetics the response to coronary vasodilators is reduced; false negatives ${K8(405)}</td></tr>
      <tr><td>Dobutamine stress echocardiography</td><td>Chronotropic incompetence prevents the target heart rate being reached ${K8(405)}</td></tr>
      <tr><td>Stress echocardiography</td><td>Left ventricular hypertrophy masks paradoxical wall motion ${K8(405)}</td></tr>
    </tbody>
  </table></div>
  <p>The book states that non-invasive testing may also be considered in asymptomatic candidates with multiple CAD risk factors. ${K8(405)} A positive test gives prognostic information. ${K8(405)} Inducible ischaemia or myocardial damage markedly increases the risk of cardiac death. ${K8(405)} There is no single validated standard approach; history, signs of heart disease, functional status and risk factors are assessed stepwise. ${K8(405)}</p>
  <ul>
    <li><strong>ECG:</strong> a suitable starting test in most candidates, especially those aged &gt;40. ${K8(405)} It should be recorded if there is known CAD, peripheral vascular disease or cardiac symptoms. ${K8(405)}</li>
    <li><strong>Transthoracic echo:</strong> suitable for most candidates; it shows structure, function of both ventricles and pulmonary pressure. ${K8(405)} Right heart catheterisation may be needed in severe pulmonary hypertension. ${K8(405)}</li>
    <li><strong>While waiting on the list:</strong> routine periodic testing is not recommended in asymptomatic patients. ${K8(406)} In known heart disease regular evaluation is done, but its frequency is not defined. ${K8(406)}</li>
  </ul>
  <div class="note"><b>Atlas note.</b> The 2014 ACC/AHA guideline reported by the book ${K8(405)} has been replaced by the 2024 AHA/ACC guideline. Stress testing may be considered in selected patients with low or unknown capacity and high perioperative risk if the result would change management.</div>
</section>

<section class="wrap blk ders-sec" id="kl39a-gun">
  <h2>Day of surgery: potassium, dry weight, full stomach</h2>
  <p class="intro">A deceased-donor kidney tolerates about 24 hours of cold ischaemia. ${K8(404)} For this reason transplantation is considered urgent; with a living donor, there is time for detailed evaluation. ${K8(404)} The time given by K7 and the basics of transplantation: <a href="#/dersler/klinik/12b">12b</a>.</p>
  ${sekil('potasyum', 'How does potassium change after suxamethonium?', `The rise and its duration are taken from K8. ${K8(406)} The curve is schematic, and the 5.5 mEq/L line is for judging the baseline value. ${K8(406)}`)}

  <h3>Checklist</h3>
  <ul>
    <li><strong>Dialysis:</strong> continue the usual schedule and dialyse immediately before surgery if possible. ${K8(406)}</li>
    <li><strong>Laboratory:</strong> electrolytes, full blood count, platelets. ${K8(406)} If potassium is high, especially with ECG changes, consider postponing surgery or urgent dialysis. ${K8(406)}</li>
    <li><strong>Volume:</strong> compare today's weight with dry weight. ${K8(406)} If it is higher there is a risk of overload and congestive failure; signs of overload require urgent dialysis. ${K8(406)} Orthostatic changes, hypotension at rest and tachycardia may indicate severe hypovolaemia. ${K8(406)}</li>
    <li><strong>Glucose:</strong> check glucose on the day of surgery, stop oral antidiabetic drugs and, in severe hyperglycaemia, start insulin with serial glucose measurements. ${K8(406)} The target reported by K8 is 110–160 mg/dL, and the threshold for starting insulin is &gt;180 mg/dL. ${K8(406)} Tight control has not been shown to benefit transplantation; there is a risk of hypoglycaemia. ${K8(406)}</li>
    <li><strong>Blood:</strong> crossmatched red cells are made ready. ${K8(406)} Major bleeding is not common but, because large vessels are opened, it can be sudden and catastrophic. ${K8(406)}</li>
    <li><strong>Heart:</strong> in known heart disease or a change in symptoms, look at the ventricles, valves and pericardium with bedside ultrasound. ${K8(406)}</li>
    <li><strong>Drugs:</strong> there is little transplant-specific data for β-blockers, statins, α<sub>2</sub>-agonists, calcium channel blockers and ACE inhibitors; general ACC/AHA recommendations are followed. ${K8(406)} The patient is told which drug to take. ${K8(406)} In deceased-donor transplantation, urgency limits the time left to plan preoperative antihypertensive treatment. ${K8(406)}</li>
  </ul>

  <h3>Induction</h3>
  <p>The preferred method is general anaesthesia with tracheal intubation; because of the aspiration risk, rapid sequence induction is used. ${K8(406)} A non-particulate oral antacid and an intravenous H<sub>2</sub> blocker may be considered beforehand. ${K8(406)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Option</th><th>When, and how?</th></tr></thead>
    <tbody>
      <tr><td>Suxamethonium</td><td>If potassium is within the normal range (generally &lt;5.5 mEq/L) it can be used at the standard dose. ${K8(406)} The rise is 0.5–1.0 mEq/L and lasts 10–15 min; the same as in a patient with normal kidneys. ${K8(406)}</td></tr>
      <tr><td>Rocuronium 0.8–1.2 mg/kg IV</td><td>Use for modified rapid sequence induction if hyperkalaemia or another contraindication precludes suxamethonium. ${K8(406)} Its effect is prolonged. ${K8(406)}</td></tr>
    </tbody>
  </table></div>
  <p>With propofol induction, intubating conditions with the two are similar (a meta-analysis of 26 studies). ${K8(406)} In a chronically hypertensive patient the response to laryngoscopy may be exaggerated; a short-acting agent or an opioid is titrated. ${K8(406)} From intubation to incision, conversely, hypotension may develop, especially in a patient who is hypovolaemic after dialysis or is taking a renin–angiotensin blocker. ${K8(406)}</p>

  <h3>Monitoring and vascular access</h3>
  <ul>
    <li>In a young, healthy recipient standard non-invasive monitoring may be enough. ${K8(407)} An arterial catheter is useful in uncontrolled hypertension, CAD or heart failure. ${K8(407)}</li>
    <li>A radial catheter is placed on the side <strong>opposite</strong> the fistula. ${K8(407)} Even so, weigh whether it could jeopardise a future fistula site. ${K8(407)}</li>
    <li><strong>Femoral arterial catheterisation on the graft side is contraindicated:</strong> a haematoma or thrombosis impairs the graft. ${K8(407)}</li>
    <li>Central venous pressure does not reliably show fluid responsiveness. ${K8(407)} A central line is useful for fluids, immunosuppressants, vasoactive drugs, sampling and, in a patient without a fistula or dialysis catheter, urgent dialysis through a suitable catheter; many centres do not place one routinely. ${K8(407)}</li>
    <li>In advanced CAD, ventricular dysfunction or pulmonary hypertension, a pulmonary artery catheter or transoesophageal echo may be considered. ${K8(407)}</li>
    <li>Wide-bore venous access is essential. ${K8(407)} Fistulas and central vein thrombosis can make the attempt difficult. ${K8(407)}</li>
  </ul>

  <h3>Maintenance</h3>
  <p>Drug choice in impaired renal function is in <a href="#/dersler/klinik/11a">11a</a> and <a href="#/dersler/klinik/11c">11c</a>. Summary for transplantation:</p>
  <ul>
    <li><strong>Volatile:</strong> desflurane and isoflurane are not nephrotoxic. ${K8(407)} Despite concerns about fluoride and compound A, sevoflurane has not been shown to be harmful in renal failure; it is a reasonable choice. ${K8(407)}</li>
    <li><strong>Opioid:</strong> fentanyl, sufentanil, alfentanil and remifentanil are suitable. ${K8(407)} Active metabolites of morphine, oxycodone and pethidine (meperidine) accumulate. ${K8(407)}</li>
    <li><strong>Muscle relaxant:</strong> cisatracurium is preferred. ${K8(407)} The effects of vecuronium and rocuronium are prolonged, and pancuronium is avoided. ${K8(407)} Recovery is variable with every drug; the block is monitored closely. ${K8(407)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-greft">
  <h2>From clamp to reperfusion: pressure keeps the graft alive</h2>
  <p class="intro">When the clamp is released, perfusion of the graft depends on the recipient's arterial pressure. ${K8('407–408')} Hypotension reduces graft perfusion, accelerates ischaemic injury and contributes to vascular thrombosis. ${K8('407–408')}</p>
  ${sekil('greft', 'Vein, artery, clamp release, ureter: what flows at which step?', `Pressure, flow, urine volume and drug responses are schematic. ${K8('407–408')}`)}
  <ol>
    <li><strong>Incision:</strong> 20–25 cm, curved, from the pubic symphysis to above the anterior superior iliac spine. ${K8(407)} The graft is placed extraperitoneally in the right or left iliac fossa. ${K8(407)} The right side is usually chosen. ${K8(407)} An exaggerated haemodynamic response may occur at incision and dissection; analgesia, depth and relaxation are titrated. ${K8(407)}</li>
    <li><strong>Before clamping</strong> heparin may be given. ${K8(407)}</li>
    <li><strong>Vein first:</strong> the external iliac vein is clamped and the renal vein is anastomosed end-to-side. ${K8(407)} <strong>Then the artery:</strong> end-to-side to the external iliac artery. ${K8(407)}</li>
    <li><strong>During the anastomosis</strong> volume is replaced with a balanced crystalloid. ${K8(407)} The book describes the use of furosemide and mannitol before reperfusion to stimulate diuresis. ${K8(407)} Mannitol, together with adequate volume, reduces the likelihood of acute tubular necrosis. ${K8(407)}</li>
    <li><strong>The clamp is released:</strong> additional volume may be needed. ${K8('407–408')} Rarely there is acute bleeding and transfusion is needed. ${K8('407–408')}</li>
    <li><strong>The ureter</strong> is sutured to the bladder. ${K8(408)} The bladder is filled with antibiotic saline through a three-way Foley catheter; a temporary stent may be placed. ${K8(408)}</li>
  </ol>
  <h3>Hypotension at reperfusion</h3>
  <p>According to the book, when the volatile anaesthetic dose is reduced and intravascular volume is increased, perfusion improves in most patients. ${K8(408)} K8 states that adrenergic vasopressors are generally avoided because of concern about renal vasoconstriction. ${K8(408)} If there is no response to fluid, cardiac output may need to be increased, especially in a high-risk patient. ${K8(408)} Invasive monitoring is valuable. ${K8(408)} An inotrope may be needed, but there is no consensus on which one to prefer. ${K8(408)}</p>
  <h3>Emergence</h3>
  <ul>
    <li>Maintain the block until the fascia is closed; straining and coughing can disrupt the graft and anastomoses. ${K8(408)}</li>
    <li>Monitor the block and reverse it fully. ${K8(408)} Sugammadex is effective in ESRD; its complex is excreted by the kidney, clearance is reduced, and it can be removed by dialysis. ${K8(408)} The book notes that its safety in this group has not yet been shown. ${K8(408)}</li>
    <li>The stomach is still regarded as full: extubate when the patient is awake enough to protect the airway. ${K8(408)} Emergence may be delayed; the response to opioids and sedatives may be exaggerated. ${K8(408)} Titrate a short-acting drug to control the hypertensive response. ${K8(408)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-dgf">
  <h2>The graft makes no urine: delayed function or a correctable cause?</h2>
  <p class="intro">Monitor early graft function using urine output. ${K8(408)} Investigate any sudden fall promptly. ${K8(408)}</p>
  ${sekil('idrar', 'Where was the flow interrupted?', `Urine output and blood flow are shown qualitatively. ${K8('407–408')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Site of the problem</th><th>Cause</th><th>Initial management</th></tr></thead>
    <tbody>
      <tr><td>Prerenal</td><td>Hypovolaemia, low perfusion ${K8(408)}</td><td>Aggressive volume resuscitation; invasive monitoring if needed ${K8(408)}</td></tr>
      <tr><td>The graft itself</td><td>Ischaemic injury, acute tubular necrosis ${K8('407–408')}</td><td>Maintain perfusion pressure ${K8(408)}</td></tr>
      <tr><td>Vessel</td><td>Vascular thrombosis ${K8(408)}</td><td>Rapid assessment; it is a surgical complication ${K8(408)}</td></tr>
      <tr><td>Postrenal</td><td>Technical problem at the ureteric anastomosis ${K8(408)}</td><td>Early surgical exploration may be needed ${K8(408)}</td></tr>
    </tbody>
  </table></div>
  <div class="note"><b>Atlas note.</b> In this chapter the book links delayed graft function to hyperglycaemia after reperfusion for the pancreas. ${K8(412)} For the kidney, the common definition is the need for dialysis within the first week after transplantation (delayed graft function, DGF).</div>
  <h3>The postoperative picture</h3>
  <ul>
    <li>Surgical complications are vascular thrombosis, wound haematoma and infection. ${K8(408)} Cardiovascular, pulmonary and gastrointestinal problems also develop; in one centre the 90-day rate of serious complications is 15%. ${K8(408)}</li>
    <li>After extubation, close monitoring is needed in the recovery unit. ${K8(408)} In advanced heart or lung disease intensive care may be needed. ${K8(408)} The ICU admission rate was 6% in one centre, much lower than after liver and kidney–pancreas transplantation. ${K8(408)} The mortality of those admitted is higher than that of other ICU patients. ${K8(408)}</li>
    <li>Chronic pain and opioid dependence can make analgesia difficult. ${K8(408)} Pain is highly variable; 40–60% of dialysis patients already have chronic pain. ${K8(408)} Patient-controlled analgesia with a synthetic opioid that has no active metabolite is usually started in the recovery unit and continues for 24–48 hours. ${K8(408)} Most opioids need a dose reduction. ${K8(408)}</li>
    <li>Epidural analgesia has been found effective, but concern about uraemic coagulopathy and hypotension limits its use. ${K8(408)} Randomised studies of the transversus abdominis plane block are inconsistent. ${K8(408)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-nakildisi">
  <h2>A kidney transplant patient is coming for another operation</h2>
  <p class="intro">Even if creatinine looks near normal, GFR is usually low and the effect of drugs excreted by the kidney is prolonged. ${K8(409)}</p>
  ${sekil('gfr', 'How low does graft GFR fall over time?', `A linear decline is assumed; the rate range is from the source, and you choose the starting GFR. ${K8(409)}`)}
  <p>Most patients whose GFR is above 30 mL/min after a successful transplant have stage 2–3 chronic kidney disease. ${K8(409)} The loss is 1.4–2.4 mL/min a year; as the graft deteriorates, mortality increases. ${K8(409)}</p>
  <h3>Five questions before surgery</h3>
  <ol>
    <li><strong>Is the graft working?</strong> Look at the nephrology records and kidney tests. ${K8(409)}</li>
    <li><strong>Is there rejection?</strong> It is recognised by worsening organ function and may increase surgical morbidity. ${K8(409)} <strong>Always exclude it</strong> before non-transplant surgery. ${K8(409)}</li>
    <li><strong>How is the heart?</strong> Transplantation reduces the risk, but cardiovascular disease is still the most common cause of death. ${K8(409)} There is no recommendation specific to transplant recipients; ACC/AHA guides testing. ${K8(409)}</li>
    <li><strong>Is there infection?</strong> The risk of opportunistic and community-acquired infection is continuous; the book reports cytomegalovirus (CMV) infection as the most common. ${K8(409)}</li>
    <li><strong>What else has changed?</strong> The risk of malignancy, anaemia and osteodystrophy is high. ${K8(409)}</li>
  </ol>
  <p>Immunosuppression contributes to new hyperlipidaemia, hypertension and diabetes; pre-existing CAD may progress. ${K8(409)} Among transplant recipients, 92% have hypertension, 66% hyperlipidaemia, 41% diabetes and 38% obesity. ${K8(409)} In data from ten centres, CAD was documented in 20% of those with chronic kidney disease. ${K8(409)}</p>
  <h3>Anaesthetic plan</h3>
  <ul>
    <li>General, regional or local anaesthesia with sedation can be given safely. ${K8(409)}</li>
    <li>If liver and kidney function are adequate, most anaesthetics are safe. ${K8(409)} Do not give nephrotoxic drugs. ${K8(409)}</li>
    <li>K8 recommends CMV-negative blood for a CMV-negative recipient; transmission is rare but preventable. ${K8(409)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-turler">
  <h2>Pancreas transplantation: for whom, and in what order?</h2>
  <p class="intro">A successful pancreas transplant can provide a permanent source of endogenous insulin and normoglycaemia in insulin-dependent diabetes. ${K8('400, 410')} The question that determines the type is whether the patient also needs a kidney. ${K8(410)}</p>
  ${sekil('turler', 'What is placed in the recipient in the four options?', K8('409–412'))}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Type</th><th>For whom?</th><th>90-day graft survival (USA 2016)</th></tr></thead>
    <tbody>
      <tr><td><strong>SPK</strong> simultaneous pancreas–kidney</td><td>Diabetes + ESRD, a candidate suitable for kidney transplantation ${K8(410)}</td><td>92% ${K8(409)}</td></tr>
      <tr><td><strong>PAK</strong> pancreas after kidney</td><td>A diabetic patient who has previously had a kidney transplant ${K8(410)}</td><td>92% ${K8(409)}</td></tr>
      <tr><td><strong>PTA</strong> pancreas transplant alone</td><td>No indication for kidney transplantation. Serious metabolic complications (including hypoglycaemia unawareness) or difficulty continuing insulin therapy in the presence of severe diabetic complications ${K8(410)}</td><td>91% ${K8(409)}</td></tr>
      <tr><td><strong>Islet transplantation</strong></td><td>Not surgical: β cells are infused into the portal vein under sedation and imaging guidance. ${K8(409)} Glycaemic control is poorer. ${K8(409)}</td><td>—</td></tr>
    </tbody>
  </table></div>
  <p>Usually a whole pancreas from a deceased donor is transplanted, and more rarely a distal pancreas from a living donor. ${K8(409)} Matching is as for the kidney: blood group, HLA, and a crossmatch at the time of surgery. ${K8(412)}</p>
  <ul>
    <li><strong>Most recipients have type 1 diabetes.</strong> Rare indications: selected type 2 diabetes, chronic pancreatitis or cystic fibrosis with developing endocrine deficiency, and total pancreatectomy. ${K8(410)}</li>
    <li><strong>Age criteria are becoming less restrictive.</strong> Previously those aged &lt;40 were selected, and survival after SPK was better in patients aged &lt;50. ${K8('410, 412–413')} In new single-centre studies, outcomes are similar at &gt;50; in this group the number of transplants rose from 185 to 240 in 2016 with the increase in recipients with type 2 diabetes. ${K8('410, 412–413')}</li>
    <li><strong>Survival benefit:</strong> SPK reduces CAD complications in the long term. ${K8(410)} In a PTA recipient with normal kidneys, long-term survival is the same as with insulin therapy. ${K8(410)}</li>
    <li><strong>Eye:</strong> in a significant proportion of PTA recipients retinopathy slows or regresses. ${K8(410)}</li>
  </ul>
  <p>The first successful pancreas transplant was in 1966. ${K8(409)} In the USA the number peaked in the early 2000s and then fell. ${K8(409)} In 2016 it rose for the first time in more than ten years, with 1013 transplants (a 7% increase), most of them SPK. ${K8(409)} The reason is probably the opening of a separate SPK list in 2014 and the option of allocating a kidney from the same donor. ${K8(409)} Pancreas candidates have the same priority for the pancreas regardless of transplant type. ${K8(409)} In the USA 957 candidates were added to the list in 2016. ${K8(409)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39a-phazirlik">
  <h2>The pancreas candidate: heart, autonomic nerves, potassium</h2>
  <p class="intro">In preoperative evaluation, the acute and chronic complications of diabetes are sought. ${K8(410)} In people with diabetes compared with those without, CAD develops earlier, symptoms are more often atypical, and mortality after infarction is higher. ${K8(410)}</p>
  ${sekil('otonom', 'How does induction look on the monitor in autonomic neuropathy?', `The traces and the reflex arc are schematic. ${K8('406, 410–411')} The source gives no numbers for the fluctuation. ${K8('406, 410–411')}`)}
  <p>When diabetes, ESRD, heart disease and autonomic neuropathy coexist, heart rate and pressure may fluctuate markedly during induction and intubation. ${K8(411)} During this period the primary aim is haemodynamic stability. ${K8(411)} General perioperative management of diabetes: <a href="#/dersler/klinik/14a">14a</a>.</p>
  <div class="cols">
    <div class="card">
      <h3>Complications of diabetes</h3>
      <ul>
        <li>kidney failure 22%, myocardial infarction 21% ${K8(410)}</li>
        <li>blindness 16%, lower limb amputation 12%, stroke 10% ${K8(410)}</li>
        <li>neuropathy: gastroparesis, paraesthesia, ulcers, orthostatic hypotension, labile pulse and pressure ${K8(410)}</li>
        <li>acute: ketoacidosis, hyperosmolar nonketotic coma, insulin-related hypoglycaemia ${K8(410)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Before surgery</h3>
      <ul>
        <li>Assess all candidates for the presence and severity of CAD. In selected patients, test for ischaemia, assess ventricular function and perform coronary angiography. ${K8(410)} If appropriate, β-blockers and lipid-lowering drugs are continued. ${K8(410)}</li>
        <li>Cold ischaemia is 24 hours at most; the procedure is urgent. ${K8(410)} Focus on new changes such as ketoacidosis and hypoglycaemia. ${K8(410)}</li>
        <li>Record the glucose and the <strong>last insulin dose</strong>. ${K8(410)} During fasting, most patients need a variable-rate insulin infusion. ${K8(410)}</li>
        <li>Perform a cardiopulmonary examination and assess creatinine, potassium and other electrolytes, volume status and trends in blood pressure and pulse rate. ${K8(411)}</li>
        <li>Airway: the data the book reports do not support the view that long-standing diabetes increases the risk of difficult intubation. ${K8(411)} Still, look carefully in cervical arthritis and marked obesity. ${K8(411)}</li>
      </ul>
    </div>
  </div>
  <h3>Anaesthetic set-up</h3>
  <ul>
    <li>Except for islet transplantation, all are done under general anaesthesia with tracheal intubation. ${K8(411)} Because of gastropathy, consider a non-particulate antacid and perform rapid sequence induction. ${K8(411)}</li>
    <li>Invasive monitoring is standard. ${K8(411)} An arterial catheter allows blood pressure monitoring and blood sampling for blood gas and glucose analysis; in severe hypertension or CAD consider placing it <strong>before</strong> induction. ${K8(411)}</li>
    <li>Wide-bore venous access is mandatory. ${K8(411)} A central line may be placed for vasoactive drugs and immunosuppressants; if there is no dialysis catheter, a temporary one serves both for fluids and for postoperative dialysis. ${K8(411)} Central venous pressure does not reliably show fluid responsiveness. ${K8(411)}</li>
    <li>Volatile + opioid + muscle relaxant is a balanced technique; choose drugs that are not renally excreted. ${K8(411)} In SPK, all the rules of kidney transplantation apply. ${K8(411)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-drenaj">
  <h2>Three connections of the graft: artery, vein, exocrine duct</h2>
  <p class="intro">The pancreas comes with a segment of donor duodenum. ${K8('411–412')} The main surgical choice is whether the exocrine secretion drains to the bladder or the bowel. ${K8('411–412')}</p>
  ${sekil('drenaj', 'Bladder and enteric drainage in SPK', `Placement: ${K8(412)} Comparison: ${K8(411)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th></th><th>Bladder drainage</th><th>Enteric drainage</th></tr></thead>
    <tbody>
      <tr><td>Connection</td><td>Duodenal segment to the bladder (duodenocystostomy) ${K8(412)}</td><td>To the bowel; the physiological route ${K8(411)}</td></tr>
      <tr><td>Advantage</td><td><strong>Urinary amylase</strong> can be measured; early rejection can be recognised before glycaemic control deteriorates ${K8(411)}</td><td>The secretion returns to its normal route ${K8(411)}</td></tr>
      <tr><td>Cost</td><td>Urological complications and <strong>metabolic acidosis</strong> ${K8(411)}</td><td>Surgical complications that may lead to graft dysfunction, thrombosis and early rejection ${K8(411)}</td></tr>
      <tr><td>Today</td><td>No difference shown in graft and patient survival ${K8(411)}</td><td>Mostly preferred ${K8(411)}</td></tr>
    </tbody>
  </table></div>
  <p>Pancreatic duct cells secrete bicarbonate (<a href="#/dersler/fizyoloji/64">Physiology 64</a>, [[K1 s. 293]]). With bladder drainage, loss of bicarbonate in the urine through this secretion explains the metabolic acidosis. ${K8(411)} [[K1 s. 293]]</p>
  <ul>
    <li><strong>Incision:</strong> midline. ${K8(411)} Wide retraction demands full muscle relaxation. ${K8(411)} Prolonged abdominal exposure causes substantial third-space fluid losses, which are replaced with crystalloid or colloid. ${K8(411)}</li>
    <li><strong>Artery:</strong> the graft lies in the iliac fossa and is connected to the iliac artery. ${K8(411)}</li>
    <li><strong>Vein:</strong> usually to the iliac vein; the thrombosis rate is low. ${K8(411)} Portal drainage is more physiological, but no clear advantage has been shown. ${K8(411)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-glukoz">
  <h2>When the clamp is released, glucose changes direction</h2>
  <p class="intro">The graft may release insulin a few minutes after reperfusion. ${K8('411–412')} Insulin requirement falls quickly; this time the danger is hypoglycaemia. ${K8('411–412')}</p>
  ${sekil('glukoz', 'Blood glucose with immediate and delayed graft function', `The curves, infusion responses and the time of removal from ice are examples. ${K8('411–412')} The source gives the 200 mg/dL limit and the measurement intervals. ${K8('411–412')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Period</th><th>Measurement</th><th>What to do</th></tr></thead>
    <tbody>
      <tr><td>Until the anastomoses are finished</td><td>At least hourly ${K8(411)}</td><td>Keep blood glucose &lt;200 mg/dL with insulin and dextrose infusions. ${K8(411)} Dextrose prevents ketoacidosis in the early period. ${K8(411)}</td></tr>
      <tr><td>When the pancreas comes off ice</td><td>—</td><td>Some centres stop insulin; if hyperglycaemia occurs after reperfusion, it is restarted. ${K8(411)}</td></tr>
      <tr><td>From reperfusion to the end of surgery</td><td>About every 30 minutes ${K8(411)}</td><td>If falling: prevent hypoglycaemia. ${K8(412)} <strong>Persistent hyperglycaemia</strong> suggests delayed graft function; titrate insulin to keep blood glucose &lt;200 mg/dL. ${K8(412)}</td></tr>
    </tbody>
  </table></div>
  <h3>Circulation as the clamp is released</h3>
  <ul>
    <li><strong>Assess preload:</strong> before the clamp is released, adequate preload and normal arterial pressure are ensured. ${K8(411)}</li>
    <li><strong>Be ready for bleeding:</strong> retroperitoneal and mesocolic collaterals overlooked while the graft was prepared in the cold can bleed severely. ${K8(411)}</li>
    <li><strong>Correct hypotension quickly:</strong> graft perfusion pressure is critical. ${K8(411)} Blood, colloid and vasoactive drugs may be needed. ${K8(411)}</li>
    <li><strong>Is it the myocardium?</strong> If in doubt, intracardiac pressure monitoring or transoesophageal echo guides you. ${K8(411)}</li>
    <li><strong>Measure often:</strong> blood gas, electrolytes, haemoglobin. ${K8(411)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-kayip">
  <h2>What makes the pancreas graft fail?</h2>
  <p class="intro">In the first year the most common cause is a technical complication; in this respect it differs from the kidney. ${K8(412)} After one year the most common cause of long-term loss is rejection. ${K8(412)}</p>
  ${sekil('kayip', 'Early thrombosis, late leak and rejection', `The positions of the events on the timeline are schematic. ${K8(412)}`)}
  <ul>
    <li><strong>Surgical complications</strong> occur in 7–9% of transplants and usually require reoperation. ${K8(412)}</li>
    <li><strong>Graft thrombosis</strong> is the most important early complication: urgent exploration. ${K8(412)} Anticoagulation in its treatment can cause intra-abdominal bleeding. ${K8(412)}</li>
    <li><strong>Late period:</strong> bladder or enteric leak, intra-abdominal sepsis, rejection. ${K8(412)} Rejection is seen in 15–21% of recipients within the first year. ${K8(412)}</li>
  </ul>
  <h3>The first hours</h3>
  <ul>
    <li>Extubation criteria: a fully reversed block, stable haemodynamics, normothermia, a protected airway. ${K8(412)}</li>
    <li>Close monitoring in the recovery unit and intensive care. ${K8(412)} Continue glucose monitoring and immediately check electrolytes, full blood count and arterial blood gases. ${K8(412)} Normovolaemia is maintained. ${K8(412)}</li>
    <li>Ischaemia may be silent: serial troponin and ECG according to age and CAD risk. ${K8(412)}</li>
    <li>In SPK, urine output is monitored separately. ${K8(412)}</li>
    <li>Pain may be severe: opioid, then patient-controlled analgesia. ${K8(412)} An epidural may be suitable; in severe microvascular disease, the risk of hypotension, dilutional coagulopathy and spinal cord hypoperfusion has not been defined. ${K8(412)}</li>
  </ul>
  <h3>A pancreas transplant patient in non-transplant surgery</h3>
  <p>Long-term normoglycaemia is expected. ${K8(413)} Even so, glucose is measured on the day of surgery, and previous surgical complications and rejection episodes are asked about. ${K8(413)} CAD, kidney and vascular disease may progress despite normoglycaemia; the records are reviewed in detail and cardiac evaluation follows the ACC/AHA guideline. ${K8(413)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three five-item true–false questions on kidney transplantation, surgery after transplantation and pancreas transplantation.</p>
  <div data-viz="mtf" data-q="kl39a-1"></div>
  <div data-viz="mtf" data-q="kl39a-2"></div>
  <div data-viz="mtf" data-q="kl39a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl39a-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A candidate with type 1 diabetes and ESRD, receiving haemodialysis, is called in for a deceased-donor SPK transplant. ${K8('405, 410–411')} Take into account autonomic neuropathy and the possibility of silent ischaemia. ${K8('405, 410–411')} How do you assess the patient, and how do you manage the anaesthesia and reperfusion?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Urgency and indication:</strong> SPK because of diabetes + ESRD. ${K8('404, 410')} The cold ischaemia limit is about 24 hours; I focus on recent changes. ${K8('404, 410')}</li>
    <li><strong>Heart:</strong> absence of chest pain does not exclude CAD, and low capacity is not specific. ${K8('405, 410')} At listing, non-invasive testing may be considered if at least three of the eight factors in the 2012 statement are present. ${K8('405, 410')} In the records I look for ECG, echo, previous tests and pulmonary pressure. ${K8('405, 410')}</li>
    <li><strong>On the day:</strong> potassium, ECG, dry weight, last dialysis, glucose, last insulin dose, crossmatched blood. ${K8('406, 410–411')} In hyperkalaemia, especially with ECG changes, I consider postponement or urgent dialysis. ${K8('406, 410–411')} Signs of volume overload require urgent dialysis. ${K8('406, 410–411')}</li>
    <li><strong>Monitoring:</strong> if there is a fistula, a radial arterial catheter in the opposite arm, before induction in CAD or severe hypertension; avoid the femoral artery on the graft side; wide-bore venous access, and a central line if needed. ${K8('407, 411')}</li>
    <li><strong>Induction:</strong> non-particulate antacid, rapid sequence induction. ${K8('406, 411')} If potassium is normal (generally &lt;5.5 mEq/L) and there is no contraindication, suxamethonium may be considered. ${K8('406, 411')} Alternatively rocuronium 0.8–1.2 mg/kg IV can be used. ${K8('406, 411')} In autonomic neuropathy I am ready for fluctuations. ${K8('406, 411')}</li>
    <li><strong>Before and after clamp release:</strong> adequate preload, normal pressure. ${K8('408, 411')} If hypotension develops, I reduce the volatile anaesthetic dose, give fluids and look for bleeding and myocardial dysfunction. ${K8('408, 411')}</li>
    <li><strong>Glucose:</strong> at least hourly before reperfusion and about every 30 minutes afterwards; target &lt;200 mg/dL. ${K8('411–412')} A rapid fall suggests the graft is working, and persistent hyperglycaemia suggests delayed function. ${K8('411–412')}</li>
    <li><strong>Afterwards:</strong> intensive care, urine and glucose monitoring, serial troponin/ECG according to age and CAD risk, vigilance for graft thrombosis. ${K8(412)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the glucose curve on a time axis; mark the clamp release, the measurement intervals and the 200 mg/dL line. ${K8('411–412')} Draw separate curves for immediate and delayed graft function. ${K8('411–412')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) Urine output ceases immediately after transplantation; what do you check, in order? ${K8(408)} (2) What are the benefit and cost of bladder drainage compared with enteric drainage? ${K8(411)} (3) A kidney transplant patient comes for non-transplant surgery; which two questions must you answer preoperatively before starting? ${K8(409)} (4) At kidney reperfusion, what do you do before giving a vasopressor, and why? ${K8(408)}</div>
</section>

<section class="wrap blk ders-sec" id="kl39a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In kidney transplant candidates, CAD may be silent and functional capacity in METs may be misleading. ${K8(405)} According to the 2012 statement, if at least three of the eight risk factors are present, non-invasive testing is considered regardless of functional status. ${K8(405)}</li>
    <li>On the day of surgery assess potassium, dry weight and aspiration risk. ${K8(406)} Suxamethonium can be given if potassium is normal (generally &lt;5.5 mEq/L) and there is no contraindication; the rise is 0.5–1.0 mEq/L. ${K8(406)}</li>
    <li>If hypotension develops at kidney reperfusion, K8's first approach is to reduce volatile anaesthesia and increase volume. ${K8(408)}</li>
    <li>If urine output falls, quickly assess prerenal and postrenal causes as well as graft injury and vascular thrombosis. ${K8(408)}</li>
    <li>In a kidney transplant patient, assess graft function and exclude rejection before non-transplant surgery; even if creatinine is near normal, GFR is usually low. ${K8(409)}</li>
    <li>Bladder drainage can show rejection early through urinary amylase but can cause metabolic acidosis and urological problems; today enteric drainage is mostly used. ${K8(411)}</li>
    <li>After pancreas reperfusion, measure glucose about every 30 minutes; if it falls, think of hypoglycaemia, and if it stays high, think of delayed graft function. ${K8('411–412')}</li>
    <li>In the pancreas graft, technical problems predominate in the first year, then rejection. ${K8(412)} Thrombosis demands urgent exploration. ${K8(412)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="39a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/38b">← Anaesthesia in the electrophysiology laboratory: device implantation, laser lead extraction and catheter ablation (HFJV/ICE)</a>
    <a href="#/dersler/klinik/39b">Next: Liver transplantation: HPS vs PPHT, piggyback vs VVB and haemostasis guided by TEG/ROTEM →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl39a-1'] = soru(
    1,
    'Which of the following are true about the evaluation of a kidney transplant candidate and anaesthetic induction?',
    'K8 C2 B60 · Preoperative evaluation and induction',
    [
      { t: 'In acute myocardial infarction, chest pain is more common in patients on dialysis than in those not on dialysis.', d: false, n: 'False. Chest pain was reported in 44% of dialysis patients and 68% of those not on dialysis; silent ischaemia is more common [[K8 C2 s. 405]].' },
      { t: 'According to the 2012 AHA/ACC statement, in a candidate with three or more risk factors, non-invasive ischaemia testing is considered regardless of functional status.', d: true, n: 'True. The factors include diabetes, dialysis for more than a year, age over 60 and left ventricular hypertrophy [[K8 C2 s. 405]].' },
      { t: 'In end-stage renal disease, suxamethonium raises potassium markedly more than in a patient with normal renal function.', d: false, n: 'False. In both groups the rise is 0.5–1.0 mEq/L and lasts 10–15 minutes [[K8 C2 s. 406]].' },
      { t: 'Increased cardiac output due to an arteriovenous fistula contributes to pulmonary hypertension in a dialysis patient.', d: true, n: 'True. Uraemic pulmonary vasoconstriction compounds the effect of fistula flow. In one series, up to 40% of dialysis patients had occult pulmonary hypertension [[K8 C2 s. 405]].' },
      { t: 'Placing a catheter in the femoral artery on the side where the graft is placed is contraindicated.', d: true, n: 'True. A haematoma or thrombosis can impair the implanted graft [[K8 C2 s. 407]].' }
    ]
  );

  VERI.sorular['kl39a-2'] = soru(
    2,
    'Which of the following are true about reperfusion of the kidney graft, the early postoperative period and surgery after transplantation?',
    'K8 C2 B60 · Intraoperative, postoperative and non-transplant surgery',
    [
      { t: 'According to K8, the first choice for hypotension after kidney reperfusion is an adrenergic vasopressor.', d: false, n: 'False. First reduce the volatile anaesthetic dose and give fluids; adrenergic vasopressors are generally avoided because of renal vasoconstriction [[K8 C2 s. 408]].' },
      { t: 'The treatment of reduced urine output due to a technical problem at the ureteric anastomosis is aggressive volume resuscitation.', d: false, n: 'False. This is a postrenal cause and may require early surgical exploration; volume resuscitation treats prerenal causes [[K8 C2 s. 408]].' },
      { t: 'Rejection must be excluded before non-transplant surgery.', d: true, n: 'True. A rejection episode can increase surgical morbidity [[K8 C2 s. 409]].' },
      { t: 'In a transplant patient with near-normal creatinine, the duration of action of renally excreted drugs is not expected to change.', d: false, n: 'False. Even when creatinine is near normal, GFR is usually reduced and the effect of these drugs is prolonged [[K8 C2 s. 409]].' },
      { t: 'K8 recommends CMV-negative blood if transfusion is needed in a CMV-negative kidney transplant recipient.', d: true, n: 'True. The book reports CMV transmission by transfusion as rare [[K8 C2 s. 409]].' }
    ]
  );

  VERI.sorular['kl39a-3'] = soru(
    3,
    'Which of the following are true about pancreas and simultaneous pancreas–kidney (SPK) transplantation?',
    'K8 C2 B60 · Pancreas transplantation',
    [
      { t: 'Hypoglycaemia unawareness may be an indication for pancreas transplant alone in a diabetic patient with no indication for kidney transplantation.', d: true, n: 'True. PTA is performed in a patient with a serious metabolic complication and no indication for kidney transplantation [[K8 C2 s. 410]].' },
      { t: 'Drainage of the exocrine secretion into the bladder allows early monitoring of rejection by urinary amylase.', d: true, n: 'True. Urinary amylase can show early rejection before glucose is affected [[K8 C2 s. 411]].' },
      { t: 'Because enteric drainage causes metabolic acidosis, bladder drainage is mostly preferred today.', d: false, n: 'False. Metabolic acidosis and urological complications are associated with bladder drainage; enteric drainage is mostly used today [[K8 C2 s. 411]].' },
      { t: 'After graft reperfusion, glucose should be measured about every 30 minutes until the end of surgery.', d: true, n: 'True. The pancreas can release insulin within minutes; insulin requirements fall rapidly, creating a risk of hypoglycaemia [[K8 C2 s. 411–412]].' },
      { t: 'In the first year after surgery, the most common cause of pancreas graft loss is technical complications.', d: true, n: 'True. In this respect it differs from kidney transplantation; after one year the most common cause is rejection [[K8 C2 s. 412]].' }
    ]
  );
})();
