VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03f-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Aortic stenosis', kaynak: '[[K7 s. 767–770]]',
  onermeler: [
    {t:'In aortic stenosis, left ventricular end-diastolic volume rises early in the disease.', d:false, n:'It is the end-diastolic pressure that rises early; end-diastolic volume stays normal until a very late stage. [[K7 s. 768]]'},
    {t:'In critical stenosis, the resting transvalvular gradient at normal cardiac output is about 50 mm Hg.', d:true, n:'In critical stenosis the valve area is 0.5–0.7 cm², and the patient cannot raise output with exertion. [[K7 s. 768]]'},
    {t:'In severe aortic stenosis, a heart rate below 50/min is well tolerated.', d:false, n:'Because stroke volume is effectively fixed, cardiac output depends on heart rate; bradycardia below 50/min is poorly tolerated, and 60–90/min is optimal in most patients. [[K7 s. 769]]'},
    {t:'Intraoperative supraventricular tachycardia that compromises haemodynamics is treated at once with synchronised cardioversion.', d:true, n:'The book recommends immediate synchronised cardioversion in this situation. [[K7 s. 770]]'},
    {t:'In mild to moderate stenosis, epidural anaesthesia may be preferred to a single-shot spinal.', d:true, n:'With an epidural, hypotension develops more slowly and can be corrected in time. [[K7 s. 770]]'}
  ]
};
VERI.sorular['kl03f-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Aortic and tricuspid regurgitation', kaynak: '[[K7 s. 771–776]]',
  onermeler: [
    {t:'In aortic regurgitation, bradycardia increases the regurgitant volume.', d:true, n:'A slow heart rate lengthens diastole disproportionately and increases backflow. [[K7 s. 771]]'},
    {t:'In acute aortic regurgitation, the pulmonary capillary wedge pressure may underestimate left ventricular end-diastolic pressure.', d:false, n:'Because the mitral valve closes early, the wedge pressure may overestimate end-diastolic pressure. [[K7 s. 773]]'},
    {t:'In aortic regurgitation, a large dose of phenylephrine can worsen regurgitation.', d:true, n:'A large dose can increase backflow by raising SVR and diastolic arterial pressure; 25–50 mcg is used for hypotension. [[K7 s. 774]]'},
    {t:'In tricuspid regurgitation, cardiac output measured by thermodilution is falsely low.', d:false, n:'According to the book, thermodilution measurements are falsely high in tricuspid regurgitation. [[K7 s. 776]]'},
    {t:'In tricuspid regurgitation, the central venous pressure waveform shows a prominent x descent.', d:false, n:'The x descent is lost and a prominent cv wave is usually seen. [[K7 s. 776]]'}
  ]
};
VERI.sorular['kl03f-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Endocarditis prophylaxis and anticoagulation', kaynak: '[[K7 s. 776–778]]',
  onermeler: [
    {t:'Endocarditis prophylaxis is required before TOE if there is no active infection.', d:false, n:'According to the class III recommendation, prophylaxis is not required for non-dental procedures, including TOE and oesophagogastroduodenoscopy, if there is no active infection. [[K7 s. 777]]'},
    {t:'In a patient with a history of endocarditis, prophylaxis is recommended before a dental procedure involving manipulation of the gingiva.', d:true, n:'Patients with previous endocarditis are among those at highest risk; the recommendation is class IIa. [[K7 s. 776–777]]'},
    {t:'A heart transplant patient with a structurally abnormal valve is in the highest-risk group.', d:true, n:'This is one of the six highest-risk groups in the book. [[K7 s. 777]]'},
    {t:'In a patient with a bileaflet mechanical valve in the aortic position and no additional problems, warfarin can be stopped 48–72 h before surgery.', d:true, n:'The aim is for the INR to fall below 1.5. [[K7 s. 778]]'},
    {t:'In a patient being bridged, heparin is stopped 12 h before surgery.', d:false, n:'According to the book, heparin is stopped 4–6 h before surgery and restarted as soon as surgical bleeding allows. [[K7 s. 778]]'}
  ]
};

const KL03F_NAV = [
  ['as','Aortic stenosis'], ['asyon','Anaesthesia in AS'], ['ar','Aortic regurgitation'], ['aryon','Anaesthesia in AR'],
  ['tr','Tricuspid regurgitation'], ['endo','Endocarditis prophylaxis'], ['antikoag','Anticoagulation'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
function kl03fSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03f_${ad}"></div><p class="viz-cap">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03f'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 3 · Lesson 03f', baslik: 'Aortic and tricuspid valve disease, endocarditis prophylaxis and anticoagulation',
  lede: 'Why aim for a slow, regular rhythm in aortic stenosis and a slightly higher heart rate in aortic regurgitation? When do you stop warfarin in a patient with a mechanical valve, and whom do you bridge with heparin?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL03F_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03f-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03f-as"><h2>Aortic stenosis: cause and pathophysiology</h2>
<p class="intro">Valvular aortic stenosis is the most common cause of left ventricular outflow tract obstruction. [[K7 s. 767]] Because the obstruction almost always develops slowly, the ventricle maintains stroke volume for a time through concentric hypertrophy. [[K7 s. 768]]</p>
${kl03fSekil('asalan', 'Narrow the valve area', 'The slider changes the valve area; valve opening, the left ventricular wall and the response to exertion change across the normal (2.5–3.5 cm²) and critical (0.5–0.7 cm²) ranges. [[K7 s. 768]]', 'Schematic illustration · Only the range limits and the 50 mm Hg value come from the book; no numbers are given for intermediate areas. [[K7 s. 768]]')}
${kl03fSekil('asalan_res', 'Short-axis views of normal, calcified and bicuspid valves', 'Three valve forms on the TOE mid-oesophageal short-axis view. [[K7 s. 767–768]]', '')}
<p>In critical stenosis, the resting transvalvular gradient at normal output is about 50 mm Hg, and the patient cannot raise output with exertion. [[K7 s. 768]] A further rise in the gradient does not increase stroke volume significantly. [[K7 s. 768]] Concentric hypertrophy generates the required gradient and reduces wall stress, but in long-standing stenosis contractility gradually deteriorates. [[K7 s. 768]]</p>
<div class="cols"><div class="card"><h3>Causes</h3><ul>
<li><b>Congenital.</b> An abnormal number of cusps (most often a bicuspid valve) or abnormal cusp structure causes turbulence, damages the valve and eventually leads to stenosis. [[K7 s. 767]]</li>
<li><b>Rheumatic.</b> Rarely isolated; it usually coexists with aortic regurgitation or mitral valve disease. [[K7 s. 767]]</li>
<li><b>Degenerative (most common).</b> In calcific aortic stenosis, wear and tear leads to calcium deposition in normal cusps and prevents full opening of the valve. [[K7 s. 767]] Calcification is usually associated with senile degeneration and is seen on the TOE mid-oesophageal short-axis view of the aortic valve. [[K7 s. 768]]</li>
<li><b>Non-valvular obstruction (less common).</b> Hypertrophic cardiomyopathy, discrete congenital subvalvular stenosis and, rarely, supravalvular stenosis. [[K7 s. 767]]</li></ul></div>
<div class="card"><h3>Diastolic function and atrial contribution</h3><ul>
<li>Reduced compliance due to hypertrophy is a prominent feature; diastolic dysfunction from increased muscle mass, fibrosis or ischaemia is expected. [[K7 s. 768]]</li>
<li>End-diastolic volume stays normal until a very late stage, whereas end-diastolic pressure rises early. [[K7 s. 768]]</li>
<li>Because the diastolic gradient between the left atrium and the ventricle is reduced, filling becomes dependent on normal atrial contraction. [[K7 s. 768]] Loss of atrial systole may precipitate congestive heart failure or hypotension. [[K7 s. 768]]</li></ul></div></div>
<h3>Symptoms</h3>
<ul><li><b>Classic triad.</b> In advanced (late-stage) disease, heart failure, angina and syncope occur. [[K7 s. 768]] Nowadays the diagnosis is made earlier, and exertional dyspnoea, vertigo or angina are the more typical complaints. [[K7 s. 768]]</li>
<li><b>Output.</b> In a symptomatic patient, resting output may be normal but does not rise adequately with exertion. [[K7 s. 768]]</li>
<li><b>Angina.</b> It can occur without coronary artery disease. [[K7 s. 768]] Hypertrophy increases oxygen demand, while intracavitary systolic pressures of up to 300 mm Hg compress the intramyocardial vessels and reduce supply. [[K7 s. 768–769]]</li>
<li><b>Syncope.</b> Exertional syncope or presyncope is thought to result from failure to tolerate vasodilatation in the muscles. [[K7 s. 769]] Arrhythmias causing severe hypoperfusion may also explain syncope and sudden death. [[K7 s. 769]]</li></ul>
<p><b>Treatment.</b> Once symptoms begin, most patients die within a few years unless the valve is replaced. [[K7 s. 769]] Catheter-delivered aortic valves are used in an increasing number of patients; surgical replacement is performed in younger patients who need a mechanical valve. [[K7 s. 769]] Mitral stenosis and regurgitation are covered in the previous lesson: <a href="#/dersler/klinik/03e">Mitral valve disease →</a></p></section>

<section class="wrap blk ders-sec" id="kl03f-asyon"><h2>Anaesthesia in aortic stenosis</h2>
<p class="intro">In aortic stenosis it is critical to maintain normal sinus rhythm, heart rate, vascular resistance and intravascular volume. [[K7 s. 769]]</p>
${kl03fSekil('asolay', 'Choose an intraoperative event', 'With each event, the ECG and arterial pressure waveform on the monitor, the passive and atrial contributions to left ventricular filling, and the myocardial oxygen supply–demand balance change; the response recommended by the book is shown below. [[K7 s. 769–770]] A red response marks immediate action, a yellow response careful observation; for the AF and SVT branch, the response is cardioversion. [[K7 s. 769–770]]', 'Schematic illustration · The heart rate limits come from the book; wave amplitudes and filling proportions are not numerical. [[K7 s. 769]]')}
<p>Because ventricular compliance is reduced, the patient is very sensitive to sudden changes in intravascular volume. [[K7 s. 769]] Despite adequate hydration, most patients behave as if they had a fixed stroke volume; output is therefore heart-rate dependent. [[K7 s. 769]] Loss of a well-timed atrial systole, especially together with tachycardia, leads to rapid deterioration. [[K7 s. 769]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Target</th><th>Book's recommendation</th></tr></thead><tbody>
<tr><td>Heart rate</td><td>60–90/min is optimal in most patients; bradycardia below 50/min is poorly tolerated. [[K7 s. 769]]</td></tr>
<tr><td>Rhythm</td><td>AF with a rapid ventricular response seriously impairs filling and requires immediate cardioversion. [[K7 s. 769]] Intraoperative SVT that compromises haemodynamics is treated at once with synchronised cardioversion. [[K7 s. 770]]</td></tr>
<tr><td>Ectopy</td><td>Frequent ventricular ectopy often reflects ischaemia, is poorly tolerated haemodynamically and should be treated. [[K7 s. 770]]</td></tr>
<tr><td>Blood pressure</td><td>Even mild hypotension is poorly tolerated, because the myocardial oxygen supply–demand balance is already precarious. [[K7 s. 770]] Moderate hypertension is usually tolerated. [[K7 s. 770]]</td></tr>
<tr><td>Tachycardia, severe hypertension</td><td>These can precipitate ischaemia; deepen anaesthesia or give a β-adrenergic blocker at once. [[K7 s. 770]]</td></tr></tbody></table></div>
<div class="cols"><div class="card"><h3>Monitoring</h3><ul>
<li>Baseline ST-segment and T-wave abnormalities make ischaemia monitoring difficult. [[K7 s. 769]]</li>
<li>In severe stenosis, intra-arterial pressure monitoring is desirable, because most of these patients cannot tolerate even brief hypotension. [[K7 s. 769]]</li>
<li>Because these patients are very sensitive to vasodilators, such drugs are used with great care or, if possible, not at all. [[K7 s. 770]]</li>
<li>TOE is useful for monitoring ischaemia, ventricular preload, contractility, valve function and the effects of treatment. [[K7 s. 770]]</li></ul></div>
<div class="card"><h3>Agent and technique</h3><ul>
<li><b>Mild to moderate stenosis</b> (usually asymptomatic): spinal or epidural anaesthesia can be tolerated, but must be given with great care. [[K7 s. 770]] Hypotension develops easily when preload, afterload or both fall; a vasoconstrictor must be immediately available. [[K7 s. 770]]</li>
<li>An epidural may be preferred to a single-shot spinal because it causes hypotension more slowly and allows correction in time. [[K7 s. 770]] In theory, a continuous spinal catheter also allows the block level to be raised gradually. [[K7 s. 770]]</li>
<li><b>Severe stenosis:</b> the choice of agent and technique is less important than effective management of the haemodynamic effects. [[K7 s. 770]] Most general anaesthetics cause vasodilatation and hypotension after induction that require treatment. [[K7 s. 770]]</li>
<li>The concentration of the volatile agent is controlled so as to avoid excessive vasodilatation, myocardial depression and loss of normal atrial systole. [[K7 s. 770]]</li>
<li>To maintain blood pressure, vasoconstrictors such as vasopressin, phenylephrine or noradrenaline are often needed. [[K7 s. 770]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="kl03f-ar"><h2>Aortic regurgitation: chronic and acute</h2>
<p class="intro">Whatever its cause, aortic regurgitation produces volume overload of the left ventricle; blood flowing back into the ventricle in diastole reduces the effective forward stroke volume. [[K7 s. 771]]</p>
${kl03fSekil('arhacim', 'Increase backflow and compare chronic and acute regurgitation', 'The slider changes the regurgitant volume as a percentage of stroke volume; the selection shows that the ventricle dilates in chronic regurgitation and remains normal in size in acute regurgitation. [[K7 s. 771–772]]', 'Schematic illustration · The 40% and 60% thresholds come from the book; ventricular sizes are not to scale. [[K7 s. 772]]')}
<p>Total stroke volume is the sum of the effective stroke volume and the regurgitant volume. [[K7 s. 771]] The regurgitant volume depends on the heart rate (diastolic time) and on the diastolic pressure gradient across the valve (aortic diastolic pressure minus left ventricular end-diastolic pressure). [[K7 s. 771]] A slow heart rate increases backflow by disproportionately lengthening diastole, and a rise in diastolic arterial pressure increases it by enlarging the gradient. [[K7 s. 771]] Systemic diastolic pressure and SVR are usually low; the reduced afterload eases ejection. [[K7 s. 771]]</p>
<div class="cols"><div class="card"><h3>Chronic</h3><ul>
<li><b>Causes.</b> The valve abnormality is usually congenital (bicuspid valve) or due to rheumatic fever; the aortic root may also be involved. [[K7 s. 771]] Diseases of the ascending aorta dilate the annulus: syphilis, annuloaortic ectasia, cystic medial necrosis (with or without Marfan syndrome), ankylosing spondylitis, rheumatoid and psoriatic arthritis and other connective tissue diseases. [[K7 s. 771]]</li>
<li><b>Adaptation.</b> The ventricle progressively dilates and undergoes eccentric hypertrophy; severe aortic regurgitation produces the largest end-diastolic volumes of all heart diseases. [[K7 s. 771]] Each increase in regurgitant volume is matched by an increase in end-diastolic volume, and effective stroke volume is maintained. [[K7 s. 771]] Because compliance initially increases, end-diastolic pressure is normal or slightly raised. [[K7 s. 771]]</li>
<li><b>Decompensation.</b> As ventricular function worsens, the ejection fraction falls; end-diastolic pressure and end-systolic volume progressively rise. [[K7 s. 771–772]] Eventually congestive heart failure develops. [[K7 s. 772]]</li></ul></div>
<div class="card"><h3>Acute</h3><ul>
<li><b>Causes.</b> Most often develops after infective endocarditis, trauma or aortic dissection. [[K7 s. 771]]</li>
<li><b>Mechanism.</b> Sudden regurgitation leaves no time for compensatory dilatation or hypertrophy; the normal-sized ventricle cannot accommodate the large regurgitant volume, and effective stroke volume falls rapidly. [[K7 s. 772]] The abrupt rise in end-diastolic pressure is transmitted to the pulmonary circulation and causes acute pulmonary venous congestion. [[K7 s. 772]]</li>
<li><b>Clinical presentation.</b> Typically presents with sudden-onset pulmonary oedema and hypotension. [[K7 s. 772]]</li></ul></div></div>
<ul><li><b>Symptoms and regurgitant volume.</b> In the chronic form, there are no or very few symptoms while the regurgitant volume is below 40% of stroke volume; symptoms become severe when it exceeds 60%. [[K7 s. 772]]</li>
<li><b>Angina.</b> It can occur without coronary disease. [[K7 s. 772]] Hypertrophy and dilatation increase oxygen demand; the low aortic diastolic pressure reduces myocardial blood flow, and peak myocardial flow occurs in systole rather than diastole. [[K7 s. 772]]</li></ul>
<h3>Treatment</h3>
<ul><li>Most patients with chronic aortic regurgitation remain asymptomatic for 10 years or more; once marked symptoms begin, life expectancy is about 5 years unless the valve is replaced. [[K7 s. 772]]</li>
<li>In advanced chronic regurgitation, diuretics and afterload reduction, especially with ACE inhibitors, are often helpful; a fall in arterial pressure reduces the diastolic gradient for backflow. [[K7 s. 772]]</li>
<li>In chronic regurgitation, the valve should be replaced before irreversible ventricular dysfunction develops. [[K7 s. 772]]</li>
<li>Acute regurgitation usually requires intravenous inotropes and vasodilators; early intervention is indicated, because mortality with medical treatment alone is high. [[K7 s. 772]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03f-aryon"><h2>Anaesthesia in aortic regurgitation</h2>
<p class="intro">In aortic regurgitation, the heart rate is kept near the upper limit of normal, at 80–100/min, because bradycardia and a rise in SVR increase the regurgitant volume. [[K7 s. 773]]</p>
${kl03fSekil('arbasinc', 'Arterial pressure waveform and backflow in the aorta', 'Depending on the selection, the normal waveform, the waveform with a wide pulse pressure in moderate and severe regurgitation, and pulsus bisferiens are drawn; in the aorta below, diastolic flow reversal extends to the descending and abdominal aorta as regurgitation worsens. [[K7 s. 773–774]]', 'Schematic illustration · Waveform shapes are not numerical. [[K7 s. 773]]')}
<p>Tachycardia may contribute to myocardial ischaemia; excessive myocardial depression is also avoided. [[K7 s. 773]] The compensatory increase in preload is maintained, but overly generous fluid replacement easily leads to pulmonary oedema. [[K7 s. 773]]</p>
<div class="cols"><div class="card"><h3>Monitoring</h3><ul>
<li>Invasive haemodynamic monitoring is used in acute regurgitation or severe chronic regurgitation. [[K7 s. 773]]</li>
<li>In acute regurgitation the mitral valve often closes early; the pulmonary capillary wedge pressure may therefore overestimate end-diastolic pressure. [[K7 s. 773]]</li>
<li>On the arterial waveform, the pulse pressure is typically very wide. [[K7 s. 773]] Pulsus bisferiens may be seen in moderate to severe regurgitation and is thought to result from rapid ejection of a large stroke volume. [[K7 s. 773]]</li>
<li>Colour-flow Doppler TOE is very valuable for quantifying the severity of regurgitation and guiding treatment; the jet may be eccentric. [[K7 s. 773–774]]</li>
<li>Severe regurgitation rapidly raises left ventricular pressure in diastole. [[K7 s. 774]] On echocardiography, diastolic flow reversal is seen in the aorta; as regurgitation worsens, this reversed flow is detected further down the aorta. [[K7 s. 774]]</li></ul></div>
<div class="card"><h3>Choice of agent</h3><ul>
<li>If intravascular volume is maintained, most patients tolerate spinal and epidural anaesthesia well. [[K7 s. 774]]</li>
<li>If general anaesthesia is needed, inhalational agents may be ideal because of the vasodilatation they produce. [[K7 s. 774]]</li>
<li>For hypotension caused by excessive anaesthetic vasodilatation, phenylephrine (25–50 mcg) or noradrenaline can be used. [[K7 s. 774]] A large dose of either can raise SVR and diastolic arterial pressure enough to worsen backflow. [[K7 s. 774]]</li></ul></div></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Target</th><th>Aortic stenosis</th><th>Aortic regurgitation</th></tr></thead><tbody>
<tr><td>Heart rate</td><td>60–90/min; avoid bradycardia [[K7 s. 769]]</td><td>80–100/min; avoid bradycardia [[K7 s. 773]]</td></tr>
<tr><td>SVR</td><td>Maintained; very sensitive to vasodilators [[K7 s. 770]]</td><td>Avoid increases; anaesthetic vasodilatation is helpful [[K7 s. 773–774]]</td></tr>
<tr><td>Neuraxial block</td><td>Great care in mild to moderate stenosis; epidural may be preferred [[K7 s. 770]]</td><td>Well tolerated if volume is maintained [[K7 s. 774]]</td></tr></tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03f-tr"><h2>Tricuspid regurgitation</h2>
<p class="intro">Clinically significant tricuspid regurgitation most often arises from a right ventricle dilated by the pulmonary hypertension that accompanies chronic left ventricular failure. [[K7 s. 774]]</p>
${kl03fSekil('trzincir', 'From the left heart to central venous pressure: step by step', 'The steps follow the chain from left ventricular failure to dilatation of the tricuspid annulus, and from there to the venous pressure waveform and the liver. [[K7 s. 774–776]] In the pressure box, the normal waveform sits beside the waveform after the annulus has dilated, in which the x descent is lost and the cv wave becomes prominent. [[K7 s. 776]]', 'Schematic illustration · The pressure waveform is not numerical. [[K7 s. 776]]')}
<p>On echocardiography, most patients have trace or mild tricuspid regurgitation, and the regurgitant volume is almost always insignificant. [[K7 s. 774]] Regurgitation may also develop after infective endocarditis, rheumatic fever, carcinoid syndrome or chest trauma; in Ebstein anomaly, abnormal attachment of the leaflets displaces the valve downwards. [[K7 s. 774]]</p>
<h3>Pathophysiology</h3>
<ul><li>Chronic left ventricular failure continuously raises pulmonary vascular pressures; the sustained increase in afterload progressively dilates the thin-walled right ventricle, and excessive dilatation of the annulus eventually causes regurgitation. [[K7 s. 774–775]]</li>
<li>The increase in end-diastolic volume allows the right ventricle to accommodate the regurgitant volume and maintain effective forward flow. [[K7 s. 775]] Because the right atrium and vena cava are compliant, the mean right atrial and central venous pressures are usually only mildly raised. [[K7 s. 775]]</li>
<li>An acute or marked rise in pulmonary artery pressure increases the regurgitant volume and is reflected in a rise in central venous pressure. [[K7 s. 775]] A sudden and marked increase in right ventricular afterload sharply reduces effective right ventricular output, decreases left ventricular preload and may precipitate systemic hypotension. [[K7 s. 775]]</li>
<li>Chronic venous hypertension causes passive congestion of the liver and progressive hepatic dysfunction. [[K7 s. 775]] If severe right ventricular failure impairs left heart filling, a right-to-left shunt through a patent foramen ovale and marked hypoxaemia may develop. [[K7 s. 775]]</li>
<li>On echocardiography, the normal right ventricle does not extend to the apex of the heart. [[K7 s. 775]] As the right heart dilates, it becomes globular, extends to the apex and flattens the interventricular septum; these changes can impair left heart function. [[K7 s. 775]]</li></ul>
<p><b>Treatment.</b> Tricuspid regurgitation is well tolerated in most patients; treatment is directed at the underlying disorder, which is usually more important. [[K7 s. 775]] When a patient with moderate to severe regurgitation is undergoing replacement of another valve, repair by annuloplasty is reported to be beneficial. [[K7 s. 775]]</p>
<div class="cols"><div class="card"><h3>Goals</h3><ul>
<li>Haemodynamic goals are directed primarily at the underlying disorder. [[K7 s. 775]]</li>
<li>To preserve effective right ventricular stroke volume and left ventricular preload, avoid hypovolaemia and factors that increase right ventricular afterload, such as hypoxia and acidosis. [[K7 s. 775–776]]</li>
<li>During mechanical ventilation, PEEP and a high mean airway pressure may be undesirable because they reduce venous return and increase right ventricular afterload. [[K7 s. 776]]</li></ul></div>
<div class="card"><h3>Monitoring and agent</h3><ul>
<li>Invasive monitoring may be useful. [[K7 s. 776]] A pulmonary artery catheter is rarely used and often cannot be placed; occasionally a large regurgitant flow makes it difficult to pass the catheter through the tricuspid valve. [[K7 s. 776]]</li>
<li>A rising central venous pressure indicates worsening right ventricular dysfunction. [[K7 s. 776]] On the waveform the x descent is lost and there is usually a prominent cv wave. [[K7 s. 776]]</li>
<li>Cardiac output measurements by thermodilution are falsely high because of the regurgitation. [[K7 s. 776]] Colour-flow Doppler TOE assesses severity and coexisting abnormalities. [[K7 s. 776]]</li>
<li>The agent is chosen according to the underlying disorder; most patients tolerate spinal and epidural anaesthesia well. [[K7 s. 776]] Coagulopathy due to hepatic dysfunction must be excluded before any regional technique. [[K7 s. 776]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="kl03f-endo"><h2>Endocarditis prophylaxis</h2>
<p class="intro">The ACC/AHA guidelines have changed markedly in recent years and have reduced the indications for antibiotic prophylaxis; the risk of giving antibiotics is often considered greater than the likelihood of perioperative endocarditis. [[K7 s. 776]]</p>
${kl03fSekil('endokarar', 'Is prophylaxis needed?', 'Choose a scenario; the decision tree highlights the relevant branch and the class of recommendation, and the lower strip shows bacteria attaching at an area of endothelial damage. [[K7 s. 776–778]] The decision tree recommends prophylaxis only when the patient is in the highest-risk group and the dental procedure involves the gingiva or oral mucosa. [[K7 s. 776–777]]', 'The decision tree follows the ACC/AHA recommendations in the book. [[K7 s. 776–777]]')}
<p>Prophylaxis is recommended (class IIa) for the highest-risk patients undergoing dental procedures that involve manipulation of the gingiva or perforation of the oral mucosa. [[K7 s. 776]] According to the class III recommendations, prophylaxis is not required for non-dental procedures, including TOE and oesophagogastroduodenoscopy, if there is no active infection. [[K7 s. 777]]</p>
<div class="card"><h3>Highest-risk groups</h3><ol>
<li>Prosthetic heart valve or prosthetic material in the heart [[K7 s. 777]]</li>
<li>Previous endocarditis [[K7 s. 777]]</li>
<li>Partially repaired or unrepaired congenital heart disease [[K7 s. 777]]</li>
<li>Congenital heart disease with a residual defect after repair [[K7 s. 777]]</li>
<li>Congenital heart disease within the first 6 months after complete repair by catheter or surgery [[K7 s. 777]]</li>
<li>Heart transplant recipients with a structurally abnormal valve [[K7 s. 777]]</li></ol></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Situation (dental procedure; single dose 30–60 min before the procedure)</th><th>Agent</th><th>Adult</th><th>Child</th></tr></thead><tbody>
<tr><td>Able to take oral medication</td><td>Amoxicillin</td><td>2 g</td><td>50 mg/kg [[K7 s. 777]]</td></tr>
<tr><td rowspan="2">Unable to take oral medication</td><td>Ampicillin</td><td>2 g IM or IV</td><td>50 mg/kg IM or IV [[K7 s. 777]]</td></tr>
<tr><td>Cefazolin or ceftriaxone</td><td>1 g IM or IV</td><td>50 mg/kg IM or IV [[K7 s. 777]]</td></tr>
<tr><td rowspan="3">Allergic to penicillin or ampicillin, able to take oral medication</td><td>Cefalexin</td><td>2 g</td><td>50 mg/kg [[K7 s. 777]]</td></tr>
<tr><td>Clindamycin</td><td>600 mg</td><td>20 mg/kg [[K7 s. 777]]</td></tr>
<tr><td>Azithromycin or clarithromycin</td><td>500 mg</td><td>15 mg/kg [[K7 s. 777]]</td></tr>
<tr><td rowspan="2">Allergic to penicillin or ampicillin, unable to take oral medication</td><td>Cefazolin or ceftriaxone</td><td>1 g IM or IV</td><td>50 mg/kg IM or IV [[K7 s. 777]]</td></tr>
<tr><td>Clindamycin</td><td>600 mg IM or IV</td><td>20 mg/kg IM or IV [[K7 s. 777]]</td></tr></tbody></table></div>
<p>The table is Table 21–12, which the book takes from the 2008 ACC/AHA update. [[K7 s. 777]] In place of cefalexin, another first- or second-generation oral cephalosporin can be used at an equivalent adult or paediatric dose. [[K7 s. 777]] Cephalosporins should not be used in patients with a history of anaphylaxis, angioedema or urticaria to penicillin or ampicillin. [[K7 s. 777]]</p>
<p>Endocarditis is thought to develop at sites of endothelial damage where bacteria can settle and multiply during bacteraemia; areas of increased blood flow velocity injure the endothelium and provide a site for bacterial attachment. [[K7 s. 778]] Guidelines change constantly and are not considered the "standard of care"; even so, a deviation from the guideline often needs to be justified on the grounds that it falls outside "evidence-based" practice. [[K7 s. 778]] When faced with such a high-risk patient, it is advisable to review the ACC/AHA guideline. [[K7 s. 778]]</p>
<div class="note plain"><b>Atlas note.</b> The book's table lists clindamycin as an option in penicillin allergy. In the 2021 AHA scientific statement, clindamycin is no longer recommended for dental procedure prophylaxis.</div></section>

<section class="wrap blk ders-sec" id="kl03f-antikoag"><h2>Anticoagulation with prosthetic valves</h2>
<p class="intro">Patients with mechanical prosthetic valves require anticoagulation, which is nowadays given with warfarin. [[K7 s. 778]]</p>
${kl03fSekil('kopru', 'Preoperative warfarin plan', 'Choose the thrombotic risk; the timeline shows stopping warfarin, the INR threshold, the heparin bridge and restarting. [[K7 s. 778]] In the low-risk branch there is no bridge; in the high-risk branch heparin starts once the INR falls below 2.0 and stops 4–6 h before surgery. [[K7 s. 778]]', 'Hours and INR values are from the book; the time axis is not to scale. [[K7 s. 778]]')}
${kl03fSekil('kopru_res', 'Bileaflet mechanical aortic valve prosthesis', 'Structure of the open mechanical prosthesis and its position in the aortic root. [[K7 s. 778]]', '')}
<p>To prevent thrombus formation, aspirin is also indicated in patients with either mechanical or bioprosthetic valves. [[K7 s. 778]] Warfarin is sometimes also used initially with mitral bioprosthetic valves. [[K7 s. 778]] Non-cardiac surgery often requires a temporary interruption of anticoagulation. [[K7 s. 778]]</p>
<ol><li><b>Low thrombotic risk.</b> In a patient with a bileaflet mechanical valve in the aortic position and no additional problems (e.g. no AF or hypercoagulability), warfarin is stopped 48–72 h before surgery and the INR is allowed to fall below 1.5. [[K7 s. 778]]</li>
<li><b>High thrombotic risk.</b> Warfarin is stopped; once the INR falls below 2.0, unfractionated or low-molecular-weight heparin is started. [[K7 s. 778]]</li>
<li><b>Heparin.</b> It is stopped 4–6 h before surgery, restarted as soon as surgical bleeding allows and continued until the patient is switched back to warfarin. [[K7 s. 778]]</li>
<li><b>Emergency surgery.</b> If necessary, fresh frozen plasma or prothrombin complex concentrate can be given to reverse the effect of warfarin. [[K7 s. 778]]</li></ol>
<p>Before changing a perioperative anticoagulant or antiplatelet regimen, the anaesthetist should always consult the surgeon and the physician who manages the anticoagulant. [[K7 s. 778]]</p>
<div class="note plain"><b>Atlas note.</b> The 4–6 h stopping time in the book applies to intravenous unfractionated heparin. In current recommendations, the last therapeutic dose of low-molecular-weight heparin is given about 24 h before surgery.</div></section>

<section class="wrap blk ders-sec" id="kl03f-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03f-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03f-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>An elderly patient with severe calcific aortic stenosis is undergoing non-cardiac surgery under general anaesthesia. [[K7 s. 767–770]] After induction, blood pressure falls and AF with a rapid ventricular response appears on the monitor. [[K7 s. 769–770]] How do you interpret these findings, and in what order would you act?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Loss of the atrial contribution plus tachycardia seriously impairs filling of the non-compliant ventricle; this picture requires immediate cardioversion. [[K7 s. 768–769]]</li>
<li>I correct the hypotension at once with a vasoconstrictor such as vasopressin, phenylephrine or noradrenaline, because this patient tolerates even mild hypotension poorly. [[K7 s. 770]]</li>
<li>I keep the volatile agent concentration at a level that does not cause vasodilatation or myocardial depression, and I avoid vasodilators. [[K7 s. 770]]</li>
<li>My targets are sinus rhythm, a heart rate of 60–90/min, and preserved vascular resistance and volume; I also do not allow bradycardia below 50/min. [[K7 s. 769]]</li>
<li>I monitor pressure continuously with an intra-arterial catheter and use TOE to assess ischaemia, preload, contractility and the response to treatment. [[K7 s. 769–770]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw the chain from ventricular hypertrophy to a rise in end-diastolic pressure and dependence on atrial systole in aortic stenosis, and, in aortic regurgitation, how heart rate and the diastolic gradient determine the regurgitant volume. [[K7 s. 768]][[K7 s. 771]]</div>
<h3>Follow-up questions</h3><ul><li>If this patient wanted a neuraxial block for an orthopaedic procedure, which technique would you choose, and with what precautions?</li><li>Why is the target heart rate higher in aortic regurgitation, and why do you limit the dose of phenylephrine?</li><li>How do the central venous pressure waveform and the thermodilution measurement change in tricuspid regurgitation?</li><li>How would you manage warfarin before surgery in a patient with a mechanical mitral valve and AF?</li><li>Which patients should receive endocarditis prophylaxis before a dental procedure, and would you give it before TOE?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03f-ozet"><h2>Summary</h2><ul class="ozet">
<li>In critical aortic stenosis, the valve area is 0.5–0.7 cm²; end-diastolic pressure rises early and filling depends on atrial contraction. [[K7 s. 768]]</li>
<li>In aortic stenosis, sinus rhythm, a heart rate of 60–90/min, vascular resistance and volume are maintained; hypotension is corrected at once with a vasoconstrictor. [[K7 s. 769–770]]</li>
<li>In aortic regurgitation, a heart rate of 80–100/min and a low SVR reduce backflow; in the acute form the wedge pressure may be misleadingly high. [[K7 s. 773]]</li>
<li>In tricuspid regurgitation, treatment is directed at the underlying disorder; hypoxia, acidosis and high airway pressure increase right ventricular afterload. [[K7 s. 775–776]]</li>
<li>Endocarditis prophylaxis is recommended only for the highest-risk patient undergoing a dental procedure involving the gingiva or mucosa. [[K7 s. 776–777]]</li>
<li>With a low-risk mechanical aortic valve, warfarin is stopped 48–72 h before surgery; at high risk, a heparin bridge is started once the INR falls below 2.0. [[K7 s. 778]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03f"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/03e">← Valve disease: mitral stenosis, mitral regurgitation and mitral valve prolapse</a><a href="#/dersler/klinik/03g">Next: Congenital heart disease →</a></nav></section>`
};
