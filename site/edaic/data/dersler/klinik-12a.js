VERI.sorular = VERI.sorular || {};
VERI.sorular['kl12a-1'] = {
  no: 1, kok: 'Sistoskopi ve litotomi pozisyonu için önermeleri değerlendirin.', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1297–1300]]',
  onermeler: [
    {t:'Bacaklar hızla indirildiğinde venöz dönüş artar.', d:false, n:'Venöz dönüş ve kalp debisi hızla azalır. [[K7 s. 1299]]'},
    {t:'Dizin dış yanındaki destek ayak dorsifleksiyonunda kayba yol açabilir.', d:true, n:'Dış yandaki bası ortak peroneal siniri zedeleyebilir. [[K7 s. 1298]]'},
    {t:'Sistoskopi için T10 duyusal blok yeterlidir.', d:true, n:'Bu düzeye ulaşan spinal veya epidural blok iyi işlem koşulları sağlar. [[K7 s. 1300]]'},
    {t:'Litotomi fonksiyonel rezidüel kapasiteyi artırır.', d:false, n:'Bu kapasite azalır ve atelektaziye yatkınlık artar. [[K7 s. 1299]]'},
    {t:'Safen sinir basısında uyuşma baldırın dış yanında beklenir.', d:false, n:'Uyuşma baldırın iç yanındadır. [[K7 s. 1298]]'}
  ]
};
VERI.sorular['kl12a-2'] = {
  no: 2, kok: 'Prostatın transüretral rezeksiyonu için önermeleri değerlendirin.', kagit:'Paper B · Klinik anestezi', kaynak:'[[K7 s. 1302–1306]]',
  onermeler: [
    {t:'İrrigasyon torbasını yükseltmek sıvı emilim hızını artırır.',d:true,n:'Yükseklik arttıkça irrigasyon basıncı ve emilim hızı artar. [[K7 s. 1303]]'},
    {t:'Bipolar rezeksiyonda izotonik salin kullanılması hacim yüklenmesini önler.',d:false,n:'Salin kullanılsa da emilen hacim dolaşımı yükleyebilir. [[K7 s. 1304]]'},
    {t:'Glisin kullanımı geçici körlükle ilişkilendirilmiştir.',d:true,n:'Glisin nadir geçici körlük olgularında olası etken olarak bildirilmiştir. [[K7 s. 1303]]'},
    {t:'Mesane perforasyonunda arter basıncı yükselebilir.',d:true,n:'Ani hipertansiyon veya hipotansiyon, özellikle vagal bradikardiyle birlikteyse perforasyonu düşündürür. [[K7 s. 1304–1305]]'},
    {t:'Ameliyat sonrası geçici hematokrit düşüşü hemodilüsyonu yansıtabilir.',d:true,n:'Emilen irrigasyon sıvısı hematokriti seyreltebilir. [[K7 s. 1306]]'}
  ]
};
VERI.sorular['kl12a-3'] = {
  no:3, kok:'Vücut dışından şok dalgasıyla taş kırma (ESWL) ve böbrek cerrahisi için önermeleri değerlendirin.',kagit:'Paper B · Klinik anestezi',kaynak:'[[K7 s. 1306–1311]]',
  onermeler:[
    {t:'ESWL için gebelik göreli kontrendikasyondur.',d:false,n:'Gebelik kontrendikasyonlar arasındadır. [[K7 s. 1306]]'},
    {t:'R dalgasına eşzamanlama supraventriküler aritmiyi bütünüyle önler.',d:false,n:'Eşzamanlamaya rağmen supraventriküler aritmi gelişebilir. [[K7 s. 1309–1310]]'},
    {t:'Epidural aralıktaki hava şok dalgasının enerjisini dağıtabilir.',d:true,n:'Direnç kaybını ararken salin seçilir. [[K7 s. 1309]]'},
    {t:'Su banyosuna ilk girişte geçici hipotansiyon gelişebilir.',d:true,n:'Isıtılmış suda ilk yanıt vazodilatasyondur. [[K7 s. 1308]]'},
    {t:'Böbrek desteğinin kaldırılması vena kavaya basıyla kalp debisini azaltabilir.',d:true,n:'İnferior vena kava basısı bazı hastalarda debiyi belirgin düşürür. [[K7 s. 1311]]'}
  ]
};

const KL12A_NAV = [
  ['sistoskopi','Sistoskopi'],['litotomi','Litotomi'],['turp','TURP'],['sendrom','TURP sendromu'],
  ['komplikasyon','Komplikasyonlar'],['tas','Taş tedavisi'],['eswl','ESWL anestezisi'],['bobrek','Böbrek cerrahisi'],
  ['p1','Part I'],['p2','Part II'],['ozet','Özet']
];
// Aynı kaynaklı açıklama etkileşimli dalda ve açılabilir metin karşılığında okunur.
const KL12A_DALLAR = {
  secim: [
    ['Kısa sistoskopi','Günübirlik sistoskopi','15–20 dakika','Sıklıkla genel anestezi',
      'İşlemin süresi ve hastanın aynı gün eve dönecek olması anestezi seçimini etkiler. [[K7 s. 1300]] Laringeal maske kısa süreli sistoskopide sık kullanılan bir hava yolu seçeneğidir. [[K7 s. 1300]]'],
    ['Operatif işlem','Biyopsi veya stent işlemi','Girişimsel sistoskopi','Rejyonal veya genel',
      'Sistoskopun üretere kateter yerleştirmek, kateteri hareket ettirmek, biyopsi almak veya koter uygulamak için kullanılması anestezi gereksinimini değiştirir. [[K7 s. 1297]] Çocukta genel anestezi çoğunlukla gereklidir. [[K7 s. 1297]]'],
    ['Nöraksiyel blok','Spinal veya epidural','T10 duyusal düzey','Sistoskopi için yeterli',
      'Her iki teknikle de sistoskopi yapılabilir. [[K7 s. 1300]] Yoğun duyusal bloğun hızlı başlaması istendiğinde çoğu anestezist spinal tekniği seçer. [[K7 s. 1300]]']
  ],
  donus: [
    ['Kaldır','Bacakları birlikte kaldır','Kan merkeze döner','Debi ve basınç artabilir',
      'Her iki bacak kaldırıldığında periferdeki kan hızla merkezi dolaşıma katılır. [[K7 s. 1299]] Şemadaki artış, her hastada aynı büyüklükte bir değişim beklendiği anlamına gelmez, kalp debisi ve ortalama basınç artabilir. [[K7 s. 1299]]'],
    ['Baş aşağı','Litotomiye baş aşağı eğim ekle','30–45° Trendelenburg','Akciğer hacmi daha da azalır',
      'Bacakların kaldırılmasının dolaşımdaki etkisinden ayrı olarak litotomi fonksiyonel rezidüel kapasiteyi azaltır. [[K7 s. 1299]] Başın belirgin aşağı alınması bu etkiyi güçlendirince atelektazi ve hipoksiye yatkınlık artar. [[K7 s. 1299]]'],
    ['Hızla indir','Bacakları hızla indirme','Venöz dönüş ve debi azalır','Hemen basınç ölçümü',
      'Bacaklar indirildiğinde venöz dönüşteki ani düşüşe anesteziye bağlı vazodilatasyon eklenebilir. [[K7 s. 1299–1300]] Bu nedenle kontrol için en uygun zaman bacakların indirildiği anın hemen sonrasıdır. [[K7 s. 1300]]']
  ],
  rezeksiyon: [
    ['Monopolar','Monopolar elektrik halkası','Elektrolitsiz irrigasyon','Hipotonik sıvı emilebilir',
      'Kesme akımı rezektoskopun halkasına uygulanır ve cerrah irrigasyon altında gördüğü prostat dokusunu çıkarır. [[K7 s. 1301]] Elektrolit içeren bir çözelti akımı dağıtacağından monopolar sistemde sıklıkla glisin veya sorbitol–mannitol karışımı seçilir. [[K7 s. 1303]]'],
    ['Bipolar','Düşük voltajlı bipolar sistem','İzotonik salin ile irrigasyon','Hacim yükü riski sürer',
      'Bipolar sistemde salin kullanılabilmesi hipotonik irrigasyonun neden olduğu sendromu önler. [[K7 s. 1304]] Kesme ile birlikte koterizasyon da gerçekleştiğinden işlem sonrası pıhtı retansiyonu riski azalır. [[K7 s. 1304]]']
  ],
  sendrom: [
    ['Su yükü','Fazla sıvı emilimi','Hipoksemi ve hipoperfüzyonu düzelt','Sıvı kısıtlaması ve IV furosemid',
      'Sıvı yüklenmesi ve su intoksikasyonu birlikte görülebilir. [[K7 s. 1302]] Klinik şiddeti erken değerlendirmek gerekir, çünkü çoğu hastada sıvıyı kısıtlamak ve furosemidle emilen suyu uzaklaştırmak yeterliyken ağır nörolojik bulgular ek tedavi gerektirir. [[K7 s. 1304]]'],
    ['Nöbet veya koma','Semptomatik hiponatremi','Hipertonik salin (%3 veya %5)','Miktar ve hız serum Na⁺’ya göre',
      'Bu dalın seçiminde belirleyici bulgu hiponatremiye bağlı nöbet veya komadır. [[K7 s. 1304]] Verilecek hipertonik salinin miktarı ve uygulama hızı ölçülen sodyuma göre ayarlanır. [[K7 s. 1304]]'],
    ['Aktif nöbet','Nöbet aktivitesi','Midazolam 2–4 mg','Aspirasyon riskini değerlendir',
      'Midazolam nöbet aktivitesini sonlandırabilir. [[K7 s. 1304]] Bilinci henüz düzelmemiş hastada aspirasyonu önlemek için endotrakeal entübasyon da düşünülebilir. [[K7 s. 1304]]']
  ],
  ayirim: [
    ['Az sıvı dönüşü','İrrigasyonun az geri dönmesi','Retropubik veya alt karın ağrısı','Ekstraperitoneal perforasyon?',
      'İrrigasyon dönüşünde azalma ile birlikte uyanık hastada bulantı, terleme ve alt karında ağrı bildirilmesi mesane dışına sıvı kaçağına dikkati çeker. [[K7 s. 1304]] Perforasyonların çoğu ekstraperitonealdir. [[K7 s. 1304]]'],
    ['Yaygın ağrı','Ani hipo- veya hipertansiyon','Yaygın karın ağrısı','Büyük perforasyon?',
      'Büyük ekstraperitoneal perforasyon ile intraperitoneal perforasyonların çoğunda uyanık hasta ağrıyı tüm karında hisseder. [[K7 s. 1304]] Anestezi tekniği ne olursa olsun basınç değişikliğine vagal bradikardinin eşlik etmesi perforasyon kuşkusunu artırır. [[K7 s. 1304–1305]]'],
    ['Yaygın kanama','Kontrol edilemeyen kanama','Koagülopatiyi laboratuvarda ayır','DİK veya primer fibrinoliz?',
      'Prostat dokusunun açığa çıkardığı tromboplastinler DİK ile ilişkilidir. [[K7 s. 1305]] Metastatik hastalıkta salgılanan bir fibrinolitik enzime bağlı primer fibrinoliz ise farklı tedavi gerektiren seyrek bir açıklamadır. [[K7 s. 1305]]']
  ],
  tas: [
    ['Akut atak','Çapı 10 mm’ye kadar taş','Medikal ekspulsif tedavi','Üriner geçiş olasılığı artar',
      'Akut ürolitiyazis atağında medikal ekspulsif tedaviyi seçen klinisyenler, çapı 10 mm’ye kadar olan taşlarda alfa bloker veya nifedipin kullanabilir. [[K7 s. 1306]]'],
    ['İntrarenal taş','Böbrek içinde 4 mm–2 cm taş','ESWL açısından değerlendir','Dalga odağı ve çıkış yolu uygun mu?',
      'Taşın boyutu uygun olsa da taşın altındaki obstrüksiyon ve tedavi edilmemiş enfeksiyon ESWL’ye engeldir. [[K7 s. 1306]] Akciğeri veya bağırsağı odaktan uzak tutacak pozisyon verilebilmelidir. [[K7 s. 1306]]'],
    ['Büyük veya impakte','Büyük ya da impakte taş','Perkütan veya laparoskopik yol','Nefrolitotomi',
      'Büyük ya da impakte taşın çıkarılmasında perkütan ve laparoskopik nefrolitotomi kullanılır. [[K7 s. 1306]] Fleksibl üreteroskopla doğrudan çıkarma ve intrakorporeal litotripsi de taş cerrahisinde kullanılan girişimler arasındadır. [[K7 s. 1306]]']
  ],
  akciger: [
    ['Alttaki akciğer','Daha fazla perfüzyon','Daha az ventilasyon','Atelektazi ve şant',
      'Kontrollü ventilasyon sırasında alttaki akciğer, üsttekine göre daha fazla kan alır ama daha az havalanır. [[K7 s. 1311]] Bu dağılım atelektaziye ve şant üzerinden hipoksemiye yatkınlık yaratır. [[K7 s. 1311]]'],
    ['Üstteki akciğer','Daha fazla ventilasyon','Ölü boşluk ventilasyonu artar','Arteriyel–soluk sonu CO₂ farkı açılır',
      'Ventilasyon ağırlıklı olarak üstteki akciğere yönelir. [[K7 s. 1311]] Pozisyon sürdükçe arteriyel ve soluk sonu karbondioksit arasındaki farkın artması bu akciğerdeki ölü boşluk ventilasyonunu yansıtır. [[K7 s. 1311]]']
  ],
  eswl: [
    ['Su banyosu','1000–2400 şok','Görece yüksek yoğunluk','Genellikle rejyonal veya genel',
      'Burada daha az sayıda şok uygulanmasına rağmen her dalganın yoğunluğu görece yüksektir. [[K7 s. 1308]] Hastaların çoğu bu uygulamayı genel veya rejyonal anestezi olmadan tolere edemez. [[K7 s. 1308]]'],
    ['Deri teması','2000–3000 şok','Daha düşük yoğunluk','Genellikle hafif sedasyon',
      'Cilde doğrudan temas eden yeni cihazlarda şok sayısı daha yüksek, yoğunluk daha düşüktür. [[K7 s. 1308]] Monitörize anestezi bakımında intravenöz midazolam ile fentanil çoğunlukla yeterli olur. [[K7 s. 1309]]'],
    ['Ritim','EKG’de R dalgasını algıla','20 ms sonra şoku ver','Ventrikülün refrakter dönemi',
      'Şokun zamanını belirleyen referans EKG’deki R dalgasıdır. [[K7 s. 1308]] Refrakter döneme denk gelen uygulama aritmi sıklığını azaltır ancak izlem sırasında supraventriküler aritmi yine görülebilir. [[K7 s. 1308–1310]]']
  ]
};
const KL12A_RESIM = {
  litotomi: [
    [884,178,'Yastıklı bacak desteği','Bacakla destek arasındaki deri temas noktaları yastıklanmalıdır. [[K7 s. 1297]] Kayış kullanıldığında kan dolaşımını engellememesi gerekir. [[K7 s. 1297]]'],
    [748,135,'Dizin dış yanı','Dizin dış yüzü kayışın taşıyıcı desteğine dayanırsa sinir basısı sonucu ayağın dorsifleksiyonu kaybolabilir. [[K7 s. 1298]]'],
    [465,368,'Korunan el','Kol gövdenin yanına alındığında elin ve parmakların pedle tamamen sarılması, hareketli masa parçaları arasına sıkışma riskini azaltır. [[K7 s. 1297–1298]]']
  ],
  bobrek: [
    [259,274,'Aksiller rulo','Rulo altta kalan üst göğüs duvarının altına yerleştirilir ve brakiyal pleksus yaralanması riskini azaltır. [[K7 s. 1310]]'],
    [714,230,'Bacaklar arası yastık','Alttaki bacak fleksiyonda, üstteki bacak ekstansiyonda tutulurken iki bacağın arasına yastık yerleştirilir. [[K7 s. 1310]]'],
    [429,250,'Böbrek desteği','Masa eklemindeki destek yükseltilince üstteki krista iliyaka yükselir ve cerrahi görüş iyileşir. [[K7 s. 1310]] İnferior vena kava basısı kalp debisini azaltabilir. [[K7 s. 1311]]']
  ],
  litotriptor: [
    [480,472,'Elektromıknatıs','Elektromanyetik cihazda dalgayı üreten metal plaka elektromıknatısın önünde bulunur. [[K7 s. 1307]]'],
    [521,419,'Metal plaka','Elektromıknatısın önünde yer alan bu plakanın titreşimi şok dalgalarını oluşturur. [[K7 s. 1307]]'],
    [473,234,'Su dolu muhafaza','Modern litotriptörde üreteç su dolu bir muhafazanın içindedir, böylece hastanın banyo içine alınması gerekmez. [[K7 s. 1307]]'],
    [229,88,'Plastik membran','Su dolu başlık ile hasta arasındaki teması bu membran üzerindeki iletken jel sağlar. [[K7 s. 1307]]'],
    [506,74,'İletken jel','Üreteçten hastaya dalga iletiminde su veya daha sık iletken jel kullanılır. [[K7 s. 1306]]']
  ]
};
function kl12aSekil(ad, baslik, metin) {
  const dallar = KL12A_DALLAR[ad];
  const satirlar = dallar ? dallar.map(([etiket, ilk, ara, son, aciklama]) => [etiket, aciklama]) :
    KL12A_RESIM[ad].map(([, , etiket, aciklama]) => [etiket, aciklama]);
  const okuma = satirlar.map(([etiket, aciklama]) => `<li><b>${etiket}.</b> ${aciklama}</li>`).join('');
  return `<div class="viz"><h3>${baslik}</h3><div data-viz="kl12a_${ad}"></div><p class="viz-cap">${metin}</p><details><summary>Şeklin metin karşılığı</summary><ul>${okuma}</ul></details></div>`;
}
SAYFALAR['dersler/klinik/12a'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 12 · Ders 12a', baslik:'Sistoskopi, litotomi pozisyonu, TURP sendromu ve litotripsi',
  lede:'Litotomiden çıkarken tansiyonu ne zaman ölçersiniz? Prostat rezeksiyonu sırasında gelişen konfüzyon ile karın ağrısı sizi hangi iki farklı komplikasyona yöneltir?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL12A_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl12a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl12a-sistoskopi"><h2>Sistoskopide işlem anestezi seçimini nasıl değiştirir?</h2>
<p class="intro">Anestezi planında hastanın yaşı ve cinsiyeti kadar, sistoskopla yalnız inceleme mi yoksa biyopsi, koterizasyon veya stent manipülasyonu mu yapılacağı önemlidir. [[K7 s. 1297]]</p>
${kl12aSekil('secim','Girişimi seçin, anestezi planını izleyin','Operatif sistoskopide hastanın anatomisinden bağımsız olarak genel veya rejyonal anestezi gerekir. [[K7 s. 1297]]')}
<p>Ürolojide girişimlerin kapsamı günübirlik sistoskopiden radikal sistektomiye ve vena kava trombozu bulunan böbrek hücreli kanserde nefrektomiye uzanır. [[K7 s. 1296]] Her yaştan hasta görülebilir, ancak ileri yaş ve kronik böbrek hastalığı dahil eşlik eden hastalıklar sık görülür. [[K7 s. 1296]] <a href="#/dersler/klinik/11c">Böbrek işlev bozukluğunda intraoperatif yönetim</a></p>
<p>Ameliyat öncesi hazırlık, perioperatif bakım ve rehabilitasyondaki gelişmeler sayesinde eşlik eden hastalığı bulunan daha fazla hasta nakil, geniş tümör küçültme veya rekonstrüksiyon için aday olabilir. [[K7 s. 1297]]</p>
<ul><li><b>Hangi yakınma veya bulgu?</b> Hematüri, tekrarlayan üriner enfeksiyon, böbrek taşı ve idrar yolu obstrüksiyonu sistoskopi endikasyonlarıdır. [[K7 s. 1297]]</li>
<li><b>Sistoskopla ne yapılır?</b> Mesaneden biyopsi alınabilir, retrograd piyelografi yapılabilir veya mesane tümörü transüretral olarak rezeke edilebilir. [[K7 s. 1297]] Taş çıkarma, lazerle taş kırma, üreter kateteri ya da stent yerleştirme ve stentin konumunu değiştirme de sık girişimlerdir. [[K7 s. 1297]]</li>
<li><b>Günübirlik işlem.</b> Çoğu sistoskopi 15–20 dakika sürer ve ayaktan yapılır. [[K7 s. 1300]] Günübirlik girişime uygun teknikler kullanılabilir, ancak sıklıkla laringeal maske ile genel anestezi seçilir. [[K7 s. 1300]] Çocuklarda genellikle genel anestezi gerekir. [[K7 s. 1297]]</li>
<li><b>Nöraksiyel seçenek.</b> Spinal ve epidural blok, T10 duyusal düzeyinde tüm sistoskopik işlemler için iyi anestezi sağlar. [[K7 s. 1295]] Yoğun duyusal blok daha hızlı başladığından spinal anestezi sıklıkla tercih edilir. [[K7 s. 1300]]</li></ul>
<p>Hiperbarik spinal anesteziden hemen sonra bacakları litotomiye kaldırmanın bloğu klinik açıdan anlamlı derecede yükselttiği veya ağır hipotansiyon olasılığını artırdığı gösterilmemiştir. [[K7 s. 1300]]</p></section>

<section class="wrap blk ders-sec" id="kl12a-litotomi"><h2>Litotomiye alırken ve pozisyondan çıkarken</h2>
<p class="intro">Ürolojik ve jinekolojik işlemlerde sırtüstü pozisyondan sonra en sık litotomi kullanılır. [[K7 s. 1295]] Bacakların nasıl desteklendiği bası hasarını, ne hızla indirildiği ise dolaşımı etkiler. [[K7 s. 1297–1300]]</p>
${kl12aSekil('litotomi','Hasta üzerinde bası noktaları','Destekle temas eden cildi ve masanın hareketli bölümüne yakın eli bulun. [[K7 s. 1297–1298]]')}
<p>İdeal olarak iki kişi bacakları aynı anda kaldırır ve aynı anda indirir. [[K7 s. 1297]] Ayak bileği kayışları veya özel bacak tutucuları kullanılabilir. [[K7 s. 1297]] Kitap kayışlı üzengi, Bier–Hoff ve Allen desteklerini örnek verir. [[K7 s. 1299]] Deriyle temas eden her yeri yastıklayın, kayışların dolaşımı engellemediğini kontrol edin. [[K7 s. 1297]]</p>
<p>Kollar gövdenin yanındaysa alt tabla kaldırılırken veya indirilirken parmaklar orta ve alt tabla arasına sıkışabilir. [[K7 s. 1297–1298]] Birçok klinisyen bu nedenle el ve parmakların tümünü koruyucu ped içine alır. [[K7 s. 1298]] Yetersiz yerleştirme ve yastıklama bası yarasına, sinir hasarına ya da kompartman sendromuna yol açabilir. [[K7 s. 1295]]</p>
<h3>Sinir hasarını temas yeriyle eşleştirin</h3>
<ul><li><b>Dizin dış yanı.</b> Dizin kayış desteğine dayanması ortak peroneal siniri zedeleyebilir ve ayak dorsifleksiyonu kaybolabilir. [[K7 s. 1298]]</li>
<li><b>Bacağın iç yanı.</b> İç taraftaki desteğin basısı safen siniri etkilerse baldırın medialinde uyuşma gelişebilir. [[K7 s. 1298]]</li>
<li><b>Kalçada aşırı fleksiyon.</b> Uyluğun kasığa fazla yaklaştırılması obturator siniri, daha seyrek olarak femoral siniri yaralayabilir. [[K7 s. 1298]] Aşırı fleksiyon siyatik siniri de gerebilir. [[K7 s. 1298]]</li>
<li><b>Pleksuslar.</b> Litotomiye doğrudan bağlı sinir yaralanmaları en sık lumbosakral pleksusu tutar. [[K7 s. 1298]] Üst ekstremitenin hatalı yerleştirilmesi, örneğin aksillada hiperekstansiyon, brakiyal pleksusu yaralayabilir. [[K7 s. 1298]]</li></ul>
<p class="note plain"><b>Atlas notu.</b> Kitap bu siniri “tibial (common peroneal)” diye adlandırır. [[K7 s. 1298]] Dizin dış yanındaki basıyla dorsifleksiyon kaybı ortak peroneal sinir hasarıdır, tibial sinir hasarı değildir.</p>
<p>Önceden var olan nöropatiyi anestezi öncesi öykü ve muayenede kaydedin. [[K7 s. 1298]] Uygun destek ve yastıklamaya rağmen ameliyat sonrasında yeni bir sinir hasarı saptanabilir. [[K7 s. 1298]] Litotomi uzadığında alt ekstremite sinir hasarı olasılığı artar ve rabdomiyolizle birlikte kompartman sendromu bildirilmiştir. [[K7 s. 1298]]</p>
${kl12aSekil('donus','Bacak hareketi ve dolaşım','Bacaklar yukarı kaldırılırken ve hızla indirilirken venöz dönüş karşıt yönlerde değişir. [[K7 s. 1299]]')}
<p>Bacakların yükseltilmesi kanın hızla merkezi dolaşıma dönmesine neden olur, ortalama arter basıncı ve kalp debisi artabilir. [[K7 s. 1299]] Litotomi veya Trendelenburg’dan hızla çıkılırsa venöz dönüş ve debi birden azalabilir. [[K7 s. 1299]] Genel veya rejyonal anestezinin yaptığı vazodilatasyon hipotansiyonu ağırlaştırabileceğinden bacakları indirir indirmez kan basıncını ölçün. [[K7 s. 1299–1300]]</p>
<p>Litotomide fonksiyonel rezidüel kapasite azalır ve atelektazi ile hipoksiye yatkınlık artar. [[K7 s. 1299]] Sık kullanılan dik Trendelenburg eğimi (30–45°) eklenirse bu etki güçlenir. [[K7 s. 1299]] Her iki pozisyonda da ileri yaşta, obez veya solunum rezervi sınırlı hastalarda oksijen satürasyonunu yakından izleyin. [[K7 s. 1300]] <a href="#/dersler/fizyoloji/12">Statik akciğer hacimleri</a></p></section>

<section class="wrap blk ders-sec" id="kl12a-turp"><h2>Prostatın transüretral rezeksiyonuna hazırlık</h2>
<p class="intro">Benign prostat hiperplazisi (BPH) 60 yaş üzerindeki erkeklerde sıklıkla mesane çıkışını tıkar. [[K7 s. 1300]] Çoğu hasta ilaçla tedavi edilir, ancak bazı hastalarda transüretral prostat rezeksiyonu (TURP) gerekir. [[K7 s. 1300]]</p>
<table class="tbl"><thead><tr><th>Teknik</th><th>İrrigasyon sıvısı</th><th>Süren risk</th></tr></thead><tbody><tr><td>Monopolar</td><td>Elektrolitsiz: %1,5 glisin (230 mOsm/L) ya da %2,7 sorbitol + %0,54 mannitol (195 mOsm/L) [[K7 s. 1303]]</td><td>Hipotonik sıvı emilimi [[K7 s. 1303]]</td></tr><tr><td>Bipolar</td><td>İzotonik salin [[K7 s. 1304]]</td><td>Hacim yüklenmesi [[K7 s. 1304]]</td></tr></tbody></table>
${kl12aSekil('rezeksiyon','Rezeksiyon tekniğini karşılaştırın','Monopolar ve bipolar rezeksiyonda akımın uygulanış biçimi kullanılabilecek irrigasyon sıvısını belirler. [[K7 s. 1301–1304]]')}
<ul><li><b>Endikasyonlar.</b> BPH’ye bağlı çıkış obstrüksiyonu, mesane taşı, yineleyen idrar retansiyonu, idrar yolu enfeksiyonu ve hematüri TURP gerekçeleri arasındadır. [[K7 s. 1300]] Radikal prostatektomiye uygun olmayan prostat kanseri hastalarında da idrar akımını rahatlatmak için TURP yapılabilir. [[K7 s. 1300–1301]]</li>
<li><b>Kan hazırlığı.</b> Çoğu hasta için kan grubu ve antikor taraması yeterlidir. [[K7 s. 1301]] Anemik hastalarda veya büyük prostatta geniş rezeksiyon planlanıyorsa çapraz karşılaştırması yapılmış kan hazır bulunmalıdır, çünkü prostat kanamasını sistoskop içinden durdurmak güç olabilir. [[K7 s. 1301]]</li>
<li><b>Anestezi.</b> T10 duyusal düzeyine ulaşan spinal veya epidural blok ve genel anestezi iyi cerrahi koşullar sağlar. [[K7 s. 1305]] Rejyonal anestezi postoperatif venöz trombozu azaltabilir ve TURP sendromu ya da mesane perforasyonu belirtilerini daha az maskeler. [[K7 s. 1296]]</li>
<li><b>Sonuçlar.</b> Çalışmalarda kan kaybı, ameliyat sonrası bilişsel işlev veya mortalite bakımından rejyonal ve genel anestezi arasında fark gösterilememiştir. [[K7 s. 1305]] İleri yaş ve önemli ek hastalıklara rağmen perioperatif mortalite de medikal morbidite de %1’in altındadır. [[K7 s. 1301]] Başlıca medikal komplikasyonlar miyokart enfarktüsü, akciğer ödemi ve böbrek yetmezliğidir. [[K7 s. 1301]]</li></ul>
<p>Klasik teknikte rezektoskop adı verilen özel sistoskoptan geçirilen monopolar halkaya kesme akımı uygulanır. [[K7 s. 1301]] Sürekli irrigasyon altında prostat dokusu doğrudan görülerek rezeke edilir. [[K7 s. 1301]] Bipolar sistem dokuyu keserken eşzamanlı koterize eder ve pıhtı retansiyonu riskini azaltır. [[K7 s. 1304]]</p>
<p>BPH tedavisinde bipolar TURP yanında lazer veya radyofrekans ablasyon, fotodinamik tedavi, ısıl tedavi ve kriyoterapi de kullanılır. [[K7 s. 1304]] Teknikteki değişikliklerle TURP sendromunun sıklığı ve şiddeti belirgin azalmıştır. [[K7 s. 1304]]</p></section>

<section class="wrap blk ders-sec" id="kl12a-sendrom"><h2>İrrigasyon sıvısından TURP sendromuna</h2>
<p class="intro">Rezeksiyon prostatın geniş venöz sinüs ağını açtığında irrigasyon sıvısı dolaşıma geçebilir. [[K7 s. 1302]] Yaklaşık 2 L veya daha fazla emilim, hacim yüklenmesi, su intoksikasyonu ve bazen çözünen madde toksisitesiyle seyreden TURP sendromuna yol açar. [[K7 s. 1302]]</p>
${kl12aSekil('sendrom','Bulguya göre tedavi dalını açın','Erken tanı, emilen suyun uzaklaştırılması ve hipoksemi ile hipoperfüzyonun tedavisi yaklaşımın temelidir. [[K7 s. 1304]] Hiponatremi belirtileri genellikle serum Na⁺ 120 mEq/L’nin altında başlar, 100 mEq/L altında akut hemoliz görülebilir. [[K7 s. 1303]]')}
<p>Günümüzde daha seyrek yapılan transüretral prostat rezeksiyonunda sendromun insidansı %1’in altındadır. [[K7 s. 1302]] En sık geniş prostat rezeksiyonu ve yüksek irrigasyon hacimleriyle ilişkilidir. [[K7 s. 1302]] Çok daha seyrek olarak sistoskopi, artroskopi, mesane tümörünün transüretral rezeksiyonu ve endometriumun transservikal rezeksiyonundan sonra da bildirilmiştir. [[K7 s. 1302]]</p>
<p>Emilim hem rezeksiyon süresine hem irrigasyon basıncına bağlıdır. [[K7 s. 1296]] Şişe veya torba yükseldikçe basınç artar ve sıvı daha hızlı emilir. [[K7 s. 1303]] Kalp rezervi kısıtlı hastada büyük hacimler özellikle kolay akciğer ödemine yol açabilir. [[K7 s. 1303]]</p>
<h3>İrrigasyon sıvısı seçimi</h3>
<div class="kl12a-grid"><div class="card"><h4>Monopolar rezeksiyon</h4><p>Elektrolitler elektrokoter akımını dağıttığı için elektrolit içeren sıvılar bu teknikte kullanılmaz. [[K7 s. 1303]] Sık kullanılan hafif hipotonik seçenekler %1,5 glisin (230 mOsm/L) veya %2,7 sorbitol ile %0,54 mannitol karışımıdır (195 mOsm/L). [[K7 s. 1303]]</p>
<p>Daha seyrek seçenekler %3,3 sorbitol, %3 mannitol, %2,5–4 dekstroz ve %1 üredir. [[K7 s. 1303]] Bu çözeltilerin tümü hipotoniktir ve anlamlı miktarda su emilimine yol açabilir. [[K7 s. 1303]]</p></div>
<div class="card"><h4>Su ve izotonik salin</h4><p>Su hipotonik olduğu için eritrositleri parçalar ve görüşü iyileştirir, ancak önemli miktarda emilirse akut su intoksikasyonu yapabilir. [[K7 s. 1303]] Su ile irrigasyon genellikle mesane tümörlerinin transüretral rezeksiyonuyla sınırlıdır. [[K7 s. 1303]]</p>
<p>Düşük voltajlı bipolar TURP izotonik salinle yapılabilir. [[K7 s. 1304]] Böylece klasik TURP sendromunun hipotonik sıvıya özgü etkileri önlenir, ancak dolaşımda hacim yüklenmesi riski sürer. [[K7 s. 1304]]</p></div></div>
<h3>Hangi bulgu hangi mekanizmayı düşündürür?</h3>
<ul><li><b>Hacim artışı.</b> Dolaşım yüklenmesine konjestif kalp yetmezliği, akciğer ödemi ve hipotansiyon eşlik edebilir. [[K7 s. 1302]]</li>
<li><b>Su fazlalığı.</b> Akut hiponatremi ve hipoosmolalite ağır nörolojik bulgulara yol açabilir. [[K7 s. 1303]] Hiponatremi belirtileri genellikle serum sodyumu 120 mEq/L altına düşünce ortaya çıkar. [[K7 s. 1303]] Belirgin plazma hipotonisinde, sodyum 100 mEq/L altındayken akut intravasküler hemoliz de gelişebilir. [[K7 s. 1303]]</li>
<li><b>Glisin.</b> Belirgin hiperglisinemi dolaşım depresyonuna ve merkezi sinir sistemi toksisitesine katkıda bulunabilir. [[K7 s. 1303]] Geçici körlük bildirilen nadir olgularda glisinden şüphelenilmiştir. [[K7 s. 1303]] Ağır nörolojik toksisitesi olan az sayıda hastada, muhtemelen glisinin yıkımına bağlı hiperamonyemi saptanmıştır. [[K7 s. 1303]]</li>
<li><b>Diğer çözünenler.</b> Sorbitol hiperglisemiyle, mannitol ise damar içi hacmin genişlemesiyle ilişkilidir. [[K7 s. 1303]]</li></ul>
<p>Baş ağrısı, huzursuzluk, konfüzyon, siyanoz, dispne, aritmi, hipotansiyon ve nöbet tek başına veya birlikte görülebilir. [[K7 s. 1302]] Belirtiler ameliyat sırasında ya da sonrasında başlayabilir, tablo hızla ölümcül olabilir. [[K7 s. 1302]] Genel anestezi altında akut hiponatremi uyanmayı geciktirebilir veya engelleyebilir. [[K7 s. 1305]]</p>
<h3>Tedaviyi bulgunun şiddetine göre seçin</h3>
<ol><li>Hipoksemi ve hipoperfüzyonu tedavi ederken emilen suyu uzaklaştırın. [[K7 s. 1304]] Çoğu hastada sıvı kısıtlaması ve intravenöz furosemid yeterlidir. [[K7 s. 1304]]</li>
<li>Hiponatremi nöbet veya komaya yol açmışsa hipertonik salin verilir. [[K7 s. 1304]] %3 veya %5 salinin miktarını ve hızını, sodyumu güvenli düzeye getirecek şekilde hastanın serum sodyumuna göre belirleyin. [[K7 s. 1304]]</li>
<li>Nöbeti durdurmak için küçük doz midazolam (2–4 mg) kullanılabilir. [[K7 s. 1304]] Bilinç normale dönene kadar aspirasyonu önlemek amacıyla endotrakeal entübasyon düşünülebilir. [[K7 s. 1304]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl12a-komplikasyon"><h2>TURP sırasında sıvı dönüşü, kanama ve bilinç değişikliği</h2>
<p class="intro">Uyanık veya orta derecede sedatize hastanın zihinsel durumunu değerlendirmek, TURP sendromunun ve mesane perforasyonunun erken bulgularını saptamada en iyi izlem yoludur. [[K7 s. 1305–1306]]</p>
${kl12aSekil('ayirim','Ameliyat sırasında hangi ipucu öne çıkıyor?','İrrigasyon dönüşü, karın ağrısının yeri ve basınç değişikliği mesane perforasyonunu tanımaya yardım eder. [[K7 s. 1304–1305]]')}
<div class="kl12a-grid"><div class="card"><h3>Sık cerrahi komplikasyonlar</h3><p>Pıhtı retansiyonu, idrar yapamama, cerrahi revizyon gerektiren kontrolsüz akut hematüri, üriner enfeksiyon ve kronik hematüri en sık görülenlerdir. [[K7 s. 1301]]</p></div>
<div class="card"><h3>Daha seyrek komplikasyonlar</h3><p>TURP sendromu, mesane perforasyonu, hipotermi, sepsis ve yaygın damar içi pıhtılaşma (DİK) bu gruptadır. [[K7 s. 1301–1302]]</p></div></div>
<ul><li><b>Perforasyon.</b> TURP sırasında sıklığı %1’in altındadır ve rezektoskopun mesane duvarını geçmesi veya irrigasyonla mesanenin aşırı gerilmesi sonucu gelişebilir. [[K7 s. 1304]] Çoğu ekstraperitonealdir ve irrigasyon sıvısının az dönmesi ilk ipucu olabilir. [[K7 s. 1304]] Uyanık hasta bulantı, terleme ve pubis arkasında ya da alt karında ağrı bildirir. [[K7 s. 1304]]</li>
<li><b>Yaygın karın ağrısı.</b> Büyük ekstraperitoneal ve çoğu intraperitoneal perforasyonda uyanık hastanın ağrısı yaygındır, basınç aniden yükselir veya düşer. [[K7 s. 1304]] Anestezi tekniği ne olursa olsun ani hipotansiyon veya hipertansiyonda, özellikle akut vagal bradikardi eşlik ediyorsa perforasyondan kuşkulanın. [[K7 s. 1304–1305]]</li>
<li><b>Kan kaybı.</b> İrrigasyon, kan kaybının ölçülmesini güçleştirir, bu nedenle hipovoleminin klinik bulgularına bakılır. [[K7 s. 1306]] Kayıp rezeksiyonun her dakikası için ortalama yaklaşık 3–5 mL, toplamda genellikle 200–300 mL’dir ve nadiren yaşamı tehdit eder. [[K7 s. 1306]] Çok az hasta intraoperatif transfüzyon gerektirir. [[K7 s. 1306]] Geçici postoperatif hematokrit düşüşü emilen irrigasyon sıvısının yol açtığı hemodilüsyonu yansıtabilir. [[K7 s. 1306]]</li>
<li><b>Koagülopati.</b> Yaygın ve kontrol edilemeyen kanamada koagülopatiden kuşkulanılır, ancak türü laboratuvar testleriyle belirlenmelidir. [[K7 s. 1305]] Prostat dokusundan tromboplastin salınması DİK’i başlatabilir. [[K7 s. 1305]] Pıhtılaşma faktörleri ve trombosit replasmanına ek olarak heparin gerekebilir ve hematoloji konsültasyonu düşünülmelidir. [[K7 s. 1305]]</li>
<li><b>Primer fibrinoliz.</b> Metastatik prostat kanserinde tümörden fibrinolitik enzim salgılanması nadiren primer fibrinolize bağlı koagülopati yapar. [[K7 s. 1305]] Bu durumda ε-aminokaproik asit veya traneksamik asit kullanılır. [[K7 s. 1305]]</li>
<li><b>Isı kaybı.</b> Oda sıcaklığındaki büyük hacimli irrigasyon sıvıları önemli bir ısı kaybı kaynağıdır. [[K7 s. 1304]] Hipotermiyi önlemek için çözeltiyi kullanmadan önce vücut sıcaklığına ısıtın. [[K7 s. 1304]] Ameliyattan sonra hipotermiye bağlı titreme pıhtıları yerinden oynatıp kanamayı artırabilir. [[K7 s. 1304]]</li>
<li><b>Bakteriyemi.</b> Prostat sıklıkla bakterilerle kolonizedir ve kronik enfeksiyon barındırabilir. [[K7 s. 1305]] Geniş rezeksiyonla venöz sinüsler açıldığında mikroorganizmalar dolaşıma geçebilir, bu nedenle transüretral girişimlerle bakteriyemi sık ilişkilidir. [[K7 s. 1305]] TURP öncesinde genellikle profilaktik antibiyotik verilir, en sık gentamisin, levofloksasin veya sefazolin kullanılır. [[K7 s. 1305]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl12a-tas"><h2>Taş tedavisi ve şok dalgasının odağı</h2>
<p class="intro">Taş tedavisinde açık cerrahinin yerini büyük ölçüde daha az invaziv veya girişimsiz yöntemler almıştır. [[K7 s. 1306]] Vücut dışından şok dalgasıyla taş kırmada (ESWL) tekrarlayan yüksek enerjili ses dalgaları taşa odaklanır. [[K7 s. 1306]]</p>
${kl12aSekil('litotriptor','Banyosuz elektromanyetik litotriptör başlığı','Üretecin içinden hastaya doğru metal plakayı, suyu, membranı ve temas jelini izleyin. [[K7 s. 1307]]')}
${kl12aSekil('tas','Taşın boyutunu ve klinik durumu eşleştirin','Tedavi seçenekleri taşın yeri, boyutu ve impakte olup olmamasına göre değişir. [[K7 s. 1306]]')}
<ul><li><b>İlk seçenekler.</b> Fleksibl üreteroskopla taş çıkarma, stent yerleştirme, vücut içinde lazer veya elektrohidrolik litotripsi ve medikal ekspulsif tedavi ilk basamak seçeneklerdir. [[K7 s. 1306]]</li>
<li><b>Akut taş atağı.</b> Birçok klinisyen taşın kendiliğinden atılmasını kolaylaştıran medikal tedaviyi seçer. [[K7 s. 1306]] Çapı 10 mm’ye kadar olan taşlarda alfa blokerlerden tamsulosin, doksazosin veya terazosin ya da kalsiyum kanal blokeri nifedipin taşın atılma olasılığını artırır. [[K7 s. 1306]]</li>
<li><b>Odaklanabilir böbrek taşı.</b> ESWL esas olarak böbrek içinde 4 mm ile 2 cm arasındaki taşlarda uygulanır ve öncesinde sıklıkla üreter stenti yerleştirilir. [[K7 s. 1306]] Daha büyük veya impakte taşlarda perkütan ya da laparoskopik nefrolitotomi kullanılır. [[K7 s. 1306]]</li>
<li><b>Kontrendikasyonlar.</b> Akciğer ve bağırsak dalganın odağından uzak tutulacak biçimde hasta yerleştirilemiyorsa ESWL kontrendikedir. [[K7 s. 1306]] Taşın distalinde üriner obstrüksiyon, tedavisiz enfeksiyon, kanama diyatezi ve gebelik de kontrendikasyonlardır. [[K7 s. 1306]] Yakın komşuluktaki aort anevrizması veya ortopedik protez göreli kontrendikasyon oluşturur. [[K7 s. 1306]]</li></ul>
<p>Üreteç ile hasta arasında su veya daha sık olarak iletken jel bağlantı kurar. [[K7 s. 1306]] Doku ile taş arasındaki akustik empedans farkı kesme ve yırtılma kuvvetleri oluşturur. [[K7 s. 1306]] Taş böylece idrar yolundan geçebilecek küçük parçalara ayrılır. [[K7 s. 1306]]</p>
<p>Eski elektrohidrolik cihazlarda hasta ısıtılmış su banyosuna alınır ve dalgayı hastaya banyo suyu iletir. [[K7 s. 1306–1307]] Modern cihazlarda üreteç su dolu bir muhafazadadır ve plastik membran üzerindeki jel deriyle teması sağlar. [[K7 s. 1307]] Elektromanyetik cihazda elektromıknatısın önündeki metal plakanın titreşimi, piezoelektrik cihazda ise akım uygulandığında seramik kristallerin boyut değiştirmesi dalgayı üretir. [[K7 s. 1307]]</p></section>

<section class="wrap blk ders-sec" id="kl12a-eswl"><h2>ESWL sırasında ritim, solunum ve anestezi</h2>
<p class="intro">Üreteroskopi, taş manipülasyonu ve lazer litotripsisinde sistoskopinin anestezi ilkeleri geçerlidir. [[K7 s. 1308]] ESWL’de dalganın kalp çevrimine göre zamanlaması ve özellikle eski cihazlarda suya daldırılma ayrıca değerlendirilir. [[K7 s. 1308]]</p>
${kl12aSekil('eswl','Cihazı ve izlem sorununu seçin','Dalga enerjisi anestezi gereksinimini, R dalgasına eşzamanlama aritmi olasılığını etkiler. [[K7 s. 1308]] Ağrı şok dalgalarının deriden girerken yitirdiği enerjiden doğar ve yoğunlukla orantılıdır, su banyosu 36–37 °C’dir. [[K7 s. 1308]]')}
<ul><li><b>Ritim öyküsü.</b> Önceden aritmisi, kalp pili veya implante edilebilir kardiyoverter defibrilatörü (ICD) olan hastalarda ESWL sırasında aritmi riski daha yüksek olabilir. [[K7 s. 1308]] Şok dalgaları implante cihazın iç parçalarına zarar verebilir. [[K7 s. 1296]] Yeniden programlama veya mıknatıs uygulanması gibi seçeneklerden hangisinin uygun olduğunu üreticiyle görüşün. [[K7 s. 1308]]</li>
<li><b>R dalgası.</b> Şokların EKG’de R dalgasıyla eşzamanlanması aritmi sıklığını azaltır. [[K7 s. 1308]] Şok genellikle ventrikülün refrakter dönemine denk gelmesi için R dalgasından 20 ms sonra verilir. [[K7 s. 1308]] Çalışmalar kalp hastalığı olmayan kişilerde eşzamansız uygulamanın da güvenli olabileceğini düşündürür. [[K7 s. 1308]] Eşzamanlama yapılsa bile supraventriküler aritmi gelişebilir. [[K7 s. 1309–1310]]</li>
<li><b>Suya giriş.</b> 36–37 °C’lik banyoya daldırılınca başlangıçtaki vazodilatasyon geçici hipotansiyon yapabilir. [[K7 s. 1308]] Ardından suyun bacaklara ve karna uyguladığı hidrostatik basınç venöz kanı merkeze yöneltir ve arter basıncı yükselir. [[K7 s. 1308]] Sistemik damar direnci artar, kalp debisi azalabilir. [[K7 s. 1308]] Göğüs içi kan hacminin artması fonksiyonel rezidüel kapasiteyi düşürür, bazı hastalarda hipoksemiye zemin hazırlar. [[K7 s. 1308]]</li></ul>
<h3>Enerji, ağrı ve hareket</h3>
<p>Dalga deriden geçerken enerjisinin küçük bir bölümü burada dağılır. [[K7 s. 1308]] Bu nedenle ağrı deriye yerleşir ve şiddeti dalga yoğunluğuyla orantılıdır. [[K7 s. 1308]] Eski su banyolu cihazların 1000–2400 görece yüksek yoğunluklu şokunu çoğu hasta rejyonal veya genel anestezi olmadan tolere edemez. [[K7 s. 1308]]</p>
<p>Yeni, doğrudan deriyle temas eden cihazlarda 2000–3000 düşük yoğunluklu şok uygulanır ve çoğunlukla hafif sedasyon yeterlidir. [[K7 s. 1308]] Modern düşük enerjili litotripside intravenöz midazolam ve fentanille monitörize anestezi bakımı genellikle yeterli olur, daha derin sedasyon da kullanılabilir. [[K7 s. 1309]]</p>
<div class="kl12a-grid"><div class="card"><h4>Rejyonal anestezi ve sedasyon</h4>
<p>Eski banyolu cihazlarda sürekli epidural sık kullanılır. [[K7 s. 1309]] Renal innervasyon T10–L2’den gelir, ESWL için T6 duyusal düzeyi yeterli anestezi sağlar. [[K7 s. 1309]] Epidural kateter yerleştirirken direnç kaybı için salin kullanın, çünkü epidural hava dalgayı dağıtabilir ve nöral doku hasarına katkıda bulunabilir. [[K7 s. 1309]]</p>
<p>Şok yolundaki köpük bant enerjiyi dağıttığından kateteri bununla sabitlemeyin. [[K7 s. 1309]] Spinal blok da uygun olabilir, ancak duyusal düzeyin daha az denetlenebilmesi ve işlem süresinin belirsizliği nedeniyle epidural genellikle tercih edilir. [[K7 s. 1309]]</p>
<p>Rejyonal anestezi veya sedasyonda aşırı diyafram hareketi taşı odaktan çıkarıp işlemi uzatabilir. [[K7 s. 1309]] Şoklar EKG’ye bağlı veriliyorsa bradikardi de süreyi uzatır, işlemi hızlandırmak için glikopirolat verilebilir. [[K7 s. 1309]]</p></div>
<div class="card"><h4>Endotrakeal genel anestezi</h4>
<p>Banyolu cihazda entübasyonlu genel anestezi diyafram hareketini denetlemeye olanak verir. [[K7 s. 1309]] Hafif genel anesteziyle birlikte kas gevşetici tercih edilir, böylece hasta hareketsiz kalır ve diyafram hareketi kontrol edilir. [[K7 s. 1309]]</p>
<p>Anestezi altındaki sırtüstü hastayı sandalyeye almak, sandalyeyi kaldırıp omuz derinliğine kadar suya indirmek ve sonunda aynı basamakları tersine uygulamak risk taşır. [[K7 s. 1309]]</p></div></div>
<h3>İzlem ve sıvı</h3>
<p>Bilinçli sedasyon, derin sedasyon ve genel anestezide standart anestezi izlemi uygulanır. [[K7 s. 1309]] Su banyosunda EKG elektrotlarını su geçirmeyen örtüyle sıkıca sabitleyin. [[K7 s. 1310]] Hem hipotermiyi hem hipertermiyi önlemek için hastanın ve banyonun sıcaklığını izleyin. [[K7 s. 1310]]</p>
<p>İntravenöz sıvı tedavisi genellikle bol tutulur. [[K7 s. 1310]] Başlangıçtaki kristalloid bolusundan sonra idrar akımını sürdürmek, taş parçalarını ve pıhtıları uzaklaştırmak için sıklıkla ek 1000–2000 mL ve düşük doz furosemid verilir. [[K7 s. 1310]] Kalp rezervi kısıtlı hastada daha tutucu bir sıvı yaklaşımı gerekir. [[K7 s. 1310]]</p></section>

<section class="wrap blk ders-sec" id="kl12a-bobrek"><h2>Malignite dışı böbrek ve üst üreter cerrahisi</h2>
<p class="intro">Üst üreter veya renal pelvis taşlarının açık cerrahisinde ve malignite dışı nedenlerle yapılan açık nefrektomide sıklıkla böbrek destekli lateral fleksiyon pozisyonu kullanılır. [[K7 s. 1310]]</p>
${kl12aSekil('bobrek','Lateral fleksiyonda desteklerin yerini bulun','Alttaki bacak fleksiyonda, üstteki bacak ekstansiyondadır ve iki bacak arasında yastık bulunur. [[K7 s. 1310]]')}
<p>Parsiyel veya total nefrektomi, canlı verici nefrektomisi, taş çıkarma (litotomi) ve piyeloplastide laparoskopi giderek daha sık kullanılmaktadır. [[K7 s. 1310]] Perioperatif ağrının azalması, hastanede kalışın kısalması ve işlevlere görece hızlı dönüş avantajlarıdır. [[K7 s. 1310]] Transperitoneal ve retroperitoneal yollar kullanılabilir. [[K7 s. 1310]]</p>
<p>El yardımlı teknikte cerrah ek bir büyük kesiden elini yerleştirerek dokuyu hisseder ve diseksiyonu kolaylaştırır. [[K7 s. 1310]] Anestezi yönetimi diğer laparoskopik girişimlerdekine benzerdir. [[K7 s. 1310]]</p>
${kl12aSekil('akciger','Açık cerrahide hangi akciğer daha çok kan alır?','Lateral fleksiyonda kontrollü ventilasyon, kan akımı ile havanın iki akciğere farklı dağılmasına neden olur. [[K7 s. 1310–1311]]')}
<ol><li><b>Yerleştirme.</b> Tam yan pozisyonda alttaki bacağı bükün, üsttekini uzatın ve aralarını yastıklayın. [[K7 s. 1310]] Aksiller ruloyu altta kalan üst göğüs kafesinin altına koymak brakiyal pleksus hasarı riskini azaltır. [[K7 s. 1310]]</li>
<li><b>Cerrahi görüş.</b> Masayı ameliyat tarafında krista iliyaka ile kosta kenarı arasındaki mesafe en fazla olacak şekilde ayarlayın. [[K7 s. 1310]] Masanın bükülme oluğundaki böbrek desteği yükseltildiğinde üstteki krista iliyaka daha yukarı çıkar ve cerrahi alan açılır. [[K7 s. 1310]]</li>
<li><b>Akciğerler.</b> Alttaki akciğerin fonksiyonel rezidüel kapasitesi azalır, üsttekinde ise artabilir. [[K7 s. 1310]] Kontrollü ventilasyonda kan akımı alttaki, ventilasyon üstteki akciğerde daha fazladır. [[K7 s. 1310–1311]] Alttaki akciğerde atelektazi ve şanta bağlı hipoksemi gelişebilir. [[K7 s. 1311]] Arteriyel ve soluk sonu karbondioksit arasındaki farkın giderek açılması üstteki akciğerde ölü boşluk ventilasyonunun da arttığını gösterir. [[K7 s. 1311]] <a href="#/dersler/fizyoloji/15">Ventilasyon–perfüzyon ilişkileri</a></li>
<li><b>Dolaşım.</b> Böbrek desteği yükseltilince inferior vena kava bası altında kalabilir ve bazı hastalarda kalp debisi belirgin azalabilir. [[K7 s. 1311]] Bacaklarda venöz göllenme anesteziye bağlı vazodilatasyonun etkisini güçlendirir. [[K7 s. 1311]]</li>
<li><b>Erişim ve hava yolu.</b> Kan kaybı fazla olabileceğinden ve pozisyondan sonra damar erişimi kısıtlanacağından başlangıçta en az bir geniş lümenli intravenöz kateter önerilir. [[K7 s. 1311]] Genellikle arter kateteri de kullanılır. [[K7 s. 1311]] Pozisyon değişirken endotrakeal tüp yer değiştirebilir, bu yüzden son pozisyonda cilt hazırlığı ve örtmeden önce tüpün yerini yeniden doğrulayın. [[K7 s. 1311]] Cerrahi sırasında plevral boşluğa girilirse pnömotoraks gelişebilir. [[K7 s. 1311]]</li></ol>
<aside class="note plain"><b>Diğer ürolojik girişimlere geçiş.</b> Retroperitoneal lenf düğümü diseksiyonu öncesinde bleomisin almış hastalarda postoperatif solunum yetmezliği riski artar. [[K7 s. 1296]] Oksijen toksisitesi, sıvı yüklenmesi ve postoperatif akut solunum sıkıntısı sendromu açısından özellikle duyarlı olabilirler. [[K7 s. 1296]]</aside>
<p>Böbrek nakli öncesinde serum potasyumu 5,5 mEq/L altında olmalı ve mevcut koagülopati düzeltilmelidir. [[K7 s. 1296]] Özellikle çocuklarda ve küçük yapılı hastalarda arter anastomozundan sonra klemp açılınca hiperkalemi bildirilmiş, koruma çözeltisindeki potasyum olası neden olarak gösterilmiştir. [[K7 s. 1296]] <a href="#/dersler/klinik/12b">Bölümün devamı · Ürolojik maligniteler ve böbrek nakli</a></p></section>

<section class="wrap blk ders-sec" id="kl12a-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="kl12a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl12a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl12a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl12a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Uyanık hastada monopolar TURP sırasında huzursuzluk, konfüzyon ve dispne gelişiyor. [[K7 s. 1301–1302]] Hangi mekanizmadan şüphelenirsiniz? Hangi ek bulgular sizi mesane perforasyonuna yöneltir? Hasta nöbet geçirirse yaklaşımınız nasıl değişir?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Açılan prostatik sinüslerden hipotonik irrigasyon sıvısının emilmesini, dolaşım yüklenmesini ve akut sodyum düşüşünü ilişkilendirin. [[K7 s. 1302–1303]] Glisin kullanıldıysa çözünen madde toksisitesi de tabloya katkıda bulunabilir. [[K7 s. 1303]]</li>
<li>Bilinç durumunu, irrigasyon dönüşünü ve ağrının yerini değerlendirin. [[K7 s. 1304–1306]] Ani basınç değişikliğiyle vagal bradikardi perforasyon kuşkusunu artırır. [[K7 s. 1304–1305]]</li>
<li>Hipoksemi ve hipoperfüzyonu tedavi edin, su yükünü sıvı kısıtlaması ve intravenöz furosemidle azaltın. [[K7 s. 1304]] Nöbet veya komayla seyreden hiponatremide serum sodyumuna göre hipertonik salin verin. [[K7 s. 1304]]</li>
<li>Nöbet için 2–4 mg midazolam kullanılabilir, bilinç düzelene kadar aspirasyondan korumak için entübasyon düşünülebilir. [[K7 s. 1304]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> İrrigasyon torbasından başlayarak basınç, venöz sinüslere geçiş ve sıvı yükü ilişkisini çizin. [[K7 s. 1302–1303]] Bipolar sistemde izotonik salin seçildiğinde hangi dalın açık kaldığını anlatın. [[K7 s. 1304]]</div>
<div class="note plain"><b>Ek sorular.</b> Genel anesteziden uyanma neden gecikebilir? [[K7 s. 1305]] Düşük hematokrit hangi durumda kan kaybını olduğundan fazla düşündürür? [[K7 s. 1306]] ESWL için R dalgasını neden referans alırsınız? [[K7 s. 1308]]</div></section>
<section class="wrap blk ders-sec" id="kl12a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Litotomide destekleri yastıklayın ve bacakları birlikte hareket ettirin. [[K7 s. 1297]] Bacakları indirince hemen kan basıncını ölçün. [[K7 s. 1300]]</li>
<li>TURP sırasında yeni konfüzyon sıvı emilimini, azalan irrigasyon dönüşüyle karın ağrısı perforasyonu düşündürür. [[K7 s. 1302–1304]]</li>
<li>ESWL’de implante kardiyak cihazı önceden değerlendirin ve R dalgasına eşzamanlama yapılsa da ritmi izleyin. [[K7 s. 1308–1310]]</li>
<li>Lateral fleksiyonda damar erişimini baştan sağlayın ve son pozisyonda endotrakeal tüpü yeniden kontrol edin. [[K7 s. 1311]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="12a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/11c">← Böbrek yetmezliğinde ve hafif-orta böbrek bozukluğunda intraoperatif yönetim</a><a href="#/dersler/klinik/12b">Sonraki: Ürolojik malignite cerrahisi (robotik prostatektomi, nefrektomi) ve böbrek nakli →</a></nav></section>`
};
