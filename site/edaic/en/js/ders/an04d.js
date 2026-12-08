(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an04d_interkostal = (el) => SEKIL.cizim(el, {
    baslik: 'Which structure lies lowest in the costal groove?',
    giris: 'In the costal groove the vein lies uppermost, with the artery below it and the nerve below that. [[K5 s. 191]] To locate the intercostal nerve, first find the lower border of the rib above, then follow the groove downwards. [[K5 s. 190–191]]',
    gorunumler: [{
      ad: 'Section through a rib', resim: '../img/anatomi/04d-interkostal.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 566, y: 422, ad: 'Upper rib', metin: 'In the intercostal space the vein, artery and nerve are arranged from above downwards. [[K5 s. 191]]' },
        { x: 483, y: 595, ad: 'Intercostal vein', metin: 'The vein lies above the artery. [[K5 s. 191]]' },
        { x: 451, y: 662, ad: 'Intercostal artery', metin: 'The artery runs between the vein and the nerve. [[K5 s. 191]]' },
        { x: 387, y: 733, ad: 'Intercostal nerve', metin: 'At the angle of the rib the nerve passes between the internal and innermost intercostal muscles. [[K5 s. 190–191]]' },
        { x: 560, y: 1213, ad: 'Lower rib', metin: 'The collateral branch of the nerve runs along the lower border of the intercostal space. [[K5 s. 191]]' },
      ],
    }],
  });

  VIZ.an04d_karin = (el) => SEKIL.cizim(el, {
    baslik: 'Between the costal margin and the rectus sheath',
    giris: 'Compare T7–T8, which reach the rectus sheath, with T9–T11, which first run between the internal oblique and transversus abdominis muscles. [[K5 s. 191–192]]',
    gorunumler: [{
      ad: 'From the inner surface', resim: '../img/anatomi/04d-karin.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 393, y: 181, ad: 'Course of the upper two nerves', metin: 'During their short course in the abdominal wall, T7 and T8 turn upwards and medially and enter the posterior layer of the rectus sheath. [[K5 s. 191–192]]' },
        { x: 491, y: 333, ad: 'Middle nerve', metin: 'T9 follows an approximately transverse course. [[K5 s. 192]]' },
        { x: 495, y: 506, ad: 'Course of the lower nerves', metin: 'T10 and T11 turn downwards as they run towards the rectus. [[K5 s. 192]]' },
        { x: 745, y: 435, ad: 'Rectus sheath', metin: 'T9–T11 pass between internal oblique and transversus abdominis to reach the posterior layer of the sheath. [[K5 s. 192]]' },
        { x: 873, y: 523, ad: 'Rectus abdominis', metin: 'The nerves pass through the rectus and the anterior layer of the sheath to reach the skin. [[K5 s. 192]]' },
        { x: 196, y: 410, ad: 'Internal oblique muscle', metin: 'In the abdominal wall the lower three intercostal nerves lie between the internal oblique and transversus muscles. [[K5 s. 192]]' },
      ],
    }],
  });

  VIZ.an04d_psoas = (el) => SEKIL.cizim(el, {
    baslik: 'The anterior surface and two borders of psoas',
    giris: 'Follow the branches on the lateral border from above downwards. To find the genitofemoral nerve move to the anterior surface of the muscle, and to find the obturator nerve move to its medial border. [[K5 s. 194–196]]',
    gorunumler: [{
      ad: 'From the front', resim: '../img/anatomi/04d-psoas.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 465, y: 169, ad: 'Iliohypogastric nerve', metin: 'Arises from the upper part of L1 and runs above the ilioinguinal nerve. [[K5 s. 193–194]]' },
        { x: 384, y: 226, ad: 'Ilioinguinal nerve', metin: 'This branch of L1 emerges at the lateral border of psoas, below the iliohypogastric nerve. [[K5 s. 193–194]]' },
        { x: 292, y: 465, ad: 'Lateral cutaneous nerve of the thigh', metin: 'Crosses iliacus and heads for the lateral end of the inguinal ligament. [[K5 s. 196]]' },
        { x: 399, y: 753, ad: 'Femoral nerve', metin: 'Descends to the thigh in the groove between psoas and iliacus. [[K5 s. 198]]' },
        { x: 567, y: 486, ad: 'Genitofemoral nerve', metin: 'Pierces the muscle, emerges on its anterior surface and then descends towards the inguinal ligament. [[K5 s. 195]]' },
        { x: 661, y: 599, ad: 'Obturator nerve', metin: 'Reaches the pelvic brim from the medial border of psoas. [[K5 s. 200]]' },
      ],
    }],
  });

  VIZ.an04d_kasik = (el) => SEKIL.cizim(el, {
    baslik: 'Anterior superior iliac spine and inguinal ligament',
    giris: 'Find the anterior superior iliac spine, then follow the nerve passing under the lateral end of the ligament to the origin of sartorius. [[K5 s. 196–198]]',
    gorunumler: [{
      ad: 'From the front', resim: '../img/anatomi/04d-kasik.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 107, y: 87, ad: 'Anterior superior iliac spine', metin: 'The lateral cutaneous nerve passes medial to this bony landmark. [[K5 s. 198]]' },
        { x: 444, y: 211, ad: 'Inguinal ligament', metin: 'The nerve usually passes under the lateral end of the ligament and sometimes pierces it. [[K5 s. 196–198]]' },
        { x: 228, y: 196, ad: 'Lateral cutaneous nerve', metin: 'Divides into anterior and posterior branches over the origin of sartorius. [[K5 s. 196]]' },
        { x: 339, y: 471, ad: 'Sartorius', metin: 'Find the origin of sartorius to follow the entry of the nerve into the thigh. [[K5 s. 196]]' },
      ],
    }],
  });

  VIZ.an04d_femoral = (el) => SEKIL.cizim(el, {
    baslik: 'Relation of the femoral sheath to the nerve',
    giris: 'First find the inguinal ligament, then the vessels passing beneath it. At the base of the femoral triangle the nerve lies on iliacus, a finger\'s breadth lateral to the artery. [[K5 s. 198]]',
    gorunumler: [{
      ad: 'From the front', resim: '../img/anatomi/04d-femoral.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 678, y: 282, ad: 'Inguinal ligament', metin: 'The femoral nerve divides into its terminal branches as soon as it passes under the ligament. [[K5 s. 198]]' },
        { x: 362, y: 246, ad: 'Femoral nerve', metin: 'The nerve, coming from the psoas–iliacus groove, lies on iliacus at the base of the triangle. [[K5 s. 198]]' },
        { x: 541, y: 352, ad: 'Femoral artery', metin: 'To find the nerve, look lateral to the artery. [[K5 s. 198]]' },
        { x: 618, y: 365, ad: 'Femoral vein', metin: 'The vein lies with the artery inside the femoral sheath. [[K5 s. 198–199]]' },
        { x: 576, y: 454, ad: 'Femoral sheath', metin: 'The motor branch to pectineus passes behind the sheath that contains the two vessels. [[K5 s. 198–199]]' },
      ],
    }],
  });

  VIZ.an04d_safen = (el) => SEKIL.cizim(el, {
    baslik: 'From the adductor canal to the medial malleolus',
    giris: 'In the first view, follow the saphenous nerve from the lateral to the medial side of the femoral artery. [[K5 s. 199]] In the second view, find where the great saphenous vein and the nerve pass together in front of the medial malleolus. [[K5 s. 199]]',
    gorunumler: [{
      ad: 'Adductor canal', resim: '../img/anatomi/04d-safen.webp', en: 1024, boy: 3072, kirp: [0, 0, 1024, 1536],
      noktalar: [
        { x: 349, y: 284, ad: 'Nerve proximally', metin: 'The saphenous nerve lies lateral to the femoral artery as it enters the canal. [[K5 s. 199]]' },
        { x: 461, y: 709, ad: 'Crossing in front', metin: 'Within the adductor canal the nerve crosses in front of the artery. [[K5 s. 199]]' },
        { x: 589, y: 1059, ad: 'Nerve distally', metin: 'Having moved to the medial side of the artery, the nerve leaves the lower part of the canal between sartorius and gracilis. [[K5 s. 199]]' },
      ],
    }, {
      ad: 'Leg and foot', resim: '../img/anatomi/04d-safen.webp', en: 1024, boy: 3072, kirp: [0, 1536, 1024, 1536],
      noktalar: [
        { x: 598, y: 2022, ad: 'Saphenous nerve', metin: 'The main branch runs along the medial border of the tibia. [[K5 s. 199]]' },
        { x: 586, y: 2570, ad: 'Great saphenous vein', metin: 'When the vein is exposed at the ankle, the accompanying saphenous nerve may be damaged. [[K5 s. 199]]' },
        { x: 611, y: 2768, ad: 'Medial malleolus', metin: 'The nerve and vein pass in front of this bony prominence. [[K5 s. 199]]' },
        { x: 272, y: 2954, ad: 'Base of the great toe', metin: 'Distally, the saphenous nerve reaches the base of the great toe. [[K5 s. 199]]' },
      ],
    }],
  });

  VIZ.an04d_obturator = (el) => SEKIL.cizim(el, {
    baslik: 'The muscle between the two branches',
    giris: 'Follow the anterior branch on the surface of adductor brevis. The posterior branch, deep to brevis, descends on adductor magnus. [[K5 s. 197]] [[K5 s. 200]]',
    gorunumler: [{
      ad: 'Anteromedial view', resim: '../img/anatomi/04d-obturator.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 701, y: 150, ad: 'Superior ramus of the pubis', metin: 'If an accessory obturator nerve is present, it crosses the superior ramus of the pubis. [[K5 s. 200–201]]' },
        { x: 589, y: 173, ad: 'Obturator canal', metin: 'Within the canal the obturator nerve divides into anterior and posterior branches. [[K5 s. 200]]' },
        { x: 419, y: 547, ad: 'Anterior branch', metin: 'In the thigh it runs on the surface of adductor brevis, deep to pectineus and adductor longus. [[K5 s. 200]]' },
        { x: 502, y: 570, ad: 'Adductor brevis', metin: 'This muscle separates the anterior and posterior branches of the obturator nerve. [[K5 s. 200]]' },
        { x: 333, y: 954, ad: 'Posterior branch', metin: 'Passes deep to brevis to reach magnus and gives off the articular branch to the knee. [[K5 s. 197]] [[K5 s. 200]]' },
        { x: 493, y: 1110, ad: 'Adductor magnus', metin: 'The posterior branch of the obturator nerve and the sciatic nerve both contribute to the innervation of this muscle. [[K5 s. 200]]' },
      ],
    }],
  });

})();
