VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const kaynak = s => '[[L05 s. ' + s + ']]';
  const madde = (duzey, metin, s) => '<li><b class="lt07-duzey">' + duzey + '</b> ' + metin + ' ' + kaynak(s) + '</li>';
  const oner = (n, ad, s, satirlar) => '<article class="lt07-oneri" id="lt07-r' + n + '"><h3>R' + n + ' · ' + ad + '</h3><ul>' +
    satirlar.map(([d, m, sayfa]) => madde(d, m, sayfa || s)).join('') + '</ul></article>';
  const gebelik = (n, ilac, r, s, istisna, aralik = '') => {
    const satirlar = [
      ['1C', ilac + ' alan gebede ameliyat, vajinal doğum veya sezaryen için nöroaksiyel blok gerekiyorsa gebe olmayanlar için verilen R' + r + ' önerilerini uygulayın' + aralik + '.']
    ];
    if (istisna) satirlar.push(['C', 'Tromboz riski yüksek seçilmiş gebede, anne veya fetüs için plansız ya da acil girişim gerekiyorsa genel anestezinin riski nöroaksiyel anestezinin riskini aşabilir. ' + kaynak(s) + ' Bu durumda kılavuzdan ayrılma kararı, disiplinler arası görüşme ve hastaya özgü yarar–risk değerlendirmesi sonrasında düşünülebilir.']);
    return oner(n, ilac + ' ve doğum', s, satirlar);
  };
  const perifer = (n, ilac, r, s, vka = false) => oner(n, ilac + ' ve periferik sinir girişimi', s, [
    ['2C', vka ? 'Hastanın tedavideki hedef INR değeri ne olursa olsun VKA kullanırken yüzeyel sinir girişimi yapılabilir.' : ilac + ' düşük dozda da yüksek dozda da kullanılıyor olsa yüzeyel sinir girişimi yapılabilir.'],
    ['2C', 'Yüzeyel girişimden sonra ilacın bir sonraki dozu olağan reçete saatinde verilebilir.'],
    ['1C', 'Derin sinir girişiminde ' + ilac + ' için R' + r + ' kapsamındaki nöroaksiyel işlem koşullarını ' + (vka ? '' : 'dozdan bağımsız olarak ') + 'uygulayın.'],
    ['2C', (vka ? 'INR önerilen sınırın altına inmemişse' : 'Önerilen en kısa ilaçsız süre henüz dolmamışsa') + ' yaklaşımı belirlerken ponksiyon yerine bası yapılabilmesini, büyük damarların ve nöroaksiyel yapıların yakınlığını değerlendirin.']
  ]);
  const viz = (id, ad) => '<div class="viz"><div class="viz-head">' + ad + '</div><div data-viz="lt07_' + id + '"></div><p class="viz-cap"></p></div>';
  const nav = [
    ['giris','Kapsam'], ['oral','Oral ilaçlar'], ['parenteral','Heparinler ve fondaparinuks'], ['trombosit','Antitrombositler'],
    ['olcum','Laboratuvar'], ['acil','Acil antagonizma'], ['izlem','Teknik ve izlem'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
  ];
  const sor = (no, kok, s, satirlar) => ({
    no, kok, kagit:'Paper B · Klinik anestezi', kaynak:kaynak(s),
    onermeler:satirlar.map(([t,d,n,p]) => ({t,d,n:n + ' ' + kaynak(p)}))
  });
  VERI.sorular['lt07-1'] = sor(1,'Nöroaksiyel girişimden önce son antikoagülan dozunu değerlendiriyorsunuz.',7,[
    ['Düşük doz apiksaban için en kısa ara 24 saattir.',false,'Apiksabanda düşük doz için alt sınır 36 saattir.',7],
    ['Düşük doz rivaroksabanda CrCl 25 mL/dk ise en az 30 saat beklenir.',true,'CrCl 30 mL/dk altında olduğunda rivaroksaban ve edoksaban için süre 30 saate çıkar.',7],
    ['Her VKA kullanıcısında INR 1,4 olması nöroaksiyel işlem için yeterlidir.',false,'Normal INR hedeflenir, 1,5 altı yalnız bireysel yarar–risk değerlendirmesiyle seçilmiş hastada kabul edilebilir.',7],
    ['Nöroaksiyel kateter yerindeyken bir sonraki DOAK dozu verilebilir.',false,'DOAK için önce kateter çıkarılır.',7],
    ['Yüksek doz DOAK için standart asgari ara 72 saattir.',true,'Yüksek doz grubunda asgari süre 72 saattir, böbrek yetersizliği ilaç ölçümü gerektirebilir.',7]
  ]);
  VERI.sorular['lt07-2'] = sor(2,'Antitrombosit tedavisi alan hastada girişim ve sonraki doz',9,[
    ['Günde 200 mg aspirin R16 kapsamında yüksek dozdur.',true,'Yüksek doz sınırı 200 mg ve üzeridir.',8],
    ['Tikagrelor için nöroaksiyel işlem öncesi asgari ara 3 gündür.',false,'Tikagrelor için en az 5 gün gerekir.',8],
    ['Kateter çıkarıldıktan sonra 75 mg klopidogrel gecikmeden verilebilir.',true,'İdame dozunda ek bekleme gerekmez.',9],
    ['300 mg klopidogrel için nöroaksiyel girişimden sonra en az 2 gün beklenir.',true,'Yükleme dozu için öngörülen ara 2 gündür ve kateter çıkarılmış olmalıdır.',9],
    ['Birlikte kullanılan ilaçların bekleme süreleri toplanır.',false,'Birlikte kullanımda en uzun arayı gerektiren ilaç belirleyicidir.',9]
  ]);
  VERI.sorular['lt07-3'] = sor(3,'Kanamayı önleme ve nörolojik izlem',10,[
    ['Ultrason eşliğinde derin blok yapılması ilaçsız süreyi kısaltır.',false,'Ultrason damar ponksiyonunu azaltır, zaman aralıkları korunur.',10],
    ['Kateter çıkarılması için yerleştirmedekine benzer ilaç aralıkları gözetilir.',true,'Çıkarma da kanamaya yol açabilecek bir girişimdir.',10],
    ['Kanlı ponksiyon sonraki dozun geciktirilmesine yol açabilir.',true,'Karar tromboz, koagülopati, hemostaz ve ilacın özellikleri birlikte değerlendirilerek verilir.',10],
    ['Spinal hematom düşündüren yeni defisitte tercih edilen acil görüntüleme MRG’dir.',true,'Kılavuz tanı için manyetik rezonans görüntülemeyi altın standart kabul eder.',10],
    ['Yüksek riskli hastada düzenli değerlendirme 24 saatten uzun sürmelidir.',true,'Eğitimli personelin izlemi en az 24 saattir ve yüksek riskte uzatılır.',10]
  ]);
  SAYFALAR['dersler/literatur/07'] = {
    grup:'dersler', eyebrow:'Güncel literatür · ESAIC–ESRA · 2022',
    baslik:'ESAIC/ESRA 2022: antitrombotik ilaç kullananda rejyonal anestezi',
    lede:'Son doz ile blok arasındaki süreyi hangi ilaç, hangi doz ve hangi girişim için hesaplıyorsunuz? Kateterin çıkarılması ve sonraki doz da aynı planın parçalarıdır. [[L05 s. 10]]',
    html:`
<nav class="wrap ders-nav">${nav.map(([id,ad]) => '<button data-scroll="lt07-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="lt07-giris"><h2>Kılavuz hangi kararı ele alıyor?</h2>
<div class="card"><h3>Kılavuz künyesi</h3><p>Kietaibl, Ferrandis, Godier ve arkadaşlarının ESAIC ile ESRA adına hazırladığı ortak kılavuz 2022’de <i>European Journal of Anaesthesiology</i> dergisinde yayımlandı (39, 100–132). [[L05 s. 1]]</p>
<p>Kapsamı, antikoagülan veya antitrombosit tedavi altında nöroaksiyel ya da periferik blok uygulanacak erişkinlerde girişime bağlı hematomun önlenmesi ve tanınmasıdır. [[L05 s. 1]] Önceki rehberlerin verdiği zaman aralıklarını temel alan panel, bu aralıkların farklı klinik koşullarda ne zaman değişeceğini ayrıca sorguladı. [[L05 s. 2]]</p>
<p>Sistematik taramanın ardından GRADE ve Delphi kullanıldı; 1 güçlü öneriyi, 2 zayıf öneriyi gösterir; kanıt kesinliği tüm maddelerde GRADE C olarak değerlendirildi. [[L05 s. 5]] Yalnız C yazılan ifadelerde öneri gücü için rakam verilmemiştir. [[L05 s. 7]]</p></div>
<ul><li>Derin gruba lomber pleksus, proksimal siyatik ve infraklaviküler blok örnek verilebilir. [[L05 s. 4]]</li><li>Yüzeyel grupta femoral, popliteal siyatik ve aksiller blok yer alır. [[L05 s. 4]]</li></ul>
${viz('yer','Kanama riskine göre blok seçimi')}
<p>Kanama olursa bası ile kontrol edilebilir mi, hematom büyürse hangi yapı zarar görür? Derin bir alanda kanamayı durdurmak için cerrahi gerekebilir, yüzeyel ve basıya elverişli bir yerde girişim gereksinimi daha düşüktür. [[L05 s. 4]] Sinir ile cilt arasındaki mesafe tek başına sınıflama ölçütü değildir; anatomi, vücut yapısı, uygulanan yaklaşım ve uygulayıcının deneyimi değerlendirmeyi etkiler. [[L05 s. 4]]</p>
<p>Örneğin kılavuz lomber pleksus ve proksimal siyatik yaklaşımları derin grupta, femoral ve popliteal siyatik blokları yüzeyel grupta sayar. [[L05 s. 4]] Antitrombotik tedaviye yalnızca blok yapmak için ara verilecekse, yüksek tromboemboli veya iskemi riski olan hastada tedaviyi sürdürmeye olanak veren bir anestezi seçeneği de düşünülmelidir. [[L05 s. 4]]</p>
<p>Panel, yedi ilaç karşılaştırması ve on klinik soru üzerinden periferik veya nöroaksiyel hematom sonucunu inceledi. [[L05 s. 1]] Olay seyrek olduğu için randomize karşılaştırmaların yanında geriye dönük çalışmalar, olgu serileri ve olgu bildirimleri de değerlendirildi. [[L05 s. 5]] Önerilerin %57,5’inde güçlü uzlaşı, %42,5’inde uzlaşı sağlandı. [[L05 s. 1]] Bu oranlar paneldeki oy birliğinin derecesini gösterir; klinik çalışmaların kanıt kesinliği tüm önerilerde C olarak kaldı. [[L05 s. 5]]</p></section>
<section class="wrap blk ders-sec" id="lt07-oral"><h2>Oral antikoagülanlar · R1–R6</h2>
<p>VKA için hastanın INR’si, doğrudan oral antikoagülan (DOAK) içinse ilacın adı, doz kategorisi ve kreatinin klirensi (CrCl) girişim zamanını belirler. [[L05 s. 7]]</p>
<ul><li>VKA kesildikten sonra hedef yerel normal INR’dir. Önerilen ara asenokumarolde 3, varfarin ve fluindionda 5, fenprokumonda 7 gündür. [[L05 s. 7]]</li><li>Yüksek doz DOAK için asgari ara 72 saattir. Böbrek işlevi azalmışsa ilaca özgü test sonucu da değerlendirilir. [[L05 s. 7]]</li></ul>
${viz('oral','Düşük doz DOAK · son dozdan girişime')}
<p>Doz kategorisini belirlemek için hangi hastalığın tedavi edildiğini sorun. [[L05 s. 3]] Kalça veya diz protezi sonrası venöz tromboemboli (VTE) profilaksisi için günde iki kez 2,5 mg apiksaban düşük doz kategorisindedir. [[L05 s. 3]] Buna karşılık nonvalvüler atriyal fibrilasyonda inmeden korunma yüksek doz kategorisindedir; aynı hastada yaş, ağırlık veya böbrek işlevi nedeniyle tablet dozu azaltılmış olabilir. [[L05 s. 3]]</p>
${oner(1,'K vitamini antagonisti (VKA)',7,[
 ['1C','Tedavi sırasındaki hedef INR ne olursa olsun VKA kesilmeli, nöroaksiyel girişim için INR yerel laboratuvarın normal aralığına dönmelidir (örneğin 1,1).'],
 ['2C','Genel anesteziden kaçınmanın ve nöroaksiyel tekniği kullanmanın yararı dikkatle tartıldığında, seçilmiş bir hastada INR &lt;1,5 kabul edilebilir.'],
 ['2C','Son dozun girişimden önce asenokumarolde 3 gün, varfarin veya fluindionda 5 gün, fenprokumonda 7 gün önce alınması önerilir.'],
 ['1C','Nöroaksiyel işlem sonrası VKA dozunu ameliyat sonrası VTE profilaksisi veya terapötik antikoagülasyon kılavuzlarına göre zamanlayın.'],
 ['1C','Nöroaksiyel kateter hâlâ yerindeyse bir sonraki VKA dozunu ancak kateter çıkarıldıktan sonra verin.'],
 ['2C','Kateterin çıkarılmasını beklerken düşük doz düşük molekül ağırlıklı heparin (DMAH) kullanılabilir.']
])}
${gebelik(2,'VKA',1,7,true)}
${perifer(3,'VKA',1,7,true)}
${oner(4,'Doğrudan oral antikoagülan',7,[
 ['1C','Düşük dozda son alımdan nöroaksiyel işleme kadar rivaroksaban ve edoksaban için en az 24 saat, apiksaban için 36 saat, dabigatran için 48 saat bekleyin.'],
 ['1C','CrCl &lt;30 mL/dk ise düşük doz rivaroksaban veya edoksabanın son dozu ile nöroaksiyel girişim arasında en az 30 saat bulunmalıdır.'],
 ['1C','Yüksek doz DOAK kullanan hastada nöroaksiyel girişimden önce son dozdan itibaren en az 72 saat geçmelidir.'],
 ['2C','Yüksek doz dabigatranda CrCl &lt;50 mL/dk veya yüksek doz doğrudan Xa inhibitöründe CrCl &lt;30 mL/dk ise ilaca uygun test yerel laboratuvarın normal aralığındayken nöroaksiyel girişim yapılabilir.'],
 ['1C','Nöroaksiyel girişimden sonraki düşük DOAK dozunu ameliyat sonrası VTE profilaksisi veya terapötik antikoagülasyon kılavuzlarına göre verin.'],
 ['1C','Bir sonraki DOAK dozundan önce yerinde duran nöroaksiyel kateter çıkarılmış olmalıdır.'],
 ['2C','Kateter yerindeyken bu aralıkta düşük doz DMAH veya düşük doz fraksiyone olmayan heparin (UFH) kullanılabilir.']
])}
${gebelik(5,'DOAK',4,7,false)}
${perifer(6,'DOAK',4,7)}
<p>İlaçsız aralıklar belirlenirken düşük dozda yaklaşık iki, yüksek dozda dört ila beş eliminasyon yarı ömrü esas alındı. [[L05 s. 13]] Bu sürelerin sonunda kalan ilaç miktarı kişiden kişiye değişebilir; yüksek doz DOAK kesildikten sonra yapılan ölçümlerde ileri yaş, düşük ağırlık ve azalmış klirens kalıntı düzeyiyle ilişkiliydi. [[L05 s. 13]] Önerilerdeki 30 ng/mL eşiğinin kanamayı önlediği klinik çalışmalarla doğrulanmamıştır. [[L05 s. 13]]</p></section>
<section class="wrap blk ders-sec" id="lt07-parenteral"><h2>Heparinler ve fondaparinuks · R7–R15</h2>
<p>Subkutan uygulanan ilaçlarda günlük dozun yanında böbrek işlevi, UFH’de ayrıca son dozun intravenöz mü subkutan mı verildiği sorulmalıdır. [[L05 s. 8]]</p>
<ul><li>Düşük doz subkütan UFH için en az 4 saat gerekir. Yüksek dozda laboratuvar hedefi de aranır ve önerilen en kısa ara intravenöz uygulamada 6, subkütan uygulamada 12 saattir. [[L05 s. 8]]</li><li>Düşük doz fondaparinuksta en kısa ara 36 saattir. CrCl 50 mL/dk altında ise ara 72 saate çıkarılır veya günlük doz 1,5 mg’a indirilir. [[L05 s. 8]]</li></ul>
${viz('heparin','DMAH · doz ve böbrek işlevine göre bekleme süresi')}
${oner(7,'DMAH ile nöroaksiyel girişim',8,[
 ['1C','Düşük doz DMAH uygulamasından nöroaksiyel girişime kadar en az 12 saat geçmelidir.'],
 ['1C','CrCl &lt;30 mL/dk ise düşük doz yarıya indirilmeli veya ilaçsız aralık iki katına, yani 24 saate çıkarılmalıdır.'],
 ['1C','Günlük doz 50 IU anti-Xa/kg üzerinde ise yüksek doz kabul edilir ve son uygulama nöroaksiyel girişimden en az 24 saat önce yapılmış olmalıdır.'],
 ['1C','CrCl &lt;30 mL/dk ise yüksek doz yarıya indirilmeli veya ilaçsız aralık iki katına, yani 48 saate çıkarılmalıdır.'],
 ['1C','Girişimden sonraki düşük doz DMAH zamanlamasında ameliyat sonrası VTE profilaksisi veya terapötik antikoagülasyon kılavuzlarını izleyin.'],
 ['2C','Nöroaksiyel kateter varken sonraki yüksek dozu kateter çıkarılıncaya kadar erteleyin; arada kateter yerindeyken düşük doz DMAH kullanılabilir.']
])}
${gebelik(8,'Subkutan DMAH',7,8,true,' (R8 doğum için karşılaştırılabilir aralığı 10–12 saat olarak belirtir)')}
${perifer(9,'DMAH',7,8)}
${oner(10,'Fraksiyone olmayan heparin',8,[
 ['1C','Düşük doz subkutan UFH (≤200 IU/kg/gün) alan hastada son uygulama ile nöroaksiyel girişim arasında en az 4 saat bırakın.'],
 ['2C','Yüksek doz UFH (>200 IU/kg/gün) alan hastada anti-Xa aktivitesi, aktive parsiyel tromboplastin zamanı (aPTT) veya aktive pıhtılaşma zamanı (ACT) yerel normal aralığa dönmüşse nöroaksiyel girişim yapılabilir.'],
 ['2C','Yüksek doz UFH’nin son intravenöz uygulaması ile girişim arasında en az 6 saat, son subkutan uygulaması ile girişim arasında en az 12 saat bulunması önerilir.'],
 ['1C','Nöroaksiyel işlem sonrası düşük doz subkutan UFH’yi ameliyat sonrası VTE profilaksisi veya terapötik antikoagülasyon kılavuzuna göre zamanlayın.'],
 ['2C','Damar cerrahisi geçiren seçilmiş hastalarda yarar ve risk dikkatle değerlendirildikten sonra işlem ile sonraki heparin dozu arasında 1 saatlik kısa aralık kabul edilebilir.'],
 ['2C','Kateter yerindeyken yüksek doz UFH kateterin çıkarılmasına kadar ertelenir; bu sırada düşük doz UFH veya DMAH kullanılabilir.']
])}
${gebelik(11,'UFH',10,8,true)}
${perifer(12,'UFH',10,8)}
${oner(13,'Fondaparinuks',8,[
 ['1C','Düşük doz subkutan fondaparinuksta (≤2,5 mg/gün) son uygulama ile nöroaksiyel girişim arasında en az 36 saat bırakın.'],
 ['1C','CrCl &lt;50 mL/dk ise son düşük doz ile girişim arasında en az 72 saat olmalı veya günlük doz 1,5 mg’a düşürülmelidir.'],
 ['1C','Yüksek doz subkutan fondaparinuks (>2,5 mg/gün) alan hastada nöroaksiyel girişim önerilmez.'],
 ['2C','Kateter çıkarılması gibi kaçınılmaz bir girişim, fondaparinuksa göre kalibre edilmiş anti-Xa aktivitesi yerel laboratuvarın normal aralığına döndüğünde yapılabilir.'],
 ['2C','Bu durumda son yüksek subkutan dozun girişimden yaklaşık 4 gün önce uygulanmış olması önerilir.'],
 ['1C','Nöroaksiyel girişimden sonraki düşük subkutan dozu ameliyat sonrası VTE profilaksisi veya terapötik antikoagülasyon kılavuzlarına göre zamanlayın.']
])}
${gebelik(14,'Fondaparinuks',13,8,false)}
${perifer(15,'Fondaparinuks',13,8)}
</section>
<section class="wrap blk ders-sec" id="lt07-trombosit"><h2>Antitrombositler ve acil kombinasyonlar · R16–R21</h2>
<p>Bir P2Y12 inhibitörünü keserken ilacın adını, yeniden başlarken ise kateterin çıkarılıp çıkarılmadığını ve verilecek dozun idame mi yükleme mi olduğunu belirleyin. [[L05 s. 9]]</p>
<ul><li>Girişim öncesinde tikagrelor en az 5 gün, klopidogrel 5–7 gün, prasugrel 7 gün kesilir. [[L05 s. 8]]</li><li>Kombinasyonlarda en uzun ilaçsız aralık esas alınır. Kateter yerindeyken acil antitrombotik tedavi gerekirse çıkarma zamanı ekipçe değerlendirilir. [[L05 s. 9]]</li></ul>
${viz('trombosit','P2Y12 inhibitörleri · kateter çıkarıldıktan sonra ilk doz')}
${oner(16,'Aspirin',8,[
 ['1C','Düşük doz aspirin (&lt;200 mg) kullanan hastada dikkatli yarar–risk değerlendirmesi olumluysa aspirin nöroaksiyel işlem için kontrendikasyon oluşturmaz.'],
 ['1C','Bu hastada tek ponksiyonla spinal anestezi epidural anesteziye tercih edilir.'],
 ['1C','Yüksek doz aspirin (≥200 mg) kullanılıyorsa son dozdan nöroaksiyel girişime kadar, trombosit sayısı normalken en az 3 gün olmak üzere, 7 güne kadar ara verilir.'],
 ['2C','Nöroaksiyel girişimden sonra yüksek doz aspirini yeniden vermek için en az 6 saat beklenebilir.']
])}
${oner(17,'P2Y12 inhibitörleri',9,[
 ['1C','Doz ne olursa olsun nöroaksiyel girişim öncesi son alımdan sonra tikagrelor için en az 5 gün, klopidogrel için 5–7 gün, prasugrel için 7 gün bekleyin.',8],
 ['2C','Nöroaksiyel girişim sonrasında 75 mg klopidogrel gecikmeden, prasugrel veya tikagrelor en az 24 saat sonra, 300 mg klopidogrel en az 2 gün sonra verilebilir.'],
 ['2C','Nöroaksiyel kateter yerindeyse bir sonraki P2Y12 inhibitörü dozu ancak kateter çıkarıldıktan sonra verilmelidir.']
])}
${oner(18,'Antitrombosit tedavisi ve periferik blok',9,[
 ['2C','İlacın dozundan bağımsız olarak dikkatli bireysel yarar–risk değerlendirmesi sonrasında yüzeyel sinir bloğu yapılabilir.'],
 ['2C','Derin sinir bloklarında kullanılan antitrombositin dozu ne olursa olsun nöroaksiyel girişime ilişkin öneriler izlenmelidir (R17).']
])}
${oner(19,'Birden çok antitrombotik',9,[
 ['1C','Birlikte kullanılan antitrombotikler arasında ilaçsız aralığı en uzun olanı bulun; girişim öncesi beklemeyi o ilacın gerektirdiği süreye göre planlayın.']
])}
${oner(20,'Kateter yerindeyken acil kombine tedavi',9,[
 ['2C','Nöroaksiyel kateter yerindeyken antitrombotik kombinasyonunun acilen verilmesi gerekiyorsa disiplinler arası yönetim, laboratuvarda ilaç ölçümleri ve nöroaksiyel işlem sonrası nörolojik izlem önerilir.'],
 ['2C','Aspirin ve klopidogrel yüklemesi yapıldığında, klopidogrel tam etkisine ulaşmadan nöroaksiyel kateterin hemen çıkarılması düşünülebilir.'],
 ['2C','Kombine antitrombosit ve antikoagülan tedavide antikoagülan dozu azaltıldıktan veya antitrombosit ilaç kısa etkili bir ajanla (tirofiban, eptifibatid, kangrelor) değiştirildikten sonra kateter çıkarılabilir.']
])}
${oner(21,'Kritik hastada parenteral tedavi',9,[
 ['2C','Nöroaksiyel veya derin sinir kateteri yerindeyken parenteral doğrudan trombin inhibitörü (argatroban, bivalirudin, desirudin), prostaglandin (prostasiklin, epoprostenol) ya da glikoprotein IIb/IIIa inhibitörü (absiksimab, eptifibatid, tirofiban) acilen gerekiyorsa disiplinler arası yönetim, ilaç ölçümleri ve nöroaksiyel girişim sonrası nörolojik izlem önerilir.'],
 ['2C','Kısa etkili ilaca dört ila beş yarı ömür boyunca ara verdikten sonra kateter çıkarılabilir; örnek aralık argatroban için 4 saat, prostasiklin için 1 saattir.']
])}
</section>
<section class="wrap blk ders-sec" id="lt07-olcum"><h2>Takvim hangi hastada ölçümle tamamlanır? · R22–R30</h2>
<p>İlaç kesildikten sonra geçen süreyi yorumlarken hangi etkenin ölçüldüğünü, ölçümün birimini ve hastadaki eliminasyonun bozulup bozulmadığını birlikte değerlendirin. [[L05 s. 9]]</p>
<ul><li>VKA için yerel normal INR, yüksek doz UFH için yerel normal aralıkta veya altında aPTT, anti-Xa aktivitesi ya da ACT hedeflenir. [[L05 s. 9]]</li><li>Yüksek doz DMAH veya fondaparinuksta anti-Xa hedefi ≤0,1 IU/mL’dir. Yüksek doz dabigatranda trombin zamanının yerel normal aralıkta veya altında olması ya da ilaç düzeyinin 30 ng/mL altında olması hedeflenir. [[L05 s. 9]]</li></ul>
${viz('olcum','Yüksek doz doğrudan Xa inhibitörü · iki test, iki birim')}
${oner(22,'Kanama risk skoru',9,[
 ['2C','Kanama risk skoru, son ilaç alımından girişime kadar veya girişimden sonraki ilaç dozuna kadar geçmesi gereken süreyi değiştirmez.']
])}
${oner(23,'VKA etkisinin ölçülmesi',9,[
 ['1C','VKA kesildikten sonra ne kadar zaman geçmiş olursa olsun nöroaksiyel veya derin sinir girişimi öncesinde hedef normal INR’dir (R1).']
])}
${oner(24,'Yüksek doz UFH etkisinin ölçülmesi',9,[
 ['1C','Son yüksek doz UFH’den sonra geçen süreden bağımsız olarak nöroaksiyel veya derin sinir girişiminde aPTT, anti-Xa aktivitesi veya ACT için yerel laboratuvarın normal aralığında ya da altında değer hedeflenir (R10).']
])}
${oner(25,'DMAH veya fondaparinuks için anti-Xa',9,[
 ['2C','Yüksek doz DMAH veya fondaparinuks alan hastada nöroaksiyel ya da derin sinir girişimi için anti-Xa aktivitesi ≤0,1 IU/mL hedeflenir; ölçüm son dozdan sonraki aralığı kısaltabilir veya uzatabilir.'],
 ['2C','DMAH düşük veya yüksek dozda verilmiş olsun, CrCl &lt;30 mL/dk, ileri yaş, kırılganlık veya çok düşük vücut ağırlığında kalıntı anti-Xa aktivitesi girişimin zamanlanmasına yardımcı olabilir.']
])}
${oner(26,'Doğrudan Xa inhibitörü için kalibrasyon',9,[
 ['2C','Yüksek doz doğrudan Xa inhibitöründe nöroaksiyel veya derin girişim hedefi ilaca göre kalibre edilmiş konsantrasyon &lt;30 ng/mL ya da anti-Xa aktivitesi ≤0,1 IU/mL’dir; sonuç ilaçsız aralığı kısaltabilir veya uzatabilir.'],
 ['2C','CrCl &lt;30 mL/dk olan hastada kalıntı doğrudan Xa inhibitörü etkisini ölçmek nöroaksiyel veya derin sinir girişimi zamanını belirlemek için düşünülebilir.']
])}
${oner(27,'Dabigatran ve trombin zamanı',9,[
 ['2C','Yüksek doz dabigatranda nöroaksiyel veya derin girişim için trombin zamanının yerel normal aralıkta ya da altında olması veya dabigatran konsantrasyonunun &lt;30 ng/mL olması hedeflenir; sonuç beklemeyi kısaltabilir.'],
 ['2C','CrCl &lt;50 mL/dk ise nöroaksiyel veya derin sinir girişiminin zamanını belirlemek için kalıntı dabigatran etkisinin ölçülmesi düşünülebilir.']
])}
${oner(28,'Düşük doz antikoagülanda test',9,[
 ['2C','Düşük doz antikoagülan alan hastada nöroaksiyel, derin veya yüzeyel sinir girişimi için rutin laboratuvar testi önerilmez.'],
 ['2C','Böbrek yetersizliği gibi antikoagülan eliminasyonunu bozan bir durum varsa ilaç ölçümü düşünülebilir.']
])}
${oner(29,'Yüzeyel girişim ve yüksek doz',9,[
 ['2C','Yüksek doz antikoagülan alan hastada yüzeyel sinir girişimi için rutin laboratuvar testi önerilmez.'],
 ['2C','VKA, UFH veya DMAH kullanırken yüzeyel blok uygulanacaksa ilaca özgü laboratuvar değeri için hastanın kendi terapötik aralığı veya altı hedeflenir.'],
 ['C','Kılavuz yayımlandığında DOAK için bu anlamda bir terapötik aralık tanımlanmamıştı.']
])}
${oner(30,'Trombosit işlev testleri',9,[
 ['Öneri verilemedi','Aspirin ve P2Y12 inhibitörü etkisinin nöroaksiyel, derin veya yüzeyel sinir girişimi öncesinde izlenmesi konusunda panel genel bir öneri veremedi.'],
 ['2C','Nöroaksiyel veya derin sinir girişimi planlanıyorsa özgül trombosit işlev testlerinin yerel normal aralıkta olması hedef olarak düşünülebilir.']
])}
<p>Trombin zamanı dabigatranın kalıntı etkisine çok duyarlıdır; son dozun zamanı bilinmiyorsa ve ilaca göre kalibre edilmiş test yoksa normal bir sonuç kalan etkiyi dışlamada değerlidir. [[L05 s. 21]] DMAH için ise kanama riskinin hangi anti-Xa değerinden itibaren belirgin arttığı bilinmez; önerilen hedef saptanabilir antikoagülan etkinin kalıp kalmadığını değerlendirmek içindir. [[L05 s. 21]]</p></section>
<section class="wrap blk ders-sec" id="lt07-acil"><h2>Acil durumda antikoagülan etkinin giderilmesi · R31–R34</h2>
<p>Acil girişim kararında verilen antidotun adı kadar, ilgili antitrombotik etkinin bütünüyle geri dönüp dönmediği de önem taşır. [[L05 s. 9]]</p>
<ul><li>VKA için INR’ye göre dozlanan PCC ile 10 mg K vitamini, UFH için doz aşımından kaçınılarak protamin kullanılır. [[L05 s. 9]]</li><li>Doğrudan Xa inhibitörlerinde andeksanet alfa, PCC veya aPCC bekleme süresini değiştirmez. DMAH, fondaparinuks ve P2Y12 inhibitörlerinin acil geri çevrilmesi için öneri verilememiştir. [[L05 s. 9–10]]</li></ul>
${viz('acil','Acil girişim · dabigatranın özgül geri çevrilmesi')}
${oner(31,'VKA etkisinin giderilmesi',9,[
 ['2C','Acil durumda INR’ye göre dozu ayarlanan protrombin kompleks konsantresi (PCC) ile birlikte 10 mg K vitamini verilerek VKA etkisi tamamen giderilmişse, bireysel yarar–risk değerlendirmesi sonrasında nöroaksiyel veya derin girişim farmakolojik açıdan yapılabilir.']
])}
${oner(32,'Dabigatran ve Xa inhibitörlerinin antagonizması',9,[
 ['2C','Acil durumda dabigatranın antikoagülan etkisi özgül antidotu idarusizumab ile tamamen giderildikten sonra nöroaksiyel veya derin sinir girişimi yapılabilir.'],
 ['2C','Özgül olmayan hemostatik ajanların (PCC veya aktive PCC) kullanılması dabigatran için gereken zaman aralıklarını değiştirmez.'],
 ['2C','Andeksanet alfa uygulanması gereken zaman aralıklarını değiştirmez.'],
 ['2C','PCC veya aktive PCC uygulanması da doğrudan Xa inhibitörleri için zaman aralıklarını değiştirmez.']
])}
${oner(33,'Heparinlerin ve fondaparinuksun antagonizması',9,[
 ['2C','Acil durumda UFH etkisi protamin sülfat veya protamin klorür ile tamamen geri çevrilmiş ve aşırı protamin dozundan kaçınılmışsa, farmakolojik açıdan nöroaksiyel veya derin sinir girişimi yapılabilir.'],
 ['Öneri verilemedi','Panel, acil nöroaksiyel veya derin sinir girişimi için DMAH ya da fondaparinuks etkisinin geri çevrilmesine ilişkin öneri veremedi.']
])}
${oner(34,'Antitrombosit etkinin giderilmesi',10,[
 ['1C','Perioperatif dönemde düşük doz aspirin kullanan hastada nöroaksiyel veya derin sinir girişimi kontrendike değildir ve etkinin geri çevrilmesi zaman aralıklarını değiştirmez.'],
 ['1C','Akut koroner sendrom gibi acil durumlar genellikle antitrombosit yükleme dozu gerektirir; bu koşullarda nöroaksiyel veya derin sinir girişimi yapılmamalıdır.'],
 ['Öneri verilemedi','P2Y12 inhibitörlerinin etkisini geri çevirerek girişim yapma konusunda panel öneri veremedi.']
])}
<p>Kılavuz, protaminin kendisinin de antikoagülan özelliği olduğunu hatırlatır. [[L05 s. 23]] DMAH alan hastada protamin ağırlıklı olarak antitrombin (faktör IIa) etkisini nötralize ederken anti-Xa etkisi sürer; UFH için öngörülen tam geri dönüş buraya aktarılamaz. [[L05 s. 23]]</p></section>
<section class="wrap blk ders-sec" id="lt07-izlem"><h2>Blok tekniği, kateter ve nörolojik izlem · R35–R40</h2>
<p>Kateterin çıkarılması da kanama riski taşıyan bir girişimdir; işlemden önce zamanlamayı, işlemden sonra yeni nörolojik bulguları kimin değerlendireceğini belirleyin. [[L05 s. 10]]</p>
<ul><li>İğne yerleştirme ve kateter çekmede benzer ilaçsız aralıklar uygulanır. Kanlı ponksiyonda sonraki dozun geciktirilmesi ekipçe değerlendirilir. [[L05 s. 10]]</li><li>Eğitimli personel girişim sonrası en az 24 saat düzenli değerlendirme yapar. Yüksek riskte izlem daha uzun sürer. [[L05 s. 10]]</li></ul>
${viz('izlem','Epidural hematom · omurilik basısı ve nörolojik izlem')}
${oner(35,'Ultrason kullanımı',10,[
 ['1C','Ultrason damar ponksiyonunu azalttığından antikoagülan veya antitrombosit ilaç kullanan hastada önerilir.'],
 ['1C','VKA, DOAK, DMAH, UFH, fondaparinuks veya P2Y12 inhibitörü alan hastada ultrason eşliği yüzeyel ya da derin periferik blok öncesi son dozdan girişime ve girişimden sonraki doza kadar gereken aralıkları değiştirmez.'],
 ['1C','Perioperatif düşük doz aspirin (&lt;200 mg) yüzeyel veya derin periferik bloğa kontrendikasyon oluşturmaz ve ultrason kullanımı zamanlamayı değiştirmez.']
])}
${oner(36,'İğne, kateter yerleştirme ve çıkarma',10,[
 ['1C','Nöroaksiyel, derin veya yüzeyel blok yerlerinde tek başına iğne girişinde, iğneyle kateter yerleştirilmesinde ve kateter çıkarılırken benzer ilaç aralıkları gözetilmelidir.']
])}
${oner(37,'Periferik bloğun risk sınıfı',10,[
 ['1C','Antikoagülan veya antitrombosit tedavi devam ederken yüzeyel sinir blokları uygulanabilir.'],
 ['1C','Derin sinir bloklarında nöroaksiyel girişimler için verilen ilaca özgü önerileri uygulayın.']
])}
${oner(38,'Teknik seçimi ve deneyim',10,[
 ['1C','Bloğa bağlı lokal kanamanın olası sonuçlarını girişimi planlarken değerlendirin ve işlem sonrasında izleyin.'],
 ['1C','Kanama riski en düşük tekniği seçin; işlemi ultrason eşliğinde blok konusunda deneyimli bir uygulayıcı yapmalıdır.']
])}
${oner(39,'Kanlı ponksiyon',10,[
 ['2C','İğnede veya kateterde damar ponksiyonuna bağlı kan görülmesi sonraki dozun geciktirilmesini gerektirebilir; süreyi ekipçe hastanın tromboz riski, perioperatif koagülopati, ameliyat sonrası hemostazın yeterliliği ve antitrombotiğin farmakolojik özelliklerine göre belirleyin.']
])}
${oner(40,'Spinal veya epidural hematomu tanıma',10,[
 ['1C','Perioperatif antikoagülan veya antitrombosit alan hastada nöroaksiyel ya da derin bloktan sonra ekip yeni veya ilerleyen nörolojik defisiti izlemelidir. ' + kaynak(10) + ' Yeni başlayan ya da artan sırt ağrısı, bacaklarda uyuşma veya güçsüzlük, bağırsak ya da mesane işlev bozukluğu ve lokal anestezikle açıklanamayan motor veya duyusal blok süresi ya da yayılımı uyarıcıdır.'],
 ['2C','Hastaya ameliyattan önce ve sonra bu belirtileri mümkün olan en erken zamanda bildirmesini anlatın; bu bilgilendirme özellikle günübirlik cerrahide önemlidir.'],
 ['2C','Eğitimli personel girişimden sonra en az 24 saat düzenli değerlendirme yapmalı, yüksek riskli hastalarda izlemi daha uzun sürdürmelidir.'],
 ['1C','Spinal veya epidural hematomu düşündüren defisitte, olanak varsa uzman nörolojik muayenesi ve/veya derhal görüntüleme gerekir; tercih edilen altın standart manyetik rezonans görüntülemedir (MRG).'],
 ['2C','Cerrahi dekompresyon endikasyonu varsa nörolojik iyileşme için girişim 6 saat içinde gerçekleştirilmelidir.']
])}
<p>Bulgular ponksiyondan veya kateter çıkarılmasından birkaç saat sonra başlayabileceği gibi günler sonra da görülebilir. [[L05 s. 28]] Tek taraflı ağrı veya tek başına duyusal ya da motor kayıp da bildirilmiştir. [[L05 s. 28]] Sürekli lokal anestezik infüzyonu alan hastada beklenmedik biçimde ilerleyen motor blok hematom kuşkusunu artırmalıdır. [[L05 s. 28]]</p>
<aside class="note"><h3>Kitaptan farkı</h3><ul>
<li><a href="#/dersler/klinik/22b">Klinik 22b’deki rivaroksaban ve apiksaban zamanlaması</a> ile karşılaştırın: kılavuz yüksek dozda 72 saati korur, düşük dozda rivaroksaban için 24 saat (CrCl &lt;30 mL/dk ise 30 saat), apiksaban için 36 saat verir. [[L05 s. 7]]</li>
<li><a href="#/dersler/klinik/22b">Klinik 22b’deki anti-Xa değerlendirmesine</a> sayısal hedef eklenir: yüksek doz doğrudan Xa inhibitöründe kalibre düzey &lt;30 ng/mL veya anti-Xa ≤0,1 IU/mL hedeflenebilir. [[L05 s. 9]]</li>
<li><a href="#/dersler/klinik/22b">Klinik 22b’deki aspirin yaklaşımını</a> günlük dozla eşleştirin: R16’da tam 200 mg yüksek doz grubundadır; son doz girişimden en az 3 (normal trombosit sayısında) ile 7 gün önce alınır, sonraki yüksek doz için en az 6 saat beklenir. [[L05 s. 8]]</li>
<li><a href="#/dersler/klinik/23b">Klinik 23b’deki brakiyal pleksus yaklaşımlarına</a> kanamanın sonucu açısından bakıldığında infraklaviküler blok derin, aksiller blok yüzeyel gruptadır. [[L05 s. 4]] Ultrason kullanımı bu ayrımın gerektirdiği ilaçsız aralıkları değiştirmez. [[L05 s. 10]]</li></ul></aside></section>
<section class="wrap blk ders-sec" id="lt07-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div data-viz="mtf" data-q="lt07-1"></div><div data-viz="mtf" data-q="lt07-2"></div><div data-viz="mtf" data-q="lt07-3"></div></section>
<section class="wrap blk ders-sec" id="lt07-p2"><h2>Part II · SOE 3</h2><div class="card soe-soru"><h3>Kateter hangi saatte çıkarılabilir?</h3><p>Epidural kateteri olan hastanın CrCl değeri 25 mL/dk. Azaltılmamış düşük doz enoksaparin 12 saat önce verilmiş. Kateteri çıkarmanız isteniyor. Kararınızı ve sonrasındaki izlemi anlatın.</p></div>
<ol class="iskelet"><li>Kateterin çıkarılmasını yeni bir nöroaksiyel girişim gibi değerlendirin. [[L05 s. 10]]</li>
<li>DMAH dozunu, son uygulama saatini ve klirensi doğrulayın; CrCl &lt;30 mL/dk ve doz azaltılmamışsa düşük doz için 24 saatlik ilaçsız aralığı esas alın. [[L05 s. 8]]</li>
<li>Bu olguda standart 12 saat dolmuştur, ancak böbrek işlevine göre gereken 24 saat henüz dolmamıştır. [[L05 s. 8]] Kalıntı etkiyi değerlendirmek için anti-Xa ölçümü düşünülebilir. [[L05 s. 9]]</li>
<li>Sonraki düşük dozu ameliyat sonrası profilaksi veya terapötik antikoagülasyon planına göre zamanlayın; kanlı girişimde hemostaz ve tromboz riskini ekiple yeniden değerlendirin. [[L05 s. 8]] [[L05 s. 10]]</li>
<li>Hastaya hangi belirtileri hemen bildireceğini anlatın; eğitimli personelle en az 24 saat, yüksek riskte daha uzun izleyin. [[L05 s. 10]]</li>
<li>Yeni bacak güçsüzlüğü gelişirse hematomu düşünün, acil MRG ve olanak varsa uzman nörolojik değerlendirmesi isteyin; endikasyon varsa 6 saat içinde dekompresyon gerekir. [[L05 s. 10]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Son doz, kateterin çıkarılması ve sonraki doz için üç işaret koyun. Hangi aralık böbrek işlevine, hangisi kanlı ponksiyona bağlı olarak değişebilir? [[L05 s. 8]] [[L05 s. 10]]</div>
<h3>Olası ek sorular</h3><ul><li>Doz yüksek ve azaltılmamış olsaydı ilaçsız süre kaç saat olurdu?</li><li>Yüzeyel bir sinir kateterinde yaklaşım nasıl değişirdi?</li><li>İlerleyen güçsüzlüğü lokal anesteziğe bağlamak hangi tanıyı geciktirebilir?</li></ul></section>
<section class="wrap blk ders-sec" id="lt07-ozet"><h2>Aklında kalacak öneriler</h2><ul class="ozet">
<li>Derin periferik blokta nöroaksiyel zamanlamayı uygula; yüzeyel, basılabilir bir girişimde olağan ilaç programı çoğu kez sürdürülebilir. [[L05 s. 7]]</li>
<li>Düşük doz DOAK için ilacın adını, yüksek dozda 72 saatlik aralığa ek olarak böbrek işlevini kontrol et. [[L05 s. 7]]</li>
<li>DMAH’da CrCl &lt;30 mL/dk ise dozu yarıya indir veya aralığı iki katına çıkar. [[L05 s. 8]]</li>
<li>Kombinasyonda en uzun aralığı esas al; kateter yerindeyken acil tedavi gerekiyorsa ilacın etkisi ve nörolojik izlem için ekipçe plan yap. [[L05 s. 9]]</li>
<li>Ultrason damar ponksiyonunu azaltır; kateteri çıkarırken de yerleştirmede gözetilen ilaç aralıklarını kullan. [[L05 s. 10]]</li>
<li>Yeni veya ilerleyici defisitte hematom için acil görüntüleme iste; endikasyon varsa 6 saat içinde dekompresyonu sağla. [[L05 s. 10]]</li></ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="07"></div><nav class="ders-gec"><a href="#/dersler/literatur/06">← ESAIC 2023: ağır perioperatif kanamanın yönetimi</a><a href="#/dersler/literatur/08">Sonraki: ESAIC 2024: postoperatif deliryum →</a></nav></section>`
  };
})();
