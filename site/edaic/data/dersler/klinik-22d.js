VERI.sorular = VERI.sorular || {};
VERI.sorular['kl22d-1'] = {
  no: 1, kok: 'Epidural aralık ve kateter', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1831–1835]]',
  onermeler: [
    {t:'Segmental torasik epidural blokta lomber kökler de bloke olmalıdır.',d:false,n:'Anestezi üst abdomene sınırlı kalabilir, servikal ve lomber kökler korunabilir. [[K7 s. 1832]]'},
    {t:'Epidural aralık durayı önden de çevreler.',d:true,n:'Aralık duranın önünde, yanında ve arkasında uzanır. [[K7 s. 1831]]'},
    {t:'Tuohy iğnesinin distal ucu düzdür.',d:false,n:'Tuohy iğnesinin ucu künt ve kavislidir. [[K7 s. 1834]]'},
    {t:'Epidural kateterin aralıkta daha uzun ilerletilmesi tek taraflı blok olasılığını artırır.',d:true,n:'Kateter yana sapabilir veya bir intervertebral foramenden dışarı çıkabilir. [[K7 s. 1835]]'},
    {t:'Torasik epiduralin en sık kullanım amacı primer cerrahi anestezidir.',d:false,n:'Torasik epidural daha çok ameliyat sonrası analjezi için kullanılır. [[K7 s. 1832]]'}
  ]
};
VERI.sorular['kl22d-2'] = {
  no: 2, kok: 'Test dozu ve dozun bölünmesi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1836–1839]]',
  onermeler: [
    {t:'Klasik epidural test dozunda 45 mg lidokain bulunur.',d:true,n:'%1,5 lidokainin 3 mL’si 45 mg lidokain içerir. [[K7 s. 1836]]'},
    {t:'Aspirasyonda kan gelmemesi kateterin damar içinde olmasını dışlar.',d:false,n:'Hem kateter hem iğne ile aspirasyon yalancı negatif olabilir. [[K7 s. 1837]]'},
    {t:'Uterus kontraksiyonu epinefrinli test dozunda yalancı pozitif yanıta yol açabilir.',d:true,n:'Ağrılı kontraksiyonla ilişkili kalp hızı artışı enjeksiyon anına rastlayabilir. [[K7 s. 1837]]'},
    {t:'Hasta hareket ettikten sonra başlangıçta doğru yerleştirilmiş bir kateter intratekal alana geçebilir.',d:true,n:'Yer değiştirme her an mümkündür ve en çok hastanın hareketiyle görülür. [[K7 s. 1837]]'},
    {t:'Duyu düzeyi gerileyince tekrar doz için başlangıç bolusunun tamamı önerilir.',d:false,n:'Başlangıç dozunun üçte biri ile yarısı genellikle bölünerek yeniden verilebilir. [[K7 s. 1839]]'}
  ]
};
VERI.sorular['kl22d-3'] = {
  no: 3, kok: 'Kaudal blok', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1841–1844]]',
  onermeler: [
    {t:'Sakral hiatus koksiksin kaudalinde palpe edilir.',d:false,n:'Hiatus koksiksin üzerinde, iki sakral boynuz arasındadır. [[K7 s. 1841]]'},
    {t:'Yaşlı erişkinde sakrokoksigeal bağın kalsifikasyonu kaudal girişi engelleyebilir.',d:true,n:'Kalsifikasyon girişimi güçleştirebilir, hatta olanaksız kılabilir. [[K7 s. 1841]]'},
    {t:'Kaudal enjeksiyon sırasında T dalgasının büyümesi damar içi enjeksiyonu düşündürebilir.',d:true,n:'EKG’de T dalgasının büyümesi veya epinefrin kullanıldığında taşikardi uyarıcı olabilir. [[K7 s. 1842]]'},
    {t:'Erişkin anorektal cerrahide kaudal enjeksiyon cerrahi pozisyonda yapılabilir.',d:true,n:'Yüzüstü çakı pozisyonu her ikisine de uygundur. [[K7 s. 1843–1844]]'},
    {t:'Pilonidal kist varlığında kaudal girişimden kaçınılır.',d:true,n:'İğne kist traktından geçerken bakterileri epidural aralığa taşıyabilir. [[K7 s. 1844]]'}
  ]
};

// Her dal, şeklin açıklaması ve metin görünümü için aynı kaydı kullanır.
const KL22D_DALLAR = {
  ph: [
    ['Hazır çözelti','İyonize biçim baskın','Lokal anesteziklerin zayıf baz olması, ampulde çoğunun yüksüz hâlde bulunduğu anlamına gelir mi? Ticari preparatın asidik ortamında iyonize biçim daha fazladır. [[K7 s. 1840]] Üretimde epinefrin eklenmiş çözeltiler aynı ajanın epinefrinsiz çözeltisinden daha asidiktir. [[K7 s. 1840]]'],
    ['Bariyer','Yüksüz biçim geçer','Sinir bloğunun başlaması için lokal anesteziğin lipid bariyerlerden geçmesi gerekir, bunu yapabilen fraksiyon elektrik yükü taşımayan moleküllerdir. [[K7 s. 1840]] Çözeltinin pH’sı yükseltildiğinde toplam ilacın daha büyük bir bölümü bu biçimde bulunur. [[K7 s. 1840]]'],
    ['Bikarbonat','Başlangıç hızlanabilir','Sodyum bikarbonat eklenirken amaç blok düzeyini yükseltmek midir? Kitap 10 mL lokal anestezik başına 1 mEq bikarbonatın enjeksiyondan hemen önce eklenmesini blok başlangıcını hızlandırabilecek bir uygulama olarak tanımlar. [[K7 s. 1840]]'],
    ['Bupivakain','Çökelme sınırı','pH yükseltmenin sınırını hangi özellik belirler? Bupivakain pH 6,8’in üzerinde çöker, bu nedenle aynı alkalileştirme yaklaşımı bu ajana genellikle uygulanmaz. [[K7 s. 1840]]']
  ],
  kateteryolu: [
    ['İğne açıklığı','Yönü seç','Kateterin nereye ilerlemesini istiyorsunuz? Kavisli iğnenin açıklığı sefalade veya kaudale çevrilebilir, kateter bu açıklıktan epidural aralığa geçer. [[K7 s. 1835]]'],
    ['Aralıkta kalan uç','Derinliği değerlendir','Kateterin cilt dışında kalan bölümü ile epidural aralıkta ilerleyen bölümünü ayırt edin: 2–6 cm değeri epidural aralık içindeki mesafeyi anlatır. [[K7 s. 1835]] Aralıkta çok kısa kalan ucun yerinden çıkması daha olasıdır. [[K7 s. 1835]]'],
    ['Yana sapma','Blok dağılımını öngör','Kateterin ucu sinir kökünün çıktığı foramenden dışarı uzanırsa ilacın iki yana eşit dağılması beklenmez. [[K7 s. 1835]] Uç aralığı terk etmeden ön-yan girintiye yöneldiğinde de tek taraflı blok gelişebilir. [[K7 s. 1835]]'],
    ['İğneyi çıkarma','Kateteri sabitle','İntraoperatif anesteziden ameliyat sonrası analjeziye aynı kateterle geçilebilir. [[K7 s. 1835]] İğne çıkarıldıktan sonra kateter sırtta sabitlenir ve uzun süreli kullanım düşünülüyorsa cilt altı tüneli seçilebilir. [[K7 s. 1835]]']
  ],
  bolus: [
    ['İlk dozun yolu','İğne mi, kateter mi?','Doğum analjezisi sağlanmışsa önce bolusun hangi yoldan verildiğini sorun. [[K7 s. 1837]] İğneden verilen ilacın hâlâ etkili olması, sonradan geçirilen kateterin ucu bir vende olsa bile annenin rahat görünmesini açıklayabilir. [[K7 s. 1837]]'],
    ['Aspirasyon','Negatif sonucu tart','Aspirasyonda kan görülmemesi kateterin yerini kesinleştirir mi? İğne veya kateter damar içindeyken de aspirasyonda kan gelmeyebilir. [[K7 s. 1837]] Bu nedenle bir negatif sonuç, sezaryen için gereken cerrahi dozun tamamını tek seferde vermeye dayanak oluşturmaz. [[K7 s. 1837]]'],
    ['Küçük doz','Erken bulguyu ara','Bölünmüş dozun büyüklüğü iki hedefi dengeler: damar içine gittiyse fark edilebilir bir uyarı vermesi, ancak nöbet ya da dolaşım bozukluğu oluşturacak kadar büyük olmaması. [[K7 s. 1837]] Hasta kulak çınlamasını söyleyebilirken peltek konuşma muayenede fark edilebilir. [[K7 s. 1837]]'],
    ['Sonraki enjeksiyon','Konumu yeniden değerlendir','Bir önceki enjeksiyonun beklenen etkiyi vermesi, kateter ucunun şu an doğru konumda olduğunu kanıtlar mı? Başlangıçta epidural olan uç hastanın hareketiyle yer değiştirebildiğinden her ek dozda aspirasyon ve kademeli uygulama önemini korur. [[K7 s. 1837]]']
  ],
  gecis: [
    ['Palpasyon','Hiatusu bul','Önce koksiksi ve iki yanındaki sakral boynuzları ayırt edin, ardından koksiksin yukarısında boynuzların arasındaki çentiği arayın. [[K7 s. 1841]] Bu kemik işaretler bebekte kolay hissedilse de dural kesenin daha kaudale uzanması intratekal enjeksiyon olasılığını özellikle önemli kılar. [[K7 s. 1841]]'],
    ['Bağ','Geçiş hissini tanı','Giriş sırasında beklenen boşalma hissi iğnenin sakrokoksigeal bağı geçtiğini düşündürür. [[K7 s. 1842]] Ana metinde sözü edilen başlangıç açısını kanalda ilerleme açısıyla karıştırmayın: bağ geçildikten sonra iğnenin açısı küçültülür. [[K7 s. 1842–1843]]'],
    ['Aspirasyon','Kan ve BOS ara','Kaudal yerleşimde enjeksiyondan önce hangi iki sıvıyı ararsınız? Kan ve BOS için aspirasyon negatif olduğunda enjeksiyona geçilebilir, uygulayıcılar test dozu veya sık aspirasyonla bölünmüş doz kullanabilir. [[K7 s. 1842]]'],
    ['Enjeksiyon','EKG yanıtını izle','Kaudal blok genel anestezi indüksiyonundan sonra uygulandığında da damar içi enjeksiyonun işaretleri izlenir. [[K7 s. 1842]] Epinefrinli enjeksiyonda kalp hızındaki artış veya EKG’de T dalgalarının büyümesi ilacın damar içine gitmiş olabileceğini düşündürür. [[K7 s. 1842]]']
  ],
  duzey: [
    ['Lomber','Alt lomber aralık','Omurilik genellikle L1 düzeyinde sonlandığından alt lomber aralıklardan giriş, dura kazara delinirse ek güvenlik sağlar. [[K7 s. 1832]]'],
    ['Torasik','30–50° yönelim','Dik eğimli ve üst üste binen spinöz çıkıntılar torasik girişi lomber girişten güç kılar. [[K7 s. 1832]] Torasik yaklaşımda 30–50° açı gerekirken servikal ve lomber girişte iğne genellikle hafifçe sefalade yöneltilir. [[K7 s. 1833]]'],
    ['Servikal','Oturarak orta hat','Servikal epidural çoğunlukla boyun fleksiyonda, hasta otururken orta hattan uygulanır ve en sık akut ya da kronik ağrı tedavisinde kullanılır. [[K7 s. 1834]]']
  ],
  aralik: [
    ['İnterspinöz bağ','Direnç artar','Orta hat yaklaşımında stile yerindeyken cilt altı geçilir ve interspinöz bağa girildiğinde dokunun direnci artar. [[K7 s. 1835]]'],
    ['Direnç kaybı','Enjeksiyon kolaylaşır','Stile veya introdüser çıkarılınca hava ya da serum fizyolojik içeren cam enjektör takılır. [[K7 s. 1835–1836]] Uç bağ içindeyken hafif piston basısıyla enjeksiyon yapılamaz. [[K7 s. 1836]] Sürekli veya sık aralıklı bası sürerken iğne milimetre milimetre ilerletilir ve epidural aralığa girildiğinde direnç aniden kaybolur. [[K7 s. 1836]]'],
    ['Asılı damla','Damla içeri çekilir','Stile çıkarılınca iğnenin bağlantı ucu sıvıyla doldurulur ve açıklıkta bir damla asılı bırakılır. [[K7 s. 1836]] İğne yavaşça ilerlerken damla bağ içinde yerinde kalır, uç epidural aralığa ulaştığında negatif basınç damlayı içeri çeker. [[K7 s. 1836]]'],
    ['Tıkalı iğne','Damla yanıltabilir','Lümen tıkalıysa aralığa ulaşılsa bile damla içeri çekilmez ve ilerlemeye devam edilirse dura delinebilir. [[K7 s. 1836]]']
  ],
  test: [
    ['İntratekal','Hızla spinal blok','Klasik test dozundaki 45 mg lidokain subaraknoid aralığa giderse kısa sürede fark edilebilir bir spinal blok oluşturur. [[K7 s. 1836]] Doğum salonunda bu bloğu yönetmek güç olabileceğinden bazı klinisyenler daha düşük lokal anestezik test dozu önermiştir. [[K7 s. 1836–1837]]'],
    ['Damar içi','Kalp hızı ≥ %20 artar','Damar içine ulaşan 15 mikrogram epinefrinle kalp hızında en az %20 artış beklenir, buna hipertansiyon eşlik edebilir. [[K7 s. 1837]]'],
    ['Kontraksiyon','Yalancı pozitif','Ağrılı uterus kontraksiyonu veya başka bir nedenle kalp hızının test dozuyla eşzamanlı artması damar içi enjeksiyonu taklit edebilir. [[K7 s. 1837]]'],
    ['Beta blokaj','Yalancı negatif','Beta bloker alan hastada epinefrine yanıt bradikardi ve belirgin hipertansiyon olabilir, beklenen taşikardi görülmeyebilir. [[K7 s. 1837]]']
  ],
  yayilim: [
    ['Kısa boy','Yaklaşık 12 mL','Kısa boylu erişkinde segment başına 1 mL yeterli olabilir. [[K7 s. 1838]] L4–L5’ten T4 duyu düzeyini hedefleyen kitap örneğinde bu, yaklaşık 12 mL’lik alt uca karşılık gelir. [[K7 s. 1838]]'],
    ['Uzun boy','Yaklaşık 24 mL','Uzun boylu erişkinde genellikle segment başına 2 mL gerekir. [[K7 s. 1838]] Aynı giriş yerinden aynı duyu düzeyine uzanan kitap örneğinde hacim aralığının üst ucu yaklaşık 24 mL’dir. [[K7 s. 1838]]']
  ],
  eksik: [
    ['Tek taraflı','Kateteri 1–2 cm geri çek','Kateter yana ilerlemiş veya aralığı terk etmiş olabilir, aralıkta daha uzun kateter bırakmak bu olasılığı artırır. [[K7 s. 1840–1841]] Kateteri 1–2 cm geri çekip blok gelişmeyen taraf aşağıdayken tekrar enjeksiyon yapmak sorunu çözebilir. [[K7 s. 1841]]'],
    ['Atlanan segment','Eksik segment aşağı','Epidural septalar bir segmentin korunmasına yol açabilir. [[K7 s. 1841]] Bu segment aşağı gelecek şekilde pozisyon verip ek lokal anestezik uygulamak işe yarayabilir. [[K7 s. 1841]]'],
    ['Sakral korunma','Yatak başını yükselt','L5, S1 ve S2 köklerinin kalınlığı ilacın yeterince penetre olmasını geciktirebilir. [[K7 s. 1841]] Özellikle diz, ayak bileği ve ayak cerrahisinde yatak başını yükseltip kateterden ek doz vermek bazen bloğu yoğunlaştırır. [[K7 s. 1841]]'],
    ['Viseral ağrı','Traksiyon yerini ayırt et','İnguinal bağ veya spermatik kord traksiyonunda yüksek torasik duyu düzeyi ağrıyı hafifletebilir. [[K7 s. 1841]] Periton traksiyonunda intravenöz opioid ya da başka ilaçla destek gerekebilir, vagusla seyreden viseral aferentler bundan sorumlu olabilir. [[K7 s. 1841]]']
  ]
};

const KL22D_ILAC = [
  ['Kloroprokain','Hızlı',[['%2','Analjezi','Hafif–orta'],['%3','Yoğun','Yoğun']]],
  ['Lidokain','Orta',[['≤ %1','Analjezi','Minimal'],['%1,5','Yoğun','Hafif–orta'],['%2','Yoğun','Yoğun']]],
  ['Mepivakain','Orta',[['%1','Analjezi','Minimal'],['%2–3','Yoğun','Yoğun']]],
  ['Bupivakain','Yavaş',[['≤ %0,25','Analjezi','Minimal'],['%0,5','Yoğun','Hafif–orta'],['%0,75','Yoğun','Orta–yoğun']]],
  ['Ropivakain','Yavaş',[['%0,2','Analjezi','Minimal'],['%0,5','Yoğun','Hafif–orta'],['%0,75–1,0','Yoğun','Orta–yoğun']]]
];

const kl22dSekil = (id, baslik, giris, foot) => `<figure class="viz kl22d-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl22d_${id}">${(KL22D_DALLAR[id] || []).map(([ad,,m])=>`<p><b>${ad}</b> · ${m}</p>`).join('')}</div><figcaption class="viz-cap" aria-live="polite">${giris || ''}</figcaption>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</figure>`;
const kl22dNav = [['duzey','Blok düzeyi'],['kateter','İğne ve kateter'],['aralik','Aralığı tanıma'],['test','Güvenli dozlama'],['yayilim','Yayılım'],['ilac','İlaç seçimi'],['eksik','Eksik blok'],['hiatus','Sakral hiatus'],['kaudal','Kaudal uygulama'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
SAYFALAR['dersler/klinik/22d'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 22 · Ders 22d', baslik: 'Epidural ve kaudal anestezi',
  lede: 'Hangi düzeyde blok istiyorsunuz? Kateterden verdiğiniz ilacın nereye gittiğini ve istediğiniz köklere ulaştığını nasıl anlarsınız?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${kl22dNav.map(([id,ad])=>`<button type="button" data-scroll="kl22d-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl22d-duzey"><h2>Hangi düzeyde, nasıl bir blok?</h2>
<p class="intro">Epidural enjeksiyonun düzeyi, ilacın seçimi, konsantrasyonu ve dozu birlikte, motor fonksiyonun korunduğu analjeziden tam motor bloğa uzanan etkiyi belirler. [[K7 s. 1831–1832]]</p>
${kl22dSekil('duzey','Giriş düzeyine göre iğne açısı','','Orta hat sagital kesit; açı ve oranlar şematiktir (kitap Şekil 45–21). [[K7 s. 1833]]')}
<p>Sürekli epidural tekniğin kullanım alanı tek doz spinalden geniştir. [[K7 s. 1831]] Cerrahi anestezi, obstetrik analjezi, ameliyat sonrası ağrı veya kronik ağrı için tek enjeksiyon yapılabilir ya da kateterle aralıklı bolus, sürekli infüzyon veya ikisi birlikte kullanılabilir. [[K7 s. 1831]] Sakrumdan yapılan epidural bloğa kaudal blok denir. [[K7 s. 1831]]</p>
<p>Epidural aralık durayı arkadan, yandan ve önden sarar. [[K7 s. 1831]] Sinir kökleri bu aralıktan geçerek yandaki foramenlerden çıkar ve periferik sinirlere katılır. [[K7 s. 1831]] Lomber epidural aralıkta yağlı bağ dokusu, lenfatikler ve zengin Batson ven pleksusu da bulunur. [[K7 s. 1831]] Floroskopide görülebilen septa ve bağ dokusu bantları bazen bloğun tek taraflı kalmasını açıklayabilir. [[K7 s. 1831–1832]]</p>
<p><b>Segmental blok.</b> Etki enjeksiyon düzeyine yakın köklerle sınırlı kalınca üstteki ve alttaki kökleri koruyan, sınırları belirgin bir anestezi kuşağı oluşur. [[K7 s. 1832]] Örneğin torasik epidural, üst abdomende anestezi sağlarken servikal ve lomber kökleri koruyabilir. [[K7 s. 1832]]</p>
<p>Etki spinalden daha yavaş, 10–20 dakikada başlar ve daha az yoğun olabilir. [[K7 s. 1832]] Doğumda veya ameliyattan sonra seyreltik lokal anesteziğe opioid eklenerek motor blok olmadan analjezi sağlanabilir. [[K7 s. 1832]]</p>
<details class="card"><summary>Üst abdomen cerrahisi ile doğum analjezisinde hedefi karşılaştırın</summary><p>Üst abdomen örneğinde epiduralin hangi köklere yayıldığını sorun: enjeksiyon çevresinde sınırlı bir duyu bandı oluşurken bu bandın yukarısı ve aşağısı korunabilir. [[K7 s. 1832]] Doğum analjezisinde ise beklenen ayrım duyusal ve motor etki arasındadır: seyreltilmiş lokal anestezik ve opioid kombinasyonu ağrıyı giderirken motor işlevi koruyabilir. [[K7 s. 1832]]</p></details>
<p>En sık lomber ve torasik aralıklar kullanılır, her ikisine de orta hattan veya paramediyan yaklaşılabilir. [[K7 s. 1832]] İyi teknikle omurilik yaralanması çok seyrek olsa da kazara dural ponksiyonda risk torasik düzeyde daha yüksek olabilir. [[K7 s. 1832]]</p>
<p>Torasik kateter primer anesteziden çok postoperatif analjezi için kullanılır, kronik ağrıda tek enjeksiyon da kateter de seçilebilir. [[K7 s. 1832]] Uzatılmış infüzyon, akciğer hastalığı olanlarda veya göğüs cerrahisinden sonra ventilasyon gereksinimini ortadan kaldırabilir ya da süresini kısaltabilir. [[K7 s. 1832]]</p></section>
<section class="wrap blk ders-sec" id="kl22d-kateter"><h2>İğnenin ucundan kateterin ucuna</h2>
<p class="intro">Epidural kateter anestezinin süresini uzatır ve gereken toplam lokal anestezik dozunu azaltabilir. [[K7 s. 1835]]</p>
${kl22dSekil('igne','Tuohy ve Crawford uçlarını tanıyın','','Kitap Şekil 45–22 ile aynı konu. [[K7 s. 1834]]')}
<p>Standart epidural iğne genellikle 17–18 G ve 3 veya 3,5 inç uzunluğundadır. [[K7 s. 1834]] En sık kullanılan Tuohy’nin künt ucu 15–30° kıvrılır. [[K7 s. 1834]] Kuramsal olarak ligamentum flavumu geçtikten sonra durayı delmek yerine itmesi beklenir, düz Crawford iğnesinde dural ponksiyon daha sık olabilir. [[K7 s. 1834]] Bazı iğnelerde kanatlı bağlantı parçası veya kateteri yönlendiren bir kılavuz bulunur. [[K7 s. 1834]]</p>
${kl22dSekil('kateteryolu','Kateteri iğne açıklığından sabitlemeye kadar izleyin','','Sagital ve aksiyel kesit şematiktir; 2–6 cm ve kalibreler metinden. [[K7 s. 1835]]')}
<ul><li><b>Yerleştirme.</b> Genellikle 19–20 G kateter 17–18 G iğneden geçirilir. [[K7 s. 1835]] Kavisli iğnenin açıklığı sefalade ya da kaudale bakarken kateter epidural aralıkta 2–6 cm ilerletilir. [[K7 s. 1835]]</li>
<li><b>Derinlik.</b> Çok kısa bırakılan kateter kolay çıkar, fazla ilerletilen uç intervertebral foramenden dışarı çıkabilir veya aralığın ön-yan girintisine dönebilir. [[K7 s. 1835]] Bu durumda tek taraflı blok, kateterde düğümlenme veya epidural vene girme olasılığı artar. [[K7 s. 1835]]</li>
<li><b>Sabitleme.</b> İstenen derinliğe ulaşıldığında iğne çıkarılır ve kateter sırt boyunca bantla veya başka bir yöntemle sabitlenir. [[K7 s. 1835]] Uzun süre, örneğin bir haftadan fazla kalacak kateter cilt altından tünellenebilir. [[K7 s. 1835]]</li>
<li><b>Uç ve gövde.</b> Kateterin distal ucunda tek açıklık veya kapalı ucun yakınında birden çok yan delik olabilir. [[K7 s. 1835]] Stile yerleştirmeyi kolaylaştırabilir ya da floroskopi altında yön vermeye yardımcı olabilir. [[K7 s. 1835]] Spiral telle güçlendirilmiş kateter bükülüp kapanmaya dirençlidir. [[K7 s. 1835]] Yaylı uçta parestezi daha seyrek ve hafiftir, istenmeden damar duvarının delinmesi de daha az olabilir. [[K7 s. 1835]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl22d-aralik"><h2>Epidural aralığa girdiğinizi nasıl anlarsınız?</h2>
<p class="intro">İğne cildi ve ligamentum flavumu geçmeli, durayı delmeden potansiyel epidural aralıkta durmalıdır. [[K7 s. 1835]]</p>
${kl22dSekil('aralik','Bağdan aralığa geçişte hangi işaret değişir?','','Direnç izi niteldir, ölçülmüş değer değildir. [[K7 s. 1835–1836]]')}
<p>Çoğu klinisyen direnç kaybını tercih eder, bazıları paramediyan veya servikal yaklaşımda asılı damlayı kullanır. [[K7 s. 1835–1836]] Deneyimli uygulayıcı ligamentum flavum geçilirken dokunun bir anda yol verdiğini eliyle hissedebilir ve bu iki işaretten birini doğrulama için kullanabilir. [[K7 s. 1836]]</p>
<p>Spinalde son nokta serbest beyin omurilik sıvısı (BOS) akışıdır, etki hızlı başlar ve başarı oranı çok yüksektir. [[K7 s. 1840]] Epiduralde son noktanın daha öznel olması, başlangıcın yavaşlığı, aralık anatomisindeki farklılıklar ve ilacın değişken yayılımı başarıyı daha az öngörülebilir kılar. [[K7 s. 1840]]</p></section>
<section class="wrap blk ders-sec" id="kl22d-test"><h2>Test dozu neyi sınar?</h2>
<p class="intro">Epidural blok spinalden daha fazla lokal anestezik gerektirir ve tam epidural dozun damar içine ya da intratekal verilmesi hemen her zaman toksik etki doğurur. [[K7 s. 1836]]</p>
${kl22dSekil('test','Test dozundan sonra görülen yanıtı yorumlayın','','Zaman ekseni ve bazal 80/dk örnektir; %20 eşiği ve dozlar kitaptan. [[K7 s. 1836–1837]]')}
<p><b>İki belirteç, iki hedef.</b> Klasik test dozunda %1,5 lidokainden 3 mL ve 1:200.000 epinefrin (0,005 mg/mL) bulunur. [[K7 s. 1836]] Lidokain subaraknoid enjeksiyonu, epinefrin damar içi enjeksiyonu fark etmeye yardım eder. [[K7 s. 1836–1837]]</p>
<details class="card"><summary>Test dozundaki miktarları ve yanıtları eşleştirin</summary>
<p>Enjektördeki lidokainin konsantrasyonu %1,5, test için kullanılan çözelti hacmi 3 mL’dir ve intratekal yola giderse etkisini aradığınız toplam lidokain miktarı 45 mg’dır. [[K7 s. 1836]] Aynı hacimdeki epinefrinin konsantrasyonu 0,005 mg/mL, damar içine giderse kalp hızı yanıtı beklenen toplam miktar ise 15 mikrogramdır. [[K7 s. 1836–1837]]</p>
<p>Kalp hızında beklenen artışa hipertansiyonun mutlaka eşlik etmesi gerekmez. [[K7 s. 1837]] Beta bloker alan hastada kalp hızının artmamasını değerlendirirken kan basıncında abartılı bir yükseliş ve bradikardi görülebileceğini hatırlayın. [[K7 s. 1837]]</p></details>
<ol><li><b>Her enjeksiyondan önce aspire et.</b> Kan gelmemesi güvence sağlamaz, iğneden de kateterden de yalancı negatif aspirasyon olabilir. [[K7 s. 1837]] Test dozu ve bölünmüş doz önlemleri her iki enjeksiyon yolu için de geçerlidir. [[K7 s. 1836]]</li>
<li><b>Dozu böl.</b> Negatif aspirasyondan sonra hedef dozun bir bölümü, tipik olarak 5 mL verilir. [[K7 s. 1837]] Amaç, damar içi enjeksiyon olmuşsa nöbet veya dolaşım bozukluğuna varmadan hafif belirtileri fark edebilmektir. [[K7 s. 1837]]</li>
<li><b>Hastayı yeniden değerlendir.</b> Kulak çınlaması ve metalik tat hastanın bildirebileceği belirtilerdir, konuşmanın peltekleşmesi veya zihinsel durum değişikliği gözlenebilir. [[K7 s. 1837]] Her ek dozu yeni bir test olarak değerlendirmek ciddi komplikasyon olasılığını azaltır. [[K7 s. 1837]]</li></ol>
${kl22dSekil('bolus','Sezaryen için ek doz vermeden önce','','Plazma düzeyi eğrileri niteldir; 5 mL bölünmüş doz kitaptan. [[K7 s. 1837]]')}
<div class="note"><b>Doğum analjezisinden sezaryene geçerken.</b> İlk bolus iğneden verildiyse annenin rahat olması sonradan geçirilen kateterin epidural aralıkta olduğunu göstermez. [[K7 s. 1837]] Kateter başlangıçta damara girmiş olabilir veya doğru konumdan daha sonra damar içine ya da intratekal alana kayabilir. [[K7 s. 1837]] Yer değiştirme her an mümkünse de hasta hareket ettiğinde daha olasıdır. [[K7 s. 1837]] Damar içindeki kateterden tam cerrahi doz verilirse sistemik toksisite beklenir. [[K7 s. 1837]]</div>
<p>Başlangıç test dozu, her enjeksiyondan önce aspirasyon ve bölünmüş uygulama birlikte kullanıldığında ağır sistemik toksisite ve total spinal seyrek görülür. [[K7 s. 1837]] Kitap, epidural yapılan her yerde sistemik toksisiteye karşı %20 lipid emülsiyonunun (1,5 mL/kg) hazır bulundurulmasını ister. [[K7 s. 1837]]</p></section>
<section class="wrap blk ders-sec" id="kl22d-yayilim"><h2>Hedef dermatomdan hacme</h2>
<p class="intro">Erişkinde hedeflenen segment başına 1–2 mL genel bir başlangıç tahminidir, epidural blok yüksekliği spinal blok kadar öngörülebilir değildir. [[K7 s. 1837–1838]]</p>
${kl22dSekil('yayilim','L4–L5 girişinden T4 duyu düzeyine','','Hacim = segment sayısı × segment başına 1–2 mL; kolon çizimi şematiktir. [[K7 s. 1837–1838]]')}
<p>Kitaptaki L4–L5 örneğinde hacim aralığı yaklaşık 12–24 mL’dir, segmental blok veya analjezi için daha az hacim gerekir. [[K7 s. 1838]]</p>
<ul><li><b>Yaş ve vücut yapısı.</b> Aynı düzeye ulaşmak için gereken doz yaşla azalır, olası açıklama epidural aralığın boyutunun veya kompliyansının azalmasıdır. [[K7 s. 1838]] Vücut ağırlığı ile doz arasındaki ilişki zayıfken boy, sefalad yayılımı etkiler. [[K7 s. 1838]]</li>
<li><b>Pozisyon.</b> Yerçekiminin etkisi hiperbarik veya hipobarik spinal uygulamadakinden daha sınırlıdır. [[K7 s. 1838]] Lateral dekübit, Trendelenburg veya ters Trendelenburg, istenen dermatomlara yayılımı destekleyebilir. [[K7 s. 1838]]</li>
<li><b>Katkılar.</b> Özellikle opioidlerin etkisi blok süresinden çok niteliği ve yoğunluğu üzerindedir. [[K7 s. 1838]] Epinefrin (5 mikrogram/mL) lidokain, mepivakain ve kloroprokainin etkisini bupivakain, levobupivakain veya ropivakaine göre daha fazla uzatır. [[K7 s. 1838]] Epinefrin ayrıca blok kalitesini artırır, tüm epidural lokal anesteziklerin vasküler emilimini geciktirir ve en yüksek sistemik kan düzeyini düşürür. [[K7 s. 1838]]</li></ul>
<p><b>Blok gerilediğinde.</b> Segment başına 1–2 mL’lik ilk bolus bölünerek verilir. [[K7 s. 1837–1839]] Kateterden sonraki dozlar uygulayıcının ilaç deneyimine göre sabit aralıklarla bolus veya sürekli infüzyon olarak verilebilir ya da yalnız blok bir ölçüde gerilediğinde tekrarlanabilir. [[K7 s. 1839]] Duyu düzeyi gerilemişse başlangıç dozunun üçte biri ile yarısı genellikle yine bölünerek güvenle verilebilir. [[K7 s. 1839]]</p></section>
<section class="wrap blk ders-sec" id="kl22d-ilac"><h2>İlaç ve konsantrasyon seçimi</h2>
<p class="intro">Seçimi önce hedef belirler: cerrahi anestezi, genel anesteziye destek veya analjezi. [[K7 s. 1838]] Beklenen işlem süresi, tek doz kısa veya uzun etkili ilaçla kateter arasında seçim yapmayı sağlar. [[K7 s. 1838]]</p>
${kl22dSekil('ilac','Aynı ajanın farklı konsantrasyonlarını karşılaştırın','','Motor blok basamakları tablodaki sözel derecelerdir. [[K7 s. 1839]]')}
<div class="kl22d-ilaclar">${KL22D_ILAC.map(([ad,hiz,satirlar])=>`<div class="card"><h3>${ad}</h3><p>Blok başlangıcı: ${hiz.toLocaleLowerCase('tr')}. [[K7 s. 1839]]</p><table><thead><tr><th scope="col">Çözelti</th><th scope="col">Duyusal etki</th><th scope="col">Motor blok</th></tr></thead><tbody>${satirlar.map(([oran,duyu,motor])=>`<tr><th scope="row">${oran}</th><td>${duyu}</td><td>${motor} [[K7 s. 1839]]</td></tr>`).join('')}</tbody></table></div>`).join('')}</div>
<details class="card"><summary>Tabloyu klinik hedefe göre okuyun</summary>
<p><b>Analjezi ve motor fonksiyon.</b> Tablodaki analjezik konsantrasyonların hepsinde motor etki aynı mıdır? Lidokain, mepivakain, bupivakain ve ropivakainin analjezi sağlayan satırlarında motor etki minimal olarak belirtilir. [[K7 s. 1839]] Kloroprokainin %2’lik çözeltisinde duyu üzerindeki etki analjezik düzeydeyken motor blok hafif ile orta arasındadır. [[K7 s. 1839]]</p>
<p><b>Yoğun duyu bloğu.</b> Lidokainde %1,5 ile %2 satırlarını karşılaştırın: duyu bloğu her ikisinde de yoğundur, ancak ilkinde motor blok hafif–orta, ikincisinde yoğundur. [[K7 s. 1839]] Mepivakainde ise %1 çözeltiden %2–3’e geçildiğinde analjezinin yerini yoğun duyu bloğu alır ve motor blok da yoğunlaşır. [[K7 s. 1839]]</p>
<p><b>Tablo ve metin birlikte.</b> Bupivakain tablosundaki düşük konsantrasyon aralığı analjeziye karşılık gelir ve kitap doğum analjezisi için daha seyreltik, fentanil içeren bir örnek verir. [[K7 s. 1839–1840]] Yoğun duyu bloğuna karşılık gelen bir konsantrasyon seçerken obstetrideki %0,75 bupivakain kısıtlaması ayrıca dikkate alınır. [[K7 s. 1839]]</p>
<p><b>Başlangıç ve bitiş.</b> Tabloda hızlı, orta veya yavaş olarak sınıflandırılan özellik bloğun başlama hızıdır. [[K7 s. 1839]] Girişimin beklenen süresi ise kısa ya da uzun etkili ajanla tek doz uygulamak veya uzatılabilir bir kateter tekniği seçmek için ayrı bir ölçüttür. [[K7 s. 1838]]</p></details>
<p>Kloroprokain, lidokain ve mepivakain cerrahi anestezide sık kullanılan kısa veya orta etkili ajanlardır. [[K7 s. 1838]] Bupivakain, levobupivakain ve ropivakain daha uzun etkilidir. [[K7 s. 1838]] <a href="#/dersler/farmakoloji/11b">Lokal anesteziklerin farmakolojisi →</a></p>
<ul><li><b>Kloroprokain.</b> Hızlı başlayan, kısa süren ve sistemik toksisitesi çok düşük olan bu ester, epidural opioidlerin analjezik etkisini azaltabilir. [[K7 s. 1839]] Bisülfit veya EDTA içeren eski preparatların büyük hacimde kazara intratekal uygulanmasından sonra kauda ekuina sendromu bildirilmiştir. [[K7 s. 1839]] Bisülfit nörotoksisiteyle, EDTA ise muhtemelen lokal hipokalsemiye bağlı şiddetli sırt ağrısıyla ilişkilendirilmiştir. [[K7 s. 1839]] Kitaba göre çoğu yeni preparat koruyucusuzdur ve bu komplikasyonlarla ilişkilendirilmemiştir, en az bir formülasyon spinal anestezi için onaylıdır. [[K7 s. 1839]]</li>
<li><b>Bupivakain.</b> %0,5 çözelti cerrahi anestezi sağlar. [[K7 s. 1839]] Sezaryende %0,75’lik çözeltinin kazara damar içine verilmesinden sonra kardiyak arrest bildirildiğinden bu konsantrasyon obstetride kullanılmaz. [[K7 s. 1839]] Doğum veya ameliyat sonrası analjezide örneğin %0,0625 bupivakain fentanille birleştirilebilir. [[K7 s. 1839–1840]]</li>
<li><b>Ropivakain.</b> Bupivakainle benzer konsantrasyonlarda yeterli duyu bloğu korunurken motor blok daha hafif olabilir. [[K7 s. 1840]]</li></ul>
${kl22dSekil('ph','Hazır çözeltiden lipid bariyere','','Parçacık oranları niteldir. [[K7 s. 1840]]')}
<p><b>Çözeltinin pH’sı.</b> Ticari çözeltiler kimyasal kararlılık ve bakteriyostaz için asidiktir, üretimde epinefrin eklenenler sade çözeltilerden daha asidiktir. [[K7 s. 1840]] Zayıf baz olan lokal anesteziğin büyük kısmı bu ortamda iyonize hâldedir, lipid bariyeri ise yüksüz biçim geçer. [[K7 s. 1840]]</p>
<p>Enjeksiyondan hemen önce 10 mL lokal anesteziğe 1 mEq sodyum bikarbonat eklenmesi pH’yı ve yüksüz ilaç oranını artırarak başlangıcı hızlandırabilir. [[K7 s. 1840]] Bupivakain pH 6,8’in üzerinde çöktüğünden genellikle bikarbonat eklenmez. [[K7 s. 1840]]</p></section>
<section class="wrap blk ders-sec" id="kl22d-eksik"><h2>Blok eksik kaldığında dağılımı okuyun</h2>
<p class="intro">Blok gelişmediğinde yanlış yerleşimi, blok kısmi olduğunda ise hangi tarafın veya hangi köklerin korunduğunu değerlendirin. [[K7 s. 1840–1841]]</p>
${kl22dSekil('eksik','Bulgudan olası düzeltmeye','','Kökler arkadan (koronal) şematik görünümdedir; gri kök korunmuş, renkli kök bloke. [[K7 s. 1840–1841]]')}
<p>Yumuşak spinal bağlarda belirgin direnç hiç hissedilmeyebilir veya yalancı direnç kaybı oluşabilir. [[K7 s. 1840]] Orta hat girişinde iğne yandan ilerleyip paraspinöz kasa girerse yalancı direnç kaybı oluşabilir. [[K7 s. 1840]] Başarısız bloğun diğer nedenleri arasında intratekal, subdural ve intravenöz enjeksiyon bulunur. [[K7 s. 1840]] <a href="#/dersler/klinik/22e">Yanlış kompartımana enjeksiyon ve komplikasyonlar →</a></p></section>
<section class="wrap blk ders-sec" id="kl22d-hiatus"><h2>Kaudal girişin kemik işaretleri</h2>
<p class="intro">Kaudal aralık epidural aralığın sakral bölümüdür ve giriş, sakral hiatusu örten sakrokoksigeal bağdan yapılır. [[K7 s. 1841]]</p>
${kl22dSekil('hiatus','Koksiksten sakral hiatusa','','Kitap Şekil 45–3 ve 45–23 ile aynı işaretler. [[K7 s. 1841]]')}
<p>S4 ve S5 laminalarının kaynaşmaması hiatusu oluşturur. [[K7 s. 1841]] Koksiksin üzerinde, iki sakral boynuz arasındaki oluk veya çentik palpe edilir, iğne ya da kateter bunun üzerindeki bağı geçer. [[K7 s. 1841]] İki spina iliaka posterior superior ile sakral hiatus bir eşkenar üçgenin köşeleridir. [[K7 s. 1841]]</p>
<p>Bebek ve çocukta kemik işaretler kolay seçilir. [[K7 s. 1841]] Kitap bu bölümde dural kesenin erişkinde S1’e, bebekte yaklaşık S3’e uzandığını belirtir ve bebekte kazara intratekal enjeksiyon riskine dikkat çeker. [[K7 s. 1841]] Yaşlı erişkinde sakrokoksigeal bağın kalsifikasyonu girişi güçleştirebilir veya engelleyebilir. [[K7 s. 1841]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitap bu pasajda erişkin dural kesesinin S1’e uzandığını söyler; aynı bölümün anatomi kısmında ve genel kabulde erişkinde S2, çocukta çoğu kez S3’tür. [[K7 s. 1798]]</div></section>
<section class="wrap blk ders-sec" id="kl22d-kaudal"><h2>Çocukta ve erişkinde kaudal uygulama</h2>
<p class="intro">Çocukta kaudal blok sıklıkla genel anesteziyi destekler ve ameliyattan sonra analjezi sağlar, erişkinde ise anorektal cerrahi için yoğun sakral duyu bloğu sağlayabilir. [[K7 s. 1842–1843]]</p>
${kl22dSekil('pozisyon','Yan yatış ve yüzüstü çakı pozisyonu','','Kitap Şekil 45–23 ve 45–25 ile aynı pozisyonlar. [[K7 s. 1842–1844]]')}
<p>Çocukta diyafram altındaki ürogenital, rektal, inguinal ve alt ekstremite girişimlerinde çoğunlukla genel anestezi indüksiyonundan sonra uygulanır. [[K7 s. 1842]] Bebek ve küçük çocuklarda genel anestezinin olası nörotoksik etkilerine ilişkin kaygılar nedeniyle cerrahi anestezi için rejyonal teknik kullanımı da artmaktadır. [[K7 s. 1842]]</p>
${kl22dSekil('gecis','Kaudal girişin dört basamağı','','Ana metin 45° giriş, Şekil 45–24 açıklaması 90°’ye yakın bağ geçişi tarif eder; sonra açı küçültülür. [[K7 s. 1842–1843]]')}
<ol><li><b>Hazırlık.</b> Çocuk yan veya yüzüstü yatırılır, bir ya da iki kalça fleksiyona alınır ve sakral hiatus palpe edilir. [[K7 s. 1842]] Yardımcı omurgaya nazikçe fleksiyon verir. [[K7 s. 1842]]</li>
<li><b>Bağı geçiş.</b> Steril cilt hazırlığından sonra 18–23 G iğne veya intravenöz kateter sefalade yöneltilir. [[K7 s. 1842]] Ana metin başlangıç açısını 45° verir ve sakrokoksigeal bağ geçilirken bir boşalma hissi tarif eder. [[K7 s. 1842]] Şekil 45–24 açıklaması aynı bağı geçişi 90°’ye yakın gösterir, ardından açı küçültülerek kanala ilerlenir. [[K7 s. 1843]]</li>
<li><b>Enjeksiyondan önce.</b> Kan ve BOS için aspirasyon yapılır, sonuç negatifse enjeksiyona geçilebilir. [[K7 s. 1842]] Bazı klinisyenler test dozu önerir, birçoğu sık aspirasyonla bölünmüş doz kullanır. [[K7 s. 1842]] Ultrason da kaudal blokta kullanılmıştır. [[K7 s. 1842]]</li>
<li><b>İzlem.</b> Epinefrin kullanıldıysa taşikardi veya EKG’de T dalgalarının büyümesi damar içi enjeksiyonu düşündürebilir. [[K7 s. 1842]] Komplikasyonlar seyrektir, ancak total spinal gelişebilir veya damar içi enjeksiyon nöbet ya da kardiyak arreste yol açabilir. [[K7 s. 1842]]</li></ol>
<div class="kl22d-ilaclar"><div class="card"><h3>Çocukta doz</h3><p>Epinefrinli veya epinefrinsiz %0,125–0,25 bupivakain ya da ropivakain, 0,5–1,0 mL/kg hacimde kullanılabilir. [[K7 s. 1843]] Opioid olarak örneğin 30–40 mikrogram/kg morfin eklenebilir, klonidin de sık kullanılır. [[K7 s. 1843]] Analjezi ameliyat sonrasında saatler sürebilir. [[K7 s. 1843]]</p></div>
<div class="card"><h3>Erişkinde anorektal cerrahi</h3><p>Genellikle 15–20 mL %1,5–2,0 lidokain, epinefrinle veya tek başına etkilidir, 50–100 mikrogram fentanil eklenebilir. [[K7 s. 1843–1844]] Sefalad yayılım sınırlıyken yoğun sakral blok elde edilebilir ve enjeksiyon cerrahide kullanılan yüzüstü çakı pozisyonunda yapılabilir. [[K7 s. 1843–1844]] Pilonidal kist varsa iğnenin kist traktından epidural aralığa bakteri taşıma olasılığı nedeniyle bu teknikten kaçınılır. [[K7 s. 1844]]</p></div></div></section>

<section class="wrap blk ders-sec" id="kl22d-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl22d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22d-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl22d-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Doğum epiduralinden sezaryen anestezisine</h3><p>Doğum analjezisi için ilk bolus iğneden verilmiş, ardından kateter takılmıştır ve anne rahattır. [[K7 s. 1837]] Sezaryen için kateterden ek doz vermeden önce bu rahatlığı nasıl yorumlar, uygulamayı nasıl planlarsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>İlk bolusun etkisi sürüyor olabilir, annenin ağrı duymaması kateterin yerini kanıtlamaz. [[K7 s. 1837]]</li>
<li>Test dozunun lidokain bileşeniyle hızlı spinal bloğu, epinefrin bileşeniyle damar içi yanıtı araştırırım. [[K7 s. 1836–1837]] Kontraksiyon veya beta blokajın kalp hızı yanıtını yanıltabileceğini hesaba katarım. [[K7 s. 1837]]</li>
<li>Her enjeksiyondan önce aspire eder, negatif aspirasyonla yetinmeyip genellikle 5 mL’lik bölümlerle ilerlerim. [[K7 s. 1837]] Kulak çınlaması, metalik tat, konuşma ve bilinç değişikliğini izlerim. [[K7 s. 1837]]</li>
<li>Başlangıçta doğru yerleşen kateterin özellikle hareketle damar içine veya intratekal alana kayabileceğini göz önünde tutar, %20 lipid emülsiyonunu hazır bulundururum. [[K7 s. 1837]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Test dozundan iki dal çıkarın: hızlı spinal blok ve kalp hızında belirgin artış. [[K7 s. 1836–1837]] Damar içi yanıta yalancı pozitif ve yalancı negatif birer örnek ekleyin. [[K7 s. 1837]]</div>
<h3>Ek sorular</h3><ul><li>Tek taraflı blokta kateteri ve hastanın pozisyonunu nasıl değiştirirsiniz? [[K7 s. 1841]]</li><li>Obstetride %0,75 bupivakain kullanımından neden vazgeçilmiştir? [[K7 s. 1839]]</li><li>Kaudal blok sırasında hangi EKG değişikliği sizi damar içi enjeksiyon açısından uyarır? [[K7 s. 1842]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl22d-ozet"><h2>Özet</h2><ul class="ozet">
<li>Hedef segment ve istenen motor etki epidural düzey, ilaç ve konsantrasyon seçimine yön verir. [[K7 s. 1831–1832]]</li>
<li>Direnç kaybı veya asılı damla aralığa girişi gösterir, test dozu ve bölünmüş enjeksiyon yanlış kompartımana tam doz verme riskini azaltır. [[K7 s. 1835–1837]]</li>
<li>Yetersiz blokta tek taraflı dağılımı, atlanan segmenti, sakral korunmayı ve viseral ağrıyı ayırt edin. [[K7 s. 1840–1841]]</li>
<li>Kaudal girişin işareti iki sakral boynuz arasındaki hiatustur, erişkin anorektal cerrahisinde cerrahi pozisyon enjeksiyona da uygundur. [[K7 s. 1841–1844]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="22d"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/22c">← Nöroaksiyel teknikler ve spinal anestezi</a><a href="#/dersler/klinik/22e">Sonraki: Nöroaksiyel blok komplikasyonları (PDPH, hematom, total spinal, TNS) →</a></nav></section>`
};
