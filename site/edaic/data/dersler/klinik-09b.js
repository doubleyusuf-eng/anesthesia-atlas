VERI.sorular = VERI.sorular || {};
VERI.sorular['kl09b-1'] = {
  no: 1, kok: 'Parkinson hastalığı ve demansta perioperatif kararlar', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1155–1157]]',
  onermeler: [
    {t:'Levodopa ameliyat sabahı kesilmelidir.', d:false, n:'Levodopanın yarı ömrü kısadır ve ilacın aniden kesilmesi ventilasyonu güçleştiren rijiditeye yol açabilir. [[K7 s. 1155]]'},
    {t:'Metoklopramid Parkinson belirtilerini ağırlaştırabilir.', d:true, n:'Antidopaminerjik etkisi nedeniyle metoklopramidden kaçınılır. [[K7 s. 1155]]'},
    {t:'Parkinson hastalığında nöromüsküler blokerlere yanıt genellikle normaldir.', d:true, n:'Kitap, kas gevşeticilere olağan yanıt beklendiğini bildirir. [[K7 s. 1156]]'},
    {t:'Glikopirolat kan–beyin bariyerini geçer.', d:false, n:'Glikopirolat bu bariyeri geçmediğinden resüsitasyon dışında antikolinerjik gerektiğinde tercih edilir. [[K7 s. 1157]]'},
    {t:'Alzheimer hastalığında anestezik maruziyetine ilişkin veriler, gerekli cerrahinin ertelenmesini destekler.', d:false, n:'Hayvan çalışmalarındaki endişelere karşın mevcut çalışmalar, Alzheimer hastası veya risk altındaki kişilerde gerekli cerrahiden kaçınmayı desteklemez. [[K7 s. 1157]]'}
  ]
};
VERI.sorular['kl09b-2'] = {
  no:2, kok:'Multipl skleroz, ALS ve Guillain–Barré sendromu', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 1158–1160]]',
  onermeler:[
    {t:'Multipl sklerozda sıcaklık artışı mevcut belirtileri ağırlaştırabilir.', d:true, n:'Demiyelinize aksonlarda iletim sıcaklığa duyarlıdır. [[K7 s. 1158]]'},
    {t:'Multipl skleroz atağı sırasında epidural anestezi seçilmesi elektif cerrahiyi erteleme gereğini kaldırır.', d:false, n:'Alevlenme sırasında seçilen teknikten bağımsız olarak elektif cerrahiden kaçınılır. [[K7 s. 1158]]'},
    {t:'ALS üst ve alt motor nöronları birlikte etkiler.', d:true, n:'Her iki motor nöron grubundaki kayıp hızla ilerler. [[K7 s. 1159]]'},
    {t:'Guillain–Barré sendromunun akut motor aksonal biçiminde gangliozidlere karşı antikorlar bulunabilir.', d:true, n:'Bu antikorlar akut motor aksonal nöropati alt tipiyle ilişkilidir. [[K7 s. 1159]]'},
    {t:'Arefleksi Guillain–Barré sendromunda süksinilkolin kullanımını güvenli kılar.', d:false, n:'Alt motor nöron hasarında hiperkalemi riski nedeniyle süksinilkolinden kaçınılır. [[K7 s. 1160]]'}
  ]
};
VERI.sorular['kl09b-3'] = {
  no:3, kok:'Omurilik kesisi ve disotonomi', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 1161–1164]]',
  onermeler:[
    {t:'Akut spinal şokun tipik bulgusu lezyon altında hiperrefleksidir.', d:false, n:'Başlangıçta duyu ve refleks kaybına flask paralizi eşlik eder. [[K7 s. 1162]]'},
    {t:'T5 veya üzerindeki kesilerde sempatik aşırı etkinlik sıktır.', d:true, n:'İnen inhibitör yolların kesilmesi lezyon altındaki uyaranlara güçlü otonom yanıtı açıklar. [[K7 s. 1163]]'},
    {t:'Denervasyon vazopresörlerin doz–yanıt ilişkisini değiştirebilir.', d:true, n:'Disotonomide doğrudan etkili ajan seçilse bile basınç yanıtı olağandışı olabilir. [[K7 s. 1161]]'},
    {t:'Kronik keside derin genel anestezi otonom hiperrefleksiyi önleyebilir.', d:true, n:'Rejyonal anestezi ve derin genel anestezi koruyucu seçeneklerdir. [[K7 s. 1164]]'},
    {t:'T1 üzerindeki kronik keside kutanöz vazokonstriksiyon kaybı hipotermiye yatkınlık yaratır.', d:true, n:'Kronik vazodilatasyon ve refleks damar daralmasının kaybı nedeniyle sıcaklık yakından izlenir. [[K7 s. 1164]]'}
  ]
};

const KL09B_NAV = [
  ['parkinson','Parkinson'], ['demans','Demans'], ['ms','Multipl skleroz'], ['motor','ALS ve Guillain–Barré'],
  ['disotonomi','Disotonomi'], ['sirinks','Siringomiyeli'], ['akut','Akut omurilik yaralanması'],
  ['kronik','Kronik kesi'], ['ensefalit','Ensefalit'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
function kl09bSekil(id, ad, aciklama, not) {
  return `<figure class="viz kl09b-sekil"><h3 class="viz-head">${ad}</h3><div data-viz="kl09b_${id}"></div><figcaption class="viz-cap">${aciklama}</figcaption>${not ? `<p class="viz-foot">${not}</p>` : ''}</figure>`;
}
SAYFALAR['dersler/klinik/09b'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 9 · Ders 09b',
  baslik:'Nörodejeneratif ve demiyelinizan hastalıklar, otonom disfonksiyon ve omurilik yaralanması',
  lede:'Ameliyat sabahı hangi ilaca devam edersiniz? Aynı omurilik yaralanmasında erken ve geç dönemin dolaşım sorunlarını nasıl ayırt edersiniz?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL09B_NAV.map(([id,ad]) => `<button type="button" data-scroll="kl09b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl09b-parkinson"><h2>Parkinson hastalığı</h2>
<p class="intro">Parkinson hastasında ameliyat sabahı tedaviyi sürdürmek, hareket belirtileri kadar ventilasyonu korumak açısından da önemlidir. [[K7 s. 1155]]</p>
${kl09bSekil('parkinson','Dopamin kaybı ve ilaçlar bazal gangliyon devresini nasıl değiştirir?','Durumu seçin: nigrostriatal dopamin, GABA çekirdeklerinin talamusu baskılaması ve motor kortekse giden uyarı birlikte değişir. [[K7 s. 1154–1155]]','Koronal kesit şematiktir; çubuklar göreli düzeydir, kitap sayı vermez.')}
<p>Parkinson sık görülen bir hareket bozukluğudur ve tipik olarak 50–70 yaşlarında ortaya çıkar. [[K7 s. 1154]] Kitap Kuzey Amerika için %3 prevalans bildirir. [[K7 s. 1154]] Nigrostriatal yolda dopamin giderek azalırken bazal gangliyonlardaki GABA çekirdeklerinin etkinliği artar. [[K7 s. 1154]] Bunun sonucunda talamus ve beyin sapı çekirdekleri inhibe olur, talamustan motor kortekse giden uyarı azalır. [[K7 s. 1154]]</p>
<ul><li><b>Hareket.</b> Bradikinezi, rijidite, postüral instabilite ve istirahatte para sayma biçiminde tremor tipiktir. [[K7 s. 1154]] Yüz mimikleri silikleşebilir, ses kısılabilir ve yutma ya da yürüme bozulabilir. [[K7 s. 1154]] Hareket sırasında donma, rijidite ve tremor ilerledikçe hasta günlük hareketlerini yapamaz hale gelebilir. [[K7 s. 1154]]</li>
<li><b>Biliş.</b> Başlangıçta zihinsel işlevler genellikle korunur, ilerleyen dönemde Lewy cisimcikli demans gelişebilir. [[K7 s. 1154]]</li></ul>
<h3>Belirtilere göre ilaç seçimi</h3>
<ul><li><b>Hafif hastalık.</b> Levodopa, dopamin reseptörü agonistleri, monoamin oksidaz B inhibitörleri, antikolinerjikler, amantadin ve katekol-O-metiltransferaz (COMT) inhibitörleri kullanılabilir. [[K7 s. 1154]]</li>
<li><b>Orta veya ağır hastalık.</b> Genellikle dopamin öncülü levodopa ya da bir dopamin agonisti kullanılır ve tedaviye COMT inhibitörü eklenebilir. [[K7 s. 1154–1155]] Levodopa bulantı, kusma, diskinezi, aniden bastıran uyku hali, kardiyak irritabilite ve ortostatik hipotansiyon yapabilir. [[K7 s. 1155]]</li>
<li><b>Agonistler.</b> Bromokriptin ve kabergolin ergot türevidir, pramipeksol ve ropinirol ise ergot dışı ajanlardır. [[K7 s. 1155]] Ergot dışı ilaçlar erken hastalıkta tek başlarına yararlı olabilirken her iki gruptaki agonistler orta ve ağır hastalıkta levodopa ile etkilidir. [[K7 s. 1155]] Levodopadakine benzer yan etkilerin yanı sıra baş ağrısı, konfüzyon ve halüsinasyon görülebilir. [[K7 s. 1155]]</li>
<li><b>Ergot türevlerine özgü risk artışı.</b> Akciğer, kalp ve retroperitonda fibrozis, plevral efüzyon veya kalınlaşma, Raynaud sendromu ve eritromelalji ergot dışı agonistlere göre daha sık bildirilmiştir. [[K7 s. 1155]]</li></ul>
<div class="note plain"><b>Atlas notu.</b> Kitap COMT inhibitörlerinin levodopanın dekarboksilasyonunu önlediğini söyler. [[K7 s. 1155]] Doğrusu, COMT inhibitörleri O-metilasyonu azaltır, periferik dekarboksilasyonu karbidopa gibi dekarboksilaz inhibitörleri azaltır. [[K7 s. 1155]]</div>
<h3>İndüksiyondan elektrot yerleşimine</h3>
<p>Levodopanın yarı ömrü kısa olduğundan Parkinson ilaçlarına perioperatif dönemde, ameliyat sabahı dahil, devam edilir. [[K7 s. 1155]] Ani kesilme kas rijiditesini artırıp ventilasyonu bozabilir. [[K7 s. 1155]] Antidopaminerjik etkileri nedeniyle fenotiyazinler, droperidol gibi butirofenonlar ve metoklopramidden kaçınılır. [[K7 s. 1155]] Akut kötüleşmede atropin veya difenhidramin kullanılabilir, tremorlu hastada difenhidramin intraoperatif sedasyon için de bir seçenektir. [[K7 s. 1155]]</p>
<p>Uzun süre levodopa alan hastada indüksiyonla belirgin hipotansiyon da hipertansiyon da görülebilir. [[K7 s. 1155]] Göreceli hipovolemi, katekolamin depolarında azalma, otonom instabilite ve katekolaminlere duyarlılaşma olası etkenlerdir. [[K7 s. 1155]] Hipotansiyonda efedrin yerine küçük dozlarda fenilefrin gibi doğrudan etkili vazopresör tercih edilir, nöromüsküler blokerlere yanıt genellikle normaldir. [[K7 s. 1155–1156]]</p>
<p>İlaç yanıtı yetersiz hastalarda eskiden talamotomi ve pallidotomi yapılırken bugün en sık derin beyin stimülasyonu için elektrot yerleştirilir. [[K7 s. 1155–1156]] Subtalamik çekirdek uyarısı başlıca belirtilerin tümünü iyileştirir ve ilaç gereksinimini globus pallidus pars interna uyarısından daha fazla azaltır. [[K7 s. 1155]] Buna karşılık pallidal uyarı diskinezide daha fazla düzelme sağlayabilir. [[K7 s. 1155]]</p>
${kl09bSekil('maske','Uyanık değerlendirmeye geçerken larengeal maske','Cerrahi saha hazır olduğunda intravenöz infüzyonlar durdurulur ve larengeal maske çıkarılır. [[K7 s. 1156]]')}
<p>Genel anestezi uyarı eşiğini değiştirerek elektrodun doğru yerleştirilmesini güçleştirebilir, hatta olanaksız kılabilir. [[K7 s. 1156]] Epilepsi cerrahisinde yerleşik olan uyanık kraniyotomi derin beyin stimülasyonunda da sık kullanılır. [[K7 s. 1156]]</p>
<ul><li><b>Uyanık yaklaşım.</b> Yoğun sedasyon altında uyanık kraniyotomi uygulanabilir, yazarlar deksmedetomidini önerir. [[K7 s. 1156]]</li>
<li><b>Genel anesteziyle başlangıç.</b> Genellikle propofol ve remifentanille total intravenöz anestezi uygulanır, hava yolu larengeal maskeyle kontrol edilir. [[K7 s. 1156]] Cerrahi alan açılınca infüzyonlar kesilir ve maske çıkarılır, elektrotlar yerleştirildikten sonra hasta yeniden anesteziye alınabilir. [[K7 s. 1156]]</li></ul>
<details class="kl09b-sinama"><summary>Tremor artınca ilacı mı, hava yolunu mu yeniden değerlendirirsiniz?</summary><p>Önce sabah levodopa dozunu ve antidopaminerjik ilaç verilip verilmediğini sorgulayın. [[K7 s. 1155]] Rijidite artışı ventilasyonu da güçleştirebildiği için motor bulguyu değerlendirirken solunumu gözden geçirin. [[K7 s. 1155]]</p></details></section>
<section class="wrap blk ders-sec" id="kl09b-demans"><h2>Demansla gelen hastada onam ve derlenme</h2>
<p class="intro">Orta ve ağır demansta yönelim kaybı ve iş birliği güçlüğü, onam görüşmesinden derlenmeye kadar anestezi bakımını etkiler. [[K7 s. 1157]]</p>
${kl09bSekil('demans','Antikolinerjik seçimi: kan–beyin bariyeri','Merkezi etkili antikolinerjikler bariyeri geçerek konfüzyona katkıda bulunabilir, glikopirolat geçmez. [[K7 s. 1157]]','Kapiller kesiti şematiktir.')}
<p>Nörodejeneratif hastalıklar sıklıkla demansa yol açar ve insidans topluma göre değişse de 60 yaşından sonra her on yılda yaklaşık ikiye katlanıyor görünür. [[K7 s. 1156]] En sık nörodejeneratif hastalık olan Alzheimer, demansların yarısından fazlasını açıklar. [[K7 s. 1156]] Geri kalanın çoğunu vasküler demans ve sıklıkla Parkinson hastalığına eşlik eden Lewy cisimcikli demans oluşturur. [[K7 s. 1156]] Lewy cisimcikli demansa Parkinson eşlik ediyorsa Parkinson için anlatılan anestezi ilkeleri de geçerlidir. [[K7 s. 1157]]</p>
<ul><li><b>Klinik seyir.</b> Bellek, yargılama ve karar verme yavaşça bozulurken duygulanım değişkenleşir. [[K7 s. 1156]] Geç dönemde belirgin ekstrapiramidal bulgular, apraksi ve afazi sıktır. [[K7 s. 1156]]</li>
<li><b>Yapısal bulgular.</b> Belirgin kortikal atrofiye genellikle ventrikül genişlemesi eşlik eder. [[K7 s. 1156]] Otopsi bulguları arasında fosforillenmiş mikrotübül tau proteinlerini içeren nörofibriler yumaklar, nöritik plaklar ve beyinde yüksek amiloid β-peptit düzeyleri vardır. [[K7 s. 1156]]</li></ul>
<p>Yasal karar verme yeterliliği olmayan hasta anestezi veya cerrahi için aydınlatılmış onam veremez. [[K7 s. 1157]] Yaşlı hastada yeni başlayan geçici bilişsel bozulma sık görülür ve ameliyattan sonra çoğu kez 1–3 gün sürer. [[K7 s. 1157]] Hastaya tekrar tekrar açıklama yapmak ve güven vermek gerekir. [[K7 s. 1157]]</p>
<p>Yazarlar mümkünse premedikasyondan kaçınır. [[K7 s. 1157]] Atropin ve skopolaminin merkezi antikolinerjik etkisi ameliyat sonrası konfüzyona katkıda bulunabilir. [[K7 s. 1157]] Resüsitasyon dışında antikolinerjik gerektiğinde kan–beyin bariyerini geçmeyen glikopirolat tercih edilir. [[K7 s. 1157]]</p>
<p>Hayvanlarda klasik genel anesteziklere maruziyet nöron hasarı ve hücre ölümüyle ilişkilendirilmiştir. [[K7 s. 1157]] GABA reseptörü modülasyonu ve NMDA reseptörü antagonizması, yaygın anesteziklerin etki mekanizmalarıdır ve apoptotik nörodejenerasyonla ilişkilendirilmiştir. [[K7 s. 1157]] Anestezik maruziyetiyle β-amiloid üretiminde artış gözlenmiş, genel anestezi sonrası tau fosforilasyonunun arttığı ve hipoterminin de bunu geçici olarak artırdığı bildirilmiştir. [[K7 s. 1157]]</p>
<p>Bu bulguların yaşlılardaki ve küçük çocuklardaki klinik sonucu araştırılmaktadır. [[K7 s. 1157]] Mevcut çalışmalar Alzheimer hastalığı bulunan veya risk altındaki kişilerde gerekli cerrahiden kaçınmayı desteklemez. [[K7 s. 1157]]</p>
<details class="kl09b-sinama"><summary>Parkinson ve demans birlikteyse antikolinerjik kararı nasıl değişir?</summary><p>Parkinson belirtilerinin akut alevlenmesinde atropin bir seçenektir. [[K7 s. 1155]] Ancak demansı olan hastada merkezi etkisi ameliyat sonrası konfüzyona katkıda bulunabilir. [[K7 s. 1157]] Antikolinerji başka bir nedenle gerekiyorsa, resüsitasyon dışında glikopirolat tercih edilir. [[K7 s. 1157]]</p></details></section>

<section class="wrap blk ders-sec" id="kl09b-ms"><h2>Multipl sklerozda atak, ısı ve teknik seçimi</h2>
<p class="intro">Multipl sklerozda (MS) hastalığın evresi cerrahi zamanlamasını belirler, seçilen teknik ise perioperatif kötüleşmeyi tek başına öngördürmez. [[K7 s. 1158–1159]]</p>
${kl09bSekil('ms','Demiyelinize aksonda ileti neden sıcaklığa duyarlı?','Sıcaklığı yükseltin: sağlam miyelinde ileti düğümden düğüme sıçrar, demiyelinize bölgede yavaşlar ve ısınınca sönebilir. [[K7 s. 1158]]','Şematik: kitap ileti bloğu için bir sıcaklık eşiği vermez, 38 °C yalnız gösterim içindir.')}
<p>Beyin ve omurilikte çok odaklı demiyelinizasyonu kronik inflamasyon ve gliozis izler. [[K7 s. 1157]] MS daha çok 20–40 yaşlarında görülür, kadınların erkeklere oranı 2:1’dir. [[K7 s. 1157]] Ataklar ve remisyonlar öngörülemez, zamanla düzelme eksik kalır ve işlev kaybı ilerler. [[K7 s. 1157]] Tanıdan sonraki 15 yıl içinde hastaların yaklaşık %50’si yürümek için yardıma ihtiyaç duyar. [[K7 s. 1157]]</p>
<p>Tutulan alana göre parestezi, optik nörit veya diplopi ve motor güçsüzlük gelişebilir. [[K7 s. 1158]] Belirtiler günler içinde ortaya çıkar, haftalar veya aylar içinde geriler. [[K7 s. 1158]] Beyin omurilik sıvısı incelemesi ve manyetik rezonans görüntüleme erken dönemde atak tanısını destekleyebilir. [[K7 s. 1158]] Remiyelinizasyon sınırlıdır, çoğu kez gerçekleşmez ve akson kaybı eklenebilir. [[K7 s. 1158]] Demiyelinize akson hâlâ uyarı iletebilir ancak iletim özellikle sıcaklığa duyarlıdır, vücut sıcaklığı artınca belirtiler ağırlaşır. [[K7 s. 1158]]</p>
<h3>Tedavinin hedefini ayırt edin</h3>
<ul><li><b>Spastisite.</b> Diazepam, dantrolen veya baklofen kullanılabilir, dirençli olgularda baklofen intratekal bir sistemle verilebilir. [[K7 s. 1158]]</li>
<li><b>Mesane ve ağrı.</b> Üriner retansiyonda betanekol yararlıdır, ağrılı dizestezi karbamazepin, fenitoin veya antidepresanlara yanıt verebilir. [[K7 s. 1158]]</li>
<li><b>Akut atak.</b> Glukokortikoidler atağın şiddetini ve süresini azaltabilir, kortikosteroide dirençli atakta gün aşırı uygulanan 5–7 plazma değişimi yarar sağlayabilir. [[K7 s. 1158]]</li>
<li><b>Hastalığın ilerlemesi.</b> İnterferon kullanılmıştır ve ilerlemeyi durdurmak amacıyla çeşitli immünomodülatörler denenmiştir. [[K7 s. 1158]] Ameliyat öncesinde tedavinin pıhtılaşma, bağışıklık, karaciğer ve kalp işlevleri üzerindeki sistemik etkilerini değerlendirin. [[K7 s. 1158]]</li></ul>
<p>Stres, cerrahi ve anestezinin MS seyrine etkisi tartışmalıdır, anestezinin etkisi genel olarak öngörülemez. [[K7 s. 1158]] Atak sırasında teknik ne olursa olsun elektif cerrahiyi erteleyin ve cerrahi ile anestezi stresinin belirtileri artırabileceğine ilişkin görüşmeyi onam kaydına geçirin. [[K7 s. 1158]]</p>
<ul><li><b>Spinal ve epidural.</b> Alevlenme spinal anesteziyle ilişkilendirilmiştir ancak cerrahi, doğum ve anestezi sürecinin bütünü de kötüleşmeye yol açabilir. [[K7 s. 1158]] Epidural ve diğer rejyonal teknikler hastalık seyrini olumsuz etkilemiyor görünmektedir. [[K7 s. 1158]]</li>
<li><b>Periferik sinir bloğu.</b> MS merkezi sinir sistemini tuttuğu için kaygı daha azdır, yine de önceden var olan periferik nöropatiyi değerlendirin. [[K7 s. 1158]]</li>
<li><b>Genel anestezi.</b> Genel anesteziklerle özgül bir etkileşim bilinmez, ancak ileri hastalıkta otonom disfonksiyon dolaşımı oynak hale getirebilir. [[K7 s. 1158–1159]] Parezi veya paralizi varsa olası hiperkalemi nedeniyle süksinilkolinden kaçının, tüm tekniklerde sıcaklık artışını önleyin. [[K7 s. 1159]]</li></ul>
<details class="kl09b-sinama"><summary>Blok seçerken merkezi ve periferik tutulumu nasıl ayırırsınız?</summary><p>Multipl skleroz merkezi sinir sistemini tutar, bu yüzden periferik sinir bloğu daha az kaygı doğurur. [[K7 s. 1158]] Yine de girişimden önce periferik nöropati varlığını değerlendirin ve teknikten bağımsız olarak kötüleşme olasılığını hasta ile görüşün. [[K7 s. 1158–1159]]</p></details></section>

<section class="wrap blk ders-sec" id="kl09b-motor"><h2>ALS ve Guillain–Barré sendromunda solunum riski</h2>
<p class="intro">Motor güç kaybı her iki hastalıkta da ventilasyonu tehdit eder, ancak hızla yukarı yayılan arefleksik paralizi Guillain–Barré sendromunu düşündürür. [[K7 s. 1159–1160]]</p>
${kl09bSekil('motor','ALS ve Guillain–Barré: motor yolun hangi parçası tutulur?','ALS üst ve alt motor nöronları, GBS periferik sinir miyelinini tutar, iki hastalıkta da solunum kasları ve süksinilkolin riski önemlidir. [[K7 s. 1159–1160]]','Şematik çizim; tutulum şeridi zaman ölçekli değildir.')}
<h3>Amiyotrofik lateral skleroz (ALS)</h3>
<p>ALS en sık görülen nörodejeneratif motor nöron hastalığıdır ve hem üst hem alt motor nöronlarda hızlı ilerleyen kayıp yapar. [[K7 s. 1159]] Nedeni bilinmez, ailesel olguların küçük bir kısmında süperoksit dismutaz-1 geninde kusur vardır. [[K7 s. 1159]] Hastalar çoğu kez yaşamın beşinci veya altıncı on yılında güçsüzlük, atrofi, fasikülasyon ve spastisiteyle başvurur. [[K7 s. 1159]]</p>
<p>Başlangıç asimetrik olabilir, ancak 2–3 yıl içinde tüm iskelet kasları ve bulber kaslar tutulabilir. [[K7 s. 1159]] Solunum kasları güçsüzleştikçe aspirasyona yatkınlık artar ve sonunda pnömoni veya ventilasyon yetersizliği ölümle sonuçlanabilir. [[K7 s. 1159]] Kalp tutulmasa da otonom disfonksiyon görülebilir. [[K7 s. 1159]]</p>
<ul><li><b>Anestezi sırasında.</b> Öncelik dikkatli solunum bakımıdır, alt motor nöron hastalığında hiperkalemi riski süksinilkolin için kontrendikasyondur. [[K7 s. 1159]]</li>
<li><b>Derlenme.</b> Ventilasyonun yeterliliğini ameliyat sırasında ve sonrasında değerlendirin, mümkünse hasta uyanıkken ekstübe edin. [[K7 s. 1159]] İleri ALS’de mekanik ventilasyondan ayırmak güç olabilir. [[K7 s. 1159]]</li></ul>
<h3>Guillain–Barré sendromu (GBS)</h3>
<p>Görece sık olan ve her 100.000 kişiden 1–4’ünü etkileyen GBS, ani başlayan asendan motor paralizi, arefleksi ve değişken parestezilerle ortaya çıkar. [[K7 s. 1159]] Bulber tutulum ve solunum kaslarında paralizi sıktır. [[K7 s. 1159–1160]] Periferik sinir miyelinine karşı immün yanıt özellikle alt motor nöronları etkiler. [[K7 s. 1160]]</p>
${kl09bSekil('gbs','GBS alt tipleri hangi yapıyı tutar?','Alt tipi seçerek hasarın miyelinde mi, motor aksonlarda mı, yoksa motor ve duysal aksonlarda birlikte mi olduğunu karşılaştırın. [[K7 s. 1159]]')}
<ul><li><b>Akut inflamatuvar demiyelinizan polinöropati</b> olguların yaklaşık %75’ini oluşturur. [[K7 s. 1159]]</li>
<li><b>Akut motor aksonal nöropatide</b> gangliozidlere karşı antikorlar bulunur. [[K7 s. 1159]]</li>
<li><b>Akut motor-duysal aksonal nöropati</b> hem motor hem duysal aksonları tutan alt tiptir. [[K7 s. 1159]]</li></ul>
<p>Olguların çoğu bir enfeksiyonu izler, ayrıca Hodgkin hastalığında paraneoplastik sendrom ya da HIV enfeksiyonunun komplikasyonu olarak görülebilir. [[K7 s. 1160]] Bazı hastalar plazmafereze yanıt verir. [[K7 s. 1160]] Çoğu tamamen düzelir ancak yaklaşık %10’u komplikasyonlardan ölür, başka bir %10’unda uzun süreli nörolojik sekel kalır. [[K7 s. 1160]]</p>
<p>Solunum yetersizliğine ek olarak otonom oynaklık, anestezi sırasında abartılı hipotansif veya hipertansif yanıtlara neden olabilir. [[K7 s. 1160]] Hiperkalemi riski nedeniyle süksinilkolin kullanılmaz. [[K7 s. 1160]] Hasarlı sinir ikinci bir hasara daha duyarlıdır (çifte hasar etkisi). [[K7 s. 1160]] Rejyonal anestezinin belirtileri ağırlaştırma olasılığı tartışmalıdır, bu nedenle rejyonal ve genel anestezinin yarar ve riskleri hasta özelinde tartılır. [[K7 s. 1160]]</p></section>
<section class="wrap blk ders-sec" id="kl09b-disotonomi"><h2>Disotonomide dolaşım ve ısı kontrolü</h2>
<p class="intro">Otonom disfonksiyonda anestezinin başlıca tehlikesi, beyin ve koroner dolaşımı tehlikeye sokacak kadar ağır hipotansiyondur. [[K7 s. 1161]]</p>
${kl09bSekil('otonom','Basınç düşüşünün kaynağı ve tedaviye yanıt','Koşulu seçin, hacim açığını düzeltin ve doğrudan etkili vazopresör ekleyin: arter basıncı izi ve vazopresör yanıtının belirsizliği değişir. [[K7 s. 1161]]','Basınç izi şematiktir; kitap sayısal hedef vermez.')}
<p>Disotonomi merkezi veya periferik sinir sisteminin yaygın ya da segmental bozukluklarından kaynaklanabilir, belirtiler yaygın, segmental veya fokal olabilir. [[K7 s. 1160]] Bozukluk doğuştan, ailesel veya edinsel olabilir. [[K7 s. 1160]] İmpotans, mesane ve sindirim sistemi bozuklukları, vücut sıvılarının düzenlenmesinde aksama, terleme, gözyaşı ve tükürük salgısında azalma görülebilir. [[K7 s. 1160]] En ciddi bulgu ortostatik hipotansiyon olabilir. [[K7 s. 1160]]</p>
<h3>Edinsel disfonksiyon hangi tabloya eşlik eder?</h3>
${kl09bSekil('neden','Edinsel disotonominin dağılımı','Otonom bulgular tek başına ortaya çıkabilir veya yaygın dejenerasyona, segmental bir lezyona ya da periferik sinir hastalığına eşlik edebilir. [[K7 s. 1160–1161]]')}
<ul><li><b>İzole.</b> Saf otonom yetmezlik tek başına ortaya çıkar. [[K7 s. 1160]]</li>
<li><b>Yaygın dejenerasyon.</b> Shy–Drager sendromu, Parkinson hastalığı ve olivopontoserebellar atrofi örnektir. [[K7 s. 1160]]</li>
<li><b>Segmental süreç.</b> MS, siringomiyeli, refleks sempatik distrofi veya omurilik yaralanmasıyla görülebilir. [[K7 s. 1160–1161]]</li>
<li><b>Periferik sinir hastalığı.</b> GBS, diyabet, kronik alkol kullanımı, amiloidoz ve porfiri bu gruptadır. [[K7 s. 1161]]</li></ul>
<p>Kalıtsal duysal ve otonom nöropatilerin kendilerine özgü gen mutasyonları bulunan en az üç biçimi vardır. [[K7 s. 1161]] Belirgin disotonomiye yaygın duyu azalması ve duygusal değişkenlik eşlik eder. [[K7 s. 1161]] Stresin tetiklediği disotonomik kriz sırasında belirgin hipertansiyon, taşikardi, karın ağrısı, yoğun terleme ve kusma gelişebilir, hasta dehidratasyon riski taşır. [[K7 s. 1161]]</p>
<ul><li><b>Hacim ve teknik.</b> Hastaların çoğu kronik olarak hipovolemiktir, hacim açığı giderilmezse spinal veya epidural anestezinin vazodilatasyonu kötü tolere edilir. [[K7 s. 1161]] Genel anesteziklerin damar genişletici ve kalbi baskılayıcı etkilerine pozitif hava yolu basıncının eklenmesi de benzer sorun yaratabilir. [[K7 s. 1161]]</li>
<li><b>Basınç.</b> Belirgin hipertansiyon da hipotansiyon kadar zararlı olabilir, sürekli intraarteriyel basınç izlemi yararlıdır. [[K7 s. 1161]] Kan kaybı genellikle kötü tolere edilir, hipotansiyonda sıvı ve tercihen doğrudan etkili vazopresör verilir. [[K7 s. 1161]] Denervasyon nedeniyle vazopresörün doz–yanıt ilişkisi değişebilir. [[K7 s. 1161]]</li>
<li><b>Sıcaklık.</b> Vücut sıcaklığı yakından izlenir, özellikle terleyemeyen hastalar hiperpireksiye yatkındır. [[K7 s. 1161]]</li></ul>
<p><a href="#/dersler/fizyoloji/59">Otonom sinir sisteminin fizyolojisini gözden geçirin →</a></p></section>

<section class="wrap blk ders-sec" id="kl09b-sirinks"><h2>Siringomiyelide lezyonun uzanımı</h2>
<p class="intro">Omurilikte ilerleyici kavite oluşumunda nörolojik kaybı ve skolyozun solunuma etkisini girişimden önce belirleyin. [[K7 s. 1161–1162]]</p>
${kl09bSekil('sirinks','Servikal omurilikte kavitenin yeri','Santral kanaldaki basınç artışı genişleme veya divertikülleşme yoluyla kavite oluşumuna ilerleyebilir. [[K7 s. 1161]]')}
<p>Birçok olguda dördüncü ventrikülden beyin omurilik sıvısı çıkışının engellenmesi sürece katkıda bulunuyor görünür. [[K7 s. 1161]] Kraniyovertebral anomaliler, özellikle Arnold–Chiari malformasyonu sık eşlik eder. [[K7 s. 1161]] Tipik servikal tutulumda üst ekstremitelerde duyu ve motor kayıp, sıklıkla da torasik skolyoz görülür. [[K7 s. 1161]] Kavite yukarıya, medulla oblongataya uzanırsa siringobulbi gelişir ve kraniyal sinir defisitleri ortaya çıkar. [[K7 s. 1161–1162]]</p>
<p>Siringoperitoneal şant ve diğer dekompresyon girişimlerinin hastalık ilerlemesini durdurmadaki başarısı değişkendir. [[K7 s. 1162]] Yaygın lezyonda otonom instabilite beklenir. [[K7 s. 1162]]</p>
<ul><li><b>Kas kaybı ve ekstübasyon.</b> Kas atrofisinde hiperkalemi riski nedeniyle süksinilkolinden kaçının. [[K7 s. 1162]] Ekstübasyondan önce yeterli ventilasyonu ve nondepolarizan nöromüsküler bloğun tam olarak geri döndüğünü doğrulayın. [[K7 s. 1162]]</li>
<li><b>Nöraksiyel girişim.</b> İntrakraniyal hipertansiyon varsa beyin herniasyonu riski nedeniyle spinal ponksiyon kontrendikedir. [[K7 s. 1162]] Siringomiyeli eşlik etsin veya etmesin, Arnold–Chiari malformasyonunda doğum analjezisi için epidural başarıyla kullanılmıştır. [[K7 s. 1162]] Olası yararı serebral herniasyon, nörolojik hasarın artması ve enfeksiyon riskleriyle birlikte tartın. [[K7 s. 1162]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl09b-akut"><h2>Akut omurilik yaralanmasında düzey ve zaman</h2>
<p class="intro">Anestezi yönetimi yaralanmanın ne kadar eski olduğuna bağlıdır, akut yaralanmada ilk amaç taşıma, hava yolu girişimi ve pozisyon verme sırasında omuriliğin daha fazla zarar görmesini önlemektir. [[K7 s. 1163]]</p>
${kl09bSekil('duzey','Yaralanma düzeyine göre beklenen kayıp','Düzeyi seçin: kesinin altındaki omurilik, frenik sinir (C3–5) ve ekstremite pleksusları birlikte değişir. [[K7 s. 1162]]','Sagital omurga şematiktir.')}
${kl09bSekil('duzey_res','Omurilik yaralanmasında anatomik düzeyler','C3–5 ve T12–L1 işaretlerini seçerek solunumu etkileyen düzeyle sık yaralanan bölgeleri karşılaştırın. [[K7 s. 1162]]')}
<p>Yaralanmaların çoğu travmatiktir, omurgadaki kırık ve çıkık sonucunda kısmi veya tam kesi oluşabilir. [[K7 s. 1162]] Tipik mekanizma torakal bölgede kompresyon ve fleksiyon, servikal bölgede ise ekstansiyondur. [[K7 s. 1162]] En sık etkilenen yerler C5–6 ve T12–L1’dir. [[K7 s. 1162]]</p>
<ul><li><b>Solunum.</b> Diyaframın innervasyon düzeyi olan C3–5 üzerindeki yaralanmalarda yaşamı sürdürmek için ventilasyon desteği gerekir. [[K7 s. 1162]] Yüksek keside hava yolu refleksleri sıklıkla bozulur, fonksiyonel rezidüel kapasitenin azalması ve atelektazi hipoksemiye yatkınlık yaratır. [[K7 s. 1163]]</li>
<li><b>Motor kayıp.</b> Kitap T1 üzerindeki kesilerde kuadripleji, T2 veya altındaki kesilerde parapleji tarif eder. [[K7 s. 1162]] Alt torakal veya lomber yaralanmada kauda ekuina ya da konus medullaris tablosu görülebilir, kitap burada çoğu kez inkomplet sinir kökü hasarı tarif eder. [[K7 s. 1162]]</li>
<li><b>Cerrahi endikasyon.</b> Yer değiştirmiş vertebra gövdesi veya kemik parçasının oluşturduğu geri döndürülebilir omurilik basısı acil cerrahi gerektirir. [[K7 s. 1163]] Omurga instabilitesinde ek hasarı önlemek de cerrahi endikasyondur. [[K7 s. 1163]] Özellikle servikal omurga instabilse hava yolu yönetimi sırasında yeni hasardan kaçınmak gerekir. [[K7 s. 1163]]</li></ul>
${kl09bSekil('zaman','Yaralanmadan sonra hangi risk ne zaman belirir?','Kaydırıcıyla günleri ilerletin: süksinilkolin penceresi, spinal şok ve refleks dönüşü farklı zamanlarda değişir. [[K7 s. 1162–1163]]','Zaman ekseni karekök ölçekli; K⁺ ve refleks eğrileri şematiktir.')}
<div class="note plain"><b>Atlas notu.</b> Kitap alt torakal ve lomber yaralanmaları kauda ekuina ve konus medullaris adlarını birlikte kullanarak anlatır. [[K7 s. 1162]] Doğrusu, kauda ekuina sinir köklerinden oluşur, konus medullaris ise omuriliğin son bölümüdür. [[K7 s. 1162]]</div>
<p>Akut keside lezyonun altında duyu, kas tonusu ve spinal refleksler kaybolur. [[K7 s. 1162]] Flask paraliziyle seyreden spinal şok çoğunlukla 1–3 hafta sürer, izleyen haftalarda refleksler yavaşça dönerken kas spazmları ve sempatik aşırı etkinlik ortaya çıkar. [[K7 s. 1162]]</p>
<p>Spinal şok daha anestezik verilmeden hipotansiyon ve bradikardiye neden olabilir, doğrudan arter basıncı izlemi yararlıdır. [[K7 s. 1163]] İntravenöz sıvı bolusu ve anestezide ketamin kullanımı basıncın daha da düşmesini önlemeye yardımcı olabilir, vazopresör de gerekebilir. [[K7 s. 1163]]</p>
<p>Kitaba göre süksinilkolin yaralanmadan sonraki ilk 24 saatte kullanılabilir, sonrasında hiperkalemi riski nedeniyle kullanılmamalıdır. [[K7 s. 1163]] Asetilkolin reseptörleri nöromüsküler kavşağın dışında çoğaldığında fazla potasyum salınır ve ilk hafta içinde hiperkalemi gelişebilir. [[K7 s. 1163]] <a href="#/dersler/fizyoloji/53">Nöromüsküler kavşağın fizyolojisi →</a></p></section>

<section class="wrap blk ders-sec" id="kl09b-kronik"><h2>Kronik keside otonom hiperrefleksi</h2>
<p class="intro">Kronik yüksek keside lezyonun altındaki cerrahi uyarı, ağır hipertansiyonu tetikleyebilir. [[K7 s. 1162–1164]]</p>
${kl09bSekil('refleks','Uyarıdan barorefleks yanıta','Lezyonun altında ve üstünde damar yanıtları ters yöndedir. [[K7 s. 1163]]','Basınç ve kalp hızı izleri şematiktir.')}
${kl09bSekil('refleks_res','Otonom hiperrefleksi sırasında klinik bulgular','Lezyonun iki yanındaki deri bulgularını karşılaştırın ve arter basıncının izlendiği yeri bulun. [[K7 s. 1163–1164]]','Manken ve ekipman şematiktir. Transdüser yüksekliği ölçekli gösterilmemiştir. Deri rengi farkı resimde belirgin değildir; ayrım metindedir.')}
<p>İnen inhibitör uyarıların kesilmesi, lezyon altındaki deri veya viseral organ uyarılarına abartılı otonom yanıt verilmesine yol açar. [[K7 s. 1163]] Sempatik aşırı etkinlik T5 ve üzerindeki kesilerde sık, T10 altındaki yaralanmalarda seyrektir. [[K7 s. 1163]] Anestezi planında T6 üzerindeki kronik lezyonda otonom hiperrefleksi beklenir, hiperkalemi riski de sürer. [[K7 s. 1163–1164]]</p>
<ul><li><b>Refleksi tanıma.</b> Lezyon altında sempatik boşalım damarları daraltıp arter basıncını yükseltir, üstte baroreseptör aracılı bradikardi ve vazodilatasyon görülür. [[K7 s. 1163]] Kardiyak aritmiler sıktır. [[K7 s. 1163]]</li>
<li><b>Önleme ve tedavi.</b> Rejyonal anestezi veya derin genel anestezi hiperrefleksiyi önleyebilir. [[K7 s. 1164]] Blok düzeyini belirlemenin güçlüğü, abartılı hipotansiyon ve deformitelere bağlı teknik sorunlar spinal veya epidural uygulamayı güçleştirir. [[K7 s. 1164]] Ağır hipertansiyon pulmoner ödem, miyokart iskemisi ya da serebral kanama yapabilir, hızla tedavi edilmeli ve vazodilatörler hazır bulundurulmalıdır. [[K7 s. 1164]]</li>
<li><b>Kas gevşemesi ve ısı.</b> Nondepolarizan kas gevşeticiler kullanılabilir. [[K7 s. 1164]] Özellikle T1 üzerindeki kronik keside vazodilatasyon ve refleks kutanöz vazokonstriksiyon kaybı hipotermiye yatkınlık yaratır, sıcaklık dikkatle izlenir. [[K7 s. 1164]]</li>
<li><b>Önceki girişimler.</b> Uzun süredir omurilik yaralanması olan ve geçmişte birçok ameliyatı hiperrefleksi olmadan geçiren hastalar çoğu kez izlem ve sedasyonla yönetilebilir. [[K7 s. 1164]]</li></ul>
<details class="kl09b-sinama"><summary>Cerrahi uyarıdan önceki basınç ile uyarıdan sonraki basınç size ne anlatır?</summary><p>Yeni yaralanmada henüz anestezi verilmeden birlikte saptanan hipotansiyon ve bradikardi spinal şoka uyabilir. [[K7 s. 1163]] Kronik yüksek keside ise cerrahi uyarıyla birlikte basıncın yükselip kalp hızının düşmesi, lezyon altındaki sempatik refleks ve buna eşlik eden barorefleks yanıtla açıklanır. [[K7 s. 1163–1164]]</p></details></section>

<section class="wrap blk ders-sec" id="kl09b-ensefalit"><h2>Ensefalitte serebral perfüzyon</h2>
<p class="intro">Ensefalit enfeksiyöz veya otoimmün mekanizmalarla ortaya çıkabilir. [[K7 s. 1164]]</p>
${kl09bSekil('ensefalit','Etiyolojiden anestezi önceliğine','Her iki mekanizmada da olası intrakraniyal basınç artışı ve serebral hipoperfüzyon dikkate alınır. [[K7 s. 1164]]','Şematik çizim; kafa içi basıncın fizyolojisi için bağlantıdaki derse bakın.')}
<p>Ensefalitli hastaya, intrakraniyal basıncı artabilecek ve serebral hipoperfüzyon riski taşıyan hastalarda uygulanan bakım verilir. [[K7 s. 1164]] <a href="#/dersler/fizyoloji/49">İntrakraniyal basınç ve kafa travması →</a></p></section>

<section class="wrap blk ders-sec" id="kl09b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl09b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl09b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl09b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl09b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Kronik yüksek torakal omurilik kesisi olan bir hastada cerrahi uyarıyı hipertansiyon ve bradikardi izliyor. [[K7 s. 1163–1164]] Bu birlikteliği nasıl açıklarsınız ve anestezi planınızda hangi kararları öne alırsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Lezyonun düzeyini, yaralanmadan beri geçen süreyi ve önceki girişimlerde hiperrefleksi olup olmadığını öğrenirim. [[K7 s. 1163–1164]]</li>
<li>İnen inhibisyon kaybolunca lezyon altındaki uyarı sempatik vazokonstriksiyon ve hipertansiyon oluşturur, basınç artışına barorefleks bradikardi eşlik eder. [[K7 s. 1163]]</li>
<li>Önleme için rejyonal anesteziyi veya derin genel anesteziyi değerlendiririm, nöraksiyel girişimde deformiteyi, blok düzeyini saptama güçlüğünü ve hipotansiyonu hesaba katarım. [[K7 s. 1164]]</li>
<li>Vazodilatörü hazır tutarım ve ciddi hipertansiyonu pulmoner ödem, miyokart iskemisi ve serebral kanama riski nedeniyle hızla tedavi ederim. [[K7 s. 1164]]</li>
<li>Kas gevşemesi gerektiğinde nondepolarizan ajan kullanabilir, özellikle T1 üzerindeki kesilerde hipotermi için vücut sıcaklığını yakından izlerim. [[K7 s. 1164]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Bir kesi çizgisinin altında uyarıdan vazokonstriksiyona, üstünde yükselen basınçtan bradikardiye giden yanıtı gösterin. [[K7 s. 1163]]</div>
<div class="note plain"><b>Ek sorular.</b> Yeni gelişmiş spinal şokta kan basıncı hangi yönde değişebilir? [[K7 s. 1163]] Süksinilkolin kararında ilk 24 saat neden ayrı değerlendirilir? [[K7 s. 1163]] Önceki ameliyatlarında hiperrefleksi yaşamamış hastada hangi yaklaşım düşünülebilir? [[K7 s. 1164]]</div></section>
<section class="wrap blk ders-sec" id="kl09b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Parkinson hastasında sabah dozunu sürdürmek rijiditenin ventilasyonu bozmasını önlemeye yardımcı olur. [[K7 s. 1155]]</li>
<li>Demansta onam yeterliliğini değerlendirin, derlenmede açıklamayı ve güven vermeyi yineleyin. [[K7 s. 1157]]</li>
<li>MS atağında elektif girişimi erteleyin, perioperatif sıcaklık artışından kaçının. [[K7 s. 1158–1159]]</li>
<li>ALS ve GBS’de ventilasyon riski ile süksinilkoline bağlı hiperkalemi riskini birlikte ele alın. [[K7 s. 1159–1160]]</li>
<li>Disotonomide hipotansiyon için sıvı ve doğrudan etkili vazopresör, siringomiyelide ekstübasyon için yeterli ventilasyon ve tam blok geri dönüşü önemlidir. [[K7 s. 1161–1162]]</li>
<li>Akut keside spinal şok hipotansiyon yapabilir, kronik yüksek keside cerrahi uyarı ağır hipertansiyona yol açabilir. [[K7 s. 1163–1164]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="09b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/09a">← Serebrovasküler hastalık ve epilepsi</a><a href="#/dersler/klinik/09c">Sonraki: Psikiyatrik hastalıklar, nöroleptik malign sendrom, madde kullanımı ve EKT →</a></nav></section>`
};
