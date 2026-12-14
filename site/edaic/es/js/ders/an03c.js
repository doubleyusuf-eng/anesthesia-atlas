(function () {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});

  VIZ.an03c_konus = el => SEKIL.cizim(el, {
    baslik:'Cono medular, filum terminal y cola de caballo', giris:'En la vista posterior, distinga el fino filum central de las raíces nerviosas que lo rodean. [[K5 s. 137–138]]',
    gorunumler:[{ad:'Posterior',resim:'../img/anatomi/03c-konus.webp',en:1024,boy:1536,noktalar:[
      nokta(510,420,'Cono medular','Es el extremo inferior afilado de la médula y en el adulto se encuentra, por término medio, a la altura del disco L1–L2. [[K5 s. 137]]'),
      nokta(510,862,'Filum terminal','El hilo brillante que continúa hacia abajo desde la punta del cono está formado sobre todo por piamadre. [[K5 s. 137]]'),
      nokta(736,860,'Cola de caballo','Las raíces nerviosas lumbares y sacras descienden hacia sus propios agujeros intervertebrales. [[K5 s. 137]]')
    ]}]
  });
  VIZ.an03c_ventrikuller = el => SEKIL.cizim(el, {
    baslik:'Vista lateral de las cavidades del LCR', giris:'Empiece en el ventrículo lateral y siga el tercer ventrículo, el acueducto y el cuarto ventrículo. [[K5 s. 136]]',
    gorunumler:[{ad:'Oblicua izquierda',resim:'../img/anatomi/03c-ventrikuller.webp',en:1024,boy:683,noktalar:[
      nokta(402,62,'Ventrículo lateral','El plexo coroideo del ventrículo lateral participa en la producción de LCR. [[K5 s. 136]]'),
      nokta(350,276,'Tercer ventrículo','El líquido de los ventrículos laterales pasa a esta cavidad por los agujeros de Monro. [[K5 s. 136]]'),
      nokta(570,402,'Acueducto','Es el conducto que une el tercer y el cuarto ventrículo. [[K5 s. 136]]'),
      nokta(601,524,'Cuarto ventrículo','Desde aquí el LCR sale al espacio subaracnoideo por la abertura de Magendie, central, y las de Luschka, laterales. [[K5 s. 136]]')
    ]}]
  });

  const meninks = { ad:'Conducto abierto por detrás', resim:'../img/anatomi/03c-meninks.webp', en:1024, boy:1229 };
  VIZ.an03c_katman = el => SEKIL.cizim(el, {
    baslik:'De la pared posterior del conducto vertebral a la médula',
    giris:'En el conducto abierto por detrás, empiece en el ligamento amarillo y avance hacia delante, hacia la superficie de la médula. [[K5 s. 130–132]]',
    gorunumler:[{...meninks, noktalar:[
      nokta(513,103,'Ligamento amarillo','Junto con las láminas forma el límite posterior del espacio epidural. [[K5 s. 132]]'),
      nokta(516,206,'Espacio epidural','En este espacio está la grasa que sostiene el saco dural desde fuera. [[K5 s. 131]]'),
      nokta(714,455,'Duramadre','La vaina fibrosa levantada hacia un lado es continuación de la capa meníngea de la duramadre craneal. [[K5 s. 130–131]]'),
      nokta(456,437,'Aracnoides','La fina membrana tapiza la cara interna de la duramadre. [[K5 s. 131]] Solo una fina capa de líquido seroso separa sus caras enfrentadas. [[K5 s. 132]]'),
      nokta(540,533,'Espacio subaracnoideo','Contiene LCR entre la aracnoides y la piamadre. [[K5 s. 131–132]]'),
      nokta(472,818,'Piamadre','La piamadre, que lleva los vasos, se adhiere a la superficie de la médula y penetra en sus surcos. [[K5 s. 131]]')
    ]}]
  });
  VIZ.an03c_epidural = el => SEKIL.cizim(el, {
    baslik:'Dianas epidural e intratecal',
    giris:'De atrás adelante, el orden es: ligamento amarillo, espacio epidural, duramadre, aracnoides, espacio subaracnoideo y piamadre. [[K5 s. 130–132]] Los números indican las dianas tisulares de las dos técnicas. [[K5 s. 132–135]]',
    gorunumler:[{...meninks, noktalar:[
      nokta(513,103,'Resistencia en el ligamento amarillo','Mientras la aguja de Tuohy avanza por el ligamento amarillo, se ejerce presión continua sobre la solución salina fisiológica de la jeringa. [[K5 s. 135]]'),
      nokta(516,206,'Pérdida de resistencia en el espacio epidural','Cuando el bisel de la aguja sale del ligamento, la resistencia disminuye bruscamente. [[K5 s. 135]] Se hace avanzar el catéter epidural fino por fuera de la duramadre. [[K5 s. 135]]'),
      nokta(540,533,'Diana intratecal en la técnica combinada','La aguja espinal fina pasa a través de la de Tuohy. [[K5 s. 135]] El fármaco intratecal llega al LCR del espacio subaracnoideo. [[K5 s. 132–135]]')
    ]}]
  });

  VIZ.an03c_akis = el => SEKIL.sahne(el, {
    baslik:'Diferencia de presión en la vellosidad aracnoidea y absorción del LCR',
    vb:[640,330], vbDar:[360,390], hareket:true,
    secenek:{id:'basinc', ad:'Presiones del LCR y del seno venoso', liste:[
      {d:'yuksek',ad:'Presión del LCR mayor'}, {d:'esit',ad:'Presiones iguales'}
    ]},
    metin:p => p.basinc === 'yuksek'
      ? 'Cuando la presión del LCR supera la presión venosa, el líquido pasa de la vellosidad al seno venoso. Las vellosidades craneales reabsorben aproximadamente cuatro quintos del LCR. [[K5 s. 136]]'
      : 'Cuando las presiones se igualan, desaparece la diferencia de presión que permite la absorción pasiva del LCR desde la vellosidad hacia el seno. [[K5 s. 136]]',
    ciz:(S,t,p) => {
      const x = S.dar ? 25 : 12;
      const etiketler = ['Seno venoso','Vellosidad aracnoidea','Espacio subaracnoideo'];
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
        svg += S.t(10,343,'1  Seno venoso',{c:'k b'}) + S.t(162,343,'2  Vellosidad aracnoidea',{c:'k b'})
          + S.t(10,373,'3  Espacio subaracnoideo',{c:'k b'});
      }
      return svg;
    }
  });

  VIZ.an03c_duzey = el => SEKIL.cizim(el, {
    baslik:'Nivel de la punta del cono respecto a los cuerpos vertebrales',
    giris:'A la izquierda se ve el adulto y a la derecha el recién nacido. En ambas vistas cuente los cuerpos de arriba abajo como L1, L2, L3. [[K5 s. 137–138]]',
    gorunumler:[{ad:'Comparación sagital', resim:'../img/anatomi/03c-duzey.webp', en:1024, boy:683, noktalar:[
      nokta(329,234,'Punta del cono en el adulto','Por término medio, el cono termina a la altura del disco L1–L2. [[K5 s. 137–138]] El nivel individual puede variar entre T12 y L3. [[K5 s. 137–138]]'),
      nokta(735,552,'Punta del cono en el recién nacido','El cono llega al borde inferior del cuerpo de la tercera vértebra lumbar. [[K5 s. 137–138]]')
    ]}]
  });

  const damarLevhasi = { resim:'../img/anatomi/03c-damar.webp', en:1024, boy:512 };
  const enineKesit = { ...damarLevhasi, ad:'Corte transversal', kirp:[0,0,625,512] };
  VIZ.an03c_kesit = el => SEKIL.cizim(el, {
    baslik:'Plano básico del corte de la médula',
    giris:'La cara posterior está arriba y la anterior abajo. Mire desde la fisura mediana anterior hacia el centro. [[K5 s. 139–140]]',
    gorunumler:[{...enineKesit, noktalar:[
      nokta(441,154,'Asta posterior','La sustancia gelatinosa ocupa el vértice de la fina asta posterior. [[K5 s. 140]]'),
      nokta(441,299,'Asta anterior','Las grandes células de la ancha asta anterior son neuronas motoras. [[K5 s. 140]]'),
      nokta(323,243,'Conducto central','El estrecho conducto situado en el centro de la sustancia gris contiene LCR. [[K5 s. 140]]'),
      nokta(134,235,'Sustancia blanca','Rodea la sustancia gris y está formada sobre todo por fibras mielínicas longitudinales. [[K5 s. 140]]')
    ]}]
  });

  VIZ.an03c_yollar = el => SEKIL.cizim(el, {
    baslik:'Vías descendentes y ascendentes de la médula',
    giris:'Los puntos indican las zonas de las vías en la sustancia blanca. Relacione el lado por el que cada vía entra en la médula o sale de ella con el nivel en el que se cruza. [[K5 s. 140–141]]',
    gorunumler:[{...enineKesit, noktalar:[
      nokta(495,159,'Vía piramidal lateral','Las fibras de la corteza motora forman la decusación piramidal en el bulbo raquídeo, descienden por la mitad contraria de la médula y hacen sinapsis con las células motoras del asta anterior. [[K5 s. 140]]'),
      nokta(357,107,'Columna posterior','La mayoría de las fibras que entran por la raíz posterior ascienden por el mismo lado sin cruzarse hasta el bulbo raquídeo, donde hacen sinapsis en los núcleos bulbares. [[K5 s. 141]] Las fibras que se cruzan tras la sinapsis llegan al tálamo. [[K5 s. 141]]'),
      nokta(530,250,'Vía espinotalámica lateral','Las aferencias que entran por la raíz posterior ascienden uno o dos segmentos y hacen sinapsis en el asta posterior. [[K5 s. 141]] Después las fibras se cruzan en la médula y ascienden por el lado contrario hasta el tálamo. [[K5 s. 141]]')
    ]}]
  });

  VIZ.an03c_damar = el => SEKIL.cizim(el, {
    baslik:'Irrigación arterial de la médula',
    giris:'En el corte, localice la arteria espinal anterior y las arterias espinales posteriores; en la vista anterior, el punto donde la gran arteria radicular se une a la arteria espinal anterior. [[K5 s. 142–145]]',
    gorunumler:[
      {...enineKesit, noktalar:[
        nokta(322,458,'Arteria espinal anterior','En el agujero magno confluyen dos ramas, una de cada arteria vertebral. [[K5 s. 142]] La arteria resultante desciende por la fisura mediana anterior y nutre la médula situada delante de las columnas grises posteriores. [[K5 s. 142]]'),
        nokta(192,83,'Arterias espinales posteriores','De cada lado salen uno o dos vasos de la arteria cerebelosa posteroinferior, que nutren las columnas grises y blancas posteriores. [[K5 s. 143]]')
      ]},
      {...damarLevhasi, ad:'Vista anterior', kirp:[630,0,394,512], noktalar:[
        nokta(906,182,'Arteria de Adamkiewicz','Esta gran arteria radicular anterior procede con más frecuencia del lado izquierdo. [[K5 s. 144]] Refuerza las arterias espinales anterior y posterior y puede aportar la mayor parte de la irrigación de los dos tercios inferiores de la médula. [[K5 s. 144–145]]')
      ]}
    ]
  });
  const lezyonLevhasi = {resim:'../img/anatomi/03c-lezyon.webp',en:1024,boy:683};
  const solBacak = [709,412], sagBacak = [871,412];
  VIZ.an03c_lezyon = el => SEKIL.cizim(el, {
    baslik:'Hemisección medular izquierda y pérdida por debajo de la lesión',
    giris:'La zona rosa indica la hemisección izquierda. El primer punto señala la vía seccionada y el segundo, el lado de la pérdida de función en el miembro visto por detrás. [[K5 s. 140–141]] [[K5 s. 146]]',
    gorunumler:[
      {...lezyonLevhasi, ad:'Movimiento', noktalar:[
        nokta(121,222,'Vía piramidal lateral izquierda','Las fibras motoras descienden por la médula después de cruzarse en el bulbo raquídeo. [[K5 s. 140]]'),
        nokta(...solBacak,'Parálisis izquierda','La sección de la vía piramidal izquierda produce parálisis del miembro izquierdo por debajo de la lesión. [[K5 s. 146]]')
      ]},
      {...lezyonLevhasi, ad:'Posición', noktalar:[
        nokta(271,181,'Columna post. izq.','Las fibras que llevan la información de posición ascienden por la médula del mismo lado. [[K5 s. 141]]'),
        nokta(...solBacak,'Pérdida de la sensibilidad de posición a la izquierda','En el miembro paralizado se pierden la sensibilidad de posición y de movimiento y la discriminación táctil. [[K5 s. 146]]')
      ]},
      {...lezyonLevhasi, ad:'Dolor y temperatura', noktalar:[
        nokta(70,394,'Vía espinotalámica lateral izquierda','Las fibras de dolor y temperatura procedentes de la derecha se cruzan en la médula y ascienden por el lado izquierdo. [[K5 s. 141]]'),
        nokta(...sagBacak,'Pérdida de sensibilidad termoalgésica derecha','La sensibilidad al dolor y a la temperatura se pierde en el miembro del lado contrario a la lesión, que conserva la función motora. [[K5 s. 146]]')
      ]}
    ]
  });
})();
