(function () {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.an01c_iskelet = (el) => SEKIL.cizim(el, {
    baslik: 'Anterior and posterior surfaces of the laryngeal skeleton',
    giris: 'From the front, find the ligament between the thyroid and the cricoid; from behind, find the pair of arytenoids sitting on the cricoid. [[K5 s. 25–26]]',
    gorunumler: [{ ad: 'Anterior view', resim: '../img/anatomi/01c-on.webp', en: 1024, boy: 1024, noktalar: [
      nokta(505, 167, 'Body of the hyoid', 'The hyoid is the upper attachment of the thyrohyoid membrane. [[K5 s. 26]]'),
      nokta(653, 243, 'Thyrohyoid membrane', 'The internal laryngeal branch and the superior laryngeal vessels pierce this membrane together. [[K5 s. 26]]'),
      nokta(508, 380, 'Thyroid notch', 'This is the midline indentation above, where the two laminae diverge. [[K5 s. 24]]'),
      nokta(377, 484, 'Thyroid lamina', 'The two laminae join in front to form the shield-shaped thyroid cartilage. [[K5 s. 24]]'),
      nokta(506, 660, 'Cricothyroid ligament', 'This soft area between the lower border of the thyroid and the cricoid arch can be palpated at the front of the neck. [[K5 s. 29–30]]'),
      nokta(535, 753, 'Cricoid arch', 'The narrow arch in front continues into a broad lamina behind. [[K5 s. 25]]'),
      nokta(473, 820, 'Cricotracheal ligament', 'It connects the cricoid to the first tracheal ring. [[K5 s. 26]]'),
      nokta(541, 873, 'First tracheal ring', 'The ring is palpated below the cricoid, and the interspace below it is often used for percutaneous entry. [[K5 s. 33]]'),
    ] }, { ad: 'Posterior view', resim: '../img/anatomi/01c-arka.webp', en: 1024, boy: 936, noktalar: [
      nokta(506, 170, 'Epiglottis', 'Its free end, directed upwards and backwards, lies over the inlet. [[K5 s. 25]]'),
      nokta(842, 109, 'Superior horn of the thyroid', 'The upper end of the posterior border of each lamina forms a horn. [[K5 s. 25]]'),
      nokta(358, 344, 'Corniculate cartilage', 'This is the small nodule on the apex of the arytenoid pyramid. [[K5 s. 26]]'),
      nokta(656, 442, 'Arytenoid cartilage', 'The base of the pyramid sits on the upper lateral part of the cricoid lamina. [[K5 s. 25]]'),
      nokta(264, 461, 'Lateral muscular process', 'This is the lateral projection to which the posterior and lateral cricoarytenoid muscles attach. [[K5 s. 25]]'),
      nokta(486, 686, 'Cricoid lamina', 'The quadrangular lamina on the back of the cricoid has an articular surface for each arytenoid. [[K5 s. 25]]'),
      nokta(780, 730, 'Inferior horn of the thyroid', 'The facet on the inner surface of the inferior horn articulates with the cricoid. [[K5 s. 25]]'),
    ] }],
  });

  VIZ.an01c_glottis = (el) => SEKIL.cizim(el, {
    baslik: 'Laryngoscopic view, anterior side at the top',
    giris: 'Identify where the cords meet anteriorly and where their posterior ends remain separate. [[K5 s. 39]]',
    gorunumler: [{ ad: 'Superior view', resim: '../img/anatomi/01c-glottis.webp', en: 1024, boy: 1024, noktalar: [
      nokta(340, 72, 'Base of the tongue', 'The base of the tongue is one of the first structures seen at laryngoscopy. [[K5 s. 39]]'),
      nokta(691, 178, 'Vallecula', 'This is one of the pouches on either side of the median glossoepiglottic fold. [[K5 s. 25]]'),
      nokta(506, 123, 'Median glossoepiglottic fold', 'This midline mucosal fold passes from the anterior surface of the epiglottis to the tongue. [[K5 s. 25]]'),
      nokta(415, 295, 'Epiglottis', 'The posterior surface of the epiglottis forms the anterior boundary of the laryngeal inlet. [[K5 s. 39]]'),
      nokta(510, 335, 'Epiglottic tubercle', 'This is the bulge in the lower part of the posterior surface of the epiglottis. [[K5 s. 25]]'),
      nokta(205, 450, 'Aryepiglottic fold', 'The lateral edge of the inlet runs from the side of the epiglottis posteromedially. [[K5 s. 39]]'),
      nokta(623, 490, 'Vestibular fold', 'The vestibular ligament lies beneath the false vocal cord. [[K5 s. 29]]'),
      nokta(404, 640, 'Vocal fold', 'The shiny cord runs from the thyroid angle in front to the vocal process of the arytenoid behind. [[K5 s. 39]]'),
      nokta(502, 579, 'Rima glottidis', 'The apex of the triangle between the cords points forwards. [[K5 s. 39]]'),
      nokta(504, 697, 'Tracheal ring', 'The upper two or three tracheal rings are visible deep to the opening. [[K5 s. 39]]'),
    ] }],
  });

  VIZ.an01c_katman = (el) => SEKIL.cizim(el, {
    baslik: 'Lateral wall of the larynx, coronal section seen from behind',
    giris: 'The laryngeal sinus divides the fibrous framework beneath the mucosa into an upper and a lower tier. [[K5 s. 29]]',
    gorunumler: [{ ad: 'Coronal section', resim: '../img/anatomi/01c-katman.webp', en: 1024, boy: 683, noktalar: [
      nokta(286, 142, 'Quadrangular membrane', 'The upper tier supports the aryepiglottic fold and the laryngeal inlet. [[K5 s. 29]]'),
      nokta(332, 254, 'Vestibular fold', 'The thickened lower edge of the quadrangular membrane is the vestibular ligament. [[K5 s. 29]] This ligament supports the false vocal cord above. [[K5 s. 29]]'),
      nokta(346, 306, 'Laryngeal sinus', 'In the larynx opened from behind, it is seen as a slit between the vestibular fold and the vocal fold. [[K5 s. 27]]'),
      nokta(663, 149, 'Saccule', 'This blind pouch extending upwards from the anterior part of the sinus lies between the vestibular fold and the inner surface of the thyroid lamina. [[K5 s. 29]]'),
      nokta(681, 345, 'Vocal fold', 'The free upper edge of the cricovocal membrane forms the vocal ligament. [[K5 s. 28–29]] The tension of the true vocal cord that this ligament supports changes during voice production. [[K5 s. 33–35]]'),
      nokta(669, 455, 'Cricovocal membrane', 'The elastic fibres of the lower tier rise from the upper border of the cricoid towards the vocal ligament. [[K5 s. 29]]'),
    ] }],
  });

  VIZ.an01c_erisim = (el) => SEKIL.cizim(el, {
    baslik: 'Cricothyroid groove and upper tracheal rings at the front of the neck',
    giris: 'Starting at the thyroid notch, go down the midline to the cricoid and then to the tracheal rings. [[K5 s. 24–26]]',
    gorunumler: [{ ad: 'Anterior dissection', resim: '../img/anatomi/01c-erisim.webp', en: 1024, boy: 1121, noktalar: [
      nokta(506, 127, 'Thyroid notch', 'This is the upper indentation where the two thyroid laminae join. [[K5 s. 24]]'),
      nokta(401, 330, 'Thyroid lamina', 'Following the lamina downwards leads to the lower border of the thyroid. [[K5 s. 24–25]]'),
      nokta(555, 504, 'Lower border of the thyroid', 'This is the upper limit of the soft groove that is palpated. [[K5 s. 29]]'),
      nokta(509, 589, 'Cricothyroid ligament', 'The groove lies over this ligament. [[K5 s. 29]] In K5\'s surgical description the incision in the ligament is widened and ventilation is provided through a small tube. [[K5 s. 30]]'),
      nokta(516, 724, 'Anterior arch of the cricoid', 'The cricoid forms the lower limit of the groove. [[K5 s. 29]]'),
      nokta(467, 863, 'First tracheal ring', 'This is the first ring palpated below the cricoid. [[K5 s. 31–33]]'),
      nokta(548, 928, 'Between the first two rings', 'This is the level commonly used for percutaneous tracheostomy. [[K5 s. 33]]'),
    ] }],
  });

  const hareketler = {
    ac: { ad: 'Abduction', kas: 'Posterior cricoarytenoid', aci: 32, kayma: 4, derinlik: 0,
      metin: 'The posterior cricoarytenoid rotates the arytenoids outwards. As the vocal processes move apart, the glottis opens. [[K5 s. 35]]' },
    kapa: { ad: 'Adduction', kas: 'Lateral cricoarytenoid and interarytenoid', aci: -23, kayma: -16, derinlik: 0,
      metin: 'The vocal processes, rotated inwards by the lateral cricoarytenoid, approach the midline. The interarytenoid helps to close the gap that remains posteriorly. [[K5 s. 35]]' },
    ger: { ad: 'Tensing', kas: 'Cricothyroid', aci: 0, kayma: 0, derinlik: 23,
      metin: 'When the cricoid lamina tilts backwards, the arytenoids on it move backwards too. The distance between the fixed anterior attachment and the vocal processes increases, and the cords are tensed. [[K5 s. 35]]' },
    gevse: { ad: 'Relaxation', kas: 'Thyroarytenoid', aci: 0, kayma: 0, derinlik: -24,
      metin: 'The thyroarytenoid draws the arytenoid forwards. As the vocal process approaches the thyroid angle, the cord shortens and relaxes. [[K5 s. 35]]' },
  };

  // Yerel çizim düzleminde ön komissür orta hatta sabittir. Her telin arka ucu
  // aynı taraftaki kıkırdağın vokal çıkıntısıyla aynı dönüşümü izler.
  function glottisModeli(hal, oran) {
    const aci = hal.aci * oran * Math.PI / 180;
    const merkezX = 27 + hal.kayma * oran;
    const merkezY = 185 + hal.derinlik * oran;
    const x = merkezX + 25 * Math.sin(aci);
    const y = merkezY - 25 * Math.cos(aci);
    const gevseme = Math.max(0, -hal.derinlik * oran) / 4;
    const duvar = '<path class="an01c-duvar" d="M0 38 Q33 50 62 107 Q87 161 72 207 Q57 228 11 218 L0 213 Z"/>'
      + `<path class="an01c-kas" d="M0 48 Q41 68 60 128 Q76 174 64 195 Q53 207 ${merkezX} ${merkezY} L${x} ${y} Z"/>`
      + [0, 1, 2, 3].map(i => `<path class="an01c-lif" d="M${8+i*2} ${59+i*2} Q${28+i*8} 109 ${merkezX+8+i*4} ${merkezY-8+i*2}"/>`).join('');
    const kivrim = `<path class="an01c-tel" d="M0 48 Q${x/2 + gevseme} ${(48+y)/2} ${x} ${y} Q${x+4} ${y+7} ${x+12} ${y+6} Q${x/2+12+gevseme} 95 0 48Z"/>`
      + `<g transform="translate(${merkezX} ${merkezY}) rotate(${hal.aci*oran})"><path class="an01c-kikirdak" d="M0 -25 Q5 -17 10 -10 L24 -2 Q25 1 17 3 L9 5 Q7 15 -4 14 Q-12 13 -11 5 Q-9 -6 0 -25Z"/><path class="an01c-faset" d="M0 -20 Q3 -6 8 -3 L0 9 Q-7 8 -6 3Z"/></g>`;
    // Koyu lümen, iki kıvrımın serbest kenarları ve arka duvarla sınırlıdır.
    const bosluk = `M0 48 Q${x/2+gevseme} ${(48+y)/2} ${x} ${y} L${merkezX} ${merkezY+8} Q0 ${merkezY+16} ${-merkezX} ${merkezY+8} L${-x} ${y} Q${-x/2-gevseme} ${(48+y)/2} 0 48Z`;
    return duvar + `<g transform="scale(-1 1)">${duvar}</g><path class="an01c-lumen" d="${bosluk}"/>`
      + [1, -1].map(yon => `<g transform="scale(${yon} 1)">${kivrim}</g>`).join('');
  }

  VIZ.an01c_hareket = el => SEKIL.sahne(el, {
    baslik: 'Model of vocal cord movement viewed from above', vb: [640, 275], vbDar: [360, 275],
    hareket: true, sure: 4,
    secenek: { id: 'hal', ad: 'Movement', liste: Object.entries(hareketler).map(([d, h]) => ({ d, ad: h.ad })) },
    ciz: (S, t, p) => {
      const hal = hareketler[p.hal];
      const oran = (1 + Math.cos(t * Math.PI / 2)) / 2;
      const uzaklik = S.dar ? 85 : 125;
      return [ { x: S.w/2-uzaklik, oran: 0, ad: 'Start' }, { x: S.w/2+uzaklik, oran, ad: hal.ad } ].map(g =>
        S.t(g.x, 24, g.ad, { a: 'middle', c: 'b' })
        + `<g transform="translate(${g.x} 0)">${glottisModeli(hal, g.oran)}</g>`).join('')
        + S.t(S.w/2, 259, hal.kas, { a: 'middle', c: 'k' });
    },
    metin: p => hareketler[p.hal].metin,
  });

  VIZ.an01c_dolasim = el => SEKIL.cizim(el, {
    baslik: 'Larynx and lymph nodes from the front',
    giris: 'Follow the green lymphatic pathways to the chain at the side of the neck and to the small nodes in the anterior midline. [[K5 s. 36]]',
    gorunumler: [{ ad: 'Anterior view', resim: '../img/anatomi/01c-lenf.webp', en: 1024, boy: 936, noktalar: [
      nokta(752, 182, 'Upper deep cervical nodes', 'Lymph from the supraglottic region reaches this group along the superior laryngeal vein. [[K5 s. 36]]'),
      nokta(700, 662, 'Lower deep cervical nodes', 'Lymphatic vessels below the vocal cords follow the inferior laryngeal vein to the lower part of the chain. [[K5 s. 36]]'),
      nokta(512, 570, 'Prelaryngeal node', 'This is one of the additional drainage routes for lymph from the anterior part of the lower larynx. [[K5 s. 36]]'),
      nokta(512, 744, 'Pretracheal node', 'Some of the lymph from the anterior part of the lower larynx passes to the small nodes in front of the trachea. [[K5 s. 36]]'),
    ] }],
  });

  VIZ.an01c_sinir = el => SEKIL.cizim(el, {
    baslik: 'Crossing of the inferior thyroid artery and the recurrent laryngeal nerve',
    giris: 'Follow the yellow nerve from below upwards. In this example the nerve passes behind the inferior thyroid artery. [[K5 s. 37–38]]',
    gorunumler: [{ ad: 'Thyroid bed', resim: '../img/anatomi/01c-sinir.webp', en: 1024, boy: 973, noktalar: [
      nokta(486, 866, 'Recurrent laryngeal nerve', 'As the nerve ascends in the tracheo-oesophageal groove, the lateral lobe of the thyroid covers it. [[K5 s. 37]]'),
      nokta(372, 288, 'Lateral lobe of the thyroid', 'The nerve passes through the groove covered by this lobe and lies in close relation to the inferior thyroid artery. [[K5 s. 38]]'),
      nokta(695, 612, 'Inferior thyroid artery', 'The artery reaches the gland by passing medially behind the common carotid. [[K5 s. 37]]'),
      nokta(527, 584, 'Crossing of the nerve and the artery', 'In this picture the nerve lies behind the artery. The nerve may also pass in front of the artery or between its terminal branches. On the right the three possibilities are equally likely, and on the left passing behind is more likely. [[K5 s. 37–38]]'),
    ] }],
  });

  VIZ.an01c_derece = (el) => SEKIL.cizim(el, {
    baslik: 'Cormack–Lehane grades at direct laryngoscopy',
    giris: 'The view is divided into four grades according to how much of the glottis and epiglottis can be seen. [[K5 s. 41]]',
    gorunumler: [
      ['Grade 1', [120, 74, 264, 364], nokta(251, 322, 'All structures', 'All structures are visible, including the whole of the glottic opening. [[K5 s. 41]]')],
      ['Grade 2', [636, 74, 264, 364], nokta(763, 388, 'Posterior glottis', 'Only the posterior part of the glottic opening is seen. [[K5 s. 41]]')],
      ['Grade 3', [120, 586, 264, 364], nokta(250, 715, 'Epiglottis only', 'The epiglottis is seen, and the glottis lies outside the field of view. [[K5 s. 41]]')],
      ['Grade 4', [636, 586, 264, 364], nokta(769, 798, 'No view', 'No recognisable laryngeal structure is in the field of view. [[K5 s. 41]]')],
    ].map(([ad, kirp, alan]) => ({
      ad, kirp, resim: '../img/anatomi/01c-derece.webp', en: 1024, boy: 1024, noktalar: [alan],
    })),
  });
})();
