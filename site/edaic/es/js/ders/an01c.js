(function () {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.an01c_iskelet = (el) => SEKIL.cizim(el, {
    baslik: 'Caras anterior y posterior del esqueleto laríngeo',
    giris: 'Por delante, localice el ligamento entre el tiroides y el cricoides; por detrás, el par de aritenoides sobre el cricoides. [[K5 s. 25–26]]',
    gorunumler: [{ ad: 'Anterior', resim: '../img/anatomi/01c-on.webp', en: 1024, boy: 1024, noktalar: [
      nokta(505, 167, 'Cuerpo del hioides', 'El hioides es la inserción superior de la membrana tirohioidea. [[K5 s. 26]]'),
      nokta(653, 243, 'Membrana tirohioidea', 'La rama interna del nervio laríngeo superior y los vasos laríngeos superiores atraviesan juntos esta membrana. [[K5 s. 26]]'),
      nokta(508, 380, 'Escotadura tiroidea', 'Es la hendidura de la línea media, en la parte superior, donde se separan las dos láminas. [[K5 s. 24]]'),
      nokta(377, 484, 'Lámina tiroidea', 'Las dos láminas se unen por delante y forman el cartílago tiroides, con forma de escudo. [[K5 s. 24]]'),
      nokta(506, 660, 'Lig. cricotiroideo', 'Esta zona blanda, entre el borde inferior del tiroides y el arco del cricoides, puede palparse en la cara anterior del cuello. [[K5 s. 29–30]]'),
      nokta(535, 753, 'Arco del cricoides', 'El arco estrecho de delante continúa por detrás en una lámina ancha. [[K5 s. 25]]'),
      nokta(473, 820, 'Lig. cricotraqueal', 'Une el cricoides con el primer anillo traqueal. [[K5 s. 26]]'),
      nokta(541, 873, 'Primer anillo traqueal', 'El anillo se palpa por debajo del cricoides y, con frecuencia, el espacio situado bajo él se utiliza para el acceso percutáneo. [[K5 s. 33]]'),
    ] }, { ad: 'Posterior', resim: '../img/anatomi/01c-arka.webp', en: 1024, boy: 936, noktalar: [
      nokta(506, 170, 'Epiglotis', 'Su extremo libre, dirigido hacia arriba y atrás, queda por encima de la entrada de la laringe. [[K5 s. 25]]'),
      nokta(842, 109, 'Asta superior del tiroides', 'El extremo superior del borde posterior de cada lámina forma un asta. [[K5 s. 25]]'),
      nokta(358, 344, 'Cartílago corniculado', 'Es el pequeño nódulo situado en el vértice de la pirámide aritenoidea. [[K5 s. 26]]'),
      nokta(656, 442, 'Cartílago aritenoides', 'La base de la pirámide se apoya en la parte superolateral de la lámina del cricoides. [[K5 s. 25]]'),
      nokta(264, 461, 'Apófisis muscular lateral', 'Es la prolongación lateral donde se insertan los músculos cricoaritenoideos posterior y lateral. [[K5 s. 25]]'),
      nokta(486, 686, 'Lámina del cricoides', 'La lámina cuadrilátera de la cara posterior del cricoides presenta superficies articulares para los aritenoides derecho e izquierdo. [[K5 s. 25]]'),
      nokta(780, 730, 'Asta inferior del tiroides', 'La faceta de la cara interna del asta inferior se articula con el cricoides. [[K5 s. 25]]'),
    ] }],
  });

  VIZ.an01c_glottis = (el) => SEKIL.cizim(el, {
    baslik: 'Vista laringoscópica, con la parte anterior arriba',
    giris: 'Siga las cuerdas desde el punto en que se unen por delante hasta sus extremos separados por detrás. [[K5 s. 39]]',
    gorunumler: [{ ad: 'Superior', resim: '../img/anatomi/01c-glottis.webp', en: 1024, boy: 1024, noktalar: [
      nokta(340, 72, 'Base de la lengua', 'La base de la lengua es una de las primeras estructuras que se ven en la laringoscopia. [[K5 s. 39]]'),
      nokta(691, 178, 'Vallécula', 'Es una de las dos depresiones situadas a ambos lados del pliegue glosoepiglótico medio. [[K5 s. 25]]'),
      nokta(506, 123, 'Pliegue glosoepiglótico medio', 'El pliegue mucoso de la línea media pasa de la cara anterior de la epiglotis a la lengua. [[K5 s. 25]]'),
      nokta(415, 295, 'Epiglotis', 'El borde anterior de la entrada de la laringe lo forma la cara posterior de la epiglotis. [[K5 s. 39]]'),
      nokta(510, 335, 'Tubérculo epiglótico', 'Es el abultamiento de la parte inferior de la cara posterior de la epiglotis. [[K5 s. 25]]'),
      nokta(205, 450, 'Pliegue ariepiglótico', 'El borde lateral de la entrada de la laringe se dirige en sentido posteromedial desde el borde lateral de la epiglotis. [[K5 s. 39]]'),
      nokta(623, 490, 'Pliegue vestibular', 'El ligamento vestibular se encuentra bajo la cuerda vocal falsa. [[K5 s. 29]]'),
      nokta(404, 640, 'Pliegue vocal', 'La cuerda, de aspecto brillante, va desde el ángulo tiroideo, por delante, hasta la apófisis vocal del aritenoides, por detrás. [[K5 s. 39]]'),
      nokta(502, 579, 'Rima de la glotis', 'El vértice del triángulo formado entre las cuerdas apunta hacia delante. [[K5 s. 39]]'),
      nokta(504, 697, 'Anillo traqueal', 'Al mirar a través de la abertura, en profundidad pueden distinguirse los dos o tres anillos superiores. [[K5 s. 39]]'),
    ] }],
  });

  VIZ.an01c_katman = (el) => SEKIL.cizim(el, {
    baslik: 'Pared lateral de la laringe, corte coronal visto desde atrás',
    giris: 'El seno laríngeo divide en un piso superior y otro inferior el armazón fibroso situado bajo la mucosa. [[K5 s. 29]]',
    gorunumler: [{ ad: 'Corte coronal', resim: '../img/anatomi/01c-katman.webp', en: 1024, boy: 683, noktalar: [
      nokta(286, 142, 'Membrana cuadrangular', 'El piso superior sostiene el pliegue ariepiglótico y la entrada de la laringe. [[K5 s. 29]]'),
      nokta(332, 254, 'Pliegue vestibular', 'El borde inferior engrosado de la membrana cuadrangular es el ligamento vestibular. [[K5 s. 29]] Este ligamento sostiene la cuerda vocal falsa situada por encima. [[K5 s. 29]]'),
      nokta(346, 306, 'Seno laríngeo', 'En la laringe abierta por detrás, se ve como una hendidura entre el pliegue vestibular y el pliegue vocal. [[K5 s. 27]]'),
      nokta(663, 149, 'Sáculo', 'Este saco ciego, que asciende desde la parte anterior del seno, queda entre el pliegue vestibular y la cara interna de la lámina tiroidea. [[K5 s. 29]]'),
      nokta(681, 345, 'Pliegue vocal', 'El borde superior libre de la membrana cricovocal forma el ligamento vocal. [[K5 s. 28–29]] La tensión de la cuerda vocal verdadera, sostenida por este ligamento, varía durante la producción de la voz. [[K5 s. 33–35]]'),
      nokta(669, 455, 'Membrana cricovocal', 'Las fibras elásticas del piso inferior ascienden desde el borde superior del cricoides hacia el ligamento vocal. [[K5 s. 29]]'),
    ] }],
  });

  VIZ.an01c_erisim = (el) => SEKIL.cizim(el, {
    baslik: 'Surco cricotiroideo y anillos traqueales superiores en la cara anterior del cuello',
    giris: 'Descienda por la línea media desde la escotadura tiroidea hasta el cricoides y, después, hasta los anillos traqueales. [[K5 s. 24–26]]',
    gorunumler: [{ ad: 'Disección anterior', resim: '../img/anatomi/01c-erisim.webp', en: 1024, boy: 1121, noktalar: [
      nokta(506, 127, 'Escotadura tiroidea', 'Es la hendidura superior en la unión de las dos láminas tiroideas. [[K5 s. 24]]'),
      nokta(401, 330, 'Lámina tiroidea', 'Al seguir la lámina hacia abajo se llega al borde inferior del tiroides. [[K5 s. 24–25]]'),
      nokta(555, 504, 'Borde inferior del tiroides', 'Es el límite superior del surco blando que se palpa. [[K5 s. 29]]'),
      nokta(509, 589, 'Lig. cricotiroideo', 'El surco se sitúa sobre este ligamento. [[K5 s. 29]] En la técnica quirúrgica descrita en K5, se amplía la incisión del ligamento y se ventila mediante un tubo pequeño. [[K5 s. 30]]'),
      nokta(516, 724, 'Arco ant. del cricoides', 'El cricoides forma el límite inferior del surco. [[K5 s. 29]]'),
      nokta(467, 863, 'Primer anillo traqueal', 'Es el primer anillo que se palpa por debajo del cricoides. [[K5 s. 31–33]]'),
      nokta(548, 928, 'Entre los dos primeros anillos', 'Es un nivel de uso frecuente para la traqueostomía percutánea. [[K5 s. 33]]'),
    ] }],
  });

  const hareketler = {
    ac: { ad: 'Abducción', kas: 'Cricoaritenoideo posterior', aci: 32, kayma: 4, derinlik: 0,
      metin: 'El cricoaritenoideo posterior gira los aritenoides hacia fuera. Al separarse las apófisis vocales, se abre la glotis. [[K5 s. 35]]' },
    kapa: { ad: 'Aducción', kas: 'Cricoaritenoideo lateral e interaritenoideo', aci: -23, kayma: -16, derinlik: 0,
      metin: 'El cricoaritenoideo lateral hace girar las apófisis vocales hacia dentro y las acerca a la línea media. El interaritenoideo ayuda a cerrar el espacio que queda por detrás. [[K5 s. 35]]' },
    ger: { ad: 'Tensión', kas: 'Cricotiroideo', aci: 0, kayma: 0, derinlik: 23,
      metin: 'Cuando la lámina del cricoides se inclina hacia atrás, los aritenoides que se apoyan en ella también se desplazan hacia atrás. Aumenta la distancia entre la inserción anterior fija y las apófisis vocales, y las cuerdas se tensan. [[K5 s. 35]]' },
    gevse: { ad: 'Relajación', kas: 'Tiroaritenoideo', aci: 0, kayma: 0, derinlik: -24,
      metin: 'El tiroaritenoideo tira del aritenoides hacia delante. Al acercarse la apófisis vocal al ángulo tiroideo, la cuerda se acorta y se relaja. [[K5 s. 35]]' },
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
    baslik: 'Modelo del movimiento de las cuerdas vocales visto desde arriba', vb: [640, 275], vbDar: [360, 275],
    hareket: true, sure: 4,
    secenek: { id: 'hal', ad: 'Movimiento', liste: Object.entries(hareketler).map(([d, h]) => ({ d, ad: h.ad })) },
    ciz: (S, t, p) => {
      const hal = hareketler[p.hal];
      const oran = (1 + Math.cos(t * Math.PI / 2)) / 2;
      const uzaklik = S.dar ? 85 : 125;
      return [ { x: S.w/2-uzaklik, oran: 0, ad: 'Inicio' }, { x: S.w/2+uzaklik, oran, ad: hal.ad } ].map(g =>
        S.t(g.x, 24, g.ad, { a: 'middle', c: 'b' })
        + `<g transform="translate(${g.x} 0)">${glottisModeli(hal, g.oran)}</g>`).join('')
        + S.t(S.w/2, 259, hal.kas, { a: 'middle', c: 'k' });
    },
    metin: p => hareketler[p.hal].metin,
  });

  VIZ.an01c_dolasim = el => SEKIL.cizim(el, {
    baslik: 'Laringe y ganglios linfáticos vistos desde delante',
    giris: 'Siga las vías linfáticas verdes hasta la cadena lateral del cuello y los pequeños ganglios de la línea media anterior. [[K5 s. 36]]',
    gorunumler: [{ ad: 'Anterior', resim: '../img/anatomi/01c-lenf.webp', en: 1024, boy: 936, noktalar: [
      nokta(752, 182, 'Ganglios cervicales profundos superiores', 'La linfa de la región supraglótica llega a este grupo siguiendo la vena laríngea superior. [[K5 s. 36]]'),
      nokta(700, 662, 'Ganglios cervicales profundos inferiores', 'Los vasos linfáticos situados bajo las cuerdas vocales siguen la vena laríngea inferior y llegan a la parte inferior de la cadena. [[K5 s. 36]]'),
      nokta(512, 570, 'Ganglio prelaríngeo', 'Es una de las vías adicionales de drenaje de la linfa procedente de la parte anterior de la laringe inferior. [[K5 s. 36]]'),
      nokta(512, 744, 'Ganglio pretraqueal', 'Parte de la linfa de la porción anterior de la laringe inferior pasa a los pequeños ganglios situados delante de la tráquea. [[K5 s. 36]]'),
    ] }],
  });

  VIZ.an01c_sinir = el => SEKIL.cizim(el, {
    baslik: 'Cruce de la arteria tiroidea inferior y el nervio laríngeo recurrente',
    giris: 'Siga el nervio amarillo de abajo arriba. En este ejemplo, el nervio pasa por detrás de la arteria tiroidea inferior. [[K5 s. 37–38]]',
    gorunumler: [{ ad: 'Lecho tiroideo', resim: '../img/anatomi/01c-sinir.webp', en: 1024, boy: 973, noktalar: [
      nokta(486, 866, 'Nervio laríngeo recurrente', 'Mientras asciende por el surco traqueoesofágico, el nervio queda cubierto por el lóbulo lateral del tiroides. [[K5 s. 37]]'),
      nokta(372, 288, 'Lóbulo lateral del tiroides', 'El nervio pasa por el surco que cubre este lóbulo y mantiene una estrecha relación con la arteria tiroidea inferior. [[K5 s. 38]]'),
      nokta(695, 612, 'a. tiroidea inferior', 'La arteria pasa por detrás de la carótida común hacia la línea media y alcanza la glándula. [[K5 s. 37]]'),
      nokta(527, 584, 'Cruce del nervio y la arteria', 'En esta imagen, el nervio está por detrás de la arteria. También puede pasar por delante o entre sus ramas terminales. A la derecha, las tres posibilidades son igual de probables; a la izquierda, es más probable el paso por detrás. [[K5 s. 37–38]]'),
    ] }],
  });

  VIZ.an01c_derece = (el) => SEKIL.cizim(el, {
    baslik: 'Grados de Cormack–Lehane en la laringoscopia directa',
    giris: 'Según cuánto se distinga de la glotis y de la epiglotis, la visión se clasifica en cuatro grados. [[K5 s. 41]]',
    gorunumler: [
      ['Grado 1', [120, 74, 264, 364], nokta(251, 322, 'Todo visible', 'Se ven todas las estructuras, incluida la totalidad de la abertura glótica. [[K5 s. 41]]')],
      ['Grado 2', [636, 74, 264, 364], nokta(763, 388, 'Glotis posterior', 'Solo se distingue la parte posterior de la abertura glótica. [[K5 s. 41]]')],
      ['Grado 3', [120, 586, 264, 364], nokta(250, 715, 'Solo epiglotis', 'Se ve la epiglotis y la glotis queda fuera del campo de visión. [[K5 s. 41]]')],
      ['Grado 4', [636, 586, 264, 364], nokta(769, 798, 'Sin visión', 'No hay ninguna estructura laríngea reconocible en el campo de visión. [[K5 s. 41]]')],
    ].map(([ad, kirp, alan]) => ({
      ad, kirp, resim: '../img/anatomi/01c-derece.webp', en: 1024, boy: 1024, noktalar: [alan],
    })),
  });
})();
