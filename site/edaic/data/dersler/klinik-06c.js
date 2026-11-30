VERI.sorular = VERI.sorular || {};
VERI.sorular['kl06c-1'] = {
  no: 1, kok: 'Akciğer rezeksiyonu öncesinde hava yolunun korunması', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1050–1053]]',
  onermeler: [
    {t:'Masif hemoptizide en sık ölüm nedeni dolaşımdaki kan hacminin azalmasıdır.', d:false, n:'Kan veya pıhtının hava yolunu tıkaması sonucu gelişen asfiksi başlıca ölüm nedenidir. [[K7 s. 1051]]'},
    {t:'Entübe hastada yerleştirilmiş bronşiyal bloker rezeksiyona kadar yerinde tutulur.', d:true, n:'Bloker kanayan tarafı tamponlar ve akciğer rezeke edilene dek yerinde bırakılır. [[K7 s. 1051]]'},
    {t:'Büllü akciğerde azot protoksit kullanımı hava boşluğunun küçülmesine yardım eder.', d:false, n:'Azot protoksit boşluğu genişletip rüptüre yol açabileceği için kontrendikedir. [[K7 s. 1052]]'},
    {t:'Akciğer apsesinde indüksiyon sırasında tutulan akciğerin altta olması tercih edilir.', d:true, n:'Genellikle hasta taraf alttayken hızlı seri indüksiyon ve çift lümenli entübasyon önerilir. [[K7 s. 1052]]'},
    {t:'Bronkoplevral fistüllerin çoğu cerrahi onarım gerektirir.', d:false, n:'Çoğu konservatif tedaviyle iyileşir, drenajın başarısız kaldığı hastalar cerrahiye gelir. [[K7 s. 1052]]'}
  ]
};
VERI.sorular['kl06c-2'] = {
  no: 2, kok:'Trakea rezeksiyonu boyunca ventilasyon', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 1053–1058]]',
  onermeler:[
    {t:'Ağır trakeal darlıkta indüksiyon boyunca spontan ventilasyon sürdürülür.', d:true, n:'Hasta %100 oksijen içinde inhalasyon ajanıyla uyutulurken kendisi solumaya devam eder. [[K7 s. 1055]]'},
    {t:'Ağır darlıkta nöromüsküler blok, tam obstrüksiyon riskini azaltır.', d:false, n:'Bloktan sonra lümen tamamen kapanabileceğinden genellikle kas gevşeticiden kaçınılır. [[K7 s. 1055]]'},
    {t:'Posterior anastomoz tamamlandığında başlangıçtaki endotrakeal tüp dikiş hattının distaline geçirilebilir.', d:true, n:'Rezeksiyondan ve arka duvarın dikilmesinden sonra cerrahi sahadaki spiralli tüp çıkarılır, ilk tüp ileri alınır. [[K7 s. 1055]]'},
    {t:'Jet ventilasyonuna başlarken trakeal tüp kafı şişirilir.', d:false, n:'Kateter darlığı geçer ve jet ventilasyonu başlarken kaf indirilir. [[K7 s. 1057]]'},
    {t:'Ameliyat sonrası boyun fleksiyonu anastomozdaki gerilimi azaltır.', d:true, n:'Dikiş hattını korumak için ameliyat biter bitmez boyuna fleksiyon verilir. [[K7 s. 1055]]'}
  ]
};
VERI.sorular['kl06c-3'] = {
  no:3, kok:'Tanısal girişimler ve tek akciğer lavajı', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 1059–1061]]',
  onermeler:[
    {t:'Rijit bronkoskopun proksimal penceresi açıldığında yan koldan konvansiyonel ventilasyon kesintisiz sürer.', d:false, n:'Aspirasyon veya biyopsi için pencere açıldığında bu yöntemle ventilasyona ara verilir. [[K7 s. 1059]]'},
    {t:'Mediastinoskopide sistemik arter basıncı sol koldan izlenir.', d:true, n:'İnnominat artere bası olabileceği için kan basıncı sol koldan ölçülür. [[K7 s. 1060]]'},
    {t:'Sağ elde puls oksimetresi innominat arter basısının saptanmasına yardım edebilir.', d:true, n:'Sağ radial arter hattı veya sağ eldeki oksimetre, serebral iskemiye yol açabilen basıyı gösterebilir. [[K7 s. 1060]]'},
    {t:'Alveoler proteinoziste önce daha ağır tutulan akciğere lavaj yapılır.', d:true, n:'Daha ağır tutulan akciğer önce yıkanır, iki lavaj arasında hastanın toparlanması için genellikle birkaç gün bırakılır. [[K7 s. 1060]]'},
    {t:'Lavaj sonunda her iki akciğer aspire edilir.', d:true, n:'Her iki taraf iyice aspire edildikten sonra çift lümenli tüp tek lümenli tüple değiştirilir. [[K7 s. 1060–1061]]'}
  ]
};

// Her seçenek, şemada birbirine bağlanan iki kavramı ve kaynaklı klinik gerekçeyi taşır.
const KL06C_SEKIL = {
  kanama: [
    ['Spontan soluyan hasta','Uyanık ve entübe edilmemiş','Sürekli %100 oksijen','Bu hastalar genellikle zaten hipoksiktir. [[K7 s. 1051]] Spontan soluyan, uyanık ve entübe edilmemiş hastaya sedatif verilmez, kesintisiz %100 oksijen sağlanır. [[K7 s. 1051]]'],
    ['Entübasyon gereği','Yutulmuş kan','Hızlı seri indüksiyon','Hasta önemli miktarda kan yutmuş olabilir. [[K7 s. 1051]] Midesi dolu kabul edilir ve henüz entübe edilmemişse hızlı seri indüksiyon uygulanır. [[K7 s. 1051]]'],
    ['Bloker yerinde','Entübe ve blokerli hasta','Öksürüğün önlenmesi','Entübe hastada bronşiyal bloker zaten yerindeyse öksürüğü önlemek için sedasyon yararlıdır. [[K7 s. 1051]] Bloker, kanayan akciğerin rezeksiyonuna kadar yerinde kalır. [[K7 s. 1051]]']
  ],
  bul: [
    ['İndüksiyon','İzolasyon henüz yok','Spontan solunumu koru','Kist veya bül tarafı çift lümenli tüple ayrılıncaya ya da göğüs tüpü yerleştirilinceye kadar spontan ventilasyonun korunması istenir. [[K7 s. 1052]]'],
    ['Gaz değişimi','Ölü boşluk artışı','Ventilasyona yardım et','Çoğu hastada ölü boşluk belirgin arttığı için aşırı hiperkarbiyi önlemek üzere solunuma yardım etmek gerekir. [[K7 s. 1052]]'],
    ['Ani kötüleşme','Rüptür ve tansiyon pnömotoraks','Hemen göğüs tüpü','Ani hipotansiyon, bronkospazm veya tepe inspirasyon basıncında beklenmedik yükselme rüptürün habercisi olabilir. [[K7 s. 1052]] Bu durumda hemen göğüs tüpü yerleştirilmesi gerekir. [[K7 s. 1052]]']
  ],
  izolasyon: [
    ['Apse','Enfekte içeriğin geçişi','Sağlam akciğeri ayır','Çift lümenli tüp yerleştirilir yerleştirilmez hem trakeal hem bronşiyal kaf şişirilir. [[K7 s. 1052]] Hasta çevrilmeden önce bronşiyal kafın tam sızdırmazlık sağlaması gerekir. [[K7 s. 1052]]'],
    ['Fistül','Plevraya büyük hava kaçağı','Sağlam akciğeri ventile et','Pozitif basınçla verilen gaz fistülden kaçarsa etkili ventilasyon güçleşir ve tansiyon pnömotoraks gelişebilir. [[K7 s. 1052]] Doğru yerleştirilmiş çift lümenli tüp fistülü ayırarak sağlam tarafta tek akciğer ventilasyonuna olanak verir. [[K7 s. 1052–1053]]']
  ],
  trakea: [
    ['İndüksiyon','Ağır obstrüksiyon','Spontan ventilasyon','Ağır darlıkta %100 oksijen içinde inhalasyon indüksiyonu yapılır. [[K7 s. 1055]] Güçlü inhalasyon ajanları içinde hava yolunu en az irrite eden sevofluran tercih edilir. [[K7 s. 1055]]'],
    ['Hava yoluna giriş','Derin anestezi','Rijit bronkoskopi','Laringoskopi için anestezinin yeterince derinleşmesi beklenir. [[K7 s. 1055]] İntravenöz lidokain 1–2 mg/kg, solunumu baskılamadan anesteziyi derinleştirebilir. [[K7 s. 1055]]'],
    ['Darlığı geçiş','Lezyonun değerlendirilmesi','Distale küçük tüp','Cerrah rijit bronkoskopla lümeni değerlendirir ve gerekirse genişletebilir. [[K7 s. 1055]] Bronkoskopiden sonra mümkünse darlıktan geçecek kadar ince bir trakeal tüp lezyonun distaline ilerletilir. [[K7 s. 1055]]']
  ],
  anastomoz: [
    ['Trakea ayrılınca','Boyunda ayrılmış trakea','Steril spiralli tüp','Yüksek lezyona boyundan ulaşıldığında, cerrah steril spiralli tüpü açık distal trakeaya yönlendirir ve steril bağlantı devresini ventilasyon için anesteziste verir. [[K7 s. 1055–1056]]'],
    ['Arka duvar dikilince','Posterior anastomoz tamam','İlk tüp yeniden distalde','Rezeke edilen segment çıkarılmış ve arka duvar birleştirilmiştir. [[K7 s. 1055]] Artık sahadaki spiralli tüp çıkarılabilir ve ilk trakeal tüp birleştirilen uçları geçerek distal trakeaya ilerletilebilir. [[K7 s. 1055–1056]]'],
    ['Ameliyat biterken','Spontan ventilasyonun dönüşü','Erken ekstübasyon','İşlemin sonunda hastanın solunumu yeniden üstlenmesi ve tüpün erken çıkarılması istenir. [[K7 s. 1055]] Boynun hemen fleksiyona alınması yeni dikiş hattı üzerindeki gerilimi azaltır. [[K7 s. 1055]]']
  ],
  vats: [
    ['Açık girişim','Açık cerrahi','Tek akciğer ventilasyonu tercih edilir','Açık girişimlerde tek akciğer ventilasyonu istenir. [[K7 s. 1059]]'],
    ['VATS','Torakoskopik cerrahi','Hemen her girişimde gerekir','VATS için anestezi yaklaşımı genel olarak açık cerrahiye benzer, ancak hemen bütün girişimlerde tek akciğer ventilasyonu gerekir. [[K7 s. 1059]]']
  ],
  jet: [
    ['Darlığı geç','Jet kateteri','Obstrüksiyonun distali','Yüksek frekanslı jet ventilasyonu seçilirse önce ince kateter darlığın ötesine geçirilir ve ucu distal trakeaya yerleştirilir. [[K7 s. 1055–1057]]'],
    ['Jeti başlat','Jet ventilasyonu başlarken','Trakeal tüpün kafı indirilir','Kateterin ilerletilmesi ile kafın indirilmesi farklı basamaklardır. [[K7 s. 1057]] Kateter darlığı geçtikten sonra jet ventilasyonu başlatılırken trakeal tüpün kafı indirilir. [[K7 s. 1057]]'],
    ['Sahadan ilerlet','Cerrah kateteri distale ilerletir','Anastomozda ventilasyon sürer','Rezeksiyon sırasında cerrah kateteri distal trakeaya doğru ilerletir. [[K7 s. 1057]] Bu yolla hem rezeksiyon hem de trakea uçlarının yeniden birleştirilmesi boyunca ventilasyonu kesintisiz sürdürmek mümkün olabilir. [[K7 s. 1057]]']
  ],
  bronkoskop: [
    ['Apneik oksijenasyon','Bronkoskopun yanındaki kateter','Oksijen insuflasyonu','Küçük bir kateter bronkoskopun yanından ilerletilir ve apne sırasında bu yoldan oksijen verilir. [[K7 s. 1059]]'],
    ['Konvansiyonel ventilasyon','Ventilasyon bronkoskopu','Yan koldan ventilasyon','Yan koldan ventilasyon yapılırken proksimal pencere kapalıdır. [[K7 s. 1059]] Aspirasyon veya biyopsi için bu pencere açıldığında ventilasyona ara verilir. [[K7 s. 1059]]'],
    ['Jet ventilasyonu','Enjektör tipi bronkoskop','Jet ile ventilasyon','Enjektör tipi rijit bronkoskop, işlem sırasında jet ventilasyonu uygulanmasına olanak verir. [[K7 s. 1059]]']
  ],
  mediasten: [
    ['Sistemik basınç','Sol kol','Arter basıncı ölçümü','Cerrahi alet innominat artere bası yapabileceğinden işlem boyunca kan basıncı sol koldan ölçülür. [[K7 s. 1060]]'],
    ['Arter basısı','Sağ radial hat veya sağ el oksimetresi','İnnominat arter basısının fark edilmesi','Sağ radial arter hattı veya sağ elde puls oksimetresi innominat arter basısının saptanmasına yardımcı olur. [[K7 s. 1060]] Bu bası serebral iskemiye yol açabilir. [[K7 s. 1060]]']
  ],
  lavaj: [
    ['Taraf seçimi','Daha ağır tutulan akciğer','İlk lavaj','Çoğu kez önce daha ağır tutulan akciğer yıkanır. [[K7 s. 1060]] Diğer tarafa geçmeden önce hastaya toparlanması için birkaç gün tanınır. [[K7 s. 1060]]'],
    ['İzolasyon','Genel anestezi ve çift lümenli tüp','Su geçirmez kaf sızdırmazlığı','Kafların konumu kontrol edilir ve iki taraf arasında sıvı geçişini önleyecek sızdırmazlık sağlanır. [[K7 s. 1060]]'],
    ['Yıkama','Ilık izotonik salin','Yerçekimiyle drenaj','Ilık izotonik salin tedavi edilecek akciğere verilir ve sıvının yerçekimiyle geri boşalması sağlanır. [[K7 s. 1060]]'],
    ['Bitiş','Her iki akciğerin aspirasyonu','Tek lümenli tüpe geçiş','İşlem sonunda her iki akciğer iyice aspire edilir, ardından çift lümenli bronşiyal tüp tek lümenli trakeal tüple değiştirilir. [[K7 s. 1060–1061]]']
  ]
};
const KL06C_RESIM = {
  saha:{
    giris:'Yüksek trakeal rezeksiyonda iki trakea ucu ayrıldığında ventilasyon, cerrahi sahadan yerleştirilen steril tüple sürdürülür. [[K7 s. 1055–1056]]',
    noktalar:[
      [488,420,'Proksimal trakea','Boyundaki trakea cerrah tarafından ayrılmıştır. [[K7 s. 1055]] Arka duvarın anastomozu tamamlandığında ilk endotrakeal tüp bu taraftan dikiş hattının ötesine ilerletilir. [[K7 s. 1055–1056]]'],
      [744,449,'Steril spiralli tüp','Rezeksiyon süresince bu tüp steril bir bağlantı devresiyle anesteziste ulaşır ve akciğerlerin ventilasyonu bu yoldan sürdürülür. [[K7 s. 1055]]'],
      [489,763,'Distal lümendeki tüp ucu','Spiralli tüp kesilmiş trakeanın distal parçasına girer, böylece rezeksiyon boyunca distal hava yoluna gaz ulaştırılabilir. [[K7 s. 1055–1056]]']
    ]},
  lateral:{
    giris:'Torakoskopik girişimlerin çoğunda hasta yan yatar ve cerrah göğüs duvarına açılan küçük kesilerden çalışır. [[K7 s. 1059]]',
    noktalar:[
      [566,177,'Lateral dekübit','VATS uygulamalarının çoğunda hasta ameliyat masasında lateral dekübit pozisyonuna alınır. [[K7 s. 1059]]'],
      [357,199,'Göğüs duvarı','Cerrah toraksa ulaşmak için genellikle göğüs duvarında birkaç küçük kesi kullanır. [[K7 s. 1059]] Bu girişimlerin hemen hepsinde tek akciğer ventilasyonu gerekir. [[K7 s. 1059]]']
    ]},
  mediasten_res:{
    giris:'İnnominat arter basısının izlenmesinde sağ el, sistemik kan basıncı ölçümünde sol kol kullanılır. [[K7 s. 1060]]',
    noktalar:[
      [511,438,'Mediastinoskop','Mediastinoskop mediastinal lenf düğümlerine erişim sağlar. [[K7 s. 1060]]'],
      [493,761,'İnnominat arter','Skopun artere basısı sağ kola ve beyne giden kan akımını azaltabilir. [[K7 s. 1060]]'],
      [185,493,'Sağ subklavyen arter','Bası, sağ radial arter hattı veya sağ eldeki puls oksimetre ile saptanabilir. [[K7 s. 1060]]'],
      [328,427,'Sağ ana karotis arteri','İnnominat arter basısı serebral iskemiye yol açabilir. [[K7 s. 1060]]'],
      [719,655,'Sol subklavyen arter','Sistemik kan basıncı sol koldan ölçülür. [[K7 s. 1060]]'],
      [619,907,'Aort arkı','Trakeaya veya büyük damarlara bası refleks bradikardiye neden olabilir. [[K7 s. 1060]]'],
      [536,1160,'Trakea','İşlem öncesinde trakeanın biçimi ve bası altında olup olmadığı BT veya MR ile değerlendirilebilir. [[K7 s. 1060]]'],
      [401,886,'Paratrakeal lenf düğümü','Düğümlerin değerlendirilmesi toraks içi kanserlerde tanıya veya rezektabilite kararına yardımcı olur. [[K7 s. 1060]]']
    ]},
  boyun:{
    giris:'Ameliyat tamamlanır tamamlanmaz boyun pozisyonu, yeni anastomozun dikiş hattındaki gerilimi azaltacak şekilde düzenlenir. [[K7 s. 1055]]',
    noktalar:[
      [479,326,'Çenenin yönü','Ameliyat sonrası boyun fleksiyonda tutulur; bu resimde fleksiyon belirgin değildir, resim yenilenecek. [[K7 s. 1058]]'],
      [388,428,'Boyun fleksiyonu','Trakea rezeksiyonu ve uçların yeniden birleştirilmesinden sonra fleksiyon ilk 24–48 saat korunur. [[K7 s. 1058]]']
    ]}
};
function kl06cSekil(id, baslik) {
  const satirlar = KL06C_SEKIL[id] || [];
  const resim = KL06C_RESIM[id];
  const okuma = resim ? [resim.giris,...resim.noktalar.map(n=>n[3])] : satirlar.map(s=>s[3]);
  return `<div class="viz kl06c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl06c_${id}">${okuma.map(metin => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
}
const KL06C_NAV = [['kan','Masif hemoptizi'],['bul','Kist ve bül'],['fistul','Apse ve fistül'],['trakea','Trakeal darlık'],['onarim','Rezeksiyon'],['vats','VATS'],['bronkoskop','Bronkoskopi'],['mediasten','Mediastinoskopi'],['lavaj','Lavaj'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
SAYFALAR['dersler/klinik/06c'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 6 · Ders 06c', baslik:'Bronkoplevral fistül, trakea rezeksiyonu, VATS ve tanısal toraks girişimleri',
  lede:'Kan, püy, hava veya lavaj sıvısı olduğunda hangi akciğeri korursunuz? Trakea kesildiğinde ventilasyonu hangi yoldan sürdürürsünüz?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL06C_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl06c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl06c-kan"><h2>Masif hemoptizide önce hava yolunu koruyun</h2>
<p class="intro">Masif hemoptizide en sık ölüm nedeni, hava yolunun kan veya pıhtıyla tıkanmasına bağlı asfiksidir. [[K7 s. 1051]]</p>
${kl06cSekil('kanama','Hastanın hava yolu durumuna göre ilk yaklaşım')}
<p>Masif hemoptizi genellikle trakeobronşiyal ağaçtan 24 saat içinde 500–600 mL’yi aşan kan kaybı olarak tanımlanır. [[K7 s. 1050]] Başlıca nedenler tüberküloz, bronşektazi, neoplazi ve transbronşiyal ya da transtorasik biyopsi komplikasyonlarıdır. [[K7 s. 1050–1051]] Pulmoner arter kateteri balonunun fazla şişirilmesine bağlı arter rüptürü geçmişte daha sık görülürdü. [[K7 s. 1051]]</p>
<ul><li><b>Kanama odağı.</b> Fleksibl fiberoptik bronkoskopla odak bulunamazsa hasta rijit bronkoskopi için ameliyathaneye alınabilir. [[K7 s. 1051]] Bronşiyal bloker veya Fogarty kateteriyle tamponad yapılabilir, lazer koagülasyonu ya da sorumlu bronşiyal arterlerin embolizasyonu denenebilir. [[K7 s. 1051]]</li>
<li><b>Hazırlık.</b> Birden çok geniş çaplı intravenöz kateter yerleştirilir. [[K7 s. 1051]] Çift lümenli bronşiyal tüp sağlam akciğeri kandan korur ve iki akciğerin ayrı ayrı aspire edilmesini sağlar. [[K7 s. 1051]] Tüp yerleştirilemiyorsa veya dar lümenleri kolay tıkanıyorsa iç çapı en az 8 mm olan tek lümenli tüple bronşiyal bloker kullanılabilir. [[K7 s. 1051]]</li>
<li><b>Rezeksiyon kararı.</b> Hemen rezeksiyon yaşamı tehdit eden masif kanamaya ayrılır, koşullar elverdiğinde hasta ameliyata hazırlanarak ivedilikle opere edilir. [[K7 s. 1051]] Bu durumda bile cerrahi mortalite %20’yi aşabilir, medikal tedavide ise %50’nin üzerinde bildirilmiştir. [[K7 s. 1051]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl06c-bul"><h2>Kist ve bülde basınç neden önemlidir?</h2>
<p class="intro">Pozitif basınçlı ventilasyon hava boşluğunu yırtıp tansiyon pnömotoraksa yol açabilir ve anestezinin en büyük riski budur. [[K7 s. 1051–1052]]</p>
${kl06cSekil('bul','Solunumu korumaktan rüptürü tanımaya')}
<p>Kistler ve büller doğuştan olabilir veya amfizem sonucu gelişebilir. [[K7 s. 1051]] Büyük bir bül komşu akciğeri sıkıştırarak ventilasyonu bozabilir. [[K7 s. 1051]] Bu boşluklar çoğu kez tek yönlü kapak gibi davranır ve giderek büyüyebilir. [[K7 s. 1051]] İlerleyen dispne veya yineleyen pnömotoraks nedeniyle rezeksiyon düşünülebilir. [[K7 s. 1051]]</p>
<ul><li><b>Zaman ve taraf.</b> Tansiyon pnömotoraks torakotomi öncesinde her iki taraftan birinde, rezeksiyon sırasında ise ameliyat edilmeyen tarafta gelişebilir. [[K7 s. 1051–1052]]</li>
<li><b>Gaz seçimi.</b> Azot protoksit hava boşluğunu büyütüp rüptüre neden olabileceği için kontrendikedir. [[K7 s. 1052]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl06c-fistul"><h2>Apse ve bronkoplevral fistülde sağlam akciğer</h2>
<p class="intro">Apsede izolasyon enfekte içeriğin karşıya geçmesini önler, fistülde ise büyük hava kaçağına rağmen sağlam akciğerin ventile edilmesini sağlar. [[K7 s. 1052–1053]]</p>
${kl06cSekil('izolasyon','Aynı tüp hangi sorunu çözer?')}
<h3>Apse varsa hasta ne zaman çevrilir?</h3>
<p>Apse primer akciğer enfeksiyonuna, hava yolunu tıkayan bir akciğer tümörüne veya nadiren sistemik enfeksiyonun kan yoluyla yayılmasına bağlı olabilir. [[K7 s. 1052]] Genellikle tutulan akciğer alttayken hızlı seri intravenöz indüksiyon ve çift lümenli tüple entübasyon önerilir. [[K7 s. 1052]]</p>
<p>Bronşiyal kaf sızdırmazlığı sağlandıktan sonra hasta lateral dekübite çevrilir ve hastalıklı akciğer üstte kalır. [[K7 s. 1052]] İşlem boyunca hastalıklı taraf sık aspire edilerek sağlam akciğerin kirlenme olasılığı azaltılır. [[K7 s. 1052]]</p>
<details><summary>Apse hangi aşamada üstte kalabilir?</summary><p>İndüksiyonda hasta taraf alttadır. [[K7 s. 1052]] Dönüş için karar noktası, çift lümenli tüpün yerleştirilmesi ve bronşiyal kafın sızdırmazlığıdır. [[K7 s. 1052]] Ancak bundan sonra hastalıklı tarafın üstte kaldığı cerrahi pozisyona geçilir ve kontaminasyon riskine karşı o tarafın aspirasyonu sürdürülür. [[K7 s. 1052]]</p></details>
<h3>Fistülde drenajdan onarıma</h3>
<ul><li><b>Köken.</b> Akciğer rezeksiyonu (çoğunlukla pnömonektomi), apsenin plevra boşluğuna açılması, pulmoner barotravma veya bir bülün kendiliğinden yırtılması bronkoplevral fistüle yol açabilir. [[K7 s. 1052]]</li>
<li><b>Cerrahiye geçiş.</b> Hastaların çoğu konservatif tedaviyle iyileşir, göğüs tüpüyle drenaj başarısız kaldığında cerrahi gündeme gelir. [[K7 s. 1052]] Ampiyem varsa karşı akciğer kirlenebilir, bu nedenle ampiyem genellikle fistül kapatılmadan önce drene edilir. [[K7 s. 1052]]</li>
<li><b>Onarım sonrası.</b> Hasta mümkün olan en kısa sürede ekstübe edilmelidir. [[K7 s. 1053]]</li></ul>
<p><a href="#/dersler/klinik/06a">Akciğer izolasyonu ve bronşiyal tüpler →</a></p></section>

<section class="wrap blk ders-sec" id="kl06c-trakea"><h2>Trakeal darlığı değerlendirme ve indüksiyon</h2>
<p class="intro">Trakea lümeni giderek daralırken dispne artar, hışıltı veya stridor başlangıçta yalnız eforla duyulabilir. [[K7 s. 1053]]</p>
${kl06cSekil('trakea','Ağır darlıkta indüksiyondan distal hava yoluna')}
<ul><li><b>Rezeksiyon endikasyonları.</b> Başlıca nedenler trakeal stenoz ve tümörlerdir, doğumsal anomaliler daha seyrektir. [[K7 s. 1053]] Penetran veya künt travma, trakeal entübasyon ve trakeostomi sonrasında stenoz gelişebilir. [[K7 s. 1053]] Tümörlerin çoğunu skuamöz hücreli ve adenoid kistik karsinomlar oluşturur. [[K7 s. 1053]]</li>
<li><b>Belirti ve yerleşim.</b> Obstrüksiyon ilerlediğinde dispne yatarken ağırlaşabilir, trakeal tümörlerde hemoptizi de görülebilir. [[K7 s. 1053]] Bilgisayarlı tomografi (BT) veya manyetik rezonans (MR) lezyonun yerini gösterir. [[K7 s. 1053]] Akım–hacim halkaları obstrüksiyon yerini doğrulamaya ve şiddetini değerlendirmeye yardım eder. [[K7 s. 1053–1054]] <a href="#/dersler/fizyoloji/13">Akım–hacim halkalarını karşılaştırın →</a></li>
<li><b>Hazırlık.</b> Hastaların çoğunda obstrüksiyon orta veya ağır olduğundan premedikasyon sınırlı tutulur. [[K7 s. 1055]] Sekresyonları kurutmak için antikolinerjik kullanımı, salgıları koyulaştırabileceği yönündeki teorik kaygı nedeniyle tartışmalıdır. [[K7 s. 1055]] İzlem doğrudan arter basıncı ölçümünü içermelidir. [[K7 s. 1055]]</li>
<li><b>Kas gevşetici ve TİVA.</b> Nöromüsküler blok sonrası tam obstrüksiyon gelişebileceği için indüksiyonda genellikle kas gevşeticilerden kaçınılır. [[K7 s. 1055]] Total intravenöz anestezi (TİVA) cerrahi sırasında ventilasyon aksasa bile anestezik verilmesini sağlar ve sahaya anestezik gaz kaçağını önler. [[K7 s. 1055]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl06c-onarim"><h2>Trakea kesildiğinde ventilasyon nasıl sürer?</h2>
<p class="intro">Yüksek trakeal lezyonda cerrah boyunda yaka insizyonu yapar, trakeayı ayırır ve steril spiralli tüpü distal trakeaya yerleştirir. [[K7 s. 1055–1056]]</p>
${kl06cSekil('saha','Cerrahi sahadan distal trakeaya')}
${kl06cSekil('anastomoz','Ventilasyon yolunu ne zaman değiştirirsiniz?')}
<ol><li><b>Rezeksiyon sırasında.</b> Cerrah steril bağlantı devresini anesteziste uzatır, rezeksiyon sürerken akciğerler sahadaki spiralli tüpten ventile edilir. [[K7 s. 1055]]</li>
<li><b>Arka duvar dikilince.</b> Rezeksiyon ve anastomozun posterior bölümü tamamlandığında spiralli tüp çıkarılır, başlangıçta yerleştirilen endotrakeal tüp dikiş hattını geçecek şekilde ilerletilir. [[K7 s. 1055–1056]]</li>
<li><b>Jet seçeneği.</b> Yüksek frekanslı jet ventilasyonu için kanül obstrüksiyonu geçip distal trakeaya ulaşır, jet başlatılırken trakeal tüpün kafı indirilir. [[K7 s. 1055–1057]] Cerrah kateteri distale ilerletir ve jet ventilasyonu rezeksiyon ile yeniden anastomoz boyunca kesintisiz sürdürülebilir. [[K7 s. 1057]]</li></ol>
${kl06cSekil('jet','Alternatif yol · Jet kateteri ile ventilasyon')}
${kl06cSekil('boyun','Anastomozdan sonra boyun pozisyonu')}
<p>İşlem sonunda spontan ventilasyonun geri dönmesi ve erken ekstübasyon istenir. [[K7 s. 1055]] Dikiş hattındaki gerilimi azaltmak için ameliyattan hemen sonra boyuna fleksiyon verilir ve bu konum ilk 24–48 saat korunur. [[K7 s. 1055–1058]]</p>
<p><b>Lezyon aşağıdaysa</b> median sternotomi veya sağ posterior torakotomi gerekir. [[K7 s. 1058]] Yüksek frekanslı ventilasyon, hatta karmaşık doğumsal olgularda kardiyopulmoner baypas gerekebilir. [[K7 s. 1058]]</p></section>

<section class="wrap blk ders-sec" id="kl06c-vats"><h2>Video yardımlı torakoskopik cerrahi (VATS)</h2>
<p class="intro">Akciğer rezeksiyonlarının çoğu VATS ile yapılır. [[K7 s. 1059]]</p>
${kl06cSekil('lateral','VATS sırasında hasta ve göğüs duvarı')}
${kl06cSekil('vats','Cerrahi yaklaşım ventilasyon planını nasıl değiştirir?')}
<p>Çoğu girişimde hasta lateral dekübit pozisyonundadır ve cerrah göğüs duvarındaki birkaç küçük kesiden çalışır. [[K7 s. 1059]] Kitap, tüpsüz VATS uygulamalarının da giderek arttığını belirtir. [[K7 s. 1059]]</p>
<p><a href="#/dersler/klinik/06b">Tek akciğer ventilasyonu ve hipoksemi →</a></p></section>

<section class="wrap blk ders-sec" id="kl06c-bronkoskop"><h2>Bronkoskopide hava yolunu paylaşmak</h2>
<p class="intro">Yabancı cisim çıkarılması veya trakeal dilatasyon için rijit bronkoskopi genellikle genel anestezi altında yapılır ve hava yolu cerrah ya da göğüs hastalıkları uzmanıyla paylaşılır. [[K7 s. 1059]]</p>
${kl06cSekil('bronkoskop','Rijit bronkoskopide üç oksijen verme yolu')}
<p>Bu girişimler sıklıkla kısa sürer. [[K7 s. 1059]] Standart intravenöz indüksiyondan sonra anestezi çoğu kez TİVA ve kısa ya da orta etkili nöromüsküler blokerle sürdürülür. [[K7 s. 1059]]</p>
<details><summary>Rijit bronkoskopide kas gevşetici ile ağır trakeal darlıkta indüksiyonu nasıl ayırırsınız?</summary><p>Yabancı cisim çıkarılması veya dilatasyon amacıyla yapılan standart rijit bronkoskopide kısa ya da orta etkili kas gevşeticiyle idame sık kullanılan bir yaklaşımdır. [[K7 s. 1059]] Ağır obstrüksiyonla trakea rezeksiyonuna gelen hastanın indüksiyonunda ise tam kapanma tehlikesi spontan ventilasyonu korumayı gerektirir. [[K7 s. 1055]]</p></details>
<p><b>Fleksibl fiberoptik bronkoskopi.</b> Endobronşiyal stent yerleştirme, endobronşiyal ultrason eşliğinde biyopsi ve hava yolu lezyonlarının lazer tedavisi genel anestezi altında yapılır. [[K7 s. 1059]] Hava yolu endotrakeal tüp veya laringeal maskeyle sağlanır, idamede inhalasyon anestezisi veya TİVA kullanılabilir. [[K7 s. 1059]]</p></section>

<section class="wrap blk ders-sec" id="kl06c-mediasten"><h2>Mediastinoskopide iki kolun verdiği bilgi</h2>
<p class="intro">İnnominat arter işlem sırasında basıya uğrayabilir, bu nedenle sistemik arter basıncı ile sağ kol perfüzyonunun izlemi farklı amaçlar taşır. [[K7 s. 1060]]</p>
${kl06cSekil('mediasten','İzlemek istediğiniz bulguyu seçin')}
${kl06cSekil('mediasten_res','Mediastinoskop ve aort arkı dalları')}
<p>Geçmişte daha sık kullanılan mediastinoskopi, mediastinal lenf düğümlerine ulaşarak intratorasik malignitenin tanısını koymaya veya rezektabilitesini belirlemeye yarar. [[K7 s. 1060]] Ameliyat öncesi BT veya MR trakeada şekil bozukluğunu ya da basıyı değerlendirmeye yardım eder. [[K7 s. 1060]]</p>
<p>İşlem trakeal entübasyon, genel anestezi ve nöromüsküler blok altında yapılır. [[K7 s. 1060]] Kanama geliştiğinde kontrolü güç olduğundan 14–16 G geniş çaplı intravenöz damar yolu zorunludur. [[K7 s. 1060]]</p>
<h3>Hangi komplikasyon ne zaman akla gelir?</h3>
<ul><li><b>Dolaşım.</b> Trakeaya veya büyük damarlara bası vagal refleks bradikardiye, innominat arter basısı serebral iskemiye neden olabilir. [[K7 s. 1060]] Aşırı kanama da görülebilir. [[K7 s. 1060]]</li>
<li><b>Plevra ve hava embolisi.</b> Pnömotoraks çoğunlukla ameliyat sonrasında belirti verir. [[K7 s. 1060]] Başın 30° yükseltildiği bu işlemde hava embolisi riski spontan ventilasyon sırasında en yüksektir. [[K7 s. 1060]]</li>
<li><b>Sinir hasarı.</b> Rekürren laringeal sinir ve frenik sinir cerrahi sırasında yaralanabilir. [[K7 s. 1060]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl06c-lavaj"><h2>Alveoler proteinoziste tek taraflı lavaj</h2>
<p class="intro">Pulmoner alveoler proteinoziste sürfaktan aşırı üretilir ve yeterince temizlenemez, hastalar dispne ve akciğer grafisinde bilateral konsolidasyonla başvurur. [[K7 s. 1060]]</p>
${kl06cSekil('lavaj','İlk akciğerin seçiminden tüp değişimine')}
<p>Ağır hipoksemi veya giderek artan dispne bronkoalveoler lavaj endikasyonu olabilir. [[K7 s. 1060]] İşlem genellikle sırtüstü pozisyonda yapılır. [[K7 s. 1060]] Yıkanan akciğerin altta kalması karşı tarafa sıvı geçme riskini azaltabilir, ancak bu pozisyon ağır ventilasyon/perfüzyon uyumsuzluğuna yol açabilir. [[K7 s. 1060]]</p></section>

<section class="wrap blk ders-sec" id="kl06c-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div data-viz="mtf" data-q="kl06c-1"></div><div data-viz="mtf" data-q="kl06c-2"></div><div data-viz="mtf" data-q="kl06c-3"></div></section>
<section class="wrap blk ders-sec" id="kl06c-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card"><h3>Vaka açılışı</h3><p>Trakea rezeksiyonu planlanan bir hastada dispne yatınca artıyor, eforla stridor duyuluyor. [[K7 s. 1053]] Ağır darlık saptanırsa, indüksiyondan yüksek trakeal anastomozun bitimine kadar ventilasyonu nasıl planlarsınız?</p></div>
<details><summary>Cevap iskeleti</summary><ol>
<li>BT veya MR ile lezyonun yerini belirler, akım–hacim halkasıyla obstrüksiyonun yerini ve ağırlığını değerlendiririm. [[K7 s. 1053]]</li>
<li>Premedikasyonu sınırlı tutar, arter basıncını doğrudan izlerim. [[K7 s. 1055]] %100 oksijen ve sevofluranla indüksiyonda spontan ventilasyonu korur, tam obstrüksiyon riski nedeniyle genellikle nöromüsküler bloktan kaçınırım. [[K7 s. 1055]]</li>
<li>Derin anestezide laringoskopi, ardından rijit bronkoskopla değerlendirme ve olası dilatasyonu planlarım. [[K7 s. 1055]] Mümkünse küçük tüpü darlığın ötesine geçiririm. [[K7 s. 1055]]</li>
<li>Rezeksiyonda distal trakeadaki steril spiralli tüpten ventile eder, arka duvar dikilince ilk tüpü anastomozun ötesine ilerletirim. [[K7 s. 1055–1056]]</li>
<li>Spontan solunumun dönüşünü ve erken ekstübasyonu hedefler, boynu hemen fleksiyona alarak ilk 24–48 saat bu konumda tutarım. [[K7 s. 1055–1058]]</li></ol></details>
<div class="note plain"><b>Çizin/Anlatın.</b> Trakea ayrıldığında distal segmente gazın nereden girdiğini, posterior anastomoz tamamlanınca hangi tüpün çıkarılıp hangisinin ilerletildiğini bir çizim üzerinde gösterin. [[K7 s. 1055–1056]]</div>
<h3>Ek sorular</h3><ul><li>Jet ventilasyonu başlarken kafla ne yaparsınız?</li><li>Lezyon alt trakeadaysa cerrahi erişim ve ventilasyon seçenekleri nasıl değişir?</li><li>Ventilasyon kesintiliyse TİVA neden tercih edilebilir?</li></ul></section>
<section class="wrap blk ders-sec" id="kl06c-ozet"><h2>Özet</h2>
<ul><li>Hemoptizide sağlam akciğeri kandan, apsede enfekte içerikten koruyun. [[K7 s. 1051–1052]]</li>
<li>Fistülü ayırarak sağlam akciğeri ventile edin, onarımdan sonra mümkün olduğunca erken ekstübasyonu hedefleyin. [[K7 s. 1052–1053]]</li>
<li>Ağır trakeal darlıkta indüksiyon boyunca spontan solunumu, anastomozdan sonra boyun fleksiyonunu koruyun. [[K7 s. 1055–1058]]</li>
<li>Mediastinoskopide sistemik basınç için sol kolu, innominat arter basısını saptamak için sağ eli veya sağ radial hattı kullanın. [[K7 s. 1060]]</li>
<li>Lavajda kafların sıvı geçirmediğini doğrulayın ve ılık salini yerçekimiyle boşaltın. [[K7 s. 1060]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="06c"></div>
<nav class="kl06c-gecis" aria-label="Ders geçişi"><a href="#/dersler/klinik/06b">← Akciğer rezeksiyonu: preoperatif değerlendirme, tek akciğer ventilasyonu ve hipoksemi</a><a href="#/dersler/klinik/06d">Sonraki: Akciğer nakli, özofagus cerrahisi ve mediastinal kitle →</a></nav></section>`
};
