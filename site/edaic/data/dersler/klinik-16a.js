VERI.sorular = VERI.sorular || {};
VERI.sorular['kl16a-1'] = {
  no:1, kok:'Laringeal endoskopide hava yolu ve ventilasyonu değerlendirin.', kagit:'Paper B · Klinik anestezi', kaynak:'[[K7 s. 1469–1471]]',
  onermeler:[
    {t:'Trakeostomi, cerrahi manipülasyona bağlı intraoperatif tıkanmayı önler.',d:false,n:'Trakeostomiden sonra da manipülasyon, yabancı cisim veya kanama hava yolunu tıkayabilir. [[K7 s. 1469]]'},
    {t:'Mikrolaringeal tüpün uzunluğu erişkin tüpünün uzunluğuna karşılık gelir.',d:true,n:'Dar lümenine karşın erişkin uzunluğundadır ve yüksek hacimli, düşük basınçlı bir kafı vardır. [[K7 s. 1470]]'},
    {t:'Aralıklı apnede cerrahiye ayrılan süreyi oksijen satürasyonunun seyri belirler.',d:true,n:'Apne genellikle 2–3 dakika sürer ve süre puls oksimetreyle izlenen satürasyona göre ayarlanır. [[K7 s. 1471]]'},
    {t:'Manuel jet ventilasyonunda ekspirasyon aktif basınçla sağlanır.',d:false,n:'Ekspirasyon pasiftir ve gazın çıkması için yeterli süre bırakılır. [[K7 s. 1471]]'},
    {t:'Jet ventilasyonunda kapnografi ekspirasyon sonu karbondioksiti güvenilir biçimde ölçer.',d:false,n:'Alveoler gazın sürekli ve belirgin seyrelmesi ölçümün doğruluğunu bozar. [[K7 s. 1471]]'}
  ]
};
VERI.sorular['kl16a-2'] = {
  no:2, kok:'Hava yolu lazeriyle ilgili önermeleri değerlendirin.', kagit:'Paper B · Klinik anestezi', kaynak:'[[K7 s. 1472–1475]]',
  onermeler:[
    {t:'CO₂ lazerinin doku etkisi YAG lazerine göre daha yüzeyseldir.',d:true,n:'CO₂ lazerinin daha uzun dalga boyunda su tarafından emilim daha fazladır. [[K7 s. 1472]]'},
    {t:'Tüpe sarılan metal bant kafı da korur.',d:false,n:'Bant kafı korumaz ve yapışkanı tutuşabilir. [[K7 s. 1474]]'},
    {t:'Kaftaki serum fizyolojiğe metilen mavisi eklemek kaf yırtılmasını fark etmeyi kolaylaştırabilir.',d:true,n:'Bazı uygulayıcılar kaçağı görünür kılmak için kaf sıvısını boyar. [[K7 s. 1474]]'},
    {t:'Nitröz oksit yanmayı destekler.',d:true,n:'Hava yolu lazeri sırasında nitröz oksit kullanılmaz. [[K7 s. 1474]]'},
    {t:'Bronş lavajı yangın sonrasında her hastada zorunludur.',d:false,n:'Kitap bronş lavajı ve steroidleri değerlendirmeyi önerir. [[K7 s. 1475]]'}
  ]
};
VERI.sorular['kl16a-3'] = {
  no:3, kok:'Burun ve sinüs cerrahisinin perioperatif yönetimini değerlendirin.', kagit:'Paper B · Klinik anestezi', kaynak:'[[K7 s. 1475–1477]]',
  onermeler:[
    {t:'Nazal polip ve aspirin alerjisi öyküsü birlikteyse ketorolak postoperatif analjeziye uygundur.',d:false,n:'Bu hastalarda ketorolak dahil nonsteroid antiinflamatuvar ilaçlardan kaçınılır. [[K7 s. 1475]]'},
    {t:'İntranazal kokain için belirtilen en yüksek doz 3 mg/kg’dır.',d:true,n:'Kokain burun mukozasından hızla emilir ve sistemik kan düzeyi 30 dakikada tepeye ulaşır. [[K7 s. 1476]]'},
    {t:'Nazal girişimden önce topikal lokal anesteziğe en az 10 dakika süre tanınır.',d:true,n:'İlaç emdirilmiş gaz veya pamuk uçlu aplikatör enstrümantasyondan önce en az 10 dakika yerinde kalır. [[K7 s. 1476]]'},
    {t:'Sinüs diseksiyonu sırasında cerrah göz hareketini kontrol etmek isteyebilir.',d:true,n:'Orbita yakın olduğundan cerrah aralıklı gözlem isteyebilir, gözler o ana kadar korunur. [[K7 s. 1476–1477]]'},
    {t:'Ekstübasyonda ıkınma venöz basıncı artırarak kanamayı artırabilir.',d:true,n:'Öksürme ve ıkınma postoperatif kanamayı artırır. [[K7 s. 1477]]'}
  ]
};

const KL16A_METIN = {
  karar:[
    'Yüz maskesi veya laringeal maskeyle pozitif basınçlı ventilasyon mümkün mü? [[K7 s. 1469]] Doğrudan ya da video laringoskopiyle entübasyon mümkün mü? [[K7 s. 1469]] Her ikisi de olası görünüyorsa cerrahi görüşü ve işlem boyunca gereken ventilasyonu cerrahla birlikte planlayın. [[K7 s. 1468–1471]]',
    'Maskeyle ventilasyon olası görünmüyorsa, entübasyonun mümkün görünmesi tek başına yeterli güvence sağlamaz. [[K7 s. 1469]] İndüksiyon öncesinde hava yolunu alternatif bir yolla güvenceye alın. [[K7 s. 1469]]',
    'Doğrudan veya video laringoskopiyle entübasyon olası görünmüyorsa, maskeyle ventilasyon beklense bile indüksiyondan önce alternatif yol seçin. [[K7 s. 1469]] Seçenekler uyanık fiberoptik entübasyon ve lokal anestezi altında trakeostomidir. [[K7 s. 1469]]',
    'Maskeyle pozitif basınçlı ventilasyonun da standart laringoskopiyle entübasyonun da mümkün görünmediği durumda cerrahla alternatif hava yolunu indüksiyondan önce planlayın. [[K7 s. 1468–1469]] Uyanık yaklaşım için hastanın iş birliğini değerlendirin ve acil trakeostomiyi yapabilecek personel ile uygun malzemenin hemen hazır olduğunu doğrulayın. [[K7 s. 1467–1469]]'
  ],
  mlt:[
    'Tüpün ince gövdesini ve cerrahın çalışacağı larinks düzeyinden geçen kısmı izleyin. [[K7 s. 1470–1471]] Bu tüp standart küçük çaplı bir pediatrik tüpten daha uzundur, böylece erişkin trakeasında kullanılabilir. [[K7 s. 1470]] Aynı çaptaki standart tüpe göre kompresyona daha dirençlidir. [[K7 s. 1470]]',
    'Gövdeye göre geniş görünen kaf, yüksek hacimli ve düşük basınçlıdır. [[K7 s. 1470]] Erişkinde aynı çapta standart bir çocuk tüpü kullanıldığında küçük hacimli kafın trakea mukozasına uyguladığı basınç artar. [[K7 s. 1470]]',
    'Tüp yerindeyken buradan pozitif basınçlı ventilasyon ve inhalasyon anestezisi uygulanabilir, ekspirasyon sonu CO₂ kesintisiz izlenebilir. [[K7 s. 1470–1471]] Cerrahın posterior komissürü veya vokal kordları görmesi gerektiğinde dar tüpün kendisi bile görüş alanını kapatabilir. [[K7 s. 1471]]'
  ],
  zaman:[
    'Lokal anestezik emdirilmiş tampon septuma ve lateral duvara temas ettiğinde hedef, anterior etmoidal ve sfenopalatin sinirlerin taşıdığı duyuyu engellemektir. [[K7 s. 1476]] Kokain tercih edilirse aynı uygulama mukozada hem anestezi hem vazokonstriksiyon sağlar. [[K7 s. 1476]]',
    'Aletle çalışmak için topikal uygulamanın üzerinden en az 10 dakika geçmesi beklenir. [[K7 s. 1476]] Bekleme süresinin dolması her hastada yeterli blok oluştuğunu göstermez, submukozal lokal anestezik desteğine sıklıkla ihtiyaç duyulur. [[K7 s. 1476]]',
    'Kokain kullanıldığında 30 dakika, ilacın sistemik kan düzeyinin tepeye ulaştığı zamandır. [[K7 s. 1476]] Bu zaman noktası kardiyovasküler yan etkilerle ilişkili hızlı mukozal emilimi anlatır, aletle girişimden önce beklenen süre farklıdır. [[K7 s. 1476]]'
  ],
  dolasim:[
    'Laringoskopi ve cerrahi girişim sırasında uyarı birden yoğunlaşır. [[K7 s. 1471–1472]] Anestezi derinliği değişmeden bırakıldığında bu dönem basınç yükselmesiyle kendini gösterebilir. [[K7 s. 1472]] Uyarının ne zaman başlayacağını cerrahla konuşmak, kısa etkili desteği gereksinim doğduğu zamana denk getirmeye yardım eder. [[K7 s. 1468]] [[K7 s. 1472]]',
    'İki laringoskopi arasındaki sakin dönemde cerrahi uyarı çok az olabilir. [[K7 s. 1471–1472]] En yoğun uyarı için gereken anestezi düzeyi değişmeden sürerse bir sonraki sorun hipotansiyon olabilir. [[K7 s. 1472]] Kitabın önerdiği yaklaşım, ılımlı bir temel düzey üzerine yoğun uyarı döneminde kısa etkili destek eklemektir. [[K7 s. 1472]]'
  ],
  jet:[
    'Laringoskopun yan portundan 30–50 psi basınçla verilen oksijen jeti glottisten geçer. [[K7 s. 1471]] İnspirasyonun 1–2 saniyesi içinde jet çevredeki oda havasını da sürükler ve akciğerlere oksijen ile hava karışımı ulaşır (Venturi etkisi). [[K7 s. 1471]]',
    'Jet kesilince 4–6 saniyelik pasif ekspirasyona zaman tanınır. [[K7 s. 1471]] Göğüs duvarı hareketini izleyin. [[K7 s. 1467]] [[K7 s. 1471]] Gaz çıkışına yeterli zaman tanınmaması hava hapsine ve barotravmaya yol açabilir. [[K7 s. 1471]]'
  ],
  jet_res:[
    'Süspansiyon laringoskopunun yan portundan verilen yüksek basınçlı O₂ jeti, tüpün cerrahi görüşü engellediği durumlarda seçenektir. [[K7 s. 1471]]'
  ],
  isik:[
    'CO₂ lazerinin dalga boyu 10.600 nm’dir. [[K7 s. 1472]] Daha uzun dalga boyu suda daha fazla emilir ve dokuya daha az girer, dolayısıyla etki daha sınırlı ve yüzeyseldir. [[K7 s. 1472]]',
    'İtriyum-alüminyum-granat (YAG) lazerinde dalga boyu 1064 veya 1320 nm’dir. [[K7 s. 1472]] CO₂ lazerine göre suda daha az emilen ışın dokuda daha derine ulaşır. [[K7 s. 1472]]'
  ],
  tup:[
    'Esnek paslanmaz çelik gövde lazer darbesiyle tutuşmaya görece dirençlidir. [[K7 s. 1473]] Metal gövde ısıyı iletebilir ve ışını yansıtabilir. [[K7 s. 1473]]',
    'Proksimal kafı serum fizyolojikle doldurmak ısı enerjisinin emilmesine yardım eder. [[K7 s. 1473]] Bazı uygulayıcılar kaf yırtıldığında sızıntıyı görmek için serum fizyolojiğe metilen mavisi ekler. [[K7 s. 1474]]',
    'Proksimal kaf lazerle delinip sıvısını kaybettiğinde distal kaf hava yolunda sızdırmazlığı sürdürür. [[K7 s. 1473]] İyi oturan kaf farinksteki oksijen konsantrasyonunu sınırlamaya yardım eder. [[K7 s. 1474]]'
  ],
  yangin:[
    'Ventilasyonu hemen durdurun ve yanan tüpü hava yolundan çıkarın. [[K7 s. 1475]] Tüp dışında yanan malzeme varsa onu da uzaklaştırın. [[K7 s. 1475]]',
    'Anestezi cihazında hava ve oksijen akımını hemen kesin ve devreyi cihazdan ayırın. [[K7 s. 1475]]',
    'Çıkarılan tüpü suya daldırın. [[K7 s. 1475]] Hava yolundaki yangın serum fizyolojikle söndürülebilir. [[K7 s. 1475]]',
    'Yüz maskesiyle ventilasyonu yeniden sağlayın, ardından hastayı yeniden entübe edin. [[K7 s. 1475]]',
    'Hava yolunu inceleyin ve yabancı cisim parçalarının tümünün çıkarıldığından emin olun. [[K7 s. 1475]] Hasarı bronkoskopi, seri akciğer grafileri ve arter kan gazlarıyla değerlendirin. [[K7 s. 1475]]',
    'Hasar değerlendirmesinden sonra bronş lavajı ve steroid tedavisinin gerekip gerekmediğini değerlendirin. [[K7 s. 1475]]'
  ],
  sinus:[
    'Sinüslerle orbita arasındaki yakın komşuluk nedeniyle endoskopik girişim sırasında orbita duvarında kırık oluşabilir. [[K7 s. 1477]]',
    'Etmoid hücrelerin orbitaya komşuluğu, cerrahın diseksiyon sırasında neden göz hareketlerini kontrol etmek isteyebileceğini gösterir. [[K7 s. 1476–1477]]',
    'Maksiller sinüs orbitanın altındadır. [[K7 s. 1477]] Maksiller sinüsün açılması (Caldwell–Luc) bu bölgede yapılan ameliyatlardan biridir. [[K7 s. 1475]]'
  ]
};
const kl16aSekil = (ad, baslik) => `<figure class="viz kl16a-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl16a_${ad}">${KL16A_METIN[ad].map(m => '<p>'+m+'</p>').join('')}</div><figcaption class="viz-cap" aria-live="polite"></figcaption></figure>`;
const kl16aNav = [['plan','Hava yolu kararı'],['vent','Ventilasyon'],['isik','Lazer ve doku'],['tup','Tüp ve kaflar'],['yangin','Yangın'],['sinus','Burun ve sinüs'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];

SAYFALAR['dersler/klinik/16a'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 16 · Ders 16a', baslik:'Hava yolu endoskopisi, lazer güvenliği ve burun–sinüs cerrahisi',
  lede:'Cerrahın görmesi gereken alanı nasıl açık tutarsınız? Aynı hava yolunda oksijen verirken lazer kullanılacaksa planınız nasıl değişir? [[K7 s. 1469–1474]]',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${kl16aNav.map(([id,ad])=>`<button type="button" data-scroll="kl16a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl16a-plan"><h2>İndüksiyondan önce iki ayrı karar</h2>
<p class="intro">Hava yolunun içinde veya hemen yanında çalışan cerrahla anestezist, özellikle anatomi bozulmuşsa, hava yolunu nasıl açacaklarını, sürdüreceklerini ve koruyacaklarını birlikte planlar. [[K7 s. 1468–1469]]</p>
${kl16aSekil('karar','Ventilasyon ve entübasyon olasılığını ayrı değerlendirin')}
<p>Endoskopi tanısal veya cerrahi laringoskopiyi, ameliyat mikroskobuyla yapılan mikrolaringoskopiyi, özofagoskopiyi ve bronkoskopiyi kapsar. [[K7 s. 1469]] Bu girişimlere lazer cerrahisi eşlik edebilir. [[K7 s. 1469]]</p>
<h3>Öykü ve inceleme kararı nasıl değiştirir?</h3>
<ul><li><b>Başvuru yakınması.</b> Ses bozukluğu, özellikle ses kısıklığı, stridor veya hemoptizi üst hava yolunun endoskopik incelemesine götürebilir. [[K7 s. 1469]]</li>
<li><b>Olası neden.</b> Yabancı cisim aspirasyonu, solunum veya sindirim yolunda travma, papillom, trakea stenozu, tümör ve vokal kord işlev bozukluğu araştırılır. [[K7 s. 1469]]</li>
<li><b>Mevcut kanıt.</b> Planı belirlemeden önce hava yoluna odaklanan öykü ve muayeneyi tamamlayın. [[K7 s. 1469]] Önceden yapılmış indirekt laringoskopi veya fiberoptik nazofaringoskopinin bulguları çoğu zaman belirleyicidir. [[K7 s. 1469]] Gerektiğinde akım–hacim halkasını, grafileri, BT, ultrason veya MR görüntülerini inceleyin ya da isteyin. [[K7 s. 1469]]</li>
<li><b>Premedikasyon.</b> Üst hava yolunda tıkanma tehdidi varsa sedatif premedikasyondan kaçının. [[K7 s. 1469]] Ameliyattan bir saat önce 0,2–0,3 mg glikopirolat sekresyonları azaltarak görüşü iyileştirebilir. [[K7 s. 1469–1470]] Bu amaçla kas içi uygulamanın etkisi damar içi uygulamaya göre daha güçlü ve uzun sürelidir. [[K7 s. 1469–1470]]</li></ul>
<p>Ciddi hava yolu kaygısında iş birliği yapan hastada uyanık direkt veya fiberoptik laringoskopi seçilebilir. [[K7 s. 1467–1468]] İş birliği kurulamıyorsa spontan solunumu koruyan inhalasyon indüksiyonu sonrasında direkt veya fiberoptik entübasyon düşünülebilir. [[K7 s. 1468]] Acil trakeostomi için deneyimli ekip ve malzeme hemen erişilebilir olmalıdır. [[K7 s. 1468]] Trakeostomi açılsa bile manipülasyon, kanama veya yabancı cisim işlem sırasında hava yolunu tıkayabilir. [[K7 s. 1469]]</p>
<details><summary>Bölüm açılışındaki diğer cerrahilere ilişkin uyarılar</summary><ul>
<li>Boyun diseksiyonu, tiroidektomi veya parotidektomide cerrah spinal aksesuar ya da fasiyal siniri doğrudan uyararak tanımak ve korumak için nöromüsküler bloktan kaçınılmasını isteyebilir. [[K7 s. 1468]]</li>
<li>Radikal boyun diseksiyonunda karotis sinüsü ve stellat gangliyonun uyarılması basınç dalgalanması, bradikardi, aritmi, sinüs arresti ve QT uzamasıyla ilişkilidir. [[K7 s. 1468]] Karotis kılıfına lokal anestezik infiltrasyonu genellikle bu yanıtları hafifletir. [[K7 s. 1468]] İki taraflı diseksiyonda karotis sinüsleri ve cisimlerinin denervasyonu, ameliyat sonrası hipertansiyona ve hipoksik solunum dürtüsünün kaybına yol açabilir. [[K7 s. 1468]]</li>
<li>Maksillofasiyal rekonstrüksiyon veya ortognatik cerrahide maske ventilasyonu ya da entübasyon güçlüğü bekleniyorsa hava yolu genel anesteziden önce güvenceye alınır. [[K7 s. 1468]] Dil veya farinks ödemiyle tıkanma riski varsa yakın gözlem ve gerekirse entübasyonun sürdürülmesi düşünülür. [[K7 s. 1468]]</li>
<li>Timpanoplastide nitröz oksit kullanılmaz veya greft yerleştirilmeden önce kesilir. [[K7 s. 1468]]</li></ul></details>
<p><a href="#/dersler/anatomi/01c">Anatomi dersine geç · Larinks</a></p></section>

<section class="wrap blk ders-sec" id="kl16a-vent"><h2>Endoskopi boyunca oksijenasyon, ventilasyon ve hareketsizlik</h2>
<p class="intro">Süspansiyon laringoskopu için masseter yeterince gevşemeli ve cerrahi alan hareketsiz kalmalıdır. [[K7 s. 1467]] [[K7 s. 1470]] Uyarının şiddeti hızla değişirken oksijenasyonu, ventilasyonu ve dolaşım kararlılığını birlikte sürdürmek gerekir. [[K7 s. 1470]]</p>
${kl16aSekil('jet','Manuel jet döngüsü · Gazın girişini ve çıkışını izleyin')}
${kl16aSekil('jet_res','Süspansiyon laringoskopu ve manuel jet düzeneği')}
<h3>Cerrahi görüşe göre ventilasyon seçimi</h3>
${kl16aSekil('mlt','Mikrolaringeal tüp · Dar gövde, geniş kaf')}
<ul><li><b>Küçük çaplı tüple pozitif basınç.</b> En sık kullanılan yöntemdir. [[K7 s. 1470]] Entübasyon aspirasyondan korur, inhalasyon anestezisi verilmesine ve ekspirasyon sonu CO₂’nin sürekli izlenmesine olanak tanır. [[K7 s. 1470–1471]]</li>
<li><b>Mikrolaringeal tüp.</b> Standart dar tüpler çocuklar için yapılmıştır, erişkin trakeası için kısa kalır ve küçük hacimli kafları mukozaya yüksek basınç uygular. [[K7 s. 1470]] Özel mikrolaringeal tüpün çapı 4,0, 5,0 veya 6,0 mm olabilir. [[K7 s. 1470]] Erişkin tüpü uzunluğundaki gövdesi aynı çaptaki standart tüpten daha serttir ve basıyla daha az çöker. [[K7 s. 1470]] Lümenine göre büyük kafı yüksek hacim ve düşük basınçla çalışır. [[K7 s. 1470]]</li>
<li><b>Trakeal kateterden oksijen.</b> Tüp, posterior komissür veya vokal kord cerrahisinde görüşü ve çalışmayı engelleyebilir. [[K7 s. 1471]] İnce kateterden yüksek akımlı oksijen insuflasyonu, akciğer işlevi iyi olan hastada oksijenasyonu sürdürebilir. [[K7 s. 1471]] Spontan solunum yoksa uzun işlemlerde ventilasyon yetersiz kalır. [[K7 s. 1471]]</li>
<li><b>Aralıklı apne.</b> Maske veya tüple oksijen vererek pozitif basınçla ventile edin, sonra apne aralığını cerraha bırakın. [[K7 s. 1471]] Genellikle 2–3 dakikalık aralığı puls oksimetrede satürasyonun ne kadar korunduğuna göre belirleyin. [[K7 s. 1471]] Hipoventilasyon ve hiperkarbi, hava yolunu yeniden sağlayamama ve pulmoner aspirasyon bu yöntemin riskleridir. [[K7 s. 1471]]</li>
<li><b>Jet ventilasyonu.</b> Laringoskopun yan portundan manuel jet uygulanırken total intravenöz anestezi gerekir. [[K7 s. 1471]] Yüksek frekanslı yöntemde ise trakeadaki ince kanül veya tüpten dakikada 80–300 kez gaz enjekte edilir. [[K7 s. 1471]] Jet ventilasyonunda alveoler gaz sürekli ve önemli ölçüde seyreldiğinden kapnografi ekspirasyon sonu CO₂’yi güvenilir biçimde yansıtmaz. [[K7 s. 1471]]</li></ul>
<h3>Son cerrahi uyarıya kadar anestezi</h3>
${kl16aSekil('dolasim','Cerrahi uyaran değiştiğinde basınç yanıtı')}
<p>Günübirlik endoskopide hızlı derlenme istenir, ancak son ana kadar derin kas gevşemesi gerekebilir. [[K7 s. 1470]] Orta etkili nondepolarizanlardan roküronyum, veküronyum veya sisatrakuryum aralıklı bolus ya da infüzyonla verilebilir. [[K7 s. 1470]] Süksinilkolin infüzyonunun az sayıdaki kullanım alanından biri budur, ancak sugammadeksin derin roküronyum veya veküronyum bloğunu geri çevirebilmesi bu seçeneğin kullanımını büyük ölçüde azaltmıştır. [[K7 s. 1470]]</p>
<p>İleri yaş, uzun süre yoğun tütün ve alkol kullanımı bazı hastalarda kardiyovasküler hastalığa zemin hazırlar. [[K7 s. 1471]] Tekrarlayan laringoskopilerin yoğun uyarısı aradaki sakin dönemlerle yer değiştirir, kalp hızı ve basınç belirgin dalgalanabilir. [[K7 s. 1471–1472]] Sabit anestezi düzeyi hipertansiyon ve hipotansiyon dönemleriyle sonuçlanır. [[K7 s. 1472]]</p>
<p>Ilımlı bir bazal anesteziyi yoğun uyarıda kısa etkili propofol veya remifentanil, esmolol gibi sempatik yanıtı baskılayan bir ilaç ya da ikisiyle destekleyin. [[K7 s. 1472]] Daha seyrek olarak glossofaringeal ve süperior laringeal sinir blokları basınç dalgalanmalarını sınırlamak için kullanılır. [[K7 s. 1472]]</p></section>

<section class="wrap blk ders-sec" id="kl16a-isik"><h2>Lazer seçimi doku etkisini nasıl değiştirir?</h2>
<p class="intro">Işını üreten ortam dalga boyunu belirler, dolayısıyla lazerin kullanım alanı ve yan etkileri seçilen ortama bağlıdır. [[K7 s. 1472]]</p>
${kl16aSekil('isik','Lazeri seçin · Dokuda göreli ilerleme (şematik)')}
<p>Lazer ışığı tek dalga boyundadır (monokromatik), dalgalar aynı fazda salınır (koherent) ve dar, paralel bir demet halinde ilerler (kolime). [[K7 s. 1472]] Bu özellikler cerraha hassas çalışma ve hemostaz olanağı verirken ameliyat sonrası ödem ve ağrı azdır. [[K7 s. 1472]]</p>
<h3>Ameliyathanede kim, neden korunur?</h3>
<ul><li><b>Duman.</b> Doku buharlaşırken oluşan toksik lazer dumanı mikrobiyal hastalık taşıyabileceğinden kaynağında aspirasyonla uzaklaştırılır. [[K7 s. 1472]] Belirgin duman oluştuğunda tüm ameliyathane çalışanları yüze özel uyarlanmış, ABD iş güvenliği kurumu OSHA standartlarına uygun solunum filtreli maske takmalıdır. [[K7 s. 1472]]</li>
<li><b>Gözler.</b> Odadaki tüm çalışanlar kullanılan lazer türüne uygun göz koruyucu takar, hastanın göz kapakları bantla kapatılır. [[K7 s. 1472]]</li>
<li><b>Odaya giriş.</b> Pencereler örtülür ve içeri girenleri lazerin kullanımda olduğundan haberdar edecek uyarı levhaları yerleştirilir. [[K7 s. 1472]]</li></ul>
<p><a href="#/dersler/fizik/24">Fizik dersine geç · Lazerler</a></p></section>

<section class="wrap blk ders-sec" id="kl16a-tup"><h2>Tüpü seçerken gövde ile kafı ayrı düşünün</h2>
<p class="intro">Hava yolu lazerinde en ciddi tehlike yangındır. [[K7 s. 1467]] Tüp gerekiyorsa lazerle tutuşmaya görece dirençli bir model seçilir, ancak hiçbir tüp veya koruyucu güvenilir biçimde lazere dayanıklı değildir. [[K7 s. 1473–1474]]</p>
${kl16aSekil('tup','Çift kaflı lazer tüpü · Bir kaf delinirse diğerinin işlevi')}
<h3>Tüp malzemelerinin karşılaştırılması</h3>
<dl class="kl16a-malzeme"><dt>Polivinil klorür (PVC)</dt><dd>Ucuzdur ve ışını yansıtmaz, ancak erime noktası düşüktür ve kolay tutuşur. [[K7 s. 1473]]</dd>
<dt>Kırmızı kauçuk</dt><dd>Delinmeye dirençlidir, biçimini korur ve ışını yansıtmaz, ancak kolay tutuşur. [[K7 s. 1473]]</dd>
<dt>Silikon kauçuk</dt><dd>Işını yansıtmaz, ancak yanabilir ve yandığında toksik küle dönüşür. [[K7 s. 1473]]</dd>
<dt>Metal</dt><dd>Yanmaya ve kıvrılıp tıkanmaya dirençlidir. [[K7 s. 1473]] Kafı kalın duvarlı ve yanıcıdır, gövde ısıyı iletir, ışını yansıtır ve kullanımı hantaldır. [[K7 s. 1473]]</dd></dl>
<p>Yanıcılık, solunan oksijen fraksiyonuna ve lazer enerjisine bağlıdır. [[K7 s. 1473]] Hazır, esnek, paslanmaz çelik lazer tüpü varsa standart tüpü metal bantla sarmaktan kaçınılmalıdır. [[K7 s. 1473]]</p>
<h3>Metal bandın sınırları</h3><ul>
<li>Kaf açıkta kalır ve tüpün dış kalınlığı artar. [[K7 s. 1474]]</li>
<li>Koruma folyonun metaline bağlıdır ve bu düzenek ABD Gıda ve İlaç Dairesi (FDA) onaylı değildir. [[K7 s. 1474]]</li>
<li>Yapışkan tabaka tutuşabilir, metal yüzey lazeri hedef dışı dokuya yansıtabilir ve pürüzlü kenarlar mukozayı zedeleyebilir. [[K7 s. 1474]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl16a-yangin"><h2>Hava yolu yangını · Hazırlık ve ilk müdahale</h2>
<p class="intro">Anestezist, hava yolu yakınında lazer veya elektrokoter kullanıldığında yangın tehlikesini işlem başlamadan ele almalıdır. [[K7 s. 1474]]</p>
<ol class="kl16a-adim"><li>Ventilasyonu durdurun, tüpü çıkarın.</li><li>Oksijeni kapatın, devreyi cihazdan ayırın.</li><li>Tüpü suya daldırın. Hava yolundaki yangın serumla söndürülebilir. [[K7 s. 1475]]</li><li>Yüz maskesiyle ventile edin, yeniden entübe edin.</li><li>Hasarı bronkoskopi, seri akciğer grafisi ve arter kan gazıyla değerlendirin; hiçbir yabancı cisim parçası kalmadığından emin olun. [[K7 s. 1475]]</li><li>Bronş lavajı ve steroidi değerlendirin. [[K7 s. 1475]]</li></ol>
${kl16aSekil('yangin','Yangın fark edildiğinde · Müdahale sırasını izleyin')}
<h3>Lazer etkinleştirilmeden önce</h3><ul>
<li><b>Yanıcı madde.</b> Hava yolunda yanabilecek tüp, kateter veya kuru pamuk tampon gibi malzeme bulunmadığında kitap bu yangın riskinin ortadan kalktığını belirtir. [[K7 s. 1467]] [[K7 s. 1473]] Tüp yerindeyse önlemler riski azaltır, tamamen ortadan kaldırmaz. [[K7 s. 1474]]</li>
<li><b>Gaz karışımı.</b> Hasta tolere ediyorsa FiO₂ %30’un altında tutulur. [[K7 s. 1473]] Solunan karışıma hava katarak oksijen düzeyini olabildiğince düşük tutun, birçok hasta %21’i tolere eder. [[K7 s. 1474]] Yanmayı desteklediği için nitröz oksit kullanmayın. [[K7 s. 1474]]</li>
<li><b>Kaflar ve çevre doku.</b> Kafları hava yerine serum fizyolojikle doldurun. [[K7 s. 1473–1474]] Serum fizyolojikle ıslatılmış tamponlar tüpün tutuşması ve komşu dokunun hasarlanması riskini sınırlamak için yerleştirilir, bunlar da potansiyel olarak yanıcıdır. [[K7 s. 1474]]</li>
<li><b>Enerji ve söndürme.</b> Lazerin şiddeti ile uygulama süresini olabildiğince azaltın. [[K7 s. 1474]] Yangın için su hemen ulaşılabilir olmalıdır, örneğin su dolu 60 mL’lik bir enjektör ve su kabı hazır tutulur. [[K7 s. 1474]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl16a-sinus"><h2>Burun ve sinüs cerrahisi · Maskeden ekstübasyona</h2>
<p class="intro">Nazal tıkanıklık indüksiyonda maske ventilasyonunu güçleştirebilir, sinüslere girişimde ise orbitanın yakınlığı hareketsizliği özellikle önemli kılar. [[K7 s. 1475–1477]]</p>
${kl16aSekil('sinus','Orbitayı çevreleyen sinüsleri bulun')}
<p>Kitabın önden görünümünde frontal, sfenoid ve maksiller sinüslerle birlikte ön, orta ve arka etmoid sinüs grupları ayırt edilir. [[K7 s. 1477]] Koronal kesitte orbitanın medialinde etmoid hücreleri, altında maksiller sinüsü izleyin. [[K7 s. 1477]]</p>
<p>Kitabın koronal kesitinde orta hattı yukarıda crista galli, aşağıda iki burun boşluğunu ayıran septum ve sert damak işaretler. [[K7 s. 1477]] Üst, orta ve alt konkalar lateral duvarda farklı düzeylerde burun boşluğuna uzanır. [[K7 s. 1477]]</p>
<p>Polipektomi, endoskopik sinüs cerrahisi, maksiller sinüsotomi, rinoplasti ve septoplasti sık girişimlerdir. [[K7 s. 1475]]</p>
<h3>Değerlendirmeyi yönlendiren üç soru</h3>
<ul><li><b>Burundan hava geçiyor mu?</b> Polip, septum deviasyonu veya enfeksiyona bağlı mukoza konjesyonu belirgin tıkanıklık yaratabilir. [[K7 s. 1475]] Obezite veya maksillofasiyal deformite de varsa maskeyle ventilasyon daha güç olabilir. [[K7 s. 1475]]</li>
<li><b>Poliple birlikte hangi öykü var?</b> Nazal polipler sıklıkla astım gibi alerjik hastalıklara eşlik eder ve kistik fibroziste de sık görülür. [[K7 s. 1475]] Aspirine alerjik reaksiyon öyküsü de varsa ameliyat sonrası analjezi için ketorolak dahil hiçbir nonsteroid antiinflamatuvar ilaç verilmemelidir. [[K7 s. 1475]]</li>
<li><b>Kanama olasılığı nedir?</b> Burun mukozasının zengin damar ağı nedeniyle görüşmede aspirin ve klopidogrel gibi ilaçları ve daha önceki kanama sorunlarını özellikle sorgulayın. [[K7 s. 1476]]</li></ul>
<h3>Lokal anestezi ve sedasyon</h3>
${kl16aSekil('zaman','Topikal uygulamada iki farklı zaman noktası')}
<p>Birçok nazal işlem lokal anestezi ve sedasyonla yapılabilir. [[K7 s. 1476]] Anterior etmoidal ve sfenopalatin sinirler septum ve lateral burun duvarlarının duyusunu taşır. [[K7 s. 1476]] İkisini bloke etmek için buruna lokal anestezik emdirilmiş gaz tampon veya pamuk uçlu aplikatör yerleştirilir. [[K7 s. 1476]]</p>
<ul><li><b>Temas süresi.</b> Aletle girişimden önce en az 10 dakika beklenir, sıklıkla submukozal lokal anestezik enjeksiyonuyla destek gerekir. [[K7 s. 1476]]</li>
<li><b>Vazokonstriksiyon.</b> Epinefrin içeren solüsyon veya kokain mukozayı küçültür ve intraoperatif kan kaybını azaltabilir. [[K7 s. 1476]]</li>
<li><b>Kokain.</b> İntranazal en yüksek doz 3 mg/kg’dır. [[K7 s. 1476]] Hem anestezi hem vazokonstriksiyon sağlar, ancak hızla emilir ve sistemik kan düzeyi 30 dakikada tepeye ulaşır. [[K7 s. 1476]] Kardiyovasküler yan etkiler görülebilir. [[K7 s. 1476]]</li></ul>
<h3>Genel anestezi ve gözlerin korunması</h3>
<p>Topikal anestezide rahatsızlık ve eksik blok nedeniyle sıklıkla genel anestezi tercih edilir. [[K7 s. 1476]] Nazal tıkanmanın etkisini azaltmak için maske ventilasyonunda oral hava yolu kullanın. [[K7 s. 1476]] Entübasyonda spiralli veya önceden biçimlendirilmiş oral Ring–Adair–Elwyn (RAE) tüpü seçilebilir. [[K7 s. 1476]] Kolları destekleyip vücut yanına alın ve parmakları koruyun. [[K7 s. 1476]]</p>
<p>Cerrahi alan göze yakın olduğundan kornea abrazyonuna karşı göz kapakları bantlanır. [[K7 s. 1476]] Endoskopik sinüs diseksiyonunda cerrah göz hareketini aralıklı kontrol etmek isteyebilir, o ana kadar gözler korunur. [[K7 s. 1476]] Sinüs içinde alet varken hareket nörolojik veya oftalmik yaralanmaya yol açabileceğinden nöromüsküler blokerler sık kullanılır. [[K7 s. 1476]]</p>
<h3>Kanamayı sınırlama ve uyanma</h3>
<ul><li><b>Operasyon sırasında.</b> Kokain veya epinefrin içeren lokal anestezikle topikal vazokonstriksiyon, başın hafif yükseltilmesi ve hafif kontrollü hipotansiyon kan kaybını azaltmaya yardım eder. [[K7 s. 1467]] [[K7 s. 1477]] Kan aspirasyonunu sınırlamak için sıklıkla posterior farengeal tampon konur. [[K7 s. 1477]]</li>
<li><b>Vasküler tümör.</b> Bu önlemlere rağmen özellikle juvenil nazofaringeal anjiyofibrom gibi vasküler tümörlerin rezeksiyonunda büyük kan kaybına hazırlıklı olun. [[K7 s. 1477]]</li>
<li><b>Ekstübasyon.</b> Uyanırken öksürme ve ıkınma venöz basıncı yükseltip ameliyat sonrası kanamayı artırır. [[K7 s. 1477]] Bunları önlemek için kullanılan görece derin ekstübasyon ise aspirasyon riskini artırabilir. [[K7 s. 1477]]</li></ul>
<p><a href="#/dersler/anatomi/01a">Anatomi dersine geç · Ağız, damak ve burun</a></p></section>

<section class="wrap blk ders-sec" id="kl16a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl16a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl16a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl16a-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl16a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><span class="tag clin">Açılış sorusu</span><p>Ses kısıklığı için mikrolaringoskopi planlanıyor ve cerrah vokal kord üzerinde lazer kullanmak istiyor. [[K7 s. 1469]] [[K7 s. 1471–1473]] İndüksiyondan önce neyi öğrenirsiniz? Tüp cerrahi görüşü kapatırsa nasıl ilerlersiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Mevcut endoskopik bulguları inceleyin, maskeyle ventilasyon ve entübasyon olasılığını ayrı değerlendirin. [[K7 s. 1469]] Bunlardan biri düşükse indüksiyondan önce hava yolunu güvenceye alacak yöntemi ve acil trakeostomi olanağını açıklayın. [[K7 s. 1468–1469]]</li>
<li>Hareketi ve masseter tonusunu kontrol ederken uyarı değişikliklerine göre anesteziyi ayarlayın. [[K7 s. 1470–1472]] Cerrahla tüpün görüşe etkisini, aralıklı apnenin risklerini ve jet ventilasyonunda ekspirasyona ayrılacak süreyi konuşun. [[K7 s. 1471]]</li>
<li>Lazer sırasında tüp gerekiyorsa dirençli tüp, serum fizyolojikle doldurulmuş kaflar, tolere edilen düşük FiO₂ ve odada hazır söndürme suyunu belirtin. [[K7 s. 1473–1474]]</li>
<li>Tutuşma olursa ventilasyonu durdurun, yanan malzemeyi çıkarın ve gaz akışını hemen kesin. [[K7 s. 1475]] Devreyi ayırma, söndürme ve yeniden ventilasyon adımlarını sıralayın. [[K7 s. 1475]]</li>
<li>Bronkoskopide hem hasarı hem de geride kalmış parçaları arayın, izlemde seri grafiler ve arter kan gazlarını kullanın. [[K7 s. 1475]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Tüp tutuştuğunda ventilasyonu durdurup tüpü çıkarmaktan bronkoskopik hasar değerlendirmesine kadar müdahaleyi sırasıyla anlatın. [[K7 s. 1475]]</div>
<div class="note plain"><b>Ek sorular.</b> Jet ventilasyonunda kapnogram neden yanıltabilir? [[K7 s. 1471]] Proksimal kaf delinirse distal kafın işlevi nedir? [[K7 s. 1473]] Burun cerrahisinde daha derin ekstübasyona karar verirken hangi iki riski tartarsınız? [[K7 s. 1477]]</div></section>
<section class="wrap blk ders-sec" id="kl16a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Maske ventilasyonu ve entübasyon olasılığı ayrı kararlardır, ikisinden birinin düşük olması indüksiyon planını değiştirir. [[K7 s. 1469]]</li>
<li>Manuel jette göğüs hareketini izleyin ve pasif ekspirasyona zaman bırakın. [[K7 s. 1471]]</li>
<li>Yoğun laringoskopi uyarısına verilen kısa etkili destek, anesteziyi aradaki sakin dönemlere uyarlamayı kolaylaştırır. [[K7 s. 1472]]</li>
<li>Lazere dirençli tüpte bile gaz karışımını, kafları ve yangına müdahale hazırlığını kontrol edin. [[K7 s. 1473–1475]]</li>
<li>Sinüs cerrahisinde gözleri diseksiyon sırasında istenen kontrole kadar koruyun, uyanmada kanama ile aspirasyon riskini birlikte tartın. [[K7 s. 1476–1477]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="16a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/15b">← Oftalmik rejyonal bloklar ve açık göz yaralanması</a><a href="#/dersler/klinik/16b">Sonraki: Baş-boyun kanseri, maksillofasiyal cerrahi ve kulak cerrahisi →</a></nav></section>`
};
