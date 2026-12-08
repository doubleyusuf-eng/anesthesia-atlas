(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an04a_kok = (el) => SEKIL.cizim(el, {
    baslik: 'Thoracic nerve',
    giris: 'Find the ganglion on the posterior root, then follow the nerve from where the two roots join to the primary rami. [[K5 s. 149]]',
    gorunumler: [{
      ad: 'Thoracic nerve', resim: '../img/anatomi/04a-kok.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 340, y: 187, ad: 'Spinal cord', metin: 'Of the grey columns in the section, the anterior one shows where the motor rootlets begin and the posterior one the level where sensory rootlets enter. [[K5 s. 149]]' },
        { x: 453, y: 259, ad: 'Posterior rootlets', metin: 'Following these fibres inwards brings you to the posterolateral groove at the level of the posterior grey column. [[K5 s. 149]]' },
        { x: 591, y: 269, ad: 'Dorsal root ganglion', metin: 'Mark the swelling on the sensory root and note that the motor root joins distal to it. [[K5 s. 149]]' },
        { x: 515, y: 338, ad: 'Anterior root', metin: 'Small bundles from the anterior grey column unite to form the motor root. [[K5 s. 149]]' },
        { x: 709, y: 307, ad: 'Spinal nerve', metin: 'Beyond the junction, follow a short common trunk and then the anterior and posterior primary rami. [[K5 s. 149]]' }
      ]
    }]
  });

  VIZ.an04a_oksipital = (el) => SEKIL.cizim(el, {
    baslik: 'Suboccipital triangle',
    giris: 'Find the space between the posterior arch of the atlas and the vertebral artery, and the nerve turning below obliquus capitis inferior. [[K5 s. 153]]',
    gorunumler: [{
      ad: 'Suboccipital triangle', resim: '../img/anatomi/04a-oksipital.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 530, y: 253, ad: 'Obliquus capitis superior', metin: 'This muscle, which bounds the suboccipital triangle, receives motor fibres from the posterior ramus of C1. [[K5 s. 153]]' },
        { x: 602, y: 430, ad: 'Vertebral artery', metin: 'The posterior ramus of C1 enters the triangle between the artery and the posterior arch of the atlas beneath it. [[K5 s. 153]]' },
        { x: 543, y: 494, ad: 'Posterior arch of the atlas', metin: 'At the floor of the triangle, the posterior arch of the atlas lies beneath the C1 nerve and supports the vertebral artery. [[K5 s. 153]]' },
        { x: 502, y: 604, ad: 'Obliquus capitis inferior', metin: 'The posterior ramus of C2 winds around the lower border of this muscle and gives it a branch. [[K5 s. 153]]' },
        { x: 367, y: 476, ad: 'Greater occipital nerve', metin: 'Trace the thick medial branch of C2 upwards from obliquus capitis inferior. On its way to the surface, it passes through semispinalis capitis and then trapezius. [[K5 s. 153]]' }
      ]
    }]
  });

  VIZ.an04a_ansa = (el) => SEKIL.cizim(el, {
    baslik: 'Ansa cervicalis',
    giris: 'Follow the descending branch given off by the hypoglossal nerve to the loop on the carotid sheath. [[K5 s. 156–157]]',
    gorunumler: [{
      ad: 'Ansa cervicalis', resim: '../img/anatomi/04a-ansa.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 415, y: 271, ad: 'Hypoglossal nerve', metin: 'C1 fibres join XII at the level of the atlas and reach geniohyoid and thyrohyoid with it. [[K5 s. 156–157]]' },
        { x: 515, y: 397, ad: 'Descending branch of the hypoglossal nerve', metin: 'Fibres of cervical origin run in this limb of the loop, and the nerve to the anterior belly of omohyoid arises from it. [[K5 s. 157]]' },
        { x: 684, y: 497, ad: 'Descending cervical branch', metin: 'Fibres from C2 and C3 pass downwards to join the descending branch of the hypoglossal nerve. [[K5 s. 157]]' },
        { x: 532, y: 663, ad: 'Ansa cervicalis', metin: 'From the union on the sheath arise branches to sternohyoid, sternothyroid and the posterior belly of omohyoid. [[K5 s. 157]]' }
      ]
    }]
  });

  VIZ.an04a_deri = (el) => SEKIL.cizim(el, {
    baslik: 'Superficial neck',
    giris: 'Follow the branches emerging from the posterior border of the muscle towards the ear, the front of the neck and the clavicle. [[K5 s. 157–159]]',
    gorunumler: [{
      ad: 'Superficial neck', resim: '../img/anatomi/04a-deri.webp', en: 1024, boy: 1072,
      noktalar: [
        { x: 425, y: 635, ad: 'Sternocleidomastoid', metin: 'The posterior border of the muscle is the surface landmark used to find where the superficial plexus branches emerge. [[K5 s. 158–159]]' },
        { x: 602, y: 356, ad: 'Lesser occipital nerve', metin: 'The branch running along the posterior border reaches above and behind the mastoid, which helps to distinguish it from the greater occipital nerve that reaches the vertex. [[K5 s. 153]] [[K5 s. 157]]' },
        { x: 507, y: 369, ad: 'Great auricular nerve', metin: 'The branch crosses the muscle towards the angle of the mandible and supplies the skin of the ear and the skin over the mastoid, parotid gland and masseter. [[K5 s. 158]]' },
        { x: 443, y: 550, ad: 'Anterior cutaneous nerve of the neck', metin: 'Where the horizontal branch crosses the external jugular vein, the nerve lies deep to the vein. [[K5 s. 158]]' },
        { x: 515, y: 750, ad: 'Supraclavicular nerves', metin: 'Follow the medial, intermediate and lateral branches of the descending common trunk as they cross the clavicle. [[K5 s. 158–159]]' }
      ]
    }]
  });

  VIZ.an04a_blok = (el) => SEKIL.cizim(el, {
    baslik: 'Surface projection of deep targets',
    giris: 'Start at the tip of the mastoid and find the transverse processes of C2, C3 and C4 in turn. [[K5 s. 159–160]]',
    gorunumler: [{
      ad: 'Surface projection of deep targets', resim: '../img/anatomi/04a-blok.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 589, y: 141, ad: 'Mastoid tip', metin: 'This is the upper reference point; the transverse process of C2 is sought about 1.5–2.0 cm distal to it. [[K5 s. 159–160]]' },
        { x: 586, y: 282, ad: 'Transverse process of C2', metin: 'This is the uppermost bony target of the three deep block levels. [[K5 s. 159–160]]' },
        { x: 594, y: 389, ad: 'Transverse process of C3', metin: 'After finding the midpoint between mastoid and clavicle, locate the midpoint between the C2 and C4 marks. [[K5 s. 159–160]]' },
        { x: 599, y: 502, ad: 'Transverse process of C4', metin: 'The fourth cervical transverse process lies approximately halfway between the mastoid and the clavicle. [[K5 s. 159–160]]' },
        { x: 236, y: 640, ad: 'Cricoid cartilage', metin: 'The transverse process of C6, the lower end of the reference line drawn from the mastoid, lies at the level of the cricoid. [[K5 s. 159]]' },
        { x: 563, y: 835, ad: 'Clavicle', metin: 'This is the lower landmark used for the surface projection of C4. [[K5 s. 159–160]]' },
        { x: 461, y: 745, ad: 'Phrenic nerve', metin: 'The nerve lies in front of scalenus anterior, and its involvement in a deep block explains why bilateral blocks are avoided. [[K5 s. 159]] [[K5 s. 164]]' }
      ]
    }]
  });

  VIZ.an04a_stellat = (el) => SEKIL.cizim(el, {
    baslik: 'Root of the neck',
    giris: 'Examine the relations of the ganglion to the vertebral vessels and the first rib. [[K5 s. 161]]',
    gorunumler: [{
      ad: 'Root of the neck', resim: '../img/anatomi/04a-stellat.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 563, y: 297, ad: 'Stellate ganglion', metin: 'When the inferior cervical and first thoracic ganglia fuse, the sympathetic pathways to the head and neck and to the upper limb lie close together here. [[K5 s. 161]]' },
        { x: 520, y: 120, ad: 'Vertebral vessels', metin: 'Find the vessels lying in front of the inferior cervical ganglion. [[K5 s. 161]]' },
        { x: 335, y: 369, ad: 'Subclavian artery', metin: 'The upper border of a high-arching artery may lie immediately in front of the inferior cervical ganglion. [[K5 s. 161]]' },
        { x: 553, y: 486, ad: 'First rib', metin: 'The thoracic ganglion rests on the neck of the first rib. The pleura lies anterior to the ganglion. [[K5 s. 161]]' },
        { x: 573, y: 166, ad: 'Cervical sympathetic chain', metin: 'The inferior and middle cervical ganglia are connected through the chain and through the ansa subclavia. [[K5 s. 161]]' }
      ]
    }]
  });

  VIZ.an04a_horner = (el) => SEKIL.cizim(el, {
    baslik: 'Left-sided signs of Horner syndrome',
    giris: 'On the patient’s left, the right of the image, look for miosis together with partial ptosis. [[K5 s. 161–163]]',
    gorunumler: [{
      ad: 'Left-sided signs of Horner syndrome', resim: '../img/anatomi/04a-horner.webp', en: 1024, boy: 478,
      noktalar: [
        { x: 735, y: 233, ad: 'Left pupil', metin: 'Failure of sympathetic input to reach the pupillary dilator explains the small pupil. [[K5 s. 161]]' },
        { x: 788, y: 215, ad: 'Left upper eyelid', metin: 'Drooping of the upper eyelid is another sign of sympathetic loss on the same side. [[K5 s. 161–163]]' },
        { x: 289, y: 228, ad: 'Opposite pupil', metin: 'After a unilateral stellate block, comparing the two eyes makes the miosis on the affected side obvious. [[K5 s. 161–163]]' }
      ]
    }]
  });

  VIZ.an04a_frenik = (el) => SEKIL.cizim(el, {
    baslik: 'Mediastinum from the front',
    giris: 'On the right, trace the venous structures adjacent to the nerve. On the left, follow the aortic arch and the pericardium over the left ventricle. [[K5 s. 165]]',
    gorunumler: [{
      ad: 'Mediastinum from the front', resim: '../img/anatomi/04a-frenik.webp', en: 1024, boy: 1077,
      noktalar: [
        { x: 334, y: 445, ad: 'Right phrenic nerve', metin: 'The nerve on the left of the image descends lateral to the superior vena cava, covered externally by the mediastinal pleura. [[K5 s. 165]]' },
        { x: 273, y: 691, ad: 'Relation to the right atrium', metin: 'The nerve passes lateral to the right atrium and is separated from it by pericardium. [[K5 s. 165]]' },
        { x: 305, y: 858, ad: 'Diaphragmatic entry of the right phrenic nerve', metin: 'Take the caval opening as the reference; the main phrenic trunk pierces the central tendon just lateral to it. [[K5 s. 165]]' },
        { x: 632, y: 323, ad: 'Left phrenic nerve', metin: 'The longer, more oblique left nerve crosses the aortic arch in front of the vagus. [[K5 s. 165]]' },
        { x: 734, y: 660, ad: 'Left pericardial surface', metin: 'Passing in front of the lung root, the nerve runs along the pericardium covering the left ventricle towards the diaphragm. [[K5 s. 165]]' },
        { x: 809, y: 863, ad: 'Diaphragmatic entry of the left phrenic nerve', metin: 'The nerve passes 1 cm lateral to the attachment of the fibrous pericardium and is distributed to the muscle from its abdominal surface. [[K5 s. 165]]' }
      ]
    }]
  });
})();
