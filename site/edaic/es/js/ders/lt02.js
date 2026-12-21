(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Yolların kesişimlerinde seçimi hem çizgi kalınlığı hem renkle belirt.
  function akis(S) {
    const metin = (x,y,ad,renk='ink') => S.t(x,y+5-(Array.isArray(ad)?9:0),ad,
      {a:'middle',c:'b k',lh:18,renk});
    function karar(x,y,r,ad,aktif=true) {
      return S.cizgi([ [x-r,y],[x,y-52],[x+r,y],[x,y+52],[x-r,y] ],
        {renk:aktif?'accent':'muted',dolgu:aktif?'accent-soft':'paper',w:aktif?2.6:1.4})
        + metin(x,y,ad);
    }
    function dal(yol,aktif,ad,x,y) {
      return S.ok(yol,{renk:aktif?'accent':'muted',w:aktif?3.2:1.5,kesik:!aktif})
        + (ad ? metin(x,y,ad,aktif?'accent-ink':'muted') : '');
    }
    function eylem(x,y,w,ad,aktif,renk='basic') {
      return S.kutu(x-w/2,y-25,w,50,{r:13,renk:aktif?renk:'line',
        dolgu:aktif?renk+'-soft':'paper',w:aktif?2.6:1.5})+metin(x,y,ad);
    }
    return {karar,dal,eylem,metin};
  }

  VIZ.lt02_tani = el => SEKIL.adim(el,{
    baslik:'De la sospecha de causa cardiaca a la elección de la prueba de imagen',
    vb:[640,536], vbDar:[380,536], oto:false,
    adimlar:[
      {ad:'CAG negativa',metin:'La elevación del ST orienta a una CAG urgente. [[L02 s. 4–5]] Si no se identifica una lesión culpable, realice una TC de cabeza a pelvis que incluya una angio-TC pulmonar. [[L02 s. 4–5]]'},
      {ad:'Indicio no coronario',metin:'Si los síntomas previos a la parada, como cefalea o convulsiones, sugieren una causa no coronaria, realice una TC bifásica de cabeza a pelvis y una ATCP. [[L02 s. 4–5]]'},
      {ad:'Estable, sin elevación del ST',metin:'Si tras una parada extrahospitalaria la probabilidad de oclusión coronaria aguda es baja, difiera la CAG y valore realizar una TC de cabeza a pelvis. [[L02 s. 4–5, 10]]'},
      {ad:'Lesión culpable',metin:'Si la elevación persistente del ST sugiere una causa cardiaca, evalúe al paciente de urgencia en la sala de hemodinámica y realice una ICP primaria si procede. [[L02 s. 4–5]]'}
    ],
    ortak(S,i) {
      const {karar,dal,eylem}=akis(S), x=S.w*.32, b=S.w*.775, r=S.dar?113:150;
      const kalp=i!==1, acil=i===0||i===3;
      return karar(x,60,r,['¿Probable','causa cardiaca?'])
        + dal([ [x,112],[x,154] ],kalp,'Sí',x+28,132)
        + karar(x,208,r,['¿ST ↑ o alta','sospecha de oclusión?'],kalp)
        + dal([ [x+r,60],[b,60],[b,109] ],i===1,'No',b,41)
        + eylem(b,136,156,['TC bifásica','+ ATCP'],i===1)
        + dal([ [x+r,208],[b,208],[b,258] ],i===2,'No',b,189)
        + eylem(b,285,156,['Valorar TC','Diferir CAG'],i===2)
        + dal([ [x,260],[x,298] ],acil,'Sí',x+28,278)
        + eylem(x,325,154,'CAG urgente',acil,'clin')
        + dal([ [x,350],[x,380] ],acil)
        + karar(x,434,r,['¿Lesión culpable','en la CAG?'],acil)
        + dal([ [x+r,434],[b,434],[b,398] ],i===0,'No',b,454)
        + eylem(b,371,158,['TC cabeza–pelvis','+ ATCP'],i===0)
        + dal([ [x,486],[x,505],[b-81,505] ],i===3,'Sí',x+48,487)
        + eylem(b,505,158,['Si procede,','ICP primaria'],i===3);
    }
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
        + S.t(X(S.dar ? 55 : 60), Y(S.dar ? 330 : 360) + 24, '6 mL/kg', {c:'b k', renk:'basic'});
    },
    noktalar: p => [{x:p.kg, y:6*p.kg, renk:'basic'}, {x:p.kg, y:8*p.kg, renk:'clin'}],
    okuma: p => 'Con un peso ideal de ' + p.kg + ' kg en el paciente del ejemplo, el objetivo de 6–8 mL/kg corresponde a un volumen corriente por respiración de <b>' + 6*p.kg + '–' + 8*p.kg + ' mL</b>. [[L02 s. 4, 6]]'
  });

  VIZ.lt02_prognoz = el => SEKIL.adim(el,{
    baslik:'Evaluación con varios marcadores a partir de las 72 h del RCE',
    vb:[640,360], vbDar:[380,448], oto:false,
    adimlar:[
      {ad:'N20 y ENE',metin:'La ausencia bilateral de N20 (≥24 h) junto con una ENE elevada (>60 µg/L a las 48 o 72 h) hace muy probable un mal resultado. [[L02 s. 8–9, 29–30]]'},
      {ad:'EEG continuo',metin:'Si no concurren dos marcadores desfavorables, un trazado de fondo continuo y de voltaje normal en el EEG de las primeras 72 h apoya un buen resultado. [[L02 s. 9]]'},
      {ad:'Solo falta N20',metin:'La ausencia bilateral de N20 por sí sola no basta para pronosticar un mal resultado. [[L02 s. 8–9, 29–30]] Si tampoco hay hallazgos favorables, mantenga la observación y vuelva a evaluar. [[L02 s. 9]]'}
    ],
    ortak(S,i) {
      const {karar,dal,eylem,metin}=akis(S), dar=S.dar;
      const x=dar?114:131, b=dar?266:384, y=dar?272:157, r=dar?107:114;
      const ornek=['N20 ausente  +  ENE >60 µg/L','EEG continuo de voltaje normal','Ausencia bilateral de N20'][i];
      return metin(S.w/2,20,'≥72 h  ·  GCS-M ≤5','muted')
        + metin(S.w/2,47,ornek,'accent-ink')
        + karar(x,157,r,['¿≥2 marc. de mal','pronóstico?'])
        + dal([ [x,209],[x,dar?241:289] ],i===0,'Sí',x+30,dar?225:247)
        + eylem(dar?82:x,dar?268:316,dar?150:174,['Mal resultado','muy probable'],i===0,'crit')
        + dal(dar?[ [x+r,157],[b,157],[b,218] ]:[ [x+r,157],[b-r-2,157] ],i!==0,'No',dar?b:(x+b)/2,135)
        + karar(b,y,dar?94:r,['¿≥1 marc. de buen','pronóstico?'],i!==0)
        + dal([ [b,y+52],[b,dar?383:289] ],i===1,'Sí',b+29,y+80)
        + eylem(b,dar?410:316,166,['Buen resultado','probable'],i===1,'ok')
        + dal(dar?[ [b,324],[b,345],[88,345],[88,383] ]:[ [b+r,157],[548,157],[548,191] ],i===2,
          'No',dar?93:548,dar?325:136)
        + eylem(dar?88:548,dar?410:218,170,['Observar y reevaluar','cabeza–pelvis'],i===2,'warn');
    }
  });

  VIZ.lt02_uzun = el => SEKIL.adim(el,{
    baslik:'Valoración de la donación tras muerte encefálica o circulatoria',
    vb:[640,492], vbDar:[380,492], oto:false,
    adimlar:[
      {ad:'¿Signos de',metin:'Los signos de muerte encefálica pueden buscarse en cualquier momento. [[L02 s. 9, 34]] Si la observación clínica y las pruebas necesarias confirman el diagnóstico de acuerdo con la normativa local, valore la donación. [[L02 s. 9, 34]]'},
      {ad:'Mantener soporte',metin:'Si no hay signos de muerte encefálica, evalúe por separado el pronóstico neurológico. [[L02 s. 8–9, 34]] La decisión de retirar el soporte vital es independiente de la estimación del pronóstico. [[L02 s. 8–9, 34]]'},
      {ad:'Muerte circulatoria',metin:'Si no se cumplen los criterios de muerte encefálica y se ha decidido de forma independiente retirar el soporte vital, valore la donación según la normativa local cuando se produzca la muerte circulatoria. [[L02 s. 9, 34]]'}
    ],
    ortak(S,i) {
      const {karar,dal,eylem}=akis(S), x=S.w/2, a=x/2, b=x+a, r=S.dar?91:128;
      return karar(x,59,140,['¿Signos de','muerte encefálica?'])
        + dal([ [x-140,59],[a-65,59],[a-65,141] ],i!==0,'No',a-22,118)
        + dal([ [x+140,59],[b+65,59],[b+65,141] ],i===0,'Sí',b+27,118)
        + eylem(a,168,176,['Valorar pronóstico','cabeza–pelvis'],i!==0)
        + eylem(b,168,176,['Observación clínica','y pruebas'],i===0)
        + dal([ [a,193],[a,221] ],i!==0)
        + karar(a,275,r,['WLST','¿Retirar soporte?'],i!==0)
        + dal([ [b,193],[b,248] ],i===0)
        + eylem(b,275,174,['¿Signos de','confirmada'],i===0)
        + dal([ [a,327],[a,364] ],i===2,'Sí',a-28,345)
        + eylem(a,391,176,['Tras muerte','circulatoria'],i===2)
        + dal([ [a,327],[a,345],[b,345],[b,364] ],i===1,'No',x+34,328)
        + eylem(b,391,166,['Mantener','el soporte'],i===1)
        + dal([ [b,300],[b,313],[S.w-6,313],[S.w-6,458],[x+82,458] ],i===0)
        + dal([ [a-40,416],[a-40,458],[x-82,458] ],i===2)
        + eylem(x,458,160,'Valorar donación',i!==1,'clin');
    }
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
