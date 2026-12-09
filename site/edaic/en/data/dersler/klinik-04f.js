VERI.sorular = VERI.sorular || {};
VERI.sorular['kl04f-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Distinguishing aortic lesions', kaynak: '[[K7 s. 886–888]]',
  onermeler: [
    {t:'A DeBakey type II dissection begins distal to the left subclavian artery.', d:false, n:'Type II involves the ascending aorta and does not extend beyond the brachiocephalic artery. [[K7 s. 886]]'},
    {t:'Giving nitroprusside alone can increase the rate of rise of aortic pressure.', d:true, n:'Even when systolic pressure falls, dP/dt may rise, which is why beta blockade is important. [[K7 s. 886]]'},
    {t:'In a pseudoaneurysm the media keeps the outer wall intact.', d:false, n:'The intima and media are torn, and the outer boundary is formed by adventitia or clot. [[K7 s. 887]]'},
    {t:'Blunt aortic injury is most often just distal to the left subclavian artery.', d:true, n:'Shearing force is greatest at the transition between the relatively fixed arch and the mobile descending aorta. [[K7 s. 888]]'},
    {t:'In preductal coarctation the lower body mostly receives its blood from the aorta.', d:false, n:'The lower body is supplied mainly by the pulmonary artery and may be cyanotic. [[K7 s. 888]]'}
  ]
};
VERI.sorular['kl04f-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Clamping and perfusion in thoracic aortic surgery', kaynak:'[[K7 s. 889–892]]',
  onermeler: [
    {t:'If the left subclavian artery may need to be clamped during descending thoracic aortic surgery, the right radial artery is preferable for pressure monitoring.', d:true, n:'The right radial artery lies outside the territory affected by a possible left subclavian clamp. [[K7 s. 890]]'},
    {t:'With unshunted thoracic clamping, the end-diastolic volume of the left ventricle falls.', d:false, n:'With the abrupt rise in afterload, output falls while end-diastolic pressure and volume rise. [[K7 s. 890]]'},
    {t:'In anterior spinal artery syndrome, vibration sense may be preserved.', d:true, n:'In the classic picture, motor function and pinprick sensation are lost while vibration and position sense are preserved. [[K7 s. 891]]'},
    {t:'Heparinisation during partial cardiopulmonary bypass may increase blood loss.', d:true, n:'Partial bypass requires heparinisation, and this increases bleeding. [[K7 s. 891]]'},
    {t:'Spinal cord perfusion pressure is the sum of mean arterial pressure and CSF pressure.', d:false, n:'Cerebrospinal fluid (CSF) pressure is subtracted from mean arterial pressure. [[K7 s. 892]]'}
  ]
};
VERI.sorular['kl04f-3'] = {
  no: 3, kagit:'Paper B · Clinical anaesthesia', kok:'Kidney, epidural catheter and postoperative care', kaynak:'[[K7 s. 892–893]]',
  onermeler: [
    {t:'Mannitol given before clamping has been convincingly shown to improve renal outcomes.',d:false,n:'No such benefit has been demonstrated for any of the drugs tested, including mannitol 0.5 g/kg given before clamping. [[K7 s. 892]]'},
    {t:'Although an infrarenal clamp changes systemic haemodynamics little, it may reduce renal blood flow.',d:true,n:'With infrarenal occlusion, the reduced renal flow may contribute to postoperative renal failure. [[K7 s. 892–893]]'},
    {t:'The epidural catheter is removed only after anticoagulation has been reversed.',d:true,n:'The safety data in the book relate to catheters that were placed atraumatically beforehand and removed after anticoagulation had been reversed. [[K7 s. 893]]'},
    {t:'Extubation may be possible at the end of open abdominal aortic surgery.',d:true,n:'After open abdominal repair, the patient may be extubated at the end of surgery. [[K7 s. 893]]'},
    {t:'Intubation may not be needed when an aortic stent is placed.',d:true,n:'A stent patient may not need intubation, either during or after the procedure. [[K7 s. 893]]'}
  ]
};

// Her seçenek bir neden, mekanizma ve klinik sonuç içerir.
const KL04F_DALLAR = {
  segment: [
    ['Ascending aorta','Aortic valve','Ascending aorta','Brachiocephalic artery','A lesion extending from the valve to the brachiocephalic (innominate) artery involves the ascending aorta. [[K7 s. 885]]'],
    ['Arch','Brachiocephalic artery','Aortic arch','Left subclavian artery','An arch lesion lies between the brachiocephalic artery and the left subclavian artery. [[K7 s. 885]]'],
    ['Descending thoracic','Left subclavian artery','Descending thoracic aorta','Diaphragm','The segment distal to the left subclavian artery and above the diaphragm is the descending thoracic aorta. [[K7 s. 885–886]]'],
    ['Abdominal','Diaphragm','Abdominal aorta','Bifurcation','A lesion below the diaphragm is in the abdominal aorta, and atherosclerotic occlusion is most often seen near the bifurcation. [[K7 s. 886–887]]']
  ],
  sinif: [
    ['Proximal','Ascending aorta involved','Stanford A · DeBakey I or II','Almost always surgical','Proximal dissection is the most common, and these patients are almost always treated surgically. [[K7 s. 886]]'],
    ['Type II boundary','Ascending aorta','Does not extend beyond the brachiocephalic artery','Stanford A · DeBakey II','A dissection involving the ascending aorta that does not extend beyond the brachiocephalic artery is what distinguishes DeBakey type II. [[K7 s. 886]]'],
    ['Distal','Origin distal to the left subclavian artery','Progresses distally only','Stanford B · DeBakey III','The distal dissection described in the book originates distal to the left subclavian artery and may be managed medically with follow-up. [[K7 s. 886]]']
  ],
  anevrizma: [
    ['Normal diameter','Adult aorta','2–3 cm','Wider towards the head','In adults the normal diameter is not constant along the aorta and is wider in the segments nearer the head. [[K7 s. 887]]'],
    ['Elective repair','Abdominal aneurysm ≥5 cm','Elective treatment in most patients','Stent if anatomy allows','The book reports elective treatment for aneurysms of 5 cm and above in most patients, with a stent preferred if the anatomy is suitable. [[K7 s. 887]]'],
    ['Risk of rupture','Abdominal aneurysm ≥6 cm','Follow-up without treatment','50% risk of rupture within a year','Abdominal aneurysms measuring 6 cm or more rupture within a year in half of patients. [[K7 s. 887]]'],
    ['Leak','Acute expansion with leak','Sudden and severe pain','Possible impending rupture','Sudden severe pain suggests that the aneurysm is expanding rapidly with a leak and that rupture may be imminent. [[K7 s. 887]]']
  ],
  diger: [
    ['Occlusion','Plaque and thrombosis','Aortic bifurcation','Leriche syndrome','Thrombosis superimposed on an atherosclerotic plaque occludes the aortic lumen, most often near the bifurcation. [[K7 s. 887]]'],
    ['Blunt trauma','Sudden deceleration','Fixed arch / mobile descending aorta','Tear distal to the subclavian','During sudden deceleration from high speed, shear forces are concentrated at the junction of the arch and the descending aorta. [[K7 s. 888]]'],
    ['Preductal','Narrowing before the ductal orifice','Pulmonary artery blood to the lower body','Lower-body cyanosis in the infant','The aorta supplies the upper body, while the lower body receives most of its blood from the pulmonary artery. This difference in perfusion is apparent in infancy. [[K7 s. 888]]'],
    ['Postductal','Narrowing after the ductal orifice','Collateral circulation to the lower body','Hypertension in the upper body','The degree of collateral development and the severity of the narrowing determine the clinical picture, and diagnosis may be delayed until adulthood. [[K7 s. 888]]']
  ],
  proksimal: [
    ['Ascending aorta','Median sternotomy','Cardiopulmonary bypass','Circulatory arrest if needed','Ascending aortic surgery usually uses median sternotomy and cardiopulmonary bypass (CPB), and deep hypothermic circulatory arrest may be required. [[K7 s. 889]]'],
    ['Root and valve','Aortic root repair','Aortic valve replacement','Reimplantation of the coronary arteries','Replacing the aortic valve and reimplanting the coronary arteries is often necessary (Bentall procedure). [[K7 s. 889]]'],
    ['Sternotomy risk','Possibility of rupture at sternotomy','Femoral vein and artery','Consider partial CPB beforehand','If the aneurysm might rupture during sternotomy, consider establishing partial bypass beforehand via the femoral vein and artery. [[K7 s. 889]]'],
    ['Arch','Median sternotomy and CPB','Systemic and topical cooling','Deep hypothermic circulatory arrest','For brain protection in arch procedures, once CPB is established, deep hypothermic circulatory arrest is usually instituted. [[K7 s. 889]]']
  ],
  klemp: [
    ['Clamping','No shunt or bypass','Hypertension above','Hypotension below','When clamps are placed above and below the lesion and there is no route maintaining distal flow, the pressures in the two regions change in opposite directions. [[K7 s. 890]]'],
    ['Ventricle','Left ventricular afterload ↑','End-diastolic pressure and volume ↑','Cardiac output ↓','The consequences of an abrupt rise in afterload are more marked if ventricular function is impaired, and ischaemia may develop, especially in coronary disease. [[K7 s. 890]]'],
    ['Unclamping','Abrupt fall in afterload and bleeding','Acid metabolites from ischaemic tissue','Severe systemic hypotension','When the clamp is released, vasodilator acid metabolites from the lower body add to the effects of blood loss and the fall in afterload. [[K7 s. 890]]'],
    ['Response','Lighten anaesthesia and give fluids','Release the clamp slowly or partially','Vasopressor bolus if needed','Volume loading, reducing anaesthetic depth and controlled removal of the clamp help prevent severe hypotension. [[K7 s. 890–891]]']
  ],
  kord: [
    ['Clamp','Experimental aortic clamping','CSF pressure ↑','Spinal cord perfusion pressure ↓','During experimental clamping, cerebrospinal fluid (CSF) pressure rises, and if arterial pressure is constant the perfusion gradient narrows. [[K7 s. 892]]'],
    ['CSF drainage','CSF drainage via a lumbar catheter','CSF pressure ↓','Perfusion pressure may rise','The possible protective effect of draining CSF through a lumbar catheter may be explained by reduced pressure around the spinal cord. [[K7 s. 891–892]]'],
    ['Mannitol','CSF production may fall','CSF pressure may fall','The perfusion gradient may widen','The possible spinal protective effect of mannitol is attributed to reduced CSF production and hence reduced pressure. [[K7 s. 892]]'],
    ['Vasodilator','Excessive vasodilatation','Distal arterial pressure ↓','Risk of spinal cord ischaemia','If the drug also acts below the clamp, it can deepen distal hypotension, and excessive lowering of the proximal pressure is avoided. [[K7 s. 892]]']
  ],
  abdomen: [
    ['Stent','Awake, sedated patient','Catheter via the femoral artery','Intubation may not be needed for the procedure','An abdominal aortic stent is usually placed via the femoral artery in an awake but sedated patient. Intubation may not be needed. [[K7 s. 892–893]]'],
    ['Open repair','Clamp level according to the lesion','Supracoeliac / suprarenal / infrarenal','The more distal, the smaller the afterload effect','In open surgery the clamp may be applied above the coeliac artery, or above or below the renal arteries. [[K7 s. 892]]'],
    ['Infrarenal clamp','Systemic changes may be mild','Renal blood flow is still reduced','Postoperative renal risk','A clamp placed below the renal arteries changes left ventricular afterload little, yet it reduces renal blood flow. [[K7 s. 892–893]]'],
    ['Clamp release','Removal of the clamp','Hypotension common','Volume and controlled release','Even if the circulatory effect of infrarenal occlusion is small, hypotension is usually seen when the clamp is removed. [[K7 s. 892]]']
  ],
  derlenme: [
    ['Stent','Endovascular repair','Intubation may not be needed','Also applies postoperatively','A patient with a stent may not need intubation after the procedure either. [[K7 s. 893]]'],
    ['Open thoracic','Ascending aorta, arch or thoracic aorta','Most patients stay intubated','Ventilation usually 1–24 hours','In early care after open thoracic repair, monitoring haemodynamic stability and surgical bleeding takes priority. [[K7 s. 893]]'],
    ['Open abdominal','Open abdominal repair','End of surgery','Extubation possible','The tube can be removed at the end of the procedure in a patient who has had open abdominal aortic surgery. [[K7 s. 893]]']
  ]
};

const KL04F_RESIM = {
  radyal_res: {
    dosya:'../img/klinik/04f-torakotomi.webp', boy:768, baslik:'Patient and line positioning for left thoracotomy',
    noktalar:[
      {x:197,y:327,ad:'Double-lumen tube',metin:'One-lung ventilation facilitates surgical exposure in left thoracotomy. [[K7 s. 890]]'},
      {x:228,y:543,ad:'Right radial artery cannula',metin:'Because the left subclavian artery may be clamped, pressure is monitored at the right wrist. [[K7 s. 890]]'},
      {x:518,y:270,ad:'Left thoracotomy line',metin:'The descending thoracic aorta can be reached through a left thoracotomy. [[K7 s. 889]]'},
      {x:319,y:460,ad:'Large-bore IV cannulae and blood warmer line',metin:'Several 14 G venous cannulae and a blood warmer may be used to replace blood lost during surgery. [[K7 s. 890]]'},
      {x:625,y:357,ad:'Right lateral decubitus',metin:'In the drawing the left hemithorax is uppermost, and the book describes access via a left thoracotomy. [[K7 s. 889–890]]'}
    ]
  },
  kord_res: {
    dosya:'../img/klinik/04f-bos-dren.webp', boy:1024, baslik:'Position of the catheter in lumbar CSF drainage',
    noktalar:[
      {x:380,y:549,ad:'Lumbar catheter',metin:'Draining CSF through the lumbar catheter may support spinal cord perfusion. [[K7 s. 892]]'},
      {x:434,y:416,ad:'Intrathecal CSF space',metin:'If the pressure in this space rises, spinal cord perfusion pressure falls at the same mean arterial pressure. [[K7 s. 892]]'},
      {x:410,y:332,ad:'Conus medullaris',metin:'In the drawing the tip of the conus lies above the catheter entry, and the book describes draining CSF through a lumbar catheter. [[K7 s. 892]]'},
      {x:913,y:731,ad:'Drainage reservoir and transducer',metin:'The reservoir collects the drained CSF. The aim of drainage is to lower CSF pressure. [[K7 s. 891–892]]'},
      {x:173,y:548,ad:'Aorta and segmental artery',metin:'Branches from the thoracic and abdominal aorta contribute to the blood supply of the spinal cord. [[K7 s. 891]]'}
    ]
  },
  abdomen_res: {
    dosya:'../img/klinik/04f-stent.webp', boy:1366, baslik:'Placement of the stent graft in an infrarenal aneurysm',
    noktalar:[
      {x:617,y:400,ad:'Renal arteries',metin:'The level of the graft in the drawing is schematic, and the book describes the stent being placed by catheter via the femoral artery. [[K7 s. 892]]'},
      {x:505,y:539,ad:'Stent graft body',metin:'In the diagram, the graft passes through the aneurysm. The book describes catheter-based stent placement. [[K7 s. 892]]'},
      {x:415,y:831,ad:'Iliac limbs',metin:'In the drawing the two limbs of the graft extend into the two common iliac arteries, and the detail is schematic. [[K7 s. 892]]'},
      {x:579,y:634,ad:'Excluded aneurysm sac',metin:'In the drawing the sac appears pale outside the graft, and the detail is schematic. [[K7 s. 892]]'},
      {x:234,y:1192,ad:'Right femoral artery access',metin:'The stent is usually placed using a catheter advanced via the femoral artery. [[K7 s. 892]]'}
    ]
  },
  diseksiyon: {
    dosya:'../img/klinik/04f-diseksiyon.webp', baslik:'Dissection in aortic cross-section', giris:'An intimal tear allows blood to track through the media, creating a new channel. [[K7 s. 886]]',
    noktalar:[
      {x:415,y:512,ad:'True lumen',metin:'Blood from the true lumen of the aorta can pass through the intimal tear into the vessel wall. [[K7 s. 886]]'},
      {x:765,y:510,ad:'Intimal flap',metin:'Once the intima has torn and blood advances within the media, the true lumen and the new flow path become separated from each other. [[K7 s. 886]]'},
      {x:834,y:512,ad:'False lumen',metin:'The second channel here has opened in the media layer of the aortic wall. [[K7 s. 886]]'},
      {x:722,y:232,ad:'Intimal tear',metin:'Dissection begins with a tear in the intima, and blood enters the wall through this opening. [[K7 s. 886]]'},
      {x:205,y:819,ad:'Media',metin:'Cystic medial necrosis is degeneration of this layer and predisposes many patients to dissection. [[K7 s. 886]]'},
      {x:512,y:40,ad:'Adventitia',metin:'In a pseudoaneurysm, the intima and media are torn, and only the adventitia or a clot contains the blood. [[K7 s. 887]]'}
    ]
  },
  radyal: {
    dosya:'../img/klinik/04f-radyal.webp', baslik:'Arterial line in descending thoracic aortic surgery',giris:'Because a clamp may be needed on the left subclavian artery, blood pressure is monitored from the right radial artery. [[K7 s. 890]]',
    noktalar:[
      {x:446,y:567,ad:'Right radial artery cannula',metin:'In descending thoracic aortic repair, the right radial cannula serves to monitor proximal arterial pressure. [[K7 s. 890]]'},
      {x:456,y:828,ad:'Pressure monitoring line',metin:'With unshunted clamping, the high pressure measured from this line may be accompanied by hypotension below the clamp. [[K7 s. 890]]'}
    ]
  }
};
const KL04F_NAV = [['yer','Site of the lesion'],['dis','Dissection'],['anev','Aneurysm'],['diger','Other lesions'],['ark','Ascending aorta and arch'],['toraks','Thoracic preparation'],['klemp','Clamp transitions'],['kord','Spinal cord'],['abd','Abdominal aorta and kidney'],['sonra','Recovery'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
function kl04fSekil(ad,baslik,alt = '') {
  const resim = KL04F_RESIM[ad];
  const aciklamalar = resim ? resim.noktalar.map(n => '<b>'+n.ad+'.</b> '+n.metin) : KL04F_DALLAR[ad].map(d => '<b>'+d.slice(1,4).join(' → ')+'</b> '+d[4]);
  return `<div class="viz kl04f-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl04f_${ad}">${aciklamalar.map(s => '<p>'+s+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${alt ? '<p class="viz-foot">'+alt+'</p>' : ''}</div>`;
}
SAYFALAR['dersler/klinik/04f'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 4 · Lesson 04f', baslik:'Aortic surgery: aneurysm, dissection and organ protection',
  lede:'Why may spinal cord perfusion fall while the pressure in the right radial artery rises? What change do you prepare for when the clamp is released?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL04F_NAV.map(([id,ad]) => '<button type="button" data-scroll="kl04f-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl04f-yer"><h2>First locate the lesion</h2>
<p class="intro">Open aortic surgery presents two problems at once: the clamp interrupts blood flow, and a large amount of blood may be lost during the operation. [[K7 s. 885]]</p>
${kl04fSekil('segment','Between which two boundaries do you place the lesion?', 'Segment boundaries are shown schematically. [[K7 s. 885–886]]')}
<p>The indication for aortic surgery may be dissection, aneurysm, occlusive disease, trauma or coarctation. [[K7 s. 885]] The fact that many lesions can be treated with a stent removes some of the difficulties of open surgery. [[K7 s. 885]]</p>
<ul><li><b>Above the clamp.</b> Without cardiopulmonary bypass, the left ventricle suddenly faces a high resistance, and severe hypertension, myocardial ischaemia, ventricular failure or aortic regurgitation may develop. [[K7 s. 885]]</li>
<li><b>Below the clamp.</b> Loss of spinal cord perfusion may cause paraplegia. Interruption of renal or intestinal blood flow may cause renal failure or bowel infarction, respectively. [[K7 s. 885]]</li>
<li><b>Emergency procedure.</b> In a critically ill patient, acute hypovolaemia may be accompanied by pre-existing heart, lung and kidney disease, hypertension or diabetes. [[K7 s. 885]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04f-dis"><h2>Which path does the dissection follow?</h2>
<p class="intro">Once the intima tears, blood enters the wall of the aorta, and the decision to operate depends on whether the ascending aorta is involved. [[K7 s. 886]]</p>
${kl04fSekil('diseksiyon','Find the true lumen and the path within the wall on the cross-section')}
<p>Cystic medial necrosis is a degeneration that predisposes many patients to dissection. [[K7 s. 886]] This change, which develops in inherited connective tissue disorders such as Marfan or Ehlers–Danlos syndrome, increases the risk. [[K7 s. 886]] Haemorrhage into an atheromatous plaque or the site of aortic cannulation after cardiac surgery may also be the starting point. [[K7 s. 886]]</p>
${kl04fSekil('sinif','Choose the treatment approach based on where the dissection starts and how far it extends','Stanford type A involves the ascending aorta (DeBakey I and II). Stanford type B begins distal to the left subclavian artery (DeBakey III). The diagram shows the extent of each type schematically. [[K7 s. 886]]')}
<ul><li><b>Branch orifice.</b> A dissection can occlude the orifice of any artery arising directly from the aorta. [[K7 s. 886]]</li>
<li><b>Aortic root.</b> When the root is involved, valve closure may be impaired and aortic regurgitation may develop. [[K7 s. 886]]</li>
<li><b>External rupture.</b> Opening into the pericardium may lead to cardiac tamponade, and opening into the pleura to haemothorax. [[K7 s. 886]]</li></ul>
<p>Transoesophageal echocardiography (TOE) is important both in diagnosis and in assessing the extent of the dissection. [[K7 s. 886]] Hypertension is common, and the tear is thought to propagate through haemodynamic shearing forces. [[K7 s. 886]]</p>
<p><b>As soon as the diagnosis is suspected,</b> reduction of aortic wall stress is begun in both proximal and distal dissection, and systolic pressure is usually lowered to 90–120 mmHg. [[K7 s. 886]] Intravenous nicardipine or nitroprusside is accompanied by esmolol or a longer-acting beta blocker. [[K7 s. 886]] Nitroprusside alone can increase the rate of rise of pressure (dP/dt), and beta blockade reduces the shearing force associated with this rate. [[K7 s. 886]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-anev"><h2>Diameter, pain and compression signs in aneurysm</h2>
<p class="intro">In an untreated aortic aneurysm the greatest danger is blood loss through rupture, and in the abdominal aorta diameter guides the assessment of the likelihood of rupture. [[K7 s. 887]]</p>
${kl04fSekil('anevrizma','What question do diameter and pain answer?','The thresholds on the axis are the book\'s abdominal aneurysm data, the vessel drawing is schematic, and 2.5 cm is shown as the middle of the normal range (2–3 cm). [[K7 s. 887]]')}
<p>Aneurysm is more common in the abdominal aorta than in the thoracic aorta, and the great majority of cases are due to atherosclerosis. [[K7 s. 887]] In thoracic aneurysm, cystic medial necrosis is another important cause, and syphilitic aneurysm characteristically involves the ascending aorta. [[K7 s. 887]] Connective tissue diseases and trauma also feature in the aetiology. [[K7 s. 887]]</p>
<ul><li><b>Valve and airway.</b> Root dilatation often causes aortic regurgitation, and as an upper thoracic aneurysm enlarges, the trachea or bronchi may be compressed or displaced. [[K7 s. 887]] Haemoptysis and superior vena cava syndrome may occur. [[K7 s. 887]]</li>
<li><b>Voice and difficulty with procedures.</b> Compression of the left recurrent laryngeal nerve causes hoarseness and left vocal cord paralysis. [[K7 s. 887]] Distorted anatomy may make tracheal or endobronchial intubation and internal jugular and subclavian vein cannulation difficult. [[K7 s. 887]]</li>
<li><b>Pseudoaneurysm.</b> The intima and media are torn, and the outer layer surrounding the blood is formed only by the adventitia or a blood clot. [[K7 s. 887]]</li></ul>
<p>When the anatomy allows, a lower-risk intravascular stent is preferred, and a prosthetic graft by open surgery is used less often. [[K7 s. 887]] The book gives an operative mortality of about 2–5% in a good-risk group, and above 50% if leak or rupture has occurred. [[K7 s. 887]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-diger"><h2>Distinguish occlusion, trauma and coarctation</h2>
<p class="intro">To find where blood flow is impaired, look at the bifurcation in atherosclerosis, the end of the arch in blunt trauma, and the ductus arteriosus in coarctation. [[K7 s. 887–888]]</p>
${kl04fSekil('diger','From mechanism to distinguishing feature','The blue vessel represents the pulmonary artery, and the green dashed lines show the collateral circulation. [[K7 s. 887–888]]')}
<ul><li><b>Occlusive disease.</b> Atherosclerosis is usually widespread and also affects the cerebral, coronary and renal arteries. [[K7 s. 887]] A stent or an open aortobifemoral bypass graft may be used, and proximal thromboendarterectomy may also be required. [[K7 s. 887–888]]</li>
<li><b>Trauma.</b> Both penetrating and blunt injuries can lead to massive haemorrhage and the need for emergency surgery. [[K7 s. 888]] Penetrating injury is often obvious, whereas blunt injury can be missed if it is not suspected and investigated. [[K7 s. 888]]</li>
<li><b>Diagnosis in trauma.</b> In a fall from a height or a crash in which the driver's chest strikes the steering wheel, damage ranges from a partial tear to complete transection of the aorta. [[K7 s. 888]] The most consistent initial finding is mediastinal widening on the chest X-ray, and the definitive diagnosis can be made with CT, MRI or TOE. [[K7 s. 888]]</li>
<li><b>Coarctation.</b> The preductal (infantile) type of this congenital narrowing is often accompanied by other cardiac defects. [[K7 s. 888]] In the postductal type, collaterals may develop from the internal mammary, subscapular and lateral thoracic arteries to the intercostal arteries. [[K7 s. 888]]</li>
<li><b>Postductal findings.</b> Hypertension in the upper body is usually present, and left ventricular failure may accompany it. [[K7 s. 888]] Enlarged intercostal collaterals may cause rib notching on the chest X-ray. [[K7 s. 888]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04f-ark"><h2>Preparation for ascending aortic and arch repair</h2>
<p class="intro">In the ascending aorta, a prolonged clamp time and large blood loss, and in the arch, protection of the brain during circulatory arrest, determine the anaesthetic plan. [[K7 s. 889]]</p>
${kl04fSekil('proksimal','Bypass and protection plan by surgical site','The bypass circuit is schematic: venous blood passes to the reservoir, through the pump and oxygenator, and returns to the patient via the arterial cannula. The book mentions only the target of 15 °C and a flat EEG, and the 37 °C starting point and cooling curve are schematic. [[K7 s. 889]]')}
<ul><li><b>Monitoring and bleeding.</b> Anaesthetic management is similar to that for other cardiac procedures using CPB, and TOE is especially valuable. [[K7 s. 889]] Epsilon-aminocaproic acid or tranexamic acid may reduce blood loss. [[K7 s. 889]] <a href="#/dersler/klinik/04b">Perioperative TOE and monitoring</a></li>
<li><b>Choice of cannula.</b> Choose the side of the radial artery cannula according to the likelihood that a clamp will be placed on the subclavian or brachiocephalic artery. [[K7 s. 889]] In dissection, the arterial cannula through which CPB returns blood to the patient is placed in the femoral artery. [[K7 s. 889]]</li>
<li><b>Pressure and rate.</b> Pressure can be adjusted precisely with nicardipine or nitroprusside, and beta blockade is also given in dissection. [[K7 s. 889]] Bradycardia is avoided because it worsens any accompanying aortic regurgitation. [[K7 s. 889]]</li>
<li><b>Arch and brain.</b> The book describes cooling to 15 °C and a drug infusion to maintain an isoelectric EEG. [[K7 s. 889]] Methylprednisolone or dexamethasone, mannitol and phenytoin are also often used, but the evidence for the efficacy of these drug regimens is extremely limited. [[K7 s. 889]]</li>
<li><b>Rewarming.</b> A long rewarming time probably contributes to the excess blood loss often seen after CPB. [[K7 s. 889]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04f-toraks"><h2>Monitoring and surgical access in the descending thoracic aorta</h2>
<p class="intro">The descending aorta is reached through a left thoracotomy, and since the left subclavian artery may also need to be clamped, the right radial artery is chosen for arterial pressure. [[K7 s. 889–890]]</p>
${kl04fSekil('radyal','Where is the pressure proximal to the clamp monitored?','The pressure traces are schematic and show no numerical values. [[K7 s. 890]]')}
${kl04fSekil('radyal_res', KL04F_RESIM.radyal_res.baslik)}
<p>If the lesion is confined to the descending thoracic aorta, a left thoracotomy can be performed without CPB. [[K7 s. 889–890]] The surgeon may simply clamp and repair, or place a temporary heparin-coated shunt between the apex of the left ventricle and the femoral artery. [[K7 s. 889–891]] The other option is partial bypass from the right atrium to the femoral artery, and in a suitable case a stent can avoid a complex open procedure. [[K7 s. 890]]</p>
<ul><li><b>Surgical field.</b> If the lesion extends into the abdominal aorta, a thoracoabdominal incision is needed, and one-lung ventilation markedly facilitates surgical exposure. [[K7 s. 890]] A double-lumen tube, or a standard tracheal tube with a bronchial blocker, may be required, and with distorted anatomy correct positioning can be difficult even with a fibreoptic bronchoscope. [[K7 s. 890]]</li>
<li><b>Preparing for blood loss.</b> Adequate venous access and intraoperative monitoring are critical, and several wide-bore 14 G intravenous catheters, preferably with a blood warmer, are useful. [[K7 s. 890]]</li>
<li><b>Blood salvage.</b> A cell salvage device is routinely used for autotransfusion, a prophylactic antifibrinolytic may be useful, and TOE is frequently added to monitoring. [[K7 s. 890]]</li></ul>
<p><a href="#/dersler/fizik/06b">See how an arterial line measures pressure.</a></p></section>

<section class="wrap blk ders-sec" id="kl04f-klemp"><h2>What changes when the clamp is applied and removed?</h2>
<p class="intro">Applying the thoracic clamp makes it harder for the ventricle to eject blood forward, and the greatest circulatory instability is seen after the clamp is removed. [[K7 s. 890]]</p>
${kl04fSekil('klemp','Follow the pressure on both sides of the clamp and the ventricular response', 'The traces are schematic, and the dashed line shows the pre-clamp level. The book gives no numerical values. [[K7 s. 890]]')}
<p><b>Before clamping.</b> If ventricular function is good, deepening anaesthesia just beforehand may be useful, and a vasodilator infusion is often needed to prevent an excessive rise in pressure. [[K7 s. 890]] The more distal the clamp, the milder its haemodynamic effect, and a shunt and partial bypass also reduce the load. [[K7 s. 890]]</p>
<p><b>During cross-clamping.</b> In patients with pre-existing ventricular dysfunction or coronary artery disease, acute left ventricular failure and myocardial ischaemia may develop, and existing aortic regurgitation may worsen. [[K7 s. 890]]</p>
<ul><li><b>When the clamp is released.</b> Severe hypotension may, more rarely, be accompanied by hyperkalaemia. [[K7 s. 890]]</li>
<li><b>Acidosis.</b> The book reports that sodium bicarbonate is often given both prophylactically and for severe metabolic acidosis (pH &lt;7.20) that persists together with hypotension. [[K7 s. 890–891]]</li>
<li><b>Massive transfusion.</b> If symptomatic hypocalcaemia develops after citrated blood products, calcium chloride may be required. [[K7 s. 891]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04f-kord"><h2>Protect the pressure gradient that perfuses the spinal cord</h2>
<p class="intro">Spinal cord perfusion pressure is found by subtracting CSF pressure from mean arterial pressure. [[K7 s. 892]]</p>
${kl04fSekil('kord','Which change narrows the perfusion gradient?', 'MAP denotes mean arterial pressure, CSF cerebrospinal fluid, SCPP spinal cord perfusion pressure, and the column heights are schematic. The Adamkiewicz origin percentages are from the book. [[K7 s. 891–892]]')}
${kl04fSekil('kord_res', KL04F_RESIM.kord_res.baslik)}
<p>After thoracic clamping, transient neurological deficit is reported in 11% and paraplegia in 6%. [[K7 s. 891]] A clamp time of more than 30 minutes, extensive surgical dissection and emergency surgery increase the risk. [[K7 s. 891]]</p>
<ul><li><b>Classic examination findings.</b> In anterior spinal artery syndrome, motor function and pinprick sensation are lost, while vibration and proprioception are preserved. [[K7 s. 891]]</li>
<li><b>Variable blood supply.</b> The spinal cord receives blood from the vertebral arteries and from the thoracic and abdominal aorta, with one anterior and two posterior arteries running down the cord. [[K7 s. 891]] In the upper thoracic region, intercostal arteries contribute to both the anterior and posterior systems. [[K7 s. 891]] <a href="#/dersler/anatomi/03c">Anatomy of the spinal cord and meninges</a></li>
<li><b>Artery of Adamkiewicz.</b> The single large thoracolumbar artery that supplies the anterior spinal artery in the lower thoracic and lumbar cord cannot be identified in every person. [[K7 s. 891]] When present, it almost always arises on the left, and may be injured by surgical dissection or have its flow interrupted by the aortic clamp. [[K7 s. 891]]</li></ul>
<table class="kl04f-tablo"><caption>Level of origin of the artery of Adamkiewicz from the aorta [[K7 s. 891]]</caption><thead><tr><th scope="col">Origin</th><th scope="col">Reported distribution</th></tr></thead><tbody><tr><th scope="row">T5–T8</th><td>15% [[K7 s. 891]]</td></tr><tr><th scope="row">T9–T12</th><td>60% [[K7 s. 891]]</td></tr><tr><th scope="row">L1–L2</th><td>25% [[K7 s. 891]]</td></tr></tbody></table>
<p>The variability of the vessels makes it hard to predict the onset and type of deficit. [[K7 s. 891]] Monitoring of motor and somatosensory evoked potentials may be useful, and the most important factors in preventing paraplegia are surgical technique and speed. [[K7 s. 891]]</p>
<p>A temporary heparin-coated shunt, or partial CPB with hypothermia, maintains distal perfusion and reduces the incidence of paraplegia, hypertension and ventricular failure. [[K7 s. 891]] The heparinisation required in partial CPB increases blood loss, whereas a heparin-coated apico-femoral shunt does not require systemic heparin. [[K7 s. 891]]</p>
<p>Methylprednisolone, mild hypothermia, mannitol and CSF drainage are other approaches that may protect the spinal cord. [[K7 s. 891–892]] When treating hypertension above the clamp, an excessive fall in pressure below it may compromise spinal cord perfusion. [[K7 s. 892]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-abd"><h2>Clamp level and renal risk in the abdominal aorta</h2>
<p class="intro">Very little change in the circulation when an infrarenal clamp is applied does not mean that renal blood flow is preserved. [[K7 s. 892–893]]</p>
${kl04fSekil('abdomen','From the procedure to the clamp level and organ effect','Clamp levels are named relative to the coeliac and renal arteries, and the drawing is schematic. [[K7 s. 892–893]]')}
${kl04fSekil('abdomen_res', KL04F_RESIM.abdomen_res.baslik)}
<p>In open surgery the aorta can be reached via an anterior transperitoneal or an anterolateral retroperitoneal approach. [[K7 s. 892]] Heparin is usually given before clamping, and invasive pressure monitoring can be performed using either upper limb. [[K7 s. 892]]</p>
<ul><li><b>Fluid requirement.</b> A large incision and extensive retroperitoneal dissection raise fluid requirements above the amount explained by blood loss. [[K7 s. 892–893]] Replacement can be guided by central venous pressure or, preferably, by non-invasive stroke volume monitoring or TOE. [[K7 s. 893]]</li>
<li><b>Acute kidney failure.</b> Emergency procedures, prolonged clamp time and long periods of hypotension increase the risk, and those with pre-existing kidney disease are particularly susceptible. [[K7 s. 892]] The renal flow reduced by an infrarenal clamp may contribute to postoperative renal failure. [[K7 s. 893]]</li>
<li><b>Limits of drugs.</b> Mannitol infusion 0.5 g/kg before the clamp, furosemide and fenoldopam or low-dose dopamine have been tried, and there is no convincing evidence that renal outcomes improve. [[K7 s. 892]] Epidural anaesthesia or blockade of the renin–angiotensin system does not prevent the fall in renal flow with an infrarenal clamp. [[K7 s. 893]]</li>
<li><b>Analgesia and anticoagulation.</b> In some centres, adding continuous epidural anaesthesia to general anaesthesia reduces the general anaesthetic requirement and provides effective postoperative analgesia. [[K7 s. 893]] With systemic heparinisation, the concern is paraplegia due to epidural haematoma. [[K7 s. 893]]</li></ul>
<p>In the studies cited by the book, no increase in the risk of neuraxial haematoma was found when the catheter was inserted atraumatically with sufficient time before heparinisation and removed after anticoagulation had been reversed. [[K7 s. 893]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-sonra"><h2>Ventilation and monitoring after repair</h2>
<p class="intro">After open thoracic repair most patients remain intubated, and in initial care keeping the circulation stable and monitoring for bleeding take priority. [[K7 s. 893]]</p>
${kl04fSekil('derlenme','Choose the repair performed and compare ventilation expectations','The durations are the ranges given in the book. [[K7 s. 893]]')}
<p>After open surgery of the ascending aorta, arch or thoracic aorta, mechanical ventilation usually lasts 1–24 hours. [[K7 s. 893]] In open abdominal procedures extubation is possible at the end of surgery, whereas a stent patient may not need intubation from the outset. [[K7 s. 893]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl04f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04f-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl04f-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><span class="tag clin">Case opening</span><p>In descending thoracic aortic repair no shunt is used, and there is a clamp above and below the lesion. [[K7 s. 890]] As the surgeon is about to remove the clamp, what circulatory change do you expect and how do you prepare?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>First I explain what the right radial pressure shows: hypertension above the clamp and hypotension below it are possible. [[K7 s. 890]]</li>
<li>The most unstable period is after release: afterload falls, and blood loss and vasodilatation from acidic metabolites returning from ischaemic tissue further lower blood pressure. [[K7 s. 890]]</li>
<li>I administer a fluid load, reduce anaesthetic depth, plan partial or slow release with the surgeon, and give a vasopressor bolus if needed. [[K7 s. 890–891]]</li>
<li>I consider the possibility of hyperkalaemia, severe metabolic acidosis persisting with hypotension, and symptomatic hypocalcaemia after massive citrated transfusion. [[K7 s. 890–891]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Draw both sides of the clamp, use separate arrows to show how pressure changes on each side during clamping, and explain the three factors that lower systemic pressure on release. [[K7 s. 890]]</div>
<h3>Follow-up questions</h3><ul><li>Which motor and sensory findings suggest anterior spinal artery syndrome? [[K7 s. 891]]</li><li>Which pressure gradient can CSF drainage change? [[K7 s. 892]]</li><li>Why do mild haemodynamic changes after an infrarenal clamp not offer reassurance for the kidney? [[K7 s. 892–893]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl04f-ozet"><h2>Summary</h2><ul class="ozet">
<li>In dissection, involvement of the ascending aorta determines the direction of treatment, and reduction of wall stress is begun as soon as the diagnosis is suspected. [[K7 s. 886]]</li>
<li>When the clamp is applied, cardiac afterload rises, and preparation for hypotension is needed on release. [[K7 s. 890]]</li>
<li>Distal arterial pressure and CSF pressure together determine spinal cord perfusion, and renal blood flow may fall even with an infrarenal clamp. [[K7 s. 892–893]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="04f"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/04e">← Paediatric cardiac surgery, heart transplantation and pericardial disease</a><a href="#/dersler/klinik/04g">Next: Cardiac NORA, carotid surgery and cardioversion →</a></nav></section>`
};
