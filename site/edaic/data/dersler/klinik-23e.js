VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23e-1'] = {
  no: 1, kok: 'Obturator sinirin blok alanı ve dalları', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1918–1919]]',
  onermeler: [
    {t:'Obturator sinirin medial uyluk duyusuna katkısı sabittir.', d:false, n:'Medial uyluktaki deri duyusuna katkı kişiden kişiye değişir. [[K7 s. 1918]]'},
    {t:'Obturator sinir kalça adduktorlarına motor lif verir.', d:true, n:'Adduktor kasların motor innervasyonu obturator sinirden gelir. [[K7 s. 1918]]'},
    {t:'Anterior dal, adduktor brevis ile magnus arasındadır.', d:false, n:'Anterior dal longus ile brevis arasındadır. [[K7 s. 1919]]'},
    {t:'Tam diz anestezisi için obturator blok sıklıkla femoral ve siyatik bloklarla birleştirilir.', d:true, n:'Obturator sinirin diz eklemine giden dalları nedeniyle bu kombinasyon sıklıkla kullanılır. [[K7 s. 1918]]'},
    {t:'Obturator blok için lineer prob inguinal kıvrımın proksimaline konur.', d:false, n:'Prob medial uylukta, kıvrımın yaklaşık 1–2 cm distalindedir. [[K7 s. 1919]]'}
  ]
};
VERI.sorular['kl23e-2'] = {
  no: 2, kok: 'Posterior lomber pleksus bloğunda hedef ve güvenlik', kagit: 'Paper B · Klinik', kaynak:'[[K7 s. 1920–1924]]',
  onermeler: [
    {t:'Yan yatan hastada blok uygulanacak taraf üstte kalır.', d:true, n:'Lateral dekübitusta hedef taraf masadan uzaktadır. [[K7 s. 1921]]'},
    {t:'İlk transvers çıkıntı temasının 3 cm ötesi iğne için ilerleme sınırıdır.', d:true, n:'İlk temas derinliğinin 3 cm ötesi aşılırsa iğne psoasın önünden çıkabilir. [[K7 s. 1924]]'},
    {t:'Ultrasonda pleksus psoasın anterior kesiminde aranır.', d:false, n:'Pleksus kasın posteriorunda hiperekojen bir alan olarak seçilir. [[K7 s. 1924]]'},
    {t:'Retroperitoneal hematom bu bloğun komplikasyonları arasındadır.', d:true, n:'Derin yerleşimli hedefin çevresindeki yapılar risk altındadır ve retroperitoneal hematom gelişebilir. [[K7 s. 1920]]'},
    {t:'20 mL üzerindeki hacimlerde karşı ekstremitenin etkilenme riski artar.', d:true, n:'20 mL üzerindeki enjeksiyonlarda bilateral yayılım riski artar. [[K7 s. 1924]]'}
  ]
};
VERI.sorular['kl23e-3'] = {
  no:3, kok:'Adduktor kanaldan medial malleole', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 1925–1928]]',
  onermeler:[
    {t:'Adduktor kanal bloğu kuadrisepsi femoral bloktan daha fazla etkiler.', d:false, n:'Kuadriseps kanal bloğundan daha az etkilenir. [[K7 s. 1925]]'},
    {t:'Safen sinir adduktor kanalda femoral damarların hemen anteriorundadır.', d:true, n:'Sartoriusun derininde damarlar bulunur ve safen sinir onların hemen önündedir. [[K7 s. 1926]]'},
    {t:'Subsartorial yaklaşımda sinir seçilemiyorsa ilgili fasya planı hidrodiseke edilebilir.', d:true, n:'Sartorius ile vastus medialis arasına lokal anestezik verilmesi bu durumda da güvenilir blok sağlar. [[K7 s. 1927]]'},
    {t:'Proksimal yüzey işareti tekniğinde giriş tibial tüberozitenin 2 cm proksimalindedir.', d:false, n:'Giriş tibial tüberozitenin 2 cm distalindedir. [[K7 s. 1927]]'},
    {t:'Distal safen blokta medial malleol düzeyinde 5 mL lokal anestezik kullanılır.', d:true, n:'Ayak bileğinin medial çevresindeki hat boyunca 5 mL infiltre edilir. [[K7 s. 1928]]'}
  ]
};

const KL23E_OKUMA = {
  dallar: [
    'Ön dalı bulmak için adduktor longus ile hemen derinindeki adduktor brevis arasındaki aralığa bakın. [[K7 s. 1919]]',
    'Arka dalı bulmak için adduktor brevisin öteki yüzüne geçin ve adduktor magnus ile arasındaki aralığı izleyin. [[K7 s. 1919]]'
  ],
  durus: [
    'Yüzey işaretleriyle çalışırken hasta yan yatar. [[K7 s. 1921]]',
    'Yan yatışta bloke edilecek taraf üstte kalır. [[K7 s. 1921]]'
  ],
  yuzey: [
    'Önce orta hattı palpe edin ve seçilebiliyorsa lomber spinöz çıkıntıları belirleyin. [[K7 s. 1924]] Spinöz çıkıntılardan geçen çizgi ile iki iliak krestin tepelerini birleştiren çizgiyi çizin. [[K7 s. 1924]] Krestler arasındaki enine çizgi yaklaşık L4 düzeyini verir. [[K7 s. 1924]]',
    'Spina iliaka posterior superioru (SİPS) palpe edin ve buradan başa doğru, orta hatta paralel bir çizgi çizin. [[K7 s. 1924]] Krestler çizgisi üzerinde, iki sagittal çizgi arasındaki mesafenin orta ve lateral üçte birlerinin birleştiği yer iğne girişidir. [[K7 s. 1924]]',
    'Giriş noktasından 10–15 cm uzunluğunda yalıtılmış iğneyi anteriora ilerletin. [[K7 s. 1924]] Aranan femoral motor yanıt kuadrisepsin kasılmasıdır. [[K7 s. 1924]]',
    'İğne transvers çıkıntıya değerse biraz geri çekin, parasagittal planda kalıp çıkıntının kaudal kenarından geçin. [[K7 s. 1924]] Psoasın önünden çıkmamak için ilk kemik temasının derinliğini 3 cm’den fazla aşmayın. [[K7 s. 1924]]'
  ],
  ultrason: [
    'Hedef derin olduğundan büyük kurvilineer probu önce midsagittal yerleştirip lomber spinöz çıkıntıları bulun. [[K7 s. 1924]] Ameliyat tarafına doğru kaydırınca L2, L3 ve L4 transvers çıkıntıları üç dişli mızrak görünümü oluşturur. [[K7 s. 1924]]',
    'Transvers çıkıntıların akustik gölgeleri arasında çizgili psoas kasını bulun. [[K7 s. 1924]] Kasın posterior bölümündeki hiperekojen alan lomber pleksusa karşılık gelir. [[K7 s. 1924]]',
    'Uzun iğneyi ultrason düzlemi içinde, L3 ile L4 transvers çıkıntıları arasından ilerletin. [[K7 s. 1924]] Lomber pleksus köklerini içeren plana 20 mL lokal anestezik verilir. [[K7 s. 1924]]'
  ],
  konum: [
    'Hasta sırtüstü yatarken diz hafif fleksiyonda, bacak dış rotasyondadır. [[K7 s. 1926]]',
    'Spina iliaka anterior superior ile patellanın üst kutbu arasındaki orta noktayı bulun. [[K7 s. 1926]] Yüksek frekanslı lineer probu bu düzeyde uyluğun medialine enine yerleştirin. [[K7 s. 1926]]'
  ],
  yurume: [
    'Blok uygulanmadığında, total diz artroplastisinden sonraki ilk gün yürüyüş mesafesini ağrı sınırlar. [[K7 s. 1925]]',
    'Femoral blok yapılan hastada aynı gün yürümeyi sınırlayan etken kas güçsüzlüğüdür. [[K7 s. 1925]]',
    'Sürekli adduktor kanal kateteriyle hastalar ilk gün hem femoral blok uygulanan hem de blok uygulanmayan hastalardan daha uzağa yürüyebilir. [[K7 s. 1925]]'
  ],
  safen: [
    'Kanalın distalinde, dizin proksimalinde, yüksek frekanslı lineer probla enine kesit alın. [[K7 s. 1927]] Sartoriusun hemen derininde vastus medialis ile birleştiği fasya planını bulun. [[K7 s. 1927]] İğneyi medialden laterale yöneltip görülen safen siniri bu planda 5–10 mL lokal anestezikle hedefleyin. [[K7 s. 1927]]',
    'Sinir bu iki kas arasında sıklıkla seçilir. [[K7 s. 1927]] Seçilemiyorsa aynı fasya planını 5–10 mL lokal anestezikle hidrodiseke etmek de güvenilir bir safen blok sağlar. [[K7 s. 1927]]',
    'Tibial tüberozitenin 2 cm distalinden kısa blok iğnesiyle girin. [[K7 s. 1927]] İğneyi mediale yöneltip bacağın arkasına doğru ilerletirken 5–10 mL lokal anestezik infiltre edin. [[K7 s. 1927–1928]]',
    'Ayak bileğinde önce medial malleolü bulun. [[K7 s. 1928]] Ayak bileğini medialden çevreleyen bir hat boyunca 5 mL lokal anestezik infiltre edin. [[K7 s. 1928]]'
  ]
};

const kl23eSematik = {
  yuzey:'Solda arkadan kemik işaretleri, sağda giriş hattındaki parasagittal kesit; ölçek ve kök yerleri şematiktir. [[K7 s. 1924]]',
  ultrason:'Paramedian sagittal kurvilineer görüntünün çizimi: solda kranial, sağda kaudal. [[K7 s. 1924–1925]]',
  safen:'Soldaki şeritte seçilen düzey, sağda o düzeyin şematik enine kesiti; iğne ve lokal anestezik yayılımı canlandırılmıştır. [[K7 s. 1927–1928]]',
  yurume:'Sinir dalları ve yürüme mesafesi şematiktir; çubuk yalnız grupların sırasını gösterir, ölçek taşımaz. [[K7 s. 1925]]'
};
const kl23eSekil = (id, ad) => `<figure class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl23e_${id}">${KL23E_OKUMA[id].map(t => '<p>'+t+'</p>').join('')}</div><figcaption class="viz-cap" aria-live="polite"></figcaption>${kl23eSematik[id] ? '<p class="viz-foot">'+kl23eSematik[id]+'</p>' : ''}</figure>`;
SAYFALAR['dersler/klinik/23e'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 23 · Ders 23e',
  baslik:'Obturator sinir, adduktor kanal ve safen sinir blokları',
  lede:'Diz anestezisi, ameliyat sonrası yürüme ve diz altının medialinde duyu kaybı için hangi sinirleri, hangi düzeyde hedeflersiniz?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">
${Object.entries({obturator:'Obturator',psoas:'Psoas kompartmanı',yuzey:'Yüzey işaretleri',ultrason:'Ultrason',kanal:'Adduktor kanal',safen:'Safen',hacim:'Hacimler',p1:'Part I',p2:'Part II',ozet:'Özet'}).map(([id,ad])=>'<button type="button" data-scroll="kl23e-'+id+'">'+ad+'</button>').join('')}
</nav>
<section class="wrap blk ders-sec" id="kl23e-obturator"><h2>Obturator sinir · brevisin iki yüzü</h2>
<p class="intro">Dizde tam anestezi için genellikle obturator sinir de bloke edilir ve bu amaçla blok sıklıkla femoral ve siyatik bloklarla birleştirilir. [[K7 s. 1918]]</p>
${kl23eSekil('dallar','Ön ve arka dal hangi kasların arasında?')}
<p>Obturator sinir kalça ve diz eklemlerine duyusal dallar verir, medial uyluk duyusuna katkısı ise değişkendir. [[K7 s. 1918]] Motor lifleri kalça adduktorlarını innerve eder. [[K7 s. 1918]] Nondepolarizan kas gevşetici kullanılmayan transüretral mesane rezeksiyonunda adduktor spazmını önlemek için de bu blok uygulanabilir. [[K7 s. 1918]]</p>
<p>Sinir medial uylukta iki dala ayrılır. [[K7 s. 1919]] Lineer probu inguinal kıvrımın yaklaşık 1–2 cm distalinde medial uyluğa koyup üç adduktor kası ayırt edin. [[K7 s. 1919]] Kaslar arasında ince, iğ biçimindeki dalları arayın. [[K7 s. 1919]] Önce sadece kasları işaretleyin, sonra brevisi referans alarak ön ve arka dalın yerini resim üzerinde kendiniz gösterin. [[K7 s. 1919]] Her iki dalı bloke etmek üzere kas katları arasına 8–10 mL lokal anestezik verilir. [[K7 s. 1919]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23e-psoas"><h2>Posterior lomber pleksus · hedef ve komşuluklar</h2>
<p class="intro">Lomber kökler vertebral foramenlerden psoasın gövdesine girer ve terminal sinirler olarak ayrılana kadar kasın içinde ilerler. [[K7 s. 1921]] Posterior yaklaşımda lokal anestezik bu nedenle psoas gövdesine verilir. [[K7 s. 1921]]</p>
${kl23eSekil('durus','Yan yatışta hangi taraf üstte kalır?')}
<p>Ultrason eşliğinde lateral dekübitus, oturur veya yüzüstü pozisyon kullanılabilir. [[K7 s. 1921]] Pleksusun dallarını <a href="#/dersler/anatomi/04d">lomber pleksus anatomisinde</a> gözden geçirin.</p>
<p>Femoral, lateral femoral kutanöz ve obturator sinir alanlarına ulaşan bu blok kalça, diz ve ön uyluk girişimlerinde yararlıdır. [[K7 s. 1920–1921]] Proksimal siyatik blok eklenirse dizde tam anestezi elde edilebilir. [[K7 s. 1920]]</p>
<h3>Derin hedefin riskleri</h3>
<p>Pleksusa ulaşmak için uzun iğne gerekir ve yakınında çok sayıda hassas yapı bulunur. [[K7 s. 1920–1922]] Bu nedenle posterior lomber pleksus bloğu, periferik sinir blokları arasında komplikasyon oranı en yüksek olanlardan biridir. [[K7 s. 1920]]</p>
<ul><li>Retroperitoneal hematom gelişebilir. [[K7 s. 1920]]</li><li>Lokal anesteziğin damar içine enjeksiyonu toksisiteye yol açabilir. [[K7 s. 1920]]</li><li>Enjeksiyon intratekal ya da epidural alana yapılabilir. [[K7 s. 1920]]</li><li>Böbrek kapsülü delinebilir. [[K7 s. 1920]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl23e-yuzey"><h2>Yüzey işaretleriyle psoas kompartmanına yaklaşım</h2>
<p class="intro">Giriş yerini krestler ve iki sagittal çizgi belirler, derinlik sınırının referansı ise transvers çıkıntıya ilk temastır. [[K7 s. 1924]]</p>
${kl23eSekil('yuzey','Orta hattan giriş noktasına, kemik temasından güvenlik sınırına')}
<p>Büyük bir kurvilineer probla transvers çıkıntının derinliği önceden tahmin edilebilir. [[K7 s. 1924]] Bunun hem başarıyı hem güvenliği artırabileceği öne sürülmüştür. [[K7 s. 1924]]</p>
<div class="note"><b>Hacim ve yayılım.</b> İğnenin derinliği ile enjeksiyon hacmini ayrı değerlendirin. [[K7 s. 1924]] Derinlik sınırı psoasın anteriorundan çıkma tehlikesiyle ilgilidir. [[K7 s. 1924]] 20 mL üzerindeki lokal anestezik hacimlerinde iki taraflı yayılım ve karşı ekstremitenin etkilenme riski artar. [[K7 s. 1924]]</div>
</section>
<section class="wrap blk ders-sec" id="kl23e-ultrason"><h2>Ultrasonda üç dişli mızraktan kök planına</h2>
<p class="intro">Önce kemik gölgeleri arasındaki kası, sonra kasın içinde lomber pleksusu seçin. [[K7 s. 1924]]</p>
${kl23eSekil('ultrason','L2–L4 görünümünde enjeksiyon aralığını bulun')}
<p>Üç transvers çıkıntı yön buldurur, ancak iğne bunların arasındaki belirli bir aralıktan geçer. [[K7 s. 1924–1925]] Şemada son adımı açmadan L2, L3 ve L4 gölgelerini sırayla bulun. [[K7 s. 1924–1925]] Parmağınızla iğnenin geçeceği aralığı gösterin, sonra son adımı açıp seçtiğiniz aralığı köklerin bulunduğu planla eşleştirin. [[K7 s. 1924]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23e-kanal"><h2>Adduktor kanal · diz analjezisi ve yürüme</h2>
<p class="intro">Diz ve medial bacak analjezisi için adduktor kanala tek enjeksiyon yapılabilir veya sürekli kateter kullanılabilir. [[K7 s. 1925]]</p>
${kl23eSekil('konum','Sırtüstü hastada orta uyluk kesitini bulun')}
<p>Kanala medialden sartorius, önden vastus medialis, arkadan adduktor kaslar sınır oluşturur. [[K7 s. 1925]] Dize duyu taşıyan sinirler arasında başlıca hedef safen sinirdir, ancak obturator sinirin arka dalı ile vastus medialis siniri de etkilenebilir. [[K7 s. 1925–1926]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitap vastus medialisi kanalın ön sınırı olarak verir. Anatomi kaynaklarında vastus medialis anterolateral sınırdır, sartorius ise kanalın anteromedial çatısını oluşturur.</div>
<ol><li><b>Damarları bulun.</b> Femoral arter ve ven sartoriusun derininde, safen sinir damarların hemen önündedir. [[K7 s. 1926–1927]]</li>
<li><b>Hedefi belirleyin.</b> Probun 2–3 cm lateralinden girin ve iğneyi görüntü düzleminde, sartoriusun derininde ve arterin önündeki üçgen alana ilerletin. [[K7 s. 1926]]</li>
<li><b>Enjeksiyon.</b> Dikkatle aspire edip kan gelmediğini doğruladıktan sonra 15–20 mL lokal anestezik verin. [[K7 s. 1926]]</li></ol>
<p>Kuadriseps femoral bloğa göre daha az etkilenir ve bu fark diz cerrahisinden sonra yürümeyi kolaylaştırabilir. [[K7 s. 1925]]</p>
${kl23eSekil('yurume','Artroplastiden sonraki ilk gün yürümeyi ne sınırlar?')}
<p>Şekilde önce blok uygulanmayan grubu, ardından femoral blok grubunu seçin. Her seçimde yürüyüşü sınırlayan etkeni söyleyin, sonra sürekli kanal kateteriyle elde edilen sonucu karşılaştırın. [[K7 s. 1925]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23e-safen"><h2>Safen sinir · hedefi düzeye göre seçin</h2>
<p class="intro">Femoral sinirin en medial dalı olan safen sinir, medial bacak derisinin ve ayak bileği ekleminin duyusunu taşır. [[K7 s. 1927]] Diz altında tam anestezi veya analjezi için safen blok çoğunlukla siyatik blokla birleştirilir. [[K7 s. 1927]]</p>
${kl23eSekil('safen','Diz üstü, tibial tüberozite veya medial malleol')}
<p>Tibial tüberoziteye yakın safen veni ultrasonla bulmak, ven çevresine infiltrasyonla yapılan perivasküler yaklaşımı kolaylaştırabilir. [[K7 s. 1928]] <a href="#/dersler/klinik/23f">Siyatik sinir ve ayak bileği bloklarına geçin.</a></p>
</section>
<section class="wrap blk ders-sec" id="kl23e-hacim"><h2>Enjeksiyon hacmini hedefle eşleştirin</h2>
<p class="intro">Medial uylukta enjeksiyon yeri seçilirken obturator sinirin kaslar arasındaki dalları ile adduktor kanalda damarların önündeki hedefi ayırt edin. [[K7 s. 1919]] [[K7 s. 1926]]</p>
<table class="kl23e-hacim"><caption>Hedefi okuyun, ardından lokal anestezik hacmini açın.</caption><thead><tr><th scope="col">Blok ve referans yapı</th><th scope="col">Hacim</th></tr></thead><tbody>
<tr><th scope="row">Obturator · Kas aralıkları</th><td><details><summary>Yanıtı göster</summary>Her iki dalı bloke etmek için adduktor kas katları arasına 8–10 mL verilir. [[K7 s. 1919]]</details></td></tr>
<tr><th scope="row">Posterior pleksus · Kök planı</th><td><details><summary>Yanıtı göster</summary>Ultrason eşliğinde psoas içindeki sinir köklerinin bulunduğu plana 20 mL verilir. [[K7 s. 1924]]</details></td></tr>
<tr><th scope="row">Adduktor kanal · Arterin önü</th><td><details><summary>Yanıtı göster</summary>Sartorius altındaki üçgen boşlukta aspirasyonla kan gelmediği doğrulanınca 15–20 mL verilir. [[K7 s. 1926]]</details></td></tr>
<tr><th scope="row">Subsartorial safen · Fasya planı</th><td><details><summary>Yanıtı göster</summary>Sartorius ile vastus medialis arasına 5–10 mL verilir. [[K7 s. 1927]]</details></td></tr>
<tr><th scope="row">Proksimal safen · Tibial tüberozite</th><td><details><summary>Yanıtı göster</summary>Kısa iğneyle tüberozitenin distalinden bacağın posterioruna doğru ilerlerken 5–10 mL infiltre edilir. [[K7 s. 1927–1928]]</details></td></tr>
<tr><th scope="row">Distal safen · Medial malleol</th><td><details><summary>Yanıtı göster</summary>Ayak bileğinin medialini çevreleyen infiltrasyon hattında hacim 5 mL’dir. [[K7 s. 1928]]</details></td></tr></tbody></table>
<p>Aynı hacim iki farklı hedefe karşılık gelebilir. [[K7 s. 1927–1928]] Örneğin subsartorial yaklaşımda 5–10 mL fasya planına verilirken proksimal yüzey işareti tekniğinde aynı hacim iğne ilerledikçe infiltre edilir. [[K7 s. 1927–1928]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23e-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="kl23e-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23e-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23e-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl23e-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Total diz artroplastisi sonrası analjezi planlıyorsunuz. İlk gün yürüme hedefini gözeterek hangi bloğu seçersiniz? Probun yerinden enjeksiyona kadar yaklaşımınızı anlatın. [[K7 s. 1925–1926]]</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Tek enjeksiyon veya sürekli adduktor kanal bloğu diz analjezisi sağlar ve femoral bloğa göre kuadrisepsi daha az etkiler. [[K7 s. 1925]]</li>
<li>Sırtüstü hastada bacağı dışa döndürüp dizi hafif bükün ve lineer probla medial uyluğun ortasında enine kesit alın. [[K7 s. 1926]]</li>
<li>Sartorius altındaki femoral damarları ve önlerindeki safen siniri tanımlayın. [[K7 s. 1926]]</li>
<li>Probun 2–3 cm lateralinden düzlem içi yaklaşıp arterin önündeki üçgeni hedefleyin. [[K7 s. 1926]] Aspirasyonda kan gelmediğini doğruladıktan sonra 15–20 mL lokal anestezik verin. [[K7 s. 1926]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Kanalın medial, anterior ve posterior sınırlarını çizin, safen siniri arterin ve venin önüne yerleştirin. [[K7 s. 1925–1926]]</div>
<h3>Ek sorular</h3><ul><li>Obturator sinirin hangi dalı kanal bloğundan etkilenebilir? [[K7 s. 1926]]</li><li>Subsartorial kesitte sinir seçilemiyorsa hangi planda ne yaparsınız? [[K7 s. 1927]]</li><li>Posterior lomber pleksus bloğunda transvers çıkıntıya temas ederseniz yönünüz ve ilerleme sınırınız ne olur? [[K7 s. 1924]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl23e-ozet"><h2>Özet</h2><ul class="ozet"><li>Obturator sinirin iki dalını ayıran kas adduktor brevistir. [[K7 s. 1919]]</li><li>Psoas bloğunda 3 cm sınırı ilk kemik temasına, 20 mL üzerindeki hacim uyarısı iki taraflı yayılıma ilişkindir. [[K7 s. 1924]]</li><li>Kanal bloğunda hedef arterin önü, subsartorial safen blokta ise sartorius ile vastus medialis arasındaki plandır. [[K7 s. 1926–1927]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23e"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/23d">← Lomber pleksus, femoral, fasya iliaka ve lateral femoral kutanöz sinir blokları</a><a href="#/dersler/klinik/23f">Sonraki: Siyatik sinir (parasakral, subgluteal, popliteal), ayak bileği ve PENG blokları →</a></nav></section>`
};
