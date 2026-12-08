VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23b-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Omuz cerrahisinde interskalen yaklaşımı değerlendiriniz.', kaynak: '[[K7 s. 1876–1881]]',
  onermeler: [
    {t:'Ulnar sinir en yoğun bloke edilen sinirlerdendir.', d:false, n:'Ulnar sinirin C8 ve T1 lifleri genellikle korunur. [[K7 s. 1876]]'},
    {t:'İki taraflı interskalen blok kesin kontrendikedir.', d:true, n:'Aynı taraf frenik sinir bloktan neredeyse her zaman etkilenir ve iki taraflı uygulama kesin kontrendikedir. [[K7 s. 1878]]'},
    {t:'Horner sendromu rekürren laringeal sinirin blokajına bağlıdır.', d:false, n:'Horner sendromu servikotorasik gangliyona giden sempatik liflerin blokajıyla gelişir. [[K7 s. 1878]]'},
    {t:'Enjeksiyon hacmi arttıkça frenik blok olasılığı artar.', d:true, n:'İnterskalen aralığa verilen hacim büyüdükçe frenik sinirin de bloke olma olasılığı yükselir. [[K7 s. 1881]]'},
    {t:'Omuzun tamamında cerrahi anestezi için interkostobrakiyal sinir güvenle kapsam içinde sayılır.', d:false, n:'T2 kökenli interkostobrakiyal sinirin çoğu kez ayrıca bloke edilmesi gerekir. [[K7 s. 1878]]'}
  ]
};
VERI.sorular['kl23b-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Klavikulanın üstünde ve altında görülen yapıları karşılaştırınız.', kaynak: '[[K7 s. 1883–1888]]',
  onermeler: [
    {t:'Supraklaviküler kesitte pleksus çoğunlukla subklaviyen arterin posterolateralindedir.', d:true, n:'Hipoekoik disk kümesi arterin hemen yüzeyelinde ve posterolateralinde izlenir. [[K7 s. 1883]]'},
    {t:'Solunum hareketi plevrayı komşu ilk kaburgadan ayırmaya yardım eder.', d:true, n:'İlk kaburganın yanında plevra solunumla hareket eder. [[K7 s. 1883]]'},
    {t:'İnfraklaviküler kesitte lateral kord arterin kaudalinde görülür.', d:false, n:'Lateral kord sefalik, medial kord kaudal yerleşir. [[K7 s. 1888]]'},
    {t:'İnfraklaviküler perinöral kateterin hedefi aksiller arterin arkasındadır.', d:true, n:'Kateter, aksiller arter ile posterior kord arasına yerleştirilir. [[K7 s. 1888]]'},
    {t:'İnfraklaviküler blokta T2 interkostobrakiyal alanı korunur.', d:true, n:'Kord düzeyindeki blok interkostobrakiyal siniri kapsamaz. [[K7 s. 1885]]'}
  ]
};
VERI.sorular['kl23b-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'Aksiller yaklaşımın kapsamı ve tekniği için karar veriniz.', kaynak: '[[K7 s. 1889–1892]]',
  onermeler: [
    {t:'Aksiller sinir aksiller blok enjeksiyonunun distalinde ayrılır.', d:false, n:'Aksiller sinir enjeksiyon yerinin proksimalinde ayrıldığı için genellikle korunur. [[K7 s. 1889]]'},
    {t:'Fasya bölmeleri nedeniyle ayrı enjeksiyonlar gerekebilir.', d:true, n:'Terminal sinirler çevresindeki fasya ilacın diğer sinirlere ulaşmasını sınırlayabilir. [[K7 s. 1889–1891]]'},
    {t:'Müskülokütanöz sinir lateral antebrakiyal kutanöz sinir olarak sonlanır.', d:true, n:'Bu devamlılık lateral önkol cerrahisinde müskülokütanöz sinirin de bloke edilmesini gerektirir. [[K7 s. 1892]]'},
    {t:'Aksiller kateter, infraklaviküler infüzyondan daha iyi analjezi sağlar.', d:false, n:'İnfraklaviküler infüzyon daha iyi analjezi sağlar. [[K7 s. 1891]]'},
    {t:'İğnenin zedelediği küçük venler lokal anesteziğin dolaşıma geçmesine yol açabilir.', d:true, n:'Aksillanın yoğun damar ağı bu emilim riskini doğurur. [[K7 s. 1891]]'}
  ]
};

const KL23B_OKUMA = {
  dallar: [
    'Pektoralis minörün lateral kenarında lateral korddan median sinire lateral dal ayrılır, kord müskülokütanöz sinir olarak sürer. [[K7 s. 1875]]',
    'Aynı düzeyde medial kord median sinire medial dalını verir ve ulnar sinir olarak devam eder. [[K7 s. 1875]]',
    'Posterior kordun büyük yan dalı aksiller sinirdir, kordun devamı ise radial sinirdir. [[K7 s. 1875]]',
    'Lokal anestezik pleksus boyunca istenen etkiye göre bırakılır: interskalen düzey omuz ve proksimal humerus, supraklaviküler, infraklaviküler ve aksiller düzeyler humerus ortasının distalindeki girişimler içindir. [[K7 s. 1875]]'
  ],
  halkalar: [
    'Kısa eksende ön ve orta skalen kas arasındaki parlak kenarlı üç koyu halka C5, C6 ve C7 kökleri olabilir. [[K7 s. 1879]] Bu okumada omuz analjezisi için seçilen aralık, yüzeye en yakın iki kök olan C5 ve C6 arasına düşer. [[K7 s. 1879]]',
    'Aynı görünümün ikinci bir açıklaması C5 kökü ile C6 kökünün iki ayrı kökçüğünün kesite girmesidir. [[K7 s. 1879]] Dolayısıyla üç ayrı halka sayılması tek başına üç ayrı spinal sinir kökünün görüldüğünü göstermez. [[K7 s. 1879]]',
    'Daha seyrek olarak kesitteki üç halka üst, orta ve alt trunkusa karşılık gelir. [[K7 s. 1879]] Bunların anatomik kimliğini belirlemek gerekiyorsa yapıların proksimale doğru devamı izlenebilir, ancak kitap bu izlemin rutin olarak gerekli olmadığını belirtir. [[K7 s. 1879]]'
  ],
  yayilim: [
    'Omuz ameliyatından sonra analjezi amaçlanıyorsa ultrasonla görülen yayılım hedef sinirlere ulaştığında 10 mL gibi düşük bir hacim yeterli olabilir. [[K7 s. 1881]]',
    'Cerrahi anestezi için kitapta sık kullanılan hacim 20–30 mL olarak verilir. [[K7 s. 1881]] Hacim büyüdükçe aynı taraftaki frenik sinirin de etkilenme olasılığı artar. [[K7 s. 1881]]'
  ],
  pencere: [
    'Subklaviyen arteri bulun ve hemen derinindeki parlak çizgiyi izleyerek ilk kaburgayı tanıyın. [[K7 s. 1883]] Kaburga yanındaki plevra solunumla hareket eder. [[K7 s. 1883]]',
    'Arterin yüzeyelinde ve posterolateralindeki koyu diskler üzüm salkımını andırır. [[K7 s. 1883]] Anatomi değişebilse de diskler çoğunlukla üst, orta ve alt trunkusun ön ve arka divizyonlarıdır. [[K7 s. 1883–1884]]',
    'Arter, pleksus ve ilk kaburganın sınırladığı köşe cebi önemli bir enjeksiyon hedefi olarak bildirilmiştir. [[K7 s. 1885]] İlacı bu cepte tutmanın üst ekstremitede cerrahi anestezi sağlarken frenik blok sıklığını azaltabileceği öne sürülmüştür. [[K7 s. 1885]]'
  ],
  kose: [
    'İlk kaburganın üst kenarı arterin hemen derininde izlenir ve köşe cebinin kemik sınırını oluşturur. [[K7 s. 1883–1885]]',
    'Subklaviyen arter kolayca tanınır, iğne ucu arterin dış yanında kalacak şekilde pleksusa doğru ilerletilir. [[K7 s. 1883–1885]]',
    'Üst, orta ve alt trunkusların ön ve arka divizyonları arterin posterolateralinde bir demet oluşturabilir. [[K7 s. 1883–1884]]',
    'Düzlem içi iğne posterolateralden anteromediale ilerler, ucu görüldüğünde aspirasyon ve kademeli enjeksiyonla ilacın pleksus çevresindeki yayılımı izlenir. [[K7 s. 1884–1885]]'
  ],
  secim: [
    'Omuzun kemik ve cilt alanlarını birlikte değerlendirin. [[K7 s. 1876–1878]] İnterskalen blok omuz ve proksimal humerusu hedefler, ancak supraklaviküler kutanöz sinir C3–C4 kökenlidir. [[K7 s. 1876]] Tüm omuzda cerrahi anestezi istendiğinde bu sinirle birlikte T2 interkostobrakiyal sinir için de ek blok gerekebilir. [[K7 s. 1878]]',
    'Dirsek ameliyatında supraklaviküler yaklaşım yoğun anestezi sağlayabilir, ancak alt trunkusun lifleri ilacın yayıldığı alanın dışında kalabilir. [[K7 s. 1881–1882]] En sık korunan distal dal ulnar sinirdir. [[K7 s. 1881]] Pleksusu yalnız bir kesitte incelemek yerine probu baş ve ayak yönünde izleyerek alt trunkusu belirlemek ve anesteziğin bu hedefe ulaşmasını sağlamak önerilir. [[K7 s. 1881]]',
    'Dirseğin distalindeki girişimde cerrahi anestezinin yanı sıra sürekli analjezi amaçlandığında kord düzeyindeki hedef her iki amaç için de kullanılabilir. [[K7 s. 1885–1888]] Aksiller arter ile posterior kord arasındaki enjeksiyon alanı kateterin de hedefidir ve buradan uygulanan infüzyon diğer iki distal kateter yerleşiminden daha iyi analjezi sağlar. [[K7 s. 1888]]',
    'Aksiller yaklaşımda cerrahi alan önkolun dış yanına uzanıyorsa arter çevresindeki terminal sinirleri bulmak tek başına yeterli olmayabilir. [[K7 s. 1889–1892]] Müskülokütanöz sinir daha yukarıda ayrıldığı için olağan enjeksiyonla korunur ve lateral önkolun duyusunu taşıyan terminal dalı cerrahi alana girer. [[K7 s. 1889–1892]] Bu nedenle kaslar arasında ayrıca görülmesi ve bloke edilmesi gerekir. [[K7 s. 1891–1892]]'
  ],
  kordlar: [
    'Aksiller arteri kısa eksende bulun ve kordların yerini bu damara göre tarif edin. [[K7 s. 1887–1888]]',
    'Aksiller ven de arterle birlikte enine kesitte tanınır. [[K7 s. 1888]]',
    'Lateral kord parasagittal kesitte aksiller arterin baş tarafında hiperekoik bir demet olarak görünür. [[K7 s. 1887–1888]]',
    'Medial kord aynı kesitte aksiller arterin ayak tarafında görülür. [[K7 s. 1888]]',
    'Posterior kord arterin arkasındadır ve enjeksiyon için arterle bu kord arasındaki aralık hedeflenir. [[K7 s. 1888]]'
  ],
  pozisyon: [
    'Hasta sırtüstü yatırılır, başı girişimin karşı tarafına çevrilir. [[K7 s. 1891]]',
    'Kol 90° abdüksiyona getirilir veya ameliyat tarafındaki el başın arkasına alınır. [[K7 s. 1891]]',
    'Aksillada arter nabzı palpe edilir ve yeri ultrason incelemesi için referans olarak işaretlenir. [[K7 s. 1891]]'
  ]
};
const kl23bSekilNotu = {
  dallar:'Şematik pleksus: arterin arkasındaki posterior divizyonlar ve posterior kord soluk çizilmiştir. Kökler, trunkuslar, divizyonlar, kordlar ve dallar [[K7 s. 1874–1875]].',
  halkalar:'Şematik kısa eksen ultrason görünümü (lineer prob, iğne lateralden düzlem içi); ✱ omuz analjezisi için hedef. [[K7 s. 1879–1881]]',
  yayilim:'Şematik kesit; yayılımın büyüklüğü ve frenik sinire temas ettiği hacim niteldir, kitapta eşik verilmez. Kitap, düzgün uygulanmış interskalen blokun aynı taraf frenik sinirini hemen her zaman bloke ettiğini, bazı düşük hacimli ultrason tekniklerinde ise daha az olduğunu belirtir. [[K7 s. 1878]] Hacimler (10 mL, 20–30 mL) kitaptandır. [[K7 s. 1881]]',
  pencere:'Şematik kısa eksen ultrason görünümü (iğne lateralden düzlem içi). [[K7 s. 1883–1885]]',
  kose:'Şematik kesit, iğnenin yönünü ve köşe cebinin sınırlarını gösterir. [[K7 s. 1884–1885]]',
  kordlar:'Şematik renkli kesitte kordların artere göre konumu gösterilmiştir. [[K7 s. 1888]]',
  secim:'Şematik: kırmızı kesik çizgi çoğunlukla korunan, turuncu kesik çizgi ayrıca blok gerektirebilen ya da güvenilir biçimde bloke olmayan sinir. [[K7 s. 1876–1892]]'
};
const kl23bSekil = (id, ad) => `<div class="viz kl23b-sekil"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl23b_${id}">${KL23B_OKUMA[id].map(s => '<p>'+s+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${kl23bSekilNotu[id] ? '<p class="viz-foot">'+kl23bSekilNotu[id]+'</p>' : ''}</div>`;
const kl23bNav = [['anatomi','Pleksus'],['interskalen','İnterskalen'],['supra','Supraklaviküler'],['infra','İnfraklaviküler'],['aksiller','Aksiller'],['secim','Blok seçimi'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];

SAYFALAR['dersler/klinik/23b'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 23 · Ders 23b',
  baslik:'Brakiyal pleksus blokları (interskalen, supraklaviküler, infraklaviküler, aksiller)',
  lede:'Omuz ve proksimal humerus girişimlerinde pleksusa boyunda yaklaşılırken dirsek ve distalindeki cerrahide klavikula çevresi veya aksilla seçilebilir. [[K7 s. 1875–1876]] [[K7 s. 1881]] [[K7 s. 1885]] [[K7 s. 1889]]',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${kl23bNav.map(([id,ad])=>'<button type="button" data-scroll="kl23b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl23b-anatomi"><h2>Kökten terminal sinire</h2>
<p class="intro">İntervertebral foramenlerden çıkan C5–C8 ve T1 spinal sinirlerinin ön dalları brakiyal pleksusu oluşturur, C4 ve T2 katkısı genellikle azdır veya yoktur. [[K7 s. 1874]]</p>
${kl23bSekil('dallar','Bir kord seçin ve iki dalını izleyin')}
<ol><li><b>Skalen aralık.</b> Kökler ön ve orta skalen kaslar arasında birleşerek dikey konumlarına göre üst, orta ve alt adı verilen üç trunkusu oluşturur. [[K7 s. 1874]]</li>
<li><b>Birinci kaburga ve klavikula.</b> Her trunkus birinci kaburganın lateral kenarını aşarken klavikulanın altından geçer ve ön ile arka divizyona ayrılır. [[K7 s. 1874]]</li>
<li><b>Klavikulanın altı.</b> Divizyonlardan gelen lifler yeniden birleşir ve aksiller artere göre adlandırılan lateral, medial ve posterior kordları oluşturur. [[K7 s. 1874–1875]]</li></ol>
<p>Lokal anesteziğin pleksus boyunca hangi düzeye bırakılacağı cerrahi alana bağlıdır. [[K7 s. 1875]] İnterskalen yaklaşım omuz ve proksimal humerusu, diğer üç yaklaşım humerus ortasının distalindeki girişimleri hedefler. [[K7 s. 1875]]</p>
<a href="#/dersler/anatomi/04b">Anatomi 04b · Brakiyal pleksusun oluşumu ve komşulukları</a></section>

<section class="wrap blk ders-sec" id="kl23b-interskalen"><h2>İnterskalen blok · Omuz ve üst kol</h2>
<p class="intro">En yoğun blok C5–C7 köklerindedir, C8–T1 kökenli ulnar sinir genellikle korunur. [[K7 s. 1876]] Bu nedenle dirsek düzeyindeki veya daha distaldeki ameliyatlar için interskalen yaklaşım uygun değildir. [[K7 s. 1876]]</p>
${kl23bSekil('yayilim','Analjezi veya cerrahi anestezi için hacmi karşılaştırın')}
<h3>Omuzun hangi alanları ayrıca değerlendirilir?</h3>
<p>Tüm omuzda cerrahi anestezi için supraklaviküler sinir (C3–C4) ile interkostobrakiyal sinirin (T2) genellikle ayrıca bloke edilmesi gerekir. [[K7 s. 1878]] Klavikula redüksiyonu ve fiksasyonu sonrası analjezi için de supraklaviküler kutanöz dalı kapsayan ek bir servikal pleksus bloğu gerekebilir. [[K7 s. 1876]] Sürekli interskalen blok omuz cerrahisinden sonra güçlü analjezi sağlar. [[K7 s. 1878]]</p>
<h3>Krikoid düzeyinden hedef aralığa</h3>
<ol><li>Hasta sırtüstü yatarken başı karşı tarafa en çok 30° çevirip krikoid kıkırdak düzeyinde (C6) skalen aralığı palpe edin. [[K7 s. 1878–1879]] Dış juguler ven sıklıkla oluğu bu düzeyde çaprazlar. [[K7 s. 1878]] Hastanın başını dirence karşı kaldırıp çevirmesi kas sınırlarını belirginleştirebilir. [[K7 s. 1878]]</li>
<li>Sternokleidomastoid kası ve oluğu belirledikten sonra yüksek frekanslı lineer probu skalen kasların seyrine dik yerleştirerek pleksusu ve iki kası kısa eksende görüntüleyin. [[K7 s. 1879]] Sternokleidomastoid yüzeyde arka kenarına doğru incelir, karotis arteri ve iç juguler ven ön skalen kasın önünde görülebilir. [[K7 s. 1879–1880]]</li>
<li>Hiperekoik kenarlı üç hipoekoik halka çoğunlukla C5, C6 ve C7 köklerini veya C5 ile C6’nın iki kökçüğünü temsil eder. [[K7 s. 1879]] Daha seyrek olarak üç trunkus görülür ve yapıların kimliği gerektiğinde proksimale doğru izlenerek belirlenebilir. [[K7 s. 1879]] Omuz analjezisi için hedef, en yüzeyel iki sinirin (çoğunlukla C5 ve C6) arasıdır. [[K7 s. 1879]]</li>
<li>Genellikle düzlem içi teknik kullanılır ve hedefi doğrulamak için sinir stimülatörüne bağlı yalıtılmış iğneden yararlanılabilir. [[K7 s. 1879]] Proba hemen posterolateralden giren iğne ultrason demetine paralel biçimde anteromediale ilerler. [[K7 s. 1880]]</li>
<li>İğne orta skalen kastan ve onun ön fasyasından geçerek oluğa ulaşırken hem uç hem de şaft işlem boyunca görülmelidir. [[K7 s. 1881]] El hareketine yer açmak için hasta ameliyat tarafı yukarıda kalacak şekilde hafifçe yana döndürülebilir veya baş ve ameliyat tarafındaki omuz katlanmış örtülerle desteklenebilir. [[K7 s. 1881]]</li></ol>
${kl23bSekil('halkalar','Üç halkanın olası karşılıklarını değiştirin')}
<div class="viz kl23b-sekil"><div class="viz-head"><h3>İnterskalen blok pozisyonu ve prob yerleşimi</h3></div><div data-viz="kl23b_interskalen_poz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">C6 krikoid düzeyinde sternokleidomastoid arka kenarı, dış juguler ven, enine lineer prob ve posterolateral düzlem içi iğne girişi şematiktir. [[K7 s. 1878–1880]]</p></div>
<h3>Hasta seçimi ve istenmeyen yayılım</h3>
<ul><li><b>Kontrendikasyonlar.</b> Hastanın reddi, giriş yerinde enfeksiyon, ağır koagülopati ve lokal anestezik alerjisi kontrendikasyonlardır. [[K7 s. 1878]] İki taraflı interskalen blok kesin kontrendikedir. [[K7 s. 1878]]</li>
<li><b>Diyafram.</b> Aynı tarafta frenik sinir neredeyse her zaman bloke olur, stimülasyon tekniğinde blok tamdır ve bazı düşük hacimli ultrason tekniklerinde daha sınırlı olabilir. [[K7 s. 1878]] Ağır akciğer hastalığında veya karşı frenik sinirin önceden felçli olduğu hastada bu risk dikkatle tartılmalıdır. [[K7 s. 1878]] Hemidiyafram parezisi dispne, hiperkapni ve hipoksemiye yol açabilir. [[K7 s. 1878]]</li>
<li><b>Göz ve ses bulguları.</b> İlacın proksimale yayılması servikotorasik gangliyona giden sempatik lifleri sıkça etkileyerek miyozis, pitozis ve anhidrozla seyreden Horner sendromuna neden olur. [[K7 s. 1878]] Rekürren laringeal sinirin etkilenmesi sıklıkla ses kısıklığı yapar, karşı vokal kord paralizisinde solunum sıkıntısı gelişebilir. [[K7 s. 1878]]</li>
<li><b>Ani nöbet.</b> Enjeksiyonla hemen başlayan nöbette vertebral artere enjeksiyon düşünülmelidir, bu artere ulaşan yalnızca 1 mL lokal anestezik bile nöbeti tetikleyebilir. [[K7 s. 1878]]</li>
<li><b>Derin yapılar.</b> İntratekal, subdural veya epidural yayılım mümkündür ve omurilik içine enjeksiyon sonrası servikal sirinks bildirilmiştir. [[K7 s. 1878]] Apikal plevranın yakınlığı pnömotoraks riski doğurur, vasküler ve nöraksiyel enjeksiyon ile pnömotoraks ağırlıkla ultrason kullanılmayan girişimlerde bildirilmiştir. [[K7 s. 1878]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23b-supra"><h2>Supraklaviküler blok · Pleksus, arter ve ilk kaburga</h2>
<p class="intro">Supraklaviküler blok dirsek ve distalinde hızlı başlayan, yoğun ve güvenilir anestezi sağlayabildiği için geçmişte “kolun spinali” diye anılmıştır. [[K7 s. 1881–1882]]</p>
${kl23bSekil('pencere','Kesiti okuyun ve köşe cebini bulun')}
<p>Parestezi veya sinir stimülasyonu ile uygulandığında pnömotoraksın görece sık görülmesi bu yaklaşımın kullanımını azaltmıştı. [[K7 s. 1881]] Ultrason eşliğinde uygulama yeniden yaygınlaşmıştır ve pnömotoraks riskini önemli ölçüde azaltabilir, ancak risk sürer. [[K7 s. 1881]]</p>
<h3>Kesiti elde etme ve enjeksiyonu izleme</h3>
<ol><li>Hastayı sırtüstü yatırın ve başını karşı tarafa 30° çevirin. [[K7 s. 1883]] Yüksek frekanslı lineer probu klavikulanın üstünde supraklaviküler fossaya koyun ve hafifçe toraksa doğru eğin. [[K7 s. 1883]]</li>
<li>Kolay seçilen subklaviyen arteri referans alarak probu baş ve ayak yönünde gezdirin, alt trunkusu tanıyıp anesteziğin oraya da ulaştığını doğrulayın. [[K7 s. 1881–1883]] Böylece distal dalların, özellikle ulnar sinirin blok dışında kalması önlenebilir. [[K7 s. 1881]]</li>
<li>İğneyi probun posterolateralinden ultrason demetine paralel olarak anteromediale ilerletin. [[K7 s. 1884]] Ucu, pleksusa yakın ve arterin hemen lateralinde ve yüzeyelinde görünene kadar mediale yöneltin. [[K7 s. 1884–1885]]</li>
<li>Dikkatli aspirasyon ve kademeli enjeksiyonla lokal anesteziğin pleksusun çevresine yayıldığını izleyin. [[K7 s. 1885]] Bunun için çoğu zaman birden fazla noktaya enjeksiyon gerekir ve kullanılan toplam hacim değişkendir (20–30 mL). [[K7 s. 1885]]</li></ol>
${kl23bSekil('kose','İğne ucunu arter, pleksus ve kaburgaya göre bulun')}
<h3>Kapsam ve riskler</h3>
<ul><li><b>Omuz.</b> Supraskapular sinir güvenilir biçimde bloke olmadığından supraskapular sinir bloğu eklenmedikçe omuz cerrahisi için bu yaklaşım ideal değildir. [[K7 s. 1881]]</li>
<li><b>Solunum.</b> Hasta seçerken interskalen yaklaşımdaki önlemler burada da geçerlidir. [[K7 s. 1883]] Hastaların yaklaşık yarısında aynı taraf frenik sinir parezisi görülür, ultrason daha düşük hacim kullanımına olanak vererek bu oranı azaltabilir. [[K7 s. 1883]]</li>
<li><b>Diğer komşuluklar.</b> Horner sendromu ve rekürren laringeal sinir paralizisi gelişebilir. [[K7 s. 1883]] Pnömotoraks ve subklaviyen arter ponksiyonu ultrason eşliğinde kuramsal olarak daha az olasıdır, ancak ikisi de mümkündür. [[K7 s. 1883]]</li>
<li><b>Kateter.</b> Supraklaviküler perinöral kateter hareketle daha sık yer değiştirir ve infraklaviküler infüzyona göre daha zayıf analjezi sağlar. [[K7 s. 1881]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23b-infra"><h2>İnfraklaviküler blok · Kordlar ve kateter hedefi</h2>
<p class="intro">Pleksus ilk kaburgayı geçip aksillaya yönelirken kord düzeyinde yapılan blok, dirsek ve distalindeki girişimler için güçlü cerrahi anestezi sağlar. [[K7 s. 1885]]</p>
${kl23bSekil('kordlar','Parasagittal kesit · Solda sefalik, sağda kaudal')}
<p>Üst kol ve omuz bütünüyle uyuşmaz, diğer pleksus bloklarında olduğu gibi T2 interkostobrakiyal sinir alanı korunur. [[K7 s. 1885–1886]] Damar ponksiyonu ve pnömotoraks supraklaviküler yaklaşıma göre daha seyrek olsa da bu girişimin riskleri arasındadır. [[K7 s. 1885]] Aynı tarafta subklaviyen damar kateteri veya transvenöz kalp pili varsa başka bir yaklaşım düşünülmesi yerinde olur. [[K7 s. 1885]]</p>
<h3>Görüntü ile iğnenin açısını uzlaştırma</h3>
<ol><li>Hasta sırtüstü yatarken korakoid çıkıntıyı bulun ve probu bunun 2 cm medialine ve 2 cm kaudaline parasagittal düzlemde yerleştirin. [[K7 s. 1887]]</li>
<li>Yüksek frekanslı lineer prob hedef sinirleri yüksek çözünürlükle gösterir. [[K7 s. 1887]] Özellikle iri hastalarda küçük eğrisel prob, dik açıyla ilerleyen iğneyi daha iyi gösterebilir. [[K7 s. 1887]]</li>
<li>Kolun 90° abdüksiyonu aksiller arter ve pleksusun görünürlüğünü belirgin artırır. [[K7 s. 1887]] Dirsek veya radius kırığında atel bu konumu güçleştirebilir ya da engelleyebilir. [[K7 s. 1887]] Ameliyathanede zaten çıkarılacak atelin blok öncesinde alınmasını cerrahi ekiple görüşmek düşünülebilir. [[K7 s. 1887]] Kırıklı kola pozisyon verebilmek için ek opioid veya ketamin analjezisi gerekebilir. [[K7 s. 1887]]</li>
<li>Uzunluğu 10 cm olan iğnenin giriş yeri probun 1–3 cm sefaliğindedir. [[K7 s. 1888]] Aksiller arter ve posterior kord arasına tek seferde verilen 30 mL, kordlara ayrı ayrı yapılan enjeksiyonlar kadar etkilidir. [[K7 s. 1888]]</li></ol>
<p>Sürekli blok için kateter ucu aynı aralığa, aksiller arterin arkasına yerleştirilir. [[K7 s. 1888]] Bu düzeydeki perinöral infüzyonun hem supraklaviküler hem de aksiller infüzyona göre daha iyi analjezi sağladığı gösterilmiştir. [[K7 s. 1888]]</p></section>

<section class="wrap blk ders-sec" id="kl23b-aksiller"><h2>Aksiller blok · Her terminal siniri ayrı değerlendirme</h2>
<p class="intro">Pektoralis minörün lateral kenarında oluşan büyük terminal dallar aksiller arter çevresine dizilir, ancak sinirlerin konumları değişkenlik gösterir. [[K7 s. 1889]]</p>
${kl23bSekil('pozisyon','Aksillayı açan hasta pozisyonu')}
<p>Aksiller sinir, müskülokütanöz sinir ve kolun medial kutanöz siniri enjeksiyon yerinden önce pleksustan ayrılır ve bu nedenle genellikle korunur. [[K7 s. 1889–1890]] Median, radial ve ulnar sinirlerin arasındaki fasya bölmeleri bir enjeksiyonun komşu sinire yayılmasını sınırlayabilir. [[K7 s. 1889–1892]]</p>
<h3>Dirseğin distalinde güvenilir blok için</h3>
<ol><li>İşaretlenen arter nabzını referans alarak yüksek frekanslı lineer probla aksiller arter ve komşu veni veya venleri kısa eksende görüntüleyin. [[K7 s. 1891]] Arterin çevresindeki pleksus dallarını tek tek belirleyin. [[K7 s. 1891–1892]]</li>
<li>İğneyi probun üst (lateral) tarafından sokun ve doğrudan görerek alt (medial) tarafa, pleksusa doğru ilerletin. [[K7 s. 1891]] Fasya ile ayrılmış her hedef sinirin çevresine ayrı ayrı 5–10 mL lokal anestezik verilir. [[K7 s. 1889–1891]]</li>
<li>Lateral önkol ameliyat alanına giriyorsa müskülokütanöz siniri ayrıca bulun ve bloke edin. [[K7 s. 1891–1892]] Sinir, korakobrakiyal kasın iki başı arasında veya korakobrakiyal kas ile biseps brakii arasında izlenebilir ve önkolun lateral kutanöz siniri olarak sonlanır. [[K7 s. 1891–1892]]</li></ol>
<h3>Aksillaya özgü değerlendirme</h3>
<ul><li><b>Giriş yeri.</b> Aksiller blok için az sayıda kontrendikasyon vardır, ancak lokal enfeksiyon, nöropati ve kanama riski dikkate alınmalıdır. [[K7 s. 1891]]</li>
<li><b>Damar ağı.</b> Aksillada damarlar yoğundur, iğne yerleştirilirken zedelenen küçük venlerden lokal anestezik dolaşıma geçebilir. [[K7 s. 1891]]</li>
<li><b>Sürekli analjezi.</b> Aksiller infüzyon infraklaviküler infüzyondan belirgin ölçüde daha zayıf analjezi sağlar. [[K7 s. 1891]] Kateterde enfeksiyon ve yerinden çıkma riskinin de kuramsal olarak daha yüksek olması aksillayı perinöral kateter için elverişsiz kılar. [[K7 s. 1891]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23b-secim"><h2>Cerrahi alan ve analjezi amacına göre seçim</h2>
<p class="intro">Omuzdan önkola doğru gidildikçe hem hedeflenen pleksus düzeyi hem de o düzeyden önce ayrıldığı için korunabilecek dallar değişir. [[K7 s. 1875–1876]] [[K7 s. 1881]] [[K7 s. 1889–1892]]</p>
${kl23bSekil('secim','Cerrahi alanı seçin ve kapsama girmeyebilecek dalı ya da kateter hedefini izleyin')}
<h3>Hangi bulgu planı değiştirir?</h3>
<dl class="kl23b-karsilastirma">
<dt>Omuz cerrahisi öncesi karşı frenik sinir paralizisi</dt><dd>İnterskalen blok aynı taraftaki hemidiyaframı da etkileyebileceğinden mevcut karşı taraf paralizisi hasta seçiminde önem taşır. [[K7 s. 1878]] Solunum açısından kaygı duyulan hastada supraklaviküler yaklaşım düşünülürken bu düzeyde de yaklaşık her iki hastadan birinde aynı taraf frenik sinirin etkilendiği hesaba katılır. [[K7 s. 1883]]</dd>
<dt>Karşı vokal kordda önceden paralizi</dt><dd>İnterskalen bloktan sonra yeni gelişen ses kısıklığı aynı taraf rekürren laringeal sinir tutulumuna bağlı olabilir. [[K7 s. 1878]] Karşı kord zaten paralitikse aynı tutulum solunum sıkıntısına yol açabilir. [[K7 s. 1878]]</dd>
<dt>Dirsek cerrahisinde aynı tarafta transvenöz kalp pili</dt><dd>Dirsek için kord düzeyindeki blok uygun kapsama sahip olsa da subklaviyen bölgedeki cihaz başka bir yaklaşımı düşünme nedenidir. [[K7 s. 1885]] Supraklaviküler blok tercih edilirse plevra ve subklaviyen arterle komşuluk göz önüne alınır. [[K7 s. 1883]]</dd>
<dt>Distal cerrahiden sonra sürekli analjezi isteği</dt><dd>Supraklaviküler kateterin hareketle yer değiştirebilmesi ile aksiller kateterin daha zayıf analjezisi ve kuramsal enfeksiyon riski seçimde önem taşır. [[K7 s. 1881]] [[K7 s. 1891]] Karşılaştırılan bu üç yerleşimde en iyi analjezi infraklaviküler infüzyonla bildirilmiştir. [[K7 s. 1888]]</dd></dl>
<details><summary>Dört yaklaşımda hacimleri nasıl karşılaştırırsınız?</summary>
<ul><li><b>İnterskalen.</b> Kitaptaki iki örnek farklı amaçlara yöneliktir. [[K7 s. 1881]] Omuz cerrahisinden sonra analjezi hedefleniyorsa, görüntülenen yayılıma bağlı olarak 10 mL kullanılabilir. [[K7 s. 1881]] Cerrahi anestezi hedeflendiğinde sık kullanılan 20–30 mL ile frenik sinire yayılım olasılığı da artar. [[K7 s. 1881]]</li>
<li><b>Supraklaviküler.</b> Buradaki 20–30 mL, pleksusu çevreleyecek şekilde birden çok noktaya bölünebilen hacimdir. [[K7 s. 1885]] Enjeksiyonun her aşamasında izlenen özellik, ilacın pleksusu nasıl sardığıdır. [[K7 s. 1885]]</li>
<li><b>İnfraklaviküler.</b> Arter ile posterior kord arasındaki tek enjeksiyon için verilen örnek 30 mL’dir. [[K7 s. 1888]] Üç kordun görüntülenmesi, aynı etki için ilacın mutlaka üç ayrı odağa bölünmesini gerektirmez. [[K7 s. 1888]]</li>
<li><b>Aksiller.</b> Burada 5–10 mL, fasya bölmeleriyle komşularından ayrılmış her bir hedef sinire verilen hacimdir. [[K7 s. 1889–1891]] Arter çevresine enjeksiyon tamamlandığında lateral önkol cerrahisi için müskülokütanöz sinirin ayrıca kapsanıp kapsanmadığı değerlendirilir. [[K7 s. 1891–1892]]</li></ul></details>
<details><summary>Bir kesitten diğerine geçildiğinde hangi ultrason bulgusu değişir?</summary>
<ol><li>Boyunda kaslar arasındaki sinirlerin merkezi hipoekoik, çevresi hiperekoik görünür. [[K7 s. 1879]] En yüzeyel iki yapı arasındaki aralığı seçerken üç halkanın her zaman C5, C6 ve C7 olmadığını akılda tutun. [[K7 s. 1879]]</li>
<li>Klavikulanın üstünde işaret noktası subklaviyen arterdir ve arterin hemen derininde parlak kaburga çizgisi görülür, komşu plevra solunumla hareketinden ayırt edilir. [[K7 s. 1883]] Arterin posterolateralindeki hipoekoik disklerin bir arada görünmesi bu düzey için tipiktir. [[K7 s. 1883]]</li>
<li>Klavikulanın altında aksiller arter çevresinde hiperekoik kordlar aranır. [[K7 s. 1888]] Bu kesitte kordu adlandırmak için önce arterin hangi yanında bulunduğunu, sonra bu yönün hastada sefalik, kaudal veya posterior oluşunu belirleyin. [[K7 s. 1888]]</li>
<li>Aksillada arter çevresindeki yapılar artık terminal sinirlerdir ve aralarındaki anatomik dizilim değişebilir. [[K7 s. 1889–1892]] Özellikle lateral önkol hedefleniyorsa arteri çevreleyen sinirlerden sonra probla korakobrakiyal kasın başları arasını ve bisepsle komşuluğunu inceleyin. [[K7 s. 1891–1892]]</li></ol></details></section>

<section class="wrap blk ders-sec" id="kl23b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı yanıtlayın.</p>
<div class="viz"><div data-viz="mtf" data-q="kl23b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl23b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Atelli radius kırığı</h3><p>Radius kırığı için ameliyat planlanıyor ve atel kolun abdüksiyonunu engelliyor. [[K7 s. 1887]] İnfraklaviküler yaklaşımı nasıl gerekçelendirir, pozisyonu ve kateter hedefini nasıl belirlersiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Kord bloğu dirsek ve distalindeki cerrahiye uygundur, aynı taraftaki subklaviyen kateter veya transvenöz kalp pili başka yaklaşımı düşündürür. [[K7 s. 1885]]</li>
<li>Kolun 90° abdüksiyonu görüntüyü iyileştirir, atelin çıkarılmasını cerrahi ekiple görüşmek ve pozisyon için ek analjezi sağlamak gerekebilir. [[K7 s. 1887]]</li>
<li>Korakoidin 2 cm medial ve 2 cm kaudalinde parasagittal kesit alın, arter ve veni bulup kordları artere göre adlandırın. [[K7 s. 1887–1888]]</li>
<li>Arter ile posterior kord arasına tek 30 mL enjeksiyon yapılabilir ve kateter aynı aralığa yerleştirilir. [[K7 s. 1888]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Parasagittal kesitte sefalik yönü işaretleyin, arteri ve üç kordu yerleştirip kateter ucunu gösterin. [[K7 s. 1887–1888]]</div>
<div class="note plain"><b>Ek sorular</b><ul><li>Dik açıyla ilerleyen iğnenin görünürlüğünü hangi prob artırabilir? [[K7 s. 1887]]</li><li>Supraklaviküler kateterin hareketle ilişkili sakıncası nedir? [[K7 s. 1881]]</li><li>Aksiller yaklaşım seçilirse lateral önkol için hangi siniri ayrıca ararsınız? [[K7 s. 1892]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl23b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Omuzda interskalen blok güçlüdür, ancak tüm omuz için C3–C4 ve T2 alanlarında ek blok gerekebilir. [[K7 s. 1876–1878]]</li>
<li>Supraklaviküler kesitte alt trunkusu izlemek ulnar alanın korunmasını önlemeye yardım eder. [[K7 s. 1881]]</li>
<li>İnfraklaviküler kateter için hedef aksiller arterin arkasıdır. [[K7 s. 1888]]</li>
<li>Aksiller yaklaşımda fasya bölmeleri ayrı enjeksiyonlar gerektirebilir, lateral önkol için müskülokütanöz sinir ayrıca hedeflenir. [[K7 s. 1889–1892]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/23a">← Periferik sinir blokları: ilkeler, ultrason, kateterler ve fasyal planlar</a><a href="#/dersler/klinik/23c">Sonraki: Üst ekstremite terminal sinir blokları ve IVRA (Bier bloğu) →</a></nav></section>`
};
