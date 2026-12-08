(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an06e_farenks = (el) => SEKIL.cizim(el, {
    baslik: 'Stylopharyngeus and the pharyngeal wall', giris: 'Select a number to examine the relations.',
    gorunumler: [
      { ad: 'Pharynx from the side', resim: '../img/anatomi/06e-farenks.webp', en: 1024, boy: 936,
        noktalar: [
          { x: 313, y: 285, ad: 'Styloid process', metin: 'After leaving the jugular foramen, IX runs deep to the styloid process and the muscles attached to it. [[K5 s. 282]]' },
          { x: 401, y: 446, ad: 'Stylopharyngeus', metin: 'IX crosses and supplies this muscle, which develops from the third branchial arch. [[K5 s. 281–282]]' },
          { x: 459, y: 425, ad: 'Glossopharyngeal nerve', metin: 'Follow the yellow branch between the two constrictors. [[K5 s. 282]] Here the nerve enters the pharynx and is distributed to the tongue base, tonsil and pharyngeal mucosa. [[K5 s. 282]]' },
          { x: 477, y: 329, ad: 'Superior constrictor', metin: 'This is the muscle above the gap where IX enters the pharynx. [[K5 s. 282]]' },
          { x: 469, y: 514, ad: 'Middle constrictor', metin: 'It lies below the entry gap of IX, and the pharyngeal branch of the vagus joins the plexus on this muscle. [[K5 s. 282]] [[K5 s. 288]]' },
        ],
      },
      { ad: 'Jugular foramen', resim: '../img/anatomi/06e-foramen.webp', en: 1024, boy: 512,
        noktalar: [
          { x: 200, y: 275, ad: 'Inferior petrosal sinus', metin: 'The left end of the picture is anterior, and this venous sinus lies in front of the nerves. [[K5 s. 285]]' },
          { x: 310, y: 260, ad: 'IX', metin: 'It is the most anterior nerve, in its own separate dural sheath. [[K5 s. 281]] [[K5 s. 285]]' },
          { x: 408, y: 266, ad: 'X', metin: 'The vagus passes behind IX and in front of XI. [[K5 s. 285]]' },
          { x: 467, y: 271, ad: 'XI', metin: 'The accessory nerve lies in the same sheath as the vagus. [[K5 s. 285]]' },
          { x: 689, y: 216, ad: 'Jugular vein', metin: 'The venous compartment seen most posteriorly in the section continues as the internal jugular vein. [[K5 s. 285]]' },
        ],
      },
    ],
  });

  VIZ.an06e_karotis = (el) => SEKIL.cizim(el, {
    baslik: 'Deep aspect of the carotid bifurcation', giris: 'Select a number to examine the relations.',
    gorunumler: [
      { ad: 'Carotid bifurcation', resim: '../img/anatomi/06e-karotis.webp', en: 1024, boy: 1536,
        noktalar: [
          { x: 409, y: 655, ad: 'Carotid sinus', metin: 'Find the part where the lumen widens at the origin of the internal carotid. [[K5 s. 283]] The thin arterial wall receives dense glossopharyngeal innervation. [[K5 s. 283]]' },
          { x: 495, y: 777, ad: 'Carotid body', metin: 'The rich sinusoidal blood supply of the small oval structure deep to the bifurcation allows changes in the chemical composition of the blood to be monitored. [[K5 s. 283]]' },
          { x: 409, y: 392, ad: 'Carotid branch of IX', metin: 'This branch, descending along the internal carotid, carries the reflex afferents of both the sinus and the body. [[K5 s. 282–283]]' },
          { x: 488, y: 1100, ad: 'Common carotid', metin: 'Follow the bifurcation of the vessel from below to reach the site of the carotid body. [[K5 s. 283]]' },
        ],
      },
      { ad: 'Bony landmarks for the block', resim: '../img/anatomi/06e-stiloid.webp', en: 1024, boy: 683,
        noktalar: [
          { x: 182, y: 306, ad: 'Mastoid process', metin: 'The surface line described for the block joins this process to the angle of the mandible. [[K5 s. 283]]' },
          { x: 391, y: 516, ad: 'Angle of the mandible', metin: 'The skin entry point is the midpoint of the line joining the two bony landmarks. [[K5 s. 283]]' },
          { x: 302, y: 344, ad: 'Styloid process', metin: 'The styloid process is the deep landmark; with the needle advanced perpendicular to the skin, the process is expected to be reached within 3 cm. [[K5 s. 283]]' },
        ],
      },
    ],
  });

  VIZ.an06e_boyun = (el) => SEKIL.cizim(el, {
    baslik: 'Find the vagus in the carotid sheath', giris: 'Select a number to examine the relations.',
    gorunumler: [
      { ad: 'Cross-section of the neck', resim: '../img/anatomi/06e-boyun.webp', en: 1024, boy: 683,
        noktalar: [
          { x: 334, y: 318, ad: 'Common carotid', metin: 'In the lower part of the neck, the artery next to the vagus is the common carotid, and higher up the internal carotid takes its place. [[K5 s. 285]]' },
          { x: 630, y: 311, ad: 'Internal jugular vein', metin: 'You can trace the same vein alongside the vagus in both the upper and lower neck. [[K5 s. 285]]' },
          { x: 453, y: 408, ad: 'Vagus', metin: 'In the section the front is at the top, and the yellow nerve lies between the artery and the vein, towards the back. [[K5 s. 285]]' },
          { x: 496, y: 482, ad: 'Cervical sympathetic chain', metin: 'Find separately the sympathetic chain behind the sheath and the vagus within the sheath. [[K5 s. 285]]' },
        ],
      },
    ],
  });

  VIZ.an06e_toraks = (el) => SEKIL.cizim(el, {
    baslik: 'Thoracic inlet and aortic arch from the front', giris: 'Select a number to examine the relations.',
    gorunumler: [
      { ad: 'Mediastinum from the front', resim: '../img/anatomi/06e-toraks.webp', en: 1024, boy: 936,
        noktalar: [
          { x: 329, y: 432, ad: 'Right recurrent branch', metin: 'The patient’s right is on the left of the picture. [[K5 s. 285–286]] The right vagus crosses the first part of the subclavian and gives off the recurrent branch at its inferior border. [[K5 s. 285–286]]' },
          { x: 274, y: 390, ad: 'Right subclavian artery', metin: 'Find the artery around which the right recurrent laryngeal nerve loops at the root of the neck. [[K5 s. 285–286]]' },
          { x: 609, y: 715, ad: 'Left recurrent branch', metin: 'Because the recurrent branch of the left vagus arises at the inferior border of the aortic arch, it lies lower than the turn on the right. [[K5 s. 285–286]]' },
          { x: 539, y: 650, ad: 'Aortic arch', metin: 'The point where the left vagus crosses the arch lies more laterally and posteriorly than the crossing of the phrenic nerve. [[K5 s. 286]]' },
          { x: 507, y: 373, ad: 'Trachea', metin: 'After passing into the thorax behind the brachiocephalic vein, the right vagus runs along the side of the trachea. [[K5 s. 285]]' },
        ],
      },
    ],
  });

  VIZ.an06e_mide = (el) => SEKIL.cizim(el, {
    baslik: 'Anterior vagus at the cardia and lesser curvature', giris: 'Select a number to examine the relations.',
    gorunumler: [
      { ad: 'Anterior surface of the stomach', resim: '../img/anatomi/06e-mide.webp', en: 1024, boy: 936,
        noktalar: [
          { x: 498, y: 204, ad: 'Anterior vagus', metin: 'The trunk lies close to the anterior surface of the oesophagus and contains fibres from both vagi. [[K5 s. 286–287]]' },
          { x: 535, y: 385, ad: 'Branches to the gastric cardia', metin: 'Branches pass from the anterior vagus to the gastric cardia. [[K5 s. 287]]' },
          { x: 474, y: 643, ad: 'Lesser curvature', metin: 'The gastric branches of the anterior trunk also reach the lesser curvature. [[K5 s. 287]]' },
          { x: 408, y: 400, ad: 'Hepatic branch', metin: 'The large hepatic branch of the anterior vagus gives off the branch to the pylorus and antrum. [[K5 s. 287]]' },
        ],
      },
    ],
  });

  VIZ.an06e_aksesuar = (el) => SEKIL.cizim(el, {
    baslik: 'Surface anatomy from tragus to trapezius', giris: 'Select a number to examine the relations.',
    gorunumler: [
      { ad: 'Side of the neck', resim: '../img/anatomi/06e-aksesuar.webp', en: 1024, boy: 936,
        noktalar: [
          { x: 479, y: 115, ad: 'Tragus', metin: 'When drawing the surface projection of XI, start from this landmark at the top. [[K5 s. 290]]' },
          { x: 425, y: 451, ad: 'Sternocleidomastoid', metin: 'XI pierces and supplies this muscle, and the junction of the upper and middle thirds of the posterior border is the surface landmark of the nerve. [[K5 s. 290]]' },
          { x: 575, y: 478, ad: 'Accessory nerve', metin: 'The nerve crossing the posterior triangle may be damaged during cervical lymph node dissection. [[K5 s. 290]]' },
          { x: 710, y: 598, ad: 'Trapezius', metin: 'The nerve reaches the anterior border of the muscle and enters its deep surface. [[K5 s. 290]]' },
          { x: 606, y: 775, ad: 'Clavicle', metin: 'The surface landmark on the anterior border of trapezius is about 5 cm above the clavicle. [[K5 s. 290]]' },
        ],
      },
    ],
  });

  VIZ.an06e_dil = (el) => SEKIL.cizim(el, {
    baslik: 'The hypoglossal nerve in the floor of the mouth', giris: 'Select a number to examine the relations.',
    gorunumler: [
      { ad: 'Floor of the mouth', resim: '../img/anatomi/06e-dil.webp', en: 1024, boy: 683,
        noktalar: [
          { x: 576, y: 411, ad: 'Hypoglossal nerve', metin: 'XII runs forwards and upwards over hyoglossus, then passes onto genioglossus to supply the tongue muscles. [[K5 s. 290]]' },
          { x: 589, y: 326, ad: 'Hyoglossus', metin: 'On hyoglossus, XII lies next to the deep surface of the submandibular gland. [[K5 s. 290]]' },
          { x: 324, y: 328, ad: 'Genioglossus', metin: 'When following the terminal distribution of XII, find this muscle after hyoglossus. [[K5 s. 290]]' },
          { x: 853, y: 299, ad: 'Submandibular gland', metin: 'After passing between the gland and hyoglossus, XII lies inferior to the submandibular duct and the lingual nerve. [[K5 s. 290]]' },
        ],
      },
    ],
  });
})();
