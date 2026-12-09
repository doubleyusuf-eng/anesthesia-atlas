VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01c-1'] = {
  no: 1, kok: 'Entrapment neuropathy, trigger point and fibromyalgia', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2000–2004]]',
  onermeler: [
    {t:'Entrapment of a purely motor nerve excludes the possibility of pain.', d:false, n:'Muscle and joint afferents may mediate vague pain even when a nerve regarded as purely motor is compressed. [[K7 s. 2001]]'},
    {t:'Gluteal trigger points can mimic S1 radiculopathy.', d:true, n:'Trigger points in quadratus lumborum and gluteus medius cause low back pain; gluteal trigger points can mimic S1 radiculopathy. [[K7 s. 2003]]'},
    {t:'A latent trigger point is no longer tender on palpation.', d:false, n:'When the acute phase passes, the point may remain tender and can be reactivated by a later stress. [[K7 s. 2003]]'},
    {t:'A WPI of 6 together with an SS of 9 meets the scoring criterion given in the book.', d:true, n:'With a WPI of 3–6, the SS must be at least 9. [[K7 s. 2003]]'},
    {t:'Low-dose naltrexone is among the FDA-approved fibromyalgia drugs in the book.', d:false, n:'The book lists low-dose naltrexone among treatments under investigation. [[K7 s. 2004]]'}
  ]
};
VERI.sorular['ag01c-2'] = {
  no: 2, kok: 'Pain radiating to the lower back and leg', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2005–2013]]',
  onermeler: [
    {t:'The L5 root leaves the dural sac at the level of the L4–L5 disc.', d:true, n:'The root is vulnerable to compression at this level and leaves the canal further down, under the L5 pedicle. [[K7 s. 2005]]'},
    {t:'On discography, reproduction of the patient\'s usual pain by injection is concordant pain.', d:true, n:'Concordance means that the pain felt during injection resembles the pain the patient is used to. [[K7 s. 2007]]'},
    {t:'A lateral L4–L5 herniation typically affects the S1 root.', d:false, n:'At this level a lateral herniation may compress the L4 root. [[K7 s. 2012]]'},
    {t:'Pain appearing on raising the opposite leg supports root compression.', d:true, n:'Pain on the crossed test is a more reliable sign of compression than pain produced by raising the affected leg. [[K7 s. 2011]]'},
    {t:'In neurogenic claudication, sitting with the spine flexed increases the pain.', d:false, n:'Rest, especially sitting bent forward, may relieve stenosis pain. [[K7 s. 2013]]'}
  ]
};
VERI.sorular['ag01c-3'] = {
  no: 3, kok: 'Safety and differential diagnosis in spinal pain', kagit: 'Paper B · Pain', kaynak: '[[K7 s. 2014–2016]]',
  onermeler: [
    {t:'Particulate steroid is a safe choice in cervical procedures.', d:false, n:'Injection of particulate steroid in the neck is associated with devastating outcomes and should be avoided. [[K7 s. 2014]]'},
    {t:'The C8 root exits below the C7 pedicle.', d:true, n:'The pattern of cervical roots exiting above the vertebra of the same name changes at the C8 level. [[K7 s. 2014]]'},
    {t:'Spinal tuberculosis may run its course without fever and leucocytosis.', d:true, n:'The only prominent complaint of spinal infection may be chronic low back pain. [[K7 s. 2015]]'},
    {t:'New weakness in acute spinal infection requires urgent surgery.', d:true, n:'The book specifies urgent surgical intervention for acute weakness and prompt antibiotic treatment for signs of acute infection. [[K7 s. 2015]]'},
    {t:'Early anti-TNF-α treatment may reduce the progression of ankylosing spondylitis.', d:true, n:'The book reports a possible increase in the risk of infection and lymphoma alongside this benefit. [[K7 s. 2016]]'}
  ]
};

const AG01C_OKUMA = {
  "sinir": [
    'First find the boundary of the numbness: when a sensory nerve is compressed, pain and numbness are usually felt distal to the narrow passage, in the area supplied by that nerve. [[K7 s. 2001]]',
    'Look at which muscles the weakness is limited to; in compression of a motor nerve these are the muscles supplied by the affected nerve. [[K7 s. 2001]] Muscle or joint afferents may contribute to vague pain. [[K7 s. 2001]]',
    'A mixed nerve may also be entrapped in an anatomical passage; the distribution of the sensory complaint and the strength of the relevant muscles are assessed together. [[K7 s. 2000–2001]]'
  ],
  "tetik": [
    'Major trauma or repeated minor trauma may play a role at onset; pain arises when an active trigger point following an acute injury is stimulated. [[K7 s. 2003]]',
    'Pain arising from the active trigger point is followed by muscle spasm. Persistent spasm helps sustain the pain. [[K7 s. 2003]]',
    'When the acute complaint settles, the pain-generating point may become latent; the area remains tender on palpation even though the patient no longer feels the same pain. [[K7 s. 2003]]',
    'A new stress may reactivate the latent point; resolution of the first attack therefore does not always mean the trigger point has disappeared. [[K7 s. 2003]]'
  ],
  "puan": [
    'With a WPI of 3–6, the SS threshold is 9; even when the threshold is met, a similar level of symptoms for at least three months and the absence of an alternative explanation are also required. [[K7 s. 2003]]',
    'When the WPI is at least 7, an SS of 5 is sufficient; this combination meets only the scoring criterion of the three diagnostic criteria. [[K7 s. 2003]]'
  ],
  "patrick": [
    'With the patient supine, watch the movement of the hip being examined and the contact of the heel with the opposite leg. [[K7 s. 2004]]',
    'The heel of the leg being examined lies on the opposite knee; this position allows the flexed knee to fall outwards. [[K7 s. 2004]]',
    'With the heel held on the opposite knee, the examiner presses down on the flexed knee of the leg being examined. [[K7 s. 2004]]',
    'Pain arising in the hip or sacroiliac joint constitutes a positive Patrick’s sign and helps identify the source of low back pain. [[K7 s. 2004]]'
  ],
  "bazivertebral": [
    'The image schematically shows the transpedicular ablation path extending from the right L4 pedicle to the vertebral body. [[K7 s. 2007–2008]]',
    'In the book\'s anteroposterior fluoroscopy example, the trocar is advanced through the right L4 pedicle; the target is within the vertebral body. [[K7 s. 2008]]',
    'The tip of the curved probe crosses the midline and reaches the distribution of the basivertebral nerve. [[K7 s. 2008]]',
    'In the case image, the probe tip lies 1 cm anterior to the midpoint of the posterior surface of the body. [[K7 s. 2008]]'
  ],
  "bacak": [
    'With the patient supine, the knee is kept extended while the examined leg is raised; the angle of the leg is recorded when pain occurs. [[K7 s. 2011]]',
    'The knee on the affected side is held in full extension; the angle at which pain begins in the test is observed in the patient. [[K7 s. 2011]]',
    'Dorsiflexing the ankle with the leg raised increases the stretch on the lumbosacral plexus and usually aggravates the pain. [[K7 s. 2011]]',
    'Pain appearing on raising the opposite leg suggests nerve root compression and is a more reliable sign than pain on raising the affected leg. [[K7 s. 2011]]'
  ],
  "konum": [
    'The L5 root, leaving the dural sac at the level of the L4–L5 disc, runs downward and laterally; a central L4–L5 herniation may compress the root during this course. [[K7 s. 2005]] [[K7 s. 2012]]',
    'In a lateral L4–L5 herniation the L4 root, which exits at the same level, may be affected; the name of the disc space alone is not enough to identify the compressed root. [[K7 s. 2012]]'
  ],
  "stenoz": [
    'In mild to moderate stenosis, radicular symptoms may respond to epidural steroid; one aim is to enable the patient to tolerate physiotherapy. [[K7 s. 2013]]',
    'In moderate to severe stenosis, suitability for MILD may be assessed; percutaneous reshaping of the lamina and ligamentum flavum aims to reduce central compression. [[K7 s. 2013]]',
    'If there are severe symptoms at multiple levels, surgical decompression may be needed. [[K7 s. 2013]]'
  ],
  "enfeksiyon": [
    'The absence of fever and leucocytosis in chronic pain does not exclude spinal tuberculosis in particular. [[K7 s. 2015]]',
    'Acute discitis, osteomyelitis and epidural abscess may present with fever and raised inflammatory markers; antibiotic treatment is started without delay. [[K7 s. 2015]]',
    'If a patient with acute infection develops acute weakness, urgent surgical intervention is needed in addition to antibiotic treatment. [[K7 s. 2015]]'
  ]
};
const AG01C_NAV = [
  ['tuzak','Entrapment neuropathies'], ['kas','Trigger point'], ['fibro','Fibromyalgia'], ['bel','Lower back and hip'],
  ['disk','Disc and end plate'], ['kok','Root compression'], ['stenoz','Stenosis and facet joint pain'], ['diger','Other causes'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
const ag01cSekil = (id, baslik, aciklama) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag01c_${id}">${AG01C_OKUMA[id].map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite">${aciklama}</p></div>`;
SAYFALAR['dersler/agri/01c'] = {
  grup:'dersler', eyebrow:'Pain · Chapter 1 · Lesson 01c',
  baslik:'Entrapment syndromes, myofascial pain, fibromyalgia and low back pain',
  lede:'Which structure does the distribution of pain suggest? Which examination finding would change your initial decision?',
  html: `

<nav class="wrap ders-nav" aria-label="In this lesson">${AG01C_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="ag01c-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="ag01c-tuzak"><h2>Entrapment neuropathy: looking for pain in the nerve's territory</h2>
<p class="intro">A sensory, motor or mixed nerve passing through a narrow anatomical passage may be compressed. [[K7 s. 2000]] The distribution of the pain and which muscles lose strength help to locate the site of compression. [[K7 s. 2001]]</p>
${ag01cSekil('sinir','Which fibres does the compression affect?','Compare the sensory territory, muscle strength and the position of the pain relative to the point of compression. [[K7 s. 2001]]')}
<p>Repeated major or minor trauma, together with a genetic predisposition, may play a role. [[K7 s. 2000]] Inflammation of the adjacent tendon sheath is a common cause of compression. [[K7 s. 2000]] When a sensory nerve is involved, the patient often describes pain and numbness distal to the entrapment, in the territory of the nerve. [[K7 s. 2001]] Less often the pain is referred proximally. [[K7 s. 2001]]</p>
<p>Strength falls in the muscles supplied by a motor nerve. [[K7 s. 2001]] Even when a nerve regarded as purely motor is entrapped, afferents from muscle and joint may mediate poorly localised pain. [[K7 s. 2001]] Entrapment of the sciatic nerve may produce symptoms resembling a disc herniation. [[K7 s. 2001]]</p>
<h3>Which narrow passage, which pain distribution?</h3>
<div class="ag01c-kartlar">
<div><h4>Head, neck and shoulder</h4><ul>
<li><b>Eagle syndrome.</b> The styloid process or stylohyoid ligament may affect cranial nerves VII, IX and X; pain is felt on the same side in the tonsil, base of the tongue, temporomandibular joint and ear. [[K7 s. 2002]]</li>
<li><b>Brachial plexus.</b> Compression at the level of the anterior scalene muscle or a cervical rib causes pain along the ulnar side of the arm and forearm (scalenus anticus syndrome). [[K7 s. 2002]]</li>
<li><b>Suprascapular nerve.</b> Entrapment in the suprascapular notch causes pain over the posterior and lateral aspect of the shoulder. [[K7 s. 2002]]</li></ul></div>
<div><h4>Forearm and hand</h4><ul>
<li><b>Median nerve.</b> At the level of pronator teres, pain is felt in the proximal forearm and the palmar aspect of the first three digits (pronator syndrome); in the carpal tunnel, pain is in the palmar aspect of the first three digits (carpal tunnel syndrome). [[K7 s. 2002]]</li>
<li><b>Ulnar nerve.</b> Entrapment at the elbow in the cubital fossa (cubital tunnel syndrome) and at the wrist in Guyon's canal can cause pain in the fourth and fifth digits. [[K7 s. 2002]]</li></ul></div>
<div><h4>Pelvis and thigh</h4><ul>
<li><b>Lateral femoral cutaneous nerve.</b> Entrapment under the inguinal ligament at the level of the anterior superior iliac spine causes pain in the anterolateral thigh (meralgia paraesthetica). [[K7 s. 2002]]</li>
<li><b>Obturator nerve.</b> Pain from entrapment in the obturator canal is felt in the upper inner thigh. [[K7 s. 2002]]</li>
<li><b>Saphenous nerve.</b> Compression in the subsartorial tunnel (adductor canal) is felt on the inner side of the calf. [[K7 s. 2002]]</li>
<li><b>Sciatic nerve.</b> At the level of the sciatic notch, pain may radiate to the buttock and leg (piriformis syndrome). [[K7 s. 2002]]</li></ul></div>
<div><h4>Leg and foot</h4><ul>
<li><b>Common peroneal nerve.</b> Compression at the neck of the fibula causes pain in the lower lateral leg and the foot. [[K7 s. 2002]]</li>
<li><b>Deep peroneal nerve.</b> Entrapment in the anterior tarsal tunnel is felt in the great toe or the foot. [[K7 s. 2002]]</li>
<li><b>Superficial peroneal nerve.</b> Compression at the level of the deep fascia above the ankle causes pain in the front of the ankle and the dorsum of the foot. [[K7 s. 2002]]</li>
<li><b>Posterior tibial nerve.</b> Entrapment in the posterior tarsal tunnel causes pain in the sole of the foot (tarsal tunnel syndrome). [[K7 s. 2002]]</li>
<li><b>Interdigital nerve.</b> Entrapment at the level of the deep transverse tarsal ligament is felt between the toes and in the foot (Morton neuroma). [[K7 s. 2002]]</li></ul></div></div>
<p>Electromyography and nerve conduction studies often confirm the diagnosis. [[K7 s. 2001]] A nerve block with local anaesthetic, with a corticosteroid added when needed, can both contribute to the diagnosis and give temporary analgesia. [[K7 s. 2001]] Treatment usually starts with oral analgesics and temporary immobilisation; surgical decompression may become necessary in time. [[K7 s. 2001]] If complex regional pain syndrome develops, a sympathetic block may help. [[K7 s. 2001]]</p></section>

<section class="wrap blk ders-sec" id="ag01c-kas"><h2>Myofascial pain: reproducing the familiar pain</h2>
<p class="intro">Reproduction of the patient's pain by pressing on a small, distinctly tender area in a muscle or its associated connective tissue suggests a myofascial trigger point. [[K7 s. 2002–2003]] The referred pain follows a reproducible pattern, but it does not follow dermatomal boundaries. [[K7 s. 2002]]</p>
${ag01cSekil('tetik','From injury to latent trigger point','Follow the behaviour of the trigger point through acute injury, spasm and new stress. [[K7 s. 2003]]')}
<p>The main complaints of this common condition are aching muscle pain, spasm, stiffness and weakness. [[K7 s. 2002]] Several muscles may be involved; on palpation a taut, rope-like band may be felt over the trigger point. [[K7 s. 2002]] Sometimes there are autonomic signs in the area, such as vasoconstriction or piloerection. [[K7 s. 2002]]</p>
<p>A major injury or repeated microtrauma may be important at onset, but the mechanism is not fully explained. [[K7 s. 2003]] Stimulation of a point activated after an acute injury produces pain, and the spasm that follows sustains it. [[K7 s. 2003]] When the attack settles, the point may remain tender, does not generate pain spontaneously, and can be reactivated by a later stress. [[K7 s. 2003]]</p>
<ul><li><b>Where to look?</b> Levator scapulae, masseter, quadratus lumborum and gluteus medius are common sites. [[K7 s. 2003]] In low back pain the last two muscles must always be considered; a gluteal trigger point can mimic S1 radiculopathy. [[K7 s. 2003]]</li>
<li><b>Treatment goal for an active trigger point.</b> Although the syndrome may resolve without sequelae, many patients are left with latent points. [[K7 s. 2003]] In the active phase the aim is to restore the length and flexibility of the muscle; injection of 1–3 mL of local anaesthetic into the trigger point may provide analgesia. [[K7 s. 2003]]</li>
<li><b>Range of movement.</b> Superficial cooling with a spray of ethyl chloride or fluorocarbon (fluoromethane) produces reflex relaxation and can facilitate stretching, massage and therapeutic ultrasound. [[K7 s. 2003]] Physiotherapy aims to regain and maintain a normal range of movement; biofeedback may also help. [[K7 s. 2003]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01c-fibro"><h2>Fibromyalgia: two scores, three conditions</h2>
<p class="intro">In the American College of Rheumatology criteria cited by the book, the extent of the pain, the severity of symptoms, the duration and the presence of another explanation are assessed together. [[K7 s. 2003]]</p>
${ag01cSekil('puan','Is the same SS score sufficient in both WPI ranges?','When the WPI range changes, the symptom severity threshold that must be met also changes. [[K7 s. 2003]]')}
<ol><li><b>Scoring criterion.</b> If the Widespread Pain Index (WPI) is at least 7, the Symptom Severity (SS) score must be at least 5. [[K7 s. 2003]] If the WPI is 3–6, the required SS score is at least 9. [[K7 s. 2003]]</li>
<li><b>Duration.</b> Symptoms must have persisted at a similar level for at least 3 months. [[K7 s. 2003]]</li>
<li><b>Alternative explanation.</b> There must be no other disease that explains the pain; when all three conditions are met together, fibromyalgia is suggested. [[K7 s. 2003]]</li></ol>
<p>Treatment may include cardiovascular conditioning and strength exercises, sleep hygiene, cognitive behavioural therapy, tai chi and patient education. [[K7 s. 2004]] The book lists the drugs with FDA approval for fibromyalgia in the USA as pregabalin, duloxetine and milnacipran. [[K7 s. 2004]] Low-dose naltrexone was under investigation when the book was published. [[K7 s. 2004]]</p></section>

<section class="wrap blk ders-sec" id="ag01c-bel"><h2>Distinguishing low back, sacroiliac joint and hip pain</h2>
<p class="intro">Low back pain is common and an important cause of loss of function; it is most often associated with lumbosacral strain, degenerative disc disease and myofascial syndromes. [[K7 s. 2004]] Hip disease can also mimic pain arising from the back. [[K7 s. 2004]]</p>
${ag01cSekil('patrick','Patrick’s test: heel, knee and site of pain','Pain arising in the hip or sacroiliac joint on examination suggests low back pain originating from these structures. [[K7 s. 2004]]')}
<p>With the patient supine, the heel of the side being examined is placed on the opposite knee and the flexed knee is pressed downwards. [[K7 s. 2004]] Pain in the hip or sacroiliac joint at this point is a positive Patrick’s sign. [[K7 s. 2004]] The name FABERE describes flexion, abduction, external rotation and extension, respectively. [[K7 s. 2004]]</p>
<p>With or without leg pain, congenital, traumatic, degenerative, inflammatory, infectious, metabolic, psychological and neoplastic causes should also be considered. [[K7 s. 2004]] Diseases of retroperitoneal structures such as the pancreas, kidney, ureter and aorta may refer pain to the back. [[K7 s. 2004]] In the pelvis, the uterus and adnexa, the prostate, or the rectosigmoid colon may be sources of pain. [[K7 s. 2004]]</p>
<h3>Which structures can transmit pain?</h3>
<p>Anteriorly, the cylindrical vertebral bodies are joined by discs and supported by the anterior and posterior longitudinal ligaments. [[K7 s. 2004]] Posteriorly, the bony arch extending from each body bears two pedicles, two transverse processes, two laminae and one spinous process. [[K7 s. 2004]] Muscles that move and protect the spine attach to the transverse and spinous processes; adjacent vertebrae are joined posteriorly by two gliding facet joints. [[K7 s. 2004]] <a href="#/dersler/anatomi/03a">Cervical, thoracic and lumbar vertebrae</a></p>
<p>The sinuvertebral nerve arises before the spinal nerve divides into its anterior and posterior rami, and returns to the intervertebral foramen. [[K7 s. 2005]] It carries sensory fibres to the posterior longitudinal ligament, the posterior part of the annulus fibrosus, the periosteum, the dura and the epidural vessels. [[K7 s. 2005]] The primary posterior ramus supplies the paraspinal structures; each facet joint receives fibres from the medial branches of the posterior rami at one level above and one level below. [[K7 s. 2005]]</p>
<h3>Strain or joint pain?</h3>
<ul><li><b>Acute sprain and repeated strain.</b> About 80–90% of low back pain complaints arise from a sprain or strain related to heavy lifting, a fall or a sudden unusual movement of the spine. [[K7 s. 2005]] The book uses the term <i>sprain</i> for a distinct acute injury and <i>strain</i> for more chronic pain caused by repeated minor damage. [[K7 s. 2005]]</li>
<li><b>Muscle and ligament.</b> Injury to a paravertebral muscle or ligament causes reflex spasm; a trigger point may accompany it. [[K7 s. 2005]] Dull, aching pain sometimes spreads to the gluteal region or the hips. [[K7 s. 2005]] An acute sprain usually resolves spontaneously in 1–2 weeks; rest and oral analgesics constitute symptomatic treatment. [[K7 s. 2005]]</li>
<li><b>Sacroiliac joint.</b> This joint, one of the largest in the body, transfers load from the trunk to the lower extremities and is vulnerable to rotational injury. [[K7 s. 2005]] Acute or chronic trauma can cause subluxation; the pain extends from the posterior ilium to the hip, the back of the thigh and the knee. [[K7 s. 2005]]</li>
<li><b>Testing the sacroiliac source.</b> Tenderness on palpation, especially medial to the posterior superior iliac spine, and pain on joint compression suggest the diagnosis. [[K7 s. 2005]] Relief of pain after injection of 3 mL of local anaesthetic into the joint is diagnostic and may also be therapeutic. [[K7 s. 2005–2006]] Intra-articular steroid can be considered. [[K7 s. 2006]]</li>
<li><b>Prolonging analgesia.</b> If there has been a good initial response to joint injection or to diagnostic injection of the relevant nerves, radiofrequency ablation of the dorsal ramus of L5 and the lateral branches of S1, S2 and S3 can be considered. [[K7 s. 2006]]</li></ul>
<h3>Gluteal region and coccyx</h3>
<p>Trauma to the coccyx or the surrounding ligaments can cause coccydynia. [[K7 s. 2006]] Physiotherapy, coccygeal nerve blocks applied to the sides of the coccyx, ablation or neuromodulation may relieve the pain. [[K7 s. 2006]] In piriformis syndrome, gluteal pain may be accompanied by numbness and tingling in the sciatic distribution; a true nerve entrapment is not required. [[K7 s. 2006]]</p>
<p>Injection of local anaesthetic into the body of the piriformis muscle, or into trigger points at its origin and insertion, may help. [[K7 s. 2006]] Gluteal pain can cause marked loss of function; spinal stenosis and disc disease can also produce pain in this region. [[K7 s. 2006]]</p></section>
<section class="wrap blk ders-sec" id="ag01c-disk"><h2>Disc or vertebral end plate?</h2>
<p class="intro">In persistent axial low back pain, discomfort that increases with prolonged sitting, standing or staying in one position may suggest a discogenic component. [[K7 s. 2006–2007]] If there is degeneration of the end plate, vertebrogenic pain is also considered. [[K7 s. 2007]]</p>
${ag01cSekil('bazivertebral','Transpedicular path in vertebrogenic pain','Follow the path from the right pedicle of L4 to the distribution of the basivertebral nerve in the vertebral body. [[K7 s. 2008]]')}
<h3>How does the load-bearing disc change?</h3>
<p>The discs bear at least one third of the load carried by the spine. [[K7 s. 2006]] The nucleus pulposus is gel-like in youth. With age and trauma, it degenerates and becomes fibrous. [[K7 s. 2006]] The surrounding annulus fibrosus is thinnest posteriorly; its upper and lower limits are formed by cartilage plates. [[K7 s. 2006]]</p>
<ul><li><b>Posterior displacement.</b> Protrusion or extrusion of the nucleus posteriorly is one of the two main mechanisms of discogenic pain. [[K7 s. 2006]]</li>
<li><b>Loss of height.</b> As the disc collapses, reactive bony projections (osteophytes) may develop on the disc-facing margins of the adjacent vertebral bodies. [[K7 s. 2006]]</li></ul>
<p>The wide range of movement of the lumbar region and the fact that the posterior longitudinal ligament is thinnest between L2 and L5 explain why degeneration is common here. [[K7 s. 2006]] Excess body weight and smoking may also play a role. [[K7 s. 2006]] However, the contribution of the disc to chronic low back pain is not clear in every patient. [[K7 s. 2006–2007]]</p>
<h3>Pressure and the character of pain on discography</h3>
<ol><li><b>Start.</b> Sometimes an objective clue is sought as to whether a particular disc is the source of pain; the opening pressure can be measured with a needle placed in the disc. [[K7 s. 2007]]</li>
<li><b>Contrast.</b> Injection of radiocontrast generally raises the intradiscal pressure; it may provoke the patient's pain and may reveal a tear within the disc on imaging. [[K7 s. 2007]]</li>
<li><b>Interpretation.</b> A response resembling the patient's usual pain is concordant, and one that does not resemble it is discordant pain. [[K7 s. 2007]] If the end-of-injection pressure does not rise much above the opening value, a fissure extending into the epidural space is possible. [[K7 s. 2007]]</li></ol>
<p>Options for discogenic pain are conservative treatment, intradiscal steroid, heating the posterior annulus with radiofrequency, surgical removal of herniated fragments, or fusion with bone graft or an implant. [[K7 s. 2007]] Success is variable; both assessment and treatment are controversial and under investigation. [[K7 s. 2007]]</p>
<div class="note plain"><b>Case card from the images.</b> In the book's two-level ablation example, the target addressed for axial pain and degenerative end-plate changes is the intraosseous basivertebral nerve. [[K7 s. 2007–2009]] Transpedicular radiofrequency is supported by clinical studies and may remove the need for diagnostic discography. [[K7 s. 2007]]</div>
<ul><li><b>Anteroposterior fluoroscopy.</b> The trocar is advanced through the right L4 pedicle; the curved probe crosses the midline and ends 1 cm anterior to the midpoint of the posterior surface of the vertebral body. [[K7 s. 2008]]</li>
<li><b>Sagittal T2 MRI.</b> After the procedure, spherical lesions 1 cm in size are seen at L3 and L4; the Modic changes are in the lower L3 and upper L4 end plates. [[K7 s. 2009]]</li>
<li><b>STIR sequence.</b> It suppresses the fat signal and makes the signal of neoplastic and inflammatory tissue more prominent. [[K7 s. 2010]] Inflammation in the corresponding end plates of L3 and L4 indicates active degeneration in this example. [[K7 s. 2010]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01c-kok"><h2>Disc herniation: finding the root and setting the priority</h2>
<p class="intro">When the annulus fibrosus and the posterior longitudinal ligament weaken, the nucleus pulposus may herniate posteriorly into the spinal canal. [[K7 s. 2010]] 90% of herniations are at the L4–L5 or L5–S1 level. [[K7 s. 2010–2011]]</p>
${ag01cSekil('bacak','Which finding is recorded in the straight leg raise test?','With the patient supine and the knee fully extended, the angle at which the pain begins is recorded. [[K7 s. 2011]]')}
<p>Symptoms usually begin after a flexion injury or heavy lifting; bulging, protrusion or extrusion of the disc may accompany them. [[K7 s. 2011]] The herniation is often posterolateral, and compression of the adjacent root causes radicular pain along the corresponding dermatome. [[K7 s. 2011]] Pain radiating along the sciatic nerve from compression of a lower lumbar root is called sciatica. [[K7 s. 2011]]</p>
<p>When disc material breaches the annulus and the posterior longitudinal ligament, free fragments may become trapped in the canal or foramen. [[K7 s. 2011]] A large posterior bulge or large extruded fragments less often compress the cauda equina within the dural sac. [[K7 s. 2011]] Bilateral pain and urinary retention, and less often faecal incontinence, suggest this possibility. [[K7 s. 2011]]</p>
<p>Bending, lifting, prolonged sitting, and coughing, sneezing or straining that raise intra-abdominal pressure increase the pain; lying down usually relieves it. [[K7 s. 2011]] A bulge towards the posterior longitudinal ligament may also cause pain radiating from the back to the hip or gluteal region. [[K7 s. 2011]] Numbness or weakness suggests root involvement. [[K7 s. 2011]]</p>
<p>In the test, dorsiflexing the ankle while the affected leg is raised stretches the lumbosacral plexus further and usually increases the pain. [[K7 s. 2011]] Pain on raising the opposite leg is a more reliable sign of root compression. [[K7 s. 2011]]</p>
<h3>Matching pain distribution with muscle strength and reflex</h3>
<div class="ag01c-kartlar"><div><h4>L3–L4 disc · L4 root</h4><p>Pain extends from the anterolateral thigh to the anteromedial calf and the ankle. [[K7 s. 2011]] The quadriceps weakens and the knee reflex is affected. [[K7 s. 2011]]</p></div>
<div><h4>L4–L5 disc · L5 root</h4><p>Pain spreads to the lateral thigh, anterolateral calf and the medial dorsum of the foot, especially between the first two toes. [[K7 s. 2011]] Foot dorsiflexion weakens; reflexes are unaffected. [[K7 s. 2011]]</p></div>
<div><h4>L5–S1 disc · S1 root</h4><p>The gluteal region, posterior thigh, posterolateral calf, lateral dorsum of the foot and the sole may ache; the area between the fourth and fifth toes in particular is affected. [[K7 s. 2011]] Plantar flexion weakens and the ankle reflex is affected. [[K7 s. 2011]]</p></div></div>
${ag01cSekil('konum','Change the position of the herniation at the L4–L5 disc','Central and lateral herniations of the same disc may compress different roots. [[K7 s. 2012]]')}
<p>The lumbar nerve root descends laterally 1–2 cm from leaving the dural sac until it reaches its own foramen. [[K7 s. 2005]] For example, the L5 root leaves the sac at the level of the L4–L5 disc and is more prone to compression here; it exits the canal under the L5 pedicle, opposite the L5–S1 disc. [[K7 s. 2005]] A central herniation usually affects the lower root, whereas a lateral herniation affects the root at the same level as the disc. [[K7 s. 2012]]</p>
<h3>Who needs imaging?</h3>
<p>In the American Pain Society recommendation cited by the book, routine imaging or other diagnostic testing is not requested for non-specific low back pain. [[K7 s. 2012]] With the increased use of MRI, the number of spinal operations has risen several-fold, but patient outcomes have not improved. [[K7 s. 2012]] Structural abnormalities can be found on CT or MRI in up to 30–40% of people without symptoms. [[K7 s. 2012]]</p>
<p>Learning about these findings may affect how patients view their health and functional capacity. [[K7 s. 2012]] If there is a severe or progressive neurological deficit or suspicion of a serious underlying disease, imaging and other investigations are required. [[K7 s. 2012]] The most sensitive test for assessing subtle nerve compression is CT myelography; if the pain pattern and clinical findings do not agree, discography may be considered. [[K7 s. 2012]]</p>
<h3>Course and treatment</h3>
<ol><li><b>Goal.</b> Disc herniation usually has a favourable course; the pain usually lasts less than 2 months. [[K7 s. 2012]] In more than 75% of those given non-surgical treatment, including those with radiculopathy, the pain resolves completely or almost completely. [[K7 s. 2012]] The goals are to reduce pain, restore the best possible function and help patients who are employed return to work. [[K7 s. 2012]]</li>
<li><b>Acute pain.</b> Activity modification, a non-steroidal anti-inflammatory drug (NSAID) and paracetamol are the initial options. [[K7 s. 2012]] A short course of opioid may be considered for severe pain. [[K7 s. 2012]] <a href="#/dersler/farmakoloji/10c">NSAIDs and paracetamol</a> · <a href="#/dersler/farmakoloji/10a">Opioid pharmacology</a></li>
<li><b>Rehabilitation.</b> When acute symptoms settle, a physiotherapist can teach back exercises. [[K7 s. 2012]] Smoking should be stopped; nicotine may further impair the blood supply of the already relatively avascular disc. [[K7 s. 2012]]</li>
<li><b>Decompression.</b> Percutaneous removal of a small amount of material from the nucleus may reduce root compression. [[K7 s. 2012]] If there is acute weakness consistent with the level of the herniation, surgical treatment should be considered. [[K7 s. 2012]]</li>
<li><b>Symptoms lasting more than three months.</b> The pain may be regarded as chronic and may require a multidisciplinary approach. [[K7 s. 2012–2013]] Physiotherapy is an important part of rehabilitation; NSAIDs and antidepressants may be useful, and percutaneous procedures may be considered. [[K7 s. 2013]] Lumbar supports are not recommended because they may weaken the paraspinal muscles. [[K7 s. 2013]]</li></ol></section>

<section class="wrap blk ders-sec" id="ag01c-stenoz"><h2>Stenosis, facet joint and cervical pain</h2>
<p class="intro">Pain that begins with prolonged standing or walking and eases on sitting bent forward suggests neurogenic claudication. [[K7 s. 2013]] In facet pain, on the other hand, hyperextension and lateral rotation of the spine aggravate the pain. [[K7 s. 2013–2014]]</p>
<p>With age, degeneration of the nucleus reduces disc height; osteophytes develop on the adjacent vertebral end plates (spondylosis). [[K7 s. 2013]] When facet hypertrophy and hypertrophy and calcification of the ligamentum flavum are added, the canal and the neural foramina progressively narrow. [[K7 s. 2013]] Root compression may mimic a disc herniation; widespread osteophytes may compress more than one root and cause bilateral pain. [[K7 s. 2013]]</p>
<p>Pain radiating from the back to the hip, thigh and leg increases with exertion and decreases with rest. [[K7 s. 2013]] Relief on sitting with the spine flexed forward is the "shopping cart" sign; this pain is also called pseudoclaudication. [[K7 s. 2013]] Clinical suspicion is confirmed by MRI, CT or myelography; electromyography and nerve conduction studies can help to assess the degree of neurological involvement. [[K7 s. 2013]]</p>
<ul><li><b>Mild to moderate stenosis, radicular symptoms.</b> Transforaminal, interlaminar or caudal epidural steroid injection may help and may help patients tolerate physiotherapy. [[K7 s. 2013]]</li>
<li><b>Moderate to severe stenosis.</b> In minimally invasive lumbar decompression (MILD), the lamina and ligamentum flavum are reshaped percutaneously to reduce the pressure on the central canal. [[K7 s. 2013]]</li>
<li><b>Severe symptoms at multiple levels.</b> Surgical decompression may be needed. [[K7 s. 2013]]</li></ul>
${ag01cSekil('stenoz','Which structures narrow the spinal canal?','On the axial section, follow the margin of the canal as the facets and ligamentum flavum thicken. [[K7 s. 2013]]')}
<h3>Facet joint and medial branch</h3>
<p>Degenerative zygapophyseal joint pain may be felt close to the midline and may spread to the gluteal region, thigh and knee; muscle spasm may accompany it. [[K7 s. 2013]] Relief after injection of local anaesthetic into the affected joint, or after a block of the medial branch of the posterior ramus supplying the joint, can confirm the diagnosis. [[K7 s. 2014]]</p>
<p>Long-term studies suggest that medial branch blocks may be more effective than intra-articular injection. [[K7 s. 2014]] Medial branch rhizotomy can provide long-lasting analgesia. [[K7 s. 2014]]</p>
<h3>Roots in the neck and procedural safety</h3>
<p>Disc disease, stenosis and facet degeneration most often cause pain in the lower back and lower extremities, but the same processes can also occur in the neck. [[K7 s. 2014]] Down to C7 the cervical roots exit above the vertebra of the same name; the additional cervical root, C8, passes below the C7 pedicle. [[K7 s. 2014]] From there on, the naming returns to the thoracic and lumbar pattern. [[K7 s. 2014]]</p>
<p>A selective nerve root block can confirm involvement of the root suspected on examination. [[K7 s. 2014]] In percutaneous cervical procedures, local anaesthetic or steroid may be inadvertently injected into a vessel. [[K7 s. 2014]] <strong>Injection of particulate steroid in the neck is associated with devastating outcomes and should be avoided.</strong> [[K7 s. 2014]]</p>
<p>In predominantly axial neck pain extending to the head or shoulders, cervical medial branch blocks may clarify the diagnosis. [[K7 s. 2014]] Radiofrequency ablation of the medial branches innervating the facet joints can provide long-lasting analgesia. [[K7 s. 2014]]</p></section>
<section class="wrap blk ders-sec" id="ag01c-diger"><h2>Congenital, neoplastic, infectious and rheumatological causes</h2>
<p class="intro">The absence of fever in chronic pain does not exclude spinal infection; the addition of weakness to signs of acute infection, on the other hand, changes the surgical priority. [[K7 s. 2015]]</p>
${ag01cSekil('enfeksiyon','Which finding changes the approach in spinal infection?','After starting antibiotics for acute infection, see how weakness affects the decision to operate. [[K7 s. 2015]]')}
<h3>Congenital anomalies</h3>
<p>An anomaly that stays silent for years alters spinal mechanics and predisposes to pain and sometimes to progressive deformity. [[K7 s. 2014]] The diagnosis is made by radiographic imaging; if there are progressive symptoms and spinal instability, fusion may be needed. [[K7 s. 2015]] <a href="#/dersler/anatomi/03b">Sacrum, vertebral anomalies and intervertebral ligaments</a></p>
<ul><li><b>Sacralisation and lumbarisation.</b> In sacralisation the L5 body is fused to the sacrum; in lumbarisation S1 functions as a sixth lumbar vertebra. [[K7 s. 2014]]</li>
<li><b>Spondylolysis.</b> The integrity of the pars interarticularis is disrupted. [[K7 s. 2014]]</li>
<li><b>Spondylolisthesis.</b> Because of a defect in the posterior elements, usually in the pars interarticularis, one vertebral body slips forward relative to the one below. [[K7 s. 2014–2015]]</li>
<li><b>Spondyloptosis.</b> As a result of subluxation, one of the vertebral bodies lies in front of the other. [[K7 s. 2015]]</li></ul>
<h3>Tumour and infection</h3>
<p>Many benign or malignant tumours can cause low back pain. [[K7 s. 2015]] When a tumour is diagnosed on imaging, neurosurgery, radiation oncology and/or medical oncology take over the treatment; the pain specialist does not. [[K7 s. 2015]]</p>
<p>Pyogenic bacteria or the tuberculosis organism can involve the spine; the infection usually starts as discitis and progresses to osteomyelitis. [[K7 s. 2015]] In spinal tuberculosis, chronic pain may occur without fever and leucocytosis. [[K7 s. 2015]] In acute discitis, osteomyelitis or epidural abscess, acute pain may be accompanied by fever, leucocytosis, a raised erythrocyte sedimentation rate and a raised C-reactive protein level. [[K7 s. 2015]]</p>
<p>In this acute picture antibiotic treatment is started immediately. [[K7 s. 2015]] If there is also acute weakness, urgent surgical intervention is required. [[K7 s. 2015]]</p>
<h3>From morning stiffness to progressive limitation of movement</h3>
<p>Ankylosing spondylitis shows a familial tendency and is associated with the HLA-B27 antigen. [[K7 s. 2015]] The typical onset is insidious low back pain and stiffness in the early morning in a young man; at the start there may be relief with movement. [[K7 s. 2015]] Over months to years the pain worsens and movement of the spine becomes progressively restricted. [[K7 s. 2015]]</p>
<p>Early diagnosis may be difficult, but sacroiliitis is often seen on the radiograph. [[K7 s. 2015]] In advanced stages the spine takes on a bamboo appearance; in some patients arthritis of the hip and shoulder or extra-articular inflammatory signs develop. [[K7 s. 2015]] The main aim of treatment is to maintain a functional posture. [[K7 s. 2015]]</p>
<ul><li><b>Analgesia.</b> NSAIDs reduce pain and morning stiffness. [[K7 s. 2015–2016]]</li>
<li><b>Disease progression.</b> Anti-TNF-α drugs (infliximab, etanercept, adalimumab, golimumab) given early reduce progression; the risk of infection and lymphoma may increase. [[K7 s. 2016]]</li>
<li><b>Other arthritides.</b> Low back pain may occur in Reiter syndrome, psoriatic arthritis and inflammatory bowel disease, but extraspinal findings are usually more prominent. [[K7 s. 2016]] In rheumatoid arthritis the spine is mostly spared apart from the cervical facet joints. [[K7 s. 2016]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01c-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01c-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01c-p2"><h2>Part II · SOE 3–4 · Pain radiating from the back to the leg</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>A patient describes pain that began after heavy lifting, worsens with coughing and radiates to the dorsum of the foot. [[K7 s. 2011]] Which movement and sensory distribution would you look for on examination? Which additional finding would change your decision on imaging or surgical assessment?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I would ask whether the pain is on the medial dorsum of the foot, especially between the first two toes, and test foot dorsiflexion strength; this combination is consistent with L5 involvement. [[K7 s. 2011]]</li>
<li>With the patient supine, I would raise the leg with the knee held fully extended and record the angle at which the pain begins; I would look at the effect of dorsiflexion and of raising the opposite leg on the pain. [[K7 s. 2011]]</li>
<li>With bilateral pain, urinary retention or faecal incontinence, I would consider cauda equina compression. [[K7 s. 2011]] Suspicion of a severe or progressive deficit or of serious disease requires imaging. [[K7 s. 2012]]</li>
<li>If acute motor loss is consistent with the level of the herniation, I would consider surgery; the other initial options are activity modification, NSAIDs and paracetamol. [[K7 s. 2012]] After the acute phase, the goal is to regain movement and function. [[K7 s. 2012]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw the L5 root leaving the sac at the level of the L4–L5 disc and its exit further down; explain how central compression at the same disc relates to the L5 root and lateral compression to the L4 root. [[K7 s. 2005]] [[K7 s. 2012]]</div>
<div class="note plain"><b>Extra questions.</b> Which gluteal muscle has a trigger point that can mimic S1 involvement? [[K7 s. 2003]] How does pain that begins with walking and goes away on sitting bent forward change the assessment? [[K7 s. 2013]] Which safety rule applies to particulate steroid in the neck? [[K7 s. 2014]]</div></section>
<section class="wrap blk ders-sec" id="ag01c-ozet"><h2>Summary</h2>
<ul class="ozet"><li>In nerve compression the sensory territory and muscle strength guide the diagnosis, whereas in myofascial pain it is the trigger point that reproduces the familiar pain on palpation. [[K7 s. 2001–2003]]</li>
<li>In fibromyalgia, the matching of WPI with SS, a similar level of symptoms for at least three months, and the absence of another explanation are assessed together. [[K7 s. 2003]]</li>
<li>In radicular pain, match the sensory, strength and reflex pattern of the root with the imaging; structural abnormalities may also be seen in people without symptoms. [[K7 s. 2011–2012]]</li>
<li>Relief with flexion in stenosis, and aggravation by extension and rotation in facet pain, give clues to the source. [[K7 s. 2013–2014]]</li>
<li>In acute spinal infection antibiotics are not delayed; acute weakness is an indication for urgent surgery. [[K7 s. 2015]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01c"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/agri/01b">← Physiology of nociception, pathophysiology of chronic pain and pain assessment</a><a href="#/dersler/agri/01d">Next: Neuropathic pain, herpes zoster, headache, abdominal and cancer pain →</a></nav></section>`
};
