VERI.sorular = VERI.sorular || {};
(() => {
  const soru = (no, kok, kaynak, satirlar) => ({
    no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia',
    onermeler: satirlar.map(([t, d, n]) => ({ t, d, n })),
  });
  VERI.sorular['kl13b-1'] = soru(1, 'Portal hypertension and bleeding', '[[K7 s. 1376–1380]]', [
    ['Portal hypertension requires hepatocyte necrosis.', false, 'In congenital hepatic fibrosis, portal hypertension can develop while hepatocyte function is preserved. [[K7 s. 1376]]'],
    ['Variceal bleeding can precipitate encephalopathy.', true, 'Breakdown of blood in the gut increases the amount of nitrogen absorbed. [[K7 s. 1378]]'],
    ['The frequency of encephalopathy is expected to fall after TIPS.', false, 'Portal pressure and bleeding may fall while the frequency of encephalopathy may rise. [[K7 s. 1379]]'],
    ['Congestive splenomegaly contributes to leucopenia.', true, 'Splenic congestion largely explains both leucopenia and thrombocytopenia. [[K7 s. 1380]]'],
    ['The clearance of fibrinolytic activators is increased.', false, 'Reduced clearance may increase fibrinolysis. [[K7 s. 1380]]'],
  ]);
  VERI.sorular['kl13b-2'] = soru(2, 'Cardiopulmonary assessment', '[[K7 s. 1381–1384]]', [
    ['Low afterload can mask left ventricular dysfunction.', true, 'Because systemic resistance is reduced, an initial echocardiogram may be read as normal. [[K7 s. 1381]]'],
    ['Orthodeoxia is a fall in oxygen saturation on sitting up or standing.', true, 'Desaturation appears when seated or standing. [[K7 s. 1382]]'],
    ['For HPS screening, the book recommends taking the measurement with the patient lying supine and breathing room air.', false, 'The book gives the threshold for investigation as SpO₂ <96% on room air when seated. [[K7 s. 1383]]'],
    ['In POPH, right ventricular function is decisive during transplantation.', true, 'The right ventricle must adapt to increased output, volume and pulmonary resistance. [[K7 s. 1384]]'],
    ['The curative treatment for HPS is liver transplantation.', true, 'There is no medical cure, and recovery takes time after transplantation. [[K7 s. 1383]]'],
  ]);
  VERI.sorular['kl13b-3'] = soru(3, 'Perioperative decisions in the patient with ascites', '[[K7 s. 1385–1389]]', [
    ['In a patient with ascites alone, diuresis aims at a loss of 1 kg per day.', false, 'If there is no peripheral oedema, the daily loss should not exceed 0.5 kg. [[K7 s. 1386]]'],
    ['Hepatorenal syndrome may follow aggressive diuresis.', true, 'Excessive diuresis, bleeding, sepsis and major surgery can precipitate the functional renal disorder. [[K7 s. 1385]]'],
    ['The maintenance dose of rocuronium must be increased in the same way as the loading dose.', false, 'A large volume of distribution may necessitate a larger loading dose, whereas dependence on hepatic elimination calls for a smaller maintenance dose. [[K7 s. 1387]]'],
    ['With a large intrapulmonary shunt the patient may not tolerate nitrous oxide.', true, 'Shunt and impaired oxygenation may limit the choice of anaesthetic gas. [[K7 s. 1388]]'],
    ['In red cell transfusion, citrate binds plasma calcium.', true, 'Citrate metabolism may be impaired in cirrhosis, and intravenous calcium may be needed. [[K7 s. 1389]]'],
  ]);
})();

// Şema verileri hem sayfanın ilk okuma görünümünde hem etkileşimli çizimde kullanılır.
const KL13B_YOLLAR = {
  hasar: [
    ['Tissue', 'Hepatocyte necrosis', 'Fibrosis and nodular regeneration', 'Fibrosis and nodular regeneration following hepatocyte damage alter the cellular and vascular architecture of the liver. [[K7 s. 1376]]'],
    ['Portal flow', 'Disrupted vascular architecture', 'Portal hypertension and varices', 'Tissue remodelling impedes portal venous flow, and varices develop. [[K7 s. 1376]]'],
    ['Organ function', 'Loss of synthesis and metabolism', 'Multiple organ dysfunction', 'Toxins that the liver can no longer clear cause widespread endothelial damage; together with the loss of synthesis and metabolism, this may affect other organs too. [[K7 s. 1376]]'],
  ],
  kanama: [
    ['Initial support', 'Active variceal bleeding', 'Restore intravascular volume', 'The blood lost is replaced with intravenous fluid and blood products. [[K7 s. 1379]]'],
    ['Endoscopy', 'Find the source of bleeding', 'Local control of bleeding', 'Endoscopy shows the source and allows sclerosant injection, electrocoagulation, haemoclips or banding. Endoscopic unipolar cautery can interfere with implanted pacemakers and defibrillators. [[K7 s. 1378–1379]]'],
    ['Portal pressure', 'Portal hypertension', 'Shunt with TIPS', 'Creating a percutaneous transjugular intrahepatic portosystemic shunt (TIPS) can lower portal pressure and reduce subsequent bleeding, but may increase the frequency of encephalopathy. [[K7 s. 1379]]'],
    ['Continuing bleeding', 'Bleeding continues or recurs', 'Consider emergency surgery', 'If surgery is needed, hepatic reserve determines risk. The book describes shunting as the usual approach for low-risk patients and lists ablation, oesophageal transection or gastric devascularisation for high-risk patients. [[K7 s. 1379]]'],
  ],
  rezerv: [
    ['Group A', 'Bilirubin <2.0 mg/dL', 'Albumin above 3.5 g/dL', 'There is no ascites or encephalopathy, nutrition is excellent and the mortality in the table is 2–5%. [[K7 s. 1379]]'],
    ['Group B', 'Bilirubin 2.0–3.0 mg/dL', 'Albumin 3.0–3.5 g/dL', 'Ascites is controlled, encephalopathy is minimal, nutrition is good and the mortality in the table is 10%. [[K7 s. 1379]]'],
    ['Group C', 'Bilirubin >3.0 mg/dL', 'Albumin <3.0 g/dL', 'Ascites is hard to control, the patient is comatose, nutrition is poor and the mortality in the table is 50%. [[K7 s. 1379]]'],
  ],
  akciger: [
    ['HPS', 'Arteriolar dilatation', 'Right-to-left shunt', 'Hepatopulmonary syndrome (HPS) is considered when advanced liver disease is accompanied by intrapulmonary arteriolar dilatation and low saturation. [[K7 s. 1382]]'],
    ['POPH', 'Vasoconstriction and fibrosis', 'Increased load on the right ventricle', 'In portopulmonary hypertension (POPH), where portal hypertension is accompanied by pulmonary hypertension, smooth muscle and intimal proliferation, vasoconstriction and eventually fibrosis increase resistance to flow. [[K7 s. 1382–1383]]'],
  ],
  poph: [
    ['Mild', 'mPAP 25–35 mmHg', 'Rise in output at reperfusion', 'Transplant mortality does not appear to be increased in mild POPH, but if output rises markedly when blood flow begins in the new graft, early recovery may be difficult. [[K7 s. 1384]]'],
    ['Moderate', '35 < mPAP < 45 mmHg', 'Transplant risk increases', 'Mortality at transplantation is substantial in this group. Assess how the right ventricle responds to increased blood volume, cardiac output and pulmonary vascular resistance. [[K7 s. 1384]]'],
    ['Severe', 'mPAP >45 mmHg', 'Assess right ventricular reserve', 'Mortality at transplantation is substantial in severe POPH. Right ventricular failure puts the graft at risk of congestion and loss. [[K7 s. 1384]]'],
  ],
  kontrast: [
    ['Screening', 'Seated, room air', 'Investigate if SpO₂ <96%', 'Pulse oximetry is the screening tool; when low saturation is found, impaired gas exchange accompanying liver disease and intrapulmonary vascular communications are investigated. [[K7 s. 1382–1383]]'],
    ['Gas exchange', 'Difference between alveolar and arterial oxygen tensions', 'Oxygen gradient >15 mmHg', 'An increased alveolar–arterial oxygen gradient is among the diagnostic criteria for HPS, together with liver disease and pulmonary arteriovenous communications. [[K7 s. 1382]]'],
    ['Contrast echo', 'Contrast in the right heart first', 'In the left heart after 4–6 beats', 'Count the beats after agitated saline is seen in the right chambers; a delayed appearance in the left heart indicates intrapulmonary arteriovenous passage. [[K7 s. 1382]]'],
    ['Scintigraphy', 'Perfusion with technetium-99m', 'Brain uptake >6%', 'On lung perfusion imaging with macroaggregated albumin, brain uptake above this threshold is the other way of demonstrating pulmonary arteriovenous communications. [[K7 s. 1382]]'],
  ],
  diurez: [
    ['Ascites alone', 'No peripheral oedema', 'Loss of at most 0.5 kg/day', 'While reducing the ascites over a few days, weigh the patient every day: with ascites alone, daily weight loss should not exceed half a kilogram. [[K7 s. 1386]]'],
    ['Ascites and oedema', 'Peripheral oedema is also present', 'Loss of at most 1 kg/day', 'When ascites is accompanied by peripheral oedema, the daily upper limit is 1 kg, and weight monitoring helps to prevent excessive depletion of intravascular volume. [[K7 s. 1386]]'],
    ['Hyponatraemia', 'Serum Na⁺ <130 mEq/L', 'Water intake <1.5 L/day', 'In dilutional hyponatraemia, if sodium is below this threshold, water is also restricted, and the potassium deficit is corrected before surgery. [[K7 s. 1385–1386]]'],
  ],
  bobrek: [
    ['Trigger', 'Bleeding, diuresis, sepsis, surgery', 'Renal function deteriorates', 'Hepatorenal syndrome is considered when progressive oliguria appears in a cirrhotic patient after gastrointestinal bleeding, aggressive diuresis, sepsis or major surgery. [[K7 s. 1385]]'],
    ['Vascular response', 'Splanchnic vessels dilate', 'Renal vessels constrict', 'Splanchnic vasodilatation may explain the increased vasoconstriction in the renal vessels; as the glomerular filtration rate of the kidney falls, urine volume gradually decreases. [[K7 s. 1385]]'],
    ['Clinical picture', 'Sodium retention and azotaemia', 'Refractory ascites and oliguria', 'The kidneys continue to retain sodium despite very low urine output. Refractory ascites and azotaemia accompany this syndrome, which has a very high mortality rate. [[K7 s. 1385]]'],
    ['Treatment', 'Correct the intravascular deficit', 'Albumin and a vasoconstrictor', 'The aim of support is to preserve renal function; in medical treatment an albumin infusion is combined with a vasoconstrictor, but unless liver transplantation is performed, support often proves inadequate. [[K7 s. 1385–1386]]'],
    ['Prolonged injury', 'Acute tubular necrosis', 'Possibility of combined transplantation', 'If the initial functional impairment is prolonged, acute tubular necrosis develops, and combined liver–kidney transplantation may then be considered. [[K7 s. 1385–1386]]'],
  ],
  beyin: [
    ['Precipitant', 'Blood in the gastrointestinal tract', 'The absorbed nitrogen load increases', 'Variceal bleeding both disturbs the circulation and can precipitate encephalopathy through digested blood. [[K7 s. 1378–1379]]'],
    ['Lactulose', '30–50 mL orally', 'Every 8 hours', 'Lactulose is an osmotic laxative and probably also suppresses ammonia production by intestinal bacteria. [[K7 s. 1386–1387]]'],
    ['Neomycin', '500 mg orally', 'Every 6 hours', 'Neomycin is also useful in reducing the absorption of ammonia from the gut and probably suppresses bacterial ammonia production. [[K7 s. 1386–1387]]'],
  ],
  induksiyon: [
    ['Regional', 'Coagulation and platelets', 'Avoid hypotension', 'Regional anaesthesia can be used if there is no coagulopathy or thrombocytopenia, but hepatic artery perfusion must be preserved. [[K7 s. 1387]]'],
    ['General', 'Induction with propofol', 'Isoflurane or sevoflurane', 'A commonly used approach in general anaesthesia is propofol followed by isoflurane or sevoflurane in an oxygen–air mixture. [[K7 s. 1387]]'],
    ['Active bleeding', 'Instability or active bleeding', 'Awake intubation or rapid sequence induction', 'If rapid sequence induction is chosen, the book recommends adding suxamethonium or rocuronium to ketamine or etomidate. [[K7 s. 1388]]'],
  ],
  izlem: [
    ['Hypoxaemia', 'Oxygen saturation and arterial blood gases', 'Assess shunt and gas exchange', 'With a large intrapulmonary shunt, nitrous oxide may not be tolerated, and PEEP may be needed for hypoxaemia due to ventilation/perfusion mismatch. [[K7 s. 1388]]'],
    ['Oliguria', 'Assess intravascular volume', 'Reassess urine output', 'If urine output remains low despite adequate intravascular fluid replacement, mannitol may be considered. [[K7 s. 1388]]'],
    ['Drainage of ascites', 'Rapid fluid shifts', 'Volume and renal perfusion', 'After a large volume of ascites is drained, substantial intravenous fluid replacement is often needed to prevent profound hypotension and acute kidney injury or failure. [[K7 s. 1388–1389]]'],
  ],
};

(() => {
  const nav = [['hasar','Cirrhosis'],['kanama','Variceal bleeding'],['rezerv','Reserve and blood products'],['akciger','Heart and pulmonary vessels'],['asit','Respiratory mechanics'],['diurez','Kidney and fluids'],['beyin','Encephalopathy'],['induksiyon','Anaesthetic technique'],['izlem','Intraoperative monitoring'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  const sekil = (id, ad, aciklama) => `<figure class="viz kl13b-sekil"><h3 class="viz-head">${ad}</h3><div data-viz="kl13b_${id}">${(KL13B_YOLLAR[id] || []).map(([etiket, ilk, son, metin]) => `<p><b>${etiket} · ${ilk} · ${son}.</b> ${metin}</p>`).join('')}</div><figcaption class="viz-cap" aria-live="polite">${aciklama}</figcaption></figure>`;
  SAYFALAR['dersler/klinik/13b'] = {
    grup: 'dersler', eyebrow: 'Clinical · Chapter 13 · Lesson 13b',
    baslik: 'Cirrhosis: multi-organ effects and perioperative management',
    lede: 'In a patient presenting with variceal bleeding, how do you support the circulation while taking encephalopathy, breathing and renal perfusion into account?',
    html: `<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad]) => `<button type="button" data-scroll="kl13b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl13b-hasar"><h2>From liver injury to multiorgan disease</h2>
<p class="intro">Cirrhosis progresses through inflammation, hepatocyte injury, fibrosis and regeneration, and eventually leads to liver failure. [[K7 s. 1375–1376]]</p>
${sekil('hasar','Which function fails, and why?','Obstruction of portal flow and loss of hepatocyte function predispose to different complications. [[K7 s. 1376]]')}
<h3>Assess the cause and the reserve together</h3>
<p>In the book's US data, as morbid obesity has become more common, non-alcoholic steatohepatitis (NASH, fatty liver) has overtaken alcohol-related cirrhosis. [[K7 s. 1375–1376]] Chronic active hepatitis can lead to postnecrotic cirrhosis, and chronic right heart failure to cardiac cirrhosis. [[K7 s. 1376]]</p>
<p>Chronic biliary inflammation or obstruction (primary biliary cirrhosis, sclerosing cholangitis), autoimmune hepatitis, haemochromatosis, Wilson's disease and α₁-antitrypsin deficiency are other causes; a proportion are cryptogenic. [[K7 s. 1376]]</p>
<ul><li><b>Presentation.</b> Findings may not reflect the severity of the disease well: onset may be silent, and over time most patients develop jaundice and ascites. [[K7 s. 1376]] Spider angiomata, palmar erythema, gynaecomastia and splenomegaly may be seen. [[K7 s. 1376]]</li>
<li><b>Three major complications.</b> Variceal bleeding due to portal hypertension, refractory fluid retention with ascites and hepatorenal syndrome, and hepatic encephalopathy or coma are the prominent problems. [[K7 s. 1376]] About 10% have spontaneous bacterial peritonitis at least once. [[K7 s. 1376]] Especially in viral aetiology, hepatocellular carcinoma may develop even after the virus has been eliminated with antivirals. [[K7 s. 1376]]</li>
<li><b>Advanced disease.</b> Because functional reserve is limited, liver function may deteriorate around the time of surgery. [[K7 s. 1377]] A high Model for End-stage Liver Disease (MELD) score reflects the urgency of transplantation; in a patient with limited life expectancy without transplantation, marked deconditioning, frailty, severe muscle wasting and an abdomen distended by litres of ascites may be seen. [[K7 s. 1377]]</li></ul>
<h3>Other routes to portal hypertension</h3>
<p>In schistosomiasis, idiopathic portal fibrosis (Banti syndrome) and congenital hepatic fibrosis, fibrosis can develop without necrosis and nodular regeneration. [[K7 s. 1376]] Although hepatocyte function is often preserved, the complications of portal hypertension can still appear. [[K7 s. 1376]]</p>
<p>In Budd–Chiari syndrome, outflow is obstructed at the level of the hepatic veins or the inferior vena cava. [[K7 s. 1376]] The cause may be venous thrombosis due to hypercoagulability, a tumour thrombus (for example, from renal cancer), or occlusive disease of the sublobular hepatic veins. [[K7 s. 1376]]</p></section>

<section class="wrap blk ders-sec" id="kl13b-kanama"><h2>Two threats in variceal bleeding</h2>
<p class="intro">Massive gastro-oesophageal variceal bleeding is an important cause of morbidity and death: breakdown of blood in the gut adds a nitrogen load to the effects of acute blood loss. [[K7 s. 1378]]</p>
${sekil('kanama','From the source of bleeding to the next decision','Supportive treatment is often accompanied by endoscopic diagnosis and control of bleeding. [[K7 s. 1378–1379]]')}
<p>When portal pressure rises, portosystemic venous collaterals open in the gastro-oesophageal, haemorrhoidal, periumbilical and retroperitoneal regions. [[K7 s. 1378]] Large abdominal wall veins (caput medusae) suggest portal hypertension on examination. [[K7 s. 1378]] Oesophageal varices, haemorrhoids and gastrointestinal bleeding are among the gastrointestinal findings. [[K7 s. 1377]]</p>
<ul><li><b>Before endoscopy.</b> A patient with limited physiological reserve may be acutely hypovolaemic and hypotensive; encephalopathy impairs cooperation, and the stomach may be full of blood and food. [[K7 s. 1379]] Endoscopic unipolar electrocautery can interfere with the function of implanted pacemakers and defibrillators. [[K7 s. 1379]]</li>
<li><b>Non-surgical options.</b> Vasopressin, somatostatin and propranolol slow blood loss; balloon tamponade with a Sengstaken–Blakemore tube is also among the options. [[K7 s. 1379]]</li>
<li><b>During vasopressin infusion.</b> A high dose can cause congestive heart failure or myocardial ischaemia. [[K7 s. 1379]] An accompanying intravenous glyceryl trinitrate infusion can reduce both the likelihood of these complications and the bleeding. [[K7 s. 1379]]</li></ul>
${sekil('tamponad','The tube used for balloon tamponade','The Sengstaken–Blakemore tube is one of the non-surgical tamponade options in variceal bleeding. [[K7 s. 1379]]')}
${sekil('tamponad_res','Anatomical position of the Sengstaken–Blakemore tube','The oesophageal balloon compresses the varices while the gastric balloon anchors the tube at the cardia. [[K7 s. 1379]]')}</section>

<section class="wrap blk ders-sec" id="kl13b-rezerv"><h2>Hepatic reserve and blood products</h2>
<p class="intro">The perioperative risk of variceal surgery depends on the degree of loss of hepatic function, assessed by clinical findings and laboratory results. [[K7 s. 1379]]</p>
${sekil('rezerv','Compare the groups in the Child classification','The book\'s Child table shows bilirubin, albumin, ascites, encephalopathy and nutritional status together. [[K7 s. 1379]]')}
<details class="card"><summary>Read the Child groups side by side</summary>
<dl><dt><b>Group A · Lowest mortality</b></dt><dd>Serum bilirubin is below 2.0 mg/dL and albumin above 3.5 g/dL. [[K7 s. 1379]] There is no ascites or encephalopathy; nutrition is excellent and the mortality reported in the table is 2–5%. [[K7 s. 1379]]</dd>
<dt><b>Group B · Ascites under control</b></dt><dd>Serum bilirubin is 2.0–3.0 mg/dL and albumin 3.0–3.5 g/dL. [[K7 s. 1379]] Ascites is controlled, encephalopathy is minimal and nutrition is good; the mortality reported in the table is 10%. [[K7 s. 1379]]</dd>
<dt><b>Group C · Lowest reserve</b></dt><dd>Serum bilirubin is above 3.0 mg/dL and albumin below 3.0 g/dL. [[K7 s. 1379]] Ascites cannot be adequately controlled, and there is coma and poor nutrition; the mortality reported in the table is 50%. [[K7 s. 1379]]</dd></dl></details>
<h3>Interpret the preoperative blood count and assess haemostasis</h3>
<ul><li><b>Anaemia.</b> There are usually several causes: bleeding, increased red cell destruction, bone marrow suppression and nutritional deficiencies. [[K7 s. 1379–1380]]</li>
<li><b>Hypersplenism.</b> Portal hypertension congests and enlarges the spleen; it is largely responsible for the thrombocytopenia and the less common leucopenia. [[K7 s. 1379–1380]]</li>
<li><b>Coagulopathy.</b> Impaired synthesis in the liver reduces clotting factors; slow clearance of fibrinolytic activators may also increase fibrinolysis. [[K7 s. 1380]] <a href="#/dersler/klinik/13a">Coagulation in liver disease</a></li>
<li><b>Transfusion decision.</b> Weigh the need for blood products before surgery against the additional nitrogen load: the breakdown of protein from excess transfusion can precipitate encephalopathy. [[K7 s. 1380]] The book recommends correcting coagulopathy before surgery and replacing factors with the appropriate blood product, for example fresh frozen plasma or cryoprecipitate. [[K7 s. 1380]]</li>
<li><b>Timing.</b> If the platelet count is below 50,000/µL, platelet transfusion immediately before surgery is considered. [[K7 s. 1380]] Viscoelastic testing can assess the clotting system as a whole and guide treatment. [[K7 s. 1380]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl13b-akciger"><h2>Hypoxaemia or right ventricular overload?</h2>
<p class="intro">Cirrhosis can produce two different pictures in the pulmonary vessels: dilatation can lead to shunt and chronic hypoxaemia, whereas constriction and thickening of the vessel wall can lead to high resistance and pulmonary hypertension. [[K7 s. 1382]]</p>
${sekil('akciger','Select the pulmonary vascular response','The clinical consequences of dilatation of the pulmonary arterioles and of increased resistance to flow differ. [[K7 s. 1382–1383]]')}
<h3>First distinguish other heart and lung diseases</h3>
<p>In the typical hyperdynamic circulation, heart rate, cardiac output and circulating volume increase while systemic vascular resistance falls; systemic arteriovenous shunts may be present. [[K7 s. 1377]] [[K7 s. 1381]] Low afterload can make left ventricular function look better than it is: even if the echocardiogram looks normal at first glance, systolic and diastolic dysfunction are common. [[K7 s. 1381]]</p>
<p>Cirrhotic cardiomyopathy is often overlooked; the contractile response to stress may be reduced and diastolic relaxation impaired. [[K7 s. 1380–1381]] A reduction in β-adrenergic receptors, a poor response to β-agonists and electrophysiological changes may be seen. [[K7 s. 1380–1381]] To assess for coronary disease, non-invasive stress imaging is often used in patients over 50 or with cardiac risk factors. [[K7 s. 1381]]</p>
<ul><li><b>Primary causes.</b> COPD, congestive heart failure, asthma, restrictive lung disease and pneumonia are in the differential diagnosis. [[K7 s. 1380]]</li>
<li><b>Burden of cirrhosis.</b> Ascites, pleural effusion and muscle wasting may contribute to cardiopulmonary symptoms. [[K7 s. 1381]]</li>
<li><b>Shared causes.</b> Possible associations include alcoholic liver disease with alcoholic cardiomyopathy, haemochromatosis with iron-overload cardiomyopathy, α₁-antitrypsin deficiency with panacinar emphysema, and primary biliary cirrhosis with fibrosing alveolitis. [[K7 s. 1381]]</li></ul>
<h3>Hepatopulmonary syndrome: oxygenation when seated</h3>
<p>HPS is present in about 30% of transplant candidates; right-to-left shunt through dilated intrapulmonary vessels increases the alveolar–arterial oxygen gradient. [[K7 s. 1382]] Look for dyspnoea, cyanosis, clubbing and cutaneous telangiectasia. [[K7 s. 1382]] The patient may breathe more comfortably when lying down (platypnoea), and saturation may fall on sitting up or standing (orthodeoxia). [[K7 s. 1382]]</p>
<ol><li><b>Screening.</b> Measure SpO₂ by pulse oximetry with the patient seated and breathing room air. A reading <96% warrants further investigation. [[K7 s. 1383]]</li>
<li><b>Gas exchange.</b> The diagnostic criteria are liver disease (most often cirrhosis with portal hypertension), an alveolar–arterial oxygen gradient >15 mmHg and demonstration of pulmonary arteriovenous communications. [[K7 s. 1382]]</li>
<li><b>Proof of the communication.</b> On contrast echocardiography with agitated saline, contrast passes into the left chambers 4–6 heartbeats after opacification of the right chambers. [[K7 s. 1382]] An alternative finding is brain uptake exceeding 6% on lung perfusion scintigraphy with technetium-99m macroaggregated albumin. [[K7 s. 1382]]</li>
<li><b>Course.</b> HPS is progressive and has no medical treatment; after curative liver transplantation, recovery takes 6 months to 2 years. [[K7 s. 1382–1383]]</li></ol>
${sekil('kontrast','From screening to evidence of shunting','Contrast echocardiography and perfusion scintigraphy can show pulmonary arteriovenous communications. [[K7 s. 1382]]')}
<h3>Portopulmonary hypertension: pressure, resistance and the right heart</h3>
<p>The book's resting criteria are mean pulmonary artery pressure (mPAP) >25 mmHg, pulmonary vascular resistance >240 dyn·s·cm⁻⁵ and a normal pulmonary capillary wedge pressure. [[K7 s. 1383]] The transpulmonary gradient is found by subtracting the pulmonary artery occlusion pressure from the mPAP; a value >12 mmHg reflects an obstruction to flow and allows the contributions of volume and resistance to be distinguished. [[K7 s. 1383–1384]]</p>
${sekil('poph','Transplant assessment by pressure class','In the book\'s pressure classification, the response of the right ventricle determines the transplant outcome. [[K7 s. 1384]]')}
<ul><li><b>Mild, 25–35 mmHg.</b> No increase in transplant mortality is reported; if output rises markedly with reperfusion of the new graft, early recovery may be difficult. [[K7 s. 1384]]</li>
<li><b>Moderate, >35 and <45 mmHg; severe, >45 mmHg.</b> Mortality at transplantation is substantial in both groups, and the risk rises especially when mPAP is >35 mmHg. [[K7 s. 1383–1384]]</li>
<li><b>Right ventricle.</b> During and after transplantation, what is decisive is whether the right ventricle can maintain its function as output, volume and pulmonary resistance rise. [[K7 s. 1384]] Right ventricular overload can lead to right heart failure and hepatic congestion, and congestion in the transplanted graft can lead to graft loss and death. [[K7 s. 1383–1384]] The right ventricle should be assessed with transoesophageal echocardiography (TOE). [[K7 s. 1384]]</li></ul>
<p>The place of transplantation in the treatment of POPH has not been settled; the outcome is best in those who respond to a vasodilator. [[K7 s. 1384]] In some patients pressure improves rapidly, some need vasodilators for months or years, and some progress to right ventricular failure. [[K7 s. 1384]] The development of pulmonary hypertension after transplantation in some patients with HPS suggests that the two pathologies may coexist. [[K7 s. 1384]]</p>
<div class="note plain"><b>Atlas note.</b> The book gives mPAP &gt;25 mmHg and PVR &gt;240 dyn·s·cm⁻⁵ for the diagnosis of POPH; in the 2022 ESC/ERS definition the thresholds are mPAP &gt;20 mmHg, PAOP ≤15 mmHg and PVR &gt;2 Wood units (≈160 dyn·s·cm⁻⁵). The thresholds of 35 and 45 mmHg continue to be used for transplant risk.</div></section>

<section class="wrap blk ders-sec" id="kl13b-asit"><h2>How does a tense abdomen change breathing?</h2>
<p class="intro">Ascites pushes the diaphragm upwards, reduces functional residual capacity in particular and predisposes to atelectasis. [[K7 s. 1384]]</p>
${sekil('asit','From ascites to the lung base','Massive ascites creates a restrictive ventilatory defect and increases the work of breathing. [[K7 s. 1384]]')}
<p>Gas exchange may also be impaired: absolute shunt arises from increased pulmonary arteriovenous communications, relative shunt from ventilation/perfusion mismatch. [[K7 s. 1384]] Right-to-left shunt can reach 40% of cardiac output, and hypoxaemia is common. [[K7 s. 1384]] Hyperventilation is common and causes primary respiratory alkalosis; large pleural effusions are also common. [[K7 s. 1384]]</p>
<p>Atelectasis, effusion or hypoxaemia may not be noticed on examination; preoperative chest radiography and arterial blood gas analysis are therefore useful. [[K7 s. 1385]] In massive ascites that impairs breathing, paracentesis requires care: removing too much fluid can lead to circulatory collapse. [[K7 s. 1385]]</p></section>

<section class="wrap blk ders-sec" id="kl13b-diurez"><h2>Reducing ascites while protecting the kidney</h2>
<p class="intro">Excess fluid in the abdomen does not mean that renal perfusion is adequate; in cirrhosis and ascites, renal blood flow falls, sodium reabsorption increases and free water clearance is impaired. [[K7 s. 1385]]</p>
${sekil('diurez','Which finding changes the diuresis target?','The daily weight loss limit differs according to whether ascites is accompanied by peripheral oedema. [[K7 s. 1386]]')}
<h3>Why does fluid accumulate in the peritoneal cavity?</h3>
<ol><li>Portal hypertension increases hydrostatic pressure and favours transudation of fluid from the gut into the peritoneal cavity. [[K7 s. 1385]]</li>
<li>Hypoalbuminaemia lowers the oncotic pressure of plasma and favours the passage of fluid out of the vessels. [[K7 s. 1385]]</li>
<li>The shape and patency of the lymphatic channels in the liver are disrupted; protein-rich lymph leaks across the serosal surface. [[K7 s. 1385]]</li>
<li>The kidney retains sodium and water avidly; both proximal and distal sodium reabsorption increase. [[K7 s. 1385]]</li></ol>
<p>Intrarenal haemodynamics change; the rise in catecholamines probably reflects increased sympathetic outflow. [[K7 s. 1385]] Renin and angiotensin II rise, and sensitivity to circulating atrial natriuretic peptide is reduced. [[K7 s. 1385]] Hyponatraemia is usually dilutional; hypokalaemia reflects excess urinary potassium loss from secondary hyperaldosteronism or diuretics. [[K7 s. 1385]] Hypernatraemia, hypocalcaemia, hypomagnesaemia, hypoalbuminaemia and hypoglycaemia are also among the metabolic findings. [[K7 s. 1378]]</p>
<h3>Recognise hepatorenal syndrome</h3>
${sekil('bobrek','How does oliguria progress?','Hepatorenal syndrome is the most severe form of the disturbance of renal perfusion and fluid balance seen in cirrhosis. [[K7 s. 1385]]')}
<p>In this functional renal disorder, which can follow gastrointestinal bleeding, aggressive diuresis, sepsis or major surgery, renal vasoconstriction increases; this may be a response to splanchnic vasodilatation. [[K7 s. 1385]] Glomerular filtration falls, oliguria progresses with intense sodium retention, and azotaemia and refractory ascites develop. [[K7 s. 1385]] Mortality is very high, and supportive treatment often fails unless liver transplantation is performed. [[K7 s. 1385]]</p>
<ul><li><b>Order of diuretics.</b> Reduce ascites and oedema over a few days; avoid excessive preoperative diuresis and correct an acute intravascular fluid deficit with colloid. [[K7 s. 1386]] If bed rest, salt restriction (&lt;2 g NaCl/day) and spironolactone are insufficient, move on to a loop diuretic. [[K7 s. 1386]]</li>
<li><b>Medical support.</b> Vasoconstrictors such as vasopressin, midodrine or noradrenaline can be added to an albumin infusion; the book also gives terlipressin, a vasopressin analogue, as a possible option. [[K7 s. 1386]] If prolonged renal impairment ends in acute tubular necrosis, a liver–kidney transplant may be needed. [[K7 s. 1386]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl13b-beyin"><h2>In altered consciousness, look for the trigger first</h2>
<p class="intro">The degree of hepatic encephalopathy appears to be related both to hepatocyte injury and to the degree to which portal blood bypasses the liver and enters the systemic circulation. [[K7 s. 1386]]</p>
${sekil('beyin','Nitrogen from the gut and treatment options','In preoperative treatment, the precipitant is corrected and the absorption of ammonia from the gut is reduced. [[K7 s. 1386–1387]]')}
<p>The accumulation of gut-derived substances normally metabolised by the liver is thought to contribute; ammonia and short-chain fatty acids are among the neurotoxins that accumulate. [[K7 s. 1386]] The change in mental state may be accompanied by fluctuating asterixis, hyperreflexia or an extensor plantar response. [[K7 s. 1386]] The EEG may show symmetrical, high-voltage slow waves, and in some patients intracranial pressure rises. [[K7 s. 1386]]</p>
<ul><li><b>Nitrogen load.</b> Ask about gastrointestinal bleeding and increased dietary protein intake. [[K7 s. 1386]]</li>
<li><b>Metabolic and systemic causes.</b> Hypokalaemic alkalosis due to vomiting or diuresis, infection and deterioration of liver function can precipitate encephalopathy. [[K7 s. 1386]]</li>
<li><b>Drugs.</b> Central nervous system depressants can be precipitants; sedatives, especially benzodiazepines, should be avoided because they can precipitate hepatic coma. [[K7 s. 1386–1387]] Encephalopathy should be treated effectively before surgery. [[K7 s. 1386]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book gives neomycin as an alternative to lactulose; in current AASLD/EASL guidelines the agent added to lactulose is rifaximin. Neomycin is now rarely used because of its oto- and nephrotoxicity.</div></section>
<section class="wrap blk ders-sec" id="kl13b-induksiyon"><h2>Airway and choice of anaesthetic</h2>
<p class="intro">Because portal venous flow is reduced, the cirrhotic liver depends on hepatic artery flow; it is important to preserve perfusion and to avoid agents that may adversely affect liver function. [[K7 s. 1387]]</p>
${sekil('induksiyon','Choose the technique according to the clinical situation','Active bleeding and haemodynamic status change the induction plan. [[K7 s. 1387–1388]]')}
<p>If there is nausea, vomiting, upper gastrointestinal bleeding or abdominal distension from massive ascites, induction is planned with particular care. [[K7 s. 1387–1388]] The book notes that in these circumstances rapid sequence induction with cricoid pressure and intubation, after preoxygenation, is often used. [[K7 s. 1388]] In postnecrotic cirrhosis due to hepatitis B or C, carriers may be infectious; universal precautions against contact with blood and body fluids are applied in every patient. [[K7 s. 1387]]</p>
<h3>Think of loading and maintenance separately</h3>
<p>Because central nervous system sensitivity, volume of distribution, protein binding, metabolism and elimination are altered, the response to anaesthetics is unpredictable. [[K7 s. 1387]]</p>
<ul><li><b>Neuromuscular blockers.</b> The expanded extracellular fluid compartment increases the volume of distribution of highly ionised drugs; apparent resistance may require a larger loading dose. [[K7 s. 1387]] The maintenance doses of rocuronium and vecuronium, which depend on hepatic elimination, should however be smaller than normal. [[K7 s. 1387]]</li>
<li><b>Alternative agents.</b> Cisatracurium, which does not depend on hepatic metabolism, may be preferred. [[K7 s. 1387]] A low pseudocholinesterase level can prolong the effect of suxamethonium, but this is rarely of clinical importance. [[K7 s. 1387]]</li>
<li><b>Opioids.</b> Adding an opioid lowers the required dose of volatile agent; the often markedly prolonged half-life of opioids can cause postoperative respiratory depression. [[K7 s. 1387]]</li></ul>
<p><a href="#/dersler/fizyoloji/65">Review the blood supply of the liver</a></p></section>

<section class="wrap blk ders-sec" id="kl13b-izlem"><h2>Intraoperative monitoring and volume replacement</h2>
<p class="intro">In most patients sodium is restricted before surgery; during surgery the priority is to preserve intravascular volume and urine output. [[K7 s. 1388]]</p>
${sekil('izlem','From the monitoring finding to the intervention','During fluid therapy, gas exchange, circulation and the renal response are monitored together. [[K7 s. 1388–1389]]')}
<ul><li><b>Oxygenation and acid–base.</b> Use arterial blood gas analysis alongside pulse oximetry to assess acid–base status. [[K7 s. 1388]] During a vasopressin infusion, monitor for myocardial ischaemia due to coronary vasoconstriction. [[K7 s. 1388]]</li>
<li><b>Haemodynamics.</b> Because instability is common with bleeding and surgical manipulation, continuous intra-arterial pressure monitoring is often used. [[K7 s. 1388]] Assessing volume status is difficult; goal-directed haemodynamic and fluid therapy with oesophageal Doppler, arterial waveform analysis, the pleth variability index (PVI) or TOE should be considered. [[K7 s. 1388]] This approach can help to prevent acute kidney injury. [[K7 s. 1388]]</li>
<li><b>Perfusion.</b> Monitor urine output closely; if vasopressor support is needed, noradrenaline and vasopressin infusions are often helpful. [[K7 s. 1388]]</li></ul>
<h3>Distinguish bleeding from fluid shifts</h3>
<p>In abdominal surgery, venous engorgement due to portal hypertension, varices, dissection of adhesions from previous operations and coagulopathy increase blood loss. [[K7 s. 1388]] Drainage of ascites and prolonged surgery cause large fluid shifts. [[K7 s. 1388–1389]] Intravenous replacement must cover both losses. [[K7 s. 1388–1389]]</p>
<p>Albumin-based colloid therapy may be preferred to limit the sodium load and to raise plasma oncotic pressure. [[K7 s. 1388]] Because serum albumin is low, liberal crystalloid can cause widespread oedema, and colloids are then generally preferred. [[K7 s. 1389]]</p>
<p>Most patients are anaemic and coagulopathic before surgery. [[K7 s. 1389]] Citrate, the anticoagulant of stored red cells, binds plasma calcium; because metabolism is slowed in the cirrhotic liver, transfusion can cause hypocalcaemia, and intravenous calcium may be needed. [[K7 s. 1389]]</p></section>

<section class="wrap blk ders-sec" id="kl13b-p1"><h2>Part I · Multiple true–false</h2>
<p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl13b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl13b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl13b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl13b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Case opening · Emergency endoscopy</h3><p>You are assessing a cirrhotic patient who is to undergo endoscopy for active variceal bleeding; in this setting, the book highlights hypovolaemia, hypotension, encephalopathy and a stomach full of blood. [[K7 s. 1378–1379]] Which dangers do you prioritise in the first minutes, and how do you combine your airway and circulation plans?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Replace the blood loss with fluid and blood products, assess consciousness and cooperation, and take the full stomach into account. [[K7 s. 1379]]</li>
<li>Plan preoxygenation; in active bleeding or instability, weigh the options of awake intubation and rapid sequence induction. [[K7 s. 1388]]</li>
<li>Preserve hepatic artery perfusion, and consider continuous arterial pressure monitoring during bleeding and manipulation. [[K7 s. 1387–1388]]</li>
<li>Identify the source of bleeding on endoscopy and outline the treatment options; explain that emergency surgery may be needed if bleeding continues or recurs. [[K7 s. 1378–1379]]</li>
<li>Explain how an increased nitrogen load can worsen encephalopathy. Discuss the importance of urine output and of calcium during transfusion. [[K7 s. 1378]] [[K7 s. 1388–1389]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Draw two arrows from variceal bleeding: link one to acute volume loss and the other to nitrogen absorbed from digested blood and encephalopathy. [[K7 s. 1378–1379]] Justify your first intervention for each branch.</div>
<div class="note plain"><b>Additional questions.</b> How can TIPS affect encephalopathy while reducing the risk of bleeding? [[K7 s. 1379]] Which finding would prompt you to consider a platelet transfusion immediately before surgery? [[K7 s. 1380]] Why do you monitor urine output and intravascular volume together while ascites is being drained? [[K7 s. 1388–1389]]</div></section>
<section class="wrap blk ders-sec" id="kl13b-ozet"><h2>Summary</h2><ul class="ozet">
<li>Portal hypertension predisposes to variceal bleeding; blood broken down in the gut can precipitate encephalopathy. [[K7 s. 1376]] [[K7 s. 1378]]</li>
<li>In HPS, oxygenation and intrapulmonary shunt, and in POPH, pulmonary resistance and right ventricular function, guide the assessment. [[K7 s. 1382–1384]]</li>
<li>In a patient with ascites, preoperative diuresis is carried out slowly; during surgery, intravascular volume and urine output take priority. [[K7 s. 1386]] [[K7 s. 1388]]</li>
<li>Plan induction according to bleeding and a full stomach, preserve hepatic artery perfusion and allow for the prolonged effect of drugs. [[K7 s. 1387–1388]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="13b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/13a">← Coagulation in liver disease and acute/chronic hepatitis</a><a href="#/dersler/klinik/13c">Next: Liver resection and liver transplantation →</a></nav></section>`,
  };
})();
