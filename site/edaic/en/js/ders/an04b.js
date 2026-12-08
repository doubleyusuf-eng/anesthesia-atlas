(() => {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  function gorunum(ad, dosya, boy, noktalar, kirp) {
    return { ad, resim: '../img/anatomi/04b-' + dosya + '.webp', en: 1024, boy, noktalar, kirp };
  }

  VIZ.an04b_kok = el => SEKIL.cizim(el, {
    baslik: 'From roots to trunks',
    giris: 'Follow the roots outwards from the spine. C7 continues alone as the middle trunk. [[K5 s. 165–166]]',
    gorunumler: [
      gorunum('Two unions', 'kok-trunkus', 683, [
        nokta(710, 104, 'C5 root', 'The uppermost root unites with C6. [[K5 s. 166]]'),
        nokta(720, 189, 'C6 root', 'C6 unites with C5 to form the upper trunk. [[K5 s. 166]]'),
        nokta(698, 377, 'C7 root', 'It continues as the middle trunk without joining another root. [[K5 s. 166]]'),
        nokta(704, 483, 'C8 root', 'C8 unites with the contribution from T1. [[K5 s. 166]]'),
        nokta(706, 582, 'T1 contribution', 'Most of the anterior ramus of T1 joins the lower trunk. [[K5 s. 165–166]]'),
        nokta(246, 285, 'Upper trunk', 'Carries fibres from C5 and C6. [[K5 s. 166]]'),
        nokta(246, 365, 'Middle trunk', 'Its only source is C7. [[K5 s. 166]]'),
        nokta(246, 437, 'Lower trunk', 'The C8 and T1 roots unite to form the lower trunk. [[K5 s. 166]]')
      ]),
      gorunum('Root of the neck', 'kok', 936, [
        nokta(580, 178, 'C5 root', 'C5 passes behind the transverse foramen and enters the groove between the tubercles. [[K5 s. 165]]'),
        nokta(574, 269, 'C6 root', 'C6 is the second root to join the upper trunk. [[K5 s. 166]]'),
        nokta(469, 340, 'Upper trunk', 'C5 and C6 unite here. The suprascapular nerve to the shoulder joint arises from this trunk. [[K5 s. 166]] [[K5 s. 171]]'),
        nokta(557, 402, 'C7 root', 'C7 continues as the middle trunk. [[K5 s. 166]]'),
        nokta(537, 525, 'C8 root', 'C8 unites with T1 to form the lower trunk. [[K5 s. 166]]'),
        nokta(515, 625, 'T1 contribution', 'Most of the anterior ramus of T1 joins the lower trunk. [[K5 s. 165–166]]')
      ])
    ]
  });

  VIZ.an04b_oluk = el => SEKIL.cizim(el, {
    baslik: 'Interscalene gap at the C6 level',
    giris: 'Anterior is at the top and the vertebra is on the left. Identify the nerves in cross-section between the facing surfaces of the muscles. [[K5 s. 166–167]] [[K5 s. 171–172]]',
    gorunumler: [
      gorunum('Cross-section', 'oluk', 683, [
        nokta(348, 159, 'Scalenus anterior', 'The anterior fascial layer covers the posterior surface of this muscle. [[K5 s. 166]]'),
        nokta(685, 483, 'Scalenus medius', 'The posterior fascial layer covers the anterior surface of this muscle. [[K5 s. 166]]'),
        nokta(557, 297, 'Nerves in the gap', 'The roots and proximal trunks run in the fatty connective tissue between the scalene muscles. [[K5 s. 166]] [[K5 s. 172]]'),
        nokta(363, 333, 'Anterior fascial layer', 'Begins at the anterior tubercle and bounds the gap anteriorly. [[K5 s. 166]]'),
        nokta(672, 280, 'Posterior fascial layer', 'Begins at the posterior tubercle. Laterally the two layers continue as the plexus sheath. [[K5 s. 166]]'),
        nokta(201, 384, 'Transverse foramen', 'The vertebral vessels pass through this opening. [[K5 s. 165]]')
      ])
    ]
  });

  VIZ.an04b_kosta = el => SEKIL.cizim(el, {
    baslik: 'From the root of the neck to the first rib',
    giris: 'The upper and middle trunks pass above the artery and the lower trunk behind it. [[K5 s. 169]]',
    gorunumler: [
      gorunum('From the neck to the shoulder', 'kosta-bolge', 683, [
        nokta(485, 341, 'Plexus trunks', 'The three trunks emerging from the scalene gap pass downwards and laterally and cross the first rib. [[K5 s. 168–169]]'),
        nokta(691, 309, 'Scalenus anterior', 'The muscle attachment shows the link between the interscalene groove in the neck and the first rib. [[K5 s. 173]]'),
        nokta(582, 354, 'Subclavian artery', 'The upper and middle trunks stay above the artery at the first rib. [[K5 s. 169]]'),
        nokta(725, 403, 'Subclavian vein', 'At the root of the neck the subclavian vessels lie next to the plexus. [[K5 s. 167]]'),
        nokta(613, 460, 'First rib', 'The trunks divide into anterior and posterior divisions at the lateral border of the rib. [[K5 s. 168–169]]'),
        nokta(622, 563, 'Pleura', 'Every periclavicular approach carries a risk of pleural puncture and pneumothorax. [[K5 s. 173]]')
      ]),
      gorunum('Relations of the rib', 'kosta', 683, [
        nokta(350, 189, 'Upper and middle trunks', 'They stay above the artery as they cross the first rib. [[K5 s. 169]]'),
        nokta(465, 216, 'Subclavian artery', 'It crosses the first rib together with the plexus. [[K5 s. 169]]'),
        nokta(412, 272, 'Lower trunk', 'It contacts the rib behind the artery and may leave a groove there. [[K5 s. 169]]'),
        nokta(649, 155, 'Scalenus anterior', 'The attachment of the muscle to the first rib is found by following the interscalene groove downwards. [[K5 s. 173]]'),
        nokta(827, 330, 'Subclavian vein', 'In the perivascular approach the vessels lie close to the plexus. [[K5 s. 167]] [[K5 s. 173]]'),
        nokta(550, 506, 'First rib', 'K5 describes it as the bony backstop of the perivascular approach. [[K5 s. 173]]'),
        nokta(409, 371, 'Pleura', 'Pleural puncture can cause pneumothorax in periclavicular approaches. [[K5 s. 173]]')
      ])
    ]
  });

  VIZ.an04b_kord = el => SEKIL.cizim(el, {
    baslik: 'Cords around the axillary artery and formation of the median nerve',
    giris: 'Name the cords by their relation to the artery behind pectoralis minor. In the dissection, follow the two heads of the median nerve. [[K5 s. 168–170]]',
    gorunumler: [
      gorunum('Cross-section of the cords', 'kord-kesit', 683, [
        nokta(469, 320, 'Axillary artery', 'The artery is the reference for describing the position of the three cords behind pectoralis minor. [[K5 s. 169]]'),
        nokta(297, 349, 'Lateral cord', 'The anterior divisions of the upper and middle trunks unite in this cord lateral to the artery. [[K5 s. 168–169]]'),
        nokta(466, 500, 'Posterior cord', 'The cord carrying the posterior divisions of the three trunks lies behind the artery. [[K5 s. 168–169]]'),
        nokta(646, 362, 'Medial cord', 'The anterior division of the lower trunk runs medial to the artery at this level. [[K5 s. 168–169]]'),
        nokta(551, 163, 'Pectoralis minor', 'The muscle lies anteriorly in this cross-section. Behind it, the cords occupy the positions that give them their names. [[K5 s. 169]]')
      ]),
      gorunum('Heads of the median nerve', 'kord', 683, [
        nokta(622, 301, 'Pectoralis minor', 'At the lateral border of the muscle the lateral and medial cords each contribute one head to the median nerve. [[K5 s. 168]]'),
        nokta(441, 341, 'Axillary artery', 'The lateral and medial cords each contribute one head to the median nerve. [[K5 s. 168]]'),
        nokta(389, 342, 'Lateral head', 'The head from the lateral cord carries C6–C7 fibres. [[K5 s. 169]]'),
        nokta(512, 397, 'Medial head', 'The head from the medial cord carries C8 and T1 fibres. [[K5 s. 170]]'),
        nokta(436, 562, 'Median nerve', 'The two heads unite into a single nerve. [[K5 s. 168]]')
      ], [120, 75, 620, 603])
    ]
  });

  VIZ.an04b_aksilla = el => SEKIL.cizim(el, {
    baslik: 'Surface and dissection views of the axillary region',
    giris: 'Find the axilla with the arm at a right angle to the trunk. In the dissection, follow the nerves running with the artery and the branch that leaves proximally. [[K5 s. 173–174]]',
    gorunumler: [
      gorunum('Arm position', 'aksilla-pozisyon', 512, [
        nokta(250, 167, 'Abducted arm', 'In the K5 description of the axillary approach the arm is at 90° to the trunk. [[K5 s. 174]]'),
        nokta(489, 166, 'Artery in the upper axilla', 'The axillary artery pulse is sought in the upper part of the axilla. [[K5 s. 174]]')
      ]),
      gorunum('Course of the nerves', 'aksilla', 683, [
        nokta(618, 324, 'Axillary artery', 'In the upper axilla it runs along the humerus with the terminal nerves. [[K5 s. 173]]'),
        nokta(472, 368, 'Axillary vein', 'The vein also runs with the nerves at this level. [[K5 s. 173]]'),
        nokta(386, 411, 'Median, ulnar and radial nerves', 'The three terminal nerves targeted by the axillary approach lie in this bundle. [[K5 s. 173]]'),
        nokta(329, 290, 'Musculocutaneous nerve', 'It usually leaves the plexus above this point, so it is often blocked separately. [[K5 s. 174]]')
      ], [130, 143, 755, 433])
    ]
  });
})();
