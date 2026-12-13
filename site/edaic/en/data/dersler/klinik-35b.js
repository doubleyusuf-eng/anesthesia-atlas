VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, foot = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl35b_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;

  const NAV = [
    ['kurtarma', 'Five views'],
    ['ventrikul', 'Is contraction impaired?'],
    ['hipovolemi', 'Is the cavity empty?'],
    ['lvot', 'Outflow tract and SAM'],
    ['tamponad', 'Tamponade'],
    ['pe', 'Pulmonary embolism'],
    ['iskemi', 'Ischaemia and aortic cross-clamping'],
    ['nakil', 'Organ transplantation'],
    ['focus', 'Perioperative FoCUS'],
    ['sivi', 'Fluid responsiveness'],
    ['ybu', 'Intensive care and trauma'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/35b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 35 · Lesson 35b · Miller supplement',
    baslik: 'Emergency echocardiography (Rescue Echo: hypovolaemia, SAM, tamponade, PE), perioperative FoCUS and fluid responsiveness (ΔIVC/ΔSVC)',
    lede: `Blood pressure has dropped and the inotrope is not working. Is the ventricle empty, is it not contracting, or is the outflow tract being obstructed? The probe can answer this in under 5 minutes. ${K8('1255, 1259')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl35b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl35b-kurtarma">
  <h2>Rescue echo: the cause of shock in five views</h2>
  <p class="intro">Transoesophageal echocardiography (TOE) performed for unexpected haemodynamic instability or cardiopulmonary arrest is called <strong>rescue (life-saving) TOE</strong>. ${K8(1259)} The information can be obtained in under 5 minutes and can change the decision immediately. ${K8(1259)}</p>
  ${sekil('protokol', 'Five-view rescue sequence', `Select a view and examine the probe position and the cross-section. ${K8(1259)}`, `The fans are schematic and do not show real probe angles. The order and views may vary with the practitioner. ${K8(1259)}`)}
  <p>The recommended sequence includes the mid-oesophageal four-chamber, aortic valve long-axis and bicaval views, plus the transgastric and descending aortic short-axis views. ${K8(1259)} For the standard views, see <a href="#/dersler/klinik/04b">Lesson 04b</a>.</p>
  <p>Five causes are sought: <strong>ventricular dysfunction, severe hypovolaemia, left ventricular outflow tract (LVOT) obstruction, tamponade and pulmonary embolism (PE).</strong> ${K8(1259)} Emboli specific to the operating theatre should also be kept in mind: <a href="#/dersler/klinik/32b">air</a> in head-up neurosurgery, and <a href="#/dersler/klinik/17a">fat or cement</a> in orthopaedic and spinal surgery. ${K8(1259)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>364 perioperative rescue examinations (55% intraoperative, 96% TOE) ${K8(1259)}</caption>
    <thead><tr><th scope="col">Period or outcome</th><th scope="col">Finding</th></tr></thead>
    <tbody>
      <tr><td>During surgery</td><td>Hypovolaemia 32%, left ventricular (LV) dysfunction 11% ${K8(1259)}</td></tr>
      <tr><td>After surgery</td><td>Right ventricular (RV) and LV systolic dysfunction predominated. ${K8(1259)} The proportion for the LV was 22%. ${K8(1259)}</td></tr>
      <tr><td>Influence on management</td><td>59% of cases ${K8(1259)}</td></tr>
    </tbody></table></div>
  <p>Hypovolaemia and LV dysfunction are common, but not common enough to guess without looking. ${K8(1259)} In another series, the most frequent result was a normal examination or a known pathology (48%). ${K8(1259)} Even these "negative" examinations influenced management in more than half of the cases. ${K8(1259)}</p>
  <p>TOE has two roles in non-cardiac surgery: monitor and rescue tool. ${K8(1258)} The effect tends to be greater in the rescue role. ${K8(1258)} The reported changes are starting drug therapy, giving fluid, and altering the anaesthetic plan or the surgery. ${K8(1258)} Continuing an appropriate plan can also count as an effect. ${K8(1258)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-ventrikul">
  <h2>Is the ventricle contracting? Global and regional dysfunction and takotsubo cardiomyopathy</h2>
  <p class="intro">In shock, first make a rough assessment of whether both ventricles are contracting adequately. ${K8(1255)} Experienced practitioners’ visual estimates of LV ejection fraction (LVEF) agree with quantitative measurements. The technique is easy to learn with feedback. ${K8(1255)}</p>
  ${sekil('takotsubo', 'Four contraction patterns of the same ventricle', `In normal contraction all walls move inwards. ${K8(1255)} In classic takotsubo the apex balloons and the basal segments over-contract. ${K8(1255)}`, 'The long-axis silhouette of the left ventricle is schematic; the movement amplitudes are not measurements.')}
  <p>If the abnormality is segmental or of acute onset, stunning or ischaemia should be considered. ${K8(1255)} There is a pitfall: <strong>a sudden fall in preload can produce a new regional wall motion abnormality (RWMA) even without ischaemia.</strong> ${K8(1255)}</p>
  <div class="card">
    <h3>Takotsubo cardiomyopathy</h3>
    <ul>
      <li>It is a stress cardiomyopathy thought to be caused by excessive catecholamine stimulation. ${K8(1255)} Its perioperative incidence may be 1 in 6700. ${K8(1255)}</li>
      <li>Classic description: apical ballooning and basal hyperkinesis in the absence of obstructive coronary disease. ${K8(1255)} It takes its name from the similarly shaped Japanese octopus trap. ${K8(1255)}</li>
      <li>Other involvement patterns: midventricular, basal, localised or global. ${K8(1255)}</li>
      <li>LV shape and segmental wall motion are assessed. ${K8(1255)} RV involvement, mitral regurgitation, LVOT obstruction, intracardiac thrombus and cardiac rupture are also looked for. ${K8(1255)}</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl35b-hipovolemi">
  <h2>Severe hypovolaemia: what do kissing walls tell us?</h2>
  <p class="intro">In hypovolaemia both the LV end-diastolic area (EDA) and the end-systolic area (ESA) become small. ${K8(1255)} In distributive shock, however, the ESA becomes small and the EDA is normal. ${K8(1255)}</p>
  ${sekil('alan', 'EDA and ESA in the short axis', `Look at diastole first: in hypovolaemia the cavity is small from the start. ${K8(1255)} In distributive shock it fills normally and shrinks in systole. ${K8(1255)}`, `The areas are schematic. Baseline values vary widely even within the normal range; serial monitoring is more informative than a single measurement. ${K8(1255)}`)}
  <p>Obliteration of the cavity at end-systole is called <strong>"kissing walls"</strong>. ${K8(1255)} It often accompanies a low EDA and hypovolaemia; however, it is also seen with high-dose inotropes or vasodilators. ${K8(1255)}</p>
  <div class="card">
    <h3>If the patient is breathing spontaneously: collapsibility (cIVC)</h3>
    <ul>
      <li>Inferior vena cava (IVC) diameter and the collapsibility index (cIVC) are used to estimate right atrial pressure (<a href="#/dersler/klinik/35a">Lesson 35a</a>). ${K8(1255)} Central venous pressure, by contrast, is a poor predictor of fluid responsiveness. ${K8(1255)}</li>
      <li>Most patients with a cIVC above 40–50% respond to fluid; this finding is inconsistent across studies. ${K8(1255)}</li>
      <li>A low cIVC does not identify the patient who will not respond. ${K8(1255)} The method remains controversial in spontaneous breathing; the primary literature should be read before using it. ${K8(1255)}</li>
    </ul>
  </div>
  <p>The indices of a passively ventilated patient are different; they are covered below under "Fluid responsiveness". ${K8('1255, 1267')}</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-lvot">
  <h2>LVOT obstruction and SAM: shock that worsens with inotropes</h2>
  <p class="intro">If the picture worsens despite aggressive inotropic resuscitation, look at the outflow tract. ${K8(1255)} In a susceptible heart, increased contractility can narrow the outflow tract dynamically. ${K8(1255)} Forward movement of the anterior mitral leaflet during systole is called systolic anterior motion (SAM). ${K8(1255)}</p>
  ${sekil('sam', 'The anterior mitral leaflet is dragged into the outflow tract', `In systole, instead of staying at the coaptation line, the leaflet is pulled towards the LVOT and the effective outflow tract narrows. ${K8('1256–1257')} The severity of accompanying mitral regurgitation varies. ${K8('1256–1257')}`, 'Schematic section relative to the mid-oesophageal long-axis plane; the 0–4 scale only adjusts the animation and is not a clinical score.')}
  <div class="cols">
    <div class="card">
      <h3>Anatomical predisposition</h3>
      <ul>
        <li>Small LV cavity ${K8(1255)}</li>
        <li>Basal septal hypertrophy ${K8(1255)}</li>
        <li>Excess leaflet tissue, anteriorly displaced mitral coaptation zone ${K8(1255)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Haemodynamic triggers</h3>
      <ul>
        <li>Hypovolaemia ${K8(1255)}</li>
        <li>Hyperkinesis ${K8(1255)}</li>
        <li>Inotropes ${K8(1255)}</li>
      </ul>
    </div>
  </div>
  <p>LVOT obstruction and SAM are classically associated with <a href="#/dersler/klinik/03d">hypertrophic cardiomyopathy</a>. ${K8(1255)} In the perioperative period they are often seen after mitral valve repair. ${K8(1255)} In other susceptible patients the obstruction can be missed. ${K8(1255)} In one series, more than 20% of patients with septic shock had LVOT obstruction, and it was associated with higher mortality. ${K8(1255)} SAM was seen in only two-thirds of these cases. ${K8(1255)} In one series of perioperative rescue echo, the frequency of LVOT obstruction was 3.6%. ${K8(1255)}</p>
  ${sekil('hancer', 'How do the Doppler and M-mode traces change?', `In obstruction the velocity peaks in mid to late systole and the trace resembles a dagger. ${K8('1255–1256')} The aortic valve opens normally and closes early, in mid-systole. ${K8('1255–1256')}`, `The traces are schematic. Obstruction is dynamic; in a susceptible patient it can be unmasked by a trigger. ${K8(1256)}`)}
  <p>Examine in four steps (<a href="#/dersler/fizik/23">ultrasound</a> and <a href="#/dersler/fizik/05b">Doppler physics</a>): ${K8(1255)}</p>
  <ol>
    <li><strong>Colour Doppler:</strong> look for flow acceleration and turbulence in the LVOT. ${K8(1255)}</li>
    <li><strong>Location:</strong> make use of the colour image. ${K8(1255)} Estimate the site of obstruction by gradually moving the pulsed-wave Doppler (PWD) sample volume from the LV cavity into the LVOT. ${K8(1255)}</li>
    <li><strong>Velocity:</strong> the flow exceeds the Nyquist limit of PWD; continuous-wave Doppler (CWD) is needed for measurement. ${K8(1255)}</li>
    <li><strong>M-mode:</strong> the normal aortic valve draws a rectangular trace; in obstruction the leaflets close early. ${K8(1256)}</li>
  </ol>
</section>

<section class="wrap blk ders-sec" id="kl35b-tamponad">
  <h2>Tamponade: the rate of accumulation matters as much as the volume</h2>
  <p class="intro">Pericardial fluid appears as an echo-free space adjacent to the heart. ${K8(1256)} When the pressure rises, the chambers are compressed, filling is impaired and cardiac output may fall. ${K8(1256)} A large but slowly accumulating effusion may cause few symptoms; a small, rapidly accumulating effusion can cause profound haemodynamic deterioration. ${K8(1256)}</p>
  ${sekil('tamponad', 'Which chamber collapses, and when in the cardiac cycle?', `When the intrapericardial pressure exceeds the chamber pressure, that chamber collapses in its own relaxation phase. ${K8('1256–1257')} First the thin-walled right atrium in ventricular systole, later the right ventricle in diastole. ${K8('1256–1257')}`, `The section, effusion and pressures are schematic. The effect of tamponade lies on a continuum from mild to severe. ${K8(1256)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>How seriously should each finding be taken?</caption>
    <thead><tr><th scope="col">Finding</th><th scope="col">Value and limitation</th></tr></thead>
    <tbody>
      <tr><td>Right atrial collapse</td><td>The thin-walled right atrium usually has the lowest pressure. ${K8(1256)} For this reason collapse is most often seen here first, but it is not specific; it can be brief even without tamponade. ${K8(1256)} Prolonged collapse increases specificity. ${K8(1256)}</td></tr>
      <tr><td>RV diastolic collapse</td><td>It appears later and is more specific. ${K8(1256)}</td></tr>
      <tr><td>Absence of right-sided chamber collapse</td><td>In a moderate to large effusion it has a high negative predictive value for clinical tamponade. ${K8(1256)} Exception: pre-existing high right-sided pressures (e.g. pulmonary hypertension). ${K8(1256)}</td></tr>
      <tr><td>Dilated IVC, &lt;50% narrowing on deep inspiration</td><td>Sensitive in spontaneous breathing, but poorly specific: it reflects only a high central venous pressure. ${K8(1256)}</td></tr>
      <tr><td>Abnormal flow in the superior vena cava (SVC) and hepatic veins</td><td>Supportive. ${K8(1257)} Because of tricuspid regurgitation, atrial fibrillation, a paced rhythm or technical limitations, it may not be assessable in at least one-third of patients. ${K8(1257)}</td></tr>
    </tbody></table></div>
  <p>After cardiac surgery the appearance can be atypical: local compression of a chamber or collection of clot. ${K8(1256)} Always read the findings together with the clinical picture. ${K8(1256)}</p>
  ${sekil('solunum', 'How does flow across the valves vary with respiration?', `In spontaneous inspiration the tricuspid inflow velocity increases and the mitral inflow velocity decreases. ${K8('1256–1257')} In tamponade this normal variation is exaggerated. ${K8('1256–1257')}`, `The velocity traces are schematic. ${K8(1257)} The change is calculated as a percentage relative to the expiratory velocity. ${K8(1257)}`)}
  <ul>
    <li><strong>Thresholds:</strong> a change (absolute) of more than 30% in mitral inflow velocity and more than 60% in tricuspid inflow velocity. ${K8(1257)}</li>
    <li><strong>Not sufficient alone:</strong> an exaggerated variation alone does not support the diagnosis. ${K8(1257)}</li>
    <li><strong>Do not rely on it in the ventilated patient:</strong> it has not been validated in positive-pressure ventilation. ${K8(1257)} In one animal model the change in mitral inflow velocity was reduced in tamponade, with the largest change seen in the control phase. ${K8(1257)}</li>
  </ul>
  <p>Echocardiography also frequently guides pericardiocentesis. ${K8(1257)} For the clinical features of tamponade, drainage and anaesthetic management, see <a href="#/dersler/klinik/04e">Lesson 04e</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-pe">
  <h2>Pulmonary embolism: echo in shock, CT angiography in the stable patient</h2>
  <p class="intro">In K8, acute PE is divided into high (massive), intermediate (submassive) and low risk. ${K8(1257)} Sustained hypotension or shock not explained by another cause defines massive PE; the other two groups are normotensive. ${K8(1257)} RV dysfunction, myocardial injury and clinical features complete the classification. ${K8(1258)}</p>
  ${sekil('pe', 'The right ventricle under pressure overload', `The right ventricle dilates and the septum flattens in systole. ${K8(1258)} In McConnell’s sign, the RV free wall is hypokinetic or akinetic, while the apex contracts normally. ${K8(1258)}`, `The views and the Doppler trace are schematic. ${K8(1258)}`)}
  <ul>
    <li><strong>Suspected, patient stable:</strong> the first imaging test is CT angiography. ${K8(1258)} Echo is not recommended in the initial diagnostic evaluation. ${K8(1258)}</li>
    <li><strong>Suspected, patient in shock:</strong> CT may not be suitable. ${K8(1258)} Echo contributes to the diagnosis and to the management decision. ${K8(1258)}</li>
    <li><strong>Diagnosis established:</strong> echo is useful for risk classification, prognosis and response to treatment. ${K8(1258)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl"><caption>Echocardiographic findings in PE</caption>
    <thead><tr><th scope="col">Finding</th><th scope="col">Definition and limitation</th></tr></thead>
    <tbody>
      <tr><td>Free-floating intracardiac thrombus</td><td>In fewer than 4% of cases; 22% in high-risk PE. ${K8(1258)} It is associated with a poor prognosis. ${K8(1258)}</td></tr>
      <tr><td>60/60 sign</td><td>Pulmonary ejection acceleration time shorter than 60 ms, a mid-systolic notch and a tricuspid regurgitation peak gradient of 30–60 mmHg. ${K8(1258)}</td></tr>
      <tr><td>McConnell’s sign</td><td>Although high sensitivity and specificity were reported in the first study, sensitivity was low in later studies. ${K8(1258)} Specificity varies with the patient group. ${K8(1258)} <strong>Absence of the sign does not exclude PE.</strong> ${K8(1258)} It can be seen without PE in RV infarction and in pulmonary hypertension. ${K8(1258)}</td></tr>
      <tr><td>RV enlargement</td><td>End-diastolic RV/LV diameter ratio ≥0.9 or ≥1.0. ${K8(1258)}</td></tr>
      <tr><td>Pressure overload and function</td><td>Septal flattening in systole suggests pressure overload. ${K8(1258)} For RV function, tricuspid annular plane systolic excursion (TAPSE) can be assessed. ${K8(1258)} K8 presents myocardial deformation (strain) as a research topic for assessing RV function. ${K8(1258)}</td></tr>
    </tbody></table></div>
  <p>Of 511 patients with confirmed PE, 16 were high risk. ${K8(1258)} All sixteen had RV enlargement and hypokinesis together with at least one of McConnell’s sign, 60/60 sign or right heart thrombus. ${K8(1258)} In more than one-third of those who were <em>not</em> high risk, the RV was completely normal. ${K8(1258)}</p>
  <p>Septal flattening, RV free wall hypokinesis, an RV/LV ratio greater than 0.9, McConnell’s sign and right heart thrombus were significantly more frequent in the high-risk group. ${K8(1258)}</p>
  <p>In a meta-analysis covering standard and bedside transthoracic echocardiography (TTE), signs of right heart strain, whose definition varied between studies, had a sensitivity of 53% and a specificity of 83% for PE. ${K8(1258)} A normal TTE therefore does not exclude PE. ${K8(1258)} The clinical features and treatment of PE are in <a href="#/dersler/klinik/05c">Lesson 05c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-iskemi">
  <h2>TOE as a monitor: ischaemia and aortic cross-clamping</h2>
  <p class="intro">In ischaemia, wall motion can deteriorate before ECG changes. ${K8(1258)} TOE is used selectively if there is a risk factor or a high-risk procedure. ${K8(1258)} Even so, if there is no patient- or procedure-related risk, routine TOE solely to monitor ischaemia is not recommended in non-cardiac surgery. ${K8(1258)}</p>
  ${sekil('klemp', 'The left ventricle during aortic cross-clamping', `When the aorta is clamped, afterload and wall stress increase. ${K8(1259)} LVEF falls markedly, and the end-diastolic and end-systolic volumes increase. ${K8(1259)}`, `The volume curves are schematic; the source gives no numerical volumes. ${K8(1259)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>What does a new wall motion abnormality tell us?</caption>
    <thead><tr><th scope="col">Data</th><th scope="col">Conclusion</th></tr></thead>
    <tbody>
      <tr><td>Early studies, high-risk patients</td><td>New or worsening RWMA 20%; rarely associated with postoperative myocardial infarction (MI). ${K8(1258)} The overall complication rate is low. ${K8(1258)}</td></tr>
      <tr><td>1990s</td><td>Very little added predictive value (death, non-fatal MI, unstable angina) over preoperative data and a two-lead ECG. ${K8(1258)} Because image quality has since improved, the results of older studies cannot be directly generalised to newer machines. ${K8(1258)}</td></tr>
      <tr><td>54 high-risk vascular surgery patients</td><td>RWMA 43%, postoperative MI 11%. ${K8(1258)} All those who had an MI had RWMA: sensitive, but with many false positives. ${K8(1258)}</td></tr>
      <tr><td>Open abdominal aortic repair</td><td>New or worsening RWMA in one-third; more frequent with suprarenal than infrarenal clamping. ${K8(1259)} RWMA persisting after a few hours is associated with postoperative MI. ${K8(1259)}</td></tr>
    </tbody></table></div>
  <p>In vascular surgery the risk of perioperative cardiovascular complications and death is high. ${K8(1259)} TOE monitors ischaemia, systolic and diastolic function and fluid resuscitation; it is also helpful in instability that develops when the clamp is released. ${K8(1259)} In endovascular repair, severe instability is less frequent, so its value as a haemodynamic monitor has also declined. ${K8(1259)} Even so, it defines the aortic pathology, determines the deployment site and assesses leaks. ${K8(1259)} Aortic surgery: <a href="#/dersler/klinik/04f">Lesson 04f</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-nakil">
  <h2>What does echo look for in liver and lung transplantation?</h2>
  <p class="intro">In liver transplantation, preload changes from phase to phase. ${K8('1258–1259')} With TOE, filling and contraction are monitored in real time, and LVOT obstruction is sought in refractory hypotension. ${K8('1258–1259')}</p>
  ${sekil('kaval', 'How much of the IVC is occluded?', `With end-to-end interposition, the IVC is completely occluded and preload falls; venous bypass can be used to improve preload and reduce venous congestion. ${K8(1259)} With the piggyback technique, occlusion is partial and venous return is usually adequate without bypass. ${K8(1259)}`, 'The vascular anatomy is simplified; flow rates are shown schematically.')}
  <div class="tbl-wrap"><table class="tbl"><caption>Haemodynamics and TOE in the phases of liver transplantation</caption>
    <thead><tr><th scope="col">Phase</th><th scope="col">Expected problem</th></tr></thead>
    <tbody>
      <tr><td>Baseline</td><td>Significant comorbidities, high cardiac output, low systemic vascular resistance ${K8('1258–1259')}</td></tr>
      <tr><td>Preanhepatic (from incision until hepatic blood flow is interrupted)</td><td>Sudden preload change with drainage of ascites, bleeding or caval compression. ${K8(1259)} A baseline assessment of both ventricles and the valves is made. ${K8(1259)}</td></tr>
      <tr><td>Anhepatic (portal vein is clamped)</td><td>Preload decreases. ${K8(1259)}</td></tr>
      <tr><td>Reperfusion (portal clamp is released)</td><td>Cold, hyperkalaemic, acidotic blood reaches the heart; major instability, even cardiac arrest, can develop. ${K8(1259)}</td></tr>
    </tbody></table></div>
  <ul>
    <li>With every technique, ventricular dysfunction, low output, hypovolaemia and intracardiac thrombus can occur. ${K8(1259)}</li>
    <li>In more than 40% of liver transplant patients, LVOT obstruction emerges on preoperative dobutamine stress echo. <strong>Always exclude it in refractory hypotension.</strong> ${K8(1259)}</li>
    <li>TOE also shows high-velocity or turbulent flow in the IVC. ${K8(1259)}</li>
    <li>Oesophageal varices are a relative contraindication, but the reported complication rate is low even in patients with a history of varices or upper gastrointestinal bleeding. ${K8(1259)} According to one review, TOE may be safe if both grade 3 varices and active gastrointestinal bleeding have been excluded. ${K8(1259)} To reduce the risk, move the probe as little as possible in the anhepatic phase; avoid transgastric and deep transgastric views. ${K8(1259)}</li>
  </ul>
  <p>For anaesthetic management during each surgical phase, see <a href="#/dersler/klinik/13c">Lesson 13c</a>.</p>
  <div class="card">
    <h3>Lung transplantation: eyes on the right ventricle</h3>
    <ul>
      <li><strong>Baseline:</strong> RV dilatation, hypertrophy and dysfunction due to long-standing pulmonary hypertension. ${K8(1259)} If right atrial pressure exceeds left atrial pressure, a patent foramen ovale can change the operative plan. ${K8(1259)}</li>
      <li><strong>One-lung ventilation and implantation:</strong> hypoxaemia, hypercapnia and high pulmonary vascular resistance can precipitate acute RV failure. ${K8(1259)} Detecting deterioration in RV function can lead to starting an inotrope or a pulmonary vasodilator. ${K8(1259)}</li>
      <li><strong>Severe instability:</strong> TOE helps guide the decision to use cardiopulmonary bypass (CPB) and the placement of the ECMO cannula. ${K8(1259)}</li>
      <li><strong>After reperfusion:</strong> the function of both ventricles is monitored continuously; the pulmonary artery anastomosis and the pulmonary veins are checked for kinking, thrombus and stenosis. ${K8(1259)}</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl35b-focus">
  <h2>Perioperative TTE and FoCUS: when are they useful?</h2>
  <p class="intro">The windows for transthoracic echocardiography (TTE) and focused cardiac ultrasound (FoCUS) were described in <a href="#/dersler/klinik/35a">Lesson 35a</a>. Does transthoracic imaging change clinical decisions before or during surgery or in the delivery room? ${K8('1265–1266')}</p>
  ${sekil('focus', 'Left lateral tilt in pregnancy and two windows', `The left lateral tilt used to avoid aortocaval compression and the leftward displacement of the heart make the parasternal and apical windows favourable for imaging. ${K8(1266)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Perioperative TTE and FoCUS studies</caption>
    <thead><tr><th scope="col">Setting</th><th scope="col">What was shown, and what was not?</th></tr></thead>
    <tbody>
      <tr><td>Preoperative TTE performed by an experienced anaesthetist</td><td>Management changed in 54–84% of cases (additional consultation, intraoperative monitor, anaesthetic plan). ${K8(1265)} The main findings were mostly confirmed by a formal examination or a cardiologist's interpretation. ${K8(1265)}</td></tr>
      <tr><td>Standard echo before major surgery</td><td>It could not be shown to improve prognosis; more data are also needed for TTE performed by the anaesthetist. ${K8(1265)}</td></tr>
      <tr><td>FoCUS before emergency surgery</td><td>It was feasible in small studies; it changed the anaesthetic technique or plan. ${K8(1265)}</td></tr>
      <tr><td>Hip fracture</td><td>Delay to surgery is associated with increased mortality, and standard preoperative echo is associated with delay to surgery. ${K8(1265)} A multicentre randomised <em>pilot</em> study has been completed. ${K8(1265)}</td></tr>
      <tr><td>During surgery</td><td>Despite the sterile field and limited access, in a series covering orthopaedic, trauma, abdominal, vascular, urological, gynaecological and head and neck operations, it could be performed in more than 90% of stable and unstable cases. ${K8(1266)} In abdominal surgery patients with COPD, image quality was markedly worse. ${K8(1266)}</td></tr>
      <tr><td>Thoracic surgery</td><td>Feasible; it influenced treatment in 22–66% of patients. ${K8(1266)}</td></tr>
      <tr><td>Peripartum</td><td>It can detect the haemodynamic derangement of postpartum haemorrhage, pre-eclampsia and cardiomyopathy. ${K8(1266)}</td></tr>
    </tbody></table></div>
  <h3>Training and certification · at the time K8 was published</h3>
  <p>In a survey, 81% of cardiothoracic anaesthetists were familiar with FoCUS and 47% used it; the response rate was low. ${K8(1266)} The biggest barrier was lack of training, followed by fear of misdiagnosis, lack of equipment and the absence of a certification process. ${K8(1266)} Most participants had already received echo training. ${K8(1266)} Barriers may be greater for other anaesthetists. ${K8(1266)}</p>
  <ul>
    <li><strong>Know the limit:</strong> FoCUS has a narrow scope; knowing when specialist consultation is needed is part of the training. ${K8(1269)}</li>
    <li><strong>Blended training:</strong> In some programmes, initial ultrasound training teaches anatomy and function, and later supports the physical examination. ${K8(1269)} Methods include lectures, practice, online modules, simulation and an echocardiography rotation. ${K8(1269)} Online simulation teaches the standard views and spatial relationships. ${K8(1269)} Manikin simulation is effective especially at the beginning; it does not replace supervised clinical practice. ${K8(1269)}</li>
    <li><strong>Maintaining the skill:</strong> cognitive and technical skills not used for more than a year deteriorate markedly. ${K8(1269)}</li>
    <li><strong>Who performed the examinations?</strong> Most of the feasibility examples come from experienced echocardiographers; transferability to less experienced practitioners must be examined separately. ${K8(1269)}</li>
    <li><strong>Europe:</strong> The European Association of Cardiovascular Imaging has published a reference curriculum for FoCUS; it awards the adult TOE certificate jointly with the European Association of Cardiothoracic Anaesthesiology. ${K8(1269)}</li>
    <li><strong>USA:</strong> The National Board of Echocardiography has basic (Basic PTEeXAM) and advanced (Advanced PTEeXAM) perioperative TOE examinations; a critical care echocardiography examination (CCEeXAM) was added in 2019. ${K8(1269)} Basic certification can be obtained through supervised training, practice experience or extended continuing medical education. ${K8(1269)} The standard route to advanced certification is accredited cardiothoracic anaesthesiology training; the practice pathway is open only to those who finished training before 2009. ${K8(1269)} There is no certification specific to perioperative TTE; eligible candidates can sit the adult comprehensive echocardiography examination (ASCeXAM). ${K8(1269)}</li>
    <li><strong>Residency:</strong> In the USA, basic TOE knowledge is assessed in the written and structured clinical examinations for board certification; competence in acquiring standard TOE and TTE images is required. ${K8(1269)} In US and Canadian surveys, including FoCUS in training was supported, but in the USA only a small proportion of programmes include this training, and in Canada only a minority offered a mandatory rotation. ${K8(1269)}</li>
    <li><strong>Intensive care:</strong> In the USA, accredited anaesthesiology critical care programmes require competence in ultrasound principles, TOE and TTE. ${K8(1269)} Basic critical care echo is within the scope of the intensivist; the advanced level requires additional training. ${K8(1269)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl35b-sivi">
  <h2>Fluid responsiveness: the ventilator changes preload for you</h2>
  <p class="intro">In shock, the decision to start, continue or stop fluid therapy can be difficult. ${K8(1267)} Fluid responsiveness is an increase in stroke volume or cardiac output in response to fluid loading. ${K8(1267)} Dynamic indices test this in advance: the ventilator cycle or passive leg raising briefly changes preload. ${K8(1267)}</p>
  ${sekil('kava', 'The same breath, two venae cavae', `During positive-pressure inspiration, intrathoracic pressure rises: venous return falls and the IVC dilates, while the intrathoracic SVC collapses. ${K8(1267)} Change the diameters and calculate the index. ${K8(1267)}`, `The diameters are examples. In passive ventilation the IVC is widest in inspiration and narrowest in expiration. ${K8(1267)} For the SVC this relationship is reversed. ${K8(1267)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Echo indices in the passively ventilated patient</caption>
    <thead><tr><th scope="col">Index</th><th scope="col">Calculation</th><th scope="col">Threshold and performance</th></tr></thead>
    <tbody>
      <tr><td>ΔIVC (IVC distensibility, the most common formula)</td><td>(Dmax − Dmin) / Dmin × 100</td><td><strong>≥18%</strong> ${K8(1267)}</td></tr>
      <tr><td>ΔIVC (relative to the mean)</td><td>(Dmax − Dmin) / [(Dmax + Dmin)/2] × 100</td><td><strong>≥12%</strong> ${K8(1267)}</td></tr>
      <tr><td>ΔSVC (SVC collapsibility, requires TOE)</td><td>(Dmax − Dmin) / Dmax × 100</td><td>In septic shock <strong>&gt;36%</strong>: sensitivity 90%, specificity 100%. ${K8(1267)} In a large group including different shock types, <strong>≥21%</strong>: sensitivity 61%, specificity 84% ${K8(1267)}</td></tr>
      <tr><td>ΔVmaxAo (highest and lowest peak velocities over the respiratory cycle, by PWD at the aortic valve or in the LVOT)</td><td>(Vmax − Vmin) / [(Vmax + Vmin)/2] × 100</td><td>In early studies <strong>≥12%</strong> ${K8(1267)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> The book prints the denominator of the second ΔIVC formula as (Dmin + Dmin)/2; the correct form is (Dmax + Dmin)/2, the mean of the two diameters. ${K8(1267)}</div>
  ${sekil('kosul', 'Is ΔIVC reliable in this patient?', `Change the tidal volume and PEEP. At 8–10 mL/kg and PEEP ≤5 cmH₂O ΔIVC accurately predicts fluid responsiveness. Predictive accuracy falls with tidal volumes below 8 mL/kg or PEEP above 5 cmH₂O. ${K8(1267)}`, `The zones are the limits given by the source, not a continuous probability curve. ${K8(1267)}`)}
  <p><strong>Four conditions for ΔIVC:</strong> ${K8(1267)}</p>
  <ul>
    <li>no spontaneous respiratory effort ${K8(1267)}</li>
    <li>tidal volume 8–12 mL/kg (enough pleural pressure change to alter the IVC diameter) ${K8(1267)}</li>
    <li>no cor pulmonale ${K8(1267)}</li>
    <li>no intra-abdominal hypertension ${K8(1267)}</li>
  </ul>
  <p><strong>Which is better?</strong> In more heterogeneous groups, ΔIVC and ΔVmaxAo did not reach the accuracy of the early studies. ${K8(1267)} For ΔIVC, the area under the ROC curve was 0.43 and 0.635 in two studies; in general its specificity is higher than its sensitivity. ${K8(1267)} In the same patients, the diagnostic accuracy of ΔSVC was higher than that of ΔIVC. ${K8(1267)} When the three are compared, ΔVmaxAo is the most sensitive and ΔSVC the most specific. ${K8(1267)}</p>
  <p>End-expiratory occlusion, alone or together with end-inspiratory occlusion, has been assessed by the change in LV velocity–time integral or maximum aortic velocity. ${K8(1267)} It is not yet widespread and needs validation. ${K8(1267)} Do not interpret any index separately from the patient's overall condition. ${K8(1267)} Stroke volume variation (SVV): <a href="#/dersler/klinik/25a">Lesson 25a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-ybu">
  <h2>Echo in intensive care and trauma</h2>
  <p class="intro">Bedside echo influences diagnosis and treatment in shock and provides prognostic information. ${K8(1266)} TTE is used more often than TOE in the ICU; in several studies it provided adequate images for a focused examination in most ventilated patients. ${K8(1266)} European and Australian intensivists use TOE more widely than North Americans. ${K8(1266)}</p>
  ${sekil('efuzyon', 'Is the fluid in front of or behind the aorta?', `The descending aorta is the landmark. ${K8(1268)} In the parasternal long-axis view, an echolucent space behind the aorta is a left pleural effusion; a pericardial effusion stays in front of the aorta. ${K8(1268)}`, 'The parasternal long-axis section is schematic.')}
  <div class="cols">
    <div class="card">
      <h3>Basic examination</h3>
      <ul>
        <li>Global size and function of both ventricles ${K8(1266)}</li>
        <li>Pericardial fluid or tamponade ${K8('1266–1267')}</li>
        <li>Severe valve regurgitation ${K8(1267)}</li>
        <li>Resuscitation during and after arrest ${K8(1267)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Advanced examination</h3>
      <ul>
        <li>Measurement of function and filling pressures ${K8(1267)}</li>
        <li>Fluid responsiveness ${K8(1267)}</li>
        <li>Source of emboli, endocarditis, acute aortic pathology or injury ${K8(1267)}</li>
        <li>Intracardiac shunt, complications of MI ${K8(1267)}</li>
      </ul>
    </div>
  </div>
  <p>Assessment for suspected endocarditis, great vessel disease or injury, and PE may fall within basic or advanced practice. ${K8(1267)} <strong>TOE is superior</strong> for detecting endocarditis, intracardiac masses, great vessel disease and valve dysfunction. ${K8(1266)} Its diagnostic accuracy is higher in the ventilated patient. ${K8(1266)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Evidence from the bedside</caption>
    <thead><tr><th scope="col">Situation</th><th scope="col">Finding</th></tr></thead>
    <tbody>
      <tr><td>Shock of yet undetermined cause (110 patients, 110 historical controls)</td><td>Less fluid, more inotrope and better survival with echo-guided early resuscitation. ${K8(1266)} It is not proof of causation; however, it is important considering the association of positive fluid balance with mortality. ${K8(1266)}</td></tr>
      <tr><td>After cardiac surgery</td><td>In a 2016 review of 15 studies, both beginners and experts could perform TTE and TOE. ${K8(1268)} The findings often changed management. ${K8(1268)} In haemodynamically unstable patients, diagnoses made with continuous TOE differ significantly from invasive haemodynamic diagnoses and show better agreement between observers. ${K8(1268)}</td></tr>
      <tr><td>Trauma</td><td>The subcostal cardiac window is part of <a href="#/dersler/resus/01a">FAST</a>. ${K8(1268)} In a randomised study, the FoCUS group had less fluid, shorter time to the operating theatre and a higher ICU admission rate. ${K8(1268)}</td></tr>
      <tr><td>Blunt or penetrating chest trauma</td><td>Cardiac rupture, dysfunction due to contusion, valve injury, haemopericardium, aortic injury ${K8(1268)}</td></tr>
      <tr><td>Hypoxia</td><td>It can show a right-to-left intracardiac shunt or a pleural effusion; it is often combined with ${(window.YB_HAZIR || []).includes('09') ? '<a href="#/dersler/yogun/09">lung ultrasound</a>' : 'lung ultrasound'}. ${K8(1268)}</td></tr>
    </tbody></table></div>
  <p><strong>Handheld devices:</strong> physicians with limited training estimated LV systolic function with reasonable accuracy compared with formal TTE. ${K8(1268)} In the hands of experienced intensivists, these devices offer diagnostic performance similar to that of full-size 2-dimensional TTE systems in ventilated patients; the lack of spectral Doppler is a limitation. ${K8(1268)}</p>
  <p><strong>Miniaturised TOE probes:</strong> they are well tolerated in the ventilated critically ill patient and can show the cause of failure. ${K8(1268)} Because image quality is lower, haemodynamic measurements are made less often; those made agree with standard TOE. ${K8(1268)} Large studies are needed for widespread use. ${K8(1268)} Strain in sepsis and echo in the patient who cannot be weaned from the ventilator are areas of research. ${K8(1268)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-p1">
  <h2>Part I · MTF practice</h2>
  <p class="intro">Evaluate each statement separately: True or False?</p>
  <div data-viz="mtf" data-q="kl35b-1"></div>
  <div data-viz="mtf" data-q="kl35b-2"></div>
  <div data-viz="mtf" data-q="kl35b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl35b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>Unexpected hypotension develops during surgery. ${K8(1259)} Despite inotropic resuscitation, the haemodynamics are worsening. ${K8(1255)} You have the TOE probe in your hand. How do you proceed?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Focused examination:</strong> Name the five recommended views: ME 4-chamber, ME AV long-axis, ME bicaval, TG short-axis, descending aorta short-axis. ${K8(1259)} The information can be obtained in under 5 minutes. ${K8(1259)}</li>
    <li><strong>Scan for the five causes:</strong> ventricular dysfunction, hypovolaemia, LVOT obstruction, tamponade, PE. ${K8(1259)} Consider emboli specific to the type of surgery. ${K8(1259)}</li>
    <li><strong>Assess ventricular filling:</strong> if EDA and ESA are both small, hypovolaemia; if ESA is small and EDA normal, distributive shock. ${K8(1255)} Kissing walls also occur with inotropes. ${K8(1255)}</li>
    <li><strong>Explain the deterioration with inotropes:</strong> LVOT obstruction. ${K8('1255–1256')} Look for SAM, turbulence on colour Doppler, a dagger-shaped trace on CWD and early closure of the aortic valve. ${K8('1255–1256')} The absence of SAM does not exclude the diagnosis. ${K8('1255–1256')}</li>
    <li><strong>Assess the triggers:</strong> Hypovolaemia, hyperkinesis and inotrope use can trigger dynamic obstruction. ${K8(1255)}</li>
    <li><strong>Assess whether to give fluids:</strong> In passive ventilation, exclude spontaneous effort, cor pulmonale and intra-abdominal hypertension for ΔIVC. ${K8(1267)} Take tidal volume and PEEP into account. ${K8(1267)} ΔSVC requires TOE. ${K8(1267)}</li>
    <li><strong>Reassess:</strong> monitor ventricular size serially; interpret the finding together with the clinical picture. ${K8('1255, 1267')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw two velocity traces side by side: normal LVOT flow and a dagger shape peaking in mid to late systole. Below them add the M-mode trace of the aortic valve: rectangular in the normal case, closing early in obstruction. ${K8('1255–1256')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) Why does the right atrium collapse first in tamponade, and which finding is more specific? ${K8(1256)} (2) In a ventilated patient, does respiratory variation of mitral flow indicate tamponade? ${K8(1257)} (3) If McConnell’s sign is absent, is PE excluded? ${K8(1258)} (4) Would you use ΔIVC in a patient receiving PEEP of 10 cmH₂O? ${K8(1267)} (5) How would you reduce the risk of TOE in a patient with varices during liver transplantation? ${K8(1259)}</div>
</section>

<section class="wrap blk ders-sec" id="kl35b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Rescue TOE looks for five causes with five views; in the 364-examination series, hypovolaemia was most common during surgery, and RV and LV dysfunction afterwards. ${K8(1259)}</li>
    <li>If EDA and ESA are both small, think of hypovolaemia; if only ESA is small, think of distributive shock. ${K8(1255)}</li>
    <li>In a patient who deteriorates with inotropes, look for SAM and the dagger-shaped CWD trace. ${K8('1255–1256')}</li>
    <li>In tamponade, right atrial collapse occurs early. Right ventricular collapse occurs later and is more specific. The 30%/60% respiratory variation has not been validated in the ventilated patient. ${K8('1256–1257')}</li>
    <li>In suspected PE, CT angiography for the stable patient; echo in shock. ${K8(1258)} Neither the absence of McConnell’s sign nor the absence of the 60/60 sign excludes PE. ${K8(1258)}</li>
    <li>In passive ventilation, ≥18% has been reported for ΔIVC with Dmin as the denominator, &gt;36% for ΔSVC in the septic shock series, and ≥12% for ΔVmaxAo in early studies. ${K8(1267)} If tidal volume is &lt;8 mL/kg or PEEP &gt;5 cmH₂O, the predictive value of ΔIVC weakens. ${K8(1267)}</li>
    <li>FoCUS is a narrow-scope examination; the skill deteriorates markedly if unused for more than a year. ${K8(1269)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="35b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/35a">← Perioperative TOE indications, quantitative ventricle–valve measurements and focused cardiac ultrasound (TTE / FoCUS) windows</a>
    <a href="#/dersler/klinik/36a">Next: Paediatric regional anatomy, local anaesthetic pharmacokinetics (AGP, erythrocyte, CYP), additives and indications →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler });

  VERI.sorular['kl35b-1'] = soru(1, 'Regarding the findings on rescue echocardiography in an adult with sudden hypotension:', K8('1255–1256, 1259'), [
    { t: 'The typical finding in distributive shock is a decreased end-diastolic area with a normal end-systolic area.', d: false, n: `False. In distributive shock the end-diastolic area is normal and the end-systolic area is decreased; in hypovolaemia both are decreased. ${K8(1255)}` },
    { t: 'Giving a high-dose inotrope can cause obliteration of the left ventricular cavity at end-systole.', d: true, n: `True. Kissing walls are not specific to hypovolaemia; they also occur with high-dose inotropes or vasodilators. ${K8(1255)}` },
    { t: 'In a septic shock series, SAM was detected in one-third of the patients with LVOT obstruction.', d: false, n: `False. In the septic shock series, SAM was present in only two-thirds of those with LVOT obstruction. ${K8(1255)}` },
    { t: 'In dynamic LVOT obstruction, the continuous-wave Doppler trace is dagger-shaped, peaking in mid to late systole.', d: true, n: `True. The M-mode trace of the aortic valve also shows early closure. ${K8('1255–1256')}` },
    { t: 'A sudden fall in preload can produce a new regional wall motion abnormality without myocardial ischaemia.', d: true, n: `True. For this reason a new wall motion abnormality alone is not proof of ischaemia. ${K8(1255)}` }
  ]);

  VERI.sorular['kl35b-2'] = soru(2, 'Regarding echocardiography in cardiac tamponade and acute pulmonary embolism:', K8('1256–1258'), [
    { t: 'Right atrial collapse is a more specific sign of tamponade than diastolic collapse of the right ventricle.', d: false, n: `False. Right atrial collapse is an early but non-specific sign; RV diastolic collapse is later and more specific. ${K8(1256)}` },
    { t: 'A respiratory variation of more than 30% in mitral inflow velocity is a validated criterion for tamponade in a patient ventilated with positive pressure.', d: false, n: `False. These findings have not been validated in positive-pressure ventilation; they are also not sufficient alone. ${K8(1257)}` },
    { t: 'In a patient with pre-existing pulmonary hypertension, the right heart chambers may not collapse despite tamponade.', d: true, n: `True. High baseline right-sided pressures can prevent collapse. ${K8(1256)}` },
    { t: 'The absence of McConnell’s sign excludes acute pulmonary embolism.', d: false, n: `False. The sensitivity of the sign is low; its absence does not exclude acute PE. ${K8(1258)}` },
    { t: 'In a haemodynamically stable patient with suspected PE, the recommended first imaging test is CT angiography.', d: true, n: `True. Echocardiography is not recommended in the initial diagnostic evaluation; it has a role in shock if CT is not suitable. ${K8(1258)}` }
  ]);

  VERI.sorular['kl35b-3'] = soru(3, 'Regarding echocardiographic prediction of fluid responsiveness during passive mechanical ventilation:', K8(1267), [
    { t: 'In positive-pressure inspiration the inferior vena cava dilates while the superior vena cava narrows.', d: true, n: `True. The increased intrathoracic pressure reduces venous return and dilates the IVC, but collapses the SVC. ${K8(1267)}` },
    { t: 'When the difference between the maximum and minimum diameters is divided by the minimum diameter, the reported threshold for the IVC distensibility index is 18%.', d: true, n: `True. When the difference is divided by the mean of the two diameters, the threshold is 12%. ${K8(1267)}` },
    { t: 'The IVC distensibility index is a good predictor of fluid responsiveness in a patient ventilated with a tidal volume of 6 mL/kg and a PEEP of 12 cmH₂O.', d: false, n: `False. With a tidal volume below 8 mL/kg or a PEEP above 5 cmH₂O, the prediction is poor. ${K8(1267)}` },
    { t: 'Transoesophageal imaging is required to measure the superior vena cava collapsibility index.', d: true, n: `True. ΔSVC showed higher diagnostic accuracy than ΔIVC in the same patients. ${K8(1267)}` },
    { t: 'Intra-abdominal hypertension limits the use of the IVC distensibility index.', d: true, n: `True. For the index to be used, intra-abdominal hypertension, cor pulmonale and spontaneous respiratory effort must be absent. ${K8(1267)}` }
  ]);
})();
