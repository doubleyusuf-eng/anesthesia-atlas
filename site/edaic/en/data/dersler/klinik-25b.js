VERI.sorular = VERI.sorular || {};
VERI.sorular['kl25b-1'] = {
  no: 1, kok: 'Which red cells are tested against the recipient’s serum?', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 2262–2264]]',
  onermeler: [
    {t: 'Reverse ABO grouping uses the recipient’s red cells.', d: false, n: 'The recipient’s serum is tested against red cells with known ABO antigens. [[K7 s. 2263]]'},
    {t: 'After a single exposure to D antigen, the chance of developing anti-D is 50–70%.', d: true, n: 'A D-negative person has this chance of becoming sensitised after a single exposure. [[K7 s. 2263]]'},
    {t: 'In the indirect Coombs test, adding antiglobulin agglutinates antibody-coated red cells.', d: true, n: 'Serum antibodies bound to the screening cells become visible this way. [[K7 s. 2263]]'},
    {t: 'In the crossmatch, donor serum is mixed with the recipient’s red cells.', d: false, n: 'The test uses the red cells of the selected unit and the recipient’s serum. [[K7 s. 2263]]'},
    {t: 'ABO antibodies are mostly of the IgG class.', d: false, n: 'Most natural antibodies against the missing ABO antigens are IgM. [[K7 s. 2262]]'}
  ]
};
VERI.sorular['kl25b-2'] = {
  no: 2, kok: 'From the blood bank to the operating theatre', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 2264–2266]]',
  onermeler: [
    {t: 'Citrate in CPDA-1 binds calcium.', d: true, n: 'The anticoagulant effect of citrate results from its binding of calcium. [[K7 s. 2264–2265]]'},
    {t: 'Platelet suspensions are routinely stored at 1–6 °C.', d: false, n: 'This range applies to red cells. [[K7 s. 2265]] Platelets can be stored at 20–24 °C. [[K7 s. 2265]]'},
    {t: 'Rapid freezing of plasma helps preserve factors V and VIII.', d: true, n: 'Rapid freezing limits the inactivation of these two labile factors. [[K7 s. 2265]]'},
    {t: 'Slow thawing of fresh frozen plasma yields a fibrinogen-rich precipitate.', d: true, n: 'Fibrinogen and factor VIII are concentrated in cryoprecipitate. [[K7 s. 2265]]'},
    {t: 'A 170 µm filter in the transfusion set traps clots and debris.', d: true, n: 'For red cell transfusion, the set should contain a filter for this purpose. [[K7 s. 2266]]'}
  ]
};
VERI.sorular['kl25b-3'] = {
  no: 3, kok: 'Choosing components in the bleeding patient', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 2266–2268]]',
  onermeler: [
    {t: 'One unit of plasma usually raises factor levels in an adult to 30% of normal.', d: false, n: 'The expected rise is 2–3% per unit. [[K7 s. 2266]] 30% of normal is the treatment target. [[K7 s. 2266]]'},
    {t: 'Red cells in an Rh-positive platelet unit can sensitise an Rh-negative recipient.', d: true, n: 'Even a small number of red cells can expose the recipient to D antigen. [[K7 s. 2267]]'},
    {t: 'Irradiating a granulocyte unit can impair granulocyte function.', d: true, n: 'Irradiation reduces some transfusion problems but can impair cell function. [[K7 s. 2267]]'},
    {t: 'In balanced trauma resuscitation, two units of red cells are given for one unit of plasma.', d: false, n: 'The ratio in the book is one unit each of red cells, plasma and platelets. [[K7 s. 2268]]'},
    {t: 'When choosing a factor concentrate for perioperative bleeding, the thrombotic risk is taken into account.', d: true, n: 'The expected benefit must outweigh any possible increase in thrombotic risk. [[K7 s. 2268]]'}
  ]
};

// Etkileşimli şekillerin açıklamaları, çizim yüklenirken de okunabilir.
const KL25B_OKUMA = {
  grup: [
    'In group A, the red cell carries the A antigen and the serum usually contains anti-B. [[K7 s. 2262]]',
    'In group B, the red cell carries the B antigen and the serum usually contains anti-A. [[K7 s. 2262]]',
    'In group AB, the red cell has both antigens and no natural antibodies against them are expected in the serum. [[K7 s. 2262]]',
    'In group O, the red cell carries neither A nor B antigen and the serum usually contains both anti-A and anti-B. [[K7 s. 2262]]'
  ],
  test: [
    'In forward grouping, test the patient’s red cells separately with anti-A and anti-B reagents to determine which antigens are on the surface. [[K7 s. 2263]]',
    'In reverse grouping, test the patient’s serum against red cells of known ABO group. [[K7 s. 2263]] Because natural ABO antibodies are present in almost everyone, the forward grouping result can be confirmed this way. [[K7 s. 2263]]',
    'To determine the Rh group, test the patient’s red cells with anti-D. [[K7 s. 2263]] If the patient is Rh-negative, look for anti-D by mixing the serum with Rh-positive red cells. [[K7 s. 2263]]',
    'In the antibody screen, the recipient’s serum is mixed with test red cells of known antigen composition. [[K7 s. 2263]] If a specific antibody is present, it coats the cell and the antiglobulin added afterwards agglutinates the red cells. [[K7 s. 2263]]',
    'A crossmatch simulates transfusion in a test tube by mixing the recipient’s serum with red cells from the unit intended for transfusion. [[K7 s. 2263]]'
  ],
  karar: [
    'If ABO- and Rh-compatible red cells are given without a crossmatch when the screen is negative, the incidence of serious haemolytic reactions is less than one in 10,000. [[K7 s. 2264]]',
    'A full crossmatch is often performed in advance if the screen is positive, transfusion is likely or the patient is at risk of alloimmunisation. [[K7 s. 2264]]',
    'In a patient losing blood rapidly whose group is known, an abbreviated crossmatch confirms ABO compatibility in less than five minutes. [[K7 s. 2264]]',
    'If ABO and Rh are not known for certain and waiting for the result is not possible, O Rh-negative red cells can be used. [[K7 s. 2264]]'
  ],
  banka: [
    'Centrifuging one unit of whole blood yields about 250 mL of red cell suspension with a haematocrit of 70%. [[K7 s. 2265]] When preservative saline is added, the unit volume often reaches 350 mL. [[K7 s. 2265]]',
    'After the red cells are removed, recentrifuging the supernatant separates the platelets from the plasma. [[K7 s. 2265]] A platelet unit prepared this way usually contains 50–70 mL of plasma. [[K7 s. 2265]]',
    'About 200 mL of plasma is obtained from one unit of whole blood. [[K7 s. 2265]] Processing and rapidly freezing the remaining plasma helps preserve the activity of the labile factors V and VIII. [[K7 s. 2265]]',
    'When fresh frozen plasma is thawed slowly, a gel-like precipitate rich in factor VIII and fibrinogen forms. [[K7 s. 2265]] The separated cryoprecipitate can be refrozen for storage. [[K7 s. 2265]]'
  ],
  set: [
    'Before connecting each red cell unit, check the details on the bag with both the blood bank document and the recipient’s identification wristband. [[K7 s. 2266]]',
    'The transfusion set should contain a 170 µm filter that traps clots and cellular debris. [[K7 s. 2266]]'
  ],
  plazma: [
    'The usual starting therapeutic dose is 10–15 mL of fresh frozen plasma per kilogram. [[K7 s. 2266]]',
    'In an adult, each unit is usually expected to raise the level of each clotting factor by 2–3%. [[K7 s. 2266]]',
    'The aim of treatment is to bring the clotting factor concentration to 30% of its normal value. [[K7 s. 2266]]'
  ],
  hucre: [
    'Platelet transfusion is needed if thrombocytopenia or platelet dysfunction accompanies bleeding. [[K7 s. 2267]]',
    'When the platelet count is very low, the decision to give prophylaxis depends on the risk of spontaneous bleeding. Before surgery or an invasive procedure, it depends on the increased blood loss associated with the procedure. [[K7 s. 2267]]',
    'In a neutropenic patient whose bacterial infection does not respond to antibiotics, transfusion of granulocytes collected by leucapheresis may be considered. [[K7 s. 2267]]'
  ],
  travma: [
    'Large civilian trauma centres often give components in equal ratios early in resuscitation to prevent or correct the coagulopathy that develops in severe trauma. [[K7 s. 2268]]',
    'A transfusion algorithm that uses appropriate laboratory tests to guide component selection, particularly for plasma, platelets and cryoprecipitate, reduces unnecessary transfusion. [[K7 s. 2268]]',
    'In perioperative coagulopathy and bleeding, prothrombin complex concentrate or recombinant factor VIIa can be added to treatment when the benefit outweighs the possible risk of thrombosis. [[K7 s. 2268]]'
  ]
};

const kl25bSekil = (id, baslik) => `<div class="viz kl25b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl25b_${id}">${KL25B_OKUMA[id].map(s => '<p>'+s+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
const KL25B_NAV = [
  ['grup','Blood groups'], ['test','Compatibility tests'], ['karar','Emergency selection'], ['banka','Blood bank'],
  ['set','Red cells'], ['plazma','Plasma'], ['hucre','Cellular products'], ['travma','Bleeding algorithm'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];

SAYFALAR['dersler/klinik/25b'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 25 · Lesson 25b',
  baslik: 'Blood groups, compatibility testing and intraoperative blood components',
  lede: 'Which red cells do you test the recipient’s serum against? If bleeding is too fast to wait for the test result, which unit do you choose?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL25B_NAV.map(([id,ad],i) => '<button type="button" data-scroll="kl25b-'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl25b-grup"><h2>From the antigen on the red cell to the antibody in the serum</h2>
<p class="intro">The red cell membrane is estimated to carry at least 300 antigenic determinants, and at least 20 blood group systems have been described. [[K7 s. 2262]] ABO and Rh determine blood selection for most transfusions. [[K7 s. 2262]]</p>
${kl25bSekil('grup','Choose a group and say which antibody you expect in the serum')}
<p>Alloantibodies that a person develops against antigens absent from their own red cells are responsible for the most serious transfusion reactions. [[K7 s. 2262]] They may arise spontaneously or develop after sensitisation by a previous transfusion or pregnancy. [[K7 s. 2262]]</p>
<ul><li><b>ABO.</b> The group is determined by the presence or absence of A and B antigens on the red cell: group A has A, group B has B, group AB has both, and group O has neither. [[K7 s. 2262]] During the first year of life, almost everyone who lacks the A or B antigen develops antibodies against the missing antigen. These antibodies are predominantly IgM. [[K7 s. 2262]]</li>
<li><b>Rh.</b> D is one of about 46 Rh antigens. People who carry D are Rh-positive and those who lack it are Rh-negative. [[K7 s. 2262]] The book reports D positivity as about 85% in the white population and 92% in the black population. [[K7 s. 2262]]</li>
<li><b>Sensitisation.</b> Unlike naturally occurring ABO antibodies, anti-D generally develops after an Rh-negative person receives Rh-positive blood or an Rh-negative mother gives birth to an Rh-positive baby. [[K7 s. 2262]] After one exposure to D antigen, the probability is 50–70%. [[K7 s. 2263]]</li>
<li><b>Other systems.</b> Lewis, P, Ii, MNS, Kidd, Kell, Duffy, Lutheran, Xg, Sid, Cartright, YK, Ss and Chido Rodgers are also red cell antigen systems. [[K7 s. 2262]] Kell, Kidd, Duffy and Ss are important exceptions; alloantibodies against the others rarely cause serious haemolysis. [[K7 s. 2262]]</li></ul>
<p><a href="#/dersler/fizyoloji/73">Physiological basis of transfusion →</a></p></section>
<section class="wrap blk ders-sec" id="kl25b-test"><h2>Which samples are tested against each other in compatibility testing?</h2>
<p class="intro">The aim is to detect and prevent in advance a reaction between the antigen on the red cells to be given and the recipient’s antibody. [[K7 s. 2263]] The most severe reactions occur with ABO incompatibility: natural antibody binds the foreign antigen, activates complement and intravascular haemolysis can develop. [[K7 s. 2263]]</p>
${kl25bSekil('test','Identify whose red cells and whose serum are used')}
<p><b>ABO–Rh testing.</b> The group is determined by testing the patient’s red cells with serum containing anti-A and anti-B. [[K7 s. 2263]] Because natural ABO antibodies are present in almost everyone, the group is confirmed by testing the patient’s serum against red cells with known ABO antigens. [[K7 s. 2263]] Rh status is determined with anti-D, and the serum of an Rh-negative patient is checked for anti-D. [[K7 s. 2263]]</p>
<p><b>The antibody screen (indirect Coombs test)</b> looks for the serum antibodies that most often cause non-ABO haemolytic reactions and takes 45 minutes. [[K7 s. 2263]] It is performed routinely on all donor blood, and for prospective recipients it is often requested instead of a crossmatch. [[K7 s. 2263]]</p>
<p>The crossmatch mimics the transfusion: donor red cells are mixed with the recipient’s serum. [[K7 s. 2263]] Its <b>three functions</b> are to confirm the ABO and Rh group, to identify antibodies against other blood group systems and to detect low-titre or weakly agglutinating antibodies. [[K7 s. 2263–2264]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-karar"><h2>Is the screen enough, or is a unit needed now?</h2>
<p class="intro">In elective surgery, the likelihood of needing a unit influences the choice of test, whereas a patient losing blood rapidly may need transfusion before grouping is even complete. [[K7 s. 2264]]</p>
${kl25bSekil('karar','Select a clinical scenario to see what it tells you about compatibility')}
<p><b>Type and screen, or type and crossmatch?</b> When the screen is negative, the risk of a serious haemolytic reaction is less than one in 10,000 when ABO- and Rh-compatible red cells are transfused without a crossmatch. [[K7 s. 2264]] For this reason, a crossmatch beforehand is usually performed only if the screen is positive, transfusion is likely, or there is a risk of alloimmunisation. [[K7 s. 2264]]</p>
<p><b>How long do the tests take?</b> The antibody screen and the full crossmatch take about the same time, but the range of antibodies sought and the red cell sample used differ. [[K7 s. 2263–2264]] A full crossmatch takes 45 minutes and incurs an additional cost. [[K7 s. 2264]] Because it can also detect rare antibodies outside the usual coverage of the screening panel, it offers the highest level of safety. [[K7 s. 2264]]</p>
<p>In emergency selection, the term “universal donor” describes O Rh-negative <b>red cells</b>, which can be used when the recipient’s group is uncertain. [[K7 s. 2264]] In massive transfusion protocols and trauma resuscitation, red cells, fresh frozen plasma and platelets are often used in balanced ratios (1:1:1). [[K7 s. 2264]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-banka"><h2>Which products are obtained from one unit of whole blood?</h2>
<p class="intro">Because almost all collected units are separated into red cells, platelets and plasma, whole blood ready for transfusion is rarely available in civilian practice. [[K7 s. 2265]]</p>
${kl25bSekil('banka','Choose the separation step to trace the origin of the product')}
<div class="viz kl25b-sekil"><div class="viz-head"><h3>Four basic components from the blood bank</h3></div><div data-viz="kl25b_bilesenler"></div><p class="viz-cap" aria-live="polite">Red cells (1–6 °C), fresh frozen plasma, platelets (20–24 °C) and cryoprecipitate. [[K7 s. 2265]]</p></div>
<p><b>Donor and unit screening.</b> Medical conditions that could harm the donor or recipient are excluded first. [[K7 s. 2264]] The collected blood is grouped, screened for antibodies and tested for hepatitis B, hepatitis C, syphilis and human immunodeficiency virus. [[K7 s. 2264]]</p>
<p><b>Preservative solution.</b> In CPDA-1, the most commonly used preservative solution, citrate prevents clotting by binding calcium and phosphate acts as a buffer. [[K7 s. 2264–2265]] Dextrose provides energy for the red cell, and adenosine is a precursor for adenosine triphosphate (ATP) synthesis. [[K7 s. 2265]]</p>
<div class="kl25b-kartlar">
<div class="card"><h3>Red cells</h3><p>They can be stored for 35 days with CPDA-1, after which cell viability falls rapidly. [[K7 s. 2265]] AS-1 (Adsol) or AS-3 (Nutrice) extends shelf life to 6 weeks. [[K7 s. 2265]]</p><p>The usual storage temperature is 1–6 °C. [[K7 s. 2265]] For rare phenotypes, freezing in hypertonic glycerol is usually chosen, and storage can reach 10 years. [[K7 s. 2265]]</p></div>
<div class="card"><h3>Platelets</h3><p>They can be stored for 5 days at 20–24 °C. [[K7 s. 2265]] Today most platelets are collected by apheresis, and one apheresis unit contains as many platelets as 6–8 platelet units prepared from whole blood. [[K7 s. 2265]]</p></div>
<div class="card"><h3>Plasma</h3><p>It is frozen for storage and must be transfused within 24 hours of thawing. [[K7 s. 2265]]</p></div></div>
<p><b>Leucocyte reduction.</b> Many countries, including the United States, have rapidly adopted leucocyte-reduced products to reduce the risk of transfusion-associated febrile reactions, infection and immunosuppression. [[K7 s. 2265]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-set"><h2>Before connecting the red cell unit to the patient</h2>
<p class="intro">To use blood bank resources efficiently, red cells are usually given as a suspension. [[K7 s. 2266]] If the surgical patient also needs volume, crystalloid or colloid can be given simultaneously through a second intravenous line. [[K7 s. 2266]]</p>
${kl25bSekil('set','Find the unit, the filter and the line to be warmed in the picture')}
<p>In intraoperative red cell transfusion, the blood should be warmed to 37 °C during infusion. [[K7 s. 2266]] Omitting warming, particularly when more than 2–3 units will be given, can lead to profound hypothermia. [[K7 s. 2266]]</p>
<p>The level of 2,3-diphosphoglycerate (2,3-DPG) in stored blood is usually low. [[K7 s. 2266]] If hypothermia is also present, the haemoglobin–oxygen dissociation curve can shift markedly to the left and, in theory, favour tissue hypoxia. [[K7 s. 2266]] <a href="#/dersler/fizyoloji/08">Oxygen transport and the dissociation curve →</a></p></section>
<section class="wrap blk ders-sec" id="kl25b-plazma"><h2>Which deficiency does fresh frozen plasma correct?</h2>
<p class="intro">Fresh frozen plasma (FFP) contains all plasma proteins, including most of the clotting factors. [[K7 s. 2266]]</p>
${kl25bSekil('plazma','Distinguish the starting dose, the response per unit and the treatment target')}
<ul><li><b>Factor replacement.</b> Isolated factor deficiency, reversal of warfarin effect and correction of coagulopathy due to liver disease are the indications listed by the book. [[K7 s. 2266]]</li>
<li><b>Continuing bleeding.</b> FFP can be used if bleeding continues after platelets have been given to a patient receiving a massive transfusion. [[K7 s. 2266]] Patients with antithrombin III deficiency or thrombotic thrombocytopenic purpura also benefit. [[K7 s. 2266]]</li>
<li><b>Monitoring.</b> The authors recommend guiding FFP and platelet administration in coagulopathy with point-of-care tests such as thromboelastography (TEG), rotational thromboelastometry (ROTEM) or Sonoclot. [[K7 s. 2266]]</li>
<li><b>Compatibility and safety.</b> The infection risk of each FFP unit is the same as that of one unit of whole blood, and some recipients may become sensitised to plasma proteins. [[K7 s. 2266]] According to the book, an ABO-compatible unit is usually chosen, but this is not mandatory. [[K7 s. 2266]] FFP should also usually be warmed to 37 °C before transfusion. [[K7 s. 2266]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl25b-hucre"><h2>When are platelets and granulocytes chosen?</h2>
<p class="intro">In choosing platelets, bleeding, cell count and function are assessed together. [[K7 s. 2267]] Granulocytes are considered when a patient with neutropenia has a bacterial infection that does not respond to antibiotics. [[K7 s. 2267]]</p>
${kl25bSekil('hucre','Change the starting count and the unit type')}
<div class="note"><b>Atlas note · Unit of platelet counts.</b> The book prints numbers such as 10,000–20,000 together with ×10⁹/L. [[K7 s. 2267]] The correct unit for these numbers is /µL (10,000/µL = 10 × 10⁹/L).</div>
<dl class="kl25b-degerler"><dt>Spontaneous bleeding</dt><dd>If the count is below 10,000–20,000/µL, the risk of spontaneous bleeding is increased, so prophylactic platelets are indicated. [[K7 s. 2267]]</dd>
<dt>Surgery or an invasive procedure</dt><dd>Below 50,000/µL, blood loss at operation increases and prophylactic platelets are often given before the procedure. [[K7 s. 2267]] If the count is above 50,000/µL and platelet function is normal, vaginal delivery or minor surgical procedures can be performed. [[K7 s. 2267]]</dd>
<dt>Expected rise in count</dt><dd>A rise of 5,000–10,000/µL can be expected with one unit prepared from whole blood and 30,000–60,000/µL with one apheresis unit. [[K7 s. 2267]]</dd></dl>
<p><b>ABO and survival.</b> Transfused platelets usually survive 1–7 days. [[K7 s. 2267]] ABO compatibility is preferred and may prolong survival, but is not mandatory. [[K7 s. 2267]] If many ABO-incompatible units are given, the anti-A or anti-B antibodies in the 70 mL of plasma in each unit can cause haemolysis of the recipient’s red cells. [[K7 s. 2267]]</p>
<p><b>Rh and sensitisation.</b> The small number of red cells remaining in an Rh-positive platelet unit can sensitise an Rh-negative recipient. [[K7 s. 2267]] Rh immunoglobulin can protect against sensitisation after this exposure. [[K7 s. 2267]]</p>
<p><b>Granulocyte support.</b> Because their circulating life is very short, about 10¹⁰ granulocytes are usually needed per day. [[K7 s. 2267]] Irradiating the unit reduces graft-versus-host reaction, pulmonary endothelial damage and other leucocyte transfusion problems, but can impair granulocyte function. [[K7 s. 2267]]</p>
<p>The availability of granulocyte colony-stimulating factor (G-CSF) and granulocyte-macrophage colony-stimulating factor (GM-CSF) has greatly reduced the need for granulocyte transfusion. [[K7 s. 2267]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-travma"><h2>Balanced start in severe trauma, targeted treatment in coagulopathy</h2>
<p class="intro">In damage control resuscitation, carried over from military trauma experience to civilian trauma care, each unit of red cells is accompanied by one unit each of FFP and platelets (1:1:1). [[K7 s. 2268]] This early equal-ratio approach aims to prevent or correct trauma-induced coagulopathy. [[K7 s. 2268]]</p>
${kl25bSekil('travma','Compare early replacement with test-guided treatment options')}
<p>In surgery, unnecessary use of blood products carries risk and consumes expensive and limited resources. [[K7 s. 2268]] A transfusion algorithm guided by appropriate laboratory tests, particularly for plasma, platelets and cryoprecipitate, reduces unnecessary use. [[K7 s. 2268]] Based on military trauma and elective cardiac and orthopaedic surgery studies, prophylactic tranexamic acid or epsilon-aminocaproic acid is often given to reduce blood loss. [[K7 s. 2268]] Factor concentrates such as prothrombin complex concentrate or recombinant factor VIIa are added to the treatment of perioperative coagulopathy and bleeding when the benefit outweighs the possible risk of thrombosis. [[K7 s. 2268]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="kl25b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl25b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl25b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl25b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>In severe trauma, the patient is losing blood rapidly and the blood group has not yet been established. [[K7 s. 2264–2268]] Which red cells do you start with, what do you check when connecting the unit, and how do you guide component choice as bleeding continues?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>If transfusion cannot wait for the result, O Rh-negative red cells can be used; if the group is known, an abbreviated crossmatch confirms ABO compatibility in less than five minutes. [[K7 s. 2264]]</li>
<li>I match each unit against the blood bank document and the identification wristband, use a set with a 170 µm filter and warm the blood to 37 °C during infusion. [[K7 s. 2266]]</li>
<li>In early resuscitation of severe trauma, adding one unit each of FFP and platelets for every unit of red cells is the balanced approach. [[K7 s. 2268]]</li>
<li>As bleeding and coagulopathy continue, I choose the component using the appropriate laboratory data and use point-of-care coagulation analysis in deciding on FFP and platelets. [[K7 s. 2266–2268]]</li></ol>
<div class="note"><b>Draw/Explain.</b> In a two-branch diagram starting from rapid blood loss, show the path to follow if ABO/Rh is known and if it is not. [[K7 s. 2264]]</div>
<div class="note plain"><b>Follow-up questions.</b> How do the red cells used in the screen differ from those in the crossmatch? [[K7 s. 2263]] What different risks do the plasma of a platelet unit and the small number of red cells it contains pose for the recipient? [[K7 s. 2267]]</div></section>
<section class="wrap blk ders-sec" id="kl25b-ozet"><h2>Summary</h2><ul class="ozet">
<li>The antibody screen looks for common non-ABO antibodies, whereas the crossmatch tests the red cells of the selected unit against the recipient’s serum. [[K7 s. 2263–2264]]</li>
<li>For every red cell unit, identity matching, the filter and warming are separate safety steps. [[K7 s. 2266]]</li>
<li>Early resuscitation in severe trauma emphasises equal ratios of blood components. In perioperative coagulopathy, laboratory results guide component selection. [[K7 s. 2268]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="25b"></div>
<div class="ders-gec"><a href="#/dersler/klinik/25a">← Intravascular volume assessment, crystalloids/colloids and perioperative fluids</a><a href="#/dersler/klinik/25c">Next: Transfusion complications, massive transfusion, blood conservation and sickle cell disease →</a></div></section>`
};
