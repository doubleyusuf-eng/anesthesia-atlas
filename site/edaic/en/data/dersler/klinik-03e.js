VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03e-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Physiology and anaesthesia in mitral stenosis', kaynak: '[[K7 s. 757–761]]',
  onermeler: [
    {t:'Symptoms usually begin when the mitral valve area falls below 2.5 cm².', d:false, n:'Symptoms usually appear 20–30 years later, when the area, normally 4–6 cm², falls below 1.5 cm². [[K7 s. 757]]'},
    {t:'In atrial fibrillation, loss of atrial systole increases the diastolic flow through the stenosis and the gradient for the same output.', d:true, n:'Atrial systole normally provides 20–30% of ventricular filling; when it is lost, a higher flow and gradient are needed for the same output. [[K7 s. 758]]'},
    {t:'In mitral stenosis, pulmonary capillary wedge pressure accurately reflects left ventricular end-diastolic pressure.', d:false, n:'Wedge pressure reflects the gradient across the valve and does not necessarily reflect left ventricular end-diastolic pressure. [[K7 s. 760]]'},
    {t:'For hypotension after induction, phenylephrine is preferred to ephedrine.', d:true, n:'Phenylephrine has no β-adrenergic agonist effect, so it does not cause tachycardia; vasopressin and noradrenaline can also be used. [[K7 s. 761]]'},
    {t:'The preferred opioid to control intraoperative tachycardia is pethidine.', d:false, n:'Anaesthesia can be deepened with an opioid, but pethidine is not used for this purpose; esmolol or metoprolol is chosen as the β-blocker. [[K7 s. 760]]'}
  ]
};
VERI.sorular['kl03e-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Mitral regurgitation', kaynak: '[[K7 s. 761–765]]',
  onermeler: [
    {t:'A decrease in systemic vascular resistance reduces the regurgitant volume.', d:true, n:'A decrease in SVR or an increase in mean left atrial pressure reduces the regurgitant volume and increases forward stroke volume. [[K7 s. 762]] [[K7 s. 764]]'},
    {t:'During anaesthesia, keeping the heart rate below 60 beats/min is recommended.', d:false, n:'Bradycardia increases end-diastolic volume and dilates the annulus, increasing the regurgitant volume; the target is 80–100 beats/min. [[K7 s. 764]]'},
    {t:'A regurgitant fraction above 60% is associated with severe disease.', d:true, n:'Symptoms are usually mild when the regurgitant fraction is below 30% and moderate at 30–60%. A fraction above 60% indicates severe disease. [[K7 s. 762]]'},
    {t:'In acute mitral regurgitation, signs of low cardiac output predominate.', d:false, n:'In acute regurgitation, atrial compliance is normal or reduced and pulmonary congestion and oedema predominate; signs of low output come to the fore in a dilated, more compliant atrium. [[K7 s. 762]]'},
    {t:'With restricted leaflet motion, the leaflets cannot coapt and the jet is usually central.', d:true, n:'In prolapse the jet is eccentric; in restricted motion it is central. [[K7 s. 763–764]]'}
  ]
};
VERI.sorular['kl03e-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Assessment of the patient with valvular disease, and mitral valve prolapse', kaynak: '[[K7 s. 755–767]]',
  onermeler: [
    {t:'The most common sustained arrhythmia in mitral valve prolapse is ventricular tachycardia.', d:false, n:'The most common sustained arrhythmia is paroxysmal supraventricular tachycardia; atrial and ventricular arrhythmias are common. [[K7 s. 766]]'},
    {t:'Manoeuvres that reduce ventricular volume make prolapse more pronounced.', d:true, n:'Prolapse increases with manoeuvres that reduce preload; therefore hypovolaemia is avoided during anaesthesia. [[K7 s. 766–767]]'},
    {t:'Mitral valve prolapse is common in connective tissue diseases, especially Marfan syndrome.', d:true, n:'Although most cases are sporadic or familial, the frequency is high in connective tissue diseases. [[K7 s. 766]]'},
    {t:'Suspected valvular disease is a class I indication for transthoracic echocardiography at initial assessment.', d:true, n:'The ACC/AHA makes this recommendation; any change in symptoms or examination findings requires the study to be repeated. [[K7 s. 755]]'},
    {t:'About 15% of patients with mitral valve prolapse develop progressive mitral regurgitation.', d:true, n:'Most patients have a normal life expectancy; in a smaller proportion, embolism or infective endocarditis develops. [[K7 s. 766]]'}
  ]
};

const KL03E_NAV = [
  ['deger','Assessment'], ['ufurum','New murmur'], ['md-pato','MS: gradient'], ['md-sonuc','MS: consequences'],
  ['md-tedavi','MS: treatment and follow-up'], ['md-anestezi','MS: anaesthesia'], ['my-neden','MR: causes'], ['my-pato','MR: regurgitation'],
  ['my-eko','MR: echo and treatment'], ['my-anestezi','MR: anaesthesia'], ['mkp','Prolapse'], ['mkp-anestezi','Prolapse: anaesthesia'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
const KL03E_SEKIL = (id, baslik, cap, foot) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03e_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;

SAYFALAR['dersler/klinik/03e'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 3 · Lesson 03e', baslik: 'Valve disease: mitral stenosis, mitral regurgitation and mitral valve prolapse',
  lede: 'Why is tachycardia dangerous in mitral stenosis and bradycardia in mitral regurgitation? How do you assess a patient with valvular disease before surgery, and how do you tailor anaesthesia to the physiology of each mitral lesion?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL03E_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03e-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03e-deger"><h2>Assessing the patient with valvular disease before surgery</h2>
<p class="intro">Whatever the lesion and its cause, the assessment aims to establish the type and severity of the lesion, its haemodynamic significance, ventricular function and secondary effects on the lungs, kidneys or liver. [[K7 s. 754]]</p>
${KL03E_SEKIL('degerlendirme','Touch a finding: where in the circulation does it come from?','Select individual findings on the circulation diagram to explore left and right heart failure, embolic neurological deficit, hepatic congestion and orthostatic hypotension. [[K7 s. 755–756]]','Schematic circulation: heart section, lungs, veins, liver, spleen, cerebral vessels and leg tissue. [[K7 s. 755–756]]')}
<p>Coexisting coronary artery disease (CAD) must not be overlooked, especially in the elderly and in those with risk factors. [[K7 s. 754–755]] In severe aortic stenosis or regurgitation, myocardial ischaemia can develop even without significant coronary obstruction. [[K7 s. 755]] For risk assessment, see <a href="#/dersler/klinik/03a">Preoperative cardiac risk assessment for non-cardiac surgery</a>.</p>
<ul>
<li><b>History.</b> Ask about exercise capacity, fatigability, pedal oedema, dyspnoea, orthopnoea and paroxysmal nocturnal dyspnoea. [[K7 s. 755]] Chest pain, neurological symptoms and thromboembolic events are also asked about; previous procedures such as valvotomy or valve replacement, and their results, are recorded. [[K7 s. 755]]</li>
<li><b>Medications.</b> Diuretics, vasodilators, ACE inhibitors, β-blockers, antiarrhythmics and anticoagulants are commonly used. [[K7 s. 755]] A vasodilator reduces preload, afterload or both; too much impairs exercise capacity and is often first revealed by orthostatic hypotension. [[K7 s. 755]]</li>
<li><b>Examination.</b> The most important findings are those of congestive heart failure: in left heart failure, an S3 gallop and pulmonary crackles; in right heart failure, jugular venous distension, hepatojugular reflux, hepatosplenomegaly and pedal oedema. [[K7 s. 755]] Neurological deficits, which are often embolic in origin, are documented. [[K7 s. 755]]</li>
<li><b>Echocardiography.</b> Auscultation suggests a valve abnormality, but echocardiography is more reliable. [[K7 s. 755]] The ACC/AHA lists suspected valvular disease as a class I indication for transthoracic echocardiography (TTE) at initial assessment; any change in symptoms or examination findings requires TTE to be repeated. [[K7 s. 755]]</li>
<li><b>Laboratory.</b> In addition to the tests ordered for hypertension and CAD, liver function tests show hepatic dysfunction due to passive congestion in severe or chronic right heart failure. [[K7 s. 755–756]] Adequate reversal of warfarin is documented with the PT/INR, and that of heparin with the partial thromboplastin time, before surgery. [[K7 s. 756]] ECG findings are usually nonspecific; the chest radiograph shows heart size and pulmonary vascular congestion. [[K7 s. 756]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03e-ufurum"><h2>Further investigations and a newly heard murmur</h2>
<p class="intro">Echocardiography, imaging and catheterisation are requested only if the result will change management or outcome. [[K7 s. 756]]</p>
${KL03E_SEKIL('ufurum','Which flow pattern produces a murmur?','Compare the valve opening and the direction of flow. [[K7 s. 756–757]]','The dots in this schematic cross-section of the mitral valve show the direction of flow. [[K7 s. 757]]')}
<p>Non-invasive investigations often make catheterisation unnecessary; if CAD is suspected, catheterisation may still be needed. [[K7 s. 756]] Further investigation answers the following questions: [[K7 s. 756]]</p>
<ol><li>Which valve abnormality is haemodynamically the most important?</li><li>How severe is the lesion that has been found?</li><li>To what extent is ventricular function impaired?</li><li>What is the haemodynamic significance of the other abnormalities?</li><li>Is there evidence of CAD?</li></ol>
<p>A murmur arises from blood accelerating through a narrow orifice in stenosis or regurgitation. [[K7 s. 757]] The assessment usually falls to the cardiologist, but a previously undetected murmur is sometimes found by the anaesthetic team. [[K7 s. 756]] The main concern is unrecognised critical aortic stenosis, which can cause haemodynamic collapse during regional or general anaesthesia. [[K7 s. 756]] With a new murmur, speaking to the patient's physician helps decide whether echocardiography is needed; in many centres echocardiography can be performed immediately in the preoperative area, often by a member of the anaesthetic team. [[K7 s. 757]]</p>
<p>Most valvular disease used to be due to rheumatic heart disease; in the ageing surgical population, degenerative valve problems are increasing. [[K7 s. 756]] More than one in eight patients over 75 years of age may have at least one moderate-to-severe valve disease. [[K7 s. 756]] In a Dutch study of patients over 60 years of age scheduled for elective surgery, the prevalence of aortic stenosis was 2.4%. [[K7 s. 756]]</p></section>

<section class="wrap blk ders-sec" id="kl03e-md-pato"><h2>Mitral stenosis: a narrow valve, a high gradient</h2>
<p class="intro">Mitral stenosis (MS) is almost always a late complication of rheumatic fever, but it can also be seen in patients dependent on dialysis. [[K7 s. 757]]</p>
<ul>
<li>Two-thirds of patients are women. [[K7 s. 757]]</li>
<li>The stenotic process begins at least 2 years after rheumatic heart disease; the leaflets progressively fuse and calcify. [[K7 s. 757]]</li>
<li>Symptoms usually begin after 20–30 years, when the valve area, normally 4–6 cm², falls below 1.5 cm². [[K7 s. 757]]</li>
<li>In fewer than 50% of patients the stenosis is isolated; in the others there is also mitral regurgitation, and in up to 25% the aortic valve is also involved (stenosis or regurgitation). [[K7 s. 757]]</li>
</ul>
<p>The rheumatic process thickens and calcifies the leaflets and gives them a funnel shape; the annulus may also calcify. [[K7 s. 757]] The commissures and chordae tendineae fuse and shorten, and the valve cusps stiffen; for this reason the leaflets dome in diastole on echocardiography. [[K7 s. 757]]</p>
${KL03E_SEKIL('md_resim','Mitral stenosis viewed from the left atrium','Identify the narrow orifice, fusion and calcification. [[K7 s. 757]]')}
${KL03E_SEKIL('md_akim','Change the factors that determine the gradient','Use the sliders to vary heart rate and cardiac output and the buttons to change valve area and rhythm. The gradient and left atrial pressure rise as diastole shortens, cardiac output increases or atrial contraction is lost. [[K7 s. 757–758]]','Schematic: the gradient and pressure bars are relative magnitudes; the numbers taken from the book are the valve area (4–6 and 1.5 cm²) and the atrial contribution (20–30%). [[K7 s. 757–758]]')}
<p>In significant stenosis, a pressure gradient develops across the valve; this gradient depends on cardiac output, heart rate (diastolic time) and rhythm. [[K7 s. 757]] When output or rate increases, more blood has to pass in a shorter time and the gradient rises. [[K7 s. 758]] The left atrium is often markedly enlarged; this predisposes to supraventricular tachycardias (SVT), especially atrial fibrillation (AF). [[K7 s. 758]] Stasis in the atrium usually produces thrombus in the left atrial appendage. [[K7 s. 758]] Atrial systole, which normally provides 20–30% of ventricular filling, is lost in AF; a higher diastolic flow and gradient are needed for the same output. [[K7 s. 758]]</p>
<p>Tachycardia is therefore harmful in two ways: by shortening diastole it accelerates the flow that has to pass through the valve and raises the gradient, and the rising left atrial pressure is transmitted directly to the pulmonary capillaries. [[K7 s. 758]] Rapid AF of sudden onset combines both effects, because it removes the atrial contribution and also shortens diastole. [[K7 s. 758]]</p></section>

<section class="wrap blk ders-sec" id="kl03e-md-sonuc"><h2>Upstream and downstream effects of mitral stenosis on the circulation</h2>
<p class="intro">Raised left atrial pressure is transmitted back to the lungs and right heart. A thrombus in the left atrium can embolise into the systemic circulation. [[K7 s. 758]]</p>
${KL03E_SEKIL('md_zincir','Which structures does mitral stenosis affect?','Select a consequence and locate it in the circulation. [[K7 s. 758–759]]','The enlarged view above shows schematically how increased pressure affects fluid movement out of the capillaries. [[K7 s. 758–759]]')}
<ul>
<li><b>Acute pulmonary oedema.</b> A sudden rise in left atrial pressure is rapidly transmitted to the pulmonary capillaries; if the mean capillary pressure rises markedly, fluid transudation causes oedema. [[K7 s. 758]]</li>
<li><b>Pulmonary hypertension.</b> Increased lymph flow partly compensates for the chronic pressure rise for a time; eventually the vascular structure changes and pulmonary vascular resistance (PVR) rises irreversibly. [[K7 s. 758]] Decreased lung compliance and increased work of breathing contribute to chronic dyspnoea. [[K7 s. 758]]</li>
<li><b>Right heart.</b> An acute or chronic increase in right ventricular afterload often precipitates right ventricular failure; marked dilatation can lead to tricuspid or pulmonary regurgitation. [[K7 s. 758]]</li>
<li><b>Embolism.</b> Embolic events are common when MS coexists with AF; thrombus breaking off from the left atrium most often goes to the brain. [[K7 s. 758]] Pulmonary embolism, pulmonary infarction, haemoptysis and recurrent bronchitis also become more frequent. [[K7 s. 758]]</li>
<li><b>Chest pain.</b> It occurs in 10–15% of patients even without CAD; the cause often cannot be explained, and coronary embolism or acute right ventricular pressure overload may be responsible. [[K7 s. 758]]</li>
<li><b>Hoarseness.</b> An enlarged left atrium can compress the left recurrent laryngeal nerve. [[K7 s. 758]]</li>
</ul>
<p>In pure MS, left ventricular function is preserved in most patients; up to 25% have impaired function, reflecting residual damage from rheumatic myocarditis or coexisting hypertensive or ischaemic heart disease. [[K7 s. 758]] The left ventricle is chronically underfilled and stroke volume may be reduced; the left atrium, right ventricle and right atrium are often dilated and dysfunctional. [[K7 s. 759]] The vasodilatation produced by neuraxial or general anaesthesia can cause venous pooling in the periphery and inadequate volume reaching the left ventricle, precipitating haemodynamic collapse. [[K7 s. 759]] This patient stands in a narrow window between two extremes: excess fluid and tachycardia threaten the lungs, while vasodilatation and hypovolaemia threaten the left ventricle. [[K7 s. 758–760]]</p></section>

<section class="wrap blk ders-sec" id="kl03e-md-tedavi"><h2>Treatment and follow-up in mitral stenosis</h2>
<p class="intro">Once symptoms begin, the patient becomes disabled in an average of 5–10 years and most patients die within 2–5 years at this stage; surgical correction is therefore usually performed when marked symptoms appear. [[K7 s. 759]]</p>
<ul>
<li><b>Balloon valvuloplasty.</b> Percutaneous transseptal balloon valvuloplasty can be used in selected young or pregnant patients and in elderly patients unsuitable for surgery. [[K7 s. 759]]</li>
<li><b>Medical treatment.</b> It is supportive: restricting physical activity and sodium, and giving diuretics. [[K7 s. 759]] In patients with mild-to-moderate symptoms, low-dose β-blockers help control heart rate. [[K7 s. 759]]</li>
<li><b>Anticoagulation.</b> Patients with a history of embolism and those at high risk (over 40 years of age; large atrium and chronic AF) are usually anticoagulated. [[K7 s. 759–760]]</li>
</ul>
<aside class="note plain"><b>Atlas note.</b> The book recommends anticoagulation "usually" for a history of embolism and for high risk. [[K7 s. 759–760]] In the current ACC/AHA and ESC guidelines, anticoagulation with a vitamin K antagonist is recommended in rheumatic MS if there is AF, a history of embolism or left atrial thrombus; direct oral anticoagulants are not recommended in these patients.</aside>
<p>Invasive haemodynamic monitoring is frequently used, especially in major operations in which large fluid shifts are expected; transoesophageal echocardiography (TOE) and non-invasive cardiac output monitors also guide management. [[K7 s. 760]] In severe disease, excess fluid readily precipitates pulmonary oedema. [[K7 s. 760]]</p>
${KL03E_SEKIL('md_iz','The signature of mitral stenosis on the traces','Select a trace; the highlighted wave or notch is the signature of stenosis on that trace. [[K7 s. 760]]','Schematic waveforms; no scale or numbers. [[K7 s. 760]]')}
<p>In MS, pulmonary capillary wedge pressure (PCWP) reflects the gradient across the valve, not the left ventricular end-diastolic pressure. [[K7 s. 760]] In a patient in sinus rhythm, the wedge trace shows a prominent a wave and a diminished y descent, and the ECG shows a notched P wave. [[K7 s. 760]] A prominent cv wave on the central venous pressure trace usually indicates secondary tricuspid regurgitation. [[K7 s. 760]] For the origin of the waves, see <a href="#/dersler/fizyoloji/28">The cardiac cycle</a>.</p></section>

<section class="wrap blk ders-sec" id="kl03e-md-anestezi"><h2>Anaesthesia in mitral stenosis: targets and drugs</h2>
<p class="intro">The main targets: maintain sinus rhythm if present, avoid tachycardia and large increases in cardiac output, and give fluid carefully to protect against both hypovolaemia and fluid overload. [[K7 s. 760]]</p>
${KL03E_SEKIL('md_yonetim','What happened in the operating theatre? Select a situation','In each situation the monitor first shows the problem, then, after the dashed line, the effect of the intervention recommended by the book; the intervention and its rationale are written here. [[K7 s. 760–761]]','Schematic monitor trace; no numerical values are shown. [[K7 s. 760–761]]')}
<p>Patients may be very sensitive to the vasodilator effect of spinal and epidural anaesthesia; because the sympathetic block develops more slowly, epidural anaesthesia is theoretically thought to be easier to manage. [[K7 s. 760]] There is no "ideal" general anaesthetic; drugs are used so as to leave enough diastolic time to fill the left ventricle. [[K7 s. 760]] After induction, a vasopressor is often needed to maintain vascular tone. [[K7 s. 760]] The criterion for choosing a vasopressor is to restore vascular tone without increasing heart rate: a drug with β-agonist activity shortens diastole and further reduces filling of the already underfilled left ventricle. [[K7 s. 759–761]]</p>
<div class="tbl-wrap"><table><thead><tr><th>Situation</th><th>Intervention</th></tr></thead><tbody>
<tr><td>Tachycardia</td><td>Deepen anaesthesia with an opioid (other than pethidine) or give a β-blocker (esmolol, metoprolol) [[K7 s. 760]]</td></tr>
<tr><td>Atrial fibrillation</td><td>Control the ventricular rate [[K7 s. 761]]</td></tr>
<tr><td>Sudden SVT with marked haemodynamic compromise</td><td>Cardioversion [[K7 s. 761]]</td></tr>
<tr><td>Hypotension after induction</td><td>Phenylephrine; preferred to ephedrine because it has no β-agonist effect. Vasopressin or noradrenaline can also be used. [[K7 s. 761]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03e-my-neden"><h2>Mitral regurgitation: causes and the primary–secondary distinction</h2>
<p class="intro">Mitral regurgitation (MR) can develop acutely or insidiously, owing to many diseases. [[K7 s. 761]]</p>
${KL03E_SEKIL('my_siniflama','Select a group: the cause and what repair achieves','For each cause, the faulty part of the valve apparatus is shown in the long-axis section and in the view from the atrium; in the Primary and Secondary tabs, the pre-repair and post-repair views play in sequence. [[K7 s. 761]]','Schematic long-axis section and view from the atrium in systole. [[K7 s. 761]] [[K7 s. 762–764]]')}
<div class="tbl-wrap"><table><thead><tr><th>Course</th><th>Main causes</th></tr></thead><tbody>
<tr><td>Chronic</td><td>Rheumatic fever (often together with MS); congenital or developmental abnormalities of the valve apparatus; dilatation, destruction or calcification of the mitral annulus [[K7 s. 761]]</td></tr>
<tr><td>Acute</td><td>Myocardial ischaemia or infarction (papillary muscle dysfunction, rupture of a chorda tendinea); infective endocarditis; chest trauma [[K7 s. 761]]</td></tr>
</tbody></table></div>
<p>According to the ACC/AHA, in primary MR one or more components of the valve apparatus contribute to the regurgitation; correcting the structure of the valve also corrects the disease. [[K7 s. 761]] In secondary MR, ventricular dilatation prevents the leaflets from coming together (coaptation); repair alone is not curative and the underlying disease must also be treated. [[K7 s. 761]]</p>
<p>Whether the course is acute or chronic also shapes the picture: in acute regurgitation the atrium has had no time to dilate and pulmonary congestion predominates; in long-standing regurgitation a large, compliant atrium buffers the pressure and signs of low output predominate. [[K7 s. 762]] This distinction is shown in the figure below by the choice of atrium.</p></section>

<section class="wrap blk ders-sec" id="kl03e-my-pato"><h2>The regurgitant volume in mitral regurgitation</h2>
<p class="intro">The basic abnormality is a reduced forward stroke volume because blood leaks back into the left atrium in systole. [[K7 s. 761]]</p>
${KL03E_SEKIL('pvhalka','Pressure–volume loop: select the lesion','In stenosis the loop becomes smaller and shifts to the left; in chronic regurgitation end-diastolic volume increases, and in advanced stages end-systolic volume also increases. [[K7 s. 758–761]]','Schematic loops; no numbers on the axes. Basis of the loops: <a href="#/dersler/fizyoloji/31">Cardiac pressure–volume loops</a>. [[K7 s. 759]]')}
<p>The left ventricle compensates by dilating and increasing its end-diastolic volume; despite the regurgitation, end-systolic volume initially remains normal, and as the disease progresses it too increases. [[K7 s. 761]] A volume-loaded ventricle can thus maintain a normal cardiac output even though part of the blood leaks into the atrium. [[K7 s. 761–762]] Over time, eccentric left ventricular hypertrophy and progressive loss of contractility develop. [[K7 s. 762]] In severe MR the regurgitant volume can exceed the forward stroke volume; as wall tension rises, myocardial oxygen demand also rises. [[K7 s. 762]]</p>
${KL03E_SEKIL('my_fraksiyon','How much blood flows back during systole?','Select the regurgitant fraction. [[K7 s. 762]] [[K7 s. 764]]','The flow widths are schematic and are shown for comparison only. [[K7 s. 762]]')}
<p>The regurgitant volume depends on the size of the mitral orifice (which can vary with ventricular cavity size), the heart rate (duration of systole) and the pressure difference between the left ventricle and left atrium in systole. [[K7 s. 762]] This difference depends on the resistances of the two outflow pathways of the left ventricle, that is, SVR and left atrial compliance; a decrease in SVR or an increase in mean left atrial pressure reduces the regurgitant volume. [[K7 s. 762]] The clinical correlate is this: as the forward resistance falls, the ventricle ejects blood into the aorta more easily and the fraction leaking into the atrium becomes smaller. [[K7 s. 762]] [[K7 s. 764]] Because the orifice can also widen as the ventricular cavity enlarges, conditions that needlessly enlarge the ventricle, such as bradycardia, increase the regurgitation. [[K7 s. 762]] [[K7 s. 764]]</p>
<div class="kl03e-kartlar">
<article class="card"><h4>Regurgitant fraction</h4><p>Symptoms are usually mild when less than 30% of the total stroke volume regurgitates and moderate at 30–60%. A regurgitant fraction above 60% indicates severe disease. [[K7 s. 762]]</p></article>
<article class="card"><h4>Atrial compliance</h4><p>With normal or reduced compliance (acute MR), pulmonary congestion and oedema predominate. [[K7 s. 762]] With increased compliance (long-standing MR, large atrium), signs of low output predominate; most patients lie between the two and show both pictures together. [[K7 s. 762]]</p></article>
</div></section>

<section class="wrap blk ders-sec" id="kl03e-my-eko"><h2>Echocardiography and treatment</h2>
<p class="intro">Echocardiography, especially TOE, reveals the underlying mechanism of MR and guides treatment. [[K7 s. 762]]</p>
${KL03E_SEKIL('my_yaprak','Leaflet motion: select a type','In prolapse the leaflet tip crosses the annular plane and the jet is eccentric; in restricted motion the leaflets cannot coapt and the jet is central. [[K7 s. 763–764]]','Schematic mid-oesophageal TOE view. The coloured jet is illustrative. [[K7 s. 764]]')}
<p>Leaflet motion is described as normal, prolapsing or restricted. [[K7 s. 762]] Excessive motion or prolapse is the movement of a leaflet beyond the plane of the mitral valve into the left atrium in systole. [[K7 s. 762]] Colour flow Doppler TOE shows the acceleration of blood jetting through the regurgitant orifice into the left atrium in systole; in severe MR it is very valuable for grading the regurgitation and guiding treatment. [[K7 s. 764]]</p>
<ul>
<li><b>Reducing afterload.</b> Lowering SVR increases forward stroke volume and reduces the regurgitant volume. [[K7 s. 764]]</li>
<li><b>Surgery.</b> It is usually reserved for patients with moderate-to-severe symptoms. [[K7 s. 764]] To avoid the problems of replacement (thromboembolism, bleeding, prosthetic failure), valvuloplasty or repair is performed where possible. [[K7 s. 764]]</li>
<li><b>Catheter-based repair.</b> The techniques are steadily improving and may reduce the need for open surgery. [[K7 s. 764]]</li>
<li><b>Role of the anaesthetic team.</b> An anaesthetist experienced in advanced perioperative echocardiography helps identify the leaflet to be repaired and assess the success of the repair; three-dimensional echocardiography is increasingly used. [[K7 s. 764]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03e-my-anestezi"><h2>Anaesthesia in mitral regurgitation</h2>
<p class="intro">Anaesthetic management is tailored to the severity of MR and the underlying left ventricular function. [[K7 s. 764]]</p>
<table class="tbl"><thead><tr><th>Lesion</th><th>Targets and precautions</th></tr></thead><tbody>
<tr><th scope="row">MS</th><td><ul><li><b>Heart rate.</b> Aim for the low end of normal. Avoid tachycardia and control the rate in AF. [[K7 s. 760–761]]</li><li><b>Preload.</b> Avoid both hypovolaemia and fluid overload. [[K7 s. 760]]</li><li><b>Afterload.</b> Maintain vascular tone with a vasopressor (phenylephrine). [[K7 s. 760–761]]</li><li><b>Contractility.</b> Avoid large increases in cardiac output. [[K7 s. 760]]</li><li><b>Rhythm.</b> Maintain sinus rhythm. Use cardioversion for sudden SVT with haemodynamic compromise. [[K7 s. 760–761]]</li></ul></td></tr>
<tr><th scope="row">MR</th><td><ul><li><b>Heart rate.</b> Aim for the high end of normal, 80–100 beats/min. Avoid bradycardia. [[K7 s. 764]]</li><li><b>Afterload.</b> Avoid sudden increases. Reducing afterload is beneficial. [[K7 s. 762]] [[K7 s. 764]]</li><li><b>Contractility.</b> Use milrinone (an inodilator) for impaired ventricular function. [[K7 s. 765]]</li></ul></td></tr>
<tr><th scope="row">MVP</th><td><ul><li><b>Preload.</b> Avoid hypovolaemia. [[K7 s. 767]]</li><li><b>Afterload.</b> Avoid a fall in afterload. Use a pure α-agonist. [[K7 s. 767]]</li><li><b>Contractility.</b> Avoid factors that increase ventricular emptying. [[K7 s. 767]]</li><li><b>Rhythm.</b> Use lidocaine or a β-blocker for ventricular arrhythmias. [[K7 s. 766]]</li></ul></td></tr>
</tbody></table>
${KL03E_SEKIL('hedefler','Filling and regurgitation in mitral valve disease','Select a lesion. [[K7 s. 760–767]]','Compare diastolic filling and the systolic jet in the schematic cross-section. [[K7 s. 760–767]]')}
<ul>
<li>A slow heart rate and a sudden increase in afterload worsen the regurgitation. [[K7 s. 764]] Bradycardia increases end-diastolic volume and acutely dilates the mitral annulus, enlarging the regurgitant volume; the heart rate is ideally kept at 80–100 beats/min. [[K7 s. 764]]</li>
<li>Situations that suddenly increase afterload, such as intubation or surgical stimulation under "light" anaesthesia, are treated promptly. [[K7 s. 764]]</li>
<li>Monitoring is chosen according to the severity of ventricular dysfunction and the procedure. [[K7 s. 764]]</li>
<li>Patients with relatively preserved ventricular function do well with most techniques; spinal and epidural anaesthesia are well tolerated as long as bradycardia is avoided. [[K7 s. 765]]</li>
<li>Patients with impaired function can also be managed with a variety of drugs and techniques; in severe MR with poor ventricular function, an arterial catheter and TOE guide management. [[K7 s. 765]]</li>
<li>In these patients, inodilators such as milrinone improve ventricular function, lower systemic resistance and direct blood to flow forwards rather than backwards. [[K7 s. 765]]</li>
</ul>
<div class="tbl-wrap"><table><thead><tr><th>Target</th><th>Mitral stenosis</th><th>Mitral regurgitation</th><th>Mitral valve prolapse</th></tr></thead><tbody>
<tr><td>Heart rate</td><td>Avoid tachycardia; control the ventricular rate in AF [[K7 s. 760–761]]</td><td>80–100 beats/min; avoid bradycardia [[K7 s. 764]]</td><td>The book gives no separate target</td></tr>
<tr><td>Preload</td><td>Avoid both hypovolaemia and fluid overload [[K7 s. 760]]</td><td>The book gives no separate target</td><td>Avoid hypovolaemia [[K7 s. 767]]</td></tr>
<tr><td>Afterload</td><td>Maintain vascular tone with a vasopressor [[K7 s. 760]]</td><td>Avoid sudden increases; a decrease is beneficial [[K7 s. 762]] [[K7 s. 764]]</td><td>Avoid a decrease [[K7 s. 767]]</td></tr>
<tr><td>Contractility</td><td>Avoid large increases in output [[K7 s. 760]]</td><td>Milrinone for impaired ventricular function [[K7 s. 765]]</td><td>Avoid factors that increase ventricular emptying [[K7 s. 767]]</td></tr>
<tr><td>Rhythm and drug</td><td>Maintain sinus rhythm; phenylephrine [[K7 s. 760–761]]</td><td>Neuraxial block without bradycardia is well tolerated [[K7 s. 765]]</td><td>Lidocaine or β-blocker for ventricular arrhythmia; pure α-agonist [[K7 s. 766–767]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03e-mkp"><h2>Mitral valve prolapse</h2>
<p class="intro">Mitral valve prolapse (MVP, Barlow syndrome) is classically recognised on auscultation by a mid-systolic click, which may be accompanied by a late apical systolic murmur. [[K7 s. 765–766]]</p>
${KL03E_SEKIL('mkp_resim','Prolapsing mitral valve: touch a number','In systole the posterior leaflet bulges above the annular plane towards the left atrium. [[K7 s. 766]]')}
<ul>
<li>It is a relatively common disorder, seen in 1–2.5% of the general population. [[K7 s. 766]]</li>
<li>Auscultation suggests the diagnosis; echocardiography, which shows the leaflets prolapsing into the left atrium in systole, confirms it. [[K7 s. 766]]</li>
<li>Those with a murmur often have some degree of MR; the posterior leaflet is involved more often than the anterior leaflet, and the annulus may also be dilated. [[K7 s. 766]]</li>
<li>On pathology, most patients have redundant leaflets or myxomatous degeneration. [[K7 s. 766]]</li>
<li>Most cases are sporadic or familial and affect otherwise healthy people; it is common in connective tissue diseases, especially Marfan syndrome. [[K7 s. 766]]</li>
</ul>
<p>The great majority of patients are asymptomatic, but in a small proportion myxomatous degeneration progresses. [[K7 s. 766]] When symptoms occur, they include chest pain, arrhythmia, embolic events, marked MR, infective endocarditis and, rarely, sudden death. [[K7 s. 766]] Atrial and ventricular arrhythmias are common; although bradyarrhythmias have been reported, the most common sustained arrhythmia is paroxysmal SVT, and abnormal AV bypass tracts are more frequent. [[K7 s. 766]]</p>
<p>Most patients have a normal life expectancy; about 15% develop progressive MR and a smaller proportion develop embolism or infective endocarditis. [[K7 s. 766]] The risk of complications appears higher in those with both a click and a systolic murmur. [[K7 s. 766]] An anticoagulant or antiplatelet drug is used in patients with a history of embolism, and a β-blocker is often used for arrhythmia. [[K7 s. 766]] Endocarditis prophylaxis is covered in the <a href="#/dersler/klinik/03f">next lesson</a>.</p></section>

<section class="wrap blk ders-sec" id="kl03e-mkp-anestezi"><h2>Anaesthesia in prolapse: keep the ventricle full</h2>
<p class="intro">Management is based on the patient's clinical course; most patients are asymptomatic and need no special care. [[K7 s. 766]]</p>
${KL03E_SEKIL('mkp_onyuk','Prolapse increases as the ventricle becomes smaller','As the slider reduces ventricular volume, the leaflet rises further above the annular plane and the regurgitant jet enlarges; the buttons show the factors that shrink the volume and the correct vasopressor. [[K7 s. 766–767]]','Schematic: volume and prolapse depth are relative magnitudes. [[K7 s. 766–767]]')}
<p>Ventricular arrhythmias may occur during surgery, especially after sympathetic stimulation; they generally respond to lidocaine or a β-blocker. [[K7 s. 766]] MR due to prolapse worsens as the ventricle becomes smaller; hypovolaemia and factors that increase ventricular emptying and reduce afterload are therefore avoided. [[K7 s. 766–767]] As vasopressors, pure α-agonists (such as phenylephrine) may be preferred to agents with predominantly β-agonist activity. [[K7 s. 767]] The rationale rests on the same principle: a pure α-agonist increases afterload and does not accelerate ventricular emptying, whereas a β-agonist empties the ventricle more, shrinking it and increasing the prolapse. [[K7 s. 766–767]] This is the opposite of MR, in which we find a fall in afterload beneficial. [[K7 s. 764]] [[K7 s. 767]]</p></section>

<section class="wrap blk ders-sec" id="kl03e-p1"><h2>Part I · Multiple true–false</h2>
<p>Mark each statement as true or false, then read the explanations.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03e-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03e-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03e-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03e-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A patient with rheumatic mitral stenosis and chronic atrial fibrillation, taking an anticoagulant, is to undergo abdominal surgery in which large fluid shifts are expected. [[K7 s. 757–760]] What do you assess before surgery, and with what haemodynamic targets do you conduct the anaesthetic?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I ask about symptoms (dyspnoea, orthopnoea, exercise capacity), history of embolism and signs of right heart failure, find out the valve area and left ventricular function from the latest TTE, and use the PT/INR to document reversal of anticoagulation. [[K7 s. 755–757]]</li>
<li>My targets: avoid tachycardia and sudden increases in output, control the ventricular rate, and avoid giving too little or too much fluid. This is because the gradient rises with rate and output, and excess fluid causes pulmonary oedema. [[K7 s. 758]] [[K7 s. 760–761]]</li>
<li>I set up invasive arterial monitoring and use TOE or a non-invasive cardiac output monitor; I bear in mind that the wedge pressure reflects the gradient, not left ventricular filling. [[K7 s. 760]]</li>
<li>At induction I choose drugs that preserve diastolic time, maintain vascular tone with phenylephrine (vasopressin or noradrenaline if necessary); for tachycardia I deepen anaesthesia with an opioid or give esmolol. [[K7 s. 760–761]]</li>
<li>If sudden SVT causes haemodynamic compromise, I perform cardioversion. [[K7 s. 761]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Draw how increases in heart rate and output shorten diastolic time and raise the transvalvular gradient and left atrial pressure; and how the pressure–volume loop differs from normal in MS and chronic MR. [[K7 s. 757–762]]</div>
<h3>Follow-up questions</h3><ul><li>If the same patient had severe mitral regurgitation, how would your heart rate and afterload targets change?</li><li>Would you choose spinal or epidural anaesthesia, and why?</li><li>Why do you choose a pure α-agonist in mitral valve prolapse?</li><li>Why does the result of valve repair differ between primary and secondary mitral regurgitation?</li><li>What does a prominent cv wave on the central venous pressure trace suggest?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03e-ozet"><h2>Summary</h2><ul class="ozet">
<li>The assessment establishes the lesion, its severity, ventricular function and secondary organ effects; if valve disease is suspected, there is a class I indication for TTE. [[K7 s. 754–755]]</li>
<li>In MS the gradient rises with increasing heart rate or cardiac output and is affected by rhythm. Tachycardia and AF worsen the gradient. Avoid giving too little or too much fluid. [[K7 s. 757–760]]</li>
<li>In MS the wedge pressure reflects the gradient; for hypotension, phenylephrine is preferred to ephedrine. [[K7 s. 760–761]]</li>
<li>In MR, a reduced SVR and a heart rate of 80–100 beats/min reduce the regurgitation; bradycardia and a sudden rise in afterload worsen it. [[K7 s. 762]] [[K7 s. 764]]</li>
<li>A regurgitant fraction below 30% is mild, 30–60% moderate and above 60% severe. [[K7 s. 762]]</li>
<li>In MVP, prolapse increases as the ventricle shrinks; hypovolaemia and a fall in afterload are avoided, and a pure α-agonist may be preferred. [[K7 s. 766–767]]</li>
</ul></section>
<div data-viz="tamam" data-modul="klinik" data-bolum="03e"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/03d">← Intraoperative management in ischaemic heart disease, arrhythmias, pacemakers and heart failure</a><a href="#/dersler/klinik/03f">Next: Aortic and tricuspid valve disease, endocarditis prophylaxis and anticoagulation →</a></nav>
`
};
