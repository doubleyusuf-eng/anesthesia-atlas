VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37e_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => s.length === 1
      ? `<tr><th colspan="${basliklar.length}">${s[0]}</th></tr>`
      : `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['pda', 'PDA ligation'],
    ['koark', 'Aortic coarctation'],
    ['sant', 'Blalock–Taussig shunt'],
    ['bant', 'Pulmonary artery band'],
    ['lab', 'Cardiac catheterisation laboratory'],
    ['asd', 'Closing an ASD'],
    ['vsd', 'Closing a VSD'],
    ['dal', 'Branch pulmonary artery stenosis'],
    ['kapak', 'Balloon dilatation and prosthetic valves'],
    ['acil', 'Coils and emergency septostomy'],
    ['destek', 'Biopsy, ECMO, hybrid'],
    ['ekkh', 'Adult CHD'],
    ['lezyon', 'TOF, Fontan, TGA'],
    ['ep', 'Electrophysiology'],
    ['cihaz', 'Pacemaker, AICD, CRT'],
    ['ie', 'Endocarditis prophylaxis'],
    ['mrg', 'MRI and outside the operating theatre'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/37e'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 37 · Lesson 37e · Miller supplement',
    baslik: 'Closed heart operations (PDA, coarctation, BT shunt), catheterisation, adult congenital heart disease (ACHD), paediatric EP and MRI',
    lede: `Closed heart operations are performed without cardiopulmonary bypass (CPB). ${K8(939)} Which flow can the clamp or catheter reduce? ${K8('939–941')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37e-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37e-pda">
  <h2>Closed heart surgery and PDA ligation</h2>
  <p class="intro">Ligation of a patent ductus arteriosus (PDA) and coarctation repair are corrective; pulmonary artery banding and creation of a Blalock–Taussig (BT) shunt are non-corrective closed heart procedures. ${K8(939)} As early repair in infancy has become widespread, palliative procedures have declined. ${K8(939)}</p>
  ${sekil('pda', 'Diastolic steal from the aorta through the ductus', `Schematic; pressure and flow are relative. RA, LA, RV, LV: right/left atrium and ventricle. ${K8(939)}`)}
  <p>Without the safety of cardiopulmonary bypass, venous access and intra-arterial monitoring are important. ${K8(939)} Pulse oximetry and cerebral and somatic near-infrared spectroscopy (NIRS) are very valuable. ${K8(939)}</p>
  <p>A large PDA with low pulmonary vascular resistance (PVR) usually increases pulmonary blood flow (PBF) excessively and can lead to congestive heart failure (CHF). ${K8(939)} In neonates and premature infants, diastolic run-off into the pulmonary artery can also impair coronary perfusion. ${K8(939)}</p>
  <div class="cols">
    <div class="card"><h3>Asymptomatic young child</h3><p>A wide variety of techniques ending in extubation in the operating theatre are suitable. ${K8(939)}</p></div>
    <div class="card"><h3>Premature infant on inotropic support and dependent on a ventilator</h3><p>Anaesthesia and fluids are carefully controlled. ${K8(939)} Indometacin and fluid restriction are usually tried first. ${K8(939)}</p></div>
  </div>
  <p><b>Should the baby or the team be transported?</b> Accidental extubation, hypothermia and loss of venous access during transfer are dangerous; many centres perform the ligation in the neonatal intensive care unit. ${K8(939)} In a hospital without a cardiac surgery team, either the baby goes to the centre or the team comes to the baby. ${K8(939)}</p>
  <p>In Gould’s series, a paediatric cardiac anaesthetist, an anaesthesia nurse, a cardiac surgeon, an assistant and a theatre nurse went to the neonatal intensive care unit. ${K8(939)} In this series no anaesthesia-related complication was seen at either centre, and the frequency of perioperative complications was similar. ${K8(939)} Care is continued by the team that knows the baby, and the family is less disturbed. ${K8(939)}</p>
  ${sekil('pdayer', 'Left thoracotomy for ductal ligation: where might the clip be misplaced?', `Surgical anatomy and complications. ${K8(939)}`)}
  <p>The standard route is a left thoracotomy. ${K8(939)} Thoracoscopic techniques are becoming increasingly common: the incision is small, pain is less and same-day discharge is possible. ${K8(939)}</p>
  <ul>
    <li><b>Complications:</b> inadvertent ligation of the left pulmonary artery or the descending aorta, recurrent laryngeal nerve injury, massive bleeding from injury to the duct. ${K8(939)}</li>
    <li><b>Simple safety measure:</b> an oximeter on the lower limb can warn if the aorta is ligated by mistake. ${K8(939)}</li>
    <li><b>After ligation in a premature infant:</b> pulmonary compliance may worsen and the ventilation requirement may increase. ${K8(939)} Signs of an acute increase in afterload may appear, especially if there was previous left ventricular dysfunction. ${K8(939)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book describes surgical ligation after drug treatment in the premature infant ${K8(939)}. Today, in suitable premature infants, the duct is also closed by the transcatheter route with devices developed for small babies.</div>
</section>

<section class="wrap blk ders-sec" id="kl37e-koark">
  <h2>Aortic coarctation: two different pressures during cross-clamping</h2>
  <p class="intro">Coarctation is narrowing of the descending aorta near the duct. ${K8(939)} The picture ranges from severe stenosis impairing distal perfusion to only mild upper limb hypertension; mitral and aortic valve anomalies may coexist. ${K8(939)}</p>
  ${sekil('koark', 'From cross-clamping to rebound hypertension', `The curves are schematic; the 20–25% band and 10–20 mL/kg are from the source. ${K8(939)}`)}
  <p><b>Neonate with severe coarctation.</b> Systemic perfusion depends on right-to-left flow through the duct. Left ventricular dysfunction is very common and prostaglandin E<sub>1</sub> is needed. ${K8(939)} Duct dependence: <a href="#/dersler/klinik/37a">37a</a>.</p>
  <p><b>Surgery.</b> The aorta is clamped at left thoracotomy; the stenosis is relieved by end-to-end anastomosis, patch aortoplasty or subclavian flap aortoplasty. ${K8(939)}</p>
  <p><b>Monitoring.</b> The <b>right upper limb</b> is recommended for the arterial catheter and peripheral venous access. ${K8(939)} In left ventricular dysfunction, a central venous catheter may be needed to monitor pressure and administer inotropes. ${K8(939)}</p>
  ${sekil('onarim', 'Three repair techniques', `Performed through a left thoracotomy with an aortic cross-clamp. ${K8(939)}`)}
  <ol>
    <li><b>While the clamp is on:</b> a 20–25% rise in proximal pressure above baseline is generally allowed. ${K8(939)} A vasodilator can impair distal perfusion and increase spinal cord ischaemia. ${K8(939)}</li>
    <li><b>Just before the clamp is released:</b> 10–20 mL/kg of crystalloid is given. ${K8(939)}</li>
    <li><b>When the clamp is released:</b> the anaesthetic is reduced and additional volume is given until the pressure rises. ${K8(939)}</li>
    <li><b>After the repair:</b> baroreceptor activity increases; rebound hypertension is common and usually requires drug treatment. ${K8(939)}</li>
  </ol>
  ${tablo(['Drug', 'Role and dose'], [
    ['Esmolol (β) or labetalol (α/β)', `The option that reduces aortic wall tension most effectively ${K8(939)}`],
    ['Esmolol in Miller, &lt; 6 years', `250–500 µg/kg initially, then 250–750 µg/kg/min according to blood pressure ${K8(939)}`],
    ['Sodium nitroprusside or nicardipine', `Blood pressure remains above target in 25–50% of patients despite esmolol. These are the usual second-line agents ${K8(939)}`],
    ['Propranolol', `Useful in older patients; can cause severe bradycardia in infants and small children ${K8(939)}`],
    ['Captopril or another antihypertensive', `If hypertension persists during recovery ${K8(940)}`]
  ])}
  <p>Nitroprusside given without β-blockade increases the rate of rise of ventricular pressure (dP/dt) and the calculated wall tension. Even so, it may need to be added to treatment in resistant hypertension. ${K8('939–940')}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-sant">
  <h2>Blalock–Taussig shunt: first too little flow, then too much</h2>
  <p class="intro">The operation carries risks of both insufficient and excessive pulmonary flow. ${K8(940)} Pulmonary flow decreases during clamping; when a large shunt is opened, the lung may become overperfused. ${K8(940)}</p>
  ${sekil('bt', 'Clamp, open shunt and kinked shunt', `Schematic. The plethysmogram and saturation are shown separately. Flows and saturation are relative. RA, LA, RV, LV: right/left atrium and ventricle. ${K8(940)}`)}
  <p>Central shunts are usually made through a median sternotomy, the BT shunt through a thoracotomy or sternotomy. ${K8(940)} The pulmonary–systemic balance is adjusted with PaCO<sub>2</sub>, PaO<sub>2</sub> and ventilation. ${K8(940)}</p>
  <ul>
    <li><b>Distal anastomosis.</b> If PBF is already critically low, placing a partial clamp on the pulmonary artery lowers flow and saturation further. ${K8(940)} The oximeter is watched closely; PBF is preserved if the clamp does not distort the artery. ${K8(940)}</li>
    <li><b>Severe desaturation and bradycardia during clamping:</b> the procedure is done on bypass. ${K8(940)}</li>
    <li><b>Severe desaturation during chest closure:</b> usually pulmonary artery distortion or kinking of the shunt. ${K8(940)} Bleeding is the other intraoperative complication. ${K8(940)}</li>
    <li><b>Early postoperative pulmonary oedema:</b> the acute volume load of a large shunt. ${K8(940)}</li>
  </ul>
  <p><b>In oedema due to excessive pulmonary flow, temporarily raising PVR may be useful.</b> ${K8(940)} The authors describe reducing oxygen to room-air level, allowing PaCO<sub>2</sub> to rise and adding PEEP. ${K8(940)} Diuretics and digoxin can relieve the signs of CHF. ${K8(940)} Early extubation is not recommended under these conditions. ${K8(940)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-bant">
  <h2>Pulmonary artery band: the surgeon tightens, the anaesthetist measures</h2>
  <p class="intro">In an infant whose defect cannot be fully corrected, a restrictive band is placed on the main pulmonary artery. ${K8(940)} These infants have usually developed CHF from excessive PBF and low systemic perfusion. ${K8(940)}</p>
  ${sekil('bant', 'Tighten the band: when is the target reached?', `Schematic model; only 25–50%, Qp/Qs ≈ 1, 21% O₂ and 40 mm Hg are from the source. PA: pulmonary artery. RA, LA, RV, LV: right/left atrium and ventricle. ${K8(940)}`)}
  <p>There is no definitive method for determining how tight the band should be; the teams decide together. ${K8(940)} To mimic the postoperative state, the authors ventilate the patient with <b>21% O<sub>2</sub></b> and keep <b>PCO<sub>2</sub> at 40 mm Hg</b>. ${K8(940)}</p>
  <p>Depending on the malformation, either a haemodynamic target (distal pulmonary pressure 25–50% of systemic pressure) or a physiological target (Qp/Qs ≈ 1) is chosen. ${K8(940)} If hypoxaemia is unacceptable, the band is loosened. ${K8(940)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-lab">
  <h2>Cardiac catheterisation laboratory: data, intervention, assessment</h2>
  <p class="intro">Catheter treatment replaces some operations, lowers the risk of others and shortens hospital stay. ${K8('940–941')} Preparation is the same as for the operating theatre; cardiovascular reserve is sometimes even more limited. ${K8(941)}</p>
  ${sekil('hava', 'How can air enter through the sheath during spontaneous breathing?', `Schematic; pressures are relative. ${K8(941)}`)}
  <ol>
    <li><b>Data collection.</b> The need for and extent of the intervention are determined by haemodynamic measurements. ${K8(941)} Where possible, measurements are made in room air and at physiological PaCO<sub>2</sub>; a high F<sub>i</sub>O<sub>2</sub> or a changing PaCO<sub>2</sub> can mask the data. ${K8(941)} Because life-threatening hypoxia may develop in room air, the oxygen plan is discussed beforehand with the interventional cardiologist. ${K8(941)}</li>
    <li><b>Intervention.</b> An acute pressure load can be placed on the heart as the balloon is inflated. ${K8(941)} A large catheter passing through the mitral or tricuspid valve can cause acute regurgitation, or transient stenosis if the valve is small. ${K8(941)} A catheter entering a shunt can markedly reduce PBF and cause marked hypoxaemia. ${K8(941)} Significant blood loss and changes in ventricular function are common. ${K8(941)}</li>
    <li><b>Assessment.</b> Blood pressure, mixed venous saturation, ventricular end-diastolic pressure and, if available, cardiac output are checked. ${K8(941)} Persistent severe impairment may require intensive care and respiratory or circulatory support. ${K8(941)}</li>
  </ol>
  <p>Spontaneous breathing is ideal for data collection, but is not always possible. ${K8(941)} A secure airway and positive-pressure ventilation let the anaesthetist focus on haemodynamics and reduce the risk of air embolism; the cardiologist can measure pressure during expiration. ${K8(941)} A muscle relaxant reduces movement and makes device placement easier. ${K8(941)}</p>
  <p>A high-risk patient with supra-systemic right ventricular pressure is managed with general anaesthesia and controlled ventilation. ${K8(941)} An example is the assessment of pulmonary hypertension before heart–lung transplantation. ${K8(941)}</p>
  ${tablo(['Intervention', 'Where is it used?'], [
    ['Device closure', `Atrial septal defect (ASD), ventricular septal defect (VSD), PDA, patent foramen ovale ${K8(940)}`],
    ['Coil embolisation', `Decompressing veins, aortopulmonary collaterals and surgical shunts ${K8(940)}. Coronary fistulae and some arteriovenous malformations ${K8(943)}`],
    ['Balloon valvuloplasty', `Aortic stenosis, pulmonary stenosis ${K8(940)}`],
    ['Balloon angioplasty', `Pulmonary artery branch stenosis, aortic coarctation ${K8(940)}`],
    ['Hypoplastic left heart syndrome (HLHS), after Norwood', `Pulmonary artery stenosis and arch obstruction: angioplasty. ${K8(940)} Shunt thrombosis: dilatation/thrombectomy. ${K8(940)} Restrictive ASD: balloon septostomy. ${K8(940)} Collateral: coil ${K8(940)}`],
    ['After Glenn/Fontan', `Decompressing vein and collateral: coil. ${K8(940)} Baffle leak: device/coil. ${K8(940)} Systemic vein stenosis/thrombosis: angioplasty/thrombectomy. ${K8(940)} Right ventricular failure: opening a fenestration. ${K8(940)} Exercise intolerance: closing a fenestration. ${K8(940)} Obstructed Fontan shunt: pulmonary artery angioplasty, balloon septostomy ${K8(940)}`],
    ['Transposition of the great arteries (TGA)', `Balloon atrial septostomy ${K8(940)}`],
    ['Tetralogy of Fallot (TOF)', `Shunt thrombosis: thrombectomy. ${K8(940)} Pulmonary artery stenosis: angioplasty. ${K8(940)} Collateral: coil ${K8(940)}`],
    ['Miscellaneous', `Severe pulmonary hypertension and left heart decompression on ECMO: atrial septostomy. ${K8(940)} Pulmonary vessel stenosis: balloon/stent. ${K8(940)} Systemic vein stenosis/thrombosis: angioplasty/thrombectomy ${K8(940)}`]
  ])}
  <p>Patients with recurrent coarctation and high-risk surgical candidates with a muscular or apical VSD benefit particularly. ${K8('940–941')} In TOF with hypoplastic pulmonary arteries, balloon angioplasty and stenting improve the anatomy before surgery and lower pulmonary artery pressure and right ventricular end-diastolic pressure. ${K8(941)}</p>
  <p><b>Complications</b> are especially common under 6 months of age: arterial thrombosis, arrhythmia (especially heart block), haemodynamic instability, device or coil embolisation, bleeding, vessel or cardiac perforation, lung reperfusion injury. ${K8(941)} Correction of electrolytes and acid–base status and appropriate heparinisation reduce morbidity. ${K8(941)} In an infant who has arrested, early ECMO and early, adequate transfusion improve the outcome. ${K8(941)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-asd">
  <h2>Closing an ASD with a device</h2>
  <p class="intro">Device closure is the preferred approach in secundum ASD. ${K8(941)} Small and medium defects can be closed if patient size, septal length and device diameter are suitable. ${K8(941)} The phrase “&lt;8–20 mm” in the book does not define a clear diameter limit. ${K8(941)}</p>
  ${sekil('asd', 'Open the double umbrella step by step', `Each disc is covered with Dacron and has six spring arms. ${K8(941)}`)}
  <p>The folded device is delivered through the femoral vein inside a sheath. ${K8(941)} Placement is monitored with biplane fluoroscopy and transoesophageal echocardiography (TOE) or intracardiac echo. ${K8(941)} Two questions are answered before release: are the left arms really in the left atrium, and is the mitral valve free? ${K8(941)}</p>
  ${tablo(['2012 review', 'Rate', 'Content'], [
    ['Major complication', '1–2.5%', `Device embolisation or erosion, stroke, endocarditis, tamponade, device thrombus ${K8(941)}`],
    ['Minor complication', '3.5–6%', `Inflammatory response due to nickel allergy, arrhythmia, access-site problems ${K8(941)}`]
  ])}
  <p>A device that is large for body size, especially if the anterosuperior rim is deficient, can cause erosion and heart block. ${K8(941)} Device thrombus is rare and can be treated with drugs. ${K8(941)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-vsd">
  <h2>Closing a VSD with a catheter: how does the sheath affect the mitral valve?</h2>
  <p class="intro">The preferred treatment for a VSD is surgery. ${K8(942)} The catheter technique described in the book is generally for midmuscular and apical defects that are difficult to reach surgically or would need a left ventriculotomy. ${K8(942)} Left ventriculotomy is the least desirable option because it often causes ventricular dysfunction. ${K8(942)}</p>
  ${sekil('vsd', 'Route of the catheter and the mitral valve', `Schematic. RA, LA, RV, LV: right/left atrium and ventricle. ${K8(942)}`)}
  <ol>
    <li>A blade atrial septostomy is performed; a retrograde catheter is advanced from the femoral artery into the left atrium. ${K8(942)}</li>
    <li>This catheter is pulled back across the septum into the right atrium and guides the catheter coming from the internal jugular route through the ASD into the left atrium and through the mitral valve into the left ventricle. ${K8(942)}</li>
    <li>The large sheath carrying the double-umbrella device approaches the VSD from the left ventricular side. ${K8(942)}</li>
  </ol>
  <p>If the sheath holds the mitral valve open, <b>acute regurgitation</b> results; if the VSD is large or the annulus is small, <b>acute severe stenosis</b> results. ${K8(942)} In stenosis, systemic output falls and severe hypotension is unavoidable. ${K8(942)} A vasoconstrictor may need to be used cautiously to maintain coronary perfusion. Fluids and inotropic support may be needed after device placement. ${K8(942)} Haemodynamic instability, heart block and blood loss are other important complications. ${K8(942)}</p>
  <p><b>Perimembranous VSD.</b> The book lists the device in membranous defects as investigational. ${K8(942)} It shows the special double-umbrella technique above as limited to a few paediatric centres in the USA. ${K8(942)} In a 2015 meta-analysis, rates of successful closure and major complications (death, reoperation, permanent pacemaker implantation) were similar to those with surgery. ${K8(942)} In the percutaneous group the patients were older (median 12 versus 5 years); transfusion requirements were lower and hospital stays shorter. ${K8(942)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-dal">
  <h2>Balloon angioplasty in branch pulmonary artery stenosis</h2>
  <p class="intro">Peripheral pulmonary stenosis is not suitable for surgery; it is opened with a balloon and stent. ${K8(942)} In TOF, pulmonary atresia, single ventricle and post-surgical stenosis, it can provide acceptable pulmonary artery anatomy and reduce the need for surgery. ${K8(942)} In the book’s example of pulmonary atresia with VSD, bilateral branch stenosis at the end of the conduit regressed after stenting. ${K8(942)}</p>
  ${sekil('balon', 'What does the right heart face when the balloon is inflated?', `Schematic; flow and pressure are relative. RA, LA, RV, LV: right/left atrium and ventricle. ${K8(942)}`)}
  <p>The middle of the balloon is placed at the stenosis and inflated until the “waist” disappears. ${K8(942)} Inflation reduces PBF and cardiac output and increases right ventricular afterload. ${K8(942)} The intima and media are torn and the vessel heals with a wider diameter. ${K8(942)} To reduce the effect on flow and output, the narrowest lesion is ideally opened first. ${K8(942)}</p>
  <div class="cols">
    <div class="card"><h3>If there is an ASD or VSD</h3><p>During inflation there is a right-to-left shunt and desaturation. ${K8(942)}</p></div>
    <div class="card"><h3>If there is no shunt</h3><p>Right ventricular afterload suddenly increases; systemic hypotension and right ventricular failure may develop. ${K8(942)}</p></div>
  </div>
  <p>A large sheath can cause tricuspid regurgitation; patients with severe right ventricular hypertension tolerate this poorly. ${K8(942)} A balloon passing through an aortopulmonary shunt also markedly reduces PBF. ${K8(942)}</p>
  <p><b>Outcome.</b> Success is about 60%. ${K8(942)} Early publications reported hypotension in 40%, aneurysmal dilatation in 8%, unilateral reperfusion oedema in 4%, pulmonary artery rupture in 3% and death in 1.5%; transient right ventricular dysfunction was also seen. ${K8(942)} As technique and patient selection improved, serious complications decreased markedly. ${K8(942)}</p>
  <p>The <b>anaesthetist</b> anticipates the change in flow, manages transient hypotension and the airway, and minimises the risk of unilateral oedema from impaired PBF. ${K8(943)}</p>
  <div class="note"><b>Williams syndrome.</b> Multiple severe branch stenoses, coronary stenosis and biventricular hypertrophy may accompany supravalvular aortic and pulmonary stenosis; right ventricular pressure can reach or exceed systemic level, and right ventricular function may be impaired. ${K8(943)} Supravalvular aortic stenosis, biventricular outflow obstruction and coronary stenosis increase perioperative risk. ${K8(943)} The typical plan is general anaesthesia, positive-pressure ventilation and cardiac intensive care. ${K8(943)} Systemic vascular resistance, myocardial oxygenation and contractility are preserved; tachycardia and subendocardial ischaemia are avoided. ${K8(943)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37e-kapak">
  <h2>Balloon valvotomy and transcatheter valves</h2>
  <p class="intro">According to Miller, balloon valvuloplasty is indicated in pulmonary or aortic stenosis with a gradient <b>above 50 mm Hg</b>. ${K8(943)} The book reports that in well-compensated infants and children the procedure can often be performed without anaesthetic support. ${K8(943)}</p>
  ${sekil('kapak', 'Pressure gradient and risks of balloon dilatation', `The pressure curves are schematic; the 50 mm Hg threshold is from the source. ${K8(943)}`)}
  <p><b>Those who need anaesthesia:</b> neonates with critical aortic or pulmonary stenosis and unstable patients with ventricular dysfunction. ${K8(943)}</p>
  ${tablo(['', 'General course and the pulmonary valve', 'Aortic valve in the neonate'], [
    ['Effect', `Effective in most patients except those with a dysplastic valve (e.g. in Noonan syndrome); the book gives the re-intervention rate as 8% without specifying the valve ${K8(943)}`, `Balloon valvuloplasty is usually the first-line treatment because surgical outcomes are poor; all treatments are palliative and recurrence is common ${K8(943)}`],
    ['Residual lesions', `Pulmonary valve regurgitation is expected; the book reports no problem in the medium term ${K8(943)}`, `Residual stenosis or regurgitation is common ${K8(943)}`],
    ['Danger', `Monitored in intensive care; transfusion may be needed if unstable ${K8(943)}`, `Acute aortic regurgitation and coronary ischaemia from damage to the valve or subaortic septum; hypotension and bradycardia ${K8(943)}`],
    ['Preparation', '—', `Stabilisation first with inotropes and prostaglandin; surgical and perfusion teams and ECMO on standby ${K8(943)}`]
  ])}
  <p>For prophylaxis after balloon valvuloplasty, see the endocarditis section below. ${K8(943)}</p>
  <p><b>Recurrent coarctation.</b> Balloon dilatation is generally preferred for postoperative stenosis and in older children. ${K8(943)} The patient is generally hypertensive; deep sedation or general anaesthesia is chosen. ${K8(943)} After Norwood, coarctation may develop at the distal arch anastomosis. ${K8(943)} A catheter passed antegrade from the right heart into the neoaorta can impair circulation through tricuspid and neoaortic regurgitation; close monitoring and rapid intervention are needed. ${K8(943)}</p>
  <h3>Transcatheter valve replacement</h3>
  <ul>
    <li><b>Pulmonary valve:</b> a bovine jugular vein valve sewn into a balloon-expandable Cheatham platinum stent; the largest size is 22 mm. ${K8(943)} The book makes its use in an aneurysmal right ventricular outflow tract dependent on future technical developments. ${K8(943)}</li>
    <li><b>Candidate described in the book for this valve:</b> ≥ 5 years, ≥ 30 kg, suitable structure of 16–22 mm diameter. ${K8(943)} There is usually a mean right ventricular outflow tract gradient &gt; 35 mm Hg and moderate–severe pulmonary regurgitation, often with right ventricular dilatation or dysfunction. ${K8(943)}</li>
    <li><b>Outcome:</b> in a single-centre study of patients under 17 years of age, it performed better than a surgically implanted valve. ${K8(943)} When right ventricular outflow obstruction and pulmonary valve regurgitation coexist, it can even reduce severe tricuspid regurgitation. ${K8(943)} In a separate prospective study the pulmonary arteries grew. ${K8(943)} Its importance for patient selection and long-term results is uncertain. ${K8(943)}</li>
    <li><b>Aortic valve (TAVR):</b> in the book it is described in adults who are at high risk because of complex aortic stenosis and not suitable for surgery; its use in children is limited. ${K8(943)} Some authors have used the transcatheter pulmonary valve in a high-pressure circuit with good short-term results. ${K8('943–944')}</li>
    <li><b>Complications:</b> vessel perforation by the wire, rupture, coronary artery compression. ${K8(944)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37e-acil">
  <h2>Coil embolisation and emergency balloon septostomy</h2>
  <p class="intro">A coil closes an unwanted vascular connection; septostomy creates an opening between the atria. Septostomy buys time until surgery in an infant dependent on mixing. ${K8('943–944')}</p>
  ${sekil('septostomi', 'Pull the balloon back across the septum', `Schematic; proportions are relative. ${K8(944)}`)}
  <p><b>Septostomy</b> is performed in transposition physiology and in patients with a single ventricle and a restrictive ASD. ${K8(944)} The balloon enters through the femoral or umbilical vessel, crosses the foramen ovale into the left atrium, is inflated with contrast and pulled back until an adequate opening is created. ${K8(944)} It can be performed at the bedside with echo or in the laboratory with fluoroscopy. ${K8(944)}</p>
  <ul>
    <li><b>Success:</b> atrial pressures are equal and mixing is adequate; oxygenation and pulmonary venous drainage improve. ${K8(944)}</li>
    <li><b>Complications:</b> atrial perforation, tears of the mitral or tricuspid valve or pulmonary vessels, and low cardiac output. ${K8(944)}</li>
    <li><b>On ECMO:</b> it can be done urgently to decompress the left heart. ${K8(944)}</li>
  </ul>
  <h3>Coil</h3>
  <p>PDA, aortopulmonary collateral, surgical shunt, venous collaterals of a single ventricle, coronary fistula and some arteriovenous malformations such as vein of Galen malformation are closed. ${K8(943)} If a coil is dislodged, it can endanger perfusion of vital organs; for this reason general anaesthesia and profound neuromuscular blockade are sometimes requested. ${K8(943)} The result is confirmed by angiography. ${K8(943)}</p>
  <p>Depending on the lesion, severe cyanosis, low- or high-output failure and coronary ischaemia may be seen. ${K8(943)} In a coronary fistula, myocardial O<sub>2</sub> delivery is preserved and demand is reduced. ${K8(943)} Gel (Gelfoam), alcohol and coils are used; some can cause allergic reactions severe enough to cause circulatory collapse. ${K8(943)} Miller recommends antibiotic prophylaxis against bacterial endocarditis for this procedure. ${K8(943)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-destek">
  <h2>Biopsy, catheterisation on ECMO and the hybrid approach</h2>
  <p class="intro">In the hybrid approach, the surgeon and cardiologist jointly plan an operation that will make the later catheter intervention easier. ${K8(944)} It is chosen in an apical or anterior muscular VSD when urgent surgery is contraindicated or the risk is very high. ${K8(944)}</p>
  ${sekil('hibrit', 'Set up hybrid stage 1 in HLHS', `Schematic; the three components of stage 1 are from the source. RA, LA, RV, LV: right/left atrium and ventricle. ${K8(944)}`)}
  ${tablo(['The HLHS example in the book', 'Hybrid pathway'], [
    ['Stage 1', `External surgical banding or internal transcatheter banding of both pulmonary arteries, ductal stenting and an atrial opening ${K8(944)}`],
    ['Stage 2', `Modified Norwood and bidirectional Glenn procedures on bypass ${K8(944)}`],
    ['Stage 3 (Fontan)', `Entirely transcatheter ${K8(944)}`]
  ])}
  <p>Although seldom preferred, ductal stenting can serve as a bridge when urgent surgery is contraindicated. ${K8(944)} Classic stages: <a href="#/dersler/klinik/37a">37a</a>.</p>
  <div class="cols">
    <div class="card"><h3>Endomyocardial biopsy</h3><p>Screening for rejection after transplantation; also performed to diagnose myocarditis or cardiomyopathy. ${K8(944)} Usually 5–8 myocardial samples are taken with a bioptome advanced to the right heart through a long sheath from the right internal jugular vein. ${K8(944)} A young child needs sedation or general anaesthesia; in an older child, local anaesthesia alone may be sufficient. ${K8(944)}</p><p><b>In acute rejection the risk of malignant arrhythmia is high and resuscitation may be needed.</b> Fever, gastrointestinal complaints and arrhythmia are warning signs. ${K8(944)} Complications: perforation, tricuspid valve damage, coronary–right ventricular fistula. ${K8(944)}</p></div>
    <div class="card"><h3>Child on ECMO</h3><p>Indications: surgical repair, left heart decompression, myocarditis/cardiomyopathy, haemodynamic assessment, catheter intervention, ablation. ${K8(944)} In Booth’s series, pulmonary artery balloon angioplasty and endomyocardial biopsy stand out in the context of left atrial hypertension and left heart decompression. ${K8(944)}</p><p>Before transfer, confirm the transport arrangements and the availability of blood and a surgeon, and establish neuromuscular blockade. ${K8(944)} Anaesthesia is maintained with isoflurane via the circuit or with a sedative. Ventilation continues at lung rest settings. ${K8(944)} The anaesthetist coordinates transport with the perfusion and nursing teams and manages mechanical, cardiorespiratory and haematological emergencies. ${K8(944)}</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl37e-ekkh">
  <h2>The adult with congenital heart disease: six questions</h2>
  <p class="intro">The frequency of congenital heart disease (CHD) is 3–6 per 1000 live births. ${K8(944)} About 85% of these children are expected to reach adulthood. ${K8(944)} Prevalence is rising in both age groups, and adults with CHD (ACHD) form the largest group. ${K8(944)} It is increasingly likely that you will meet them in the emergency department. ${K8(945)}</p>
  ${sekil('ekkh', 'Select a repair. Where might complications arise in the heart?', `Schematic; only the sequelae named in the source are marked. ${K8('945–946')}`)}
  <p>The 2001 Bethesda conference classifies congenital heart disease by diagnosis as simple, moderately complex or highly complex. ${K8(944)} Patients with highly complex CHD should receive regular follow-up in a specialised tertiary centre. ${K8(944)} The patient may not know exactly what was done in childhood; you must investigate the history, the repair and current functional capacity. ${K8(945)}</p>
  ${tablo(['Question', 'Why does it occur and what should you do?'], [
    ['1. Arrhythmia?', `One of the most common sequelae: fibrillation or flutter from the dilated atrium. ${K8(945)} Right bundle branch block is common after TOF repair ${K8(945)}`],
    ['2. Hypoxaemia?', `If there is no lung disease, look for obstruction and right-to-left shunt. ${K8(945)} Hydration, ventilation and pulmonary perfusion are maintained; PVR or O₂ consumption is reduced. ${K8(945)} Preoperative SpO₂ is the reference ${K8(945)}`],
    ['3. Pulmonary hypertension?', `Chronic volume overload causes hypertrophy of the pulmonary arterioles; an untreated shunt can progress to pulmonary vaso-occlusive disease. If hypoxaemia coexists, think of <a href="#/dersler/klinik/03g">Eisenmenger</a> ${K8(945)}`],
    ['4. Ventricular dysfunction?', `Volume or pressure overload can lead to dilatation or hypertrophy. ${K8(945)} Suspect ventricular dysfunction in every patient. ${K8(945)} Agents that preserve performance are titrated carefully for induction and maintenance ${K8(945)}`],
    ['5. Shunt and thrombosis?', `In a hypoxic patient, collaterals may be supplying the lung; their occlusion is catastrophic. ${K8(945)} Altered flow can lead to thrombosis in the shunt or the heart chambers. ${K8(945)} Anticoagulation is planned accordingly ${K8(945)}`],
    ['6. Endocarditis prophylaxis?', `See the section below ${K8(945)}`]
  ])}
  <p>In chronic hypoxaemia, the haematocrit is above 45% in many patients to allow adequate O<sub>2</sub> delivery; carrying capacity may also have been increased with red cell transfusion. ${K8(945)} Cyanosis and polycythaemia together raise the risk of thromboembolism. ${K8(945)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-lezyon">
  <h2>Three conditions in adults: TOF, Fontan and transposition</h2>
  <p class="intro">The anatomy of the lesions is in the lesson <a href="#/dersler/klinik/03g">Congenital heart diseases</a>. Here the question is: what remains years after repair? ${K8('945–946')}</p>
  ${sekil('fontan', 'What stops flow in the Fontan circulation?', `Schematic; only the 95% saturation is from the source. ${K8(946)}`)}
  <h3>Tetralogy of Fallot</h3>
  <p>According to the book, most infants undergo complete repair in the first year; a modified BT shunt is placed in those who are not candidates for early repair and need increased PBF. ${K8(945)} Until the 1970s many patients had a classic BT or central shunt. ${K8(945)} Rarely, pulmonary stenosis protects the lung from excessive flow while allowing adequate PBF, and repair may not be needed. ${K8(945)}</p>
  <ul>
    <li><b>The most common late complication is pulmonary valve regurgitation.</b> Right ventricular volume is monitored with MRI; this helps determine the timing of valve replacement. ${K8(945)}</li>
    <li><b>Right ventricular failure</b> warning: raised jugular venous pressure and hepatomegaly. ${K8(945)}</li>
    <li><b>Rhythm:</b> arrhythmia of right ventricular origin and right bundle branch block, especially if a ventriculotomy was performed. <b>Cyanosis</b> suggests inadequate PBF. ${K8(945)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The Turkish translation describes the defect in TOF as “malignant type VSD” ${K8(945)}. The correct term is malalignment VSD.</div>
  <h3>Fontan</h3>
  <p>In the Fontan (total cavopulmonary connection), systemic venous blood goes directly to the lungs and the single ventricle pumps oxygenated blood to the body. ${K8(946)} Pulmonary flow is passive: <b>anything that raises PVR or reduces systemic venous volume</b> is poorly tolerated. ${K8(946)} There may also be excessive sensitivity to myocardial depressants. ${K8(946)} According to the book, the expected saturation is at least <b>95%</b>; it may be lower in Fontan failure. ${K8(946)}</p>
  <p>The operation is performed at the end of a two- to three-stage sequence, at 2–4 years of age. ${K8(946)} In some adults the circulations are not completely separated; cyanosis and ventricular dysfunction vary. ${K8(946)} In the first method the atrium was connected to the pulmonary artery; because of dilatation and arrhythmia, the connection was moved outside the heart. ${K8(946)}</p>
  <p>In many patients, survival decreases 15 years after the operation. ${K8(946)} Systolic–diastolic dysfunction and raised PVR contribute; heart failure treatment used in patients with two ventricles may be ineffective here. ${K8(946)} Causes of death are thromboembolism, heart failure, protein-losing enteropathy and arrhythmia. ${K8(946)} Chronic anticoagulation is common in those with a history of or a high risk of thromboembolism. ${K8(946)} In these patients, the need for anticoagulation is assessed before surgery. ${K8(946)}</p>
  <h3>Transposition of the great arteries</h3>
  ${tablo(['', 'Atrial switch (Mustard, Senning)', 'Arterial switch'], [
    ['In whom?', `Method commonly used in the 1980s ${K8(946)}`, `Preferred today ${K8(946)}`],
    ['Systemic ventricle', `The right ventricle pumps blood to the aorta. ${K8(946)} Atrial baffles direct pulmonary venous blood to the right ventricle and systemic venous blood to the left ventricle ${K8(946)}`, `The left ventricle is connected to the aorta and the right ventricle to the pulmonary artery. ${K8(946)} The coronaries are moved to the neoaorta ${K8(946)}`],
    ['Late problems', `Arrhythmia, sinus node dysfunction, sudden death; atrial dilatation with baffle obstruction or leak; right ventricular dysfunction, AV valve regurgitation, subpulmonary stenosis, pulmonary hypertension ${K8(946)}`, `Neoaortic regurgitation, ischaemia from coronary ostial stenosis, right or left outflow tract obstruction, residual shunt, left ventricular dysfunction ${K8(946)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37e-ep">
  <h2>Paediatric electrophysiology: anaesthesia without suppressing the arrhythmia</h2>
  <p class="intro">In atrial or ventricular re-entrant tachyarrhythmia, the arrhythmia is first induced, then the abnormal pathway is mapped and ablated. ${K8(946)} For this reason, anaesthesia must not reduce circulating catecholamine levels or suppress arrhythmogenesis. ${K8('946–947')}</p>
  ${sekil('ep', 'Find the re-entrant circuit and interrupt it', `Catheter positions and 300–750 kHz are from the source; the electrograms are schematic. ${K8('946–947')}`)}
  <p><b>Diagnosis.</b> Chest pain, palpitations, syncope and presyncope are episodic. ${K8(946)} A portable ECG monitor activated by the patient can capture the rhythm by transmitting data by telephone. ${K8(946)} If non-invasive methods are insufficient, a loop recorder is placed under the skin. ${K8(946)} It monitors the rhythm continuously and stores a recording when triggered by the patient or parent or when the rate reaches a lower or upper limit; it is usually inserted under general anaesthesia and is only mildly painful. ${K8(946)}</p>
  <p><b>Who?</b> A patient with a resistant, troublesome arrhythmia and a focus or pathway suitable for ablation. ${K8(946)} Supraventricular tachycardia (SVT) occurs in one in 250–1000 children and usually appears in late childhood; it develops in 50% of adults with CHD. ${K8(946)} Right-sided pathways are easy to reach. ${K8(946)} Cure rates are better for left-sided pathways, which require transseptal puncture. ${K8(946)}</p>
  <p><b>Catheters</b> are placed through the femoral vein in the right atrial appendage, the His region, the right ventricular apex and the coronary sinus; the right internal jugular is rarely used for the coronary sinus. ${K8(946)} For mapping, the arrhythmia is induced with rapid atrial pacing, sometimes with isoprenaline. ${K8(946)}</p>
  <p><b>Energy.</b> Radiofrequency is 300–750 kHz. ${K8(946)} In a complex case or if the pathway is near the AV node, cryotherapy is chosen: it acts slowly and can be stopped if transient AV block or PR prolongation occurs. ${K8('946–947')}</p>
  ${tablo(['Decision', 'Choice and rationale'], [
    ['Technique', `General anaesthesia in children: sudden movement can displace the catheter, causing thermal injury to normal conduction tissue ${K8(947)}`],
    ['Maintenance', `Propofol TIVA and low-dose volatile anaesthesia are equally suitable. Either can be combined with bispectral index monitoring to maintain light anaesthesia ${K8(947)}`],
    ['Volatile agents', `Isoflurane and sevoflurane do not significantly affect conduction in children with SVT. ${K8(947)} Data for desflurane are conflicting; it may impair AV conduction ${K8(947)}`],
    ['Avoid', `Drugs that suppress conduction or reduce sympathetic tone, including dexmedetomidine; until the end of the procedure ${K8(947)}`],
    ['Arterial catheter', `Required: rapid atrial pacing and isoprenaline can cause significant hypotension ${K8(947)}`],
    ['Nausea and vomiting', `Nausea and vomiting are more common and can cause bleeding at the access site. Give antiemetics from two different classes ${K8(947)}`]
  ])}
  <p><b>Complications:</b> radiation, tamponade, pericarditis, groin haematoma, arterial thrombosis, AV block, systemic embolism, coronary dissection, mitral/tricuspid trauma, endocarditis. ${K8(947)} Severe post-ablation cardiomyopathy is very rare; frequent SVT, prolonged rapid pacing and the O<sub>2</sub> imbalance caused by isoprenaline are blamed. ${K8(947)}</p>
  <h3>Intra-atrial re-entrant tachycardia (IART)</h3>
  <p>According to the book, it is the most common arrhythmia of CHD and carries a significant risk of morbidity and mortality. ${K8(947)} It is common after the <b>Fontan and atrial switch</b> because of incisions, suture lines, dilatation, fibrosis and long-standing haemodynamic load. ${K8(947)} The acute success rate of ablation is &gt; 90%, but the recurrence rate is 34–54%; Fontan and older age are risk factors. ${K8(947)} As survival lengthens, persistent IART and atrial fibrillation are increasing. ${K8(947)} There is a joint guideline from the Pediatric and Congenital Electrophysiology Society and the Heart Rhythm Society for arrhythmias in ACHD. ${K8(947)}</p>
  <ul>
    <li><b>Options:</b> antiarrhythmic drugs, radiofrequency ablation, cryoablation, surgery, pacing. ${K8(947)} In those unsuitable for ablation or not responding, surgical ablation can be combined with CHD repair. ${K8(947)}</li>
    <li><b>Intraoperative cryoablation:</b> Preoperative and intraoperative mapping guides ablation in the right atrium for IART and the left atrium for atrial fibrillation. ${K8(947)}</li>
    <li><b>Atrial antitachycardia pacing:</b> In a single-centre cohort it reduced the rate of cardioversion in CHD; efficacy is lower in L-transposition. ${K8(947)}</li>
    <li><b>Anaesthesia:</b> a prolonged induced arrhythmia reduces cardiac output. ${K8(947)} Low output, especially in a single ventricle, is treated early; inotropes and cardiac intensive care may be needed. ${K8(947)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37e-cihaz">
  <h2>Pacemaker, implantable cardioverter defibrillator (AICD) and resynchronisation</h2>
  <p class="intro">In a small child the veins are narrow and the body is small; the position of the generator and lead therefore varies. ${K8(947)}</p>
  ${sekil('jenerator', 'Where is the generator?', `The position is chosen according to body size and venous access. ${K8(947)}`)}
  <div class="cols">
    <div class="card"><h3>Pacemaker</h3><ul>
      <li><b>Indication:</b> complete block or sinus node dysfunction with symptomatic bradycardia and haemodynamic compromise. ${K8(947)}</li>
      <li><b>Before induction:</b> transthoracic pacing pads are applied and isoprenaline is prepared; anaesthesia can worsen bradycardia. ${K8(947)}</li>
      <li><b>Bridge:</b> external transthoracic, oesophageal or emergency transvenous pacing. ${K8(947)}</li>
      <li><b>Have ready:</b> adequate peripheral access and blood (risk of major bleeding); arterial pressure monitoring or plethysmography to confirm mechanical capture. ${K8(947)}</li>
    </ul></div>
    <div class="card"><h3>AICD</h3><ul>
      <li><b>Who?</b> Long QT syndrome, hypertrophic cardiomyopathy, arrhythmogenic right ventricular dysplasia. ${K8(947)} In those at risk of life-threatening ventricular arrhythmia, a history of syncope, presyncope or resuscitated cardiac arrest is typical; it is for primary or secondary prevention. ${K8(947)}</li>
      <li><b>Test in the book:</b> ventricular fibrillation is induced. ${K8(947)} An external defibrillator, amiodarone, magnesium and lidocaine must be in the room. ${K8(947)}</li>
      <li><b>Technique:</b> general anaesthesia, intubation, controlled ventilation, usually an arterial catheter; local anaesthetic and a short-acting opioid. ${K8(948)}</li>
      <li><b>Monitoring in the book:</b> one night of telemetry, 24 hours of antibiotics. ${K8(948)}</li>
    </ul></div>
  </div>
  <p><b>Position.</b> The generator is placed in the upper abdomen in young children and in the subclavicular region in older children and adolescents. ${K8(947)} If the veins are narrow or there is no transvenous route to the heart (e.g. Fontan), an epicardial lead is used. ${K8(947)}</p>
  <p>In children, pacemaker implantation also usually requires general anaesthesia with intubation. The surgeon implants an epicardial pacemaker and the electrophysiologist programs it. If a transvenous pacemaker is to be placed in the cardiac catheterisation laboratory, prepare in advance for possible surgery. ${K8(947)} Device codes: <a href="#/dersler/klinik/38a">38a</a>.</p>
  <h3>Resynchronisation (CRT)</h3>
  <p>Biventricular pacing restores the synchronous contraction disturbed by bundle branch block; its mechanism is in <a href="#/dersler/klinik/03d">03d</a>. In left bundle branch block, contractility, function, exercise tolerance and quality of life improve. ${K8(948)}</p>
  <ul>
    <li><b>Multisite pacing after bypass:</b> temporary unipolar epicardial wires placed on the atrium and ventricle increase cardiac index and systolic pressure in the early period. ${K8(948)} It may not be needed in low-risk biventricular repair; it has become standard for patients with a single ventricle, those undergoing repeat surgery and those at high risk. ${K8(948)}</li>
    <li><b>Right bundle branch block:</b> common after CHD surgery; right ventricular enlargement, dyskinesia, and pressure or volume overload may accompany it. ${K8(948)} Dual-chamber pacing narrows the QRS and increases cardiac index. ${K8(948)} The most useful site is the one that narrows the QRS the most. ${K8(948)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37e-ie">
  <h2>Endocarditis prophylaxis: which heart, which procedure?</h2>
  <p class="intro">In the 2008 recommendations reported by Miller, heart disease and procedure are assessed together. ${K8(948)} The historical dose table and the update on clindamycin are in <a href="#/dersler/klinik/03f">03f</a>. The numerical doses in Miller are the same, but in some oral paediatric rows of Table 78.12 the route of administration is contradictory. ${K8(945)}</p>
  <div class="note plain"><b>Atlas note.</b> The book recommends long-term prophylaxis after valvuloplasty ${K8(943)} and defines unrepaired CHD broadly ${K8(948)}. In the AHA recommendation for dental procedures, balloon valvuloplasty with no prosthetic material left is not an indication by itself, and the criterion of unrepaired CHD is limited to cyanotic patients.</div>
  ${sekil('ieyer', 'Choose the heart: is it on the prophylaxis list?', `2008 ACC/AHA list, for dental procedures. RA, LA, RV, LV: right/left atrium and ventricle. ${K8(948)}`)}
  <div class="cols">
    <div class="card"><h3>Heart</h3><ul>
      <li>Prosthetic valve ${K8(948)}</li>
      <li>Previous infective endocarditis ${K8(948)}</li>
      <li>Unrepaired cyanotic CHD (including palliative shunts and conduits) ${K8(948)}</li>
      <li>First 6 months after complete repair with prosthetic material or a device ${K8(948)}</li>
      <li>Repaired, but with a residual defect at or adjacent to the patch or device ${K8(948)}</li>
      <li>Heart transplant recipient who develops valvulopathy ${K8(948)}</li>
    </ul></div>
    <div class="card"><h3>Procedure</h3><ul>
      <li>Manipulation of the gingival or periapical region, perforation of the oral mucosa ${K8(948)}</li>
      <li>Incision of the respiratory mucosa ${K8(948)}</li>
      <li>Infected skin, skin structure or musculoskeletal tissue ${K8(948)}</li>
      <li><b>Not routine:</b> gastrointestinal and genitourinary procedures. ${K8(948)} Enterococcal urinary infection is treated before an elective procedure; in an emergency, prophylaxis may be considered in the highest-risk group. ${K8(948)}</li>
    </ul></div>
  </div>
  <p>In the footnote to Table 78.12, vancomycin is an option in a patient who cannot tolerate β-lactams or in whom methicillin-resistant <i>S. aureus</i> is suspected. ${K8(945)} The list is a guide; the plan is individualised with the child’s cardiologist. ${K8(948)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-mrg">
  <h2>Cardiac MRI and the cardiac patient outside the operating theatre</h2>
  <p class="intro">MRI measures the volume and mass of an asymmetric ventricle, especially the right ventricle. ${K8(948)} The need for anaesthesia is often determined by the breath-hold. ${K8(948)}</p>
  ${sekil('mrg', 'How does respiration degrade the image?', `Schematic; not a real image. ${K8(948)}`)}
  <ul>
    <li><b>Breath-holding</b> may exceed one minute and may require pre-oxygenation. ${K8(948)} It supports angiography and late enhancement imaging; it typically requires general anaesthesia with intubation, and a person responsible for anaesthesia stays in the room. ${K8(948)}</li>
    <li><b>A free-breathing protocol</b> acquires many images and an algorithm filters out respiratory artefact; the need for general anaesthesia is reduced. ${K8(948)}</li>
    <li><b>Sedation or general anaesthesia:</b> very young, uncooperative or claustrophobic patients. ${K8(948)} Most procedures are outpatient. ${K8(948)}</li>
    <li><b>Equipment:</b> resuscitation is carried out with magnet-compatible equipment; the ASA has a practice advisory for anaesthesia in MRI. The MRI compatibility of every implant and piece of equipment is verified in advance. ${K8(948)} The book lists pacemakers, defibrillators and aneurysm clips among the contraindications in general. ${K8(948)} For MR Conditional devices see <a href="#/dersler/klinik/21b">21b</a>. Coils, stents and other surgical clips can cause artefact in the image. ${K8(948)}</li>
    <li><b>Continuous monitoring:</b> heart rate, pulse oximetry, capnography, non-invasive blood pressure. ${K8(949)} A deteriorating patient is <b>removed from the scanner</b> to where resuscitation equipment can be used safely. ${K8(949)}</li>
  </ul>
  <p>Use with compatible catheters and fluoroscopy reduces radiation in a patient needing many catheterisations and shows soft tissue better. ${K8(949)}</p>
  <h3>Outside the operating theatre</h3>
  <ul>
    <li><b>Assessment:</b> previous operations, catheter findings, neurocognitive status, lungs and kidneys. ${K8(949)} A recent echo shows function, valves, intracardiac shunt, surgical shunt patency and pericardial fluid. ${K8(949)} If the echo is old, the history and examination come to the fore; <b>a relatively recent echo is essential in a transplant patient</b>. ${K8(949)}</li>
    <li><b>Fasting:</b> dehydration is harmful in patients with a single ventricle, a surgical shunt or unrepaired TOF. ${K8(949)} Miller encourages oral hydration <b>up to 2 hours before</b> a planned procedure; if this is not possible, fluid is given intravenously. ${K8(949)}</li>
    <li><b>Plan:</b> duration of the procedure, spontaneous or controlled breathing, airway (extubated, laryngeal mask, tube), the route to be taken and preservation of heat. ${K8(949)}</li>
    <li><b>Transfer:</b> have a backup airway and resuscitation drugs with you. ${K8(949)} An anaesthetic machine may not be available everywhere; an anaesthetic trolley stocked with airway equipment, vascular access supplies and drugs should be present. ${K8(949)} Learn beforehand where the resuscitation trolley is and how to call for help. ${K8(949)}</li>
    <li><b>Urgent intervention in intensive care</b> (chest exploration for bleeding or tamponade, ECMO cannulation): blood products are checked, and a warmer, emergency drugs, electrolytes, infusions and a resuscitation trolley with internal defibrillation pads are prepared. ${K8(949)} The surgical, anaesthesia, intensive care, perfusion and nursing teams are present. ${K8(949)} The anaesthetist manages sedation, airway, positioning, blood preparation and resuscitation with fluids and drugs. ${K8(949)}</li>
    <li><b>PDA ligation in another hospital:</b> the team goes with all airway equipment and drugs, and red cells are prepared there. ${K8(949)} The authors’ regimen is a high-dose opioid, a muscle relaxant, an antibiotic and an ongoing vasoactive infusion. ${K8(949)}</li>
  </ul>
  <p>General principles: <a href="#/dersler/klinik/21b">Anaesthesia outside the operating theatre</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Mark each statement separately as true or false.</p>
  <div data-viz="mtf" data-q="kl37e-1"></div>
  <div data-viz="mtf" data-q="kl37e-2"></div>
  <div data-viz="mtf" data-q="kl37e-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37e-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question · Representative exam scenario</h3>
    <p>A four-year-old, 16 kg child is to undergo repair of aortic coarctation. Right arm pressure is high and left ventricular function is preserved. The surgeon plans a left thoracotomy and end-to-end anastomosis. Describe your anaesthetic plan and how you would manage blood pressure from aortic cross-clamping until emergence.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Assessment:</strong> severity of the stenosis, ventricular function, any accompanying mitral and aortic valve anomaly. ${K8(939)} In a neonate with severe coarctation, duct patency and prostaglandin E<sub>1</sub> would come to the fore. ${K8(939)}</li>
    <li><strong>Monitoring:</strong> arterial catheter and peripheral venous access in the right upper limb; pulse oximetry, cerebral and somatic NIRS. A central venous catheter if there were ventricular dysfunction. ${K8(939)}</li>
    <li><strong>Clamp:</strong> allow a 20–25% rise in proximal pressure above baseline. ${K8(939)} Lowering it with a vasodilator can endanger distal flow and the spinal cord. ${K8(939)}</li>
    <li><strong>Releasing the clamp:</strong> give 10–20 mL/kg of crystalloid just before release (160–320 mL in this child). Reduce the anaesthetic dose and continue giving fluids until blood pressure rises. ${K8(939)}</li>
    <li><strong>Rebound hypertension:</strong> according to Miller, in children under 6 years of age, esmolol 250–500 µg/kg (4–8 mg), then 250–750 µg/kg/min (4–12 mg/min). ${K8(939)} If this is insufficient, nitroprusside or nicardipine; giving nitroprusside without β-blockade increases wall tension. ${K8('939–940')}</li>
    <li><strong>Afterwards:</strong> in persistent hypertension, captopril or another antihypertensive. ${K8(940)} If coarctation recurs years later, balloon dilatation is preferred in an older child. ${K8(943)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Put time on the horizontal axis; draw right arm and leg pressure as two separate lines. ${K8(939)} Mark the clamp, volume, release of the clamp and rebound hypertension; write one treatment at each point. ${K8(939)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) After a BT shunt, saturation suddenly falls during chest closure: what would you suspect? ${K8(940)} (2) Which two changes adversely affect output in an adult with a Fontan circulation? ${K8(946)} (3) Would you give dexmedetomidine during SVT ablation in a child? ${K8(947)} (4) Why discuss the oxygen plan with the cardiologist before catheterisation? ${K8(941)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37e-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li><b>PDA:</b> place the oximeter on the leg too; after ligation in a premature infant, afterload and ventilation requirement may increase. ${K8(939)}</li>
    <li><b>Coarctation:</b> right arm arterial line, allow a 20–25% rise in pressure during clamping, 10–20 mL/kg before release, β-blockade for rebound hypertension. ${K8(939)}</li>
    <li><b>BT shunt and band:</b> in a shunt, desaturation suggests a mechanical problem and pulmonary oedema suggests excess flow; the band is adjusted at 21% O<sub>2</sub> and PCO<sub>2</sub> 40 mm Hg. ${K8(940)}</li>
    <li><b>Catheter:</b> data first in physiological conditions. A balloon can reduce flow, a sheath can impair valve function, a spontaneous breath can draw in air. ${K8('941–942')}</li>
    <li><b>ACHD:</b> arrhythmia, hypoxaemia, pulmonary hypertension, ventricle, shunt–thrombosis, prophylaxis. ${K8(945)} In the Fontan, a rise in PVR and loss of venous volume are poorly tolerated. ${K8(946)}</li>
    <li><b>EP:</b> general anaesthesia, arterial catheter, two antiemetics; no dexmedetomidine until the end of the procedure. ${K8(947)}</li>
    <li><b>MRI and outside the theatre:</b> remove a deteriorating patient from the scanner; plan hydration before the procedure in those at risk of dehydration. ${K8(949)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37e"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/37d">← Paediatric separation from CPB (PAH crisis), haemostasis, neuromorbidity, mechanical support and heart transplantation</a>
    <a href="#/dersler/klinik/38a">Next: Implantable cardiac pulse generators (CIED): NASPE code, CXR recognition, EMI and Micra/S-ICD management →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl37e-1'] = soru(1, 'About closed heart operations in children:', 'K8 C2 B78 · PDA, coarctation, shunt and band', [
    { t: 'When the aortic clamp is applied in coarctation repair, proximal pressure should be lowered to baseline with a vasodilator.', d: false, n: 'False. To protect distal perfusion and the spinal cord, a rise of 20–25% above baseline is generally allowed [[K8 C2 s. 939]].' },
    { t: 'In PDA ligation, a pulse oximeter placed on the lower limb can alert the team if the descending aorta is ligated by mistake.', d: true, n: 'True. The signal from the lower limb can alert the anaesthetist and surgeon to inadvertent aortic ligation [[K8 C2 s. 939]].' },
    { t: 'After a large Blalock–Taussig shunt, if pulmonary flow is excessive, F<sub>i</sub>O<sub>2</sub> is increased to lower PVR.', d: false, n: 'False. PVR is raised to reduce pulmonary flow: room air, permissive rise in PaCO<sub>2</sub> and PEEP [[K8 C2 s. 940]].' },
    { t: 'While the pulmonary band is being tightened, the patient is ventilated with 100% oxygen and PCO<sub>2</sub> is kept at 25 mm Hg.', d: false, n: 'False. To mimic the postoperative state, the authors give 21% O<sub>2</sub> and keep PCO<sub>2</sub> at 40 mm Hg [[K8 C2 s. 940]].' },
    { t: 'In children under six years of age, blood pressure remains above target in 25–50% of patients after coarctation repair despite an esmolol infusion.', d: true, n: 'True. These patients need a second drug; nitroprusside or nicardipine is generally chosen [[K8 C2 s. 939]].' }
  ]);

  VERI.sorular['kl37e-2'] = soru(2, 'Regarding cardiac catheterisation laboratory practice in congenital heart disease:', 'K8 C2 B78 · Diagnostic and interventional catheterisation', [
    { t: 'During data collection, to reflect physiological conditions, measurements are made in room air and at physiological PaCO<sub>2</sub> if the patient tolerates it.', d: true, n: 'True. Increased F<sub>i</sub>O<sub>2</sub> or changes in PaCO<sub>2</sub> can mask physiological data [[K8 C2 s. 941]].' },
    { t: 'Positive-pressure ventilation increases the risk of air embolism compared with spontaneous breathing.', d: false, n: 'False. Positive pressure reduces the risk; a marked fall in intrathoracic pressure during spontaneous breathing can draw air into a vessel [[K8 C2 s. 941]].' },
    { t: 'In a patient with a VSD, inflating a balloon in a pulmonary artery branch causes a right-to-left shunt and desaturation.', d: true, n: 'True. If an ASD or VSD is present, the increased right ventricular afterload leads to a right-to-left shunt [[K8 C2 s. 942]].' },
    { t: 'According to Miller, balloon valvuloplasty is indicated in pulmonary or aortic stenosis with a valve gradient greater than 50 mm Hg.', d: true, n: 'True. The threshold in the source is above 50 mm Hg [[K8 C2 s. 943]].' },
    { t: 'Neuromuscular blockade is omitted when preparing a child on ECMO for transfer to the catheterisation laboratory.', d: false, n: 'False. Muscle relaxation is provided before transport; anaesthesia can be maintained with isoflurane via the circuit or with a sedative [[K8 C2 s. 944]].' }
  ]);

  VERI.sorular['kl37e-3'] = soru(3, 'About adult congenital heart disease, electrophysiology and anaesthesia outside the operating theatre:', 'K8 C2 B78 · ACHD, EP, devices and MRI', [
    { t: 'During radiofrequency ablation in a child, dexmedetomidine is preferred because it facilitates induction of the arrhythmia.', d: false, n: 'False. Drugs that suppress conduction or reduce sympathetic tone, including dexmedetomidine, are avoided until the end of the procedure [[K8 C2 s. 947]].' },
    { t: 'After repair of tetralogy of Fallot, the most common long-term complication is pulmonary valve regurgitation.', d: true, n: 'True. Right ventricular volume is monitored with MRI to time valve replacement [[K8 C2 s. 945]].' },
    { t: 'A reduction in systemic venous volume is poorly tolerated in the Fontan circulation.', d: true, n: 'True. Pulmonary flow is passive; loss of venous volume and a rise in PVR reduce flow [[K8 C2 s. 946]].' },
    { t: 'In intra-atrial re-entrant tachycardia treated by ablation, acute success is above 90%, but recurrence is common.', d: true, n: 'True. Recurrence of 34–54% is reported; Fontan physiology and older age are risk factors [[K8 C2 s. 947]].' },
    { t: 'A patient whose haemodynamics deteriorate during MRI should be taken to an environment where resuscitation equipment can be used safely.', d: true, n: 'True. The patient is removed from the scanner and resuscitation is carried out in the safe area [[K8 C2 s. 949]].' }
  ]);
})();
