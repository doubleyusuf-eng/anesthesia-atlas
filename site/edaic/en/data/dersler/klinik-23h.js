VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23h-1'] = {
  no: 1, kok: 'TAP block target and sensory distribution', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1955–1956]]',
  onermeler: [
    { t: 'The target plane lies between the external oblique and the internal oblique.', d: false, n: 'The needle tip is placed between the opposing fascial layers of the internal oblique and transversus abdominis. [[K7 s. 1956]]' },
    { t: 'The subcostal nerve is one of the targets of the TAP block.', d: true, n: 'The subcostal nerve (T12) runs within the TAP for part of its course. [[K7 s. 1956]]' },
    { t: 'A unilateral TAP block anaesthetises both halves of the abdomen below the umbilicus.', d: false, n: 'The sensory area described lies below the umbilicus, on the same side as the block. [[K7 s. 1956]]' },
    { t: 'In inguinal hernia repair, additional anaesthesia may be needed when the peritoneum is retracted.', d: true, n: 'Intravenous or local supplementation may be needed during traction. [[K7 s. 1955]]' },
    { t: 'Puncture of the peritoneum is always accompanied by bowel perforation.', d: false, n: 'The peritoneum can be punctured without bowel perforation. [[K7 s. 1955–1956]]' },
  ],
};
VERI.sorular['kl23h-2'] = {
  no: 2, kok: 'Imaging and analgesia in the rectus sheath block', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1958–1960]]',
  onermeler: [
    { t: 'The linea alba appears hyperechoic between the two rectus muscles.', d: true, n: 'On a transverse scan of the midline, the bright structure between the two muscles is the linea alba. [[K7 s. 1959]]' },
    { t: 'The single-injection technique provides visceral analgesia.', d: false, n: 'The block covers superficial midline procedures and does not provide analgesia to visceral structures. [[K7 s. 1958]]' },
    { t: 'The anterior cutaneous branches that pierce the rectus are targeted.', d: true, n: 'These branches arise from the 7th–12th intercostal nerves. [[K7 s. 1958]]' },
    { t: 'The needle enters from the lateral side of the probe at a shallow angle.', d: true, n: 'The shallow entry is intended to reduce the risk of the needle advancing too deep if the patient moves suddenly. [[K7 s. 1959]]' },
    { t: 'The local anaesthetic is deposited on the superficial surface of the rectus.', d: false, n: 'The needle passes through the rectus and the injection is made on the deep surface of the muscle. [[K7 s. 1959–1960]]' },
  ],
};
VERI.sorular['kl23h-3'] = {
  no: 3, kok: 'Distinguish the quadratus lumborum approaches', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1960–1962]]',
  onermeler: [
    { t: 'The target of the posterior QL block is between the QL and the psoas.', d: false, n: 'The posterior target is between the QL and the erector spinae. [[K7 s. 1962]]' },
    { t: 'For QL1 the patient can be positioned supine.', d: true, n: 'The lateral approach can be performed in the supine or lateral position. [[K7 s. 1962]]' },
    { t: 'In the transmuscular approach the needle passes through the erector spinae before the QL.', d: true, n: 'After posteromedial entry, the needle passes through the erector spinae and then the belly of the QL muscle. [[K7 s. 1962]]' },
    { t: 'The injection volume described for all three QL approaches is 20–30 mL.', d: true, n: 'The book gives the same volume range for each of the lateral, posterior and anterior targets. [[K7 s. 1962]]' },
    { t: 'When the book was written, clinical data comparing the three techniques were limited.', d: true, n: 'Most publications were case series and cadaver studies. [[K7 s. 1960]]' },
  ],
};

// Aynı açıklamalar etkileşimli şekilde ve yükleme öncesi okumada kullanılır.
const KL23H_ADIM = {
  tap: [
    ['Positioning', 'The patient is preferably in the lateral decubitus position. [[K7 s. 1956]] If movement is restricted, the TAP block can also be performed supine. [[K7 s. 1956]]'],
    ['Scanning', 'Hold the linear probe parallel to the inguinal ligament and scan just above the anterior superior iliac spine. [[K7 s. 1956]] A curvilinear probe may be used in a very obese patient. [[K7 s. 1956]]'],
    ['Needle tip', 'Enter just lateral (posterior) to the probe, in plane with the image. [[K7 s. 1956]] Following the tactile feedback as the fasciae are crossed, advance the tip to the bright line where the deep border of the internal oblique meets the superficial border of the transversus abdominis. [[K7 s. 1956]]'],
    ['Spread', 'As with other fascial plane blocks, a large volume is used in the TAP block. [[K7 s. 1956]] While about 30 mL of local anaesthetic is given, the two fascial layers are seen to separate in an elliptical shape. [[K7 s. 1956]]'],
  ],
  rektus: [
    ['Midline', 'With the patient supine, place the linear probe transversely over the midline of the abdomen. [[K7 s. 1959]] The hyperechoic linea alba between the two rectus muscles is the starting point of the scan. [[K7 s. 1959]]'],
    ['Lateral scan', 'As the probe is slid laterally, the rectus appears spindle-shaped and hypoechoic in cross-section. [[K7 s. 1959]] The bright fasciae seen on the superficial and deep surfaces of the muscle form the rectus sheath. [[K7 s. 1959]]'],
    ['Entry', 'The needle enters lateral to the probe, at a shallow angle to it. [[K7 s. 1959]] This angle reduces the risk of the tip going too deep if the patient suddenly moves. [[K7 s. 1959]]'],
    ['Hydrodissection', 'The needle passes through the rectus muscle and reaches its deep surface. [[K7 s. 1959]] Here, an injection of 20 mL of local anaesthetic separates the rectus sheath from the underlying transversalis fascia. [[K7 s. 1959–1960]]'],
  ],
  ql: [
    ['Lateral · QL1', 'With the patient supine or lateral, a linear or large curvilinear probe is placed transversely on the mid-axillary line. [[K7 s. 1962]] The needle enters anterolateral to the probe and pierces the posterior aponeurosis of the transversus abdominis. [[K7 s. 1962]] 20–30 mL of local anaesthetic is given deep to this aponeurosis, on the lateral surface of the QL. [[K7 s. 1961–1962]]'],
    ['Posterior · QL2', 'With the patient in the lateral decubitus position, a linear or curvilinear probe is held transversely on the mid-axillary line. [[K7 s. 1962]] The probe is slid posteriorly to find the border between the QL and the overlying erector spinae muscle group. [[K7 s. 1962]] The needle is advanced in plane from the lateral side of the probe to this border, and the fascial plane is opened with 20–30 mL of local anaesthetic. [[K7 s. 1962]]'],
    ['Anterior · transmuscular', 'The patient lies on their side or in the prone position. [[K7 s. 1962]] The large curvilinear probe is slid posteriorly from the mid-axillary line to identify the QL, erector spinae and psoas. [[K7 s. 1962]] The needle enters posteromedial to the probe, passing first through the erector spinae and then the QL muscle belly. [[K7 s. 1962]] The 20–30 mL of local anaesthetic given is expected to spread between the anterior surface of the QL and the psoas. [[K7 s. 1962]]'],
  ],
};

const KL23H_RESIM = {
  tap_resim: {
    ad: 'Lateral abdominal wall', dosya: 'tap', boy: 683,
    giris: 'Identify the three muscles from superficial to deep and the spread of local anaesthetic between the two deep muscles. [[K7 s. 1956]]',
    noktalar: [
      {x: 657, y: 222, ad: 'External oblique', metin: 'When starting the scan from the surface, the first muscle landmark is the external oblique layer. [[K7 s. 1956]]'},
      {x: 645, y: 410, ad: 'Internal oblique', metin: 'If you follow the middle muscle, the internal oblique, to its deep border, you reach the superficial boundary of the target plane. [[K7 s. 1956]]'},
      {x: 613, y: 570, ad: 'Transversus abdominis', metin: 'The superficial fascia of the deepest muscle forms the deep boundary of the plane to be opened with local anaesthetic. [[K7 s. 1956]]'},
      {x: 472, y: 520, ad: 'Spread within the TAP', metin: 'The needle tip lies between the fascial layers of the two muscles, and the fluid separates these layers from each other. [[K7 s. 1956]]'},
    ],
  },
  rektus_resim: {
    ad: 'Cross-section from the midline', dosya: 'rektus', boy: 342,
    giris: 'After finding the midline, select the sheath surrounding the rectus muscle and the injection level shown on one side. [[K7 s. 1958–1960]]',
    noktalar: [
      {x: 507, y: 215, ad: 'Linea alba', metin: 'The linea alba, which separates the two rectus muscles in the midline, is seen on ultrasound as a bright landmark. [[K7 s. 1959]]'},
      {x: 304, y: 219, ad: 'Rectus abdominis', metin: 'The middle part of the muscle is broad and its ends are thin, and the muscle tissue is hypoechoic relative to the surrounding fascia. [[K7 s. 1959]]'},
      {x: 294, y: 164, ad: 'Superficial sheath', metin: 'The fascia on the superficial surface of the rectus and the fascia on its deep surface together form the rectus sheath. [[K7 s. 1959]]'},
      {x: 875, y: 145, ad: 'Needle entering from the lateral side', metin: 'Trace the laterally extending needle shaft to its tip. [[K7 s. 1959]] The shallow entry angle reduces the risk of the needle advancing too far if the patient suddenly moves. [[K7 s. 1959]]'},
      {x: 708, y: 265, ad: 'Spread on the deep surface', metin: 'Fluid given after the needle has passed through the muscle spreads between the rectus sheath and the underlying transversalis fascia. [[K7 s. 1959–1960]]'},
    ],
  },
  ql_resim: {
    ad: 'Lumbar cross-section · anterior at the top', dosya: 'ql', boy: 572,
    giris: 'Identify the QL muscle and the neighbouring psoas and erector spinae, and compare the target surfaces of the three approaches. [[K7 s. 1960–1962]]',
    noktalar: [
      {x: 400, y: 155, ad: 'Psoas', metin: 'The psoas lies next to the anterior surface of the QL; in the transmuscular approach the local anaesthetic is deposited between these two muscles. [[K7 s. 1962]]'},
      {x: 610, y: 225, ad: 'Quadratus lumborum', metin: 'The lateral, posterior and anterior surfaces of the QL muscle define three separate injection targets. [[K7 s. 1960]]'},
      {x: 545, y: 345, ad: 'Erector spinae', metin: 'In the posterior block the fascial plane between the erector spinae and QL is opened. To reach the anterior target, the needle passes through the erector spinae. [[K7 s. 1962]]'},
      {x: 420, y: 240, ad: 'Transverse process', metin: 'In the section, the psoas, QL and erector spinae are arranged around the transverse process; in the transmuscular approach the needle passes through the erector spinae and QL to reach the border of the psoas. [[K7 s. 1962]]'},
      {x: 732, y: 238, ad: 'Lateral target (QL1)', metin: 'In the type 1 approach the needle pierces the posterior aponeurosis of the transversus abdominis; 20–30 mL of local anaesthetic is deposited on the lateral surface of the QL. [[K7 s. 1962]]'},
      {x: 585, y: 272, ad: 'Posterior target (QL2)', metin: 'The drug given by the type 2 approach opens the posterior fascial plane between the QL and the erector spinae. [[K7 s. 1962]]'},
      {x: 480, y: 198, ad: 'Anterior target', metin: 'In the transmuscular approach the needle passes through the QL muscle belly and reaches the anterior plane between the psoas and the QL. [[K7 s. 1962]]'},
    ],
  },
  tap_poz_res: {
    ad: 'Probe and needle placement on the lateral abdominal wall', dosya: 'tap-poz', boy: 687,
    giris: 'Examine the position of the probe and the in-plane needle between the costal margin and the iliac crest. [[K7 s. 1956–1957]]',
    noktalar: [
      {x: 315, y: 240, ad: 'Costal margin', metin: 'The costal margin is a guiding landmark that roughly indicates the upper limit of the probe; the book does not name this landmark. The lateral decubitus position is preferred. If movement is restricted, the patient lies supine. [[K7 s. 1956]]'},
      {x: 585, y: 275, ad: 'Iliac crest', metin: 'The probe is held parallel to the inguinal ligament; the three muscle layers are recognised just above the ASIS. [[K7 s. 1956]]'},
      {x: 556, y: 175, ad: 'Linear ultrasound probe', metin: 'In a very obese patient a curvilinear probe is used instead of a linear one; the muscles are hypoechoic and the fascial borders are hyperechoic. [[K7 s. 1956]]'},
      {x: 632, y: 185, ad: 'In-plane needle', metin: 'The needle enters in plane from the lateral (posterior) side of the probe and is advanced to the fascia between the internal oblique and the transversus abdominis. [[K7 s. 1956]]'},
    ],
  },
};

const KL23H_NAV = [['tap','TAP'], ['rektus','Rectus sheath'], ['ql','Quadratus lumborum'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']];
function kl23hListe(adimlar) {
  return `<ol class="kl23h-liste">${adimlar.map(([ad, metin]) => `<li><strong>${ad}.</strong> ${metin}</li>`).join('')}</ol>`;
}
function kl23hSekil(id, baslik, adimlar = []) {
  const resim = KL23H_RESIM[id];
  const satirlar = resim ? resim.noktalar.map(n => [n.ad, n.metin]) : adimlar;
  return `<div class="viz kl23h-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl23h_${id}">${resim ? resim.giris : ''}${satirlar.map(([ad, metin]) => `<p><strong>${ad}.</strong> ${metin}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
}

SAYFALAR['dersler/klinik/23h'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 23 · Lesson 23h',
  baslik: 'Abdominal wall blocks (TAP, rectus sheath and quadratus lumborum)',
  lede: 'Different blocks are described for the lower abdomen, the midline and the lumbar region; the fascial planes bounding the muscles determine the target of the injection. [[K7 s. 1955–1956]] [[K7 s. 1958–1960]] [[K7 s. 1962]]',
  html: `
<nav class="wrap ders-nav">${KL23H_NAV.map(([id,ad]) => `<button data-scroll="kl23h-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23h-tap">
<h2>TAP block · lower abdominal wall</h2>
<p class="intro">The subcostal (T12), ilioinguinal (L1) and iliohypogastric (L1) nerves run together, for part of their course, between the internal oblique and the transversus abdominis. [[K7 s. 1956]]</p>
${kl23hSekil('tap_resim','Identify the layers')}
<p>On ultrasound, the external oblique, internal oblique and transversus abdominis are identified from superficial to deep. [[K7 s. 1956]] Muscle tissue appears striated and hypoechoic, while the fascia at the border of each muscle appears hyperechoic. [[K7 s. 1956]] Local anaesthetic deposited between the fasciae of the two deep muscles fills the plane through which the nerves pass. [[K7 s. 1956]]</p>
${kl23hListe(KL23H_ADIM.tap)}
${kl23hSekil('tap_adim','In-plane needle and elliptical spread')}
${kl23hSekil('tap_poz_res','Patient positioning and probe and needle placement for a lateral abdominal wall block')}
<ul class="kl23h-liste">
<li><strong>Area of effect.</strong> The block provides anaesthesia of the abdominal wall below the umbilicus and on the same side as the procedure. [[K7 s. 1956]]</li>
<li><strong>Use.</strong> The main uses are surgical anaesthesia for minor superficial procedures of the lower abdominal wall and analgesia after procedures below the umbilicus. [[K7 s. 1955]]</li>
<li><strong>Inguinal hernia.</strong> Additional intravenous or local anaesthesia may be needed when the peritoneum is retracted during repair. [[K7 s. 1955]]</li>
<li><strong>Safety.</strong> The peritoneum may be punctured, and this may be accompanied by bowel perforation. [[K7 s. 1955–1956]] Ultrasound guidance is strongly recommended to reduce this risk. [[K7 s. 1956]]</li></ul>
<p><a href="#/dersler/anatomi/07c">Review the layers of the abdominal wall in the anatomy lesson →</a></p>
</section>
<section class="wrap blk ders-sec" id="kl23h-rektus">
<h2>Rectus sheath block · midline</h2>
<p class="intro">This ultrasound-guided abdominal wall field block targets the anterior cutaneous branches of the 7th–12th intercostal nerves where they pierce the rectus abdominis. [[K7 s. 1958]]</p>
${kl23hSekil('rektus_resim','From the linea alba to the deep surface of the rectus')}
<p>When local anaesthetic is deposited deep to both rectus muscles, an elliptical area of block forms in the midline. [[K7 s. 1958]] The upper limit of the area is the xiphoid process and the lower limit is the pubic symphysis. [[K7 s. 1958]]</p>
${kl23hListe(KL23H_ADIM.rektus)}
${kl23hSekil('rektus_adim','Shallow entry angle and hydrodissection')}
<ul class="kl23h-liste"><li><strong>Single-injection technique.</strong> It provides surgical anaesthesia for superficial midline procedures such as umbilical hernia repair. [[K7 s. 1958]] Visceral structures lie outside the area of analgesia. [[K7 s. 1958]]</li>
<li><strong>Bilateral continuous block.</strong> For incisional analgesia after midline laparotomy, it is a less invasive option than a thoracic epidural infusion. [[K7 s. 1958]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl23h-ql">
<h2>Quadratus lumborum · three surfaces, three approaches</h2>
<p class="intro">To provide anaesthesia in the lower thoracic and lumbar regions, local anaesthetic is directed to different surfaces of the quadratus lumborum (QL) muscle. [[K7 s. 1960]]</p>
${kl23hSekil('ql_resim','Three neighbouring muscles in cross-section')}
<p>The target of type 1 is the lateral surface, the target of type 2 is the posterior surface, and the target of the transmuscular approach is the anterior surface of the QL, which faces the psoas. [[K7 s. 1960]]</p>
${kl23hSekil('ql_sec','Choose the approach and follow the needle path',KL23H_ADIM.ql)}
<h3>What do the clinical data show?</h3>
<p>When the book was written, these blocks had been described only recently, and there were few clinical data directly comparing the three approaches. [[K7 s. 1960]] The great majority of publications were case series or cadaver studies. [[K7 s. 1960]]</p>
<p>Clinical studies had shown benefit after caesarean section and laparoscopic gynaecological surgery. [[K7 s. 1960]] Based on cadaver findings, different mechanisms of action had been proposed for each approach. [[K7 s. 1960]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23h-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately.</p>
<div data-viz="mtf" data-q="kl23h-1"></div><div data-viz="mtf" data-q="kl23h-2"></div><div data-viz="mtf" data-q="kl23h-3"></div></section>
<section class="wrap blk ders-sec" id="kl23h-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Umbilical hernia repair</h3><p>Consider umbilical hernia repair as superficial midline surgery. [[K7 s. 1958]] Which block would you choose? How would you describe the area of anaesthesia to the surgeon?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I would choose the rectus sheath block, targeting the anterior cutaneous branches deep to both rectus muscles. [[K7 s. 1958]]</li>
<li>With the patient supine, I hold the linear probe transversely, find the linea alba and scan laterally. [[K7 s. 1959]]</li>
<li>I advance the needle at a shallow angle from the lateral side of the probe to prevent it from going too deep if the patient moves suddenly. [[K7 s. 1959]]</li>
<li>With 20 mL on the deep surface of the rectus, I watch the sheath separate from the transversalis fascia. [[K7 s. 1959–1960]]</li>
<li>I expect anaesthesia for superficial midline surgery, but I do not expect visceral analgesia. [[K7 s. 1958]]</li></ol>
<p class="note"><strong>Draw/Explain.</strong> Draw the linea alba and the two rectus muscles in cross-section. [[K7 s. 1959]] Show the target deep to both muscles and the midline distribution extending from the xiphoid to the symphysis. [[K7 s. 1958]]</p>
<h3>Possible follow-up questions</h3><ul><li>When may additional anaesthesia be needed with a TAP block in inguinal hernia repair?</li><li>How can the block be continued after midline laparotomy?</li><li>In which QL approach does the needle pass through two muscle bellies?</li></ul></section>
<section class="wrap blk ders-sec" id="kl23h-ozet"><h2>Summary</h2><ul class="ozet">
<li>The TAP block covers the abdominal wall of the same side below the umbilicus. [[K7 s. 1956]]</li>
<li>With about 30 mL in the TAP block, an elliptical separation is seen between the internal oblique and the transversus abdominis. [[K7 s. 1956]]</li>
<li>The bilateral rectus sheath block covers the superficial midline and does not provide visceral analgesia. [[K7 s. 1958]]</li>
<li>20 mL of local anaesthetic on the deep surface of the rectus separates the sheath from the transversalis fascia. [[K7 s. 1959–1960]]</li>
<li>In a QL block, the 20–30 mL injection targets the lateral surface of QL, the plane adjacent to erector spinae or the plane adjacent to psoas. [[K7 s. 1961–1962]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23h"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/23g">← Cervical plexus and chest wall blocks (intercostal, paravertebral, ESP, PECS, SAP)</a><a href="#/dersler/klinik/24a">Next: Evolution of ERAS and preoperative optimisation →</a></nav></section>`,
};
