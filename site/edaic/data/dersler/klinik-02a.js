VERI.sorular = VERI.sorular || {};
VERI.sorular['kl02a-1'] = {
  no: 1, kok: 'Ses değişikliği ve hava yolu', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 566–568]]',
  onermeler: [
    {t:'Krikotiroid kasın motor siniri rekürren laringeal sinirdir.', d:false, n:'Krikotiroid kası superior laringeal sinirin dış dalı uyarır. [[K7 s. 567]]'},
    {t:'Posterior krikoaritenoid kas ses tellerini açar.', d:true, n:'Posterior kas abdüksiyon, lateral kas başlıca addüksiyon yapar. [[K7 s. 567]]'},
    {t:'Akut iki taraflı rekürren sinir felci stridora yol açabilir.', d:true, n:'Superior dallar sağlamsa krikotiroidlerin karşılanmayan gerilimi solunumu güçleştirebilir. [[K7 s. 568]]'},
    {t:'İki taraflı vagal hasarda ses telleri gergin kalır.', d:false, n:'Her iki motor yolun kaybıyla teller gevşek ve orta konumdadır. [[K7 s. 568]]'},
    {t:'Dilin arka üçte birinde genel duyu lingual sinirle taşınır.', d:false, n:'Bu bölgede hem genel duyuyu hem tadı IX. kraniyal sinir taşır. [[K7 s. 566]]'}
  ]
};
VERI.sorular['kl02a-2'] = {
  no: 2, kok: 'Muayene ve oksijen rezervi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 570–571]] [[K7 s. 577]]',
  onermeler: [
    {t:'Erişkinde kesiciler arasında en az 3 cm açıklık istenir.', d:true, n:'Ağız açıklığı için istenen mesafe 3 cm veya üzeridir. [[K7 s. 570]]'},
    {t:'Mallampati IV görünümünde yumuşak damak seçilir.', d:false, n:'Sınıf IV’te yalnız sert damak görünür. [[K7 s. 571]]'},
    {t:'Üst dudağı alt kesicilerle ısıramamak zor entübasyonu düşündürür.', d:true, n:'Üst dudağın alt sınırını aşabilmek ise daha kolay entübasyonu düşündürür. [[K7 s. 571]]'},
    {t:'Gebelik hem oksijen gereksinimi hem de rezerv üzerinden apne toleransını azaltabilir.', d:true, n:'Gebelikte tüketim artar ve fonksiyonel rezidüel kapasite azalır. [[K7 s. 577]]'},
    {t:'Apneik oksijenasyon için gazın akciğere ulaşabileceği açık bir yol gerekir.', d:true, n:'Alveol basıncı düştüğünde açık hava yolundan oksijen içeri çekilebilir. [[K7 s. 577]]'}
  ]
};
VERI.sorular['kl02a-3'] = {
  no: 3, kok: 'Balon, maske ve yardımcı araçlar', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 574–580]]',
  onermeler: [
    {t:'Yüksek devre basıncı ve hareketsiz göğüs öncelikle maske kenarında kaçağı düşündürür.', d:false, n:'Bu birliktelikte hava yolunda veya hortumda tıkanıklık aranır. [[K7 s. 578]]'},
    {t:'Erişkin Guedel No. 4 genellikle 90 mm uzunluğundadır.', d:true, n:'Küçük, orta ve büyük erişkin boyları sırasıyla 80, 90 ve 100 mm’dir. [[K7 s. 574]]'},
    {t:'Çeneyi kaldırırken basınç mandibulanın altındaki yumuşak dokuya uygulanır.', d:false, n:'Parmaklar mandibulanın kemik kısmından destek alır. [[K7 s. 578]]'},
    {t:'Ekspirasyondaki valf tipi tıkanma, bu fazda çeneyi öne itme bırakılınca düzelebilir.', d:true, n:'Manevranın ekspirasyon sırasında gevşetilmesi gazın çıkışını kolaylaştırabilir. [[K7 s. 579]]'},
    {t:'Uzun maske uygulamasında trigeminal sinir dalları basıya uğrayabilir.', d:true, n:'Uzamış bası trigeminal veya fasiyal dalları zedeleyebilir. [[K7 s. 579–580]]'}
  ]
};

// Her seçimin açıklaması [ad, metin]; şekil kurulmadan önce de okunabilir.
const KL02A_SECIM = {
  rutin: [
    ['Değerlendirme','Her anestezik işlemden önce hava yolu değerlendirilir; hedef, tüple ya da tüpsüz etkin ventilasyondur. [[K7 s. 570]] Zor entübasyon bekleniyorsa fleksibl fiberoptik bronkoskop hemen erişilebilir olmalıdır; her rutin entübasyonda odada bulunması gerekmez. [[K7 s. 574]]'],
    ['Gereç kontrolü','Genel anestezi için sıradaki hazırlık, girişimde kullanılacak araçların elde ve çalışır durumda olmasını sağlamaktır. [[K7 s. 569]] Tepsideki gereçler (kesik çerçeveli fiberoptik bronkoskop hariç) rutin olarak hazır bulunur. [[K7 s. 573–574]]'],
    ['Pozisyon ve O₂','Rutin dizide pozisyonu denitrojenasyon izler. [[K7 s. 569]] Maskeyle birkaç dakika oksijen verilerek FRC’deki azot uzaklaştırılır. [[K7 s. 577]]'],
    ['Balon ve maske','Çoğu durumda ilk ventilasyon yöntemi balon ve maskedir; hızlı seri veya planlı uyanık entübasyonda yaklaşım farklıdır. [[K7 s. 577]] Oral ya da nazal kanül hava yolunu açık tutmaya yardım eder. [[K7 s. 579]]'],
    ['Tüp veya LMA','Gerekiyorsa trakea entübe edilir veya laringeal maske yerleştirilir. [[K7 s. 569]] Laringoskoplar, farklı boyda tüpler, stile ve buji ile tüp dışı hava yolu araçları bu basamağın gereçleridir. [[K7 s. 573–574]]'],
    ['Doğrulama','Yerleşimi doğrulamak ayrı bir basamaktır ve rutin dizinin sonunda ekstübasyon yer alır. [[K7 s. 569]] Sürekli kapnografik CO₂ trakeal yerleşimi en iyi doğrular ama bronş entübasyonunu dışlamaz. [[K7 s. 563]]']
  ],
  sinir: [
    ['Sağlam','Posterior krikoaritenoid kas telleri açar, temel kapatıcı lateral krikoaritenoiddir. [[K7 s. 567]] Krikotiroid kası superior laringeal sinirin dış dalı, diğer iç kasları rekürren laringeal sinir uyarır. [[K7 s. 567]] Şekilde teller inspiryumda açılır.'],
    ['Tek rekürren','Rekürren laringeal sinir bir tarafta hasar gördüğünde o taraftaki ses teli felç olur ve sesin niteliği değişir. [[K7 s. 568]]'],
    ['İki rekürren','Superior laringeal sinirler çalışıyorsa krikotiroidlerin gerilimini dengeleyecek kas etkinliği kaybolur; akut iki taraflı felç stridor ve solunum sıkıntısı yapabilir. [[K7 s. 568]] Kronik iki taraflı kayıpta larinks kaslarının atrofisi gibi uyum mekanizmalarıyla hava yolu sorunları seyrekleşir. [[K7 s. 568]]'],
    ['İki superior','Tek krikotiroid kasın denervasyonu çok silik bulgu verir. [[K7 s. 567]] İki taraflı superior laringeal felçte ses kısılabilir ya da çabuk yorulabilir, ancak hava yolu kontrolü korunur. [[K7 s. 567–568]]'],
    ['İki vagus','Superior ve rekürren dallar birlikte devre dışı kaldığında teller süksinilkolin sonrası gibi gevşek ve orta konumdadır. [[K7 s. 568]] Konuşma ciddi ölçüde bozulsa da hava yolu kontrolü nadiren sorun olur. [[K7 s. 568]]']
  ],
  damak: [
    ['I','Sınıf I’de damak kavsinin tamamı ve iki yandaki boğaz pilikaları tabanlarına kadar seçilir. [[K7 s. 571]]'],
    ['II','Sınıf II’de pilikaların yalnız üst bölümü seçilir, uvulanın büyük bölümü görüş alanındadır. [[K7 s. 571]]'],
    ['III','Sınıf III’te görülebilen yapılar sert damak ve yumuşak damakla sınırlıdır. [[K7 s. 571]]'],
    ['IV','Sınıf IV’te yalnız sert damak seçilir. [[K7 s. 571]] Oturur hastadaki sınıf III veya IV görünüm, laringoskopide derece III veya IV görüşle karşılaşılabileceğini düşündürür. [[K7 s. 570–571]]']
  ],
  ultrason: [
    ['Halka','Önünüzde trakeanın enine kesiti varsa önce kıkırdağı bulun, ardından bunun arkasındaki anekoik alana bakın. [[K7 s. 572]] Siyah alan, ses demetinin yoğun halka kıkırdağından geçerken zayıflamasıyla oluşan gölgedir. [[K7 s. 572]]'],
    ['Trakeal geçiş','Tüp ilerlerken tek bir durağan kesitten çok, probun altında nerenin hareket ettiğine dikkat edin. [[K7 s. 572–573]] Gerçek zamanlı hareket en sık trakea kıkırdağının hemen derinindeki hafif parlak alanda seçilir. [[K7 s. 572–573]]'],
    ['Özofageal geçiş','Özofagus trakeanın arkasında ve yanında görülür. [[K7 s. 573]] Proksimal özofagusta iki paralel ekojen çizgi, lümenden geçen tüpün iç ve dış duvarıdır. [[K7 s. 573]]']
  ],
  kanul: [
    ['Tonus kaybı','Anestezi altında genioglossus gibi kasların tonusu azalınca dil ve epiglot farinks arka duvarına düşer; nazal yoldan gelen gaz ilerleyemez. [[K7 s. 574]]'],
    ['Çene itişi','Başı yeniden konumlandırmak, çeneyi kaldırmak ya da öne itmek hava yolunu açmada tercih edilen yöntemlerdir. [[K7 s. 574]]'],
    ['Oral kanül','Oral kanülün kavisli bölümü dili izler; dil ile epiglotu farinks arka duvarından uzaklaştırarak arada bir hava geçidi bırakır. [[K7 s. 575]] Erişkin boyları 80, 90 ve 100 mm’dir (Guedel No. 3, 4, 5). [[K7 s. 574]]'],
    ['Nazal kanül','Kayganlaştırılan kanül burun pasajının tabanı boyunca ilerler; yerindeyken distal uç epiglotun hemen üzerinde kalır. [[K7 s. 575]] Boyu burun deliği–kulak yolu ağzı mesafesiyle tahmin edilir; oral kanülden yaklaşık 2–4 cm uzundur. [[K7 s. 575]]']
  ],
  rampa: [
    ['Koklama','Koklama pozisyonu oral ve faringeal eksenlerin göreli olarak hizalanmasını sağlar; hava yolu girişiminde baştan doğru pozisyon büyük kolaylık sağlar. [[K7 s. 576]]'],
    ['Servikal şüphe','Servikal omurga patolojisi düşünülüyorsa ilgili grafiler uygun uzman tarafından değerlendirilip güvenli bulunana kadar baş nötr tutulur ve boyun eksen boyunca stabilize edilir. [[K7 s. 576–577]]'],
    ['Obez: 30° rampa','Morbid obez hasta yukarı eğimli 30° rampaya yerleştirilir. [[K7 s. 577]]'],
    ['Obez: düz yatış','Morbid obez hastada sırtüstü yatış fonksiyonel rezidüel kapasiteyi (FRC) azaltır; ventilasyon bozulursa oksijen daha hızlı düşer. [[K7 s. 577]]']
  ],
  rezerv: [
    ['O₂ akışı yok','Normal FRC 2 L kabul edildiğinde preoksijenasyonla bu hacmin %90’a kadarı oksijenle dolabilir; normal tüketim 200–250 mL/dk olduğundan kitap yaklaşık 5–8 dakikalık ek rezerv verir; indüksiyondan sonra ventilasyon gecikirse apne süresinin uzaması güvenliği artırır. [[K7 s. 577]] Sepsis ve gebelik tüketimi artırır; morbid obezite, gebelik ve asit FRC’yi küçültür; desatürasyona kadar geçen süre kısalır. [[K7 s. 577]]'],
    ['%100 O₂ akışı','FRC’den kana geçen oksijen, kandan alveole gelen karbondioksitten fazladır; alveolde oluşan negatif basınç oksijeni akciğere çeker. [[K7 s. 577]] Açık hava yolu ve %100 oksijen akışıyla arter satürasyonu ventilasyon olmadan da daha uzun korunabilir. [[K7 s. 577]]']
  ],
  maske: [
    ['Gazın yolu','Devreden gelen oksijen veya anestezik gaz dik açılı bağlantı ve 22 mm ağızdan maskeye, oradan hastaya ulaşır. [[K7 s. 575]] Saydam gövdede ekspiryumda nemli gazın buğusu, kusmuk varsa kusmuk hemen görülür. [[K7 s. 575]] Ağzın çevresindeki kancalara baş kayışı takılabilir. [[K7 s. 575]]'],
    ['Kaçak','Yastıklı kenarın konturu farklı yüz şekillerine uyum sağlar. [[K7 s. 575]] Kenardan belirgin kaçak olduğunda rezervuar balonu, basınç sınırlama valfi kapalı olsa bile sönmeye devam edebilir. [[K7 s. 578]]'],
    ['Ölü boşluk','Maske gövdesi ile yüz arasındaki gaz araç ölü boşluğudur. Pediatrik Rendell–Baker–Soucek maskesinin sığ gövdesi bu ölü boşluğu en aza indirir. [[K7 s. 575–576]]']
  ],
  tutus: [
    ['Tek el','Sol başparmak ve işaret parmağı maskeyi yüze bastırır, sağ el balonu sıkar. [[K7 s. 578]] Orta ve yüzük parmağı kemik mandibulayı kavrar, bu tutuş atlanto-oksipital eklemde ekstansiyonu kolaylaştırır; serçe parmağın çene açısının altından çeneyi öne kaldırması hava yolunu açmada en önemli harekettir. [[K7 s. 578]]'],
    ['İki el','Başparmaklar maskeyi aşağı tutarken parmak uçları veya boğumları mandibulayı öne alır; balonu bir yardımcı sıkar ya da cihazın ventilatörü kullanılır. [[K7 s. 579]]'],
    ['Yanlış yer','Parmak basısı yakındaki yumuşak dokulara değil kemik mandibulaya uygulanmalıdır. [[K7 s. 578]] Şekilde yumuşak dokuya bası dili geriye iterek hava yolunu kapatır.']
  ],
  sorun: [
    ['Olağan','Hava yolu açıksa balon sıkıldığında göğüs yükselir. [[K7 s. 580]] Etkili ventilasyonda soluk sonu CO₂ saptanır ve saydam maskede buğulanma görülür. [[K7 s. 580]] Maskeyle pozitif basınç olağanda 20 cmH₂O ile sınırlanır. [[K7 s. 579]]'],
    ['Balon sönüyor','Ayarlanabilir basınç sınırlayıcı (APL) valf kapalıyken rezervuar balonunun sönmeye devam etmesi genellikle maske çevresinde önemli gaz kaçağını gösterir. [[K7 s. 563]] [[K7 s. 578]]'],
    ['Basınç yüksek','Basınç yükselmesine rağmen göğüs çok az kalkıyor ve solunum sesi çok az duyuluyorsa tıkanıklık hava yolunda veya devre hortumunda olabilir. [[K7 s. 578]]'],
    ['Soluk çıkmıyor','Ekspirasyonda tıkanma aşırı maske basısından ya da çene itişinin tek yönlü valf etkisinden olabilir. [[K7 s. 579]] İlkinde maske basısını azaltın, ikincisinde çene itişini ekspirasyon sırasında bırakın. [[K7 s. 579]]']
  ]
};
const KL02A_DERECE = [
  'Laringoskopi derece I’de ses telleri ve aralarındaki açıklık geniş biçimde görünür. [[K7 s. 570]]',
  'Derece II’de glottisin yalnız bir bölümü seçilir. [[K7 s. 570]]',
  'Derece III’te epiglot görülür ancak ses telleri görünmez. [[K7 s. 570]]',
  'Derece IV’te epiglot da seçilemez. [[K7 s. 570]]'
];
const KL02A_BASLIK = {
  tutus:'Maske ve mandibula üzerindeki kuvvetler', ultrason:'Enine kesitte trakea ve özofagus',
  rutin:'Rutin dizide hangi gereç devrede?', sinir:'Hangi sinir, hangi ses teli konumu?', damak:'Ağız muayenesi ve laringoskopik görünüm',
  kanul:'Dil düşünce: çene itişi, oral ve nazal kanül', maske:'Maskede gazın izlediği yol', rampa:'Koklama, nötr baş ve 30° rampa',
  rezerv:'FRC’deki oksijen deposu apnede ne kadar dayanır?', sorun:'Balon, basınç ve göğüs hareketinden nedene'
};
const KL02A_DIP = {
  rutin:'Şematik gereç çizimleri; liste K7 s. 573–574. Kesik çerçeve: yalnız zor entübasyon beklenirken. [[K7 s. 574]]',
  sinir:'Şematik laringoskopik görünüm; tellerin konumları niteldir. [[K7 s. 567–568]]',
  damak:'Şematik ağız ve larinks görünümü; Mallampati sınıfları ve laringoskopik dereceler K7 s. 570–571.',
  ultrason:'Şematik enine boyun görüntüsü; özofagus trakeanın arkasında ve yanındadır. Tiroid ve kayış kasları yer işareti olarak şematik eklenmiştir. [[K7 s. 572–573]]',
  kanul:'Şematik orta sagittal kesit; ön taraf solda. [[K7 s. 574–575]]',
  rampa:'Şematik kesit ve FRC göstergesi; tek sayısal değer 30° rampadır; yastık şematiktir. [[K7 s. 576–577]]',
  rezerv:'Kaba hesap: FRC × O₂ oranı ÷ tüketim, doğrusal tüketim varsayımı. Yeşil bant kitabın normal hasta için verdiği 5–8 dk ek rezervdir; kesikli oda havası (%21) çizgisi karşılaştırma içindir, kitapta yoktur. [[K7 s. 577]]',
  maske:'Şematik maske kesiti; 22 mm ağız ve parçalar K7 s. 575–576.',
  tutus:'Şematik kuvvet okları; tek ve iki elle tutuş K7 s. 578–579.',
  sorun:'Şematik devre; ibre değerleri niteldir, yalnız 20 cmH₂O sınırı kitaptandır. [[K7 s. 578–580]]'
};
const KL02A_RESIM = {
  kanul: ['Oral ve nazal kanülü karşılaştırın. [[K7 s. 574–575]]',
    'Kavisli bölüm dili izler; dil ile epiglotu farinks arka duvarından uzaklaştırarak hava geçidi bırakır. [[K7 s. 575]] Erişkin boyları 80, 90 ve 100 mm’dir. [[K7 s. 574]]',
    'Boyu burun deliği–kulak yolu ağzı mesafesiyle tahmin edilir; oral kanülden yaklaşık 2–4 cm uzundur. [[K7 s. 575]]',
    'Burun pasajının tabanı boyunca ilerler; yerindeyken distal uç epiglotun hemen üzerinde kalır. [[K7 s. 575]]'],
  maske: ['Açıklığı, gövdeyi ve kenarı seçin. [[K7 s. 575]]',
    '22 mm açıklığa dik açılı bağlantı takılır; devreden gelen gaz bu yolla maskeye ulaşır. [[K7 s. 575]]',
    'Saydam gövdede ekspiryumda nemli gaz ve kusmuk görülür. [[K7 s. 575]] Maskede buğulanma olmaması etkisiz ventilasyon işaretidir. [[K7 s. 580]]',
    'Kenarın konturu yüz şekillerine uyar. [[K7 s. 575]] Belirgin kaçakta balon, APL kapalıyken bile söner. [[K7 s. 578]]'],
  rampa: ['Morbid obez hastada baş ve gövdenin masaya göre yönünü inceleyin. [[K7 s. 577]]',
    'Destek baş tarafına doğru yükselir; kitap morbid obez hasta için yukarı eğimli 30° rampa önerir. [[K7 s. 577]]',
    'Sırtüstü yatış FRC’yi azaltır; ventilasyon kesilirse oksijen daha hızlı düşer. [[K7 s. 577]]']
};
const kl02aResim = (id) => `<div class="viz"><div class="viz-head"><h3>${KL02A_BASLIK[id]}${typeof document !== 'undefined' && document.documentElement.lang === 'en' ? ' · image' : ' · resim'}</h3></div><div data-viz="kl02a_${id}_res">${KL02A_RESIM[id].map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite">${KL02A_RESIM[id][0]}</p></div>`;
const kl02aSekil = (id) => `<div class="viz"><div class="viz-head"><h3>${KL02A_BASLIK[id]}</h3></div><div data-viz="kl02a_${id}">${KL02A_SECIM[id].map(s => '<p><b>'+s[0]+'</b> · '+s[1]+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${KL02A_DIP[id]}</p></div>`;
const KL02A_NAV = [['plan','Hazırlık'],['anatomi','Anatomi'],['muayene','Değerlendirme'],['kanul','Kanüller'],['pozisyon','Pozisyon'],['oksijen','Oksijen rezervi'],['maske','Maske tekniği'],['sorun','Sorun giderme'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
SAYFALAR['dersler/klinik/02a'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 2 · Ders 02a', baslik:'Hava yolu anatomisi, değerlendirme, preoksijenasyon ve maske ventilasyonu',
  lede:'Maske yüzü örtüyor ama göğüs kalkmıyor. Balonun davranışı, devre basıncı ve solunum sesleri bir sonraki adımınızı nasıl değiştirir?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL02A_NAV.map(([id,ad],i)=>'<button type="button" data-scroll="kl02a-'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl02a-plan"><h2>Hava yolunu açmadan önce</h2>
<p class="intro">İlk muayenede entübasyonun güçlüğünü tahmin etmeye çalışırken asıl hedefi koruyun: hasta tüple veya tüpsüz etkin biçimde ventile edilebilmelidir. [[K7 s. 570]]</p>
<ol class="kl02a-dizi"><li>Değerlendirme</li><li>Hazırlık ve gereç kontrolü</li><li>Pozisyon</li><li>Preoksijenasyon (denitrojenasyon)</li><li>Balon ve maske ventilasyonu</li><li>Gerekiyorsa trakeal entübasyon veya laringeal maske</li><li>Yerleşimin doğrulanması</li><li>Ekstübasyon [[K7 s. 569]]</li></ol>
${kl02aSekil('rutin')}
<h3>Hangi gereç elinizin altında olmalı?</h3>
<ul><li><b>Oksijen ve ventilasyon.</b> Bir oksijen kaynağı, balon ve yüz maskesi ile gerektiğinde sekresyonları uzaklaştıracak aspirasyon donanımı hazır bulunmalıdır. [[K7 s. 573–574]]</li>
<li><b>Girişim seçenekleri.</b> Direkt laringoskop ve video laringoskopun yanında farklı boylarda endotrakeal tüp (ETT), stile ve buji bulunmalıdır. [[K7 s. 573–574]] Oral, nazal ve supraglottik hava yolları tüp dışındaki seçeneklerdir. [[K7 s. 574]]</li>
<li><b>İzlem ve damar yolu.</b> Nabız oksimetresi, CO₂ algılayıcı (tercihen dalga biçimini gösteren kapnometre), stetoskop, kan basıncı ve EKG monitörleri, tespit bandı ve intravenöz erişim gerekir. [[K7 s. 574]]</li>
<li><b>Zor entübasyon beklentisi.</b> Fleksibl fiberoptik bronkoskop hemen erişilebilir olmalıdır; her rutin entübasyonda odada bulunması gerekmez. [[K7 s. 574]]</li></ul>
<details class="kl02a-detay"><summary>Yerleşimden sonra hangi bulgular güvenlik açısından önem taşır?</summary>
<p>Laringeal maske farinks sekresyonlarına karşı larinksi kısmen korur, mide içeriğinin regürjitasyonuna karşı koruma sağlamaz. [[K7 s. 563]] ETT kafını pozitif basınçlı ventilasyonda kaçağı önleyen en az hava ile şişirmek trakea mukozasına iletilen basıncı sınırlar. [[K7 s. 563]]</p>
<p>Kaf krikoidin üzerinde ele gelmemelidir; uzun süre larinks içinde kalması ameliyat sonrası ses kısıklığı ve kazara ekstübasyon riskini artırır. [[K7 s. 563]]</p>
<p><b>Özofagusta mı?</b> Fark edilmeyen özofagus entübasyonu ağır sonuçlar doğurabilir. [[K7 s. 564]] Tüp ucunun tellerden geçtiğini görün, ventilasyon sırasında iki akciğeri dinleyin ve midede fokurdama olmadığını kontrol edin. [[K7 s. 564]] Ekshale CO₂ analizi en güvenilir otomatik yöntemdir; akciğer grafisi, hava yolu ultrasonu veya fiberoptik bronkoskopi de yerleşimin değerlendirilmesinde kullanılabilir. [[K7 s. 564]]</p>
<p><b>Ana bronşta mı?</b> Sürekli kapnografik CO₂ trakeal girişi en iyi doğrulayan bulgudur, ancak tüp bronşa ilerlemiş olabilir. [[K7 s. 563]] İlk ipucu sıklıkla tepe inspiratuvar basıncın yükselmesidir. [[K7 s. 563]] Tek taraflı solunum sesi, balon kompliyansında azalma ve şişerken kafın suprasternal çentikte hissedilememesi de uyarıcıdır. [[K7 s. 564]] Beklenmedik hipoksi görülebilir; yüksek inspire oksijen konsantrasyonunda oksimetre bu amaçla güvenilmezdir. [[K7 s. 564]]</p>
<p>Laringospazmda kapalı hava yoluna karşı solumaya çalışan hasta çok negatif intratorasik basınç oluşturabilir; özellikle sağlıklı hastada negatif basınçlı akciğer ödemi gelişebilir. [[K7 s. 564]]</p></details></section>

<section class="wrap blk ders-sec" id="kl02a-anatomi"><h2>Hava yolu boyunca duyu ve hareket</h2>
<p class="intro">Epiglot yutma sırasında larinksin açıklığı olan glottisi örter; ses tellerini hareket ettiren kaslarda ise kaybedilen sinire göre ses ve solunum farklı etkilenir. [[K7 s. 565–568]]</p>
${kl02aSekil('sinir')}
<details class="kl02a-detay"><summary>Sinir hasarlarını yan yana karşılaştırın</summary>
<table><caption>Larinks motor sinirlerinde kaybın tarafı ve süresi [[K7 s. 567–568]]</caption><thead><tr><th>Hasar</th><th>Beklenen bulgu</th></tr></thead><tbody>
<tr><th>Tek superior laringeal</th><td>Krikotiroid kasın tek taraflı kaybı çok az belirti verir. [[K7 s. 567–568]]</td></tr>
<tr><th>İki superior laringeal</th><td>Ses kısıklığı veya konuşurken çabuk yorulma olabilir; hava yolu kontrolü sürer. [[K7 s. 568]]</td></tr>
<tr><th>Tek rekürren laringeal</th><td>Aynı taraftaki telin felci ses kısıklığıyla kendini gösterir. [[K7 s. 568]]</td></tr>
<tr><th>İki rekürren, akut</th><td>Üst laringeal dallar sağlamsa stridor ve solunum sıkıntısı gelişebilir. [[K7 s. 568]]</td></tr>
<tr><th>İki rekürren, kronik</th><td>Ses kaybı (afoni) görülebilir; zamanla gelişen uyum nedeniyle hava yolu sorunları akut felce göre daha seyrektir. [[K7 s. 568]]</td></tr>
<tr><th>Tek vagus</th><td>Tek taraflı vagal hasarın ses bulgusu ses kısıklığıdır. [[K7 s. 568]]</td></tr>
<tr><th>İki vagus</th><td>Afoni gelişebilir; gevşek teller orta konumda kaldığından hava yolu kontrolü genellikle korunur. [[K7 s. 568]]</td></tr>
</tbody></table></details>
<h3>Burundan karinaya</h3>
<p>Üst hava yolu burun, ağız, farinks, larinks, trakea ve ana bronşlardan oluşur. [[K7 s. 564]] Burun nazofarinkse, ağız orofarinkse açılır; önde damakla ayrılan bu iki yol arkada farinkste birleşir. [[K7 s. 564]] Ağız ve farinks sindirim yolunun da parçalarıdır; larinks yapıları trakeaya aspirasyonun önlenmesine katkıda bulunur. [[K7 s. 564]]</p>
<p>U biçimli fibromüsküler farinks, kafa tabanından özofagus girişindeki krikoide uzanır. [[K7 s. 564]] Nazofarinks, orofarinks ve laringofarinks önde sırasıyla burun boşluğu, ağız ve larinks ile ilişkilidir. [[K7 s. 564–565]] Dil kökündeki epiglot orofarinks ile hipofarinksin işlevsel sınırıdır. [[K7 s. 565]]</p>
<p>Larinksin bağ ve kaslarla bir arada tutulan dokuz kıkırdağından tiroid, krikoid ve epiglot tektir; aritenoid, kornikulat ve kuneiform kıkırdaklar çifttir. [[K7 s. 565]] Tiroid kıkırdak, ses tellerinin oluşumuna katılan konus elastikusu korur. [[K7 s. 565]]</p>
<p>Larinkse kan tiroid arterlerinin dallarından gelir. [[K7 s. 568]] Dış karotisin ilk dalı superior tiroid arteri, tiroid ile krikoid arasındaki membranın yan kenarında seyreder; dalı olan krikotiroid arter membranın üst bölümünü çaprazlar. [[K7 s. 568–569]]</p>
<p>Krikoidin altından başlayan trakeanın ön duvarında kıkırdak halkalar, arka duvarında membran bulunur. [[K7 s. 569]] Sağ ve sol ana bronşların ayrıldığı karina bu yolun sonudur. [[K7 s. 569]]</p>
<h3>Hangi yüzeyin duyusu hangi sinirden gelir?</h3>
<ul><li><b>Burun.</b> Ön mukozanın genel duyusu V1’in anterior etmoidal dalıyla, arka mukozanınki V2’nin sfenopalatin dallarıyla taşınır. [[K7 s. 566]] Koku duyusunu I. kraniyal sinir taşır. [[K7 s. 566]]</li>
<li><b>Damak ve farinks.</b> V2’den gelen palatin sinirler sert ve yumuşak damağın üst ve alt yüzlerine duyu lifleri verir. [[K7 s. 566]] IX. sinir ayrıca farinks tavanını, tonsilleri ve yumuşak damağın alt yüzünü innerve eder. [[K7 s. 566]]</li>
<li><b>Dil.</b> Ön üçte ikide genel duyu V3’ün lingual dalıyla, tat VII. sinirin dallarıyla iletilir. [[K7 s. 566]] Arka üçte birde her iki işlevi de glossofaringeal sinir üstlenir. [[K7 s. 566]]</li>
<li><b>Epiglottan trakeaya.</b> Epiglot altında duyuyu vagus sağlar; superior laringeal sinirin iç dalı epiglot ile ses telleri arasından duyu taşır, dış dalı motordur. [[K7 s. 567]] Tellerin altındaki larinks ile trakeanın innervasyonu rekürren laringeal sinirden gelir. [[K7 s. 567]]</li></ul>
<p>Larinks kaslarının motor siniri rekürren laringeal sinirdir; tek istisna, superior laringeal sinirin dış dalının uyardığı krikotiroid kastır. [[K7 s. 567]] Posterior krikoaritenoid telleri açar, temel kapatıcı lateral krikoaritenoiddir; fonasyon sırasında birden fazla kas birlikte çalışır. [[K7 s. 567]]</p>
<p>Anatomik kesitleri inceleyin · <a href="#/dersler/anatomi/01a">Ağız, damak ve burun</a> · <a href="#/dersler/anatomi/01b">Farinks ve yutma</a> · <a href="#/dersler/anatomi/01c">Larinks</a> · <a href="#/dersler/anatomi/01d">Trakea ve ana bronşlar</a></p></section>

<section class="wrap blk ders-sec" id="kl02a-muayene"><h2>Yatak başında güçlüğü tahmin etme</h2>
<p class="intro">Mallampati muayenesinde oturan hastanın ağız boşluğuna göre dilinin büyüklüğünü değerlendirirsiniz; dil farinks yapılarını örttükçe entübasyon güçleşebilir. [[K7 s. 570–571]]</p>
${kl02aSekil('damak')}
<ul><li><b>Ağız açıklığı.</b> Erişkinde üst ve alt kesiciler arasında 3 cm veya daha fazla mesafe istenir. [[K7 s. 570]]</li>
<li><b>Tiromental mesafe.</b> Çene ucu ile tiroid kıkırdağın üst çentiği arasını değerlendirin; üç parmak genişliğinden fazla olması istenir. [[K7 s. 571]]</li>
<li><b>Boyun çevresi.</b> Çevrenin 17 inçten büyük olması glottis açıklığını görme güçlüğüyle ilişkilidir. [[K7 s. 571]]</li>
<li><b>Üst dudak ısırma testi.</b> Hastadan alt kesicileriyle üst dudağını ısırmasını isteyin. [[K7 s. 571]] Isıramaması zor entübasyonu, üst dudağın alt sınırının ötesini ısırabilmesi ise daha kolay bir entübasyon olasılığını düşündürür. [[K7 s. 571]]</li></ul>
<details class="kl02a-detay"><summary>Ağız muayenesindeki sınıf ile laringoskopideki dereceyi ayırın</summary>
<p>İlk gözlemde hasta oturur ve bakılan yer ağızdan görülen farinks yapılarıdır. [[K7 s. 570–571]] İkinci gözlemde laringoskopi sırasında görülebilen larinks yapıları değerlendirilir. [[K7 s. 570]]</p>
<ul><li><b>Derece I ve II.</b> Kitabın laringoskopi çiziminde derece I’de ses telleri ve aralarındaki açıklık geniş biçimde görünür; derece II’de glottisin yalnız bir bölümü seçilir. [[K7 s. 570]]</li>
<li><b>Derece III ve IV.</b> Derece III çiziminde epiglot görülebilir ancak ses telleri görünmez; derece IV’te epiglot da seçilemez. [[K7 s. 570]]</li></ul>
<p>Ameliyat öncesi ağız muayenesinde sınıf III ya da IV saptamak bir güçlük beklentisi oluşturur; kesin laringoskopik görünüm ancak girişim sırasında değerlendirilir. [[K7 s. 570–571]]</p></details>
<p>Bu bulguların zor entübasyonu saptamadaki duyarlılığı sınırlı olabilir; olumsuz bulgu bulunmaması görece kolay entübasyonu düşündürür. [[K7 s. 571]] Muayene güven verse bile beklenmedik güçlükle karşılaşılabileceğinden hazırlığı sürdürün. [[K7 s. 571]]</p>
<p>Kitap, vücut kitle indeksi 30 kg/m² ve üzerinde olan hastalarla giderek daha sık karşılaşıldığını belirtir. [[K7 s. 571]] Morbid obezitede baş ve boyun anatomisi görece olağan olabilir; bazı hastalarda ise fazla faringeal doku ve geniş boyun hem entübasyonu hem maskeyle ventilasyonu güçleştirir. [[K7 s. 571]]</p>
<aside class="note plain"><b>Atlas notu.</b> Kitap morbid obeziteyi VKİ ≥30 kg/m² ile birlikte anar; VKİ ≥30 obeziteyi tanımlar, morbid (sınıf III) obezite eşiği VKİ ≥40 kg/m²’dir.</aside>
<h3>Ultrasonla hangi soruya yanıt aranır?</h3>
${kl02aSekil('ultrason')}
<ul><li><b>Trakea nerede?</b> Enine kesitte halkaların yoğun kıkırdağı ultrason demetini zayıflatır; arkadaki anekoik alan akustik gölgedir. [[K7 s. 572]]</li>
<li><b>Tüp nereden geçiyor?</b> Trakeal geçiş sırasında gerçek zamanlı hareket çoğunlukla kıkırdağın hemen derinindeki hafif ekojenite artışı alanında seçilir. [[K7 s. 572–573]] Özofagus entübasyonu örneğinde trakeanın arka yanında, proksimal özofagusta görülen paralel iki ekojen çizgi tüpün iç ve dış duvarlarına karşılık gelir. [[K7 s. 573]]</li>
<li><b>Giriş yeri nerede?</b> Ultrason tüpün yerini doğrulamaya yardımcı olur; acil krikotiroidotomide krikotiroid membranı bulmak için de kullanılabilir. [[K7 s. 571–572]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl02a-kanul"><h2>Dil ile farinks arka duvarı arasında bir geçit</h2>
<p class="intro">Anestezi altında üst hava yolu kas tonusu azalınca, örneğin genioglossus zayıflayınca, dil ve epiglot geriye düşüp farinks arka duvarına dayanabilir. [[K7 s. 574]]</p>
${kl02aSekil('kanul')}
<div class="viz"><div class="viz-head"><h3>Kanüllerin sagittal kesitte yerleşimi</h3></div><div data-viz="kl02a_kanul_yerinde_res"><p>Oral kanül dili izler. Nazal kanülün ucu epiglotun hemen üzerinde kalır. [[K7 s. 575]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
${kl02aResim('kanul')}
<p>Önce baş pozisyonunu düzeltin, çeneyi kaldırın veya öne itin. [[K7 s. 574]] Açılan yolu korumak için ağızdan ya da burundan yerleştirilen bir kanül, dil ile arka duvar arasında gazın geçebileceği bir kanal oluşturur. [[K7 s. 574]]</p>
<h3>Oral yolu seçerken</h3>
<p>Orofaringeal kanül dilin kıvrımını izler ve dil ile epiglotu arka duvardan uzak tutar. [[K7 s. 575]] Uyanık ya da yüzeyel anestezi altındaki hastada larinks refleksleri korunmuşsa yerleştirme sırasında öksürük, hatta laringospazm gelişebilir. [[K7 s. 574]] Reflekslerin baskılanması ve dilin bir dil basacağı ile aşağı alınması oral kanülün yerleştirilmesini bazen kolaylaştırır. [[K7 s. 574]]</p>
<ul class="kl02a-boy"><li>Küçük · Guedel No. 3 · 80 mm [[K7 s. 574]]</li><li>Orta · Guedel No. 4 · 90 mm [[K7 s. 574]]</li><li>Büyük · Guedel No. 5 · 100 mm [[K7 s. 574]]</li></ul>
<h3>Nazal yolu seçerken</h3>
<p>Gereken uzunluğu burun deliğinden dış kulak yolu ağzına kadar olan mesafeyle tahmin edin; nazal kanül oral kanülden yaklaşık 2–4 cm daha uzun olmalıdır. [[K7 s. 575]] Ucu epiglotun hemen üstüne uzanır. [[K7 s. 575]]</p>
<ul><li><b>Kanama riski.</b> Antikoagülan kullanan veya trombositopenik hastada epistaksis riski nedeniyle nazal kanülden kaçınmak gerekebilir; kullanılacaksa dikkatle ilerlenir. [[K7 s. 575]] Önceden fenilefrin veya oksimetazolin hidroklorür içeren vazokonstriktör burun spreyi uygulanması riski azaltabilir. [[K7 s. 575]]</li>
<li><b>Kafa tabanı kırığı.</b> Bir nazogastrik tüpün kraniyal boşluğa girdiği bildirilmiştir; bu hastalarda hem nazal hava yolu hem nazogastrik tüp dikkat gerektirir. [[K7 s. 575]]</li>
<li><b>İlerleme yolu.</b> Burundan geçirilen nazal kanül, nazogastrik kateter veya nazotrakeal tüp kayganlaştırıldıktan sonra burun pasajının tabanı boyunca ilerletilir. [[K7 s. 575]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02a-pozisyon"><h2>Baş ve gövdeyi yerleştirme</h2>
<p class="intro">Koklama pozisyonu oral ve faringeal eksenleri birbirine yaklaştırır; servikal patoloji şüphesi ve morbid obezite pozisyon seçimini değiştirir. [[K7 s. 576–577]]</p>
${kl02aSekil('rampa')}${kl02aResim('rampa')}
<figure class="kl02a-aci"><svg viewBox="0 0 300 155" role="img" aria-label="Yatay masa ile 30 derece yükselen destek arasındaki açı"><path d="M32 20 L240 140 H32 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><path d="M185 140 A55 55 0 0 1 192.37 112.5" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="140" y="131" fill="var(--ink)" font-size="20">30°</text></svg><figcaption>Resimde baş ve gövdenin desteklenişini, bu kesitte ise yataya göre önerilen 30° açıyı inceleyin. [[K7 s. 577]]</figcaption></figure>
<ul><li><b>Olağan girişim.</b> Hastaya hava yolu manipülasyonunu kolaylaştıracak pozisyonu baştan verin; koklama pozisyonunda hedef oral ve faringeal eksenlerin göreli hizalanmasıdır. [[K7 s. 576]]</li>
<li><b>Servikal omurga şüphesi.</b> İlgili grafiler uygun uzman tarafından değerlendirilip servikal omurga güvenli bulunana kadar baş nötr tutulur ve boyun eksen boyunca stabilize edilir. [[K7 s. 576–577]]</li>
<li><b>Morbid obezite.</b> Sırtüstü yatışta FRC azalır; ventilasyon bozulursa oksijen düzeyi daha hızlı düşer. [[K7 s. 577]] Baş ve gövde için önerilen yükselen rampa açısı 30°’dir. [[K7 s. 577]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02a-oksijen"><h2>Ventilasyon gecikirse rezerv ne kadar dayanır?</h2>
<p class="intro">Mümkün olduğunda her hava yolu girişiminden önce maskeyle oksijen verilir; amaç indüksiyon öncesinde akciğerde kalan gazın oksijen içeriğini artırmaktır. [[K7 s. 577]]</p>
${kl02aSekil('rezerv')}
<p><b>İndüksiyondan önce.</b> Hasta maskeden birkaç dakika oksijen soluduğunda FRC içindeki azot uzaklaşır. [[K7 s. 577]] Böylece indüksiyondan sonra hemen ventile edilemezse oksijen tüketimi bir süre akciğerdeki rezervden karşılanabilir. [[K7 s. 577]]</p>
<details class="kl02a-detay"><summary>Rezervi hesaplarken hangi varsayımları yapıyorsunuz?</summary>
<p>Önce depoya bakın: 2 L FRC içinde oksijen oranı %90’a ulaşmışsa, bu hacimde yaklaşık 1,8 L oksijen vardır (2 L × 0,90). [[K7 s. 577]] Sonra bu depodan dakikada ne kadar oksijen kullanıldığını sorun; kitabın normal tüketim aralığı 200–250 mL/dk’dır. [[K7 s. 577]]</p>
<p>Örneğin gebelikte aynı hacmi ve aynı tüketimi varsayamazsınız; akciğerdeki başlangıç rezervi küçülürken dakikadaki gereksinim yükselir. [[K7 s. 577]] Sepsiste kitabın vurguladığı değişiklik artmış tüketim, asitte ise azalmış FRC’dir. [[K7 s. 577]] Bu koşullarda normal hasta için verilen 5–8 dakikalık ek rezervi doğrudan hastaya aktarmayın. [[K7 s. 577]]</p>
<p><a href="#/dersler/fizyoloji/12">FRC’yi hacim şemasında inceleyin · Statik akciğer hacimleri</a></p></details>
<p><b>Apne sırasında.</b> Açık bir hava yolu varsa farinkse verilen oksijen, soluk hareketi olmadan da akciğere çekilebilir. [[K7 s. 577]] Kitapta tarif edilen %100 oksijen akışıyla bu mekanizma, zor hava yolunda tekrarlanan girişimler için ek süre sağlayabilir. [[K7 s. 577]]</p></section>

<section class="wrap blk ders-sec" id="kl02a-maske"><h2>Bir el maskede, diğer el balonda</h2>
<p class="intro">Maske ventilasyonunun iki koşulu vardır: maske kenarı yüzle sızdırmaz temas kurmalı ve gazın akciğere geçeceği hava yolu açık olmalıdır. [[K7 s. 578]]</p>
${kl02aSekil('maske')}${kl02aResim('maske')}
<p>Yüzün biçimine uyum sağlayan kenar, devreden verilen oksijen veya anestezik gazın hastaya ulaşmasını sağlar. [[K7 s. 575]] Maskenin 22 mm’lik ağzı anestezi devresine dik açılı bir bağlantıyla birleşir. [[K7 s. 575]] Saydam gövde ekshale nemin yoğunlaşmasını ve kusmuk varsa hemen görülmesini sağlar. [[K7 s. 575]]</p>
<p>Bazı maskelerde açıklığın çevresindeki kancalara baş kayışı takılarak sürekli elle tutma gereksinimi azaltılır. [[K7 s. 575]] Pediatrik Rendell–Baker–Soucek maskesinin sığ gövdesi araç ölü boşluğunu en aza indirir. [[K7 s. 575–576]]</p>
<h3>Ne zaman balon ve maske?</h3>
<p>Çoğu durumda ilk ventilasyon yöntemi balon ve maskedir; hızlı seri entübasyon ile planlı uyanık entübasyon bu sıranın istisnalarıdır. [[K7 s. 577]] Hızlı seri indüksiyonda özellikle tok hastada veya mide boşalması gecikmişse mideyi şişirmemek ve aspirasyon olasılığını azaltmak için maske ventilasyonundan kaçınılır. [[K7 s. 577]] Acilde hastayı oksijenlemek için aspirasyon riski gözetilerek entübasyon girişiminden önce maske ventilasyonu uygulanabilir. [[K7 s. 577–578]]</p>
<h3>Parmakların görevini ayırın</h3>
${kl02aSekil('tutus')}
<div class="viz"><div class="viz-head"><h3>Maskeyi tutan elin temas noktaları</h3></div><div data-viz="kl02a_tutus_res"><p>Tek ve iki elle tutuşta maske ve mandibula üzerindeki temas noktalarını karşılaştırın. [[K7 s. 578–579]]</p></div><p class="viz-cap" aria-live="polite"></p></div>

<ol><li>Sol başparmak ve işaret parmağı maskeyi yüze doğru bastırırken sağ el rezervuar balonunu sıkarak pozitif basınç oluşturur. [[K7 s. 578]]</li>
<li>Orta ve yüzük parmağı kemik mandibulayı kavrar; bu tutuş atlanto-oksipital eklemde ekstansiyonu kolaylaştırır. [[K7 s. 578]] Komşu yumuşak dokulara parmak basısı uygulamayın. [[K7 s. 578]]</li>
<li>Serçe parmağı mandibula açısının altına yerleştirip çeneyi öne kaldırın; tek elle tutuşta hava yolunun açılması için en önemli hareket budur. [[K7 s. 578]] Kitap bu el yerleşiminin manken veya hasta üzerinde gösterilerek daha kolay öğretildiğini belirtir. [[K7 s. 578]]</li></ol>
<p><b>İki el gerekirse.</b> Başparmaklarla maskeyi tutarken parmak uçları veya boğumlarıyla çeneyi öne taşıyın; böylece hem çene itişi hem de sızdırmazlık sağlanabilir. [[K7 s. 579]] Bu sırada balonu bir yardımcı sıkabilir veya anestezi cihazının ventilatörü kullanılabilir. [[K7 s. 579]]</p></section>

<section class="wrap blk ders-sec" id="kl02a-sorun"><h2>Göğüs kalkmıyorsa</h2>
<p class="intro">Açık bir hava yolunda balon sıkıldığında göğüs yükselir; hareketin kaybında devre basıncını, verilen soluğun geri dönüşünü ve maske temasını birlikte değerlendirin. [[K7 s. 578–580]]</p>
${kl02aSekil('sorun')}
<p><b>Etkinliği kontrol edin.</b> Göğsün kalkmaması, soluk sonu CO₂ saptanmaması ve saydam maskede buğulanma görülmemesi etkisiz ventilasyon bulgularıdır. [[K7 s. 580]] Üst hava yolunda gevşeklik veya fazla faringeal dokunun yol açtığı tıkanmada oral ya da nazal hava yolu kullanılabilir. [[K7 s. 580]]</p>
<ul><li><b>Hasta ile maske arasındaki temas.</b> Morbid obezite, sakal veya kraniyofasiyal deformite balon ve maskeyle ventilasyonu güçleştirebilir. [[K7 s. 580]] Dişsiz hastada maske kenarını özellikle yanaklara sızdırmaz biçimde oturtmak güç olabilir. [[K7 s. 580]]</li>
<li><b>Mideyi şişirmemek.</b> Maskeyle pozitif basınç olağanda 20 cmH₂O ile sınırlandırılır. [[K7 s. 579]] Ventilasyon sağlansa bile oral veya nazofaringeal kanül gerekli hava yolu basıncını ve mideye giden gaz miktarını azaltabilir. [[K7 s. 579]]</li>
<li><b>Sinirleri korumak.</b> Uzun süreli maske basısı trigeminal veya fasiyal sinir dallarını zedeleyebilir. [[K7 s. 579–580]] Spontan solunumda pozitif hava yolu basıncı olmadığından sızdırmazlık için hafif bası yeterlidir. [[K7 s. 580]] Uzamış uygulamada maskenin ve kayışların yerini düzenli olarak değiştirin. [[K7 s. 580]]</li>
<li><b>Korneayı korumak.</b> Maske ve parmakların göze temasından kaçının; kornea abrazyonu riskini azaltmak için göz kapaklarını mümkün olan en kısa sürede bantlayarak kapatın. [[K7 s. 580]]</li></ul>
<details class="kl02a-detay"><summary>Maske temasını artırmak hangi bulguda işe yarar?</summary>
<p>Balonun kapalı APL’ye rağmen sönmeye devam ettiği durumda maskenin yüze oturduğu hattı inceleyin; özellikle dişsiz hastanın yanaklarında sızdırmaz temas sağlamak güçtür. [[K7 s. 578–580]] İki elle tutuş, maskeyi yerinde tutma ile çeneyi öne kaldırma işlerini aynı anda yapmaya olanak verir. [[K7 s. 579]]</p>
<p>Gaz girişi sağlandığı halde ekspirasyon engelleniyorsa fazla maske basısı sorunun kendisi olabilir. [[K7 s. 579]] Bu durumda daha çok bastırmak yerine maskeye uygulanan kuvveti azaltın; sorun çene itişinin valf etkisiyse değişikliği ekspirasyon fazında yapın. [[K7 s. 579]]</p></details>
<p>Çoğu hastada maske ve oral ya da nazal kanül hava yolunu açık tutmaya yeter. [[K7 s. 579]] Geçmişte anestezi sıklıkla yalnız maske veya ETT ile sürdürülürken supraglottik araçlar yetersiz maske ventilasyonunda kurtarma ve entübasyon gerekmeyen hastada rutin yönetim seçeneği sağlamıştır. [[K7 s. 580]]</p></section>

<section class="wrap blk ders-sec" id="kl02a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl02a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl02a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl02a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl02a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="note plain"><b>Senaryo.</b> Morbid obezitesi olan hastada indüksiyon sonrası balonu sıkarken devre basıncı yükseliyor, göğüs çok az kalkıyor ve solunum sesleri zayıf. [[K7 s. 571]] [[K7 s. 578]] Hazırlıktan başlayarak bulguyu nasıl yorumlarsınız?</div>
<h3>Cevap iskeleti</h3><ol><li>Ağız açıklığı, Mallampati görünümü, tiromental mesafe, boyun çevresi ve üst dudak ısırma testiyle değerlendiririm; güven verici muayenede de güçlüğe hazırlanırım. [[K7 s. 570–571]]</li>
<li>Oksijen, ventilasyon, aspirasyon ve alternatif hava yolu araçlarını kontrol ederim; morbid obezitede 30° rampa kullanıp indüksiyondan önce preoksijenasyon uygularım. [[K7 s. 573–574]] [[K7 s. 577]]</li>
<li>Bu basınç ve göğüs hareketi birlikteliğinde hava yolu ile devre hortumunu tıkanma yönünden değerlendiririm. [[K7 s. 578]] Çeneyi kemikten kaldırır, gerekirse iki elle tutuş ve yardımcıyla balon ventilasyonu veya uygun bir kanül kullanırım. [[K7 s. 578–580]]</li>
<li>Göğüs hareketini, ekshale CO₂’yi ve maskede yoğunlaşmayı değerlendiririm; pozitif basıncı olağanda 20 cmH₂O ile sınırlarım. [[K7 s. 579–580]] Yeterli ventilasyon sağlanamazsa supraglottik araç kurtarma seçeneğidir. [[K7 s. 580]]</li></ol>
<p><b>Çizin/Anlatın.</b> Balondan başlayarak iki dal çizin: kapalı APL’ye rağmen sönen balon ve yüksek basınca rağmen kalkmayan göğüs. Her dalda ilk kontrol edeceğiniz yeri gösterin. [[K7 s. 578]]</p>
<p><b>Ek sorular.</b> Gebelik apne rezervini hangi iki mekanizmayla azaltır? [[K7 s. 577]] Ekspirasyon engellenirse iki elle tutuşu nasıl değiştirirsiniz? [[K7 s. 579]] Sürekli kapnografik CO₂ hangi hatalı tüp yerleşimini dışlamaz? [[K7 s. 563]]</p></section>
<section class="wrap blk ders-sec" id="kl02a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Akut iki taraflı rekürren sinir kaybı stridor yapabilir; superior laringeal sinirin iki taraflı kaybında ise ses yorulabilir ve hava yolu korunur. [[K7 s. 568]]</li>
<li>Rahat görünen bir hava yolunda bile beklenmedik güçlük için hazırlık gerekir. [[K7 s. 571]]</li>
<li>Preoksijenasyon FRC’deki azotu uzaklaştırır; küçük rezerv veya yüksek tüketim apnede kazanılan süreyi kısaltır. [[K7 s. 577]]</li>
<li>Kapalı APL ile sönen balonda kaçağı, yüksek basınçla birlikte az göğüs hareketinde hava yolu veya devre tıkanmasını arayın. [[K7 s. 578]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="02a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/01b">← Premedikasyon, perioperatif dokümantasyon ve olgu tartışması</a><a href="#/dersler/klinik/02b">Sonraki: Supraglottik hava yolu araçları, laringoskoplar ve video laringoskopi →</a></nav></section>`
};
