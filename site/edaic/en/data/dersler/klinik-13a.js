VERI.sorular = VERI.sorular || {};
VERI.sorular['kl13a-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Coagulation and laboratory assessment in liver disease', kaynak: '[[K7 s. 1368–1373]]',
  onermeler: [
    { t: 'INR is a sensitive test designed to monitor the risk of bleeding due to liver dysfunction.', d: false, n: 'INR is designed to monitor the anticoagulant effect of warfarin, not liver dysfunction. [[K7 s. 1368]]' },
    { t: 'In patients with severe cirrhosis and a platelet count above 40,000/μL, coagulation may be normal.', d: true, n: 'When the platelet count is >40,000/μL, coagulation may be normal in a patient with severe cirrhosis; in addition, increased vWF may support platelet activation even at lower counts. [[K7 s. 1368]]' },
    { t: 'A hypercoagulable state may be present in a patient with cirrhosis even when the INR is 3 and the platelet count is 40,000/μL.', d: true, n: 'Because some patients with cirrhosis may be hypercoagulable at these values, venous thromboembolism prophylaxis should not be withheld, and fresh frozen plasma should not be given, without appropriate assessment. [[K7 s. 1369]]' },
    { t: 'In alcoholic hepatitis, serum alanine aminotransferase is usually higher than aspartate aminotransferase.', d: false, n: 'ALT is usually higher than AST; alcoholic hepatitis, in which the reverse is seen, is the exception. [[K7 s. 1373]]' },
    { t: 'An INR that remains 1.5 or above after vitamin K administration indicates severe hepatic dysfunction.', d: true, n: 'Prothrombin time is the best indicator of the synthetic function of the liver, and an INR that remains ≥1.5 despite vitamin K indicates severe hepatic dysfunction. [[K7 s. 1373]]' }
  ]
};
VERI.sorular['kl13a-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Acute viral and drug-induced hepatitis', kaynak: '[[K7 s. 1370–1372]]',
  onermeler: [
    { t: 'The hepatitis D virus requires the presence of hepatitis B virus in the host to be infective.', d: true, n: 'Hepatitis D can be transmitted by both the faecal–oral and the percutaneous/body-fluid routes, and requires the presence of hepatitis B virus in the host to be infective. [[K7 s. 1370]]' },
    { t: 'The rate of progression of acute hepatitis B infection to chronic active hepatitis is higher than that of hepatitis C infection.', d: false, n: 'The incidence of chronic active hepatitis is 3%–10% after hepatitis B, whereas it is at least 50% after hepatitis C infection. [[K7 s. 1370]]' },
    { t: 'Post-exposure hyperimmune globulin prophylaxis is effective for both hepatitis B and hepatitis C.', d: false, n: 'Post-exposure prophylaxis with hyperimmune globulin is effective for hepatitis B but not for hepatitis C. [[K7 s. 1371]]' },
    { t: 'Halothane and phenytoin are among the agents that can cause hepatitis by an idiosyncratic mechanism.', d: true, n: 'According to the book’s classification, volatile anaesthetics (halothane), phenytoin, sulphonamides, rifampicin and indometacin are causes of idiosyncratic hepatitis. [[K7 s. 1372]]' },
    { t: 'Chlorpromazine and oral contraceptives mainly cause direct, dose-dependent hepatocellular necrosis.', d: false, n: 'Chlorpromazine, ciclosporin, oral contraceptives, anabolic steroids, erythromycin estolate and thiamazole are mainly associated with cholestatic reactions. [[K7 s. 1371–1372]]' }
  ]
};
VERI.sorular['kl13a-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Perioperative management in acute and chronic hepatitis', kaynak: '[[K7 s. 1372–1375]]',
  onermeler: [
    { t: 'Patients with chronic persistent or chronic lobular hepatitis should be managed as if cirrhosis were present.', d: false, n: 'Patients with chronic persistent or chronic lobular hepatitis are treated similarly to patients with acute hepatitis; the assumption that cirrhosis is already present applies to chronic active hepatitis. [[K7 s. 1375]]' },
    { t: 'Because perioperative mortality can reach 50% in patients presenting with acute alcohol withdrawal, only emergency surgery should be considered.', d: true, n: 'Acute alcohol withdrawal in the perioperative period may be associated with a mortality of up to 50%; therefore only emergency surgery should be considered. [[K7 s. 1372]]' },
    { t: 'Isoflurane and sevoflurane are the preferred volatile agents because they preserve hepatic blood flow and oxygen delivery.', d: true, n: 'In patients with significant liver disease, isoflurane and sevoflurane are preferred because they preserve hepatic blood flow and oxygen delivery. [[K7 s. 1366]][[K7 s. 1374]]' },
    { t: 'High mean airway pressures during controlled ventilation should be avoided because they may reduce hepatic blood flow.', d: true, n: 'Hypotension, excessive sympathetic activation and high mean airway pressures during controlled ventilation are known to reduce hepatic blood flow. [[K7 s. 1366]][[K7 s. 1374]]' },
    { t: 'In patients with autoimmune chronic active hepatitis, additional autoimmune findings such as diabetes or thyroiditis, and long-term corticosteroid use, may cause problems.', d: true, n: 'Patients with autoimmune chronic active hepatitis may present with other autoimmune findings (such as diabetes or thyroiditis) or with problems related to long-term corticosteroid therapy. [[K7 s. 1375]]' }
  ]
};

const KL13A_NAV = [
  ['giris', 'Reserve and risk'],
  ['koag', 'Coagulation'],
  ['viral', 'Viral hepatitis'],
  ['ilac', 'Drug-induced hepatitis'],
  ['periop', 'Perioperative care in acute hepatitis'],
  ['kronik', 'Chronic hepatitis'],
  ['p1', 'Part I'],
  ['p2', 'Part II'],
  ['ozet', 'Summary']
];

function kl13aSekil(ad, baslik, cap, foot) {
  return `<div class="viz kl13a-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl13a_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/13a'] = {
  grup: 'dersler',
  eyebrow: 'Clinical · Chapter 13 · Lesson 13a',
  baslik: 'Coagulation in liver disease and acute/chronic hepatitis',
  lede: 'Why does a raised INR not always mean a bleeding tendency, why is surgery postponed in acute hepatitis, and how do the chronic hepatitis subtypes change the anaesthetic plan?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL13A_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl13a-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl13a-giris"><h2>Liver reserve and the risk of perioperative decompensation</h2>
<p class="intro">Because of the liver’s remarkable functional reserve, obvious signs of disease may remain hidden until extensive damage has occurred; however, in a patient with reduced reserve, the effects of anaesthesia and surgery can precipitate hepatic decompensation and overt liver failure. [[K7 s. 1368]]</p>
${kl13aSekil('rezerv', 'Liver reserve and perioperative decompensation', 'Change the clinical stage and the reserve slider to see how hidden reserve is overwhelmed by surgical stress. [[K7 s. 1367–1368]]', 'Schematic model; incidence and surgical rates are taken from the book [[K7 s. 1367–1368]].')}
<p>The three stages in the figure summarise the transition from the silent period with high reserve to surgical stress and decompensation; therefore the absence of clinical symptoms does not exclude preoperative risk. [[K7 s. 1368]] The prevalence of liver disease is increasing. [[K7 s. 1367]] Cirrhosis, the end-stage pathology of most liver diseases, has an incidence of up to 5% in the general population in some autopsy series; it is an important cause of death in men in their fourth and fifth decades of life, and mortality rates are rising. [[K7 s. 1367]] Of patients with liver disease, 10% undergo surgical procedures in the last 2 years of their lives. [[K7 s. 1367–1368]]</p>
<p>The normal anatomical structure, dual blood supply and main metabolic functions of the liver are covered in the relevant core lessons. <a href="#/dersler/fizyoloji/65">Liver: anatomy and blood supply →</a> <a href="#/dersler/fizyoloji/66">Liver function →</a></p>
<div class="cols"><div class="card"><h4>Key principles in acute and chronic hepatitis</h4><ul>
<li>Because of the increased perioperative risk in acute hepatitis, elective surgery should be postponed until the disease has resolved, as shown by normalisation of liver tests. [[K7 s. 1366]]</li>
<li>Isoflurane and sevoflurane are the preferred volatile agents in significant liver disease because they preserve hepatic blood flow and oxygen delivery. [[K7 s. 1366]]</li>
<li>Factors that reduce hepatic blood flow should be avoided, such as hypotension, excessive sympathetic activation and high mean airway pressures during controlled ventilation. [[K7 s. 1366]]</li>
</ul></div>
<div class="card"><h4>Diagnostic limitation</h4><p>In the assessment for chronic hepatitis, laboratory results may show only a mild increase in serum aminotransferase activity, which often correlates poorly with disease severity. [[K7 s. 1366]]</p></div></div></section>

<section class="wrap blk ders-sec" id="kl13a-koag"><h2>Coagulation and viscoelastic assessment in liver disease</h2>
<p class="intro">The haemostatic changes that develop in liver disease not only increase the risk of bleeding but can also lead to hypercoagulation and thrombosis. [[K7 s. 1368]]</p>
${kl13aSekil('koag', 'Coagulation balance and viscoelastic assessment in liver disease', 'Select a condition to follow the balance on the procoagulant–anticoagulant scale, the effect of vWF and the schematic TEG/ROTEM trace. [[K7 s. 1368–1369]]', 'The scale and the viscoelastic trace are schematic; thresholds are taken from the book [[K7 s. 1368–1369]].')}
<p>Switch between the tabs above to compare how procoagulant and anticoagulant deficiencies are balanced, the role of the platelet threshold and vWF support, and the INR 3 paradox. [[K7 s. 1368–1369]] The main causes of excessive bleeding are thrombocytopenia, endothelial dysfunction, portal hypertension, renal failure and sepsis; in addition, an imbalance in the fibrinolytic system may increase clot breakdown. [[K7 s. 1368]] For the normal coagulation cascade and anticoagulant drugs, see the relevant lessons. <a href="#/dersler/fizyoloji/72">Haemostasis →</a> <a href="#/dersler/farmakoloji/24a">Coagulation physiology →</a></p>
<h3>Why are standard tests not sufficient on their own?</h3>
<ul>
<li><b>Impaired synthesis and the limits of INR.</b> Chronic liver disease is characterised by impaired synthesis of coagulation factors, which prolongs the prothrombin time (PT) and raises the international normalised ratio (INR). [[K7 s. 1368]] However, INR is designed to monitor the anticoagulant effect of warfarin, not liver dysfunction. [[K7 s. 1368]]</li>
<li><b>Parallel reduction of anticoagulant factors.</b> In liver dysfunction, anticoagulant factors such as protein C, antithrombin and tissue factor pathway inhibitor (TFPI) are also reduced and may counterbalance the effect of the prolonged PT. [[K7 s. 1368]] This can be confirmed by measuring thrombin generation in the presence of endothelium-derived thrombomodulin. [[K7 s. 1368]]</li>
<li><b>Platelet count and vWF compensation.</b> Adequate thrombin generation requires a sufficient number of functional platelets; if the platelet count is above 40,000/μL, coagulation may be normal even in severe cirrhosis. [[K7 s. 1368]] Moreover, increased von Willebrand factor (vWF) in liver disease may activate platelets and allow normal or even increased coagulation despite a much lower platelet count. [[K7 s. 1368]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl"><caption>Coagulation test abnormalities (Table 34–1; N: normal, PTT: partial thromboplastin time, TT: thrombin time) [[K7 s. 1369]]</caption><thead><tr><th>Condition</th><th>PT</th><th>PTT</th><th>TT</th><th>Fibrinogen</th></tr></thead><tbody>
<tr><td><b>Advanced liver disease</b></td><td>↑</td><td>↑</td><td>N or ↑</td><td>N or ↓</td></tr>
<tr><td>DIC</td><td>↑</td><td>↑</td><td>↑</td><td>↓</td></tr>
<tr><td>Vitamin K deficiency</td><td>↑↑</td><td>↑</td><td>N</td><td>N</td></tr>
<tr><td>Warfarin therapy</td><td>↑↑</td><td>↑</td><td>N</td><td>N</td></tr>
<tr><td>Heparin therapy</td><td>↑</td><td>↑↑</td><td>↑</td><td>N</td></tr>
<tr><td>Haemophilia (factor VIII or IX deficiency)</td><td>N</td><td>↑</td><td>N</td><td>N</td></tr>
<tr><td>Factor VII deficiency</td><td>↑</td><td>N</td><td>N</td><td>N</td></tr>
<tr><td>Factor XIII deficiency</td><td>N</td><td>N</td><td>N</td><td>N</td></tr>
</tbody></table></div>
<div class="cols"><div class="card"><h4>Viscoelastic tests (TEG, ROTEM, Sonoclot)</h4><p>Patients with cirrhosis typically have hyperfibrinolysis, but individual laboratory tests may not reflect the true state of fibrinolysis. [[K7 s. 1369]] Point-of-care thromboelastography (TEG), rotational thromboelastometry (ROTEM) and Sonoclot tests are the most suitable methods for showing the global state of the coagulation system at a given moment in liver disease. [[K7 s. 1369]]</p></div>
<div class="card"><h4>Clinical implication: VTE prophylaxis and FFP</h4><p>In some patients with cirrhosis, an INR of 3 and a platelet count of 40,000/μL may be associated with a hypercoagulable state. [[K7 s. 1369]] Therefore, venous thromboembolism (VTE) prophylaxis should not be withheld, and fresh frozen plasma (FFP) should not be given, until the patient’s coagulopathy has been appropriately assessed. [[K7 s. 1369]]</p></div></div></section>

<section class="wrap blk ders-sec" id="kl13a-viral"><h2>Acute viral hepatitis, routes of transmission and operating theatre safety</h2>
<p class="intro">Acute hepatitis is acute hepatocellular injury, usually resulting from viral infection, a drug reaction or exposure to a hepatotoxin, accompanied by varying degrees of cellular necrosis. [[K7 s. 1369]]</p>
${kl13aSekil('viral', 'Time course of acute viral hepatitis and rates of chronicity', 'Select the causative virus and the week to compare the prodrome, jaundice, 4-month recovery and rates of chronic active hepatitis. [[K7 s. 1370–1371]]', 'The time curves are schematic; durations and rates of chronicity are taken from the book [[K7 s. 1370–1371]].')}
<p>In the diagram, the first three steps show the course of recovery from acute infection. The last step compares HBV and HCV in terms of progression to chronic hepatitis and asymptomatic carriage. [[K7 s. 1370–1371]] Clinical findings depend on the severity of the inflammatory reaction and the extent of necrosis: mild inflammatory reactions present only with asymptomatic rises in serum transaminases, whereas massive hepatic necrosis presents as acute fulminant liver failure. [[K7 s. 1369–1370]]</p>
<h3>Causative viruses and clinical course</h3>
<p>Viral hepatitis is most often due to hepatitis A (HAV), B (HBV) or C (HCV) virus; hepatitis D (delta virus) and hepatitis E (enteric non-A, non-B) have also been described. [[K7 s. 1370]] Epstein–Barr virus (EBV), herpes simplex virus (HSV), cytomegalovirus (CMV) and coxsackieviruses can also cause hepatitis; COVID-19 is also associated with elevated liver enzymes. [[K7 s. 1370]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Virus</th><th>Transmission and features</th><th>Chronic active hepatitis and carrier state</th><th>Vaccine and post-exposure prophylaxis</th></tr></thead><tbody>
<tr><td><b>HAV and HEV</b></td><td>Transmitted by the faecal–oral route [[K7 s. 1370]]</td><td>Shorter and milder course than HBV and HCV [[K7 s. 1370]]</td><td>—</td></tr>
<tr><td><b>HBV</b></td><td>Transmitted mainly percutaneously and by contact with body fluids; longer and more complicated course [[K7 s. 1370]]</td><td>3%–10% chronic active hepatitis; HBsAg persists in up to 30% of carriers (immunosuppressed/haemodialysis) [[K7 s. 1370]]</td><td>Vaccination of staff is highly effective; prophylaxis with hyperimmune globulin is effective [[K7 s. 1371]]</td></tr>
<tr><td><b>HCV</b></td><td>Transmitted mainly percutaneously and by contact with body fluids; longer and more complicated course [[K7 s. 1370]]</td><td>At least 50% chronic active hepatitis; ~0.5%–1% asymptomatic carriage is associated with detectable HCV RNA [[K7 s. 1370–1371]]</td><td>There is no vaccine or protective immunity; hyperimmune globulin is ineffective; effective treatments exist, but HCC surveillance continues [[K7 s. 1371]]</td></tr>
<tr><td><b>HDV (delta)</b></td><td>Can be transmitted by either route; requires the presence of HBV in the host to be infective [[K7 s. 1370]]</td><td>—</td><td>—</td></tr>
</tbody></table></div>
<p>Patients usually have a mild prodromal period of 1–2 weeks (fatigue, malaise, low-grade fever, nausea and vomiting), after which jaundice may develop. [[K7 s. 1370]] Jaundice typically lasts 2–12 weeks, but complete recovery, as shown by serum transaminase measurements, often takes 4 months. [[K7 s. 1370]] Serological tests are needed to identify the causative agent; cholestasis can be an important finding, and fulminant liver failure may rarely develop. [[K7 s. 1370]]</p>
<h3>Infection control for operating theatre staff</h3>
<p>Asymptomatic infectious carriers pose an important health hazard to operating theatre staff. [[K7 s. 1371]] “Universal precautions” (gloves, mask, protective eyewear and not re-capping needles) must be applied fully to avoid direct contact with blood and secretions. [[K7 s. 1371]]</p>
<div class="note plain"><b>Atlas note.</b> The book states that most patients with chronic hepatitis C do not appear highly infectious because of a low viral load, and that approximately 0.5%–1% are carriers [[K7 s. 1370]]. According to current infection control guidelines, because HCV often runs an asymptomatic course and can be transmitted unnoticed, standard precautions are followed in full for every patient, and HCV RNA testing is used to assess for active infection.</div></section>

<section class="wrap blk ders-sec" id="kl13a-ilac"><h2>Drug- and toxin-induced hepatitis</h2>
<p class="intro">Drug-induced hepatitis may result from direct, dose-dependent toxicity of the drug or its metabolite, from an idiosyncratic reaction, or from a combination of the two mechanisms, and it often mimics viral hepatitis. [[K7 s. 1371]]</p>
${kl13aSekil('ilac', 'Patterns of hepatocyte injury due to drugs and toxins (Table 34–2)', 'Tap the numbered points on the schematic section of a liver lobule to see the mechanisms of injury and the responsible agents. [[K7 s. 1371–1372]]', 'Schematic histological illustration; the classification of agents is taken from Table 34–2 [[K7 s. 1371–1372]].')}
<p>In the figure, each tab separates a different mechanism of injury and the responsible agents; the three key steps of alcoholic fatty infiltration are also summarised in the first tab. [[K7 s. 1371–1372]] Alcoholic hepatitis is probably the most common form of drug-induced hepatitis, but the aetiology may not be clear from the history. [[K7 s. 1371]] Chronic alcohol intake can also cause hepatomegaly due to fatty infiltration of the liver; this picture reflects impaired fatty acid oxidation, increased fatty acid uptake and esterification, and decreased lipoprotein synthesis and secretion. [[K7 s. 1371]]</p>
<ul>
<li><b>Toxins causing fulminant liver injury.</b> Ingestion of 25 g or more of paracetamol (acetaminophen) usually results in fatal fulminant hepatotoxicity; carbon tetrachloride and certain mushroom species (<em>Amanita</em>, <em>Galerina</em>) can also cause fatal hepatotoxicity. [[K7 s. 1371]]</li>
<li><b>Cholestatic drug reaction.</b> Some drugs, such as chlorpromazine and oral contraceptives, can cause cholestatic-type liver reactions. [[K7 s. 1371]]</li>
<li><b>Inhalational agents.</b> Halothane is among the causes of idiosyncratic hepatitis; the pharmacology of volatile anaesthetics is detailed in the relevant lesson. [[K7 s. 1372]] <a href="#/dersler/farmakoloji/09e">Inhalational agents →</a></li>
</ul>
<div class="note plain"><b>Atlas note.</b> The book states that ingestion of 25 g or more of paracetamol usually results in fatal fulminant hepatotoxicity [[K7 s. 1371]]. In current clinical toxicology, because paracetamol hepatotoxicity can develop at much lower doses, a suspected overdose is assessed early, without waiting for symptoms.</div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Mechanism (Table 34–2)</th><th>Drugs and other substances</th></tr></thead><tbody>
<tr><td><b>Toxic</b></td><td>Alcohol, paracetamol, salicylates, tetracyclines, trichloroethylene, vinyl chloride, carbon tetrachloride, yellow phosphorus, poisonous mushrooms (<em>Amanita</em>, <em>Galerina</em>) [[K7 s. 1371–1372]]</td></tr>
<tr><td><b>Idiosyncratic</b></td><td>Volatile anaesthetics (halothane), phenytoin, sulphonamides, rifampicin, indometacin [[K7 s. 1372]]</td></tr>
<tr><td><b>Toxic and idiosyncratic</b></td><td>Methyldopa, isoniazid, sodium valproate, amiodarone [[K7 s. 1372]]</td></tr>
<tr><td><b>Mainly cholestatic</b></td><td>Chlorpromazine, ciclosporin, oral contraceptives, anabolic steroids, erythromycin estolate, thiamazole (methimazole) [[K7 s. 1372]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl13a-periop"><h2>Perioperative assessment, emergency surgery and intraoperative management in acute hepatitis</h2>
<p class="intro">In patients with acute hepatitis, elective surgery should be postponed because of the increased perioperative risk; for emergency surgery, the focus should be on preserving hepatic function and managing complications such as withdrawal or synthetic failure. [[K7 s. 1372–1374]]</p>
${kl13aSekil('periop', 'Algorithm for perioperative decisions and organ protection in acute hepatitis', 'Follow the steps to see the decision branches for urgency, acute alcohol withdrawal, coagulopathy and anaesthesia that preserves hepatic blood flow. [[K7 s. 1372–1374]]')}
<p>The steps extend from the preoperative decision to postpone, through laboratory interpretation in emergency surgery and the distinction between withdrawal and intoxication, to intraoperative management that preserves hepatic blood flow. [[K7 s. 1372–1374]]</p>
<h3>Timing of surgery and interpretation of laboratory tests</h3>
<p>Elective surgery should be postponed until the disease resolves, as shown by normalisation of liver tests, because patients with hepatitis are at risk of worsening liver function and of complications of liver failure such as encephalopathy, coagulopathy or hepatorenal syndrome. [[K7 s. 1372–1373]] Acute alcohol toxicity greatly complicates anaesthetic management; because acute alcohol withdrawal in the perioperative period may be associated with a mortality of up to 50%, only emergency surgery should be considered in these patients. [[K7 s. 1372]]</p>
<div class="cols"><div class="card"><h4>Key laboratory tests to request</h4><p>Blood urea nitrogen, serum electrolytes, creatinine, glucose, transaminases, bilirubin, alkaline phosphatase, albumin, platelet count, PT and, when possible, serum HBsAg should be measured; a blood alcohol level is useful if the history or examination suggests recent ethanol intake. [[K7 s. 1373]]</p></div>
<div class="card"><h4>Clinical interpretation of the tests</h4><ul>
<li><b>Transaminases.</b> The rise does not necessarily correlate with the amount of hepatic necrosis; in alcoholic hepatitis AST &gt; ALT, whereas in other causes ALT &gt; AST is usual. [[K7 s. 1373]]</li>
<li><b>Bilirubin and ALP.</b> Usually only moderately elevated, except in the cholestatic variant. [[K7 s. 1373]]</li>
<li><b>PT and albumin.</b> PT is the best indicator of hepatic synthesis, and persistent prolongation after vitamin K (INR ≥1.5) indicates severe dysfunction; hypoalbuminaemia is usually not seen unless the disease is prolonged or there is severe malnutrition or chronic illness. [[K7 s. 1373]]</li>
<li><b>Electrolytes and glucose.</b> Hypokalaemia and metabolic alkalosis due to vomiting, and hypoglycaemia, are not uncommon; hypomagnesaemia, which predisposes to arrhythmias, may be present with chronic alcohol use. [[K7 s. 1373]]</li>
</ul></div></div>
<h3>Preanaesthetic assessment and premedication for emergency surgery</h3>
<ul>
<li><b>History, fluid status and electrolytes.</b> Ask about alcohol intake, intravenous drug use, recent transfusions and previous anaesthetics; if nausea or vomiting is present, dehydration and electrolyte abnormalities should be anticipated and corrected. [[K7 s. 1373]]</li>
<li><b>Neurological distinction.</b> Changes in mental status may indicate severe hepatic impairment; in alcohol use disorder, inappropriate behaviour or obtundation suggests acute intoxication, whereas tremor, irritability, tachycardia and hypertension usually reflect withdrawal. [[K7 s. 1373]]</li>
<li><b>Premedication and coagulation.</b> Fresh frozen plasma may be needed to correct coagulopathy. [[K7 s. 1373]] Premedication is generally not given in advanced liver disease; however, benzodiazepines and thiamine are indicated in patients with acute alcohol withdrawal or at risk of it. [[K7 s. 1373]] Benzodiazepines should be given with caution because they can precipitate hepatic coma in an encephalopathic patient; in some patients this can be reversed with flumazenil. [[K7 s. 1373–1374]]</li>
</ul>
<h3>Intraoperative management</h3>
<p>The aim of intraoperative management is to preserve existing hepatic function. [[K7 s. 1374]] Some patients with viral hepatitis may show increased central nervous system sensitivity to anaesthetics, whereas those with alcohol use disorder often show cross-tolerance to both intravenous and volatile anaesthetics. [[K7 s. 1374]] Close cardiovascular monitoring is required because the cardiac depressant effects of alcohol add to those of the anaesthetics and alcoholic cardiomyopathy may be present. [[K7 s. 1374]]</p>
<ul>
<li><b>Choice of inhalational agent.</b> Because most intravenous agents depend on the liver for metabolism or elimination, inhalational anaesthetics are generally preferred; in particular, isoflurane and sevoflurane preserve hepatic blood flow and oxygen delivery. [[K7 s. 1374]]</li>
<li><b>Intravenous agents.</b> Because their effect is terminated by redistribution rather than metabolism, standard induction doses can generally be used; however, with high or repeated doses, especially of opioids, the duration of action may be prolonged. [[K7 s. 1374]]</li>
<li><b>Preserving perfusion and regional anaesthesia.</b> Hypotension, excessive sympathetic activation and high mean airway pressures during controlled ventilation should be avoided; in the absence of coagulopathy, regional anaesthesia, including major conduction blocks, can be used provided hypotension is avoided. [[K7 s. 1374]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl13a-kronik"><h2>Classification of chronic hepatitis and anaesthetic management</h2>
<p class="intro">Chronic hepatitis is persistent hepatic inflammation lasting more than 6 months, as shown by elevated serum aminotransferases, and it is divided into three biopsy-based syndromes. [[K7 s. 1374]]</p>
${kl13aSekil('kronik', 'Liver biopsy in chronic hepatitis subtypes and progression to cirrhosis', 'Tap the numbered points to see the three biopsy patterns and their effect on anaesthetic management. [[K7 s. 1374–1375]]', 'Schematic biopsy sections; the classification and cirrhosis rates are taken from the book [[K7 s. 1374–1375]].')}
<p>In most cases of chronic active hepatitis, immunological factors and genetic predisposition may be responsible. [[K7 s. 1375]] The four tabs in the figure show how the distinction by biopsy and aetiology splits the anaesthetic plan into two main pathways — the acute hepatitis approach or the cirrhosis approach. [[K7 s. 1374–1375]] According to liver biopsy, patients can be classified as having chronic persistent hepatitis, chronic lobular hepatitis or chronic active hepatitis. [[K7 s. 1374]] Chronic active hepatitis involves destruction of the normal cellular architecture and “piecemeal necrosis” on biopsy; signs of cirrhosis are present at the outset or develop over time in 20%–50% of patients. [[K7 s. 1374–1375]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Subtype</th><th>Features and aetiology</th><th>Anaesthetic approach</th></tr></thead><tbody>
<tr><td><b>Chronic persistent or chronic lobular hepatitis</b></td><td>Aminotransferase elevation lasting more than six months; the enzyme rise usually remains mild and correlates poorly with severity [[K7 s. 1374–1375]]</td><td>Managed similarly to patients with acute hepatitis [[K7 s. 1375]]</td></tr>
<tr><td><b>Chronic active hepatitis</b></td><td>Most often a sequela of HBV or HCV; other causes are drugs (methyldopa, isoniazid, nitrofurantoin) and autoimmune disease; fatigue, recurrent jaundice, arthritis and serositis may occur [[K7 s. 1375]]</td><td>Cirrhosis should be assumed to be already present and the patient managed accordingly [[K7 s. 1375]]</td></tr>
<tr><td><b>Autoimmune chronic active hepatitis</b></td><td>Cases not due to HBV/HCV are mostly treated with long-term corticosteroids, with or without azathioprine [[K7 s. 1375]]</td><td>In addition to cirrhosis management, autoimmune comorbidities such as diabetes or thyroiditis and the problems of long-term corticosteroid use are assessed [[K7 s. 1375]]</td></tr>
</tbody></table></div>
<p>In those with progressive disease, signs of cirrhosis become dominant over time. [[K7 s. 1375]] The detailed multiorgan management of patients with chronic active hepatitis and cirrhosis is covered in the next lesson. <a href="#/dersler/klinik/13b">Cirrhosis: multiorgan effects and perioperative management →</a></p></section>

<section class="wrap blk ders-sec" id="kl13a-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl13a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl13a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl13a-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl13a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A patient with a history of acute alcohol intake, vomiting and jaundice is being assessed for emergency laparotomy; laboratory tests show AST 240 U/L, ALT 110 U/L, INR 1.8 and platelets 48,000/μL. [[K7 s. 1368–1373]] How would you manage the preoperative risks, the coagulation assessment and the intraoperative anaesthetic plan?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li><b>Timing and alcohol status.</b> Elective surgery is postponed in acute hepatitis, but because this patient is an emergency, the cause and severity are assessed rapidly; because mortality can reach 50% in acute alcohol withdrawal, intoxication (obtundation, inappropriate behaviour) is distinguished from withdrawal (tremor, irritability, tachycardia, hypertension). [[K7 s. 1372–1373]]</li>
<li><b>Laboratory tests and metabolic correction.</b> BUN, electrolytes, creatinine, glucose, bilirubin, ALP, albumin and, if possible, HBsAg are reviewed; hypokalaemia/metabolic alkalosis due to vomiting, alcohol-related hypomagnesaemia and hypoglycaemia are corrected. [[K7 s. 1373]] An AST &gt; ALT pattern is consistent with alcoholic hepatitis, and a persistent INR ≥1.5 after vitamin K indicates severe synthetic impairment. [[K7 s. 1373]]</li>
<li><b>Interpretation of coagulation.</b> A raised INR and a platelet count of 48,000/μL do not by themselves reflect the degree of bleeding; reduced protein C, antithrombin and TFPI may help maintain haemostatic balance, and increased vWF may promote platelet activation. Assess haemostasis with TEG, ROTEM or Sonoclot before giving FFP empirically or stopping VTE prophylaxis. [[K7 s. 1368–1369]]</li>
<li><b>Premedication and encephalopathy warning.</b> Routine premedication is avoided in advanced disease; thiamine and a benzodiazepine are given if there is acute alcohol withdrawal or a risk of it, but remember that benzodiazepines can precipitate hepatic coma in an encephalopathic patient (flumazenil if needed). [[K7 s. 1373–1374]]</li>
<li><b>Intraoperative management.</b> Close cardiovascular monitoring is performed because of cross-tolerance in alcoholics, additive myocardial depression and alcoholic cardiomyopathy; after a standard IV induction dose, isoflurane or sevoflurane, which preserve hepatic blood flow and O₂ delivery, is chosen for maintenance. [[K7 s. 1374]] Hypotension, excessive sympathetic activation and high mean airway pressure are avoided; remember that repeated high doses of IV opioids will have a prolonged effect. [[K7 s. 1374]]</li>
</ol>
<div class="note"><b>Draw / Explain.</b> Draw the parallel reduction of procoagulant factors and anticoagulant proteins (protein C, antithrombin, TFPI) in chronic liver disease, together with platelets >40,000/μL and increased vWF support, as a balance diagram, and explain the place of TEG/ROTEM/Sonoclot. [[K7 s. 1368–1369]]</div>
<h3>Possible follow-up questions</h3><ul>
<li>How do you protect the theatre team against HBV and HCV transmission, and what is the difference between the two viruses in post-exposure management? [[K7 s. 1370–1371]]</li>
<li>If biopsy in an elective patient shows chronic active hepatitis, how does your anaesthetic approach differ from that for chronic persistent hepatitis? [[K7 s. 1374–1375]]</li>
<li>In the absence of coagulopathy, can a neuraxial or major conduction block be performed in this patient, and what is the key condition? [[K7 s. 1374]]</li>
<li>How does the transaminase ratio differ between acute hepatitis due to causes other than alcohol and alcoholic hepatitis? [[K7 s. 1373]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl13a-ozet"><h2>Summary</h2><ul class="ozet">
<li>The liver’s large reserve may mask symptoms; with reduced reserve, anaesthesia and surgery can precipitate decompensation. [[K7 s. 1368]]</li>
<li>In liver disease there is a risk of both bleeding and thrombosis; because of reduced anticoagulants and increased vWF, INR alone is not a reliable guide, and the global state is assessed with TEG, ROTEM or Sonoclot. [[K7 s. 1368–1369]]</li>
<li>HBV and HCV are transmitted percutaneously/by body fluids, and their rates of chronic active hepatitis are 3%–10% and ≥50%, respectively; vaccine and hyperimmune globulin are effective against HBV, whereas there is no vaccine for HCV and hyperimmune globulin is ineffective. [[K7 s. 1370–1371]]</li>
<li>In acute hepatitis elective surgery is postponed, and because mortality can reach 50% in acute alcohol withdrawal, only emergency surgery is considered; a persistent INR ≥1.5 after vitamin K indicates severe dysfunction. [[K7 s. 1372–1373]]</li>
<li>Isoflurane and sevoflurane preserve hepatic blood flow and O₂ delivery; hypotension, excessive sympathetic activation and high mean airway pressure are avoided. [[K7 s. 1366]][[K7 s. 1374]]</li>
<li>Chronic persistent and lobular hepatitis are managed like acute hepatitis, whereas chronic active hepatitis (20%–50% develop cirrhosis) is managed as if cirrhosis were present. [[K7 s. 1374–1375]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="13a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/12b">← Urological cancer surgery (robotic prostatectomy, nephrectomy) and renal transplantation</a><a href="#/dersler/klinik/13b">Next: Cirrhosis: multiorgan effects and perioperative management →</a></nav></section>`
};
