VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs04a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (ad, metin, s) => `<tr><th scope="row">${ad}</th><td>${metin} ${K8(s)}</td></tr>`;

  const NAV = [
    ['rol', 'The anaesthetist’s role'],
    ['deprem', 'Earthquake'],
    ['ezilme', 'Crush injury'],
    ['tetanoz', 'Tetanus'],
    ['tsunami', 'Tsunami'],
    ['ruzgar', 'Hurricane and tornado'],
    ['kitlik', 'Fluid shortage'],
    ['triyaj', 'Command and triage'],
    ['silah', 'Mass shooting'],
    ['patlama', 'Blast and tourniquet'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/resus/04a'] = {
    grup: 'dersler',
    eyebrow: 'Resuscitation · Chapter 4 · Lesson 04a · Miller supplement',
    baslik: 'Natural disasters, crush syndrome, triage for blast injuries and mass casualty incidents, and hospital incident command',
    lede: `In a disaster the number of patients rises while transport and communication may fail, and electricity, oxygen and staff may run short. ${K8(609)} This lesson highlights what anaesthetists can learn from real disasters: which technique worked, what was wasted, and who was sent where. ${K8('608–618')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs04a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs04a-rol">
  <h2>The building is still standing, so why has the hospital stopped functioning? Where does the anaesthetist go?</h2>
  <p class="intro">National, regional and hospital-level plans cover preparedness, emergency response and recovery. ${K8(608)} The aim is to prevent new injury and reduce damage by using resources and staff as well as possible. ${K8('608–609')} The plan should not assume that the anaesthetist will work only in the operating theatre. ${K8(609)}</p>
  ${sekil('hastane', 'What stops in a hospital when one line is cut?', `Schematic cross-section. The badges represent anaesthetists and the moving paper represents the runner. ${K8('609, 611, 616')}`)}
  <ul>
    <li><strong>Emergency department and field:</strong> If there are enough anaesthetists in the theatre but too few doctors to perform triage and resuscitation, anaesthetists should volunteer for these duties. ${K8(609)}</li>
    <li><strong>Intensive care:</strong> Most hospitals do not have enough intensivists for all the seriously injured. ${K8(609)} The anaesthetist can take on this role temporarily; with or without formal intensive care training, they should expect a key role. ${K8(609)}</li>
    <li><strong>Why the anaesthetist?</strong> Anaesthetists combine knowledge of pharmacology and physiology with experience in resuscitation and critical care and the ability to relieve pain. ${K8(609)}</li>
  </ul>
  <h3>The toll on disaster responders</h3>
  <p>Long working hours, inadequate rest, terrible injuries and witnessing the prolonged suffering of children can affect responders for months or years. ${K8(611)} In the first hours and days, focusing on the task helps responders set their feelings aside. As critical needs are met, they begin to confront the physical, mental and emotional trauma. ${K8(611)} Meanwhile the doctor is also expected to give psychological support to devastated families. ${K8(611)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-deprem">
  <h2>Earthquake: which anaesthetic is given when there is no oxygen?</h2>
  <p class="intro">After the magnitude 7.0 Haiti earthquake of 12 January 2010, teams on land lacked supplemental oxygen and sterile conditions and had limited anaesthetic supplies for the first few days. ${K8('609–610')} Single-shot blocks provided the solution. ${K8(610)}</p>
  ${sekil('cadir', 'Single-shot block in a tent operating theatre', `Representative drawing. The source does not state the type of block, the site of entry or whether ultrasound was used. ${K8(610)}`)}
  <p>Initially, amputations were performed under local anaesthesia. ${K8(610)} Once anaesthetists experienced in single-shot blocks arrived, about 1000 operations, including major orthopaedic procedures, could be performed; the same team also took over postoperative care and analgesia. ${K8(610)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Haiti 2010: the scale of the disaster and the floating hospital</caption>
    <tbody>
      ${satir('Human toll', 'More than 130,000 deaths, 1.5 million people displaced', 609)}
      ${satir('Destruction', 'More than 80% of schools and more than 50% of hospitals were destroyed', 609)}
      ${satir('Bottleneck', 'There was no access to the country’s only airport; for a time the US Air Force controlled air traffic', 609)}
      ${satir('USNS Comfort', 'Hospital ship converted from an oil tanker; according to the book, deployed off the coast of Haiti within the first 72 hours', 609)}
      ${satir('Patient', 'More than 850; 237 were children, one a premature newborn', 609)}
      ${satir('Most common cause', 'Musculoskeletal injury, about 40% of admissions', 609)}
      ${satir('Surgery', '843 procedures on 454 patients in 5 weeks; 58 were amputations. [[K8 C2 s. 609]] Mean stay 8 days', 609)}
    </tbody></table></div>
  <p>Care on the ship was close to “normal” compared with the facilities on land. ${K8(610)} Almost all medical facilities in Port-au-Prince were damaged or destroyed; volunteers worked in tents and improvised clinics. ${K8(610)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-ezilme">
  <h2>The patient pulled from the rubble: why does a crush injury damage the kidneys?</h2>
  <p class="intro">Crushed muscle releases myoglobin through rhabdomyolysis; myoglobin is a potent nephrotoxin. [[K7 s. 2478]]</p>
  ${sekil('ezilme', 'From crushed muscle to the kidney', 'Schematic illustration. The circulation is simplified. The two views do not show the moment release begins. [[K7 s. 2478]]')}
  <p>The mechanism and kidney protection are covered in the lesson <a href="#/dersler/yogun/04b">Azotaemia and acute kidney injury</a>.</p>
  <div class="note plain"><b>Atlas note.</b> Miller does not cover crush syndrome separately in this chapter. In severe muscle damage, potassium entering the circulation especially as the compression is released can cause hyperkalaemia, and myoglobin can cause acute kidney injury.</div>
</section>

<section class="wrap blk ders-sec" id="rs04a-tetanoz">
  <h2>Is mask ventilation possible in tetanus despite trismus?</h2>
  <p class="intro">In Haiti, low vaccination rates increased the risk of tetanus in people with contaminated wounds. ${K8(610)} Anaesthetists encountered cases of tetanus in Haiti during the recovery period. ${K8(610)}</p>
  ${sekil('tetanoz', 'Which route stays open in trismus?', `Schematic sagittal section. ${K8(610)}`)}
  <p>The causative organism is the anaerobe <em>Clostridium tetani</em>. ${K8(610)} Severe neck stiffness, trismus and restricted chest wall movement complicate both airway management and ventilation. ${K8(610)} The toxin’s effects and treatment are in the lesson <a href="#/dersler/klinik/10b">Clinical 10b</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Two cases on the USNS Comfort</caption>
    <thead><tr><th></th><th>Case 1</th><th>Case 2</th></tr></thead>
    <tbody>
      <tr><th scope="row">Technique</th><td>Limited mouth opening. Generalised rigidity improved markedly after inhalational induction with sevoflurane. ${K8(610)} Several anaesthetic agents with muscle-relaxant effects were then given. ${K8(610)}</td><td>Inhaled sevoflurane and repeated doses of general anaesthetic agents. ${K8(610)} No neuromuscular blocking agent was given. ${K8(610)}</td></tr>
      <tr><th scope="row">Outcome</th><td>Persistent muscle weakness, retained secretions, pneumonia and death. ${K8(610)}</td><td>Full recovery. ${K8(610)}</td></tr>
    </tbody></table></div>
  <p>In the second case the team made use of the muscle-relaxant effect of the inhalational anaesthetic and did not use a neuromuscular blocking agent. ${K8(610)} The team recommended allocating scarce drugs to the patients who need them most. ${K8(610)} The two cases do not show that either technique is superior. ${K8(610)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-tsunami">
  <h2>Tsunami: when can the medical team intervene?</h2>
  <p class="intro">A tsunami is a very large sea wave caused by an undersea earthquake, a volcanic eruption or another major geological movement. ${K8(611)} Many deaths occur in the first phase, from drowning and debris impact; doctors can make a difference in the phases that follow. ${K8(611)}</p>
  ${sekil('tsunami', 'Three phases after the wave', `The time axis is not to scale. ${K8('611–612')}`)}
  <p>The magnitude 9.1 earthquake in the Indian Ocean on 26 December 2004 created waves that struck the coasts of 14 countries. ${K8(611)} More than 230,000 people died, tens of thousands were injured and about 5 million people were displaced. ${K8(611)} The busy tourist season and almost complete lack of warning increased the death toll. ${K8(611)} In Aceh, the worst affected, the waves exceeded 25 metres and more than 100,000 people died. ${K8(611)}</p>
  <h3>What did the team that arrived the next day see?</h3>
  <p>A team led by one surgeon and one anaesthetist in Thailand, with 17 surgeons and 6 anaesthetists, reached Phang-Nga a day later and operated on 107 patients in 3 days. ${K8(612)}</p>
  <ul>
    <li><strong>Injury:</strong> Mostly soft tissue wounds and fractures. ${K8(612)}</li>
    <li><strong>Anaesthesia:</strong> Mostly general anaesthesia with rapid sequence induction; spinal, regional or local in selected patients. ${K8(612)}</li>
    <li><strong>Agent:</strong> The only inhalational agent available was halothane. ${K8(612)} An anaesthetist going to a disaster should be able to use older drugs too. ${K8(612)}</li>
    <li><strong>Desaturation:</strong> It was more frequent in theatre than in other rescue missions. ${K8(612)} Seawater aspiration and pulmonary contusion were possible causes. ${K8(612)} The management of drowning is covered in <a href="#/dersler/yogun/04a">Intensive care 04a</a>.</li>
    <li><strong>Laboratory:</strong> When the laboratory is inaccessible, decisions on fluids, electrolytes, antibiotics and blood products may rest on clinical assessment. ${K8(612)}</li>
  </ul>
  <h3>The real shortage: local health workers</h3>
  <p>An estimated 60% of health workers in Aceh died or went missing. ${K8('612–613')} During the relief operation, USNS Mercy provided 3 operating theatres and 50 beds. Of the 154 patients who underwent surgery, only 8.4% needed it as a direct result of the tsunami. ${K8(613)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>How it differs from the earthquake</caption>
    <thead><tr><th></th><th>Haiti earthquake</th><th>2004 tsunami (Aceh)</th></tr></thead>
    <tbody>
      <tr><th scope="row">Casualty profile</th><td>Relatively many survivable injuries ${K8(613)}</td><td>High death-to-injury ratio ${K8(613)}</td></tr>
      <tr><th scope="row">Most needed</th><td>Trauma care first, then replacing lost healthcare staff ${K8(609)}</td><td>Replacing lost healthcare staff took priority over bringing in extra surgical teams ${K8(613)}</td></tr>
      <tr><th scope="row">Anaesthesia</th><td>On land: local, then single-shot block ${K8(610)}</td><td>On the ship: inhalational anaesthesia supplemented with an opioid and a neuromuscular blocking agent ${K8(613)}</td></tr>
    </tbody></table></div>
  <p>One of the main reasons general anaesthesia was chosen on the ship was the language barrier between patient and anaesthetist; equipment for regional anaesthesia was also limited. ${K8(613)} The team found recovery from general anaesthesia easier and safer than from a neuraxial or regional block in these conditions. ${K8(613)} Blood is also a scarce resource: 122 units of red cells, 13 units of plasma and 4 units of cryoprecipitate were used. ${K8(613)}</p>
  <details class="card"><summary><b>Preparation and handover for the Aceh mission (2005)</b></summary>
    <ul>
      <li>An up-to-date record of all routine vaccines; also typhoid and hepatitis A vaccines. ${K8(612)}</li>
      <li>Malaria prophylaxis. ${K8(612)}</li>
      <li>A negative-pressure compartment for patients with active tuberculosis. ${K8(612)}</li>
      <li>Cultural preparation: local belief and law can be decisive in consent and end-of-life decisions. ${K8(612)}</li>
      <li>Support left behind on departure: the team donated a portable monitor and anaesthetic drugs to the local hospital. ${K8(613)}</li>
    </ul></details>
</section>

<section class="wrap blk ders-sec" id="rs04a-ruzgar">
  <h2>Hurricane and tornado: few deaths, long outages</h2>
  <p class="intro">A hurricane is a tropical storm with sustained winds of at least 74 mph (119 km/h). ${K8(613)} It causes fewer immediate deaths than an earthquake or tsunami; the main burden is flooding, unreachable patients and months of disruption to services. ${K8('613–614')}</p>
  ${sekil('ruzgar', 'Houses, trees and electricity as wind speed rises', `Schematic, according to the Saffir-Simpson scale. ${K8(614)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Saffir-Simpson scale</caption>
    <thead><tr><th>Category</th><th>Wind</th><th>Expected outage and damage</th></tr></thead>
    <tbody>
      <tr><th scope="row">1</th><td>119–153 km/h (74–95 mph)</td><td>Damage to roofs, cladding and gutters; power outage lasting a few days ${K8(614)}</td></tr>
      <tr><th scope="row">2</th><td>154–177 km/h (96–110 mph)</td><td>Major roof and facade damage; roads blocked; almost complete power outage for days to weeks ${K8(614)}</td></tr>
      <tr><th scope="row">3</th><td>178–208 km/h (111–129 mph)</td><td>Roof structure severely damaged or torn off; no power or water for days to weeks ${K8(614)}</td></tr>
      <tr><th scope="row">4</th><td>209–251 km/h (130–156 mph)</td><td>Most of the roof or some exterior walls may collapse. ${K8(614)} The area may be isolated, and power cuts and housing problems may last weeks or months ${K8(614)}</td></tr>
      <tr><th scope="row">5</th><td>≥ 252 km/h (≥ 157 mph)</td><td>Most homes may be destroyed. ${K8(614)} Fallen trees and poles may cut off transport. ${K8(614)} Power cuts and housing problems may last weeks or months ${K8(614)}</td></tr>
    </tbody></table></div>
  <p>Wind determines the category, but flooding is a separate hazard. ${K8(613)} Katrina (August 2005) intensified to category 5 over the Gulf with 175 mph winds and made landfall as a category 3 hurricane. ${K8(613)} In some parts of the Mississippi coast the storm surge rose 25–28 ft above normal tide. ${K8(613)} In New Orleans the water overtopped the levees and 80% of the city was flooded. ${K8(613)} Rainfall was 8–14 inches and the damage exceeded 100 billion dollars. ${K8(613)}</p>
  <h3>The storm passes, the staffing gap remains</h3>
  <ul>
    <li>The two largest teaching hospitals in New Orleans closed; Charity Hospital never reopened. ${K8(614)}</li>
    <li>After Katrina and Rita, the annual number of anaesthesiology graduates in Louisiana fell from 24 in 2004 to 13 in 2007; the number of anaesthetists decreased. ${K8(614)}</li>
    <li>Of the anaesthetists who responded to a 2006 survey, 37% reported difficulty filling vacancies in their group and 92% reported that daily case numbers had risen. ${K8(614)} The number of obstetric patients who had received no antenatal care rose disproportionately. ${K8(614)}</li>
    <li>Two medical schools whose buildings were damaged returned to teaching within 4 weeks using facilities in other cities. ${K8(614)} Finding places for clinical students was harder than relocating preclinical students. ${K8('613–614')}</li>
  </ul>
  <h3>Tornado: destruction within seconds, then fungal infection</h3>
  <p>A tornado is shorter-lived but can cause devastation in seconds or minutes. The tornado that struck Joplin on 22 May 2011 was EF-5 on the Enhanced Fujita scale. ${K8(611)} In some hospitals the backup generator also failed; surgery and anaesthesia continued by torchlight. ${K8(611)} When a tornado destroys a hospital, one of the hardest tasks is restoring the infrastructure, including access to electronic health records; if preparations have been made, routine care can be resumed in a reasonable time. ${K8(611)}</p>
  <p>Afterwards a group of patients developed <strong>necrotising cutaneous mucormycosis</strong>; the cases were scattered along the path of the tornado. ${K8('611–612')} In a wound infection that progresses after a disaster, an opportunistic organism should be considered. ${K8(611)} Emergency surgery that controls the rapidly spreading infection is critical for survival, and the anaesthetist is part of this chain. ${K8(611)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-kitlik">
  <h2>How can a distant disaster deplete your IV fluid supplies?</h2>
  <p class="intro">In September 2017 Hurricane Maria weakened from category 5 to 4 and struck Puerto Rico. ${K8(615)} Water and electricity supplies, communications and transport were disrupted. ${K8('614–615')} According to estimates reported in the book, 1000–2800 people died. ${K8('614–615')} About half of the 0.9% normal saline bags used daily in US hospitals were produced here. ${K8(615)} When the factories stopped, the shortage spread across the whole country. ${K8(615)}</p>
  ${sekil('ringer', 'How did one centre track its weekly use of lactated Ringer’s?', `Data from the University of Nebraska Medical Center. The last three units are shown as one group. The bar segments are approximate; 910 and 892 are stated in the book. ${K8(615)}`)}
  <p>Many hospitals initially sought supplies abroad, spreading the shortage to other countries. ${K8(615)} The real solution was to prevent waste and to question every millilitre. ${K8('608, 615')} Anaesthetists developed the strategy with other doctors, pharmacists, nurses and managers. ${K8(615)}</p>
  <h3>Conservation steps (2017)</h3>
  <ol>
    <li><strong>16 November:</strong> The flushing protocol was revised and 250 mL bags were removed from the Omnicell system. ${K8(616)}</li>
    <li><strong>21 November:</strong> The availability of bolus electrolytes and their presentation in syringes were standardised and restricted. ${K8(616)}</li>
    <li><strong>28 November:</strong> Staff switched to a syringe pump for insulin infusions. ${K8(616)} In the operating theatre, staff switched from gravity-fed drips to infusion pumps for fluid administration. ${K8('615–616')}</li>
    <li><strong>5 December:</strong> Supplier information was updated and a plan was drawn up for effective communication with suppliers. ${K8(616)}</li>
  </ol>
  <p>The shortage also forced teams to use different fluids and drugs from those they normally used. ${K8(615)} The lasting lesson is that tying production to a single region is not sustainable. ${K8(615)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-triyaj">
  <h2>Command and triage: what did Bellevue teach on 11 September?</h2>
  <p class="intro">The book does not give a separate command chart. ${K8(616)} The division of tasks here is based on the account of an anaesthetist at Bellevue Hospital, 2.5 miles from the attack site. ${K8(616)} The definition of a mass casualty incident and priorities when capacity is exceeded are in <a href="#/dersler/resus/01c">Lesson 01c</a>.</p>
  ${sekil('triyaj', 'Which triage colour on arrival? Who stays with the patient?', `The three-colour system used at Bellevue. ${K8(616)}`)}
  <p>A senior anaesthesia resident or critical care fellow was assigned to each patient triaged as yellow who might need airway intervention or sedation. ${K8(616)}</p>
  <p>There was no major infrastructure failure at Bellevue. ${K8(616)} The team recommended that the chief engineer be involved in case the power or oxygen supply failed. ${K8(616)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>The problem and the lesson learned</caption>
    <thead><tr><th>Problem</th><th>What should be done?</th></tr></thead>
    <tbody>
      ${satir('The telephones did not work', 'Radio and satellite communication should be available in advance; how the mobile phone network behaves under overload cannot be predicted. [[K8 C2 s. 616]] At Bellevue, medical students acted as runners under the doctors’ orders.', 616)}
      ${satir('Who is who?', 'Everyone should write their name, specialty and title on their shirt; face-to-face communication becomes faster.', 616)}
      ${satir('Fluids, drugs and kits worth thousands of dollars were opened unnecessarily', 'Supplies should be opened only after the patient’s need is confirmed.', 616)}
      ${satir('Risk of crowding at the nearby hospital', 'A plan for sending patients to the other trauma centres should be made in advance.', 616)}
      ${satir('The 100-bed field hospital could not operate at full capacity', 'Resources for anaesthesia were insufficient, so do not assess capacity by bed numbers alone.', 616)}
      ${satir('Risk of interruption to the power or oxygen supply', 'The chief engineer should be on the team; they fix the fault or activate the backup plan.', 616)}
      ${satir('Burnout', 'When the first wave slows, compulsory shifts should begin and staff who need rest should be sent home.', 616)}
    </tbody></table></div>
  <p>About 3000 people died in the attack. ${K8(616)} The event led health systems towards more formal triage plans that give priority to clinical access centres near potential targets. ${K8(608)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-silah">
  <h2>Mass shooting: why is the bullet track misleading?</h2>
  <p class="intro">In the book’s comparison, a rifle bullet is faster than a typical handgun bullet and transfers more energy to tissue. ${K8(617)} Wide tissue damage can be seen around the bullet path. ${K8(617)}</p>
  ${sekil('mermi', 'The same organ, two different bullets', `Organ example, speed, energy and width of damage are schematic. The bars do not show a numerical ratio. ${K8(617)}`)}
  <p>In a typical handgun wound, the radiologist may see a laceration about the width of the bullet. ${K8(617)} After the AR-15 attack in Parkland, however, the organs were “crushed and fragmented”, and the tissue around the track was destroyed over a wide area. ${K8(617)}</p>
  <h3>What does the anaesthetist ask for in advance?</h3>
  <ul>
    <li><strong>Vascular access:</strong> Establish additional vascular access before or during surgery. ${K8(617)}</li>
    <li><strong>Blood products:</strong> Request additional blood products early, because the tamponade effect may be lost when the abdomen or chest is opened. ${K8(617)} The details of massive transfusion are in <a href="#/dersler/resus/01a">Lesson 01a</a>.</li>
  </ul>
  <div class="card"><h3>Case card · Las Vegas, 1 October 2017</h3>
    <p>A single gunman fired more than 1000 rounds from the 32nd floor of a hotel into a concert crowd; that night 58 people died and more than 400 were wounded. ${K8(617)} The anaesthetist called in from home checked the machine, prepared the drugs and waited for the haemodynamically unstable patient; the expected patient could not be saved. ${K8(617)} Other patients were admitted according to triage priority, and surgery continued for days and weeks. ${K8(617)}</p></div>
  <p>The book defines a mass shooting as one person firing and killing four or more people. ${K8(617)} In the USA, 158 incidents were counted between 1966 and November 2018. ${K8(617)} The text reports 1135 deaths, including 186 children or young people. The chapter’s key points give a total of 1123 deaths. ${K8('608, 617')}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-patlama">
  <h2>Blast: when is a tourniquet really a tourniquet?</h2>
  <p class="intro">A tourniquet works if it is tight enough to stop arterial flow completely. ${K8(618)} Many of those applied in Boston were not this tight. ${K8(618)}</p>
  ${sekil('turnike', 'Arterial flow as tightness increases', `The relation between tightness and flow is schematic. The slider does not show a pressure threshold or a measured flow curve. ${K8(618)}`)}
  <p>On 15 April 2013, two explosions occurred 12 seconds apart near the finish line of the Boston Marathon. ${K8(617)} Three people died and 264 were injured; 66 of them had a lower limb injury. ${K8(617)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Boston: hospital caseload and tourniquet use</caption>
    <tbody>
      ${satir('First 90 minutes', '78% of the patients treated at the city’s trauma centres arrived in this time; the emergency departments filled up.', 617)}
      ${satir('Seriously injured', '45 were taken directly to the operating theatre and 11 to intensive care; 12 needed emergency airway management.', 617)}
      ${satir('Anaesthetist', 'An anaesthetist was involved at some stage of emergency care for more than 100 of the 127 patients treated.', 617)}
      ${satir('66 patients with limb injuries', '29 had life-threatening bleeding at the scene; 27 of these received a tourniquet.', 618)}
      ${satir('27 tourniquets', 'All were improvised, most often rubber tubing held with a Kelly clamp. [[K8 C2 s. 618]] 63% were applied by people other than emergency medical services staff.', 618)}
    </tbody></table></div>
  ${sekil('dogaclama', 'Improvised and commercial tourniquets', `The commercial tourniquet on the right is designed to occlude the artery. ${K8(618)}`)}
  <p>Having several large trauma centres nearby probably reduced mortality. ${K8(617)} What revived interest in field tourniquets was the improvised explosive device injuries in Iraq and Afghanistan. ${K8('617–618')} Device types and bleeding control in the field are in <a href="#/dersler/resus/03">Lesson 03</a>.</p>
  <h3>Two tasks for the anaesthesia team</h3>
  <ul>
    <li><strong>Teach:</strong> The anaesthesia team, who know tourniquets well from orthopaedic surgery, should teach health workers and volunteer first aiders correct application. ${K8(618)} Experts have also recommended giving commercial tourniquets to all emergency medical services staff. ${K8(618)}</li>
    <li><strong>Check:</strong> In hospital, re-check that every tourniquet applied in the field stops arterial flow. ${K8(618)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> Miller does not classify blast injuries in this chapter. ${K8('617–618')} In the established classification, primary injury arises from the pressure wave (lung, tympanic membrane, bowel), secondary injury from flying fragments, tertiary injury from the body being thrown, and quaternary injury from other effects such as burns, smoke and crush injuries.</div>
  <h3>If the casualty is the attacker</h3>
  <p>Both perpetrators in Boston were brought to hospital severely injured; one died and one survived. ${K8(618)} The doctor sets aside the emotions surrounding the event, focuses on anatomical and physiological data and gives the best possible care. ${K8(618)} The principle of “do no harm” never changes under any circumstance. ${K8(618)}</p>
  <p>Chemical, biological, radiological and nuclear threats, protective equipment and pandemics are in <a href="#/dersler/resus/04b">Lesson 04b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Assess each statement separately; more than one may be true in a question.</p>
  <div data-viz="mtf" data-q="rs04a-1"></div>
  <div data-viz="mtf" data-q="rs04a-2"></div>
  <div data-viz="mtf" data-q="rs04a-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs04a-p2">
  <h2>Part II · SOE · Explosion in the city centre</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>Two explosions have occurred at a celebration in the city centre. Your hospital is the trauma centre nearest to the scene and you are the anaesthetist on call. The phone lines are overloaded and the first casualties are arriving at the door. What do you do in the first hour, and in what order?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Communication and roles:</strong> Activate the disaster plan; use radio or satellite communication and, if necessary, runners. ${K8(616)} Everyone should display their name, specialty and title. ${K8(616)}</li>
    <li><strong>Anticipate the wave:</strong> In Boston, 78% of those treated at trauma centres arrived within the first 90 minutes. ${K8(617)} Review the plan for referral to other trauma centres. ${K8('616–617')}</li>
    <li><strong>Triage:</strong> Green, yellow, red. ${K8(616)} Assign a senior anaesthesia resident or critical care fellow to each patient triaged as yellow who may need airway intervention or sedation. ${K8(616)}</li>
    <li><strong>Bleeding:</strong> Verify that every tourniquet stops arterial flow. ${K8(618)}</li>
    <li><strong>Operating theatre:</strong> Prepare the machine and drugs; open sterile sets and fluids once the need is confirmed. ${K8('616–617')}</li>
    <li><strong>Infrastructure:</strong> Discuss a backup plan for oxygen and electricity with the engineer. ${K8(616)}</li>
    <li><strong>Sustain:</strong> Redistribute the team between the emergency department, theatre and intensive care; move to shifts when the first surge slows, and monitor the psychological burden on the team. ${K8('609, 611, 616')}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw a triage diagram that splits into three branches from the door: green, yellow, red. ${K8(616)} On the yellow branch add the decision “might airway management or sedation be needed?” and indicate who should stay with the patient. ${K8(616)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Which techniques did the team use for amputations in Haiti when there was no supplemental oxygen? ${K8(610)} How was induction done in the first tetanus case with trismus? ${K8(610)} What could explain desaturation in surgery after the tsunami? ${K8(612)} Why is a rifle wound different from a handgun wound? ${K8(617)} What would you change in the operating theatre during an IV fluid shortage? ${K8(615)} What changes if you are told that the casualty is the attacker? ${K8(618)}</div>
</section>

<section class="wrap blk ders-sec" id="rs04a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In a disaster the anaesthetist is ready to work outside the operating theatre too, in the emergency department, in the field and in intensive care. ${K8(609)}</li>
    <li>When oxygen and anaesthetic supplies are limited, a single-shot block makes even major orthopaedic surgery possible. ${K8(610)}</li>
    <li>In Haiti, mask ventilation was possible despite trismus. ${K8(610)} In the second tetanus case the team did not use a neuromuscular blocking agent. ${K8(610)}</li>
    <li>In a tsunami, the period in which the team saves lives and limbs is the second phase; with desaturation, think of aspiration and pulmonary contusion. ${K8('611–612')}</li>
    <li>A hurricane begins at 119 km/h. ${K8(613)} A distant hurricane can deplete your IV fluid supplies; preventing waste matters. ${K8('613, 615')}</li>
    <li>The lesson of Bellevue: backup communications, visible identification, opening supplies only once the need is confirmed, advance referral planning and mandatory shifts. ${K8(616)}</li>
    <li>In devastating firearm injuries, establish additional vascular access before or during surgery, and request blood products early in anticipation of loss of tamponade. ${K8(617)}</li>
    <li>Do not trust an applied tourniquet; verify that it stops arterial flow. ${K8(618)}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="04a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/resus/03">← Prehospital EMS models, early trauma interventions (TXA, REBOA), toxidromes and burn centre referral criteria</a>
    <a href="#/dersler/resus/04b">Next: CBRN threats (nerve agents, vesicants, radiological/biological), decontamination, PPE and highly contagious pandemics →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Resuscitation', onermeler });

  VERI.sorular['rs04a-1'] = soru(1, 'Which of the following are true about anaesthesia in a resource-limited disaster area?', 'K8 C2 B68 · Earthquake, tetanus and tsunami', [
    { t: 'The most common reason for admission to the floating hospital after the 2010 Haiti earthquake was drowning.', d: false, n: 'False. The most common cause was musculoskeletal injury, accounting for about 40% of admissions [[K8 C2 s. 609]].' },
    { t: 'Mask ventilation may be possible in a tetanus patient with trismus.', d: true, n: 'True. In the reported cases the nasal route stayed open despite trismus [[K8 C2 s. 610]].' },
    { t: 'Of the two tetanus cases reported in Haiti, the patient anaesthetised with sevoflurane without a neuromuscular blocking agent died.', d: false, n: 'False. That patient recovered fully; the patient who died received several agents with muscle-relaxant effects [[K8 C2 s. 610]].' },
    { t: 'In the first phase of a tsunami, the health team can prevent most deaths.', d: false, n: 'False. In the first phase death is sudden and health workers have no role; life- and limb-saving care is given in the second phase [[K8 C2 s. 611]].' },
    { t: 'The higher incidence of intraoperative desaturation after the 2004 tsunami may be linked to seawater aspiration and pulmonary contusion.', d: true, n: 'True. Desaturation was observed more often than in other rescue operations [[K8 C2 s. 612]].' }
  ]);

  VERI.sorular['rs04a-2'] = soru(2, 'Which of the following are true about hurricanes, tornadoes and supply shortages?', 'K8 C2 B68 · Wind disasters and fluid conservation', [
    { t: 'A tropical storm is called a hurricane when its maximum sustained wind speed reaches 119 km/h.', d: true, n: 'True. The threshold is 74 mph [[K8 C2 s. 613]].' },
    { t: 'On the Saffir-Simpson scale, a sustained wind of 180 km/h is category 3.', d: true, n: 'True. Category 3 is 178–208 km/h [[K8 C2 s. 614]].' },
    { t: 'Hurricane Katrina made landfall as a category 5 hurricane.', d: false, n: 'False. It reached category 5 over the Gulf of Mexico and made landfall as a category 3 hurricane [[K8 C2 s. 613]].' },
    { t: 'Cases of necrotising cutaneous mucormycosis were seen after the Joplin tornado.', d: true, n: 'True. Opportunistic infection is among the late consequences of natural disasters and required extensive treatment [[K8 C2 s. 611]].' },
    { t: 'In a fluid shortage, giving intravenous fluid by infusion pump in the operating theatre is one of the conservation strategies.', d: true, n: 'True. A pump was used instead of a gravity-fed drip [[K8 C2 s. 615–616]].' }
  ]);

  VERI.sorular['rs04a-3'] = soru(3, 'Which of the following are true about hospital management and bleeding control after an attack?', 'K8 C2 B68 · 11 September, mass shooting and Boston', [
    { t: 'According to the 11 September experience, fluids, drugs and sets should be opened and prepared in bulk before patient need is confirmed.', d: false, n: 'False. Most of the opened supplies were wasted; they should have been used after the need was confirmed [[K8 C2 s. 616]].' },
    { t: 'In the colour code used at Bellevue, yellow denotes a patient whose condition may become urgent.', d: true, n: 'True. Green indicates a non-urgent case and red a sudden, life-threatening injury [[K8 C2 s. 616]].' },
    { t: 'Organ damage from an assault rifle such as the AR-15 is limited to a laceration the width of the bullet.', d: false, n: 'False. That track fits a typical handgun wound; a rifle bullet destroys tissue over a wide area around its path [[K8 C2 s. 617]].' },
    { t: 'All 27 tourniquets examined in the Boston Marathon bombing were improvised.', d: true, n: 'True. None of the 27 tourniquets was a commercial device made to occlude an artery [[K8 C2 s. 618]].' },
    { t: 'A tourniquet applied in the field should be re-checked in hospital to confirm that it stops arterial flow.', d: true, n: 'True. In Boston, many tourniquets were not tight enough to truly occlude arterial flow [[K8 C2 s. 618]].' }
  ]);
})();
