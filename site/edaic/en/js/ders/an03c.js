(function () {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});

  VIZ.an03c_konus = el => SEKIL.cizim(el, {
    baslik:'Conus medullaris, filum terminale and cauda equina', giris:'In the posterior view, distinguish the thin central filum from the surrounding nerve roots. [[K5 s. 137–138]]',
    gorunumler:[{ad:'Posterior',resim:'../img/anatomi/03c-konus.webp',en:1024,boy:1536,noktalar:[
      nokta(510,420,'Conus medullaris','The tapering lower end of the spinal cord, which lies on average at the L1–L2 disc level in the adult. [[K5 s. 137]]'),
      nokta(510,862,'Filum terminale','The glistening thread that continues downwards from the tip of the conus consists mainly of pia. [[K5 s. 137]]'),
      nokta(736,860,'Cauda equina','The lumbar and sacral nerve roots descend towards their own intervertebral foramina. [[K5 s. 137]]')
    ]}]
  });
  VIZ.an03c_ventrikuller = el => SEKIL.cizim(el, {
    baslik:'Lateral view of the CSF spaces', giris:'Starting from the lateral ventricle, follow the third ventricle, the aqueduct and the fourth ventricle. [[K5 s. 136]]',
    gorunumler:[{ad:'Left oblique lateral',resim:'../img/anatomi/03c-ventrikuller.webp',en:1024,boy:683,noktalar:[
      nokta(402,62,'Lateral ventricle','The choroid plexus of the lateral ventricle takes part in CSF production. [[K5 s. 136]]'),
      nokta(350,276,'Third ventricle','Fluid from the lateral ventricles passes into this cavity through the foramina of Monro. [[K5 s. 136]]'),
      nokta(570,402,'Aqueduct','The channel that connects the third and fourth ventricles. [[K5 s. 136]]'),
      nokta(601,524,'Fourth ventricle','From here, CSF enters the subarachnoid space through the median foramen of Magendie and the lateral foramina of Luschka. [[K5 s. 136]]')
    ]}]
  });

  const meninks = { ad:'Canal opened from behind', resim:'../img/anatomi/03c-meninks.webp', en:1024, boy:1229 };
  VIZ.an03c_katman = el => SEKIL.cizim(el, {
    baslik:'From the posterior wall of the vertebral canal to the spinal cord',
    giris:'In the canal opened from behind, start at the ligamentum flavum and move forwards towards the surface of the cord. [[K5 s. 130–132]]',
    gorunumler:[{...meninks, noktalar:[
      nokta(513,103,'Ligamentum flavum','Together with the laminae it forms the posterior boundary of the epidural space. [[K5 s. 132]]'),
      nokta(516,206,'Epidural space','The fat that supports the dural sac from outside lies in this space. [[K5 s. 131]]'),
      nokta(714,455,'Dura','The fibrous sheath, lifted aside, is the continuation of the meningeal layer of the cranial dura. [[K5 s. 130–131]]'),
      nokta(456,437,'Arachnoid','The thin membrane lines the inner surface of the dura. [[K5 s. 131]] Only a thin film of serous fluid separates their facing surfaces. [[K5 s. 132]]'),
      nokta(540,533,'Subarachnoid space','CSF lies between the arachnoid and the pia. [[K5 s. 131–132]]'),
      nokta(472,818,'Pia','The vascular pia clings to the surface of the cord and dips into its fissures. [[K5 s. 131]]')
    ]}]
  });
  VIZ.an03c_epidural = el => SEKIL.cizim(el, {
    baslik:'Epidural and intrathecal targets',
    giris:'From back to front the order is ligamentum flavum, epidural space, dura, arachnoid, subarachnoid space and pia. [[K5 s. 130–132]] The numbers show the tissue targets of the two techniques. [[K5 s. 132–135]]',
    gorunumler:[{...meninks, noktalar:[
      nokta(513,103,'Resistance in the ligamentum flavum','While the Tuohy needle advances through the ligamentum flavum, continuous pressure is applied to the saline in the syringe. [[K5 s. 135]]'),
      nokta(516,206,'Loss of resistance in the epidural space','When the needle opening clears the ligament, resistance falls abruptly. [[K5 s. 135]] The fine epidural catheter is advanced outside the dura. [[K5 s. 135]]'),
      nokta(540,533,'Intrathecal target in the combined technique','The fine spinal needle passes through the Tuohy needle. [[K5 s. 135]] The intrathecal drug reaches the CSF in the subarachnoid space. [[K5 s. 132–135]]')
    ]}]
  });

  VIZ.an03c_akis = el => SEKIL.sahne(el, {
    baslik:'Pressure difference and CSF absorption at the arachnoid villus',
    vb:[640,330], vbDar:[360,390], hareket:true,
    secenek:{id:'basinc', ad:'CSF and venous sinus pressures', liste:[
      {d:'yuksek',ad:'CSF pressure higher'}, {d:'esit',ad:'Pressures equal'}
    ]},
    metin:p => p.basinc === 'yuksek'
      ? 'When CSF pressure exceeds venous pressure, fluid passes through the villus into the venous sinus. The cranial villi reabsorb about four-fifths of the CSF. [[K5 s. 136]]'
      : 'When the pressures equalise, the pressure difference that drives passive absorption from the villus into the sinus disappears. [[K5 s. 136]]',
    ciz:(S,t,p) => {
      const x = S.dar ? 25 : 12;
      const etiketler = ['Venous sinus','Arachnoid villus','Subarachnoid space'];
      const hedefler = [ [271,77], [197,147], [57,289] ];
      const yol = [ [83,291], [121,274], [145,244], [149,213], [151,180],
        [166,145], [187,116], [215,94], [229,75], [246,62] ];
      const akim = p.basinc === 'yuksek';
      let svg = `<g transform="translate(${x} 6)"><image href="../img/anatomi/03c-bos-akisi.webp" width="310" height="314"/>`;
      if (akim) {
        svg += S.ok(yol,{renk:'basic',w:2.6}) + S.akis(yol,t,{renk:'basic',n:5,r:4.6,hiz:0.14});
      }
      hedefler.forEach(([cx,cy],i) => {
        if (!S.dar) {
          svg += S.cizgi([ [cx,cy], [297,cy], [322,cy] ],{renk:'muted',w:1.4});
          svg += S.t(334,cy+5,etiketler[i],{c:'b'});
        }
        svg += S.rozet(cx,cy,String(i+1),{w:24,dolgu:'paper',renk:'ink'});
      });
      svg += '</g>';
      if (S.dar) {
        svg += S.t(10,343,'1  Venous sinus',{c:'k b'}) + S.t(162,343,'2  Arachnoid villus',{c:'k b'})
          + S.t(10,373,'3  Subarachnoid space',{c:'k b'});
      }
      return svg;
    }
  });

  VIZ.an03c_duzey = el => SEKIL.cizim(el, {
    baslik:'Level of the conus tip relative to the vertebral bodies',
    giris:'The adult is shown on the left and the newborn on the right. In both views count the bodies from top to bottom as L1, L2, L3. [[K5 s. 137–138]]',
    gorunumler:[{ad:'Sagittal comparison', resim:'../img/anatomi/03c-duzey.webp', en:1024, boy:683, noktalar:[
      nokta(329,234,'Conus tip in the adult','On average, the conus ends at the L1–L2 disc. [[K5 s. 137–138]] The individual level can vary between T12 and L3. [[K5 s. 137–138]]'),
      nokta(735,552,'Conus tip in the newborn','The conus reaches the lower border of the third lumbar vertebral body. [[K5 s. 137–138]]')
    ]}]
  });

  const damarLevhasi = { resim:'../img/anatomi/03c-damar.webp', en:1024, boy:512 };
  const enineKesit = { ...damarLevhasi, ad:'Transverse section', kirp:[0,0,625,512] };
  VIZ.an03c_kesit = el => SEKIL.cizim(el, {
    baslik:'Basic anatomy of the spinal cord in cross-section',
    giris:'The posterior surface is at the top and the anterior surface at the bottom. Look from the anterior median fissure towards the centre. [[K5 s. 139–140]]',
    gorunumler:[{...enineKesit, noktalar:[
      nokta(441,154,'Posterior horn','The substantia gelatinosa lies at the apex of the slender posterior horn. [[K5 s. 140]]'),
      nokta(441,299,'Anterior horn','The large cells of the broad anterior horn are motor neurones. [[K5 s. 140]]'),
      nokta(323,243,'Central canal','The narrow canal in the centre of the grey matter contains CSF. [[K5 s. 140]]'),
      nokta(134,235,'White matter','It surrounds the grey matter and consists largely of longitudinally running myelinated fibres. [[K5 s. 140]]')
    ]}]
  });

  VIZ.an03c_yollar = el => SEKIL.cizim(el, {
    baslik:'Descending and ascending tracts of the spinal cord',
    giris:'The dots show the tract areas in the white matter. For each tract, relate the side on which it enters or leaves the cord to the level at which it decussates. [[K5 s. 140–141]]',
    gorunumler:[{...enineKesit, noktalar:[
      nokta(495,159,'Lateral pyramidal tract','Fibres from the motor cortex cross at the pyramidal decussation in the medulla, descend in the opposite half of the cord and synapse with the motor cells of the anterior horn. [[K5 s. 140]]'),
      nokta(357,107,'Posterior column','Most fibres entering through the posterior root ascend to the medulla on the same side and synapse in its nuclei. [[K5 s. 141]] After the synapse the fibres cross to the opposite side and reach the thalamus. [[K5 s. 141]]'),
      nokta(530,250,'Lateral spinothalamic tract','Afferents entering through the posterior root ascend one or two segments and synapse in the posterior horn. [[K5 s. 141]] The fibres then cross in the spinal cord and ascend to the thalamus on the opposite side. [[K5 s. 141]]')
    ]}]
  });

  VIZ.an03c_damar = el => SEKIL.cizim(el, {
    baslik:'Arterial supply of the spinal cord',
    giris:'In the section, find the anterior and posterior spinal arteries; in the anterior view, find where the large radicular artery joins the anterior spinal artery. [[K5 s. 142–145]]',
    gorunumler:[
      {...enineKesit, noktalar:[
        nokta(322,458,'Anterior spinal artery','Branches from the two vertebral arteries, one from each, unite at the foramen magnum. [[K5 s. 142]] The resulting artery descends along the anterior median fissure and supplies the cord in front of the posterior grey columns. [[K5 s. 142]]'),
        nokta(192,83,'Posterior spinal arteries','On each side one or two vessels arising from the posterior inferior cerebellar artery supply the posterior grey and white columns. [[K5 s. 143]]')
      ]},
      {...damarLevhasi, ad:'Anterior view', kirp:[630,0,394,512], noktalar:[
        nokta(906,182,'Artery of Adamkiewicz','This large anterior radicular artery most often arises from the left. [[K5 s. 144]] It reinforces the anterior and posterior spinal arteries and can provide most of the blood supply to the lower two-thirds of the cord. [[K5 s. 144–145]]')
      ]}
    ]
  });
  const lezyonLevhasi = {resim:'../img/anatomi/03c-lezyon.webp',en:1024,boy:683};
  const solBacak = [709,412], sagBacak = [871,412];
  VIZ.an03c_lezyon = el => SEKIL.cizim(el, {
    baslik:'Left hemisection of the cord and the loss below the lesion',
    giris:'The pink area shows a left hemisection. The first dot shows the tract that is cut; the second shows the side of the loss of function in the limb viewed from behind. [[K5 s. 140–141]] [[K5 s. 146]]',
    gorunumler:[
      {...lezyonLevhasi, ad:'Movement', noktalar:[
        nokta(121,222,'Left lateral pyramidal tract','The motor fibres descend in the cord after decussating in the medulla. [[K5 s. 140]]'),
        nokta(...solBacak,'Paralysis on the left','Section of the left pyramidal tract causes paralysis of the left limb below the lesion. [[K5 s. 146]]')
      ]},
      {...lezyonLevhasi, ad:'Position', noktalar:[
        nokta(271,181,'Left posterior column','The fibres carrying position information ascend on the same side in the cord. [[K5 s. 141]]'),
        nokta(...solBacak,'Loss of position sense on the left','In the paralysed limb, position and movement sense and tactile discrimination are lost. [[K5 s. 146]]')
      ]},
      {...lezyonLevhasi, ad:'Pain and temperature', noktalar:[
        nokta(70,394,'Left lateral spinothalamic tract','Pain and temperature fibres from the right cross in the cord and ascend on the left side. [[K5 s. 141]]'),
        nokta(...sagBacak,'Loss of pain and temperature on the right','Pain and temperature sensation is lost in the limb contralateral to the lesion, but motor function in that limb is preserved. [[K5 s. 146]]')
      ]}
    ]
  });
})();
