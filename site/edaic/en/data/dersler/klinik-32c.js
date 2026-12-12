VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl32c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['siklik', 'Causes and frequency'],
    ['sinir', 'Blood supply of the optic nerve'],
    ['rao', 'Retinal artery occlusion'],
    ['koru', 'Protecting the eye, treating RAO'],
    ['ion', 'Ischaemic optic neuropathy'],
    ['tani', 'Differential diagnosis'],
    ['risk', 'Risk factors'],
    ['pozisyon', 'Head, IOP and fluid'],
    ['akim', 'Blood pressure, blood and vasopressors'],
    ['asa', 'ASA recommendations and management'],
    ['gaz', 'Vitreous gas and N₂O'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/32c'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 32 · Lesson 32c · Miller supplement',
    baslik: 'Perioperative visual loss (POVL): retinal ischaemia, ischaemic optic neuropathy and the ASA prevention guideline',
    lede: `Pressure on the eye threatens the retina, whereas prolonged surgery with blood loss mainly threatens the optic nerve. The first can be prevented by positioning; the second has no effective treatment. ${K8('1142, 1147, 1150')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl32c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl32c-siklik">
  <h2>Causes and frequency: rare, but notable in spine and cardiac surgery</h2>
  <p class="intro">The two main causes of perioperative visual loss (POVL) are ischaemic optic neuropathy (ION) and retinal artery occlusion (RAO). ${K8(1141)} A short summary is in <a href="#/dersler/klinik/27c">Lesson 27c</a>; here the loss after non-ocular surgery is described in detail.</p>
  ${sekil('siklik', 'How many cases per 10,000 operations?', `The dots come from separate studies; their methods and definitions differ. ${K8('1141, 1143, 1147–1148')}`)}
  <ul>
    <li><b>Other causes:</b> cortical blindness, acute glaucoma, choroidal and vitreous haemorrhage, and expansion of a gas bubble after retinal surgery. ${K8(1141)}</li>
    <li><b>All operations:</b> in two large studies perioperative ION was seen about once in 60,000–125,000 anaesthetics. ${K8(1141)}</li>
    <li><b>Trend:</b> the yearly POVL rate fell between 1996 and 2005, and the decline continued in spine surgery. ${K8(1141)}</li>
    <li><b>Quality of the evidence:</b> most of the information comes from retrospective studies, surveys and case reports. ${K8(1141)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl"><caption>Frequency reported in series</caption>
    <thead><tr><th scope="col">Surgery</th><th scope="col">Series</th><th scope="col">Result</th></tr></thead>
    <tbody>
      <tr><td rowspan="5">Spine</td><td>Shen (US Nationwide Inpatient Sample)</td><td>POVL 3.09/10,000 (0.03%) ${K8(1141)}</td></tr>
      <tr><td>Patil</td><td>Overall rate 0.094% ${K8(1141)}</td></tr>
      <tr><td>Stevens</td><td>ION 4/3450 (0.1%) ${K8(1141)}</td></tr>
      <tr><td>Chang and Miller</td><td>ION 4/14,102 (0.028%) ${K8(1141)}</td></tr>
      <tr><td>Rubin, 1998–2012, spinal fusion (more than 2.5 million discharges)</td><td>ION 1.02/10,000; a significant, unexplained decrease over time ${K8(1147)}</td></tr>
      <tr><td rowspan="6">Cardiac</td><td>Shen</td><td>POVL 8.64/10,000 (0.086%) ${K8(1141)}</td></tr>
      <tr><td>Shapira</td><td>AION 8/602 (about 1.3%) ${K8('1141, 1147–1148')}</td></tr>
      <tr><td>Nuttall (Mayo Clinic, 1976–1994)</td><td>ION 17/about 28,000 (0.06%) ${K8(1148)}</td></tr>
      <tr><td>Kalyani (9 years)</td><td>ION 11/9701 (0.11%) ${K8(1148)}</td></tr>
      <tr><td>Rubin, 1998–2012 (more than 5 million discharges)</td><td>794 cases of ION; mean 1.43/10,000 per year ${K8(1148)}</td></tr>
      <tr><td>RAO, 1998–2013 (more than 5.8 million procedures)</td><td>4564 cases of RAO; 7.8/10,000 ${K8(1143)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> The book gives Shen’s rates under the heading of ION. ${K8(1141)} In the original study these rates relate to POVL, which covers ION, cortical blindness and retinal vascular occlusion together.</div>
</section>

<section class="wrap blk ders-sec" id="kl32c-sinir">
  <h2>The front and back of the optic nerve are supplied by separate vessels</h2>
  <p class="intro">Anterior ION (AION) affects the front of the nerve; posterior ION (PION) affects the part beyond the retrolaminar region. The difference in findings arises from these two separate vascular systems. ${K8(1145)}</p>
  ${sekil('sinir', 'Which region becomes ischaemic when each vessel is occluded?', `Schematic longitudinal section; not to scale. ${K8('1145–1146')}`)}
  <p>The boundary is the <b>lamina cribrosa</b>: the elastic, collagenous tissue through which the optic nerve, the central retinal artery (CRA) and the central retinal vein (CRV) pass. ${K8(1145)} The anterior part lies on the retinal side of it and the retrolaminar part behind it. ${K8(1145)} Astrocytes predominate in the anterior nerve, oligodendrocytes and microglia in the posterior nerve. ${K8(1145)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Four regions from front to back</caption>
    <thead><tr><th scope="col">Region</th><th scope="col">Structure</th><th scope="col">Blood supply</th></tr></thead>
    <tbody>
      <tr><td>Superficial nerve fibre layer</td><td>Axons of the retinal ganglion cells ${K8(1145)}</td><td>Mainly retinal arterioles; the temporal part may also receive blood from the posterior ciliary arteries ${K8(1145)}</td></tr>
      <tr><td>Prelaminar</td><td>Most of the volume of the optic disc; adjacent to the peripapillary choroid ${K8(1145)}</td><td>The primary source is the <b>short posterior ciliary arteries</b>. The circle of Zinn–Haller also contributes, but is not present in every eye. The choroidal contribution is disputed ${K8(1145)}</td></tr>
      <tr><td>Laminar</td><td>Transition from glial columns to plates of dense connective tissue; fibres pass through the openings ${K8(1145)}</td><td>Longitudinal capillary anastomoses with the prelaminar region; functional importance uncertain ${K8(1145)}</td></tr>
      <tr><td>Retrolaminar (posterior)</td><td>Myelinated axons and meningeal sheaths; the diameter increases to about 3 mm ${K8(1145)}</td><td>Peripheral centripetal (pial) system and a variable axial centrifugal system ${K8(1145)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>The peripheral centripetal system</b> is the main source of the posterior nerve and is present in every optic nerve. It is formed by the recurrent branches of the peripapillary choroid and the circle of Zinn–Haller. Pial branches of the CRA, the ophthalmic artery, other orbital arteries and the posterior ciliary arteries contribute. The pial branches run within the septa. ${K8(1145)}</li>
    <li><b>The axial centrifugal system</b> consists of small intraneural branches of the CRA and is <b>not present in every eye</b>. This difference may make some people more susceptible to PION. ${K8(1145)}</li>
    <li><b>The retina</b> is supplied by both retinal and choroidal vessels. After RAO some O₂ may continue to reach the outer layers from the choroid by diffusion. ${K8(1142)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-rao">
  <h2>Retinal artery occlusion: pressure and embolism</h2>
  <p class="intro">Central occlusion (CRAO) reduces blood flow in the whole retina and branch retinal artery occlusion (BRAO) only in the affected area; both are usually unilateral. ${K8(1141)}</p>
  ${sekil('iskemi', 'How long can the retina tolerate arterial ligation or pressure on the eye?', `The times come from animal experiments; they cannot be translated directly into a safe time in humans. ${K8('1142–1143')}`)}
  <h3>Four mechanisms</h3>
  <ol>
    <li><b>External pressure on the eye.</b> The most common perioperative cause is incorrect positioning raising intraocular pressure (IOP) enough to stop CRA flow. It is seen most often in prone spine surgery. ${K8(1142)}</li>
    <li><b>Reduced arterial supply.</b> Embolism to the retinal artery or a fall in systemic flow. A paradoxical embolus arising from the operative site may pass through a patent foramen ovale. ${K8(1142)}</li>
    <li><b>Impaired venous drainage.</b> For example, ligation of the jugular vein in radical neck surgery. ${K8(1142)}</li>
    <li><b>Thrombosis due to a coagulation disorder.</b> ${K8(1142)}</li>
  </ol>
  <p>Orbital pressure can also rise with retrobulbar haemorrhage after vascular injury in sinus or nasal surgery. ${K8(1142)}</p>

  <h3>Why is pressure more dangerous?</h3>
  <p>External pressure lowers retinal and choroidal flow <b>together</b>; the inner retinal cells are also more sensitive to pressure. For this reason the time that ischaemia can be tolerated is probably shorter with pressure. ${K8(1142)} Proximal CRA occlusion, on the other hand, does not by itself prove external pressure. ${K8(1142)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Duration of ischaemia that produces damage: animal studies</caption>
    <thead><tr><th scope="col">Study</th><th scope="col">Animal</th><th scope="col">Method</th><th scope="col">Duration</th></tr></thead>
    <tbody>
      <tr><td>Hayreh</td><td>Monkey</td><td>CRA ligation</td><td>&gt;100–240 min. Very little macular damage at 97 minutes, severe and irreversible damage at 240 minutes ${K8('1142–1143')}</td></tr>
      <tr><td>Ettaiche</td><td>Rat (Brown Norway)</td><td>Raised IOP</td><td>20 and 40 min ${K8(1143)}</td></tr>
      <tr><td>Roth, Zhang</td><td>Rat (S-D)</td><td>CRA ligation, raised IOP</td><td>45 and 60 min ${K8(1143)}</td></tr>
      <tr><td>Zhu</td><td>Mouse (ND4)</td><td>Raised IOP</td><td>30, 45, 60 min ${K8(1143)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>Which cells first?</b> In the rat, damage progresses from the inner retina outwards. Ganglion cells are impaired at an IOP of 30–50 mmHg; photoreceptors are preserved up to higher pressures. ${K8(1143)}</li>
    <li><b>Hypotension is not essential.</b> Six of Hollenhorst’s eight patients who became unilaterally blind after prone neurosurgery had no hypotension. In the monkey, 60 minutes of high IOP together with hypotension produced the same picture: retinal oedema, dilated vascular channels, ganglion cell death and then retrograde axon loss in the optic nerve. ${K8(1143)}</li>
  </ul>

  <h3>How is it recognised?</h3>
  <p>Visual loss is painless and the pupillary response is abnormal; the ischaemic retina turns white and the arterioles narrow. ${K8(1142)} The classic appearance is a ground-glass retina and a <b>cherry-red macula</b>. Its absence does not exclude RAO. ${K8(1142)} In BRAO a cholesterol, calcific or pale platelet–fibrin embolus may be seen. ${K8(1142)}</p>
  <div class="cols">
    <div class="card"><h3>Findings suggesting external pressure</h3>
      <ul>
        <li>Unilateral loss, absence of light perception, afferent pupillary defect ${K8(1143)}</li>
        <li>Periorbital or eyelid oedema, chemosis, proptosis, ptosis, ecchymosis or other trauma around the eye ${K8(1143)}</li>
        <li>Supraorbital paraesthesia, hazy cornea, corneal abrasion, loss of eye movements ${K8(1143)}</li>
        <li>Macular or retinal oedema, cherry-red spot, thinned vessels; retinal pigment changes suggest concurrent choroidal ischaemia ${K8(1143)}</li>
        <li>Proptosis and oedema of the extraocular muscles on early orbital CT or MRI ${K8(1143)}</li>
      </ul>
      <p>The picture resembles “Saturday night retinopathy” in intoxicated people. ${K8(1143)}</p></div>
    <div class="card"><h3>Why is the eye easily compressed?</h3>
      <ul>
        <li>Differences in facial anatomy may increase susceptibility to pressure from a mask or headrest. ${K8(1142)}</li>
        <li>In <b>osteogenesis imperfecta</b> the sclera and cornea are thin and exophthalmos is common. ${K8(1143)}</li>
        <li>With a <b>horseshoe headrest</b> the space left for the eye is narrow. Most reports of external pressure involve a horseshoe or rectangular headrest. ${K8(1143)}</li>
        <li>Unilateral RAO has developed even in a patient wearing protective <b>goggles</b> on a square foam headrest; no space was left between the goggles and the headrest. ${K8(1143)}</li>
      </ul></div>
  </div>
  <div class="note"><b>Orbital compartment syndrome is an emergency.</b> Decompression is needed to lower the raised IOP quickly. Causes are intra-orbital haemorrhage, orbital emphysema and bacitracin ointment left in the orbit. It has been reported in endoscopic sinus surgery and in prone spine surgery. ${K8(1143)}</div>

  <h3>Clinical features by type of surgery</h3>
  <ul>
    <li><b>Cardiac surgery, patient factors:</b> giant cell arteritis, transient cerebral ischaemia, embolic stroke, carotid stenosis, hypercoagulability, myxoma, diabetic eye complications, aortic regurgitation. ${K8(1143)}</li>
    <li><b>Cardiac surgery, perioperative factors:</b> haemorrhage, aortic and mitral valve surgery, septal surgery. The common denominator is a tendency to embolism. ${K8(1143)}</li>
    <li><b>Cardiopulmonary bypass (CPB) and microemboli:</b> on retinal angiography a perfusion defect was seen in all patients with a bubble oxygenator and in 50% with a membrane oxygenator. ${K8(1143)} Large numbers of calcific emboli are usual in coronary bypass. ${K8(1143)} In the pig, air embolism causes loss of perfusion, vascular leak, spasm, erythrocyte aggregation and haemorrhage; filling the circuit with perfluorocarbon prevented most of these. ${K8(1143)}</li>
    <li><b>BRAO:</b> the cause is mostly embolism, less often vasospasm. It can cause permanent retinal damage and partial field loss. If the loss is peripheral or the scotoma is small, the complaint may be delayed. ${K8(1143)} A patient who developed BRAO after prone spine surgery had a patent foramen ovale; air, fat or bone marrow embolism from the operative site is possible. ${K8('1143–1144')}</li>
    <li><b>Sinus and orbital surgery:</b> orbital complications occur in about 0.12% of endoscopic sinus surgery and visual loss in about 0.84% of orbital surgery. The risk is higher in repair of multiple facial trauma, optic canal decompression and orbital apex surgery with an intracranial approach. ${K8(1144)}</li>
    <li><b>Inadvertent injection:</b> if 1% lidocaine with adrenaline (epinephrine) is injected into the CRA it can cause damage through spasm or embolism. Drug injection into the head and neck, superselective carmustine into the internal carotid, cosmetic fat into the orbit and angiographic embolisation can also cause blindness. ${K8(1144)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-koru">
  <h2>Protecting the eye in the prone patient and treating RAO</h2>
  <p class="intro">Perioperative RAO usually leaves permanent visual loss and the available treatment is unsatisfactory; the real gain lies in prevention. ${K8(1144)}</p>
  ${sekil('baslik', 'Eye check with a foam headrest and mirror', K8('1143–1144'))}
  <ul>
    <li><b>Most prone procedures:</b> place the head on the square foam headrest, neutral, with the face looking straight down; line the eyes up with the opening. ${K8(1144)}</li>
    <li><b>Checking:</b> verify head and eye position by hand or by eye about <b>every 20 minutes</b>. A foam headrest with a mirror makes it easier to see the eyes. ${K8(1144)}</li>
    <li><b>Do not use goggles:</b> they are not recommended for a patient lying prone on a conventional square foam headrest. ${K8(1144)}</li>
    <li><b>Horseshoe headrest:</b> use with great care; safer options exist. It should not be used in prone <b>cervical</b> spine surgery; the head may slip and compress the eye. Pin fixation is the most effective way to secure the head in this setting. ${K8(1144)}</li>
    <li><b>Nasal, sinus and neuroradiology procedures:</b> avoid accidental injection into the ocular circulation and avoid disturbing that circulation. Blurred vision, eye pain and nausea after sinus surgery suggest an acute rise in IOP; request an ophthalmology consultation immediately. ${K8(1144)}</li>
  </ul>
  <p>Prone positioning is covered in detail in <a href="#/dersler/klinik/32a">Lesson 32a</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>RAO treatments discussed in the book (not a protocol for use)</caption>
    <thead><tr><th scope="col">Intervention</th><th scope="col">Aim and limit</th></tr></thead>
    <tbody>
      <tr><td>Ocular massage</td><td>To lower IOP and move the embolus into peripheral branches ${K8(1144)}</td></tr>
      <tr><td>IV acetazolamide</td><td>May increase retinal blood flow ${K8(1144)}</td></tr>
      <tr><td>5% CO₂ in 95% O₂</td><td>May dilate vessels and increase O₂ delivery from the retina and choroid ${K8(1144)}</td></tr>
      <tr><td>Thrombolysis</td><td>Contraindicated after some operations. In spontaneous CRAO, catheter-directed fibrinolysis via the ophthalmic artery in the first 6–8 hours has been associated with better vision, especially in mild cases ${K8(1144)}</td></tr>
      <tr><td>Local ocular hypothermia</td><td>Reduces damage after ischaemia in animals; the book considers the risk probably low ${K8(1144)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> Catheter-directed fibrinolysis for spontaneous CRAO, as cited in the book, was not found superior to conservative treatment in the EAGLE trial and caused more adverse effects. ${K8(1144)} Acute CRAO requires urgent stroke assessment (AHA 2021); the benefit of ocular massage is unproven and it may cause harm.</div>
</section>

<section class="wrap blk ders-sec" id="kl32c-ion">
  <h2>Ischaemic optic neuropathy: blindness without pressure on the eye</h2>
  <p class="intro">Perioperative ION is mostly the non-arteritic type. After spine surgery it is usually <b>PION</b>; after cardiac surgery <b>AION</b> is more common. ${K8('1144, 1146')}</p>
  ${sekil('disk', 'Optic disc ischaemia over 37 days', `The timeline is from a rodent model of AION; the drawing is schematic. ${K8('1144–1145')}`)}
  <h3>ION outside surgery</h3>
  <p>Spontaneous ION is the leading cause of sudden visual loss over the age of 50; the annual incidence of the non-arteritic type in the USA is about 2.3/100,000. Most spontaneous cases are AION. Arteritic AION is caused by temporal arteritis, generally occurs over the age of 60 and is more common in women. ${K8(1144)}</p>
  <h3>After which operations?</h3>
  <p>Most cases follow cardiac, spinal fusion, head and neck, orthopaedic joint, and nasal and sinus surgery. It has also been reported after vascular, general, urological (radical prostatectomy) and gynaecological surgery, caesarean section and liposuction. ${K8(1144)}</p>
  <h3>Clinical picture</h3>
  <ul>
    <li><b>Timing:</b> typical onset is in the first 24–48 hours; visual loss is often noticed on waking, but recognition may be delayed by sedation. ${K8(1146)}</li>
    <li><b>Vision:</b> painless visual loss, ranging from a field defect to complete loss with no light perception. Colour vision is reduced or lost. In AION an altitudinal (upper or lower half) defect may occur. ${K8('1142, 1146')}</li>
    <li><b>Pupil:</b> afferent defect or unresponsive pupil. ${K8(1146)}</li>
    <li><b>Disc:</b> in AION oedema from the start and possible haemorrhage; in PION a <b>normal disc despite visual loss</b>. In both, optic atrophy develops within weeks to months. ${K8(1146)}</li>
    <li><b>Side:</b> most cases after spine surgery are bilateral. ${K8(1146)}</li>
    <li><b>Investigations:</b> orbital MRI is often inconclusive; sometimes it shows nerve enlargement or perineural change. The visual evoked potential and pattern electroretinogram are abnormal. ${K8(1146)}</li>
  </ul>
  <h3>From ischaemia to axon loss</h3>
  <p>In AION the blood–brain barrier breaks down early: fluorescein leaks from the optic disc even before symptoms and coincides with early oedema. The absence of classic barrier properties in the prelaminar vessels may explain this. The relation of barrier loss to the ischaemic damage is unknown; nitric oxide and oxygen radicals may increase the impairment. ${K8(1144)} In the rat, carotid occlusion makes the optic nerve swell within 24 hours. ${K8(1144)}</p>
  <ul>
    <li><b>Delayed filling:</b> in 76% of AION patients the prelaminar disc fills late; this was not seen in normal eyes. The delay appears to be a primary event rather than a result of oedema. ${K8(1145)}</li>
    <li><b>The watershed (border zone) debate:</b> Hayreh attributes AION to differences in flow between individuals. Arnold and Hepler, however, found late filling of the border zone more often in normal eyes. This points to a fall in pressure in the paraoptic branches of the short posterior ciliary arteries. ${K8(1145)}</li>
    <li><b>Site of the infarct:</b> in AION it is mainly retrolaminar, and it implicates the short posterior ciliary arteries as the source. ${K8(1145)} In a patient with spontaneous AION the axon loss was in the upper nerve around the CRA; the infarct extended 1.5 mm backwards in the intrascleral part of the nerve. ${K8(1146)}</li>
    <li><b>Small disc:</b> with a small cup/disc ratio, axons may be crowded in a narrow opening. A rigid lamina cribrosa, blocked axoplasmic flow and a reduction in neurotrophic factors may contribute to the damage. ${K8(1145)}</li>
    <li><b>PION pathology:</b> in three postoperative cases there was infarction in the intra-orbital part of the nerve. In two patients there was loss of central fibres with preserved peripheral axons. In the third the reverse was seen in one eye and complete loss in the other. ${K8(1146)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-tani">
  <h2>Differential diagnosis: fundus, pupil and visual field</h2>
  <p class="intro">Three bedside questions separate the diagnoses: does the pupil respond to light, is the optic disc swollen, is the retina pale? A responsive pupil, a normal disc and a normal retina suggest cortical blindness. ${K8(1142)}</p>
  ${sekil('tani', 'Fundus, pupillary response and visual field in five diagnoses', `Typical findings; they may vary with the time of examination. ${K8(1142)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Examination findings ${K8(1142)}</caption>
    <thead><tr><th scope="col">Finding</th><th scope="col">AION</th><th scope="col">PION</th><th scope="col">Cortical blindness</th><th scope="col">CRAO</th><th scope="col">BRAO</th></tr></thead>
    <tbody>
      <tr><th scope="row">Optic disc</th><td>Pale swelling, oedema, peripapillary flame-shaped haemorrhage; late atrophy</td><td>Initially normal; late atrophy</td><td>Normal</td><td>Normal; late atrophy</td><td>Normal; late atrophy</td></tr>
      <tr><th scope="row">Retina</th><td>Normal; arterioles may be thin</td><td>Normal; arterioles may be thin</td><td>Normal</td><td>Cherry-red macula, pallor and oedema, narrow arteries</td><td>Embolus may be present; partial whitening and oedema</td></tr>
      <tr><th scope="row">Light reflex</th><td>Absent or RAPD</td><td>Absent or RAPD</td><td><b>Normal</b></td><td>Absent or RAPD</td><td>Normal or RAPD</td></tr>
      <tr><th scope="row">Fixation, accommodation</th><td>Normal</td><td>Normal</td><td>Impaired</td><td>May be impaired with external pressure</td><td>May be impaired with external pressure</td></tr>
      <tr><th scope="row">Optokinetic nystagmus</th><td>Normal</td><td>Normal</td><td>Absent</td><td>Normal</td><td>Normal</td></tr>
      <tr><th scope="row">Response to visual threat</th><td>Present if some vision remains</td><td>Present if some vision remains</td><td>Absent</td><td>Present</td><td>Present</td></tr>
      <tr><th scope="row">Object tracking</th><td>Normal if some vision remains</td><td>Normal if some vision remains</td><td>Absent</td><td>Normal</td><td>Normal</td></tr>
      <tr><th scope="row">Eye muscles</th><td>Normal</td><td>Normal</td><td>Normal</td><td>May be impaired with external pressure</td><td>May be impaired with external pressure</td></tr>
      <tr><th scope="row">Visual field</th><td>Altitudinal defect; scotoma</td><td>Altitudinal defect, scotoma, blindness; usually no light perception</td><td>Hemianopia according to the site of the lesion; the periphery is usually affected</td><td>Usually blind</td><td>Scotoma; periphery usually normal</td></tr>
    </tbody></table></div>
  <p>RAPD: relative afferent pupillary defect. The cherry-red spot is the intact choroidal circulation showing through, because the fovea has no inner retinal cells. A retinal embolus is cholesterol, platelet–fibrin or calcified atheroma. ${K8(1142)} The anatomy of the visual pathway is in <a href="#/dersler/anatomi/06a">Anatomy 06a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32c-risk">
  <h2>Risk factors for ION: spine and cardiac surgery</h2>
  <p class="intro">In lumbar fusion, multivariable analysis found six independent factors: male sex, obesity, Wilson frame, duration of anaesthesia, blood loss and a low colloid fraction of the fluid. ${K8(1147)}</p>
  ${sekil('risk', 'What changes the probability of ION in lumbar fusion?', `Dot: odds ratio (OR); line: the confidence interval in brackets. The horizontal axis is logarithmic. ${K8(1147)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Matched case–control study, 17 centres ${K8(1147)}</caption>
    <thead><tr><th scope="col">Factor</th><th scope="col">Odds ratio (range)</th><th scope="col">p</th></tr></thead>
    <tbody>
      <tr><td>Male</td><td>2.53 (1.35–4.91)</td><td>0.005</td></tr>
      <tr><td>Obesity</td><td>2.83 (1.52–5.39)</td><td>0.001</td></tr>
      <tr><td>Wilson frame</td><td>4.30 (2.13–8.75)</td><td>&lt;0.001</td></tr>
      <tr><td>Duration of anaesthesia, per hour</td><td>1.39 (1.22–1.58)</td><td>&lt;0.001</td></tr>
      <tr><td>Estimated blood loss, per 1 L</td><td>1.34 (1.13–1.61)</td><td>0.001</td></tr>
      <tr><td>Colloid fraction of non-blood replacement, per 5%</td><td>0.67 (0.52–0.82): the probability falls as the share rises</td><td>&lt;0.001</td></tr>
    </tbody></table></div>
  <p>This study is the first large, well-matched ION study. Limitations include failure to distinguish AION from PION, limited preoperative data and the possibility that controls do not represent the general population. ${K8(1147)}</p>

  <h3>The typical patient in the ASA registry</h3>
  <p>The registry contains 93 cases of visual loss after spine surgery. ${K8(1141)} The features of the ION group are summarised below. ${K8(1147)}</p>
  <ul>
    <li><b>Patient:</b> mean age 50, 64% ASA I–II. Hypertension 41%, diabetes 16%, coronary artery disease 10%. ${K8(1147)}</li>
    <li><b>Operation:</b> almost all lasted <b>more than 6 hours</b>; most were multilevel, repeat thoracic, lumbar or lumbosacral fusions. ${K8(1147)}</li>
    <li><b>Blood and fluid:</b> in most the loss was more than 1 L, median 2 L; median lowest haematocrit 26%; median crystalloid about 10 L. ${K8(1147)}</li>
    <li><b>Pressure:</b> the lowest systolic pressure was above 90 mmHg in 33% and 80 mmHg or below in 20%. The fall from baseline in systolic pressure or mean arterial pressure (MAP) was 20–39% in 57% and 40–49% in 25%. Controlled hypotension was used in about 25%. ${K8(1147)}</li>
    <li><b>Position:</b> Wilson frame 30%, Jackson table 27%, soft chest roll 20%; foam pillow 57%, Mayfield headrest 19%. ${K8(1147)}</li>
  </ul>
  <p>Most cases are PION. The registry has no control group. ${K8(1147)}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Ho: AION and PION after spine surgery ${K8(1147)}</caption>
    <thead><tr><th scope="col">Feature</th><th scope="col">AION (5 cases)</th><th scope="col">PION (17 cases)</th></tr></thead>
    <tbody>
      <tr><td>Median age</td><td>53</td><td>43</td></tr>
      <tr><td>Mean duration of surgery</td><td>522 min</td><td>456 min</td></tr>
      <tr><td>Range of lowest MAP</td><td>62–78 mmHg</td><td>52–85 mmHg</td></tr>
      <tr><td>Mean blood loss</td><td>1.7 L</td><td>5 L</td></tr>
      <tr><td>Mean lowest haematocrit</td><td>not reported</td><td>27%</td></tr>
      <tr><td>Crystalloid / colloid</td><td>6.0 / 0.8 L</td><td>8.0 / 2.2 L</td></tr>
      <tr><td>Diabetes; coronary disease; hypertension</td><td>60%; 20%; 40%</td><td>27%; none; 53%</td></tr>
      <tr><td>Onset of symptoms</td><td>40% in the first 24 hours</td><td>59% on waking, 88% in the first 24 hours</td></tr>
      <tr><td>Some improvement in visual acuity</td><td>60%</td><td>65%</td></tr>
    </tbody></table></div>
  <p>Most cases developed after lumbar fusion; the data are based on published cases. ${K8(1147)}</p>

  <h3>Other spine series</h3>
  <ul>
    <li><b>Buono and Foroozan, 83 cases of PION:</b> 54% spine surgery, 13% radical neck dissection, 33% other. Mean age 52, 44 in the spine group; two thirds were male. ${K8('1146–1147')} In 75% it became apparent within 24 hours, and more than 60% were bilateral. In 54% of the affected eyes the initial vision was at the level of light perception. ${K8(1147)}</li>
    <li><b>Means in the same series:</b> lowest haemoglobin 9.5 g/dL (5.8–14.2), lowest systolic pressure 77 mmHg (48–120), blood loss 3.7 L (0.8–16), duration 8.7 hours (3.5–23). Vision improved in 38% of patients; of the 14 patients without initial light perception, 12 (85%) did not improve. The data are based on older case reports. ${K8(1147)}</li>
    <li><b>Myers, 28 patients:</b> lowest systolic pressure and haematocrit did not differ from controls. About 40% of the patients have no risk of vascular disease; hypertension and smoking rates are similar. Controls were not selected at random. ${K8(1147)}</li>
    <li><b>Rubin, spinal fusion:</b> age, transfusion and obesity are associated with risk; female sex is inversely associated. The result depends on the accuracy of the diagnostic codes. ${K8(1147)}</li>
  </ul>

  <h3>Cardiac surgery</h3>
  <ul>
    <li><b>Shapira, 602 patients, CPB with pulsatile flow (25 °C, membrane oxygenator):</b> in AION patients CPB was longer (252 versus 164 min), the lowest haematocrit was lower (18% versus 21%) and weight gain in the first 24 hours was greater (18% versus 11%). The need for vasoactive drugs was also greater. Perfusion pressure was kept above 50 mmHg with phenylephrine, and no difference was found between the groups in flow, perfusion pressure, CO₂ pressure or preoperative vascular risk factors. Symptoms were generally reported on days 1–3, shortly after weaning from mechanical ventilation. ${K8('1147–1148')}</li>
    <li><b>Nuttall:</b> low postoperative haemoglobin, severe vascular disease, angiography within 48 hours before CPB, long CPB, red cells and other blood products. Pressures before and after CPB do not differ. ION was bilateral in 9 of the 17 patients; 5 (29%) had no disc oedema (the study did not separate AION from PION) and 5 (29%) had a cup/disc ratio &lt;0.3. ${K8(1148)}</li>
    <li><b>Rubin:</b> risk is higher with carotid stenosis, stroke, diabetic or hypertensive retinopathy, macular degeneration, glaucoma and cataract. Female sex and uncomplicated type 2 diabetes are associated with lower risk. Previous eye disease may be a clue. ${K8(1148)}</li>
    <li><b>Kalyani:</b> no specific risk factor was found in 11 cases of ION. ${K8(1148)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-pozisyon">
  <h2>Head, intraocular pressure and fluid: the venous side</h2>
  <p class="intro">In prone spine surgery the head should be neutral and at the same level as the heart or higher. On a Wilson frame the head may drop below the back. ${K8(1149)}</p>
  ${sekil('pozisyon', 'How does the head reach heart level on a Wilson frame?', `Schematic side view. ${K8(1149)}`)}
  <p>On a Wilson frame, raise the head with a pillow or tilt the table into reverse Trendelenburg. On a Jackson table the head is kept at the same level as the back. ${K8(1149)}</p>
  <h3>IOP rises in the prone position, but does this explain ION?</h3>
  ${sekil('gib', 'Intraocular pressure in the prone position under anaesthesia', `The three measurements are given as mean ± standard deviation. The position of the supine point on the time axis and the connecting lines are schematic. ${K8(1149)}`)}
  <p>None of the 20 patients in this study developed visual loss. ${K8(1149)} Ocular perfusion pressure may fall even at normal blood pressure. Even so, the largest rise is close to emergence; light anaesthesia may have contributed. There is also no supine control group to separate the effect of fluid. ${K8(1149)}</p>
  <ul>
    <li><b>Pressure on the eye has not been shown to cause isolated ION.</b> In the monkey, when perfusion pressure is above 40 cmH₂O, retinal and prelaminar flow are little affected, and below it they fall in proportion to pressure. When IOP rises very high these flows stop, while retrolaminar flow increases. ${K8(1149)}</li>
    <li><b>Conclusion:</b> a rise in IOP is not expected to produce isolated ION without retinal damage. ${K8(1149)} ION has also been seen with pin fixation and no pressure on the eye, and when the affected eye was uppermost. ${K8(1149)}</li>
    <li><b>IOP and outcome:</b> studies have shown no relation between change in IOP and vision. ${K8(1149)} No relation was found between periorbital oedema, IOP and ION either. ${K8(1149)}</li>
  </ul>
  <h3>The fluid theory: plausible, unproven</h3>
  <p>The central retinal vein leaves through the nerve; excess fluid may create an internal compartment syndrome in the nerve or compress the axons around the lamina cribrosa. ${K8(1149)} In volunteers the prone position increased nerve diameter; venous hypertension may be the reason. ${K8(1149)}</p>
  <ul>
    <li><b>In favour:</b> patients in the ASA registry received a mean of 9.7 L of crystalloid during surgery. Weight gain in cardiac surgery and a low colloid fraction in spine surgery are associated with ION. Colloid may reduce oedema, but such oedema has not yet been demonstrated. ${K8(1149)}</li>
    <li><b>Examples of large-volume fluid replacement:</b> of 13 patients with burns of at least 25% of body surface area, IOP exceeded 30 mmHg in four who received more than 27 L of fluid in 48 hours; the visual outcome was not reported. ${K8(1149)} Most acidotic trauma patients who receive massive blood replacement have abdominal compartment syndrome. ${K8(1149)}</li>
    <li><b>Unknown:</b> the harmful amount and type of fluid and the mechanism could not be defined. ${K8(1149)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-akim">
  <h2>Hypotension, anaemia and vasopressors: the arterial side</h2>
  <p class="intro">Optic nerve flow is autoregulated over a wide range of pressures, but some healthy people lack this protection and there is no clinical method to identify them in advance. ${K8(1146)}</p>
  ${sekil('otoreg', 'Over what pressure range is optic nerve blood flow maintained?', `The plateau ranges come from measurements; the slope outside the plateau is schematic. ${K8('1146, 1150')}`)}
  <ul>
    <li><b>In animals:</b> autoregulation in the monkey and sheep is similar to that of the brain. In the cat, prelaminar, laminar and postlaminar flow remained constant from a MAP of 40 mmHg to above 200 mmHg. In a small group of atherosclerotic monkeys autoregulation is defective; there glucose consumption, not flow, was measured. ${K8(1146)}</li>
    <li><b>In humans:</b> in 13 healthy volunteers disc flow is constant at an ocular perfusion pressure of 56–80 mmHg. In another study, when IOP was greatly raised, flow was preserved down to a perfusion pressure of 22 mmHg. ${K8(1146)}</li>
    <li><b>The exception:</b> in another group flow was preserved until the ocular pressure reached 40 mmHg; but <b>two of 10 young healthy volunteers lacked autoregulation</b>. Posterior ciliary artery flow velocity also falls at very high IOP. ${K8(1146)}</li>
    <li><b>Limit of the method:</b> human studies focus on the anterior nerve. Laser Doppler may also measure retinal flow, depending on penetration depth. Retrolaminar flow cannot yet be measured in humans. ${K8(1150)} The position of the border zones cannot be determined clinically either. ${K8('1149–1150')}</li>
  </ul>
  <h3>Hypotension</h3>
  <p>Case reports have implicated hypotension, but only one case–control study has confirmed the association. Patil reports a higher odds ratio; there the definition, timing and degree of hypotension are unclear. ${K8(1148)} The dangerous threshold is unknown. In a patient with abnormal autoregulation a fall in pressure may still cause ischaemia; when the surgeon asks for hypotension to reduce bleeding, discuss the benefit and the risk together. ${K8(1148)} The appropriate perfusion pressure during CPB is a separate subject. ${K8(1148)}</p>
  <h3>Blood loss and haemodilution</h3>
  <ul>
    <li><b>Practice:</b> in the ASA guideline cited in the book, transfusion is generally not needed if haemoglobin is above 8.0 g/dL; isovolaemic haemodilution is common in spinal fusion. ${K8(1148)} This value is not a threshold that prevents ION. ${K8(1151)} A similar guideline exists for cardiac surgery. Whether this practice should change because of ION is debated. ${K8(1148)}</li>
    <li><b>Uncontrolled bleeding:</b> if volume is not maintained, O₂ delivery to the optic nerve falls and AION or PION may develop. It is unclear how low the haemoglobin concentration must fall and for how long before harm occurs. When volume is maintained, the case for harm is weaker. ${K8(1148)}</li>
    <li><b>Animal data:</b> in the miniature pig, when haematocrit was lowered by 30%, disc flow was preserved and the O₂ pressure at the vitreous surface rose by 15%. In the pig, when haematocrit fell to 15% and MAP to 50 mmHg, flow fell markedly; histology and function were not examined. ${K8('1148–1149')}</li>
    <li><b>Combined effect:</b> in the rat, haemodilution together with extreme head-down tilt impaired the visual evoked potential, ganglion cell activity and the glial response. Be careful when combining the two in humans. ${K8(1149)}</li>
  </ul>
  <h3>Vasopressor</h3>
  <p>Hayreh suggests that in massive haemorrhage the excessive release of vasoconstrictors lowers optic nerve flow. ${K8(1150)} ION has been reported with prolonged adrenaline administration or prolonged bypass during open-heart surgery, with a phenylephrine infusion in one lumbar fusion, and in four critically ill patients who received a vasopressor–inotrope for a long time. ${K8(1150)} According to the book there are no α-adrenergic receptors in the optic nerve and the blood–brain barrier, probably except in the prelaminar region, prevents entry of systemic drugs. The role of vasopressors in ION is uncertain. ${K8(1150)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32c-asa">
  <h2>ASA recommendations, planning and first steps in visual loss</h2>
  <p class="intro">A high-risk patient is one in whom a long operation, significant blood loss, or both are expected. The risk is small and unpredictable. ${K8(1151)}</p>
  ${sekil('uyanma', 'Visual loss on waking: what should you do?', `This diagram shows possible causes. The branches are not criteria for a definite diagnosis or for exclusion. ${K8('1141–1144, 1146, 1150–1151')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Summary of the 2012 ASA recommendations for spine surgery ${K8(1151)}</caption>
    <thead><tr><th scope="col">Topic</th><th scope="col">Recommendation</th></tr></thead>
    <tbody>
      <tr><td>Preoperative</td><td>There is no defined patient characteristic that indicates susceptibility to PION. There is no evidence that an ophthalmic or neuro-ophthalmic examination identifies the high-risk patient. The decision to inform a patient not expected to be high risk is made case by case.</td></tr>
      <tr><td>Blood pressure</td><td>Monitor arterial pressure <b>continuously</b> in the high-risk patient. Controlled hypotension may be associated with visual loss; decide case by case.</td></tr>
      <tr><td>Fluid</td><td>Consider central venous pressure monitoring. In significant blood loss use <b>colloid together with</b> crystalloid.</td></tr>
      <tr><td>Anaemia</td><td>In a high-risk patient expected to have serious blood loss, measure haemoglobin or haematocrit at intervals. No transfusion threshold that eliminates the risk can be defined.</td></tr>
      <tr><td>Vasopressor</td><td>There is not enough evidence to guide the use of α-adrenergic agonists.</td></tr>
      <tr><td>Position</td><td>In the high-risk patient keep the head at heart level or higher if possible. Do not press directly on the eye, to prevent CRAO. There is no evidence that pressure on the eye causes isolated AION or PION; facial oedema is likewise not accepted as a mechanism leading to ION.</td></tr>
      <tr><td>Staging</td><td>In the high-risk patient, dividing the operation into stages may reduce risk; weigh it against cost, infection, thromboembolism and the risk of neurological injury.</td></tr>
      <tr><td>Postoperative</td><td>Assess vision <b>on waking</b> in the high-risk patient. If in doubt request an urgent ophthalmology consultation. Antiplatelet drugs, steroids and IOP-lowering drugs have no role in the treatment of ION.</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> The 2012 box in the book recommends crystalloid together with colloid in significant blood loss. ${K8(1151)} In the 2019 ASA update, crystalloid and colloid may be used separately or together to maintain volume, and controlled hypotension is used in a high-risk patient only if the anaesthetist and surgeon consider it unavoidable.</div>
  <p>The ASA’s 2006 summary contains 7 items and the 2012 summary 22. The 2012 group concluded that the new data did not require major changes, and a newer update was published in 2019. In the 2006 assessment, blood loss, haemoglobin and crystalloid were each assessed <b>individually</b>, and none was associated with POVL. ${K8('1150–1151')}</p>
  <h3>Operative planning and consent</h3>
  <ul>
    <li><b>Duration:</b> risk increases in long fusions. Revision surgery takes longer and involves greater blood loss. Discuss staging with the surgeon, especially if an anterior and a posterior approach are combined. ${K8(1148)}</li>
    <li><b>The cost of staging:</b> multiple operations; the risk of infection, deep vein thrombosis and spinal instability. ${K8(1150)}</li>
    <li><b>Minimally invasive fusion</b> reduces blood loss and fluid requirements, yet ION has still been reported. ${K8(1150)}</li>
    <li><b>A regular preoperative discussion</b> with the surgeon makes it possible to anticipate blood loss and other risks. ${K8(1150)}</li>
    <li><b>Consent:</b> in one institution’s survey, patients wanted to know the risk of visual loss in spine surgery. Discuss it with the high-risk patient earlier, not on the morning of surgery. ${K8(1150)}</li>
  </ul>
  <h3>If ION develops</h3>
  <p>There is no effective treatment; no approach has been shown to alter the course of PION. ${K8(1150)} Because some patients recover spontaneously, isolated reports of success are difficult to interpret. ${K8(1150)}</p>
  <ul>
    <li><b>Pressure and haemoglobin:</b> if ION coexists with marked hypotension or anaemia, correcting them may be appropriate. In two of Stevens’ patients vision improved, and in one the partial improvement later regressed. ${K8(1150)}</li>
    <li><b>Head up:</b> may help if a rise in ocular venous pressure is suspected; balance it against reduced arterial supply. ${K8(1150)}</li>
    <li><b>Acetazolamide, mannitol, furosemide:</b> in theory they reduce IOP or oedema. IOP-lowering and neuroprotective drugs have not been shown to improve the outcome. ${K8(1150)}</li>
    <li><b>Corticosteroid:</b> may reduce acute axon swelling; its benefit is unproven and it may increase wound infection. ${K8(1150)}</li>
    <li><b>Hyperbaric O₂:</b> is associated with improvement in only a few case reports. ${K8(1150)}</li>
    <li><b>The exception:</b> if the visual loss is due to <b>orbital compartment syndrome</b>, urgent decompression (lateral canthotomy) is indicated. ${K8(1150)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-gaz">
  <h2>Gas bubble after vitrectomy and N₂O</h2>
  <p class="intro">In a patient with a gas bubble in the eye, N₂O enlarges the bubble, raises IOP and may occlude retinal vessels; it is not used even weeks later. ${K8(1151)}</p>
  ${sekil('gaz', 'Growth of an SF₆ bubble according to the inhaled gas', `Volume increases are from the book; the section of the eye is schematic. ${K8(1151)}`)}
  <ul>
    <li><b>Persistence:</b> perfluorocarbon gas (C₃F₈) stays in the eye for at least <b>28 days</b>. Visual loss has been reported with N₂O given <b>41 days</b> after vitrectomy and gas tamponade. ${K8(1151)}</li>
    <li><b>Precaution:</b> the patient should carry a warning label stating that there is gas in the eye. Do not use N₂O in a patient who has recently had vitrectomy and gas tamponade. ${K8(1151)}</li>
  </ul>
  <p>Mechanism and SF₆ timing: <a href="#/dersler/klinik/15a">Lesson 15a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32c-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three five-item true–false questions on retinal ischaemia, ischaemic optic neuropathy, prevention and treatment.</p>
  <div data-viz="mtf" data-q="kl32c-1"></div>
  <div data-viz="mtf" data-q="kl32c-2"></div>
  <div data-viz="mtf" data-q="kl32c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl32c-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>After a long lumbar fusion in the prone position with heavy blood loss, the patient wakes and reports painless bilateral visual loss. How do you approach this? ${K8('1146–1147')} What would you plan before and during surgery to reduce the risk?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>I first identify any emergencies.</b> I assess vision, the pupillary light response and the area around the eye, and request an urgent ophthalmology consultation. In orbital compartment syndrome urgent decompression is needed. ${K8('1142–1143, 1150–1151')}</li>
    <li><b>I think of PION first.</b> This becomes more likely if the pupillary response is impaired and the disc is initially normal. ${K8('1142, 1146')}</li>
    <li><b>I interpret the fundus and pupil findings together.</b> Unilateral loss, periorbital oedema and a cherry-red macula suggest CRAO due to pressure; a normal pupillary response and a normal fundus suggest cortical blindness; a swollen and haemorrhagic disc suggests AION. ${K8('1142–1143, 1146')}</li>
    <li><b>I provide supportive care and avoid making unrealistic promises.</b> I correct marked hypotension and anaemia. If I suspect a rise in ocular venous pressure I consider raising the head while protecting arterial perfusion. There is no proven treatment; the ASA states that there is no role for steroids, antiplatelet drugs and IOP-lowering drugs in ION. ${K8('1150–1151')}</li>
    <li><b>I list the risk factors.</b> Male sex, obesity, Wilson frame, prolonged anaesthesia, major blood loss and a low colloid fraction of the fluid. ${K8(1147)}</li>
    <li><b>My prevention plan.</b> Early consent, discussion of staging with the surgeon, continuous arterial pressure monitoring, avoiding unnecessary hypotension, intermittent haemoglobin measurement, maintaining intravascular volume, head at heart level or higher. ${K8('1148–1151')}</li>
    <li><b>I also take specific measures to protect the eyes.</b> Pressure can cause CRAO. My measures: neutral head, eyes in the foam opening, a check about every 20 minutes, a visual examination on waking. ${K8('1144, 1151')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw a longitudinal section of the optic nerve: the retina and lamina cribrosa at the front, the pial vessels and dura behind. Show the short posterior ciliary artery going to the prelaminar region and the pial and central retinal artery branches going to the retrolaminar region; mark the sites of AION and PION. ${K8('1145–1146')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) Why does pressure on the eye suggest CRAO more than isolated ION? ${K8(1149)} (2) The surgeon wants hypotension to reduce bleeding; what do you say? ${K8(1148)} (3) At what haemoglobin concentration does transfusion prevent ION? ${K8('1148, 1151')} (4) How does the picture change in cardiac surgery? ${K8('1143, 1146–1148')} (5) Would you give N₂O to a patient who had a vitrectomy with gas tamponade three weeks ago? ${K8(1151)}</div>
</section>

<section class="wrap blk ders-sec" id="kl32c-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>POVL is rare; it is seen most often in cardiac and spine surgery. The main causes are ION and RAO. ${K8(1141)}</li>
    <li>The most common perioperative cause of CRAO is pressure on the eye: unilateral visual loss, a pale retina, cherry-red macula. ${K8('1141–1142')}</li>
    <li>PION is the typical ION of spine surgery: painless, mostly bilateral, with an initially normal disc. In AION the disc is oedematous from the start and haemorrhage may be seen. ${K8(1146)}</li>
    <li>In cortical blindness the pupillary light response and fundus are normal. ${K8(1142)}</li>
    <li>Risk in lumbar fusion: male, obese, Wilson frame, long duration, blood loss, low colloid fraction. ${K8(1147)}</li>
    <li>Head at heart level or higher and neutral, eye free; check about every 20 minutes. ${K8('1144, 1149')}</li>
    <li>ION has no effective treatment; orbital compartment syndrome needs urgent lateral canthotomy. ${K8(1150)}</li>
    <li>N₂O is not used in a patient who has recently had intraocular gas; visual loss has been reported even on day 41. ${K8(1151)}</li>
    <li>The final position to choose is the natural position that the patient, awake and unsedated, could comfortably tolerate for the duration of surgery. ${K8(1151)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="32c"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/32b">← Sitting and robotic positions, peripheral nerve injury, pressure/bite injuries and NORA</a>
    <a href="#/dersler/klinik/33a">Next: Porphyrias, primary immunodeficiencies, mastocytosis, cystic fibrosis and connective tissue diseases →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl32c-1'] = soru(1, 'On perioperative retinal artery occlusion:', 'K8 C1 B34 · Retinal ischaemia', [
    { t: 'The absence of a cherry-red macula excludes central retinal artery occlusion.', d: false, n: 'False. The cherry-red macula is the classic sign, but its absence does not exclude retinal artery occlusion. [[K8 C1 s. 1142]]' },
    { t: 'The most common mechanism of perioperative central retinal artery occlusion is external pressure on the eye.', d: true, n: 'True. Incorrect positioning can raise intraocular pressure enough to stop central retinal artery flow. [[K8 C1 s. 1142]]' },
    { t: 'Protective goggles are recommended for a patient lying prone on a square foam headrest.', d: false, n: 'False. Goggles are not recommended with this headrest; unilateral retinal artery occlusion has been reported in a patient wearing goggles. [[K8 C1 s. 1143–1144]]' },
    { t: 'In prone cervical spine surgery the safest option for the eye is a horseshoe headrest.', d: false, n: 'False. The horseshoe headrest should not be used in this operation because the head may slip and compress the eye; pin fixation is the most effective way to prevent head movement. [[K8 C1 s. 1144]]' },
    { t: 'External pressure on the eye reduces retinal and choroidal blood flow at the same time.', d: true, n: 'True. Because both circulations are affected together, the time that ischaemia can be tolerated may be shorter with pressure. [[K8 C1 s. 1142]]' }
  ]);

  VERI.sorular['kl32c-2'] = soru(2, 'On perioperative ischaemic optic neuropathy (ION):', 'K8 C1 B34 · Ischaemic optic neuropathy', [
    { t: 'Most cases seen after spine surgery are posterior ION.', d: true, n: 'True. Anterior ION is more common after cardiac surgery. [[K8 C1 s. 1146]]' },
    { t: 'In posterior ION the optic disc is oedematous and haemorrhagic when visual loss begins.', d: false, n: 'False. The disc looks normal at the start; oedema and haemorrhage are findings of anterior ION. [[K8 C1 s. 1142]] [[K8 C1 s. 1146]]' },
    { t: 'In lumbar fusion the Wilson frame has been found to be an independent risk factor for ION.', d: true, n: 'True. In multivariable analysis the odds ratio is 4.30 (2.13–8.75). [[K8 C1 s. 1147]]' },
    { t: 'In lumbar fusion, the higher the colloid fraction of non-blood replacement, the higher the probability of ION.', d: false, n: 'False. For each 5% increase in colloid the odds ratio is 0.67; the probability rises as the colloid fraction falls. [[K8 C1 s. 1147]] [[K8 C1 s. 1149]]' },
    { t: 'ION can occur even with pin fixation of the head and no pressure on the eye.', d: true, n: 'True. Many cases of ION have been reported without pressure on the eye; these include cases in which pin fixation was used. [[K8 C1 s. 1149]]' }
  ]);

  VERI.sorular['kl32c-3'] = soru(3, 'On preventing and managing perioperative visual loss:', 'K8 C1 B34 · ASA recommendations, treatment, intraocular gas', [
    { t: 'According to the 2012 ASA recommendations, steroids are part of the treatment of ION.', d: false, n: 'False. It is stated that antiplatelet drugs, steroids and drugs that lower intraocular pressure have no role in the treatment of ION. [[K8 C1 s. 1151]]' },
    { t: 'In a high-risk patient undergoing spinal surgery, the head should, if possible, be kept at heart level or higher.', d: true, n: 'True. This is the ASA recommendation; a pillow or reverse Trendelenburg may be needed on a Wilson frame. [[K8 C1 s. 1149]] [[K8 C1 s. 1151]]' },
    { t: 'Urgent lateral canthotomy is indicated for visual loss due to orbital compartment syndrome.', d: true, n: 'True. This is the situation that needs urgent decompression. [[K8 C1 s. 1150]]' },
    { t: 'Visual loss has been reported with N₂O given 41 days after vitrectomy with gas tamponade.', d: true, n: 'True. Perfluorocarbon gas stays in the eye for at least 28 days; N₂O is not used in a patient who has recently been given gas. [[K8 C1 s. 1151]]' },
    { t: 'In spine surgery the vision of a high-risk patient should be assessed on waking.', d: true, n: 'True. If visual loss is suspected, an urgent ophthalmology consultation is requested to determine the cause. [[K8 C1 s. 1151]]' }
  ]);
})();
