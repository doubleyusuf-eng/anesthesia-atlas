(function () {
  'use strict';
  const VIZ = window.VIZ;
  VIZ.an02b_bolunme = el => SEKIL.cizim(el, {
    baslik: 'Septación durante el desarrollo cardíaco', giris: 'Examine por separado, en cortes distintos, el orificio auriculoventricular común, la aurícula y el tracto de salida. [[K5 s. 92–93]]',
    gorunumler: [
      { ad: 'Orificio AV', resim: '../img/anatomi/02b-septasyon.webp', en: 1024, boy: 437, kirp: [0, 12, 330, 408],
        noktalar: [
          { x: 166, y: 218, ad: 'Cojinetes endocárdicos', metin: 'Los cojinetes dorsal y ventral se fusionan en la línea media y dividen en dos el orificio auriculoventricular común. [[K5 s. 92]]' },
          { x: 82, y: 218, ad: 'Orificio dcho.', metin: 'A la derecha de los cojinetes fusionados queda el orificio tricúspide. [[K5 s. 92]]' },
          { x: 245, y: 219, ad: 'Orificio izdo.', metin: 'El paso a la izquierda de los cojinetes es el orificio mitral. [[K5 s. 92]]' },
        ] },
      { ad: 'Aurícula', resim: '../img/anatomi/02b-septasyon.webp', en: 1024, boy: 437, kirp: [334, 23, 402, 382],
        noktalar: [
          { x: 569, y: 141, ad: 'Foramen secundum', metin: 'El septum primum desciende desde el techo y la pared posterior de la aurícula común. [[K5 s. 92]] Antes de que el septum primum se fusione con los cojinetes, se forma el foramen secundum en la parte superior de dicho tabique. [[K5 s. 92]]' },
          { x: 459, y: 224, ad: 'Septum secundum', metin: 'La segunda lámina, a la derecha del primum, se extiende hacia abajo y su borde libre inferior cubre el orificio del primum. [[K5 s. 92]]' },
          { x: 426, y: 277, ad: 'Borde libre inferior', metin: 'Las dos láminas superpuestas forman el foramen oval, la vía valvulada por la que la sangre puede pasar de la aurícula derecha a la izquierda. [[K5 s. 92–93]]' },
        ] },
      { ad: 'Tracto de salida', resim: '../img/anatomi/02b-septasyon.webp', en: 1024, boy: 437, kirp: [739, 0, 285, 437],
        noktalar: [
          { x: 881, y: 167, ad: 'Tabique espiral', metin: 'El tabique espiral, que divide el tronco arterioso, crece hacia abajo y se une al tabique muscular entre los ventrículos. [[K5 s. 93]]' },
          { x: 849, y: 40, ad: 'Tronco pulmonar', metin: 'Al separarse la salida común, la sangre del ventrículo derecho se dirige al tronco pulmonar. [[K5 s. 93]]' },
          { x: 966, y: 24, ad: 'Aorta', metin: 'La salida del ventrículo izquierdo se abre a la aorta. [[K5 s. 93]]' },
        ] },
    ],
  });

  VIZ.an02b_ark = el => SEKIL.cizim(el, {
    baslik: 'Giro del nervio laríngeo recurrente', giris: 'Localice el vago en cada lado y seleccione el punto en que su rama gira hacia la laringe. [[K5 s. 94–95]]',
    gorunumler: [
      { ad: 'Derecha', resim: '../img/anatomi/02b-rekurren.webp', en: 1024, boy: 512, kirp: [0, 0, 425, 508],
        noktalar: [
          { x: 225, y: 140, ad: 'Vago derecho', metin: 'La rama recurrente hacia la laringe se separa del vago. [[K5 s. 94]]' },
          { x: 141, y: 258, ad: 'Arteria subclavia derecha', metin: 'Cuando involucionan el quinto arco y la porción distal del sexto arco, el giro en el lado derecho lo determina la arteria subclavia, derivada del cuarto arco. [[K5 s. 94]]' },
          { x: 240, y: 323, ad: 'n. recurrente derecho', metin: 'A la derecha, el nervio se curva en torno a la arteria subclavia derecha, derivada del cuarto arco. [[K5 s. 94]]' },
        ] },
      { ad: 'Izquierda', resim: '../img/anatomi/02b-rekurren.webp', en: 1024, boy: 512, kirp: [500, 0, 524, 510],
        noktalar: [
          { x: 836, y: 83, ad: 'Vago izquierdo', metin: 'El nervio laríngeo recurrente izquierdo es una rama del vago. [[K5 s. 94]]' },
          { x: 661, y: 210, ad: 'Arco aórtico', metin: 'El arco aórtico pasa por encima del ligamento arterioso, mucho más pequeño que él. [[K5 s. 94–95]]' },
          { x: 766, y: 303, ad: 'Ligamento arterioso', metin: 'El sexto arco izquierdo, que sigue unido al tronco pulmonar, mantiene su conexión con la aorta dorsal: forma el ductus arterioso en el feto y este ligamento en el adulto. [[K5 s. 94–95]]' },
          { x: 808, y: 294, ad: 'n. recurrente izquierdo', metin: 'A la izquierda, el nervio sigue formando un asa en torno al ligamento arterioso. [[K5 s. 94–95]]' },
        ] },
    ],
  });

  // İki yerel kesit aynı evreyi gösterir. Lümenler açıkken akım yolu süreklidir.
  const evreMetni = {
    fetal: 'La sangre de la cava inferior pasa de la aurícula derecha a la izquierda a través del foramen oval. [[K5 s. 95]] La mayor parte de la sangre del tronco pulmonar se dirige a la aorta descendente a través del ductus arterioso. [[K5 s. 96]]',
    kapali: 'Cuando los pulmones se expanden, la presión de la aurícula derecha desciende y la de la aurícula izquierda aumenta. Las láminas se aplican una contra otra. [[K5 s. 96]] Con el aumento de la tensión de oxígeno, el ductus se contrae y el flujo se interrumpe. El cierre anatómico se completa en 2–3 meses. [[K5 s. 96]]',
  };

  function atriyum(S, t, acik) {
    const doku = S.renk('clin-soft'), kenar = S.renk('clin');
    const yaprak = acik ? 'Q154 109 190 76 Q192 117 164 151' : 'Q154 111 155 76 Q143 110 164 151';
    const yol = [ [57,158], [83,145], [112,139], [136,132], [150,124], [156,107], [167,88], [179,68], [218,63] ];
    return S.t(150, 17, 'Foramen oval', {a:'middle', c:'b'})
      + `<path d="M24 115 C18 69 47 39 91 37 Q124 35 145 44 Q192 22 231 41 C277 62 283 107 271 145 Q256 179 210 182 Q178 182 152 161 Q111 185 70 177 Q31 170 24 115Z" fill="${doku}" stroke="${kenar}" stroke-width="2"/>
        <path d="M35 111 C30 74 58 49 95 48 Q120 47 135 52 Q132 90 135 117 Q139 130 146 116 Q158 86 155 53 C207 25 269 59 263 112 Q266 163 220 171 Q182 178 164 151 ${yaprak} Q153 165 146 150 C110 181 47 173 35 127Z" fill="${S.renk('paper')}" stroke="${kenar}" stroke-width="1.5"/>`
      + (acik ? S.ok(yol, {renk:'basic'}) + S.akis(yol,t,{renk:'basic',n:4,hiz:0.17,r:3.5}) : '')
      + S.t(83,92,'Aurícula dcha.',{a:'middle',c:'k'})
      + S.t(221,134,'Aurícula izda.',{a:'middle',c:'k'})
      + S.t(150,210,acik ? 'Válvula abierta' : 'Láminas en contacto',{a:'middle',c:'b k'});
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
    return S.t(150,17,'Ductus arterioso',{a:'middle',c:'b'})
      + boru(kanal,acik ? 24 : 16,'clin')
      + boru(pulmoner,34,'basic') + boru(aort,41,'clin')
      + boru(pulmoner,24,'paper') + boru(aort,30,'paper')
      + (acik ? boru(kanal,15,'paper') : '')
      + S.ok(acik ? yol : akciger,{renk:'basic'})
      + S.akis(acik ? yol : akciger,t,{renk:'basic',n:5,hiz:0.15,r:3.5})
      + S.t(56,42,'Al pulmón',{a:'middle',c:'k'})
      + S.t(78,189,'Tronco pulmonar',{a:'middle',c:'k'})
      + S.t(235,189,'Aorta desc.',{a:'middle',c:'k'})
      + S.t(150,210,acik ? 'Ductus abierto' : 'El ductus se contrae',{a:'middle',c:'b k'});
  }

  VIZ.an02b_fetus = el => SEKIL.sahne(el, {
    baslik: 'Flujo a través del foramen oval y del ductus arterioso', vb: [640,232], vbDar: [320,458],
    hareket: true,
    secenek: {id:'evre', ad:'Circulación', liste:[{d:'fetal',ad:'En el feto'},{d:'kapali',ad:'Tras el parto'}]},
    metin: p => evreMetni[p.evre],
    ciz: (S,t,p) => {
      const acik = p.evre === 'fetal';
      return `<g transform="translate(10 7)">${atriyum(S,t,acik)}</g>
        <g transform="translate(${S.dar ? '10 236' : '330 7'})">${arterler(S,t,acik)}</g>`;
    },
  });

  VIZ.an02b_fallot = el => SEKIL.cizim(el, {
    baslik: 'Salidas ventriculares en la tetralogía de Fallot',
    giris: 'Localice el borde superior del tabique. Examine la relación de la abertura y de la raíz aórtica con los dos ventrículos. [[K5 s. 97]]',
    gorunumler: [{ad:'Ventrículos abiertos por delante', resim:'../img/anatomi/02b-fallot.webp', en:1024, boy:936,
      noktalar: [
        {x:333,y:238,ad:'Salida pulmonar estrecha',metin:'El tabique espiral divide el tronco de forma desigual y el tronco pulmonar se estrecha. [[K5 s. 97]]'},
        {x:532,y:210,ad:'Aorta cabalgante',metin:'La raíz aórtica ancha se abre a ambos lados del tabique. La sangre desaturada del ventrículo derecho puede pasar directamente a la aorta. [[K5 s. 97]]'},
        {x:485,y:389,ad:'Comunicación interventricular',metin:'El tabique desplazado no logra cerrar la abertura del tabique interventricular. La sangre desaturada del ventrículo derecho pasa al ventrículo izquierdo por este defecto. [[K5 s. 97]]'},
        {x:81,y:524,ad:'Hipertrofia del ventrículo derecho',metin:'La pared muscular del ventrículo derecho, que trabaja contra una salida pulmonar estrecha, se engrosa. [[K5 s. 97]]'},
      ]}],
  });

  VIZ.an02b_kilif = el => SEKIL.cizim(el, {
    baslik: 'Vaina carotídea derecha', giris: 'La parte anterior está arriba. Identifique los vasos y los dos nervios. [[K5 s. 99]]',
    gorunumler: [{ ad: 'Corte transversal', resim: '../img/anatomi/02b-kilif.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 354, y: 336, ad: 'Vena yugular interna', metin: 'En la parte baja del cuello, la vena discurre lateral a la carótida común y en la misma vaina. [[K5 s. 99]]' },
        { x: 677, y: 321, ad: 'Arteria carótida común', metin: 'El pulso carotídeo puede palparse medial al borde medial del esternocleidomastoideo. [[K5 s. 104]]' },
        { x: 520, y: 415, ad: 'Vago', metin: 'El vago está en la parte posterior del espacio entre la vena y la arteria. [[K5 s. 99]]' },
        { x: 439, y: 495, ad: 'Cadena simpática cervical', metin: 'La cadena asciende inmediatamente por detrás de la vaina común. [[K5 s. 99]]' },
      ] }],
  });
  VIZ.an02b_venler = el => SEKIL.cizim(el, {
    baslik: 'Unión de las venas braquiocefálicas', giris: 'En la vista anterior, la derecha del paciente queda a la izquierda. Seleccione un vaso y siga su trayecto. [[K5 s. 100–101]]',
    gorunumler: [{ ad: 'Frontal', resim: '../img/anatomi/02b-venler.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 315, y: 120, ad: 'Vena yugular interna derecha', metin: 'El seno sigmoideo continúa como vena yugular interna en el agujero yugular. [[K5 s. 98]]' },
        { x: 176, y: 324, ad: 'Vena subclavia derecha', metin: 'Este vaso, continuación de la vena axilar, se une con la yugular interna en el borde medial del escaleno anterior. [[K5 s. 100]]' },
        { x: 345, y: 418, ad: 'Vena braquiocefálica derecha', metin: 'La vena, de unos 3 cm de longitud, desciende por detrás del borde derecho del manubrio. [[K5 s. 100]]' },
        { x: 705, y: 120, ad: 'Vena yugular interna izquierda', metin: 'Se une con la vena subclavia por detrás del extremo esternal de la clavícula. [[K5 s. 98]]' },
        { x: 829, y: 323, ad: 'v. subclavia izquierda', metin: 'La porción terminal del conducto torácico desemboca en esta vena en el lado izquierdo. [[K5 s. 100]]' },
        { x: 538, y: 420, ad: 'Vena braquiocefálica izquierda', metin: 'Mide unos 6 cm de longitud y pasa oblicuamente por detrás del manubrio. [[K5 s. 101]]' },
        { x: 382, y: 605, ad: 'Vena cava superior', metin: 'Las dos venas braquiocefálicas se unen en el borde inferior del primer cartílago costal. [[K5 s. 101]]' },
      ] }],
  });

  VIZ.an02b_kesit = el => SEKIL.cizim(el, {
    baslik: 'Acceso yugular y posición de la punta del catéter', giris: 'En el corte del cuello, seleccione las estructuras reconocibles con ecografía y, en la segunda vista, la relación de la punta del catéter con la cava. [[K5 s. 102–103]]',
    gorunumler: [
      { ad: 'Corte cervical', resim: '../img/anatomi/02b-juguler-kesit.webp', en: 1024, boy: 683, kirp: [0, 0, 850, 468],
        noktalar: [
          { x: 452, y: 78, ad: 'Piel', metin: 'La capa fina de la superficie del corte es la piel. [[K5 s. 102]]' },
          { x: 398, y: 129, ad: 'Subcutáneo', metin: 'Tras atravesar la piel, la aguja avanza por el tejido subcutáneo. [[K5 s. 102]]' },
          { x: 354, y: 390, ad: 'Punta de aguja', metin: 'La punta está en la luz de la vena yugular interna y puede seguirse en tiempo real con ecografía. [[K5 s. 102–103]]' },
          { x: 241, y: 366, ad: 'Vena yugular interna', metin: 'La vena en la que entra la aguja está en la parte inferior del lado derecho del cuello, lateral a la carótida común. [[K5 s. 99]] [[K5 s. 102]]' },
          { x: 542, y: 403, ad: 'Arteria carótida', metin: 'La carótida, vecina de la vena, se distingue en el mismo corte ecográfico. [[K5 s. 102–103]]' },
        ] },
      { ad: 'Punta de catéter', resim: '../img/anatomi/02b-kaval-uc.webp', en: 1024, boy: 683, kirp: [398, 25, 280, 465],
        noktalar: [
          { x: 441, y: 155, ad: 'Vena cava superior', metin: 'El destino del catéter central introducido por vía yugular o subclavia es la vena cava superior. [[K5 s. 103]]' },
          { x: 467, y: 281, ad: 'Punta de catéter', metin: 'La punta queda dentro de la vena cava superior, justo donde esta desemboca en la aurícula derecha. [[K5 s. 103]]' },
          { x: 530, y: 395, ad: 'Aurícula dcha.', metin: 'La punta del catéter debe colocarse dentro de la cava, en el punto en que la vena cava superior entra en la aurícula derecha. [[K5 s. 103]]' },
        ] },
    ],
  });
})();
