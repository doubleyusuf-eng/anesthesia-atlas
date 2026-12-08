(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an01e_loblar = (el) => SEKIL.cizim(el, {
    baslik: 'Lobes of the right and left lungs',
    giris: 'First trace the oblique fissure, then compare the middle lobe on the right with the lingula on the left. [[K5 s. 61–62]]',
    gorunumler: [{ ad: 'Right lateral', resim: '../img/anatomi/01e-loblar.webp', en: 1024, boy: 1121, noktalar: [
      { x: 463, y: 118, ad: 'Apex', metin: 'The apex extends into the root of the neck. [[K5 s. 57]]' },
      { x: 632, y: 421, ad: 'Upper lobe', metin: 'On the costal surface the transverse fissure marks the boundary between the upper and middle lobes. [[K5 s. 58]]' },
      { x: 757, y: 594, ad: 'Transverse fissure', metin: 'Coming from the front, the transverse fissure joins the oblique fissure at the mid-axillary line. [[K5 s. 62]]' },
      { x: 827, y: 716, ad: 'Middle lobe', metin: 'The middle lobe lies between the transverse and oblique fissures. [[K5 s. 58]]' },
      { x: 709, y: 739, ad: 'Oblique fissure', metin: 'The right oblique fissure runs forwards and downwards from the level of the fifth rib posteriorly. [[K5 s. 61–62]]' },
      { x: 377, y: 842, ad: 'Lower lobe', metin: 'The lower lobe lies behind and below the oblique fissure. [[K5 s. 58]]' }
    ] }, { ad: 'Left anterolateral', resim: '../img/anatomi/01e-lingula.webp', en: 1024, boy: 1366, noktalar: [
      { x: 500, y: 375, ad: 'Upper lobe', metin: 'The lingula belongs to the anteroinferior part of the left upper lobe. [[K5 s. 65–66]]' },
      { x: 241, y: 795, ad: 'Cardiac notch', metin: 'The notch in the left anterior border lies behind the fifth and sixth costal cartilages. [[K5 s. 61]]' },
      { x: 179, y: 968, ad: 'Lingula', metin: 'The inferior division of the upper lobe bronchus supplies this tongue-shaped projection. [[K5 s. 65–66]]' },
      { x: 552, y: 845, ad: 'Oblique fissure', metin: 'The left oblique fissure is the boundary between the upper and lower lobes. [[K5 s. 61]]' },
      { x: 661, y: 1056, ad: 'Lower lobe', metin: 'The lower lobe lies posteroinferior to the oblique fissure. [[K5 s. 58]]' }
    ] }]
  });

  VIZ.an01e_karina = (el) => SEKIL.cizim(el, {
    baslik: 'Tracheal bifurcation',
    giris: 'Find the patient\'s right main bronchus on the left of the picture, beside the bright carinal ridge. [[K5 s. 67]]',
    gorunumler: [{ ad: 'Bronchoscopic', resim: '../img/anatomi/01e-karina.webp', en: 1024, boy: 1024, noktalar: [
      { x: 589, y: 473, ad: 'Carina', metin: 'A short, sharp-edged sagittal ridge is seen slightly to the left of the midline of the trachea. [[K5 s. 67]]' },
      { x: 335, y: 478, ad: 'Right main bronchus', metin: 'Because the right main bronchus is wider and steeper, the bronchoscope passes into it more easily. [[K5 s. 67]]' },
      { x: 727, y: 497, ad: 'Left main bronchus', metin: 'On the left, a longer main bronchus is traversed before the upper lobe orifice is reached. [[K5 s. 67]]' },
      { x: 493, y: 180, ad: 'Cartilaginous ring', metin: 'In the trachea the white of the rings alternates with the reddish mucosa between them. [[K5 s. 66]]' }
    ] }]
  });

  VIZ.an01e_bolmeler = (el) => SEKIL.cizim(el, {
    baslik: 'Mediastinum in sagittal view',
    giris: 'The sternum is in front and the spine behind. Find the pericardium and trace the three regions around it. [[K5 s. 56–57]]',
    gorunumler: [{ ad: 'Sagittal', resim: '../img/anatomi/01e-mediasten.webp', en: 1024, boy: 1089, noktalar: [
      { x: 405, y: 644, ad: 'Middle mediastinum', metin: 'The middle mediastinum contains the pericardium and its contents. [[K5 s. 57]]' },
      { x: 222, y: 499, ad: 'Anterior mediastinum', metin: 'The anterior mediastinum is the narrow space between the posterior surface of the sternum and the pericardium. [[K5 s. 57]]' },
      { x: 678, y: 678, ad: 'Posterior mediastinum', metin: 'The posterior mediastinum lies behind the pericardium above and behind the diaphragm below. [[K5 s. 57]]' },
      { x: 497, y: 200, ad: 'Superior mediastinum', metin: 'Going up from the pericardium towards the thoracic inlet, you pass into the superior mediastinum. [[K5 s. 57]]' },
      { x: 397, y: 903, ad: 'Diaphragm', metin: 'In the sagittal view, trace the diaphragm beneath the pericardium. [[K5 s. 57]]' }
    ] }]
  });

  VIZ.an01e_hilus = (el) => SEKIL.cizim(el, {
    baslik: 'Structures surrounding the lung root',
    giris: 'When the lung is lifted away, the phrenic nerve passes in front of the root and the vagus behind it. In both views, identify the front by these nerves. [[K5 s. 62–63]]',
    gorunumler: [{ ad: 'Right root', resim: '../img/anatomi/01e-hilus-sag.webp', en: 1024, boy: 936, noktalar: [
      { x: 583, y: 335, ad: 'Right root', metin: 'In the root, the section of the upper lobe bronchus lies above and behind the pulmonary vessels. [[K5 s. 62]]' },
      { x: 483, y: 202, ad: 'Azygos vein', metin: 'The azygos vein arches over the right root. [[K5 s. 63]]' },
      { x: 265, y: 330, ad: 'Superior vena cava', metin: 'The superior vena cava lies in front of the right root. [[K5 s. 63]]' },
      { x: 369, y: 561, ad: 'Phrenic nerve', metin: 'The right phrenic nerve passes in front of the root. [[K5 s. 63]]' },
      { x: 686, y: 554, ad: 'Vagus', metin: 'The right vagus runs behind the root. [[K5 s. 63]]' },
      { x: 531, y: 725, ad: 'Pulmonary ligament', metin: 'The pulmonary ligament extends below the right root. [[K5 s. 63]]' }
    ] }, { ad: 'Left root', resim: '../img/anatomi/01e-hilus-sol.webp', en: 1024, boy: 936, noktalar: [
      { x: 426, y: 419, ad: 'Left root', metin: 'In the root, the bronchus lies behind the pulmonary vessels. [[K5 s. 62]]' },
      { x: 551, y: 130, ad: 'Aortic arch', metin: 'The aortic arch passes over the left root. [[K5 s. 62]]' },
      { x: 280, y: 601, ad: 'Descending aorta', metin: 'The descending aorta, the continuation of the arch, lies behind the root. [[K5 s. 62]]' },
      { x: 347, y: 536, ad: 'Vagus', metin: 'The left vagus passes behind the root. [[K5 s. 62]]' },
      { x: 694, y: 485, ad: 'Phrenic nerve', metin: 'The left phrenic nerve runs in front of the root. [[K5 s. 62]]' },
      { x: 492, y: 744, ad: 'Pulmonary ligament', metin: 'The pulmonary ligament lies below the left root. [[K5 s. 62]]' }
    ] }]
  });

  VIZ.an01e_segment = (el) => SEKIL.cizim(el, {
    baslik: 'Segmental bronchi by lobe',
    giris: 'Select a lobar region. The numbers in the description are the numbers of the segmental bronchi supplying that region. [[K5 s. 63–66]]',
    gorunumler: [{ ad: 'Anterolateral', resim: '../img/anatomi/01e-segment-brons.webp', en: 1024, boy: 936, noktalar: [
      { x: 338, y: 357, ad: 'Right upper lobe', metin: 'The apical (1), posterior (2) and anterior (3) branches arise either by a single trifurcation or by two close bifurcations. [[K5 s. 63–64]]' },
      { x: 357, y: 574, ad: 'Right middle lobe', metin: 'The middle lobe bronchus, arising from the lower part of the right main bronchus, gives lateral (4) and medial (5) branches. [[K5 s. 63–64]]' },
      { x: 190, y: 728, ad: 'Right lower lobe', metin: 'Distal to the apical (6) branch arise the medial basal (7), anterior basal (8), lateral basal (9) and posterior basal (10) branches. [[K5 s. 63–64]]' },
      { x: 696, y: 359, ad: 'Upper division of the left upper lobe', metin: 'The apical and posterior branches usually arise from a common apico-posterior trunk (1–2). The anterior branch (3) is separate. [[K5 s. 64–65]]' },
      { x: 581, y: 644, ad: 'Lingula', metin: 'The lingular division of the left upper lobe divides into superior (4) and inferior (5) segmental bronchi. [[K5 s. 64–66]]' },
      { x: 827, y: 733, ad: 'Left lower lobe', metin: 'There are apical (6), anterior basal (8), lateral basal (9) and posterior basal (10) branches. In the book\'s map there is no separate medial basal branch. [[K5 s. 64–66]]' }
    ] }]
  });

  VIZ.an01e_hava = (el) => SEKIL.cizim(el, {
    baslik: 'From bronchiole to alveolus',
    giris: 'Follow the path of air starting from the bronchiole at the top left as far as the wall of the sac. [[K5 s. 68–69]]',
    gorunumler: [{ ad: 'Airway opened lengthwise', resim: '../img/anatomi/01e-asinus.webp', en: 1024, boy: 768, noktalar: [
      { x: 106, y: 138, ad: 'Bronchiole', metin: 'The cartilage-free wall of the bronchiole contains smooth muscle and ciliated cuboidal epithelium. [[K5 s. 68]]' },
      { x: 308, y: 199, ad: 'Respiratory bronchiole', metin: 'A respiratory bronchiole can be recognised by the first few alveoli opening off its wall. [[K5 s. 68–69]]' },
      { x: 533, y: 395, ad: 'Alveolar duct', metin: 'The distal end of the respiratory bronchiole continues as the alveolar duct. [[K5 s. 69]]' },
      { x: 724, y: 529, ad: 'Atrium', metin: 'At the end of each alveolar duct are 3–6 roughly spherical atria. The picture shows the opening of one of them into a sac. [[K5 s. 69]]' },
      { x: 843, y: 620, ad: 'Alveolar sac', metin: 'The common cavity of the sac opening from the atrium is bounded by the surrounding alveoli. [[K5 s. 69]]' },
      { x: 911, y: 672, ad: 'Alveolus', metin: 'Each of the thin-walled air cells in the wall of the sac is an alveolus. [[K5 s. 69]]' }
    ] }]
  });

  VIZ.an01e_kan = (el) => SEKIL.cizim(el, {
    baslik: 'Blood circulation in the alveolar and bronchial walls',
    giris: 'Follow the capillary network on the alveolar surface. Move to the bronchial section and find where the vessels cross the muscle layer. [[K5 s. 69–71]]',
    gorunumler: [{ ad: 'Alveolar surface', resim: '../img/anatomi/01e-kan.webp', en: 1024, boy: 683, noktalar: [
      { x: 119, y: 151, ad: 'Pulmonary artery branch', metin: 'The pulmonary artery, following the bronchial branches, gives a fine branch to each air sac. [[K5 s. 69–70]]' },
      { x: 277, y: 333, ad: 'Alveolar capillary network', metin: 'The capillaries spread over the alveolar wall, where gas exchange takes place. [[K5 s. 69–70]]' },
      { x: 439, y: 357, ad: 'Alveolar lumen', metin: 'The thin air–blood barrier separates alveolar air from capillary blood. [[K5 s. 67]]' },
      { x: 846, y: 567, ad: 'Pulmonary vein branch', metin: 'Blood collected from the alveolar capillaries returns to the left atrium through the pulmonary veins. [[K5 s. 69–70]]' }
    ] }, { ad: 'Bronchial wall', resim: '../img/anatomi/01e-bronsduvari.webp', en: 1024, boy: 936, noktalar: [
      { x: 846, y: 74, ad: 'Bronchial artery branch', metin: 'The bronchial arteries supply blood to nourish the bronchial wall. [[K5 s. 69–70]]' },
      { x: 462, y: 171, ad: 'Submucosal network', metin: 'Branches from the arterial plexus cross the muscle layer and form a capillary network beneath the mucosa. [[K5 s. 70]]' },
      { x: 880, y: 537, ad: 'Venous return', metin: 'Small veins cross the muscle and reach the outer venous network. [[K5 s. 70–71]] Blood from the first two or three divisions drains to the bronchial veins, whereas a large part of the distal blood returns to the pulmonary veins. [[K5 s. 70]]' }
    ] }]
  });

  VIZ.an01e_lenf = (el) => SEKIL.cizim(el, {
    baslik: 'Lymphatic pathways of the right lung',
    giris: 'Find the fine superficial network and the deep vessels running along the bronchi. Trace the lymph to the nodes that receive it. [[K5 s. 71]]',
    gorunumler: [{ ad: 'Right lung', resim: '../img/anatomi/01e-lenf.webp', en: 1024, boy: 1366, noktalar: [
      { x: 180, y: 779, ad: 'Superficial plexus', metin: 'The network on the lung surface collects the lymph of the visceral pleura. [[K5 s. 71]]' },
      { x: 613, y: 461, ad: 'Deep plexus', metin: 'The deep network accompanying the pulmonary vessels drains the bronchi and does not extend beyond the alveolar ducts. [[K5 s. 71]]' },
      { x: 492, y: 879, ad: 'Bronchopulmonary node', metin: 'Lymph from both networks drains into nodes at the bifurcations of the large bronchi. [[K5 s. 71]]' },
      { x: 734, y: 700, ad: 'Tracheobronchial nodes', metin: 'Lymph from the bronchopulmonary nodes passes through the tracheobronchial nodes to the bronchomediastinal trunk. [[K5 s. 71]]' },
      { x: 788, y: 301, ad: 'Bronchomediastinal trunk', metin: 'The right trunk may also open into the right lymphatic duct. [[K5 s. 71]]' },
      { x: 755, y: 91, ad: 'Right venous angle', metin: 'In the more common termination, the trunk opens into the junction of the internal jugular and subclavian veins of the same side. [[K5 s. 71]]' }
    ] }]
  });

  VIZ.an01e_gelisim = (el) => SEKIL.cizim(el, {
    baslik: 'From the foregut to the bronchial buds and the typical fistula',
    giris: 'In the first view, follow the transition from the ventral outgrowth to the two buds. In the fistula view, find the two ends of the oesophagus separately. [[K5 s. 71–72]]',
    gorunumler: [{ ad: 'Normal development', resim: '../img/anatomi/01e-tomurcuk.webp', en: 1024, boy: 683, noktalar: [
      { x: 298, y: 319, ad: 'Ventral diverticulum', metin: 'In the 3 mm embryo the tracheobronchial groove appears in the ventral midline of the foregut. [[K5 s. 71]]' },
      { x: 699, y: 270, ad: 'Separated airway', metin: 'As the groove deepens and closes caudally, the airway separates from the primitive oesophagus except at the laryngeal inlet. [[K5 s. 71]]' },
      { x: 722, y: 592, ad: 'Primitive oesophagus', metin: 'After separation, the part of the foregut remaining dorsally is seen as the primitive oesophagus. [[K5 s. 71]]' },
      { x: 794, y: 482, ad: 'Lung bud', metin: 'The caudal end divides into the two main bronchi and a lung bud develops on each side. [[K5 s. 71]]' }
    ] }, { ad: 'Typical fistula', resim: '../img/anatomi/01e-gelisim.webp', en: 1024, boy: 1236, noktalar: [
      { x: 574, y: 323, ad: 'Upper oesophageal pouch', metin: 'In typical atresia the upper oesophagus ends blindly. [[K5 s. 72]]' },
      { x: 389, y: 491, ad: 'Trachea', metin: 'In the typical fistula the lower oesophagus is connected to the trachea. [[K5 s. 72]]' },
      { x: 533, y: 602, ad: 'Distal fistula', metin: 'The connection lies below the atretic segment, at the level of T4. [[K5 s. 72]]' },
      { x: 725, y: 1071, ad: 'Lower oesophagus', metin: 'The cranial end of the lower oesophagus opens into the airway through the fistula. [[K5 s. 72]]' }
    ] }]
  });
})();
