VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const kaynak = (s) => '[[L12 s. ' + s + ']]';
  const metin = (s, ...cumleler) => cumleler.map(c => c + ' ' + kaynak(s)).join(' ');
  const p = (s, ...cumleler) => '<p>' + metin(s, ...cumleler) + '</p>';
  const sekil = (id, ad) => '<div class="viz"><div class="viz-head"><h3>' + ad + '</h3></div><div data-viz="lt10_' + id + '"></div><p class="viz-cap" aria-live="polite"></p></div>';
  const oneri = (n, ad, ...icerik) => '<div class="card lt10-oneri" id="lt10-oneri-' + n + '"><h3>Öneri ' + n + ' · ' + ad + '</h3><small>Modifiye Delphi uzlaşısı</small>' + p(2, ...icerik) + '</div>';
  const nav = [
    ['kunye','Künye ve kanıt'], ['temel','Temel analjezi'], ['noraksiyel','Nöroaksiyel opioid'],
    ['bolgesel','Bölgesel seçenekler'], ['derlenme','Derlenme'], ['cerrahi','Cerrahi ve TENS'],
    ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
  ];

  SAYFALAR['dersler/literatur/10'] = {
    grup: 'dersler', eyebrow: 'Güncel literatür · ESRA/PROSPECT · 2026',
    baslik: 'PROSPECT 2026: sezaryen sonrası ağrı yönetimi',
    lede: metin(2, 'Elektif sezaryende bölgesel analjezi seçimini belirleyen ilk soru, uzun etkili nöroaksiyel opioid kullanılıp kullanılmadığıdır.'),
    html: `
<nav class="wrap ders-nav">${nav.map(([id,ad]) => '<button type="button" data-scroll="lt10-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="lt10-kunye"><h2>Kılavuz hangi klinik soruyu yanıtlıyor?</h2>
<div class="card lt10-kunye"><h3>Kaynak ve kapsam</h3>
${p(1,'Gillian Crowe, Benjamin Atterton, Eva Roofthooft ve arkadaşları bu güncellemeyi Avrupa Rejyonal Anestezi ve Ağrı Tedavisi Derneğinin (ESRA) PROSPECT çalışma grubu adına yayımladı (Anaesthesia, 2026, 81, 819–839).','Hedef hasta, spinal veya epidural anestezi altında elektif sezaryen geçiren ve doğumdan sonra analjeziye gereksinim duyan annedir.')}
${p(2,'Grup, Obstetric Anaesthetists’ Association iş birliğiyle, işleme özgü sistematik derlemeden çıkan önerileri modifiye Delphi uzlaşısıyla kabul etti ve altı öneriye ayrı güç veya kanıt sınıfı vermedi.')}
${p(14,'Güncelleme bölgesel seçeneklere ilioinguinal/iliohipogastrik sinir bloğunu ve transversalis fasya plan bloğunu ekledi.','Çalışma grubu 8–10 mg deksametazonu da temel analjezinin bir bileşeni olarak kabul etti.')}
</div>
<ul>
<li>Hasta grubu: nöroaksiyel anestezi altında elektif sezaryen. [[L12 s. 1]]</li>
<li>Klinik önem: görsel analog ölçekte &gt;10 mm veya sayısal ölçekte 1 puan değişim ve istatistiksel anlamlılık. [[L12 s. 3]]</li>
<li>Karar: etkinlik, yan etkiler ve uygulanabilirlik değerlendirilerek modifiye Delphi uzlaşısına varıldı. [[L12 s. 2]]</li>
</ul>
${sekil('kanit','Ana taramada 99 çalışma nasıl seçildi?')}
${p(2,'Sezaryen sonrası ağrı orta ya da şiddetli olabilir ve çoğu zaman yeterince tanınmaz ve tedavi edilmez.','Yetersiz ağrı kontrolü annenin hareket etmesini, emzirmesini ve yenidoğanın bakımını üstlenmesini güçleştirebilir.','Solunumsal komplikasyonlar ve uzayan yatış erken dönemde önem taşırken kronik ağrı ve doğum sonrası depresyon daha uzun vadede kötü kontrol edilen akut ağrıyla ilişkilidir.')}
<h3>Hasta grubu ve karşılaştırma</h3>
${p(13,'Öneriler planlı cerrahide nöroaksiyel anesteziyle elde edilmiş verilere dayanır.','Acil doğum gerektiren sezaryen ile genel anestezi altında yapılan sezaryen çalışma kapsamının dışındadır ve bu gruplara doğrudan genelleme yapılamaz.')}
${p(3,'Ana tarama 1 Ekim 2020 ile 31 Ekim 2024 arasında İngilizce yayımlanan randomize çalışmalar, sistematik derlemeler ve meta-analizleri kapsadı.','Başlangıç tarihi bir önceki taramanın son dönemiyle örtüşecek biçimde seçildi, böylece iki tarama arasında yayın kaçırma riski azaltıldı.','Önceki sürümlerde ilioinguinal/iliohipogastrik blok ayrıca değerlendirilmediği için araştırmacılar bu teknik için tarih sınırı koymadan ikinci bir tarama yaptı.')}
${p(3,'Ana taramadan 61 randomize çalışma ve 38 sistematik derleme veya meta-analiz değerlendirmeye alındı.','Ek tarama altı randomize çalışma ve iki sistematik derleme veya meta-analiz daha sağladı.','İki yazar verileri elle çıkardı ve ekip her randomize çalışmayı Cochrane yanlılık riski aracıyla değerlendirdi.')}
<h3>Ağrı puanı ne zaman anlamlıdır?</h3>
${p(3,'Birincil sonuç ağrı şiddetiydi ve ekip klinik önem için görsel analog ölçekte 10 mm’den büyük değişimi veya sayısal derecelendirmede bir puanlık değişimi esas aldı.','Sonucun istatistiksel anlamlılığa da ulaşması gerekiyordu.','İlk analjezik isteğine kadar süre, toplam opioid tüketimi, bulantı ve kusma, yatış süresi, derlenme kalitesi, yürüme ve emzirme ikincil sonuçlar arasındaydı.')}
${p(14,'Aynı blok farklı dozlarda, farklı karşılaştırıcılarla ve farklı saatlerde değerlendirildiğinde ağrı puanlarını doğrudan karşılaştırmak güçleşir.','Küçük çalışmalar yararı olduğundan büyük gösterebilir ve seyrek advers olayları saptamakta yetersiz kalabilir.')}
${p(3,'Çalışma grubu karar verirken yalnız yeni taramada bulunan yayınları kullanmadı, önceki önerilere dayanak oluşturan araştırmaları da yeniden ele aldı.','İlk öneri taslağı daha geniş PROSPECT grubuna gönderildi ve üyelerin yorumları alındıktan sonra uzlaşılan metin tüm grup tarafından onaylandı.','Çalışmaların çoğunda önceden belirlenmiş bir istatistiksel analiz planı bulunmaması, yanlılık değerlendirmesinde en sık karşılaşılan sorundu.')}
${p(15,'Özellikle standart analjezik rejimin uygulanmadığı çalışmalarda yeni bir girişimin sağlayacağı ek yararı kestirmek güçtür.','Yazarlar bazı çalışmalarda yüksek yanlılık riski saptadılar ve olumlu sonuçların daha kolay yayımlanmasının derlemenin sonuçlarını etkilemiş olabileceğini belirttiler.')}
${p(15,'Gelecek çalışmalar için iyi tanımlanmış ağrı ölçümlerini içeren standart temel sonuç setleri önemlidir.','Önerilen sonuçlar arasında derlenme kalitesi, kronik cerrahi sonrası ağrı, kalıcı opioid kullanım bozukluğu ve annenin istediğinde emzirebilmesi veya bebeğinin bakımını üstlenebilmesi bulunur.')}
</section>
<section class="wrap blk ders-sec" id="lt10-temel"><h2>Doğumdan sonra temel analjezi</h2>
${oneri(1,'Doğum sonrası ilaçlar','Kontrendikasyon yoksa bebek doğduktan sonra parasetamol, bir nonsteroid antiinflamatuvar ilaç (NSAİİ) ve 8–10 mg deksametazon verin.')}
${sekil('zaman','Parasetamolün zamanını izleyin')}
${p(5,'Perioperatif ilaç planında önce hastanın ameliyat öncesinde oral parasetamol alıp almadığına bakılır.','Ameliyat öncesi oral doz verilmediyse doğumdan sonra parasetamol intravenöz yoldan uygulanır.','Aynı aşamada bir NSAİİ ve intravenöz deksametazon uygulanır, ameliyat sonrasında ise parasetamol ve NSAİİ oral ya da intravenöz yoldan sürdürülür.')}
${p(3,'Güncelleme parasetamol ile NSAİİ’nin tek başlarına etkisini sınayan yeni çalışmaları taramaya dahil etmedi.','PROSPECT yönteminde bu iki ajan, kontrendikasyon yoksa sezaryen hastalarının alması gereken temel tedavi kabul edildiği için yeni girişimlerin değeri bu zemin üzerinde araştırılır.')}
${p(13,'Bu iki analjezik birlikte iyi bir başlangıç analjezisi sağlar, opioid gereksinimini azaltır ve komplikasyonsuz sezaryen iyileşmesinde kullanılabilir.','Çalışma grubu önceki önerileri güncellerken temel rejime deksametazonun katkısını hem uzun etkili intratekal opioid alan hem de almayan hastalarda değerlendirdi.')}
<h3>Deksametazonun katkısı nasıl gösterildi?</h3>
${p(5,'Yeni plasebo kontrollü çalışmada deksametazon alanlarla kontrol grubu arasında ölçülen zamanların hiçbirinde ağrı puanı farkı bulunmadı.','Erken dönemde daha az bulantı görülmesi sonraki ölçümlerde devam etmedi.','Düzenli temel analjezi ve intratekal morfinin çalışma protokolünde bulunmaması, günlük uygulamaya aktarılırken bu sonucu yorumlamayı güçleştirir.')}
${p(13,'Panel tek bir nötr sonucu, önceki dört randomize çalışmanın ve güncel iki meta-analizin sonuçlarıyla birlikte değerlendirdi.','Uzun etkili intratekal opioid uygulanmadığında düşük kesinlikli kanıt, deksametazonun ağrı puanlarını ve analjezik gereksinimini azaltabileceğini, ilk analjezik isteğini geciktirebileceğini gösterir.','İntratekal opioid alan hastalarda da analjezik gereksinimi azalabilir.')}
${p(13,'Panel güvenliği değerlendirirken obstetri dışı cerrahiden gelen bulguları da dikkate aldı.','Bu çalışmalarda tek perioperatif dozla cerrahi alan enfeksiyonunda artış gösterilmedi ve diyabeti olan veya olmayan hastalarda kan şekeri artışı küçük bulundu.','Obstetri dışı verilerde deksametazon ile kronik cerrahi sonrası ağrı arasındaki ilişki hakkında çelişkili sonuçlar bildirildi.')}
${p(14,'Bir müdahalenin temel analjezi sayılması, sonraki güncellemelerde hangi kontrol grubunun uygun kabul edileceğini de etkiler.','Grup deksametazon ve yara infiltrasyonu için bu soruyu ayrı ayrı oyladı ve her ikisinin de etkin olduğunda oybirliği sağladı.','Deksametazonun parasetamol ve NSAİİ ile birlikte temel rejimde yer alması konusunda uzlaşı sağlanırken infiltrasyonun bu şekilde sınıflandırılması kabul edilmedi.')}
${p(15,'Önerilen dozun analjezik katkısına antiemetik etkisi eşlik eder.','Dozu 10 mg’ın üzerine çıkarmanın ya da uygulamayı ameliyat sonrası döneme uzatmanın analjezik etkisi belirsizdir.')}
<h3>İntravenöz ve perinöral uygulama</h3>
${p(11,'Bir çalışmada transversus abdominis plan bloğuna 8 mg deksametazon eklenince ilk analjezik isteği gecikti ve ilk 24 saate kadar ağrı puanları azaldı.','Bu protokolde temel analjezi ve uzun etkili nöroaksiyel opioid kullanılmadı.','Panel, intravenöz deksametazon için yaptığı öneriyi sinir bloğunun içine eklenen deksametazona genişletmek için kanıtı yetersiz buldu.')}
</section>
<section class="wrap blk ders-sec" id="lt10-noraksiyel"><h2>Nöroaksiyel opioid seçimi ve doz</h2>
${oneri(2,'Primer anestezi tekniğine göre seçim','Ameliyat öncesinde intratekal uzun etkili opioid olarak 50–100 µg morfin veya 300 µg diamorfin kullanın.','Primer anestezi tekniği epidural ise alternatif olarak epidural morfin 2–3 mg veya epidural diamorfin 2–3 mg kullanılabilir.')}
${sekil('yol','Anestezi yolunu seçin')}
${p(5,'Uygulama tablosu intratekal diamorfin için 300 µg’a kadar, primer teknikte epidural kateter kullanılıyorsa epidural diamorfin için 2–3 mg’a kadar doz bildirir.')}
${p(13,'İntratekal morfin dozunu belirlerken panel analjezik yararı advers etki riskine karşı tarttı.','Mevcut verilerde 100 µg’ın üstüne çıkmak ağrı puanında ek düzelme sağlamazken advers etkiler artar.','İntratekal diamorfinin yerleşik dozu, etkinliği veya güvenliğiyle çelişen yeni veri saptanmadığı için önceki öneri korundu.')}
${p(6,'Düzenli temel analjezi alan hastalarda 50, 150 ve 250 µg intratekal morfin karşılaştırıldığında ağrı puanları benzer bulunmuştu.','Daha yüksek dozlarla analjezi süresi uzarken kaşıntı daha sık ortaya çıktı.','Düzenli temel analjezinin verilmediği ayrı bir çalışmada 60 ve 100 µg ile ağrı puanı ve opioid tüketimi benzerdi, ancak yüksek doz grubunda kaşıntı arttı.')}
${p(6,'Başka bir karşılaştırmada her iki grup düzenli parasetamol ve diklofenak alırken bir gruba 150 µg intratekal morfin, diğerine belirli zamanlarda sistemik oksikodon ve tramadol verildi.','İlk 48 saatin toplam ağrı yükü benzerdi, ancak sistemik opioid grubunda sayısal ağrı puanının en az dört olduğu ataklar daha sıktı.','İntratekal morfin grubunda bulantı, kusma ve kaşıntı daha sık bildirildi.')}
<h3>Tek epidural doz ile ameliyat sonrası infüzyon</h3>
${p(7,'Primer anestezi epidural olduğunda önerilen morfin uygulaması tek dozdur.','Hasta kontrollü epidural analjezi ile intravenöz hasta kontrollü opioidi karşılaştıran meta-analizde epidural yolla ağrı daha az, bulantı, kusma ve sedasyon daha seyrek, kaşıntı ise daha sık bulundu.')}
${p(7,'Programlı aralıklı epidural bolusu sürekli epidural infüzyonla karşılaştıran üç çalışmanın protokolünde düzenli temel analjezi yoktu.','Yalnız birinde istirahat ağrısı azaldı ve diğer ikisinde yarar saptanmadı.','Panel ameliyat sonrası torasik epidural analjezi, hasta kontrollü epidural analjezi veya programlı aralıklı epidural bolusu rutin analjezi planına almadı.')}
<h3>Spinal karışıma başka ilaç eklemek</h3>
${p(7,'İntratekal fentanilin yüksek dozlarında ameliyat sırasında ek analjezik gereksinimi azalıp ilk analjezik isteği gecikirken kaşıntı arttı.','İntratekal naloksonun kaşıntıyı önlemek amacıyla incelendiği çalışmada kaşıntı daha azdı, ancak ağrı puanı, opioid gereksinimi ve ilk analjezik isteğine kadar sürede fark gösterilemedi.','İntratekal midazolamla ilk analjezik isteği gecikmiş olsa da sedasyon daha sık bildirildi.')}
${p(7,'Nöroaksiyel alfa-2 agonistleri için analjezik yarar çalışmalarda tutarlı değildi ve önceki değerlendirmede intratekal klonidinle hipotansiyon ve sedasyon daha sık görülmüştü.','Epidural morfine esketamin eklenmesini destekleyen bulgular tek bir karşılaştırmadan geldi.')}
${p(5,'Kanıt eksikliği nedeniyle intratekal nalokson ve epidural esketamin önerilen tedaviler arasında yer almaz.','İntratekal deksmedetomidin için panelin gerekçesi tutarsız etkinlik verileri ve advers etki kaygısıdır.')}
</section>
<section class="wrap blk ders-sec" id="lt10-bolgesel"><h2>Uzun etkili nöroaksiyel opioid verilmediyse</h2>
${oneri(3,'Yara analjezisi veya bölgesel blok','Uzun etkili nöroaksiyel opioid kullanılmadıysa tek doz lokal anestezik yara infiltrasyonunu veya sürekli yara infüzyonunu değerlendirin.','Alternatif olarak quadratus lumborum, transversus abdominis planı, erektör spina planı, ilioinguinal/iliohipogastrik sinirler veya transversalis fasya planı için tanımlanan bloklardan biri önerilir.')}
${sekil('alternatif','Yara analjezisinde tek doz ve sürekli uygulama')}
${p(7,'Bir ağ meta-analizi 114 randomize çalışmadaki yaklaşık dokuz bin hastayı bir araya getirerek lokal anestezi tekniklerini karşılaştırdı.','En üst sıradaki teknik, değerlendirilen sonuç istirahatte ağrı yerine opioid tüketimi olduğunda veya hastalar uzun etkili intratekal opioid aldığında değişiyordu.')}
${p(8,'Bu sıralamalara ilişkin kanıt kesinliği düşük ya da çok düşüktü.','İntratekal morfinin kullanılmadığı çalışmaları birleştiren başka bir analizde TAP bloğu birden fazla sonuçta yararlı görünüyordu, ancak araştırmaların büyük bölümünde değerlendirilen teknik de bu bloktu.','Dolayısıyla çalışma sayısındaki ağırlığı herhangi bir tekniğin diğerlerine klinik üstünlüğü olarak yorumlamak mümkün değildi.')}
<h3>Yeni seçenekler hangi veriye dayanıyor?</h3>
${p(8,'İlioinguinal/iliohipogastrik blok ve transversus abdominis plan (TAP) bloğu internal oblik ile transversus abdominis arasındaki planı paylaşır.','İlkinde amaç, spina iliaka anterior superiorun hemen üst ve iç yanında ilioinguinal ve iliohipogastrik sinirleri hedeflemektir.','Yedi randomize çalışmada kullanılan anatomik işaret veya ultrason rehberliği, lokal anesteziğin türü, hacmi ve konsantrasyonu ile eşlik eden intratekal morfin uygulaması değişiyordu.')}
${p(8,'Blok yapılmayan, işlem taklidi yapılan veya plasebo enjeksiyonu uygulanan kontrol gruplarına karşı altı çalışmanın üçünde ağrı ve opioid gereksinimi azaldı, ilk analjezik isteği gecikti.','Diğer üçünde gruplar arasında fark yoktu.','Bir çalışmada erken ağrı farkı 24 saatte kaybolduğu halde üç ve altı ayda devam eden ağrı blok yapılan grupta daha az bildirildi.')}
${p(14,'Ultrason eşliğinde uygulanabilen ilioinguinal/iliohipogastrik bloğun güvenlik profili elverişlidir.','Seyrek görülen istenmeyen femoral sinir bloğu, annenin erken dönemde ayağa kalkabilmesini etkileyebilir.')}
${p(8,'Transversalis fasya plan bloğunda aynı sinirleri hedefleyen lokal anestezik transversus abdominis kası ile altındaki transversalis fasya arasına bırakılır.','Bu tekniği değerlendiren üç çalışmadan yalnız biri intratekal morfin içeren kapsamlı analjezi altında plasebo blokla karşılaştırma yaptı.')}
${p(9,'Transversalis fasya bloğu yapılmayan ya da plasebo verilen hastalara göre ilk 24 saatte ağrıda azalma ve ilk analjezik isteğinde gecikme görüldü.','Bir çalışmada TAP ile karşılaştırıldığında bazı saatlerde istirahat ağrısı daha yüksekti ve blok yapılmamasına göre bile hareket ağrısında fark saptanmadı.','Diğer çalışmada istirahat ve hareket ağrısı benzerdi, ancak transversalis fasya grubunda 24 saatlik opioid gereksinimi daha az ve obstetrik derlenme kalitesi daha iyiydi.')}
<h3>TAP, quadratus lumborum ve erektör spina</h3>
${p(9,'TAP bloğu ile intratekal morfini doğrudan karşılaştıran iki çalışmada blok grubunun ağrı puanları benzer veya daha yüksek, opioid gereksinimi daha fazlaydı.','Bununla birlikte meta-analizlerde intratekal morfin alanlarda bulantı ve kusma, bazılarında ise kaşıntı daha sık bildirildi.','TAP ile anterior quadratus lumborum bloğunu karşılaştıran iki çalışma ikincisiyle daha iyi ağrı puanları bildirdi, ancak protokoller düzenli temel analjezi içermiyordu.')}
${p(9,'Quadratus lumborum bloğu kasın önünde, arkasında veya yanında farklı fasya planlarına uygulanabilir.','Anterior yaklaşım posterior yaklaşımla karşılaştırıldığında bir çalışmada ilk 24 saat içindeki çeşitli ölçümlerde istirahat ve hareket ağrısı azaldı, diğerinde fark ilk 12 saatin ötesine uzanmadı.','Anterior bloğun dokuzuncu torakal transvers çıkıntı düzeyindeki erektör spina bloğuyla karşılaştırılmasında ağrı puanı, ilk analjezik isteği ve toplam opioid tüketimi açısından fark saptanmadı.')}
${p(9,'TAP bloğu ile yara infiltrasyonunu karşılaştıran üç meta-analizde ağrı puanları, opioid tüketimi ve opioide bağlı bulantı ya da kusma açısından tutarlı fark bulunmadı.','Bu meta-analizlere giren çalışmaların hiçbirinde intratekal morfin kullanılmamış olması, sonuçların hangi hastaya uygulanabileceğini belirler.')}
${p(10,'Quadratus lumborum bloğu taklit blokla karşılaştırıldığında görülen ağrı ve morfin tüketimi azalması, intratekal morfinin de kullanıldığı çalışmalarda tekrarlanmadı.','Anterior quadratus lumborum kateterinden lokal anestezik bolusunu izleyen sürekli infüzyon, aynı yolla salin verilen kontrol grubuna göre analjezik yarar sağlamadı.','Lateral blokla yara infiltrasyonu karşılaştırıldığında ilk analjezik isteği gecikse de istirahatte ve hareketle ağrı puanları benzerdi.')}
${p(10,'Erektör spina plan bloğunu araştıran sekiz çalışmada hastalara intratekal morfin uygulanmamıştı.','Blok yapılmayan hastalarla karşılaştırmalarda üç çalışma ağrı puanlarında altıncı ile on ikinci saat arasında düzelme bildirirken bir çalışma yararı 24 saate kadar gösterdi.','İlk analjezik isteği bir miktar gecikti ve toplam opioid gereksinimi azaldı, ancak diğer plan bloklarıyla doğrudan karşılaştırmalarda analjezik sonuçlar birbirine yakındı.')}
${p(14,'Erektör spina ile anterior ve posterior quadratus lumborum blokları hastanın sırtına erişmek için pozisyon vermeyi gerektirir.','Pozisyon değişikliği hasta güvenliğini, personel gereksinimini ve ameliyathane kullanım süresini etkileyebilir.','TAP, lateral quadratus lumborum ve ilioinguinal/iliohipogastrik bloklar ile yara infiltrasyonu pozisyon açısından daha kolay olabilir, sonuçta blok seçimi uygulayan anestezistin becerisine ve tercihine bırakılır.')}
<h3>Yara infiltrasyonu ve blok adjuvanları</h3>
${p(10,'Yara infiltrasyonunun değerlendirildiği dört çalışmada hiçbir hasta intratekal morfin almamıştı, ancak parasetamol ve NSAİİ düzenli veya gerektikçe kullanılmıştı.','Tek enjeksiyonla infiltrasyon ve plan blokları arasında istirahat ya da hareket ağrısında belirgin fark görülmedi, infiltrasyonla opioid gereksiniminde küçük artış bildirildi.','Kateterden sürekli lokal anestezik uygulanan hastalar 24 saatte morfin pompasına daha az bastı, ancak 48 saatte bu fark görülmedi.')}
${p(13,'Cerrahi ekibin gerçekleştirebilmesi ve işlem riskinin düşük olması yara infiltrasyonunun pratik avantajlarıdır.','Özellikle diğer önerilen bölgesel teknikleri uygulayabilecek deneyimde bir anestezist bulunmadığında seçenek oluşturur.')}
${p(14,'Çalışma grubu yara infiltrasyonunun etkili olduğunu kabul etti, ancak her hastaya verilecek temel analjezinin parçası sayılmasını uygun bulmadı.','Teknik ve yöntem farklılıkları yanında, infiltrasyonun bir plan bloğuyla birlikte uygulanması halinde lokal anestezik sistemik toksisitesi riski bu kararda etkili oldu.')}
${p(11,'TAP bloğunda lipozomal bupivakainin standart salımlı bupivakaine eklenmesiyle bir çalışmada 72 saatte opioid gereksinimi azalırken başka bir çalışmada plasebo dahil gruplar arasında fark görülmedi.','Panel özellikle düzenli multimodal analjezi uygulanırken lipozomal formülün kullanımını önermek için kanıtı yeterli bulmadı.','Blok adjuvanı olarak deksmedetomidin ilk analjezik isteğini geciktirebilse de kanıt sınırlıdır, sedasyon kaygısı vardır ve perinöral kullanım ruhsatlı değildir.')}
${p(5,'İntraperitoneal lokal anestezik uygulaması için yeterli kanıt yoktur.','Bu uygulama, cerrahi yaraya tek doz infiltrasyon veya sürekli yara infüzyonu önerisinden ayrı değerlendirilir.')}
</section>
<section class="wrap blk ders-sec" id="lt10-derlenme"><h2>Derlenmede düzenli analjezi ve kurtarma</h2>
${oneri(4,'Düzenli ilaçlar ve kurtarma yolu','Kontrendikasyon yoksa ameliyat sonrası analjezide parasetamol ve bir NSAİİ’yi düzenli verin, gerektiğinde kurtarma için oral opioid kullanın.')}
${sekil('derlenme','Serviste hangi tedavi sürer?')}
${p(5,'Parasetamol ve NSAİİ için hem oral hem intravenöz yol seçeneği vardır.','Kılavuz oral opioidi kurtarma tedavisi olarak veya önerilen diğer stratejiler uygulanamadığında kullanılmak üzere ayırır.','Örneğin bölgesel anestezi kontrendike olduğunda oral opioid seçeneği klinik planın parçası olabilir.')}
<h3>Emzirmeyi planlayan anne</h3>
${p(14,'Hastayla analjezik seçimini konuşurken ilaçların anne sütüne geçişi ve annenin emzirme isteği dikkate alınır.','Lokal anestezikler, parasetamol, NSAİİ’ler ve nöroaksiyel opioidler süte çok az geçer ve emzirmeyi planlayan annelerde güvenle kullanılabilen seçenekler arasındadır.','Deksametazonun anne sütüne geçişi hakkında yayımlanmış veri sınırlıdır.')}
${p(14,'Kısa süreli yüksek doz steroid kullanımında yenidoğanın toplam maruziyetinin düşük olması beklenir ve bu kullanım emzirme sırasında güvenli kabul edilir.','Öte yandan yüksek doz deksametazon sonrasında süt üretiminin geçici olarak durduğu olgu bildirimleri vardır.')}
<h3>Sistemik ek ilaçlardan hangileri plana girmez?</h3>
${p(4,'Şiddetli erken postoperatif ağrısı olan hastalarda gabapentin plaseboyla karşılaştırılırken her iki gruba da düzenli temel analjezi ve nöroaksiyel morfin verildi.','On iki haftalık izlemde ağrı puanı, opioid tüketimi ve opioidi bırakmaya kadar geçen süre açısından fark görülmedi.','Önceki verilerdeki advers etki kaygılarıyla birlikte değerlendirildiğinde bu sonuç gabapentinoidlerin kullanımını desteklemiyordu.')}
${p(6,'İntravenöz magnezyum içeren bir rejimle düzenli pentazosin içeren rejim karşılaştırıldığında ağrı puanları benzer, opioidsiz grupta hipotansiyon daha sıktı.','Magnezyum meta-analizinde daha düşük ağrı puanları ve opioid tüketiminde küçük azalma bulunması, panelin kullanım önerisi vermesi için yeterli değildi.','Temel analjezi veya intratekal opioid kullanılmadan intravenöz deksmedetomidin ile midazolamı karşılaştıran çalışmada ağrı ve sedasyon puanları benzerdi.')}
${p(6,'Melatonin meta-analizinde erken ağrı puanı daha düşük ve ilk analjezik isteğine kadar süre daha uzun olmakla birlikte kanıt kesinliği düşüktü.','Panel bu verilerle intravenöz magnezyum, deksmedetomidin, midazolam veya melatonini sezaryen sonrası analjezi amacıyla önermedi.')}
${p(6,'İntravenöz esketamini değerlendiren altı çalışmanın dördünde asıl soru doğum sonrası depresyondu ve hiçbir protokol temel analjezi içermiyordu.','Beş çalışmada herhangi bir ölçüm zamanında ağrı puanında fark bulunmadı, birinde ise küçük bir azalma bildirildi.','Dört çalışmada esketamin alanlarda nöropsikiyatrik belirtiler daha sıktı ve iki meta-analiz de sınırlı analjezik yararla birlikte benzer advers etki kaygısını destekledi.','Panel bu nedenle intravenöz esketamini önermedi.')}
</section>
<section class="wrap blk ders-sec" id="lt10-cerrahi"><h2>Cerrahi yaklaşım ve ilaç dışı destek</h2>
${oneri(5,'İnsizyon, periton ve abdominal korse','Cerrahi yaklaşımda Joel-Cohen insizyonunu kullanın, peritonu kapatmayın ve abdominal korse uygulayın.')}
${oneri(6,'Tamamlayıcı analjezi','Sezaryen sonrası analjeziye ek olarak transkütan elektriksel sinir stimülasyonu (TENS) kullanmayı değerlendirin.')}
<ul>
<li>Cerrahi yaklaşım: Joel-Cohen insizyonu ve peritonun kapatılmaması. [[L12 s. 2]]</li>
<li>Abdominal korse: 24 ve 48 saatte sıkıntıda azalma. [[L12 s. 12]]</li>
<li>TENS: 24 saatte daha düşük ağrı puanı için orta kesinlikli kanıt. [[L12 s. 12]]</li>
</ul>
${sekil('destek','Abdominal korse ve TENS')}
${p(12,'Güncellemede insizyon seçimiyle ilgili yeni bir randomize çalışma veya sistematik derleme saptanmadı ve önceki Joel-Cohen insizyonu önerisi korundu.','Abdominal korse için iki meta-analizde de 24 ve 48 saatte hastaların hissettiği sıkıntı azaldı.','Bunlardan yalnız biri her iki ölçüm zamanında ağrı puanlarının da azaldığını gösterdi.')}
${p(12,'Rektus kaslarının yeniden yaklaştırılmasını inceleyen çalışmada ağrı puanı, ilk analjezik isteğine kadar süre ve toplam opioid gereksinimi değişmedi.','Uterusun dışarı alınarak onarılmasını yerinde onarımla karşılaştıran iki meta-analizden biri analjezik gereksiniminde azalma, diğeri ise gereksinim değişmeden ağrı puanında azalma bildirdi.')}
${p(5,'Panel analjezi amacıyla rektus kılıfının yeniden yaklaştırılmasını destekleyecek kanıt bulunmadığını belirtir.')}
${p(12,'TENS için yeni randomize çalışma bulunmamakla birlikte meta-analiz, 24 saatte ağrı puanının ve toplam analjezik gereksiniminin azalması yönünde orta kesinlikte kanıt sağladı.','Akupunktur noktalarının transkütan elektriksel uyarımı ise ayrı bir girişim olarak iki çalışmada değerlendirildi.','Bunlardan birinde lateral quadratus lumborum bloğuyla ağrı puanları ve opioid gereksinimi benzerdi, ancak uyarım grubunda derlenme kalitesi daha iyi ve ilk mobilizasyon daha erkendi.')}
${p(12,'Kulak akupresürü bir çalışmada 12 ve 24 saatteki ağrı puanlarını ve analjezik gereksinimini azalttı, ancak hastalar temel analjezi veya uzun etkili nöroaksiyel opioid almamıştı.','Perkütan auriküler sinir uyarımı yapan NSS-2 BRIDGE cihazının pilot çalışmasında gerçek cihaz, taklit cihaz ve cihaz uygulanmayan grupların ağrı puanları benzerdi.','Müzik dinlemeyi araştıran bir meta-analizde postoperatif opioid gereksinimi daha düşük bulundu.')}
${p(5,'Akupunktur noktalarının elektriksel uyarımı ve NSS-2 BRIDGE için yeterli kanıt yoktur, kulak akupresürü için kanıt sınırlıdır.')}
<div class="note"><b>Atlas notu.</b> Kılavuzun alternatif yöntemler paragrafının son cümlesi TENS’i önerilmeyenler arasında sayar; öneri 6, Kutu 2 ve aynı paragraftaki TENS’i önermeyi sürdürme ifadesi, burada akupunktur noktalarının elektriksel uyarımının kastedildiğini düşündürür. [[L12 s. 12]]</div>
${p(12,'Yara çevresine yerleştirilen yüzde beşlik lidokain bandı, uzun etkili nöroaksiyel opioid içermeyen iki protokolde aynı görünümlü plasebo bantla karşılaştırıldı.','Bir çalışma klinik açıdan anlamlı fark bulmadı, diğerinde ise başlangıçta çok düşük olan ağrı puanlarında 24 ve 48 saatte azalma görüldü.','Toplam opioid tüketiminde anlamlı fark gösterilemedi ve panel lidokain bandını önermek için kanıtı yetersiz buldu.')}
<aside class="note lt10-fark"><h3>Kitaptan farkı</h3><ul>
<li><a href="#/dersler/klinik/18c">Sezaryen anestezisindeki 0,1–0,3 mg intratekal ve 5 mg epidural morfin örnekleri</a> yerine PROSPECT intratekal 50–100 µg, primer teknik epiduralse 2–3 mg tek doz epidural morfin önerir. [[L12 s. 2]] [[L12 s. 7]]</li>
<li><a href="#/dersler/klinik/24c">Genel multimodal analjezideki gabapentinoid seçeneği</a> elektif sezaryen planına girmez, çünkü tutarsız analjezik yarara advers etki kaygısı eşlik eder. [[L12 s. 5]]</li>
<li><a href="#/dersler/klinik/28b">Derlenme ünitesindeki intravenöz opioid titrasyonundan</a> farklı olarak bu işleme özgü planda düzenli parasetamol ve NSAİİ üzerine kurtarma için oral opioid seçilir. [[L12 s. 2]]</li>
</ul></aside></section>
<section class="wrap blk ders-sec" id="lt10-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi elektif, nöroaksiyel anestezi altında sezaryen için değerlendirin.</p>
<div data-viz="mtf" data-q="lt10-1"></div><div data-viz="mtf" data-q="lt10-2"></div><div data-viz="mtf" data-q="lt10-3"></div></section>
<section class="wrap blk ders-sec" id="lt10-p2"><h2>Part II · SOE 3</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Spinal anestezi altında elektif sezaryen planladığınız hasta ameliyattan önce oral parasetamol almış. Doğumdan sonra bebeğini emzirmek istiyor. Analjezi planınızı kurun. Uzun etkili intratekal opioid kullanamazsanız hangi kararınız değişir?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Spinal anestezide uzun etkili opioid için 50–100 µg morfin veya 300 µg diamorfin seçerim. [[L12 s. 2]]</li>
<li>Parasetamol ameliyat öncesinde alınmış olduğundan, doğum sonrası intravenöz parasetamolü yalnız önceden almamış hasta için ayırırım. [[L12 s. 5]]</li>
<li>Doğumdan sonra kontrendikasyon yoksa NSAİİ ve intravenöz 8–10 mg deksametazon veririm. [[L12 s. 5]]</li>
<li>Uzun etkili nöroaksiyel opioid kullanmadıysam yara infiltrasyonu, sürekli yara infüzyonu veya önerilen beş bloktan birini planlarım. [[L12 s. 2]]</li>
<li>Serviste düzenli parasetamol ve NSAİİ sürer, ağrı için ek tedavi gerekirse oral opioid kullanırım. [[L12 s. 2]]</li>
<li>Emzirme görüşmesinde lokal anesteziklerin, parasetamolün, NSAİİ’lerin ve nöroaksiyel opioidlerin süte geçişinin düşük olduğunu açıklarım. [[L12 s. 14]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Doğum öncesi, doğum sonrası ve servisi bir zaman çizgisine yerleştirin. Nöroaksiyel opioid kullanılmayan dala yara analjezisi veya plan bloğunu ekleyin. [[L12 s. 5]]</div>
<h3>Olası ek sorular</h3><ul><li>Primer teknik epidural olsaydı hangi opioidleri hangi dozlarda kullanabilirdiniz? [[L12 s. 2]]</li><li>Bir blok seçerken pozisyon gereksinimi kararı nasıl etkiler? [[L12 s. 14]]</li><li>TENS ile akupunktur noktalarının elektriksel uyarımına ilişkin kanıt nasıl ayrılır? [[L12 s. 12]]</li></ul></section>
<section class="wrap blk ders-sec" id="lt10-ozet"><h2>Aklında kalacak öneriler</h2><ul class="ozet">
<li>Doğum sonrası temel rejimi parasetamol, NSAİİ ve 8–10 mg intravenöz deksametazonla kurun. [[L12 s. 5]]</li>
<li>İntratekal morfin 50–100 µg veya diamorfin 300 µg kullanın, primer epidural anestezide epidural morfin ya da diamorfin 2–3 mg alternatiftir. [[L12 s. 2]]</li>
<li>Uzun etkili nöroaksiyel opioid verilmediyse yara infiltrasyonu, sürekli yara infüzyonu veya önerilen bir bölgesel bloğu değerlendirin. [[L12 s. 2]]</li>
<li>Ameliyat sonrasında kontrendikasyon yoksa parasetamol ve NSAİİ düzenli verilir, oral opioid kurtarma içindir. [[L12 s. 2]]</li>
<li>Cerrahi planda Joel-Cohen insizyonu, peritonun açık bırakılması ve abdominal korse bulunur. [[L12 s. 2]]</li>
<li>TENS’i analjeziye ek olarak değerlendirin. [[L12 s. 2]]</li></ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="10"></div><nav class="ders-gec"><a href="#/dersler/literatur/09">← Beşinci PONV uzlaşı kılavuzu</a><a href="#/dersler/literatur">İçindekiler →</a></nav></section>`
  };

  function soru(no, kok, s, onermeler) {
    return { no, kok, kagit: 'Paper B · Güncel literatür', kaynak: kaynak(s), onermeler };
  }
  function sec(t,d,n,s) { return { t,d,n: metin(s,n) }; }
  VERI.sorular['lt10-1'] = soru(1,'Temel rejim ve uygulama zamanı',5,[
    sec('İntravenöz deksametazon için önerilen zaman doğum öncesidir.',false,'Önerilen zaman doğumdan sonra, doz 8–10 mg’dır.',5),
    sec('Parasetamol ameliyat öncesinde oral yoldan verilebilir.',true,'Önceden oral verilmemişse doğumdan sonra intravenöz uygulanır.',5),
    sec('NSAİİ ameliyat sonrasında yalnız kurtarma amacıyla kullanılır.',false,'Kontrendikasyon yoksa NSAİİ ve parasetamol düzenli kullanılır.',2),
    sec('Postoperatif oral opioid kurtarma analjeziği olarak kullanılabilir.',true,'Dördüncü öneride oral opioid gerektiğinde kurtarma amacıyla kullanılır.',2),
    sec('TENS tamamlayıcı analjezi için değerlendirilebilir.',true,'Altıncı öneri TENS’i analjezik adjuvan olarak tanımlar.',2)
  ]);
  VERI.sorular['lt10-2'] = soru(2,'Nöroaksiyel opioid ve bölgesel alternatifler',2,[
    sec('İntratekal morfin için önerilen doz 50–100 µg’dır.',true,'Bu aralık analjezik yarar ile advers etkiler birlikte değerlendirilerek korunmuştur.',13),
    sec('Primer anestezi epidural ise önerilen epidural morfin dozu 5 mg’dır.',false,'Kılavuz bu durumda epidural morfin için 2–3 mg verir.',2),
    sec('İntratekal diamorfin için önerilen doz 3 mg’dır.',false,'Numaralı öneride intratekal diamorfin 300 µg olarak belirtilir.',2),
    sec('Uzun etkili nöroaksiyel opioid verilmediyse sürekli yara infüzyonu düşünülebilir.',true,'Sürekli yara infüzyonu ve tek enjeksiyonla infiltrasyon bu durumda seçeneklerdir.',2),
    sec('Panel quadratus lumborum bloğunu diğer önerilen bloklardan üstün tutar.',false,'Tek bir bloğa üstünlük tanıyacak yeterli kanıt yoktur.',8)
  ]);
  VERI.sorular['lt10-3'] = soru(3,'Cerrahi teknik ve tamamlayıcı yöntemler',5,[
    sec('Analjezi için sezaryen sonunda periton kapatılmalıdır.',false,'Kılavuz peritonun kapatılmamasını önerir.',2),
    sec('Joel-Cohen insizyonu önerilen cerrahi yaklaşımdır.',true,'Panel önceki insizyon önerisini korumuştur.',12),
    sec('Abdominal korse cerrahi yaklaşıma ilişkin öneride yer alır.',true,'Korse beşinci önerinin üç bileşeninden biridir.',2),
    sec('Lidokain bandını rutin kullanmak için kanıt sınırlıdır.',true,'Bant çalışmalarında tutarlı ve klinik açıdan anlamlı yarar gösterilememiştir.',12),
    sec('İlioinguinal/iliohipogastrik blok uzun etkili nöroaksiyel opioid verilmediğinde seçenekler arasındadır.',true,'Bu sinir bloğu güncellenen bölgesel teknikler arasında önerilir.',8)
  ]);
})();
