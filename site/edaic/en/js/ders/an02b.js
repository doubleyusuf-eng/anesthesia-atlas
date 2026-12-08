(function () {
  'use strict';
  const VIZ = window.VIZ;
  VIZ.an02b_bolunme = el => SEKIL.cizim(el, {
    baslik: 'Septation in the developing heart', giris: 'Examine the common atrioventricular orifice, the atrium and the outflow tract in separate sections. [[K5 s. 92–93]]',
    gorunumler: [
      { ad: 'AV orifice', resim: '../img/anatomi/02b-septasyon.webp', en: 1024, boy: 437, kirp: [0, 12, 330, 408],
        noktalar: [
          { x: 166, y: 218, ad: 'Endocardial cushions', metin: 'The dorsal and ventral cushions fuse in the midline and divide the common atrioventricular orifice in two. [[K5 s. 92]]' },
          { x: 82, y: 218, ad: 'Right orifice', metin: 'The tricuspid orifice remains to the right of the fused cushions. [[K5 s. 92]]' },
          { x: 245, y: 219, ad: 'Left orifice', metin: 'The passage to the left of the cushions is the mitral orifice. [[K5 s. 92]]' },
        ] },
      { ad: 'Atrium', resim: '../img/anatomi/02b-septasyon.webp', en: 1024, boy: 437, kirp: [334, 23, 402, 382],
        noktalar: [
          { x: 569, y: 141, ad: 'Foramen secundum', metin: 'The septum primum descends from the roof and posterior wall of the common atrium. [[K5 s. 92]] Before it fuses with the cushions, the foramen secundum forms in its upper part. [[K5 s. 92]]' },
          { x: 459, y: 224, ad: 'Septum secundum', metin: 'A second septum extends downwards to the right of the septum primum. Its free lower edge covers the opening in the primum. [[K5 s. 92]]' },
          { x: 426, y: 277, ad: 'Free lower edge', metin: 'The two overlapping septa form the foramen ovale, a valved passage through which blood can flow from the right atrium to the left. [[K5 s. 92–93]]' },
        ] },
      { ad: 'Outflow tract', resim: '../img/anatomi/02b-septasyon.webp', en: 1024, boy: 437, kirp: [739, 0, 285, 437],
        noktalar: [
          { x: 881, y: 167, ad: 'Spiral septum', metin: 'The spiral septum dividing the truncus arteriosus grows downwards and joins the muscular septum between the ventricles. [[K5 s. 93]]' },
          { x: 849, y: 40, ad: 'Pulmonary trunk', metin: 'When the common outflow is divided, blood from the right ventricle is directed into the pulmonary trunk. [[K5 s. 93]]' },
          { x: 966, y: 24, ad: 'Aorta', metin: 'The outflow of the left ventricle opens into the aorta. [[K5 s. 93]]' },
        ] },
    ],
  });

  VIZ.an02b_ark = el => SEKIL.cizim(el, {
    baslik: 'Turning point of the recurrent laryngeal nerve', giris: 'On each side find the vagus and pick the point where its branch turns back towards the larynx. [[K5 s. 94–95]]',
    gorunumler: [
      { ad: 'Right', resim: '../img/anatomi/02b-rekurren.webp', en: 1024, boy: 512, kirp: [0, 0, 425, 508],
        noktalar: [
          { x: 225, y: 140, ad: 'Right vagus', metin: 'The recurrent branch to the larynx leaves the vagus. [[K5 s. 94]]' },
          { x: 141, y: 258, ad: 'Right subclavian artery', metin: 'When the fifth arch and the distal sixth arch regress, the turning point on the right is determined by the subclavian artery, a derivative of the fourth arch. [[K5 s. 94]]' },
          { x: 240, y: 323, ad: 'Right recurrent nerve', metin: 'On the right the nerve loops around the right subclavian artery, a derivative of the fourth arch. [[K5 s. 94]]' },
        ] },
      { ad: 'Left', resim: '../img/anatomi/02b-rekurren.webp', en: 1024, boy: 512, kirp: [500, 0, 524, 510],
        noktalar: [
          { x: 836, y: 83, ad: 'Left vagus', metin: 'The left recurrent laryngeal nerve is a branch of the vagus. [[K5 s. 94]]' },
          { x: 661, y: 210, ad: 'Aortic arch', metin: 'The aortic arch passes over the ligamentum arteriosum, which is much smaller than the arch. [[K5 s. 94–95]]' },
          { x: 766, y: 303, ad: 'Ligamentum arteriosum', metin: 'The left sixth arch, which remains connected with the pulmonary trunk, retains its connection with the dorsal aorta: this link forms the ductus arteriosus in the fetus and the ligamentum arteriosum in the adult. [[K5 s. 94–95]]' },
          { x: 808, y: 294, ad: 'Left recurrent nerve', metin: 'On the left the nerve continues to form a loop around the ligamentum arteriosum. [[K5 s. 94–95]]' },
        ] },
    ],
  });

  // İki yerel kesit aynı evreyi gösterir. Lümenler açıkken akım yolu süreklidir.
  const evreMetni = {
    fetal: 'Blood from the inferior vena cava passes from the right atrium through the foramen ovale into the left atrium. [[K5 s. 95]] Most of the blood in the pulmonary trunk is directed through the ductus arteriosus into the descending aorta. [[K5 s. 96]]',
    kapali: 'When the lungs expand, right atrial pressure falls and left atrial pressure rises. The two septa are pressed together. [[K5 s. 96]] As oxygen tension rises, the ductus constricts and flow stops. Anatomical closure is complete in 2–3 months. [[K5 s. 96]]',
  };

  function atriyum(S, t, acik) {
    const doku = S.renk('clin-soft'), kenar = S.renk('clin');
    const yaprak = acik ? 'Q154 109 190 76 Q192 117 164 151' : 'Q154 111 155 76 Q143 110 164 151';
    const yol = [ [57,158], [83,145], [112,139], [136,132], [150,124], [156,107], [167,88], [179,68], [218,63] ];
    return S.t(150, 17, 'Foramen ovale', {a:'middle', c:'b'})
      + `<path d="M24 115 C18 69 47 39 91 37 Q124 35 145 44 Q192 22 231 41 C277 62 283 107 271 145 Q256 179 210 182 Q178 182 152 161 Q111 185 70 177 Q31 170 24 115Z" fill="${doku}" stroke="${kenar}" stroke-width="2"/>
        <path d="M35 111 C30 74 58 49 95 48 Q120 47 135 52 Q132 90 135 117 Q139 130 146 116 Q158 86 155 53 C207 25 269 59 263 112 Q266 163 220 171 Q182 178 164 151 ${yaprak} Q153 165 146 150 C110 181 47 173 35 127Z" fill="${S.renk('paper')}" stroke="${kenar}" stroke-width="1.5"/>`
      + (acik ? S.ok(yol, {renk:'basic'}) + S.akis(yol,t,{renk:'basic',n:4,hiz:0.17,r:3.5}) : '')
      + S.t(83,92,'Right atrium',{a:'middle',c:'k'})
      + S.t(221,134,'Left atrium',{a:'middle',c:'k'})
      + S.t(150,210,acik ? 'Flap open' : 'Septa in contact',{a:'middle',c:'b k'});
  }

  function arterler(S, t, acik) {
    // Duktus pulmoner bifurkasyonu aort istmusuna bağlar.
    const boru = (d, kalinlik, renk) =>
      `<path d="${d}" fill="none" stroke="${S.renk(renk)}" stroke-width="${kalinlik}"/>`;
    const pulmoner = 'M91 168 Q104 132 102 104 Q99 79 67 56';
    const aort = 'M176 47 Q227 48 230 91 L232 168';
    const kanal = 'M102 108 C139 115 185 99 229 85';
    const yol = [ [94,162], [100,140], [103,112], [122,109], [149,107], [179,100], [205,93], [227,88], [230,105], [232,161] ];
    const akciger = [ [93,161], [100,138], [102,111], [99,94], [90,77], [69,57] ];
    return S.t(150,17,'Ductus arteriosus',{a:'middle',c:'b'})
      + boru(kanal,acik ? 24 : 16,'clin')
      + boru(pulmoner,34,'basic') + boru(aort,41,'clin')
      + boru(pulmoner,24,'paper') + boru(aort,30,'paper')
      + (acik ? boru(kanal,15,'paper') : '')
      + S.ok(acik ? yol : akciger,{renk:'basic'})
      + S.akis(acik ? yol : akciger,t,{renk:'basic',n:5,hiz:0.15,r:3.5})
      + S.t(56,42,'To the lung',{a:'middle',c:'k'})
      + S.t(78,189,'Pulmonary trunk',{a:'middle',c:'k'})
      + S.t(235,189,'Descending aorta',{a:'middle',c:'k'})
      + S.t(150,210,acik ? 'Ductus open' : 'Ductus constricts',{a:'middle',c:'b k'});
  }

  VIZ.an02b_fetus = el => SEKIL.sahne(el, {
    baslik: 'Flow through the foramen ovale and ductus arteriosus', vb: [640,232], vbDar: [320,458],
    hareket: true,
    secenek: {id:'evre', ad:'Circulation', liste:[{d:'fetal',ad:'In the fetus'},{d:'kapali',ad:'After birth'}]},
    metin: p => evreMetni[p.evre],
    ciz: (S,t,p) => {
      const acik = p.evre === 'fetal';
      return `<g transform="translate(10 7)">${atriyum(S,t,acik)}</g>
        <g transform="translate(${S.dar ? '10 236' : '330 7'})">${arterler(S,t,acik)}</g>`;
    },
  });

  VIZ.an02b_fallot = el => SEKIL.cizim(el, {
    baslik: 'Ventricular outflows in tetralogy of Fallot',
    giris: 'Find the upper edge of the septum. Examine the relationship of the opening and the aortic root to the two ventricles. [[K5 s. 97]]',
    gorunumler: [{ad:'Ventricles opened from the front', resim:'../img/anatomi/02b-fallot.webp', en:1024, boy:936,
      noktalar: [
        {x:333,y:238,ad:'Narrow pulmonary outflow',metin:'The spiral septum divides the truncus unequally and the pulmonary trunk is narrowed. [[K5 s. 97]]'},
        {x:532,y:210,ad:'Overriding aorta',metin:'The wide aortic root opens over both sides of the septum. Desaturated blood in the right ventricle may pass directly into the aorta. [[K5 s. 97]]'},
        {x:485,y:389,ad:'Ventricular septal defect',metin:'The displaced spiral septum fails to close the opening in the interventricular septum. Desaturated blood from the right ventricle passes through this defect into the left ventricle. [[K5 s. 97]]'},
        {x:81,y:524,ad:'Right ventricular hypertrophy',metin:'The muscular wall of the right ventricle, working against the narrow pulmonary outflow, thickens. [[K5 s. 97]]'},
      ]}],
  });

  VIZ.an02b_kilif = el => SEKIL.cizim(el, {
    baslik: 'Right carotid sheath', giris: 'Anterior is at the top. Identify the vessels and the two nerves. [[K5 s. 99]]',
    gorunumler: [{ ad: 'Transverse section', resim: '../img/anatomi/02b-kilif.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 354, y: 336, ad: 'Internal jugular vein', metin: 'In the lower neck the vein runs lateral to the common carotid and in the same sheath. [[K5 s. 99]]' },
        { x: 677, y: 321, ad: 'Common carotid artery', metin: 'The carotid pulse can be felt medial to the medial border of sternocleidomastoid. [[K5 s. 104]]' },
        { x: 520, y: 415, ad: 'Vagus', metin: 'The vagus lies in the posterior part of the interval between the vein and the artery. [[K5 s. 99]]' },
        { x: 439, y: 495, ad: 'Cervical sympathetic chain', metin: 'The chain ascends immediately behind the common sheath. [[K5 s. 99]]' },
      ] }],
  });
  VIZ.an02b_venler = el => SEKIL.cizim(el, {
    baslik: 'Junction of the brachiocephalic veins', giris: 'Viewed from the front, the patient\'s right is on the left. Select a vessel and follow its course. [[K5 s. 100–101]]',
    gorunumler: [{ ad: 'From the front', resim: '../img/anatomi/02b-venler.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 315, y: 120, ad: 'Right internal jugular vein', metin: 'The sigmoid sinus continues as the internal jugular vein at the jugular foramen. [[K5 s. 98]]' },
        { x: 176, y: 324, ad: 'Right subclavian vein', metin: 'This vein is a continuation of the axillary vein and joins the internal jugular vein at the medial border of scalenus anterior. [[K5 s. 100]]' },
        { x: 345, y: 418, ad: 'Right brachiocephalic vein', metin: 'The vein, about 3 cm long, descends behind the right border of the manubrium. [[K5 s. 100]]' },
        { x: 705, y: 120, ad: 'Left internal jugular vein', metin: 'It joins the subclavian vein behind the sternal end of the clavicle. [[K5 s. 98]]' },
        { x: 829, y: 323, ad: 'Left subclavian vein', metin: 'The terminal end of the thoracic duct opens into this vein on the left. [[K5 s. 100]]' },
        { x: 538, y: 420, ad: 'Left brachiocephalic vein', metin: 'It is about 6 cm long and passes obliquely behind the manubrium. [[K5 s. 101]]' },
        { x: 382, y: 605, ad: 'Superior vena cava', metin: 'The two brachiocephalic veins unite at the lower border of the first costal cartilage. [[K5 s. 101]]' },
      ] }],
  });

  VIZ.an02b_kesit = el => SEKIL.cizim(el, {
    baslik: 'Jugular access and catheter tip position', giris: 'In the neck section, select the structures visible on ultrasound. In the second view, select the catheter tip to see its position relative to the superior vena cava. [[K5 s. 102–103]]',
    gorunumler: [
      { ad: 'Neck section', resim: '../img/anatomi/02b-juguler-kesit.webp', en: 1024, boy: 683, kirp: [0, 0, 850, 468],
        noktalar: [
          { x: 452, y: 78, ad: 'Skin', metin: 'The thin layer on the surface of the section is the skin. [[K5 s. 102]]' },
          { x: 398, y: 129, ad: 'Subcutaneous tissue', metin: 'After passing the skin, the needle advances through the subcutaneous tissue. [[K5 s. 102]]' },
          { x: 354, y: 390, ad: 'Needle tip', metin: 'The tip is within the lumen of the internal jugular vein and can be followed in real time with ultrasound. [[K5 s. 102–103]]' },
          { x: 241, y: 366, ad: 'Internal jugular vein', metin: 'The vein the needle enters lies lateral to the common carotid in the right lower neck. [[K5 s. 99]] [[K5 s. 102]]' },
          { x: 542, y: 403, ad: 'Carotid artery', metin: 'The carotid next to the vein can be distinguished in the same ultrasound section. [[K5 s. 102–103]]' },
        ] },
      { ad: 'Catheter tip', resim: '../img/anatomi/02b-kaval-uc.webp', en: 1024, boy: 683, kirp: [398, 25, 280, 465],
        noktalar: [
          { x: 441, y: 155, ad: 'Superior vena cava', metin: 'The superior vena cava is the target vessel for a central venous catheter inserted via either the jugular or the subclavian route. [[K5 s. 103]]' },
          { x: 467, y: 281, ad: 'Catheter tip', metin: 'The tip lies within the superior vena cava where the vein enters the right atrium. [[K5 s. 103]]' },
          { x: 530, y: 395, ad: 'Right atrium', metin: 'The catheter tip should be positioned within the superior vena cava where the vein enters the right atrium. [[K5 s. 103]]' },
        ] },
    ],
  });
})();
