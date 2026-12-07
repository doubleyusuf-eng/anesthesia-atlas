VERI.sorular = VERI.sorular || {};
(() => {
  const soru = (no, kok, kaynak, onermeler) => ({
    no, kok, kagit: 'Paper B · Yoğun bakım', kaynak, onermeler: onermeler.map(([t,d,n]) => ({t,d,n}))
  });
  VERI.sorular['yb05a-1'] = soru(1,'Oksijen endikasyonu ve izlem','[[K7 s. 2505–2509]]',[
    ['Yenidoğan ile erişkinde oksijene başlama PaO₂ eşiği aynıdır.',false,'Kitaptaki eşik yenidoğanda 50, erişkinde 60 mmHg altıdır. [[K7 s. 2505]]'],
    ['Kollabe alveollerin açılması için pozitif basınç gerekebilir.',true,'Oksijen konsantrasyonunu artırmak tek başına yeterli olmayabilir. [[K7 s. 2505]]'],
    ['Nazal kanülde sabit giriş akımı sabit FiO₂ sağlar.',false,'Hastanın inspiratuvar akımı değiştikçe karışıma katılan oda havası değişir. [[K7 s. 2506–2508]]'],
    ['Bronkoskopi öncesinde ek oksijen verilmesi önerilir.',true,'Bronkoskopi arteriyel desatürasyona yol açabilir. [[K7 s. 2506]]'],
    ['Bebeklerde kanül akımı erişkininkiyle aynı tutulur.',false,'Bebeğin dakika ventilasyonu düşük olduğundan akım da orantılı olarak azaltılır. [[K7 s. 2509]]']
  ]);
  VERI.sorular['yb05a-2'] = soru(2,'Rezervuar ve hava sürükleme','[[K7 s. 2510–2514]]',[
    ['İnspirasyonda rezervuar torbasının kısmen dolu kalması istenir.',true,'Bu amaçla oksijen girişi yeterince yüksek tutulur. [[K7 s. 2510]]'],
    ['Kendiliğinden şişen balonun görünümü oksijen beslemesini doğrular.',false,'Balon oda havası çekse de aynı görünür. [[K7 s. 2511]]'],
    ['Venturi adaptörünün hava girişleri örtülünce FiO₂ yükselebilir.',true,'Açıklıkların kapanması karışıma giren hava miktarını azaltır. [[K7 s. 2512–2513]]'],
    ['Venturi maskesinde giriş akımı her ayarda toplam akıma eşittir.',false,'Örneğin FiO₂ 0,28 ayarında 6 L/dk oksijen girişiyle toplam akım 68 L/dk olur. [[K7 s. 2512]]'],
    ['T-parçası ucundaki sisin inspirasyonda kaybolması yetersiz akımı düşündürür.',true,'Distal açıklıktaki sis, akım yeterliliğini gözlemlemek için kullanılır. [[K7 s. 2514]]']
  ]);
  VERI.sorular['yb05a-3'] = soru(3,'Oksijene maruziyet','[[K7 s. 2515–2518]]',[
    ['Çok kişilik hiperbarik oda genellikle saf oksijenle basınçlandırılır.',false,'Oda hava ile basınçlandırılır, hasta ayrı bir yoldan saf oksijen alır. [[K7 s. 2515]]'],
    ['Ek oksijen opioid hipoventilasyonunda desatürasyonu maskeleyebilir.',true,'Solunum belirgin yavaşlasa bile satürasyon düşmeyebilir. [[K7 s. 2516]]'],
    ['Akciğer toksisitesinde alveoler oksijen basıncı önemlidir.',true,'Akciğer hasarıyla ilişki arteriyel basınca göre alveoler basınç için daha güçlüdür. [[K7 s. 2517]]'],
    ['Hipoksi de prematüre retinopatisi için risk etkenidir.',true,'Hem hiperoksi hem hipoksi risk etkenidir. [[K7 s. 2503]]'],
    ['Hiperbarik oksijen maruziyeti konvülsiyonla kendini gösterebilir.',true,'İki atmosfer ve üzerindeki oksijen basınçlarında merkezi sinir sistemi toksisitesi görülebilir. [[K7 s. 2518]]']
  ]);
})();
const YB05A = {
  hipoksi: [
    ['Hipoksik','Arteriyel oksijenlenme','Barometrik basınç düşüklüğü (yüksek rakım) veya FiO₂’nin 0,21 altına düşmesi (ekipman hatası) solunan oksijeni sınırlar. [[K7 s. 2505]] İlaç doz aşımı ve KOAH alevlenmesinde alveoler hipoventilasyon, amfizem ve pulmoner fibroziste difüzyon kusuru etkili olabilir. [[K7 s. 2505]] Astım ve pulmoner emboli ventilasyon/perfüzyon uyumsuzluğuna, atelektazi ve siyanotik doğumsal kalp hastalığı sağdan sola şanta örnektir. [[K7 s. 2505]]'],
    ['Dolaşımsal','Dokuya kan akımı','Ağır kalp yetersizliği ve dehidratasyonda kalp debisi düşer. [[K7 s. 2505]] Sepsis ve sistemik inflamatuvar yanıt sendromunda sorun mikrodolaşım düzeyinde olabilir. [[K7 s. 2505]]'],
    ['Hemik','O₂ taşıma kapasitesi','Anemide hemoglobin miktarı azalır. [[K7 s. 2505]] Karboksihemoglobinemi ve methemoglobinemide ise hemoglobinin oksijen taşıma işlevi bozulur. [[K7 s. 2505]]'],
    ['Gereksinim','Doku tüketimi','Ateş ve nöbetlerde oksijen tüketiminin artması gereksinim hipoksisine örnektir. [[K7 s. 2505]]'],
    ['Histotoksik','Hücresel kullanım','Dokuya ulaşan oksijenin hücre tarafından kullanımı bozulur. [[K7 s. 2505]] Siyanür toksisitesi, artmış tümör nekroz faktörü ve geç sepsis bu gruptadır. [[K7 s. 2505]]']
  ],
  karar: [
    ['Sabit FiO₂','Değişken oda havası payı','Ön karışım / yüksek akım','İnspiratuvar talep değişirken sabit bir konsantrasyon gerekiyorsa karışımın tamamını sunabilecek akım veya önceden karıştırılmış yeterli bir rezervuar seçilir. [[K7 s. 2506–2507]]'],
    ['Yüksek talep','İnspiratuvar akım >40 L/dk','Yüksek akımlı sistem','Sabit bir düşük akımı daha hızlı soluyan hasta, soluğunu tamamlamak için daha çok oda havası çeker. [[K7 s. 2506–2508]] 40 L/dk üzerinde inspiratuvar akım gereksinimi yüksek akımlı sistem seçme nedenidir. [[K7 s. 2507]]'],
    ['Kararlı solunum','Öngörülebilir soluklar','Düşük akım düşünülebilir','Solunum örüntüsü kararlı ve diğer ventilasyon ölçütleri uygunsa inspirasyon hacminin yalnız bir kısmını karşılayan sabit oksijen akımı yeterli olabilir. [[K7 s. 2506–2507]]']
  ],
  venturi: [
    ['0,24',4,97],['0,28',6,68],['0,30',6,54],['0,35',8,45],['0,40',12,50],
    ['0,50',12,33],['0,70',12,19],['0,80',12,16],['1,00',12,12]
  ],
  bebek: [
    ['0,25','0,35'],['0,50','0,45'],['0,75','0,60'],['1,00','0,68']
  ],
  maske: [
    [608,375,'Ekspirasyon kapağı','Geri solumasız maskede en az bir ekspirasyon portunda ince bir kapak bulunur. [[K7 s. 2510]]'],
    [430,574,'Torba–maske bağlantısı','Torba ile maske arasındaki tek yönlü kapak, bu sistemi kısmi geri solumalı maskeden ayırır. [[K7 s. 2510]]'],
    [425,1090,'Rezervuar','Akımı, inspirasyonda torba en azından kısmen dolu kalacak şekilde ayarlayın. [[K7 s. 2510]]'],
    [551,563,'Oksijen girişi','Rezervuarın dolu kalması için tipik asgari oksijen akımı 10–15 L/dk’dır. [[K7 s. 2510]]']
  ],
  baslik: [
    [96,186,'Gaz girişi','Hava ve oksijen karışımı ısıtılmış nemlendiriciden geçirilerek başlığa verilir. [[K7 s. 2515]]'],
    [391,268,'Boyun açıklığı','Boyun açıklığı tümüyle kapatılmaz, sürekli gaz akımı başlıktan CO₂ uzaklaştırır. [[K7 s. 2515]]'],
    [734,309,'Başlık dışında kalan gövde','Yalnız baş çevrelendiği için bebeğin gövdesine bakım sırasında erişilebilir. [[K7 s. 2514]]']
  ],
  jet: [
    [512,1420,'İnce oksijen hattı','Kaynak oksijeni dar lümenli hatla karıştırıcı jete ulaşır. [[K7 s. 2512]]'],
    [462,1147,'Hava giriş penceresi','Buradan sürüklenen havanın oksijene oranı solunan karışımın konsantrasyonunu belirler. [[K7 s. 2512]]'],
    [501,405,'Açık maske','Amaç, burun ve ağız çevresinde ayarlanmış FiO₂ ile yüksek akım sağlamaktır. [[K7 s. 2512]]']
  ],
  gaz: [
    ['Helioks','Düşük yoğunluk','Üst hava yolu direnci','En sık kullanılan karışımda helyum %79, oksijen %21’dir ve karışımın yoğunluğu saf oksijenin %40’ı kadardır. [[K7 s. 2515]]'],
    ['Nitrik oksit','Doğrudan etki','Pulmoner damar','İnhale nitrik oksit doğrudan ve seçici pulmoner vazodilatasyon amacıyla verilir. [[K7 s. 2505]]'],
    ['Hiperbarik O₂','Basınçlı oda','Yüksek O₂ gerilimi','Ortam basıncının üzerinde oksijen gerilimi sağlayan bir oda kullanılır. [[K7 s. 2515]] Deniz düzeyinde ortamın barometrik basıncı 760 mmHg’dır. [[K7 s. 2515]]']
  ],
  atel: [
    ['Azot yıkanır','Yüksek FiO₂','Alveoler azot azalır','Ventilasyon/perfüzyon oranı düşük bir bölgede yüksek oksijen konsantrasyonu azotu uzaklaştırabilir. [[K7 s. 2516]]'],
    ['Gaz emilir','Kapiller gaz gerilimi ↓','Alveol gazı emilir','Pulmoner kapiller kandaki gaz geriliminin azalması alveol gazının alımını artırır ve absorpsiyon atelektazisi gelişebilir. [[K7 s. 2516]]'],
    ['Şant gelişir','Perfüzyon sürer','A–a farkı genişler','Ventilasyonu kaybolan alan perfüze kalırsa intrapulmoner şant ve venöz karışım artar, alveoler–arteriyel oksijen farkı giderek genişleyebilir. [[K7 s. 2516]]']
  ]
};
(() => {
  const nav = [
    ['end','Hipoksi ve endikasyon'],['kanul','Kanül ve akım'],['maske','Maskeler'],['jet','Venturi ve balon'],
    ['sis','Nebülizör ve başlık'],['gaz','Diğer gaz tedavileri'],['risk','Toksisite'],['p1','Part I'],['p2','Part II'],['ozet','Özet']
  ];
  function figure(id,title,caption) {
    return `<figure class="viz yb05a-sekil"><h3>${title}</h3><div data-viz="yb05a_${id}"></div><figcaption class="viz-cap">${caption}</figcaption></figure>`;
  }
  function table(title,headers,rows,page) {
    return `<table class="yb05a-tablo"><caption>${title} [[K7 s. ${page}]]</caption><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((v,i)=>i?`<td>${v}</td>`:`<th scope="row">${v}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  SAYFALAR['dersler/yogun/05a'] = {
    grup:'dersler', eyebrow:'Yoğun bakım · Bölüm 5 · Ders 05a', baslik:'Medikal gaz tedavisi ve oksijen tedavisi cihazları',
    lede:'Oksijen akımını ayarladınız. Hasta bir sonraki soluğunu daha hızlı alırsa hangi cihaz aynı oksijen konsantrasyonunu koruyabilir? Bunu yatak başında nasıl anlarsınız?',
    html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="yb05a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb05a-end"><h2>Hipoksi hangi basamakta gelişti?</h2>
<p class="intro">Oksijen tedavisinin amacı hipoksemiyi veya doku hipoksisini önlemek ya da düzeltmektir. [[K7 s. 2505]] Solunan oksijen fraksiyonunu (FiO₂) artırmak her iki sorunu da tek başına çözmeyebilir. [[K7 s. 2505]]</p>
<table class="tbl yb05a-tablo"><caption>Hipoksi türü ve aksayan basamak [[K7 s. 2505]]</caption><tbody>${YB05A.hipoksi.map(([ad,basamak])=>`<tr><th scope="row">${ad}</th><td>${basamak}</td></tr>`).join('')}</tbody></table>
${figure('hipoksi','Oksijenin yolunda aksayan basamağı bulun',YB05A.hipoksi[0][2])}
<details><summary>Beş hipoksi türünü klinik örneklerle karşılaştırın</summary><ul>${YB05A.hipoksi.map(([ad,,metin])=>`<li><b>${ad} hipoksi.</b> ${metin}</li>`).join('')}</ul></details>
<p>Kollabe alveolleri yeniden açmak için sürekli pozitif hava yolu basıncı (CPAP) veya ekspirasyon sonu pozitif basınç (PEEP) gerekebilir. [[K7 s. 2505]] Belirgin hiperkapnide ventilasyon desteği gerekebilir. [[K7 s. 2505]] Damar ya da vücut boşluğunda hapsolmuş azot gibi gazların uzaklaştırılması için yüksek konsantrasyonda, bazen hiperbarik basınçta oksijen düşünülebilir. [[K7 s. 2505]]</p>
<h3>Oda havasında ölçülen değerlerle karar</h3>
${table('Ek oksijen için kitapta verilen alternatif eşikler',['Hasta','Oksijen basıncı','Satürasyon'],[
    ['Erişkin, çocuk, 1 aydan büyük bebek','PaO₂ &lt;60 mmHg (8 kPa)','SaO₂ veya SpO₂ &lt;%90'],
    ['Yenidoğan','PaO₂ &lt;50 mmHg (6,7 kPa) veya kapiller PO₂ &lt;40 mmHg (5,3 kPa)','SaO₂ &lt;%88']
  ],2505)}
<p>Öykü ve fizik muayene hipoksemi ya da hipoksiyi düşündürüyorsa ölçüm eşiği gösterilmeden de oksijen endikasyonu olabilir. [[K7 s. 2505–2506]] Hipoksinin fizyolojik temeli için <a href="#/dersler/fizyoloji/14">Hipoksi ve şantlar</a> dersine bakın.</p>
<ul><li><b>Perioperatif dönem.</b> Genel anestezide fonksiyonel rezidüel kapasite azalır ve ventilasyon/perfüzyon uyumsuzluğu artar, bu nedenle PaO₂ sıklıkla düşer ve ek oksijen verilir. [[K7 s. 2506]] Trakeal aspirasyon veya bronkoskopi arteriyel desatürasyona sık yol açtığından oksijen işlem öncesinde verilmelidir. [[K7 s. 2506]]</li>
<li><b>KOAH.</b> Deniz düzeyinde istirahat PaO₂’si 60 mmHg’nın altında olan hastalarda ek oksijenin sağkalımı uzattığına dair kanıt vardır. [[K7 s. 2506]] Ortalama pulmoner arter basıncı ve hastanın bildirdiği dispne üzerinde de hafif bir yararı olabilir. [[K7 s. 2506]] <a href="#/dersler/klinik/05b">KOAH ve restriktif akciğer hastalıkları</a></li></ul>
<details><summary>Solunum bakımının kapsamı ve bölümün ilerleyen konuları</summary>
<p>Solunum bakımı hem tedaviyi hem de tanısal testleri kapsar. [[K7 s. 2504]] Tedavi alanına medikal gazlar, aerosol ilaçlar, hava yolu yönetimi, mekanik ventilasyon, pozitif basınç, yoğun bakım izlemi ve kardiyopulmoner rehabilitasyon girer. [[K7 s. 2504]] Göğüs fizyoterapisi aerosolleri, sekresyon temizliğini, atelektatik akciğerin yeniden açılmasını ve ameliyat ya da hastalık sırasında işlevin korunmasını içerir. [[K7 s. 2504]]</p>
<p>Tanısal hizmetlere solunum fonksiyon testi, arteriyel kan gazı ve uykuda solunum bozukluğunun değerlendirilmesi örnektir. [[K7 s. 2504]] Amerikan Solunum Bakımı Birliği bu işlemleri klinik uygulama kılavuzlarında tanımlar. [[K7 s. 2504]]</p>
<ul><li>Konvansiyonel basınç kontrollü ventilasyonda tidal hacim (V<sub>T</sub>) değişebilir, bazı modlar ise basınç kontrolünü önceden belirlenmiş hacim sunumuyla birleştirir. [[K7 s. 2503]] Basınç desteğinde olduğu gibi tepe basıncı kontrol edilir, ancak zorunlu frekans ve inspirasyon süresi seçilir. [[K7 s. 2503]] Kitabın tarifinde hedef basınca ulaşıldığında akım durur, ekspirasyona geçişi ayarlanan inspirasyon süresi belirler. [[K7 s. 2503]] <a href="#/dersler/yogun/05b">Ventilatör modları</a></li>
<li>Orotrakeal ve nazotrakeal tüpler en az 2–3 hafta görece güvenli görünür, daha uzun süre kaldıklarında subglottik stenoz riski taşırlar. [[K7 s. 2503]] Daha uzun ventilasyonda genellikle kaflı trakeostomi tüpüne geçilmesi önerilir. [[K7 s. 2503]]</li>
<li>PEEP’in başlıca etkisi fonksiyonel rezidüel kapasiteyi artırmaktır. [[K7 s. 2504]] Düşük akciğer hacminde uygun PEEP veya CPAP ile soluklar kapanma kapasitesinin üzerine taşınır, kompliyans ve ventilasyon/perfüzyon dağılımı iyileşir. [[K7 s. 2504]] ARDS’de 12 mL/kg ile karşılaştırıldığında 6 mL/kg ve plato basıncının 30 cmH₂O altında tutulması daha düşük mortaliteyle ilişkili bulunmuştur. [[K7 s. 2504]] PEEP veya CPAP 20 cmH₂O’yu aştığında pulmoner barotravma daha sık görülür. [[K7 s. 2504]]</li>
<li>Teşvik spirometresiyle sürdürülen maksimal inspirasyon öksürüğü tetiklemeye, atelektaziyi önlemeye ve akciğer hacmini korumaya yardımcı olabilir. [[K7 s. 2504]] <a href="#/dersler/yogun/05c">Pozitif basınç ve solunum bakımı</a></li></ul></details></section>

<section class="wrap blk ders-sec" id="yb05a-kanul"><h2>Kanülde aynı akım neden farklı FiO₂ verir?</h2>
<p class="intro">Düşük akımlı cihaz sabit bir oksijen akımı verir, hasta soluğunun geri kalanını oda havasından tamamlar. [[K7 s. 2506]] Nazal kanülde ekspirasyon bitince nazofarenkste oksijen birikir, inspirasyon başlayınca bu oksijen sürüklenen havayla birlikte trakeaya girer. [[K7 s. 2507]]</p>
${figure('bebek','Bebekte kanül akımını seçin ve ölçülen FiO₂’yi okuyun','Değerler hipofarenksten örneklenen gazın ortalama FiO₂’sidir. [[K7 s. 2509]]')}
<h3>Cihaz seçerken akım gereksinimi</h3>
${figure('karar','Hastanın gereksiniminden sisteme gidin',YB05A.karar[0][3])}
<details><summary>Üç seçim gerekçesini birlikte okuyun</summary><ul>${YB05A.karar.map(([ad,,,metin])=>`<li><b>${ad}.</b> ${metin}</li>`).join('')}</ul></details>
<p>Oksijen yüksek basınçlı tüpten, merkezi boru hattından, konsantratörden veya sıvı oksijen kaynağından sağlanabilir. [[K7 s. 2504–2505]] Cihazın en yüksek akımı ve sunabildiği FiO₂ aralığı yanında hastanın uyumu, yapay hava yolunun varlığı ve tipi, nemlendirme ve aerosol gereksinimi de seçimi belirler. [[K7 s. 2506]]</p>
<ul><li><b>Değişken performans.</b> Genellikle saf oksijen sabit akımla verilir, ventilasyon talebi değiştikçe oda havasının seyreltici etkisi değişir. [[K7 s. 2506]] Kitap düşük akım için kararlı solunum örüntüsü, dakika ventilasyonu ≤8–10 L/dk, solunum sıklığı ≥20/dk, V<sub>T</sub> ≤0,8 L ve normal inspiratuvar akım (10–30 L/dk) tarif eder. [[K7 s. 2506–2507]]</li>
<li><b>Sabit performans.</b> Ayarlanmış karışım sürekli yüksek akımla veya yeterince büyük bir ön karışım rezervuarından sunulur. [[K7 s. 2507]] Amaç, solunum örüntüsü ya da dakika ventilasyonu değişirken de seçilen FiO₂’yi korumaktır. [[K7 s. 2507]] Sabit FiO₂ veya 40 L/dk üzerinde inspiratuvar akım gereksinimi yüksek akımlı sistem endikasyonudur. [[K7 s. 2507]]</li></ul>
<h3>Nazal kanülün yerleşimi ve sınırları</h3>
<p>Kanül, kulak üzerinden elastik bantla tutulan tek uçlu yumuşak tüp veya iki burun deliğine akım veren, çene altında ayarlanan çift uçlu model olabilir. [[K7 s. 2507]] Erişkin, çocuk ve bebek boyları vardır, dar lümenli hortumla akımölçere bağlanır. [[K7 s. 2507]] Hortumu kulak, yanak ve burunda bası yarası oluşturmayacak şekilde ayarlayın. [[K7 s. 2507]]</p>
<p>Uzun süreli oksijen tedavisinde sık tercih edilir, konuşmaya, yemeye ve içmeye izin verir. [[K7 s. 2507]] Kullanım kolaylığı ve görünüm için gözlük çerçevesine yerleştirilebilir. [[K7 s. 2507]] Akım ekspirasyonda da sürdüğünden gazın yaklaşık %80’i bu evrede boşa gider. [[K7 s. 2507]]</p>
<p>Erişkinde FiO₂’yi oksijen akımı, nazofarenks hacmi ve inspiratuvar akım birlikte belirler, sonuncusu V<sub>T</sub> ve inspirasyon süresine bağlıdır. [[K7 s. 2507]] Sakin solunumda her 1 L/dk oksijen, başlangıçtaki %21’e yaklaşık iki yüzde puanı ekler, 4 L/dk’da yaklaşık %30’a ulaşılabilir. [[K7 s. 2507]] Akım ≥10 L/dk olduğunda %40 veya üzeri elde edilebilir. [[K7 s. 2507]]</p>
<p>Ancak 5 L/dk üzerindeki jet akımı burunda rahatsızlık, mukozada kuruma ve kabuklanma yaptığı için güç tolere edilir. [[K7 s. 2507–2508]] Akut takipnede sağlıklı erişkin ölçümleri yanıltabilir, V<sub>T</sub> büyüyüp inspirasyon kısaldıkça oksijen daha fazla seyrelir. [[K7 s. 2508]] Ağız ve burun solunumunun payı ile inspiratuvar akımın değişmesi FiO₂’de %40’a varan değişiklik yapabilir. [[K7 s. 2508]]</p>
<p>Akımı vital bulgular, nabız oksimetrisi veya arteriyel kan gazına göre titre edin. [[K7 s. 2508]] Oda havasında hipoksemik olup düşük oksijen akımıyla bile hipoventile olan bazı KOAH hastalarında 2 L/dk altındaki kanül akımları uygun olabilir. [[K7 s. 2508–2509]]</p>
<p>Bebek kanülü emzirme sırasında oksijeni kesmeden kullanılabilir ve maskeye kıyasla yüz ve burunda daha az travma oluşturur. [[K7 s. 2509]] Dakika ventilasyonu küçük olduğu için akım orantılı azaltılır, genellikle 3 L/dk altını doğru veren basınç kompansasyonlu akımölçer gerekir. [[K7 s. 2509]]</p>
${table('Bebekte hipofarengeal örnekleme',['Kanül akımı (L/dk)','Ortalama FiO₂'],YB05A.bebek,2509)}
<p><b>Nazal maske.</b> Kanül ile yüz maskesi arasında bir seçenektir, kenarı üst dudağa oturur ve dış burnu çevreler. [[K7 s. 2509]] Erişkinde düşük akımda kanüle eşdeğer oksijen sağlar. [[K7 s. 2509]] Burun deliği çevresinde yara oluşturmaması ve kuru gazı burun içine jet halinde vermemesi bazı hastalarda konforu ve tedaviye uyumu artırabilir. [[K7 s. 2509]]</p></section>

<section class="wrap blk ders-sec" id="yb05a-maske"><h2>Maskede rezervuar ve kapak neyi değiştirir?</h2>
<p class="intro">Basit maskenin gazı tutan tek bölümü gövdesidir, çene altına torba eklenince inspirasyonda kullanılabilecek oksijen hacmi artar. [[K7 s. 2509–2510]] Torbanın nasıl dolduğunu ve odadan ne kadar hava girdiğini kapaklar, yüz sızdırmazlığı ve soluma hızı belirler. [[K7 s. 2510]]</p>
${figure('maske','Geri solumasız maskede gaz yolunu izleyin','Maske ile torba arasındaki bağlantıyı ve yan ekspirasyon kapağını bulun. [[K7 s. 2510]]')}
<ul><li><b>Basit maske.</b> Hafif, tek kullanımlık plastik gövde ağız ve burnu örter, elastik baş bandıyla tutulur. [[K7 s. 2509]] Yüze tam oturması seyrektir, içeri sızan oda havasının payını kaçağın büyüklüğü, oksijen akımı ve solunum örüntüsü belirler. [[K7 s. 2509]] Maske gövdesinde oksijen yanında ekshale CO₂ de birikir, geri solumayı ve bunun getirdiği solunum işini sınırlamak için yaklaşık 5 L/dk asgari akım gerekir. [[K7 s. 2509]]</li>
<li><b>Beklenen oksijen.</b> Normal solunumda 5–10 L/dk ile FiO₂ yaklaşık 0,30–0,60 aralığındadır, tek bir akım için kesin konsantrasyon öngörmek güçtür. [[K7 s. 2510]] Küçük soluk hacmi ya da yavaş solunum konsantrasyonu yükseltebilir, yüksek akım ve ideal koşullarda FiO₂ 0,7–0,8’e yaklaşabilir. [[K7 s. 2510]]</li>
<li><b>Kime uygun?</b> Kanülün erişemediği konsantrasyona kısa süre gereksinim duyulan nakil, derlenme ünitesi veya acil servis kullanımına uygundur. [[K7 s. 2510]] Uzun kullanım rahatsız eder, ses boğuklaşır, yeme ve içme güçleşir. [[K7 s. 2509]] Derin hipoksemide, takipnede veya aspirasyona karşı hava yolunu koruyamayan hastada ilk tercih değildir. [[K7 s. 2510]]</li>
<li><b>Kısmi geri solumalı maske.</b> Her iki rezervuarlı tipte çene altındaki hafif saydam plastik torba tek kullanımlıktır ve genellikle 600 mL’den az gaz alır. [[K7 s. 2510]] Ekshale tidal hacmin bir bölümü torbayı doldurur, bu gaz çoğunlukla ölü boşluktan geldiği için belirgin CO₂ geri solunması genellikle görülmez. [[K7 s. 2510]]</li>
<li><b>Geri solumasız maske.</b> Torba ile maske arasına ve en az bir ekspirasyon portuna kapak eklenmiştir. [[K7 s. 2510]] Hızlı inspirasyonda torba hâlâ doluyken bile kenardan oda havası girebilir, küçük rezervuar ve yüzdeki kaçak FiO₂’yi sınırlar. [[K7 s. 2510]]</li></ul>
<p>Her iki rezervuarlı maske belirgin hipoksemiye karşın spontan dakika ventilasyonu görece normal olan hastada kullanılabilir. [[K7 s. 2510]] Yatak başında torbayı özellikle inspirasyonda gözleyin, akımı torbanın tümden sönmesini önleyecek kadar yüksek tutun. [[K7 s. 2510]] İyi oturan kısmi geri solumalı maskede 10 L/dk’ya kadar FiO₂ 0,35–0,60 olabilir, ideal solunum koşullarında ≥15 L/dk ile 1,0’a yaklaşabilir. [[K7 s. 2510]]</p>
${table('Cihaza göre bildirilen akım–FiO₂ eşleşmeleri (Tablo 58–2)',['Cihaz','O₂ girişi (L/dk)','FiO₂ aralığı'],[
    ['Kanül','1','0,21–0,24'],['Kanül','2','0,23–0,28'],['Kanül','3','0,27–0,34'],['Kanül','4','0,31–0,38'],['Kanül','5–6','0,32–0,44'],
    ['Basit maske','5–6','0,30–0,45'],['Basit maske','7–8','0,40–0,60'],['Rezervuarlı maske','5','0,35–0,50'],
    ['Kısmi geri solumalı','7','0,35–0,75'],['Kısmi geri solumalı','15','0,65–1,00'],['Geri solumasız','7–15','0,40–1,00']
  ],2508)}
<p>Bu tablodaki ölçüm aralıklarını hastanın inspiratuvar talebi ve maske kaçağıyla birlikte yorumlayın. [[K7 s. 2508–2510]]</p></section>

<section class="wrap blk ders-sec" id="yb05a-jet"><h2>Yüksek akımda sabit FiO₂ nasıl korunur?</h2>
<p class="intro">Belirgin dispnesi olan ve kesik kesik (gasping) soluyan hasta sabit performanslı yüksek akım sisteminden yarar görebilir. [[K7 s. 2511]] Venturi maskesi, burun ve ağız çevresine önceden belirlenen karışımı sunmak için ortamdaki havayı oksijen jetine çeker. [[K7 s. 2512]]</p>
${figure('jet','Venturi maskesinde oksijen ve oda havası nerede buluşur?','Karıştırıcıdaki hava açıklığını ve oksijeni getiren dar hattı seçin. [[K7 s. 2512]]')}
<p>Hava girişleri sabit veya ayarlanabilir olabilir, üretici çoğunlukla seçilen ayar için asgari oksijen giriş akımını belirtir. [[K7 s. 2512]] Kanülün sağlayabileceğinden daha yüksek FiO₂ gereken hasta ve orta düzeyde oksijenle hipoventile olabilen KOAH hastası bu maskeye adaydır. [[K7 s. 2512]] Gerçekte alınan FiO₂ beklenen ayardan %6’ya kadar sapabilir. [[K7 s. 2512]]</p>
${figure('akim','FiO₂ ayarıyla toplam akım nasıl değişir?','Bir ayar seçip oksijen girişiyle karışımın toplam akımını karşılaştırın. [[K7 s. 2512]]')}
${table('Hava sürükleyen maskede seçilen ayar için asgari giriş ve toplam çıkış (Tablo 58–3)',['FiO₂','O₂ girişi (L/dk)','Toplam (L/dk)'],YB05A.venturi,2512)}
<p>Örneğin aynı 12 L/dk oksijen girişinde FiO₂ 0,40 ayarı 50 L/dk toplam akım verirken 0,80 ayarında toplam akım 16 L/dk’dır. [[K7 s. 2512]] Bu nedenle yalnız akımölçerdeki sayıya bakmak maskenin hastanın talebini karşılayıp karşılamadığını göstermez. [[K7 s. 2512–2513]]</p>
<ul><li><b>Hava açıklıklarını kontrol edin.</b> Hastanın eli, çarşaf veya yoğuşma suyu hava girişini kapatırsa FiO₂ artabilir. [[K7 s. 2513]]</li>
<li><b>Maskenin yüzde kalmasını sağlayın.</b> Kararsız hipoksemik hastada tedavinin kesilmesi yaşamı tehdit edebilir, hastaya ve bakım verenlere sürekli kullanımın önemini anlatın. [[K7 s. 2513]]</li>
<li><b>Yanıtı ölçün.</b> Solunan FiO₂’yi doğrudan doğruya ölçmek güçtür, maske akımının yeterliliğini solunum sayısı ile birlikte nabız oksimetrisi veya arteriyel kan gazından değerlendirin. [[K7 s. 2513]]</li></ul>
<details><summary>Tablodan yatak başına: ayar değişince hastaya ne ulaşır?</summary>
<p>FiO₂ 0,24 seçildiğinde tüpten gelen 4 L/dk oksijene sürüklenen hava eklenir ve maskeye 97 L/dk karışım ulaşır. [[K7 s. 2512]] Ayar 0,28’e çıkarıldığında gereken oksijen girişi 6 L/dk’ya yükselir, ancak maskeye ulaşan toplam gaz 68 L/dk’ya düşer. [[K7 s. 2512]]</p>
<p>Bir başka karşılaştırmada 0,28 ve 0,30 ayarlarının ikisinde de giriş 6 L/dk’dır, çıkışlar ise sırasıyla 68 ve 54 L/dk’dır. [[K7 s. 2512]] Aynı akımölçer değeriyle farklı miktarda hava sürüklenebildiği için ayar değiştirildiğinde hem giriş hem de karışım akımı yeniden okunmalıdır. [[K7 s. 2512]]</p>
<p>FiO₂ 1,0 satırında 12 L/dk giriş ile 12 L/dk toplam akım birbirine eşittir. [[K7 s. 2512]] Ayar yüksek olsa bile hastanın bu akımla yeterince gaz alıp almadığı solunum sayısı ve oksijenasyon yanıtıyla değerlendirilir. [[K7 s. 2512–2513]]</p></details>
<h3>Manuel ventilasyon balonları</h3>
<p>Kendiliğinden şişen balon yaklaşık 1,5 L hacmindedir ve genellikle oksijen girişinde rezervuar taşır. [[K7 s. 2511]] Anestezi balonu ise kendiliğinden şişmeyen, kuyruk ucundan gaz alan 1, 2 veya 3 L’lik bir rezervuardır. [[K7 s. 2511]] Her iki sistemde de maske manuel ventilasyon için yüze rahat ve sızdırmaz oturmalıdır, inspirasyon ve ekspirasyon valflerinin tasarımı değişebilir. [[K7 s. 2511]]</p>
<ul><li><b>Anestezi balonu.</b> Rezervuar önemli ölçüde sönmeyecek kadar yüksek akım sağlayın. [[K7 s. 2511]] Solunum değiştikçe, özellikle yüz sızdırmazlığı güçse, oksijen akımını ve çıkış valfini sık ayarlamak gerekebilir. [[K7 s. 2511]] Balonun aşırı gerilmesini önlemek için yay yüklü valfin ayarını kontrol edin. [[K7 s. 2511]]</li>
<li><b>Kendiliğinden şişen balon.</b> Tek kullanımlık ve yeniden kullanılabilen modellerde gaz genellikle tek yönlü akar, uygun koşullarda sabit FiO₂ 0,9’u aşabilir. [[K7 s. 2511]] Spontan inspirasyon tek başına kuyruk giriş valfini açmaz, valf sıkılan balonun geri açılmasıyla oluşan negatif basınçla açılır. [[K7 s. 2511]] Oksijen yetersizken oda havası çekilmesi FiO₂’yi düşürür, balonun dış görünümü bunu belli etmez. [[K7 s. 2511]]</li></ul>
<p>Her iki balonla da FiO₂ 1,0’a yaklaşabilir, ancak spontan soluyan hastanın yalnız sistemdeki gazı alması için yüz sızdırmazlığı ve dolu rezervuar birlikte gerekir. [[K7 s. 2511]]</p></section>

<section class="wrap blk ders-sec" id="yb05a-sis"><h2>Nebülizör, karıştırıcı ve oksijen başlığı</h2>
<p class="intro">Hava sürükleyen bir nebülizörde FiO₂’yi yükseltmek çıkıştaki toplam akımı azaltabilir. [[K7 s. 2513]] T-parçasının uzak ucundan çıkan sis, inspirasyon sırasında yeterli gaz kalıp kalmadığını görünür kılar. [[K7 s. 2514]]</p>
${figure('sis','İnspirasyonda T-parçasının distal ucunu gözleyin','İnspirasyon sırasında uçta görünen sisin kaybolması akım yetersizliğini gösterir. [[K7 s. 2514]]')}
<p>Yüksek çıkışlı büyük hacimli nebülizörler, özellikle ekstübasyondan sonra FiO₂ üzerinde bir miktar kontrol sağlarken aerosol vermek için kullanılır. [[K7 s. 2513]] Pnömatik jet ve ayarlanabilir açıklık, karışıma ne kadar oda havası gireceğini belirler. [[K7 s. 2513]] Bu cihazların birçoğunda 50 psi kaynak basıncında en yüksek oksijen akımı 15 L/dk’dır. [[K7 s. 2513]]</p>
<p>%100 ayarında hava eklenmez ve çıkış da yalnız 15 L/dk olur, bu yüzden saf oksijeni ancak küçük tidal hacimle yavaş soluyan hasta alabilir. [[K7 s. 2513]] Yüksek akımlı, yüksek FiO₂’li nebülizörler bu sınırlılığı gidermek için geliştirilmiştir. [[K7 s. 2513]] Daha sık kullanılan 0,30–0,50 ayarlarında sürüklenen hava FiO₂’yi düşürürken toplam çıkışı 40–50 L/dk’ya çıkarabilir. [[K7 s. 2513]]</p>
${table('Venturi maskesi ve jet nebülizör için cihaz tablosundaki örnekler (Tablo 58–2)',['FiO₂','O₂ girişi (L/dk)','Toplam (L/dk)'],[
    ['0,24','4–6',15],['0,28','4–6',45],['0,35','8–10',45],['0,40','8–10',33],['0,50','8–12',33]
  ],2508)}
<p>Oksijen giriş akımı ve hava/oksijen oranı biliniyorsa toplam çıkış hesaplanabilir. [[K7 s. 2513]] Geniş lümenli hortumla trakeostomi kubbesi veya yakalığına, yüz çadırına ya da T-parçasına bağlanabilir. [[K7 s. 2513]] Açık sistemde gaz hastanın yüzü çevresinden veya T-parçasının distal açıklığından serbestçe çıkar. [[K7 s. 2513]]</p>
<ul><li><b>İkinci kez hava sürüklenmesi.</b> Valf bulunmadığından hasta ayrıca oda havası çekebilir. [[K7 s. 2513]] T-parçasından önce rezervuar torbası veya distalinde rezervuar tüpü kullanılması, nebülizörün o anda sunduğundan daha büyük bir gaz hacmini hazır tutar. [[K7 s. 2513]]</li>
<li><b>Yoğuşma.</b> Hortumda biriken su direnci artırabilir, hatta gaz akımını tümüyle kesebilir. [[K7 s. 2514]] Steril su damlacıkları hava yolunu tahriş edip bronkospazm veya laringospazma neden olursa ısıtılmış, aerosol oluşturmayan nemlendirmeye geçilir. [[K7 s. 2514]]</li></ul>
<details><summary>Sis kaybolduğunda gaz yolunu nasıl izlersiniz?</summary>
<ol><li>İnspirasyonda distal açıklığa bakın, dışarı çıkan sis gözden kayboluyorsa hasta cihazın sunduğundan daha fazla gaz çekiyordur. [[K7 s. 2514]] Valfsiz devrede aradaki farkı oda havası tamamlayabileceğinden nebülizördeki ayar hastanın soluduğu karışımı tam olarak göstermeyebilir. [[K7 s. 2513–2514]]</li>
<li>Oksijen girişini ve seçilen karışımı birlikte değerlendirin, hava sürüklenmesi azaltıldığında toplam gaz hacmi de azalır. [[K7 s. 2513]] Yüksek FiO₂ gereksinimine yüksek inspiratuvar talep eşlik ediyorsa yüksek çıkışlı bir nebülizör bu sınırlılığı giderebilir. [[K7 s. 2513]]</li>
<li>Hastaya uzanan hortumu kontrol edin, yoğunlaşan su gaz geçişini kısıtlayabilir veya durdurabilir. [[K7 s. 2514]] Gazın inspirasyona hazır hacmini artırmak için kullanılan rezervuarların yerini ayırt edin: torba T-parçasının girişinde, rezervuar tüpü ise distal tarafındadır. [[K7 s. 2513]]</li></ol></details>
<h3>Akım ile konsantrasyonu ayrı ayarlamak</h3>
<p>Çift hava–oksijen akımölçeri veya hava–oksijen karıştırıcısı, oksijen sunumunda, bağımsız CPAP cihazlarında ve ventilatöre ek sistemlerde kullanılabilir. [[K7 s. 2514]] Hava sürükleyen nebülizörden farklı olarak FiO₂ 0,4’ü geçtiğinde toplam akım düşmez, hastaya giden akım ve FiO₂ birbirinden bağımsız ayarlanabilir. [[K7 s. 2514]] Büyük bir rezervuar torbası veya 50 L/dk’dan 100 L/dk’nın üzerine uzanan sürekli akımlar kullanılabilir. [[K7 s. 2514]]</p>
<p>Karıştırıcıya aerosol maskesi, yüz çadırı veya yüze iyi oturan geri solumasız maske bağlanabilir. [[K7 s. 2514]] Sızdırmaz maskeye rezervuar ve karıştırıcı arızasında solumaya izin veren güvenlik valfi eklenebilir. [[K7 s. 2514]] Yüksek akım ventilatör tipi ısıtılmış nemlendirici gerektirir, nemlendirme reaktif hava yollarında avantaj sağlar. [[K7 s. 2514]] Bu akımlar spontan soluyan hastada CPAP veya iki düzeyli pozitif hava yolu basıncı (BiPAP) uygulamaya elverişlidir. [[K7 s. 2514]]</p>
<h3>Yenidoğanda oksijen başlığı</h3>
${figure('baslik','Başlıkta gazın girdiği ve çıktığı yerleri bulun','Başlığın boyunla ilişkisini ve gövdeye erişimi inceleyin. [[K7 s. 2514–2515]]')}
<p>Yüz cihazını tolere edemeyen yenidoğan veya hareketsiz bebekte kısa süreli tedavi için yalnız başı çevreleyen başlık kullanılabilir. [[K7 s. 2514]] Gövdeye erişim sürer ve standart küvöz ya da radyan ısıtıcı kullanılabilir. [[K7 s. 2514]] Uzun tedavi gereken hareketli bebekte kanül, yüz maskesi veya tüm yatağı çevreleyen örtü daha çok hareket alanı bırakır. [[K7 s. 2514]]</p>
<ul><li><b>Gazı hazırlama.</b> Hava ve oksijen genellikle karıştırıcıda birleştirilip ısıtılmış nemlendiriciden geçirilir. [[K7 s. 2515]] Çoğu jet nebülizörün gürültüsü 65 dB’yi aşarak yenidoğanda işitme kaybına yol açabileceğinden başlıkta nebülizörden kaçınılır. [[K7 s. 2515]]</li>
<li><b>CO₂’yi uzaklaştırma.</b> Başlıklar farklı boylarda, basit pleksiglas kutudan boyun açıklığını kapatmaya yönelik ayrıntılı sistemleri olan modellere kadar değişir. [[K7 s. 2515]] Sistem tam kapatılmaz, CO₂’yi uzaklaştırmak için sürekli akım &gt;7 L/dk olmalıdır ve çoğu hastada 10–15 L/dk giriş yeterlidir. [[K7 s. 2515]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05a-gaz"><h2>Helioks, nitrik oksit ve hiperbarik oksijen</h2>
<p class="intro">Medikal gaz seçimi tedavi hedefine bağlıdır. [[K7 s. 2504–2505]] Kısmi üst hava yolu obstrüksiyonunda düşük yoğunluklu bir karışım solunum işini hafifletebilirken, pulmoner damarları seçici olarak genişletmek için inhale nitrik oksit kullanılır. [[K7 s. 2505]]</p>
<table class="tbl yb05a-tablo"><caption>Medikal gazların etki yerleri</caption><thead><tr><th>Gaz</th><th>Özellik</th><th>Hedef</th></tr></thead><tbody>
<tr><th>Helioks</th><td>Düşük yoğunluk</td><td>Daralmış üst hava yolu [[K7 s. 2515]]</td></tr>
<tr><th>Nitrik oksit</th><td>Seçici vazodilatasyon</td><td>Pulmoner damar [[K7 s. 2505]]</td></tr>
<tr><th>Hiperbarik O₂</th><td>Basınçlı oda</td><td>Yüksek oksijen gerilimi [[K7 s. 2515]]</td></tr>
</tbody></table>
${figure('gaz','Gazı seçin ve hangi özelliğinden yararlanıldığını izleyin',YB05A.gaz[0][3])}
<ul><li><b>Helioksun sunumu.</b> Standart helyum–oksijen karışımları büyük basınçlı tüplerde bulunur. [[K7 s. 2515]] En sık kullanılan %79 helyum ve %21 oksijen karışımıyla, küçük çaplı endotrakeal tüpten ventilasyon için gereken basınç belirgin azalabilir. [[K7 s. 2515]] Hava yolu kısmen tıkalı hastada geleneksel oksijen–azot karışımına göre solunum işi azalabilir. [[K7 s. 2505]] [[K7 s. 2515]]</li>
<li><b>Kesin tedaviye kadar.</b> Subglottik ödem, yabancı cisim veya trakea tümörüne bağlı üst hava yolu obstrüksiyonunda akut sıkıntıyı hafifletebilir. [[K7 s. 2515]] KOAH veya akut astıma bağlı alt hava yolu obstrüksiyonu için yararı daha az ikna edicidir. [[K7 s. 2515]]</li>
<li><b>Bronkodilatör nebülizasyonu.</b> Astımda küçük hacimli nebülizörü çalıştırmak için de helyum karışımı kullanılabilir. [[K7 s. 2515]] Oksijenle olağan 6–8 L/dk yerine helioksla akımın 11 L/dk’ya yükseltilmesi gerekir. [[K7 s. 2515]]</li></ul>
<h3>Basınç odasında oksijen hastaya nasıl ulaşır?</h3>
<p>Hiperbarik tedavide hasta, ortamın barometrik basıncını aşan oksijen gerilimine maruz bırakılır. [[K7 s. 2515]] Tek kişilik oda genellikle %100 oksijenle basınçlandırılır. [[K7 s. 2515]] Birden çok hastayı ve sağlık personelini alabilen büyük odada ortam hava ile basınçlandırılır, hasta ise maske, başlık veya endotrakeal tüpten %100 oksijen alır. [[K7 s. 2515]]</p>
<p>Sonuçlarda yarar gösterilmiş kullanım alanları dekompresyon hastalığı, bazı gaz embolileri, gazlı gangren, anaerobik bakteri enfeksiyonları, karbonmonoksit zehirlenmesi ve seçilmiş kronik yaralardır. [[K7 s. 2515–2516]]</p></section>

<section class="wrap blk ders-sec" id="yb05a-risk"><h2>Oksijenin istenmeyen etkileri nasıl ayırt edilir?</h2>
<p class="intro">Kısa süre yüksek konsantrasyon solunması görece az komplikasyona yol açar. [[K7 s. 2505]] Solunumsal ve solunum dışı toksisite açısından hastanın duyarlılığı, verilen FiO₂ ve maruziyet süresi birlikte önemlidir. [[K7 s. 2516]]</p>
${figure('atel','Azotun yıkanmasından şanta kadar ilerleyin',YB05A.atel[0][3])}
<h3>Satürasyon korunurken ventilasyon azalabilir</h3>
<p>Kronik CO₂ retansiyonu olan KOAH hastasında solunum dürtüsü kısmen görece hipokseminin sürmesine bağımlı hale gelebilir. [[K7 s. 2516]] Kitaba göre arteriyel oksijen gerilimini olağan düzeye yükseltmek bu hastalarda ağır hipoventilasyonu tetikleyebilir. [[K7 s. 2516]] Opioid alan hastada ise ek oksijen altında solunum sayısı belirgin azalmasına rağmen arteriyel desatürasyon görülmeyebilir. [[K7 s. 2516]] Bu koşulda tek başına nabız oksimetrisi opioid kaynaklı solunum depresyonunu saptamakta yetersizdir. [[K7 s. 2516]]</p>
<p><b>Absorpsiyon atelektazisi.</b> Azot yıkanınca alveol içindeki gazın kana geçişi, düşük ventilasyon/perfüzyon oranlı alanda hacim kaybı ve kollapsla sonuçlanabilir. [[K7 s. 2516]] Şantın gaz değişimine etkisi için <a href="#/dersler/fizyoloji/15">Ventilasyon–perfüzyon ilişkileri</a> dersine bakın.</p>
<h3>Akciğerde hasar ve savunma</h3>
<ul><li><b>Maruziyet.</b> Akciğer hasarını solunan oksijenin parsiyel basıncı ve maruziyet süresi belirler, alveoler gerilim arteriyel gerilimden daha önemlidir. [[K7 s. 2517]] Kitap %100 oksijenin 10–20 saate kadar genellikle güvenli kabul edildiğini, daha uzun sürede %50–60 üzerinin akciğer toksisitesi nedeniyle istenmediğini belirtir. [[K7 s. 2517]]</li>
<li><b>Hücre hasarı.</b> Yüksek oksijen konsantrasyonu hücre içinde süperoksit, reaktif hidroksil türleri, singlet oksijen ve hidrojen peroksit oluşma olasılığını artırır. [[K7 s. 2517]] Bu reaktif metabolitler DNA, protein ve lipitlerle tepkimeye girerek hücreye zarar verir. [[K7 s. 2517]]</li>
<li><b>Enzimler.</b> Süperoksit dismutaz süperoksiti hidrojen peroksite, ardından katalaz peroksiti suya dönüştürür. [[K7 s. 2517]] Antioksidanlar ve serbest radikal temizleyicileri ek koruma sağlayabilir, ancak pulmoner toksisiteyi önlediklerini gösteren iyi klinik kanıt yoktur. [[K7 s. 2517]]</li>
<li><b>Klinik görünüm.</b> Bazı hastalarda ilk bulgu trakeobronşittir, yenidoğanda akciğer toksisitesi bronkopulmoner displazi olarak ortaya çıkar. [[K7 s. 2517]] Deney hayvanlarında oksijene bağlı akciğer hasarı akut solunum sıkıntısı sendromundan ayırt edilemeyen bir tablo oluşturur. [[K7 s. 2517]]</li></ul>
<h3>Prematüre retinopatisi</h3>
<p>Eski adı retrolental fibroplazi olan prematüre retinopatisi, 28 gebelik haftasından önce doğup sağ kalanların büyük çoğunluğunda gelişen bir retinal neovaskülarizasyon bozukluğudur. [[K7 s. 2517]] Düzensiz damar çoğalması ve fibrozis retina dekolmanına, hatta körlüğe ilerleyebilir. [[K7 s. 2517]] Olguların yaklaşık %80’inde dekolman veya skara bağlı görme kaybı olmadan geriler. [[K7 s. 2517]]</p>
<p>1940’lı ve 1950’li yıllarda prematürelere izlemsiz yüksek FiO₂ (&gt;0,5) verilirken hastalık çok sıktı. [[K7 s. 2517]] Hiperoksi ve hipoksi birincil neden olarak görülmez, her ikisi de risk etkenidir. [[K7 s. 2503]] Düşük doğum ağırlığı ve sepsis gibi eşlik eden hastalıkların karmaşıklığı riski artırır. [[K7 s. 2503]]</p>
<p>Retinopati arteriyel oksijen gerilimiyle alveoler gerilimden daha iyi ilişki gösterir. [[K7 s. 2517–2518]] Kitap oksijen alan prematürede PaO₂ için 50–80 mmHg (6,6–10,6 kPa) önerir. [[K7 s. 2518]] Kardiyopulmoner nedenle %96–99 arteriyel satürasyon gerekiyorsa retinopatiyi başlatma veya ağırlaştırma kaygısıyla gereken oksijen esirgenmez. [[K7 s. 2518]]</p>
<details><summary>Prematürede üç ayrı klinik soruyu ayırt edin</summary>
<ul><li><b>Tedaviye başlama.</b> Yenidoğan için verilen PaO₂, SaO₂ veya kapiller PO₂ eşikleri oksijen gereksinimini değerlendirmeye yöneliktir. [[K7 s. 2505]] Bu üç ölçüm birbirinin yerine aynı sayı ile yorumlanmaz. [[K7 s. 2505]]</li>
<li><b>Tedaviyi izleme.</b> Oksijen alan prematüre için kitaptaki 50–80 mmHg aralığı arteriyel oksijen gerilimini ifade eder. [[K7 s. 2518]] Retinal risk değerlendirilirken doğum ağırlığı ve eşlik eden hastalıklar da dikkate alınır. [[K7 s. 2503]]</li>
<li><b>Özel gereksinim.</b> Kardiyopulmoner nedenle yüksek arteriyel satürasyon gereken bir bebekte %96–99 değeri bu özel gereksinimi tarif eder. [[K7 s. 2518]] Bu durumda retinopatiye yol açma veya onu ağırlaştırma kaygısı oksijeni esirgemek için neden değildir. [[K7 s. 2518]]</li></ul></details>
<h3>Hiperbarik toksisite ve yangın</h3>
<ul><li>Hiperbarik koşullarda solunan oksijenin parsiyel basıncı yükseldikçe toksisite hızlanır, risk ve şiddet hem basınca hem süreye bağlıdır. [[K7 s. 2518]] Oksijen parsiyel basıncı 0,5 atmosferin üzerinde uzun süre kalırsa retrosternal yanma, öksürük ve göğüste sıkışma başlayabilir, maruziyet sürerse akciğer işlevi giderek bozulur. [[K7 s. 2518]]</li>
<li>Oksijen basıncı ≥2 atmosfer olduğunda merkezi sinir sistemi toksisitesi de görülebilir. [[K7 s. 2518]] Davranış değişikliği, bulantı, vertigo, kas seğirmeleri veya konvülsiyon gelişebilir. [[K7 s. 2518]]</li>
<li>Oksijen yanmayı güçlü biçimde destekler, ortama yayılan oksijenden zengin gaz karışımları yangın ve patlama tehlikesini artırır. [[K7 s. 2518]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="yb05a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb05a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb05a-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb05a-p2"><h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
<div class="card soe-soru"><span class="tag basic">Açılış sorusu</span><p>Oda havasında hipoksemik, orta düzeyde oksijenle hipoventilasyona eğilimli bir KOAH hastasını değerlendiriyorsunuz. [[K7 s. 2508–2509]] [[K7 s. 2512]] Venturi maskesiyle tedavi sırasında satürasyon beklediğiniz gibi seyretmezse hastada ve cihazda neleri kontrol edersiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Başlangıçtaki oksijenasyonu, solunum sayısını ve solunum örüntüsünü değerlendirin, arteriyel kan gazında belirgin hiperkapni ventilasyon desteği gerektirebilir. [[K7 s. 2505]] [[K7 s. 2513]]</li>
<li>Hedef FiO₂ için gereken asgari oksijen girişini seçin, jetin sürüklediği hava toplam akıma katılır. [[K7 s. 2512]]</li>
<li>Maskenin yüzde kaldığını ve hava pencerelerinin çarşaf, el veya yoğuşma suyuyla kapanmadığını kontrol edin. [[K7 s. 2513]]</li>
<li>Solunum sayısı ile SpO₂ veya arteriyel kan gazını birlikte izleyerek hastanın akım gereksiniminin karşılanıp karşılanmadığını değerlendirin. [[K7 s. 2513]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Dar oksijen hattını, hava girişini ve maskeye yönelen toplam akımı çizin. [[K7 s. 2512]] FiO₂ 0,50 ve 0,80 ayarlarında oksijen girişi 12 L/dk iken toplam akımın sırasıyla 33 ve 16 L/dk olmasını açıklayın. [[K7 s. 2512]]</div>
<div class="note plain"><b>Ek sorular.</b> Rezervuarlı maskede torbayı soluk döngüsünün hangi anında gözlersiniz? [[K7 s. 2510]] Kendiliğinden şişen balonun dolu olması neden yeterli oksijeni kanıtlamaz? [[K7 s. 2511]] Opioid alan hastada normal SpO₂ hangi sorunu gizleyebilir? [[K7 s. 2516]]</div></section>
<section class="wrap blk ders-sec" id="yb05a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Kanülde soluk hacmi ve inspirasyon süresi değiştikçe FiO₂ değişebilir, tedaviyi ölçülen yanıta göre ayarlayın. [[K7 s. 2507–2508]]</li>
<li>Rezervuarlı maskede inspirasyonda kalan gazı, Venturi’de ise hava girişlerinin açık kaldığını ve toplam akımı kontrol edin. [[K7 s. 2510]] [[K7 s. 2512–2513]]</li>
<li>T-parçasının ucunda inspirasyonla kaybolan sis yetersiz akımı gösterir. [[K7 s. 2514]]</li>
<li>Oksijen akciğer toksisitesinde alveoler, prematüre retinopatisinde arteriyel oksijen gerilimi daha belirleyicidir. [[K7 s. 2517–2518]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="05a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/yogun/04c">← Yoğun bakım enfeksiyonları ve septik şok</a><a href="#/dersler/yogun/05b">Sonraki: Mekanik ventilasyon: ventilatör sınıflaması ve modlar →</a></nav></section>`
  };
})();
