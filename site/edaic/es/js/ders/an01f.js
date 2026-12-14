(function () {
  'use strict';
  const VIZ = window.VIZ;
  VIZ.an01f_kubbeler = (el) => SEKIL.cizim(el, {
    baslik: 'Cara abdominal del diafragma',
    giris: 'En la vista inferior, la parte anterior queda arriba y la derecha del paciente a la izquierda de la imagen. Avance desde el centro tendinoso hacia los pilares y los ligamentos arqueados. [[K5 s. 72–73]]',
    gorunumler: [{ ad: 'Vista inferior · cara abd.', resim: '../img/anatomi/01f-kubbeler.webp', en: 1024, boy: 527, noktalar: [
      { x: 502, y: 111, ad: 'Centro tendinoso', metin: 'El centro tendinoso tiene forma de trébol; su cara superior se une al pericardio fibroso. [[K5 s. 72]]' },
      { x: 425, y: 405, ad: 'Pilar dcho.', metin: 'El pilar derecho, mayor, nace de los cuerpos vertebrales L1, L2 y L3. [[K5 s. 72]] Los nervios esplácnicos atraviesan los pilares. [[K5 s. 74]]' },
      { x: 579, y: 364, ad: 'Pilar izq.', metin: 'El pilar izquierdo nace de los cuerpos vertebrales L1 y L2. [[K5 s. 72]] La vena hemiácigos pasa por el pilar izquierdo. [[K5 s. 74]]' },
      { x: 513, y: 261, ad: 'Ligamento arqueado mediano', metin: 'Es un arco fibroso que une los dos pilares. [[K5 s. 72]]' },
      { x: 325, y: 287, ad: 'Ligamento arqueado medial', metin: 'Se forma por engrosamiento de la fascia sobre el psoas. [[K5 s. 72]] El tronco simpático pasa por detrás de este ligamento. [[K5 s. 74]]' },
      { x: 151, y: 312, ad: 'Ligamento arqueado lateral', metin: 'Fascia condensada sobre el cuadrado lumbar que termina, en posición lateral, cerca del extremo de la duodécima costilla. [[K5 s. 72]]' },
    ] }, { ad: 'Tres orificios · vista cercana', resim: '../img/anatomi/01f-kubbeler.webp', en: 1024, boy: 527, kirp: [240, 70, 465, 302], noktalar: [
      { x: 345, y: 168, ad: 'Orificio de VCI', metin: 'La vena cava inferior atraviesa el diafragma a nivel del cuerpo vertebral T8. [[K5 s. 72]] El nervio frénico derecho perfora el centro tendinoso lateralmente a esta vena. [[K5 s. 75]]' },
      { x: 577, y: 204, ad: 'Hiato esofágico', metin: 'El esófago pasa a nivel de T10; el hiato está reforzado por fibras musculares en forma de cincha procedentes del pilar derecho. [[K5 s. 74]]' },
      { x: 515, y: 290, ad: 'Hiato aórtico', metin: 'La aorta, el conducto torácico y la vena ácigos pasan a nivel de T12, por detrás del ligamento arqueado mediano. [[K5 s. 74]]' },
    ] }],
  });

  VIZ.an01f_kardiya = (el) => SEKIL.cizim(el, {
    baslik: 'Unión esofagogástrica y diafragma',
    giris: 'Descienda por el hiato y localice el punto donde el esófago se une al estómago. [[K5 s. 76]]',
    gorunumler: [{ ad: 'Detalle anterior', resim: '../img/anatomi/01f-kardiya.webp', en: 1024, boy: 683, noktalar: [
      { x: 324, y: 226, ad: 'Cincha crural', metin: 'Las fibras musculares rodean el esófago y refuerzan el hiato. [[K5 s. 74]]' },
      { x: 405, y: 365, ad: 'Esófago abdominal', metin: 'La presión intraabdominal puede aproximar las paredes de este segmento. [[K5 s. 76]]' },
      { x: 411, y: 450, ad: 'Cardias', metin: 'Normalmente la unión se sitúa por debajo del diafragma. [[K5 s. 76]]' },
      { x: 476, y: 435, ad: 'Ángulo esofagogástrico', metin: 'En la hernia por deslizamiento, el ángulo oblicuo normal se aplana. [[K5 s. 76]]' },
      { x: 755, y: 345, ad: 'Fundus', metin: 'En la hernia paraesofágica, el fundus atraviesa el hiato por delante del esófago. [[K5 s. 78]]' },
    ] }],
  });

  VIZ.an01f_gecit = (el) => SEKIL.cizim(el, {
    baslik: 'Orificios del diafragma y niveles vertebrales',
    giris: 'Seleccione los tres orificios en la fila superior y las vértebras correspondientes en la inferior. Cuente las vértebras de izquierda a derecha empezando por T1. [[K5 s. 72–74]]',
    gorunumler: [{ ad: 'Tres vías de paso y columna torácica', resim: '../img/anatomi/01f-gecit.webp', en: 1024, boy: 683, noktalar: [
      { x: 153, y: 190, ad: 'Vena cava inferior', metin: 'La vena cava inferior atraviesa el centro tendinoso a la altura del cuerpo de T8. [[K5 s. 72–75]] Algunas fibras del nervio frénico derecho pueden acompañar a la vena por este orificio. [[K5 s. 75]]' },
      { x: 512, y: 181, ad: 'Esófago', metin: 'A nivel de T10, el esófago está acompañado por los nervios vagos y por las ramas esofágicas de los vasos gástricos izquierdos. [[K5 s. 74]]' },
      { x: 814, y: 241, ad: 'Aorta', metin: 'La aorta pasa a nivel de T12, por detrás del ligamento arqueado mediano, junto con el conducto torácico y la vena ácigos. [[K5 s. 74]]' },
      { x: 636, y: 522, ad: 'Cuerpo de T8', metin: 'El orificio de la cava, el más alto de los tres pasos principales, está a la altura de este cuerpo vertebral. [[K5 s. 72–74]]' },
      { x: 793, y: 522, ad: 'Cuerpo de T10', metin: 'Es el nivel del hiato esofágico. [[K5 s. 74]]' },
      { x: 953, y: 522, ad: 'Cuerpo de T12', metin: 'Es el nivel en el que la aorta pasa entre los pilares. [[K5 s. 74]]' },
    ] }],
  });

  VIZ.an01f_frenik = (el) => SEKIL.cizim(el, {
    baslik: 'Paso de los nervios frénicos por el diafragma',
    giris: 'En la vista anterior, la derecha del paciente queda a la izquierda de la imagen. Siga los nervios amarillos desde la cara torácica hasta sus ramas terminales en la cara abdominal. [[K5 s. 75]]',
    gorunumler: [{ ad: 'Frontal · corte parcial', resim: '../img/anatomi/01f-frenik.webp', en: 1024, boy: 683, noktalar: [
      { x: 300, y: 294, ad: 'n. frénico derecho', metin: 'El nervio principal perfora el centro tendinoso lateralmente a la vena cava inferior. [[K5 s. 75]]' },
      { x: 331, y: 258, ad: 'Vena cava inferior', metin: 'Algunas fibras del nervio frénico derecho pueden pasar con la vena por el orificio de la cava. [[K5 s. 75]]' },
      { x: 616, y: 276, ad: 'Inserción del pericardio', metin: 'Para localizar el paso del nervio izquierdo, siga el borde por el que el pericardio se inserta en el diafragma. [[K5 s. 75]]' },
      { x: 709, y: 345, ad: 'n. frénico izquierdo', metin: 'El nervio izquierdo perfora la porción muscular del diafragma aproximadamente 1 cm en sentido lateral respecto a la inserción del pericardio. [[K5 s. 75]]' },
      { x: 237, y: 390, ad: 'Ramas terminales en la cara abdominal', metin: 'Las fibras terminales de ambos nervios frénicos entran en el músculo diafragma por su cara abdominal. [[K5 s. 75]]' },
    ] }],
  });

  const solunum = {
    sakin: 'En la respiración tranquila, el rango de movimiento del diafragma es de 1,5 cm. [[K5 s. 75]]',
    derin: 'En la respiración profunda, el rango de movimiento alcanza 7–13 cm. [[K5 s. 75]]',
    zorlu: 'En la espiración forzada, la pared abdominal anterior se contrae. El aumento de la presión intraabdominal empuja el diafragma hacia arriba. [[K5 s. 75]]',
  };

  VIZ.an01f_hareket = (el) => SEKIL.sahne(el, {
    baslik: 'Movimiento del diafragma a lo largo del ciclo respiratorio',
    vb: [560, 340], vbDar: [360, 340], hareket: true, sure: 8,
    secenek: { id: 'tip', ad: 'Respiración', liste: [
      { d: 'sakin', ad: 'Tranquila' }, { d: 'derin', ad: 'Profunda' }, { d: 'zorlu', ad: 'Espiración forzada' },
    ] },
    ciz: (S, t, p) => {
      // Önden kesitte hastanın sağı solda. Çizim uzunluk ölçeği taşımaz.
      const faz = t === 8 ? 1 : (1 - Math.cos(t * Math.PI / 4)) / 2;
      const zorlu = p.tip === 'zorlu';
      const inis = zorlu ? 1 - faz : faz;
      const genlik = p.tip === 'sakin' ? 13 : 37;
      const tepe = 172 + genlik * inis - (zorlu ? 12 * faz : 0);
      const merkez = 194 + 5 * inis;
      const kenar = 227 - 8 * inis;
      const dis = 39 - 8 * inis;
      const ilkYari = t <= 4 || t === 8;
      const evre = zorlu ? (ilkYari ? 'Espiración forzada' : 'Inspiración') : (ilkYari ? 'Inspiración' : 'Espiración');
      const yol = (d, dolgu, renk, w = 1.6) => `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
      let resim = '';
      for (const sag of [true, false]) {
        const y = tepe + (sag ? 0 : 8);
        const yay = `M ${dis} ${kenar} C ${dis + 6} ${y + 2} 88 ${y - 19} 126 ${y} Q 156 ${y + 15} 180 ${merkez}`;
        // Akciğerin alt kenarı kasın üst konturunu her karede izler.
        let yari = yol(`${yay} Q 152 ${merkez - 36} 153 136 Q 163 109 151 84
          C 145 65 145 37 131 41 C 97 48 50 121 ${dis + 4} 178 Q ${dis} 199 ${dis} ${kenar} Z`,
          'basic-soft', 'basic');
        const dal = `M178 80 Q161 98 142 105 Q122 118 106 142 L89 ${y - 12}
          M141 106 Q125 96 115 86 M128 117 Q110 119 96 129 M107 141 Q111 148 116 ${y - 9}
          M126 97 L121 86 M103 125 L89 138`;
        yari += yol(dal, 'none', 'basic', 2.3);
        yari += yol(`${yay} l0 7 Q153 ${y + 24} 124 ${y + 9}
          C85 ${y - 7} ${dis + 12} ${y + 12} ${dis} ${kenar + 9} Z`, 'clin-soft', 'clin', 2.3);
        // Alt kaburga uçları toraks tabanıyla birlikte açılır.
        for (let i = 0; i < 4; i++) {
          const x = dis + 3 + (3 - i) ** 2 * 1.8;
          const h = kenar - 10 - (3 - i) * 25;
          yari += yol(`M${x} ${h} q-9 -2 -8 -10 q4 -9 10 -9 q6 1 5 8 q-1 8 -7 11Z`, 'paper', 'muted');
        }
        if (zorlu && ilkYari) yari += S.ok([ [100, 259], [100, y + 20] ], { renk: 'clin', w: 2.5 });
        resim += sag ? yari : `<g transform="translate(360 0) scale(-1 1)">${yari}</g>`;
      }
      resim += yol('M174 43 L186 43 L186 77 Q190 85 205 96 L200 102 Q185 94 180 87 Q174 94 158 102 L154 96 Q169 86 174 77Z', 'basic-soft', 'basic');
      resim += yol(`M163 ${merkez - 4} Q180 ${merkez + 4} 197 ${merkez - 4} L197 ${merkez + 3} Q180 ${merkez + 11} 163 ${merkez + 3}Z`, 'paper', 'clin');
      return `<g transform="translate(${(S.w - 360) / 2} 0)">` + resim
        + S.t(180, 23, evre, { a: 'middle', c: 'b' })
        + S.t(180, 286, 'Centro tendinoso', { a: 'middle' })
        + S.cizgi([ [180, merkez + 12], [180, 266] ], { renk: 'muted', w: 1 })
        + S.t(180, 320, 'Vista anterior', { a: 'middle', c: 'm k' }) + '</g>';
    },
    metin: (p, t) => solunum[p.tip] + ' ' + ((p.tip === 'zorlu' ? (t > 4 && t < 8) : (t <= 4 || t === 8))
      ? 'En la inspiración, las cúpulas descienden más que el centro tendinoso. El reborde costal inferior se eleva y se abre hacia fuera. [[K5 s. 75]]'
      : 'En la espiración, el diafragma se relaja. [[K5 s. 75]]'),
  });

  VIZ.an01f_herni = (el) => SEKIL.cizim(el, {
    baslik: 'Posición del cardias y del fundus respecto al hiato',
    giris: 'A la izquierda se ve la hernia por deslizamiento y a la derecha la paraesofágica. Por encima del diafragma está el tórax y por debajo el abdomen. En cada corte, siga el esófago hasta el cardias. [[K5 s. 77–78]]',
    gorunumler: [{ ad: 'Cortes de las dos hernias', resim: '../img/anatomi/01f-herni.webp', en: 1024, boy: 683, noktalar: [
      { x: 238, y: 151, ad: 'Deslizamiento · cardias', metin: 'Cuando el paciente se tumba o se inclina hacia delante, la porción inferior del esófago y la superior del estómago se deslizan al tórax por el hiato laxo. [[K5 s. 78]] Al ascender la unión, el ángulo esofagogástrico se aplana. [[K5 s. 76]]' },
      { x: 335, y: 188, ad: 'Deslizamiento · fundus', metin: 'La parte superior del estómago atraviesa el diafragma junto con el cardias. [[K5 s. 78]]' },
      { x: 409, y: 278, ad: 'Diafragma', metin: 'En el tipo por deslizamiento, el cardias asciende por encima del diafragma; en el paraesofágico queda por debajo. [[K5 s. 78]]' },
      { x: 756, y: 395, ad: 'Tipo paraesofágico · cardias', metin: 'En este tipo, menos frecuente, el cardias permanece en el abdomen y la unión cardioesofágica se conserva. [[K5 s. 78]]' },
      { x: 829, y: 205, ad: 'Tipo paraesofágico · fundus', metin: 'El fundus pasa por delante del esófago y asciende rodando al tórax a través del hiato. [[K5 s. 78]]' },
    ] }],
  });
})();
