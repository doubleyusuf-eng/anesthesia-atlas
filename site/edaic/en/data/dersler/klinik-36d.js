VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36d_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (baslik, bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${baslik}</caption><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['plevra', 'Pleura in the neck'],
    ['secim', 'Choosing an approach for the upper limb'],
    ['boyun', 'Interscalene and parascalene'],
    ['supra', 'Supraclavicular'],
    ['infra', 'Infraclavicular'],
    ['aksiller', 'Axillary'],
    ['distal', 'Elbow, forearm, wrist'],
    ['doz', 'Dose and volume'],
    ['psoas', 'Psoas compartment'],
    ['fasya', 'Femoral and fascia iliaca'],
    ['uyluk', 'Saphenous, lateral cutaneous, obturator'],
    ['siyatik', 'Proximal sciatic'],
    ['popliteal', 'Popliteal sciatic'],
    ['parmak', 'Finger and toe'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/36d'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 36 · Lesson 36d · Miller supplement',
    baslik: 'Paediatric peripheral nerve blocks of the upper limb (brachial plexus and terminal branches) and lower limb',
    lede: `In children the surgical site determines the choice of block. ${K8(830)} When working around the clavicle in an infant, it is especially important to follow the pleura, which extends into the neck, and the needle tip with ultrasound. ${K8(830)}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36d-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36d-plevra">
  <h2>In the infant, the apex of the lung may lie in the needle path</h2>
  <p class="intro">The most important difference between infant and adult is this: the upper part of the lung and the apical pleura extend into the neck above the plane formed by the clavicle and the first rib. ${K8(830)}</p>
  ${sekil('plevra', 'How close is the needle to the pleura around the clavicle?', `Schematic; distances are not to scale. ${K8(830)}`)}
  <p>The subclavian vessels and the lower part of the plexus lie next to the apical pleura. ${K8(830)} For this reason, any periclavicular approach around the vessels can puncture the pleura. ${K8(830)} Ultrasound shows the parietal pleura and the subclavian and axillary vessels; safety depends on seeing the needle tip <b>throughout the procedure</b>. ${K8(830)}</p>
  <p>The plexus arises from the ventral rami of C5–T1 and emerges between the anterior and middle scalene muscles. ${K8('830–831')} The three trunks (upper, middle, lower) divide into anterior and posterior divisions between the clavicle and the first rib; these become the lateral, medial and posterior cords around the axillary artery. ${K8('830–831')} Detailed anatomy: <a href="#/dersler/anatomi/04b">anatomy 04b</a> and <a href="#/dersler/anatomi/04c">04c</a>.</p>
  <ul>
    <li><b>The sheath debate:</b> The embryological and anatomical evidence for a perineurovascular sheath is strong, yet the concept is questioned. ${K8(830)} A radiological study measured the volume of the axillary tunnel in adults as 5.1–9.5 mL. ${K8(830)}</li>
    <li><b>Stimulator + ultrasound:</b> Used together, they confirm the position of the nerve and help avoid intraneural injection. ${K8(830)} Current thresholds are in <a href="#/dersler/klinik/36b">36b</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36d-secim">
  <h2>Where is the lesion, and where do we approach the plexus?</h2>
  <p class="intro">Because the fibres are redistributed at every level, the same drug given at a different site numbs a different area. ${K8(830)} The surgical site determines the level. ${K8(830)}</p>
  ${sekil('duzey', 'Change the injection level: which nerve may be missed?', `Schematic plexus. ${K8('831–835')} The moving dots show examples of nerve pathways. Flashing branches indicate where the block may be incomplete. ${K8('831–835')}`)}
  ${tablo(`Approaches in the upper limb ${K8('830–833')}`, ['Approach', 'Best site', 'Value in children'], [
    ['Interscalene', 'Shoulder', `Rare: isolated shoulder surgery is uncommon, and the side effects are serious ${K8(832)}`],
    ['Parascalene', 'Interscalene space', `Very high success, morbidity close to zero; the ulnar block may be incomplete ${K8('832–833')}`],
    ['Supraclavicular', 'Proximal arm, including the shoulder and elbow', `With ultrasound guidance, this appears to be the most common upper limb block in children. Take particular care in infants ${K8('830–831')}`],
    ['Infraclavicular paracoracoid', 'The whole upper limb', `Compared with the axillary route, it is easier to place the catheter, secure it and prevent accidental dislodgement ${K8(831)}`],
    ['Axillary', 'Elbow, forearm, hand', `Easy, high success, few complications; historically the commonest block ${K8(830)} ${K8(835)}`],
    ['Distal', 'Hand only, or a single finger', `Supplements an inadequate proximal block ${K8(832)}`]
  ])}
  <p>Before ultrasound, the parascalene and modified interscalene approaches were regarded as safe options. ${K8(832)} The indication is emergency and elective surgery of the arm in the awake or anaesthetised child. ${K8(830)} It is useful in day-case surgery, and satisfaction is high. ${K8(830)} Roberts recommends starting with simple blocks: with ultrasound, axillary and forearm blocks suit the beginner. ${K8(830)} The interscalene and periclavicular approaches are left to trained hands. ${K8(830)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-boyun">
  <h2>Two cervical approaches: interscalene and parascalene</h2>
  <p class="intro">Cervical approaches are not common in children because of the risk of pneumothorax, injection into the vertebral artery and intrathecal injection. ${K8(832)} The adult technique is in <a href="#/dersler/klinik/23b">23b</a>.</p>
  ${sekil('boyun', 'Landmarks in the neck and below the clavicle', `Entry sites are schematic projections. ${K8('832–834')}`)}
  <div class="cols">
    <div class="card">
      <h3>Interscalene</h3>
      <ul>
        <li><b>Position:</b> supine, arms at the sides, head turned slightly to the opposite side. ${K8(832)}</li>
        <li><b>Landmarks:</b> cricoid cartilage, C6 transverse process (Chassaignac’s tubercle), interscalene groove. ${K8(832)}</li>
        <li><b>Entry:</b> just behind the lateral border of sternocleidomastoid, at the skin projection of the tubercle. ${K8(832)}</li>
        <li><b>Classic (Winnie) direction:</b> 80° to the skin (not perpendicular), towards the middle of the clavicle, dorsal and slightly caudal. ${K8(832)}</li>
        <li><b>Modified (Borgeat):</b> same entry, direct the needle <b>laterally</b> towards the midpoint of the clavicle. ${K8(832)}</li>
        <li><b>Target:</b> the trunk, not the root. ${K8(832)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Parascalene (Dalens)</h3>
      <ul>
        <li><b>Aim:</b> to reach the interscalene space away from the apical pleura and the great vessels of the neck. ${K8(832)}</li>
        <li><b>Line:</b> join the middle of the upper border of the clavicle to the skin projection of the C6 process. ${K8(832)} C6 is palpated at the level of the cricoid, just behind sternocleidomastoid. ${K8(832)}</li>
        <li><b>Entry:</b> the point where the lower third and upper two thirds of this line meet. ${K8(832)}</li>
        <li><b>May be missed:</b> the ulnar nerve or the medial root of the median nerve. ${K8(833)}</li>
      </ul>
    </div>
  </div>
  ${sekil('segirme', 'Which muscle is twitching? Where is the needle?', `Schematic section of the neck. ${K8(832)}`)}
  <p><b>Ultrasound:</b> The probe is held in an oblique transverse plane at the level of the cricoid. ${K8(832)} The C5–C7 roots and the trunks are round to oval hypoechoic structures deep to sternocleidomastoid, between the anterior and middle scalene muscles. ${K8(832)} The internal jugular vein and the carotid lie medially. ${K8(832)} When ultrasound and nerve stimulation are used together, the needle advances in plane from lateral (posterior) to medial (anterior); precise placement may reduce the dose. ${K8(832)}</p>
  <p><b>Why is this approach unpopular?</b> Ipsilateral phrenic nerve block, injury to the vertebral artery and vein, accidental cervical epidural or intrathecal entry. ${K8(832)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-supra">
  <h2>Supraclavicular: where the trunks are most tightly packed</h2>
  <p class="intro">Below the interscalene space, the trunks gather around the subclavian artery. ${K8(833)} This is the most compact part of the plexus, but the risk of pneumothorax is higher than with other brachial plexus blocks. ${K8(833)}</p>
  ${sekil('supra', 'Advance the needle: corner or pleura?', `Schematic ultrasound section, lateral on the left. ${K8('833–834')} The scale for needle advancement does not indicate actual depth. ${K8('833–834')}`)}
  <ol>
    <li>Place the high-frequency linear probe parallel to the clavicle, in the coronal oblique plane; scan the major vessels from the lateral side. ${K8('833–834')}</li>
    <li>Find the subclavian artery (hypoechoic, pulsatile) and the first rib (hyperechoic, curved). ${K8(833)}</li>
    <li>The plexus lies lateral, posterior and superior to the artery, just above the rib, as hypoechoic nodules like a “bunch of grapes”. ${K8('833–834')}</li>
    <li>Look for the suprascapular and dorsal scapular arteries with colour Doppler. ${K8(833)}</li>
    <li>Follow the needle tip in plane and advance from lateral to medial, under the plexus, to the rib–artery corner. ${K8('833–834')} See the drug reach the corner. ${K8('833–834')}</li>
    <li><b>0.2 mL/kg</b> gives adequate analgesia. ${K8(834)} Because the pleura is close, do not advance the needle medial to the corner. ${K8(834)}</li>
  </ol>
  <h3>Three hand signs before the block</h3>
  ${sekil('el', 'Thumbs up, “O”, scissors', `Source: ${K8(833)}`)}
  <p>This brief test helps identify a child who already has nerve damage and may not be suitable for the block. ${K8(833)} There are fewer published studies of ultrasound-guided supraclavicular blocks in children than in adults; in experienced hands it is nevertheless one of the most reliable and effective blocks of the plexus. ${K8('833–834')}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-infra">
  <h2>Infraclavicular: the angle of the needle determines safety</h2>
  <p class="intro">With an entry close to the clavicle the divisions are targeted; with an entry close to the coracoid, the cords. ${K8(834)} Both approaches are performed with the child supine; the catheter is easy to place and can be secured safely. ${K8(834)}</p>
  ${sekil('infra', 'Proximal and paracoracoid sections: where are the cords?', `Schematic ultrasound section, lateral on the left. ${K8('834–835')}`)}
  ${tablo(`Four surface approaches ${K8(834)}`, ['Approach', 'Entry and direction', 'Decision'], [
    ['Vertical midclavicular', 'Just below the middle of the lower border of the clavicle, perpendicular to the skin', '<b>Contraindicated in children:</b> the needle path puts the apical pleura and lung at risk, although case series have reported no significant complications'],
    ['Anterolateral midclavicular', '1 cm below the middle of the clavicle; 30–45° dorsally, 30° laterally, towards the axilla and in line with the deltopectoral groove. The sheath is entered 1.0–1.5 cm medial to the coracoid; arm at the side', 'Can be used safely'],
    ['Medial paracoracoid', 'Caudal end of the deltopectoral groove, 1–2 cm caudal and medial to the coracoid depending on age; needle perpendicular to the skin', 'The most popular; lowest morbidity with the stimulator'],
    ['Lateral paracoracoid', 'Arm at the side, or abducted 110° with the elbow flexed 90°', 'Technically possible; not safe without ultrasound (pleura)']
  ])}
  <p>With the stimulator, a twitch in the arm, forearm or hand is sought in all of them. ${K8(834)} In the medial paracoracoid approach, abducting the arm to 90° brings the plexus closer to the skin and makes circumferential spread easier. ${K8(834)} In the lateral approach too, the position moves the sheath away from the parietal pleura and loosens it. ${K8(834)}</p>
  <div class="cols">
    <div class="card">
      <h3>Proximal ultrasound</h3>
      <p>The probe is just below the clavicle and parallel to it. ${K8('834–835')} Only pectoralis major is seen above. ${K8('834–835')} From medial to lateral: vein, artery, plexus. ${K8('834–835')}</p>
    </div>
    <div class="card">
      <h3>Paracoracoid ultrasound</h3>
      <p>The probe is just medial and inferior to the coracoid, parasagittal. ${K8(835)} The lateral cord is seen most easily. ${K8(835)} The medial cord is usually between the artery and the vein, and the posterior cord, which is hard to distinguish, lies deep to the artery. ${K8(835)} The needle advances in plane from lateral (superior) to medial (inferior); the drug should spread <b>behind</b> the artery. ${K8(835)} The position of the cords varies greatly from person to person. ${K8(835)}</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36d-aksiller">
  <h2>Axillary: four nerves, more than one injection</h2>
  <p class="intro">This is a simple and safe block for surgery of the elbow, forearm and hand. ${K8('835–836')} With ultrasound, each nerve is surrounded separately. ${K8('835–836')}</p>
  ${sekil('aksiller', 'Surround the nerves in turn', `Schematic short-axis section, lateral on the left; the position varies greatly from person to person. ${K8(836)}`)}
  <div class="cols">
    <div class="card">
      <h3>With ultrasound</h3>
      <ul>
        <li>A hockey-stick or small-footprint linear probe is placed at the most proximal part of the axilla, perpendicular to the long axis of the arm. ${K8('835–836')}</li>
        <li>The needle is in plane, from superior to inferior. ${K8(835)} The structures are superficial; Doppler shows the vessel. ${K8(835)}</li>
        <li>To identify a nerve, slide the probe from the distal arm towards the axilla. ${K8(836)}</li>
        <li>Surround the three main nerves; as you withdraw the needle, block the musculocutaneous nerve between coracobrachialis and the short head of biceps. ${K8(836)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>With the stimulator: transcoracobrachialis</h3>
      <ul>
        <li>Supine, arm supinated and abducted to 90°. ${K8(835)}</li>
        <li>Entry: where coracobrachialis crosses the lower border of pectoralis major. ${K8(835)} The needle passes through the muscle posteriorly to the medial border of the humerus. ${K8(835)}</li>
        <li>The musculocutaneous nerve responds first. ${K8('835–836')} When the sheath is crossed, the hand and forearm twitch; the first nerve found is usually the median. ${K8('835–836')}</li>
        <li>While withdrawing the needle, give 0.1 mL/kg, at most 5 mL, near the musculocutaneous nerve. ${K8(836)}</li>
      </ul>
    </div>
  </div>
  <ul>
    <li>A <b>single injection</b> may block the other nerves of the forearm and hand. ${K8(835)} However, the musculocutaneous nerve is spared in 50% of cases. ${K8(835)} The transcoracobrachialis approach addresses this problem. ${K8(835)} The clinical outcome of the other variants is no different. ${K8(835)}</li>
    <li><b>The transarterial approach is not used in children:</b> vasospasm and possible ischaemia are more frequent than in adults. ${K8(835)}</li>
    <li>For <b>tourniquet pain</b> (intercostobrachial nerve), a subcutaneous injection is added in the axilla. ${K8(836)}</li>
    <li>A <b>catheter</b> can be placed but is hard to secure; for continuous analgesia the periclavicular or interscalene route is preferred. ${K8(836)}</li>
  </ul>
  <h3>Arterial puncture is the most common complication and intraneural injection the most feared</h3>
  <p>Accidental arterial puncture sometimes leads to transient vascular insufficiency or a compressive haematoma. ${K8(836)} Intraneural injection is regarded as the main cause of permanent damage and usually goes unnoticed under anaesthesia. ${K8(836)}</p>
  <p>In the study by Bigeleisen and colleagues, volunteers received ultrasound-guided intraneural injections in the axilla. ${K8(836)} No motor or sensory loss was seen immediately afterwards or at 6 months. ${K8(836)} The study is controversial. ${K8(836)} Intrafascicular injection (strong resistance, intolerable pain) is considered separately. ${K8(836)} Seeing the needle tip inside the nerve and an increase in nerve diameter with injection can be misleading. ${K8(836)} Even so, <b>intraneural injection is avoided</b>. ${K8(836)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-distal">
  <h2>Elbow, forearm and wrist: a single nerve with a small volume</h2>
  <p class="intro">These blocks are difficult to perform with a nerve stimulator, and blind subcutaneous injections have a high failure rate. For many years they were used only to supplement an incomplete plexus block. Ultrasound shows the superficial nerves easily; the book states that a complete block can be achieved with small volumes such as <b>0.05 mL/kg</b> or <b>1–2 mL</b> in total. ${K8('836–837')}</p>
  ${sekil('onkol', 'Choose the nerve and the level', `Schematic cross-sections. ${K8('837–838')}`)}
  <ul>
    <li><b>Median:</b> in the antecubital fossa, just medial to the brachial artery. ${K8(837)} At mid-forearm, medial to the radial artery and the radius, superficial. ${K8(837)} At the wrist, between the palmaris longus and flexor carpi radialis tendons. ${K8(837)}</li>
    <li><b>Ulnar:</b> blocked a few centimetres above or below the elbow, <b>never in the cubital tunnel</b>: between the olecranon and the medial epicondyle the nerve can be compressed. ${K8(837)} At the wrist it is a small hyperechoic triangle adjacent to the medial side of the ulnar artery; trace it proximally to where it separates from the artery. ${K8(837)}</li>
    <li><b>Radial:</b> it comes round behind the humerus to the lateral side of the elbow and divides into superficial and deep branches. ${K8(837)} It is seen just above the elbow, posterolateral to the humerus, close to the bone and beneath brachialis. ${K8(837)}</li>
    <li><b>The wrist trap:</b> a tendon looks like a nerve. ${K8(837)} Because the median and ulnar nerves can be blocked anywhere from the wrist to the axilla, there is no need to persist where they cannot be told apart. ${K8(837)}</li>
  </ul>
  <p>For details in adults, see <a href="#/dersler/klinik/23c">23c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-doz">
  <h2>Volume by weight and by level</h2>
  <p class="intro">The stimulator does not show whether the drug surrounds the nerve; the recommended volumes were chosen according to the probability of a complete block. ${K8(836)} Ultrasound shows a complete ring (“doughnut”) around the nerve and markedly reduces the volume required. ${K8(836)}</p>
  ${sekil('doz', 'Choose the child’s weight: how many mL?', `Volume is calculated as weight × mL/kg. Check the maximum dose in mg separately. ${K8(836)} ${K8(840)}`)}
  ${tablo(`Usual volumes ${K8('834–842')}`, ['Site', 'Bolus', 'Continuous'], [
    ['Brachial plexus above and below the clavicle', `0.3–0.5 mL/kg ${K8(836)}`, `0.1–0.2 mL/kg/h ${K8(836)}`],
    ['Supraclavicular, with ultrasound', `0.2 mL/kg is enough ${K8(834)}`, '–'],
    ['Single nerve at the elbow', `0.1–0.2 mL/kg ${K8(836)}`, '–'],
    ['Single nerve at the wrist', `0.05–0.1 mL/kg ${K8(836)}`, '–'],
    ['Femoral and fascia iliaca', `0.2–0.5 mL/kg ${K8(840)}`, `0.1–0.2 mL/kg/h ${K8(840)}`],
    ['Saphenous + vastus medialis', `0.1–0.2 mL/kg ${K8(841)}`, '–'],
    ['Obturator', `Up to 0.1 mL/kg per branch, at most 5 mL in total ${K8(842)}`, '–']
  ])}
  <p><b>Upper limb solution:</b> ropivacaine 0.1% (neonate) – 0.2% or levobupivacaine 0.125% (neonate) – 0.25%. ${K8(836)} For maximum doses in mg, see <a href="#/dersler/klinik/36b">36b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-psoas">
  <h2>Psoas compartment block and hip surgery</h2>
  <p class="intro">For hip and femur surgery, the psoas compartment block targets the femoral, lateral femoral cutaneous and obturator nerves. ${K8(839)}</p>
  ${sekil('psoas', 'Compare the three entry points', `Schematic posterior view of the lower back of a child in the lateral position. ${K8(838)}`)}
  <p>The plexus is formed from the anterior rami of L1–L4, with a variable contribution from T12 and L5. ${K8(837)} Psoas major lies in front and quadratus lumborum behind. ${K8(837)} The femoral, lateral cutaneous, genitofemoral and obturator nerves emerge from here. ${K8(837)} Anatomy: <a href="#/dersler/anatomi/04d">04d</a>; adult: <a href="#/dersler/klinik/23d">23d</a>.</p>
  <ol>
    <li><b>Position:</b> lateral, operative side up. <b>Landmarks:</b> the iliac crests, the ipsilateral posterior superior iliac spine (PSIS), the L5 spinous process. ${K8(838)}</li>
    <li><b>Modified Chayen:</b> midpoint of the PSIS–L5 line. ${K8(838)}</li>
    <li><b>On Tuffier’s line (Dadure):</b> three quarters of the distance between the L4 spinous process and the line through the PSIS running parallel to the spine. ${K8(838)}</li>
    <li><b>On the L4–PSIS line (Schuepfer):</b> the junction of the medial two thirds and the lateral third. ${K8(838)}</li>
    <li>At every point the needle enters perpendicular to the skin and advances until the ipsilateral quadriceps twitches. ${K8(838)}</li>
  </ol>
  <div class="cols">
    <div class="card">
      <h3>Benefit</h3>
      <ul>
        <li>Hip and femoral shaft surgery, osteotomies; very good analgesia in the first 48 hours. ${K8(839)}</li>
        <li>Continuous psoas compartment block provided the same analgesia as continuous epidural analgesia, with markedly fewer side effects and a lower dose of ropivacaine. ${K8(839)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Risks</h3>
      <ul>
        <li>Cardiac arrest with intravascular injection, psoas haematoma, epidural anaesthesia; retroperitoneal injection if the needle goes too deep. ${K8(838)}</li>
        <li>Only a trained specialist performs it and estimates the depth beforehand. ${K8('838–839')} On ultrasound, depth correlates more closely with <b>weight</b> than with age. ${K8(839)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36d-fasya">
  <h2>To the femoral nerve, or under the fascia?</h2>
  <p class="intro">The fascia iliaca covers the psoas and iliacus muscles. ${K8('838–839')} A femoral block targets one nerve, whereas a fascia iliaca block targets the space beneath this fascia. ${K8('838–839')} Spread of the drug along the fascia depends on the volume. ${K8('838–839')} Other branches of the plexus may also be involved. ${K8('838–839')}</p>
  ${sekil('fasya', 'Same volume, two targets: which nerves are blocked?', `Schematic section of the groin. ${K8('839–840')} The colours show possible areas of blockade; they do not predict the success of the block at any given volume. ${K8('839–840')}`)}
  <div class="cols">
    <div class="card">
      <h3>Femoral</h3>
      <ul>
        <li>Supine, leg slightly abducted. ${K8(839)}</li>
        <li>Entry: below the inguinal <b>ligament</b> (not the crease), 0.5–1.0 cm lateral to the femoral artery. ${K8(839)}</li>
        <li>With the stimulator the needle enters perpendicularly. ${K8(839)} For catheter placement, the needle is directed at 45° towards the umbilicus. ${K8(839)} A quadriceps twitch is sought. ${K8(839)}</li>
        <li>The probe is slightly above the inguinal ligament and parallel to it. ${K8('839–840')} The needle is advanced in plane from the lateral side until it lies close to the femoral nerve. ${K8('839–840')}</li>
        <li>Indication: femoral shaft and knee surgery. ${K8(839)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Fascia iliaca</h3>
      <ul>
        <li>Supine; no stimulator or limb movement is needed. ${K8('839–840')} The risk of vascular puncture is low, so it is easier in a femoral fracture. ${K8('839–840')}</li>
        <li>The femoral and lateral femoral cutaneous nerves are almost always blocked. ${K8(839)}</li>
        <li>The drug usually reaches the upper branch of the obturator, which supplies the hip. ${K8(839)}</li>
        <li>The territory of upper branches such as the genitofemoral is numbed in more than 70% of procedures. ${K8(839)}</li>
      </ul>
    </div>
  </div>
  <p>The book reports no study directly comparing the efficacy of the two routes in children. ${K8('839–840')} The book nevertheless states that the fascia iliaca approach provides better blockade of the lateral femoral cutaneous, obturator and genitofemoral nerves and that the perivascular approach carries a risk of vascular puncture. ${K8(840)}</p>
  <ul>
    <li><b>Benefits of ultrasound:</b> higher success, better pain scores in recovery, less volume. ${K8(840)} In Oberndorfer’s study of sciatic and femoral blocks, the mean duration of analgesia was 335 minutes without ultrasound and 508 with ultrasound. ${K8(840)}</li>
    <li><b>Patient-controlled:</b> 0.1 mL/kg bolus, at most 5 mL, at most 3 times an hour. ${K8(840)}</li>
    <li><b>Additive:</b> to lower the plasma level of the local anaesthetic, the book recommends adding adrenaline (epinephrine) where possible. ${K8(840)} Clonidine 1–2 µg/kg prolongs analgesia. ${K8(840)}</li>
    <li><b>Catheter:</b> ultrasound guidance makes catheter placement easy for both femoral and fascia iliaca blocks. ${K8(840)} In children undergoing pelvic osteotomy, continuous fascia iliaca block resulted in less sedation and better recovery of appetite than IV morphine. ${K8(840)}</li>
    <li><b>Safety:</b> Paut and colleagues studied children who underwent major femoral or knee surgery or had a femoral fracture. ${K8(840)} A bolus of 0.25% bupivacaine with adrenaline was followed by a 48-hour infusion of 0.1% bupivacaine. ${K8(840)} The investigators reported that mean plasma concentrations at 24 and 48 hours were within safe limits (0.71 ± 0.4 and 0.84 ± 0.4 µg/mL, respectively). ${K8(840)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book prints these two levels as “g/mL”; the correct unit is µg/mL. ${K8(840)}</div>
  <p>Adult surface landmarks and technique: <a href="#/dersler/klinik/23d">23d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-uyluk">
  <h2>Three complementary nerves: saphenous, lateral cutaneous, obturator</h2>
  <p class="intro">These blocks usually supplement other blocks. A saphenous nerve block supplements a sciatic block, and a lateral femoral cutaneous nerve block supplements a femoral block. ${K8(841)}</p>
  ${sekil('uyluk', 'Move the probe: between which two muscles?', `Schematic cross-sections. ${K8('840–842')}`)}
  <h3>Saphenous nerve (adductor canal)</h3>
  <ul>
    <li>It is purely sensory; it cannot be found with the stimulator. ${K8(841)} The block is often used when motor blockade is to be avoided. ${K8(841)}</li>
    <li><b>Ultrasound:</b> the probe is on the medial side of the lower third of the thigh, with the leg slightly externally rotated. ${K8('840–841')} The nerve lies in the fascial plane between sartorius and vastus medialis, over the superficial femoral artery. ${K8('840–841')} Scan beneath sartorius with a high-frequency linear probe. ${K8('840–841')} Advance the needle in plane, aspirate often and watch the solution surround the nerve. ${K8('840–841')}</li>
    <li><b>Classic (knee):</b> supine. ${K8(841)} Subcutaneous injection along a line drawn at 45° from the tibial tuberosity to the anterior border of the medial head of gastrocnemius. ${K8(841)} Complications are almost nil, but the failure rate is high. ${K8(841)}</li>
    <li><b>Combined block with the nerve to vastus medialis:</b> in the upper thigh, the two nerves lie side by side. ${K8(841)} The nerve to vastus medialis is mixed and can therefore be stimulated. ${K8(841)} Identify the inguinal ligament. ${K8(841)} Just above the upper border of sartorius, 0.5 cm lateral to the femoral artery, enter perpendicularly with a short-bevel insulated needle. ${K8(841)} When vastus medialis twitches, give 0.1–0.2 mL/kg. ${K8(841)} The medial side of the leg and foot becomes numb. ${K8(841)}</li>
    <li>When looking for the two nerves with ultrasound, scan beneath sartorius. ${K8(841)} Identify the vastus medialis muscle and the plane between it and sartorius. ${K8(841)} Follow the saphenous nerve next to the superficial femoral artery. ${K8(841)}</li>
    <li>With the older methods reported in the book, the failure rate was <b>30% or more</b>; ultrasound made the task markedly easier. ${K8(841)}</li>
  </ul>
  <h3>Lateral femoral cutaneous nerve</h3>
  <ul>
    <li>Rarely done on its own, and only for analgesia: fascia lata graft, femoral fixation, muscle biopsy. ${K8(841)}</li>
    <li>Palpate the groove between sartorius and tensor fasciae latae just below the anterior superior iliac spine (ASIS) and place the high-frequency linear probe. ${K8('841–842')} Sartorius looks triangular. ${K8('841–842')} The nerve lies in the fascia iliaca compartment in this groove; after aspiration the space is filled. ${K8('841–842')}</li>
    <li>It has almost no complications. ${K8(841)} A large volume may spread to the femoral nerve and cause <b>motor block</b>. ${K8(842)} The old method based on loss of resistance and a “pop” sensation has been abandoned. ${K8(842)}</li>
  </ul>
  <h3>Obturator nerve</h3>
  <ul>
    <li>Supine; if possible with the thigh slightly abducted and externally rotated. ${K8(842)} The landmark is the groove between the adductor longus tendon and the medial border of pectineus; the entry is at the level of the greater trochanter. ${K8(842)}</li>
    <li><b>Stimulator:</b> the needle goes from front to back. ${K8(842)} Twitching of adductor longus and adductor brevis indicates the anterior branch. ${K8(842)} Deeper, twitching of adductor magnus indicates the posterior branch. ${K8(842)} Half of the solution is given here and the other half when the anterior response is obtained again. ${K8(842)}</li>
    <li><b>Ultrasound:</b> the probe is below the pubic tubercle, parallel to the inguinal ligament. ${K8(842)} Find the sartorius aponeurosis and the adductor muscles. ${K8(842)} The anterior branch lies between longus and brevis, the posterior branch between brevis and magnus. ${K8(842)}</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book shows sartorius “lateral” to tensor fasciae latae and writes that the needle is “advanced” when turning to the anterior branch of the obturator. ${K8(842)} Correct: sartorius is medial; the anterior branch is more superficial, so the needle is withdrawn. ${K8(842)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36d-siyatik">
  <h2>Proximal sciatic: the child determines the position</h2>
  <p class="intro">It is the main block for foot and leg surgery; for the medial skin of the leg a saphenous block is usually added. ${K8(842)}</p>
  ${sekil('siyatik', 'Bony landmarks for the subgluteal approach', `Source: ${K8('842–843')}`)}
  ${sekil('pozisyon', 'Supine position in the small child', `Schematic side view. ${K8('842–843')}`)}
  <p>The sacral plexus is formed from the anterior rami of L4–L5 and the first three sacral nerves, with a variable contribution from S4, on the surface of the sacrum and in front of piriformis. ${K8(842)} The book states that the sciatic nerve and the posterior cutaneous nerve of the thigh run in a common sheath as they leave the greater sciatic foramen. ${K8(842)} The sciatic nerve descends in the posterior midline of the thigh to the apex of the popliteal fossa. ${K8(842)} Anatomy: <a href="#/dersler/anatomi/04e">04e</a>.</p>
  <div class="cols">
    <div class="card">
      <h3>Subgluteal</h3>
      <ul>
        <li><b>Small child:</b> supine, with the hip flexed to 90° and the knee to 90°. <b>Older child:</b> lateral or prone. ${K8(842)}</li>
        <li>Entry: the midpoint of the line joining the ischial tuberosity and the greater trochanter. ${K8(842)} Advance the needle perpendicular to the skin towards the femur until the foot twitches. ${K8(842)}</li>
        <li>The nerve lies in a superficial, palpable groove. ${K8(842)}</li>
        <li>With ultrasound the needle can be followed in plane. ${K8(843)} Whether or not a nerve stimulator is used, ultrasound makes the block easier. ${K8(843)} A catheter is easily placed; it gives good analgesia in major foot and ankle surgery. ${K8(843)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Lateral</h3>
      <ul>
        <li>Supine, leg turned slightly medially. ${K8(843)}</li>
        <li>The needle is horizontal, towards the lower border of the femur. If it touches bone, withdraw and redirect slightly more <b>posteriorly</b>; look for leg and foot twitches. ${K8(843)}</li>
        <li>The depth of the nerve can be related to age. ${K8(843)}</li>
        <li>It has been described in major foot surgery. ${K8(843)} Beware of high drug doses and of the catheter migrating when the patient moves; a transparent dressing and, for prolonged use, tunnelling help secure the catheter. ${K8(843)}</li>
      </ul>
    </div>
  </div>
  <p><b>Five questions when choosing a technique:</b> morbidity, patient position, method of finding the nerve, need for a catheter, your own experience. ${K8(842)} When successful, all techniques anaesthetise the same area. ${K8(842)}</p>
  <p><b>Contraindication:</b> The book states no contraindication specific to the sciatic block. ${K8(842)} If there is a risk of compartment syndrome, monitor the child closely and use a dilute solution to avoid motor block. ${K8(842)} Details: <a href="#/dersler/klinik/36b">36b</a>; adult approaches: <a href="#/dersler/klinik/23f">23f</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-popliteal">
  <h2>Popliteal: block the nerve before it divides</h2>
  <p class="intro">It is effective with a small volume, simple and safe; the authors of the book choose it first in major foot and ankle surgery. ${K8(844)}</p>
  ${sekil('popliteal', 'Slide the probe cephalad: where do the two branches join?', `Schematic section, lateral on the left; the level of union varies from person to person. ${K8(842)} ${K8(844)}`)}
  <ol>
    <li>Place the linear probe at the knee crease and find the popliteal artery. ${K8(844)} The vein lies over the artery. ${K8(844)}</li>
    <li>The tibial nerve lies very close to the artery; the common peroneal nerve lies lateral to the tibial nerve. ${K8(844)}</li>
    <li>Slide the probe cephalad to where the two branches join; the nerve moves away from the vessels. ${K8(844)} The sciatic nerve is usually lateral and superficial to the artery. ${K8(844)}</li>
    <li>Enter proximal to the point of division, in plane or out of plane. ${K8(844)} See the drug surround the nerve. ${K8(844)} The position can also be confirmed with nerve stimulation. ${K8(844)}</li>
  </ol>
  <div class="cols">
    <div class="card">
      <h3>Lateral entry</h3>
      <p>The child can stay supine. ${K8(844)} Entry is at the level of the upper border of the patella, in the groove between vastus lateralis and the tendon of the long head of biceps femoris. ${K8(844)}</p>
    </div>
    <div class="card">
      <h3>Posterior entry (Singelyn)</h3>
      <p>Prone, preferably semi-prone on the uninvolved side. ${K8(844)} In the book’s description, a tibial or common peroneal motor response at 0.6 mA stimulation shows the correct site; the common peroneal response is eversion of the foot. ${K8(844)}</p>
    </div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The book describes the tibial response as “dorsiflexion” and places the tibial nerve at the ankle at the level of the “lateral malleolus”. ${K8(842)} ${K8(844)} Correct: tibial stimulation causes plantar flexion, and the nerve passes behind the medial malleolus. ${K8(842)} ${K8(844)}</div>
  <p>The common peroneal nerve winds round the head and neck of the fibula and divides into the superficial and deep peroneal branches; the tibial nerve divides into the medial and lateral plantar branches. ${K8(842)} Anatomy: <a href="#/dersler/anatomi/04f">04f</a>.</p>
  <p><b>Continuous block:</b> The book recommends a continuous sciatic block in major foot and ankle surgery. ${K8(844)} The popliteal catheter provided excellent analgesia comparable to that achieved with an epidural; urinary retention, interruption of the infusion, nausea and vomiting were less frequent. ${K8(844)} It is the most frequent catheter site for treatment at home. ${K8(844)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-parmak">
  <h2>Finger: a single palmar injection instead of a ring block; metatarsal block in the foot</h2>
  <p class="intro">Anaesthetists almost never use the classic digital ring block in children; metacarpal block and subcutaneous infiltration are safer. ${K8(837)}</p>
  ${sekil('parmak', 'Where does the drug go, and where may sensation be preserved?', `Schematic. ${K8(837)} ${K8(844)}`)}
  <div class="cols">
    <div class="card">
      <h3>Hand: single subcutaneous palmar block</h3>
      <ul>
        <li>Palpate the metacarpal head. ${K8(838)} A single injection into the palmar skin at the base of the finger with a 25 G needle. ${K8(837)}</li>
        <li>The aim is not to inject fluid into the flexor tendon sheath and to avoid the theoretical risk of infection. ${K8(837)}</li>
        <li><b>Limit:</b> palmar techniques may numb only the last two phalanges and the ventral side of the proximal phalanx; sensation may be preserved on the proximal dorsum. ${K8(837)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Foot: metatarsal (midtarsal) block</h3>
      <ul>
        <li>Supine; palpate the metatarsal head from the sole. ${K8(844)}</li>
        <li>Advance a standard intramuscular needle from the dorsum along the medial border of the metatarsal until the tip tents the plantar skin. ${K8(844)}</li>
        <li>Give 1–3 mL while withdrawing slowly. ${K8(844)}</li>
        <li>For complete anaesthesia of the toe, repeat the same on the lateral border. ${K8(844)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36d-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions, each with five statements. Judge each statement separately.</p>
  <div data-viz="mtf" data-q="kl36d-1"></div>
  <div data-viz="mtf" data-q="kl36d-2"></div>
  <div data-viz="mtf" data-q="kl36d-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36d-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>Discuss the choice of block in a child who is to have elbow surgery. For the worked example, assume 20 kg. You are planning a brachial plexus block for postoperative analgesia. Which approach would you choose and why? How would you perform the block and how much local anaesthetic would you use?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Nerve examination first:</strong> thumbs up (radial), “O” (median), scissors (ulnar). ${K8(833)} Detect any existing damage before the block. ${K8(833)}</li>
    <li><strong>Choice:</strong> For the elbow, a supraclavicular block is suitable ${K8(831)}; an axillary block also covers the elbow and is simpler, but the musculocutaneous nerve must be blocked separately. ${K8('835–836')} An interscalene block can cause serious complications. ${K8(832)}</li>
    <li><strong>Risk specific to the child:</strong> In the infant the apical pleura rises above the plane of the clavicle and first rib ${K8(830)}; keep the needle tip in view at all times and do not advance medial to the corner. ${K8(830)} ${K8(834)}</li>
    <li><strong>Technique:</strong> Probe in the oblique coronal plane, artery and first rib, Doppler, in plane from lateral to medial, drug to the rib–artery corner. ${K8(833)}</li>
    <li><strong>Dose:</strong> The 0.2 mL/kg given in the book for supraclavicular analgesia with ultrasound comes to 4 mL at 20 kg. ${K8(834)} With 0.2% ropivacaine this volume is 8 mg (0.4 mg/kg). ${K8('834–836')} The general plexus volume in Table 76.10 is 6–10 mL, and the continuous infusion rate is 2–4 mL/h. ${K8(836)}</li>
    <li><strong>Afterwards:</strong> If there is a risk of compartment syndrome, use a dilute solution and monitor the limb closely. ${K8(842)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw the supraclavicular section: label lateral and medial; the first rib, beneath it the pleura and lung, above it the subclavian artery, lateral to the artery the plexus. ${K8(833)} Advance the needle from the lateral side to the rib–artery corner. ${K8(833)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) Why is the vertical midclavicular approach contraindicated in children? ${K8(834)} (2) Why fascia iliaca in a femoral fracture? ${K8('839–840')} (3) What are the complications of the psoas compartment block? ${K8(838)} (4) What is the advantage of a popliteal catheter over an epidural in foot surgery? ${K8(844)} (5) If there is pain on the medial side of the leg after a sciatic block, which nerve was missed? ${K8(842)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36d-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In the infant the apical pleura extends into the neck; in a periclavicular block the needle tip must always be seen. ${K8(830)}</li>
    <li>The supraclavicular target is the corner between the first rib and the subclavian artery; with ultrasound 0.2 mL/kg is enough. ${K8('833–834')}</li>
    <li>The vertical midclavicular entry is contraindicated in children, and the transarterial approach in the axilla has been abandoned. ${K8('834–835')}</li>
    <li>In the axilla the musculocutaneous nerve is blocked separately, and for the tourniquet the intercostobrachial nerve is blocked subcutaneously. ${K8('835–836')}</li>
    <li>Plexus bolus 0.3–0.5, elbow 0.1–0.2, wrist 0.05–0.1 mL/kg; plexus infusion 0.1–0.2 mL/kg/h. ${K8(836)}</li>
    <li>The psoas block provides analgesia in hip surgery. ${K8('838–840')} Cardiac arrest and haematoma have been reported. ${K8('838–840')} In a femoral fracture, fascia iliaca is easier. ${K8('838–840')}</li>
    <li>A sciatic block usually leaves the medial side of the leg uncovered; a saphenous block is added. ${K8(842)}</li>
    <li>In a popliteal block the probe is slid to where the branches join; for analgesia at home, the catheter is most often placed in the popliteal region. ${K8(844)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36d"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/36c">← Paediatric neuraxial blocks: caudal, lumbar/thoracic epidural and neonatal spinal anaesthesia</a>
    <a href="#/dersler/klinik/36e">Next: Paediatric trunk (rectus, ilioinguinal, TAP, penile, PVB/ESP), head and neck blocks and IVRA →</a>
  </nav>
</section>
`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl36d-1'] = soru(
    1,
    'Which of the following are true about brachial plexus blocks above and below the clavicle in children?',
    'K8 C2 B76 · Cervical, supraclavicular and infraclavicular approaches',
    [
      { t: 'In the infant, the apical pleura lies below the plane formed by the clavicle and the first rib.', d: false, n: 'False. The upper part of the lung and the apical pleura extend into the neck above this plane; it is the most important difference from the adult. [[K8 C2 s. 830]]' },
      { t: 'In an interscalene block, diaphragmatic contraction with the stimulator shows that the needle tip is too far anterior.', d: true, n: 'True. The phrenic nerve has been stimulated; trapezius contraction, on the other hand, shows that the tip is too far posterior. [[K8 C2 s. 832]]' },
      { t: 'In a supraclavicular block, the drug should reach the corner between the first rib and the subclavian artery.', d: true, n: 'True. The aim of the technique is to confirm that the drug spreads into this angle. [[K8 C2 s. 833]]' },
      { t: 'The vertical midclavicular approach is the preferred route for an infraclavicular block in children.', d: false, n: 'False. Because the needle path threatens the apical pleura and lung, it is contraindicated in children; the most popular route is the medial paracoracoid. [[K8 C2 s. 834]]' },
      { t: 'The ulnar nerve block may be incomplete with a parascalene block.', d: true, n: 'True. The success rate is high, but blockade of the ulnar nerve or the medial root of the median nerve may be incomplete. [[K8 C2 s. 833]]' }
    ]
  );

  VERI.sorular['kl36d-2'] = soru(
    2,
    'Which of the following are true about axillary and distal upper limb blocks in children?',
    'K8 C2 B76 · Axillary approach, distal blocks and Table 76.10',
    [
      { t: 'In an axillary block with a single injection, the musculocutaneous nerve is not blocked in about half of cases.', d: true, n: 'True. The nerve is spared in 50% of cases. The transcoracobrachialis approach addresses this problem. [[K8 C2 s. 835]]' },
      { t: 'A transarterial approach is recommended for an axillary block in children.', d: false, n: 'False. Because of the frequency of vasospasm and possible ischaemia, it is not used in children. [[K8 C2 s. 835]]' },
      { t: 'The recommended site for the ulnar nerve at the elbow is the groove between the olecranon and the medial epicondyle.', d: false, n: 'False. The nerve may be compressed in the cubital tunnel; it is blocked a few centimetres above or below the elbow. [[K8 C2 s. 837]]' },
      { t: 'The usual bolus for a single nerve trunk at the wrist is 0.05–0.1 mL/kg.', d: true, n: 'True. The usual volumes are 0.1–0.2 at the elbow and 0.3–0.5 mL/kg at the plexus. [[K8 C2 s. 836]]' },
      { t: 'A single subcutaneous palmar digital block gives reliable anaesthesia on the dorsal side of the proximal phalanx.', d: false, n: 'False. Palmar techniques may numb only the last two phalanges and the ventral side of the proximal phalanx. [[K8 C2 s. 837]]' }
    ]
  );

  VERI.sorular['kl36d-3'] = soru(
    3,
    'Which of the following are true about lower limb blocks in children?',
    'K8 C2 B76 · Lumbar plexus and sciatic nerve blocks',
    [
      { t: 'In a femoral nerve block, the needle enters 0.5–1.0 cm lateral to the femoral artery.', d: true, n: 'True. The entry is below the inguinal ligament, not the inguinal crease. [[K8 C2 s. 839]]' },
      { t: 'The fascia iliaca compartment block does not require a nerve stimulator.', d: true, n: 'True. There is also no need to move the limb, which makes the block easier in children with a femoral fracture. [[K8 C2 s. 839]]' },
      { t: 'The saphenous nerve is found by looking for a quadriceps twitch with the stimulator.', d: false, n: 'False. The saphenous nerve is purely sensory and cannot be identified with the stimulator. High in the thigh the neighbouring nerve to vastus medialis may be stimulated. [[K8 C2 s. 841]]' },
      { t: 'The ultrasound-measured depth of the lumbar plexus in children is related more to weight than to age.', d: true, n: 'True. In a psoas compartment block the depth must be estimated beforehand. [[K8 C2 s. 839]]' },
      { t: 'In the major foot surgery study reported in the book, urinary retention was less frequent in the continuous popliteal block group than in the continuous epidural group.', d: true, n: 'True. Analgesia was excellent in both groups; in the popliteal group urinary retention, interruption of the infusion, nausea and vomiting were less frequent. [[K8 C2 s. 844]]' }
    ]
  );
})();
