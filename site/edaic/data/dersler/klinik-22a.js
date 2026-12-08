VERI.sorular = VERI.sorular || {};
VERI.sorular['kl22a-1'] = {
  no: 1, kok: 'Nöroaksiyel blok seçimi ve güvenlik', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1784–1788]]',
  onermeler: [
    {t:'Nöroaksiyel anestezi seçilirse aynı ameliyatta genel anestezi uygulanamaz.',d:false,n:'Blok tek başına uygulanabilir veya genel anesteziye eşlik edebilir. [[K7 s. 1784]]'},
    {t:'Önceden hipovolemisi olmayan sağlıklı hastaya blok öncesi sıvı yüklemek hipotansiyonu güvenilir biçimde önler.',d:false,n:'Bu koşullarda 10–20 mL/kg intravenöz sıvı yüklemesi hipotansiyonu önleyememiştir. [[K7 s. 1785]]'},
    {t:'Diyastolik disfonksiyonlu yaşlı hastada blok sırasında verilen yüksek sıvı hacmi, sempatik blok çözülünce aşırı sıvı yüklenmesine yol açabilir.',d:true,n:'Blok sırasında verilen yüksek intravenöz hacimler özellikle sempatik tonus geri döndüğünde aşırı sıvı yüküne yol açabilir. [[K7 s. 1787]]'},
    {t:'Genel anestezinin uyarana göre yüzeysel kalması miyokardın oksijen tüketimini artırabilir.',d:true,n:'Yetersiz anestezi derinliğinde hipertansiyon ve taşikardi gelişebilir ve her ikisi de miyokardın oksijen tüketimini artırır. [[K7 s. 1787–1788]]'},
    {t:'Majör gövde ve alt ekstremite cerrahisini inceleyen 2017 meta-analizi nöroaksiyel teknikle sağkalım üstünlüğü göstermiştir.',d:false,n:'Analizde pulmoner komplikasyonlar gibi bazı sonuçlar daha seyrek görülse de sağkalım avantajı gösterilememiştir. [[K7 s. 1788]]'}
  ]
};
VERI.sorular['kl22a-2'] = {
  no: 2, kok: 'Vertebral kanalın sınırları', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1792–1798]]',
  onermeler: [
    {t:'Pedikül çentikleri komşu omurla birlikte spinal sinirin çıkış deliğini oluşturur.',d:true,n:'Üst ve alt pedikül çentikleri intervertebral foramenin oluşumuna katılır. [[K7 s. 1792]]'},
    {t:'Ligamentum flavumun hemen derinindeki aralık subdural aralıktır.',d:false,n:'Arkadan yaklaşırken ligamentum flavumun derininde önce epidural aralığa ulaşılır. [[K7 s. 1794]]'},
    {t:'Sakral hiatusun oluşumuna S5 laminalarının kaynaşmaması katkı verir.',d:true,n:'S5 laminalarıyla S4 laminalarının bir bölümünün veya tamamının kaynaşmaması kaudal açıklığı oluşturur. [[K7 s. 1792]]'},
    {t:'Filum terminale, pia materin devamıdır.',d:true,n:'Pianın bu uzantısı durayı geçer ve konus medullarisi koksiks periostuna bağlar. [[K7 s. 1798]]'},
    {t:'Erişkinde dural kese normalde omurilik ile aynı seviyede biter.',d:false,n:'Omurilik genellikle L1 düzeyinde biterken dural kese çoğunlukla S2’ye uzanır. [[K7 s. 1797–1798]]'}
  ]
};
VERI.sorular['kl22a-3'] = {
  no: 3, kok: 'Köklerin seyri ve omuriliğin dolaşımı', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1797–1800]]',
  onermeler: [
    {t:'İki anterior spinal arter omuriliğin ön bölümünü besler.',d:false,n:'Öndeki arter tektir ve omuriliğin enine kesitinde ön üçte ikiyi besler. [[K7 s. 1799–1800]]'},
    {t:'T1 spinal siniri ilgili omurun altından çıkar.',d:true,n:'T1’den başlayarak spinal sinirler karşılık gelen omurun altından çıkar. [[K7 s. 1797]]'},
    {t:'Posterior spinal arterler dorsal köklerin medialinde seyreder.',d:true,n:'Çift posterior spinal arter omuriliğin arka yüzünde dorsal köklerin medialinden aşağı iner. [[K7 s. 1799]]'},
    {t:'Adamkiewicz arteri tipik olarak tek taraflıdır ve çoğunlukla soldan çıkar.',d:true,n:'Bu büyük radiküler arter aortadan doğar, tipik olarak tek taraflıdır ve kitaba göre hemen daima soldan çıkar. [[K7 s. 1799]]'},
    {t:'İntervertebral foramen yakınındaki blok subaraknoid enjeksiyona yol açabilir.',d:true,n:'Dural kılıf çoğu köke kanal dışında da kısa bir mesafe eşlik eder. [[K7 s. 1798]]'}
  ]
};

// Aynı açıklama, şekil yüklenmeden önce de okura sunulur.
const KL22A_SEKIL = {
  teknik: [
    ['Tek enjeksiyon','Spinal, epidural veya kaudal blok tek enjeksiyonla yapılabilir. [[K7 s. 1786]]'],
    ['Aralıklı bolus','Kateter yerinde bırakıldığında ilaç aralıklı boluslar halinde verilebilir. [[K7 s. 1786]]'],
    ['Sürekli infüzyon','Kateterden infüzyonla uygulama sürdürülebilir ve ameliyat sonrası analjezi sağlanabilir. [[K7 s. 1784–1786]]']
  ],
  sonuc: [
    ['Solunum','Ağrı nedeniyle solunum hareketlerinin kısıtlanması azalınca oksijenlenme düzelebilir. [[K7 s. 1787]] Opioid kullanımının azalması atelektaziyi azaltabilir; çizimdeki atelektazi bu olasılığı şematik gösterir. [[K7 s. 1787]]'],
    ['Pıhtılaşma','Cerrahinin yol açtığı hiperkoagülabilitenin azalması ve doku kan akımının artması, önerilen koruyucu mekanizmalardandır. [[K7 s. 1787]] Çizimdeki akım hızı ve pıhtı farkı şematiktir; kitap bunu sayısal vermez. [[K7 s. 1787]]'],
    ['Bağırsak','Peristaltizmin artması ve sistemik opioid gereksiniminin azalması, bağırsak işlevinin daha erken dönmesine katkı sağlayabilir. [[K7 s. 1787]]']
  ],
  kalp: [
    ['Spinal blok','Sempatik blokla arter basıncı düşebilir, bu düşüşe bradikardi eşlik edebilir. [[K7 s. 1784]]'],
    ['Derin genel anestezi','Çoğu genel anestezik miyokardı baskılar ve birçoğu vazodilatasyona yol açar. [[K7 s. 1788]] Anestezi derinleştiğinde belirgin hipotansiyon gelişebilir. [[K7 s. 1788]]'],
    ['Yüzeysel genel anestezi','Cerrahi uyarana göre yetersiz anestezi derinliği, hipertansiyon ve taşikardiye yol açabilir. [[K7 s. 1788]]']
  ],
  kemik: [
    ['Omur gövdesi','Lomber omurun büyük, silindirik gövdesi kanalın ön sınırını oluşturur. [[K7 s. 1792]]'],
    ['Pedikül','Pedikül gövde ile transvers çıkıntı arasında uzanır ve kemik halkanın yan duvarına katılır. [[K7 s. 1792]]'],
    ['Transvers çıkıntı','Transvers çıkıntılar iki yana uzanır ve faset eklemler bu çıkıntıların yakınındadır. [[K7 s. 1792]]'],
    ['Üst eklem yüzü','Üstteki omurla eklemleşen iki fasetin yüzlerinden birini görüyorsunuz. [[K7 s. 1792]]'],
    ['Lamina','Lamina transvers çıkıntı ile spinöz çıkıntı arasında uzanarak kemik halkanın arka bölümüne katılır. [[K7 s. 1792]]'],
    ['Spinöz çıkıntı','Spinöz çıkıntı halkanın arkasında orta hatta yer alır. [[K7 s. 1792]]'],
    ['Vertebral foramen','Omurlar üst üste geldiğinde halkaların ortasındaki açıklıklar omurilik ve zarlarını barındıran kanalı oluşturur. [[K7 s. 1792]]']
  ],
  sakrum: [
    ['Kaynaşmış sakral omurlar','Sakrum tek kemik görünümündedir, çünkü beş sakral omur normalde birbiriyle kaynaşır. [[K7 s. 1789–1792]]'],
    ['Posterior foramen','Sakral omurların kaynaşmasına karşın her düzeye ait ön ve arka foramenler birbirinden ayrı kalır. [[K7 s. 1792]]'],
    ['Sakral hiatus','Orta hattaki kaudal açıklığın kemik sınırlarını S5 ve kısmen veya tamamen S4 düzeyinde kaynaşmamış laminalar belirler. [[K7 s. 1792–1793]]']
  ],
  katman: [
    ['Dorsal bağlar','Orta hat yolu supraspinöz bağdan interspinöz bağa, oradan ligamentum flavuma uzanır. [[K7 s. 1793–1794]]'],
    ['Epidural aralık','İğne ligamentum flavumu geçerken hava veya salin enjeksiyonuna karşı direnç aniden kaybolur. [[K7 s. 1785]]'],
    ['Subaraknoid aralık','Spinal girişimde iğne epidural aralığı geçer, dura ile araknoidi deler ve serbest beyin omurilik sıvısı akışı görülür. [[K7 s. 1785]]']
  ],
  yas: [
    ['Erişkin','Omurilik genellikle L1’de, dural kese ise çoğunlukla S2’de sonlanır. [[K7 s. 1797–1798]]'],
    ['Çocuk','Omurilik yaklaşık L3’te sonlanır ve büyümeyle sonlanma düzeyi yükselir. [[K7 s. 1797–1798]] Dural kese ise çocukta sıklıkla S3’e ulaşır. [[K7 s. 1798]]']
  ],
  damar: [
    ['Ön dolaşım','Kafa tabanında vertebral arterden kaynaklanan tek anterior spinal arter, omuriliğin ön yüzünden aşağı iner. [[K7 s. 1799]]'],
    ['Arka dolaşım','İki posterior spinal arter, posterior inferior serebellar arterlerden doğar ve dorsal köklerin medialinde aşağı iner. [[K7 s. 1799]]'],
    ['Radiküler katkı','Toraksta interkostal, abdomende lomber arterlerden gelen kan, ön ve arka spinal arterlerin akımını destekler. [[K7 s. 1799]]']
  ]
};
const kl22aFig = (id, baslik, dip) => `<figure class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl22a_${id}"><ul>${KL22A_SEKIL[id].map(([ad,m])=>`<li><b>${ad}</b> · ${m}</li>`).join('')}</ul></div><p class="viz-cap" aria-live="polite"></p><figcaption class="viz-foot">${dip}</figcaption></figure>`;
const KL22A_NAV = [
  ['teknik','Uygulama'],['sonuc','Sonuçlar'],['kalp','Hasta seçimi'],['kemik','Kemik kanal'],
  ['katman','Bağlar ve zarlar'],['yas','Sonlanma düzeyleri'],['damar','Kanlanma'],['p1','Part I'],['p2','Part II'],['ozet','Özet']
];
SAYFALAR['dersler/klinik/22a'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 22 · Ders 22a', baslik:'Nöroaksiyel blokların rolü ve vertebral kanal–omurilik anatomisi',
  lede:'Kalça kırığı olan yaşlı bir hastada spinal anestezi hangi riskleri değiştirir? Lomber ve kaudal girişimlerde omurilik ile dural kesenin sonlandığı düzeyler neden ayrı ayrı önemlidir?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL22A_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl22a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl22a-teknik"><h2>Nöroaksiyel blok ne zaman ve nasıl kullanılır?</h2>
<p class="intro">Spinal, epidural ve kaudal anesteziye birlikte nöroaksiyel anestezi denir. [[K7 s. 1786]] Blok cerrahi için tek başına yeterli olabilir, genel anesteziyle birlikte kullanılabilir veya ameliyattan sonra analjezi sağlayabilir. [[K7 s. 1784]]</p>
${kl22aFig('teknik','İlacın veriliş biçimini seçin','Solda orta hat sagittal kesitte iğne ya da kateter, sağda zaman şeridi; şerit doz ve aralık belirtmez. [[K7 s. 1784–1786]]')}
<p>Şekilde önce tek enjeksiyonu seçin, sonra kateter seçeneklerine geçin. [[K7 s. 1786]] Kateterle yinelenen boluslarda ilaç ayrı uygulamalarda verilirken infüzyonda veriliş süreklidir. [[K7 s. 1786]] Zaman şeridindeki işaretler uygulama biçimini temsil eder, bolusların dozunu veya aralığını belirlemez. [[K7 s. 1786]]</p>
<p>Bu bloklar yirminci yüzyılın başında cerrahide kullanılmaya başladı ve dünyada yaygınlaştı. [[K7 s. 1786]] Özellikle Birleşik Krallık’tan kalıcı nörolojik hasar bildirilmesi güvenlik kaygısı doğurdu. [[K7 s. 1786]] 1950’lerdeki geniş bir epidemiyolojik çalışmada, deneyimli uygulama, asepsi ve daha güvenli yeni lokal anesteziklerle komplikasyonların seyrek olduğu gösterildi. [[K7 s. 1786]]</p>
<ul><li><b>Kullanım alanları.</b> Doğum analjezisi, sezaryen, ortopedik cerrahi, perioperatif analjezi ve kronik ağrı tedavisi başlıca örneklerdir. [[K7 s. 1786]] Kaudal epidural anestezi çocuklarda sık kullanılan bir rejyonal tekniktir. [[K7 s. 1786]]</li>
<li><b>Epiduralin kapsamı.</b> Sürekli epidural uygulama tek doz spinale göre daha geniş kullanım alanı sunar ve lomber, torasik ya da servikal düzeyden yapılabilir. [[K7 s. 1785]] Cerrahi anestezi yanında obstetrik analjezi, postoperatif ağrı ve kronik ağrı tedavisinde kullanılır. [[K7 s. 1785]]</li>
<li><b>Başlangıç ve yoğunluk.</b> Epidural bloğun başlaması spinalden yavaştır (10–20 dakika) ve daha az yoğun bir blok oluşması klinik olarak yararlı olabilir. [[K7 s. 1785]]</li>
<li><b>Doz ve yanlış aralık.</b> Epidural anestezi için gereken lokal anestezik miktarı spinalden fazladır ve miktarı hem hacim hem konsantrasyon belirler. [[K7 s. 1785]] Tam epidural doz yanlışlıkla intratekal veya intravasküler verilirse toksik etkiler neredeyse kaçınılmazdır. [[K7 s. 1785]]</li></ul>
<p>İstenmeyen etkiler geçici sırt ağrısından ağır, kalıcı nörolojik kayba ve ölüme kadar uzanır. [[K7 s. 1786]] Uygulayıcı anatomiyi, ilacın farmakolojisini ve toksik dozlarını bilmeli, steril tekniği titizlikle sürdürmeli ve ortaya çıkan fizyolojik bozukluklara hızla müdahale etmelidir. [[K7 s. 1786]]</p></section>

<section class="wrap blk ders-sec" id="kl22a-sonuc"><h2>Hangi perioperatif sonuçlar değişebilir?</h2>
<p class="intro">Bazı çalışmalarda tek başına veya genel anesteziye eklenen blokla postoperatif morbidite daha düşük bulunmuştur. [[K7 s. 1786–1787]] Perioperatif mortalitenin azalabileceğini düşündüren çalışmaların kanıtı daha zayıftır. [[K7 s. 1787]]</p>
${kl22aFig('sonuc','Olası mekanizmadan klinik sonuca','Aynı organ blok olmadan ve blokla yan yana; çizimler önerilen mekanizmaları şematik gösterir. [[K7 s. 1787]]')}
<ul><li><b>Dolaşım ve kanama.</b> Venöz tromboz, pulmoner emboli, damar greftinin tıkanması ve yüksek riskli hastalarda kardiyak komplikasyonlar daha seyrek olabilir. [[K7 s. 1787]] Kanama ve transfüzyon gereksinimi de azalabilir. [[K7 s. 1787]]</li>
<li><b>Solunum.</b> Kronik akciğer hastalığında üst abdominal veya torasik cerrahi sonrası pnömoni ve solunum depresyonu azalabilir. [[K7 s. 1787]] Majör abdominal ya da torasik ameliyattan sonra epidural analjezi mekanik ventilasyon gereksinimini ve ventilasyon süresini belirgin azaltabilir. [[K7 s. 1787]]</li>
<li><b>Sistemik ilaç yükü.</b> Nöroaksiyel blok daha yüksek sistemik anestezik ve opioid dozlarına duyulan gereksinimi azaltabilir. [[K7 s. 1787]] Opioid kullanımının azalması atelektazi, hipoventilasyon ve aspirasyon pnömonisi sıklığını azaltabilir, ileusun süresini kısaltabilir. [[K7 s. 1787]]</li>
<li><b>Stres yanıtı.</b> Cerrahiye verilen nöroendokrin yanıtın baskılanması da daha iyi sonuçları açıklamak için öne sürülen mekanizmalar arasındadır. [[K7 s. 1787]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl22a-kalp"><h2>Kalp hastalığı olan yaşlıda ve obstetride seçim</h2>
<p class="intro">Ağır koroner arter hastalığı veya düşük ejeksiyon fraksiyonu olan yaşlıda, konsültasyonda spinal önerilmiş olması tekniğin her durumda daha güvenli olacağını göstermez. [[K7 s. 1787]]</p>
${kl22aFig('kalp','Miyokard için hangi yük değişir?','Arter basıncı izi ve O₂ sunumu–tüketimi terazisi şematiktir, sayısal değer içermez. [[K7 s. 1787–1788]]')}
<p>Hedef, hipotansiyonla miyokard perfüzyon basıncının düşmesini ve hipertansiyon ya da taşikardiyle miyokardın oksijen tüketiminin artmasını önlemektir. [[K7 s. 1787]] Çok az intravenöz sedasyonla veya sedasyonsuz spinal anestezi postoperatif deliryum ya da bilişsel bozukluk olasılığını azaltabilir. [[K7 s. 1787]] Ancak konforu ve iş birliğini sağlamak için birçok hastada sedasyon gerekir. [[K7 s. 1787]]</p>
<div class="kl22a-kartlar"><div class="card"><h3>Blok öncesi</h3><p>Hastanın onam vermemesi, koagülasyon bozukluğu, ağır hipovolemi, kafa içi basınç artışı ve enjeksiyon yerinde enfeksiyon başlıca kontrendikasyonlardır. [[K7 s. 1785]]</p></div>
<div class="card"><h3>Blok sırasında</h3><p>Hipotansiyon öngörülmeli ve şiddeti sınırlandırılmalıdır. [[K7 s. 1785]] Başlangıçta hipovolemisi olmayan sağlıklı hastada blok öncesi 10–20 mL/kg intravenöz sıvı verilmesi hipotansiyonu önleyememiştir. [[K7 s. 1785]] Aşırı veya semptomatik bradikardide atropin, hipotansiyonda vazopresör kullanılır. [[K7 s. 1785]]</p></div>
<div class="card"><h3>Blok çözülürken</h3><p>Diyastolik disfonksiyonlu yaşlıda yüksek hacimde intravenöz sıvı verilmesi, özellikle ameliyat sonrasında sempatik blok çözülünce sıvı yüklenmesine yol açabilir. [[K7 s. 1787]]</p></div></div>
<details><summary>Sağlıklı hasta ile diyastolik disfonksiyonlu hastanın sıvı verilerini nasıl ayırırsınız?</summary><p>İlk gözlem, başlangıçta hipovolemisi olmayan hastaya bloktan önce verilen sıvının hipotansiyonu önleyip önlemediğiyle ilgilidir. [[K7 s. 1785]] İkinci gözlem, yaşlı ve diyastolik disfonksiyonlu bir hastada yüksek hacimlerin blok çözüldükten sonraki sonucuyla ilgilidir. [[K7 s. 1787]] Birinde ölçülen sonuç hipotansiyon, diğerinde dikkat edilen tehlike sıvı yüklenmesidir. [[K7 s. 1785]] [[K7 s. 1787]]</p></details>
<h3>Kalça kırığında kanıt nasıl okunur?</h3>
<p>Femur boynu kırığının açık redüksiyonu ve internal fiksasyonu gibi majör girişimlerde teknik seçiminin sağkalıma etkisine ilişkin bulgular çelişkilidir. [[K7 s. 1788]] Kanada verilerini kullanan 2018 kohortunda, kalça kırığı hastalarının %20–25’ine nöroaksiyel anestezi uygulayan hastanelerde sağkalım daha iyi bulunmuştur. [[K7 s. 1788]] Bu ilişki, deneyimli ekiplerin hastayı hızla ameliyata alması gibi hastane düzeyindeki bakım farklarını yansıtabilir. [[K7 s. 1788]]</p>
<p>2017 meta-analizinde majör gövde veya alt ekstremite cerrahisinde nöroaksiyel anestezinin sağkalım üstünlüğü gösterilemedi ve genel anestezinin miyokard enfarktüsüne karşı koruyucu olabileceği görüldü. [[K7 s. 1788]] Buna karşılık tek başına veya genel anesteziyle birlikte nöroaksiyel blok alanlarda pulmoner komplikasyon, yoğun bakıma yatış, tromboembolik olay ve cerrahi alan enfeksiyonu daha az bildirildi. [[K7 s. 1788]]</p>
<details><summary>Kohorttaki yüzde hangi soruyu yanıtlar?</summary><p>Payda, bir hastanede kalça kırığı nedeniyle tedavi edilen hastalardır ve yüzde, bu hastaların ne kadarında nöroaksiyel teknik kullanıldığını gösterir. [[K7 s. 1788]] Bireysel bir hastada sağkalımın yüzde kaç artacağını bu gözlemden çıkaramayız, çünkü çalışmada karşılaştırılan gruplar hastanelerdir. [[K7 s. 1788]]</p></details>
<h3>Doğumda hangi sonuç önemlidir?</h3>
<p>Epidural analjezi doğum eyleminde ve vajinal doğumda yaygındır. [[K7 s. 1788]] Sezaryen en sık spinal ya da epidural anesteziyle yapılır ve her iki teknikte de anne uyanık kalarak doğumu yaşayabilir. [[K7 s. 1788]]</p>
<p>Birleşik Krallık ve ABD’deki büyük toplum çalışmalarında sezaryende rejyonal anestezi, genel anesteziye göre daha düşük maternal morbidite ve mortaliteyle ilişkiliydi. [[K7 s. 1788]] Aspirasyon ve başarısız entübasyonun daha seyrek olması farkın büyük bölümünü açıklayabilir. [[K7 s. 1788]] Videolaringoskopların yaygınlaşması da genel anesteziyle sezaryende güç hava yoluna bağlı olumsuz sonuçları azaltabilir. [[K7 s. 1788]]</p></section>

<section class="wrap blk ders-sec" id="kl22a-kemik"><h2>Kemik halka nasıl kanala dönüşür?</h2>
<p class="intro">Omur gövdeleri ve aralarındaki diskler vücudu taşırken omurga birden çok düzlemde harekete izin verir. [[K7 s. 1789]] Üst üste gelen kemik halkalar omurilik ve sinirler için korunaklı bir yol oluşturur. [[K7 s. 1789–1792]]</p>
${kl22aFig('kemik','Lomber omura üstten bakış','Gövde önde, spinöz çıkıntı arkadadır. [[K7 s. 1792]]')}
<ul><li><b>Servikal bölge.</b> Yedi servikal omurun ilki olan atlasın gövdesi yoktur. [[K7 s. 1789–1792]] Atlasın kafa tabanı ve ikinci omurla eklemleri özeldir, bu nedenle ikinci omur olan aksisin eklem yüzleri de atipiktir. [[K7 s. 1792]]</li>
<li><b>Toraks ve bel.</b> On iki torasik omurun her biri karşılık gelen kaburgalarla eklem yapar ve bel bölgesinde beş lomber omur bulunur. [[K7 s. 1789–1792]] Komşu omur gövdelerini intervertebral diskler birleştirir. [[K7 s. 1792]]</li>
<li><b>Eklem ve sinir çıkışı.</b> Her omurda ikisi üstteki, ikisi alttaki omurla eklem yapan dört küçük sinovyal faset eklem vardır. [[K7 s. 1792]] Komşu pediküllerin üst ve alt çentikleri birleşerek spinal sinirlerin iki yanda kanaldan çıktığı intervertebral foramenleri oluşturur. [[K7 s. 1792]]</li>
<li><b>Sakrum ve koksiks.</b> Beş sakral omur tek kemikte kaynaşır, ancak her düzeyde ön ve arka foramenler ayrı kalır. [[K7 s. 1789–1792]] Sakrumun kaudalinde küçük, rudimenter koksigeal omurlar yer alır. [[K7 s. 1789]] S5 laminaları ile S4 laminalarının bir bölümü veya tamamı normalde kaynaşmaz ve kanalın kaudal açıklığı olan sakral hiatusu oluşturur. [[K7 s. 1792–1793]]</li></ul>
${kl22aFig('sakrum','Sakrumun arka yüzünde açıklıkları ayırt edin','Yanlardaki posterior foramenleri aşağıya doğru izleyin, ardından orta hatta kanalın kaudal açıklığını bulun. [[K7 s. 1792–1793]]')}
<p>Üstten bakılan lomber omurdaki geniş açıklığı, arkadan bakılan sakrumun en altındaki açıklıkla karşılaştırın. [[K7 s. 1792–1793]] İlkinde tek bir omurun halkası içinden kanala bakarsınız, ikincisinde kaynaşmış sakral omurların oluşturduğu kanalın alt ucunu görürsünüz. [[K7 s. 1792–1793]]</p>
<p>Omurganın yandan görünümü çift C biçimindedir ve servikal ve lomber bölgelerin konveksliği öne bakar. [[K7 s. 1793]] Bağlar destek sağlar ve kaslarla birlikte bu biçimi korur. [[K7 s. 1793]]</p>
<p>İlgili anatomi dersleri · <a href="#/dersler/anatomi/03a">Servikal, torasik ve lomber omurlar</a> · <a href="#/dersler/anatomi/03b">Sakrum ve omurlar arası bağlar</a></p></section>

<section class="wrap blk ders-sec" id="kl22a-katman"><h2>Orta hattan hangi aralığa ulaşılır?</h2>
<p class="intro">Orta hat girişinde komşu omurların laminaları ve spinöz çıkıntıları arasındaki oval açıklık kullanılır. [[K7 s. 1793]] Epidural ve spinal girişimin ayrımını, iğnenin hangi zarı geçtiği ve uçta hangi bulgunun görüldüğü belirler. [[K7 s. 1785]]</p>
${kl22aFig('katman','Arka bağlardan beyin omurilik sıvısına','Lomber orta hat sagittal kesiti; katman kalınlıkları ölçekli değildir, direnç izi niteldir. [[K7 s. 1785]] [[K7 s. 1793–1794]]')}
<figure class="viz"><div class="viz-head"><h3>L3–L4 orta hat sagittal anatomisi</h3></div><div data-viz="kl22a_katman_resim"></div><p class="viz-cap" aria-live="polite"></p><figcaption class="viz-foot">Cilt altından dural keseye uzanan anatomik katmanlar ve Tuohy iğnesi yerleşimi şematiktir. [[K7 s. 1785]] [[K7 s. 1793–1794]]</figcaption></figure>
<p>Omurganın ön bölümünde anterior ve posterior longitudinal bağlar gövdelerle diskleri birleştirip destekler. [[K7 s. 1793]] Arka bölümün stabilitesine supraspinöz bağ, interspinöz bağ ve ligamentum flavum katkıda bulunur. [[K7 s. 1793]] Kanalda omurilik ve meninkslerin yanı sıra yağ dokusu ve venöz pleksus da bulunur. [[K7 s. 1794]]</p>
<ul><li><b>Epidural.</b> Dura ile ligamentum flavum arasında sınırları görece belirgin bir potansiyel aralık bulunur. [[K7 s. 1794]]</li>
<li><b>Subdural.</b> Kalın, yoğun duranın hemen içindeki araknoid genellikle duraya yapışıktır. [[K7 s. 1794]] Aralarındaki subdural aralık sınırları güç seçilen potansiyel bir boşluktur. [[K7 s. 1794]]</li>
<li><b>Subaraknoid.</b> Omuriliğin yüzeyine sıkıca yapışan pia ile araknoid arasındaki aralık beyin omurilik sıvısını (BOS) içerir. [[K7 s. 1794]] Bu üç zarın her biri kraniyal karşılığının devamıdır. [[K7 s. 1794]]</li></ul>
<h3>Kök düzeyinde blok</h3><p>Bloğun başlangıcında başlıca etki yerinin sinir kökü olduğu düşünülür. [[K7 s. 1784]] Spinal köklerde efferent otonom iletimin kesilmesi sempatik blok oluşturur. [[K7 s. 1784]] Sıcaklık duyusuyla değerlendirilen sempatik blok, ağrı ve hafif dokunmayla değerlendirilen duyusal bloğun iki veya daha fazla segment üzerine çıkabilir. [[K7 s. 1784]] Duyusal blok da genellikle motor bloktan birkaç segment daha yukarıya uzanır. [[K7 s. 1784]]</p>
<p><a href="#/dersler/klinik/22b">Blok fizyolojisi ve hasta seçimi</a> · <a href="#/dersler/anatomi/03c">Meninksler, BOS ve omurilik anatomisi</a></p></section>

<section class="wrap blk ders-sec" id="kl22a-yas"><h2>Konus mu, dural kese mi?</h2>
<p class="intro">Lomber ponksiyonda omuriliğin, kaudal girişimde ise dural kesenin alt ucu önem taşır. [[K7 s. 1797–1798]] Yaşla birlikte bu iki sonlanma düzeyi de değişir. [[K7 s. 1797–1798]]</p>
${kl22aFig('yas','Yaşı değiştirip iki sonlanma düzeyini karşılaştırın','Lomber omurlar ve sakrumdan sagittal kesit. Konus medullaris omuriliğin alt ucudur; filum terminale onu koksikse bağlar. [[K7 s. 1798]] Düzeyler arası aralıklar şematiktir.')}
<p>Şekli yukarıdan aşağı okuyun. [[K7 s. 1797–1798]] Omuriliğin işareti geride kaldığı halde dural kesenin çizgisi sürer, çünkü kesenin içinde alt düzeylere giden kökler de bulunur. [[K7 s. 1797–1798]] Çocuğu seçtiğinizde her iki işaretin de daha aşağıya geçtiğini izleyin ve kaudal girişimde hangisini dikkate alacağınızı belirleyin. [[K7 s. 1797–1798]]</p>
<p>Omurilik foramen magnumdan başlar ve erişkinde genellikle L1 düzeyine uzanır. [[K7 s. 1797]] Her spinal düzeyde ön ve arka kök birleşir ve C1’den S5’e uzanan spinal sinirler intervertebral foramenlerden çıkar. [[K7 s. 1797]] Servikal sinirler ilgili omurun üstünden, T1’den itibaren sinirler ilgili omurun altından çıkar ve yedi servikal omura karşılık sekiz servikal kök bulunur. [[K7 s. 1797]]</p>
<ul><li><b>Kauda ekuina.</b> Servikal ve üst torasik köklerin omurilikten ayrıldığı düzey ile kanaldan çıktığı düzey birbirine yakındır. [[K7 s. 1797]] Alt kökler ise kendi foramenlerine ulaşmak için kanal içinde aşağı doğru uzanarak at kuyruğu görünümündeki kauda ekuinayı oluşturur. [[K7 s. 1797]]</li>
<li><b>Lomber ponksiyon.</b> Subaraknoid ponksiyonun erişkinde L1’in, çocukta L3’ün altından yapılması genellikle omuriliğin iğneyle zedelenmesini önler. [[K7 s. 1784]] Dural kese içinde sıvıda serbestçe hareket eden alt kökler iğne yaklaşınca yana itilebildiğinden kauda ekuina hasarı olasılığı düşüktür. [[K7 s. 1797]]</li>
<li><b>Kaudal girişim.</b> Subaraknoid ve subdural aralıklar dural keseyle birlikte erişkinde genellikle S2’ye, çocukta ise sıklıkla S3’e uzanır. [[K7 s. 1798]] Kaudal anestezide istemsiz dura ponksiyonundan kaçınırken bu düzey farkı önemlidir. [[K7 s. 1798]]</li>
<li><b>Foramene komşu blok.</b> Çoğu sinir kökünü saran dura kılıfı kök kanaldan çıktıktan sonra da kısa bir mesafe devam eder. [[K7 s. 1798]] Bu nedenle foramene yakın bir blokta ilaç subdural veya subaraknoid aralığa ulaşabilir. [[K7 s. 1798]]</li></ul>
<p>Omuriliğin alt ucundan uzanan filum terminale pia kökenlidir, durayı geçer ve konus medullarisi koksiksin periostuna bağlar. [[K7 s. 1798]]</p></section>

<section class="wrap blk ders-sec" id="kl22a-damar"><h2>Ön ve arka dolaşımın payı</h2>
<p class="intro">Omurilik ve köklerin kanlanmasına bir anterior ve iki posterior spinal arter katılır. [[K7 s. 1799–1800]] Enine kesitte ön üçte ikiyi anterior arter, arka üçte biri ise posterior arter çifti besler. [[K7 s. 1799]]</p>
${kl22aFig('damar','Arterin kaynağından beslediği alana','Solda omuriliğe önden bakış, sağda enine kesit (ön aşağıda). Kesitteki pay ile boyuna alt bölüm ayrı ilişkilerdir. [[K7 s. 1799–1800]]')}
<p>Radiküler arterler arasında genellikle belirgin biçimde büyük olan Adamkiewicz arteri (arteria radicularis magna) aortadan kaynaklanır. [[K7 s. 1799]] Tipik olarak tek taraflıdır, hemen her zaman soldan gelir ve omuriliğin boyuna alt üçte ikisinin ön bölümüne başlıca kan akımını sağlar. [[K7 s. 1799]] Bu damarın zedelenmesi anterior spinal arter sendromuna neden olabilir. [[K7 s. 1799]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitap Adamkiewicz arterinin hemen her zaman soldan çıktığını söyler; doğrusu, olguların çoğunda (yaklaşık dörtte üç) solda, bir bölümünde sağdadır.</div>
<details><summary>“Üçte iki” ifadesini çizimde nasıl gösterirsiniz?</summary><p>Önce bir enine kesit çizin ve tek anterior spinal arterin beslediği alanı önde işaretleyin. [[K7 s. 1799–1800]] Sonra omuriliği boyuna çizin ve Adamkiewicz arterinin başlıca katkı verdiği alt üçte ikinin ön bölümünü gösterin. [[K7 s. 1799]] İlk çizimde pay, kesit alanının dağılımını, ikincisinde ise beslenen bölümün boyuna yerleşimini anlatır. [[K7 s. 1799]]</p></details></section>

<section class="wrap blk ders-sec" id="kl22a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl22a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl22a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Ciddi kalp hastalığı olan yaşlı hastaya konsültasyonda “spinal anestezi altında ameliyat olabilir” deniyor. [[K7 s. 1787]] Bu görüşü nasıl değerlendirirsiniz? Hipotansiyonun ve sıvı yükünün önemini açıklayın.</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Her iki teknikte de hedef miyokard perfüzyonunu korumak ve oksijen tüketimini artıran hipertansiyon ile taşikardiden kaçınmaktır. [[K7 s. 1787–1788]]</li>
<li>Spinal blok hipotansiyon ve bradikardiye yol açabilir, sedasyon gereksinimi de yaşlıdaki olası bilişsel yararı değerlendirirken dikkate alınmalıdır. [[K7 s. 1787]]</li>
<li>Diyastolik disfonksiyonda yüksek hacimler blok çözüldüğünde sıvı yüklenmesine yol açabilir. [[K7 s. 1787]] Semptomatik veya aşırı bradikardide atropin, hipotansiyonda vazopresör kullanılır. [[K7 s. 1785]]</li>
<li>Genel anestezide derinliği cerrahi uyaranla birlikte değerlendiririm ve majör cerrahide nöroaksiyel teknik için sağkalım üstünlüğü vaat etmem. [[K7 s. 1788]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Orta hatta arkadan başlayıp üç dorsal bağı sıralayın, epidural aralıkta durun, ardından dura ve araknoidi geçerek BOS’a ulaşın. [[K7 s. 1785]] [[K7 s. 1793–1794]] Her iki hedefte beklenen bulguyu belirtin. [[K7 s. 1785]]</div>
<h3>Ek sorular</h3><ul><li>Kalça kırığı kohortundaki hastane düzeyinde ilişki hangi bakım farkını yansıtabilir? [[K7 s. 1788]]</li><li>Lomber ponksiyon ve kaudal blok için neden ayrı sonlanma düzeylerine bakarsınız? [[K7 s. 1797–1798]]</li><li>Foramen yakınındaki blok hangi iki aralığa yayılabilir? [[K7 s. 1798]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl22a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Nöroaksiyel blok cerrahi anestezi veya analjezi sağlayabilir, yaşlı kalp hastasında seçim her iki tekniğin dolaşım etkilerini tartmayı gerektirir. [[K7 s. 1786–1788]]</li>
<li>Ligamentum flavumdan sonra direnç kaybı epidural aralığa, dura ve araknoidden sonra serbest BOS akışı subaraknoid aralığa karşılık gelir. [[K7 s. 1785]]</li>
<li>Erişkinde tipik sonlanma düzeyleri konus için L1 ve kese için S2, çocukta yaklaşık L3 ve sıklıkla S3’tür. [[K7 s. 1797–1798]]</li>
<li>Ön spinal arter enine kesitin ön üçte ikisini besler ve Adamkiewicz arteri alt omuriliğin ön dolaşımına başlıca katkıyı verir. [[K7 s. 1799]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="22a"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/21b">← Ameliyathane dışı anestezi (NORA): MRG, endoskopi ve girişimsel birimler</a><a href="#/dersler/klinik/22b">Sonraki: Nöroaksiyel blok fizyolojisi, endikasyon–kontrendikasyonlar ve antikoagülan kılavuzları →</a></nav></section>`
};
