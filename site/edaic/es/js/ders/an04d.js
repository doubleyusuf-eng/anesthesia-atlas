(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.an04d_interkostal = (el) => SEKIL.cizim(el, {
    baslik: '¿Qué estructura está más abajo en el surco costal?',
    giris: 'En el surco costal, la vena está arriba y, debajo de ella, la arteria y el nervio. [[K5 s. 191]] Para localizar el nervio intercostal, busque primero el borde inferior de la costilla superior y siga el surco hacia abajo. [[K5 s. 190–191]]',
    gorunumler: [{
      ad: 'Corte costal', resim: '../img/anatomi/04d-interkostal.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 566, y: 422, ad: 'Costilla sup.', metin: 'En el espacio intercostal, vena, arteria y nervio se ordenan de arriba abajo. [[K5 s. 191]]' },
        { x: 483, y: 595, ad: 'Vena intercostal', metin: 'La vena está por encima de la arteria. [[K5 s. 191]]' },
        { x: 451, y: 662, ad: 'Arteria intercostal', metin: 'La arteria discurre entre la vena y el nervio. [[K5 s. 191]]' },
        { x: 387, y: 733, ad: 'Nervio intercostal', metin: 'A la altura del ángulo costal, el nervio se sitúa entre los músculos intercostal interno e intercostal íntimo. [[K5 s. 190–191]]' },
        { x: 560, y: 1213, ad: 'Costilla inf.', metin: 'La rama colateral del nervio discurre por el borde inferior del espacio intercostal. [[K5 s. 191]]' },
      ],
    }],
  });

  VIZ.an04d_karin = (el) => SEKIL.cizim(el, {
    baslik: 'Entre el reborde costal y la vaina del recto',
    giris: 'Compare T7–T8, que alcanzan la vaina del recto, con T9–T11, que primero discurren entre los músculos oblicuo interno y transverso del abdomen. [[K5 s. 191–192]]',
    gorunumler: [{
      ad: 'Vista interna', resim: '../img/anatomi/04d-karin.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 393, y: 181, ad: 'Dirección de ambos n. sup.', metin: 'En su corto trayecto intraabdominal, T7 y T8 se dirigen hacia arriba y medialmente y penetran en la hoja posterior de la vaina del recto. [[K5 s. 191–192]]' },
        { x: 491, y: 333, ad: 'Nervio intermedio', metin: 'T9 sigue un trayecto aproximadamente transversal. [[K5 s. 192]]' },
        { x: 495, y: 506, ad: 'Dirección de los n. inf.', metin: 'T10 y T11 se dirigen hacia abajo al avanzar hacia el recto. [[K5 s. 192]]' },
        { x: 745, y: 435, ad: 'Vaina del recto', metin: 'T9–T11 alcanzan la hoja posterior de la vaina pasando entre el oblicuo interno y el transverso. [[K5 s. 192]]' },
        { x: 873, y: 523, ad: 'Recto del abdomen', metin: 'Los nervios atraviesan el recto y la hoja anterior de la vaina y salen a la piel. [[K5 s. 192]]' },
        { x: 196, y: 410, ad: 'Oblicuo interno', metin: 'En la pared abdominal, los tres nervios intercostales inferiores se sitúan entre el oblicuo interno y el transverso. [[K5 s. 192]]' },
      ],
    }],
  });

  VIZ.an04d_psoas = (el) => SEKIL.cizim(el, {
    baslik: 'Cara y dos bordes del psoas',
    giris: 'Siga las ramas del borde lateral de arriba abajo. Para localizar el nervio genitofemoral, pase a la cara anterior del músculo y, para el nervio obturador, a su borde medial. [[K5 s. 194–196]]',
    gorunumler: [{
      ad: 'De frente', resim: '../img/anatomi/04d-psoas.webp', en: 1024, boy: 936,
      noktalar: [
        { x: 465, y: 169, ad: 'Nervio iliohipogástrico', metin: 'Nace de la parte superior de L1 y discurre por encima del nervio ilioinguinal. [[K5 s. 193–194]]' },
        { x: 384, y: 226, ad: 'Nervio ilioinguinal', metin: 'Esta rama, de origen L1, aparece en el borde lateral del psoas, por debajo del nervio iliohipogástrico. [[K5 s. 193–194]]' },
        { x: 292, y: 465, ad: 'Nervio cutáneo lateral del muslo', metin: 'Cruza el músculo ilíaco y se dirige al extremo lateral del ligamento inguinal. [[K5 s. 196]]' },
        { x: 399, y: 753, ad: 'Nervio femoral', metin: 'Desciende al muslo por el surco entre el psoas y el ilíaco. [[K5 s. 198]]' },
        { x: 567, y: 486, ad: 'Nervio genitofemoral', metin: 'Tras perforar el músculo y salir a su cara anterior, desciende hacia el ligamento inguinal. [[K5 s. 195]]' },
        { x: 661, y: 599, ad: 'Nervio obturador', metin: 'Desde el borde medial del psoas llega al estrecho superior de la pelvis. [[K5 s. 200]]' },
      ],
    }],
  });

  VIZ.an04d_kasik = (el) => SEKIL.cizim(el, {
    baslik: 'Espina ilíaca anterosuperior y ligamento inguinal',
    giris: 'Localice la espina ilíaca anterosuperior y siga el nervio que pasa bajo el extremo lateral del ligamento hasta el origen del sartorio. [[K5 s. 196–198]]',
    gorunumler: [{
      ad: 'De frente', resim: '../img/anatomi/04d-kasik.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 107, y: 87, ad: 'Espina ilíaca ant. sup.', metin: 'El nervio cutáneo lateral pasa medialmente a este punto de referencia óseo. [[K5 s. 198]]' },
        { x: 444, y: 211, ad: 'Lig. inguinal', metin: 'El nervio suele pasar por debajo del extremo lateral del ligamento y a veces lo atraviesa. [[K5 s. 196–198]]' },
        { x: 228, y: 196, ad: 'Nervio cutáneo lateral', metin: 'Sobre el origen del sartorio se divide en ramas anterior y posterior. [[K5 s. 196]]' },
        { x: 339, y: 471, ad: 'Sartorio', metin: 'Para seguir la entrada del nervio en el muslo, localice el origen del sartorio. [[K5 s. 196]]' },
      ],
    }],
  });

  VIZ.an04d_femoral = (el) => SEKIL.cizim(el, {
    baslik: 'Relación de la vaina femoral con el nervio',
    giris: 'Localice primero el ligamento inguinal y, después, los vasos que pasan por debajo. En la base del triángulo femoral, el nervio se sitúa sobre el ilíaco, a un través de dedo del borde lateral de la arteria. [[K5 s. 198]]',
    gorunumler: [{
      ad: 'De frente', resim: '../img/anatomi/04d-femoral.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 678, y: 282, ad: 'Lig. inguinal', metin: 'El nervio femoral se divide en sus ramas terminales nada más pasar bajo el ligamento. [[K5 s. 198]]' },
        { x: 362, y: 246, ad: 'Nervio femoral', metin: 'Procedente del surco psoas-ilíaco, el nervio se sitúa sobre el ilíaco, en la base del triángulo. [[K5 s. 198]]' },
        { x: 541, y: 352, ad: 'Arteria femoral', metin: 'Busque el nervio en el lado lateral de la arteria. [[K5 s. 198]]' },
        { x: 618, y: 365, ad: 'Vena femoral', metin: 'La vena se encuentra junto con la arteria dentro de la vaina femoral. [[K5 s. 198–199]]' },
        { x: 576, y: 454, ad: 'Vaina femoral', metin: 'La rama motora del pectíneo pasa por detrás de la vaina que contiene los dos vasos. [[K5 s. 198–199]]' },
      ],
    }],
  });

  VIZ.an04d_safen = (el) => SEKIL.cizim(el, {
    baslik: 'Del canal de los aductores al maléolo medial',
    giris: 'En la primera vista, siga el nervio safeno desde el lado lateral al medial de la arteria femoral. [[K5 s. 199]] En la segunda vista, localice el paso conjunto de la vena safena magna y el nervio por delante del maléolo medial. [[K5 s. 199]]',
    gorunumler: [{
      ad: 'Canal aductor', resim: '../img/anatomi/04d-safen.webp', en: 1024, boy: 3072, kirp: [0, 0, 1024, 1536],
      noktalar: [
        { x: 349, y: 284, ad: 'Nervio (prox.)', metin: 'Al entrar en el canal, el nervio safeno está lateral a la arteria femoral. [[K5 s. 199]]' },
        { x: 461, y: 709, ad: 'Cruce anterior', metin: 'Dentro del canal de los aductores, el nervio cruza por delante de la arteria. [[K5 s. 199]]' },
        { x: 589, y: 1059, ad: 'Nervio (dist.)', metin: 'El nervio, ya medial a la arteria, sale de la parte inferior del canal entre el sartorio y el grácil. [[K5 s. 199]]' },
      ],
    }, {
      ad: 'Pierna y pie', resim: '../img/anatomi/04d-safen.webp', en: 1024, boy: 3072, kirp: [0, 1536, 1024, 1536],
      noktalar: [
        { x: 598, y: 2022, ad: 'Nervio safeno', metin: 'La rama principal discurre a lo largo del borde medial de la tibia. [[K5 s. 199]]' },
        { x: 586, y: 2570, ad: 'Vena safena magna', metin: 'Al abordar quirúrgicamente la vena en el tobillo, el nervio safeno que la acompaña puede lesionarse. [[K5 s. 199]]' },
        { x: 611, y: 2768, ad: 'Maléolo medial', metin: 'El nervio y la vena pasan por delante de esta prominencia ósea. [[K5 s. 199]]' },
        { x: 272, y: 2954, ad: 'Base del dedo gordo', metin: 'El trayecto distal del nervio safeno llega hasta la base del dedo gordo del pie. [[K5 s. 199]]' },
      ],
    }],
  });

  VIZ.an04d_obturator = (el) => SEKIL.cizim(el, {
    baslik: 'El músculo entre las dos ramas',
    giris: 'Siga la rama anterior sobre la superficie del aductor corto. La rama posterior, profunda al aductor corto, desciende sobre el aductor mayor. [[K5 s. 197]] [[K5 s. 200]]',
    gorunumler: [{
      ad: 'Anteromedial', resim: '../img/anatomi/04d-obturator.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 701, y: 150, ad: 'Rama sup. del pubis', metin: 'Si existe, el nervio obturador accesorio cruza la rama superior del pubis. [[K5 s. 200–201]]' },
        { x: 589, y: 173, ad: 'Conducto obturador', metin: 'Dentro del conducto, el nervio obturador se divide en ramas anterior y posterior. [[K5 s. 200]]' },
        { x: 419, y: 547, ad: 'R. ant.', metin: 'En el muslo discurre sobre la superficie del aductor corto, profunda al pectíneo y al aductor largo. [[K5 s. 200]]' },
        { x: 502, y: 570, ad: 'Aductor corto', metin: 'Este músculo separa las ramas anterior y posterior del nervio obturador. [[K5 s. 200]]' },
        { x: 333, y: 954, ad: 'R. post.', metin: 'Desde un plano profundo al aductor corto llega al aductor mayor y emite la rama articular hacia la rodilla. [[K5 s. 197]] [[K5 s. 200]]' },
        { x: 493, y: 1110, ad: 'Aductor mayor', metin: 'La rama posterior del nervio obturador y el nervio ciático participan en la inervación de este músculo. [[K5 s. 200]]' },
      ],
    }],
  });

})();
