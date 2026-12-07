VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01h-1'] = {
  no: 1, kagit: 'Paper B · Ağrı', kok: 'Radiküler ağrı ve epidural enjeksiyon', kaynak: '[[K7 s. 2070–2075]]',
  onermeler: [
    {t:'Epidural steroide opioid eklemek analjezik yararı artırır.', d:false, n:'Eşzamanlı opioid ek yarar sağlamaz ve riski belirgin artırabilir. [[K7 s. 2072]]'},
    {t:'İlk enjeksiyonla ağrı tamamen geçerse tek enjeksiyon yeterlidir.', d:true, n:'Tekrar ancak iyi fakat geçici yanıt sonrasında düşünülebilir. [[K7 s. 2072–2073]]'},
    {t:'Selektif kök bloğunda hedef kontrastın epidural alana yayılmasıdır.', d:false, n:'Selektif blokta sıvı sinir boyunca ilerler, epidural alana geçmez. [[K7 s. 2073]]'},
    {t:'Kaudal yoldan stileli kateterin S2 üzerine ilerletilmesi dural keseyi delebilir.', d:true, n:'Hedefe yönelmeyi kolaylaştıran kateter S2 üzerinde tekal perforasyon riski taşır. [[K7 s. 2075]]'},
    {t:'Epidural steroidin üç aydan sonraki kalıcı yararı gösterilmiştir.', d:false, n:'Uzun süreli çalışmalar üç aydan sonra süren bir yarar gösterememiştir. [[K7 s. 2070]]'}
  ]
};
VERI.sorular['ag01h-2'] = {
  no: 2, kagit: 'Paper B · Ağrı', kok: 'Termal ve kimyasal nöroliz', kaynak: '[[K7 s. 2076–2078]]',
  onermeler: [
    {t:'Termal radyofrekans ablasyonunda motor yanıt 2 Hz ile araştırılır.', d:true, n:'Motor test için 2 Hz, duyu testi için 50 Hz kullanılır. [[K7 s. 2076]]'},
    {t:'Kriyoprobun ucunda basınçlı gazın genleşmesi soğuma sağlar.', d:true, n:'Yüksek basınçlı karbondioksit veya nitröz oksit genleşince prob ucu hızla soğur. [[K7 s. 2076]]'},
    {t:'Nörolitik fenol motor lifleri korur.', d:false, n:'Fenol ve alkol visseral, duyusal ve motor lifleri seçmeden etkiler. [[K7 s. 2077]]'},
    {t:'Gliserin içindeki fenol hiperbariktir.', d:true, n:'Subaraknoid uygulamada gliserinli fenol hiperbarik, alkol hipobariktir. [[K7 s. 2078]]'},
    {t:'Nörolitik madde verildikten sonra iğne çekilmeden önce lümen temizlenir.', d:true, n:'Hava veya salinle temizleme yüzeyel yapıların nörolitik ajanla hasarlanmasını önlemeyi amaçlar. [[K7 s. 2078]]'}
  ]
};
VERI.sorular['ag01h-3'] = {
  no: 3, kagit: 'Paper B · Ağrı', kok: 'Uyarım, vertebra güçlendirme ve rehabilitasyon', kaynak: '[[K7 s. 2081–2089]]',
  onermeler: [
    {t:'Konvansiyonel TENS frekansı 10 Hz altındadır.', d:false, n:'Konvansiyonel uygulamada frekans 80–100 Hz, düşük frekanslı uygulamada 10 Hz altındadır. [[K7 s. 2081]]'},
    {t:'Omurilik stimülasyonunun ilk denemesinde harici puls üreteci kullanılabilir.', d:true, n:'Posterior epidural elektrotlar deneme süresince dış üretece bağlanır. [[K7 s. 2081]]'},
    {t:'Kifoplastide balon çimento enjeksiyonundan sonra şişirilir.', d:false, n:'Balon önce şişirilip söndürülür, ardından oluşturulan boşluğa çimento verilir. [[K7 s. 2086]]'},
    {t:'Kas gerilimi elektromiyografik biyogeribildirimde izlenebilir.', d:true, n:'Hasta kas gerilimini izleyerek ağrıyı artıran fizyolojik yanıtını düzenlemeyi öğrenebilir. [[K7 s. 2088]]'},
    {t:'Su içi egzersiz sürekli direnç sağlayabilir.', d:true, n:'Su içinde hareket açıklığı artabilir ve hareket boyunca direnç sağlanır. [[K7 s. 2089]]'}
  ]
};

const AG01H_DALLAR = {
  yayilim: [
    ["Transforaminal", "Etkilenen kökün forameni", "Kontrast epidural alana geçiyor", "Damar içi yayılımı ayrıca dışla", "Bu yaklaşımda iğne etkilenen sinir kökünün foramenine floroskopi altında yöneltilir. [[K7 s. 2073]] Steroid verilmesine geçmeden önce kontrastla iki soruyu yanıtlayın. [[K7 s. 2073]] Sıvı epidural alana yayılıyor mu ve istemsiz damar içi enjeksiyon var mı? [[K7 s. 2073]]"],
    ["Selektif kök", "İğne foramen dışında", "Solüsyon sinir boyunca ilerliyor", "Cerrahi düzey için tanısal bilgi", "Selektif kök bloğunda solüsyonun foramenden epidural alana ulaşması hedeflenmez. [[K7 s. 2073]] Belirli bir düzeye foraminotomi planlayan cerrah, sinir boyunca verilen lokal anesteziğe yanıtı görüntüleme ve başvuru bulgularıyla birlikte yorumlayabilir. [[K7 s. 2073]]"],
    ["Kaudal", "Ameliyat sonrası değişmiş anatomi", "Hedefe yayılım sınırlanabilir", "Kateteri yönlendirirken tekal risk", "Lomber yaklaşımı zorlaştıran ameliyat sonrası değişiklikler kaudal giriş için bir gerekçe olsa da epidural alandaki bozulma burada da ilacın dağılımını sınırlayabilir. [[K7 s. 2075]] Stileyle yönlendirilen kateterin olası yararı, S2 üzerine çıkıldığında tekal perforasyon riskiyle birlikte değerlendirilir. [[K7 s. 2075]]"]
  ],
  epidural: [
    ["Tam yanıt","İlk enjeksiyon","Ağrı tamamen geçti","Tek enjeksiyon yeterli","İlk enjeksiyonla ağrı tamamen kaybolmuşsa rutin bir enjeksiyon serisi planlanmaz. [[K7 s. 2072–2073]] İlk işlemden sonraki karar hastanın yanıtına dayanır, daha sık uygulamanın adrenal baskılanma ve sistemik yan etkiler açısından bir bedeli vardır. [[K7 s. 2073]]"],
    ["Geçici yanıt","İlk enjeksiyon","İyi yanıt, sonra nüks","2–4 hafta sonra tekrar düşünülebilir","İyi fakat geçici bir yanıt alındığında ikinci enjeksiyon 2–4 hafta sonra düşünülebilir. [[K7 s. 2073]] Buradaki süreyi, ilk enjeksiyon ile ağrı başlangıcı arasındaki süreyle karıştırmayın, ilk uygulamanın yararı ağrının ilk iki haftasında daha belirgindir. [[K7 s. 2070]]"],
    ["Erken ağrı","Enjeksiyondan hemen sonra","Ağrı geçici olarak artabilir","Steroid etkisi genellikle 12–48 saatte","Başvuru ağrısının enjeksiyondan hemen sonra artması geçici olabilir. [[K7 s. 2072]] Karışımdaki lokal anestezik daha erken analjezi sağlarken steroidin inflamasyonu azaltıcı etkisi genellikle 12–48 saat içinde ortaya çıkar. [[K7 s. 2072]]"]
  ],
  termal: [
    ["Termal RFA","Motor 2 Hz · Duyu 50 Hz","60–90 °C · 1–3 dakika","Rejenerasyonla ağrı dönebilir","Floroskopik yerleşime uyarı yanıtları ve empedans ölçümü eşlik eder. [[K7 s. 2076]] Sıcaklık ve süre siniri ablate ederken çevre dokunun gereğinden fazla hasar görmesini sınırlamak üzere hedefe göre ayarlanır. [[K7 s. 2076]]"],
    ["Soğutmalı RFA","Steril suyla iğneyi soğutma","Kömürleşme azalabilir","Lezyon daha geniş olabilir","Termal lezyonun yayılımı yalnız iğnenin ucundaki sıcaklığa bağlı değildir, iğne kalınlığı ve ısıtma süresi de etkilidir. [[K7 s. 2076]] Soğutmalı iğne daha düşük sıcaklıkta çalışırken bile daha geniş bir lezyon oluşturabilir. [[K7 s. 2076]]"],
    ["Kriyonöroliz","Motor 2–5 Hz · Duyu 50–100 Hz","Dondurma ve çözme","En az iki çevrim · Çevrim 2 dakika","Probu doğrulamak için kullanılan motor ve duyusal uyarı frekansları ile dokuyu donduran mekanizma birbirinden ayrıdır. [[K7 s. 2076]] Uçtaki sıcaklık düşüşünü yüksek basınçlı gazın genleşmesi sağlar, analjezi haftalardan aylara uzayabilir. [[K7 s. 2076]]"]
  ],
  noroliz: [
    ["Üst karın","İntraabdominal neoplazm","Çölyak pleksus / splanknik sinir","Önce lokal anestezikle tanısal blok","Pankreas kanserinde üst karın ağrısı çölyak pleksus veya splanknik sinir nörolizine yanıt verebilir. [[K7 s. 2077]] Tanısal blok, hedeflenen yoldan taşınan ağrının ne kadar azalabileceğini ve blokla hangi işlevlerin kaybedilebileceğini değerlendirmeye yardım eder. [[K7 s. 2078]]"],
    ["Pelvis","Pelvik tümör","Lomber sempatik / hipogastrik / impar","Eyer bloğu: bağırsak–mesane bozukluğu","Pelvik tümörlerde birden fazla sempatik hedef vardır. [[K7 s. 2077]] Dirençli ağrıda eyer bloğu da rahatlatabilir ancak bu seçeneği tartışırken bağırsak ve mesane işlev bozukluğunun beklenen bir sonuç olduğu hastayla paylaşılmalıdır. [[K7 s. 2077]]"],
    ["Kosta","Ağrılı kosta metastazı","İnterkostal hedef","Yarar ve morbiditeyi birlikte değerlendir","Kosta metastazı ağrısında interkostal nöroliz yararlı olabilir. [[K7 s. 2077–2078]] Ağrının ilk anda geçmesi kalıcı başarıyı güvenceye almaz, zamanla başlangıçtaki ağrı dönebilir veya sinir hasarına bağlı yeni ağrı ortaya çıkabilir. [[K7 s. 2077]]"]
  ],
  ayrim: [
    ["Salin","Plasebo basamağı","Ağrı salinle kayboldu","Etkinin süresini sorgula","K7, kısa süreli yanıtı plasebo etkisiyle ve derin, uzun süren yanıtı psikojenik mekanizmayla ilişkilendirir. [[K7 s. 2079]] Bu yorumun gücü sınırlıdır, diferansiyel blokta hangi yolların etkilenmiş olduğunu kesin biçimde göstermek güçtür. [[K7 s. 2078]]"],
    ["Sempatik","Kan basıncı düştü","Yalnız sempatik bulgularla rahatlama","Sempatik aracılık olası","Ağrı kaybının hangi işlev değişikliğine eşlik ettiğine bakılır. [[K7 s. 2079]] Örneğin kan basıncında düşüşle ağrı geçerken iğne ucu, hafif dokunma ve motor muayene korunuyorsa sempatik katkı düşünülür. [[K7 s. 2079]]"],
    ["Somatik","Somatosensoriyel blok gelişti","İlk analjezi bu evrede","Somatik aracılık olası","Duyu muayenesindeki değişiklikten önce analjezi görülmemesi, ardından somatosensoriyel blokla birlikte ağrının geçmesi somatik yolun katkısını düşündürür. [[K7 s. 2079]] Her enjeksiyondan sonra aynı klinik işlevler yeniden değerlendirilir. [[K7 s. 2079]]"],
    ["Motor","Motor blok gelişti","Ağrılı dermatomlarda blok var","Süren ağrıda santral kaynağı düşün","Motor bloktan sonra da süren ağrıda K7 santral veya psikojenik mekanizmayı gündeme getirir. [[K7 s. 2079]] Birden çok dermatomda blok doğrulanmışken ağrı belirgin kalıyorsa sonraki bir sinir bloğunun yararlı olma olasılığı düşüktür. [[K7 s. 2080]]"]
  ],
  rehab: [
    ["Kas gerilimi","Ağrıyla artan kas gerilimi","Elektromiyografik geribildirim","Gevşeme yanıtını öğrenme","Hasta kas gerilimini izleyerek normalde istemsiz olan fizyolojik bir değişkeni düzenlemeye çalışır. [[K7 s. 2088]] Bu beceri geliştikçe ağrıyı artıran kas gerginliğine karşı gevşeme yanıtını ve baş etme becerilerini daha etkin kullanabilir. [[K7 s. 2088]]"],
    ["Akut ödem","Akut yaralanma ve ödem","Soğuk uygulama","Vazokonstriksiyonla ödem azalabilir","Sıcak ve soğuk uygulamanın ikisi de spazmı azaltabilir, seçimde ağrıya eşlik eden bulgu yol gösterir. [[K7 s. 2088]] Akut yaralanma ve ödemde soğuk özellikle etkiliyken derin kas ve eklem ağrılarında derin ısıtma yöntemleri öne çıkar. [[K7 s. 2088]]"],
    ["Hareket kısıtlılığı","Diğer egzersizler tolere edilemiyor","Su içinde egzersiz","Hareket açıklığı ve sürekli direnç","Önceki fizik tedaviden yarar görülmediğinde kullanılan yöntemler, güncel seanslar ve ev programının uygunluğu yeniden ele alınır. [[K7 s. 2088–2089]] Su içindeki hareket, başka egzersizlere katılamayan bir hastaya sürekli dirence karşı çalışırken eklem hareket açıklığını artırma olanağı sunabilir. [[K7 s. 2089]]"]
  ]
};
const ag01hOkuma = id => AG01H_DALLAR[id].map(([, , , , metin]) => '<p>'+metin+'</p>').join('');

const AG01H_DENEME = [
  {ad:'Yerleştirme', sonuc:'Posterior epidural alan', metin:'Geçici elektrotlar floroskopi eşliğinde posterior epidural alana yerleştirilir. [[K7 s. 2081–2083]] Çift elektrotlu örnekte ön-arka görüntüde sağ ve sol elektrotların ilerleyişi ayrı ayrı izlenebilir, lateral görüntü epidural girişin değerlendirilmesini sağlar. [[K7 s. 2083]]'},
  {ad:'Deneme', sonuc:'Dış üreteçle 5–7 gün', metin:'Sistem bütünüyle implante edilmeden önce dış üreteçle alınan klinik yanıt değerlendirilir. [[K7 s. 2081–2082]] Geçici elektrotla uyarım süresinin tipik aralığı beş ila yedi gündür. [[K7 s. 2081]]'},
  {ad:'İşlevsel yanıt', sonuc:'Fizik tedaviye katılım', metin:'CRPS nedeniyle fizik tedaviyi yeterince tolere edemeyen hasta deneme sırasında daha yoğun çalışabilir hale gelirse deneme uzatılabilir. [[K7 s. 2082]] Alt ekstremitedeki CRPS için fizik tedaviye katılımı kolaylaştırabilecek diğer hedef dorsal kök ganglionudur. [[K7 s. 2083]]'},
  {ad:'Kalıcı sistem', sonuc:'Olumlu yanıtta implantasyon', metin:'Deneme olumluysa dış üreteçli geçici düzenekten tamamen implante edilebilir sisteme geçilir. [[K7 s. 2081–2082]] Erken başarı uzun dönem etkinliğin değişmeyeceği anlamına gelmez, bazı hastalarda zamanla analjezik etki zayıflar. [[K7 s. 2082]]'}
];
const AG01H_RESIM = {
  tens: {giris:'Konvansiyonel TENS ağrılı dermatomdaki elektrotlara dışarıdan uyarı verir. [[K7 s. 2081]]', noktalar:[
      [125,462,'Dış üreteç','Üreteçten konvansiyonel olarak 10–30 mA, 50–80 µs genişlik ve 80–100 Hz frekansta uyarı verilir. [[K7 s. 2081]]'],
      [737,382,'Yüzey elektrodu','Elektrot ağrının hissedildiği dermatomun üzerine yerleştirilir. [[K7 s. 2081]]'],
      [891,382,'Diğer yüzey elektrodu','Konvansiyonel uygulamada deri elektrotları tipik olarak günde birkaç kez 30 dakika uyarılır. [[K7 s. 2081]]']
    ]},
  scs: {giris:'Geçici SCS elektrotları posterior epidural alana yerleştirilir. [[K7 s. 2081]]', noktalar:[
      [548,179,'Sağ elektrot','Çift elektrotlu örnekte sağ elektrodun ucu T10’un üst hizasındaki son konumundadır. [[K7 s. 2083]]'],
      [462,255,'Sol elektrot','Kitaptaki yerleştirme sırasında sol elektrot Tuohy iğnesinden epidural alana ilerletilir. [[K7 s. 2083]]'],
      [545,386,'Elektrot gövdesi','İlk denemede geçici elektrotlar dış puls üretecine bağlanır. [[K7 s. 2081]]']
    ]},
  balon: {giris:'Balonun şişirilmesi ve söndürülmesini PMMA enjeksiyonu izler. [[K7 s. 2086]]', noktalar:[
      [568,149,'Şişirilmiş balon','Kifoplastide balon trokar içinden ilerletilerek vertebra gövdesinde şişirilir. [[K7 s. 2086]]'],
      [768,415,'Trokar','Balonun geçeceği trokar perkütan yerleştirilir, yerleştirme sırasında doğrudan sinir hasarı gelişebilir. [[K7 s. 2086]]'],
      [402,176,'Vertebra gövdesi','Balon söndürüldükten sonra gövdede oluşturulan boşluğa PMMA verilir. [[K7 s. 2086]]']
    ]}
};
const ag01hResimOkuma = id => AG01H_RESIM[id].noktalar.map(([, , ad, metin]) => '<p><b>'+ad+'.</b> '+metin+'</p>').join('');
const ag01hNav = [
  ['enj','Bier ve epidural'], ['termal','Isı ve soğuk'], ['kimya','Kimyasal nöroliz'],
  ['ayir','Diferansiyel blok'], ['uyar','Nöromodülasyon'], ['kemik','Vertebra güçlendirme'],
  ['ekip','Multidisipliner tedavi'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
SAYFALAR['dersler/agri/01h'] = {
  grup:'dersler', eyebrow:'Ağrı · Bölüm 1 · Ders 01h',
  baslik:'İntravenöz rejyonal blok, nörolitik teknikler, nöromodülasyon ve multidisipliner tedavi',
  lede:'Bir blokla ağrının kaynağını nasıl sınarsınız? Geçici rahatlama hangi hastada yeni bir girişimi, hangi hastada rehabilitasyon için kazanılmış zamanı ifade eder?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${ag01hNav.map(([id,ad]) => '<button type="button" data-scroll="ag01h-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01h-enj"><h2>Ekstremitede sempatik blok, kök ağrısında epidural enjeksiyon</h2>
<p class="intro">Bier bloğu ekstremitenin sempatik innervasyonunu kesebilirken epidural steroid, basıya uğrayan sinir kökünden yayılan ağrıyı azaltmayı amaçlar. [[K7 s. 2070]]</p>
<div class="viz"><div class="viz-head"><h3>İlk epidural enjeksiyondan sonra nasıl ilerlersiniz?</h3></div><div data-viz="ag01h_epidural">${ag01hOkuma('epidural')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Bier bloğunda ilaç seçimi</h3>
<ul>
<li>İntravenöz rejyonal blokta tipik uygulama toplam 50 mL %0,5 lidokaindir. [[K7 s. 2070]]</li>
<li>Lokal anestezik tek başına kullanılabilir veya 150 µg klonidinle birleştirilebilir, bazı olgularda 15–30 mg ketorolak da eklenir. [[K7 s. 2070]]</li>
</ul>
<p>Teknik için <a href="#/dersler/klinik/23c">üst ekstremite ve Bier bloğu dersine</a> bakın.</p>
<h3>Epidural steroid hangi ağrıda işe yarar?</h3>
<p>Disk hernisinden sonra kök çevresinde inflamasyon gelişebilir ve klinik düzelme kök ödeminin çözülmesiyle ilişkili görünür. [[K7 s. 2070]] Radiküler ağrıda epidural steroid, tek başına lokal anestezikten daha etkilidir. [[K7 s. 2070]]</p>
<p>Ağrı başlangıcından sonraki ilk iki hafta içinde yarar en belirgindir, sinir basısı veya irritasyonu yoksa beklenen kazanç azdır. [[K7 s. 2070]] Enjeksiyon rahatlamayı öne çekebilir ancak uzun süreli çalışmalar üç aydan sonra kalıcı yarar göstermemiştir. [[K7 s. 2070]]</p>
<h3>Preparat, hacim ve eşlik eden ilaçlar</h3>
<ul>
<li><b>Steroid.</b> Sık kullanılan iki preparat metilprednizolon asetat ve triamsinolon diasetattır, her biri için doz 40–80 mg’dır. [[K7 s. 2071]] Deksametazonun eritrositten küçük partikülleri nedeniyle kullanımı artmaktadır, daha iri partiküllü süspansiyonların damara girmesi embolik komplikasyonlara yol açabilir. [[K7 s. 2071]]</li>
<li><b>Hacim.</b> Steroid salinle seyreltilerek veya lokal anestezikle verilebilir, lomber enjeksiyonda 6–10 mL, kaudal enjeksiyonda 10–20 mL kullanılır. [[K7 s. 2071–2072]]</li>
<li><b>Kas spazmı.</b> Belirgin spazmda lokal anestezik yararlı olabilir ve steroidin antiinflamatuvar etkisi genellikle 12–48 saatte başlayana kadar erken analjezi sağlar. [[K7 s. 2072]] Başvuruya neden olan ağrı enjeksiyondan sonra geçici olarak şiddetlenebilir. [[K7 s. 2072]]</li>
<li><b>Güvenlik.</b> Lokal anesteziğin intratekal veya subdural yayılımı bacaklarda güçsüzlük ve düşmeye yol açabilir, damar içine enjeksiyon da mümkündür. [[K7 s. 2072]] Eşzamanlı opioid ek yarar sağlamaz ve riski belirgin artırabilir. [[K7 s. 2072]]</li>
<li><b>İşlem sonu.</b> Fistül traktı ve ciltte renk değişikliğini önlemek için iğne çekilmeden önce lümende kalan steroid temizlenir. [[K7 s. 2072]] Daha yüksek dozlar veya daha sık tekrar adrenal baskılanma ve sistemik yan etki riskini artırır. [[K7 s. 2073]]</li>
</ul>
<h3>Hedefe ulaşma</h3>
<ul><li><b>Kaudal yaklaşım</b> · ${AG01H_DALLAR.yayilim[2][4]}</li></ul>
<div class="viz"><div class="viz-head"><h3>Foramende ve foramen dışında solüsyonun yayılımı</h3></div><div data-viz="ag01h_yayilim">${ag01hOkuma('yayilim')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Ön-arka şemada hareketli noktalar solüsyonun izlediği yolu gösterir. [[K7 s. 2073–2075]]</p></div>
<p>Enjeksiyon lezyon düzeyinde yapıldığında daha etkili olabilir. [[K7 s. 2072]] Çoğu uygulayıcı floroskopi kullanır ve yerleşimi radyoopak kontrast vererek doğrular. [[K7 s. 2073]]</p>
<ul>
<li><b>Transforaminal epidural enjeksiyon (TFESI).</b> Floroskopi altında iğne etkilenen kökün foramenine yöneltilir, steroid öncesi kontrastla epidural yayılım ve damar içine kaçış olmadığı kontrol edilir. [[K7 s. 2073]] Radiküler ağrıda standart interlaminar yaklaşımdan daha etkili olabilir, teknik olarak daha kolay parasagittal interlaminar yaklaşım ise benzer sonuç verebilir. [[K7 s. 2073]]</li>
<li><b>Selektif sinir kökü bloğu.</b> İğne foramene girmez ve solüsyon sinir boyunca ilerleyerek epidural alanın dışında kalır. [[K7 s. 2073]] Cerrah foraminotomi düzeyini değerlendirirken bu tanısal yanıtı görüntüleme ve klinik bulgularla birlikte kullanabilir. [[K7 s. 2073]]</li>
<li><b>Kaudal yaklaşım.</b> Önceki bel cerrahisinin bıraktığı skar lomber girişi güçleştirdiğinde kaudal yol seçilebilir, ancak değişmiş anatomi steroidin hedefe ulaşmasını da engelleyebilir. [[K7 s. 2075]] Sakral ve epidural kanalda stileli kateterle yönlendirme sonucu iyileştirebilir, S2 üzerinde tekal kese perforasyonu riski vardır. [[K7 s. 2075]]</li>
<li><b>İntratekal steroid.</b> Süspansiyondaki etilen glikol koruyucusu, istemsiz subaraknoid enjeksiyon sonrası araknoiditle ilişkilendirildiği için bu yol önerilmez. [[K7 s. 2075]]</li>
</ul>
<div class="card"><h3>Kısa vaka · Sağ radiküler ağrı</h3><p>K7’nin dejeneratif disk hastalığı örneğinde C7–T1 enjeksiyonu için Tuohy iğnesi ön-arka görüntüde orta hattın hemen sağındadır. [[K7 s. 2072]] Lateral görüntüde kontrast epidural konumu doğrular, canlı floroskopi istemsiz damar içi enjeksiyon riskini azaltmaya yardımcı olur. [[K7 s. 2074]]</p><p>Lomber örnekte kontrastı izleyen lokal anestezik ve steroid birkaç epidural düzeye ve nöral foramene yayılır. [[K7 s. 2075]]</p></div>
</section>
<section class="wrap blk ders-sec" id="ag01h-termal"><h2>Isı ve soğukla sinir iletiminin kesilmesi</h2>
<p class="intro">Radyofrekans ablasyonunda (RFA) özel iğnenin ucundaki aktif elektrottan geçen akım ısı üretir, kriyonörolizde ise doku ardışık olarak dondurulur ve çözülür. [[K7 s. 2075–2076]]</p>
<div class="viz"><div class="viz-head"><h3>Aktif uç çevresinde doku nasıl değişir?</h3></div><div data-viz="ag01h_termal">${ag01hOkuma('termal')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Lezyonun boyutu ve animasyonun hızı şematiktir. [[K7 s. 2076]]</p></div>
<h3>Radyofrekans ablasyonu</h3>
<ul>
<li><b>Konumu doğrulama.</b> İğne floroskopiyle yerleştirilir, ablasyondan önce elektrot üzerinden empedans ölçülür ve elektriksel uyarıya yanıt aranır. [[K7 s. 2076]] Motor yanıt 2 Hz, duyusal yanıt 50 Hz ile sınanır. [[K7 s. 2076]]</li>
<li><b>Lezyonun sınırı.</b> Hedefe göre elektrot 60–90 °C’de 1–3 dakika tutulur, böylece çevre dokudaki hasar sınırlanmaya çalışılır. [[K7 s. 2076]] Isı lezyonu genellikle ovaldir ve boyutunu iğne kalınlığı, uç sıcaklığı ve ısıtma süresi etkiler. [[K7 s. 2076]]</li>
<li><b>Soğutmalı ve darbeli uygulama.</b> İğneyi steril suyla soğutmak kömürleşmeyi azaltabilir ve daha düşük sıcaklıkla daha geniş lezyon oluşturabilir. [[K7 s. 2076]] Çeşitli ağrı durumlarında 42 °C’de darbeli radyofrekans da araştırılmaktadır. [[K7 s. 2076]]</li>
<li><b>Hedefler.</b> Trigeminal rizotomi ve faset eklemlerini innerve eden medial dalların rizotomisi sık uygulamalardır, dorsal kök rizotomisi ve lomber sempatektomide de RFA kullanılmıştır. [[K7 s. 2076]] Sinir rejenerasyonu nedeniyle rahatlama genellikle 3–12 ayla sınırlıdır. [[K7 s. 2076]]</li>
</ul>
<h3>Kriyonöroliz ve interkostal ağrı</h3>
<ul>
<li><b>Prob.</b> Basınçlı karbondioksit veya nitröz oksit genleşirken prob ucu hızla −50 ile −70 °C’ye soğur, prob 12–16 G kateterden geçirilir. [[K7 s. 2076]]</li>
<li><b>Uyarı ve çevrim.</b> Konum motor yanıt için 2–5 Hz ve duyu yanıtı için 50–100 Hz ile doğrulanır, genellikle en az iki adet 2 dakikalık dondurma–çözme çevrimi uygulanır. [[K7 s. 2076]]</li>
<li><b>Etki.</b> Haftalar veya aylar sürebilen kriyoanaljezi en sık periferik sinirlerde uzun süreli blok amacıyla kullanılır, özellikle torakotomi sonrası yararlı olabilir. [[K7 s. 2076]]</li>
</ul>
<p>Torakotomi ve benzeri girişimlerden sonra nöropatik ağrı sıktır. [[K7 s. 2076]] Lokal anestezikle tanısal interkostal blok kronik göğüs veya karın ağrısına hangi sinirlerin katkı verdiğini gösterebilir ve daha uzun analjezi için de kullanılabilir. [[K7 s. 2076]]</p>
<p>Başlıca interkostal blok riskleri pnömotoraks ve lokal anestezik toksisitesidir. [[K7 s. 2076]] İnterkostal nevraljide RFA palyatif yarar sağlayabilir ancak deaferantasyon ağrısına yol açabilir. [[K7 s. 2076]]</p>
<p>İlgili dersler · <a href="#/dersler/klinik/23g">Toraks duvarı blokları</a> · <a href="#/dersler/farmakoloji/11a">Lokal anestezik toksisitesi</a>.</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-kimya"><h2>Kimyasal nöroliz için hastayı ve hedefi seçmek</h2>
<p class="intro">Şiddetli ve dirençli kanser ağrısında olağan tedavi yetersiz kalırsa veya tolere edilemeyen yan etkiler yaratırsa nörolitik blok düşünülebilir. [[K7 s. 2077]] Kanser hastasında en sık yapılanlar çölyak pleksus, lomber sempatik zincir, hipogastrik pleksus ve ganglion impar bloklarıdır. [[K7 s. 2077]]</p>
<ul>${AG01H_DALLAR.noroliz.map(([ad, , , , metin]) => '<li><b>'+ad+'</b> · '+metin+'</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Subaraknoid alanda alkol ve gliserinli fenol</h3></div><div data-viz="ag01h_noroliz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Kesit şematiktir. Ok yerçekiminin yönünü gösterir. [[K7 s. 2078]]</p></div>
<p>Refrakter benign nevraljide zaman zaman, periferik damar hastalığında ise nadiren kimyasal nörolize başvurulur. [[K7 s. 2077]] Alternatif analjezi yolları önceden tartılmalıdır çünkü motor ve duyusal işlev kaybı ciddi olabilir. [[K7 s. 2077]]</p>
<p>Başlangıçta çok iyi yanıt alınsa bile hastaların çoğunda haftalar veya aylar içinde ilk ağrı dönebilir ya da yeni deaferantasyon veya santral ağrı gelişebilir. [[K7 s. 2077]]</p>
<h3>Nasıl bir hasar oluşturulur?</h3>
<p>Alkol ve fenol sinir liflerini veya ganglionları geçici olarak harap eder, visseral, duyusal ve motor lifler benzer biçimde etkilenir. [[K7 s. 2077]]</p>
<ul>
<li><b>Etil alkol, %50–100.</b> Membran fosfolipitlerini uzaklaştırır, aksonlarda ve Schwann hücrelerinde lipoproteinleri çöktürür. [[K7 s. 2077]] Enjeksiyon çok ağrılı olduğundan önce genellikle lokal anestezik verilir. [[K7 s. 2077]] Periferik sinirde seyreltilmeden, büyük hacim gereken sempatik blokta bupivakainle 1:1 karıştırılarak kullanılabilir. [[K7 s. 2077]]</li>
<li><b>Fenol, %6–12.</b> Proteinleri koagüle eder ve genellikle ağrısız uygulanır. [[K7 s. 2077]] Sulu çözeltisi %6 veya %8 olabilir, gliserol içinde de verilebilir, %12’lik çözelti radyoopak kontrastla hazırlanabilir. [[K7 s. 2077]]</li>
</ul>
<h3>Kanser ağrısında hedefler ve bedelleri</h3>
<ul>
<li>Ağrılı karın içi tümörlerde, özellikle pankreas kanserinde, çölyak pleksus veya splanknik sinir nörolizi etkili olabilir. [[K7 s. 2077]] Çölyak blokta birçok klinisyen alkolü, lomber sempatik blokta fenolü tercih eder. [[K7 s. 2078]]</li>
<li>Pelvik tümör ağrısında lomber sempatik zincir, hipogastrik pleksus ve ganglion impar hedeflenebilir. [[K7 s. 2077]] Dirençli pelvik malignite ağrısında nörolitik eyer bloğu rahatlama sağlayabilir, ancak bağırsak ve mesane işlev bozukluğu beklenir. [[K7 s. 2077]]</li>
<li>Ağrılı kosta metastazlarında interkostal nöroliz yararlı olabilir. [[K7 s. 2077–2078]] Yaşam sonu palyasyonda hipofiz adenolizi veya kordotomi de düşünülebilir. [[K7 s. 2078]]</li>
</ul>
<h3>Tanısal bloktan nörolize</h3>
<p>Önce yalnız lokal anestezikle en az bir tanısal blok yapılır, böylece sorumlu yol, beklenen analjezi ve olası işlev kaybı değerlendirilir. [[K7 s. 2078]] Nörolitik ajan verilmeden hemen önce floroskopi altında yeniden lokal anestezik uygulanır. [[K7 s. 2078]] İğne çekilmeden lümen hava veya salinle temizlenerek yüzeyel yapılar korunur. [[K7 s. 2078]]</p>
<p>Venöz tromboemboli riski yüksek kanser hastası tanısal blok için antikoagülanına ara vermiş olabilir. [[K7 s. 2078]] Nöroliz için önceden onam alınması, tanısal blok ağrıyı giderirse aynı oturumda doğrudan kimyasal nörolize geçmeyi kolaylaştırabilir. [[K7 s. 2078]]</p>
<p>Subaraknoid nörolizde çok küçük hacim (0,1 mL) kullanılır, alkol hipobarik, gliserinli fenol hiperbariktir. [[K7 s. 2078]] Hasta, solüsyonun uygun seviyeye ilerleyip dorsal boynuz çevresinde sınırlı kalmasını sağlayacak biçimde konumlandırılır. [[K7 s. 2078]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-ayir"><h2>Diferansiyel blokta yanıtı yorumlamak</h2>
<p class="intro">Somatik, sempatik ve psikojenik mekanizmaları ayırmak için önerilen diferansiyel blok seyrek kullanılır çünkü hangi liflerin gerçekten bloke edildiğini belirlemek güçtür. [[K7 s. 2078]]</p>
<div class="viz"><div class="viz-head"><h3>Ağrı hangi basamakta değişti?</h3></div><div data-viz="ag01h_ayrim">${ag01hOkuma('ayrim')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Konsantrasyon ile anatomi neyi ayırabilir?</h3>
<p>Farmakolojik yaklaşım, liflerin lokal anesteziğe farklı duyarlılık gösterebileceği varsayımına dayanır. [[K7 s. 2078]] Bildirilen duyarlılık sırası pregangliyonik sempatik B, ağrıyı taşıyan Aδ, somatosensoriyel Aβ, motor Aα ve son olarak C lifleridir. [[K7 s. 2078]]</p>
<p>Konsantrasyonu değiştirmek bazı lifleri koruyarak diğerlerinde blok sağlayabilir, ancak sempatik blok için gerekli kritik konsantrasyon kişiden kişiye değişir. [[K7 s. 2078–2079]] Lif çapına ek olarak temas süresi, ilaca maruz kalan sinir uzunluğu ve impuls sıklığı da iletim bloğunu etkiler. [[K7 s. 2079]] Bu nedenle birçok klinisyen anatomik ayırımı tercih eder. [[K7 s. 2079]]</p>
<ul>
<li><b>Sempatik hedef.</b> Baş, boyun ve kolda stellat ganglion, karında çölyak pleksus, pelviste hipogastrik pleksus, bacakta lomber paravertebral sempatik blok kullanılabilir. [[K7 s. 2079]]</li>
<li><b>Somatik hedef.</b> Selektif sinir kökü, interkostal sinir, servikal, brakiyal veya lumbosakral pleksus blokları seçilebilir. [[K7 s. 2079]]</li>
</ul>
<h3>Toraks ağrısında epidural deneme</h3>
<p>Toraksta sempatik blok tekniği ciddi pnömotoraks riski taşıyorsa diferansiyel epidural blok düşünülebilir. [[K7 s. 2079]] K7 tablosunda lidokain yerine kloroprokain kullanılabileceği de belirtilir. [[K7 s. 2080]]</p>
<div class="ag01h-dozlar">
<div class="card"><h4>Plasebo</h4><p>Salin verilerek lokal anesteziden önce ağrının nasıl değiştiği değerlendirilir. [[K7 s. 2079–2080]]</p></div>
<div class="card"><h4>Sempatolitik basamak</h4><p>Hedef sempatik liflerdir, tabloda %0,5 lidokain yer alır. [[K7 s. 2080]]</p></div>
<div class="card"><h4>Somatik basamak</h4><p>Somatik blok için verilen çözelti %1 lidokaindir. [[K7 s. 2080]]</p></div>
<div class="card"><h4>Tüm lifler</h4><p>Motor işlev de değerlendirilirken tüm lifler için belirtilen çözelti %2 lidokaindir. [[K7 s. 2079–2080]]</p></div>
</div>
<p>Her enjeksiyondan sonra ağrı, kan basıncında düşme gibi sempatik bulgular, iğne ucu ve hafif dokunma duyusu ile motor işlev birlikte değerlendirilir. [[K7 s. 2079]]</p>
<ul>
<li>Salin sonrası derin ve uzun rahatlamayı kitap psikojenik bir bileşenle, kısa rahatlamayı plasebo etkisiyle ilişkilendirir, tekniğin yorumlanması tartışmalıdır. [[K7 s. 2078–2079]]</li>
<li>Analjezi yalnız sempatik bulgularla çakışıyorsa sempatik aracılık, ilk kez somatosensoriyel blokla gelişiyorsa somatik aracılık olasıdır. [[K7 s. 2079]] Motor blok gelişmesine rağmen süren ağrı supraspinal veya psikojenik kökeni düşündürebilir. [[K7 s. 2079]]</li>
<li>Nöraksiyel girişim risklerine hipotansiyon ve T1–T4 kardiyak akseleratör liflerinin blokajı eklenir, bu nedenle seviye T5 dermatomunu aşmamalıdır. [[K7 s. 2080]] Kateter yerleştirildikten sonra enjeksiyonlar ve işlemin geri kalanı monitörizasyon altında sürdürülür. [[K7 s. 2080]]</li>
</ul>
<h3>Karın ağrısında bir başka yol</h3>
<p>Ağrılı bölgenin birçok dermatomu bloke olduğu halde belirgin ağrı sürüyorsa ağırlıklı santral ağrı düşünülebilir ve yeni bir sinir bloğunun yarar olasılığı düşüktür. [[K7 s. 2080]]</p>
<p>Ön karın duvarı kaynaklı ağrı düşünülüyorsa ultrason eşliğinde transversus abdominis plan (TAP) bloğu kısa veya uzun rahatlama sağlayabilir ve diferansiyel epidural bloğa alternatif olabilir. [[K7 s. 2080]] <a href="#/dersler/klinik/23h">Karın duvarı blokları</a></p>
<p>TAP bloğuna yanıtsız ağrı visseral veya santral kaynaklı olabilir. [[K7 s. 2080]] Visseral ağrı çölyak ya da splanknik bloğa ve ardından splanknik RFA veya kimyasal nörolize yanıt verebilir, baskın santral ağrıda danışmanlık ve biyogeribildirim içeren multidisipliner tedavi yararlı olabilir. [[K7 s. 2080]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-uyar"><h2>Nöromodülasyon: uyarı nerede verilir?</h2>
<p class="intro">Akut ve kronik ağrıda elektriksel uyarı deri üzerinden, epidural elektrotlarla veya merkezi sinir sistemine yerleştirilen elektrotlarla analjezi sağlayabilir. [[K7 s. 2080]]</p>
<div class="viz"><div class="viz-head"><h3>Deri üzerinden uyarım · Üreteci ve elektrotları bulun</h3></div><div data-viz="ag01h_tens">${ag01hResimOkuma('tens')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Transkütan elektriksel sinir stimülasyonu (TENS)</h3>
<p>Hafif ve orta şiddette akut ağrıda, kronik bel ağrısında, artritte ve nöropatik ağrıda TENS’in yeri olabilir. [[K7 s. 2081]] Kapı kontrolü kuramına göre büyük epikritik afferentlerden gelen girdi, küçük ağrı liflerinden gelen girdiyle yarışır. [[K7 s. 2081]] Alternatif açıklama, hızlı uyarının küçük ağrı afferentlerinde iletimi bloke etmesidir. [[K7 s. 2081]]</p>
<ul>
<li><b>Konvansiyonel TENS.</b> Elektrotlar ağrılı dermatomun üzerine yerleştirilir ve üreteçten aralıklı olarak doğru akım verilir, tipik uygulama günde birkaç kez 30 dakikadır. [[K7 s. 2081]] Akım 10–30 mA, darbe genişliği 50–80 µs, frekans 80–100 Hz’dir. [[K7 s. 2081]]</li>
<li><b>Düşük frekanslı TENS.</b> Konvansiyonel tedaviye dirençli bazı hastalar akupunktur benzeri uyarıya yanıt verir, darbe genişliği 200 µs’yi aşar, frekans 10 Hz’nin altında ve süre 5–15 dakikadır. [[K7 s. 2081]] Konvansiyonel uygulamadan farklı olarak etkisini nalokson kısmen geri çevirebilir, bu da endojen opioidlerin rolünü düşündürür. [[K7 s. 2081]]</li>
</ul>
<div class="viz"><div class="viz-head"><h3>Posterior epidural alandaki uyarım elektrotları</h3></div><div data-viz="ag01h_scs">${ag01hResimOkuma('scs')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Omurilik stimülasyonu (SCS)</h3>
<ul>${AG01H_DENEME.slice(0,2).map(adim => '<li>'+adim.metin+'</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Denemeden implantasyona</h3></div><div data-viz="ag01h_deneme">${AG01H_DENEME.map(adim => '<p>'+adim.metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p>Dorsal kolon stimülasyonu adı, analjezinin bu kolonlardaki büyük Aβ liflerinin doğrudan uyarılmasına bağlandığı açıklamadan gelir. [[K7 s. 2081]] Denemede posterior epidural alana geçici elektrotlar yerleştirilip dış puls üretecine bağlanır ve yarar 5–7 gün izlenir. [[K7 s. 2081]]</p>
<p>Kompleks rejyonal ağrı sendromunda (CRPS) hasta daha yoğun fizik tedaviyi tolere edebiliyorsa deneme uzatılabilir. [[K7 s. 2081–2082]] Olumlu yanıtta tümüyle implante edilen sisteme geçilir, bazı hastalarda etkinlik zamanla azalır. [[K7 s. 2082]]</p>
<ul>
<li><b>Nöropatik ve segmental ağrı.</b> Sempatik aracılı ağrı, lokalize segmental ağrılı omurilik lezyonu, fantom ekstremite ağrısı, adezif araknoidit ve periferik nöropatilerde SCS etkili olabilir. [[K7 s. 2081]]</li>
<li><b>Diğer olası yararlanıcılar.</b> Periferik damar hastalığına bağlı iskemik bacak ağrısı, torakotomi sonrası ağrı, interkostal veya postherpetik nevralji, anjina ve abdominal ya da pelvik visseral ağrı bu gruptadır. [[K7 s. 2081]]</li>
<li><b>Bel cerrahisi sonrası.</b> Ameliyata rağmen süren ağrı genellikle nosiseptif ve nöropatik bileşenler içerir, bu hastalar da SCS’den yarar görebilir. [[K7 s. 2081]]</li>
<li><b>Görüntüde yön.</b> Floroskopik yerleştirme örneğinde sağ elektrot T10’un üst hizasına ulaşırken soldaki elektrot Tuohy iğnesinden ilerler, lateral görüntü epidural girişi gösterir. [[K7 s. 2082–2083]]</li>
</ul>
<h3>Dorsal kök ganglionu, periferik sinir ve beyin</h3>
<ul>
<li><b>Dorsal kök ganglionu (DRG).</b> Alt ekstremite CRPS’sinde SCS’ye etkili bir alternatif olabilir ve fizik tedavi toleransını artırabilir. [[K7 s. 2083]] K7 örneğinde sağ T11 ve iki taraflı T12 uyarılır, Tuohy iğnesi karşı foramenden çıkan elektrodun bir alt düzeyinde lateral epidural alana girer. [[K7 s. 2084]] SCS ve DRG uyarımında enfeksiyon, elektrot göçü ve kırılması görülebilir. [[K7 s. 2084]]</li>
<li><b>Periferik sinir stimülasyonu (PNS).</b> Elektrot hasarlı sinirin yakınına ultrasonla ya da ultrasonsuz perkütan yoldan veya cerrahide doğrudan görüşle yerleştirilir. [[K7 s. 2084]] Daha az invaziv, takılıp çıkarılabilen elektrotların harici puls üreteciyle kullanılması yöntemin kullanım alanını genişletmiştir. [[K7 s. 2084]]</li>
<li><b>Oksipital sinir.</b> Oksipital nevralji ve migren baş ağrısında uyarım yararlı olabilir. [[K7 s. 2084]] Kitaptaki ön-arka görüntüde sağ elektrot ense sırtının altındadır, sol elektrot introdüser iğneden ilerletilir. [[K7 s. 2085]]</li>
<li><b>Derin beyin stimülasyonu (DBS).</b> Dirençli kanser ağrısı ve dirençli malign olmayan nöropatik ağrıda kullanılır. [[K7 s. 2085]] Nosiseptif ağrıda, genellikle kanser veya kronik bel ağrısı olanlarda, stereotaktik hedef periakuaduktal ve periventriküler gri cevherdir. [[K7 s. 2085]]</li>
<li><b>Talamik hedef ve risk.</b> Nöropatik ağrıda sıklıkla talamusun ventral posterolateral ve ventral posteromedial çekirdekleri seçilir. [[K7 s. 2085]] DBS hareket bozukluklarında, baş ağrısında ve nöropsikiyatrik hastalıklarda da yarar sağlayabilir, en ciddi komplikasyonları intrakraniyal kanama ve enfeksiyondur. [[K7 s. 2085]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01h-kemik"><h2>Vertebral güçlendirme: çimento nereye verilir?</h2>
<p class="intro">Patolojik veya osteoporotik vertebra kompresyon kırığında polimetilmetakrilat (PMMA) çimento ile vertebra güçlendirme yararlı olabilir. [[K7 s. 2086]]</p>
<div class="viz"><div class="viz-head"><h3>Kifoplasti · Çimento verilmeden önceki evre</h3></div><div data-viz="ag01h_balon">${ag01hResimOkuma('balon')}</div><p class="viz-cap" aria-live="polite"></p></div>
<ul>
<li><b>Vertebroplasti.</b> Hedefe yerleştirilen trokar iğnesinden doğrudan çimento enjekte edilir. [[K7 s. 2086]]</li>
<li><b>Kifoplasti.</b> Perkütan trokardan ilerletilen balon vertebra gövdesinde şişirilir, söndürüldükten sonra oluşan boşluğa çimento verilir. [[K7 s. 2086]] Kitaptaki ön-arka ve lateral örneklerde L2’de şişirilmiş balonlar, L3’te ise önceki çift taraflı balon işleminin boşluğunda PMMA görülür. [[K7 s. 2086]]</li>
<li><b>Kiva.</b> Yeni kompresyon kırığından sonra vertebra yüksekliğini artırmak için gövdeye bir spiral ilerletilir, spiral üzerinden polietereterketon (PEEK) implant yerleştirilebilir. [[K7 s. 2086]] İmplant için spiralin uygun genişliğe ulaştığı ön-arka görüntüde izlenir, lateral görüntü boşluk oluşumunu gösterir ve ardından implant içine PMMA verilebilir. [[K7 s. 2086–2087]]</li>
<li><b>Sakroplasti.</b> Sakral yetmezlik kırığında çimento kırığın stabilizasyonuna yardımcı olabilir. [[K7 s. 2086]]</li>
</ul>
<p>Ön-arka ve lateral floroskopi çimentonun uygun yere verilmesini kolaylaştırır. [[K7 s. 2086]] Trokarla doğrudan sinir hasarı, kanama, çimentonun kemik dışına kaçışı ve embolik olaylar olası komplikasyonlardır. [[K7 s. 2086]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-ekip"><h2>Multidisipliner tedavide hedef ve yöntem</h2>
<p class="intro">Ağrıyla baş etme becerileri bireysel olarak veya grup içinde öğretilebilir, kronik ağrı rehabilitasyonunun her programında egzersiz yer almalıdır. [[K7 s. 2087–2088]]</p>
<ul>${AG01H_DALLAR.rehab.map(([ad, , , , metin]) => '<li><b>'+ad+'</b> · '+metin+'</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Sıcak ve soğuk uygulamada damar yanıtı</h3></div><div data-viz="ag01h_rehab"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Damar çapı ve akım hızı şematik gösterilmiştir. [[K7 s. 2088]]</p></div>
<h3>Psikolojik girişimler</h3>
<ul>
<li><b>Bilişsel tedavi.</b> Hastanın ağrıya ilişkin tutumu ağrıyı algılayışını etkileyebilir, uyumu bozan tutumlar ıstırabı ve işlev kaybını artırır. [[K7 s. 2087]] Dikkati başka yöne çevirme ve imgeleme sık öğretilen baş etme becerileridir. [[K7 s. 2087]]</li>
<li><b>Davranışçı (edimsel) tedavi.</b> Bu yaklaşım, kronik ağrı davranışının kendi sonuçlarıyla biçimlendiğini kabul eder. [[K7 s. 2087]] Kitap, eşin gösterdiği ilgiyi ağrı davranışını sürdürebilen olumlu pekiştirmeye örnek verir. [[K7 s. 2087]] Terapist aile ve sağlık ekibiyle birlikte, kitabın olumsuz pekiştirme olarak tanımladığı ağrıyı azaltıcı sonuçları destekler ve ağrı davranışını güçlendiren olumlu pekiştireçleri azaltmaya çalışır. [[K7 s. 2087]]</li>
<li><b>Gevşeme.</b> Ağrıya eşlik eden uyarılmışlık ve artmış sempatik tonus yanıtını değiştirmek öğretilir, en sık kullanılan yöntem ilerleyici kas gevşetmedir. [[K7 s. 2088]]</li>
<li><b>Biyogeribildirim.</b> Hasta istemsiz bir fizyolojik değişkeni izleyerek düzenlemeyi öğrenir, beceri geliştikçe gevşeme yanıtı oluşturabilir ve ağrıyı artıran kas gerilimini azaltabilir. [[K7 s. 2088]] En sık izlenen değişkenler elektromiyografiyle kas gerilimi ve termal geribildirimle sıcaklıktır. [[K7 s. 2088]]</li>
<li><b>Hipnoz.</b> Biyogeribildirimle yakın ilişkili bu yöntemde başka duyumlara odaklanma, ağrıyı başka yerde hissetme ve imgeleme yoluyla ağrılı deneyimden uzaklaşma öğretilir. [[K7 s. 2088]] Etkinlik kişiden kişiye belirgin değişir, gevşeme tekniklerinden en çok kronik baş ağrısı ve kas-iskelet hastalıkları olanlar yararlanır. [[K7 s. 2088]]</li>
</ul>
<h3>Fizik tedavide ısı, soğuk ve hareket</h3>
<p>Sıcak ve soğuk kas spazmını hafifleterek analjezi sağlayabilir, bu etkiyi kapı kontrolü kuramı kısmen açıklayabilir. [[K7 s. 2088]] Sıcak eklem sertliğini azaltır ve kan akımını artırır, soğuk vazokonstriksiyonla doku ödemini azaltabilir. [[K7 s. 2088]]</p>
<ul>
<li><b>Yüzeyel ısı.</b> Kitap sıcak paketleri, parafin banyosunu ve fluidoterapiyi temasla ısıtma başlığında, hidroterapiyi konveksiyon, kızılötesi ışını ise radyasyon örneği olarak verir. [[K7 s. 2088]]</li>
<li><b>Derin ısı.</b> Ultrason, kısa dalga ve mikrodalga diatermi derin eklem ve kas kaynaklı ağrılarda daha etkilidir. [[K7 s. 2088]]</li>
<li><b>Soğuk.</b> Akut yaralanma ve ödeme bağlı ağrıda özellikle etkilidir ve spazmı giderebilir. [[K7 s. 2088]] Soğuk paket, buz masajı ya da etil klorür veya florometan içeren soğutucu sprey kullanılabilir. [[K7 s. 2088]]</li>
<li><b>Kademeli egzersiz.</b> Ağrıya ve işlev kaybına katkıda bulunan eklem sertliği, kas atrofisi ve kontraktürleri önler. [[K7 s. 2088]] Lomber disk yer değiştirmesinde McKenzie egzersizleri özellikle yararlıdır. [[K7 s. 2088]]</li>
<li><b>Önceki fizik tedavi yararsız bulunduysa.</b> Geçmişteki yöntemin etkisi, mevcut seansların hastaya uygunluğu ve ev egzersiz programı birlikte değerlendirilir. [[K7 s. 2088–2089]] Diğer tedavileri tolere edemeyenlerde su içi tedavi, hareket açıklığını artırması ve sürekli direnç sağlaması sayesinde özellikle yararlı olabilir. [[K7 s. 2089]]</li>
</ul>
<h3>Akupunktur</h3>
<p>Kronik kas-iskelet ağrısı ve baş ağrısında tamamlayıcı bir seçenek olabilir. [[K7 s. 2089]] İğneler meridyenlerle tanımlanan özgül noktalara batırılıp döndürülerek veya hafif elektrik akımıyla uyarılır, giriş noktalarının klasik sinir anatomisiyle ilişkisi belirgin değildir. [[K7 s. 2089]]</p>
<p>Etki mekanizması ve tedavideki yeri tartışmalıdır, bazı çalışmalarda naloksonun etkiyi antagonize edebilmesi endojen opioid salımını düşündürür. [[K7 s. 2089]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01h-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01h-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01h-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01h-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><h3>Alt ekstremitede CRPS</h3><p>Alt ekstremitesinde kompleks rejyonal ağrı sendromu olan bir hastada ağrı, yoğun fizik tedaviyi sınırlıyor. [[K7 s. 2081–2083]] Hangi uyarım yöntemlerini tartışırsınız? Denemedeki klinik kazanımı nasıl kullanırsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Sempatik aracılı nöropatik ağrı omurilik stimülasyonuna yanıt verebilir. [[K7 s. 2081]]</li>
<li>Önce posterior epidural elektrotları dış puls üretecine bağlayarak 5–7 günlük denemede etkinliği değerlendirin. [[K7 s. 2081]]</li>
<li>Hastanın daha yoğun fizik tedaviye katılabilmesi denemeyi uzatma gerekçesi olabilir. [[K7 s. 2082]]</li>
<li>Olumlu yanıtta tümüyle implante edilebilir sistemi tartışın, etkinlik zamanla azalabilir. [[K7 s. 2082]]</li>
<li>Alt ekstremite CRPS’sinde dorsal kök ganglionu uyarımı da fizik tedavi toleransını artırabilir. [[K7 s. 2083]] Her iki yöntemde enfeksiyon, elektrot göçü ve kırılma olasılığını açıklayın. [[K7 s. 2084]]</li>
</ol><div class="note"><b>Çizin / Anlatın.</b> Geçici posterior epidural elektrottan dış üretece bağlantıyı çizin ve olumlu denemeden kalıcı sisteme geçişi anlatın. [[K7 s. 2081–2082]]</div>
<div class="note plain"><b>Ek sorular.</b> Hasarlı bir periferik sinir hedeflense elektrot nereye yerleştirilir? [[K7 s. 2084]] Diğer egzersizleri tolere edemeyen hastada su içi tedavinin iki avantajı nedir? [[K7 s. 2089]]</div></section>
<section class="wrap blk ders-sec" id="ag01h-ozet"><h2>Özet</h2><ul class="ozet">
<li>Epidural steroid uygulamasında hasta seçimi kök irritasyonu veya basısına, tekrar kararı ise ilk enjeksiyona verilen yanıtın süresine dayanır. [[K7 s. 2070–2073]]</li>
<li>Termal ablasyon ve kriyonörolizde konum, doku lezyonu oluşturulmadan önce motor ve duyusal uyarıyla sınanabilir. [[K7 s. 2076]]</li>
<li>Kimyasal nörolizden önce tanısal blok hem analjezi beklentisini hem olası işlev kaybını değerlendirme fırsatıdır. [[K7 s. 2078]]</li>
<li>Yeterli dermatomal bloğa rağmen süren ağrı santral bir mekanizmayı düşündürebilir. [[K7 s. 2080]]</li>
<li>Omurilik uyarımı denemesinde ağrının fizik tedaviye katılımı ne ölçüde sınırladığı da önem taşır. [[K7 s. 2081–2082]]</li>
<li>Vertebral güçlendirmede çimentonun dağılımı ön-arka ve lateral görüntülerle izlenir. [[K7 s. 2086]]</li>
<li>Kronik ağrıda baş etme becerileri ile kademeli egzersiz rehabilitasyonu tamamlar. [[K7 s. 2087–2088]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01h"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/agri/01g">← Medial dal, transsakral, pudendal ve sempatik bloklar</a><a href="#/dersler/agri">İçindekiler →</a></nav></section>`
};
