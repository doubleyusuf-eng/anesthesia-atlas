(function () {
  'use strict';
  const VIZ = window.VIZ;

  function gorunum(ad, dosya, boy, noktalar, kirp) {
    return {
      ad, resim: '../img/anatomi/01d-' + dosya + '.webp', en: 1024, boy, kirp,
      noktalar: noktalar.map(([x, y, ad, metin]) => ({ x, y, ad, metin })),
    };
  }

  VIZ.an01d_duzey = el => SEKIL.cizim(el, {
    baslik: 'Cricoid, bifurcation and vertebral levels',
    giris: 'The anterior side is on the left. Match the lower border of the cricoid and the bifurcation of the trachea with the vertebral bodies behind. [[K5 s. 42]]',
    gorunumler: [gorunum('Lateral', 'duzey', 1536, [
      [351, 212, 'Lower border of the cricoid', 'The trachea begins here, at the C6 level. [[K5 s. 42]]'],
      [595, 174, 'C6', 'The uppermost vertebral body in the drawing shows the level of the start of the trachea. [[K5 s. 42]]'],
      [323, 1054, 'Bifurcation', 'In the preserved cadaver the bifurcation is at the manubriosternal junction and the T4 level. [[K5 s. 42]]'],
      [609, 1040, 'T4 · Cadaver', 'Looking forwards from this vertebra, the sternal angle is seen at the same level as the bifurcation. [[K5 s. 42]]'],
      [613, 1231, 'T5 · Standing', 'On an upright oblique radiograph the lower end of the trachea can descend as far as T5. [[K5 s. 42]]'],
      [618, 1414, 'T6 · Full inspiration', 'On full inspiration when standing, the bifurcation can descend as far as this level. [[K5 s. 42]]'],
    ])],
  });

  VIZ.an01d_brons = el => SEKIL.cizim(el, {
    baslik: 'Main bronchi to the lobar branches',
    giris: 'The patient’s right is on the left of the image. Proceed from the bifurcation to the first lobar branch on each side. [[K5 s. 43]] [[K5 s. 46–47]]',
    gorunumler: [gorunum('Anterior', 'brons', 1024, [
      [506, 315, 'Distal trachea', 'Fibroelastic tissue joins the C-shaped cartilages of the trachea to one another. [[K5 s. 42]]'],
      [499, 433, 'Bifurcation', 'At the tracheal bifurcation, the carina forms a sagittal ridge that projects into the lumen. [[K5 s. 42–43]]'],
      [446, 475, 'Right main bronchus', 'The right main bronchus, which is wider and shorter, makes an angle of 25° with the vertical. [[K5 s. 46]]'],
      [351, 498, 'Right upper lobe bronchus', 'The right upper lobe branch arises about 2.5 cm beyond the bifurcation. [[K5 s. 46]]'],
      [597, 510, 'Left main bronchus', 'The left main bronchus makes an angle of 45° with the vertical and is 5 cm long. [[K5 s. 46–47]]'],
      [733, 546, 'Left upper lobe bronchus', 'The 5 cm between the carina and the left upper lobe bronchus leaves enough room for the cuffed tip of an endobronchial tube. [[K5 s. 47]]'],
    ])],
  });

  const kaslar = [
    [298, 552, 'External intercostal', 'The fibres of the outer layer run forwards and downwards from the upper rib to the lower rib. [[K5 s. 52]]'],
    [445, 558, 'Internal intercostal', 'The fibres of the middle layer run downwards and backwards. [[K5 s. 52]]'],
    [600, 582, 'Innermost intercostal', 'On the lateral wall the bundle separates the innermost layer from the internal intercostal muscle. [[K5 s. 53]]'],
  ];
  const demet = [
    [577, 297, 'Vein', 'In the costal groove the vein lies above the artery. [[K5 s. 53–54]]'],
    [574, 363, 'Artery', 'The artery runs between the vein and the nerve. [[K5 s. 53]]'],
    [570, 429, 'Nerve', 'The intercostal nerve is the lowest part of the bundle. [[K5 s. 53]]'],
  ];
  VIZ.an01d_aralik = el => SEKIL.cizim(el, {
    baslik: 'Intercostal muscles and costal groove',
    giris: 'Follow the three muscle layers from left to right in the section, and the order of the vessels and nerve in the groove detail. [[K5 s. 51–53]]',
    gorunumler: [
      gorunum('Muscle layers', 'aralik', 1024, [
        [476, 155, 'Upper rib', 'The groove along the lower border of the rib protects the intercostal bundle. [[K5 s. 53]]'],
        ...kaslar,
      ], [135, 0, 650, 1024]),
      gorunum('Groove detail', 'aralik', 1024, demet, [365, 135, 368, 405]),
    ],
  });

  VIZ.an01d_damar = el => SEKIL.cizim(el, {
    baslik: 'Posterior and anterior arteries of an intercostal space',
    giris: 'The diagram shows one intercostal space. Trace the branch from the aorta posteriorly to the two branches of the internal thoracic artery anteriorly. [[K5 s. 54]]',
    gorunumler: [gorunum('From the inner surface', 'damar', 437, [
      [90, 195, 'Thoracic aorta', 'The third to eleventh posterior intercostal arteries arise from the thoracic aorta. [[K5 s. 54]]'],
      [171, 149, 'Posterior intercostal artery', 'A collateral branch leaves the posterior artery. [[K5 s. 54]]'],
      [261, 251, 'Collateral branch', 'In the upper nine spaces the collateral branch joins one of the anterior intercostal arteries. [[K5 s. 54]]'],
      [870, 166, 'Upper anterior branch', 'One of the two arteries from the front joins the posterior intercostal artery. [[K5 s. 54]]'],
      [869, 275, 'Lower anterior branch', 'The other anterior branch joins the collateral branch. [[K5 s. 54]]'],
      [952, 351, 'Internal thoracic artery', 'The anterior artery pairs of the first six spaces arise from the internal thoracic artery. [[K5 s. 54]]'],
    ])],
  });

  VIZ.an01d_blok = el => SEKIL.cizim(el, {
    baslik: 'Needle position relative to the nerve in an intercostal nerve block',
    giris: 'The skin is on the left, and the pleura and lung on the right. Relate the needle tip to the yellow nerve in the costal groove. [[K5 s. 51–53]] [[K5 s. 56]]',
    gorunumler: [gorunum('Section at the rib angle', 'blok', 1024, [
      [324, 355, 'Palpation · Rib', 'With the patient sitting, lying on their side or prone, identify the level of the rib angle. After subcutaneous infiltration, palpate the lower border of the rib and gently displace the skin slightly towards the head. [[K5 s. 56]]'],
      [435, 433, 'Bone contact · Lower border', 'A short hypodermic needle is advanced towards the lower border of the rib until it contacts bone. [[K5 s. 56]]'],
      [577, 481, 'Needle · Walking off the lower border', 'Once the needle tip clears the lower border, advance it 3–5 mm in a slightly cephalad direction. [[K5 s. 56]]'],
      [624, 456, 'Proximity to the nerve', 'Careful aspiration is performed to exclude intravascular placement, and then 3–5 mL of local anaesthetic is given. [[K5 s. 56]]'],
      [649, 369, 'Overlying vessels', 'In the groove, from above downwards, are the vein, artery and nerve. [[K5 s. 53]]'],
    ])],
  });

  VIZ.an01d_yansima = el => SEKIL.cizim(el, {
    baslik: 'Pleural reflection and surface projections',
    giris: 'First find the recess between the lower border of the lung and the lower border of the pleura. Then examine the three bony landmarks in separate views. [[K5 s. 48–49]]',
    gorunumler: [
      gorunum('Pleural recess', 'reses', 1088, [
        [532, 848, 'Lower border of the lung', 'In quiet breathing the lung does not fill the lowest part of the pleural sac. [[K5 s. 49]]'],
        [646, 888, 'Costodiaphragmatic recess', 'It is the slit-like space where the costal and diaphragmatic pleura touch. It is the reserve area into which the lung expands in forced inspiration. [[K5 s. 49]]'],
        [401, 878, 'Diaphragmatic dome', 'The lower border of the parietal pleura does not extend to the line of attachment of the diaphragm to the chest wall. [[K5 s. 49]]'],
      ]),
      gorunum('Anterior', 'yansima', 428, [
        [90, 316, '8. kaburga', 'Anteriorly the lower border of the pleura crosses the eighth rib in the mid-clavicular line. [[K5 s. 49]]'],
      ], [0, 0, 350, 428]),
      gorunum('Lateral', 'yansima', 428, [
        [500, 361, '10. kaburga', 'The lowest point of the lower border is at the level of the tenth rib in the mid-axillary line. [[K5 s. 49]]'],
      ], [355, 0, 295, 428]),
      gorunum('Posterior', 'yansima', 428, [
        [832, 366, 'T12 spinous process', 'Posteriorly the lower border of the pleura reaches the T12 spinous process. At the costovertebral angle it extends slightly below the costal margin. [[K5 s. 49]]'],
      ], [650, 0, 374, 428]),
    ],
  });

  VIZ.an01d_ucgen = el => SEKIL.cizim(el, {
    baslik: 'Surface boundaries of the triangle of safety on the lateral chest wall',
    giris: 'The anterior side is on the left. On the side with the arm raised, follow the two muscle borders. The base of the coloured area passes through the fifth intercostal space. [[K5 s. 50]]',
    gorunumler: [gorunum('Lateral chest wall', 'ucgen', 1024, [
      [587, 326, 'Apex · Below the axilla', 'The apex of the triangle lies just below the axilla. [[K5 s. 50]]'],
      [403, 469, 'Anterior border · Pectoralis major', 'The lateral border of pectoralis major bounds the triangle anteriorly. [[K5 s. 50]]'],
      [608, 470, 'Posterior border · Latissimus dorsi', 'The anterior border of latissimus dorsi bounds the triangle posteriorly. [[K5 s. 50]]'],
      [480, 541, 'Base · 5th intercostal space', 'A horizontal line through the fifth intercostal space forms the base of the triangle. [[K5 s. 50]]'],
    ])],
  });
})();
