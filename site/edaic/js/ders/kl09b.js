(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[600,190], vbDar:[340,190]};
  // Her seçenek, aynı sorunun bir klinik koşulunu ve o koşulun iki sonucunu gösterir.
  function karar(el, soru, yollar) {
    return SEKIL.sahne(el, {...boyut, baslik:soru,
      secenek:{id:'dal', ad:soru, liste:yollar.map(([ad]) => ({ad, d:ad}))},
      ciz(S, t, p) {
        const [ad, neden, karar] = yollar.find(yol => yol[0] === p.dal);
        const orta = S.w / 2;
        const kutu = (y, yazi, renk, dolgu) => S.kutu(orta-153,y,306,39,{yazi,renk,dolgu});
        return kutu(5,ad,'basic','basic-soft') + S.ok([[orta,46],[orta,69]],{renk:'basic'}) +
          kutu(72,neden,'line','paper') + S.ok([[orta,113],[orta,136]],{renk:'clin'}) +
          kutu(139,karar,'clin','clin-soft');
      },
      metin:p => yollar.find(yol => yol[0] === p.dal)[3]
    });
  }
  VIZ.kl09b_parkinson = el => karar(el,'Klinik durumu seçin',[
    ['Sabah dozu atlanıyor','Rijidite artabilir','Levodopayı sürdür','Kısa yarı ömürlü levodopayı kesmek kas rijiditesini artırarak ventilasyonu güçleştirebilir. [[K7 s. 1155]]'],
    ['Antiemetik planlanıyor','Dopamin antagonizması','Metoklopramidden kaçın','Metoklopramid, fenotiyazinler ve droperidol parkinsonizmi ağırlaştırabilir. [[K7 s. 1155]]'],
    ['İndüksiyonda hipotansiyon','Doğrudan vazopresör','Küçük doz fenilefrin','Levodopa alan hastada hipotansiyon gelişirse küçük dozda doğrudan etkili ajan efedrine tercih edilir. [[K7 s. 1155–1156]]']
  ]);
  VIZ.kl09b_demans = el => karar(el,'Bakım aşaması',[
    ['Onam görüşmesi','Yasal karar verme yeterliliği','Yetersizse hasta onam veremez','Yasal yeterliliği olmayan hasta kendi anestezisi veya cerrahisi için aydınlatılmış onam veremez. [[K7 s. 1157]]'],
    ['Antikolinerjik gerekli','Resüsitasyon dışında','Glikopirolatı tercih et','Glikopirolat kan–beyin bariyerini geçmezken merkezi etkili ajanlar konfüzyona katkıda bulunabilir. [[K7 s. 1157]]'],
    ['Derlenmede yönelim kaybı','Geçici bilişsel bozulma','Açıklayın, güven verin','Yaşlı hastada ameliyat sonrası yeni bilişsel bozulma çoğu kez 1–3 gün sürer. [[K7 s. 1157]]']
  ]);
  VIZ.kl09b_ms = el => karar(el,'Değerlendirme bulgusu',[
    ['Aktif atak','Kötüleşme riski','Elektif cerrahiyi ertele','Atak sırasında hangi anestezi yöntemi planlanırsa planlansın elektif cerrahiden kaçınılır. [[K7 s. 1158]]'],
    ['Sıcaklık artışı','Belirtilerde artış','Isı yükselmesini önle','Demiyelinize aksonlar iletimi kısmen sürdürebilir ve bu iletim sıcaklığa duyarlıdır. [[K7 s. 1158]]'],
    ['Parezi veya paralizi','Hiperkalemi riski','Süksinilkolinden kaçın','Gevşetici seçimini etkileyen bulgu, MS tanısına eşlik eden parezi veya paralizidir. [[K7 s. 1159]]']
  ]);
  VIZ.kl09b_motor = el => karar(el,'Klinik tablo',[
    ['İleri ALS','Solunum kaslarında güçsüzlük','Ventilatörden ayırmayı değerlendir','Uyanık ekstübasyon istenir, ileri hastalıkta ameliyat sonrası ventilatörden ayırmak güç olabilir. [[K7 s. 1159]]'],
    ['GBS ve otonom oynaklık','Abartılı basınç yanıtı','Her iki yöndeki değişimi izle','Guillain–Barré sendromunda hem hipotansif hem hipertansif yanıt abartılı olabilir. [[K7 s. 1160]]'],
    ['GBS ve rejyonal girişim','İkinci hasara duyarlı sinir','Yarar ve riski bireysel tart','Mevcut sinir hasarı ikinci bir hasara duyarlılığı artırdığından rejyonal teknik seçimi dikkat gerektirir. [[K7 s. 1160]]']
  ]);
  VIZ.kl09b_otonom = el => karar(el,'Dolaşımı zorlayan koşul',[
    ['Nöraksiyel anestezi','Vazodilatasyon ve hacim açığı','Önceden hacim açığını düzelt','Kronik hipovolemide spinal veya epidural anesteziye bağlı vazodilatasyon kötü tolere edilir. [[K7 s. 1161]]'],
    ['Genel anestezi','Vazodilatasyon ve kardiyak baskı','Arter basıncını sürekli izle','Pozitif hava yolu basıncı genel anesteziklerin dolaşım üzerindeki olumsuz etkilerine eklenebilir. [[K7 s. 1161]]'],
    ['Kan kaybı ve hipotansiyon','Serebral ve koroner akım riski','Sıvı ve doğrudan vazopresör','Doğrudan etkili vazopresör tercih edilirken denervasyonun doz–yanıt ilişkisini değiştirebileceği hesaba katılır. [[K7 s. 1161]]']
  ]);
  VIZ.kl09b_gbs = el => karar(el,'GBS alt tipi',[
    ['İnflamatuvar demiyelinizan','Periferik miyelin','Olguların yaklaşık %75’i','Akut inflamatuvar demiyelinizan polinöropati GBS olgularının yaklaşık dörtte üçünü oluşturur. [[K7 s. 1159]]'],
    ['Motor aksonal','Motor aksonlar','Gangliozidlere karşı antikor','Akut motor aksonal nöropati gangliozidlere karşı antikorlarla ilişkilidir. [[K7 s. 1159]]'],
    ['Motor-duysal aksonal','Aksonal hasar','Motor ve duysal tutulum','Akut motor-duysal aksonal nöropati ayrı bir GBS alt tipidir. [[K7 s. 1159]]']
  ]);
  VIZ.kl09b_neden = el => karar(el,'Eşlik eden hastalık',[
    ['Saf otonom yetmezlik','İzole tutulum','Edinsel disotonomi','Saf otonom yetmezlikte edinsel disfonksiyon izoledir. [[K7 s. 1160]]'],
    ['Parkinson hastalığı','Yaygın dejeneratif süreç','Edinsel disotonomi','Shy–Drager sendromu ve olivopontoserebellar atrofi de bu gruptadır. [[K7 s. 1160]]'],
    ['Omurilik yaralanması','Segmental süreç','Edinsel disotonomi','MS, siringomiyeli ve refleks sempatik distrofi de segmental nedenler arasında sayılır. [[K7 s. 1160–1161]]'],
    ['Diyabet','Periferik sinir tutulumu','Edinsel disotonomi','GBS, kronik alkol kullanımı, amiloidoz ve porfiri de periferik sinirler üzerinden otonom disfonksiyona yol açabilir. [[K7 s. 1161]]']
  ]);
  VIZ.kl09b_duzey = el => karar(el,'Yaralanma düzeyi',[
    ['C3–5 üzeri','Diyafram innervasyonu kesilir','Ventilasyon desteği gerekir','Diyaframı uyaran segmentlerin üzerindeki yaralanmada yaşam ventilasyon desteğine bağlıdır. [[K7 s. 1162]]'],
    ['T1 üzeri','Üst ve alt ekstremite tutulumu','Kuadripleji','Kitap T1 üzerindeki kesilerde kuadripleji tanımlar. [[K7 s. 1162]]'],
    ['T2 veya altı','Alt ekstremite tutulumu','Parapleji','T2 veya altındaki kesilerde parapleji beklenir. [[K7 s. 1162]]'],
    ['Alt torakal veya lomber','Sinir köklerinde inkomplet hasar','Kauda ekuina tablosu olabilir','Bu düzeydeki travma kauda ekuina veya konus medullaris sendromuyla ortaya çıkabilir. [[K7 s. 1162]]']
  ]);
  VIZ.kl09b_ensefalit = el => karar(el,'Ensefalit mekanizması',[
    ['Enfeksiyöz','İntrakraniyal basınç artabilir','Serebral perfüzyonu gözet','Enfeksiyonla ilişkili ensefalitte yönetim olası intrakraniyal hipertansiyon ve hipoperfüzyon riskini gözetir. [[K7 s. 1164]]'],
    ['Otoimmün','İntrakraniyal basınç artabilir','Serebral perfüzyonu gözet','Otoimmün ensefalit de olası basınç artışı ve serebral hipoperfüzyon açısından aynı yaklaşımı gerektirir. [[K7 s. 1164]]']
  ]);
  VIZ.kl09b_zaman = el => {
    const evreler = [
      ['İlk 24 saat','Akut kesi','Süksinilkolin kullanılabilir','Kitabın güvenli olarak tanımladığı pencere yaralanmadan sonraki ilk 24 saattir. [[K7 s. 1163]]'],
      ['İlk haftada risk','İlk 24 saatten sonra','Süksinilkolinden kaçın','Asetilkolin reseptörleri kavşak dışında çoğaldıkça aşırı potasyum salınabilir ve ilk hafta içinde hiperkalemi görülebilir. [[K7 s. 1163]]'],
      ['Spinal şok','Tipik süre 1–3 hafta','Lezyon altında arefleksi','Süksinilkolin penceresi kapanmış olsa bile spinal şok sürebilir, bu dönemde duyu kaybına flask paralizi eşlik eder. [[K7 s. 1162–1163]]'],
      ['İzleyen haftalar','Spinal refleksler geri döner','Spazm ve sempatik aşırı etkinlik','Reflekslerin kademeli dönüşüne kas spazmları ve sempatik aşırı etkinlik bulguları eşlik eder. [[K7 s. 1162]]']
    ];
    return SEKIL.adim(el,{...boyut, oto:false, baslik:'İlaç penceresi ve refleks seyri', adimlar:evreler.map(([ad,donem,sonuc,metin],i)=>({
      ad, metin, ciz(S) {
        const x=S.w/2;
        const iz = evreler.map((_,j) => [32+j*(S.w-64)/3,31]);
        return S.cizgi(iz,{renk:'line'})+iz.map(([px,py],j)=>S.daire(px,py,j===i?9:5,{renk:j===i?'clin':'line',dolgu:j===i?'clin':'paper'})).join('')+
          S.kutu(x-148,56,296,44,{yazi:donem,renk:'basic',dolgu:'basic-soft'})+
          S.ok([[x,103],[x,128]],{renk:'clin'})+S.kutu(x-152,130,304,44,{yazi:sonuc,renk:'clin',dolgu:'clin-soft'});
      }
    }))});
  };
  VIZ.kl09b_refleks = el => {
    const basamaklar = [
      ['Uyarı','İnen inhibisyon kesik','Deri veya viseral uyarı','Kesi altındaki deri veya iç organ uyarısı, inen inhibitör denetimin kaybında güçlü bir otonom refleks başlatabilir. [[K7 s. 1163]]'],
      ['Sempatik boşalım','Arter basıncı yükselir','Sempatik vazokonstriksiyon','Lezyon altındaki damarların daralması hipertansiyon oluşturur. [[K7 s. 1163]]'],
      ['Barorefleks','Bradikardi ve vazodilatasyon','Vazokonstriksiyon sürer','Baroreseptör aracılı yanıtla lezyon üzerinde vazodilatasyon ve refleks bradikardi gelişir, aritmiler sıktır. [[K7 s. 1163]]']
    ];
    return SEKIL.adim(el,{...boyut, oto:false, baslik:'Otonom hiperrefleksi', adimlar:basamaklar.map(([ad,ust,alt,metin])=>({
      ad,metin,ciz(S) {
        const x=S.w/2;
        return S.t(x,19,'Lezyon üstü',{a:'middle'})+S.kutu(x-142,27,284,38,{yazi:ust,renk:'basic',dolgu:'basic-soft'})+
          S.cizgi([[18,85],[S.w-18,85]],{renk:'crit',kesik:true,w:3})+
          S.t(x,113,'Lezyon altı',{a:'middle'})+S.kutu(x-142,123,284,40,{yazi:alt,renk:'clin',dolgu:'clin-soft'});
      }
    }))});
  };
  VIZ.kl09b_maske = el => SEKIL.cizim(el,{
    baslik:'Larengeal maske', giris:'Hava yolunu kontrol etmek için kullanılan larengeal maske, uyanık değerlendirmeye geçilirken çıkarılır. [[K7 s. 1156]]',
    gorunumler:[{ad:'Larengeal yüz',resim:'img/klinik/09b-larengeal-maske.webp',en:1024,boy:683,noktalar:[
      {x:290,y:316,ad:'Hava yolu tüpü',metin:'Propofol ve remifentanil infüzyonuyla genel anestezi sırasında hava yolu kontrolü larengeal maske ile sağlanabilir. [[K7 s. 1156]]'},
      {x:849,y:594,ad:'Maske',metin:'Cerrahi saha açılınca intravenöz infüzyonlar durdurulur ve maske çıkarılır, elektrotlar yerleştirilince yeniden anestezi uygulanabilir. [[K7 s. 1156]]'}
    ]}]
  });
  VIZ.kl09b_sirinks = el => SEKIL.cizim(el,{
    baslik:'Servikal omurilik kesiti', giris:'Siringomiyelide omurilik içinde giderek genişleyen bir kavite oluşur. [[K7 s. 1161]]',
    gorunumler:[{ad:'Enine kesit',resim:'img/klinik/09b-sirinks.webp',en:1024,boy:732,noktalar:[
      {x:512,y:365,ad:'Santral kavite',metin:'Santral kanal basıncının yükselmesi genişlemeye veya divertikülleşmeye ve ardından kaviteye yol açabilir. [[K7 s. 1161]]'},
      {x:900,y:340,ad:'Servikal omurilik',metin:'Tipik servikal tutulum üst ekstremitelerde motor ve duysal kayba neden olur. [[K7 s. 1161]]'}
    ]}]
  });
})();
