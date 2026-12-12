VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl33a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['kf', 'Kistik fibrozis'],
    ['porfiri', 'Porfiriler'],
    ['hao', 'Herediter anjiyoödem'],
    ['iga', 'IgA ve mastositoz'],
    ['omurga', 'RA ve ankilozan spondilit'],
    ['sle', 'Lupus'],
    ['ssk', 'Skleroz ve Raynaud'],
    ['kalitsal', 'Ehlers–Danlos ve Marfan'],
    ['komsu', 'Yoksunluk ve nöromüsküler'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/33a'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 33 · Ders 33a · Miller ek',
    baslik: 'Porfiriler, primer immün yetmezlikler (Herediter anjiyoödem, IgA eksikliği), mastositoz, kistik fibroz ve bağ dokusu hastalıkları',
    lede: `Anestezi planını değiştiren bulgular arasında mukusla tıkanan hava yolları, bradikinin aracılı ödem, ilaç duyarlılığı ve boyun hareketlerinde kısıtlılık bulunur. ${K8(996)} ${K8('1016–1018')} ${K8(1079)} ${K8('1083–1084')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl33a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl33a-kf">
  <h2>Kistik fibrozis</h2>
  <p class="intro">Kistik fibroz, epitel hücrelerinde klorür ve su taşınmasının değişmesinden doğan otozomal resesif bir hastalıktır. ${K8(996)}</p>
  ${sekil('kf', 'Epitelde klorür ve su: sağlıklı ve kistik fibroz', `Katman kalınlıkları şematiktir. ${K8(996)}`)}
  <p>Bronş bezleri genişler ve hipertrofiye uğrar, periferik hava yolları mukusla tıkanır. Bronşit, bronşektazi ve bronşiyolektazi sık eşlik eder. ${K8(1078)} Sonuç, sık enfeksiyon ve yıkımla ilerleyen kronik hava yolu hastalığıdır. ${K8(996)}</p>
  <div class="cols">
    <div class="card">
      <h3>Akciğer dışında ne aranır?</h3>
      <ul>
        <li><b>Ekzokrin pankreas yetmezliği:</b> yetersiz beslenme, diabetes mellitus, pankreatit. ${K8(996)}</li>
        <li><b>Karaciğer:</b> biliyer siroz, portal hipertansiyon. ${K8(996)}</li>
        <li><b>Diğer:</b> bağırsak tıkanıklığı, sinüzit. ${K8(996)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Tanı</h3>
      <ul>
        <li>En az bir organ sisteminde uyumlu bulgu: kronik hava yolu hastalığı, ekzokrin pankreas yetmezliği, kronik pansinüzit gibi. ${K8(996)}</li>
        <li><b>Ve</b> doğrulama: ter klorürü ≥ 60 mmol/L ya da hastalığa yol açtığı bilinen mutasyonların gösterilmesi. ${K8(996)}</li>
      </ul>
    </div>
  </div>
  <h3>Ameliyat öncesi hazırlık</h3>
  <ol>
    <li>Solunum, karaciğer ve beslenme durumunu değerlendirin. ${K8(996)}</li>
    <li>Elektrolitler, karaciğer testleri, akciğer grafisi ve solunum fonksiyon testi (SFT) yararlıdır. ${K8(996)}</li>
    <li>Göğüs hastalıkları ya da kistik fibroz uzmanıyla birlikte sekresyonların temizlenmesini sağlayın, enfeksiyonu ve bronkospazmı tedavi edin. ${K8(996)}</li>
    <li>Sekresyonların temizlenmesi için yeterli hidrasyon sağlayın. ${K8(1078)}</li>
    <li>Kistik fibroz ilaçlarının çoğunu perioperatif dönemde sürdürün. ${K8(996)}</li>
  </ol>
  <p>İndüksiyon, entübasyon derinliği ve aspirasyon için <a href="#/dersler/klinik/19d">özel pediatrik durumlar dersine</a> bakın.</p>
</section>

<section class="wrap blk ders-sec" id="kl33a-porfiri">
  <h2>Porfiriler: hem yolunda tıkanıklık, yanlış ilaçla atak</h2>
  <p class="intro">Porfirilerde hem sentezinde görev alan enzimlerin işlevi bozulur. Miller otozomal kalıtılan enzim eksikliklerini ele alır. Blokajın yeri idrarda biriken maddeyi, nörolojik sekel olasılığını ve ilaç duyarlılığını belirler. ${K8(1083)}</p>
  ${sekil('hem', 'Hem yolunda blokaj nerede?', `Şema Miller’daki basamakları izler. Moleküller simgeseldir, bütün enzimler gösterilmez. ${K8(1083)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Porfiri</th><th>İdrarda</th><th>Nörolojik sekel</th><th>İlaç duyarlılığı</th></tr></thead>
    <tbody>
      <tr><td><b>Akut intermitan porfiri</b></td><td>ALA, PBG</td><td>Evet</td><td>Evet ${K8(1083)}</td></tr>
      <tr><td><b>Porfiria kutanea tarda</b></td><td>Üroporfirin</td><td>Hayır</td><td>Hayır ${K8(1083)}</td></tr>
      <tr><td><b>Kalıtsal koproporfiri</b></td><td>ALA, PBG</td><td>Evet</td><td>Evet ${K8(1083)}</td></tr>
      <tr><td><b>Variegat porfiri</b></td><td>ALA, PBG</td><td>Evet</td><td>Evet ${K8(1083)}</td></tr>
    </tbody>
  </table></div>
  <p>Akut porfirilerde idrarda aminolevulinik asit (ALA), porfobilinojen (PBG) ya da her ikisi artmışsa yaşamı tehdit eden nörolojik tablo beklenebilir. Porfiria kutanea tardada bu maddeler görülmez ve nörolojik sekel oluşmaz. ${K8('1083–1084')}</p>

  <h3>Akut intermitan porfiri atağı nasıl görünür?</h3>
  <ul>
    <li><b>Karın:</b> kolik ağrı, bulantı, kusma ve şiddetli kabızlık. Bu hastalar çoğu zaman daha önce birden fazla ameliyat geçirmiştir. ${K8(1084)}</li>
    <li><b>Sinir sistemi:</b> psikiyatrik bozukluklar ve bulber paraliziye ilerleyebilen alt motor nöron lezyonları. ${K8(1084)}</li>
  </ul>
  ${sekil('alas', 'ALA sentetaz: yolu açan ve kapatan etkenler', `Akış miktarları şematiktir. ${K8(1084)}`)}
  <p>Bazı ilaçlar ALA sentetazı indükleyerek hastalığı alevlendirir. Enfeksiyon, açlık ve menstrüasyon sırasında da atak gelişebilir. ${K8(1084)} Glikoz ALA sentetaz aktivitesini baskılayarak atağın önlenmesine veya sonlanmasına yardımcı olabilir. ${K8(1084)} Hastayı gereksiz yere aç bırakmamak bu nedenle anestezi planının parçasıdır. ${K8(1084)}</p>

  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Miller’ın sınıflaması</th><th>Akut porfiride ilaçlar</th></tr></thead>
    <tbody>
      <tr><td><b>Güvenli değil</b></td><td>Bütün barbitüratlar, fenitoin, valproik asit, karbamazepin, primidon, oral kontraseptifler, progestinler, karisoprodol, spironolakton ${K8(1084)}</td></tr>
      <tr><td><b>Muhtemelen güvensiz, dikkatle</b></td><td>Klonazepam, <b>ketamin</b>, imipramin, sülfa antibiyotikler, eritromisin, flukonazol, nitrofurantoin, rifampisin ${K8(1084)}</td></tr>
      <tr><td><b>Güvenli olduğu bildirilen</b></td><td><b>Hipnotik ve gaz:</b> propofol, nitröz oksit (etomidat için aşağıdaki nota bakın). <b>Opioid:</b> fentanil, morfin, meperidin. <b>Kas gevşetici ve geri döndürme:</b> süksinilkolin, neostigmin, atropin. <b>Lokal anestezik:</b> prokain. <b>Diğer:</b> droperidol, promazin, prometazin, klorpromazin ${K8(1084)}</td></tr>
    </tbody>
  </table></div>
  <p>Ketaminin ikinci bir sakıncası daha vardır: ameliyat sonrası psikoz gelişirse nedenin hastalık mı ilaç mı olduğu ayırt edilemeyebilir. Propofol duyarlı en az iki hastada porfiriyi tetiklemeden kullanılmıştır. ${K8(1084)}</p>
  <div class="note plain"><b>Atlas notu.</b> Miller etomidatı güvenli bildirilen ilaçlar arasında sayar ${K8(1084)}, <a href="#/dersler/farmakoloji/09c">ketamin ve etomidat dersinde</a> ise porfirik krizi tetikleyebileceği yazılıdır. Kaynaklar çeliştiğinden akut porfiride etomidattan kaçınmak ve propofol seçmek daha güvenlidir.</div>
</section>

<section class="wrap blk ders-sec" id="kl33a-hao">
  <h2>Herediter anjiyoödem: bradikinin aracılı ödem</h2>
  <p class="intro">Miller’ın anlattığı, C1 inhibitörü yetersizliğiyle ilişkili herediter anjiyoödem (HAÖ) otozomal dominant geçer. C1 inhibitörü (C1-INH) azdır ya da işlevi bozuktur; aşırı bradikinin damar geçirgenliğini artırır. ${K8(1079)}</p>
  ${sekil('hao', 'C1-INH yetersizliğinden hava yolu ödemine', `Ödem ve tedaviye olası yanıt şematiktir. Süre ve etki büyüklüğü karşılaştırılamaz. ${K8(1079)}`)}
  <p>Ödem deri altı dokusunu, sindirim kanalı ve hava yolu submukozasını tutar, sıklıkla karın ağrısıyla ortaya çıkar. Anestezist için en korkulan sonuç, beklenmedik zor hava yoluna yol açabilen hava yolu ödemidir. ${K8(1079)}</p>
  <div class="cols">
    <div class="card">
      <h3>Akut atak</h3>
      <ul>
        <li>Miller destek tedavisini vurgular. ${K8(1079)} Epinefrin, antihistaminikler ve kortikosteroidler çoğu zaman işe yaramaz. ${K8(1079)}</li>
        <li>Profilaksiye rağmen ödem gelişirse C1-INH dozu yinelenebilir. ${K8(1079)}</li>
        <li>Taze donmuş plazma (TDP) C1-INH içerir ve ataklarda başarıyla kullanılmıştır. Öteki kompleman bileşenlerini de taşıdığı için atağı kuramsal olarak ağırlaştırabilir; yalnız başka tedavi yoksa verilir. ${K8(1079)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Elektif cerrahi öncesi</h3>
      <ul>
        <li>Travma atağı hızlandırabilir, bu nedenle profilaksi önerilir. ${K8(1079)}</li>
        <li>Miller’ın sıraladığı seçenekler plazma kaynaklı C1-INH, zayıflatılmış androjenler (danazol, stanozolol) ve antifibrinolitiklerdir (ε-aminokaproik asit, traneksamik asit); üçü birlikte de verilebilir. ${K8(1079)}</li>
        <li>Androjenler ve antifibrinolitikler atakları önleyebilir veya şiddetini azaltabilir. ${K8(1079)}</li>
      </ul>
    </div>
  </div>
  <p>Bradikinin reseptör antagonisti ve kallikrein inhibitörüyle hedefe yönelik atak tedavisi, ACE inhibitörüne bağlı anjiyoödem ve hava yolu kararı için <a href="#/dersler/klinik/27c">anafilaksi ve anjiyoödem dersine</a> bakın.</p>
</section>

<section class="wrap blk ders-sec" id="kl33a-iga">
  <h2>IgA eksikliği, mastositoz ve anafilaksiye yatkın hasta</h2>
  <p class="intro">Primer immün yetmezlikler genellikle erken yaşta yineleyen enfeksiyonlarla başlar. Antibiyotik ve antikor tedavisi sağkalımı uzattıkça kanser, alerjik ve otoimmün bozukluklar öne çıkmıştır. ${K8(1079)}</p>
  ${sekil('iga', 'Selektif IgA eksikliği ne sıklıkta görülür?', `Her nokta bir kişiyi temsil eder. ${K8(1079)}`)}
  <h3>Selektif IgA eksikliği</h3>
  <ul>
    <li><b>Tanım ve sıklık:</b> Miller’ın kullandığı eşik 5 mg/dL’nin altıdır; yaklaşık 700 kişiden 1’inde görülür. ${K8(1079)}</li>
    <li><b>Klinik:</b> yineleyen ciddi enfeksiyonlar ya da bağ dokusu bozuklukları görülebilir. Enfeksiyon genellikle solunum yollarını (sinüzit, otit) ya da sindirim kanalını (ishal, emilim bozukluğu) tutar. ${K8(1079)}</li>
    <li><b>Ne zaman düşünülür?</b> Romatoid artrit, Sjögren sendromu ya da lupus varsa izole IgA eksikliği akla gelmelidir. ${K8(1079)}</li>
  </ul>
  <p>Anti-IgA ile ilişkili anafilaksi ve kan ürünü seçimi için <a href="#/dersler/klinik/25c">transfüzyon komplikasyonları dersine</a> bakın.</p>

  <h3>Mastositoz ve öteki yatkınlıklar</h3>
  <p>Sistemik mastositoz, Miller’da perioperatif anafilaktik ve anafilaktoid reaksiyonların risk etkenleri arasında yer alır. ${K8(1079)} Hazırlık da bu riske göre yapılır: tetikleyici ilaçlardan kaçının, tedaviyi hazır tutun, reaksiyonda triptaz için kan alın. ${K8(1079)}</p>
  <div class="cols">
    <div class="card">
      <h3>Öyküde aranacak risk etkenleri</h3>
      <ul>
        <li>Kişisel anafilaksi öyküsü en iyi öngörücüdür. ${K8(1078)}</li>
        <li>Atopi, alerjik rinit, astım, çok sayıda eski girişim, spina bifida, sistemik mastositoz ve HAÖ. ${K8(1079)}</li>
        <li>Lateks alerjisiyle ilişkili besinler: avokado, kivi, muz, ananas, papaya, kestane, karabuğday. Lateks alerjisi olan hastanın ameliyathanesinde lateksli ürün bulunmaz. ${K8(1079)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Kontrast reaksiyonu öyküsü varsa (Miller’ın yaklaşımı)</h3>
      <ul>
        <li>Yeni reaksiyon 5–10 kat sıktır. Miller düşük ozmolaliteli ajan seçimini ve 16–24 saat önce H1 ve H2 reseptör antagonistlerini tartışır. Kanıtlar çoğunlukla anekdotlara dayanır. ${K8(1079)}</li>
        <li>Kitapta kontrast için 1 g intravenöz metilprednizolon, genel olarak yüksek riskli maruziyetler için 1 g hidrokortizon anılır. Yüksek doz steroidin etkinliği doğrulanmamıştır. ${K8(1079)}</li>
        <li>Miller, kontrast öncesi rutin deri taramasını yararlı bulmaz. ${K8(1079)}</li>
      </ul>
    </div>
  </div>
  <p>Reaksiyonun mekanizması ve tedavisi <a href="#/dersler/klinik/27c">anafilaksi dersinde</a> işlenir. Miller’ın eklediği sayılar şunlardır:</p>
  <ul>
    <li>Hemodinamik olarak önemli anafilaksi yaklaşık 8400 vakada 1 görülür. ${K8(1078)}</li>
    <li>Parenteral temastan sonra belirtiler genellikle hemen başlar, 2–15 dakika, seyrek olarak 2,5 saat gecikebilir. Ağızdan alımda başlangıç zamanı öngörülemez. ${K8(1078)}</li>
    <li>İkinci mast hücre degranülasyonu 6–8 saat sonra ağır belirtileri yineletebilir; bazı yazarlar en az 8 saat yoğun bakım düzeyinde gözlem önerir. ${K8(1078)}</li>
    <li>İntravenöz kontrast, anafilaktoid reaksiyonun muhtemelen en sık nedenidir. Kanıtlar protamin ve antibiyotiklerle artmış riski de destekler. ${K8(1079)}</li>
    <li>Yaşlılar ve β-bloker kullananlar tedaviye daha az yanıt verir, tedavi komplikasyonları da daha sıktır. Özellikle yoğun hidrasyonda dikkat gerekir. β-bloker kullananlarda epinefrin direncinde glukagon yararlı olabilir. ${K8(1079)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33a-omurga">
  <h2>Romatoid artrit ve ankilozan spondilit: önce boyun</h2>
  <p class="intro">Bağ dokusu hastalıklarında deformite hava yolunu ve rejyonel anesteziyi, kronik inflamasyon ise damarları ve birçok organı etkiler. ${K8(1016)} Romatoid artritte (RA) boyun instabil olabilir, ankilozan spondilitte (AS) hiç oynamayabilir. ${K8('1016–1017')}</p>
  ${sekil('servikal', 'C1–C2 aralığı: hangi ölçü konsültasyon ister?', `Ölçüler bağımsız örneklerdir. Kemik boyutları şematiktir, konsültasyon eşikleri Miller’dandır. ${K8(1016)}`)}
  <h3>Romatoid artrit: Miller’ın ekledikleri</h3>
  <p>RA’nın organ tutulumu ve instabil boyunda entübasyon <a href="#/dersler/klinik/17b">artroplasti dersinde</a> anlatılır. Burada ameliyat öncesi karar noktaları vardır.</p>
  <ul>
    <li><b>Sıklık:</b> nüfusun yaklaşık %1’i; kadınlarda 2–3 kat fazla. Bu kronik otoimmün hastalıkta distal eklemler sıklıkla simetrik tutulur. Bağ gevşekliği subluksasyona yol açabilir. ${K8(1016)}</li>
    <li><b>Hava yolu:</b> temporomandibüler eklem ve krikoaritenoid kıkırdak tutulumu ağız açıklığını sınırlar, ses kısıklığı yapar. Belirgin ses kısıklığında kulak burun boğaz görüşü alın. ${K8(1016)}</li>
    <li><b>Servikal grafi kimde?</b> Nörolojik bulgu, uzun süreli ağır deformiteli hastalık, yüzüstü pozisyon ya da boyun manipülasyonu gerektiren girişim. ${K8(1016)}</li>
    <li><b>Hangi filmler?</b> Fleksiyon, ekstansiyon ve açık ağız odontoid görünümüyle ön-arka ve yan servikal grafiler. ${K8(1016)}</li>
    <li><b>Nöroloji ya da beyin cerrahisi konsültasyonu:</b> ön atlas–dens aralığı &gt; 9 mm veya arka aralık &lt; 14 mm. ${K8(1016)}</li>
    <li><b>Öykü ve muayene:</b> boyun ve kol ağrısını, boyun hareketiyle gelen çıtırdamayı sorun. Deformite ve nörolojik kusurları karşılaştırma için ameliyat öncesi kaydedin. ${K8(1016)}</li>
    <li><b>Yanıltıcı nokta:</b> hastalığın süresi, şiddeti ve belirtileri subluksasyonla ilişkili değildir. ${K8(1016)}</li>
    <li><b>Kalp:</b> iskemik kalp hastalığı çok sıktır, ama eklem hastalığı eforu kısıtladığı için iskemi belirtileri gizlenebilir. Boğuk kalp sesleri, perikardiyal sürtünme sesi veya EKG’de düşük voltaj perikardiyal efüzyonu düşündürür. Bu durumda veya şüpheli üfürümde ekokardiyografi gerekir. ${K8(1016)}</li>
    <li><b>Öteki tetkikler:</b> tam kan sayımı, kreatinin; gerektiğinde EKG ve stres testi. Yeni ya da kötüleşen solunum belirtisinde pulseoksimetre, akciğer grafisi ve SFT. ${K8(1016)}</li>
    <li><b>Plan:</b> rejyonel anestezi seçeneklerini ve uyanık fiberoptik entübasyon olasılığını hastayla önceden konuşun. ${K8('1016–1017')}</li>
    <li><b>Böbrek:</b> vaskülit ve uzun süreli nonsteroid antiinflamatuvar ilaç (NSAİİ) kullanımı işlev bozukluğu riskini artırır. ${K8(1016)}</li>
  </ul>

  ${sekil('as', 'Ankilozan spondilitte kifoz ve hava yolu', `Eğrilik derecesi şematiktir. ${K8(1017)}`)}
  <h3>Ankilozan spondilit</h3>
  <p>AS öncelikle omurga ve sakroiliak eklemleri tutan, genellikle erkeklerde görülen ilerleyici inflamatuvar bir artropatidir; periferik eklemler de tutulabilir. ${K8(1017)}</p>
  <ul>
    <li><b>Eklem dışı:</b> üveit, vaskülit, aortit, aort yetersizliği. Üfürüm duyulursa ekokardiyografi gerekir. ${K8(1017)}</li>
    <li><b>Akciğer:</b> pulmoner fibrozis ya da göğüs duvarının hareket kısıtlılığı restriktif hastalık yapar. Oda havasında satürasyon ölçün; solunum yetmezliğinden kuşkulanırsanız akciğer grafisi ve SFT isteyin. ${K8(1017)}</li>
    <li><b>Hava yolu:</b> ileri kifozda hasta öne bakamaz; maske ventilasyonu, direkt laringoskopi ve entübasyon çok zordur. Uyanık fiberoptik entübasyon olasılığını hastayla önceden konuşun. ${K8(1017)}</li>
    <li><b>Rejyonel:</b> periferik sinir bloğu seçenektir. Ağır omurga tutulumunda nöraksiyel anestezi genellikle başarısız olur. ${K8(1017)}</li>
  </ul>

  <h3>İki hastalıkta ilaçlar</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>İlaç</th><th>Ameliyat öncesi</th></tr></thead>
    <tbody>
      <tr><td><b>Analjezikler, kortikosteroid</b></td><td>Mümkünse sürdürülür. Steroid kullanan RA hastasında strese bağlı adrenal yetmezlik gelişebilir, stres dozu gereksinimini değerlendirin. ${K8(1017)}</td></tr>
      <tr><td><b>Biyolojik olmayan hastalık modifiye ediciler</b></td><td>Metotreksat, leflunomid, hidroksiklorokin, sülfasalazin mümkünse sürdürülür. ${K8(1017)}</td></tr>
      <tr><td><b>NSAİİ</b></td><td>2–3 gün önce kesilmesi düşünülebilir. ${K8(1017)}</td></tr>
      <tr><td><b>Biyolojikler (TNF-α antagonistleri)</b></td><td>Ameliyat sonrası enfeksiyona yatkınlık yaratabilir. Bazı kılavuzlar ara verilmesini önerir, zamanlama belirsizdir; romatolog ve cerrahla birlikte karar verin. ${K8(1017)}</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="kl33a-sle">
  <h2>Sistemik lupus eritematozus ve tromboz riski</h2>
  <p class="intro">Sistemik lupus eritematozus (SLE), ağırlıklı olarak vaskülitin yol açtığı, alevlenme ve remisyonlarla giden otoimmün bir hastalıktır. Yetişkin kadınlarda yedi kat sıktır; Doğu Asya kökenlilerde ve Afrikalı-Amerikalılarda da daha çok görülür. ${K8(1017)}</p>
  ${sekil('sle', 'Antifosfolipid antikoru: tüpte ve damarda', `Pıhtılaşma süreleri şematiktir. ${K8(1017)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Sistem</th><th>Bulgular</th></tr></thead>
    <tbody>
      <tr><td><b>Genel</b></td><td>Ateş, kronik yorgunluk. Ateşin nedeni hastalık etkinliği ya da bağışıklık baskılanmasına bağlı enfeksiyon olabilir. ${K8(1017)}</td></tr>
      <tr><td><b>Kas-iskelet, deri</b></td><td>El ve ayakların küçük eklemlerinde gezici artrit; alopesi, ışığa duyarlılık, yanak ve burunda kelebek döküntüsü. Raynaud pulseoksimetre okumasını zorlaştırabilir. ${K8(1017)}</td></tr>
      <tr><td><b>Akciğer</b></td><td>İnterstisyel akciğer hastalığı, plevral efüzyon, sık enfeksiyon, pulmoner hipertansiyon (yüksek perioperatif risk). Pulmoner hipertansiyon yineleyen emboli, vaskülopati veya interstisyel hastalıktan kaynaklanabilir. ${K8(1017)}</td></tr>
      <tr><td><b>Kalp-damar</b></td><td>Denetimi zor hipertansiyon, erken iskemik kalp hastalığı, perikardit, miyokardit, koroner vaskülit, kardiyomiyopati, aseptik endokardit. ${K8(1017)}</td></tr>
      <tr><td><b>Sinir</b></td><td>Serebral vaskülit, inme, bilişsel bozukluk, nöbet, periferik nöropati, baş ağrısı, nöropsikiyatrik belirtiler. ${K8(1017)}</td></tr>
      <tr><td><b>Böbrek</b></td><td>Lupus nefriti yaygındır, kötü seyirlidir ve sıklıkla son dönem böbrek hastalığına gider. ${K8(1017)}</td></tr>
      <tr><td><b>Kan</b></td><td>Anemi, lökopeni, trombositopeni, antifosfolipid antikorları. ${K8(1017)}</td></tr>
    </tbody>
  </table></div>
  <p>Antifosfolipid antikoru olan hastada aktive parsiyel tromboplastin zamanı (aPTT) tipik olarak uzar. Buna karşın hasta pulmoner emboli, inme ve yineleyen venöz ya da arteriyel tromboza yatkındır. ${K8(1017)}</p>
  <h3>Ameliyat öncesi</h3>
  <ul>
    <li><b>İlaçlar:</b> tedaviyi gözden geçirin. Ağır hastalık, enfeksiyon veya alevlenmede romatolog ya da hastayı izleyen hekimle birlikte plan yapın. ${K8(1017)}</li>
    <li><b>Öykü:</b> tipik alevlenme (belirti, zaman, tedavi), ateş, dispne, göğüs ağrısı, ortopne, inme, nöbet, böbrek hastalığı, eski tromboemboli. Eski stres testi, eko, BT ve MR sonuçlarını gözden geçirin. ${K8(1017)}</li>
    <li><b>Muayene:</b> ral ve azalmış solunum sesi; sürtünme sesi, üfürüm, aritmi, juguler dolgunluk, ödem; motor, duyusal ve görme kusuru. ${K8('1017–1018')}</li>
    <li><b>Yardımcı testler:</b> elektrolit, glukoz, kreatinin, EKG ve bilinen antifosfolipid sendromu yoksa aPTT. ${K8(1018)}</li>
    <li><b>Bulguya göre:</b> varfarin kullananlarda INR; üfürüm, kalp yetmezliği ya da efüzyon kuşkusunda eko; solunum belirtisinde ya da kalp yetmezliği kuşkusunda grafi; açıklanamayan ya da artan dispnede SFT. İletim gecikmesi, aritmi, Q dalgası ya da düşük voltaj ileri inceleme ister. ${K8(1018)}</li>
    <li><b>Yüksek risk:</b> ileri kardiyomiyopati, dekompanse kalp yetmezliği, pulmoner hipertansiyon, sistemik vaskülit, yakın tarihli ya da yineleyen tromboemboli. Bu hastaları ilgili uzmanlarla birlikte yönetin. ${K8(1018)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33a-ssk">
  <h2>Sistemik skleroz ve Raynaud fenomeni</h2>
  <p class="intro">Sistemik skleroz (eski adıyla skleroderma) yaygın fibrozisle giden, kadınlarda daha sık görülen otoimmün bir hastalıktır. Deri kalınlaşmasının yanında en sık deri belirtisi Raynaud fenomenidir. ${K8(1018)}</p>
  ${sekil('ssk', 'Sistemik sklerozda ameliyat öncesi değerlendirme')}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Tür</th><th>Tutulum</th></tr></thead>
    <tbody>
      <tr><td><b>Lokalize skleroderma</b></td><td>Yalnız deri. ${K8(1018)}</td></tr>
      <tr><td><b>Sınırlı sistemik skleroz</b></td><td>Yüz ve üst ekstremite derisi; ayrıca sindirim kanalı (disfaji, reflü) ve akciğer (interstisyel hastalık, pulmoner hipertansiyon). ${K8(1018)}</td></tr>
      <tr><td><b>Diffüz sistemik skleroz</b></td><td>Yaygın deri tutulumu ve çoklu organ hasarı: miyokardiyal fibrozis, perikardit, sağ ve sol kalp yetmezliği, koroner arter fibrozisi, şiddetli hipertansiyon, son dönem böbrek hastalığı, disfaji, reflü, yorgunluk, kilo kaybı. ${K8(1018)}</td></tr>
    </tbody>
  </table></div>
  <p>Pulmoner hipertansiyon önde gelen ölüm nedenidir ve perioperatif riski artırır. İnterstisyel akciğer hastalığından ya da vaskülopatiden kaynaklanabilir. Öksürük, dispne, ortopne ve göğüs ağrısını sorgulayın. ${K8(1018)}</p>
  <ul>
    <li><b>Hava yolu:</b> ağız açıklığı ve boyun hareketi sınırlı, dişler kötü, orofarenkste lezyon olabilir. Reflü aspirasyon riskini yükseltir. Uyanık fiberoptik entübasyonu hastayla konuşun. ${K8(1018)}</li>
    <li><b>Damar yolu ve blok:</b> deri tutulumu, ödem ve kontraktür ikisini de zorlaştırır. Santral venöz girişimi önceden tartışın; bazen kateter için girişimsel radyoloji gerekir. ${K8(1018)}</li>
    <li><b>Tetkik:</b> EKG, tam kan sayımı (özellikle bağışıklık baskılayıcı alıyorsa), kreatinin. İnterstisyel hastalık kuşkusunda akciğer grafisi ve SFT. ${K8(1018)}</li>
    <li><b>Pulmoner hipertansiyon kuşkusunda:</b> ekoda sağ ventrikül boyutu, işlevi ve tahmini sistolik basıncı. ${K8(1018)}</li>
    <li><b>İlaç:</b> antihipertansifler (Raynaud için verilen kalsiyum kanal blokerleri dahil) ve bağışıklık baskılayıcılar sürdürülür. ${K8(1018)}</li>
  </ul>

  <h3>Raynaud fenomeni</h3>
  ${sekil('raynaud', 'Parmakta vazospazm: beyaz, mor, kırmızı', `Atak evrelerinin süresi, damar çapları, ilaç yanıtı ve pulseoksimetre izi şematiktir. ${K8('1017–1018')}`)}
  <p>Raynaud, soğuğa ya da duygusal strese abartılı damar yanıtıdır. Parmaklarda tipik sıra solukluk, siyanoz ve kızarıklıktır. Parmaklar aniden soğuyabilir, renk değişimi keskin sınırlıdır. En sık eller tutulur; yüz ve kulaklarda da görülebilir, ağrı ve uyuşma yapar. ${K8(1018)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th></th><th>Birincil (Raynaud hastalığı)</th><th>İkincil (Raynaud fenomeni)</th></tr></thead>
    <tbody>
      <tr><td><b>Zemin</b></td><td>Altta yatan hastalık yok ${K8(1018)}</td><td>Sistemik skleroz, Sjögren, SLE, muhtemelen RA; öteki otoimmün hastalıklar, ilaçlar, titreşimli aletler ${K8(1018)}</td></tr>
      <tr><td><b>Bulgular</b></td><td>Simetrik epizodik ataklar; periferik arter hastalığı ve doku hasarı yok; tırnak kıvrımı kapillerleri ve sedimantasyon normal, antinükleer antikor negatif ${K8(1018)}</td><td>İlişkili hastalığın bulguları ${K8(1018)}</td></tr>
      <tr><td><b>Ameliyat öncesi</b></td><td>Ek özel değerlendirme gerekmez ${K8(1018)}</td><td>İlişkili hastalıklar değerlendirilir ${K8(1018)}</td></tr>
    </tbody>
  </table></div>
  <p>Eşlik eden hastalıklar farklı olduğundan Raynaud’yu periferik arter hastalığından ayırmak önemlidir. Kalsiyum kanal blokerleri birçok hastada yararlıdır ve perioperatif dönemde sürdürülür. ${K8(1018)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33a-kalitsal">
  <h2>Ehlers–Danlos ve Marfan: kolay yırtılan doku</h2>
  <p class="intro">Her iki sendromda da damar komplikasyonları ve pnömotoraks görülebilir. ${K8(1018)}</p>
  ${sekil('marfan', 'Marfan sendromunda dıştan görünen ve gizli bulgular', `Vücut oranları ve aort çapı şematiktir. ${K8(1018)}`)}
  <div class="cols">
    <div class="card">
      <h3>Marfan sendromu</h3>
      <ul>
        <li><b>İskelet:</b> uzun boy, araknodaktili, skolyoz, pektus ekskavatum. ${K8(1018)}</li>
        <li><b>Kalp-damar:</b> asendan aort dilatasyonu, aort yetersizliği, mitral prolapsus ve yetersizlik, aritmi. <b>Aort diseksiyonu riski vardır.</b> ${K8(1018)}</li>
        <li><b>Göz ve akciğer:</b> ektopik lens, şaşılık, glokom; spontan pnömotoraks. ${K8(1018)}</li>
        <li><b>Hava yolu:</b> retrognati, yüksek kemerli damak. ${K8(1018)}</li>
        <li><b>Muayene:</b> aort yetersizliğinin diyastolik üfürümünü dikkatle dinleyin. Duyarsanız ekokardiyografi ve akciğer grafisi isteyin. ${K8(1018)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ehlers–Danlos sendromu</h3>
      <ul>
        <li>Kolajen sentezi bozukluğudur. Birçok alt tipi vardır, hemen hepsinde eklem hipermobilitesi bulunur. ${K8(1018)}</li>
        <li><b>Tip IV daha ciddidir:</b> damarlar ve deri frajildir; damar ve iç organ rüptürü ile pnömotoraksa yatkınlık olabilir. ${K8(1018)}</li>
        <li><b>Tip VI:</b> kas zayıflığı, skolyoz, oküler frajilite, frajil deri, osteopeni. ${K8(1018)}</li>
      </ul>
    </div>
  </div>
  <p>Diseksiyonun yönetimi <a href="#/dersler/klinik/04f">aort cerrahisi dersinde</a>, aort yetersizliğinin hemodinamik hedefleri <a href="#/dersler/klinik/03f">aort kapak hastalıkları dersindedir</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33a-komsu">
  <h2>Yoksunluk, nöropati ve nöromüsküler hastalıklar: Miller’ın ekledikleri</h2>
  <p class="intro">Bu konuların çoğu başka derslerde işlenmiştir. Burada yalnız Miller’ın perioperatif kararı değiştiren noktaları toplanır. ${K8('1083–1084')}</p>
  ${sekil('yoksunluk', 'Alkol yoksunluğunda saatler', `Tipik başlangıç zamanları Miller’dandır. Eğriler ve monitör izleri olası bir seyri gösterir, tanı sınırı değildir. ${K8(1083)}`)}
  <p><b>Alkol.</b> Deliryum tremensin bileşenleri algı çarpıtmaları, uykusuzluk, psikomotor bozukluk ve otonom hiperaktivitedir; hastaların önemli bölümünde bağırsak iskemisi ya da subdural hematom gibi ölümcül olabilen ikinci bir hastalık eşlik eder. Fokal nöbet görülürse başka neden aranır. Tedavi benzodiazepindir. ${K8(1083)}</p>
  <ul>
    <li>Beslenme bozuklukları: hipoglisemi, hipotermi, polinöropati, Wernicke–Korsakoff sendromu, serebellar dejenerasyon. ${K8(1083)}</li>
    <li>Hastaların yaklaşık %20’sinde solunum yolu hastalığı da vardır. Yara iyileşmesi bozulur, deliryum ve analjezi güçlüğü görülebilir. ${K8(1083)}</li>
    <li>Kitapta günde en az 12 bira veya 1/8 galon sert içki ya da eşdeğeri tüketenlerde, alkolik hepatite rağmen acil cerrahi ve anesteziyle karaciğer enzimlerinde ek bozulma bildirilmemiştir. Ameliyat öncesinde çoklu sistem değerlendirmesi gerekir. ${K8(1083)} Madde kullanımının anestezi gereksinimine etkisi: <a href="#/dersler/klinik/09c">09c</a>.</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Hastalık</th><th>Anestezi için önemli nokta</th><th>Ders</th></tr></thead>
    <tbody>
      <tr><td><b>Üremik polinöropati</b></td><td>Distal, simetrik, duyusal ve motor; diyalizle düzelebilir. Abartılı hiperkalemi olasılığı nedeniyle süksinilkolin verilmemesi önerilir. Karaciğer yetmezliği kronik polinöropati yapmaz. ${K8(1083)}</td><td><a href="#/dersler/klinik/11a">11a</a></td></tr>
      <tr><td><b>B12 eksikliği</b></td><td>Subakut kombine dejenerasyon, kronik nitröz oksit toksisitesine benzer ve anemisiz de görülebilir. Periferik sinirler, piramidal yollar ve arka kolonlar etkilenebilir. Tek başına folat anemiyi düzeltse de nörolojik hasar ilerleyebilir. Kombine dejenerasyon bulgularında Miller folattan önce kas içine 100 µg veya ağızdan 800 µg B12 verilmesini tartışır. ${K8(1083)}</td><td><a href="#/dersler/farmakoloji/09e">N₂O</a></td></tr>
      <tr><td><b>Miyastenia gravis</b></td><td>Antikolinesteraz dozu kas gücüne göre yeniden değerlendirilir. Blok ve geri döndürme nöromüsküler izlemle yönetilir. Rejyonel veya inhalasyon anestezisi yeterli gevşeme sağlamazsa çok küçük dozlarda nondepolarizan gerekebilir. Rokuronyum sonrası sugammadeks işlevi hızla düzeltmiştir. ${K8(1084)}</td><td><a href="#/dersler/klinik/10a">10a</a></td></tr>
      <tr><td><b>Miyastenide ventilasyon riski</b></td><td>Ameliyat öncesinde SFT önemlidir. Eskiden sık uygulanan 24–48 saatlik ventilasyon yerine erken ekstübasyon yaygınlaşmıştır. Risk göstergeleri arasında hastalık süresi &gt; 6 yıl, KOAH, belirgin bulber zayıflıkla birlikte günlük piridostigmin 750 mg, vital kapasite &lt; 40 mL/kg bulunur. Timektomide epidural analjezi ventilasyon gereksinimini azaltmış olabilir (retrospektif veri). ${K8(1084)}</td><td><a href="#/dersler/klinik/10a">10a</a></td></tr>
      <tr><td><b>Lambert–Eaton sendromu</b></td><td>Presinaptik voltaj kapılı kalsiyum kanallarına karşı antikorlar ve azalmış asetilkolin salımı proksimal güçsüzlükle ilişkilidir. Yinelenen eforla kavşaktaki asetilkolin, kuvvet ve refleksler artabilir. Depolarizan ve nondepolarizan gevşeticilere duyarlılık artmıştır, uzun zayıflık ve solunum yetmezliği görülebilir. Gastroparezi, ortostatik hipotansiyon ve idrar retansiyonu eşlik eder. Erkekte genellikle küçük hücreli akciğer kanseri gibi malignite, kadında malignite yanında sarkoidoz, tiroidit ya da kolajen-vasküler hastalık aranır. ${K8(1084)}</td><td><a href="#/dersler/klinik/10b">10b</a></td></tr>
      <tr><td><b>Dermatomiyozit, polimiyozit</b></td><td>Proksimal güçsüzlük ve disfaji; solunum ve kalp kası sıklıkla tutulur. Malignite ve kolajen-vasküler hastalıkla ilişkilidir. ${K8(1084)}</td><td>Burada</td></tr>
      <tr><td><b>Periyodik paralizi</b></td><td>Çocukluk veya ergenlikte başlar. Efor sonrası dinlenme, uyku, ameliyat veya gebelik atağı tetikleyebilir. Hipokalemik ve hiperkalemik biçimleri vardır. Miller gevşeticilere duyarlılığın artabileceğini belirtir. Aritmi görülebilir, solunum kasları genellikle korunur. Stresi azaltın, sıvı-elektrolit dengesini ve vücut ısısını koruyun. ${K8(1084)}</td><td><a href="#/dersler/klinik/10b">10b</a></td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="kl33a-p1">
  <h2>Part I: MTF soruları</h2>
  <p class="intro">Her önermeyi ayrı değerlendirin. Her yanıttan sonra kaynaklı açıklama açılır.</p>
  <div data-viz="mtf" data-q="kl33a-1"></div>
  <div data-viz="mtf" data-q="kl33a-2"></div>
  <div data-viz="mtf" data-q="kl33a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl33a-p2">
  <h2>Part II: SOE 3</h2>
  <div class="card soe-soru"><span class="tag">Part II · SOE 3 · Klinik anestezi</span>
    <h3>Akut karın ağrısı ve geçirilmiş ameliyatlar</h3>
    <p>Kolik karın ağrısı, kusma ve şiddetli kabızlıkla başvuran bir hastanın öyküsünde birden fazla ameliyat var. Akut intermitan porfiriden kuşkulanıyorsunuz. Anesteziyi nasıl planlarsınız? ${K8(1084)}</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Tanıyı düşün.</b> Kolik ağrı, kabızlık ve çok sayıda ameliyat öyküsü akut intermitan porfiride görülebilir. ${K8(1084)} Karın ağrısıyla başlayan HAÖ ayırıcı tanıdadır. ${K8(1079)}</li>
    <li><b>Araştır.</b> İdrarda ALA ve PBG artışını araştır. ${K8(1083)} Bu bulgular nörolojik sekel riski olan tipleri düşündürür. ${K8(1083)} Kuvveti, bulber işlevi ve ruhsal durumu kaydet. ${K8(1084)}</li>
    <li><b>Tetikleyicileri kaldır.</b> Açlığı uzatma, glikozun ALA sentetazı baskıladığını hatırla, enfeksiyon ara, kullandığı ilaçları güvenli olmayanlar açısından tara. ${K8(1084)}</li>
    <li><b>Güvenli ilaç seç.</b> Propofol, fentanil, süksinilkolin ve nitröz oksit güvenli bildirilenlerdendir; neostigmin ile atropin de bu listededir. Barbitürat verme, ketaminden kaçın. ${K8(1084)}</li>
    <li><b>Hava yolunu HAÖ için de düşün.</b> Tanı HAÖ çıkarsa epinefrin, antihistaminik ve steroide güvenme; C1-INH’yi hazır tut, zor hava yoluna hazırlan. ${K8(1079)}</li>
    <li><b>Sonrasını planla.</b> Güçsüzlük bulber paraliziye ilerleyebilir, bu yüzden ekstübasyon öncesi kas gücünü değerlendir. ${K8(1084)}</li>
  </ol>
  <div class="note"><b>Çizin.</b> ALA’dan protoporfirine giden yolu çizin; dört blokajı işaretleyin, her birinin altına idrar bulgusunu ve nörolojik sekel olup olmadığını yazın. ALA sentetazın üzerine ilaç indüksiyonu için artı, glikoz için eksi koyun. ${K8('1083–1084')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Sistemik sklerozlu hastada damar yolu, hava yolu ve sağ kalp için ne hazırlarsınız? ${K8(1018)} (2) RA’da hangi atlas–dens ölçüsü konsültasyon gerektirir? ${K8(1016)} (3) Hangi bağ dokusu hastalıklarında selektif IgA eksikliğini düşünürsünüz? ${K8(1079)} (4) Lupusta uzun aPTT neden kanama eğilimi anlamına gelmeyebilir? ${K8(1017)}</div>
</section>

<section class="wrap blk ders-sec" id="kl33a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Akut porfiride idrarda ALA veya PBG artabilir. ${K8(1083)} Barbitüratlardan kaçının. Propofol güvenli bildirilmiştir. Glikoz ALA sentetazı baskılar. ${K8(1084)}</li>
    <li>HAÖ bradikinin hastalığıdır; epinefrin, antihistaminik ve steroid çoğu zaman yetmez. Elektif cerrahiden önce profilaksi verin. ${K8(1079)}</li>
    <li>RA, Sjögren sendromu veya SLE’de selektif IgA eksikliğini düşünün. ${K8(1079)} Sistemik mastositozda anafilaksi tedavisini hazır tutun. ${K8(1079)}</li>
    <li>Kistik fibroz otozomal resesiftir. Solunum, karaciğer ve beslenmeyi değerlendirin, ameliyat öncesinde sekresyonların temizlenmesini sağlayın ve enfeksiyonu tedavi edin. ${K8(996)}</li>
    <li>RA’da ön atlas–dens aralığı &gt; 9 mm veya arka aralık &lt; 14 mm konsültasyon ister. ${K8(1016)} İleri kifozda maske ventilasyonu ve laringoskopi güçtür. Ağır omurga tutulumunda nöraksiyel blok çoğu kez başarısızdır. ${K8(1017)}</li>
    <li>SLE’de aPTT uzunluğu trombozu dışlamaz. ${K8(1017)} Sistemik sklerozda önce pulmoner hipertansiyonu, sonra ağız açıklığı, reflü ve damar yolunu düşünün. ${K8(1018)}</li>
    <li>Marfan’da diyastolik üfürüm arayın. Ehlers–Danlos tip IV’te damar ve iç organ rüptürüne hazırlıklı olun. ${K8(1018)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="33a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/32c">← Perioperatif görme kaybı (POVL): retina iskemisi, iskemik optik nöropati ve ASA önleme kılavuzu</a>
    <a href="#/dersler/klinik/33b">Sonraki: Nadir hematolojik bozukluklar (hemolitik anemiler, ITP/TTP/HIT, hemofili/vWD) ve onkolojik kemoterapi–radyoterapi toksisiteleri →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl33a-1'] = soru(1, 'Porfirili hastada anestezi hakkında:', 'K8 C1 B32 · Porfiriler', [
    { t: 'Porfiria kutanea tardada idrarda porfobilinojen birikir ve nörolojik sekel beklenir.', d: false, n: 'Yanlış. Bu tipte idrarda üroporfirin bulunur; ALA ve PBG görülmez, nörolojik sekel oluşmaz. [[K8 C1 s. 1083–1084]]' },
    { t: 'Glikoz verilmesi ALA sentetaz aktivitesini baskılar.', d: true, n: 'Doğru. Miller bu baskılanmanın atağın önlenmesine veya sonlanmasına yardımcı olabileceğini belirtir. [[K8 C1 s. 1084]]' },
    { t: 'Akut porfiride karbamazepin güvenli olmadığı düşünülen ilaçlar arasındadır.', d: true, n: 'Doğru. Fenitoin, valproik asit ve primidon gibi karbamazepin de güvenli sayılmaz. [[K8 C1 s. 1084]]' },
    { t: 'Akut porfiride barbitüratlardan yalnız uzun etkili olanlar sakıncalıdır.', d: false, n: 'Yanlış. Barbitüratların bütün türleri güvenli olmayan grupta yer alır. [[K8 C1 s. 1084]]' },
    { t: 'Açlık ve enfeksiyon akut atağa zemin hazırlayabilir.', d: true, n: 'Doğru. Enfeksiyon, açlık ve menstrüasyon sırasında atak gelişebilir. [[K8 C1 s. 1084]]' }
  ]);

  VERI.sorular['kl33a-2'] = soru(2, 'İmmün yetmezlikler, mastositoz ve kistik fibroz hakkında:', 'K8 C1 B31–32 · İmmün yetmezlik ve kistik fibroz', [
    { t: 'C1 inhibitörü eksikliğine bağlı herediter anjiyoödemde ödemin nedeni aşırı bradikinin üretimidir.', d: true, n: 'Doğru. C1 inhibitörünün azlığı ya da işlev bozukluğu bradikinini ve damar geçirgenliğini artırır. [[K8 C1 s. 1079]]' },
    { t: 'Herediter anjiyoödem atağında taze donmuş plazma ilk seçilecek tedavidir.', d: false, n: 'Yanlış. Kuramsal olarak atağı ağırlaştırabileceğinden yalnız başka tedavi yoksa kullanılır. [[K8 C1 s. 1079]]' },
    { t: 'Selektif IgA eksikliğinde yineleyen enfeksiyonlar yalnız solunum yollarını tutar.', d: false, n: 'Yanlış. Sindirim kanalı da tutulabilir. İshal veya emilim bozukluğu görülebilir. [[K8 C1 s. 1079]]' },
    { t: 'Kistik fibroz otozomal dominant geçer.', d: false, n: 'Yanlış. Kistik fibroz otozomal resesif bir hastalıktır. [[K8 C1 s. 996]]' },
    { t: 'Sistemik mastositoz perioperatif anafilaktik reaksiyonlar için dikkate alınması gereken bir risk etkenidir.', d: true, n: 'Doğru. Miller mastositozu, herediter anjiyoödem ve spina bifida gibi etkenlerle birlikte sayar. [[K8 C1 s. 1079]]' }
  ]);

  VERI.sorular['kl33a-3'] = soru(3, 'Bağ dokusu hastalıklarında ameliyat öncesi değerlendirme hakkında:', 'K8 C1 B31 · Kas-iskelet ve bağ dokusu hastalıkları', [
    { t: 'Romatoid artritte ön atlas–dens aralığının 9 mm’yi aşması nöroloji veya beyin cerrahisi konsültasyonu gerektirir.', d: true, n: 'Doğru. Arka aralığın 14 mm’nin altında olması da aynı konsültasyonu gerektirir. [[K8 C1 s. 1016]]' },
    { t: 'Romatoid artritte servikal subluksasyon hastalığın süresi ve şiddetiyle orantılıdır.', d: false, n: 'Yanlış. Süre, şiddet ve belirtiler servikal subluksasyonla ilişkili değildir. [[K8 C1 s. 1016]]' },
    { t: 'Antifosfolipid antikoru olan lupus hastasında aPTT uzamış olsa da tromboza yatkınlık vardır.', d: true, n: 'Doğru. Bu hastalarda pulmoner emboli, inme ve yineleyen venöz ya da arteriyel tromboz görülebilir. [[K8 C1 s. 1017]]' },
    { t: 'Sistemik sklerozda pulmoner hipertansiyon önde gelen ölüm nedenidir.', d: true, n: 'Doğru. Artmış perioperatif riskle de ilişkilidir. [[K8 C1 s. 1018]]' },
    { t: 'Marfan sendromunda diyastolik üfürüm duyulursa ekokardiyografi ve akciğer grafisi istenir.', d: true, n: 'Doğru. Üfürüm aort yetersizliğini düşündürür ve bu iki incelemeyi gerektirir. [[K8 C1 s. 1018]]' }
  ]);
})();
