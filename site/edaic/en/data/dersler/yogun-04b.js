VERI.sorular = VERI.sorular || {};
VERI.sorular['yb04b-1'] = {
  no:1, kok:'Reversible causes of oliguria', kagit:'Paper B · Intensive care', kaynak:'[[K7 s. 2474–2477]]',
  onermeler:[
    {t:'In postrenal azotaemia, urinary sodium is always low.',d:false,n:'Urine composition varies with the degree and duration of obstruction. [[K7 s. 2476]]'},
    {t:'A marked rise in venous pressure can cause renal hypoperfusion.',d:true,n:'A fall in arterial pressure, a rise in venous pressure or renal vasoconstriction can reduce perfusion. [[K7 s. 2474–2475]]'},
    {t:'Bladder catheterisation is the definitive treatment for ureteric obstruction.',d:false,n:'Ureteric obstruction requires drainage with a stent or nephrostomy. [[K7 s. 2476]]'},
    {t:'Diuretic therapy invalidates the assessment of tubular function based on urinary sodium.',d:true,n:'Diuretics increase urinary sodium excretion. [[K7 s. 2477]]'},
    {t:'When serum creatinine is rising, measured creatinine clearance reliably indicates the residual glomerular filtration rate.',d:false,n:'When serum creatinine is rising, measured creatinine clearance may underestimate the degree of renal impairment. [[K7 s. 2477]]'}
  ]
};
VERI.sorular['yb04b-2'] = {
  no:2, kok:'Cause and course in acute kidney injury', kagit:'Paper B · Intensive care', kaynak:'[[K7 s. 2478–2480]]',
  onermeler:[
    {t:'Contrast agents can also cause direct vasoconstriction within the kidney.',d:true,n:'The book considers this effect possible for contrast agents, amphotericin B and ciclosporin. [[K7 s. 2478]]'},
    {t:'In non-oliguric injury, urinary sodium is usually higher than in the oliguric form.',d:false,n:'In the non-oliguric form, urinary sodium is usually lower. [[K7 s. 2479]]'},
    {t:'Back-leak from a damaged tubule can lead to reabsorption of urea.',d:true,n:'Creatinine, urea and other nitrogenous wastes can pass back through damaged epithelium. [[K7 s. 2479]]'},
    {t:'Injury due to glomerulonephritis may respond to glucocorticoids.',d:true,n:'This possibility is noted in glomerulonephritis and vasculitis. [[K7 s. 2480]]'},
    {t:'In oliguric injury, routine diuretics reduce the need for dialysis.',d:false,n:'The meta-analysis cited showed no reduction in the need for dialysis. [[K7 s. 2479]]'}
  ]
};
VERI.sorular['yb04b-3'] = {
  no:3, kok:'The uraemic intensive care patient and the systemic response', kagit:'Paper B · Intensive care', kaynak:'[[K7 s. 2480–2484]]',
  onermeler:[
    {t:'The superiority of continuous therapy over intermittent haemodialysis has been shown in clinical studies.',d:false,n:'Comparative studies have not shown the superiority of the continuous technique. [[K7 s. 2480–2481]]'},
    {t:'Excessive fluid removal can worsen kidney injury.',d:true,n:'Hypotension during dialysis or removal of more fluid than necessary can aggravate the injury. [[K7 s. 2480]]'},
    {t:'Patients may receive 1–1.5 g/kg of protein per day, particularly during continuous renal replacement therapy.',d:true,n:'The book endorses nutritional support for uraemic patients and this protein intake particularly during continuous therapy. [[K7 s. 2481]]'},
    {t:'Pancreatitis can lead to a systemic inflammatory response without infection.',d:true,n:'In the book\'s relationship diagram, pancreatitis is an example of a non-infectious cause. [[K7 s. 2481]]'},
    {t:'Lipid A is responsible for the toxic effect of Gram-negative endotoxin.',d:true,n:'Lipid A is the toxic component of lipopolysaccharide and can affect almost every organ. [[K7 s. 2484]]'}
  ]
};

// Her seçenek, şekildeki neden–bulgu–sonuç yolunu ve altındaki okumayı birlikte değiştirir.
const YB04B_YOLLAR = {
  per: [
    ['Perfusion pressure','Arterial pressure ↓ or venous pressure ↑','Blood flow to the kidney falls','Correct abnormalities in circulating volume, cardiac output and blood pressure','Hypovolaemia, low cardiac output, hypotension and abdominal compartment syndrome can reduce renal perfusion. [[K7 s. 2474–2475]]'],
    ['Vascular resistance','Neural, humoral or drug effect','Renal vascular resistance rises','Remove the cause of the rise in resistance','Renal vasoconstriction can cause hypoperfusion, and thromboembolism is also among the causes of raised resistance. [[K7 s. 2474–2475]]'],
    ['Preservation of glomerular filtration','Prostacyclin, PGE₂ and nitric oxide','Intrarenal angiotensin II effect','Glomerular filtration may be preserved','In a patient dependent on these compensatory pathways, giving a cyclo-oxygenase (COX) inhibitor or an angiotensin-converting enzyme (ACE) inhibitor can precipitate acute kidney injury. [[K7 s. 2475]]']
  ],
  post: [
    ['Bladder outlet','Fullness of the bladder','Percussion or bedside ultrasound','Bladder catheter or cystostomy','If the bladder outlet is obstructed, catheterisation or suprapubic cystostomy can drain the urine. [[K7 s. 2476]]'],
    ['Ureters','Bilateral ureteric obstruction','Dilatation proximal to the obstruction','Ureteric stent or nephrostomy','Stones on both sides on an abdominal radiograph are a clue. [[K7 s. 2476]] Showing dilatation of the urinary tract above the obstruction on imaging confirms the diagnosis. [[K7 s. 2476]]']
  ],
  fena: [
    ['Oliguria · <1%','Filtered sodium is retained','FENa <1%','Consistent with prerenal azotaemia','In oliguria, a low fractional excretion of sodium (FENa) suggests a tubule with preserved concentrating ability. [[K7 s. 2476–2477]]'],
    ['Non-oliguria · 1–3%','Urine volume may be preserved','FENa 1–3%','May be seen in non-oliguric injury','This range can be seen in non-oliguric acute kidney injury. [[K7 s. 2477]]'],
    ['Oliguria · >3%','Excretion of filtered sodium rises','FENa >3%','Typical pattern in oliguric injury','In oliguric acute kidney injury, FENa typically exceeds 3%. [[K7 s. 2477]]'],
    ['Use of diuretics','Urinary sodium excretion rises','Sodium-based indices are affected','Cannot be used to assess tubular function','When a diuretic has been taken, tubular injury cannot be inferred from a high FENa. [[K7 s. 2477]]']
  ],
  hasar: [
    ['Vessel','Inadequate oxygen delivery','Narrowing of the afferent arteriole','Glomerular filtration may fall','Reduced glomerular permeability and increased vascular permeability may both be seen in the same injury process. [[K7 s. 2479]]'],
    ['Inflammation','Endothelial injury','Change in coagulation and inflammation','Filtration may be impaired','Inflammation, leucocyte activation and changes in coagulation can contribute to the fall in filtration. [[K7 s. 2479]]'],
    ['Tubule','Direct epithelial damage','Tubular obstruction or back-leak','Nitrogenous wastes may be reabsorbed','Creatinine, urea and other nitrogenous wastes in the filtrate can pass back through the damaged tubular wall. [[K7 s. 2479]]']
  ],
  hacim: [
    ['Anuria','<100 mL/day','Anuric AKI','Very low daily urine volume','The daily volume the book gives for anuria is below 100 mL. [[K7 s. 2479]]'],
    ['Oliguria','<400 mL/day','Oliguric AKI','Read the sodium index in context','In oliguric AKI, the daily volume is below 400 mL and FENa typically exceeds 3%. [[K7 s. 2477–2479]]'],
    ['Non-oliguria','>400 mL/day','Non-oliguric AKI','Injury despite preserved volume','AKI can occur even when daily urine volume exceeds 400 mL, and this form may account for up to half of cases. [[K7 s. 2479]]']
  ],
  destek: [
    ['Hyponatraemia','Serum sodium low','Restrict water intake','Monitor fluid therapy by weight','Water restriction can correct hyponatraemia, and daily weighing guides fluid therapy. [[K7 s. 2480]]'],
    ['Hyperkalaemia','Serum potassium high','Assess the need for drugs','Calcium gluconate or glucose–insulin','The book also lists an ion-exchange resin such as sodium polystyrene sulfonate, or sodium bicarbonate, among the options when needed. [[K7 s. 2480]]'],
    ['Acidosis','Metabolic acidosis','Serum bicarbonate <15 mEq/L','Bicarbonate may be needed','In metabolic acidosis, sodium bicarbonate therapy may be needed when serum bicarbonate falls below 15 mEq/L. [[K7 s. 2480]]'],
    ['Hyperphosphataemia','Serum phosphate high','Restrict dietary phosphate','Use a phosphate binder','Aluminium hydroxide, calcium carbonate and calcium acetate are the phosphate binders given in the book. [[K7 s. 2480]]']
  ],
  sepsis: [
    ['Infection','Disease caused by a microorganism','Systemic response to infection','Bacteraemia is not required for sepsis','Bacteraemia, fungaemia, viraemia and parasitaemia belong on the infection side of the diagram. [[K7 s. 2481]]'],
    ['Sterile stimulus','Trauma, burns or pancreatitis','Systemic inflammatory response','Similar clinical picture','Non-infectious conditions can also produce the findings of the systemic inflammatory response syndrome (SIRS). [[K7 s. 2481]]'],
    ['Prolonged response','Severe or prolonged inflammation','Widespread organ dysfunction','Sepsis with ≥2 organs involved: MODS','In the book\'s historical classification, dysfunction of at least two organs due to sepsis is called multiple organ dysfunction syndrome (MODS). [[K7 s. 2483]]']
  ]
};
// Dal okumaları, bileşen yüklenemediğinde de sayfa metninde kalır.
const yb04bGuvenli = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const yb04bSekil = (id,baslik,metin) => {
  const dallar = YB04B_YOLLAR[id] || [];
  const okuma = dallar.map(([ad,girdi,bulgu,sonuc,aciklama]) =>
    `<p><b>${yb04bGuvenli(ad)}</b> · ${yb04bGuvenli([girdi,bulgu,sonuc].join(' → '))} ${aciklama.match(/\[\[K7 [^\]]+\]\]$/)[0]}<br>${aciklama}</p>`
  ).join('');
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb04b_${id}">${okuma || metin}</div><p class="viz-cap" aria-live="polite"></p></div>`;
};
const yb04bNav = [
  ['per','Perfusion'],['post','Obstruction'],['idrar','Urinary indices'],['hasar','Origin of the injury'],
  ['destek','Supportive therapy'],['replasman','Renal replacement therapy'],['sepsis','Systemic response'],['p1','Part I'],['p2','Part II'],['ozet','Summary']
];
SAYFALAR['dersler/yogun/04b'] = {
  grup:'dersler', eyebrow:'Intensive care · Chapter 4 · Lesson 04b', baslik:'Azotaemia and acute kidney injury',
  lede:'When urine output falls, which finding suggests a perfusion problem and which suggests obstruction? How do you interpret urinary indices and renal replacement options in tubular injury?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${yb04bNav.map(([id,ad])=>`<button type="button" data-scroll="yb04b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb04b-per"><h2>Prerenal azotaemia: when renal blood flow falls</h2>
<p class="intro">Prerenal azotaemia arises from inadequate renal perfusion and, if untreated, progresses to acute kidney injury (AKI). [[K7 s. 2474]]</p>
${yb04bSekil('per','Which mechanism is reducing blood flow?')}
<p>Arterial perfusion pressure may fall, venous pressure may rise markedly, or the renal vessels may constrict. [[K7 s. 2474–2475]] The clinical setting suggests a prerenal cause, and urinary indices help to confirm this assessment. [[K7 s. 2475]]</p>
<ul><li><b>Assess blood flow.</b> Hypovolaemia, low cardiac output, hypotension and abdominal compartment syndrome can reduce perfusion. [[K7 s. 2475]] A rise in vascular resistance may have a neural, humoral, pharmacological or thromboembolic cause. [[K7 s. 2475]]</li>
<li><b>Recognise the compensatory response.</b> When pressure falls, noradrenaline, angiotensin II and vasopressin are released. [[K7 s. 2475]] Skin, muscle and splanchnic vessels constrict while salt and water are retained. [[K7 s. 2475]] Prostacyclin, prostaglandin E₂ and nitric oxide produced in the kidney, together with the intrarenal action of angiotensin II, help to maintain filtration. [[K7 s. 2475]]</li>
<li><b>Review the drugs.</b> In marked prerenal azotaemia, giving a COX inhibitor such as ketorolac for postoperative pain, or using an ACE inhibitor, can precipitate AKI. [[K7 s. 2475]]</li>
<li><b>Correct the cause.</b> Correct the intravascular volume deficit, improve cardiac function, restore normal blood pressure and reverse the increase in renal vascular resistance. [[K7 s. 2475]]</li></ul>
<p>Related lessons · <a href="#/dersler/fizyoloji/67">Renal blood flow</a> · <a href="#/dersler/fizyoloji/68">Filtration and reabsorption</a> · <a href="#/dersler/klinik/13b">Hepatorenal syndrome</a></p></section>
<section class="wrap blk ders-sec" id="yb04b-post"><h2>Postrenal azotaemia: where is the obstruction?</h2>
<p class="intro">For urinary tract obstruction to cause oliguria or anuria with azotaemia, urine flow from both kidneys must generally be obstructed. [[K7 s. 2476]]</p>
${yb04bSekil('post','Where is the dilatation in bilateral ureteric obstruction?')}
<ul><li><b>Lower urinary tract.</b> The urethra or bladder outlet may be obstructed, and a neurogenic bladder can also cause an outlet problem. [[K7 s. 2475]] The upper border of a distended bladder can be detected by percussion, or a full bladder can be seen on bedside ultrasound. [[K7 s. 2476]]</li>
<li><b>Inside the ureter.</b> Bilateral obstruction may be due to stones, tumour, clot or papillary necrosis. [[K7 s. 2475–2476]]</li>
<li><b>Outside the ureter.</b> Abdominal or pelvic tumour, retroperitoneal fibrosis, or ligation of the ureter during surgery can obstruct flow. [[K7 s. 2476]]</li></ul>
<p>Complete obstruction leads to AKI and eventually renal failure, while prolonged partial obstruction leads to chronic dysfunction. [[K7 s. 2476]] When an acute obstruction is recognised and relieved quickly, renal function usually returns to normal and postobstructive diuresis is often seen. [[K7 s. 2476]]</p></section>
<section class="wrap blk ders-sec" id="yb04b-idrar"><h2>Urinary indices: can the tubule retain sodium?</h2>
<p class="intro">In prerenal azotaemia the tubule can still concentrate urine, so urinary sodium is low and the urine/serum creatinine ratio is high. [[K7 s. 2476]]</p>
${yb04bSekil('fena','How do oliguria and a drug history change the interpretation of FENa?')}
<p><b>Fractional excretion of sodium</b> is the percentage of filtered sodium excreted in the urine and helps with the differential diagnosis, especially in oliguria. [[K7 s. 2476–2477]]</p>
<p class="yb04b-formul">FENa (%) = 100 × (urine Na / serum Na) ÷ (urine creatinine / serum creatinine). [[K7 s. 2477]]</p>
<p><b>The renal failure index</b> is found by dividing urinary sodium by the urine/plasma creatinine ratio and is a sensitive indicator of failure. [[K7 s. 2477]]</p>
<table class="yb04b-tablo"><caption>Prerenal and renal patterns in a urine sample · K7 Table 57–2</caption><thead><tr><th scope="col">Measurement</th><th scope="col">Prerenal</th><th scope="col">Renal</th></tr></thead><tbody>
${[
  ['Specific gravity','>1,018','<0.012* in print'],['Osmolality (mmol/kg)','>500','<350'],['Urine/plasma urea nitrogen','>8','<3'],
  ['Urine/plasma creatinine','>40','<20'],['Urinary sodium (mEq/L)','<10','>40'],['FENa (%)','<1','>3'],['Renal failure index','<1','>1']
].map(([ad,pre,ren])=>`<tr><th scope="row">${ad}</th><td>${yb04bGuvenli(pre)}</td><td>${yb04bGuvenli(ren)} [[K7 s. 2477]]</td></tr>`).join('')}
</tbody></table>
<p>*The value in the renal specific gravity cell appears in this form in the print edition. [[K7 s. 2477]]</p>
<div class="note plain"><b>Atlas note.</b> The book gives renal specific gravity as &lt;0.012. [[K7 s. 2477]] This is a printing error; the correct value is &lt;1.012.</div>
<p><b>Why is there no postrenal column?</b> For all seven indices in the table, the postrenal value is variable, because urine composition depends on the duration and severity of the obstruction. [[K7 s. 2476–2477]] Examination and imaging complement urinalysis. [[K7 s. 2476]]</p>
<p><b>Two interpretation traps.</b> When a diuretic increases sodium excretion, sodium-based indices cannot be used to assess tubular function. [[K7 s. 2477]] In intrinsic disease that mainly involves the vessels or glomerulus, tubular function may be preserved and the results can mimic prerenal azotaemia. [[K7 s. 2477]]</p>
<p>A measured creatinine clearance allows estimation of the residual glomerular filtration rate, but if serum creatinine is still rising it may underestimate the degree of impairment. [[K7 s. 2477]] <a href="#/dersler/klinik/11a">Assessment of renal function</a></p></section>
<section class="wrap blk ders-sec" id="yb04b-hasar"><h2>From ischaemia to tubular injury</h2>
<p class="intro">Up to 50% of AKI cases follow major trauma or surgery, and ischaemia or nephrotoxins play a part in most cases. [[K7 s. 2478]]</p>
${yb04bSekil('hasar','From inadequate oxygen delivery to loss of filtration')}
<p>The kidney's high metabolic rate and its ability to concentrate toxic substances may explain its vulnerability to injury. [[K7 s. 2479]] Inadequate oxygen delivery is a possible initiating event, and both the vascular endothelium and the tubular epithelium may be affected. [[K7 s. 2479]]</p>
<h3>Which exposures do you look for in the history?</h3>
<ul><li><b>Ischaemia.</b> Hypotension, hypovolaemia, low output or abdominal compartment syndrome can cause renal ischaemia. [[K7 s. 2478]] The term acute tubular necrosis is also used for ischaemic AKI. [[K7 s. 2478]] It is seen more often after open abdominal aortic aneurysm resection, cardiac surgery with cardiopulmonary bypass, and operations to relieve obstructive jaundice. [[K7 s. 2478]]</li>
<li><b>Drugs and contrast.</b> The commonly implicated exogenous nephrotoxins are aminoglycosides, amphotericin B, radiographic contrast agents, ciclosporin and cisplatin. [[K7 s. 2478]] Methotrexate is also among the nephrotoxic chemotherapeutic agents. [[K7 s. 2478]] Amphotericin B, contrast and ciclosporin can also cause direct intrarenal vasoconstriction. [[K7 s. 2478]]</li>
<li><b>Anti-inflammatory drugs.</b> Non-steroidal anti-inflammatory drugs suppress prostaglandin synthesis, remove vasodilator support and may lead to unopposed vasoconstriction in some patients. [[K7 s. 2478]]</li>
<li><b>Pigments.</b> Haemoglobin released in intravascular haemolysis, and myoglobin released in rhabdomyolysis after crush injury or burns, are potent nephrotoxins. [[K7 s. 2478]]</li>
<li><b>Crystals and other agents.</b> Uric acid, oxalate and sulfonamides can form crystals within the tubule. [[K7 s. 2478–2479]] Heavy metal poisoning, organic solvents and myeloma protein are also on the list. [[K7 s. 2479]]</li>
<li><b>Intrinsic disease and predisposition.</b> Glomerular disease and interstitial nephritis are intrinsic causes. [[K7 s. 2479]] Pre-existing impaired renal function, advanced age, atherosclerotic vascular disease, diabetes and dehydration predispose to AKI. [[K7 s. 2478]]</li></ul>
<h3>What does the daily urine volume tell you?</h3>
${yb04bSekil('hacim','Which definition applies for a given urine volume?')}
<p class="viz-foot">The fluid level in the container is a representative example for each class. [[K7 s. 2479]] The anuria threshold lies within the oliguria range. [[K7 s. 2479]]</p>
<ul><li><b>Non-oliguric AKI.</b> Urine volume is >400 mL/day. This form accounts for up to 50% of cases. Urinary sodium is generally lower than in oliguric patients. [[K7 s. 2479]]</li>
<li><b>Oliguric AKI.</b> The book defines AKI as oliguric when daily urine volume is &lt;400 mL. [[K7 s. 2479]]</li>
<li><b>Anuric AKI.</b> This is the definition used when daily volume is &lt;100 mL. [[K7 s. 2479]]</li></ul>
<p>It has been thought that converting oliguria to the non-oliguric form with mannitol, furosemide, "renal-dose" dopamine (1–2 µg/kg/min) or fenoldopam might prevent tubular obstruction. [[K7 s. 2479]] In the studies the book cites, increased mortality was observed in those given diuretics, and the meta-analysis showed no reduction in mortality or in the need for dialysis. [[K7 s. 2479]] Routine diuretics are not recommended for this purpose. [[K7 s. 2479]]</p></section>

<section class="wrap blk ders-sec" id="yb04b-destek"><h2>Choosing supportive therapy based on clinical findings</h2>
<p class="intro">AKI accounts for about 15% of intensive care admissions, is associated with high mortality and high costs of care, and is treated mainly with supportive measures. [[K7 s. 2480]]</p>
<table class="tbl yb04b-tablo"><caption>Supportive therapy by finding</caption><thead><tr><th scope="col">Finding</th><th scope="col">Approach</th></tr></thead><tbody>
${YB04B_YOLLAR.destek.map(([ad,girdi,bulgu,sonuc,aciklama])=>`<tr><th scope="row">${ad}</th><td>${yb04bGuvenli(bulgu)} · ${yb04bGuvenli(sonuc)}. ${aciklama}</td></tr>`).join('')}
</tbody></table>
${yb04bSekil('destek','How does water volume change sodium concentration?')}
<ul><li><b>Daily plan.</b> In oliguria or anuria, restrict fluid, sodium, potassium and phosphorus intake, and monitor the fluid plan by daily weight. [[K7 s. 2480]]</li>
<li><b>Cause-specific treatment.</b> Injury due to glomerulonephritis or vasculitis may respond to glucocorticoids. [[K7 s. 2480]] Diuretics have a place in the usual indications such as volume overload or rhabdomyolysis. [[K7 s. 2480]]</li>
<li><b>Drug dosing.</b> Adjust the dose of renally excreted drugs according to the estimated glomerular filtration rate or the measured creatinine clearance. [[K7 s. 2480]]</li></ul>
<p>Related lessons · <a href="#/dersler/fizyoloji/69">Water and electrolyte balance</a> · <a href="#/dersler/fizyoloji/70">Acid–base physiology</a> · <a href="#/dersler/klinik/11b">Systemic effects of renal failure</a></p></section>

<section class="wrap blk ders-sec" id="yb04b-replasman"><h2>Renal replacement and nutrition in uraemia</h2>
<p class="intro">Renal replacement therapy can be used to prevent or treat uraemic complications. [[K7 s. 2480]]</p>
${yb04bSekil('kateter','Vascular access: double-lumen catheter','For renal replacement therapy, a double-lumen catheter is usually placed in the internal jugular, subclavian or femoral vein. [[K7 s. 2480]]')}
<p><b>Does starting dialysis early speed recovery?</b> Although high morbidity and mortality suggest early dialysis, dialysis does not appear to speed renal recovery. [[K7 s. 2480]] Developing hypotension or removing more fluid than necessary can worsen kidney injury. [[K7 s. 2480]]</p>
<ul><li><b>The patient who cannot tolerate intermittent therapy.</b> Because of concern that hypotension during intermittent haemodialysis may sustain the injury, continuous renal replacement therapy (CRRT) has been used in critically ill uraemic patients who cannot tolerate the haemodynamic effects. [[K7 s. 2480]]</li>
<li><b>Method and range of use.</b> Continuous venovenous haemofiltration or haemodialysis removes fluid and solutes slowly and in a controlled way. [[K7 s. 2480]] In addition to oliguria and uraemia, indications for CRRT now include metabolic acidosis, fluid overload and hyperkalaemia. [[K7 s. 2480]]</li>
<li><b>Limitation.</b> The tendency of the membrane to clot requires regular changes and raises cost. [[K7 s. 2480]] Although many experts prefer the continuous technique in these patients, clinical studies have not shown its superiority over intermittent haemodialysis. [[K7 s. 2480–2481]]</li>
<li><b>Nutrition.</b> There is consensus on giving nutritional support in uraemic AKI, and 1–1.5 g/kg/day of protein can be given, especially during CRRT. [[K7 s. 2481]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb04b-sepsis"><h2>Infection, systemic response and organ function</h2>
<p class="intro">A systemic inflammatory response to infection can develop without bacteraemia, and similar findings can occur in non-infectious conditions. [[K7 s. 2481]]</p>
${yb04bSekil('sepsis','Separate the source and the consequence of the systemic response')}
<p>Infection is a pathological process initiated by a microorganism. [[K7 s. 2483]] The SIRS concept proposed by the SCCM, ESICM, ACCP, ATS and SIS was central to the older diagnostic approach. [[K7 s. 2481]] The book notes that Sepsis-3 shifted the emphasis away from SIRS in the recognition and treatment of sepsis. [[K7 s. 2481]]</p>
<h3>How is the book's historical sepsis table read?</h3>
<p>Table 57–4 describes documented or suspected infection accompanied by some of the following findings. [[K7 s. 2482]]</p>
<dl class="yb04b-olcut">
<dt>General findings</dt><dd>Core temperature >38.3 °C or &lt;36 °C, heart rate >90/min or >2 standard deviations above the age norm, tachypnoea or change in mental status. [[K7 s. 2482]] Marked oedema or positive fluid balance >20 mL/kg over 24 h, and plasma glucose >120 mg/dL in the absence of diabetes, are also listed. [[K7 s. 2482]]</dd>
<dt>Inflammation</dt><dd>Leucocytes >12,000/µL or &lt;4,000/µL, or >10% immature forms despite a normal count. [[K7 s. 2482]] Plasma C-reactive protein or procalcitonin >2 standard deviations above normal. [[K7 s. 2482]]</dd>
<dt>Haemodynamics</dt><dd>In an adult, systolic arterial pressure &lt;90 mmHg, mean arterial pressure &lt;70 mmHg, or a fall in systolic pressure of >40 mmHg. [[K7 s. 2482]] Pressure more than 2 standard deviations below the age norm is also mentioned. [[K7 s. 2482]] Mixed venous oxygen saturation (SvO₂) >70% and cardiac index >3.5 L/min/m² are other indicators. [[K7 s. 2482]]</dd>
<dt>Organ function</dt><dd>PaO₂/FiO₂ &lt;300, urine output &lt;0.5 mL/kg/h for at least 2 h, creatinine rise >0.5 mg/dL, INR >1.5 or aPTT >60 s. [[K7 s. 2482]] Ileus with absent bowel sounds, platelets &lt;100,000/µL or total bilirubin >4 mg/dL. [[K7 s. 2483]]</dd>
<dt>Tissue perfusion</dt><dd>Lactate >1 mmol/L, impaired capillary refill or skin mottling. [[K7 s. 2483]]</dd></dl>
<div class="note plain"><b>Atlas note.</b> The table prints alternatives of 7.7 mmol/L for glucose, 45 mmol/L for urine output and 70 mmol/L for bilirubin. [[K7 s. 2482–2483]] These are inconsistent: 120 mg/dL glucose ≈ 6.7 mmol/L, 4 mg/dL bilirubin ≈ 70 µmol/L, and urine output cannot be expressed in mmol/L.</div>
<p><b>Historical criteria in children.</b> Infection and inflammation are accompanied by rectal temperature >38.4 °C or &lt;35 °C, tachycardia and at least one sign of organ dysfunction. [[K7 s. 2483]] Tachycardia may be absent in hypothermia, and the organ signs are altered consciousness, hypoxaemia, raised lactate or bounding pulses. [[K7 s. 2483]] Because SvO₂ in children is usually 75–80% and cardiac index may be 3.5–5.5 L/min/m², these two adult thresholds are not used as indicators of sepsis in neonates and children. [[K7 s. 2483]]</p>
<p><b>Organ involvement and shock.</b> The book reports a classification by predisposition, initiating event, infection, host response and organ dysfunction. [[K7 s. 2483]] Historical "severe sepsis" includes organ dysfunction, and impairment of two or more organs due to sepsis is called MODS. [[K7 s. 2483]] In the same account, septic shock is acute circulatory failure: systolic pressure is &lt;90 mmHg, there is no response to fluid resuscitation, and a vasopressor is needed to support life. [[K7 s. 2483]]</p>
<h3>From local response to widespread organ injury</h3>
<p>A mild response to trauma, infection or another stimulus can be beneficial, whereas a severe or prolonged response can cause widespread organ dysfunction. [[K7 s. 2483]] Gram-negative organisms are involved in most cases of infection-related SIRS, but other organisms can start the same syndrome by producing toxins or stimulating mediator release. [[K7 s. 2483–2484]]</p>
<p>The best-recognised trigger is the lipopolysaccharide of Gram-negative bacteria, which consists of the O polysaccharide, the core and lipid A. [[K7 s. 2484]] The endotoxic component, which can affect almost every organ, is lipid A. [[K7 s. 2484]]</p>
<p>Dysregulated cytokine release appears to play a central role in the onset of SIRS. [[K7 s. 2484]] These small peptides and glycoproteins are intercellular messengers that regulate local and systemic immunity, inflammation, wound healing and haematopoiesis. [[K7 s. 2484]] In the response, potentially harmful phospholipids are released, neutrophils are recruited, and the complement, kinin and coagulation cascades are activated. [[K7 s. 2484]]</p></section>
<section class="wrap blk ders-sec" id="yb04b-p1"><h2>Part I · Multiple true/false</h2>
<div class="viz"><div data-viz="mtf" data-q="yb04b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb04b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb04b-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb04b-p2"><h2>Part II · SOE 4 · Intensive care and resuscitation</h2>
<div class="card soe-soru"><b>Oral exam opening</b><p>A patient develops oliguria in intensive care after open abdominal aortic aneurysm surgery. [[K7 s. 2478]] How do you distinguish a perfusion problem, urinary obstruction and intrinsic injury? What is your choice if the patient cannot tolerate intermittent dialysis?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I assess volume deficit, hypotension, low output, venous pressure and raised renal vascular resistance, and treat the correctable cause. [[K7 s. 2474–2475]]</li>
<li>I assess the bladder by percussion and ultrasound, look for dilatation above an obstruction, and choose the drainage route according to the level of obstruction. [[K7 s. 2476]]</li>
<li>In oliguria, FENa &lt;1% favours a prerenal cause, whereas FENa >3% favours tubular injury, but diuretic use invalidates this interpretation. [[K7 s. 2477]]</li>
<li>I ask about previous ischaemia and exposure to nephrotoxins, assess volume overload, potassium, phosphate and acidosis, and adjust the doses of renally excreted drugs. [[K7 s. 2478–2480]]</li>
<li>I consider renal replacement therapy for uraemic complications, and if the haemodynamic effects of intermittent haemodialysis cannot be tolerated I consider continuous therapy for slow, controlled removal. [[K7 s. 2480]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Draw low perfusion and a preserved concentrating response on one limb, and the level of obstruction and the appropriate drainage route on the other. [[K7 s. 2475–2477]] Explain at which step the interpretation of FENa breaks down when a diuretic has been given. [[K7 s. 2477]]</div>
<p><b>Follow-up questions.</b> In which form of injury can a normal-looking urine volume be seen? What is the difference between giving a diuretic for volume overload and giving one to convert oliguria? What factors would you consider when managing the membrane and nutritional support during continuous therapy?</p></section>
<section class="wrap blk ders-sec" id="yb04b-ozet"><h2>Summary</h2><ul class="ozet">
<li>In prerenal azotaemia the aim is to correct perfusion; in postrenal azotaemia it is to find the obstruction and restore flow. [[K7 s. 2474–2476]]</li>
<li>In oliguria FENa aids diagnosis, but diuretics and intrinsic diseases that preserve tubular function can mislead. [[K7 s. 2477]]</li>
<li>In AKI urine volume may be preserved, and diuretics given to convert oliguria have not reduced the need for dialysis. [[K7 s. 2479]]</li>
<li>Supportive therapy covers volume and electrolyte management, adjustment of drug doses, renal replacement when needed, and nutrition. [[K7 s. 2480–2481]]</li>
<li>A systemic inflammatory response can develop without infection and, when prolonged, can impair organ function. [[K7 s. 2481–2483]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="04b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/yogun/04a">← Respiratory failure, pulmonary oedema, drowning and smoke inhalation</a><a href="#/dersler/yogun/04c">Next: Intensive care infections and septic shock →</a></nav></section>`
};
