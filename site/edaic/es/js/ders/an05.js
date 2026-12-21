(() => {
  const isaretler = {
    cikis: [
      [510, 133, 'Tronco encef.', 'El tronco del encéfalo es la referencia inicial para reconocer la salida craneal. [[K5 s. 239–240]] Distinga las fibras que van al ojo y a las glándulas con los nervios III, VII y IX de las que descienden con el vago al tórax y al abdomen. [[K5 s. 239–240]]'],
      [557, 564, 'Cadena simpática', 'La fibra procedente de la columna gris lateral de la médula espinal torácica entra en esta cadena por una rama blanca. [[K5 s. 228]] Que la fibra entre en el primer ganglio no significa que la sinapsis tenga que estar allí. [[K5 s. 229]] La fibra puede avanzar hacia arriba o hacia abajo por la cadena y hacer sinapsis lejos del nivel de entrada. [[K5 s. 229–231]]'],
      [450, 1051, 'Cadena lumbar', 'Las fibras que salen de los ganglios lumbares se distribuyen a los nervios espinales y a los plexos aórtico e hipogástrico. [[K5 s. 233]]'],
      [525, 1340, 'Cadena sacra', 'El tronco simpático desciende medial a los agujeros sacros anteriores. [[K5 s. 229]]'],
      [510, 1461, 'Ganglio impar', 'Los troncos, que arriba se siguen por separado a derecha e izquierda, se aproximan aquí a la línea media. [[K5 s. 229]] El ganglio único en que se unen por delante del cóccix marca el límite caudal de la cadena. [[K5 s. 229]]'],
    ],
    ramuslar: [
      [720, 519, 'Rama anterior del n. espinal', 'Las fibras preganglionares mielinizadas que salen de T1–L2 pasan a la rama primaria anterior y luego a la rama comunicante blanca. [[K5 s. 228]]'],
      [486, 448, 'Rama comunicante blanca', 'La fibra preganglionar entra en la cadena desde el nervio espinal por la rama blanca. [[K5 s. 228]]'],
      [518, 440, 'Rama comunicante gris', 'La fibra posganglionar vuelve al nervio espinal por la rama gris. [[K5 s. 229–230]]'],
      [527, 366, 'Ganglio simpático', 'Aquí la fibra puede hacer sinapsis, avanzar a otro nivel de la cadena o pasar a un ganglio periférico. [[K5 s. 229–230]]'],
      [536, 567, 'Vía entre ganglios', 'La fibra preganglionar que hará sinapsis en otro nivel asciende o desciende por la cadena. [[K5 s. 229]]'],
    ],
    boyun: [
      [449, 199, 'Ganglio cervical superior', 'Este largo ganglio, a la altura de C2–C3, se forma por la fusión de los cuatro primeros ganglios cervicales. [[K5 s. 231]]'],
      [445, 392, 'Ganglio cervical medio', 'El pequeño ganglio puede encontrarse a la altura de C6 y envía una rama a la glándula tiroides a lo largo de la arteria tiroidea inferior. [[K5 s. 232]]'],
      [431, 605, 'Región del ganglio cervical inferior', 'Localice primero la primera costilla y luego siga la cadena hacia arriba por delante del cuello costal. [[K5 s. 229]] El ganglio cervical inferior, a la altura del disco C7–T1, se fusiona en el 80% de las personas con el primer ganglio torácico y recibe el nombre de ganglio estrellado. [[K5 s. 232]]'],
      [519, 652, 'Arteria subclavia', 'El asa subclavia entre los ganglios inferior y medio rodea el borde inferior de la arteria y asciende por delante de ella. [[K5 s. 232]]'],
      [463, 753, 'Primera costilla', 'La cadena que desciende desde el cuello entra en el tórax pasando por delante del cuello de esta costilla. [[K5 s. 229]]'],
      [603, 325, 'Región de la vaina carotídea', 'La cadena simpática discurre justo por detrás de la pared posterior de la vaina. [[K5 s. 229]]'],
    ],
    lomber: [
      [385, 72, 'Vena cava inferior', 'La vena cava inferior es la relación anterior del ganglio derecho. [[K5 s. 233]]'],
      [627, 70, 'Aorta', 'La aorta abdominal cubre por delante el ganglio lumbar izquierdo. [[K5 s. 233]]'],
      [366, 142, 'Ganglio lumbar derecho', 'El ganglio está en el tejido retroperitoneal laxo, en la cara anterolateral del cuerpo vertebral. [[K5 s. 233]]'],
      [644, 145, 'Ganglio lumbar izquierdo', 'Un grueso ligamento anterior se interpone entre el ganglio y el cuerpo vertebral. [[K5 s. 233]]'],
      [810, 235, 'Psoas mayor', 'El surco en que se encuentra la cadena está entre el músculo y el cuerpo vertebral. [[K5 s. 229]]'],
      [493, 226, 'Cuerpo vertebral', 'El libro describe para el bloqueo simpático lumbar el borde anterolateral del cuerpo de L2 o L3. [[K5 s. 235]]'],
    ],
    kalp: [
      [501, 311, 'Arco aórtico', 'El plexo superficial está en la concavidad del arco y el profundo por detrás. [[K5 s. 236]]'],
      [494, 506, 'Región del plexo cardiaco superficial', 'El nervio cardiaco superior izquierdo y la rama cardiaca inferior del vago izquierdo se unen en esta región. [[K5 s. 236]]'],
      [506, 424, 'Bifurcación traqueal', 'La carina por detrás y el arco aórtico por delante determinan la posición del plexo cardiaco profundo. [[K5 s. 236]]'],
      [570, 561, 'Arteria pulmonar', 'El plexo superficial se sitúa por delante de la arteria pulmonar. [[K5 s. 236]]'],
    ],
    colyak: [
      [288, 200, 'Vena cava inferior', 'La vena cava es la relación anterior del ganglio celíaco derecho. [[K5 s. 236]]'],
      [451, 299, 'Ganglio celíaco derecho', 'Ambos ganglios celíacos se sitúan sobre los pilares del diafragma. [[K5 s. 236]]'],
      [568, 303, 'Ganglio celíaco izquierdo', 'Las relaciones anteriores del ganglio izquierdo son el páncreas y la arteria esplénica. [[K5 s. 236]]'],
      [510, 333, 'Raíz de la a. celíaca', 'El plexo celíaco rodea esta raíz a la altura de L1. [[K5 s. 236]]'],
      [504, 476, 'Aorta abdominal', 'La continuación del plexo celíaco desciende por la cara anterior de la aorta como plexo aórtico. [[K5 s. 236]]'],
      [824, 347, 'Suprarrenal', 'Las fibras preganglionares que llegan a la médula atraviesan el ganglio celíaco sin hacer sinapsis. [[K5 s. 230]]'],
    ],
    bagirsak: [
      [353, 408, 'Plexo de Meissner', 'La red de ganglios submucosos de la pared intestinal es el plexo de Meissner. [[K5 s. 240]]'],
      [443, 538, 'Plexo de Auerbach', 'La red nerviosa que se ve en profundidad en el corte es el plexo mientérico de Auerbach. [[K5 s. 240]] La fibra eferente vagal que llega hasta aquí se origina en el bulbo raquídeo inferior, y la segunda neurona está en la pared del mismo órgano diana. [[K5 s. 240]]'],
    ],
    pelvis: [
      [650, 212, 'Fibras esplácnicas pélvicas', 'Las fibras proceden de las ramas anteriores de S2–S3 y a veces también de S4. [[K5 s. 241]]'],
      [560, 341, 'Plexo pélvico', 'Los nervios esplácnicos pélvicos se unen al plexo pélvico simpático y desde allí las fibras se distribuyen a los órganos pélvicos. [[K5 s. 237]]'],
      [377, 411, 'Vejiga', 'Las fibras parasimpáticas sacras estimulan la pared de la vejiga e inhiben el esfínter interno. [[K5 s. 241]]'],
      [477, 243, 'Recto', 'La salida sacra da fibras motoras a los músculos del recto e inhibidoras al esfínter anal interno. [[K5 s. 241]]'],
    ],
  };
  // Numara yönleri, işaretin altındaki ince lifleri açıkta bırakır.
  const yonler = {
    cikis: ['r','r','l','r','l'], ramuslar: ['d','l','r','r','r'],
    boyun: ['l','l','l','r','d','r'], lomber: ['l','r','ld','rd','d','d'],
    kalp: ['u','l','r','r'], colyak: ['l','l','r','u','r','r'],
    bagirsak: ['u','d'], pelvis: ['r','r','l','l'],
  };
  const boylar = {
    cikis: 1536, ramuslar: 683, boyun: 936, lomber: 683,
    kalp: 891, colyak: 683, bagirsak: 683, pelvis: 683,
  };

  // Kırpmalar ve noktalar aynı 1024 piksel genişlikteki levhaya göre tanımlıdır.
  function gorunum(dosya, ad, kirp, sira, acik = false) {
    const tumu = isaretler[dosya];
    const secilen = sira ? sira.map(i => tumu[i]) : tumu;
    return {
      ad, kirp, resim: '../img/anatomi/05-' + dosya + (acik ? '-acik' : '') + '.webp', en: 1024, boy: boylar[dosya],
      noktalar: secilen.map(([x, y, ad, metin], k) => {
        const i = sira ? sira[k] : k;
        if (acik) [x, y] = {1:[452,326], 2:[571,326], 3:[512,310]}[i];
        return { x, y, ad, metin, yon: yonler[dosya][i] };
      }),
    };
  }

  function levha(el, baslik, giris, ...gorunumler) {
    const temizle = SEKIL.cizim(el, { baslik, giris, gorunumler });
    const res = el.querySelector('.sk-cz-res');
    function bagla() {
      const i = el.querySelector('[data-g][aria-pressed="true"]').dataset.g;
      const {x:x0, y:y0, width:w, height:h} = res.querySelector('svg').viewBox.baseVal;
      const r = Math.max(w,h) / 30;
      res.querySelectorAll('.sk-cz-p').forEach((g,k) => {
        const {x,y,yon} = gorunumler[i].noktalar[k];
        const dx = yon.includes('r') ? 1 : yon.includes('l') ? -1 : 0;
        const dy = yon.includes('d') ? 1 : yon === 'u' ? -1 : 0;
        const a = Math.min(x0+w-r*1.4, Math.max(x0+r*1.4, x+dx*r*2.6));
        const b = Math.min(y0+h-r*1.4, Math.max(y0+r*1.4, y+dy*r*2.6));
        const boy = g.classList.contains('on') ? r*1.12 : r;
        g.innerHTML = `<path d="M${a} ${b}L${x} ${y}" stroke="white" stroke-width="${r*.24}"/>
          <path d="M${a} ${b}L${x} ${y}" stroke="CanvasText" stroke-width="${r*.11}"/>
          <circle cx="${x}" cy="${y}" r="${r*.22}" style="stroke-width:${r*.09}"/>
          <circle cx="${a}" cy="${b}" r="${boy}" style="stroke-width:${r*.13}"/>
          <text x="${a}" y="${b+r*.45}" text-anchor="middle" style="font-size:${r*1.25}px">${k+1}</text>`;
      });
    }
    bagla();
    const izle = new MutationObserver(bagla);
    izle.observe(res, {childList:true});
    return () => { izle.disconnect(); temizle(); };
  }

  VIZ.an05_cikis = el => levha(el, 'Estaciones de las vías autónomas',
    'Examine el trayecto de la cadena simpática junto a la columna, su unión en el sacro y la terminación de las fibras vagales en la pared del órgano. [[K5 s. 228–229]] [[K5 s. 240]]',
    gorunum('cikis', 'Tronco encefálico y tórax', [270, 0, 490, 700], [0, 1]),
    gorunum('cikis', 'Cadena lumbar', [300, 870, 420, 400], [2]),
    gorunum('cikis', 'Unión sacra', [327, 1160, 365, 376], [3, 4]),
    gorunum('pelvis', 'Salida sacra', [405, 100, 390, 350], [0, 1]),
    gorunum('bagirsak', 'Terminación vagal', [105, 255, 560, 420]));

  VIZ.an05_ramuslar = el => levha(el, 'Nervio espinal y tronco simpático',
    'Siga la rama anterior a lo largo de la costilla y las ramas comunicantes entre el ganglio y la rama anterior. [[K5 s. 226]] [[K5 s. 228–230]]',
    gorunum('ramuslar', 'Nervio espinal', null, [0, 3, 4]),
    gorunum('ramuslar', 'Ramas blanca y gris', [365, 295, 340, 260], [1, 2, 3]));

  VIZ.an05_boyun = el => levha(el, 'Cadena simpática en el cuello',
    'Siga la cadena por detrás de la vaina carotídea. El cuello de la primera costilla es la referencia ósea del paso al tórax. [[K5 s. 229]]',
    gorunum('boyun', 'Cadena cervical', null, [0, 1, 2, 5]),
    gorunum('boyun', 'Entrada torácica', [220, 493, 540, 375], [2, 3, 4]));

  VIZ.an05_lomber = el => levha(el, 'Cadena lumbar y grandes vasos',
    'En la vista caudal, la parte anterior queda arriba. Hay un ganglio detrás de la vena cava, a la derecha del paciente, y otro detrás de la aorta, a su izquierda. [[K5 s. 233–234]]',
    gorunum('lomber', 'Corte axial', null),
    gorunum('lomber', 'Dcha. · cava', [130, 0, 405, 300], [0, 2, 5]),
    gorunum('lomber', 'Izq. · aorta', [465, 0, 420, 300], [1, 3, 4]));

  VIZ.an05_kalp = el => levha(el, 'Relaciones anatómicas de los plexos cardiacos',
    'Localice la red superficial en la concavidad del arco. La carina indica la posición de la red profunda por detrás del arco. [[K5 s. 236]]',
    gorunum('kalp', 'Mediastino', null, [0, 2, 3]),
    gorunum('kalp', 'Bajo el arco', [280, 240, 465, 387], [0, 1, 2, 3]));

  VIZ.an05_colyak = el => levha(el, 'Arteria celíaca y sus ganglios',
    'Localice la raíz de la arteria celíaca que sale de la aorta y los ganglios amarillos a ambos lados de la raíz. [[K5 s. 236–237]]',
    gorunum('colyak', 'Retroperitoneo', null, [0, 3, 4, 5]),
    gorunum('colyak', 'Raíz arterial', [260, 190, 465, 285], [1, 3, 2]),
    gorunum('colyak', 'Sin las ramas', [285, 160, 455, 320], [1, 3, 2], true));

  VIZ.an05_bagirsak = el => levha(el, 'Dos redes nerviosas en la pared intestinal',
    'Avance hacia fuera desde las vellosidades del lado de la luz y localice primero la red submucosa y luego la mientérica. [[K5 s. 240]]',
    gorunum('bagirsak', 'Corte parietal', null),
    gorunum('bagirsak', 'Redes nerviosas', [207, 308, 390, 330]));

  VIZ.an05_pelvis = el => levha(el, 'Salida sacra y órganos pélvicos',
    'Siga las fibras que salen del sacro hasta el plexo pélvico. La vejiga y el recto reciben ramas de esta red. [[K5 s. 237]] [[K5 s. 241]]',
    gorunum('pelvis', 'Órganos pélvicos', null, [2, 3, 1]),
    gorunum('pelvis', 'Fibras sacras', [405, 106, 390, 338], [0, 1, 3]));
})();
