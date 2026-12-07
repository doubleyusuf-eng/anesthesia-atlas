VERI.sorular = VERI.sorular || {};
VERI.sorular['kl15b-1'] = {
  no: 1, kok: 'Oftalmik bloklarda hedef ve etki', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1455–1459]]',
  onermeler: [
    {t:'Peribulber blokta iğne ucu kas konisinin içine yerleştirilir.', d:false, n:'İğne peribulber blokta koninin dışında kalır. [[K7 s. 1457]]'},
    {t:'Baş çevrildiğinde bloke gözün hareket etmemesi başarılı retrobulber blokla uyumludur.', d:true, n:'Akinezi ve anesteziye okülosefalik refleksin kaybı eşlik eder. [[K7 s. 1455]]'},
    {t:'Peribulber bloğun başlangıcı retrobulber bloktan hızlıdır.', d:false, n:'Peribulber blok daha yavaş başlar. [[K7 s. 1457]]'},
    {t:'Sub-Tenon enjeksiyonunda lokal anestezik ekstraoküler kas kılıflarına yayılır.', d:true, n:'Episkleral aralıktaki ilaç sklerayı çevreleyerek kas kılıflarına ulaşır. [[K7 s. 1458]]'},
    {t:'Fasiyal bloğun amacı göz küresinin duyusunu kaldırmaktır.', d:false, n:'Amaç kapakların sıkılmasını önlemek ve spekulum yerleşimini kolaylaştırmaktır. [[K7 s. 1459]]'}
  ]
};
VERI.sorular['kl15b-2'] = {
  no: 2, kok: 'Blok sonrası bulgular ve sedasyon', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1456–1460]]',
  onermeler: [
    {t:'Oftalmik artere basınçlı enjeksiyonu hemen nöbet izleyebilir.', d:true, n:'Retrograd akım lokal anesteziği beyne taşıyabilir. [[K7 s. 1456]]'},
    {t:'Retrobulber blok sonrası apne optik sinir kılıfından beyin omurilik sıvısına yayılımla açıklanabilir.', d:true, n:'Kitap bunu olası mekanizma olarak verir. [[K7 s. 1456–1457]]'},
    {t:'Hiyalüronidaz alerjisi düşünüldüğünde retrobulber kanama da araştırılır.', d:true, n:'Kanama ayırıcı tanıdaki nedenlerden biridir. [[K7 s. 1457]]'},
    {t:'Blok yerleştirilirken kullanılan derin sedasyon ameliyat boyunca da tercih edilir.', d:false, n:'Cerrahi sırasında apne, aspirasyon ve beklenmedik hareket riski nedeniyle hafif sedasyon tercih edilir. [[K7 s. 1459–1460]]'},
    {t:'Topikal anestezi akinezi gerektirmeyen cerrahiye daha uygundur.', d:true, n:'Hızlı ve nazik bir teknikle çalışan cerrah bu yöntemden en iyi sonucu alır. [[K7 s. 1459]]'}
  ]
};
VERI.sorular['kl15b-3'] = {
  no: 3, kok: 'Açık göz yaralanması ve dolu mide', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1460–1464]]',
  onermeler: [
    {t:'H₂ reseptör antagonistleri midede önceden bulunan asidin pH değerini yükseltir.', d:false, n:'Yeni asit salgısını baskılarlar, mevcut mide içeriğinin pH değerini değiştirmezler. [[K7 s. 1462]]'},
    {t:'Travmayı izleyen ağrı ve kaygı mide boşalmasını geciktirebilir.', d:true, n:'Son öğün ile yaralanma arasındaki süre bu nedenle önemlidir. [[K7 s. 1460]]'},
    {t:'Propofol laringoskopiye bağlı göz içi basıncı artışını bütünüyle önler.', d:false, n:'Propofol göz içi basıncını düşürse de entübasyona yanıt sürebilir. [[K7 s. 1463]]'},
    {t:'Kas gevşetici seçiminden bağımsız olarak entübasyon için öksürüğü önleyecek düzeyde paralizi beklenir.', d:true, n:'Tüpe öksürme riskini yeterli gevşeme azaltır. [[K7 s. 1463]]'},
    {t:'Aspirasyon riski süren hasta hava yolu refleksleri döndüğünde uyanık ekstübe edilir.', d:true, n:'Spontan yutkunma ve tüpe öksürme koruyucu reflekslerin döndüğünü gösterir. [[K7 s. 1464]]'}
  ]
};

const KL15B_NAV = [
  ['blok','Blok seçimi'], ['risk','Blok komplikasyonları'], ['tenon','Sub-Tenon ve fasiyal blok'],
  ['topikal','Topikal anestezi ve sedasyon'], ['vaka','Açık göz ve dolu mide'],
  ['induksiyon','İndüksiyondan uyanmaya'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
// Son alan hem etkileşimli açıklama hem de bileşen yüklenmeden önceki okuma metnidir.
const KL15B_NOKTA = {
  goz: [
    [300,357,'İnferotemporal giriş','Peribulber bloğun ilk enjeksiyonu için lateral limbus ile dış kantus arasındaki mesafenin ortası bulunur ve alt kapak çekilerek konjonktivadan girilir. [[K7 s. 1457]]'],
    [785,298,'Lakrimal karünkül','Medial kantustaki karünkül, akinezi için ikinci bir peribulber enjeksiyon gerektiğinde giriş yerini belirlemeye yardım eder. [[K7 s. 1457–1458]]'],
    [738,320,'Yarımay kıvrımı','Konjonktivanın yarımay kıvrımı ve lakrimal karünkül, kitabın giriş yerleri haritasında ayrı ayrı gösterilir. [[K7 s. 1458]]'],
    [815,310,'Medial peribulber giriş','İkinci peribulber enjeksiyon karünkülün medialinden yapılabilir: yol medial orbita duvarına paralel, arkaya ve hafifçe baş yönünedir. [[K7 s. 1457]]'],
    [670,366,'İnferonazal episkleral giriş','Sub-Tenon blokta bu kadranda forsepsle birlikte kaldırılan iki tabaka konjonktiva ve Tenon fasyasıdır. [[K7 s. 1458]]']
  ],
  orbita: [
    [480,315,'Koninin içi','Göz küresinin arkasında, ekstraoküler kasların oluşturduğu koninin içi retrobulber lokal anestezik enjeksiyonunun hedefidir. [[K7 s. 1454–1455]]'],
    [436,440,'Koninin dışı','Peribulber teknikte ilaç koninin dışına bırakılır ve iğnenin koniye girmesine gerek kalmadan gözde akinezi elde edilebilir. [[K7 s. 1457]]'],
    [653,272,'Optik sinir','Retrobulber giriş sırasında optik sinir hasarı gelişebilir ve sinirin kılıfına enjeksiyon lokal anesteziğin BOS’a yayılmasını açıklayabilir. [[K7 s. 1456]]']
  ],
  kanul: [
    [520,640,'Konjonktiva ve Tenon fasyası','Topikal anesteziden sonra inferonazal kadranda konjonktiva ve Tenon fasyası forsepsle birlikte kaldırılır. [[K7 s. 1458]]'],
    [580,598,'İnferonazal kesi','Künt uçlu makasla küçük bir kesi açılıp küre eğriliğini izleyerek ekvatoru aşan episkleral yol hazırlanır. [[K7 s. 1458]]'],
    [720,678,'Kıvrımlı künt gövde','Göz küresinin eğriliğini izleyen özel künt kanül Tenon fasyası altında ekvatoru aşacak biçimde ilerletilir. [[K7 s. 1458]]'],
    [895,880,'Kanül göbeği ve enjektör','Göz forsepsle sabit tutulurken kanül üzerinden 3–4 mL lokal anestezik enjekte edilir. [[K7 s. 1458]]'],
    [450,240,'Kapak spekulumu','Fasiyal blok kapak spekulumunun yerleştirilmesini sağlar. [[K7 s. 1459]]']
  ],
  fasiyal: [
    [343,390,'Van Lint bloğu','Şekil 36–3’te (1) gösterilen fasiyal blok tekniğidir; başlıca komplikasyon cilt altı kanamadır. [[K7 s. 1459]]'],
    [313,525,'Atkinson bloğu','Şekil 36–3’te (2) gösterilen fasiyal blok tekniğidir; başlıca komplikasyon cilt altı kanamadır. [[K7 s. 1459]]'],
    [616,543,'O’Brien bloğu','Şekil 36–3’te (3) gösterilen fasiyal blok tekniğidir; başlıca komplikasyon cilt altı kanamadır. [[K7 s. 1459]]'],
    [607,686,'Nadbath bloğu (önerilmez)','Fasiyal sinir dış kulak yolunun altında stilomastoid foramenden çıkarken hedeflenir; vagus ve glossofaringeale yakındır; vokal kord paralizisi, laringospazm ve disfaji nedeniyle önerilmez. [[K7 s. 1459]]'],
    [455,508,'Fasiyal sinir dalları','Fasiyal blok hastanın kapaklarını sıkmasını engeller ve spekulumun yerleştirilmesini sağlar. [[K7 s. 1459]]']
  ]
};
const KL15B_DALLAR = {
  damla: [
    ['Damlat','Topikal anestezi','%0,5 proparakain','İlk uygulama','Ön kamara veya glokom cerrahisinde kitaptaki örnek topikal rejime proparakain damlayla başlanır. [[K7 s. 1459]] Proksimetakain aynı ilacın diğer adıdır. [[K7 s. 1459]]'],
    ['Yinele','Aynı damla','Beş dakika ara','Toplam beş uygulama','Beş dakika iki damlatma arasındaki süredir, beş uygulama ise ilk damlatmayı da içeren toplam sayıdır. [[K7 s. 1459]]'],
    ['Jeli uygula','Damla dizisi tamam','Lidokain ve %2 metilselüloz','Alt ve üst konjonktival kese','Damlalardan sonra jeli pamuklu çubukla iki konjonktival keseye de uygulayın. [[K7 s. 1459]] Bu tarifte %2 derişimi jelin metilselüloz bileşenine aittir. [[K7 s. 1459]]']
  ],
  mide: [
    ['Hacmi azalt','Metoklopramid','Mide boşalması hızlanır','Sıvı hacmi azalır','Mide boşalmasını hızlandıran metoklopramidin alt özofagus sfinkterinin tonusunu artırması ve antiemetik etkisi de aspirasyon riskine yönelik hazırlıkta dikkate alınır. [[K7 s. 1462]]'],
    ['Salgıyı baskıla','H₂ reseptör antagonisti','Yeni asit salgısı azalır','Mevcut sıvının pH değeri aynı','Acil onarım öncesinde asit salgısının baskılanması ile mevcut mide içeriğinin asitliğinin azaltılması farklı hedeflerdir: H₂ reseptör antagonisti yalnız yeni salgıyı etkiler. [[K7 s. 1462]]'],
    ['Asidi nötrle','Partikülsüz antasit','Hemen etki','Mide hacmi artar','Partikülsüz antasidin hemen etki etmesi acil indüksiyon öncesi avantaj sağlar, fakat bu yarar kısa sürer ve ağızdan uygulama mideye hacim ekler. [[K7 s. 1462]]']
  ],
  yayilim: [
    ['Ani nöbet','Oftalmik arter','Beyne retrograd akım','Ani konvülsiyon','Nöbet enjeksiyonla aynı anda başlamışsa oftalmik artere basınçlı enjeksiyonu düşünün: ilacın retrograd akımla beyne ulaşması bu zamanlamayı açıklar. [[K7 s. 1456]]'],
    ['Apne','Optik sinir kılıfı','BOS’a olası yayılım','Ventilasyon desteği','Apne geliştiğinde spontan düzelmeyi beklemek yerine pozitif basınçlı ventilasyonla oksijenlenmeyi sürdürmek hipoksi, bradikardi ve kardiyak arrestin önlenmesine yöneliktir. [[K7 s. 1457]]']
  ],
  sedasyon: [
    ['Blok yerleşimi','Blok korkusu veya ağrı','Artımlı propofol','Kısa süreli bilinç kaybı','Blok iğnesinden korkan hastada küçük artımlarla verilen propofol, yalnız blok yerleştirilirken kısa süreli bilinç kaybı sağlamak amacıyla kullanılabilir. [[K7 s. 1460]]'],
    ['Opioid seçilirse','Blok sırasında analjezi','Remifentanil veya alfentanil','Antiemetiği düşün','Blok sırasında opioid seçeneği kısa süreli yoğun analjezi sağlamayı amaçlar ve opioid kullanılması antiemetik gereksiniminin değerlendirilmesini gerektirir. [[K7 s. 1460]]'],
    ['Cerrahi sürerken','Hareketsizlik gereksinimi','Hafif sedasyon','Küçük doz artışları','Cerrahi sürerken derin sedasyon beklenmedik hareketi de tetikleyebilir: kitap, hastanın değişken gereksinimine göre küçük artışlarla hafif sedasyon önerir. [[K7 s. 1459–1460]]']
  ],
  denge: [
    ['Rejyonal blok','Minimal sedasyonla blok','Açık küreye basınç','Genel anestezi','Aspirasyon olasılığını azaltmak için normalde düşünülebilecek rejyonal yaklaşım burada sorun yaratır: retrobulber enjeksiyon yaradan daha fazla göz içeriğinin çıkmasına neden olabilir. [[K7 s. 1461]]'],
    ['Gastrik sonda','Uyanıkken mideyi boşaltma','Öğürme veya öksürme','Göz içi basıncında artış','Dolu mideyi boşaltmayı hedefleyen nazogastrik sonda, uyanık ya da sedasyon altındaki yaralıda öğürmeye ve göz içi basıncında ani artışa yol açabilir. [[K7 s. 1462]]'],
    ['Derin ekstübasyon','Tüpe öksürmeyi azaltma','Korunmasız hava yolu','Uyanık ekstübasyon','Göz içi basıncı yönünden çekici görünen derin ekstübasyon, dolu midede kusma ve aspirasyon tehlikesi yüzünden uygun değildir. [[K7 s. 1461]] [[K7 s. 1464]]']
  ],
  hava: [
    ['Damar yolu yok','Ağlayan çocuk','Refleksleri koruyarak sedasyon','Damar yolu açılması','Hem ağlamanın göz içi basıncını yükseltmesi hem de sedasyonun hava yolu reflekslerini baskılaması seçimleri sınırlar: ideal olan, damar yolunu açtıracak sedasyonu ağrısız verip refleksleri koruyacak bilinci sürdürmektir. [[K7 s. 1464]]'],
    ['Entübasyon','Hızlı indüksiyon','Yeterli kas gevşemesi','Öksürmeden entübasyon','İndüksiyonun hızlı olması hedeflenir, ancak kas gevşetici seçimi ne olursa olsun tüpe öksürmeyi önleyecek derinlikte paralizi sağlanmadan entübasyona geçilmez. [[K7 s. 1462–1463]]'],
    ['Uyanma','Aspirasyon riski sürüyor','Uyanıklık ve reflekslerin dönüşü','Tüpün çıkarılması','Spontan yutkunma ve tüpe öksürme hava yolu reflekslerinin döndüğünü gösterir: antiemetik veya mide aspirasyonu bu klinik değerlendirme gereğini ortadan kaldırmaz. [[K7 s. 1464]]']
  ]
};
function kl15bSekil(id, baslik, aciklama) {
  const satirlar = KL15B_NOKTA[id] || KL15B_DALLAR[id];
  const okuma = satirlar.map(satir => '<li>'+satir[satir.length-1]+'</li>').join('');
  return '<figure class="viz kl15b-sekil"><h3>'+baslik+'</h3><div data-viz="kl15b_'+id+'"><ul>'+okuma+'</ul></div><figcaption class="viz-cap">'+aciklama+'</figcaption></figure>';
}
SAYFALAR['dersler/klinik/15b'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 15 · Ders 15b', baslik:'Oftalmik rejyonal bloklar ve açık göz yaralanması',
  lede:'Cerrahın göz küresini hareketsiz tutması mı, kapakları açık tutması mı gerekiyor? Göz duvarı açıldığında ve mide doluyken bu plan nasıl değişir?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL15B_NAV.map(([id,ad])=>'<button type="button" data-scroll="kl15b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl15b-blok"><h2>Blok seçimi: kas konisinin içi ve dışı</h2>
<p class="intro">Göz cerrahisinde lokal anestezi, genel anesteziye göre fizyolojik işlevleri daha az etkiler ve ameliyat sonrası bulantı-kusma olasılığı daha düşüktür. [[K7 s. 1454]]</p>
${kl15bSekil('goz','Giriş yerlerini göz yüzeyinde bulun','Peribulber ve episkleral girişlerin yüzey işaretleri farklıdır. [[K7 s. 1457–1458]]')}
<p>Seçenekler topikal uygulama, retrobulber, peribulber ve sub-Tenon (episkleral) bloktur ve her biri intravenöz (İV) sedasyonla sıkça birleştirilir. [[K7 s. 1454]] Blok ağrıyı yeterince kesmeyebilir, gözde tam akinezi sağlamayabilir veya hasta işlem boyunca hareketsiz yatamayabilir. [[K7 s. 1454]] Komplikasyonları tedavi edecek ve gerektiğinde genel anestezi başlatacak ekip ile donanım hazır bulunmalıdır. [[K7 s. 1454]]</p>
${kl15bSekil('orbita','Derinliği kas konisine göre okuyun','Retrobulber enjeksiyonda hedef koninin içidir, peribulber enjeksiyonda iğne koninin dışında kalır. [[K7 s. 1454–1457]]')}
<h3>Retrobulber blok</h3>
<ol><li><b>Giriş.</b> Hedef, göz küresinin arkasında ekstraoküler kasların oluşturduğu konidir. [[K7 s. 1454]] Künt uçlu 25 G iğne alt kapaktan, orbitanın orta ve dış üçte birlik bölümlerinin birleşiminden girer. [[K7 s. 1454–1455]] Bu nokta genellikle dış kantusun 0,5 cm medialindedir. [[K7 s. 1455]]</li>
<li><b>Yön.</b> Kitabın tarifinde uyanık hasta yukarı ve buruna doğru bakar. [[K7 s. 1455]] İğne inferotemporal orbita duvarı boyunca 1,5 cm ilerler, sonra yukarı ve nazale yönlendirilerek apeks doğrultusunda kas konisine girer. [[K7 s. 1455]] Blok sırasında etomidat veya propofolle kısa bir derin sedasyon ya da genel anestezi de sık uygulanır. [[K7 s. 1455]]</li>
<li><b>Enjeksiyon.</b> Damar içi yerleşimi kontrol etmek için aspirasyondan sonra 2–5 mL lokal anestezik verilir ve iğne çekilir. [[K7 s. 1455]] Sık seçenekler %2 lidokain, %0,75 bupivakain veya %0,75 ropivakaindir. [[K7 s. 1455]] Epinefrin eklenmesi kanamayı azaltabilir ve anestezi süresini uzatabilir. [[K7 s. 1455]]</li>
<li><b>Etkiyi değerlendir.</b> Başarılı blokta anestezi ve akineziye okülosefalik refleksin kaybı eşlik eder: baş çevrildiğinde bloke göz hareket etmez. [[K7 s. 1455]] Göz kırpmayı önlemek için fasiyal blok eklenir. [[K7 s. 1454]]</li></ol>
<h3>Peribulber blok</h3>
<ol><li><b>Hazırlık.</b> Hasta sırtüstü yatar ve karşıya bakar, gerekirse kısa süre derin sedasyon uygulanır. [[K7 s. 1457]] Konjonktiva topikal olarak uyuşturulduktan sonra konjonktiva yoluyla bir veya iki enjeksiyon yapılır. [[K7 s. 1457]]</li>
<li><b>İnferotemporal giriş.</b> Kapak çekilir, dış kantus ile lateral limbusun orta noktasından girilir. [[K7 s. 1457]] İğne gözün altından orbita tabanına paralel ilerler. [[K7 s. 1457]] Ekvator geçilince 20° mediale ve 10° baş yönüne çevrilir, koni dışında 5 mL lokal anestezik verilir. [[K7 s. 1457]]</li>
<li><b>Gerekirse ikinci giriş.</b> Akinezi için karünkülün medialinden konjonktiva geçilerek 5 mL daha verilebilir. [[K7 s. 1457]] İğne medial orbita duvarına paralel olarak arkaya, hafifçe yukarıya (20°) yöneltilir. [[K7 s. 1457]]</li></ol>
<p>İki blok gözde akinezi sağlamada benzer başarı gösterir. [[K7 s. 1457]] Peribulber girişte enjeksiyon daha az ağrılıdır, göz küresine, optik sinire ve artere girme riski daha düşüktür. [[K7 s. 1457]] Buna karşılık etki daha geç başlar ve ekimoz olasılığı daha yüksektir. [[K7 s. 1457]]</p></section>

<section class="wrap blk ders-sec" id="kl15b-risk"><h2>Retrobulber enjeksiyondan sonra nöbet mi, apne mi?</h2>
<p class="intro">Enjeksiyon sırasında aniden gelişen nöbet ve bloktan sonra ortaya çıkan apne, lokal anesteziğin farklı yollardan merkezi sinir sistemine ulaşmasıyla açıklanabilir. [[K7 s. 1456–1457]]</p>
${kl15bSekil('yayilim','İğne ucunun yeri ve yayılım yolu','Optik sinir kılıfına enjeksiyon, blok sonrası apnenin olası açıklamasıdır. [[K7 s. 1456–1457]]')}
<ul><li><b>Damar içi enjeksiyon.</b> İntravasküler enjeksiyon konvülsiyona neden olabilir. [[K7 s. 1456]] Özellikle oftalmik artere basınçla verilen ilaç, akım yönünün tersine beyne ulaşarak hemen nöbete yol açabilir. [[K7 s. 1456]]</li>
<li><b>Optik sinir kılıfı.</b> Kılıfa giren ilacın beyin omurilik sıvısına (BOS) yayılması, merkezi sinir sistemini yüksek lokal anestezik derişimine maruz bırakabilir. [[K7 s. 1456–1457]] Bilinç değişikliği bilinç kaybına kadar ilerleyebilir, apne 20 dakika içinde başlar ve bir saat içinde düzelir. [[K7 s. 1457]]</li>
<li><b>Solunumu destekle.</b> Pozitif basınçlı ventilasyon hipoksiyi, bradikardiyi ve kardiyak arresti önlemeye yöneliktir. [[K7 s. 1457]] Retrobulber anesteziden sonra ventilasyonun yeterliliği sürekli izlenmelidir. [[K7 s. 1457]]</li>
<li><b>Diğer komplikasyonlar.</b> Retrobulber kanama, göz küresinin perforasyonu, optik sinir hasarı, okülokardiyak refleks, trigeminal sinir bloğu, solunum arresti ve nadiren akut nörojenik akciğer ödemi görülebilir. [[K7 s. 1456]] <a href="#/dersler/klinik/15a">Okülokardiyak refleksin mekanizması</a> · <a href="#/dersler/farmakoloji/11a">Lokal anestezik toksisitesi</a></li></ul>
<h3>Hangi hastada risk değişir?</h3>
<ul><li><b>Kanama bozukluğu veya antikoagülan tedavi.</b> Retrobulber kanama riski nedeniyle bu blok genellikle uygulanmaz. [[K7 s. 1457]]</li>
<li><b>İleri miyopi.</b> Uzamış göz küresi iğnenin gözü delme olasılığını artırdığından retrobulber enjeksiyondan genellikle kaçınılır. [[K7 s. 1457]]</li>
<li><b>Açık göz yaralanması.</b> Kürenin arkasına sıvı verilmesi basıncı artırıp göz içeriğini yaradan dışarı itebilir. [[K7 s. 1457]]</li>
<li><b>Hiyalüronidaz.</b> Blok yayılımını ve yoğunluğunu artırmak için solüsyona sık eklenir, nadiren alerjik reaksiyona neden olabilir. [[K7 s. 1457]] Alerji düşünülüyorsa retrobulber kanama, selülit, gizli yaralanma ve topikal damlaya temas alerjisi dışlanmalıdır. [[K7 s. 1457]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl15b-tenon"><h2>Sub-Tenon blok ve kapakların kontrolü</h2>
<p class="intro">Tenon fasyası göz küresini ve ekstraoküler kasları sarar. [[K7 s. 1458]] Altındaki episkleral aralığa verilen ilaç skleranın çevresine ve kas kılıflarına yayılır. [[K7 s. 1458]]</p>
${kl15bSekil('kanul','Episkleral kanülün biçimi','Sub-Tenon blokta künt uçlu, kıvrımlı özel bir kanül kullanılır. [[K7 s. 1458]]')}
<figure class="viz kl15b-sekil"><h3>Kanül episkleral aralıkta</h3><div data-viz="kl15b_tenon"></div><figcaption class="viz-cap">Kanül Tenon fasyasının altında küre eğriliğini izler, ilaç sklerayı çevreler. [[K7 s. 1458]]</figcaption></figure>
<ol><li>Topikal anesteziden sonra inferonazal kadranda konjonktiva ve Tenon fasyası birlikte forsepsle kaldırılır. [[K7 s. 1458]]</li>
<li>Künt uçlu makasla küçük bir kesi açılır, makas alttan ilerletilerek gözün eğriliğini izleyen ve ekvatoru aşan bir yol hazırlanır. [[K7 s. 1458]]</li>
<li>Göz hâlâ forsepsle sabit tutulurken kanül yerleştirilir ve 3–4 mL lokal anestezik verilir. [[K7 s. 1458]]</li></ol>
<p>Sub-Tenon blokta komplikasyonlar retrobulber ve peribulber tekniklerden belirgin biçimde daha azdır. [[K7 s. 1458]] Yine de göz perforasyonu, kanama, selülit, kalıcı görme kaybı ve ilacın BOS’a yayılması bildirilmiştir. [[K7 s. 1458]]</p>
<h3>Kapak spekulumu için fasiyal blok</h3>
${kl15bSekil('fasiyal','Fasiyal sinir blok yerleri','Van Lint, Atkinson ve O’Brien tekniklerinde başlıca komplikasyon cilt altı kanamadır; Nadbath önerilmez. [[K7 s. 1459]]')}
<p>Fasiyal blok hastanın kapaklarını sıkmasını engeller ve kapak spekulumunun yerleştirilmesini sağlar. [[K7 s. 1459]] Van Lint, Atkinson ve O’Brien tekniklerinde başlıca komplikasyon cilt altı kanamadır. [[K7 s. 1459]]</p>
<p>Nadbath tekniğinde fasiyal sinir, dış kulak yolunun altında stilomastoid foramenden çıkarken hedeflenir. [[K7 s. 1459]] Vagus ve glossofaringeal sinirler yakındadır. [[K7 s. 1459]] Vokal kord paralizisi, laringospazm, disfaji ve solunum sıkıntısıyla ilişkilendirildiği için bu teknik önerilmez. [[K7 s. 1459]]</p></section>

<section class="wrap blk ders-sec" id="kl15b-topikal"><h2>Topikal anestezi ve sedasyonun zamanlaması</h2>
<p class="intro">Katarakt gibi ön kamara girişimlerinde ve glokom cerrahisinde enjeksiyon yerine topikal anestezi kullanımı giderek yaygınlaşmıştır. [[K7 s. 1459]]</p>
${kl15bSekil('sedasyon','Blok yerleştirilirken ve cerrahi sürerken','Sedasyonun derinliği işlem evresine göre değişir. [[K7 s. 1459–1460]]')}
${kl15bSekil('damla','Topikal rejimi sırayla uygulayın','Proparakain damlalarını konjonktival keselere jel uygulaması izler. [[K7 s. 1459]]')}
<ul><li><b>İşleme uygunluk.</b> Topikal yöntem, akinezi gerektirmeyen, hızlı ve nazik bir cerrahi teknikle en iyi sonucu verir. [[K7 s. 1459]] Skleral çökertmeyle retina dekolmanı onarımı gibi arka kamara cerrahileri için uygun değildir. [[K7 s. 1459]]</li>
<li><b>Damla ve jel.</b> Örnek rejimde %0,5 proparakain (proksimetakain) beş dakika arayla toplam beş kez damlatılır. [[K7 s. 1459]] Ardından lidokain ve %2 metilselüloz içeren jel, pamuklu çubukla alt ve üst konjonktival keselere sürülür. [[K7 s. 1459]] Diğer bir seçenek %0,5 oftalmik tetrakaindir. [[K7 s. 1459]]</li>
<li><b>Blok sırasında.</b> Korku ve rahatsızlığı gidermek için küçük, artımlı propofol dozlarıyla kısa süreli bilinç kaybı sağlanabilir. [[K7 s. 1460]] Bazı uygulayıcılar kısa süreli yoğun analjezi için bunun yerine remifentanil 0,1–0,5 µg/kg veya alfentanil 375–500 µg bolus kullanır. [[K7 s. 1460]] Opioid verilirse antiemetik düşünülmelidir. [[K7 s. 1460]]</li>
<li><b>Ameliyat sırasında.</b> İlaç seçiminden daha önemli olan dozdur. [[K7 s. 1459]] Derin sedasyon apne, aspirasyon ve istemsiz hareket riski nedeniyle ameliyat sırasında hemen hiç kullanılmaz. [[K7 s. 1459]] Hafif sedasyon için küçük midazolam dozları, tek başına veya fentanil ya da sufentanille birlikte önerilir. [[K7 s. 1459–1460]] Gereksinim hastalar arasında değiştiğinden ilaç küçük artışlarla verilir. [[K7 s. 1460]]</li></ul>
<p>Teknik ne olursa olsun Amerikan Anesteziyologlar Derneğinin temel monitörizasyon standartları uygulanmalı, hava yolu yönetimi ve resüsitasyon için ilaç ve donanım hemen erişilebilir olmalıdır. [[K7 s. 1460]]</p></section>

<section class="wrap blk ders-sec" id="kl15b-vaka"><h2>Vaka: açık göz yaralanması ve dolu mide</h2>
<div class="card"><p>Saçma tanesiyle gözünden yaralanan 12 yaşında bir erkek çocuk acile getiriliyor. [[K7 s. 1460]] Göz hekimi yaradan göz içeriği sızdığını görüyor ve acil onarım planlıyor. [[K7 s. 1460]]</p><b>Son öğünün zamanını hangi olaya göre sorgularsınız?</b></div>
${kl15bSekil('denge','Aynı önlem göze mi, mideye mi yarar?','Göz içi basıncını sınırlayan bazı manevralar dolu midede aspirasyon tehlikesini artırır. [[K7 s. 1461–1462]]')}
<p>Öykü ve fizik muayeneye ek olarak travmadan önceki ve sonraki son oral alım zamanını belirleyin. [[K7 s. 1460]] Yaralanma son öğünden sonraki 8 saat içinde olmuşsa, çocuk daha sonra saatlerce yememiş olsa bile mide dolu kabul edilir. [[K7 s. 1460]] Travmadan sonraki ağrı ve kaygı mide boşalmasını geciktirir. [[K7 s. 1460]]</p>
<h3>Göz içeriğini korurken aspirasyonu önlemek</h3>
<ul><li><b>Doğrudan bası.</b> Gözü Fox kalkanıyla koruyun, yüz maskesini küreye bası yapmadan tutun ve retrobulber ya da peribulber enjeksiyondan kaçının. [[K7 s. 1461]] Minimal sedasyonla rejyonal anestezi aspirasyon riskini azaltabilse de delici yaralanmada küre arkasına enjeksiyon göreceli kontrendikasyondur. [[K7 s. 1461]] Artan basınç göz içeriğini yaradan dışarı itebileceğinden aspirasyon riski gözetilerek genel anestezi uygulanır. [[K7 s. 1461]]</li>
<li><b>Venöz basınç.</b> Baş aşağı pozisyondan ve indüksiyon ya da entübasyon sırasında öksürmeden kaçının. [[K7 s. 1461]] Kitap, göz içi basıncını artıran ilaçlardan da kaçınmayı önerir. [[K7 s. 1461]] Tek başına gözü koruma hedefiyle laringoskopiden önce anesteziyi derinleştirip gevşemeyi beklemek ve derin anestezide ekstübasyon dolu mide için önerilmez. [[K7 s. 1461]]</li>
<li><b>Hava yolunu güvenceye alma.</b> Kitabın hızlı seri indüksiyon tablosu krikoid bası, hızlı indüksiyon ve hızla gelişen paralizi, maskeyle pozitif basınçlı ventilasyondan kaçınma ve mümkün olan en erken entübasyonu içerir. [[K7 s. 1461–1462]] Entübasyon için öksürüğü engelleyecek gevşemeye ulaşılmalıdır. [[K7 s. 1463]]</li>
<li><b>Mideyi boşaltma.</b> Uyanık veya sedasyon altındaki hastada nazogastrik sonda öksürme ve öğürmeyle göz içi basıncını belirgin artırabilir. [[K7 s. 1462]] Delici göz yaralanmasında bu yolla ameliyat öncesi mide boşaltılması önerilmez. [[K7 s. 1461–1462]]</li></ul>
<h3>Mide hacmi ve asitliği: kitapta verilen seçenekler</h3>
${kl15bSekil('mide','Hangi mide özelliğini değiştirmek istiyorsunuz?','İlaçların mevcut mide sıvısı, yeni asit salgısı ve mide hacmi üzerindeki etkileri farklıdır. [[K7 s. 1462]]')}
<div class="kl15b-kartlar"><article class="card"><h4>Metoklopramid</h4><p>Alt özofagus sfinkter tonusunu artırır, mide boşalmasını hızlandırır, mide sıvısı hacmini azaltır ve antiemetik etki gösterir. [[K7 s. 1462]] Kitap 10 mg İV dozun mümkün olduğunca erken verilmesini ve cerrahiye kadar 2–4 saatte bir yinelenmesini tarif eder. [[K7 s. 1462]]</p></article>
<article class="card"><h4>H₂ reseptör antagonistleri</h4><p>Kitaptaki İV seçenekler ranitidin 50 mg, simetidin 300 mg ve famotidin 20 mg’dır. [[K7 s. 1462]] Yeni asit salgısını baskılarlar, ancak midede zaten bulunan sıvının pH değerini değiştirmedikleri için acil cerrahide yararları sınırlıdır. [[K7 s. 1462]]</p></article>
<article class="card"><h4>Partikülsüz antasit</h4><p>Sodyum sitrat, potasyum sitrat ve sitrik asit preparatları hemen etki eder, ancak mide içi hacmi artırır. [[K7 s. 1462]] Etkinlik 30–60 dakika içinde azaldığından kitap ağızdan 15–30 mL’nin indüksiyondan hemen önce verilmesini tarif eder. [[K7 s. 1462]]</p></article></div></section>

<section class="wrap blk ders-sec" id="kl15b-induksiyon"><h2>İndüksiyondan uyanmaya hangi risk öncelikli?</h2>
<p class="intro">Dolu midede hızlı etki başlangıcı regürjitasyon riskini sınırlamak için önemlidir, açık gözde ise laringoskopi ve tüpe öksürmenin basınç etkisi de hesaba katılır. [[K7 s. 1461–1463]]</p>
${kl15bSekil('hava','Damar yolundan ekstübasyona iki tehdit','Aspirasyon riski indüksiyonla sona ermez, uyanma sırasında da sürer. [[K7 s. 1464]]')}
<h3>Hipnotik ve laringoskopiye yanıt</h3>
<ul><li><b>Propofol ve etomidat.</b> İkisi de benzer hızda etki gösterir ve göz içi basıncını düşürür. [[K7 s. 1463]] Kalp hastalığı olan bazı hastalarda etomidat yararlı olabilir, ancak miyoklonus sıklığı %10–60’tır. [[K7 s. 1463]] Kardiyovasküler rezervi sınırlı, açık göz yaralanması olan bir hastada şiddetli miyoklonusun tam retina dekolmanı ve vitreus prolapsusuna katkıda bulunmuş olabileceği bildirilmiştir. [[K7 s. 1463]]</li>
<li><b>Ketamin.</b> Göz içi basıncına etkisiyle ilgili araştırmalar çelişkilidir. [[K7 s. 1463]] Blefarospazm ve nistagmus riskindeki artış nedeniyle delici yaralanmada önerilmez. [[K7 s. 1463]]</li>
<li><b>Laringoskopi.</b> Propofol, laringoskopi ve entübasyona hipertansif yanıtı ya da eşlik eden göz içi basıncı artışını tümüyle engellemez. [[K7 s. 1463]]</li></ul>
<div class="card"><h4>Yanıtı azaltmak için önceden verilen ilaçlar</h4><p>Kitapta aşağıdaki seçeneklerin yanıtı değişen ölçülerde azalttığı belirtilir. [[K7 s. 1463]]</p>
<ul><li>Fentanil 1–3 µg/kg. [[K7 s. 1463]]</li><li>Remifentanil 0,5–1 µg/kg. [[K7 s. 1463]]</li><li>Alfentanil 20 µg/kg. [[K7 s. 1463]]</li><li>Esmolol 0,5–1,5 mg/kg. [[K7 s. 1463]]</li><li>Lidokain 1,5 mg/kg. [[K7 s. 1463]]</li></ul></div>
<h3>Kas gevşetici seçimi</h3>
<p>Süksinilkolin göz içi basıncını orta derecede artırır, ancak kısa sürede derin gevşeme sağlayarak aspirasyon ve entübasyonda Valsalva yanıtı riskini azaltır. [[K7 s. 1463]] Kullanımını savunanlar, açık göz yaralanmasında ek göz hasarını belgeleyen kanıt bulunmadığını belirtir. [[K7 s. 1463]] Nondepolarizanlar göz içi basıncını artırmaz, ancak derin gevşeme süksinilkoline göre daha geç gelişir. [[K7 s. 1463]]</p>
<h3>Damar yolu olmayan ajite çocuk</h3>
<p>Ağlama ve çığlık atma göz içi basıncını belirgin artırabilir. [[K7 s. 1464]] Rektal supozituvar veya kas içi enjeksiyonla sedasyon girişimi ajitasyonu artırıp göz hasarını ağırlaştırabilir. [[K7 s. 1464]] Sedasyon koruyucu hava yolu reflekslerini baskılayarak aspirasyon riskini artırabilir, ancak hızlı seri indüksiyon için damar yolu açmayı çoğu kez mümkün kılar. [[K7 s. 1464]]</p>
<p>İdeal hedef ağrısız biçimde, damar yolu açılmasına yetecek kadar sedasyon verirken hava yolu reflekslerini koruyacak bilinç düzeyini sürdürmektir. [[K7 s. 1464]] Kusursuz çözüm yoktur: kitap, ek göz hasarı olasılığı pahasına bile aspirasyonu önlemek için makul tüm önlemlere öncelik verir. [[K7 s. 1464]]</p>
<h3>Ekstübasyon</h3>
<p>Hasta uyanana, spontan yutkunma ve tüpe öksürme gibi hava yolu refleksleri geri dönene kadar ekstübasyonu erteleyin. [[K7 s. 1464]] Derin ekstübasyon kusma ve aspirasyon riskini artırır. [[K7 s. 1464]] Ameliyat sırasında antiemetik verilmesi ve nazogastrik ya da orogastrik sondayla aspirasyon uyanmada kusmayı azaltabilir, ancak midenin boş olduğunu garanti etmez. [[K7 s. 1464]]</p></section>
<section class="wrap blk ders-sec" id="kl15b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl15b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl15b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl15b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl15b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>On iki yaşındaki çocuk, saçma yaralanması sonrası göz içeriğinin yaradan sızması nedeniyle acil onarıma alınıyor. [[K7 s. 1460]] Son öğünü nasıl sorgular, blok kararını nasıl verir ve ekstübasyonu nasıl planlarsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Öykü ve muayenede öğün ile travma arasındaki süreyi belirlerim: son öğünden sonraki 8 saat içinde yaralanma dolu mide kabulünü gerektirir. [[K7 s. 1460]]</li>
<li>Gözü Fox kalkanıyla korur, maskeyle basıdan ve küre arkasına enjeksiyondan kaçınır, genel anestezi planlarım. [[K7 s. 1461]]</li>
<li>Mide hacmi ve asitliğine yönelik seçenekleri değerlendirir, uyanık hastada öğürtebilecek sondadan kaçınırım. [[K7 s. 1462]]</li>
<li>Hızlı seri indüksiyonda laringoskopi yanıtını sınırlar, tüpe öksürmeyi önleyecek gevşemeyi doğrularım. [[K7 s. 1462–1463]]</li>
<li>Uyanık ekstübasyon için spontan yutkunma ve tüpe öksürme gibi koruyucu reflekslerin dönüşünü beklerim. [[K7 s. 1464]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Açık göz ve dolu mideyi iki sütuna yazın. Küre arkasına enjeksiyon, uyanık hastada mide sondası ve derin ekstübasyonun hangi hedefle çatıştığını oklarla gösterin. [[K7 s. 1461–1464]]</div>
<div class="note plain"><b>Ek sorular</b><ul><li>Etomidatın hangi etkisi göz açısından kaygı yaratır? [[K7 s. 1463]]</li><li>Süksinilkolinin basınç etkisini hangi avantajıyla birlikte değerlendirirsiniz? [[K7 s. 1463]]</li><li>Damar yolu olmayan ve ağlayan çocukta sedasyonun sınırını ne belirler? [[K7 s. 1464]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl15b-ozet"><h2>Özet</h2><ul class="ozet"><li>Retrobulber hedef kas konisinin içinde, peribulber hedef dışında, sub-Tenon hedef ise fasyanın altındadır. [[K7 s. 1454–1458]]</li>
<li>Retrobulber bloktan sonra ventilasyonu sürekli izleyin: apne 20 dakika içinde gelişebilir. [[K7 s. 1457]]</li>
<li>Topikal yöntem akinezi gerektirmeyen ön kamara cerrahisine uygundur, cerrahi sırasında sedasyon hafif tutulur. [[K7 s. 1459–1460]]</li>
<li>Kapakların sıkılmasını fasiyal blok önler, Nadbath yaklaşımı komşu sinirlerle ilişkili komplikasyonları nedeniyle önerilmez. [[K7 s. 1459]]</li>
<li>Açık göz ve dolu mide birlikteliğinde küreye basıdan kaçının, hava yolunu hızlı ve yeterli gevşemeyle güvenceye alın, uyanık ekstübe edin. [[K7 s. 1461–1464]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="15b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/15a">← Göz içi basıncı, okülokardiyak refleks, göz içi gazlar ve genel anestezi</a><a href="#/dersler/klinik/16a">Sonraki: Hava yolu endoskopisi, lazer güvenliği ve burun–sinüs cerrahisi →</a></nav></section>`
};
