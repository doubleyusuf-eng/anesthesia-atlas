VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl39c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['tanim', 'ALF diagnosis'],
    ['ikb', 'Cerebral oedema'],
    ['karar', 'Transplantation decision'],
    ['hemostaz', 'Haemostasis and circulation'],
    ['paylasim', 'Matching, MELD'],
    ['nakilli', 'Transplant patient'],
    ['bagirsak', 'Intestinal transplantation'],
    ['cerrahi', 'Surgery'],
    ['preop', 'Preparation'],
    ['intraop', 'Operation'],
    ['postop', 'Graft monitoring'],
    ['erken', 'Complications'],
    ['immun', 'Immunosuppression'],
    ['kanser', 'Malignancy, PTLD'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/39c'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 39 · Lesson 39c · Miller supplement',
    baslik: 'Acute liver failure, living donor and paediatric liver transplantation, intestinal/multivisceral transplantation and post-transplant complications (PTLD)',
    lede: `Cerebral oedema poses the greatest threat in acute liver failure; in intestinal and multivisceral transplantation, vascular access problems, bleeding and reperfusion of a large graft come to the fore. ${K8('424–428')} Risks persist for years after transplantation: first infection and rejection, then cancer. ${K8('423–430')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl39c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl39c-tanim">
  <h2>How is acute liver failure recognised?</h2>
  <p class="intro">Acute liver failure (ALF; formerly fulminant failure) is the combination of <strong>encephalopathy and coagulopathy (INR ≥ 1.5)</strong> in a person with no previous liver disease, with an illness lasting less than 26 weeks. ${K8(423)}</p>
  ${sekil('tanim', 'ALF, cirrhosis and acute decompensation of chronic disease', `The liver sections are schematic. ${K8('423–424')}`)}
  <p>ALF is rare: about 2000 cases a year in the USA and 1–8 per million in the United Kingdom. ${K8(423)} Acute decompensation of chronic disease (acute-on-chronic liver disease) is a separate condition, with its own causes, treatment and prognostic indicators. ${K8(424)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>The cause determines the prognosis without transplantation ${K8('423–424')}</caption><thead><tr><th>Best prognosis</th><th>Poor prognosis without transplantation</th></tr></thead><tbody>
    <tr><td>Paracetamol (acetaminophen) toxicity</td><td>Non-paracetamol drug-induced injury</td></tr>
    <tr><td>Ischaemic injury</td><td>Acute hepatitis B</td></tr>
    <tr><td>Hepatitis A</td><td>Wilson disease, autoimmune hepatitis</td></tr>
  </tbody></table></div>
  <ul>
    <li><b>Geography:</b> in the USA and Europe, most cases are due to drug toxicity, particularly paracetamol toxicity. ${K8(423)} In many Asian and developing countries, viral infection predominates. ${K8(423)}</li>
    <li><b>Other causes:</b> idiopathic, autoimmune, ischaemic. ${K8(423)}</li>
    <li><b>Common picture:</b> in massive hepatic necrosis, acute cerebral oedema and intracranial hypertension are the most serious and life-threatening complications. ${K8(424)} Coagulopathy, circulatory dysfunction and hypotension, acute kidney injury and metabolic derangement accompany them. ${K8(424)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> N-acetylcysteine (NAC), which this chapter of K8 does not mention, is the antidote that must be started without delay in paracetamol-induced ALF (see <a href="#/dersler/yogun/04c">intensive care 04c</a>). It may also be considered in non-paracetamol ALF, especially in adults with early-stage encephalopathy.</div>
</section>

<section class="wrap blk ders-sec" id="kl39c-ikb">
  <h2>Protect the brain first: CPP 50–80 mmHg</h2>
  <p class="intro">The aim is to lower intracranial pressure (ICP) and preserve mean arterial pressure (MAP). ${K8(424)} Maintain cerebral perfusion pressure (CPP = MAP − ICP) at 50–80 mmHg. ${K8(424)}</p>
  ${sekil('ikb', 'Change MAP and ICP, and watch perfusion', `The arrows show only the direction of each measure’s effect; the source gives no effect size. ${K8(424)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Measures against cerebral oedema in ALF ${K8(424)}</caption><thead><tr><th>Measure</th><th>How / why</th><th>Limit</th></tr></thead><tbody>
    <tr><td>Position</td><td>Head up 30° and neutral; venous return is not obstructed</td><td>—</td></tr>
    <tr><td>Intubation, ventilation</td><td>Protect the airway. Normocapnia; hyperventilation only for an acute rise in ICP</td><td>—</td></tr>
    <tr><td>Sedation and muscle relaxant</td><td>Reduce ICP rises from coughing and shivering</td><td>—</td></tr>
    <tr><td>Hypertonic saline</td><td>Target serum sodium 145–155 mEq/L</td><td>—</td></tr>
    <tr><td>Mannitol</td><td>Osmotic diuresis</td><td>Limited benefit if renal function is impaired</td></tr>
    <tr><td>Early renal replacement therapy</td><td>Control of ammonia, electrolytes and acid–base balance</td><td>—</td></tr>
    <tr><td>Barbiturate</td><td>Reduces cerebral metabolism</td><td>Hypotension</td></tr>
  </tbody></table></div>
  <p>Normovolaemia, a vasopressor when needed and prevention of sepsis make up the rest of supportive treatment. ${K8(424)} ICP physiology and general management: <a href="#/dersler/klinik/08a">08a</a>.</p>
  <h3>Should an ICP monitor be placed?</h3><div class="note plain"><b>Atlas note.</b> K8 describes centres that use invasive monitoring in grade III–IV coma. ${K8(424)} SCCM 2023 conditionally recommends against invasive ICP monitoring in critically ill adults with ALF and advanced-stage encephalopathy.</div>
  <ul>
    <li><b>Benefit:</b> CPP can be calculated, acute treatment is guided, and a patient no longer suitable for transplantation can be identified. ${K8(424)}</li>
    <li><b>Cost:</b> it often requires aggressive correction of the coagulopathy and transport of a critically ill patient to the operating theatre. ${K8(424)}</li>
    <li><b>Evidence:</b> many centres place a monitor in grade III–IV coma, but there is no randomised study to support it. ${K8(424)} In a protocol defined for grade III–IV encephalopathy, about 95% of ICP episodes above 20 mmHg responded to treatment. ${K8(424)}</li>
    <li>In a prospective study in which everyone was monitored, there were no deaths from isolated cerebral oedema. ${K8(424)} A protocol including rFVIIa was used before placement, and no significant bleeding was seen. ${K8(424)}</li>
    <li><b>Serial CT</b> is not sensitive to a rise in ICP; it shows structural problems such as intracranial haemorrhage. ${K8(424)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-karar">
  <h2>The hardest question: will the patient recover, or will transplantation be needed?</h2>
  <p class="intro">In the period the book covers, 40 years of progress in treatment and transplantation raised survival in ALF above 70%. ${K8(424)} Knowing in advance who will recover spontaneously and who will benefit from transplantation is difficult. ${K8(424)}</p>
  ${sekil('sonuc', 'Results of the 13-year US study', `The transplantation rate in the study cannot be generalised to all ALF patients. ${K8(424)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Two prognostic models ${K8(424)}</caption><thead><tr><th>Model</th><th>What does it look at?</th><th>Weakness</th></tr></thead><tbody>
    <tr><td>Clichy (Paul Brousse Hospital)</td><td>Age and factor V level in grade III–IV coma</td><td>Does not distinguish aetiology</td></tr>
    <tr><td>King’s College Hospital</td><td>Predicts outcome better in paracetamol toxicity</td><td>Negative predictive value below 50% in non-paracetamol causes</td></tr>
  </tbody></table></div>
  <p>The practical meaning of a low negative predictive value is this: not meeting the criteria is no guarantee. ${K8(424)} Many patients in this group die before they can be assessed for transplantation. ${K8(424)} Dynamic models have also been used in recent years. ${K8(424)}</p>
  <ul>
    <li><b>Share of transplants:</b> ALF is a rare indication; about 7% of annual liver transplants in Europe. ${K8(424)} Over the 12 years examined in the USA, adult waiting-list registrations and the transplantation rate fell slightly. ${K8(424)}</li>
    <li><b>1-year survival after transplantation</b> is 74–84%; early and late outcomes are generally poorer than in chronic liver failure. ${K8(424)}</li>
    <li><b>What changes the outcome:</b> outcome is better in paracetamol toxicity and acute viral hepatitis. ${K8(424)} As with neurological involvement, the severity of multiple organ failure before transplantation also affects the outcome. ${K8(424)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-hemostaz">
  <h2>Haemostasis and cerebral perfusion before an intervention</h2>
  <p class="intro">Coagulopathy is a defining criterion of ALF. ${K8(423)} Correction is considered when an invasive procedure is planned or when the values are severely deranged. ${K8('423–424')}</p>
  ${sekil('prob', 'Have the K8 laboratory targets for an ICP probe been met?', `The thresholds are for an invasive procedure in ALF. ${K8(424)} Do not base the decision to proceed on the diagram alone. ${K8(424)}`)}
  <ul>
    <li><b>According to K8, before an invasive procedure:</b> platelets ≥ 50,000/mm³ and INR ≤ 1.5. ${K8(424)}</li>
    <li><b>Prophylaxis may be started even without a procedure:</b> severe derangement, e.g. platelets ≤ 10,000/mm³, INR &gt; 7 and fibrinogen &lt; 100 mg/dL. ${K8(424)}</li>
    <li><b>Viscoelastic tests</b> can guide treatment. ${K8(424)} Prothrombin complex concentrate (PCC) may also have a role. ${K8(424)}</li>
    <li><b>rFVIIa:</b> a rapid option in a patient who cannot tolerate a large plasma volume. ${K8(424)} It carries a risk of thrombosis and is contraindicated in hypercoagulability. ${K8(424)} It is generally not recommended as prophylaxis when no procedure is planned. ${K8(424)}</li>
  </ul>
  <h3>The hypotensive ALF patient</h3>
  <p>Before an inotrope or vasopressor, assess intravascular volume and cardiac function. ${K8(424)} Then raise MAP to a level that gives adequate CPP. ${K8(424)} In a septic patient, noradrenaline (norepinephrine) is recommended. ${K8('424–425')} Vasopressin is controversial because of evidence that it raises ICP. ${K8(425)} A study with terlipressin did not show a similar rise. ${K8(425)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-paylasim">
  <h2>Who gets the graft? ABO, size and MELD</h2>
  <p class="intro">Matching is based on ABO group and graft size. ${K8(425)} In the US system the book describes, UNOS allocates deceased-donor livers by severity of illness rather than by waiting time. ${K8(425)}</p>
  ${sekil('meld', 'Three-month mortality as MELD rises', `The curve is based on approximate values read from K8 Figure 60.11 for hospitalised patients with cirrhosis. ${K8(425)} <b>Caution:</b> K7 gives a much lower risk for the same scores: at a MELD score of 20, the curve indicates about 64% compared with about 20% in K7. [[K7 s. 1392]] Do not use it for individual risk calculation; see <a href="#/dersler/klinik/13c">Lesson 13c</a>.`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Child-Turcotte-Pugh (CTP) score ${K8(425)}</caption><thead><tr><th>Variable</th><th>1 point</th><th>2 points</th><th>3 points</th></tr></thead><tbody>
    <tr><td>Encephalopathy (stage)</td><td>None</td><td>1–2</td><td>3–4</td></tr>
    <tr><td>Ascites</td><td>None</td><td>Mild</td><td>Moderate</td></tr>
    <tr><td>Prolongation of prothrombin time (s)</td><td>&lt; 4</td><td>4–6</td><td>&gt; 6</td></tr>
    <tr><td>Albumin (g/dL)</td><td>&gt; 3.5</td><td>2.8–3.5</td><td>&lt; 2.8</td></tr>
    <tr><td>Bilirubin (mg/dL)</td><td>&lt; 2</td><td>2–3</td><td>&gt; 3</td></tr>
  </tbody></table></div>
  <p>A total score of 5–6 is class A, 7–9 is B and 10–15 is C. ${K8(425)} In 2002, MELD replaced CTP in allocation. ${K8(425)}</p>
  <div class="cols">
    <div class="card"><h3>Why is MELD better?</h3><ul>
      <li>It is calculated from bilirubin, creatinine and INR; it does not rely on subjective assessments of ascites or encephalopathy. ${K8(425)}</li>
      <li>It is continuous rather than categorical and has greater discriminative power. ${K8(425)}</li>
      <li>Creatinine reflects the effect of renal dysfunction on prognosis. ${K8(425)}</li>
      <li>It predicts 90-day waiting-list mortality very well. ${K8(425)}</li>
    </ul></div>
    <div class="card"><h3>What does MELD miss?</h3><ul>
      <li><b>Hyponatraemia:</b> an indicator of mortality; sodium was added in 2016 (MELD-Na). ${K8(425)}</li>
      <li><b>Hepatocellular carcinoma:</b> it may become inoperable without any change in MELD, so extra points have been given since 2002. ${K8(425)}</li>
      <li><b>Other indications for MELD exception points:</b> portopulmonary hypertension (PPHT), hepatopulmonary syndrome (HPS), amyloidosis, hilar cholangiocarcinoma. ${K8(425)}</li>
    </ul></div>
  </div>
  <ul>
    <li><b>MELD &lt; 15:</b> in the study cited in K8, survival without transplantation was better. ${K8(425)} A candidate with MELD 12–14 also benefits from a graft with a low donor risk index. ${K8(425)}</li>
    <li><b>Regional disparity:</b> in the USA it was addressed by the historical Regional Share 35/National Share 15 policy. ${K8(425)} In Europe there are many regional and national systems that use different criteria. ${K8(425)}</li>
    <li><b>ABO-incompatible transplantation</b> is generally reserved in K8 for emergencies. ${K8(425)} In early reports, about half of adults needed retransplantation; later reports described patient groups with better results. ${K8(425)} K8 reports that group O recipients and children tolerate this transplantation better. ${K8(425)}</li>
  </ul>
  <p>The MELD formula, living-donor safety and paediatric liver transplantation are covered in <a href="#/dersler/klinik/13c">13c</a>; K8 refers to Chapter 61 for the living donor and to Chapters 77 and 78 for paediatric transplantation. ${K8(425)}</p>
  <p>For the newer version of MELD, see the note in <a href="#/dersler/klinik/39b">39b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-nakilli">
  <h2>A liver transplant recipient presents for further surgery</h2>
  <p class="intro">If the graft is working well, drugs are metabolised normally. ${K8(425)} First assess graft function; prothrombin time (PT) or INR is a very good marker of synthetic function. ${K8(425)}</p>
  ${sekil('nakilli', 'Does the graft clear the drug?', `Flow and clearance are relative. ${K8('425–426')}`)}
  <p>Liver transplant recipients can present for any type of non-transplant operation. ${K8(425)}</p>
  <div class="cols">
    <div class="card"><h3>If graft function is impaired</h3><ul>
      <li><b>Coagulation:</b> vitamin K or fresh frozen plasma. ${K8(426)}</li>
      <li><b>Ascites:</b> diuretic, albumin or paracentesis. ${K8(426)}</li>
      <li><b>Risk of encephalopathy:</b> lactulose; give sedatives with caution. ${K8(426)}</li>
    </ul></div>
    <div class="card"><h3>In every transplant patient</h3><ul>
      <li>Strict asepsis; stress-dose corticosteroid in those on chronic steroids. ${K8(426)}</li>
      <li>Do not aggravate immunosuppressant-related renal failure. ${K8(426)}</li>
      <li>Hypertension is common with calcineurin inhibitors such as ciclosporin. ${K8(426)}</li>
      <li>Avoid drugs that reduce hepatic blood flow (e.g. propranolol). ${K8(426)}</li>
      <li>Regional anaesthesia is an option if coagulation is acceptable. ${K8(426)}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl39c-bagirsak">
  <h2>Intestinal transplantation: indications and graft types</h2>
  <p class="intro">Transplantation is performed because of the life-threatening complications of parenteral nutrition (PN) in intestinal failure, or because of the high mortality risk of the underlying disease. ${K8(426)}</p>
  ${sekil('greft', 'Which organs are in the four graft types?', `Definitions are debated; the most widespread usage is shown here. ${K8(426)}`)}
  <p>The pancreas is included in the composite graft for technical ease and sometimes to treat pancreatic failure; a colon segment may also be added. ${K8(426)}</p>
  <div class="cols">
    <div class="card"><h3>Which diseases?</h3><ul>
      <li><b>Children:</b> short bowel due to gastroschisis, necrotising enterocolitis and volvulus; microvillus inclusion disease. ${K8(426)}</li>
      <li><b>Adults:</b> thrombotic or traumatic bowel infarction, desmoid tumour, short bowel due to Crohn’s disease, motility disorders. ${K8(426)}</li>
    </ul></div>
    <div class="card"><h3>At what point is transplantation indicated?</h3><ul>
      <li><b>PN complication:</b> progressive cholestasis and liver failure; loss of two central access sites through venous thrombosis; recurrent catheter sepsis. ${K8(426)}</li>
      <li><b>Risk of the disease itself:</b> congenital mucosal disorder, desmoid tumour, ultra-short bowel. ${K8(426)}</li>
      <li><b>In some patients:</b> frequent hospital admission with dehydration from stomal fluid loss. ${K8(426)}</li>
    </ul></div>
  </div>
  <p>New lipid formulations have markedly reduced PN-associated liver disease. ${K8(426)} New indications under discussion: portomesenteric thrombosis in end-stage liver disease, chronic abdominal fistula and sepsis, and unwillingness to accept lifelong PN. ${K8(426)} At the time the book was written, the outcomes for these indications had not yet been reported. ${K8(426)}</p>
  ${sekil('sagkalim', 'Intestinal transplant registry: patient survival', `82 programmes, 1985–2013, 2699 patients. ${K8(426)} The three marked points are data; the line between them only joins the points. ${K8(426)}`)}
  <p>These transplants have been performed since the mid-1980s. ${K8(426)} Results improved in the 1990s when rejection was controlled with tacrolimus and anti-lymphocyte monoclonal antibodies. ${K8(426)} Despite advances in matching, surgery, immunosuppression and perioperative care, survival and cost-effectiveness were lower than for other organ transplants. ${K8(426)} Long-term follow-up requires a specialist team. ${K8(426)} Early referral and collaboration with experienced regional or national centres are important. ${K8(429)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-cerrahi">
  <h2>Where is the graft connected? Inflow, outflow and stoma</h2>
  <p class="intro">The indication, the function of the recipient’s liver and previous operations determine which organs are transplanted. ${K8(426)}</p>
  ${sekil('cerrahi', 'Anastomoses in an isolated intestinal graft', `Representative drawing; the connection sites are based on the source’s description. ${K8('426–427')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Vascular connections ${K8(426)}</caption><thead><tr><th></th><th>Intestinal graft without liver (± stomach and duodenum)</th><th>Graft including the liver</th></tr></thead><tbody>
    <tr><td>In whom?</td><td>Short bowel, motility disorder, desmoid tumour</td><td>PN-associated liver disease</td></tr>
    <tr><td>Arterial inflow</td><td>Anastomosis from the recipient artery to the donor superior mesenteric artery (SMA)</td><td>Direct anastomosis from the aorta to the SMA, or a vascular conduit</td></tr>
    <tr><td>Venous outflow</td><td>Donor portal vein → recipient inferior vena cava or portal vein</td><td>Donor hepatic veins → inferior vena cava, or side-to-side anastomosis of the retrohepatic inferior venae cavae (piggyback)</td></tr>
  </tbody></table></div>
  <ul>
    <li><b>Why is the pancreas left in?</b> Leaving the pancreas in the graft avoids possible hilar injury during removal and reduces the risk of kinking of the vessels (superior mesenteric vessels, portal vein, middle colic artery); biliary drainage with a Roux loop is not required, and it benefits a diabetic recipient. ${K8(426)}</li>
    <li><b>A kidney may be added too:</b> if renal function has been impaired by obstructive uropathy, renal vein thrombosis or recurrent severe dehydration. ${K8(426)}</li>
    <li><b>Bowel continuity is restored after reperfusion:</b> first the proximal intestinal, gastric or gastro-oesophageal anastomosis; then the recipient colon may be joined end-to-side to the donor ileum. ${K8(426)}</li>
    <li><b>Ileostomy:</b> the distal end of the graft becomes a temporary stoma, protects the graft from tension and allows rejection to be monitored endoscopically. ${K8(426)} To preserve the ileocaecal valve, the donor ileum may also be joined to the recipient’s distal ileum. ${K8(426)}</li>
    <li><b>The colon</b> is not essential, but it increases fluid and electrolyte absorption. ${K8(426)}</li>
    <li><b>The abdomen may not close:</b> delayed primary closure, reinforced mesh, a muscle flap or even a donor abdominal wall graft may be needed. ${K8(426)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-preop">
  <h2>Map the veins before listing</h2>
  <p class="intro">Infection or thrombosis related to previous catheters can make central venous access difficult. ${K8(427)} The access plan is not left to the morning of surgery. ${K8(427)}</p>
  ${sekil('damar', 'Which veins need to be patent and why?', `Representative anatomy. ${K8('427–428')}`)}
  <ul>
    <li><b>Imaging:</b> all central veins are assessed by ultrasound and, if in doubt, by magnetic resonance angiography. ${K8(427)}</li>
    <li><b>Occult superior vena cava obstruction</b> may become apparent with fluid loading or exercise. ${K8(427)} It can be a contraindication for grafts that include the liver. ${K8(427)}</li>
    <li><b>Graft including the liver:</b> because the inferior vena cava may be partly or completely occluded, supradiaphragmatic access is essential. ${K8(427)}</li>
    <li><b>Bowel only:</b> this is not essential, but the patency of both femoral veins is confirmed. ${K8(427)} If needed, an interventional radiologist is involved before listing. ${K8(427)}</li>
  </ul>
  <div class="cols">
    <div class="card"><h3>Coagulation and pain</h3><ul>
      <li>The assessment includes rotational thromboelastometry and a thrombophilia screen. ${K8(427)}</li>
      <li>Most multivisceral candidates are <strong>prothrombotic</strong> on viscoelastic testing, even when liver function is impaired. ${K8(427)}</li>
      <li>Chronic abdominal pain and opioid use are common; a pain specialist should see the patient beforehand. ${K8(427)}</li>
    </ul></div>
    <div class="card"><h3>What may preclude transplantation?</h3><ul>
      <li><b>PPHT and HPS:</b> routinely screened for in candidates with liver disease. ${K8(428)} Given the greater physiological demands, both may be contraindications to multivisceral transplantation (<a href="#/dersler/klinik/39b">39b</a>). ${K8(428)}</li>
      <li><b>Especially in patients over 60:</b> sarcopenia, ischaemic heart disease, diabetes; the risk may become prohibitive. ${K8(428)}</li>
      <li>Nutritional reserve and cardiorespiratory status must be adequate; major bleeding, instability, electrolyte disturbance and metabolic acidosis are expected during the operation. ${K8('426–427')}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl39c-intraop">
  <h2>Combined liver and intestinal transplantation can take over 24 hours — bleeding, thrombosis and a large graft</h2>
  <p class="intro">Technique, vascular access and monitors are essentially as in liver transplantation (<a href="#/dersler/klinik/39b">39b</a>). ${K8(428)} The literature, however, is largely anecdotal. ${K8(428)}</p>
  ${sekil('devre', 'What is each line connected to?', `The circuit is schematic. ${K8(428)}`)}
  <ul>
    <li><b>Team:</b> most procedures need two very experienced anaesthetists, plus assistant staff to run haemofiltration, venovenous bypass (VVB), cell salvage, rapid infusion and point-of-care tests. ${K8(428)}</li>
    <li><b>Timing:</b> donor and recipient teams work in coordination to shorten ischaemia. ${K8(428)} As soon as the organ is judged suitable, sometimes even before the donor operation, anaesthesia is induced in the recipient. ${K8(428)}</li>
    <li><b>Separate lines:</b> rapid infusion cannulae, a pulmonary artery catheter in adults, a multilumen catheter for vasoactive drugs; and, because acidosis and hyperkalaemia are common in massive transfusion, in some centres a double-lumen dialysis catheter in another central vein for preventive haemofiltration. ${K8(428)}</li>
    <li>The bypass return cannula and a four-lumen catheter may be placed in the right internal jugular vein alone or side by side. ${K8(428)} Ultrasound is indispensable; if this vein is occluded, a supradiaphragmatic route is planned in advance by interventional radiology or surgery. ${K8(428)}</li>
  </ul>
  <h3>Dissection: blood loss is expected</h3>
  <p>Adhesions from previous operations and portal hypertension (portomesenteric thrombosis or PN-associated liver disease) prolong dissection and increase blood loss. ${K8(428)} Difficult dissection prolongs ischaemia time and can damage the graft. ${K8(428)} A transfusion protocol agreed with the blood bank is essential. ${K8(428)}</p>
  <ul>
    <li><b>Reducing bleeding:</b> in some multivisceral cases, angiography and SMA/coeliac embolisation on the table immediately beforehand; if space allows, avoiding left upper quadrant dissection and splenectomy. ${K8(428)}</li>
    <li><b>VVB:</b> some centres use it from the start of dissection in adults with portal hypertension in whom major bleeding is anticipated; portal pressure falls and cardiac output is supported. ${K8(428)} Outflow is femoral and/or portal; return is to the internal jugular, subclavian or brachial vein. ${K8(428)}</li>
    <li><b>Cell salvage</b> can be used until the bowel or a fistula is opened and the field is contaminated; this period is short. ${K8(428)} If there is no haemofiltration, washing banked blood reduces the risk of hyperkalaemia. ${K8(428)}</li>
  </ul>
  <h3>Coagulation: a two-way risk</h3>
  <p>The risk of spontaneous thromboembolism appears higher than in liver transplantation alone. ${K8(428)} Hypercoagulability and the unpredictable effect of large-volume transfusion are seen on TEG. ${K8(428)} Transoesophageal echocardiography shows air and thrombus in the heart immediately; this is of particular value in VVB. ${K8(428)}</p>
  <p>Treatment is guided by the surgical field and TEG. ${K8(428)} If there is a history of thrombosis or hypercoagulability on TEG, <strong>avoid tranexamic acid</strong>; it may be considered with clinical coagulopathy, major bleeding and fibrinolysis on TEG. ${K8(428)} Open communication with the transfusion specialist ensures timely access to prothrombin and fibrinogen concentrates. ${K8(428)}</p>
  ${sekil('reper', 'Clamp release: bowel alone, or composite with liver?', `The curves are schematic; the source gives no numerical magnitude. ${K8(428)}`)}
  <p>In a graft that includes the liver, flow is restored sequentially through the hepatic artery and portal vein. ${K8(428)} MAP is maintained with fluids and careful vasopressor use. ${K8(428)} Despite the use of VVB with a heat exchanger, temperature may fall and recover slowly. ${K8(428)}</p><p>Continuous venovenous haemodiafiltration may help prevent hyperkalaemia and severe acidosis, but its benefit is unproven. ${K8(428)} Clotting in the filter or the warmer frequently interrupts treatment. ${K8(428)} Some practitioners find VVB distracting in a complex setting. ${K8(428)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-postop">
  <h2>The stoma is the window to the graft</h2>
  <p class="intro">Perfusion of the intestinal graft is monitored by Doppler ultrasound and stoma endoscopy. ${K8(428)}</p>
  ${sekil('stoma', 'Monitor graft perfusion in two ways', `The mucosal appearances are schematic. ${K8('426–428')}`)}
  <ul>
    <li><b>First days:</b> the duration of mechanical ventilation varies. ${K8(428)} Intravascular volume is maintained until fluid shift into the tissues subsides (1–3 days). ${K8(428)}</li>
    <li><b>At the same time:</b> prophylactic antimicrobials and induction of intensive immunosuppression with multiple drugs. ${K8(428)}</li>
    <li><b>Analgesia:</b> rectus sheath and subcostal transversus abdominis plane infusions (<a href="#/dersler/klinik/23h">23h</a>) help after extubation. ${K8(428)} Despite high-dose patient-controlled analgesia, the opioid requirement may continue after discharge; long-term psychological support may be needed. ${K8('428–429')}</li>
    <li><b>Outcome:</b> surgical complications are common; graft loss is now rare. ${K8(429)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-erken">
  <h2>After abdominal transplantation: surgical problems and infection</h2>
  <p class="intro">Once the early postoperative period has passed, infection becomes the leading cause of death; the drugs that prevent rejection are responsible for much of this risk. ${K8(429)}</p>
  ${sekil('zaman', 'When do complications occur after transplantation?', `The bands show approximate periods. They do not show the risk or frequency on a particular day. ${K8('429–430')}`)}
  <h3>Surgical complications</h3>
  <ul>
    <li><b>Early:</b> bleeding, leaks (bile, urine, pancreatic secretions), vascular thrombosis. ${K8(429)}</li>
    <li><b>Balance:</b> when procoagulants and anticoagulants (protein C, protein S and antithrombin) are balanced, the risk of both bleeding and thrombosis falls. ${K8(429)} Standard tests do not show this balance; it is difficult to assess without whole-blood viscoelastic testing. ${K8(429)}</li>
    <li><b>What is common in whom?</b> Hepatic artery thrombosis in children, because of the small vessel calibre; bile leak in grafts from donors after cardiac death. ${K8(429)}</li>
  </ul>
  <h3>Infection</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Organism and period ${K8(429)}</caption><thead><tr><th></th><th>Bacterial</th><th>Viral and fungal</th></tr></thead><tbody>
    <tr><td>Period</td><td>Predominant in the early period</td><td>More likely after the first week</td></tr>
    <tr><td>Typical picture</td><td>Surgical site infection, intra-abdominal abscess, infected haematoma; multidrug-resistant organisms are common</td><td>Fungal: oral, oesophageal, pulmonary, intracerebral</td></tr>
    <tr><td>In the liver recipient</td><td>Translocation or bile leak → peritonitis, cholangitis, perihepatic abscess</td><td>Fungal risk: previous viral hepatitis, diabetes, multiple organ dysfunction, prolonged PN, prolonged ventilation, intensive antibiotics</td></tr>
  </tbody></table></div>
  <ul>
    <li>In a study of liver recipients, 47% of intensive care patients had a bloodstream infection, 35% an intra-abdominal abscess and 17% ventilator-associated pneumonia. ${K8(429)}</li>
    <li><b>For an intra-abdominal abscess:</b> rapid diagnosis and minimally invasive drainage; laparotomy if that fails. ${K8(429)}</li>
    <li><b>Source control:</b> the endotracheal tube, central venous catheter and urinary catheter are removed as early as possible; strict asepsis while they remain. ${K8(429)}</li>
    <li>Diabetes and renal dysfunction may increase the risk. ${K8(429)} Invasive fungal infection has a poor prognosis despite prolonged amphotericin or itraconazole treatment. ${K8(429)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-immun">
  <h2>Effects of calcineurin inhibitors and renal toxicity</h2>
  <p class="intro">Ciclosporin and tacrolimus (formerly FK506) are the basis of most induction and maintenance regimens; they suppress transcription of interleukin-2 and other cytokines in the helper T lymphocyte. ${K8(429)}</p>
  ${sekil('cni', 'Effects of increasing doses on the T cell and glomerulus', `Dose and filtration are relative. ${K8(429)}`)}
  <div class="cols">
    <div class="card"><h3>Adverse effects</h3><ul>
      <li><b>Kidney:</b> the afferent arteriole constricts and the glomerular filtration rate (GFR) falls. ${K8(429)} Azotaemia may reverse when the dose is reduced. ${K8(429)}</li>
      <li><b>Hypertension:</b> vasoconstriction and sodium retention; typically in the first weeks. ${K8(429)}</li>
      <li><b>Neurotoxicity:</b> tremor, headache, seizures, even focal signs. ${K8(429)}</li>
    </ul></div>
    <div class="card"><h3>Other drugs</h3><ul>
      <li><b>Mycophenolate mofetil:</b> allows the calcineurin inhibitor dose to be reduced. ${K8(429)}</li>
      <li><b>Sirolimus (mTOR inhibitor):</b> when the calcineurin inhibitor causes unwanted effects, and to reduce recurrence of hepatocellular carcinoma. ${K8(429)}</li>
      <li><b>Basiliximab (anti-CD25):</b> an alternative to corticosteroids for induction in liver transplantation. ${K8(429)}</li>
    </ul></div>
  </div>
  <p>The most commonly used drug is tacrolimus. ${K8(429)} New immunosuppressants are generally used first in kidney and then in liver transplantation. ${K8(429)}</p><h3>Rejection</h3>
  <ul>
    <li><b>Acute cellular rejection</b> is an important cause of graft dysfunction in the first year: 15–25% in liver recipients, less than 10% in kidney recipients. ${K8(429)} It generally responds well to treatment. ${K8(429)}</li>
    <li><b>Chronic rejection</b> is an important cause of graft loss in all organs. ${K8(429)}</li>
    <li><b>Biopsy is needed for diagnosis</b>, and the threshold for biopsy is kept low. ${K8(429)} Pitfalls: in the kidney, diffuse lymphocytic infiltration may also be a lymphoproliferative disorder; in the liver, recurrent hepatitis C mimics rejection. ${K8(429)}</li>
    <li><b>The liver is privileged:</b> it requires less immunosuppression and protects other organs transplanted from the same donor. ${K8(429)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-kanser">
  <h2>The late price of a suppressed immune system: cancer and PTLD</h2>
  <p class="intro">The risk of malignancy is related primarily to the level of immunosuppression; production of transforming growth factor-β may also contribute. ${K8('429–430')} The spectrum of tumours is similar to that in HIV infection. ${K8('429–430')}</p>
  ${sekil('sio', 'How many times the general population rate?', `Malignancy was detected in more than 10,000 of 175,000 people, most of them kidney or liver recipients. ${K8(430)} When all cancers were considered together, the standardised incidence ratio (SIR) was above 2. ${K8(430)}`)}
  <p>Cancers appear on average 3–5 years after transplantation; the time varies with the type of cancer. ${K8(430)} Kidney transplant recipients are at increased risk of carcinoma in their native kidneys. ${K8(430)} A long period of dialysis before transplantation may contribute to this. ${K8(430)}</p>
  <h3>Post-transplant lymphoproliferative disorder (PTLD)</h3>
  ${sekil('tslb', 'Balance of EBV, B cells and immunosuppression', `Cell numbers are relative. ${K8(430)}`)}
  <ul>
    <li><b>Mechanism:</b> in Epstein-Barr virus (EBV)-associated PTLD, B cells proliferate in response to the virus. ${K8(430)}</li>
    <li><b>Clinical picture:</b> ranges from a mononucleosis-like illness to malignant lymphoma. ${K8(430)}</li>
    <li><b>High risk:</b> children (low likelihood of previous exposure to EBV), EBV-seronegative recipients, a graft from a seropositive donor. ${K8(430)}</li>
    <li><b>Diagnosis:</b> biopsy of the affected site, which may include the graft. ${K8(430)}</li>
    <li><b>Treatment:</b> immunosuppression is reduced. ${K8(430)} If the immunosuppressive drug is stopped early, the lymphoma may regress. ${K8(430)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> K8 emphasises antiviral prophylaxis and ganciclovir in treatment. ${K8(430)} Antiviral prophylaxis and treatment are not routine in PTLD; rituximab may be used in CD20-positive disease if reducing immunosuppression is not enough.</div>
  <div class="tbl-wrap"><table class="tbl"><caption>Drug choice changes cancer risk ${K8(430)}</caption><thead><tr><th>Drug</th><th>Effect</th></tr></thead><tbody>
    <tr><td>OKT3 (antibody against T lymphocytes)</td><td>PTLD incidence increases</td></tr>
    <tr><td>Rituximab (antibody against B lymphocytes)</td><td>May reduce PTLD incidence</td></tr>
    <tr><td>Sirolimus</td><td>Not associated with cancer risk; may have an antitumour effect</td></tr>
  </tbody></table></div>
  <p>In Hodgkin lymphoma, data from more than 250,000 recipients show three risk factors: male sex, young age, and EBV seronegativity at transplantation. ${K8(430)}</p>
  <p>In the long term, hypertension, hyperlipidaemia and diabetes affect survival. ${K8(430)} The leading causes of late death after liver transplantation are hepatic processes (recurrence of disease, rejection), malignancy and cardiovascular disease. ${K8(430)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions with five statements each, on acute liver failure, intestinal and multivisceral transplantation, and post-transplant complications. Assess each statement separately.</p>
  <div data-viz="mtf" data-q="kl39c-1"></div>
  <div data-viz="mtf" data-q="kl39c-2"></div>
  <div data-viz="mtf" data-q="kl39c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl39c-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>A patient with no previous liver disease develops grade III encephalopathy, INR ≥ 1.5, thrombocytopenia and hypotension less than 26 weeks after paracetamol toxicity. ${K8('423–424')} An ICP monitor is being considered. What is your diagnosis? How do you protect the brain, how do you prepare for the monitor, and how do you contribute to the transplantation decision?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Diagnosis:</strong> no previous liver disease, encephalopathy present, INR ≥ 1.5 and duration under 26 weeks. ${K8(423)} The diagnosis is ALF. ${K8(424)} The deadliest threat is cerebral oedema; portal hypertension is not expected. ${K8('423–424')}</li>
    <li><strong>Immediately:</strong> I would not delay NAC for paracetamol (see the NAC note). Intubation to protect the airway, normocapnia, head up 30° and neutral, sedation and, if necessary, a muscle relaxant. ${K8(424)}</li>
    <li><strong>Circulation:</strong> volume and cardiac function first, then a vasopressor. ${K8(424)} The target for CPP, calculated as MAP − ICP, is 50–80 mmHg. ${K8(424)} If septic, noradrenaline; vasopressin is controversial. ${K8('424–425')}</li>
    <li><strong>ICP treatment:</strong> hypertonic saline with a sodium target of 145–155 mEq/L, mannitol if renal function allows, early renal replacement therapy, hyperventilation for an acute rise, and a barbiturate with attention to hypotension. ${K8(424)}</li>
    <li><strong>Monitor decision:</strong> I would not recommend routine invasive monitoring (see the ICP note). If a procedure is planned, according to K8 the targets are platelets ≥ 50,000/mm³ and INR ≤ 1.5. ${K8(424)} Viscoelastic testing can guide treatment; if volume cannot be tolerated and there is no hypercoagulability, rFVIIa may be considered, bearing in mind the thrombosis risk. ${K8(424)} I would state that there is no randomised evidence and that transport carries a risk. ${K8(424)}</li>
    <li><strong>Transplantation decision:</strong> in paracetamol toxicity the prognosis is relatively good, and the King’s College criteria predict outcomes more accurately in this group. ${K8(424)} Clichy looks at age and factor V in grade III–IV coma. ${K8('423–424')}</li>
    <li><strong>After transplantation:</strong> I would monitor graft function with PT/INR, and watch for infection, calcineurin inhibitor toxicity and PTLD risk according to EBV status. ${K8('425–430')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> (1) Draw MAP, ICP and CPP on the same axis; show the 50–80 mmHg band and which pressure each measure changes. ${K8(424)} (2) Draw the isolated intestinal graft: SMA inflow, portal vein outflow, proximal anastomosis, ileocolic anastomosis and ileostomy. ${K8('426–427')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) How would you plan vascular access in a multivisceral transplant candidate? ${K8('427–428')} (2) Why is reperfusion of a composite graft more dangerous than that of the bowel alone? ${K8(428)} (3) In multivisceral transplantation, when do you give tranexamic acid and when do you not? ${K8(428)} (4) Why is MELD better than CTP? ${K8(425)} (5) A liver-transplant patient comes for a hernia operation; what do you look for? ${K8('425–426')} (6) Why is PTLD more common in children, and how is it treated? ${K8(430)}</div>
</section>

<section class="wrap blk ders-sec" id="kl39c-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>ALF = previously healthy liver + encephalopathy + INR ≥ 1.5 + duration under 26 weeks. ${K8(423)} Cerebral oedema is the fatal complication. ${K8('423–424')}</li>
    <li>CPP 50–80 mmHg, sodium 145–155 mEq/L, head up 30° and neutral, normocapnia. ${K8(424)}</li>
    <li>According to K8, platelets ≥ 50,000/mm³ and INR ≤ 1.5 for an invasive procedure. ${K8(424)} The King’s College criteria perform well in paracetamol toxicity; in other causes, not meeting the criteria gives no reassurance. ${K8(424)}</li>
    <li>The original MELD is an objective, continuous score calculated from bilirubin, creatinine and INR. ${K8(425)} Survival is better without transplantation for candidates with MELD scores &lt; 15, except those with scores of 12–14 and a suitable graft. ${K8(425)}</li>
    <li>In intestinal transplantation, the central veins are mapped first. ${K8(427)} Most multivisceral candidates are prothrombotic. ${K8(427)} Tranexamic acid is avoided if there is a history of thrombosis or hypercoagulability on TEG. ${K8(428)} It may be considered when clinical coagulopathy, major bleeding and fibrinolysis on TEG occur together. ${K8('427–428')}</li>
    <li>Reperfusion of the bowel alone is usually uneventful. ${K8(428)} A graft that includes the liver can cause hyperkalaemia, hypotension and a fall in temperature. ${K8(428)}</li>
    <li>Bacteria predominate in the early period. ${K8(429)} After the first week, viral and fungal infections are more likely. ${K8(429)} Diagnosing rejection requires a biopsy. ${K8(429)}</li>
    <li>The risk of EBV-associated PTLD is high in children and in EBV-seronegative recipients. ${K8(430)} Diagnosis is by biopsy, and treatment is by reducing immunosuppression. ${K8(430)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="39c"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/39b">← Liver transplantation: HPS and PPHT, piggyback and VVB, and TEG/ROTEM-guided haemostasis</a>
    <a href="#/dersler/klinik/40a">Next: Principles of fetal surgery, minimally invasive interventions (FIGS-IT) and fetoscopic surgery (TTTS, FETO, myelomeningocele) →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl39c-1'] = soru(
    1,
    'Which of the following are true about acute liver failure (ALF)?',
    'K8 C2 B60 · Acute liver failure',
    [
      {
        t: 'For the diagnosis, the patient must have known pre-existing cirrhosis and portal hypertension.',
        d: false,
        n: 'False. ALF is defined in a person with no previous liver disease [[K8 C2 s. 423]]. Because of the rapid course, there are no signs of portal hypertension or cirrhosis [[K8 C2 s. 424]].'
      },
      {
        t: 'The prognosis of ALF due to paracetamol toxicity is better than that due to Wilson disease.',
        d: true,
        n: 'True. ALF has the best prognosis when caused by paracetamol toxicity, ischaemia or hepatitis A; in Wilson disease the prognosis is poor without transplantation [[K8 C2 s. 423–424]].'
      },
      {
        t: 'Serial computed tomography is a sensitive method for showing a rise in intracranial pressure.',
        d: false,
        n: 'False. Serial CT is not sensitive to a rise in ICP; it shows structural abnormalities such as intracranial haemorrhage [[K8 C2 s. 424]].'
      },
      {
        t: 'To reduce cerebral oedema, the aim with hypertonic saline is a serum sodium of 145–155 mEq/L.',
        d: true,
        n: 'True. The source gives the ideal range as 145–155 mEq/L [[K8 C2 s. 424]].'
      },
      {
        t: 'According to K8, before an invasive procedure in ALF, a platelet count of at least 50,000/mm³ and an INR of at most 1.5 are recommended.',
        d: true,
        n: 'True. These are the thresholds recommended for invasive procedures such as insertion of an ICP monitor [[K8 C2 s. 424]].'
      }
    ]
  );

  VERI.sorular['kl39c-2'] = soru(
    2,
    'Which of the following are true about intestinal, liver-intestine and multivisceral transplantation?',
    'K8 C2 B60 · Intestinal and multivisceral transplantation',
    [
      {
        t: 'A modified multivisceral graft includes the stomach and bowel but not the liver.',
        d: true,
        n: 'True. When the liver is added as well, the graft is called a multivisceral transplant [[K8 C2 s. 426]].'
      },
      {
        t: 'Most multivisceral candidates with impaired liver function are found to be hypocoagulable on viscoelastic tests.',
        d: false,
        n: 'False. Most candidates are prothrombotic on viscoelastic tests, even when liver function is impaired [[K8 C2 s. 427]].'
      },
      {
        t: 'Reperfusion of an isolated bowel graft causes more severe hyperkalaemia than that of a composite graft including the liver.',
        d: false,
        n: 'False. Reperfusion of the bowel alone is usually uneventful; hyperkalaemia and transient hypotension are expected with a composite graft that includes a large tissue mass [[K8 C2 s. 428]].'
      },
      {
        t: 'Supradiaphragmatic venous access is required if the planned graft includes the liver.',
        d: true,
        n: 'True. During the operation the inferior vena cava may be partly or completely clamped [[K8 C2 s. 427]].'
      },
      {
        t: 'Cell salvage can be continued safely even after the bowel has been opened and the surgical field contaminated.',
        d: false,
        n: 'False. It can be used during dissection only as long as neither the bowel nor a fistula has been opened and the field is not contaminated [[K8 C2 s. 428]].'
      }
    ]
  );

  VERI.sorular['kl39c-3'] = soru(
    3,
    'Which of the following are true about complications after abdominal organ transplantation?',
    'K8 C2 B60 · Post-transplant complications',
    [
      {
        t: 'Hepatic artery thrombosis is more common in paediatric recipients than in adults.',
        d: true,
        n: 'True. The reason is the small vessel calibre [[K8 C2 s. 429]].'
      },
      {
        t: 'Tacrolimus can lower the glomerular filtration rate by vasoconstriction of the afferent arteriole.',
        d: true,
        n: 'True. This mechanism accounts for the nephrotoxicity of ciclosporin and tacrolimus; azotaemia may reverse when the dose is reduced [[K8 C2 s. 429]].'
      },
      {
        t: 'Liver recipients require more intensive immunosuppression than recipients of other organs.',
        d: false,
        n: 'False. The liver is immunologically privileged; less immunosuppression is needed, and it also protects other organs from the same donor [[K8 C2 s. 429]].'
      },
      {
        t: 'In the treatment of PTLD, the level of immunosuppression is reduced.',
        d: true,
        n: 'True. Reducing immunosuppression is one of the basic steps of treatment [[K8 C2 s. 430]].'
      },
      {
        t: 'In the study of 175,000 recipients cited in K8, Kaposi sarcoma is the cancer with the highest standardised incidence ratio.',
        d: true,
        n: 'True. The standardised incidence ratio is 61; lip cancer ranks second with a ratio of 17 [[K8 C2 s. 430]].'
      }
    ]
  );
})();
