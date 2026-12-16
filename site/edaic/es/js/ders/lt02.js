(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Üç olgudan biri seçildiğinde karar ağacının tamamı görünür kalır.
  function kararAgaci(el, veri) {
    return SEKIL.adim(el, {
      baslik: veri.baslik, vb: [640, 348], vbDar: [380, 360], oto: false,
      adimlar: veri.olgular.map(([ad, metin]) => ({ ad, metin })),
      ortak(S, secim) {
        const merkez = S.w / 2, sol = S.w * .245, sag = S.w - sol;
        const yari = S.dar ? 87 : 110, dy = 42;
        const ortala = { a: 'middle', c: 'b k', lh: 16 };
        function karar(x, y, satir, etkin) {
          const renk = etkin ? 'accent' : 'muted';
          return S.cizgi([ [x, y - dy], [x + yari, y], [x, y + dy], [x - yari, y], [x, y - dy] ],
            { renk, dolgu: etkin ? 'accent-soft' : 'paper' })
            + S.t(x, y - 3, satir, ortala);
        }
        function dal(x, y, hedef, bitis, ad, etkin) {
          const renk = etkin ? 'accent' : 'muted';
          return S.ok([ [x, y], [x, y + 13], [hedef, y + 13], [hedef, bitis] ],
            { renk, w: etkin ? 3.4 : 1.4 })
            + S.t(hedef + (hedef < x ? 10 : -10), y + 34, ad,
              { a: hedef < x ? 'start' : 'end', c: 'k', renk });
        }
        function sonuc(x, y, satir, etkin) {
          return S.kutu(x - yari, y, 2 * yari, 48, {
            yazi: satir, yc: 'b k', lh: 16, renk: etkin ? 'accent' : 'line',
            dolgu: etkin ? 'accent-soft' : 'paper', r: 16
          });
        }
        return karar(merkez, 50, veri.sorular[0], true)
          + dal(merkez, 92, sol, 150, veri.dallar[0], secim === 0)
          + dal(merkez, 92, sag, 138, veri.dallar[1], secim !== 0)
          + sonuc(sol, 151, veri.sonuclar[0], secim === 0)
          + karar(sag, 181, veri.sorular[1], secim !== 0)
          + dal(sag, 223, sol, 288, veri.dallar[2], secim === 1)
          + S.ok([ [sag, 223], [sag, 288] ], {renk: secim === 2 ? 'accent' : 'muted', w: secim === 2 ? 3.4 : 1.4})
          + S.t(sag + 10, 263, veri.dallar[3], {c:'k'})
          + sonuc(sol, 290, veri.sonuclar[1], secim === 1)
          + sonuc(sag, 290, veri.sonuclar[2], secim === 2);
      }
    });
  }

  VIZ.lt02_tani = (el) => kararAgaci(el, {
    baslik: 'Elección entre coronariografía (CAG) y TC tras el RCE',
    sorular: [ ['¿Está indicada', 'la CAG urgente?'], ['¿Lesión culpable', 'en la CAG?'] ],
    dallar: ['No', 'Sí', 'No', 'Sí'],
    sonuclar: [ ['Valorar TC', 'cabeza–pelvis'], ['TC cabeza–pelvis', 'y ATCP'], ['Si procede,', 'realizar ICP'] ],
    olgular: [
      ['Causa no coronaria', 'Si los hallazgos previos a la parada sugieren una causa no coronaria, estudie de la cabeza a la pelvis con una TC bifásica que incluya angiografía pulmonar. [[L02 s. 4–5]]'],
      ['CAG sin causa', 'Una elevación evidente del ST o una alta sospecha de oclusión coronaria aguda orientan a coronariografía urgente. Si no se encuentra una lesión culpable, realice TC de cabeza a pelvis y angio-TC pulmonar. [[L02 s. 4–5]]'],
      ['Lesión culpable', 'Si hay elevación persistente del ST y se sospecha una causa cardiaca, se valora de inmediato al paciente en la sala de hemodinámica y, si es necesario, se realiza una intervención coronaria percutánea primaria. [[L02 s. 4–5]]']
    ]
  });

  VIZ.lt02_hemodinami = (el) => SEKIL.grafik(el, {
    baslik: 'Rango de volumen corriente en ventilación protectora',
    vb: [640, 310], vbDar: [380, 300],
    x: { min: 40, max: 100, ad: 'Peso corporal ideal (kg)', adimlar: [40, 60, 80, 100] },
    y: { min: 0, max: 900, ad: 'VT (mL)', adimlar: [0, 200, 400, 600, 800] },
    param: [{id: 'kg', ad: 'Peso ideal de ejemplo', min: 40, max: 100, adim: 1, deger: 70, birim: 'kg'}],
    egriler: [
      { f: x => 6 * x, renk: 'basic', kesik: true },
      { f: x => 8 * x, renk: 'clin' }
    ],
    dikey: p => [{x: p.kg}],
    ek(S, p, X, Y) {
      return S.cizgi([ [X(40), Y(240)], [X(100), Y(600)], [X(100), Y(800)], [X(40), Y(320)] ],
        {renk: 'none', dolgu:'accent-soft', soluk:true})
        + S.t(X(60), Y(480) - 10, '8 mL/kg', {a:'end', c:'b k', renk:'clin'})
        + S.t(X(60), Y(360) + 24, '6 mL/kg', {c:'b k', renk:'basic'});
    },
    noktalar: p => [{x:p.kg, y:6*p.kg, renk:'basic'}, {x:p.kg, y:8*p.kg, renk:'clin'}],
    okuma: p => 'Con un peso ideal de ' + p.kg + ' kg en el paciente del ejemplo, el objetivo de 6–8 mL/kg corresponde a un volumen corriente por respiración de <b>' + 6*p.kg + '–' + 8*p.kg + ' mL</b>. [[L02 s. 4, 6]]'
  });

  VIZ.lt02_prognoz = (el) => kararAgaci(el, {
    baslik:'Pronóstico del paciente con GCS-M ≤5 a las ≥72 h, una vez descartados los factores de confusión',
    sorular: [ ['¿≥2 marc. de mal', 'pronóstico?'], ['¿≥1 marc. de buen', 'pronóstico?'] ],
    dallar:['Sí','No','Sí','No'],
    sonuclar: [ ['Mal resultado', 'muy probable'], ['Buen resultado', 'probable'], ['Incierto · observar,', 'reevaluar'] ],
    olgular: [
      ['Hallazgos desfavorables','Si el GCS-M es ≤5 a las ≥72 h, una vez descartados los factores de confusión, la presencia conjunta de al menos dos de los seis marcadores desfavorables hace muy probable un mal resultado neurológico. Si los hallazgos se contradicen, reevalúe las pruebas. [[L02 s. 8–9, 29–30]]'],
      ['Hallazgo favorable','Si no hay dos marcadores desfavorables, apoyan un buen resultado un GCS-M de 4–5, un EEG continuo de voltaje normal o una ENE ≤17 µg/L en las primeras 72 h o la ausencia de cambios de difusión en la RM de los días 2–7. [[L02 s. 9]]'],
      ['Datos insuficientes','Si no coexisten dos marcadores desfavorables y tampoco se detecta ningún marcador favorable, el resultado neurológico es incierto. Se continúa la observación y la reevaluación. [[L02 s. 9]]']
    ]
  });

  VIZ.lt02_uzun = (el) => kararAgaci(el, {
    baslik:'Vías hacia la valoración de la donación de órganos en el coma tras el RCE',
    sorular: [ ['¿Signos de', 'muerte encefálica?'], ['¿Se decidió', 'la RSV aparte?'] ],
    dallar:['Sí','No','No','Sí'],
    sonuclar: [ ['Confirmar el diagnóstico,', 'valorar la donación'], ['Continuar la', 'observación clínica'], ['Tras muerte circulatoria,', 'valorar la donación'] ],
    olgular: [
      ['Sospecha de muerte encefálica','Una vez descartados los factores de confusión, los signos de muerte encefálica pueden investigarse en cualquier momento. Si, según la normativa local, se confirma el fallecimiento tras la observación clínica y las pruebas de confirmación necesarias, se valora la donación. [[L02 s. 9, 34]]'],
      ['El soporte vital continúa','Si no hay signos de muerte encefálica, el pronóstico neurológico se valora con su propio algoritmo. La retirada del soporte vital es una decisión aparte. [[L02 s. 8–9, 34]]'],
      ['Cuidados al final de la vida','Si se ha decidido de forma independiente retirar el soporte vital en un paciente que no cumple los criterios de muerte neurológica, la donación se valora según las normas locales cuando se produzca la muerte circulatoria. [[L02 s. 9, 34]]']
    ]
  });

  VIZ.lt02_yenilik = (el) => SEKIL.cizim(el, {
    baslik:'Pulsioximetría con sonda en el dedo',
    giris:'Examine la zona de medición de la sonda. Para titular el oxígeno tras el RCE se necesita una SpO₂ fiable o una gasometría arterial. [[L02 s. 4]]',
    gorunumler:[{ad:'Sonda digital', resim:'../img/literatur/02-oksimetre.webp', en:1024, boy:512, kirp:[370,86,595,315],
      noktalar:[
        {x:714,y:201,ad:'Fuente de luz',metin:'Hasta obtener una medición fiable se usa oxígeno inspirado al 100% o a la máxima concentración disponible. [[L02 s. 4]]'},
        {x:714,y:306,ad:'Sensor en la superficie opuesta',metin:'Un flujo sanguíneo bajo puede empeorar la calidad de la señal del oxímetro. [[L02 s. 4]]'},
        {x:651,y:251,ad:'Dedo con el sensor',metin:'En personas de piel oscura, la SpO₂ puede sobreestimar la saturación arterial real. Con una medición fiable, el objetivo es 94–98%. [[L02 s. 3–4]]'}
      ]}]
  });

  VIZ.lt02_sicaklik = (el) => SEKIL.cizim(el, {
    baslik:'Control de la temperatura con parche cutáneo',
    giris:'Examine el bucle de retroalimentación que va de la sonda de temperatura a la unidad de control y al parche cutáneo. [[L02 s. 7, 18–19]]',
    gorunumler:[{ad:'Sistema cutáneo',resim:'../img/literatur/02-sicaklik.webp',en:1024,boy:525,
      noktalar:[
        {x:522,y:486,ad:'Sonda de temperatura central',metin:'La medición continua permite que el dispositivo vigile la diferencia entre la temperatura objetivo y la del paciente. [[L02 s. 7, 18–19]]'},
        {x:161,y:120,ad:'Unidad de control',metin:'Al usar un dispositivo de enfriamiento, se recomienda un sistema con retroalimentación basado en la medición continua de la temperatura. [[L02 s. 7]]'},
        {x:806,y:267,ad:'Parche cutáneo',metin:'El control de la temperatura desde la superficie es uno de los métodos que pueden usarse para prevenir la fiebre en el coma. [[L02 s. 7, 18–19]]'}
      ]}]
  });
})();
