(() => {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  VIZ.an03b_kemik = el => SEKIL.cizim(el, {
    baslik: 'Bony landmarks of the sacrum',
    giris: 'Choose a view and a bony landmark.',
    gorunumler: [
      { ad: 'Anterior', resim: '../img/anatomi/03b-on.webp', en: 1024, boy: 1024, noktalar: [
        nokta(503, 194, 'Promontory', 'The forward-projecting edge of the oval body at the base. [[K5 s. 123]]'),
        nokta(178, 121, 'Ala', 'The upper surface of the lateral mass, where the lumbosacral cord leaves a groove. [[K5 s. 123]]'),
        nokta(490, 522, 'Transverse line', 'These four lines mark the junctions of adjacent sacral bodies. [[K5 s. 120]]'),
        nokta(677, 349, 'Anterior sacral foramen', 'The anterior primary rami of the upper four sacral nerves emerge through these paired foramina. [[K5 s. 120]]'),
        nokta(827, 501, 'Nerve groove', 'After emerging from the foramen, the anterior ramus leaves a groove on the lateral mass. [[K5 s. 120]]'),
        nokta(871, 412, 'Lateral mass', 'This mass, outside the row of anterior foramina, narrows downwards. [[K5 s. 120]]'),
      ] },
      { ad: 'Posterior', resim: '../img/anatomi/03b-arka.webp', en: 1024, boy: 1024, noktalar: [
        nokta(697, 55, 'Superior articular facet', 'The articular surface that meets the inferior facet of L5 faces backwards and medially. [[K5 s. 123]]'),
        nokta(510, 405, 'Median crest', 'The fused spinous processes can be made out here as small tubercles. [[K5 s. 120]]'),
        nokta(451, 505, 'Fused laminae', 'The laminae on either side of the median crest form part of the bony roof of the sacral canal. [[K5 s. 120]]'),
        nokta(614, 445, 'Articular crest', 'The crest bearing the tubercles of the fused articular facets ends below at the cornu. [[K5 s. 120]]'),
        nokta(693, 476, 'S2 posterior foramen', 'The second posterior foramen lies about 1 cm below and medial to the posterior superior iliac spine. [[K5 s. 122]]'),
        nokta(809, 470, 'Lateral crest', 'The tips of the transverse processes form the tubercles lateral to the posterior foramina. [[K5 s. 122]]'),
        nokta(506, 902, 'Sacral hiatus', 'Because of the incomplete laminae, a triangular opening remains on the lower posterior surface of the canal. [[K5 s. 123]]'),
        nokta(578, 947, 'Sacral cornu', 'The depression between the two cornua guides palpation of the hiatus. [[K5 s. 123–124]]'),
      ] },
    ],
  });

  const ortali = { a: 'middle', c: 'k' };
  VIZ.an03b_kaudal = el => SEKIL.adim(el, {
    baslik: 'Surface landmarks of the caudal route and needle direction, schematic', vb: [360, 220], oto: false,
    adimlar: [
      { ad: 'Surface', metin: 'In the lateral or prone position, the two posterior superior iliac spines and the hiatus fall at the corners of a roughly equilateral triangle. [[K5 s. 123]]',
        ciz: S => S.cizgi([[105,60],[255,60],[180,190],[105,60]], { kesik: true })
          + S.daire(105,60,6,{dolgu:'basic'}) + S.daire(255,60,6,{dolgu:'basic'})
          + S.daire(180,190,6,{dolgu:'accent'}) + S.t(180,32,'Posterior superior iliac spines',ortali)
          + S.t(180,217,'Hiatus',ortali) },
      { ad: 'Crossing the ligament', metin: 'In the technique described in the book, a 21 G hypodermic needle is often used and the posterior sacrococcygeal ligament is approached at about 45° to the skin. [[K5 s. 124]]',
        ciz: S => igne(S,false) },
      { ad: 'Aiming into the canal', metin: 'Once the needle crosses the ligament, lowering the hub brings the needle more nearly parallel to the skin. It can then be advanced cranially within the sacral canal. [[K5 s. 124]]',
        ciz: S => igne(S,true) },
      { ad: 'Dural sac', metin: 'The dural sac ends at S2, while the extradural space containing the filum terminale remains accessible below through the hiatus. [[K5 s. 123–124]]',
        ciz: S => S.kutu(35,14,78,185,{dolgu:'basic-soft'})
          + S.kutu(56,15,36,78,{dolgu:'clin-soft',renk:'clin'})
          + S.cizgi([[75,94],[75,172]],{renk:'basic'})
          + S.cizgi([[92,92],[133,92]],{renk:'clin'})
          + S.t(139,97,'S2 · End of dural sac',{c:'k'})
          + S.cizgi([[76,137],[133,137]],{renk:'basic'})
          + S.t(139,142,'Filum terminale',{c:'k'})
          + S.ok([[141,188],[108,181],[85,167]],{renk:'accent'})
          + S.t(148,193,'Entry through the hiatus',{c:'k'}) },
    ],
  });
  function igne(S, kanalda) {
    return S.t(12,23,'Caudal', {c:'k'}) + S.t(348,23,'Cranial',{a:'end',c:'k'})
      + S.cizgi([[15,105],[345,105]],{renk:'ink'})
      + S.cizgi([[105,135],[215,135]],{renk:'clin',w:6})
      + S.cizgi([[215,135],[345,135]],{renk:'muted',w:9})
      + S.cizgi([[70,187],[345,187]],{renk:'muted',w:9})
      + S.t(271,173,'Sacral canal',ortali) + S.t(49,99,'Skin',ortali)
      + S.t(95,158,'Posterior ligament',ortali)
      + S.ok(kanalda ? [[48,97],[235,153]] : [[86,58],[169,141]],{renk:'accent',w:4})
      + (kanalda ? '' : S.t(176,92,'≈45°',ortali));
  }

  VIZ.an03b_defekt = el => SEKIL.cizim(el, {
    baslik: 'Posterior arch opening and contents of the sac',
    giris: 'You are looking at the vertebrae from above. In each example the posterior side is up. [[K5 s. 125–126]]',
    gorunumler: [{ ad: 'From above', resim: '../img/anatomi/03b-defekt.webp', en: 1024, boy: 1024, noktalar: [
      nokta(258, 235, 'Occulta · neural tissue within the canal', 'Only the bony arch has failed to close. There is no sac, and the meninges and neural tissue are normal. [[K5 s. 125]]'),
      nokta(770, 83, 'Meningocele · meningeal sac', 'The meninges protrude as a sac through the posterior opening. The sac contains no neural tissue. [[K5 s. 125]]'),
      nokta(270, 646, 'Myelomeningocele · roots in the sac', 'The spinal cord or roots extend into the sac and may be adherent to its wall. [[K5 s. 125]]'),
      nokta(795, 626, 'Bony edge of the cleft arch', 'In this specimen only the bony edges are seen. In myelocele (rachischisis) the neural tube does not close, and the opening is filled by a red, granular neural plate. [[K5 s. 125]] CSF leaks from the centre of the plate. [[K5 s. 125]] The book describes this form as incompatible with life. [[K5 s. 125]]'),
    ] }],
  });

  VIZ.an03b_gecis = el => SEKIL.cizim(el, {
    baslik: 'L5 and S1 transitional variants',
    giris: 'Compare the boundaries between L5, S1 and the rest of the sacrum in the two examples. [[K5 s. 125]]',
    gorunumler: [{ ad: 'Anterior', resim: '../img/anatomi/03b-gecis.webp', en: 1024, boy: 1024, noktalar: [
      nokta(260, 340, 'Sacralisation · L5–S1 boundary', 'L5 may fuse partly or completely with the sacrum. On the left, complete fusion is seen between L5 and the S1 segment immediately below it. [[K5 s. 125]]'),
      nokta(764, 393, 'Lumbarisation · separate S1', 'S1 may be partly or completely separated from the rest of the sacrum. On the right, L5 is at the top, below it a completely separated S1, and below that the rest of the sacrum. [[K5 s. 125]]'),
    ] }],
  });

  VIZ.an03b_baglar = el => SEKIL.cizim(el, {
    baslik: 'Five ligaments between the lumbar vertebrae',
    giris: 'In the longitudinal section the bodies are on the left and the tips of the spinous processes on the right. [[K5 s. 128]]',
    gorunumler: [{ ad: 'Longitudinal section', resim: '../img/anatomi/03b-baglar.webp', en: 1024, boy: 683, noktalar: [
      nokta(980, 292, 'Supraspinous ligament', 'This strong fibrous ligament joins the tips of adjacent spinous processes from C7 to the sacrum. [[K5 s. 128]]'),
      nokta(811, 298, 'Interspinous ligament', 'It extends between the shafts of adjacent spinous processes. [[K5 s. 128]] These ligaments are thin and delicate, especially in the neck. [[K5 s. 128]]'),
      nokta(613, 300, 'Ligamentum flavum', 'The vertical elastic fibres of the ligamentum flavum join adjacent laminae. [[K5 s. 128]]'),
      nokta(30, 332, 'Anterior longitudinal ligament', 'It widens as it descends from C2 to the upper sacrum. [[K5 s. 128]] It adheres to the anterior surfaces of the discs and the anterior borders of adjacent vertebral bodies. [[K5 s. 128]]'),
      nokta(423, 332, 'Posterior longitudinal ligament', 'It runs behind the bodies. [[K5 s. 128]] In contrast to the anterior attachments of the anterior longitudinal ligament, it attaches to the posterior surface of the disc and the posterior borders of adjacent bodies. [[K5 s. 128]]'),
    ] }],
  });

  VIZ.an03b_dens = el => SEKIL.cizim(el, {
    baslik: 'Ligaments surrounding the dens',
    giris: 'The posterior view shows the cruciate ligament on the left. On the right, removal of this ligament reveals the deeper ligaments. [[K5 s. 129–130]]',
    gorunumler: [{ ad: 'Posterior', resim: '../img/anatomi/03b-dens.webp', en: 1024, boy: 512, noktalar: [
      nokta(175, 313, 'Transverse ligament', 'It extends between the medial surfaces of the two lateral masses of the atlas and presses the dens against the facet on the posterior surface of the anterior arch. [[K5 s. 130]]'),
      nokta(254, 225, 'Cruciate ligament · upper band', 'Weaker longitudinal bands pass from the transverse ligament to the occiput and to the body of the axis. [[K5 s. 130]] The horizontal band and the two vertical bands together form the cruciate ligament. [[K5 s. 130]]'),
      nokta(815, 235, 'Alar ligament', 'Two short, strong ligaments running from either side of the tip of the dens to the medial surfaces of the occipital condyles limit excessive rotation of the head. [[K5 s. 130]]'),
      nokta(866, 374, 'Accessory alar ligament', 'On each side it connects the body of the axis to the lateral mass of the atlas. [[K5 s. 130]]'),
      nokta(768, 194, 'Apical ligament', 'The thin band connecting the tip of the dens to the anterior margin of the foramen magnum is a remnant of the cranial extension of the embryonic notochord. [[K5 s. 130]]'),
    ] }],
  });
})();
