(() => {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.an01b_kesit = el => SEKIL.cizim(el, {
    baslik: 'The three regions of the pharynx in sagittal section',
    giris: 'Follow, from above downwards, the three spaces related anteriorly to the nose, mouth and larynx. [[K5 s. 15]]',
    gorunumler: [{ ad: 'Sagittal section', resim: '../img/anatomi/01b-kesit.webp', en: 1024, boy: 979,
      noktalar: [
        nokta(610, 231, 'Nasopharynx', 'Lies above the soft palate and is continuous with the nasal cavity. [[K5 s. 15]]'),
        nokta(530, 306, 'Soft palate', 'Rises during swallowing and closes the pharyngeal isthmus. [[K5 s. 15]] [[K5 s. 21]]'),
        nokta(590, 420, 'Oropharynx', 'Extends from below the soft palate to the tip of the epiglottis. [[K5 s. 16–17]]'),
        nokta(595, 525, 'Epiglottis', 'Its tip marks the boundary between the oropharynx and the laryngopharynx. [[K5 s. 17–18]]'),
        nokta(650, 675, 'Laryngopharynx', 'Extends behind the larynx to the lower border of the cricoid. [[K5 s. 18]]'),
        nokta(800, 530, 'Cervical vertebrae', 'Posteriorly the pharynx is related to the prevertebral fascia and the cervical vertebrae. [[K5 s. 15]]'),
      ] }],
  });
  VIZ.an01b_tonsil = el => SEKIL.cizim(el, {
    baslik: 'The tonsillar bed seen from the mouth',
    giris: 'Follow the pillars from above downwards and find the tonsil lying between them. [[K5 s. 17]]',
    gorunumler: [{ ad: 'From the front', resim: '../img/anatomi/01b-tonsil.webp', en: 1024, boy: 683, kirp: [158, 125, 710, 480],
      noktalar: [
        nokta(224, 317, 'Anterior pillar', 'Palatoglossus lies within the anterior pillar. [[K5 s. 17]]'),
        nokta(266, 384, 'Palatine tonsil', 'The small pits on the visible lymphoid surface are the tonsillar crypts. [[K5 s. 17]]'),
        nokta(326, 319, 'Posterior pillar', 'Palatopharyngeus runs within the pillar behind the tonsillar bed. [[K5 s. 17]]'),
        nokta(514, 313, 'Uvula', 'The midline projection of the soft palate. [[K5 s. 16]]'),
        nokta(450, 489, 'Dorsum of the tongue', 'The base of the triangle that houses the tonsil joins the dorsum of the tongue. [[K5 s. 17]]'),
      ] }],
  });
  VIZ.an01b_piriform = el => SEKIL.cizim(el, {
    baslik: 'The laryngeal inlet seen from behind and above',
    giris: 'Find the edge of the laryngeal inlet, then compare the two fossae outside this edge. [[K5 s. 18]]',
    gorunumler: [{ ad: 'From behind and above', resim: '../img/anatomi/01b-piriform.webp', en: 1024, boy: 1024,
      noktalar: [
        nokta(510, 186, 'Epiglottis', 'During swallowing it directs the bolus into the two piriform fossae. [[K5 s. 22]]'),
        nokta(510, 428, 'Laryngeal inlet', 'The uppermost of the anterior relations of the laryngopharynx. [[K5 s. 18]]'),
        nokta(642, 426, 'Aryepiglottic fold', 'Forms the edge of the laryngeal inlet. [[K5 s. 18]]'),
        nokta(220, 434, 'Left piriform fossa', 'This lateral recess of the laryngopharynx is one of the places where a sharp foreign body can lodge. [[K5 s. 18]]'),
        nokta(804, 434, 'Right piriform fossa', 'The internal branch of the superior laryngeal nerve lies just beneath its mucosa. [[K5 s. 18]]'),
      ] }],
  });

  VIZ.an01b_katman = el => SEKIL.cizim(el, {
    baslik: 'The four layers of the lateral pharyngeal wall',
    giris: 'The mucosa facing the lumen is on the left, the fascia covering the outer surface on the right. [[K5 s. 18–19]]',
    gorunumler: [{ ad: 'Wall of the oropharynx', resim: '../img/anatomi/01b-duvar.webp', en: 1024, boy: 512,
      noktalar: [
        nokta(114, 208, 'Mucosa', 'The epithelium is stratified squamous in the oropharynx and laryngopharynx, and ciliated columnar in the nasopharynx. [[K5 s. 18]]'),
        nokta(192, 313, 'Mucous glands', 'Many racemose glands resembling bunches of grapes lie beneath the mucosal surface. [[K5 s. 18]]'),
        nokta(347, 229, 'Fibrous layer', 'Thin over most of its extent. [[K5 s. 18]] In the upper part, where the muscular wall is deficient, it thickens to form the pharyngobasilar fascia. [[K5 s. 18]] The tonsillar capsule and the posterior median raphe are also thickenings of this layer. [[K5 s. 18]]'),
        nokta(563, 253, 'Muscular layer', 'The superior, middle and inferior constrictors overlap one another like three nested flowerpots. [[K5 s. 19]] Stylopharyngeus, salpingopharyngeus and palatopharyngeus are also among the pharyngeal muscles. [[K5 s. 19]]'),
        nokta(817, 205, 'Buccopharyngeal fascia', 'This very thin outermost fibrous capsule surrounds the pharynx. [[K5 s. 19]] The downward spread of infective oedema is limited by this fascia. [[K5 s. 19]]'),
      ] }],
  });

  VIZ.an01b_yutma = el => {
    const levha = { resim: '../img/anatomi/01b-yutma.webp', en: 1024, boy: 342 };
    return SEKIL.cizim(el, {
      baslik: 'The path of the bolus during swallowing',
      giris: 'Follow the gold-coloured food over the tongue, into the two piriform fossae and then down to the oesophagus. [[K5 s. 21–22]]',
      gorunumler: [
        { ...levha, ad: 'Mouth', kirp: [12, 4, 303, 306], noktalar: [
          nokta(136, 134, 'Dorsum of the tongue', 'With the help of the floor-of-mouth muscles, the tongue presses against the palate and pushes the bolus backwards through the isthmus. [[K5 s. 21]]'),
          nokta(178, 94, 'Bolus beneath the palate', 'Chewing breaks food up and saliva lubricates it. [[K5 s. 21]] This is why a tablet is hard to swallow with a dry throat. [[K5 s. 21]]'),
        ] },
        { ...levha, ad: 'Pharynx', kirp: [355, 26, 324, 221], noktalar: [
          nokta(515, 107, 'Epiglottis', 'As the larynx rises its inlet closes, and the epiglottis tilts upright and divides the food into two streams, one passing into each piriform fossa. [[K5 s. 21–22]]'),
          nokta(439, 164, 'Stream in the left fossa', 'The upright epiglottis splits the bolus into two separate streams; one of them passes down this piriform fossa. [[K5 s. 22]]'),
          nokta(600, 165, 'Stream in the right fossa', 'The second stream passes down the opposite piriform fossa. [[K5 s. 22]]'),
        ] },
        { ...levha, ad: 'Oesophagus', kirp: [717, 4, 267, 333], noktalar: [
          nokta(851, 98, 'Contraction behind the bolus', 'When cricopharyngeus relaxes the bolus passes the junction, and the oesophagus carries semi-solids and solids by peristalsis. [[K5 s. 22]]'),
          nokta(850, 208, 'Bolus in the oesophagus', 'Semi-solids and solids advance by peristalsis. [[K5 s. 22]]'),
        ] },
      ],
    });
  };

  VIZ.an01b_hava = el => SEKIL.cizim(el, {
    baslik: 'Obstruction at induction and the laryngeal mask',
    giris: 'In the left-hand section follow the two sites where the oral and nasal routes can close, and in the right-hand one the relation of the mask to the laryngeal inlet. [[K5 s. 22–24]]',
    gorunumler: [{ ad: 'Sagittal sections', resim: '../img/anatomi/01b-hava.webp', en: 1024, boy: 512,
      noktalar: [
        nokta(214, 142, 'Tongue–palate contact', 'In the proposed sequence of events the tongue first rests against the palate, airflow through the mouth is cut off and snoring appears. [[K5 s. 22]]'),
        nokta(327, 179, 'Soft palate–posterior wall contact', 'The soft palate may then fall backwards against the mucosa of the posterior nasopharynx and block airflow through the nose. [[K5 s. 22]]'),
        nokta(676, 196, 'Laryngeal mask tube', 'The laryngeal mask (LMA), passed through the mouth, bypasses the pharyngeal obstruction and reaches the laryngeal opening. [[K5 s. 23–24]]'),
        nokta(839, 335, 'Cuff at the laryngeal inlet', 'The inflated cuff forms a seal around the laryngeal inlet. [[K5 s. 23–24]]'),
      ] }],
  });
})();
