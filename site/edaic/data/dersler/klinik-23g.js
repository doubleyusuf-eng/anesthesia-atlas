VERI.sorular = VERI.sorular || {};
(() => {
  const soru = (no, kok, sayfa, onermeler) => ({
    no, kok, kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. ' + sayfa + ']]',
    onermeler: onermeler.map(([t, d, n]) => ({ t, d, n }))
  });
  VERI.sorular['kl23g-1'] = soru(1, 'Servikal pleksus bloğunda hedef ve güvenlik', '1940–1943', [
    ['Yüzeyel teknik hemidiyafragma paralizisi riskini ortadan kaldırır.', false, 'Hem yüzeyel hem derin blokta hemidiyafragma paralizisi gelişebilir. [[K7 s. 1940]]'],
    ['Dört kutanöz dal sternokleidomastoidin arka kenarında birbirine yaklaşır.', true, 'Dallar mastoid ile klavikula arasındaki mesafenin yaklaşık ortasında bir araya gelir. [[K7 s. 1941]]'],
    ['Derin blokta C1 kökü doğrudan hedeflenir.', false, 'C1’e doğrudan ulaşılamaz, C2 enjeksiyonundan yayılım beklenir. [[K7 s. 1943]]'],
    ['Krikoid düzeyindeki belirgin ön tüberkül C6’yı tanımaya yardım eder.', true, 'C6 transvers çıkıntısı bu işaretle tanınır ve buradan mastoide doğru sayılır. [[K7 s. 1943]]'],
    ['Randomize çalışmalar karotis endarterektomisinde derin bloğun üstünlüğünü göstermiştir.', false, 'Cerrahi anestezinin niteliği bakımından üstünlük gösterilmemiştir. [[K7 s. 1940]] [[K7 s. 1943]]']
  ]);
  VERI.sorular['kl23g-2'] = soru(2, 'Torakal dermatomlar ve paravertebral aralık', '1946–1951', [
    ['İnterkostal blokta aynı dozla ulaşılan kan düzeyi diğer sinir bloklarına göre yüksektir.', true, 'Birim doz başına en yüksek kan düzeyi interkostal blokta görülür. [[K7 s. 1946]]'],
    ['Torakal paravertebral aralığın arka sınırını pariyetal plevra oluşturur.', false, 'Arka sınır superior kostotransvers bağ, ön dış sınır pariyetal plevradır. [[K7 s. 1948]]'],
    ['Basit mastektomide T3 ve T5 paravertebral enjeksiyonları T2–T6 alanını kapsayabilir.', true, 'Bu iki enjeksiyon düzeyi kitabın basit mastektomi örneğinde birlikte seçilir. [[K7 s. 1948]]'],
    ['Paravertebral enjeksiyon sırasında plevranın öne yer değiştirmesi beklenir.', true, 'Ultrason görüntüsünde plevra enjeksiyonla öne itilir. [[K7 s. 1950–1951]]'],
    ['Tek paravertebral kateterden komşu düzeylere yayılım sabittir.', false, 'Bir kateterden birden fazla düzeye yayılım değişkendir. [[K7 s. 1948]]']
  ]);
  VERI.sorular['kl23g-3'] = soru(3, 'Göğüs duvarında fasyal planlar', '1951–1954', [
    ['ESP bloğunda sıvı erektör spina kasının yüzeyinde birikmelidir.', false, 'Hedef kasın derin yüzü ile transvers çıkıntı arasındadır. [[K7 s. 1952]]'],
    ['PECS I medial ve lateral pektoral sinirleri hedefler.', true, 'Bu sinirler pektoralis majör ile minör arasındaki enjeksiyonun hedefidir. [[K7 s. 1952]]'],
    ['PECS II için ek enjeksiyon pektoralis minör ile serratus anterior arasına yapılır.', true, 'İkinci planda ayrıca 10–15 mL lokal anestezik verilir. [[K7 s. 1952–1953]]'],
    ['SAP bloğunda hedef orta aksiller hatta latissimus dorsinin derinindedir.', true, 'Bu hatta latissimus dorsi yüzeyel, serratus anterior derindir. [[K7 s. 1954]]'],
    ['ESP bloğundan sonra pnömotoraks bildirilmiştir.', true, 'Tekniğin görece basit olmasına karşın bu komplikasyon bildirilmiştir. [[K7 s. 1951]]']
  ]);

  const nav = [['boyun','Servikal pleksus'],['yuzey','Yüzeyel blok'],['derin','Derin blok'],['govde','Gövde analjezisi'],['inter','İnterkostal'],['pv','Paravertebral'],['esp','ESP'],['pecs','PECS'],['sap','SAP'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
  const okumalar = {
    sap: [
      '<b>Blok tarafındaki omuz.</b> Hasta yüzüstü yatarken blok yapılacak taraftaki omuz abdüksiyona getirilir. [[K7 s. 1954]]',
      '<b>Kolun konumu.</b> Aynı taraftaki kol başın arkasına alınır. [[K7 s. 1954]]',
      '<b>Lineer prob.</b> Dördüncü veya beşinci kaburga enine kesitte izlenerek prob orta aksiller hatta taşınır ve koronale yakın konuma gelir. [[K7 s. 1954–1955]]'
    ],
    pektoral: [
      '<b>Pektoralis majör.</b> İlk enjeksiyon majör kasın derin yüzünde, pektoralis minörle arasındaki plana yapılır. [[K7 s. 1952]]',
      '<b>PECS I planı.</b> Buradaki 10–15 mL enjeksiyon medial ve lateral pektoral sinirleri hedefler. [[K7 s. 1952]]',
      '<b>Pektoralis minör.</b> İkinci plana ulaşmak için ilk enjeksiyondan sonra iğne minör kası geçer. [[K7 s. 1952–1953]]',
      '<b>PECS II’nin ek planı.</b> Minör ile serratus anterior arasına ek 10–15 mL lokal anestezik verilir. [[K7 s. 1952–1953]]',
      '<b>Serratus anterior.</b> Serratus anterior, pektoral kasların derininde ve kaburgaların yüzeyinde seçilir. [[K7 s. 1952]]',
      '<b>Kaburga kesiti.</b> Pektoral kaslar tutunma yerlerine doğru izlendiğinde serratus anterior üçüncü ve dördüncü kaburgalar üzerinde görülür. [[K7 s. 1952]]'
    ],
    boyun: [
      'Kutanöz dalları ortak çıkış noktasından çevreye doğru düşünün: dört dalın bir araya geldiği yerde yapılan yüzeyel blok, birbirinden uzak deri alanlarına analjezi sağlayabilir. [[K7 s. 1940–1941]]',
      'Motor dalları sayarken frenik siniri de ekleyin. [[K7 s. 1940]] Cerrahi hedef yalnız deri olsa bile yüzeyel yaklaşımda hemidiyafragma paralizisi olasılığını hesaba katmak gerekir. [[K7 s. 1940]]'
    ],
    yuzey: [
      'Baş karşı yana çevrildiğinde önce venin yerini belirleyin, sonra kasın arka kenarını işaretleyin. [[K7 s. 1942]] Mastoide giden ilk yol, aynı orta noktadan yapılan iki cilt altı infiltrasyonunun kraniyal yarısını oluşturur. [[K7 s. 1942]]',
      'İğnenin yönü değiştiğinde referans aldığınız kas kenarı aynı kalır. [[K7 s. 1942]] Kaudale doğru verilen ikinci hacim, klavikula tarafındaki cilt altı alanı boyunca dağılır. [[K7 s. 1942]]',
      'Ultrason seçildiğinde yüzey işaretleriyle yapılan iki yönlü alan infiltrasyonundan farklı bir görüntü aranır: yuvarlak hipoekoik sinirlerin bulunduğu, kasın derinindeki planın enjekte edilen sıvıyla açılması. [[K7 s. 1942–1943]]'
    ],
    derin: [
      'Mastoide doğru saymaya başlamadan önce krikoid hizasında belirgin ön tüberkülü bulun. [[K7 s. 1943]] Bu C6 işareti, probu kraniyale taşırken birbirine komşu transvers çıkıntıları sırayla tanımanın başlangıcıdır. [[K7 s. 1943]]',
      'Tarama düzeyleri ile enjeksiyon düzeylerini ayırın. [[K7 s. 1943]] C5 sayım sırasında tanınır, lokal anestezik ise C2, C3 ve C4 köklerinin yanında her biri için ayrı verilir. [[K7 s. 1943]]',
      'C2 kökü çevresinde izlenen yayılımın C1’e de ulaşması beklenir. [[K7 s. 1943]] Bu beklenen yayılım ile iğnenin foramenden geçişine bağlı istenmeyen epidural ya da intratekal yayılımı ayırt edin. [[K7 s. 1943]]'
    ],
    govde: [
      'Cerrahinin gövde duvarını mı yoksa içerdiği organları da mı ilgilendirdiğini düşünün. [[K7 s. 1944]] Nöraksiyel yaklaşımın kapsama alanı toraks, karın ve pelvis duvarlarıyla bu boşluklardaki viseral organları birlikte içerir. [[K7 s. 1944]]',
      'İnterkostal siniri hedeflediğinizde tek bir torakal dermatomda yoğun blok beklersiniz. [[K7 s. 1944]] Ameliyat alanı birkaç dermatom boyunca uzanıyorsa her birini innerve eden sinire ayrı enjeksiyon gerekir. [[K7 s. 1946]]',
      'Fasyal plan tekniklerinin geliştirilmesindeki amaç, daha geniş bir duvar alanının analjezisini her iki tarafta çok sayıda girişim yapmaya gerek kalmadan sağlayabilmektir. [[K7 s. 1944–1945]]'
    ],
    inter: [
      'Kaburganın altındaki olukta arter, ven ve sinir yan yanadır. [[K7 s. 1946]] Hedef sinirin demetin genellikle en altında bulunması hem kaburga kenarının referans alınmasını hem damar komşuluğunu açıklar. [[K7 s. 1946–1947]]',
      'Önce kemikle temas edilir, sonra iğne alt kenarı sıyırır. [[K7 s. 1947]] Şemadaki 0,25 cm cilt ile kaburga arasını değil, bu noktadan sonraki yaklaşık ilerleme mesafesini gösterir. [[K7 s. 1947]]',
      'Aspirasyonda kan ve hava aranması iki komşuluğu hatırlatır: damar demeti ve derindeki plevra. [[K7 s. 1946–1947]] Hacim her hedef düzey içindir, düzey sayısı arttıkça toksik kan düzeyi riski önem kazanır. [[K7 s. 1946–1947]]'
    ],
    alan: [
      'Önce cerrahi sahanın iki ucunu, ardından enjeksiyonları yerleştirin. [[K7 s. 1948]] Basit mastektomide T3 ve T5 seçimi, tek enjeksiyonun genellikle komşu bir ya da iki dermatoma yayılmasından yararlanır. [[K7 s. 1948]]',
      'Aksiller lenf nodu diseksiyonu da yapılacaksa yalnız basit mastektomi için seçilen iki düzeyle yetinilmez. [[K7 s. 1948]] Kitabın örneğinde T2 enjeksiyonu eklenir ve bununla C7–T2 alanı hedeflenir. [[K7 s. 1948]]',
      'İnguinal herni örneğinde kitap kapsanması gereken alanın iki ucunu T10 ve L2 olarak verir. [[K7 s. 1948]] Burada bir enjeksiyon noktası ile bütün cerrahi alanı birbirinden ayırın. [[K7 s. 1948]]',
      'Ventral hernide hem girişimin düzeyi hem de tarafı önemlidir. [[K7 s. 1948]] Enjeksiyonlar ameliyat sahasına karşılık gelen düzeyde planlanır ve duvarın iki yanı için ayrı uygulanır. [[K7 s. 1948]]'
    ],
    pv: [
      'Yüzey işaretlerine dayanan teknikte kemik teması derinliğe ilişkin ilk bilgidir. [[K7 s. 1950]] Kaudale yönlenme bu temastan sonra gelir ve kostotransvers bağ geçilirken dirençte değişme hissedilebilir. [[K7 s. 1950]]',
      'Parasagittal kesitte giriş yönü aşağıdan yukarıyadır. [[K7 s. 1950]] İğnenin kostotransvers bağı geçtiğini ve sıvının plevrayı öne ittiğini görmek birbirini tamamlayan iki görüntüleme işaretidir. [[K7 s. 1950–1951]]',
      'Prob enine çevrildiğinde iğne dıştan içe doğru ilerler. [[K7 s. 1950]] Görüntüleme yönü değişse de aranan hedef paravertebral aralık, enjeksiyonla hareketi izlenen yapı yine plevradır. [[K7 s. 1950–1951]]'
    ],
    esp: [
      'Üst torakal kesitte yüzeyden derine trapez, romboid ve erektör spina kaslarını ayırt edin. [[K7 s. 1951–1952]] Blok için bu kasların en derinindeki erektör spina ile kemik çıkıntı arasındaki plan hedeflenir. [[K7 s. 1952]]',
      'Alt toraksa inildiğinde erektör spina grubunun yüzeyinde latissimus dorsi bulunur. [[K7 s. 1951]] Kas örtüsü değişse de hedef, erektör spina ile transvers çıkıntı arasındaki fasyal plandır. [[K7 s. 1951–1952]]',
      'İğne transvers çıkıntıya ulaştıktan sonra kasın derin yüzünü izleyin. [[K7 s. 1952]] Beklenen görünüm ilacın giriş yerinden kraniyale ve kaudale birkaç spinal düzey boyunca yayılmasıdır. [[K7 s. 1952]]'
    ],
    pecs: [
      'İlk enjeksiyonun yerini üçüncü kaburga düzeyinde iki pektoral kas arasındaki sıvı yayılımı gösterir. [[K7 s. 1952]] Bu aralığın seçilme nedeni, medial ve lateral pektoral sinirleri hedeflemesidir. [[K7 s. 1952]]',
      'Modifiye blokta ilk plan korunur ve iğne pektoralis minörü geçer. [[K7 s. 1952–1953]] İkinci sıvı birikimi minör ile serratus arasındadır, böylece ilk bloğun sinir alanına ek hedefler katılır. [[K7 s. 1952–1953]]'
    ]
  };
  const sekil = (id, ad) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl23g_${id}">${(okumalar[id] || []).map(m => `<p>${m}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  SAYFALAR['dersler/klinik/23g'] = {
    grup: 'dersler', eyebrow: 'Klinik · Bölüm 23 · Ders 23g',
    baslik: 'Servikal pleksus ve toraks duvarı blokları (interkostal, paravertebral, ESP, PECS, SAP)',
    lede: 'Karotis cerrahisinde köke kadar gitmek ne kazandırır? Göğüs duvarında hangi enjeksiyon bir dermatomu, hangisi birkaç düzeyi kapsar? Seçtiğiniz hedefi, beklenen yayılımı ve komşu riskli yapıyı birlikte düşünün.',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="kl23g-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23g-boyun"><h2>Servikal pleksusta hangi dal, hangi hedef?</h2>
<p class="intro">C1–C4 spinal sinirlerinin ön dalları, servikal transvers çıkıntıların hemen lateralinde servikal pleksusu oluşturur. [[K7 s. 1940]]</p>
${sekil('boyun','Pleksusun dallarını izleyin')}
<ul><li><b>Dört kutanöz dal.</b> Küçük oksipital, büyük auriküler, transvers servikal ve supraklaviküler sinirler çene, boyun, oksiput, omuz ve göğsün bir bölümünün duyusunu taşır. [[K7 s. 1940–1941]]</li>
<li><b>Üç ana motor dal.</b> Frenik sinir ve ansa servikalise ek olarak arka boyun kaslarına giden adsız bir dal vardır. [[K7 s. 1940]]</li>
<li><b>Cerrahi alan.</b> Karotis endarterektomisi gibi tek taraflı boyun ameliyatlarında servikal pleksus bloğu kullanılabilir. [[K7 s. 1940]] Klavikula veya omuz cerrahisinde anestezi ya da analjezi amacıyla interskalen bloğu tamamlayabilir. [[K7 s. 1940]]</li></ul>
<p>Yüzeyel teknik kutanöz dallara, derin teknik ise vertebral foramenlerden çıkan köklere yönelir. [[K7 s. 1940]] Her iki teknikte de hemidiyafragma paralizisi gelişebildiğinden <a href="#/dersler/klinik/23b">interskalen blok için anlatılan önlemler</a> burada da geçerlidir. [[K7 s. 1940]]</p></section>

<section class="wrap blk ders-sec" id="kl23g-yuzey"><h2>Yüzeyel servikal blokta arka kenarı bulun</h2>
<p class="intro">Kutanöz dallar, sternokleidomastoidin klavikula ile mastoid arasındaki uzunluğunun yaklaşık ortasında, kasın hemen arkasında bir araya gelir. [[K7 s. 1941]]</p>
${sekil('yuzey','Aynı bölgeye iki yaklaşım')}
<div class="viz"><div class="viz-head"><h3>Sternokleidomastoid arka kenarı ve dört kutanöz dal</h3></div><div data-viz="kl23g_boyunresim"></div><p class="viz-cap" aria-live="polite">Kutanöz dallar kasın mastoid–klavikula orta noktasında yüzeyselleşir; eksternal juguler ven ayırt edilir. [[K7 s. 1941–1942]]</p></div>
<p>Bu ortak çıkış noktasından ayrılan sinirler çene, boyun, oksiput ve omuzun medialindeki deriye dağılır. [[K7 s. 1941]] Yüzeyel blok boyun, omuzun ön yüzü ve klavikula girişimleri için kutanöz analjezi sağlar. [[K7 s. 1941]]</p>
<h3>Yüzey işaretleriyle alan bloğu</h3><ol>
<li>Hastayı sırtüstü yatırıp başını blok yapılacak tarafın karşısına çevirin. [[K7 s. 1942]] Eksternal juguler veni ayırt etmek iğnenin vene girmesini önlemeye yardımcı olur. [[K7 s. 1942]]</li>
<li>Hastadan başını dirence karşı ameliyat tarafına çevirmesini isteyin ve belirginleşen sternokleidomastoidin arka kenarını işaretleyin. [[K7 s. 1942]]</li>
<li>Mastoid ile klavikulanın yaklaşık ortasından kısa iğneyle girip mastoide doğru cilt altına 5–10 mL lokal anestezik verin. [[K7 s. 1942]] Aynı kenarı kaudale doğru izleyip yine cilt altına 5–10 mL infiltre edin. [[K7 s. 1942]] Bu bir alan bloğu olduğundan örneğin %0,25 bupivakain gibi seyreltik bir çözelti uygundur. [[K7 s. 1942]]</li></ol>
<h3>Ultrasonla fasyal plan</h3><p>Hasta aynı pozisyondayken yüksek frekanslı lineer probu mastoid–klavikula mesafesinin ortasında kasın üzerine enine yerleştirin. [[K7 s. 1942]] Kasın derinindeki fasyal planda kutanöz sinirler yuvarlak, hipoekoik yapılar olarak seçilebilir. [[K7 s. 1942–1943]]</p>
<p>Kısa iğneyi probun arkasından bu plana yöneltin. [[K7 s. 1943]] Burada 5–10 mL lokal anestezik verildiğinde iki fasya yaprağının sıvıyla ayrılması, yani hidrodiseksiyon beklenir. [[K7 s. 1943]]</p><details class="kl23g-sina"><summary>Aynı 5–10 mL iki teknikte neyi anlatır?</summary><p>Yüzey işaretleriyle çalışırken bu miktar mastoide doğru verilir, ardından kaudal yönde aynı miktar eklenir. [[K7 s. 1942]] Ultrasonda ise 5–10 mL, kasın derininde görüntülenen tek fasyal planı ayırmak için verilen hacimdir. [[K7 s. 1942–1943]]</p></details></section>

<section class="wrap blk ders-sec" id="kl23g-derin"><h2>Derin servikal blokta kökü ve komşularını tanıyın</h2>
<p class="intro">Kökleri çıkışlarında bloke etmek derin boyun dokularında kuramsal olarak daha yoğun analjezi sağlayabilir, ancak randomize çalışmalarda karotis endarterektomisi için daha iyi cerrahi anestezi gösterilmemiştir. [[K7 s. 1940]] [[K7 s. 1943]]</p>
${sekil('derin','C6 işaretinden kök enjeksiyonuna')}
<ol><li>Hastaya yüzeyel bloktaki pozisyonu verin ve küçük eğri dizilimli probu boynun yanına enine yerleştirin. [[K7 s. 1943]] Yaklaşık krikoid kıkırdak düzeyinde belirgin ön tüberkül C6 transvers çıkıntısını tanıtır. [[K7 s. 1943]]</li>
<li>Mastoide doğru ilerleyip C5’ten C2’ye kadar transvers çıkıntıları sırayla belirleyin. [[K7 s. 1943]] C2, C3 ve C4 düzeylerinin her birinde ince iğneyi probun hemen arkasından ilgili kökün yanına ilerletin. [[K7 s. 1943]]</li>
<li>Kan için dikkatle aspirasyon yaptıktan sonra her düzeyde 5 mL lokal anestezik verip kökün çevresine yayıldığını görün. [[K7 s. 1943]] Doğrudan erişilemeyen C1 kökünün C2’den yayılan ilaçla bloke olması beklenir. [[K7 s. 1943]]</li></ol>
<ul><li><b>Foramen.</b> İğne foramene girerse lokal anestezik epidural ya da intratekal yayılabilir. [[K7 s. 1943]] İğneyi ultrason düzlemi içinde izlemek bu riski azaltabilir. [[K7 s. 1943]]</li>
<li><b>Vertebral arter.</b> Arter hedef köklere yakındır ve içine verilen çok küçük bir miktar bile doğrudan beyne taşınarak büyük olasılıkla nöbete neden olur. [[K7 s. 1943]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23g-govde"><h2>Gövde duvarında analjezi alanını seçin</h2>
<p class="intro">Nöraksiyel anestezi toraks, abdomen ve pelvisin hem duvarlarını hem iç organlarını kapsar ve bu bölgelerin anestezi ve analjezisinde altın standart kabul edilir. [[K7 s. 1944]]</p>
${sekil('govde','Hedef değişince kapsama nasıl değişir?')}
<ul><li><b>Nöraksiyel yolun sınırları.</b> K7, antikoagüle hastaları ve günübirlik cerrahide analjezi gereksinimini spinal veya epidural yaklaşımın kullanımını sınırlayan durumlar arasında sayar. [[K7 s. 1944]] Olası sorunlar omurilik ya da kök yaralanması, hematoma bağlı omurilik veya kök iskemisi, ağır hipotansiyon ve epidural ya da meningeal enfeksiyondur. [[K7 s. 1944]]</li>
<li><b>Segmental bloklar.</b> İlk alternatiflerden olan paravertebral blok epidural analjezinin birçok avantajını sağlasa da belirgin hipotansiyon ve pnömotoraks riski taşır. [[K7 s. 1944]] İnterkostal blok tek bir torakal dermatomda yoğun etki sağlar, ancak her dermatom için tekrarlanması gerekir ve plevra yaralanabilir. [[K7 s. 1944]]</li>
<li><b>Fasyal planlar.</b> Amaç, her yana tek enjeksiyonla göğüs, karın veya pelvis duvarında uzun süren ve yan etkileri az olan analjezi elde etmektir. [[K7 s. 1944–1945]] Bu arayış, cerrahinin daha az invaziv hale gelmesi ve aynı gün taburculuğun yaygınlaşmasıyla paralel gelişmiştir. [[K7 s. 1945]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23g-inter"><h2>İnterkostal blokta her düzeyi ayrı değerlendirin</h2>
<p class="intro">Toraks ve üst karın cerrahisinden sonra, ayrıca kaburga kırığı, herpes zoster veya kansere bağlı ağrıda ilgili dermatomların her birine ayrı interkostal enjeksiyon yapılabilir. [[K7 s. 1945–1946]]</p>
${sekil('inter','Kaburga alt kenarından hedefe')}
<p>K7 interkostal sinirlerin kökenini torakal spinal sinirlerin arka ve ön dallarıyla ilişkilendirir. [[K7 s. 1946]] Foramenden çıkan sinir, karşılık gelen kaburganın alt oluğunda interkostal arter ve venle birlikte ilerler. [[K7 s. 1946]] İç ve en iç interkostal kaslar arasındaki demetin genellikle en alt yapısı sinirdir. [[K7 s. 1946]] Seyri boyunca verdiği dallar kendi dermatomunun duyusunu taşır. [[K7 s. 1946]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitap interkostal sinirlerin arka ve ön dallardan çıktığını yazar; doğrusu interkostal sinirler T1–T11 spinal sinirlerinin ön (ventral) dallarının devamıdır, arka dal sırta gider.</div>
<ol><li>Hasta yan, sırtüstü veya yüzüstü yatabilir. [[K7 s. 1947]] Orta ve arka aksiller hatlarda kaburgaları palpe ederek hedef düzeyleri işaretleyin. [[K7 s. 1947]]</li>
<li>İnce iğneyi seçilen kaburganın alt kenarında kemiğe değdirin, ardından alttan kenarı sıyırıp yaklaşık 0,25 cm ilerletin. [[K7 s. 1947]] Kan veya hava gelip gelmediğini aspirasyonla kontrol ederek her düzeye 3–5 mL lokal anestezik verin. [[K7 s. 1947]]</li>
<li>Ultrason eşliğinde uzun bir iğneyi yeniden yönlendirerek tek cilt girişinden birden çok düzeye ulaşmak mümkün olabilir. [[K7 s. 1947–1948]]</li></ol>
<ul><li><b>Sistemik emilim.</b> Eşit doz karşılaştırıldığında kan lokal anestezik düzeyi en yüksek olan sinir bloğudur. [[K7 s. 1946]] Çok düzeyli girişimde toksik kan düzeylerine ulaşma olasılığı gözetilmelidir. [[K7 s. 1946]]</li>
<li><b>Damar ve plevra.</b> Yakın arter ve ven intravasküler enjeksiyona, hemen derindeki plevra pnömotoraksa zemin hazırlar. [[K7 s. 1946]] Bu nedenle komplikasyon oranı periferik bloklar arasında en yüksek olanlardan biridir. [[K7 s. 1946]]</li>
<li><b>Süre.</b> Kan akımının yüksekliği ilacın dokudan hızla uzaklaşmasına ve etkinin kısa sürmesine yol açar. [[K7 s. 1946]] Perinöral kateter yerleştirmek güçtür. [[K7 s. 1946]] Ultrason ve fasyal plan bloklarının yaygınlaşmasıyla geniş göğüs duvarı alanını tek enjeksiyonla kapsayan yaklaşımlar büyük ölçüde interkostal bloğun yerini almıştır. [[K7 s. 1946]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23g-pv"><h2>Paravertebral blokta cerrahi alandan düzeye gidin</h2>
<p class="intro">Paravertebral enjeksiyon genellikle giriş düzeyinin bir–iki dermatom üstüne ve altına yayılır, bu nedenle geniş bir ameliyat alanı birkaç enjeksiyon gerektirebilir. [[K7 s. 1948]]</p>
${sekil('alan','Ameliyatı seçip kapsamı karşılaştırın')}
<p>Toraks ya da karın duvarı cerrahisinde cerrahi anestezi veya ameliyat sonrası analjezi sağlanabilir. [[K7 s. 1948]] Örnekler arasında mastektomi, inguinal veya abdominal herni onarımı ve açık nefrektomi ya da kolesistektomi gibi daha invaziv tek taraflı karın girişimleri vardır. [[K7 s. 1948]]</p>
<ul><li><b>Basit mastektomi.</b> T2–T6 dermatomları için T3 ve T5 düzeylerinde yapılan enjeksiyonların yeterli olması beklenir. [[K7 s. 1948]]</li>
<li><b>Aksiller lenf nodu diseksiyonu.</b> K7, C7–T2 dermatomlarını kapsamak için T2’de ek enjeksiyon tarif eder. [[K7 s. 1948]]</li>
<li><b>Herni.</b> İnguinal herni onarımında T10–L2 kapsanmalıdır. [[K7 s. 1948]] Ventral hernide cerrahi sahanın düzeyine uyan bilateral enjeksiyonlar gerekir. [[K7 s. 1948]]</li></ul>
<h3>Sinirin dağılımı ve aralığın sınırları</h3>
<p>Spinal sinir foramenden çıkınca ikiye ayrılır. [[K7 s. 1948]] Daha büyük ön dal anterolateral gövde duvarı ile ekstremitelerin deri ve kaslarına, daha küçük arka dal ise sırt ve boynun deri ve kaslarına gider. [[K7 s. 1948]]</p>
<p>Torakal paravertebral aralığı arkada superior kostotransvers bağ, ön dışta pariyetal plevra, medialde vertebra ve intervertebral foramen sınırlar. [[K7 s. 1948]] Kaburga başları aralığın üst ve alt sınırlarını oluşturur. [[K7 s. 1948]]</p>
<h3>Düzeyi sayma ve giriş yerini belirleme</h3>
<p>Hasta oturur ve omurgasını fleksiyona getirir. [[K7 s. 1949]] Toraksta belirgin C7 spinöz çıkıntısından başlayarak sayın, lomber düzeyler için iliak krestleri referans alın. [[K7 s. 1949]] Her spinöz çıkıntının üst kenarının orta noktasından 2,5 cm laterale bir işaret koyun. [[K7 s. 1949]]</p>
<p>Torakal spinöz çıkıntılar aşağı eğimli olduğundan kök, bir üstteki spinöz çıkıntının lateralinde aranır. [[K7 s. 1949]] Örneğin T4 kökü T3 spinöz çıkıntısının lateralindedir. [[K7 s. 1949]] Ultrasonda transvers çıkıntılar birinci kaburgadan (T1) aşağıya veya on ikinci kaburgadan (T12) yukarıya doğru sayılabilir. [[K7 s. 1949]]</p>
${sekil('pv','Paravertebral aralığa giriş ve yayılım işaretleri')}
<div class="viz"><div class="viz-head"><h3>Torakal paravertebral blok: yüzey işaretleri</h3></div><div data-viz="kl23g_pvresim"></div><p class="viz-cap" aria-live="polite">C7’den sayılarak spinöz çıkıntının üst kenarından 2,5 cm laterale 20 G Tuohy iğnesi yerleştirilir. [[K7 s. 1949–1950]]</p></div>
<ul><li><b>Yüzey işaretleriyle giriş.</b> Her işaretten 20 G Tuohy iğnesini cilde dik ilerletip transvers çıkıntıya değdirin. [[K7 s. 1950]] İğneyi hafifçe geri çektikten sonra kaudale yönlendirip 1 cm daha ilerletin. [[K7 s. 1949–1950]] Kostotransvers bağ geçilirken bir atlama hissi ya da direnç kaybı duyulabilir. [[K7 s. 1950]]</li>
<li><b>Yerleşim işareti.</b> Bazı uygulayıcılar direnç kaybı enjektörünü, bazıları sinir stimülatörüyle göğüs duvarında hareket görülmesini kullanır. [[K7 s. 1950]] Her düzeye 5 mL lokal anestezik verilir. [[K7 s. 1950]] Transvers çıkıntının derinliği tahmine dayandığından pnömotoraks riski görece yüksektir, giriş öncesi ultrasonla derinliğin ölçülmesi bu riski kuramsal olarak azaltabilir. [[K7 s. 1950]]</li>
<li><b>Ultrasonla giriş.</b> Geniş eğri dizilimli probla transvers çıkıntıyı, kaburga başını, kostotransvers bağı ve plevrayı birlikte tanıyın. [[K7 s. 1950]] Parasagittal görüntüde kaudalden kraniyale, enine görüntüde lateralden mediale yaklaşın. [[K7 s. 1950]] İğnenin bağı geçişini düzlem içinde, her düzeye 5–10 mL enjeksiyon sırasında da plevranın öne itilişini izlemek yerleşimi değerlendirmeye yardım eder. [[K7 s. 1950–1951]]</li></ul>
<h3>Etki süresi ve komplikasyonlar</h3>
<ul><li>Uzun etkili bir lokal anestezikle blok yaklaşık 24 saat sürer. [[K7 s. 1948]] Perinöral kateter konabilir, ancak tek kateterden çok düzeye dağılım değişkendir. [[K7 s. 1948]]</li>
<li>Torakal enjeksiyonun başlıca komplikasyonu pnömotorakstır, lomber enjeksiyonda ise retroperitoneal yapılar risk altındadır. [[K7 s. 1948]] Birden çok torakal düzeyde sempatik blok gelişmesi hipotansiyon ve bradikardiye yol açabilir. [[K7 s. 1948]]</li></ul><details class="kl23g-sina"><summary>Uzun süreli tek taraflı analjezi açısından interkostal ve paravertebral yaklaşımlar nasıl ayrılır?</summary><p>İnterkostal dokuların yüksek kan akımı ilacı hızla uzaklaştırır ve burada kateter yerleştirmek güçtür. [[K7 s. 1946]] Paravertebral yaklaşımda uzun etkili ajanla yaklaşık bir günlük analjezi veya kateterle uygulama mümkündür, ancak tek kateterin bütün cerrahi düzeylere yayılım sağlayacağı varsayılamaz. [[K7 s. 1948]]</p></details></section>

<section class="wrap blk ders-sec" id="kl23g-esp"><h2>ESP bloğunda yayılımı kasın derin yüzünde izleyin</h2>
<p class="intro">Erektör spina planı (ESP) bloğunda amaç tek enjeksiyonu kasla transvers çıkıntı arasına verip birden çok dermatom için uzunlamasına yayılım elde etmektir. [[K7 s. 1951–1952]]</p>
${sekil('esp','Kas örtüsünü ve yayılım yönünü izleyin')}
<p>İlk kez 2016’da göğüs duvarının nöropatik ağrısı için tarif edilen ESP bloğunun kullanımı sonraki yıllarda hızla yaygınlaşmıştır. [[K7 s. 1951]] Torakoabdominal duvar ameliyatlarında paravertebral bloğa alternatif olabilir ve kaburga kırıklarında analjezi sağlayabilir. [[K7 s. 1951]]</p>
<ul><li><b>Kas grubu.</b> İliokostalis, longissimus ve spinalis birlikte aksiyal iskeleti doğrultur ve döndürür. [[K7 s. 1951]] Üst toraksta bu kasların yüzeyinde trapez ve romboid kaslar, alt toraksta ise latissimus dorsi bulunur. [[K7 s. 1951]]</li>
<li><b>Görüntü ve iğne.</b> Sırta parasagittal yerleştirilmiş lineer ya da geniş eğri dizilimli probla transvers çıkıntıların üzerinde kas tabakalarını görün. [[K7 s. 1952]] Uzun iğne probun kaudalinden yukarıya veya kraniyalinden aşağıya yönlendirilebilir. [[K7 s. 1952]] İğneyi görüntü düzlemi içinde ilerletip transvers çıkıntıya değdirin. [[K7 s. 1952]]</li>
<li><b>Yayılım.</b> Tek enjeksiyonla geniş bir alan hedeflendiğinden 30–50 mL lokal anestezik kullanılır. [[K7 s. 1952]] Sıvının kasın derininde, enjeksiyonun hem üstünde hem altında birkaç spinal düzeye yayıldığı görülmelidir. [[K7 s. 1952]]</li></ul>
<p>Paravertebral aralığa difüzyon öne sürülmüş olsa da ESP’nin etki mekanizması tam açıklanmamıştır. [[K7 s. 1951]] Randomize çalışmalarda analjezi paravertebral bloğa göre daha zayıf bulunmuştur. [[K7 s. 1951]]</p>
<p>Tekniğin basitliği, deneyimi sınırlı uygulayıcılar veya paravertebral komplikasyonları yönetme olanakları kısıtlı merkezler için bir avantaj olabilir. [[K7 s. 1951]] ESP bloğunda da pnömotoraks bildirilmiştir. [[K7 s. 1951]]</p></section>

<section class="wrap blk ders-sec" id="kl23g-pecs"><h2>PECS I ve II’de kas aralığı değişince hangi sinirler eklenir?</h2>
<p class="intro">Göğüs duvarı cerrahisinde daha az invaziv bir paravertebral blok alternatifi olan PECS bloğunun kapsamı, lokal anesteziğin hangi kasların arasına verildiğine bağlıdır. [[K7 s. 1952]]</p>
${sekil('pektoral','Kasları ve iki enjeksiyon planını bulun')}
${sekil('pecs','PECS I’den PECS II’ye geçin')}
<ul><li><b>PECS I.</b> İlk kez 2011’de tanımlanan bu blokta üçüncü kaburga düzeyinde pektoralis majör ile minör arasındaki medial ve lateral pektoral sinirler hedeflenir. [[K7 s. 1952]]</li>
<li><b>PECS II.</b> Ertesi yıl tanımlanan modifiye teknikte ilk enjeksiyona pektoralis minör ile serratus anterior arasında ikinci bir enjeksiyon eklenir. [[K7 s. 1952–1953]] Böylece interkostobrakiyal sinir, üçüncüden altıncıya kadar interkostal sinirler ve uzun torasik sinir de hedeflenir. [[K7 s. 1952]]</li></ul>
<ol><li>Yüksek frekanslı lineer probu midklaviküler hatta, parasagittal düzleme oblik yerleştirin. [[K7 s. 1952]] Pektoralis majör ve minörle birlikte aksiller damarları belirleyin. [[K7 s. 1952]]</li>
<li>Kasları tutunma yerlerine doğru izleyin. [[K7 s. 1952]] Serratus anterioru pektoral kasların derininde, üçüncü ve dördüncü kaburgaların yüzeyinde görebilirsiniz. [[K7 s. 1952]]</li>
<li>Probun lateralinden iğneyi düzlem içinde ilerletin ve majör ile minör arasına 10–15 mL vererek kasların arasındaki yayılımı görün. [[K7 s. 1952]] PECS II için minörü geçip minör ile serratus arasına ayrıca 10–15 mL verin. [[K7 s. 1952–1953]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl23g-sap"><h2>SAP bloğunda lateral kutanöz dalları hedefleyin</h2>
<p class="intro">Serratus anterior planı (SAP) bloğu, pektoral blok hedefini proksimale, serratus anterior ile latissimus dorsi arasına taşır. [[K7 s. 1953]]</p>
${sekil('sap','SAP için hasta ve prob pozisyonu')}
<p>Bu bölge interkostal sinirlerin lateral kutanöz dallarının serratus anterioru deldiği yere yakındır. [[K7 s. 1953]] Amaç, bu dallar üzerinden aynı taraftaki göğüs duvarını bloke etmektir. [[K7 s. 1953–1954]] SAP de ESP ve PECS gibi tek taraflı göğüs duvarı anestezisi veya analjezisi için paravertebral bloktan daha yüzeyel bir seçenektir. [[K7 s. 1953–1954]]</p>
<ol><li>Hasta yüzüstü yatar, blok tarafındaki omuz abdüksiyona getirilir ve kol başın arkasına alınır. [[K7 s. 1954–1955]] Lineer probu göğse sagittal yerleştirip aşağı doğru sayarak dördüncü veya beşinci kaburgayı bulun. [[K7 s. 1954]]</li>
<li>Kaburgaları enine kesitte tutarak probu orta aksiller hatta doğru kaydırın. [[K7 s. 1954]] Prob burada koronale yakın konuma gelir ve kaburgaların hemen yüzeyinde serratus anterior, onun üzerinde de latissimus dorsi görülür. [[K7 s. 1954]]</li>
<li>Probun üst medial tarafından girip iğneyi alt laterale, bu iki kasın arasına yöneltin. [[K7 s. 1954]] Enjeksiyonla planı hidrodiseke ederek 20–30 mL lokal anestezik bırakılabilir. [[K7 s. 1954]]</li></ol>
<p>Kitaba göre obez bireylerde bile hedef derinlik 1–3 cm’yi geçmemelidir; kitap daha derine ilerleyerek plevraya zarar vermemeye dikkat çeker. [[K7 s. 1954]] Yeni göğüs duvarı bloklarını birbirleriyle ve paravertebral blokla karşılaştırmak için ek çalışmalar gereklidir. [[K7 s. 1954]]</p><details class="kl23g-sina"><summary>Serratus anterioru gördüğünüzde PECS II ile SAP planlarını nasıl ayırırsınız?</summary><p>Ön göğüs duvarında PECS II için serratusun üzerindeki pektoralis minörü tanıyın. [[K7 s. 1952–1953]] Orta aksiller hatta SAP için yine serratusun yüzeyinde kalırsınız, ancak sıvının ayırdığı üstteki kas bu kez latissimus dorsidir. [[K7 s. 1954]]</p></details></section>

<section class="wrap blk ders-sec" id="kl23g-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl23g-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23g-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23g-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl23g-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Basit mastektomi için paravertebral blok planlıyorsunuz. [[K7 s. 1948]] Hangi alanı nasıl kapsarsınız? Aksiller lenf nodu diseksiyonu eklenirse planınız nasıl değişir?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>T2–T6 kapsamı gerekir ve her enjeksiyondan bir–iki dermatom yukarı ve aşağı yayılım beklerim. [[K7 s. 1948]] T3 ve T5’i seçerim, aksiller diseksiyon eklenirse C7–T2 kapsamı için T2’de ek enjeksiyon planlarım. [[K7 s. 1948]]</li>
<li>Ultrasonda transvers çıkıntı, kaburga başı, kostotransvers bağ ve plevrayı belirlerim. [[K7 s. 1950]] İğneyi düzlem içinde izler, her düzeye 5–10 mL verirken plevranın öne hareketini ararım. [[K7 s. 1950–1951]]</li>
<li>Pnömotoraks riskini ve çok düzeyli sempatik bloğa bağlı hipotansiyon veya bradikardiyi hesaba katarım. [[K7 s. 1948]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Bir göğüs duvarı kesitinde pektoralis majör, minör ve serratus anterioru sıralayın. PECS I enjeksiyonunu işaretleyin, ardından PECS II’de eklenen planı ve hedef sinirleri gösterin. [[K7 s. 1952–1953]]</div>
<p><b>Ek sorular.</b> İnterkostal enjeksiyonları çok düzeyde tekrarlarken hangi sistemik risk önem kazanır? [[K7 s. 1946]] ESP’de sıvıyı nerede görmeyi beklersiniz? [[K7 s. 1952]] SAP’de plevraya yaklaşmamak için hangi kas aralığını izlersiniz? [[K7 s. 1954]]</p></section>
<section class="wrap blk ders-sec" id="kl23g-ozet"><h2>Özet</h2><ul class="ozet">
<li>Servikal pleksusta yüzeyel yaklaşım deri dallarına, derin yaklaşım köklere yönelir ve her ikisi de hemidiyafragma paralizisi yapabilir. [[K7 s. 1940]]</li>
<li>İnterkostal blok her dermatomda tekrarlanır ve birim doz başına sistemik emilimin yüksekliği çoklu enjeksiyonları sınırlar. [[K7 s. 1946]]</li>
<li>Paravertebral kapsama genellikle enjeksiyonun bir–iki dermatom üstüne ve altına uzanır. [[K7 s. 1948]] ESP’de yayılım kasın derin yüzünde birkaç spinal düzey boyunca izlenir. [[K7 s. 1952]]</li>
<li>PECS I’in planı majör–minör, PECS II’nin ek planı minör–serratus, SAP’nin planı ise latissimus–serratus arasıdır. [[K7 s. 1952–1954]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23g"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/23f">← Siyatik sinir (parasakral, subgluteal, popliteal), ayak bileği ve PENG blokları</a><a href="#/dersler/klinik/23h">Sonraki: Karın duvarı blokları (TAP, rektus kılıfı ve kuadratus lumborum) →</a></nav></section>`
  };
})();
