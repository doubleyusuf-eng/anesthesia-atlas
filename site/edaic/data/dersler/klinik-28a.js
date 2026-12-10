VERI.sorular = VERI.sorular || {};
VERI.sorular['kl28a-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'PACU düzeni ve hasta kabulünü değerlendirin.', kaynak: '[[K7 s. 2422–2425]]',
  onermeler: [
    {t:'Uydu derlenme ünitesinde bakım standardı merkezi üniteden daha düşük olabilir.', d:false, n:'İşlem alanının uzaklığı bakım standardını değiştirmez. [[K7 s. 2423]]'},
    {t:'Seçilmiş günübirlik hastalar doğrudan ikinci faza geçebilir.', d:true, n:'Hızlandırılmış derlenmede uygun hastanın birinci fazı güvenle atlaması mümkün olabilir. [[K7 s. 2422]]'},
    {t:'Birinci fazda her hasta için elektrokardiyografi gerekir.', d:true, n:'İlk fazdaki zorunlu izlem EKG, SpO₂ ve noninvaziv kan basıncını kapsar. [[K7 s. 2424]]'},
    {t:'Her ameliyathane için gereken PACU yatağı sayısı olgu dağılımından bağımsızdır.', d:false, n:'Alışılmış oran ameliyathane başına 1,5 yataktır ancak olgu türü, sayısı, süresi ve hastaların durumu bu oranı değiştirir. [[K7 s. 2424]]'},
    {t:'PACU’da bronkoskop ve video laringoskop içeren zor hava yolu arabasına hemen erişilebilmelidir.', d:true, n:'Zor hava yolu ekipmanının her iki aracı da içererek hemen kullanıma hazır bulunması gerekir. [[K7 s. 2425]]'}
  ]
};
VERI.sorular['kl28a-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Uyanma hızını ve beklenen sürede uyanamayan hastayı değerlendirin.', kaynak: '[[K7 s. 2426–2427]]',
  onermeler: [
    {t:'Hipoventilasyon inhalasyon anestezisinden uyanmayı geciktirir.', d:true, n:'Alveoler ventilasyon azaldığında uyanma hızı da azalır. [[K7 s. 2426]]'},
    {t:'İntravenöz anesteziğin toplam dozu arttıkça metabolizmanın uyanmaya katkısı azalır.', d:false, n:'Biriken dozla etkinin sonlanması metabolizma ve eliminasyona daha bağımlı olur. [[K7 s. 2426]]'},
    {t:'Çekirdek sıcaklığı 33 °C’nin altında olduğunda santral depresanların etkisi zayıflar.', d:false, n:'Bu düzeyde hipotermi bizzat anestezik etki gösterir ve santral depresanların etkisini güçlendirir. [[K7 s. 2427]]'},
    {t:'Erişkinde opioid etkisi için nalokson intravenöz 80 mikrogramlık artışlarla verilebilir.', d:true, n:'Kitap erişkinde opioid etkisini geri çevirmek için her intravenöz nalokson artışını 80 mikrogram olarak verir. [[K7 s. 2427]]'},
    {t:'Gecikmiş uyanmanın en sık nedeni perioperatif inmedir.', d:false, n:'En sık neden rezidüel ilaç etkisidir. [[K7 s. 2427]]'}
  ]
};
VERI.sorular['kl28a-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'Ameliyathaneden PACU’ya nakil için verilen önermeleri değerlendirin.', kaynak: '[[K7 s. 2423]] [[K7 s. 2427–2428]]',
  onermeler: [
    {t:'Oda havasında kısa nakil, görünüşte normal hastada geçici hipoksemi olasılığını dışlar.', d:false, n:'Oda havasında taşınan bu hastaların %30–50 kadarında SpO₂ geçici olarak %90’ın altına inebilir. [[K7 s. 2428]]'},
    {t:'Tüpün nakil sırasında yerinden çıkma olasılığı, hava yolu gereçlerini beraberinde götürmeyi gerektirir.', d:true, n:'Özellikle uzun veya asansörlü güzergâhta yeniden hava yolu sağlayacak malzeme hasta ile taşınmalıdır. [[K7 s. 2428]]'},
    {t:'Pulmoner işlev bozukluğunda sedyenin sırt bölümünü yükseltmek yararlı olabilir.', d:true, n:'Kitap bu durumda sırtı yükseltilmiş pozisyonu önerir. [[K7 s. 2428]]'},
    {t:'Üst hava yolu kanaması riski olan hastada yan yatış sekresyon drenajını kolaylaştırır.', d:true, n:'Lateral pozisyon drenaja yardımcı olur ve hava yolu tıkanmasını önlemeye katkı sağlar. [[K7 s. 2428]]'},
    {t:'Nakle yetkin anestezi personeli eşlik etmelidir.', d:true, n:'Hasta PACU’ya götürülürken yetkin anestezi personeli yanında bulunmalıdır. [[K7 s. 2427–2428]]'}
  ]
};

SAYFALAR['dersler/klinik/28a'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 28 · Ders 28a',
  baslik: 'PACU düzeni, uyanma, gecikmiş uyanma ve hasta transportu',
  lede: 'Hasta beklenen sürede gözlerini açmadığında hangi bulgu sizi yönlendirir? Ameliyathaneden çıkmadan önce hangi koşulları doğrularsınız?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste"><button type="button" data-scroll="kl28a-kabul">Kabul ve fazlar</button>
<button type="button" data-scroll="kl28a-birim">PACU düzeni</button>
<button type="button" data-scroll="kl28a-uyanma">Uyanma</button>
<button type="button" data-scroll="kl28a-sorun">Erken bulgular</button>
<button type="button" data-scroll="kl28a-gecikme">Gecikmiş uyanma</button>
<button type="button" data-scroll="kl28a-nakil">Nakil</button>
<button type="button" data-scroll="kl28a-p1">Part I</button>
<button type="button" data-scroll="kl28a-p2">Part II</button>
<button type="button" data-scroll="kl28a-ozet">Özet</button></nav>
<section class="wrap blk ders-sec" id="kl28a-kabul"><h2>Derlenme nerede başlar, nerede biter?</h2>
<p class="intro">Anestezi sonrası bakım ünitesinde (PACU) hasta, anestezinin başlıca etkileri geçene ve önemli cerrahi ya da anestezik komplikasyonlar ele alınana kadar izlenir. [[K7 s. 2423]]</p>
<div class="viz"><div class="viz-head"><h3>Fazlar boyunca bakım yoğunluğu: olağan ve hızlandırılmış akış</h3></div><div data-viz="kl28a_yol"></div><p class="viz-cap"></p><p class="viz-foot">Faz sınırları ve izlem K7 s. 2422 ve 2424’ten; yoğunluk düzeyleri şematiktir. [[K7 s. 2422]]</p></div>
<p>Anestezi ve cerrahiden hemen sonra önlenebilir ölümlerin görülmesi, bu döneme özgü hemşirelik bakımına gereksinimi ortaya koydu. [[K7 s. 2422]] İkinci Dünya Savaşı’nda yaralıların cerrahi bakımından kazanılan deneyimle, eğitimli hemşirelerin birkaç hastayı aynı anda gözleyebildiği merkezi derlenme odaları yaygınlaştı. [[K7 s. 2422]] Cerrahi yoğun bakım yatağı yetersiz kaldığında bazı hastalar geceyi PACU’da veya eşdeğer bir ünitede geçirebilir. [[K7 s. 2422]]</p>
<p>ABD’de cerrahi girişimlerin %70’ten fazlası günübirlik yapılır. [[K7 s. 2422]] Birinci faz anesteziden çıkış ve uyanmayla başlar, standart PACU çıkış ölçütleri karşılanınca biter. [[K7 s. 2422]] İkinci fazda bakım yoğunluğu azalır ve hasta eve gidebilecek duruma gelinceye kadar sürer. [[K7 s. 2422]]</p>
<h3>Kim kabul edilir?</h3>
<ul>
<li><b>Ameliyathaneden gelen hasta.</b> Anestezi gerektiren girişimin ardından hastayı bir veya birkaç yetkin anestezi çalışanı getirir, gerektiğinde diğer personel yardım eder. [[K7 s. 2423]] Genel anestezide kullanılmış endotrakeal tüp veya laringeal maske çoğunlukla nakilden önce çıkarılır. [[K7 s. 2423]]</li>
<li><b>Rejyonal anestezi ve sedasyon.</b> Rejyonal anestezi ya da monitörize anestezi bakımı (sedasyonla lokal anestezi) sonrasında da hasta rutin olarak gözlenir. [[K7 s. 2423]] Çoğu kurumda sorumlu anestezistin aksi yönde özel istemi yoksa her anestezi türünden sonra PACU’ya kabul gerekir. [[K7 s. 2423]]</li>
<li><b>Uzak işlem alanı.</b> Gastrointestinal veya pulmoner endoskopi, girişimsel radyoloji ve manyetik rezonans ünitelerinde anestezi alanlar da cerrahi hastalarıyla aynı derlenme bakımını almalıdır. [[K7 s. 2423]] Kurum merkezi bir PACU kullanabilir veya her uzak alana bir uydu ünite kurabilir; her ünitede aynı bakım standardı geçerlidir. [[K7 s. 2423]]</li>
<li><b>Girişim için gelen hasta.</b> PACU, perioperatif ve kronik ağrı hastalarında tek enjeksiyonluk sinir bloğu, epidural ya da periferik sinir kateteri yerleştirilmesi için daha yakın izlem sağlayabilir. [[K7 s. 2422]] Santral kateter, elektrokonvülsif tedavi, torasentez, parasentez ve kardiyoversiyon da burada yapılabilen girişimlerdir. [[K7 s. 2422]]</li>
</ul>
<p>Personel ve donanım planı bu işlemlerin komplikasyonlarını da karşılamalıdır; örneğin rejyonal veya epidural blok yapılan yerde sistemik lokal anestezik toksisitesi için Intralipid bulundurulur. [[K7 s. 2422]] PACU hemşiresine kısa devirden sonra yakın gözlem özellikle önemlidir, çünkü bu dönemde yaşamı tehdit eden solunum ve dolaşım sorunları daha sık görülür. [[K7 s. 2423]]</p>
</section>
<section class="wrap blk ders-sec" id="kl28a-birim"><h2>Yatak çevresi, ekipman ve ekip</h2>
<p class="intro">PACU’yu ameliyathaneler ve işlem odalarına yakın kurmak, hastayı hızla cerrahiye geri götürmeye ve acil durumda ameliyathane ekibini yatağa çağırmaya olanak verir. [[K7 s. 2423]]</p>
<div class="viz"><div class="viz-head"><h3>Bir PACU yatağında hangi araçlar erişilebilir olmalı?</h3></div><div data-viz="kl28a_yatak"></div><p class="viz-cap"></p></div>
<p>Cerrahi alanın merkezinde yerleşim tercih edilir; radyolojiye, laboratuvara ve diğer yoğun bakım birimlerine yakınlık da önemlidir. [[K7 s. 2423]] Uzak birimlerle uzun nakiller, özellikle kritik hastayı yolda ortaya çıkabilecek acil sorunlara karşı savunmasız bırakır. [[K7 s. 2423]]</p>
<ul>
<li><b>Görüş ve mahremiyet.</b> Açık salon birden çok hastayı aynı anda gözlemeyi kolaylaştırır; enfeksiyon nedeniyle izolasyon gereken hastaya kapalı alan ayrılır. [[K7 s. 2424]] Yeni ünitelerde tüm yataklar ayrı odalara alınabilir; böylece enfeksiyon kontrolü yanında hasta, aile ve ekibin özel görüşmeleri için mahremiyet sağlanır. [[K7 s. 2424]]</li>
<li><b>Kapasite.</b> Alışılmış plan ameliyathane başına 1,5 PACU yatağıdır; olgu sayısı ve türü, ortalama girişim süresi ve hastaların bakım gereksinimi bu oranı değiştirir. [[K7 s. 2424]] Yapım kılavuzlarında genellikle yataklar arasında en az 7 ft ve hasta başına en az 120 ft² alan öngörülür. [[K7 s. 2424]]</li>
<li><b>Yatak başı.</b> İyi aydınlatma ve yeterli alan; infüzyon pompaları, ventilatör ve görüntüleme cihazı kullanılırken hastaya rahat erişim sağlamalıdır. [[K7 s. 2424]] Birden fazla elektrik prizinden en az biri acil yedek güce bağlı olmalı, her yatakta oksijen ve aspirasyon için en az birer çıkış bulunmalıdır. [[K7 s. 2424]]</li>
</ul>
<h3>İzlem ve müdahale için ne hazırlanır?</h3>
<ul>
<li><b>Temel izlem.</b> Yetersiz monitörizasyon ciddi yaralanma veya ölümle sonuçlanabilir; faz 1’de her hastada puls oksimetre (SpO₂), elektrokardiyografi (EKG) ve otomatik noninvaziv kan basıncı izlemi gerekir. [[K7 s. 2424]] Sonraki fazda daha az yoğun izlem yeterli olabilir. [[K7 s. 2424]]</li>
<li><b>Ek ölçümler ve ısı.</b> Arter, santral ven, pulmoner arter ve intrakraniyal basınç izlemiyle gelen hastalar için uygun ekipman hazır olmalıdır. [[K7 s. 2424]] Kapnografi hem entübe hem ekstübe hastalarda giderek daha çok kullanılmaktadır. [[K7 s. 2424]] Vücut sıcaklığı değerlendirilmeli; sıcak hava üfleyen cihaz, ısı lambası veya ısıtma/soğutma battaniyesi hazır bulunmalıdır. [[K7 s. 2424]]</li>
<li><b>Hava yolu.</b> PACU’nun ameliyathaneden ayrı temel ve acil stoğunda oksijen kanülleri, farklı maskeler, orofaringeal ve nazofaringeal hava yolları, laringoskoplar, endotrakeal tüpler, laringeal maskeler, krikotirotomi seti ve kendiliğinden şişen ventilasyon balonları bulunmalıdır. [[K7 s. 2424]]</li>
<li><b>Solunum desteği.</b> Aerosol bronkodilatör tedavisi, sürekli pozitif hava yolu basıncı (CPAP) ve mekanik ventilasyon için donanım ünitenin yakınında olmalıdır. [[K7 s. 2424–2425]] Bronkoskop ve video laringoskop içeren zor hava yolu arabasına hemen erişilebilmelidir. [[K7 s. 2425]]</li>
<li><b>Damar yolu ve resüsitasyon.</b> Yataklı tedavi biriminde venöz, arteriyel ve santral venöz kanülasyon kateterleri hazır olmalıdır. [[K7 s. 2425]] Transkütan pacing yapabilen defibrilatör, ileri yaşam desteği ilaç ve malzemelerini içeren acil arabası ve infüzyon pompaları bulunmalı, akreditasyon standartlarına göre düzenli denetlenmelidir. [[K7 s. 2425]]</li>
<li><b>Cerrahi hasta profili.</b> Bakılan hasta grubuna göre transvenöz pacing kateterleri ve uyarı üreteçleri ile trakeostomi, göğüs tüpü ve cerrahi damar açma setleri genellikle ünitede tutulur. [[K7 s. 2425]]</li>
<li><b>Yatak başı ultrason.</b> Santral damar ve perinöral kateter yerleştirmek, endotrakeal tüpün konumunu ve hemodinamik durumu değerlendirmek için ultrason bulunmalıdır. [[K7 s. 2425]] Aynı cihazla mide ve mesane hacmi değerlendirilebilir, plevral efüzyon, pnömotoraks ve diğer akciğer patolojileri araştırılabilir. [[K7 s. 2425]]</li>
</ul>
<h3>Ekibin sorumlulukları</h3>
<p>Yetersiz personel, PACU’daki istenmeyen olaylara katkıda bulunan etkenlerden biridir. [[K7 s. 2425]] Hemşireler anesteziden çıkan hastanın bakımında özel eğitim ve yetkinlik kazanmalı; hava yolu yönetimi, ileri kardiyak yaşam desteği, yara bakımı, drenler ve ameliyat sonrası kanamayı bilmelidir. [[K7 s. 2425]]</p>
<p>Tıbbi sorumluluk çoğunlukla bir anestezisttedir; sorumlu hekim acil durumlara hemen yanıt verebilmelidir. [[K7 s. 2425]] Olgu yükü yüksek üçüncü basamak merkezlerde tam zamanlı bir PACU anestezisti görevlendirilebilir. [[K7 s. 2425]] Anestezi ekibi analjezi, hava yolu, kardiyak, pulmoner ve metabolik sorunlarla; cerrahi ekip genellikle doğrudan ameliyatla ilişkili sorunlarla ilgilenir. [[K7 s. 2425]] Gerektiğinde hemşireler, solunum terapistleri ve konsültanlar bu ekiplerle birlikte çalışır. [[K7 s. 2425]]</p>
<p>Genellikle iki derlenen hastaya bir hemşire yeterlidir; plan her hastanın ve kurumun gereksinimine uyarlanır. [[K7 s. 2425]] Düzenli çocuk cerrahisi ya da sık kısa girişimler varsa çoğu kez bire bir bakım gerekir. [[K7 s. 2425–2426]] Sorumlu hemşire, acil durumlar dahil her zaman personeli gereksinime göre dağıtır. [[K7 s. 2426]]</p>
</section>
<section class="wrap blk ders-sec" id="kl28a-uyanma"><h2>Uyanma hızını ne belirler?</h2>
<p class="intro">Genel anesteziden ideal çıkış, kontrollü bir ortamda yavaş ve sorunsuz uyanmadır; uyanma zamanını ajan, maruziyet ve hasta özellikleri etkiler. [[K7 s. 2426]]</p>
<div class="viz"><div class="viz-head"><h3>Ajanı, ventilasyonu ve süreyi değiştirip uyanma anını izleyin</h3></div><div data-viz="kl28a_hiz"></div><p class="viz-cap"></p><p class="viz-foot">Eğriler ilişkinin yönünü gösteren şematik modeldir; zaman ve düzey sayısal değildir. [[K7 s. 2426]]</p></div>
<p>İnhalasyon anestezisinde uyanma hızı alveoler ventilasyonla doğru, ajanın kandaki çözünürlüğüyle ters orantılıdır. [[K7 s. 2426]] Hipoventilasyon bu nedenle uyanmayı geciktirir. [[K7 s. 2426]] Anestezi uzadıkça dokuların aldığı toplam anestezik önem kazanır; bu miktar ajanın çözünürlüğüne, kullanılan ortalama konsantrasyona ve maruziyet süresine bağlıdır. [[K7 s. 2426]]</p>
<p>Çoğu intravenöz ajan için ilk toparlanmayı ilacın yeniden dağılımı belirler. [[K7 s. 2426]] Verilen toplam doz büyüdükçe birikim klinikte uzamış uyanma olarak görünür; etkinin bitmesi giderek metabolizma ve eliminasyona bağımlı olur. [[K7 s. 2426]] Bu ilişkiyi <a href="#/dersler/farmakoloji/07b">bağlama duyarlı yarılanma süresi</a> açıklar. [[K7 s. 2426]]</p>
<ul>
<li><b>Hasta.</b> İleri yaş, böbrek hastalığı veya karaciğer hastalığı uyanmayı uzatabilir. [[K7 s. 2426]]</li>
<li><b>Ajan ve doz.</b> Propofol ve remifentanil gibi kısa ve çok kısa etkili ajanlar uyanma ve taburculuk sürelerini belirgin kısaltır. [[K7 s. 2426]] Bispektral indeks (BIS) izlemi toplam ilaç dozunu azaltabilir ve derlenme ile taburculuğu hızlandırabilir. [[K7 s. 2426]]</li>
<li><b>Premedikasyon.</b> Girişim bittiğinde etkisi süren lorazepam gibi ilaçlarla uyanmanın uzaması beklenir; midazolamın kısa etkisi onu kısa işlemlerde premedikasyona uygun kılar. [[K7 s. 2426–2427]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="kl28a-sorun"><h2>Uyanma sırasında hangi bulgu ne düşündürür?</h2>
<p class="intro">Hava yolu tıkanması, titreme, ajitasyon, deliryum, ağrı, bulantı-kusma, hipotermi ve otonom dalgalanmalar uyanmayı güçleştirebilir. [[K7 s. 2426]]</p>
<div class="viz"><div class="viz-head"><h3>Erken bulgunun mekanizmasını görün</h3></div><div data-viz="kl28a_bulgu"></div><p class="viz-cap"></p><p class="viz-foot">Dalga biçimleri ve göstergeler şematiktir; tek sayısal eşik arter pH’sı 7,15’tir. [[K7 s. 2421]]</p></div>
<ul>
<li><b>Huzursuzluk.</b> Tam uyanmamış hastada ağrı kendini ajitasyonla gösterebilir; hipoksemi, solunumsal veya metabolik asidoz ve hipotansiyon da düşünülmelidir. [[K7 s. 2420]] Mesane distansiyonu ve gizli karın içi kanama gibi cerrahi komplikasyonlar ayırıcı tanıdadır. [[K7 s. 2420]]</li>
<li><b>Bulantı-kusma ve titreme.</b> Genel anesteziden sonra en sık erken komplikasyon bulantı-kusmadır; sıklığı yaklaşık %30 veya üzerindedir. [[K7 s. 2420]] Yoğun titreme oksijen tüketimini, karbondioksit üretimini ve kalp debisini hızla artırır; kalp veya akciğer işlevi bozuk hasta bu yükü tolere edemeyebilir. [[K7 s. 2420]]</li>
<li><b>Solunum.</b> PACU’da ciddi komplikasyonların en sık görüleni solunum sorunlarıdır; çoğunda obstrüksiyon, hipoventilasyon, hipoksemi ya da bunların birlikteliği vardır. [[K7 s. 2420–2421]] Hipoventilasyonda en sık neden anestezik ve analjeziklerin solunum dürtüsü üzerindeki kalıntı etkisidir; önceden var olan obstrüktif uyku apnesi tabloyu sıklıkla ağırlaştırır. [[K7 s. 2421]]</li>
<li><b>Acil müdahale.</b> Hipoventilasyona bilinçte küntleşme, dolaşım depresyonu ve ağır asidoz (arter pH’sı &lt;7,15) eşlik ederse ventilasyon ve dolaşıma hemen müdahale edilir; gerektiğinde hava yolu ve inotrop desteği sağlanır. [[K7 s. 2421]]</li>
<li><b>Hipoksemi.</b> Genel anesteziden sonra en sık mekanizma, fonksiyonel rezidüel kapasitenin kapanma kapasitesine göre azalmasıyla intrapulmoner şantın artmasıdır. [[K7 s. 2421]]</li>
<li><b>Pnömotoraks olasılığı.</b> Santral kateter, supraklaviküler veya interkostal blok, kaburga kırığı dahil toraks travması ya da karın travmasından sonra pnömotoraks akla gelmelidir. [[K7 s. 2421]] Boyun diseksiyonu, özellikle toraksa uzanan tiroidektomi, trakeostomi, nefrektomi, diğer retroperitoneal girişimler ve laparoskopi dahil karın içi girişimler de sorgulanır; diyaframın zedelenmiş olma olasılığı özellikle önemlidir. [[K7 s. 2421]]</li>
<li><b>Dolaşım.</b> PACU’da hipotansiyonun en sık nedeni hipovolemidir; kanama, yaradan sıvı kaybı veya yetersiz sıvı replasmanı araştırılır. [[K7 s. 2421]] Hipertansiyon çoğunlukla insizyon ağrısı, endotrakeal tüp, mesane distansiyonu gibi uyaranlarla ya da antihipertansif ilacın ameliyat öncesi kesilmesiyle ilişkilidir. [[K7 s. 2421]]</li>
</ul>
<p><a href="#/dersler/klinik/28b">Bulantı-kusma ve ajitasyon</a> · <a href="#/dersler/klinik/28c">Solunum ve dolaşım komplikasyonlarının ayırıcı tanısı</a></p>
</section>
<section class="wrap blk ders-sec" id="kl28a-gecikme"><h2>Hasta beklenen sürede bilincini kazanmadıysa</h2>
<p class="intro">Gecikmiş uyanma, genel anestezi sonrasında beklenen sürede bilincin geri dönmemesidir; en sık neden rezidüel ilaç etkisidir. [[K7 s. 2427]]</p>
<div class="viz"><div class="viz-head"><h3>Nedeni seçip ayırt edici incelemeyi görün</h3></div><div data-viz="kl28a_tani"></div><p class="viz-cap"></p><p class="viz-foot">Dozlar ve 33 °C eşiği K7 s. 2427’den; nalokson eğrisi ve TOF çubukları şematiktir. [[K7 s. 2427]]</p></div>
<div class="viz"><div class="viz-head"><h3>Gecikmiş uyanmada yatak başı düzenekler</h3></div><div data-viz="kl28a_uyanma"></div><p class="viz-cap">Sinir stimülatörü, sıcak hava ısıtıcısı, ventilatör ve monitör. [[K7 s. 2427]]</p></div>
<p>Mutlak ya da hastaya göre göreceli doz fazlalığı gecikmeye neden olabilir. [[K7 s. 2427]] Ameliyat öncesi uykusuzluk, alkol veya sedatif alımı anestezik etkisine eklenerek uyanmayı uzatabilir. [[K7 s. 2427]]</p>
<div class="kl28a-dozlar">
<div class="card"><h3>Opioid</h3><p>Erişkinde nalokson intravenöz 80 mikrogramlık artışlarla opioid etkisini geri çevirir. [[K7 s. 2427]] Birçok opioid naloksondan uzun etkilidir; solunum depresyonunun tekrarlaması (renarkotizasyon) açısından hasta yakından gözlenmelidir. [[K7 s. 2421]]</p></div>
<div class="card"><h3>Benzodiazepin</h3><p>Erişkinde flumazenil intravenöz 0,2 mg’lık artışlarla benzodiazepin etkisini geri çevirir. [[K7 s. 2427]]</p></div>
<div class="card"><h3>Diğer ajanlar</h3><p>İntravenöz fizostigmin (1–2 mg) diğer bazı ajanların etkisini kısmen geri çevirebilir. [[K7 s. 2427]]</p></div>
</div>
<ul>
<li><b>Kas gücü.</b> Mekanik ventilasyondaki az yanıtlı hastanın spontan tidal hacmi yetersizse sinir stimülatörü kullanılarak rezidüel nöromüsküler blok dışlanabilir. [[K7 s. 2427]]</li>
<li><b>Sıcaklık.</b> Çekirdek sıcaklığı 33 °C’nin altındaysa hipotermi kendi başına anestezik etki gösterir ve santral sinir sistemi depresanlarının etkisini büyük ölçüde artırır. [[K7 s. 2427]] Vücut sıcaklığını yükseltmede en etkili araç sıcak hava üfleyen ısıtıcıdır. [[K7 s. 2427]]</li>
<li><b>Gaz değişimi ve metabolizma.</b> Hipoksemi ve hiperkarbi puls oksimetre, kapnografi ve/veya kan gazı analiziyle araştırılır. [[K7 s. 2427]] Hiperkalsemi, hipermagnezemi, hiponatremi, hipoglisemi ve hiperglisemi daha seyrek nedenlerdir; tanı için laboratuvar ölçümü gerekir. [[K7 s. 2427]]</li>
<li><b>Nörolojik neden.</b> Perioperatif inme, nöroşirürji, kalp ve serebrovasküler cerrahi dışındaki ameliyatlarda nadirdir; nörolojik değerlendirme ve radyolojik görüntüleme tanıya yardım eder. [[K7 s. 2427]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="kl28a-nakil"><h2>Ameliyathaneden PACU’ya güvenli nakil</h2>
<p class="intro">Hastayı ameliyathaneden çıkarmadan önce hava yolunun açık, ventilasyon ve oksijenasyonun yeterli, hemodinaminin stabil olduğunu doğrulayın. [[K7 s. 2420]]</p>
<ul>
<li><b>Hava yolu</b> açık olmalı. [[K7 s. 2427–2428]]</li>
<li><b>Ventilasyon ve oksijenasyon</b> yeterli olmalı. [[K7 s. 2428]]</li>
<li><b>Hemodinami</b> stabil olmalı; nakle yetkin anestezi personeli eşlik eder. [[K7 s. 2428]]</li>
</ul>
<div class="viz"><div class="viz-head"><h3>Güzergâhı ve hastayı değiştirip SpO₂’yi izleyin</h3></div><div data-viz="kl28a_nakil"></div><p class="viz-cap"></p><p class="viz-foot">%30–50 ve SpO₂ &lt;%90 K7 s. 2428’den; iz şematiktir. [[K7 s. 2428]]</p></div>
<div class="viz"><div class="viz-head"><h3>İnstabil hastada nakil sedyesi donanımı</h3></div><div data-viz="kl28a_nakiltum"></div><p class="viz-cap">Balon, oksijen tüpü, portatif monitör, hava yolu seti ve acil ilaçlar. [[K7 s. 2428]]</p></div>
<p>Kısa bir nakilde bile monitörizasyon kısıtlanabilir; ilaçlara, hava yolu ve resüsitasyon malzemesine erişim güçleşebilir. [[K7 s. 2427]] Nakle yetkin anestezi personeli eşlik eder; oksijen nazal kanül veya maskeyle verilir ve SpO₂ puls oksimetreyle izlenir. [[K7 s. 2423]]</p>
<p>Oda havasında taşınan, diğer yönlerden normal görünen hastaların %30–50 kadarında geçici hipoksemi (SpO₂ &lt;%90) gelişebilir. [[K7 s. 2428]] Kitap, özellikle PACU ameliyathanenin hemen yanında değilse, nakledilen tüm hastalara ek oksijen önerir. [[K7 s. 2428]]</p>
<p>İnstabil hasta entübe tutulur; nakli portatif EKG, SpO₂ ve kan basıncı monitörüyle, acil ilaçlar eşliğinde yapılır. [[K7 s. 2428]] Entübe hastada tüp her nakilde kazara yerinden çıkabilir; özellikle uzun güzergâhta veya asansör yolculuğunda uygun hava yolu malzemesi hastayla birlikte götürülür. [[K7 s. 2428]]</p>
<div class="viz"><div class="viz-head"><h3>Hangi hastaya hangi sedye pozisyonu?</h3></div><div data-viz="kl28a_pozisyon"></div><p class="viz-cap"></p></div>
<p>Tüm hastalarda sedye ya da yatak hem baş aşağı eğilebilmeli hem sırtı yükseltebilmelidir. [[K7 s. 2428]] Hipovolemide baş aşağı Trendelenburg, altta yatan pulmoner işlev bozukluğunda sırtın yükseltilmesi yararlı olabilir. [[K7 s. 2428]] Kusma veya üst hava yolu kanaması riski yüksekse, örneğin tonsillektomiden sonra, lateral nakil sekresyonların drenajını kolaylaştırır ve hava yolu tıkanmasını önlemeye yardımcı olur. [[K7 s. 2428]]</p>
<p>Spinal veya epidural anestezi sonrasında hastayı hareket ettirirken ya da oturturken kan basıncı düşebilir; geniş iletim bloğunun sempatolitik etkisi telafi edici refleks vazokonstriksiyonu engelleyebilir. [[K7 s. 2426]]</p>
</section>
<section class="wrap blk ders-sec" id="kl28a-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl28a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl28a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl28a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl28a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Genel anestezi sonunda entübe hasta beklenen sürede uyanmıyor ve spontan soluk hacmi küçük. Neleri değerlendirirsiniz? Nakli hangi koşullarda ve nasıl yaparsınız? [[K7 s. 2427–2428]]</p></div>
<h3>Cevap iskeleti</h3>
<ol class="iskelet">
<li>Hava yolu açıklığı, ventilasyon, oksijenasyon ve dolaşım stabilitesini değerlendirin; gaz değişimi için SpO₂, kapnografi ve gerektiğinde kan gazından yararlanın. [[K7 s. 2427–2428]]</li>
<li>En sık neden olan rezidüel ilaç etkisini araştırın; premedikasyon, toplam doz, alkol veya sedatif alımı ve uykusuzluğu sorgulayın. [[K7 s. 2426–2427]]</li>
<li>Opioid etkisinde erişkinde intravenöz naloksonu 80 mikrogramlık, benzodiazepin etkisinde intravenöz flumazenili 0,2 mg’lık artışlarla kullanabilirsiniz. [[K7 s. 2427]] Naloksondan sonra solunum depresyonunun geri dönüşünü izleyin. [[K7 s. 2421]]</li>
<li>Az yanıt ve küçük spontan tidal hacim birlikteliğinde sinir stimülatörüyle rezidüel bloğu araştırın. [[K7 s. 2427]]</li>
<li>Çekirdek sıcaklığına, glikoza ve elektrolitlere bakın; inme olasılığında nörolojik muayene ve görüntülemeden yararlanın. [[K7 s. 2427]]</li>
<li>Çıkış koşulları sağlanınca yetkin anestezi personeli eşliğinde oksijen ve izlemle nakli planlayın; entübe hastada tüpün yer değiştirmesine karşı gereçleri birlikte götürün. [[K7 s. 2423]] [[K7 s. 2427–2428]]</li>
</ol>
<div class="note"><b>Çizin/Anlatın.</b> Nakilden önce değerlendireceğiniz dört koşulu çizin; ardından instabil ve entübe hastaya eşlik edecek monitörleri, ilaçları ve hava yolu malzemesini anlatın. [[K7 s. 2427–2428]]</div>
<div class="note plain"><b>Ek sorular.</b> Hipotermi ilaç etkisini nasıl değiştirir? [[K7 s. 2427]] Tonsillektomiden sonra hangi pozisyon drenaja yardımcı olur? [[K7 s. 2428]] Spinal anesteziden sonra oturtulan hastada kan basıncı neden düşebilir? [[K7 s. 2426]]</div>
</section>
<section class="wrap blk ders-sec" id="kl28a-ozet"><h2>Özet</h2>
<ul class="ozet">
<li>Günübirlik hastanın faz 1’den çıkış ölçütlerini karşılaması ile eve gitmeye hazır olması ayrı kararlardır. [[K7 s. 2422]]</li>
<li>Faz 1’de EKG, SpO₂, otomatik noninvaziv kan basıncı izlemi ve sıcaklık değerlendirmesi gerekir. [[K7 s. 2424]]</li>
<li>İnhalasyon anestezisinde ventilasyon ve çözünürlük, intravenöz ajanlarda yeniden dağılım ve biriken doz uyanma hızını belirler. [[K7 s. 2426]]</li>
<li>Gecikmede en sık neden ilaç etkisidir; düşük tidal hacimde rezidüel blok, ayrıca hipotermi, metabolik bozukluk ve inme değerlendirilir. [[K7 s. 2427]]</li>
<li>Nakil kararı hava yolu, ventilasyon, oksijenasyon ve hemodinamiye dayanır; uygun pozisyon, ek oksijen, izlem ve yetkin refakat yol boyunca önemini korur. [[K7 s. 2427–2428]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="28a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/27d">← Kalite yönetimi, mesleki tehlikeler ve intraoperatif taşikardi olgusu</a><a href="#/dersler/klinik/28b">Sonraki: Rutin derlenme, ağrı, ajitasyon, PONV, titreme ve taburculuk ölçütleri →</a></nav>
</section>`
};
