(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an07c_yuzey = (el) => SEKIL.cizim(el, {
    baslik: 'Bony landmarks, anterior view',
    giris: 'First find the xiphoid in the midline, then trace the costal margin laterally and the iliac crest to its highest point. [[K5 s. 314–315]]',
    gorunumler: [{ ad: 'Anterior', resim: '../img/anatomi/07c-yuzey.webp', en: 1024, boy: 1121,
      noktalar: [
        { x: 510, y: 439, ad: 'Xiphoid process', metin: 'This end of the sternum lies at the level of the T9 vertebral body posteriorly, and the overlying skin lies in the T7 dermatome. [[K5 s. 314]] [[K5 s. 319]]' },
        { x: 385, y: 470, ad: 'Costal margin', metin: 'Following the margin from the xiphoid downwards and outwards, you reach the lower border of the 10th rib. [[K5 s. 315]]' },
        { x: 725, y: 739, ad: 'Iliac crest', metin: 'Find the same point on the other side and join the tops of the two crests; the line obtained usually lies at the L4 level. [[K5 s. 315]]' },
        { x: 511, y: 1066, ad: 'Pubic symphysis', metin: 'The midpoint between the pubis and the suprasternal notch gives the transpyloric plane. [[K5 s. 315]]' },
      ] }],
  });

  VIZ.an07c_rektus = (el) => SEKIL.cizim(el, {
    baslik: 'Rectus, linea alba and pyramidalis',
    giris: 'On the anterior surface of rectus, running from the pubis to the costal cartilages, find the pale fibrous lines that cut across the longitudinal muscle fibres. [[K5 s. 315]]',
    gorunumler: [{ ad: 'Anterior surface', resim: '../img/anatomi/07c-rektus.webp', en: 1024, boy: 1121,
      noktalar: [
        { x: 398, y: 158, ad: 'Rectus abdominis', metin: 'The muscle\'s upper attachment to the 5th, 6th and 7th costal cartilages, 7.5 cm wide, is broader than its 2.5 cm origin at the pubis. [[K5 s. 315]]' },
        { x: 395, y: 584, ad: 'Fibrous intersection at the level of the umbilicus', metin: 'This fibrous intersection attaches to the anterior sheath and is one of the remnants of segmental development on the anterior surface of rectus. [[K5 s. 315]]' },
        { x: 513, y: 300, ad: 'Linea alba', metin: 'This midline, where the aponeuroses meet, is wider above the umbilicus and narrower in the lower abdomen. [[K5 s. 317]]' },
        { x: 513, y: 990, ad: 'Pyramidalis', metin: 'Look for its lower end at the pubis and its pointed tip at the linea alba; this small muscle is absent in some people. [[K5 s. 315]]' },
      ] }],
  });

  VIZ.an07c_kilif = (el) => SEKIL.cizim(el, {
    baslik: 'The bed of rectus and cross-sections at two levels',
    giris: 'Find the arcuate line in the anterior view, then compare the two cross-sections to see at which level the posterior aponeurosis disappears. [[K5 s. 316–318]]',
    gorunumler: [
      { ad: 'Anterior', resim: '../img/anatomi/07c-kilif.webp', en: 1024, boy: 1536, noktalar: [
        { x: 730, y: 110, ad: 'Costal cartilage', metin: 'Above the costal margin, cartilage forms the posterior bed of rectus. [[K5 s. 315–316]]' },
        { x: 622, y: 198, ad: 'Muscle fibres of transversus', metin: 'In the upper epigastrium, the horizontal fibres behind rectus form a soft posterior wall. [[K5 s. 315–316]]' },
        { x: 627, y: 663, ad: 'Posterior sheath', metin: 'Most of the posterior wall is a fibrous aponeurosis. [[K5 s. 316]]' },
        { x: 617, y: 1143, ad: 'Arcuate line', metin: 'The posterior aponeurotic covering ends at this boundary between the umbilicus and the pubis. [[K5 s. 316]]' },
        { x: 608, y: 1287, ad: 'Extraperitoneal fat', metin: 'Below the line, fat lies deep to the transversalis fascia, and the peritoneum lies deep to the fat. [[K5 s. 316]]' },
      ] },
      { ad: 'Above the line', resim: '../img/anatomi/07c-arkuat.webp', en: 1024, boy: 512, kirp: [0, 0, 1024, 258], noktalar: [
        { x: 789, y: 104, ad: 'Rectus', metin: 'The two layers of the internal oblique aponeurosis pass in front of and behind the muscle. [[K5 s. 315]]' },
        { x: 867, y: 61, ad: 'Anterior layer', metin: 'The external oblique aponeurosis, together with the anterior layer of internal oblique, forms the anterior sheath. [[K5 s. 315]]' },
        { x: 755, y: 157, ad: 'Posterior layer', metin: 'The transversus aponeurosis joins the posterior layer of internal oblique. [[K5 s. 315]]' },
      ] },
      { ad: 'Below the line', resim: '../img/anatomi/07c-arkuat.webp', en: 1024, boy: 512, kirp: [0, 266, 1024, 246], noktalar: [
        { x: 679, y: 357, ad: 'Aponeuroses fused in front', metin: 'Follow the aponeuroses of the three lateral muscles from lateral to medial; all of them pass in front of rectus. [[K5 s. 316]]' },
        { x: 776, y: 431, ad: 'Posterior surface of rectus', metin: 'Below the arcuate line there is no aponeurotic sheath behind the muscle, which lies directly against the transversalis fascia. [[K5 s. 316]]' },
      ] },
    ],
  });

  VIZ.an07c_katman = (el) => SEKIL.cizim(el, {
    baslik: 'Fibre directions and the nerve plane in the right lateral wall',
    giris: 'In the dissection between the costal margin and the iliac crest, identify the three muscles by their fibre direction, then find the nerve lying on the deepest muscle. [[K5 s. 317–319]]',
    gorunumler: [{ ad: 'Lateral', resim: '../img/anatomi/07c-katman.webp', en: 1024, boy: 1048, noktalar: [
      { x: 805, y: 769, ad: 'External oblique', metin: 'Follow the fibres of the superficial muscle downwards and medially. [[K5 s. 317]]' },
      { x: 478, y: 535, ad: 'Internal oblique', metin: 'The fibres of the middle layer, running upwards and medially, cross the fibres of the external oblique lying over them. [[K5 s. 317]]' },
      { x: 355, y: 289, ad: 'Transversus abdominis', metin: 'The transverse fibres of the deepest muscle can be seen through the window cut in internal oblique. [[K5 s. 317]]' },
      { x: 405, y: 359, ad: 'Nerve between the muscles', metin: 'The nerve lies between the internal and innermost intercostal muscles in the thorax, and between internal oblique and transversus in the abdomen. [[K5 s. 319]]' },
    ] }],
  });

  VIZ.an07c_damar = (el) => SEKIL.cizim(el, {
    baslik: 'Epigastric arteries behind rectus',
    giris: 'On the side where rectus has been lifted, follow the courses of the two arteries, one rising from the groin and the other descending from the costal margin. [[K5 s. 319]]',
    gorunumler: [{ ad: 'Anterior', resim: '../img/anatomi/07c-damar.webp', en: 1024, boy: 1536, noktalar: [
      { x: 338, y: 1018, ad: 'Inferior epigastric artery', metin: 'The curve in the lower part corresponds to the course of the artery arising from the external iliac and rising behind rectus. [[K5 s. 319]]' },
      { x: 444, y: 298, ad: 'Superior epigastric artery', metin: 'The smaller vessel coming from above is the continuation of the internal thoracic artery and anastomoses with the inferior epigastric artery below. [[K5 s. 319]]' },
      { x: 442, y: 708, ad: 'Vessel course beside the umbilicus', metin: 'The surface marking passes about one finger\'s breadth lateral to the umbilicus, but because of variable course and branching, this line alone cannot be relied upon. [[K5 s. 319]]' },
    ] }],
  });

  VIZ.an07c_kesit = (el) => SEKIL.cizim(el, {
    baslik: 'Layers and target in the rectus sheath block',
    giris: 'In the section the anterior surface is at the top; find the anterior sheath that the needle crosses, and the relation of its tip to the posterior sheath. [[K5 s. 318–319]]',
    gorunumler: [{ ad: 'Cross-section', resim: '../img/anatomi/07c-kesit.webp', en: 1024, boy: 512, noktalar: [
      { x: 509, y: 177, ad: 'Crossing the anterior sheath', metin: 'With a short-bevel or blunted needle, the first definite loss of resistance that can be felt corresponds to crossing the anterior sheath. [[K5 s. 319]]' },
      { x: 373, y: 267, ad: 'Rectus abdominis', metin: 'The fibrous intersections on the anterior surface of the muscle are adherent to the anterior sheath, whereas on the posterior surface local anaesthetic meets no such barrier. [[K5 s. 315]]' },
      { x: 510, y: 368, ad: 'Immediately in front of the posterior sheath', metin: 'The blue area shows where the local anaesthetic is deposited, between the muscle and the posterior sheath. [[K5 s. 318]]' },
      { x: 748, y: 340, ad: 'Epigastric vessel', metin: 'The epigastric vessels next to the target, and their branches, may be injured during a rectus block. [[K5 s. 319]]' },
    ] }],
  });

  VIZ.an07c_kasik = (el) => SEKIL.cizim(el, {
    baslik: 'L1 branches around the inguinal canal',
    giris: 'Find the spermatic cord, and distinguish the nerve in front of the cord from the nerve running above the canal. [[K5 s. 320]]',
    gorunumler: [{ ad: 'Right groin', resim: '../img/anatomi/07c-kasik.webp', en: 1024, boy: 683, noktalar: [
      { x: 63, y: 198, ad: 'Anterior superior iliac spine', metin: 'The entry point in the book is 2 cm medial and 2 cm inferior to this bony prominence. [[K5 s. 320]]' },
      { x: 559, y: 259, ad: 'Iliohypogastric nerve', metin: 'Follow the branch running above the canal towards the suprapubic skin. [[K5 s. 320]]' },
      { x: 609, y: 359, ad: 'Ilio-inguinal nerve', metin: 'The nerve on the anterior surface of the cord emerges from the external ring or the adjacent aponeurosis. [[K5 s. 320]]' },
      { x: 506, y: 367, ad: 'Spermatic cord', metin: 'When describing the course of the ilio-inguinal nerve within the canal, mark the anterior surface of the cord. [[K5 s. 320]]' },
      { x: 947, y: 551, ad: 'Pubic tubercle', metin: 'The injection site described for the genital branch of the genitofemoral nerve lies just lateral to the tubercle, below the inguinal ligament. [[K5 s. 320]]' },
    ] }, { ad: 'Block landmarks', resim: '../img/anatomi/07c-kasik.webp', en: 1024, boy: 683,
      kirp: [0, 0, 1024, 653], noktalar: [
        { x: 63, y: 198, ad: 'Bony landmark for entry', metin: 'From the entry point 2 cm medial and 2 cm inferior to the spine, the needle is directed towards the pubis at an angle of 45–60°. [[K5 s. 320]]' },
        { x: 541, y: 523, ad: 'Lifted external oblique aponeurosis', metin: 'The first 7–10 mL is given after the sudden loss of resistance that can be felt as the aponeurosis is crossed. [[K5 s. 320]]' },
        { x: 656, y: 314, ad: 'Internal oblique', metin: 'After the needle has advanced 1–2 cm in the softer tissue of internal oblique, the second 7–10 mL is given. [[K5 s. 320]]' },
        { x: 933, y: 548, ad: 'Bony landmark for the genital branch', metin: 'The site of the separate injection is just lateral to the pubic tubercle, below the inguinal ligament, and the volume described is 10 mL. [[K5 s. 320]]' },
      ] }],
  });
})();
