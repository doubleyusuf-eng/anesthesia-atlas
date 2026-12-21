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
    baslik:'Kardiyak neden olasılığından görüntüleme seçimine',
    vb:[640,536], vbDar:[380,536], oto:false,
    adimlar:[
      {ad:'KAG negatif',metin:'ST yükselmesi acil KAG’a yöneltir. [[L02 s. 4–5]] Sorumlu lezyon bulunmazsa pulmoner anjiyografiyi de içeren baş–pelvis BT çekin. [[L02 s. 4–5]]'},
      {ad:'Koroner dışı bulgu',metin:'Arrest öncesi baş ağrısı veya nöbet gibi bulgular koroner dışı bir nedeni düşündürüyorsa çift fazlı baş–pelvis BT ve BTPA çekin. [[L02 s. 4–5]]'},
      {ad:'Stabil, ST yükselmesi yok',metin:'Hastane dışı arrestten sonra akut koroner tıkanma olasılığı düşükse KAG’ı erteleyin ve baş–pelvis BT’yi değerlendirin. [[L02 s. 4–5, 10]]'},
      {ad:'Sorumlu lezyon',metin:'Kalıcı ST yükselmesiyle kardiyak neden düşünülen hastayı acilen kateter laboratuvarında değerlendirin ve gerekiyorsa primer PKİ uygulayın. [[L02 s. 4–5]]'}
    ],
    ortak(S,i) {
      const {karar,dal,eylem}=akis(S), x=S.w*.32, b=S.w*.775, r=S.dar?113:150;
      const kalp=i!==1, acil=i===0||i===3;
      return karar(x,60,r,['Kardiyak','neden olası mı?'])
        + dal([ [x,112],[x,154] ],kalp,'Evet',x+28,132)
        + karar(x,208,r,['ST ↑ veya yüksek','oklüzyon şüphesi?'],kalp)
        + dal([ [x+r,60],[b,60],[b,109] ],i===1,'Hayır',b,41)
        + eylem(b,136,156,['Çift fazlı BT','+ BTPA'],i===1)
        + dal([ [x+r,208],[b,208],[b,258] ],i===2,'Hayır',b,189)
        + eylem(b,285,156,['BT’yi düşün','KAG’ı ertele'],i===2)
        + dal([ [x,260],[x,298] ],acil,'Evet',x+28,278)
        + eylem(x,325,154,'Acil KAG',acil,'clin')
        + dal([ [x,350],[x,380] ],acil)
        + karar(x,434,r,['Sorumlu','lezyon var mı?'],acil)
        + dal([ [x+r,434],[b,434],[b,398] ],i===0,'Hayır',b,454)
        + eylem(b,371,158,['Baş–pelvis BT','+ BTPA'],i===0)
        + dal([ [x,486],[x,505],[b-81,505] ],i===3,'Evet',x+48,487)
        + eylem(b,505,158,['Gerekirse','primer PKİ'],i===3);
    }
  });

  VIZ.lt02_hemodinami = (el) => SEKIL.grafik(el, {
    baslik: 'Koruyucu ventilasyonda tidal hacim aralığı',
    vb: [640, 310], vbDar: [380, 300],
    x: { min: 40, max: 100, ad: 'İdeal vücut ağırlığı (kg)', adimlar: [40, 60, 80, 100] },
    y: { min: 0, max: 900, ad: 'Tidal hacim (mL)', adimlar: [0, 200, 400, 600, 800] },
    param: [{id: 'kg', ad: 'Örnek ideal ağırlık', min: 40, max: 100, adim: 1, deger: 70, birim: 'kg'}],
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
    okuma: p => 'İdeal ağırlığı ' + p.kg + ' kg olan örnek hastada 6–8 mL/kg hedefi, soluk başına <b>' + 6*p.kg + '–' + 8*p.kg + ' mL</b> tidal hacme karşılık gelir. [[L02 s. 4, 6]]'
  });

  VIZ.lt02_prognoz = el => SEKIL.adim(el,{
    baslik:'ROSC sonrası en erken 72. saatte çoklu belirteçlerle değerlendirme',
    vb:[640,360], vbDar:[380,448], oto:false,
    adimlar:[
      {ad:'N20 ve NSE',metin:'İki taraflı N20 yokluğu (≥24 saat) ile NSE yüksekliği (>60 µg/L, 48 veya 72. saat) birlikte kötü sonucu çok olası kılar. [[L02 s. 8–9, 29–30]]'},
      {ad:'Sürekli EEG',metin:'İki olumsuz belirteç bir arada yoksa ilk 72 saatte sürekli, normal voltajlı EEG zemini iyi sonucu destekler. [[L02 s. 9]]'},
      {ad:'Yalnız N20 yok',metin:'Tek başına iki taraflı N20 yokluğu kötü sonuç kararı için yeterli değildir. [[L02 s. 8–9, 29–30]] Olumlu bulgu da yoksa izleyip yeniden değerlendirin. [[L02 s. 9]]'}
    ],
    ortak(S,i) {
      const {karar,dal,eylem,metin}=akis(S), dar=S.dar;
      const x=dar?114:131, b=dar?266:384, y=dar?272:157, r=dar?107:114;
      const ornek=['N20 yok  +  NSE >60 µg/L','Sürekli, normal voltajlı EEG','İki taraflı N20 yok'][i];
      return metin(S.w/2,20,'≥72 saat  ·  GKS-M ≤5','muted')
        + metin(S.w/2,47,ornek,'accent-ink')
        + karar(x,157,r,['≥2 olumsuz','belirteç?'])
        + dal([ [x,209],[x,dar?241:289] ],i===0,'Evet',x+30,dar?225:247)
        + eylem(dar?82:x,dar?268:316,dar?150:174,['Kötü sonuç','çok olası'],i===0,'crit')
        + dal(dar?[ [x+r,157],[b,157],[b,218] ]:[ [x+r,157],[b-r-2,157] ],i!==0,'Hayır',dar?b:(x+b)/2,135)
        + karar(b,y,dar?94:r,['≥1 olumlu','belirteç?'],i!==0)
        + dal([ [b,y+52],[b,dar?383:289] ],i===1,'Evet',b+29,y+80)
        + eylem(b,dar?410:316,166,['İyi sonuç','olası'],i===1,'ok')
        + dal(dar?[ [b,324],[b,345],[88,345],[88,383] ]:[ [b+r,157],[548,157],[548,191] ],i===2,
          'Hayır',dar?93:548,dar?325:136)
        + eylem(dar?88:548,dar?410:218,170,['İzle ve yeniden','değerlendir'],i===2,'warn');
    }
  });

  VIZ.lt02_uzun = el => SEKIL.adim(el,{
    baslik:'Beyin ölümü ve dolaşımsal ölüm sonrası bağış değerlendirmesi',
    vb:[640,492], vbDar:[380,492], oto:false,
    adimlar:[
      {ad:'Beyin ölümü',metin:'Beyin ölümü bulguları her an araştırılabilir. [[L02 s. 9, 34]] Yerel mevzuata göre klinik gözlem ve gerekli testlerle tanı doğrulanırsa bağışı değerlendirin. [[L02 s. 9, 34]]'},
      {ad:'Desteğe devam',metin:'Beyin ölümü bulgusu yoksa nörolojik prognozu ayrı değerlendirin. [[L02 s. 8–9, 34]] Yaşam desteğini çekme kararı prognoz tahmininden bağımsızdır. [[L02 s. 8–9, 34]]'},
      {ad:'Dolaşımsal ölüm',metin:'Beyin ölümü ölçütleri karşılanmıyorsa ve yaşam desteğinin çekilmesine bağımsız karar verilmişse dolaşımsal ölüm gerçekleştiğinde yerel kurallara göre bağışı değerlendirin. [[L02 s. 9, 34]]'}
    ],
    ortak(S,i) {
      const {karar,dal,eylem}=akis(S), x=S.w/2, a=x/2, b=x+a, r=S.dar?91:128;
      return karar(x,59,140,['Beyin ölümü','bulgusu var mı?'])
        + dal([ [x-140,59],[a-65,59],[a-65,141] ],i!==0,'Hayır',a-22,118)
        + dal([ [x+140,59],[b+65,59],[b+65,141] ],i===0,'Evet',b+27,118)
        + eylem(a,168,176,['Prognozu','değerlendir'],i!==0)
        + eylem(b,168,176,['Klinik gözlem','ve testler'],i===0)
        + dal([ [a,193],[a,221] ],i!==0)
        + karar(a,275,r,['WLST','kararı?'],i!==0)
        + dal([ [b,193],[b,248] ],i===0)
        + eylem(b,275,174,['Beyin ölümü','doğrulandı'],i===0)
        + dal([ [a,327],[a,364] ],i===2,'Evet',a-28,345)
        + eylem(a,391,176,['Dolaşımsal','ölüm sonrası'],i===2)
        + dal([ [a,327],[a,345],[b,345],[b,364] ],i===1,'Hayır',x+34,328)
        + eylem(b,391,166,['Desteği','sürdür'],i===1)
        + dal([ [b,300],[b,313],[S.w-6,313],[S.w-6,458],[x+82,458] ],i===0)
        + dal([ [a-40,416],[a-40,458],[x-82,458] ],i===2)
        + eylem(x,458,160,'Bağışı değerlendir',i!==1,'clin');
    }
  });

  VIZ.lt02_yenilik = (el) => SEKIL.cizim(el, {
    baslik:'Parmak probuyla oksijen satürasyonu izlemi',
    giris:'Probun ölçüm bölgesini inceleyin. ROSC sonrası oksijen titrasyonu için güvenilir bir SpO₂ ölçümü veya arter kan gazı gerekir. [[L02 s. 4]]',
    gorunumler:[{ad:'Parmak probu', resim:'img/literatur/02-oksimetre.webp', en:1024, boy:512, kirp:[370,86,595,315],
      noktalar:[
        {x:714,y:201,ad:'Işık kaynağı',metin:'Güvenilir ölçüm elde edilene kadar %100 veya mevcut en yüksek inspiratuvar oksijen kullanılır. [[L02 s. 4]]'},
        {x:714,y:306,ad:'Karşı yüzeydeki algılayıcı',metin:'Düşük kan akımı oksimetre sinyalinin niteliğini azaltabilir. [[L02 s. 4]]'},
        {x:651,y:251,ad:'Ölçüm yapılan parmak',metin:'Koyu tenli kişilerde SpO₂ gerçek arteriyel satürasyonu olduğundan yüksek gösterebilir. Güvenilir ölçümle hedef %94–98’dir. [[L02 s. 3–4]]'}
      ]}]
  });

  VIZ.lt02_sicaklik = (el) => SEKIL.cizim(el, {
    baslik:'Yüzey pediyle sıcaklık kontrolü',
    giris:'Sıcaklık probundan denetim ünitesine ve yüzey pedine uzanan geri besleme döngüsünü inceleyin. [[L02 s. 7, 18–19]]',
    gorunumler:[{ad:'Yüzey sistemi',resim:'img/literatur/02-sicaklik.webp',en:1024,boy:525,
      noktalar:[
        {x:522,y:486,ad:'Çekirdek sıcaklık probu',metin:'Sürekli ölçüm, cihazın hedef sıcaklıkla hastanın sıcaklığı arasındaki farkı izlemesini sağlar. [[L02 s. 7, 18–19]]'},
        {x:161,y:120,ad:'Denetim ünitesi',metin:'Soğutma cihazı kullanıldığında sürekli sıcaklık ölçümüne dayanan geri beslemeli bir sistem önerilir. [[L02 s. 7]]'},
        {x:806,y:267,ad:'Yüzey pedi',metin:'Yüzeyden sıcaklık kontrolü, komada ateşi önlemek için kullanılabilecek yöntemlerden biridir. [[L02 s. 7, 18–19]]'}
      ]}]
  });
})();
