VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl39b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['aday', 'Who, and when?'],
    ['dolasim', 'Hyperdynamic circulation'],
    ['hps', 'HPS and PPHT'],
    ['bobrek', 'Kidney: HRS'],
    ['portal', 'Portal pressure, ascites, HE'],
    ['hemostaz', 'Balanced haemostasis'],
    ['hazirlik', 'Preparation and monitoring'],
    ['ilac', 'Anaesthetic drugs'],
    ['teknik', 'Piggyback and VVB'],
    ['metabolik', 'Na, K, Ca, glucose'],
    ['reper', 'Reperfusion'],
    ['kanama', 'Bleeding and TEG'],
    ['sonra', 'Postoperative'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/39b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 39 · Lesson 39b · Miller supplement',
    baslik: 'Liver transplantation: HPS vs PPHT, piggyback vs VVB and TEG/ROTEM-guided haemostasis',
    lede: `Portal hypertension can dilate the pulmonary vessels in one patient and constrict them in another. In the first case, hypoxaemia usually resolves after transplantation. In the second, pulmonary vasoconstriction may preclude transplantation. ${K8('415–416')} In theatre, three questions arise. How will you maintain venous return? How will you prepare for reperfusion? What will you use to control bleeding? ${K8('420–423')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl39b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl39b-aday">
  <h2>Who should receive a transplant and what are the benefits?</h2>
  <p class="intro">Once encephalopathy, ascites, gastrointestinal bleeding or uraemia develops, transplantation clearly improves survival compared with medical therapy; a patient with a complication of cirrhosis should be referred for transplantation. ${K8(413)}</p>
  ${sekil('trend', 'How did the indications for transplantation shift in the USA? (2005–2016)', `The data points are estimates from K8 Figure 60.8. ${K8(414)}`)}
  <p>Indications for transplantation include decompensated cirrhosis due to hepatitis C virus (HCV) or alcohol, unresectable primary liver malignancies and acute liver failure. ${K8(413)} Among metabolic causes the book also lists non-alcoholic fatty liver disease (NAFLD). ${K8(413)} Antiviral therapy reduced transplants for HCV; in the period the book reports, fatty liver disease related to obesity moved into first place. ${K8(413)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Expected survival after a complication of cirrhosis; 1-year survival after transplantation is 90% ${K8('413–414')}</caption><thead><tr><th>Event</th><th>Survival</th></tr></thead><tbody>
    <tr><td>Variceal bleeding</td><td>65–70% at 1 year</td></tr>
    <tr><td>Ascites</td><td>48–60% at 1 year</td></tr>
    <tr><td>Hepatorenal syndrome</td><td>50% at 3 months</td></tr>
    <tr><td>Encephalopathy (grade 2/3)</td><td>40–50% at 1 year</td></tr>
  </tbody></table></div>
  <details class="card"><summary>Transplantation in numbers: waiting list and donors</summary>
    <ul>
      <li><b>Adult indications in 2016.</b> "Other", which includes NAFLD, 31%; alcoholic liver disease 24%; HCV 18%; hepatocellular carcinoma 14%; cholestatic disease 9%; acute liver failure 3%. ${K8(413)}</li>
      <li><b>Disease burden.</b> In the USA, chronic liver disease is the fourth leading cause of death at age 45–64 (4.2% of deaths). ${K8(413)} In 2015 it ranked 12th across all ages, with more than 29,000 deaths. ${K8(413)}</li>
      <li><b>Number of transplants.</b> More than 7800 adult transplants in the USA in 2016: a 10% rise in one year, double the 1998 figure. ${K8(413)} About 7000 in Europe in 2013. The increase comes from cadaveric donors. ${K8(413)}</li>
      <li><b>Outcome.</b> 1-year graft failure in 2016 is 10%. ${K8(413)} Five-year patient survival is reported as 86% in 2016 and 74% in 2015. ${K8(413)} The number of people living with a functioning graft rose from 30,000 in 2001 to about 80,000 in 2015. ${K8(414)}</li>
      <li><b>Waiting.</b> At the end of 2015 in the USA the mean wait was 11.3 months; more than 13,000 candidates were listed; waiting list mortality was 10–12%. In 2015 more than 20% of recipients were aged 65 and over. ${K8(414)}</li>
      <li><b>Donor pool.</b> Transplants from donors after cardiac death rose from 2% (2001) to 6% (2011) and were at the same level in 2015. ${K8(414)} Living-donor grafts for adult recipients fell from over 400 (2001) to under 300 (2015); the reason is concern about complications, especially in right-lobe donors. ${K8(414)} Two living donors died in 2010. ${K8(414)}</li>
      <li><b>Children.</b> In the USA in 2002–2015 there were 500–600 transplants a year; the living-donor share fell from 20–25% to 10–15%. ${K8(414)} Indications: cholestatic disease 43%, metabolic disease 15%, acute failure 4%, hepatoblastoma 2%. In Europe children are about 10% of recipients. ${K8(414)}</li>
    </ul>
  </details>
  <p>A multidisciplinary team evaluates the transplant candidate before surgery. ${K8(419)} For the listing and the MELD calculation: <a href="#/dersler/klinik/13c">Liver resection and transplantation (13c)</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-dolasim">
  <h2>Low pressure, high output: why do blood vessels dilate?</h2>
  <p class="intro">A hyperdynamic circulation is typical of end-stage liver disease. ${K8(414)} Cardiac output is high; arterial pressure and systemic vascular resistance (SVR) are low. ${K8(414)} Even with a systolic pressure below 100 mmHg, the patient may be well perfused. ${K8('414–415')}</p>
  ${sekil('hiperdinamik', 'Where does the blood pool?', `Flow and diameters are schematic. ${K8('414–415')}`)}
  <p>Fibrosis increases resistance to portal blood flow, and shunts open between portal and systemic vessels. ${K8(414)} Portal hypertension increases nitric oxide above all, but also natriuretic peptide, vasoactive intestinal peptide, endotoxin and glucagon. ${K8(415)} Total intravascular volume is high but pools in the splanchnic bed; effective circulating volume falls. ${K8(415)} Because the response to sympathetic stimulation is blunted, the vasopressor dose rises. ${K8(415)}</p>
  <div class="cols">
    <div class="card"><h3>Cirrhotic cardiomyopathy</h3><ul>
      <li><b>Systolic:</b> latent at rest; with exercise or pharmacological stress, output and end-diastolic volume increase but the ejection fraction cannot rise. ${K8(415)}</li>
      <li><b>Diastolic:</b> the E/A ratio falls or reverses, and E-wave deceleration time is prolonged. ${K8(415)} The heart is sensitive to changes in filling and prone to failure. ${K8(415)}</li>
      <li><b>Electrical and autonomic:</b> resistance to β-adrenergic stimulation, inadequate chronotropic response, long QTc. ${K8(415)} Take care with QT-prolonging drugs. ${K8(415)}</li>
      <li>The severity of dysfunction appears related to the severity of the liver disease. ${K8(415)}</li>
    </ul></div>
    <div class="card"><h3>Coronary artery disease (CAD)</h3><ul>
      <li>Risk factors are the same as for everyone: hypertension, dyslipidaemia, age, sex, obesity. ${K8(415)} A candidate with non-alcoholic steatohepatitis (NASH) also carries the burden of obesity, diabetes and chronic inflammation. ${K8(415)}</li>
      <li>Because most patients cannot exercise, pharmacological stress testing is used most often. ${K8(415)} Non-invasive functional tests have low sensitivity, and the negative predictive value is variable (75–89%). ${K8(415)}</li>
      <li>If the likelihood of CAD in a transplant candidate is high, coronary angiography is considered. ${K8(415)} It may not be preferred before simpler operations. ${K8(415)} There is evidence that survival after transplantation in treated CAD is similar to that of patients with no CAD on angiography. ${K8(415)}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl39b-hps">
  <h2>HPS and PPHT: vascular dilatation in HPS and high resistance in PPHT</h2>
  <p class="intro">50–70% of patients with chronic liver disease describe breathlessness; two vascular diseases due to portal hypertension must be told apart, because they affect the transplant decision differently. ${K8(415)}</p>
  <p>First think of the common causes: obstructive airway disease, fluid retention, pleural effusion and reduced lung volume due to massive ascites. α<sub>1</sub>-antitrypsin deficiency and cystic fibrosis affect both lung and liver. ${K8(415)}</p>
  ${sekil('hps', 'Hepatopulmonary syndrome: why can\'t oxygen reach the centre of the bloodstream?', `Capillary diameters are from the source; the alveolus and flow are schematic. ${K8(415)}`)}
  <p>A normal capillary is 8–15 µm; in intrapulmonary vascular dilatation (IPVD) it is 50–500 µm in diameter. ${K8(415)} Not all of the blood flowing quickly through a wide vessel can be oxygenated, and a functional shunt results; for this reason the hypoxaemia can usually be corrected with oxygen. ${K8(415)} IPVD is concentrated at the lung bases: hypoxaemia worsens on standing (<strong>orthodeoxia</strong>). ${K8(415)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>HPS and PPHT side by side ${K8('415–416')}</caption><thead><tr><th></th><th>Hepatopulmonary syndrome (HPS)</th><th>Portopulmonary hypertension (PPHT)</th></tr></thead><tbody>
    <tr><td><b>Frequency in transplant candidates</b></td><td>Up to 20% ${K8(415)}</td><td>4–6%. 2% in portal hypertension, 0.13% in the general population ${K8(416)}</td></tr>
    <tr><td><b>Historical criteria in K8</b></td><td>Portal hypertension + room-air PaO<sub>2</sub> &lt;70 mmHg (or alveolar–arterial gradient &gt;15 mmHg) + IPVD ${K8(415)}</td><td>Portal hypertension (with or without liver disease) + a mean pulmonary artery pressure (PAP) threshold (25 mmHg at rest or 30 mmHg on exercise) + (occlusion pressure &lt;15 mmHg or transpulmonary gradient &gt;12 mmHg) + pulmonary vascular resistance (PVR) &gt;240 dyn·s·cm<sup>−5</sup> (3 Wood units). ${K8('415–416')} There is no other predisposing factor. ${K8('415–416')}</td></tr>
    <tr><td><b>Diagnostic tests</b></td><td>Contrast echocardiography: bubbles reach the left atrium after three cardiac cycles. ${K8(415)} Alternative: extrapulmonary uptake of <sup>99m</sup>Tc-labelled albumin macroaggregates &gt;5% ${K8(415)}</td><td>Screening transthoracic echocardiography (tricuspid regurgitant velocity): sensitivity 97%, specificity 77% in moderate–severe PPHT. Confirmation by right heart catheterisation ${K8(416)}</td></tr>
    <tr><td><b>Symptoms and course</b></td><td>Usually progressive hypoxaemia ${K8(415)}</td><td>Non-specific: dyspnoea, fatigue, exercise intolerance. ${K8(416)} Not related to the severity of the liver disease ${K8(416)}</td></tr>
    <tr><td><b>Effect of transplantation</b></td><td>Hypoxaemia resolves in more than 85%, and may take up to 1 year ${K8(415)}</td><td>Unpredictable: may improve, may continue to need drugs, or may worsen ${K8(416)}</td></tr>
  </tbody></table></div>
  <p>In HPS, transplantation greatly improves survival compared with no transplantation. ${K8(415)} A PaO<sub>2</sub> ≤50 mmHg was once regarded as a marker of high mortality whether or not transplantation was done. ${K8(415)} In the largest single-centre series, however, 5-year survival is 76%, similar to that of recipients without HPS. ${K8(415)} An exception for listing has been defined for patients with a room-air PaO<sub>2</sub> &lt;60 mmHg. ${K8(415)}</p>

  <h3>High pressure is not always high resistance</h3>
  ${sekil('pvr', 'Four patients have the same mean PAP: 35 mmHg. Which patient has a high PVR?', `The four preset patient profiles are from K8 Table 60.2; the slider applies the same relationship: PVR = 80 × (mean PAP − wedge pressure) / cardiac output. ${K8(416)}`)}
  <p>In cirrhosis, pulmonary pressure can rise from high output alone. ${K8(416)} For this reason PPHT is not diagnosed <strong>without calculating</strong> the PVR. ${K8(416)} If there is no pulmonary valve stenosis, right ventricular systolic pressure reflects pulmonary artery systolic pressure well; a high value is confirmed by right heart catheterisation. ${K8(416)}</p>

  <h3>The transplant decision in PPHT</h3>
  <div class="note plain"><b>Atlas note.</b> The book's diagnostic and transplant thresholds are historical. Current diagnostic criteria for PPHT require portal hypertension and exclusion of other causes, together with a resting mean PAP &gt;20 mmHg, a wedge pressure ≤15 mmHg and a PVR &gt;2 Wood units.</div>
  ${sekil('ppht', 'From echo to the transplant list (K8 criteria)', `Pressure waves and treatment response are schematic. ${K8('415–416')}`)}
  <ul>
    <li><b>Class (mean PAP):</b> mild &lt;35, moderate 35–50, severe &gt;50 mmHg. ${K8(416)} For the different classification in K7 and the current diagnostic thresholds, see <a href="#/dersler/klinik/13b">13b</a>.</li>
    <li><b>Risk:</b> more than a third of 36 PPHT patients who were transplanted died in hospital in the first 3 weeks. ${K8(416)} Of the 13 patients who died, 12 had a mean PAP &gt;35 mmHg. ${K8(416)}</li>
    <li><b>Treat first:</b> in moderate and severe PPHT, a prostanoid (epoprostenol), a phosphodiesterase inhibitor (sildenafil), an endothelin antagonist (bosentan). ${K8(416)}</li>
    <li><b>Not given:</b> calcium channel blockers are contraindicated in cirrhosis because they worsen portal hypertension through mesenteric vasodilatation. ${K8(416)}</li>
    <li><b>Eligibility for transplantation according to K8:</b> after treatment, mean PAP &lt;35 mmHg <em>and</em> PVR &lt;400 dyn·s·cm<sup>−5</sup>. ${K8(416)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39b-bobrek">
  <h2>Hepatorenal syndrome: why does renal perfusion fall?</h2>
  <p class="intro">Hepatorenal syndrome (HRS) is a functional prerenal disorder arising from the circulatory disturbance of advanced cirrhosis; splanchnic vasodilatation plays the central role. ${K8(416)}</p>
  ${sekil('hrs', 'Splanchnic vessels dilate and renal vessels constrict', `Vessel diameters and the filtration indicator are schematic. ${K8('416–417')}`)}
  <p>The splanchnic bed, dilated by nitric oxide, reduces effective blood volume; the sympathetic system, the renin–angiotensin–aldosterone system (RAAS) and vasopressin come into play. ${K8(416)} As a result, renal perfusion and filtration fall severely. ${K8(416)} In K8, HRS is a diagnosis of exclusion. ${K8(416)} Parenchymal disease, sepsis, nephrotoxicity and hypovolaemia are excluded first. ${K8(416)}</p>
  <div class="cols">
    <div class="card"><h3>Frequency and types</h3><ul>
      <li>About a quarter of acute kidney injury in hospitalised cirrhotic patients; about 40% over 5 years in cirrhosis with ascites. ${K8(416)}</li>
      <li><b>Type I:</b> creatinine doubles within 2 weeks after spontaneous bacterial peritonitis, sepsis, gastrointestinal bleeding or surgical stress. ${K8(416)} Mean survival without treatment is 2–4 weeks. ${K8(416)}</li>
      <li><b>Type II:</b> mean survival is about 6 months. ${K8(416)}</li>
    </ul></div>
    <div class="card"><h3>Treatment steps</h3><ul>
      <li><b>Vasoconstrictor + volume:</b> arginine vasopressin, somatostatin, noradrenaline, midodrine. ${K8(417)} In US phase 3 trials terlipressin was studied most. ${K8(417)}</li>
      <li><b>No benefit shown:</b> prostaglandin, dopamine agonist and endothelin antagonist, which try to increase renal blood flow directly. ${K8(416)}</li>
      <li><b>Transjugular intrahepatic portosystemic shunt (TIPS):</b> in pilot studies in selected patients it was able to reverse both types; it can worsen encephalopathy, so it is not suitable for everyone. ${K8(417)}</li>
      <li><b>The definitive treatment is transplantation;</b> renal replacement is a bridge. ${K8(417)}</li>
    </ul></div>
  </div>
  <p>35% of those with HRS before transplantation, against 5% of those without, need postoperative renal replacement. ${K8(417)} Combined liver–kidney transplantation is considered in a candidate who has had dialysis at least twice a week for more than six weeks. ${K8(417)} Renal function is related to mortality and is one of the three variables of the classic MELD. ${K8(416)}</p>
  <div class="note plain"><b>Atlas note.</b> The book divides HRS into Type I and Type II; the current classification calls the equivalent of Type I HRS-AKI and does not require creatinine to double in 2 weeks. The book gives MELD with three variables; in the USA, versions with sodium added have been used since 2016, and MELD 3.0 since 2023.</div>
</section>

<section class="wrap blk ders-sec" id="kl39b-portal">
  <h2>Portal pressure: varices, ascites and encephalopathy</h2>
  <p class="intro">When the difference between portal and hepatic vein pressure exceeds 10–12 mmHg, portal hypertension is severe; ascites, variceal bleeding, encephalopathy and HRS can occur at this level. ${K8(414)}</p>
  ${sekil('hvpg', 'Hepatic venous pressure gradient (HVPG): subtract the free pressure from the wedge pressure', `The catheter and sinusoid are schematic; thresholds are from the source. ${K8(417)}`)}
  <p>Wedged hepatic venous pressure is a reliable indirect measure of portal pressure. ${K8(417)} Subtracting the free hepatic venous pressure (or inferior vena caval pressure) removes the contribution of ascites to intra-abdominal pressure. ${K8(417)} The gradient is normally 3–5 mmHg, and ≥10–12 mmHg in a patient with varices. ${K8(417)}</p>
  <div class="cols">
    <div class="card"><h3>Varices: prevention</h3><ul>
      <li>The gold standard for diagnosis is oesophagogastroduodenoscopy. ${K8(417)} The risk of bleeding is affected by the size of the varix, red signs on it and the hepatic venous pressure gradient. ${K8(417)}</li>
      <li>A non-selective β-blocker lowers portal pressure in two ways: it reduces output (β<sub>1</sub>) and causes splanchnic vasoconstriction (β<sub>2</sub>). ${K8(417)}</li>
      <li>If a β-blocker cannot be given, endoscopic ligation. ${K8('417–418')} TIPS is the back-up method; early use in selected patients is advocated. ${K8('417–418')} Although it increases encephalopathy, it can reduce mortality in selected patients. ${K8('417–418')}</li>
    </ul></div>
    <div class="card"><h3>Varices: acute bleeding</h3><ul>
      <li>Often elective intubation to protect the airway, volume resuscitation, and correction of severe coagulopathy. ${K8(418)}</li>
      <li><strong>Do not overload with volume:</strong> bleeding depends on pressure; aggressive replacement can cause refractory or recurrent bleeding. ${K8(418)}</li>
      <li>Preferred: a drug (vasopressin, somatostatin) + early endoscopic ligation. ${K8(418)} In the acute phase a β-blocker is not preferred because it lowers systemic pressure. ${K8(418)}</li>
      <li>Balloon tamponade for refractory bleeding carries a risk of oesophageal rupture and aspiration. ${K8(418)} Balloon tamponade serves as a bridge to a surgical shunt, TIPS or transplantation. ${K8(418)}</li>
    </ul></div>
  </div>
  <div class="cols">
    <div class="card"><h3>Ascites</h3><ul>
      <li>The most frequent cause of hospital admission in cirrhosis; it requires transplant evaluation unless contraindicated. ${K8(417)}</li>
      <li>15% is non-hepatic: malignancy, heart failure, kidney disease, pancreatitis, tuberculosis. ${K8(417)} When the serum–ascites albumin gradient is &gt;1.1 g/dL, it indicates portal hypertension with 97% accuracy according to K8. ${K8(417)}</li>
      <li>Options in refractory ascites: serial paracentesis, TIPS, peritoneovenous shunt, transplantation. ${K8(417)}</li>
      <li>Risk of <b>spontaneous bacterial peritonitis:</b> a previous episode, gastrointestinal bleeding, and ascitic albumin &lt;1.5 g/dL in K8. ${K8(417)} After an episode, long-term norfloxacin or trimethoprim–sulfamethoxazole is recommended. ${K8(417)}</li>
    </ul></div>
    <div class="card"><h3>Hepatic encephalopathy (HE)</h3><ul>
      <li>It ranges from a subclinical finding to overt behavioural disturbance, and is reversible. ${K8(417)} Its severity does not always match the ammonia level. ${K8(417)}</li>
      <li>Contributors: gut neurotoxins, GABA and endogenous agonists, oxidative stress, inflammation, hyponatraemia, disturbed serotonin and histamine. ${K8(417)}</li>
      <li><b>Order:</b> (1) exclude other causes: uraemia, sepsis, glucose or electrolyte disturbances, endocrine disorders, structural or vascular lesions, CNS infection, <strong>sedative drugs</strong>; (2) look for the trigger: peritonitis, sepsis, gastrointestinal bleeding. ${K8(417)}</li>
      <li>Lactulose and antibiotics (neomycin, metronidazole, rifaximin) have similar efficacy; concern about toxicity limits long-term use of the antibiotic. ${K8(417)}</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The book prints the serum–ascites albumin gradient threshold as 1.1 mg/dL; the current threshold is ≥1.1 g/dL. For the risk of peritonitis the book cites ascitic albumin, whereas current assessment uses the total protein of the ascitic fluid.</div>
  <p>Perioperative approach to ascites, diuresis and encephalopathy: <a href="#/dersler/klinik/13b">Cirrhosis and perioperative management (13b)</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-hemostaz">
  <h2>A prolonged PT does not mean bleeding</h2>
  <p class="intro">Liver disease reduces both procoagulant and anticoagulant activity; the new balance is fragile and can tip either way. ${K8(418)}</p>
  ${sekil('pihti', 'Haemostasis in cirrhosis in three stages: plug formation, thrombin generation and lysis', `The vessel cross-section is schematic. ${K8(418)}`)}
  <p>The liver produces all the procoagulant and anticoagulant factors except tissue thromboplastin (III), calcium (IV) and von Willebrand factor, and it clears the activated factors. ${K8(418)} PT and PTT measure only some of the procoagulants. ${K8(418)} For this reason they do not predict bleeding well after procedures such as biopsy. ${K8(418)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>What pulls the balance each way ${K8(418)}</caption><thead><tr><th>Step</th><th>Towards bleeding</th><th>Towards clotting / compensation</th></tr></thead><tbody>
    <tr><td>Primary haemostasis</td><td>Thrombocytopenia; the main cause is splenic sequestration</td><td>High von Willebrand factor increases platelet–endothelium interaction</td></tr>
    <tr><td>Thrombin generation</td><td>Procoagulant factors fall</td><td>Levels of proteins C and S and antithrombin III fall. A disproportionate fall combined with raised FVIII can lead to hypercoagulability; venous thromboembolism has been reported</td></tr>
    <tr><td>Fibrinolysis</td><td>Tissue plasminogen activator (tPA), normally broken down in the liver, rises.</td><td>The liver synthesises plasminogen activator inhibitor-1 (PAI-1) and thrombin-activatable fibrinolysis inhibitor. Lysis is assessed by euglobulin clot lysis time or thromboelastography (TEG)</td></tr>
  </tbody></table></div>
  <p><b>Disseminated intravascular coagulation (DIC) or cirrhosis?</b> Standard tests cannot separate consumption from reduced synthesis; prothrombin fragment F1+2, fibrinopeptide A and the thrombin–antithrombin complex show thrombin generation. ${K8(418)} By these tests DIC is not a feature of chronic liver disease; a low-grade consumption (accelerated intravascular coagulation and fibrinolysis) has been described. ${K8(418)} If a cause such as sepsis or peritonitis is added in these patients, the risk of DIC is high. ${K8(418)} Platelet threshold, the limit of INR, and TEG/ROTEM: <a href="#/dersler/klinik/13a">13a</a>; normal steps: <a href="#/dersler/fizyoloji/72">Haemostasis</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-hazirlik">
  <h2>An organ is available: preparation, vascular access and monitoring</h2>
  <p class="intro">In the USA in 2015 the mean wait was 11 months; when an organ is found, reassess the patient. ${K8('418–419')}</p>
  ${sekil('salon', 'The patient\'s surroundings in the transplant theatre', `Example layout on a training manikin. ${K8('419–421')} Device connections and bag numbers are representative. ${K8('419–421')}`)}
  <h3>What to look for on reassessment</h3>
  <ul>
    <li><b>Interval admissions:</b> new encephalopathy, variceal bleeding, ascites, haemodynamic deterioration with infection. <b>Heart–lung:</b> CAD, heart failure, pulmonary hypertension, arrhythmia. <b>Kidney:</b> acute injury. ${K8(419)} In acute liver failure, intracranial pressure is a priority. ${K8(419)}</li>
    <li><b>Nutrition:</b> more than 50% of those with decompensated cirrhosis have protein–calorie malnutrition. ${K8(418)} Subjective Global Assessment and the Royal Free Hospital scale are used; if the triceps skinfold is below the 5th percentile, malnutrition is severe. ${K8(418)} Sarcopenia on CT is related to mortality before transplantation. ${K8(418)}</li>
    <li><b>Fatty liver:</b> NAFLD is hepatic steatosis without a known cause of fat storage. ${K8(418)} It is divided into two: simple steatosis (NAFL) and steatohepatitis (NASH); inflammation like that of alcoholic steatosis distinguishes NASH. ${K8(418)} Progression is related to body mass index (BMI), diabetes and advanced age. ${K8(418)} The book reports that with the spread of NASH the BMI of recipients has risen. ${K8(418)}</li>
    <li><b>Blood bank:</b> red cells and plasma are prepared under a written protocol; a cause of delay such as an antibody is reported immediately. ${K8(419)} In a patient with an antibody, the source institution's approach is to reserve compatible red cells so that the transplant can start and be completed, and to use blood of unknown compatibility if massive transfusion is required. ${K8(419)}</li>
    <li><b>Renal replacement:</b> a dialysis-dependent patient may benefit from dialysis before surgery, and an oliguric, hyperkalaemic or acidaemic patient from intraoperative treatment. ${K8(419)} In one series the filter circuit clotted in 40%; according to the authors, clot in the circuit reflects hypercoagulability related to cardiac thromboembolism. ${K8(419)}</li>
  </ul>
  <div class="note"><b>Futility.</b> MELD directs grafts to the sickest, but at a high MELD the outcome is generally worse. ${K8(419)} Definitions such as 90-day mortality or survival below 50% at 5 years remain subjective, because age, comorbidity and frailty are not in MELD. ${K8(419)} Those needing retransplantation, a ventilator, a vasopressor or renal replacement are a high-risk group with an expected survival of under one year. ${K8(419)}</div>
  <h3>Team, vascular access and monitors</h3>
  <ul>
    <li><b>Team:</b> most centres use two anaesthetists (often an experienced consultant and a senior trainee) and a dedicated transplant team. ${K8(419)} In one series, postoperative mortality was higher with an anaesthetist who had given fewer than six transplant anaesthetics. ${K8(419)}</li>
    <li><b>Induction:</b> the risk of aspiration is high because of emergency surgery, oral medicines and ascites; rapid sequence induction is generally used. ${K8(419)}</li>
    <li><b>Arterial catheter:</b> before induction or immediately after, depending on stability. ${K8(419)} Because of concern that the radial artery will underestimate central pressure in severe vasodilatation or on a high-dose vasopressor, some centres routinely place a femoral catheter; the evidence does not support a firm recommendation. ${K8(419)}</li>
    <li><b>Venous access:</b> a large single- or double-lumen introducer; two introducers may be needed in retransplantation or after previous abdominal surgery. ${K8(419)} If possible, do not use the sites reserved for venovenous bypass (VVB). ${K8(419)}</li>
    <li><b>Pulmonary artery catheter:</b> routine use varies by centre. ${K8('419–420')} With a history of PPHT or a high pressure on echo, it allows the PVR to be calculated <em>before</em> incision and may change the transplant decision; with a high PAP or a borderline PVR it can guide treatment. ${K8('419–420')}</li>
    <li><b>Transoesophageal echocardiography:</b> quickly shows ventricular failure, ischaemia, infarction, tamponade and intracardiac thrombosis; even in the presence of varices the likelihood of bleeding appears low. ${K8(420)} Some centres do not place a pulmonary artery catheter when they use it. ${K8(420)}</li>
    <li><b>Not routinely recommended:</b> arterial waveform analysis and three-dimensional echo; they have not been found to correlate with thermodilution. ${K8(420)}</li>
    <li><b>Rapid infusion system:</b> &gt;500 mL/min. ${K8(420)} It includes a reservoir, pump, filter and heater; it has safety features against air/clot embolism, hypothermia and line occlusion. ${K8(420)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39b-ilac">
  <h2>Anaesthetic drugs: protect graft blood flow</h2>
  <p class="intro">The effect of the anaesthetic technique on patient outcome is unknown; many centres combine 0.5–1.0 MAC of a volatile agent with a synthetic opioid (usually fentanyl). ${K8(420)} The opioid both reduces the sympathetic response to stimulation and provides postoperative analgesia. ${K8(420)}</p>
  ${sekil('blok', 'What can the duration of neuromuscular block tell us about graft function?', `Only the 150-minute limit is from the source; the curves are schematic. ${K8(420)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Hepatic effects of individual agents ${K8(420)}</caption><thead><tr><th>Drug</th><th>What is known?</th></tr></thead><tbody>
    <tr><td>Isoflurane</td><td>The traditional choice, because it preserves splanchnic flow better than the older volatile agents. In healthy people it dilates hepatic vessels; it may be useful in a newly reperfused graft.</td></tr>
    <tr><td>Desflurane</td><td>Results are conflicting. In animals a dose-dependent fall in hepatic flow up to 1.0 MAC; in humans without liver disease a slightly larger, statistically non-significant fall than with isoflurane.</td></tr>
    <tr><td>Sevoflurane</td><td>Its metabolism is 100 times that of desflurane, but the metabolites seem unlikely to damage the liver. Compound A is nephrotoxic in animals; in humans renal toxicity has not been shown even at low flow.</td></tr>
    <tr><td>Sevoflurane and desflurane, in the elderly</td><td>Both lower gastric mucosal pH and raise cytosolic liver enzymes; hepatocyte function is nevertheless well preserved.</td></tr>
    <tr><td>Midazolam</td><td>Provides amnesia when the volatile agent is temporarily reduced in hypotension; little haemodynamic effect.</td></tr>
    <tr><td>Cisatracurium</td><td>Organ-independent elimination, minimal histamine release. Because both volume of distribution and clearance are increased, elimination half-life and duration of action are similar to those in healthy people.</td></tr>
    <tr><td>Rocuronium</td><td>The duration of block may predict graft function: primary graft dysfunction has been seen in patients whose recovery took longer than 150 minutes.</td></tr>
  </tbody></table></div>
  <p>In fulminant failure and cerebral oedema, volatile agents are avoided, or a low concentration is given carefully with intracranial pressure monitoring. ${K8(420)} Pharmacology of the relaxants: <a href="#/dersler/farmakoloji/12c">Non-depolarising muscle relaxants</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-teknik">
  <h2>Three phases, two techniques: classic caval interposition and piggyback</h2>
  <p class="intro">The anaesthetist's question is clear: will the vena cava be clamped in the anhepatic phase? Full cross-clamping reduces venous return by about 50%. ${K8(422)}</p>
  ${sekil('teknik', 'Classic caval interposition and piggyback', `The pictures are our own drawings; the sites of the sutures and clamps follow the descriptions in K8 Figures 60.9–60.10. ${K8('420–421')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Phases of the operation ${K8('419–422')}</caption><thead><tr><th>Phase</th><th>Start → end</th><th>Main problem</th></tr></thead><tbody>
    <tr><td><b>Preanhepatic</b> (dissection)</td><td>Incision → separation of the vessels, hepatectomy</td><td>Hypovolaemia with ascites drainage, bleeding</td></tr>
    <tr><td><b>Anhepatic</b></td><td>Interruption of hepatic blood flow → graft reperfusion</td><td>Loss of venous return, no factor production, fibrinolysis may begin; clamps limit bleeding</td></tr>
    <tr><td><b>Neohepatic</b></td><td>Reperfusion (usually via the portal vein) → hepatic artery and biliary anastomosis, haemostasis, closure</td><td>Hyperkalaemia, hypotension, fibrinolysis</td></tr>
  </tbody></table></div>
  <div class="cols">
    <div class="card"><h3>Classic caval interposition</h3><p>The portal vein, hepatic artery, and the suprahepatic and infrahepatic vena cava are clamped. ${K8('420–421')} The graft is anastomosed to the suprahepatic and infrahepatic cava, the portal vein, the hepatic artery and the bile duct. ${K8('420–421')}</p></div>
    <div class="card"><h3>Piggyback</h3><p>The recipient's retrohepatic vena cava stays in place; the clamp occludes only part of the cava. ${K8('420–422')} The graft is connected to the hepatic vein orifice. ${K8('420–422')} The need for VVB is reduced. ${K8('420–422')}</p></div>
  </div>
  <h3>What are the benefits of venovenous bypass (VVB)?</h3>
  ${sekil('vvb', 'How does blood return to the heart when the cava is clamped?', `Line widths representing blood flow are schematic; only "about 50%" is from the source. ${K8(422)}`)}
  <p>VVB carries inferior vena cava and portal vein blood to the superior vena cava via the axillary vein. ${K8(422)} It reduces the loss of preload, improves renal perfusion pressure, relieves splanchnic congestion, and may delay metabolic acidosis. ${K8(422)} Heated VVB also helps to maintain temperature. ${K8(421)}</p>
  <p>It has a price: air embolism, thromboembolism and incorrect decannulation can be fatal. ${K8(422)} In a meta-analysis of three studies, renal failure and transfusion requirement did not change in the randomised patients; use varies by centre. ${K8(422)}</p>
  <h3>In the preanhepatic phase</h3>
  <p>When ascites is drained, preload falls; the source recommends prevention with colloid-containing fluid. ${K8(420)} Bleeding is increased by pre-existing coagulopathy, portal hypertension, previous abdominal surgery, adhesions and the length of surgery. ${K8(420)} Vasoactive drugs are often needed, especially in cirrhotic cardiomyopathy. ${K8(420)} If difficult anatomy or severe instability emerges, the decision to <strong>stop the operation at this stage</strong> is discussed with the surgeon. ${K8(420)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-metabolik">
  <h2>Before reperfusion: sodium, potassium, calcium, glucose</h2>
  <p class="intro">When correcting hypokalaemia, take into account the potassium rise expected at reperfusion. ${K8('421–422')}</p>
  ${sekil('sodyum', 'Perioperative sodium rise and the risk of myelinolysis', `The ranges are from a single study; the source gives no value for 16 ≤ rise &lt; 21 mEq/L. ${K8(421)}`)}
  <ul>
    <li><b>Sodium:</b> do not correct hyponatraemia rapidly. ${K8(417)} In one study a perioperative rise of 21–32 mEq/L was associated with central pontine myelinolysis; no such association was found with a rise of less than 16 mEq/L. ${K8(421)} This observation does not define a safe rate of correction. ${K8(421)} Link: <a href="#/dersler/yogun/01b">Hyponatraemia</a>.</li>
    <li><b>Potassium:</b> <strong>do not treat</strong> hypokalaemia aggressively. ${K8(421)} Prevent hyperkalaemia with a diuretic and insulin together with glucose, and with intraoperative dialysis if that is not enough. ${K8(421)}</li>
    <li><b>Calcium:</b> while the liver is not working, citrated blood products cause ionised hypocalcaemia; it is prevented with calcium chloride. ${K8(421)}</li>
    <li><b>Magnesium:</b> citrate also lowers ionised magnesium; it slowly returns to normal after reperfusion. ${K8(421)} Its importance is debated; it may affect cardiovascular function. ${K8(421)}</li>
    <li><b>Glucose:</b> if insulin is not being given, extra glucose is generally not needed; children and fulminant failure are exceptions. ${K8(421)} Values above 180 mg/dL are associated with an increase in surgical site infection. ${K8(421)}</li>
    <li><b>Monitoring:</b> blood gas, electrolytes, glucose, ionised calcium and haemoglobin regularly; hourly if there is major bleeding or a pre-existing disturbance. ${K8(421)}</li>
    <li><b>Kidney and temperature:</b> maintain urine output; the benefit of low-dose dopamine has not been proven. ${K8(421)} With or without VVB, place a forced-air warming blanket under the patient and over the lower and upper parts of the trunk. ${K8(421)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39b-reper">
  <h2>The portal clamp is released: the first five minutes</h2>
  <p class="intro">Postreperfusion syndrome (PRS) is the appearance of systemic hypotension together with pulmonary hypertension in the first 5 minutes after reperfusion; profound hypotension is seen in about one in three patients. ${K8(422)}</p>
  ${sekil('prs', 'Four traces at reperfusion', `The curves are schematic; 5 minutes, 60 mmHg and 6 hours are from the source. ${K8(422)}`)}
  <p>Blood from the graft abruptly increases potassium and hydrogen ion concentrations and increases preload; systemic resistance and pressure fall. ${K8(422)} A fall in temperature measured at the central catheter shows that graft blood has joined the circulation. ${K8(422)}</p>
  <div class="cols">
    <div class="card"><h3>Who is at risk?</h3><ul>
      <li>Early hyperkalaemia: high preanhepatic potassium, a donor after cardiac death. ${K8(422)}</li>
      <li>PRS: a graft with marked steatosis and a long cold ischaemia time. ${K8(422)} In one study, in all cases defined by a mean arterial pressure (MAP) &lt;60 mmHg the graft was suboptimal and cold ischaemia was longer than 6 hours. ${K8(422)} After reperfusion potassium was higher and temperature lower. ${K8(422)}</li>
      <li>The cause is not certain: hyperkalaemia, acidosis, hypothermia, air or clot embolism, vasoactive substances. ${K8(422)}</li>
    </ul></div>
    <div class="card"><h3>What does K8 recommend for ECG changes due to hyperkalaemia?</h3><ol>
      <li>Immediately give <strong>calcium chloride</strong> and <strong>sodium bicarbonate</strong>. ${K8(422)}</li>
      <li>If there is time, salbutamol (albuterol) and insulin. ${K8(422)}</li>
      <li>In an oliguric patient with high potassium levels, consider dialysis early rather than waiting until reperfusion. ${K8(422)}</li>
    </ol></div>
  </div>
  <p>Arrhythmia and intracardiac thromboembolism can occur in any phase, and are more likely after reperfusion. ${K8(422)} The hepatic artery and biliary tract are generally connected afterwards; in children the arterial anastomosis can be completed before reperfusion. ${K8(422)} <b>Is the graft working?</b> Calcium requirements fall, acidosis resolves, urine output and body temperature rise, and bile begins to flow. ${K8(422)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-kanama">
  <h2>Treat the bleeding, not the test</h2>
  <p class="intro">In transplantation, blood products and factor concentrates are given only for clinically significant bleeding; prophylactic use is not recommended. ${K8(423)}</p>
  ${sekil('teg', 'The viscoelastic trace as the operation proceeds', `Trace shapes are schematic; the source gives no numerical TEG/ROTEM threshold in this chapter. ${K8('422–423')}`)}
  <p>Massive transfusion, dilution, cessation of factor production, a heparin-like effect after reperfusion and fibrinolysis are added to the existing coagulopathy. ${K8(422)} In the anhepatic phase PAI-1 is not produced, so tPA is left unopposed. ${K8('422–423')} Fibrinolysis reaches its worst after reperfusion, when tPA is released from the graft endothelium. ${K8('422–423')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Give what is missing ${K8('422–423')}</caption><thead><tr><th>Option</th><th>When?</th><th>Limit</th></tr></thead><tbody>
    <tr><td>Fresh frozen plasma (FFP)</td><td>In coagulopathy it may be needed right after incision</td><td>Some authors question the need. Transfusion-related acute lung injury, circulatory overload</td></tr>
    <tr><td>Prothrombin complex concentrate (PCC): II, VII, IX, X and variable amounts of protein C, S</td><td>Can be considered in place of plasma</td><td>Thromboembolism; the risk varies with the patient, dose and product. The rate of thrombosis after warfarin reversal in non-transplant patients is 1.4%; at the time the book was published there was no published randomised study of its safety in transplantation</td></tr>
    <tr><td>Fibrinogen: cryoprecipitate (North America, United Kingdom) or concentrate (Europe)</td><td>Proven hypofibrinogenaemia + bleeding</td><td>Fibrinogen falls with bleeding, dilution and consumption</td></tr>
    <tr><td>Platelets</td><td>Only clinically significant bleeding</td><td>Prophylaxis corrects tests to a limited extent. Intraoperative use is associated with acute lung injury, 1-year graft failure and increased mortality</td></tr>
    <tr><td>Lysine analogue: ε-aminocaproic acid, tranexamic acid</td><td>Suspected or demonstrated hyperfibrinolysis + significant bleeding. Cryoprecipitate may also be needed</td><td>The appropriate dose in transplantation has not been determined. In three studies prophylaxis reduced transfusion; in one study an antifibrinolytic was associated with a higher risk of deep vein thrombosis</td></tr>
    <tr><td>Recombinant factor VIIa</td><td>—</td><td>Corrects tests, does not reduce transfusion. Increases arterial thromboembolism, not venous</td></tr>
  </tbody></table></div>
  <h3>Does TEG guidance reduce the need for transfusion?</h3>
  <p>K8 covers TEG in this chapter. ${K8(423)} For the basic principles of rotational thromboelastometry (ROTEM) and TEG, see <a href="#/dersler/klinik/13a">13a</a>. The treatment of coagulopathy is guided by TEG or by PT, fibrinogen and platelet count. Viscoelastic methods have reduced transfusion in cardiac surgery; in transplantation the evidence is weak. ${K8(423)} In a single-centre protocol (with PCC and fibrinogen concentrate) the mean red cell requirement was reported as two units; 29% of patients received platelets and 15% plasma. ${K8(423)} In another single-centre comparison, however, there was no reduction compared with the standard protocol. ${K8(423)}</p>
  <p>Transfusion requirement depends on the donor, the recipient and the surgical method; it varies markedly between centres and with MELD. ${K8(423)} Intraoperative transfusion is a marker of survival after transplantation. ${K8(423)} Aprotinin was withdrawn from the market in 2008. ${K8(423)} There is no clear evidence that antifibrinolytics create hypercoagulability, but major thromboses are well known in transplantation. ${K8(423)} Choice of components and massive bleeding: <a href="#/dersler/klinik/34a">34a</a>, <a href="#/dersler/klinik/34b">34b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-sonra">
  <h2>In intensive care there is one question: is the graft working?</h2>
  <p class="intro">Immediately after surgery there are three goals: a smooth emergence from anaesthesia, monitoring of graft function, and early detection of complications. ${K8(423)}</p>
  ${sekil('enzim', 'When transaminases do not fall', `The curves are schematic; "first 2–3 days" is from the source. ${K8(423)}`)}
  <ul>
    <li><b>Transition:</b> haemodynamic stability, metabolic balance, adequate analgesia. ${K8(423)} Steroid hyperglycaemia may need an insulin infusion. ${K8(423)}</li>
    <li><b>Graft monitoring:</b> transaminases, PT, bilirubin, bile and urine output, acid–base status. ${K8(423)} A working graft brings neurological recovery, circulatory stability and improved renal function within hours. ${K8(423)}</li>
    <li><b>Complications:</b> bleeding, bile leak, vascular thrombosis, primary non-function. ${K8(423)}</li>
    <li><b>Primary non-function:</b> no bile + unstable haemodynamics. ${K8(423)} Urgent retransplantation may be needed. ${K8(423)}</li>
    <li><b>Hepatic artery thrombosis:</b> in the first 2–3 days, raised transaminases can also come from graft injury due to procurement, preservation and reperfusion. ${K8(423)} If enzymes and bilirubin do not fall afterwards, Doppler ultrasonography at once. ${K8(423)} Graft necrosis may require retransplantation. ${K8(423)}</li>
    <li><b>Pain:</b> opioid, including patient-controlled analgesia. ${K8(423)} The requirement may be less than after other major abdominal operations. ${K8(423)} An epidural is generally contraindicated because of coagulopathy. ${K8(423)}</li>
    <li><b>Extubation:</b> the timing is not clear. ${K8(423)} In selected patients it is possible even in the operating theatre; if the patient is going to intensive care anyway, the benefit appears limited to saving resources. ${K8(423)} Many centres want to see graft function first. ${K8(423)}</li>
  </ul>
  <p>Acute liver failure, living donors, children and post-transplant complications: <a href="#/dersler/klinik/39c">39c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions with five statements each, on pulmonary vascular complications, surgical phases and haemostasis. Judge each statement independently.</p>
  <div data-viz="mtf" data-q="kl39b-1"></div>
  <div data-viz="mtf" data-q="kl39b-2"></div>
  <div data-viz="mtf" data-q="kl39b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl39b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>Interpret the right heart catheter data of the first patient in K8 Table 60.2. Mean PAP 35 mmHg, wedge pressure 15 mmHg, cardiac output 5 L/min. ${K8(416)} What else must you know for the diagnosis of PPHT? If PPHT is confirmed, would you proceed to transplantation? How would you manage the anhepatic phase, reperfusion and bleeding in a suitable candidate?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Calculate.</strong> Transpulmonary gradient 35 − 15 = 20 mmHg. ${K8('415–416')} PVR = 20 / 5 = 4 Wood units = 320 dyn·s·cm⁻⁵. ${K8('415–416')} Although the wedge pressure is not below 15 mmHg, the gradient exceeds 12 mmHg. ${K8('415–416')} For PPHT I would confirm portal hypertension and exclude other causes. ${K8('415–416')}</li>
    <li><strong>Decision:</strong> if PPHT is confirmed, 35 mmHg is the lower limit for moderate PPHT according to K8. ${K8(416)} Although the PVR is below 400 dyn·s·cm⁻⁵, the pressure is not below 35; the two conditions are not met together. ${K8(416)} Before incision I would discuss the findings with the surgeon and advocate postponing transplantation and starting vasodilator therapy. ${K8(416)} ${K8(420)} I would not give a calcium channel blocker. ${K8(416)}</li>
    <li><strong>Distinguish from HPS:</strong> in HPS the problem is hypoxaemia and IPVD; with transplantation hypoxaemia resolves in more than 85% of patients. ${K8('415–416')} In PPHT the effect of transplantation is unpredictable. ${K8('415–416')}</li>
    <li><strong>Preparation (in a suitable patient):</strong> rapid sequence induction, arterial catheter, large central introducer, rapid infusion system, transoesophageal echo, warming, informing the blood bank. ${K8('419–421')}</li>
    <li><strong>Anhepatic phase:</strong> a full caval clamp reduces venous return by about 50%. ${K8('421–422')} Options are piggyback (cava preserved) or VVB (loss of preload reduced, risk of embolism and decannulation, no proven renal benefit). ${K8('421–422')} Calcium chloride against citrate; avoid aggressive potassium replacement. ${K8('421–422')}</li>
    <li><strong>Reperfusion:</strong> PRS in the first 5 minutes. ${K8('421–422')} Prevent hyperkalaemia. ${K8('421–422')} For ECG changes due to hyperkalaemia, calcium chloride and sodium bicarbonate, and insulin and salbutamol if there is time. ${K8('421–422')}</li>
    <li><strong>Bleeding:</strong> if there is no clinically significant bleeding, give no products. ${K8('422–423')} If there is, find the deficiency with TEG or standard tests: fibrinogen, plasma or PCC, platelets; a lysine analogue in hyperfibrinolysis. ${K8('422–423')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> (1) Write down mean PAP, wedge pressure and output and calculate the PVR of four patients: 320, 160, 160, 80 dyn·s·cm⁻⁵. ${K8(416)} (2) Draw the heart, inferior and superior vena cava, portal vein and liver; show the classic clamp, the partial clamp of the piggyback, and the VVB route inferior vena cava + portal vein → axillary vein in a separate colour. ${K8('420–422')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) What causes orthodeoxia? ${K8(415)} (2) Why is a vasoconstrictor, not a renal vasodilator, given in HRS? ${K8('416–417')} (3) How does venous thrombosis develop in a cirrhotic patient with a high INR? ${K8(418)} (4) Why does fibrinolysis worsen after reperfusion? ${K8(423)} (5) The operation is over, there is no bile and the patient is hypotensive; what diagnosis would you suspect? ${K8(423)}</div>
</section>

<section class="wrap blk ders-sec" id="kl39b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In HPS, hypoxaemia usually resolves with transplantation. ${K8('415–416')} In PPHT, K8's post-treatment eligibility criteria are mean PAP &lt;35 mmHg and PVR &lt;400 dyn·s·cm⁻⁵. ${K8('415–416')}</li>
    <li>In cirrhosis, a high PAP can be due to high output alone: calculate the PVR. ${K8(416)}</li>
    <li>The root of HRS is splanchnic vasodilatation; vasoconstrictor therapy and volume expansion serve as a bridge, and transplantation is the definitive treatment. ${K8('416–417')}</li>
    <li>PT alone does not predict bleeding well; a cirrhotic patient can both bleed and clot. ${K8(418)}</li>
    <li>A full caval clamp reduces venous return by about 50%. ${K8(422)} Piggyback preserves the cava; VVB supports venous return, but no renal or transfusion benefit has been shown. ${K8(422)}</li>
    <li>In the preanhepatic phase, do not replace potassium aggressively and do not correct sodium rapidly. ${K8('421–422')} PRS occurs in the first 5 minutes; have calcium chloride and bicarbonate ready. ${K8('421–422')}</li>
    <li>Do not give prophylactic blood products. ${K8(423)} Fibrinolysis is worst after reperfusion; an antifibrinolytic is given if significant bleeding accompanies it. ${K8(423)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="39b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/39a">← Kidney transplant in depth (DGF, non-transplant surgery) and pancreas / simultaneous pancreas–kidney (SPK) transplantation</a>
    <a href="#/dersler/klinik/39c">Next: Acute liver failure, living-donor/paediatric liver transplantation, intestinal/multivisceral transplantation and post-transplant complications (PTLD) →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl39b-1'] = soru(
    1,
    'Which of the following are true about hepatopulmonary syndrome (HPS) and portopulmonary hypertension (PPHT) in a liver transplant candidate, according to K8?',
    'K8 C2 B60 · Pulmonary complications',
    [
      { t: 'The development of PPHT is directly related to the severity of the underlying liver disease.', d: false,
        n: 'False. The presence of PPHT is not related to the severity of the liver disease [[K8 C2 s. 416]].' },
      { t: 'In a cirrhotic patient with a mean pulmonary artery pressure of 35 mmHg, a wedge pressure of 15 mmHg and a cardiac output of 10 L/min, the pulmonary vascular resistance does not meet the criterion for PPHT.', d: true,
        n: 'True. PVR = 80 × (35 − 15) / 10 = 160 dyn·s·cm⁻⁵; the criterion is a PVR above 240. Hyperdynamic circulation accounts for the raised pressure [[K8 C2 s. 416]].' },
      { t: 'In HPS, because vascular dilatation is more marked at the lung bases, standing worsens hypoxaemia.', d: true,
        n: 'True. This finding is called orthodeoxia [[K8 C2 s. 415]].' },
      { t: 'In a cirrhotic patient with PPHT, calcium channel blockers are suitable for lowering the pressure before transplantation.', d: false,
        n: 'False. They are contraindicated in cirrhosis because they worsen portal hypertension through mesenteric vasodilatation; a prostanoid, a phosphodiesterase inhibitor or an endothelin antagonist is used [[K8 C2 s. 416]].' },
      { t: 'Right heart catheterisation is needed to confirm a pressure found to be high on transthoracic echocardiography and to measure the pulmonary vascular resistance.', d: true,
        n: 'True. Echocardiography is a screening test (sensitivity 97%, specificity 77% in moderate–severe PPHT); PVR is calculated from catheter data [[K8 C2 s. 416]].' }
    ]
  );

  VERI.sorular['kl39b-2'] = soru(
    2,
    'Which of the following are true about surgical technique, venovenous bypass (VVB) and reperfusion in liver transplantation?',
    'K8 C2 B60 · Surgical phases',
    [
      { t: 'In the piggyback technique the recipient\'s retrohepatic vena cava is removed together with the liver.', d: false,
        n: 'False. In the piggyback technique the recipient\'s retrohepatic vena cava is preserved [[K8 C2 s. 420]].' },
      { t: 'In a meta-analysis of randomised studies, the use of VVB significantly reduced the incidence of renal failure.', d: false,
        n: 'False. In a meta-analysis of three studies no difference was found in renal failure or blood transfusion requirement [[K8 C2 s. 422]].' },
      { t: 'The distinguishing feature of postreperfusion syndrome is systemic hypertension developing hours after reperfusion.', d: false,
        n: 'False. The distinguishing feature is systemic hypotension and pulmonary hypertension appearing in the first 5 minutes [[K8 C2 s. 422]].' },
      { t: 'Cross-clamping the suprahepatic and infrahepatic vena cava can reduce venous return by about 50%.', d: true,
        n: 'True. VVB is used to reduce this loss of preload [[K8 C2 s. 422]].' },
      { t: 'In preparation for the potassium rise expected at reperfusion, aggressive treatment of hypokalaemia should be avoided.', d: true,
        n: 'True. Reperfusion raises potassium suddenly; aggressive replacement beforehand increases the risk of hyperkalaemia [[K8 C2 s. 421–422]].' }
    ]
  );

  VERI.sorular['kl39b-3'] = soru(
    3,
    'Which of the following are true about haemostasis and transfusion in liver transplantation?',
    'K8 C2 B60 · Haemostasis and transfusion',
    [
      { t: 'The inability to produce plasminogen activator inhibitor in the anhepatic phase can lead to the onset of fibrinolysis.', d: true,
        n: 'True. Without the inhibitor, tissue plasminogen activator is left unopposed [[K8 C2 s. 422]].' },
      { t: 'In cirrhosis, a fall in protein C can help maintain thrombin generation by offsetting the fall in procoagulant levels.', d: true,
        n: 'True. Because of this balance, PT and PTT do not predict bleeding well [[K8 C2 s. 418]].' },
      { t: 'Prophylactic platelet transfusion is recommended in a thrombocytopenic recipient even if there is no bleeding.', d: false,
        n: 'False. Prophylaxis is not recommended; intraoperative platelet transfusion is associated with acute lung injury, 1-year graft failure and increased mortality [[K8 C2 s. 423]].' },
      { t: 'Fibrinolysis is most severe after graft reperfusion.', d: true,
        n: 'True. Tissue plasminogen activator is released from graft endothelial cells and its level rises suddenly [[K8 C2 s. 423]].' },
      { t: 'Recombinant activated factor VII improves coagulation tests, but it has not been shown to reduce the need for transfusion in liver transplantation.', d: true,
        n: 'True. It also increases the risk of arterial thromboembolic events [[K8 C2 s. 422]].' }
    ]
  );
})();
