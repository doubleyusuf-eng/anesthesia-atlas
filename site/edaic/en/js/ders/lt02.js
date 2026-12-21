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
    baslik:'Choosing imaging based on the likelihood of a cardiac cause',
    vb:[640,536], vbDar:[380,536], oto:false,
    adimlar:[
      {ad:'Negative CAG',metin:'ST elevation warrants emergency CAG. [[L02 s. 4–5]] If no culprit lesion is found, perform head-to-pelvis CT including pulmonary angiography. [[L02 s. 4–5]]'},
      {ad:'Non-coronary finding',metin:'If pre-arrest findings such as headache or seizures suggest a non-coronary cause, perform dual-phase head-to-pelvis CT and CTPA. [[L02 s. 4–5]]'},
      {ad:'Stable, no ST elevation',metin:'After out-of-hospital cardiac arrest, defer CAG and consider head-to-pelvis CT if acute coronary occlusion is unlikely. [[L02 s. 4–5, 10]]'},
      {ad:'Culprit lesion',metin:'If a cardiac cause is suspected and ST elevation persists, assess the patient urgently in the catheterisation laboratory and perform primary PCI if needed. [[L02 s. 4–5]]'}
    ],
    ortak(S,i) {
      const {karar,dal,eylem}=akis(S), x=S.w*.32, b=S.w*.775, r=S.dar?113:150;
      const kalp=i!==1, acil=i===0||i===3;
      return karar(x,60,r,['Cardiac','cause likely?'])
        + dal([ [x,112],[x,154] ],kalp,'Yes',x+28,132)
        + karar(x,208,r,['ST ↑ or high','occlusion suspicion?'],kalp)
        + dal([ [x+r,60],[b,60],[b,109] ],i===1,'No',b,41)
        + eylem(b,136,156,['Dual-phase CT','+ CTPA'],i===1)
        + dal([ [x+r,208],[b,208],[b,258] ],i===2,'No',b,189)
        + eylem(b,285,156,['Consider CT','Defer CAG'],i===2)
        + dal([ [x,260],[x,298] ],acil,'Yes',x+28,278)
        + eylem(x,325,154,'Emergency CAG',acil,'clin')
        + dal([ [x,350],[x,380] ],acil)
        + karar(x,434,r,['Culprit lesion','on CAG?'],acil)
        + dal([ [x+r,434],[b,434],[b,398] ],i===0,'No',b,454)
        + eylem(b,371,158,['Obtain CT from','+ CTPA'],i===0)
        + dal([ [x,486],[x,505],[b-81,505] ],i===3,'Yes',x+48,487)
        + eylem(b,505,158,['If needed,','primary PCI'],i===3);
    }
  });

  VIZ.lt02_hemodinami = (el) => SEKIL.grafik(el, {
    baslik: 'Tidal volume range in protective ventilation',
    vb: [640, 310], vbDar: [380, 300],
    x: { min: 40, max: 100, ad: 'Ideal body weight (kg)', adimlar: [40, 60, 80, 100] },
    y: { min: 0, max: 900, ad: 'Tidal volume (mL)', adimlar: [0, 200, 400, 600, 800] },
    param: [{id: 'kg', ad: 'Example ideal weight', min: 40, max: 100, adim: 1, deger: 70, birim: 'kg'}],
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
    okuma: p => 'For an ideal weight of ' + p.kg + ' kg, the 6–8 mL/kg target in this example patient corresponds to a tidal volume of <b>' + 6*p.kg + '–' + 8*p.kg + ' mL</b> per breath. [[L02 s. 4, 6]]'
  });

  VIZ.lt02_prognoz = el => SEKIL.adim(el,{
    baslik:'Multimodal assessment at least 72 h after ROSC',
    vb:[640,360], vbDar:[380,448], oto:false,
    adimlar:[
      {ad:'N20 and NSE',metin:'Bilateral absence of N20 responses (≥24 h) together with elevated NSE (>60 µg/L at 48 or 72 h) makes a poor outcome very likely. [[L02 s. 8–9, 29–30]]'},
      {ad:'Continuous EEG',metin:'In the absence of two concurrent unfavourable markers, a continuous EEG background of normal voltage in the first 72 h supports a good outcome. [[L02 s. 9]]'},
      {ad:'Absent N20 alone',metin:'Bilateral absence of N20 responses alone is insufficient to predict a poor outcome. [[L02 s. 8–9, 29–30]] If there are no favourable findings either, monitor and reassess. [[L02 s. 9]]'}
    ],
    ortak(S,i) {
      const {karar,dal,eylem,metin}=akis(S), dar=S.dar;
      const x=dar?114:131, b=dar?266:384, y=dar?272:157, r=dar?107:114;
      const ornek=['Absent N20  +  NSE >60 µg/L','Continuous, normal-voltage EEG','N20 absent bilaterally'][i];
      return metin(S.w/2,20,'≥72 h  ·  GCS-M ≤5','muted')
        + metin(S.w/2,47,ornek,'accent-ink')
        + karar(x,157,r,['≥2 negative','marker?'])
        + dal([ [x,209],[x,dar?241:289] ],i===0,'Yes',x+30,dar?225:247)
        + eylem(dar?82:x,dar?268:316,dar?150:174,['Poor outcome','very likely'],i===0,'crit')
        + dal(dar?[ [x+r,157],[b,157],[b,218] ]:[ [x+r,157],[b-r-2,157] ],i!==0,'No',dar?b:(x+b)/2,135)
        + karar(b,y,dar?94:r,['≥1 positive','marker?'],i!==0)
        + dal([ [b,y+52],[b,dar?383:289] ],i===1,'Yes',b+29,y+80)
        + eylem(b,dar?410:316,166,['Good outcome','likely'],i===1,'ok')
        + dal(dar?[ [b,324],[b,345],[88,345],[88,383] ]:[ [b+r,157],[548,157],[548,191] ],i===2,
          'No',dar?93:548,dar?325:136)
        + eylem(dar?88:548,dar?410:218,170,['Monitor and reassess','head-to-pelvis CT'],i===2,'warn');
    }
  });

  VIZ.lt02_uzun = el => SEKIL.adim(el,{
    baslik:'Assessing donation after brain death or circulatory death',
    vb:[640,492], vbDar:[380,492], oto:false,
    adimlar:[
      {ad:'Signs of',metin:'Signs of brain death can be sought at any time. [[L02 s. 9, 34]] If clinical observation and the required tests confirm the diagnosis in accordance with local law, consider donation. [[L02 s. 9, 34]]'},
      {ad:'Continue support',metin:'If there are no signs of brain death, assess neurological prognosis separately. [[L02 s. 8–9, 34]] The decision to withdraw life support is independent of prognostication. [[L02 s. 8–9, 34]]'},
      {ad:'Circulatory death',metin:'If the criteria for brain death are not met and an independent decision has been made to withdraw life support, consider donation under local rules once circulatory death occurs. [[L02 s. 9, 34]]'}
    ],
    ortak(S,i) {
      const {karar,dal,eylem}=akis(S), x=S.w/2, a=x/2, b=x+a, r=S.dar?91:128;
      return karar(x,59,140,['Signs of','brain death?'])
        + dal([ [x-140,59],[a-65,59],[a-65,141] ],i!==0,'No',a-22,118)
        + dal([ [x+140,59],[b+65,59],[b+65,141] ],i===0,'Yes',b+27,118)
        + eylem(a,168,176,['Assess prognosis','head-to-pelvis CT'],i!==0)
        + eylem(b,168,176,['Clinical observation','and tests'],i===0)
        + dal([ [a,193],[a,221] ],i!==0)
        + karar(a,275,r,['WLST','decision?'],i!==0)
        + dal([ [b,193],[b,248] ],i===0)
        + eylem(b,275,174,['Signs of','brain death confirmed'],i===0)
        + dal([ [a,327],[a,364] ],i===2,'Yes',a-28,345)
        + eylem(a,391,176,['After circulatory','death'],i===2)
        + dal([ [a,327],[a,345],[b,345],[b,364] ],i===1,'No',x+34,328)
        + eylem(b,391,166,['Continue','support'],i===1)
        + dal([ [b,300],[b,313],[S.w-6,313],[S.w-6,458],[x+82,458] ],i===0)
        + dal([ [a-40,416],[a-40,458],[x-82,458] ],i===2)
        + eylem(x,458,160,'Consider donation',i!==1,'clin');
    }
  });

  VIZ.lt02_yenilik = (el) => SEKIL.cizim(el, {
    baslik:'Fingertip probe pulse oximetry',
    giris:'Inspect the measurement site of the probe. Oxygen titration after ROSC requires a reliable SpO₂ measurement or an arterial blood gas. [[L02 s. 4]]',
    gorunumler:[{ad:'Finger probe', resim:'../img/literatur/02-oksimetre.webp', en:1024, boy:512, kirp:[370,86,595,315],
      noktalar:[
        {x:714,y:201,ad:'Light source',metin:'Until a reliable measurement is obtained, give 100% oxygen or the highest inspired oxygen concentration available. [[L02 s. 4]]'},
        {x:714,y:306,ad:'Sensor on the opposite surface',metin:'Low blood flow can reduce the quality of the oximeter signal. [[L02 s. 4]]'},
        {x:651,y:251,ad:'Finger under the probe',metin:'In people with dark skin, SpO₂ may read higher than the true arterial saturation. With a reliable measurement, the target is 94–98%. [[L02 s. 3–4]]'}
      ]}]
  });

  VIZ.lt02_sicaklik = (el) => SEKIL.cizim(el, {
    baslik:'Temperature control with a surface pad',
    giris:'Examine the feedback loop that extends from the temperature probe to the control unit and the surface pad. [[L02 s. 7, 18–19]]',
    gorunumler:[{ad:'Surface system',resim:'../img/literatur/02-sicaklik.webp',en:1024,boy:525,
      noktalar:[
        {x:522,y:486,ad:'Core temperature probe',metin:'Continuous measurement allows the device to track the difference between the target temperature and the patient\'s temperature. [[L02 s. 7, 18–19]]'},
        {x:161,y:120,ad:'Control unit',metin:'When a cooling device is used, a feedback system based on continuous temperature measurement is recommended. [[L02 s. 7]]'},
        {x:806,y:267,ad:'Surface pad',metin:'Surface temperature control is one of the methods that can be used to prevent fever in coma. [[L02 s. 7, 18–19]]'}
      ]}]
  });
})();
