(function () {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  VIZ.an02a_on = el => SEKIL.cizim(el, {
    baslik: 'Anterior view of the heart',
    giris: 'The right ventricle forms most of the anterior surface. [[K5 s. 83]]',
    gorunumler: [{ ad: 'From the front', en: 1024, boy: 1024, resim: '../img/anatomi/02a-kalp-on.webp',
      noktalar: [
        nokta(250,135,'Superior vena cava','It opens into the right atrium from above and behind. [[K5 s. 84–85]]'),
        nokta(406,120,'Aorta','The transverse pericardial sinus lies behind its root. [[K5 s. 81]]'),
        nokta(510,230,'Pulmonary trunk','The outflow tract of the right ventricle opens into this vessel through the pulmonary valve. [[K5 s. 85]]'),
        nokta(250,320,'Right atrial appendage','The rough anterior wall of the right atrium extends into this appendage. [[K5 s. 85]]'),
        nokta(665,292,'Left atrial appendage','It forms a small part of the left border of the heart. [[K5 s. 82–83]]'),
        nokta(156,466,'Right atrium','This chamber forms the entire right border of the heart. [[K5 s. 82]]'),
        nokta(466,620,'Right ventricle','The vertical atrioventricular groove separates this surface from the right atrium. [[K5 s. 83]]'),
        nokta(694,636,'Anterior interventricular groove','It marks the boundary between the right and left ventricles on the anterior surface. [[K5 s. 83]]'),
        nokta(812,622,'Left ventricle','It forms most of the left border of the heart. [[K5 s. 82]]'),
        nokta(773,956,'Apex','The apex of the left ventricle contributes to the inferior border. [[K5 s. 82]]'),
      ] }],
  });

  VIZ.an02a_arka = el => SEKIL.cizim(el, {
    baslik: 'Base of the heart and coronary sinus in the posterior view',
    giris: 'Find the left atrium between the four pulmonary veins, then follow the coronary sinus in the posterior atrioventricular groove. [[K5 s. 83–85]] [[K5 s. 90]]',
    gorunumler: [{ ad: 'From behind', en: 1024, boy: 1064, resim: '../img/anatomi/02a-kalp-arka.webp',
      noktalar: [
        nokta(461,336,'Left atrium','The left atrium, which receives the pulmonary veins, forms most of the quadrilateral base of the heart. [[K5 s. 83–85]]'),
        nokta(265,301,'Left superior pulmonary vein','The left upper and lower pulmonary veins bound the oblique pericardial sinus on this side. [[K5 s. 81–82]]'),
        nokta(266,428,'Left inferior pulmonary vein','The two pulmonary veins from the left lung open into the posterior wall of the left atrium. [[K5 s. 81]] [[K5 s. 85]]'),
        nokta(673,305,'Right superior pulmonary vein','The two veins on the right contribute to the boundary on the right side of the oblique sinus. [[K5 s. 81–82]]'),
        nokta(678,433,'Right inferior pulmonary vein','It is the right lower vein of the four pulmonary veins opening into the left atrium. [[K5 s. 82]] [[K5 s. 85]]'),
        nokta(777,135,'Superior vena cava','It enters the right atrium through its upper posterior part. [[K5 s. 84–85]]'),
        nokta(836,372,'Right atrium','The right atrium, which receives the venae cavae, forms the smaller part of the base. [[K5 s. 83–85]]'),
        nokta(809,644,'Inferior vena cava','The coronary sinus opens just to the left of the opening of this vena cava into the right atrium. [[K5 s. 90]]'),
        nokta(498,577,'Coronary sinus','In the posterior atrioventricular groove it collects the blood of the great, middle and small cardiac veins and the oblique vein. [[K5 s. 90]]'),
      ] }],
  });

  VIZ.an02a_mitral = el => SEKIL.cizim(el, {
    baslik: 'Opened mitral valve and subvalvular structures',
    giris: 'Follow the thin chorda tendinea from the free edge of the cusp to the papillary muscle. [[K5 s. 85]]',
    gorunumler: [{ ad: 'From inside the ventricle', en: 1024, boy: 1024, resim: '../img/anatomi/02a-mitral.webp',
      noktalar: [
        nokta(307,185,'Anterior cusp','It is the larger of the two cusps of the mitral valve. [[K5 s. 85]]'),
        nokta(806,189,'Posterior cusp','It is the smaller cusp of the mitral valve. [[K5 s. 85]]'),
        nokta(384,490,'Chorda tendinea','It forms the connection between the mitral cusps and the papillary muscles. [[K5 s. 85]]'),
        nokta(297,790,'Papillary muscle','The chordae tendineae from the mitral cusps attach to the papillary muscles. [[K5 s. 85]]'),
        nokta(464,919,'Trabeculae carneae','Thick muscular ridges line the left ventricle except at the fibrous vestibule. [[K5 s. 85]]'),
      ] }],
  });


  VIZ.an02a_katman = el => SEKIL.cizim(el, {
    baslik: 'Layers of the pericardium',
    giris: 'Move from the outer surface towards the surface of the heart. [[K5 s. 81]]',
    gorunumler: [{ ad: 'Opened pericardium', resim: '../img/anatomi/02a-perikard.webp', en: 1024, boy: 936,
      noktalar: [
        nokta(194,390,'Fibrous sac','The outermost fibrous sac surrounds the heart and the roots of the great vessels. [[K5 s. 81]]'),
        nokta(428,408,'Parietal layer','The parietal layer of the serous pericardium lines the pink inner surface of the sac that has been lifted back. [[K5 s. 81]]'),
        nokta(402,517,'Pericardial cavity','The space between the parietal and visceral layers is seen where the sac has been lifted. [[K5 s. 81]]'),
        nokta(567,622,'Epicardium','The shiny surface of the heart is the visceral layer, which adheres tightly to it. [[K5 s. 81]] This layer is continuous with the parietal layer at the roots of the great vessels. [[K5 s. 81]]'),
      ] }],
  });

  VIZ.an02a_kateter = el => SEKIL.cizim(el, {
    baslik: 'The path of the pulmonary artery catheter',
    giris: 'Follow the blue catheter from the entrance of the right heart to the pulmonary trunk. [[K5 s. 86]]',
    gorunumler: [{ ad: 'Opened right heart', resim: '../img/anatomi/02a-sagkalp.webp', en: 1024, boy: 1064,
      noktalar: [
        nokta(239,125,'Superior vena cava','The catheter advances from the superior vena cava into the right heart. [[K5 s. 86]]'),
        nokta(254,438,'Right atrium','The vena cava opens into the upper posterior part of the right atrium. [[K5 s. 84–85]]'),
        nokta(360,604,'Tricuspid valve','The catheter passes through the vertical opening between the right atrium and right ventricle. [[K5 s. 85]]'),
        nokta(510,686,'Right ventricle','Passing from the inflow to the outflow tract, it crosses the infundibuloventricular crest between them. [[K5 s. 85]]'),
        nokta(781,267,'Pulmonary valve and trunk','From the infundibulum it reaches the pulmonary trunk through the pulmonary valve. [[K5 s. 85–86]]'),
      ] }],
  });

  VIZ.an02a_ileti = el => SEKIL.cizim(el, {
    baslik: 'Conduction of the cardiac impulse',
    giris: 'Follow the spread of the impulse, starting from the right atrium. [[K5 s. 88]]',
    gorunumler: [{ ad: 'Interior of the heart', resim: '../img/anatomi/02a-ileti.webp', en: 1024, boy: 1048,
      noktalar: [
        nokta(233,302,'Sinoatrial node','The natural pacemaker lies in the upper part of the crista terminalis, just to the right of the opening of the superior vena cava. [[K5 s. 88]]'),
        nokta(307,397,'Atrial myocardium','The impulse spreads from the sinoatrial node to the whole of the atrial muscle. [[K5 s. 88]]'),
        nokta(455,488,'Atrioventricular node','The node in the atrial septum, just above the opening of the coronary sinus, delays conduction. [[K5 s. 84]] [[K5 s. 88]]'),
        nokta(483,530,'Bundle of His and its two branches','The bundle divides into right and left branches at the junction of the membranous and muscular parts of the interventricular septum. [[K5 s. 88]]'),
        nokta(719,832,'Ventricular myocardium','The branches run just beneath the endocardium. [[K5 s. 88]] The impulse reaches all parts of the ventricular muscle. [[K5 s. 88]]'),
      ] }],
  });

  VIZ.an02a_ven = el => SEKIL.cizim(el, {
    baslik: 'Openings of small veins into the heart chamber',
    giris: 'In section, follow the small vein from within the muscle to the heart chamber. [[K5 s. 89]]',
    gorunumler: [{ ad: 'Ventricular wall', resim: '../img/anatomi/02a-kucuk-ven.webp', en: 1024, boy: 1024,
      noktalar: [
        nokta(242,395,'Small vein within the myocardium','Part of the venous blood of the myocardium drains into small veins. [[K5 s. 89]]'),
        nokta(529,490,'Opening of the vein','The small vein opens directly into the heart chamber through this opening. [[K5 s. 89]]'),
        nokta(748,549,'Heart chamber','Blood returning by small veins empties directly into the heart chamber. [[K5 s. 89]]'),
      ] }],
  });

  VIZ.an02a_arter = el => SEKIL.cizim(el, {
    baslik: 'Roots and branches of the coronary arteries',
    giris: 'Follow the vessels from the front, then switch to the second view for the inferior interventricular branch. [[K5 s. 89]]',
    gorunumler: [
      { ad: 'From the front', resim: '../img/anatomi/02a-koroner.webp', en: 1024, boy: 512, kirp: [12,0,482,512],
        noktalar: [
          nokta(211,182,'Right coronary artery','It arises from the anterior aortic sinus and passes between the pulmonary trunk and right atrium into the right atrioventricular groove. [[K5 s. 89]]'),
          nokta(136,365,'Marginal branch','This branch of the right coronary artery follows the inferior border of the heart. [[K5 s. 89]]'),
          nokta(316,179,'Left coronary artery','The left coronary artery, which is larger than the right, arises from the left posterior aortic sinus. [[K5 s. 89]] It passes behind the pulmonary trunk to its left and enters the left atrioventricular groove. [[K5 s. 89]]'),
          nokta(386,205,'Circumflex artery','It winds round the left border in the left atrioventricular groove and reaches the inferior interventricular groove. [[K5 s. 89]]'),
          nokta(314,332,'Anterior interventricular artery','This main branch of the left coronary supplies the anterior surface of both ventricles. [[K5 s. 89]] It winds round the apex and joins the interventricular branch of the right coronary. [[K5 s. 89]]'),
        ] },
      { ad: 'From behind and below', resim: '../img/anatomi/02a-koroner.webp', en: 1024, boy: 512, kirp: [515,0,497,512],
        noktalar: [
          nokta(800,223,'Right coronary artery','After winding round the inferior border, the right coronary artery runs in the atrioventricular groove and anastomoses with the left coronary in the inferior interventricular groove. [[K5 s. 89]]'),
          nokta(683,327,'Inferior interventricular branch','The branch of the right coronary artery runs towards the apex in the inferior interventricular groove. [[K5 s. 89]]'),
        ] },
    ],
  });

  VIZ.an02a_yuzey = el => SEKIL.cizim(el, {
    baslik: 'Borders of the heart on the chest wall',
    giris: 'In the anterior view, the patient\'s right is on the left of the picture. Follow the 2nd, 3rd, 4th, 5th and 6th costal cartilages along the sternum. [[K5 s. 90–91]]',
    gorunumler: [{ ad: 'From the front', resim: '../img/anatomi/02a-toraks.webp', en: 1024, boy: 936,
      noktalar: [
        nokta(614,307,'Upper left corner','On the left second costal cartilage, 1.25 cm from the sternal edge. [[K5 s. 90]]'),
        nokta(412,409,'Upper right corner','On the right third costal cartilage, 1.25 cm from the sternal edge. [[K5 s. 90]]'),
        nokta(412,715,'Lower right corner','On the right sixth costal cartilage, 1.25 cm from the sternal edge. [[K5 s. 90]]'),
        nokta(777,696,'Apex','The apex beat is in the left fifth intercostal space, 9 cm from the midline. [[K5 s. 90]]'),
      ] }],
  });
})();
