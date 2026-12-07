VERI.sorular = VERI.sorular || {};
VERI.sorular['rs02a-1'] = {
  no: 1, kok: 'Arresti tanıma ve ilk müdahale', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 2377–2383]]',
  onermeler: [
    {t:'Sağlık eğitimi olmayan kurtarıcı basıdan önce karotis nabzını aramalıdır.', d:false, n:'Yanıtsız kişide halktan kurtarıcı nabız arayarak basıyı geciktirmez. [[K7 s. 2377–2378]]'},
    {t:'Nabızsız hastada göğüs basıları ilk kurtarıcı soluktan önce gelir.', d:true, n:'Düşük akım sırasında kalbe ve beyne oksijen sunumunu sınırlayan başlıca etken kan akımıdır. [[K7 s. 2381–2382]]'},
    {t:'Servikal yaralanma olasılığında çene itme manevrası boyun hiperekstansiyonu gerektirir.', d:false, n:'Mandibula köşeleri boynu hiperekstansiyona getirmeden öne kaldırılır. [[K7 s. 2383]]'},
    {t:'Şok öncesi duraklama son bası ile şok arasındaki süredir.', d:true, n:'Bu aralığın kısaltılması kompresyon kesintilerini azaltmanın bir parçasıdır. [[K7 s. 2378]]'},
    {t:'Arrest sırasında ultrason kullanımı zorunludur.', d:false, n:'Yetkin bir uygulayıcı standart resüsitasyonu aksatmadan ultrason kullanabilir. [[K7 s. 2381]]'}
  ]
};
VERI.sorular['rs02a-2'] = {
  no: 2, kok: 'Ventilasyon ve hava yolunun doğrulanması', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 2384–2390]]',
  onermeler: [
    {t:'Maske ile küçük tidal hacim verilse bile mide şişebilir.', d:true, n:'Pozitif basınçla mideye hava geçebilir ve ardından regürjitasyon ile aspirasyon gelişebilir. [[K7 s. 2384]]'},
    {t:'Tüp konumunu doğrulamada sürekli dalga biçimli kapnografi tercih edilir.', d:true, n:'Ekspirasyon sonu karbondioksit ölçümü klinik doğrulamayı tamamlar. [[K7 s. 2385]]'},
    {t:'Kendiliğinden şişen balon 14 G kateterden güvenilir ventilasyon sağlar.', d:false, n:'Bu dar kateterden balonla yeterli ventilasyon güvenilir biçimde sağlanamaz. [[K7 s. 2387]]'},
    {t:'Trakea içindeki kateter ilerletildikten sonra lümen içi konum yeniden doğrulanır.', d:true, n:'İğne çekildikten sonra şırınga katetere takılır ve yeniden hava aspire edilir. [[K7 s. 2387]]'},
    {t:'Agonal soluklar etkili spontan solunumun göstergesidir.', d:false, n:'Agonal soluma arrestte sık görülür ve etkili solunum çabasını göstermez. [[K7 s. 2389]]'}
  ]
};
VERI.sorular['rs02a-3'] = {
  no: 3, kok: 'Bası sırasında perfüzyonun değerlendirilmesi', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 2391–2392]]',
  onermeler: [
    {t:'Basıyla eşzamanlı palpe edilen nabız, basının yeterliliğini güvenilir biçimde gösterir.', d:false, n:'Spontan arter pulsasyonu dolaşımın dönüşünü düşündürürken basıyla oluşan pulsasyon yeterliliği güvenilir biçimde göstermez. [[K7 s. 2391–2392]]'},
    {t:'Gevşeme fazı kanın göğse ve kalbe dönmesine olanak verir.', d:true, n:'Kitap bir çevrimin yarısını gevşemeye ayırır. [[K7 s. 2391]]'},
    {t:'Koroner perfüzyon basıncı hesaplanırken aort diyastolik basıncından sağ atriyum diyastolik basıncı çıkarılır.', d:true, n:'Koroner perfüzyonu değerlendirmede kullanılan fark bu iki diyastolik basınç arasındadır. [[K7 s. 2392]]'},
    {t:'Bikarbonat verildikten sonra ekspirasyon sonu karbondioksit geçici olarak yükselebilir.', d:true, n:'Bikarbonata bağlı kısa yükselişten farklı olarak ani ve kalıcı yükseliş spontan dolaşımın dönüşünü düşündürür. [[K7 s. 2392]]'},
    {t:'Juguler santral venöz oksijen satürasyonu %30 altındaysa KPR kalitesi yeniden değerlendirilmelidir.', d:true, n:'Düşük satürasyon kötü sonuçla ilişkilidir ve basıların ya da ilaç desteğinin gözden geçirilmesini gerektirir. [[K7 s. 2392]]'}
  ]
};

const RS02A_NAV = [
  ['ilk','Arresti tanıma'], ['ritim','Ritim ve ekip'], ['aciklik','Hava yolunu açma'], ['soluk','Soluk verme'],
  ['jet','Ön boyun erişimi'], ['basi','Göğüs basısı'], ['izlem','Perfüzyon'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
// Aynı kaynaklı okumalar hem ilk HTML'de hem seçilen şeklin açıklamasında yer alır.
const RS02A_OKUMA = {
  ilk: [
    'Halktan bir kurtarıcıysanız nabız aramak için zaman ayırmayın; yanıtsız kişide acil yanıt sistemini etkinleştirip basıları başlatın. [[K7 s. 2377–2378]] [[K7 s. 2381]] İlk dakikalarda ventilasyon eklenmeden yapılan kompresyonlar da etkili olabilir. [[K7 s. 2377–2378]]',
    'İkinci bir kurtarıcı ağızdan maskeye soluk verebiliyorsa görevleri paylaşın; bu kişi yoksa basıyı yapan kurtarıcının iki işi birden üstlenmesi yerine basıları sürdürmesi tercih edilir. [[K7 s. 2378]]',
    'Sağlık çalışanı yanıtsız bir erişkinde karotis nabzını 10 saniyeden kısa sürede değerlendirir. [[K7 s. 2380]] [[K7 s. 2390]] Nabız yoksa dolaşımı destekleyen ilk adım basıdır; hava yolunun değerlendirilmesi bunu izler. [[K7 s. 2381–2382]]',
    'Nabız veya kan basıncı yeterliyse dolaşım ile solunumun durumunu ayrı değerlendirin; apneik hastanın hâlâ solunum desteğine ihtiyacı vardır. [[K7 s. 2389–2390]] Nabzın alınması etkili bir soluk verildiğini göstermez; göğüs hareketini ve ekspirasyonda hava çıkışını gözleyin. [[K7 s. 2389–2390]]'
  ],
  ritim: [
    'VF veya nabızsız VT gördüğünüzde bir şoktan hemen sonraki basamak iki dakikalık KPR döngüsüdür; döngü bittiğinde tekrar ritme bakın. [[K7 s. 2380]] İlk şoklara dirençli ritimde basılar sürerken damar yolunu kontrol edin ve ilaç tedavisini değerlendirin. [[K7 s. 2379–2380]]',
    'Monitörde elektriksel aktivite görülmesine rağmen nabız alınmıyorsa şoklanabilir ritim ile nabızsız elektriksel aktiviteyi ayırın. [[K7 s. 2379–2380]] Nabızsız elektriksel aktivite veya asistoli dalında iki dakikalık KPR uygulanırken adrenalin olabildiğince erken verilir ve düzeltilebilir neden aranır. [[K7 s. 2379–2380]]'
  ],
  cene: [
    'Kurtarıcının elleri başın iki yanında mandibula köşelerini kavrar; kaldırılan yapı mandibuladır. [[K7 s. 2382–2383]] Bu manevra bilinç kaybında tonusunu kaybeden çene altı kaslarıyla ilişkili dil tıkanıklığını giderebilir. [[K7 s. 2383]]',
    'Servikal omurga yaralanması olasıysa mandibula köşelerini öne kaldırırken boynu hiperekstansiyona getirmeyin. [[K7 s. 2383]] Çeneyi itmekle açıklık sağlandıysa entübasyon hazırlığı yüzünden ventilasyonu ve kompresyonu geciktirmeyin. [[K7 s. 2389]]'
  ],
  maske: [
    'Balonu sıkarken hastanın göğsünü izleyin: verilen soluk göğsü kaldırmalı, ekspirasyonda göğüs yeniden inmelidir. [[K7 s. 2389]] KPR sırasında gereğinden sık ventilasyon kalp debisini azaltabileceğinden balonu sıkma hızı dolaşımla birlikte değerlendirilir. [[K7 s. 2390]]',
    'Maskeyle göğsü kaldıramıyorsanız hava yolunun konumunu ve maskenin yüze temasını gözden geçirin. [[K7 s. 2389]] Uygun temas sağlandığında bile pozitif basınçla mide şişmesi ve ardından aspirasyon olasılığı vardır. [[K7 s. 2384]]'
  ],
  boyun: [
    'Ön boyundan erişim için hedef, krikotiroid membranın orta hattıdır; diğer el trakeayı sabitlerken iğneli kateter buradan ilerletilir. [[K7 s. 2385]] [[K7 s. 2387]] Şırıngaya havanın kolay gelişi ilk konum kontrolüdür. [[K7 s. 2387]]',
    'İğne çıkarıldıktan sonra kateter ucu trakea lümeninde kalmalıdır; katetere takılan şırınga ile ikinci kez hava aspirasyonu bu nedenle yapılır. [[K7 s. 2387]] Basınçla yer değiştirmeyi önlemek için doğrulamayı cilde sabitleme izler. [[K7 s. 2385]]'
  ],
  jet: [
    'Yüksek basınçlı oksijen kaynağından çıkan gaz, düşük kompliyanslı hat üzerinden dar katetere ulaşır. [[K7 s. 2387–2388]] Jet ventilatörü ile basınç regülatörü inspirasyonu daha iyi denetlerken göğsün inişi ve oskültasyon ekspirasyonun yeterliliğini değerlendirmeye yardım eder. [[K7 s. 2388]]',
    'Halka devresinde körüklü hortum ve balon yüksek kompliyanslıdır; bu sistemi doğrudan 12 ya da 14 G katetere bağlamak gerekli ventilasyonu sağlayamaz. [[K7 s. 2387]] Kendiliğinden şişen balonun aynı dar katetere bağlanmasıyla da güvenilir soluk iletilemez. [[K7 s. 2387]]',
    'Bağlantılar sağlam olsa bile kateterin cilde sabitlenmesi gerekir: jet basıncı kateteri geriye itebilir. [[K7 s. 2385]] Ucun trakeadan çıkıp cilt altında kalması, sonraki gaz akımının masif subkutan amfizeme yol açmasına neden olabilir. [[K7 s. 2385]]'
  ],
  basi: [
    'Kurtarıcı omuzlarını elleri üzerine getirir ve dirseklerini düz tutar; böylece kuvveti yalnız kollarından değil, vücudunun üst bölümünün ağırlığından alır. [[K7 s. 2391]] Sternumu aşağı doğru bastırdıktan sonra gevşeme sırasında göğsün başlangıç konumuna dönmesine izin verir. [[K7 s. 2391]]',
    'Bası yerini seçerken ksifoid çıkıntı bir işaret noktasıdır; alttaki elin topuğu sternumun alt yarısına oturur. [[K7 s. 2391]] Üstteki el alttakinin üzerindedir ve kuvvet göğse elin topuğundan aktarılırken parmaklar göğse değmez. [[K7 s. 2391]]'
  ],
  solunum: [
    'Hava yolunu açınca hemen spontan solunumu değerlendirin; düzensiz agonal soluma gerçek bir solunum çabası olarak kabul edilmez. [[K7 s. 2389]] Hava yolu açık kaldığı hâlde spontan solunum yetersizse balon-maske ile destek verilir. [[K7 s. 2384]]',
    'İlk soluk göğsü kaldıramadığında verilen gazın akciğere ulaşmasını engelleyen bir neden arayın. [[K7 s. 2389]] Baş ve boyun konumunu düzeltmek, oral hava yolu kullanmak veya ağızda görülen yabancı cismi çıkarmak gerekebilir. [[K7 s. 2383]] [[K7 s. 2389]]',
    'İleri hava yolu yerleştirildiğinde ventilasyonun izleminde iki ayrı soruya yanıt aranır: tüpün yeri ekspirasyon sonu CO₂ ile doğrulanır, her soluğun etkisi ise göğsün hareketi ve ekspirasyon havası ile izlenir. [[K7 s. 2385]] [[K7 s. 2389]]'
  ],
  pompa: [
    'Bası sırasında kan kalbin doğrudan sıkışmasıyla ve göğüs içi basıncın yükselmesiyle ilerler. [[K7 s. 2390–2391]] Özellikle kısa süren KPR’de doğrudan kalbe iletilen kuvvet akımın oluşmasına daha fazla katkıda bulunur. [[K7 s. 2391]]',
    'Bası kaldırıldığında sternumun eski konumuna dönmesine izin verilmesi, kanın yeniden göğse ve kalbe gelebilmesini sağlar. [[K7 s. 2391]] Bu dönüş için çevrimin yarısı ayrıldığında bası ile gevşeme süreleri eşit olur. [[K7 s. 2391]]',
    'KPR uzadıkça kalp daha az kompliyan hâle gelir ve kanın ilerlemesinde göğüs içi basıncın katkısı büyür. [[K7 s. 2391]] Yorgunlukla değişebilen bası hızını gerçek zamanlı geri bildirimle izlemek uygulamanın niteliğini iyileştirebilir. [[K7 s. 2391]]'
  ],
  izlem: [
    'Entübe hastada ekspirasyon sonu CO₂ 10 mmHg üzerinde olduğunda ölçüm iyi kompresyonlarla uyumludur. [[K7 s. 2392]] Yirmi dakikayı aşan KPR’de düşük değerin olumsuz prognostik anlamı vardır, ancak tek başına resüsitasyonun sonlandırılmasını belirlemez. [[K7 s. 2392]]',
    'Kapnografta yeni bir yükseliş görüldüğünde zaman içindeki seyrine bakın: bikarbonat verilmesi geçici bir yükselme yapabilirken ani başlayıp devam eden yükseliş dolaşımın geri dönmesi lehinedir. [[K7 s. 2392]]',
    'Bası sırasında oluşan arter pulsasyonu yerine gevşeme sırasındaki diyastolik basıncı okuyun. [[K7 s. 2391–2392]] Bu basıncın 20 mmHg üzerinde olması yeterli basıları destekler; arterden ölçüm koroner perfüzyon basıncı hakkında dolaylı bilgi verir. [[K7 s. 2392]]',
    'Juguler ven örneğindeki santral venöz oksijen satürasyonunun %30 altında kalması kötü sonuçla ilişkilidir. [[K7 s. 2392]] Bu bulgu basıların etkinliğini ve verilen ilaçları tekrar değerlendirmek için bir işarettir. [[K7 s. 2392]]'
  ]
};
const rs02aSekil = (ad, baslik, aciklama) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs02a_${ad}">${RS02A_OKUMA[ad].map(m => '<p>' + m + '</p>').join('')}</div><p class="viz-cap" aria-live="polite">${aciklama}</p></div>`;
SAYFALAR['dersler/resus/02a'] = {
  grup:'dersler', eyebrow:'Resüsitasyon · Bölüm 2 · Ders 02a', baslik:'KPR: hava yolu, solunum ve dolaşım',
  lede:'Yanıtsız bir hastada ilk bası ne zaman yapılır? Hava yolu açıldıktan sonra hangi bulgular ventilasyonun, hangileri dolaşımın yeterliliğini gösterir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${RS02A_NAV.map(([id,ad]) => `<button type="button" data-scroll="rs02a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="rs02a-ilk"><h2>Arresti tanımak ve ilk basıya ulaşmak</h2>
<p class="intro">Yaşamsal organlara yeterince oksijen ya da kan ulaşmadığında, tam solunum veya dolaşım arrestini beklemeden kardiyopulmoner resüsitasyon (KPR) ve acil kardiyovasküler bakım düşünülür. [[K7 s. 2376–2377]]</p>
${rs02aSekil('ilk','Yanıtsız hastanın başında kim var?','İlk değerlendirme ve görev paylaşımı kurtarıcının eğitimine göre değişir. [[K7 s. 2377–2378]]')}
<p>K7, Amerikan Kalp Derneğinin 2020 yaklaşımını aktarır: dolaşım (C), hava yolu (A), solunum (B) ve defibrilasyon (D) birbirini tamamlar. [[K7 s. 2377]] 2010’dan itibaren ilk sırayı hava yolu ve solunuma veren ABC düzeninin yerini kompresyonla başlayan CAB almıştır. [[K7 s. 2380]]</p>
<p>Arrestte kalp ile beyne giden oksijeni en çok sınırlayan etken arter kanındaki oksijen içeriğinden çok bu organlara ulaşan kan akımıdır. [[K7 s. 2381–2382]] Yanıtsızlığı saptayın, acil yanıt sistemini harekete geçirin, defibrilatör isteyin ve hastayı sert bir yüzeye sırtüstü yatırın. [[K7 s. 2380–2382]]</p>
<div class="cols"><div class="card"><h3>Olayı gören kişi</h3><p>Sağlık eğitimi olmayan kişi yanıtsız hastada arrest varsayar ve nabız aramaz. [[K7 s. 2377]] [[K7 s. 2390]] İlk dakikalarda yalnız bası, bası ile ventilasyon kadar etkili olabilir. [[K7 s. 2377–2378]] Ağızdan maskeye ventilasyon yapacak ikinci bir kişi yoksa tek kurtarıcı basıları sürdürür. [[K7 s. 2378]]</p></div>
<div class="card"><h3>Sağlık çalışanı</h3><p>Nabzın varlığını 10 saniyeden kısa sürede değerlendirir ve nabızsız hastada soluk vermeden önce kompresyonlara başlar. [[K7 s. 2376]] [[K7 s. 2380]] Erişkin ve çocukta karotise, bebekte brakiyal ya da femoral artere bakar. [[K7 s. 2390]]</p></div></div>
<p>Acil kardiyak bakımın bütünü yaklaşan olayı tanıma, yardım sistemini etkinleştirme, temel yaşam desteği, defibrilasyon, ventilasyon ve ilaç tedavisini kapsar. [[K7 s. 2378]] Temel yaşam desteği özel donanım gerektirmezken ileri kardiyak yaşam desteği özel araç ve ilaçları da içerir. [[K7 s. 2381]]</p>
</section>

<section class="wrap blk ders-sec" id="rs02a-ritim"><h2>Monitör bağlandığında ritim neyi değiştirir?</h2>
<p class="intro">Periferik perfüzyonun yetersizliği göğüs basısını başlatır; ritim tanısı ilaç seçimini ve gerektiğinde şok enerjisini yönlendirir. [[K7 s. 2390]]</p>
${rs02aSekil('ritim','İki ritim, iki dakikalık KPR döngüsü','Her iki dalda da KPR döngüsünden sonra ritim yeniden değerlendirilir. [[K7 s. 2379–2380]]')}
<p>Monitör veya defibrilatör bağlanırken elektrotların yerini ve ciltle temasını kontrol edin. [[K7 s. 2379]] Nabızsız ventriküler taşikardi (VT) ve ventriküler fibrilasyon (VF) şok dalına, nabızsız elektriksel aktivite ve asistoli doğrudan KPR dalına girer. [[K7 s. 2379–2380]] Kitabın genel şeması prekordiyal yumruğu yalnız hemen defibrilasyon olanağı bulunmadığı durum için anar. [[K7 s. 2379]]</p>
<ul>
<li><b>Şoklanabilir ritim.</b> Bir şoktan sonra iki dakika KPR uygulayıp ritmi yeniden değerlendirin. [[K7 s. 2380]] Yetkin uygulayıcı için bifazik akım tercih edilir; basıların niteliği ve kesintisizliği önceliklidir, son bası ile şok arasındaki süre olabildiğince kısa tutulur. [[K7 s. 2378]] VF’de sağkalımın en önemli belirleyicisi kollaps ile şok arasındaki süredir. [[K7 s. 2377]] Hastane ve ayaktan bakım birimlerinde VF’ye erken şok verilebilmesi önemlidir; kitap şoksuz geçen her dakikada sağkalım şansının %7–10 azaldığını bildirir. [[K7 s. 2377]]</li>
<li><b>İlaç zamanı.</b> İlk şoklara dirençli VF/VT’de adrenalin 1 mg IV, 3–5 dakikada bir verilir; şoklanamayan ritimde ilk doz mümkün olan en erken zamanda verilir. [[K7 s. 2379–2381]] Dirençli VF/VT’de amiodaron veya lidokain düşünülebilir. [[K7 s. 2380–2381]] Vazopressinin tek başına veya adrenalinle verilmesi standart doz adrenaline üstünlük sağlamaz. [[K7 s. 2381]]</li>
<li><b>Döngü içindeki işler.</b> Hava yolunu yerleştirin, dalga biçimli kapnografiyle doğrulayın, sabitleyin ve damar yolunun çalıştığını kontrol edin. [[K7 s. 2379–2380]] Her döngüde geri döndürülebilir nedenleri arayıp tedavi edin. [[K7 s. 2379–2380]] Çocukta ve erişkinde IV kanülasyon güçse intraosseöz yol acil erişim sağlayabilir. [[K7 s. 2377]]</li>
</ul>
<details class="card"><summary>Kitabın bölüm girişinde değindiği diğer yollar ve göstergeler</summary>
<p>K7, erişkinde endotrakeal tüpün ucunu geçen kateterle lidokain, adrenalin, atropin, nalokson ve vazopressin verilebildiğini, sodyum bikarbonatın bu yolla verilmediğini belirtir. [[K7 s. 2377]] Bu yol için aktardığı miktar IV dozun 2–2,5 katıdır ve ilaç 5–10 mL serum fizyolojik ya da distile suyla seyreltilir. [[K7 s. 2377]]</p><p>Arteriyel hiperkapni dokularda hücre içi asidoza yol açar; CO₂, bikarbonatın aksine hücre zarlarını ve kan-beyin bariyerini kolayca geçer. [[K7 s. 2377]] Uyarı dikenini izleyen geniş QRS elektriksel yakalamayı gösterir; mekanik yakalama nabız veya kan basıncındaki düzelmeyle doğrulanır. [[K7 s. 2377]]</p></details>
<p>Ekstrakorporeal membran oksijenasyonu ile KPR (E-KPR) daha erişilebilir hâle gelmiştir; rutin kullanım önerilmez, ancak geri döndürülebilir bir neden varsa düşünülebilir. [[K7 s. 2381]] Yatak başı ultrason isteğe bağlıdır; yetkin kişi uygulamalı ve inceleme alışılmış resüsitasyon düzenini aksatmamalıdır. [[K7 s. 2381]] Ultrason kullanımının bası kesintilerini artırdığı bulunmuştur. [[K7 s. 2381]]</p>
</section>

<section class="wrap blk ders-sec" id="rs02a-aciklik"><h2>Dil, epiglot veya yabancı cisim hava yolunu kapatıyorsa</h2>
<p class="intro">Basılara başladıktan sonra hava yolunu değerlendirin; bilinç kaybıyla çene altı kas tonusu azalabilir ve dil ya da epiglot geriye düşebilir. [[K7 s. 2382–2383]]</p>
${rs02aSekil('cene','Çeneyi öne itme','Servikal yaralanma olasılığında mandibula köşeleri boyna hiperekstansiyon yaptırmadan kaldırılır. [[K7 s. 2383]]')}
<p>Servikal instabilite bulgusu yoksa ilk manevra başı geriye eğip çeneyi kaldırmaktır. [[K7 s. 2382]] Bir elin ayası alın üzerinden başı geriye eğerken diğer elin parmakları çeneyi kaldırır. [[K7 s. 2382]] Çene itme daha etkili olabilir: kurtarıcı başın iki yanında mandibula köşelerini iki eliyle kavrayıp öne kaldırır. [[K7 s. 2382–2383]]</p>
<div class="cols"><div class="card"><h3>Ağızda görülen engel</h3><p>Bilinci kapalı hastanın ağzında görülen kusmuk veya yabancı cisim çıkarılır. [[K7 s. 2383]] K7, bilinci açık kişide ya da görülen cisim parmakla çıkarılamadığında Heimlich manevrasını tarif eder. [[K7 s. 2383]]</p></div>
<div class="card"><h3>Karından itme</h3><p>Ayakta veya yatan kişide eller göbeğin hemen üstüne, ksifoidin belirgin altına konur. [[K7 s. 2383]] Hızlı yukarı itiş diyaframı yükseltir; akciğerden çıkan hava yabancı cismi yerinden oynatır ve manevranın tekrarı gerekebilir. [[K7 s. 2383]]</p></div></div>
<p>Kaburga kırığı, iç organ yaralanması ve regürjitasyonla aspirasyon abdominal itmenin komplikasyonlarıdır. [[K7 s. 2383]] Bebekte yabancı cisim için sırta vuruşları göğse itmeler izler; K7 tablosu çocuk ve erişkinde Heimlich manevrasını listeler. [[K7 s. 2383–2384]]</p>
<p>İlgili dersler · <a href="#/dersler/klinik/02a">Hava yolu değerlendirmesi ve maske ventilasyonu</a> · <a href="#/dersler/resus/01b">Travmada servikal omurga</a></p>
</section>

<section class="wrap blk ders-sec" id="rs02a-soluk"><h2>Hava yolunu açtıktan sonra solunumu değerlendirin</h2>
<p class="intro">Hava yolu açılır açılmaz göğüs hareketi, solunum sesi ve hava akımını arayın; üçünün de yokluğu apneyi destekler, agonal soluma ise arrestte sık görülür. [[K7 s. 2389]]</p>
${rs02aSekil('maske','Balondan yüz maskesine','Başarı, göğsün kalkıp inmesi ve ekspirasyonda çıkan havanın duyulup hissedilmesiyle anlaşılır. [[K7 s. 2389]]')}
<p>Apnede balon ve maske hazırsa kurtarıcı solunumu başlatın; varsa ek oksijen kullanın, tercihen %100 oksijen verin. [[K7 s. 2389]] Hastane içinde kurtarıcının ağzını kullanmasını gerektirmeyen araçlara her yerde hemen erişilebilmelidir. [[K7 s. 2389]]</p>
${rs02aSekil('solunum','Soluk denemesinde ne gördünüz?','Hava yolu açıldıktan sonra solunum değerlendirilir ve soluk iletilemiyorsa tıkanıklık yeniden araştırılır. [[K7 s. 2389]]')}
<ul><li><b>İlk soluklar.</b> Kitabın apne anlatımında başlangıçta iki yavaş soluk verilir; her biri erişkinde 2 saniye, bebek ve çocukta 1–1,5 saniye sürer. [[K7 s. 2389]] Soluk iletilemiyorsa baş ve boynun konumunu yeniden değerlendirin, gerekirse oral hava yolu kullanın ve yabancı cisim olup olmadığına bakın. [[K7 s. 2389]] Hasta maske ile ventile edilemiyorsa hava yolunu yeniden açmak veya maskenin sızdırmazlığını artırmak çoğu zaman yeterlidir. [[K7 s. 2389]]</li>
<li><b>Yardımcı ventilasyon.</b> Hava yolu açık ancak solunum yetersizse balon-maskeyle her solukta akciğerlerin şiştiğini izleyin. [[K7 s. 2384]] Kitap burada kalbin ön yükü üzerindeki olumsuz etkiyi sınırlamak için küçük tidal hacim, 0,5–1 saniyelik inspirasyon ve yaklaşık 10 soluk/dk tarif eder. [[K7 s. 2384]] İki kurtarıcıyla KPR anlatımında ventilasyon basılar sırasında sağlanabiliyorsa basılara ara verilmemesi belirtilir. [[K7 s. 2384]]</li>
<li><b>Hava yolu güvencesi.</b> Erişkinde kurtarıcı soluk için 500–600 mL tidal hacim verilir; ileri hava yolu yoksa 30 basıya iki soluk düşer. [[K7 s. 2389]] Entübasyon sonrasında yüksek konsantrasyonda oksijen verilebilir; aşırı ventilasyon arrest sırasında kalp debisini azaltabilir. [[K7 s. 2390]]</li></ul>
<aside class="note"><b>K7’de ventilasyon hızlarını bağlamıyla okuyun.</b> Tablo 55–2 erişkin için 6 soluk/dk, trakeal tüp dipnotunda ise 8–10 soluk/dk verir. [[K7 s. 2384]] Balon-maske paragrafındaki yaklaşık 10 soluk/dk ile solunum bölümündeki güvenceye alınmış hava yolu için 6 soluk/dk aynı hız değildir. [[K7 s. 2384]] [[K7 s. 2389–2390]] Nabzı veya kan basıncı yeterli olanlarda metin erişkin ve 8 yaşından büyük çocuk için 6, bebek ve 8 yaşından küçük çocuk için 20–30 soluk/dk bildirir. [[K7 s. 2390]]</aside>
<aside class="note plain"><b>Atlas notu.</b> Kitap güvenceye alınmış hava yolunda erişkine 6 soluk/dk ve apnede soluk başına 2 saniye verir. Güncel AHA 2020 ve ERC 2021 kılavuzları ileri hava yolu varken 6 saniyede bir soluk (10/dk) ve yaklaşık 1 saniyelik soluk önerir.</aside>
<p>Küçük tidal hacimle bile pozitif basınçlı maske ventilasyonu mideyi şişirebilir; regürjitasyon ve aspirasyon gelişebilir. [[K7 s. 2384]] Krikoid bası bu amaçla düşünülebilse de etkinliğini destekleyen veri bulunmadığından yazarlar rutin kullanımını önermez. [[K7 s. 2389]]</p>
<h3>İleri hava yoluna ne zaman geçilir?</h3>
<p>Seçim, ekibin becerisine ve yerleştirme sırasında basıların ne kadar aksayacağına bağlıdır; balon-maske ile ileri hava yolunu karşılaştıran çalışmalar tutarlı bir üstünlük göstermemiştir. [[K7 s. 2384]] En uygun zaman bilinmese de yetkin uygulayıcı koşullar elverdiğinde endotrakeal tüp (ETT), bu mümkün değilse alternatif hava yolu yerleştirir. [[K7 s. 2384]] [[K7 s. 2389]]</p>
<p>Çeneyi öne itmek hava yolunu açık tutuyorsa entübasyonu beklerken bası ve ventilasyonu geciktirmeyin; girişim KPR sürerken ya da nabız kontrolü sırasında yapılabilir. [[K7 s. 2389]] İleri hava yolu için bası kesintisi ve entübasyon denemesi için ventilasyon kesintisi 10 saniyeyi aşmamalıdır. [[K7 s. 2384]] [[K7 s. 2389–2390]]</p>
<ul><li><b>Araç seçimi.</b> K7 özofageal-trakeal Combitube, laringeal maske, faringotrakeal lümenli hava yolu, King laringeal tüp ve kaflı orofaringeal hava yolunu sıralar. [[K7 s. 2384]] Hastane içi arrestte laringeal maskenin giderek daha fazla tercih edildiğini bildirir. [[K7 s. 2384]] <a href="#/dersler/klinik/02b">Supraglottik araçlar ve laringoskoplar</a></li>
<li><b>Doğrulama.</b> ETT yerleştirildiğinde ekspirasyon sonu CO₂ göstergesi, kapnometre veya kapnograf kullanın; tercih sürekli nicel dalga biçimli kapnografidir. [[K7 s. 2378]] [[K7 s. 2385]] Bu araçlar oskültasyon gibi klinik kontrolleri tamamlar. [[K7 s. 2385]]</li>
<li><b>Transport.</b> Yerleşimi doğrulanan hava yolunu bağ veya bantla özenle sabitleyin; kitap taşıma sırasında hava yollarının %25’e varan oranda yer değiştirebildiğini bildirir. [[K7 s. 2385]]</li></ul>
<p>Fizyolojik ölü boşluk/tidal hacim oranı karbondioksit uzaklaştırma etkinliğini yansıtır; KPR sırasında düşük pulmoner akım ve yüksek alveol basınçları bu oranı artırır. [[K7 s. 2390]] Dolaşım döndüğünde periferde biriken karbondioksit akciğere taşınır; dakika ventilasyonunu %50–100 artırmak gerekebilir. [[K7 s. 2390]] <a href="#/dersler/fizyoloji/11">Ventilasyon ve ölü boşluk</a></p></section>
`
};
SAYFALAR['dersler/resus/02a'].html += `
<section class="wrap blk ders-sec" id="rs02a-jet"><h2>Ön boyundan hava yolu ve jet ventilasyon</h2>
<p class="intro">Olağan manevralarla giderilemeyen tıkanıklıkta, ağır yüz travmasında entübasyon olanaksızsa veya servikal travmada tekrarlanan denemeler sakıncalıysa krikotirotomi ya da trakeotomi gerekebilir. [[K7 s. 2385]]</p>
${rs02aSekil('boyun','Krikotiroid membranın orta hattını bulun','Geniş bir intravenöz kateter veya bu amaç için üretilmiş kanül, krikotiroid membranın orta hattından trakeaya geçirilir. [[K7 s. 2385]]')}
<ol class="iskelet"><li><b>Yer ve ilk doğrulama.</b> Krikotiroid membranı belirleyin; bir elle trakeayı sabit tutarken diğer elle orta hattan girin. [[K7 s. 2387]] İğne üzerinden geçirilen 14 G kateter örneğinde havanın kolayca aspire edilmesi lümen içinde olunduğunu gösterir. [[K7 s. 2387]]</li>
<li><b>Kateterin konumu.</b> Kateteri ilerletip iğneyi çıkarın; şırıngayı şimdi katetere takın ve ucun trakeada kaldığını yeniden hava aspire ederek doğrulayın. [[K7 s. 2387]] Kateteri cilde sağlam sabitleyin; jet basıncı kateteri trakeadan çıkarabilir ve uç cilt altında kalırsa masif subkutan amfizem gelişebilir. [[K7 s. 2385]]</li>
<li><b>Basınç kaynağı.</b> Kaynak metin, 12 veya 14 G kateterden yeterli akım sağlamak için 50 psi itici basınç bildirir. [[K7 s. 2385]] Duvar oksijeni, oksijen tüpü veya anestezi cihazının taze gaz çıkışı yüksek basınç kaynağı olarak tarif edilir. [[K7 s. 2387]]</li>
<li><b>Akımı denetleme.</b> Elle çalışan jet enjektörü ya da anestezi cihazının oksijen flaş valfi inspirasyonu yönetir; basınç regülatörü barotravma riskini azaltır. [[K7 s. 2387]] Jet ventilatörüyle regülatörün birlikte kullanılması inspirasyon döngüsünün kontrolünü iyileştirir. [[K7 s. 2388]]</li></ol>
${rs02aSekil('jet','Jet sisteminde akım nerede kaybolur?','Dar kateterden ventilasyon yüksek basınç, düşük kompliyans ve sağlam bağlantı gerektirir. [[K7 s. 2385]] [[K7 s. 2387]]')}
<p>Seçilen sistem hemen kullanılabilir olmalı, bağlantıları sağlam ve hortumu düşük kompliyanslı olmalıdır. [[K7 s. 2376]] Yüksek kompliyanslı körüklü hortum ile solunum balonu içeren halka sistemini 12 veya 14 G katetere doğrudan bağlamak yeterli ventilasyon sağlamaz. [[K7 s. 2387]] Aynı kateterle kendiliğinden şişen resüsitasyon balonu da güvenilir değildir. [[K7 s. 2387]]</p>
<p>Kitabın ameliyathane dışında veya jet ventilatörü bulunmadığında tarif ettiği bağlantıda 7,0 numara ETT konnektörü, 3 mL şırınga ve 14 G kateter kullanılır. [[K7 s. 2388]] Ventilasyonun, özellikle ekspirasyonun yeterliliğini göğüs duvarının hareketi ve solunum sesleriyle izleyin. [[K7 s. 2388]]</p>
<div class="cols"><div class="card"><h3>Akut komplikasyonlar</h3><p>Pnömotoraks, subkutan veya mediastinal amfizem, kanama, özofagus ponksiyonu, aspirasyon ve solunumsal asidoz gelişebilir. [[K7 s. 2388]]</p></div><div class="card"><h3>Geç etkiler ve sınırlar</h3><p>Trakeomalazi, subglottik stenoz ve ses teli değişiklikleri geç komplikasyonlardır. [[K7 s. 2388]] Krikotirotomi genellikle 10 yaşından küçük çocuklara önerilmez. [[K7 s. 2388]] Oksijenasyon yeniden sağlandıktan sonra trakeotomi daha kontrollü koşullarda açılabilir. [[K7 s. 2389]]</p></div></div>
<p>İlgili ders · <a href="#/dersler/klinik/02d">Cerrahi hava yolu ve zor hava yolu yönetimi</a></p></section>

<section class="wrap blk ders-sec" id="rs02a-basi"><h2>Göğüs basısında kuvvet, derinlik ve gevşeme</h2>
<p class="intro">Nabız yoksa veya hasta ağır hipotansifse dış göğüs basılarıyla dolaşımı destekleyin; ilaçları ve uygun ritimde defibrilasyonu bu desteğe ekleyin. [[K7 s. 2390]]</p>
${rs02aSekil('pompa','Bir bası çevriminde kan nereye gider?','Kalp ve beyin perfüzyonu için bası ile gevşemeye eşit süre ayrılır. [[K7 s. 2391]]')}
<p>Bası kanı iki yoldan ilerletir: kalbin doğrudan sıkışması kardiyak pompayı, göğüs içi basıncın yükselmesi torasik pompayı oluşturur. [[K7 s. 2390–2391]] Kısa KPR’de kardiyak pompa baskındır; KPR uzadıkça kalbin kompliyansı azalır ve torasik pompanın katkısı artar. [[K7 s. 2391]]</p>
${rs02aSekil('basi','Ellerin yeri ve kuvvetin yönü','Üst vücudun ağırlığı düz kollarla sternuma dik aktarılır. [[K7 s. 2391]]')}
<p>Erişkinde ksifoidi belirleyip bir elin topuğunu sternumun alt yarısına, öbür eli onun üzerine yerleştirin. [[K7 s. 2391]] Parmaklar kenetli ya da uzatılmış olabilir, ancak göğse temas etmemelidir. [[K7 s. 2391]] Omuzlar ellerin tam üzerinde, dirsekler kilitli ve kollar düzken üst gövdenin ağırlığıyla dik basın; sonra sternumun başlangıç konumuna dönmesine izin verin. [[K7 s. 2391]]</p>
<h3>Yaşa göre K7’nin temel yaşam desteği karşılaştırması</h3>
<div class="rs02a-yas">
<article class="card"><h4>Bebek · 1–12 ay</h4>
<p><b>Yer ve yöntem.</b> Tablo iki veya üç parmakla basıyı ya da göğsü ellerle sarıp başparmaklarla basmayı tarif eder. [[K7 s. 2384]] Metindeki iki parmak tekniğinde orta ve yüzük parmakları meme başı çizgisinin bir parmak eni altında sternuma yerleşir. [[K7 s. 2391]]</p>
<p><b>Derinlik ve ritim.</b> K7, ½–1 inç (1,5–2,5 cm) derinlik, dakikada 100’ün üzerinde bası ve 30 basıya iki soluk bildirir. [[K7 s. 2391]] Tabloda brakiyal nabız ve 20–30 soluk/dk yer alır. [[K7 s. 2384]]</p></article>
<article class="card"><h4>Çocuk · 12 aydan büyük</h4>
<p><b>Yer ve yöntem.</b> Tablo bir elin topuğuyla basıyı ve nabız için karotis kontrolünü gösterir. [[K7 s. 2384]] Metinde bası derinliği 1–1,5 inç (2–4 cm) olarak verilir. [[K7 s. 2391]]</p>
<p><b>Ritim.</b> Çocuk sütununda 100 bası/dk, 30:2 bası/soluk oranı ve 20–30 soluk/dk bulunur. [[K7 s. 2384]] Nabzı yeterli çocuk için metindeki solunum hızı ayrıca yaşa göre ayrılır. [[K7 s. 2390]]</p></article>
<article class="card"><h4>Erişkin</h4>
<p><b>Yer ve yöntem.</b> Üst üste yerleştirilen ellerle sternum yaklaşık 2 inç (5 cm) çöktürülür; karotis nabzı değerlendirilir. [[K7 s. 2390–2391]]</p>
<p><b>Ritim.</b> Tek veya iki kurtarıcıyla her 30 basıdan sonra verilen iki soluğa toplam 3–4 saniye ayrılır. [[K7 s. 2376]] Kitabın ana kavramları ve temel yaşam desteği tablosu 100–120 bası/dk, dış kompresyon paragrafı ise 100 bası/dk bildirir. [[K7 s. 2376]] [[K7 s. 2384]] [[K7 s. 2391]]</p></article></div>
<aside class="note plain"><b>Atlas notu.</b> Kitap bebekte 1,5–2,5 cm, çocukta 2–4 cm bası derinliği verir. Güncel kılavuzlar göğüs ön-arka çapının en az üçte birini (bebekte yaklaşık 4 cm, çocukta yaklaşık 5 cm) ve tüm yaşlarda 100–120/dk hızı önerir.</aside>
<p>Kurtarıcı yoruldukça bası hızı önemli ölçüde değişebilir; metronom, sözlü uyarı veya gerçek zamanlı görsel-işitsel geri bildirim uygulamayı ve sağkalımı iyileştirebilir. [[K7 s. 2391]] Yenidoğanın resüsitasyonu ayrı ele alınır. [[K7 s. 2381]] <a href="#/dersler/klinik/18e">Fetal ve yenidoğan resüsitasyonu</a></p>
</section>

<section class="wrap blk ders-sec" id="rs02a-izlem"><h2>Basılar perfüzyon sağlıyor mu?</h2>
<p class="intro">Bası sırasında hissedilen arter pulsasyonu tek başına basının kalitesini göstermez; basılardan bağımsız, spontan pulsasyon ise spontan dolaşımın geri dönüşünü (ROSC) düşündürür. [[K7 s. 2391–2392]]</p>
<table class="tbl"><thead><tr><th>İzlenen bulgu</th><th>K7’deki yorumu</th></tr></thead><tbody>
<tr><td>Ekspirasyon sonu CO₂</td><td>&gt; 10 mmHg iyi basılarla uyumludur. KPR 20 dakikayı aştığında &lt; 10 mmHg dolaşımın geri dönme olasılığının azaldığını düşündürür. [[K7 s. 2392]]</td></tr>
<tr><td>Arter basıncı</td><td>Gevşemede diyastolik basıncın &gt; 20 mmHg olması yeterli basıları destekler. [[K7 s. 2392]]</td></tr>
<tr><td>Juguler santral venöz satürasyon</td><td>&lt; %30 ise basıların ve ilaç desteğinin yeterliliği yeniden değerlendirilir. [[K7 s. 2392]]</td></tr>
</tbody></table>
${rs02aSekil('izlem','Kapnogramda yükseliş ne kadar sürüyor?','Ekspirasyon sonu CO₂, arter diyastolik basıncı ve santral venöz satürasyon bası yeterliliğinin dolaylı göstergeleridir. [[K7 s. 2391–2392]]')}
<p>K7, önceki kılavuzların resüsitasyonu fizyolojik hedeflere göre ayarlamakla sonuçların iyileşmediği yönündeki görüşünü aktarır; yine de izlem, KPR kalitesini değerlendirmeye ve dolaşımın dönüşünü tanımaya yardım eder. [[K7 s. 2380]] Kitabın “on ve katları” hatırlatıcısında nabız kontrolü ve hava yolunu yerleştirip sabitleme için ayrı ayrı 10 saniyeden kısa süre hedeflenir. [[K7 s. 2380]]</p>
<ul><li><b>Ekspirasyon sonu karbondioksit basıncı (P<sub>ET</sub>CO₂).</b> Entübe hastada 10 mmHg üzeri iyi basılarla uyumludur; 20 dakikayı aşan KPR’de 10 mmHg altı, dolaşımın dönme olasılığının düşük olmasıyla ilişkilidir. [[K7 s. 2392]] Kılavuz, entübe hastada 20 dakikadan sonra 10 mmHg’nin üzerine çıkılamamasını ROSC olasılığının azalmasıyla ilişkilendirir. [[K7 s. 2381]] Bikarbonat sonrasında geçici bir yükselme görülebilir; ani ve kalıcı yükseliş ROSC lehinedir. [[K7 s. 2392]]</li>
<li><b>Diyastolik arter basıncı.</b> Koroner perfüzyon basıncı, aortun diyastolik basıncı ile sağ atriyumun diyastolik basıncı arasındaki farktır. [[K7 s. 2392]] Radyal, brakiyal veya femoral arterden ölçülen diyastolik basınç bu fark hakkında fikir verir; gevşeme fazında 20 mmHg üzeri yeterli basıyı destekler. [[K7 s. 2391–2392]]</li>
<li><b>Santral venöz oksijen satürasyonu (ScvO₂).</b> Hedef %30’un üzeridir; juguler vende %30 altı kötü sonuçla ilişkilidir. [[K7 s. 2381]] [[K7 s. 2392]] Böyle bir değer gördüğünüzde bası tekniğini iyileştirmeyi ve ilaç desteğini gözden geçirmeyi düşünün. [[K7 s. 2392]]</li></ul>
<p>Entübe olmayan hastada KPR’yi sonlandırma kararına yardımcı olacak belirli bir P<sub>ET</sub>CO₂ eşiği kullanılmamalıdır. [[K7 s. 2381]] Entübe hastada da bu üç fizyolojik ölçümden hiçbiri tek başına KPR’yi sonlandırma kararı verdirmez. [[K7 s. 2392]]</p></section>

<section class="wrap blk ders-sec" id="rs02a-p1"><h2>Part I · Çoklu doğru/yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div data-viz="mtf" data-q="rs02a-1"></div><div data-viz="mtf" data-q="rs02a-2"></div><div data-viz="mtf" data-q="rs02a-3"></div></section>
<section class="wrap blk ders-sec" id="rs02a-p2"><h2>Part II · SOE 4 · Resüsitasyon ve acil tıp</h2>
<div class="card soe-soru"><h3>Sözlü açılışı</h3><p>Önünüzde bir erişkin yere yığılıyor ve seslenmeye yanıt vermiyor. [[K7 s. 2380]] Nabız alamadınız. İlk müdahalenizi, ekibe vereceğiniz görevleri ve basıların etkisini nasıl izleyeceğinizi anlatın.</p></div>
<ol class="iskelet"><li>Yanıtsızlığı tanıyın, yardım ve defibrilatör isteyin, nabız kontrolünü 10 saniyenin altında tamamlayın. [[K7 s. 2380]]</li>
<li>Sert yüzeyde sırtüstü hastada basıyla başlayın; sternumun alt yarısını yaklaşık 5 cm bastırın ve tam gevşemeye izin verin. [[K7 s. 2382]] [[K7 s. 2391]]</li>
<li>Hava yolunu açın, agonal solumayı etkili solunumdan ayırın ve ileri hava yolu yokken 30:2 uygulayın. [[K7 s. 2382–2383]] [[K7 s. 2389]]</li>
<li>Monitörde şoklanabilir ritim varsa bir şok verin, iki dakika KPR’ye dönün; asistoli ve nabızsız elektriksel aktivitede doğrudan KPR’yi sürdürün. [[K7 s. 2380]]</li>
<li>Entübasyon basıları geciktirmesin; tüpü dalga biçimli kapnografiyle doğrulayın ve sabitleyin. [[K7 s. 2385]] [[K7 s. 2389]]</li>
<li>KPR kalitesini kapnografi, diyastolik arter basıncı ve ScvO₂ ile birlikte değerlendirin; dolaşımın dönüşünü düşündüren kalıcı CO₂ yükselişini arayın. [[K7 s. 2391–2392]]</li></ol>
<p class="note"><b>Çizin/Anlatın.</b> Ritim kontrolünde iki dal çizin. Her dalda ilk müdahaleyi, yeniden ritme bakacağınız noktayı ve basılar sürerken yapılacak işleri işaretleyin. [[K7 s. 2379–2380]]</p>
<h3>Olası ek sorular</h3><ul><li>Servikal yaralanma olasılığı hava yolunu açma manevranızı nasıl değiştirir?</li><li>Jet ventilasyonda neden düşük kompliyanslı hortum gerekir?</li><li>Bikarbonat sonrası kısa CO₂ yükselişini hangi bulgudan ayırırsınız?</li></ul></section>
<section class="wrap blk ders-sec" id="rs02a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Nabızsız hastada dolaşım desteğini hava yolu girişiminden önce başlatın. [[K7 s. 2376]]</li>
<li>Göğsün hem yükselmesini hem inmesini izleyin ve ekspirasyon havasını kontrol edin. [[K7 s. 2389]]</li>
<li>Entübasyon sırasında kesintiyi sınırlayın ve yerleşimi sürekli dalga biçimli kapnografiyle doğrulayın. [[K7 s. 2384–2385]]</li>
<li>Jet ventilasyonda basınç kaynağı, hortum ve kateterin sabitliği birlikte önem taşır. [[K7 s. 2385]] [[K7 s. 2387]]</li>
<li>Bası ve gevşemeye çevrimin yarısını ayırın. [[K7 s. 2391]]</li>
<li>Perfüzyon göstergelerini birlikte yorumlayın; düşük bir değer tek başına sonlandırma ölçütü oluşturmaz. [[K7 s. 2392]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="02a"></div><nav class="ders-gec"><a href="#/dersler/resus/01c">← Yanıklar ve travma bakımında yeni yaklaşımlar</a><a href="#/dersler/resus/02b">Sonraki: Defibrilasyon ve resüsitasyon ilaçları →</a></nav></section>`;
