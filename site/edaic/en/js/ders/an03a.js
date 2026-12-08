(() => {
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  const cizimler = {
    servikal: { baslik: 'Typical cervical vertebra · from above', giris: 'Find the body in front and the bifid spinous process behind. [[K5 s. 109–111]]', noktalar: [
      nokta(506, 122, 'Body', 'The typical cervical body is small and flat. [[K5 s. 109]]'),
      nokta(504, 331, 'Vertebral foramen', 'The wide central opening is roughly triangular. [[K5 s. 109]]'),
      nokta(779, 179, 'Foramen transversarium', 'The opening for the vertebral vessels lies within the transverse process. [[K5 s. 109]]'),
      nokta(883, 97, 'Anterior tubercle', 'It lies at the lateral end of the anterior root. [[K5 s. 109]]'),
      nokta(862, 185, 'Costotransverse bar', 'This bony bridge connects the two roots lateral to the foramen. [[K5 s. 109]]'),
      nokta(912, 264, 'Posterior tubercle', 'It marks the lateral end of the posterior root. [[K5 s. 109]]'),
      nokta(276, 352, 'Superior articular facet', 'The superior facet of the articular pillar, between pedicle and lamina, faces upwards and backwards. [[K5 s. 109]]'),
      nokta(389, 439, 'Lamina', 'The articular facets lie on the articular pillar between the pedicle and the lamina. [[K5 s. 109]]'),
      nokta(460, 613, 'Bifid spinous process', 'The spinous processes of typical cervical vertebrae are short and bifid. [[K5 s. 110]]')
    ] },
    atlas: { baslik: 'Atlas · from above', giris: 'The anterior arch is at the top of the image and the posterior arch at the bottom. [[K5 s. 110–112]]', noktalar: [
      nokta(513, 89, 'Anterior tubercle', 'It lies on the anterior surface of the anterior arch. [[K5 s. 110]]'),
      nokta(419, 120, 'Anterior arch', 'The dens of C2 rests against the facet on its posterior surface. [[K5 s. 110–111]]'),
      nokta(310, 265, 'Superior articular facet', 'The markedly concave superior surface of the lateral mass articulates with the occipital condyle. [[K5 s. 110]]'),
      nokta(820, 304, 'Foramen transversarium', 'The opening in the transverse process lies on the outer side of the lateral mass. [[K5 s. 112]]'),
      nokta(932, 295, 'Transverse process', 'The long process projecting from the lateral mass has no tubercles. [[K5 s. 110]]'),
      nokta(689, 469, 'Groove for vertebral artery', 'The vertebral artery and the posterior primary ramus of C1 pass through the wide, deep groove just behind the superior facet. [[K5 s. 110]]'),
      nokta(391, 539, 'Posterior arch', 'Thick lateral masses join the anterior and posterior arches on either side. [[K5 s. 110]]'),
      nokta(512, 598, 'Posterior tubercle', 'A small tubercle takes the place of the spinous process. [[K5 s. 110]]')
    ] },
    torasik: { baslik: 'Mid-thoracic vertebra · from the side', giris: 'The body is on the left, the spinous process on the right and below. [[K5 s. 110]] [[K5 s. 114]]', noktalar: [
      nokta(207, 287, 'Body', 'The typical thoracic body is classically heart-shaped. [[K5 s. 113]]'),
      nokta(360, 208, 'Superior demifacet', 'The superior demifacet for the rib head lies at the base of the pedicle, on the upper border of the body. [[K5 s. 113]]'),
      nokta(349, 392, 'Inferior demifacet', 'The inferior demifacet lies on the lower border of the body, in front of the inferior vertebral notch. [[K5 s. 113]]'),
      nokta(436, 253, 'Pedicle', 'The pedicles pass directly backwards from the body. [[K5 s. 113–114]]'),
      nokta(425, 312, 'Inferior notch', 'The inferior notch is deep, whereas the superior notch is indistinct except in T1. [[K5 s. 114]]'),
      nokta(557, 65, 'Superior articular facet', 'The superior facet faces backwards and laterally, the inferior facet forwards and medially. [[K5 s. 114]]'),
      nokta(784, 214, 'Facet for rib tubercle', 'The facet at the tip of the large transverse process, which projects backwards and laterally, articulates with the tubercle of the rib at the same level. [[K5 s. 114]]'),
      nokta(756, 550, 'Spinous process', 'In the mid-thoracic region the long spinous process slopes caudally. [[K5 s. 114]]')
    ] },
    lomber: { baslik: 'L3 · from above', giris: 'The body is at the top of the image and the single spinous process at the bottom. [[K5 s. 114–116]]', noktalar: [
      nokta(505, 140, 'Body', 'The large lumbar body is kidney-shaped. [[K5 s. 114]]'),
      nokta(510, 355, 'Vertebral foramen', 'The roughly triangular opening is wider than the thoracic foramina and narrower than the cervical ones. [[K5 s. 114]]'),
      nokta(369, 313, 'Pedicle', 'The superior notch of the thick pedicle is shallow. [[K5 s. 114]]'),
      nokta(838, 382, 'Transverse process', 'The slender process lengthens from L1 to L3 and then shortens again; the third transverse process is the longest. [[K5 s. 114]]'),
      nokta(628, 404, 'Superior articular facet', 'The superior surface faces backwards and medially, the inferior surface forwards and laterally. [[K5 s. 115]]'),
      nokta(441, 475, 'Lamina', 'The lumbar laminae are short, broad and strong. [[K5 s. 115]]'),
      nokta(505, 591, 'Spinous process', 'The spinous process runs horizontally and is nearly rectangular. [[K5 s. 115]]')
    ] },
    egri: { dosya: 'egrilik', boy: 683, baslik: 'Development of the spinal curvatures', giris: 'In the lateral view the front is on the left. Follow the development of the cervical and lumbar curvatures. [[K5 s. 109]]', noktalar: [
      nokta(228, 284, 'Fetus', 'The fetal spine forms a single arc concave anteriorly. [[K5 s. 109]]'),
      nokta(450, 97, 'Head control · cervical lordosis', 'When the newborn can hold their head upright, a compensatory curvature, convex anteriorly, develops in the neck. [[K5 s. 109]]'),
      nokta(794, 454, 'Sitting and standing · lumbar lordosis', 'As the child learns first to sit and then to stand, an anteriorly convex curvature appears in the lumbar region. [[K5 s. 109]]')
    ] },
    isaret: { dosya: 'palpasyon', boy: 512, baslik: 'Two surface landmarks on palpation', giris: 'Examine the nape from behind, and the lumbar bodies and pelvis from the front. [[K5 s. 111]] [[K5 s. 118–119]]', noktalar: [
      nokta(256, 339, 'C7 · nuchal furrow', 'Moving down the nuchal furrow, the first prominent spinous process belongs to C7. [[K5 s. 111]]'),
      nokta(256, 408, 'T1 · level of the first rib', 'The T1 spinous process, just below C7, is the easiest to palpate. [[K5 s. 111]] [[K5 s. 114]]'),
      nokta(601, 198, 'Iliac crest · left side of the image', 'The intercristal line joining the highest points of the two crests usually crosses the body of L4. [[K5 s. 118–119]]'),
      nokta(941, 197, 'Opposite iliac crest', 'The line joining the tops of the two crests most often passes through the body of L4. [[K5 s. 118–119]]'),
      nokta(747, 145, 'Body of L3', 'The space just above the intercristal line is usually between L3 and L4. [[K5 s. 119]]'),
      nokta(791, 197, 'Body of L4', 'The usual level at which the line crosses the vertebral body is the fourth lumbar vertebra. [[K5 s. 118–119]]'),
      nokta(748, 251, 'Body of L5', 'The space just below the line is usually between L4 and L5. [[K5 s. 119]]')
    ] },
    yaklasim: { dosya: 'aralik', boy: 437, baslik: 'Slope of the spinous processes and the entry space', giris: 'Examine the direction of the spinous processes from the side and the lumbar space in flexion from behind. [[K5 s. 114–115]] [[K5 s. 117]]', noktalar: [
      nokta(224, 215, 'Mid-thoracic · cephalad direction', 'To pass between the caudally sloping spinous processes in the midline, the needle must be angled markedly towards the head. [[K5 s. 114]]'),
      nokta(328, 217, 'Lumbar disc', 'The disc lies between adjacent bodies, in front of the spinous processes. [[K5 s. 119]]'),
      nokta(611, 131, 'Lumbar · midline', 'The upper border of the horizontal lumbar spinous process makes an angle of about 90° with the body and the skin of the back. [[K5 s. 114]]'),
      nokta(824, 172, 'Flexion · widening space', 'Forward flexion widens the interlaminar window. [[K5 s. 115]] More ligamentum flavum is exposed than in extension. [[K5 s. 117]]')
    ] },
  };

  // Her kırpma özgün WebP koordinatlarını kullanır.
  const ayrintilar = {
    servikal: [{ ad: 'Transverse process', kirp: [640, 45, 360, 290], etiketler: [2, 3, 4, 5] }],
    atlas: [{ ad: 'Groove for the vertebral artery', kirp: [565, 150, 440, 390], etiketler: [3, 4, 5] }],
    torasik: [{ ad: 'Vertebral body and costal facets', kirp: [60, 99, 448, 371], etiketler: [0, 1, 2, 3, 4] }],
    lomber: [{ ad: 'Vertebral arch', kirp: [255, 225, 500, 445], etiketler: [1, 2, 4, 5, 6] }],
    egri: [{ ad: 'Head control', kirp: [300, 5, 330, 665], etiketler: [1] }],
    isaret: [
      { ad: 'Nape', kirp: [0, 0, 508, 512], etiketler: [0, 1] },
      { ad: 'Intercristal line', kirp: [515, 0, 509, 510], etiketler: [2, 3, 4, 5, 6] }
    ],
    yaklasim: [
      { ad: 'Lateral', kirp: [0, 0, 678, 437], etiketler: [0, 1, 2] },
      { ad: 'Posterior', kirp: [683, 0, 341, 434], etiketler: [3] }
    ]
  };

  function resimGoster(el, id) {
    const cizim = cizimler[id];
    const { baslik, giris, noktalar, dosya = id, boy = 683 } = cizim;
    const resim = { resim: '../img/anatomi/03a-' + dosya + '.webp', en: 1024, boy };
    const gorunumler = [{ ...resim, ad: 'Overview', noktalar }];
    for (const { ad, kirp, etiketler } of ayrintilar[id]) {
      gorunumler.push({ ...resim, ad, kirp, noktalar: etiketler.map(i => noktalar[i]) });
    }
    return SEKIL.cizim(el, { baslik, giris, gorunumler });
  }
  VIZ.an03a_servikal = (el) => resimGoster(el, 'servikal');
  VIZ.an03a_atlas = (el) => resimGoster(el, 'atlas');
  VIZ.an03a_torasik = (el) => resimGoster(el, 'torasik');
  VIZ.an03a_lomber = (el) => resimGoster(el, 'lomber');
  VIZ.an03a_egri = (el) => resimGoster(el, 'egri');
  VIZ.an03a_isaret = (el) => resimGoster(el, 'isaret');
  VIZ.an03a_yaklasim = (el) => resimGoster(el, 'yaklasim');

  VIZ.an03a_katman = (el) => {
    const konumlar = [ [699, 245], [683, 212], [659, 265], [610, 245], [520, 249], [462, 246] ];
    const noktalar = SAYFALAR['dersler/anatomi/03a'].katmanlar.map((katman, i) => ({
      ...katman, x: konumlar[i][0], y: konumlar[i][1]
    }));
    const resim = { resim: '../img/klinik/18b-epidural.webp', en: 1024, boy: 765, noktalar };
    return SEKIL.cizim(el, {
      baslik: 'Lumbar midline · sagittal section',
      giris: 'The skin of the back is on the right. Follow the tissues between two spinous processes from superficial to deep. [[K5 s. 119]]',
      gorunumler: [
        { ...resim, ad: 'Posterior tissues', kirp: [427, 133, 303, 215] },
        { ...resim, ad: 'Whole section', kirp: [164, 130, 580, 222] }
      ]
    });
  };
})();
