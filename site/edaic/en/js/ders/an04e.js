(function () {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.an04e_pleksus = el => SEKIL.cizim(el, {
    baslik: 'From the pelvic inlet to the sacrum',
    giris: 'Follow the branches leaving the anterior sacral foramina from above downwards. [[K5 s. 202]]',
    gorunumler: [{
      ad: 'Anterior sacral surface', resim: '../img/anatomi/04e-pleksus.webp', en: 1024, boy: 877,
      noktalar: [
        nokta(514, 147, 'Lumbosacral trunk', 'Follow the L4 and L5 fibres, which join at the medial border of psoas, from the pelvic inlet to S1. [[K5 s. 202]]'),
        nokta(397, 296, 'S1 anterior ramus', 'Leaving through the uppermost anterior sacral foramen, S1 joins the lumbosacral trunk in front of the sacroiliac joint. [[K5 s. 202]]'),
        nokta(390, 394, 'S2 anterior ramus', 'The whole anterior ramus of S2 joins the sacral plexus. [[K5 s. 201]]'),
        nokta(398, 485, 'S3 anterior ramus', 'The S3 fibres emerge into the pelvic cavity through the third anterior sacral foramen. [[K5 s. 202]]'),
        nokta(410, 568, 'S4 anterior ramus', 'The S4 fibres are shared between the sacral and coccygeal plexuses. [[K5 s. 201–202]]'),
        nokta(608, 326, 'Piriformis', 'The roots lie on the posterior wall of the pelvis, between the pelvic fascia and the anterior surface of the muscle. [[K5 s. 202]]'),
        nokta(285, 726, 'Coccyx', 'S5 emerges between the inferolateral angle of the sacrum and the transverse process of the coccyx. [[K5 s. 202]]'),
      ],
    }],
  });

  VIZ.an04e_rotator = el => SEKIL.cizim(el, {
    baslik: 'Find the deep gluteal muscles',
    giris: 'Deep to gluteus maximus, identify the gemelli by the tendon between them. [[K5 s. 206]]',
    gorunumler: [{
      ad: 'From behind', resim: '../img/anatomi/04e-rotator.webp', en: 1024, boy: 936,
      noktalar: [
        nokta(392, 214, 'Piriformis', 'The superior gluteal vessels and nerve pass through the part of the greater sciatic foramen above the muscle. [[K5 s. 204]]'),
        nokta(456, 381, 'Sciatic nerve', 'The flat band of nerve emerges into the buttock below piriformis and descends behind the short rotators. [[K5 s. 205–206]]'),
        nokta(629, 410, 'Gemellus superior', 'The nerve to obturator internus gives a branch to this muscle during its short gluteal course around the ischial spine. [[K5 s. 204]]'),
        nokta(338, 453, 'Obturator internus tendon', 'The tendon lies between the two gemelli and passes in front of the sciatic nerve. [[K5 s. 206]]'),
        nokta(635, 510, 'Gemellus inferior', 'The nerve to quadratus femoris also supplies gemellus inferior. [[K5 s. 204]]'),
        nokta(342, 643, 'Quadratus femoris', 'In the muscle bed in front of the sciatic nerve, quadratus femoris follows gemellus inferior. [[K5 s. 206]]'),
      ],
    }],
  });

  VIZ.an04e_kutan = el => SEKIL.cizim(el, {
    baslik: 'From the gluteal fold to the calf',
    giris: 'Distinguish the main trunk of the posterior cutaneous nerve of the thigh from the fine branches that turn back to the buttock. [[K5 s. 205]]',
    gorunumler: [{
      ad: 'Posterior surface', resim: '../img/anatomi/04e-kutan.webp', en: 1024, boy: 1536,
      noktalar: [
        nokta(547, 410, 'Gluteal branches', 'Branches that turn upwards round the lower border of gluteus maximus supply the lower lateral part of the buttock. [[K5 s. 205]]'),
        nokta(504, 782, 'Posterior cutaneous nerve', 'The nerve, carrying S1–S3 fibres, gives branches to the skin of the back of the thigh. [[K5 s. 205]]'),
        nokta(502, 1051, 'Popliteal region', 'The skin behind the knee also receives a branch from the posterior cutaneous nerve of the thigh. [[K5 s. 205]]'),
        nokta(506, 1198, 'Upper calf', 'The course of the main nerve can be followed to the middle of the calf, and it contributes branches to the skin of the upper calf. [[K5 s. 205]]'),
      ],
    }],
  });

  VIZ.an04e_siyatik = el => SEKIL.cizim(el, {
    baslik: 'Two views at the level of piriformis',
    giris: 'Find the lower border of piriformis and compare the nerves emerging in the two views. [[K5 s. 205–206]]',
    gorunumler: [{
      ad: 'Usual exit', resim: '../img/anatomi/04e-siyatik.webp', en: 1024, boy: 512, kirp: [0, 0, 512, 512],
      noktalar: [
        nokta(227, 326, 'Common trunk', 'The tibial and common peroneal components usually pass below piriformis within a common fibrous sheath. [[K5 s. 205–206]]'),
        nokta(250, 189, 'Piriformis', 'In the usual course, piriformis lies above the point where the sciatic nerve emerges into the gluteal region. [[K5 s. 206]]'),
      ],
    }, {
      ad: 'Proximal division', resim: '../img/anatomi/04e-siyatik.webp', en: 1024, boy: 512, kirp: [512, 0, 512, 512],
      noktalar: [
        nokta(802, 253, 'Common peroneal component', 'When the components leave the plexus separately, the common peroneal nerve usually pierces piriformis. [[K5 s. 205]]'),
        nokta(742, 357, 'Tibial component', 'In a proximal division, the muscular branches to the true hamstrings come directly from the tibial nerve. [[K5 s. 209]]'),
      ],
    }],
  });

  VIZ.an04e_yuzey = el => SEKIL.cizim(el, {
    baslik: 'Choose the bony landmarks',
    giris: 'Find the three bony landmarks and the nerve passing between them to construct the surface projection. [[K5 s. 207]]',
    gorunumler: [{
      ad: 'Posterior oblique', resim: '../img/anatomi/04e-yuzey.webp', en: 1024, boy: 1536,
      noktalar: [
        nokta(238, 286, 'Posterior superior iliac spine', 'This prominence, palpable deep to the sacral dimple, is one of the two landmarks used to locate the starting point of the nerve’s surface marking. [[K5 s. 207]]'),
        nokta(413, 826, 'Ischial tuberosity', 'The midpoint between the tip of the tuberosity and the posterior superior iliac spine gives the start of the curved line. [[K5 s. 207]]'),
        nokta(768, 638, 'Greater trochanter', 'Find the midpoint between the trochanter and the ischial tuberosity, and carry the projection just medial to this point. [[K5 s. 207]]'),
        nokta(528, 1058, 'Sciatic nerve in the posterior thigh', 'The curve in the buttock continues as a vertical line in the midline of the posterior thigh. [[K5 s. 207]]'),
      ],
    }],
  });

  VIZ.an04e_labat = el => SEKIL.cizim(el, {
    baslik: 'Surface landmarks of the Labat approach',
    giris: 'In the Labat approach, two bony landmarks define the starting line. [[K5 s. 207]]',
    gorunumler: [{
      ad: 'Gluteal surface', resim: '../img/anatomi/04e-labat.webp', en: 1024, boy: 683,
      noktalar: [
        nokta(136, 213, 'Posterior superior iliac spine', 'The pelvic end of the line is the posterior superior iliac spine. [[K5 s. 207]]'),
        nokta(523, 246, 'Greater trochanter', 'The greater trochanter marks the femoral end of the line. [[K5 s. 207]]'),
        nokta(330, 230, 'Midpoint of the line', 'A perpendicular is dropped from the midpoint of the line joining the two bony landmarks. [[K5 s. 207]]'),
        nokta(323, 322, 'Posterior entry site', 'K5 describes the entry point on this perpendicular, 4–5 cm from the midpoint. [[K5 s. 207]]'),
        nokta(293, 29, 'Iliac crest', 'When defining the upper limit of the gluteal injection area, the whole anatomical width of the buttock is taken into account. [[K5 s. 208]]'),
      ],
    }],
  });

  VIZ.an04e_tibial = el => SEKIL.cizim(el, {
    baslik: 'Relation of nerve and vessels in the fossa',
    giris: 'Follow the position of the tibial nerve relative to the popliteal vessels as it descends from the apex of the fossa. [[K5 s. 209]]',
    gorunumler: [{
      ad: 'Back of the knee', resim: '../img/anatomi/04e-tibial.webp', en: 1024, boy: 1189,
      noktalar: [
        nokta(507, 188, 'Division of the sciatic nerve', 'The tibial and common peroneal branches usually become distinct at the apex of the fossa. [[K5 s. 205]]'),
        nokta(648, 381, 'Common peroneal nerve', 'It is the smaller of the two terminal branches of the sciatic nerve. [[K5 s. 209]]'),
        nokta(494, 515, 'Tibial nerve', 'On entering the fossa it lies lateral to the popliteal vessels and crosses superficial to them as it proceeds. [[K5 s. 209]]'),
        nokta(539, 771, 'Popliteal vessels', 'At the lower end of the fossa the vessels lie lateral to the tibial nerve. [[K5 s. 209]]'),
        nokta(708, 959, 'Gastrocnemius', 'Below, the two heads of gastrocnemius cover the nerve. [[K5 s. 209]]'),
      ],
    }],
  });
})();
