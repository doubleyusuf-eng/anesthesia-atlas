VERI.sorular = VERI.sorular || {};
const YB05C_SEMA = {
  cevrim: [
    ['Zaman','İnspirasyon başlar','Ayarlanan süre dolar','Ekspirasyon başlar','Akım sabitse inspirasyon süresini uzatmak verilen hacmi artırır, çünkü hacim akım ile sürenin çarpımıdır. [[K7 s. 2533]]'],
    ['Hacim','Hacim birikir','Hedef hacme ulaşılır','Ekspirasyon başlar','Hedef hacme ulaşılması beklenir, ancak daha önce güvenlik basıncı aşılırsa bu soluk daha küçük hacimle sonlanır. [[K7 s. 2533]]'],
    ['Basınç','Devre basıncı yükselir','Eşik basınca ulaşılır','Ekspirasyon başlar','Belirgin bir kaçak basıncın eşiğe yükselmesini ve çevrimi engelleyebilir, ani direnç artışı ise eşiğe erken ulaştırıp hacmi azaltır. [[K7 s. 2533]]'],
    ['Akım','İnspiratuvar akım azalır','Genellikle tepenin %25’i','Ekspirasyon başlar','Burada değişen büyüklük akımdır, ventilatör akımın azalışını izlerken inspirasyon basıncını seçilen düzeyde tutar. [[K7 s. 2534]]']
  ],
  frekans: [
    ['Pozitif basınç','Küçük mekanik soluk','60–120 soluk/dk','Küçük tidal hacim','Sıklık artırılırken konvansiyonel mekanik soluğun küçük bir hacmi kullanılır, osilasyondaki gibi pistonla ileri geri hareket oluşturulmaz. [[K7 s. 2534]]'],
    ['Jet','Yüksek basınçlı gaz darbesi','120–600 darbe/dk','Çevre gazın sürüklenmesi','Kanülden çıkan jetin çevreden çektiği gaz da verilen hacme katılabilir, bu yüzden enjektör yakınında ölçülen basınç yanıltıcı olabilir. [[K7 s. 2534–2535]]'],
    ['Osilasyon','Piston hareketi','180–3000 çevrim/dk','Gaz ileri ve geri gider','Yüksek frekanslı osilasyonda gaz hareketinin iki yönü vardır, bu yöntemde de tidal hacim anatomik ölü boşluğu aşmayabilir. [[K7 s. 2534]]']
  ],
  havayolu: [
    ['Öncesi','Hava yolu refleksleri aktif','Topikal anestezi ve sedasyon','Gerekirse hipnotikten sonra blok','Entübasyon için ilaç seçerken hastanın bilincini, direnç gösterip göstermediğini ve hava yolu reflekslerinin sürüp sürmediğini değerlendirin. [[K7 s. 2536]]'],
    ['Geçiş','Entübasyon ve pozitif basınç','Venöz dönüş değişebilir','Ritim ve kan basıncını izleyin','Hava yolunun uyarılması ve ilaçların etkisi, pozitif basıncın venöz dönüşü azaltmasıyla aynı dönemde ortaya çıkabilir. [[K7 s. 2536]]'],
    ['Uzayan destek','Beklenen süre >2 hafta','Erken trakeostomiyi değerlendirin','Kaflı tüple uzun süreli destek','Uzun süreli tüp gereksinimi baştan belliyse subglottik stenoz gelişmesini beklemeden trakeostomi düşünülebilir. [[K7 s. 2536]]']
  ],
  destek: [
    ['Tam','CMV / AC / PCV','6 mL/kg · 10–14/dk','PEEP 5–10 cmH₂O','Desteğin tamamı cihazdan gelirken başlangıç hacmi ve frekansı, yüksek tepe basıncı ve akciğerin aşırı genişlemesi olasılığını azaltacak biçimde seçilir. [[K7 s. 2536]]'],
    ['Kısmi','SIMV <8 zorunlu soluk/dk','Spontan solukta ek direnç','Gerekirse basınç desteği','Zorunlu soluklar azaldığında hastanın tüp ve istem valfine karşı yaptığı iş önem kazanır, inspirasyonda ek basınç bu yükü karşılayabilir. [[K7 s. 2537]]']
  ],
  alarm: [
    ['Plato ↑','Sabit tidal hacim','Plato basıncında artış','Kompliyans azalması olası','Aynı hacmi vermek için gereken plato basıncını önceki soluklarla karşılaştırın, yükselmesi akciğerin daha güç genişlediğini düşündürebilir. [[K7 s. 2538]]'],
    ['Plato ↑ / tansiyon ↓','Plato yükselirken hipotansiyon','Dinamik hiperinflasyon olasılığı','Ventilatörden ayırınca yanıt','Hava hapsiyle oluşan oto-PEEP dolaşımı etkileyebilir, ventilatörden ayırma bu mekanizmayı hızla tanımaya ve gidermeye yardımcı olabilir. [[K7 s. 2538]]'],
    ['Tepe ↑ / hacim ↓','Tepe basıncı yükselir','Ekshale hacim azalır','Sekresyon veya mukus tıkacı','Bu eşleşmede akıma karşı artan direnci düşünün, yetersiz sekresyon aspirasyonu ve büyük mukus tıkaçları bu örüntüyü oluşturabilir. [[K7 s. 2538]]'],
    ['Ani tepe ↑ / tansiyon ↓','Ani tepe basıncı artışı','Eşzamanlı ani hipotansiyon','Pnömotoraksı düşünün','Burada belirleyici ipucu basınç ve dolaşım değişikliklerinin aniden ve birlikte görülmesidir, bu birliktelik pnömotoraksı kuvvetle düşündürür. [[K7 s. 2538]]']
  ],
  hazirlik: [
    ['Neden','Ventilasyonu gerektiren süreç','Geri döndü mü, kontrol altında mı?','Ek solunum yüklerini değerlendirin','Temel hastalık düzelirken enfeksiyon, beslenme sorunu veya kullanılmamaya bağlı kas kaybı gibi etkenler ayırmayı hâlâ güçleştirebilir. [[K7 s. 2539]]'],
    ['Solunum','Yeterli oksijenasyon ve stabilite','Spontan solunumu değerlendirin','T-parçasında f / Vₜ','İndeks için mekanik soluğun ayarlanan hacmini değil, hasta kendiliğinden solurken ölçülen tidal hacmi litre cinsinden kullanın. [[K7 s. 2539–2540]]'],
    ['Hava yolu','Deneme tolere ediliyor','Refleks ve sekresyon temizliği','Ekstübasyonu değerlendirin','Ventilatör desteği geri çekildikten sonra hasta kendi hava yolunu açık tutabilmeli, koruyabilmeli ve sekresyonlarını temizleyebilmelidir. [[K7 s. 2539–2541]]']
  ],
  yontem: [
    ['SIMV','Zorunlu frekansı 1–2/dk azalt','Solunum sayısı ve kan gazı','2–4/dk ve yeterli oksijenasyon','Her basamakta hastaya zaman tanınır, kan gazı yeni ayarda en az 15–30 dakika geçtikten sonra kontrol edilebilir. [[K7 s. 2540–2541]]'],
    ['PSV','Desteği 2–3 cmH₂O azalt','Hacim, solunum sayısı, kan gazı','Destek 5–8 cmH₂O','Destek basıncı azalırken spontan tidal hacmin 4–6 mL/kg, frekansın dakikada 30 altında ve gaz değişiminin kabul edilebilir kalması hedeflenir. [[K7 s. 2541]]'],
    ['T-parçası','Mekanik soluğu kaldır','Yorulma ve dolaşım bulguları','Tolerans ve RSBI ile karar','Deneme sırasında ortaya çıkan yeni çekilmeler veya dolaşım bozukluğu, yalnız sayısal indekse bakarak desteğin kesilmesini engelleyen klinik bulgulardır. [[K7 s. 2541]]']
  ],
  titrasyon: [
    ['İletim','Ortalama hava yolu basıncı ↑','İntratorasik basınç ↑','Venöz dönüş azalabilir','Basıncın toraks içeriğine ne ölçüde iletileceği akciğer kompliyansına bağlıdır, düşük kompliyansta dolaşım üzerindeki bu etki daha sınırlıdır. [[K7 s. 2546]]'],
    ['Doluş','Sağ ventrikül hacmi ↑','Septum sola kayabilir','Sol ventrikül doluşu azalabilir','Aşırı gerilmiş alveollerin damar direncini artırması, sağ ventrikül üzerinden sol ventrikülün doluşunu ve kompliyansını da etkileyebilir. [[K7 s. 2546]]'],
    ['Titrasyon','PEEP artışı 2–5 cmH₂O','Oksijenasyon ve debiyi izle','Dokuya O₂ sunumunu değerlendir','Aynı arteriyel oksijenasyon kazancının dokuya yansıması debiye ve hemoglobine bağlıdır, bazı hastalarda sıvı veya inotrop desteği gerekir. [[K7 s. 2547]]']
  ],
  sekresyon: [
    ['Koyu sekresyon','Atelektazi ve hipoksemi','Bol, koyu sekresyon','Kateter / bronkoskopla aspirasyon','Sekresyonları gevşetmek yeterli olmadığında, yoğun sekresyona eşlik eden hipoksemi ve atelektazi hava yolunun doğrudan temizlenmesini gerektirebilir. [[K7 s. 2547–2548]]'],
    ['Retansiyon yok','Atelektazi','Sekresyon retansiyonu yok','Kısa pozitif basınç uygulaması','Bu durumda maske ile kısa CPAP veya trakeal tüp yoluyla pozitif basınçlı ventilasyon akciğerin yeniden genişlemesinde sıklıkla etkilidir. [[K7 s. 2548]]']
  ]
};
(() => {
  const soru = (no, kok, kaynak, onermeler) => {
    return {no, kok, kaynak, kagit:'Paper B · Yoğun bakım', onermeler:onermeler.map(([t,d,n]) => ({t,d,n}))};
  };
  VERI.sorular['yb05c-1'] = soru(1,'İnspirasyonun sonlanması ve yüksek frekanslı ventilasyon', '[[K7 s. 2533–2535]]', [
    ['Basınç çevrimli ventilatörde büyük bir devre kaçağı inspirasyonu erken sonlandırır.',false,'Kaçak, çevrim için gereken basınca ulaşılmasını engelleyebilir. [[K7 s. 2533]]'],
    ['Hacim çevrimli cihazda basınç sınırı, hedef hacim verilmeden ekspirasyonu başlatabilir.',true,'İkincil basınç sınırı hastayı barotravmadan korumaya yöneliktir. [[K7 s. 2533]]'],
    ['Akım çevriminde inspirasyon genellikle tepe akımın %25’ine inilince sonlanır.',true,'Sensörler sabit inspirasyon basıncında azalan akımı izler. [[K7 s. 2534]]'],
    ['Jet ventilasyonda ortalama basıncı enjektör ağzında ölçmek önerilir.',false,'Çevre gazın sürüklenmesine bağlı ölçüm hatasını önlemek için basınç enjektörün en az 5 cm distalinden ölçülür. [[K7 s. 2535]]'],
    ['Yüksek frekanslı osilasyonda piston yalnız inspirasyon yönünde akım oluşturur.',false,'Sürücü gazı hava yolunda ileri ve geri hareket ettirir. [[K7 s. 2534]]']
  ]);
  VERI.sorular['yb05c-2'] = soru(2,'Başlangıç desteği, izlem ve ayırma', '[[K7 s. 2537–2541]]', [
    ['Aynı tidal hacimde plato basıncının yükselmesi kompliyansın azaldığını düşündürebilir.',true,'Belirli bir hacmi vermek için gereken plato basıncı akciğerin genişleyebilirliği azaldıkça artabilir. [[K7 s. 2538]]'],
    ['RSBI hesaplanırken tidal hacim mililitre cinsinden kullanılır.',false,'Solunum sayısı litre cinsinden tidal hacme bölünür. [[K7 s. 2540]]'],
    ['SIMV sırasında basınç desteği tüp ve devrenin getirdiği solunum işini azaltabilir.',true,'Spontan soluklara 5–15 cmH₂O basınç desteği eklenmesi bu dirençleri karşılayabilir. [[K7 s. 2537]]'],
    ['T-parçası denemesinde yeni göğüs çekilmeleri denemeyi sonlandırma nedenidir.',true,'Yeni çekilmeler, belirgin yorulma veya taşipne gelişirse deneme durdurulur. [[K7 s. 2541]]'],
    ['Desteği bırakabilen hastada ekstübasyon için hava yolunu temizleyebilme de aranır.',true,'Tüpün çıkarılması için hasta hava yolunu koruyabilmeli ve sekresyonlarını temizleyebilmelidir. [[K7 s. 2541]]']
  ]);
  VERI.sorular['yb05c-3'] = soru(3,'Pozitif hava yolu basıncının yararları ve bedeli', '[[K7 s. 2542–2547]]', [
    ['PEEP oksijenasyonu esas olarak toplam ekstravasküler akciğer suyunu azaltarak iyileştirir.',false,'Başlıca mekanizma kısmen kapanmış alveollerin genişlemesidir, akciğer suyunun dağılımı da değişebilir. [[K7 s. 2544]]'],
    ['Saf CPAP sırasında inspirasyonda da pozitif basınç korunur.',true,'Yeterli gaz akımı spontan inspirasyonda basıncın ekspirasyon düzeyinin belirgin altına inmesini önler. [[K7 s. 2543]]'],
    ['Alveollerin aşırı gerilmesi sağ ventrikülün ard yükünü azaltır.',false,'Alveoler kapillerlerin sıkışması pulmoner damar direncini ve sağ ventrikül ard yükünü artırabilir. [[K7 s. 2545]]'],
    ['İntrakraniyal kompliyans düşükse PEEP artışı intrakraniyal basıncı yükseltebilir.',true,'Beyinden kalbe venöz dönüş güçleşebilir. [[K7 s. 2546]]'],
    ['PEEP titrasyonunda arteriyel oksijenasyonla birlikte kalp debisi de değerlendirilir.',true,'Arteriyel oksijen basıncı yükselirken debi düşebilir ve dokuya oksijen sunumundaki kazancı sınırlayabilir. [[K7 s. 2547]]']
  ]);

  const nav = [
    ['mekanik','Akım ve çevrim'],['ozel','Özel ventilasyon'],['hava','Hava yolu'],['ayar','Başlangıç desteği'],
    ['izlem','Yatak başı izlem'],['hazir','Ayırmaya hazırlık'],['ayirma','Desteği çekme'],['basinc','PEEP ve CPAP'],
    ['akciger','Akciğer yanıtı'],['dolasim','Dolaşım ve titrasyon'],['bakim','Sekresyon ve atelektazi'],['p1','Part I'],['p2','Part II'],['ozet','Özet']
  ];
  const sekil = (ad, baslik, cap) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb05c_${ad}">${(YB05C_SEMA[ad] || []).map(([ad,ilk,ara,son,metin]) => `<p><b>${ad}</b> · ${ilk} → ${ara} → ${son}. ${metin}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${cap}</p></div>`;
  SAYFALAR['dersler/yogun/05c'] = {
    grup:'dersler', eyebrow:'Yoğun bakım · Bölüm 5 · Ders 05c',
    baslik:'Ventilatör mekaniği, başlangıç ayarları, ayırma ve pozitif hava yolu basıncı tedavisi',
    lede:'Ventilatör bir soluğu ne zaman bitirir? Desteği azaltırken hastanın solunum işini, oksijenasyonunu ve dolaşımını birlikte nasıl değerlendirirsiniz?',
    html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad]) => `<button type="button" data-scroll="yb05c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb05c-mekanik"><h2>Akımı ne üretir, inspirasyonu ne bitirir?</h2>
<p class="intro">Çoğu modern ventilatör akım üreticisi gibi davranır. [[K7 s. 2533]] Bir soluğu tarif ederken inspirasyon boyunca neyin sabit tutulduğunu ve hangi koşulun ekspirasyonu başlattığını ayrı ayrı belirtin. [[K7 s. 2533–2534]]</p>
${sekil('cevrim','Çevrim ölçütünü seçin: basınç, akım ve hacim izleri','İzler şematiktir. Şema, inspirasyonu başlatan tetiklemeyi değil, inspirasyondan ekspirasyona geçişi gösterir, akım çevriminde eşik tepe akımın %25’idir. [[K7 s. 2533–2534]]')}
<h3>Gaz kaynağından hastaya</h3><ul>
<li><b>Sabit akım.</b> Yüksek basınçlı kaynak (5–50 psi) ve açılıp kapanan solenoid valf, hava yolu direnci veya akciğer kompliyansı belirgin değişse de inspiratuvar akımı koruyabilir. [[K7 s. 2533]] Daha düşük basınçlı kaynakla Venturi enjektörü de kullanılabilir, ancak enjektörün performansı hava yolu basıncına bağlıdır. [[K7 s. 2533]]</li>
<li><b>Değişken akım.</b> Döner piston gibi bir üreteç, her inspirasyonda akımı aynı örüntüyle değiştirir ve tipik olarak sinüs biçimli akım oluşturur. [[K7 s. 2533]]</li>
<li><b>Sabit basınç.</b> Üreteç inspiratuvar akımdan bağımsız olarak hava yolu basıncını sabit tutar, hava yolu basıncı ayar değerine eşitlendiğinde gaz akımı durur. [[K7 s. 2533]] Bu cihazların gaz basıncı genellikle tepe inspirasyon basıncının biraz üzerindedir. [[K7 s. 2533]]</li></ul>
<h3>Ekspirasyona geçiş</h3><ul>
<li><b>Zaman.</b> İnspirasyonun başlangıcından ayarlanan süre geçince ekspirasyon başlar. [[K7 s. 2533]] Sabit akımda tidal hacim (V<sub>T</sub>), inspirasyon süresi ile akım hızının çarpımıdır. [[K7 s. 2533]] Bu çevrim yenidoğanlarda ve ameliyathanede sık kullanılır. [[K7 s. 2533]]</li>
<li><b>Hacim.</b> Pek çok erişkin ventilatöründe hedef hacim verildiğinde inspirasyon sonlanır. [[K7 s. 2533]] Barotravmaya karşı ikincil basınç sınırı aşılırsa cihaz hedef hacmi tamamlamadan ekspirasyona geçer. [[K7 s. 2533]]</li>
<li><b>Basınç.</b> Belirlenmiş basınca ulaşmak için geçen süre ve verilen hacim, hava yolu direncine, akciğer ve devre kompliyansına bağlıdır. [[K7 s. 2533]] Büyük bir kaçak basıncın yükselmesini ve çevrimi engelleyebilir. [[K7 s. 2533]] Dirençte ani artış, akciğer kompliyansında azalma veya devrede kıvrılma ise erken çevrime ve düşük hacme yol açar. [[K7 s. 2533]]</li>
<li><b>Akım.</b> Basınç ve akım sensörleri sabit inspirasyon basıncında akımı izler, akım başlangıçtaki mekanik tepe akımının genellikle %25’ine inince ekspirasyon başlar. [[K7 s. 2534]]</li></ul>
<p>Yoğun bakımda ve yeni anestezi makinelerinde yaygın olan mikroişlemcili ventilatörler farklı inspirasyon akımı ve çevrim örüntülerine ayarlanabilir. [[K7 s. 2534]] <a href="#/dersler/yogun/05b">Ventilasyon modlarına dönün</a>.</p></section>

<section class="wrap blk ders-sec" id="yb05c-ozel"><h2>Küçük hacimler ve bağımsız akciğer ventilasyonu</h2>
<p class="intro">Yüksek frekanslı ventilasyonda tidal hacim anatomik ölü boşluk kadar veya daha küçüktür. [[K7 s. 2534]] Gaz değişiminin tam mekanizması bilinmez, birden çok etkinin birlikte rol oynadığı düşünülür. [[K7 s. 2534]]</p>
${sekil('frekans','Üç yöntemde gaz trakeada nasıl hareket eder?','Trakea kesiti ve akım yolları şematiktir. Logaritmik cetveldeki frekanslar K7’deki çalışma aralıklarıdır, jet ölçüm yeri enjektörün en az 5 cm distalidir. [[K7 s. 2534–2535]]')}
<ul><li><b>Pozitif basınç.</b> Küçük, konvansiyonel bir tidal hacim dakikada 60–120 kez verilir. [[K7 s. 2534]]</li>
<li><b>Jet (HFJV).</b> Hava yolunun girişindeki veya içindeki küçük kanülden yüksek basınçlı gaz, dakikada 120–600 kez (2–10 Hz) darbelerle verilir. [[K7 s. 2534]] Jetin Bernoulli etkisiyle çevreden gaz sürüklemesi tidal hacmi artırabilir. [[K7 s. 2534]]</li>
<li><b>Osilasyon.</b> Genellikle piston biçimindeki sürücü, gazı dakikada 180–3000 kez (3–50 Hz) ileri geri hareket ettirir. [[K7 s. 2534]]</li></ul>
<p>Jet ventilasyonun ameliyathanedeki başlıca kullanım alanı larinks, trakea ve bronş girişimleridir. [[K7 s. 2534]] Konvansiyonel ventilasyonun yetersiz kaldığı bronkoplevral veya trakeoözofageal fistüllü bazı yoğun bakım hastalarında yararlı olabilir. [[K7 s. 2534]] ARDS’de oksijenasyonu iyileştirmek amacıyla bazen jet veya osilasyon denenir, uzayan uygulamada gazın yetersiz ısıtılması ve nemlendirilmesi sorun olabilir. [[K7 s. 2534]]</p>
<div class="note"><b>Jet ayarı ve ölçüm yeri.</b> Tipik başlangıç sıklığı 120–240/dk, inspirasyon süresi çevrimin %33’ü ve sürücü basıncı 15–30 psi’dir. [[K7 s. 2534]] Gaz sürüklenmesinin ölçümü yanıltmasını önlemek için ortalama basıncı trakeada enjektörün en az 5 cm distalinden ölçün. [[K7 s. 2535]] Sürücü basıncı yükseldikçe CO₂ atılımı genellikle artar, oksijenasyon ise ortalama hava yolu basıncıyla ilişkilidir. [[K7 s. 2535]] Yüksek sürücü basıncıyla birlikte inspirasyon payı %40’ı geçtiğinde intrinsik PEEP görülebilir. [[K7 s. 2535]]</div>
<h3>İki akciğerin gereksinimleri farklıysa</h3>
<p>Ağır tek taraflı hastalıkta konvansiyonel pozitif basınç ve PEEP ventilasyon/perfüzyon uyumsuzluğunu artırabilir, fistülde ise sağlam akciğer yeterince havalanmayabilir. [[K7 s. 2535]] Tek taraflı restriksiyonda sağlam akciğerin aşırı gerilmesi hipoksemiyi ağırlaştırabilir veya barotravmaya yol açabilir. [[K7 s. 2535]]</p>
<p>Doğru yerleşmiş çift lümenli tüp ve iki ventilatörle akciğerlere bağımsız pozitif basınç uygulanabilir. [[K7 s. 2535]] Sıklıkla bir ventilatör diğerinin frekansını belirler ve mekanik soluklar eşzamanlanır. [[K7 s. 2535]] <a href="#/dersler/klinik/06a">Akciğer izolasyonu ve tüp yerleşimi</a></p></section>

<section class="wrap blk ders-sec" id="yb05c-hava"><h2>Hava yolunu seçme ve güvenceye alma</h2>
<p class="intro">Kritik hastada trakeal entübasyonun en sık amacı akciğer yetersizliğinde mekanik ventilasyon sağlamaktır. [[K7 s. 2535]] Orotrakeal ve nazotrakeal yollar en az 2–3 hafta için görece güvenli görünür. [[K7 s. 2535]]</p>
${sekil('havayolu','Entübasyon öncesinden uzun süreli desteğe: zaman çizelgesi','Zaman ekseni ölçeksizdir, kan basıncı izi ve stenoz riski şematiktir. 2 ve 2–3 haftalık sınırlar K7’dendir. [[K7 s. 2535–2536]]')}
<ul><li><b>Yol seçimi.</b> Nazal tüp daha konforlu ve daha sağlam tespit edilmiş olabilir, kazara ekstübasyon daha az görülebilir. [[K7 s. 2535]] Burun kanaması, geçici bakteriyemi, nazofarinks veya orofarinkste submukozal diseksiyon gelişebilir. [[K7 s. 2535]] Sinüs drenajının veya östaki tüpünün tıkanması sinüzit veya otitis mediaya yol açabilir. [[K7 s. 2535]] Nazal yolda kullanılan daha dar tüp, sekresyon temizliğini güçleştirir ve kullanılabilecek fiberoptik bronkoskop çapını sınırlar. [[K7 s. 2535–2536]]</li>
<li><b>Refleksler ve ilaçlar.</b> Agonal ya da bilinci kapalı hastada sedasyon veya kas paralizisi gerekmeyebilir. [[K7 s. 2536]] Hava yolu refleksleri aktifse topikal anestezi ve sedasyon yararlıdır, direnç gösteren hastada sedasyon gereksinimi değişir. [[K7 s. 2536]] Midazolam, etomidat, deksmedetomidin veya propofol gibi görece kısa etkili ajanlar küçük dozlarda kullanılır, gerekiyorsa hipnotikten sonra nöromüsküler bloker verilir. [[K7 s. 2536]]</li>
<li><b>Geçiş anı.</b> Hava yolu uyarısı, ilaç etkisi, ıkınma ve pozitif basınçla venöz dönüşün azalması hipertansiyon, hipotansiyon, bradikardi veya taşikardiye neden olabilir. [[K7 s. 2536]] Entübasyon sırasında ve hemen sonrasında yakın izlem gerekir. [[K7 s. 2536]]</li>
<li><b>Uzayan destek.</b> Her iki yolda da 2–3 haftayı geçen entübasyon subglottik stenoz riskini artırır, daha uzun ventilasyon gerekiyorsa kaflı trakeostomi tüpüne geçilir. [[K7 s. 2536]] Tüpe 2 haftadan uzun ihtiyaç duyulacağı açıksa trakeostomi entübasyondan kısa süre sonra yapılabilir. [[K7 s. 2536]] Erken trakeostomi mortaliteyi azaltmaz, ancak pnömoniyi, ventilasyon süresini ve yatış süresini azaltabilir. [[K7 s. 2536]]</li></ul>
<a href="#/dersler/klinik/02c">Trakeal entübasyon teknikleri</a></section>

<section class="wrap blk ders-sec" id="yb05c-ayar"><h2>Başlangıç ayarları ve ventilatörle uyum</h2>
<p class="intro">Akciğer yetersizliğinin tipine göre ventilatör solunum işinin tamamını veya bir kısmını üstlenir. [[K7 s. 2536]] Ayarlanan hacim yanında bu hacmi vermek için oluşan basınçları da değerlendirin. [[K7 s. 2536–2537]]</p>
${sekil('destek','Tam ve kısmi destekte hava yolu basınç izi','İz şematiktir: 70 kg ve 25 mL/cmH₂O kompliyans varsayılmıştır. 30 ve 35–40 cmH₂O sınırları, frekans ve destek aralıkları K7’dendir. [[K7 s. 2536–2537]]')}
<ul><li><b>Tam destek.</b> CMV, asist-kontrol (AC) veya basınç kontrollü ventilasyon (PCV) ile genellikle 10–14 soluk/dk, 6 mL/kg tidal hacim ve 5–10 cmH₂O PEEP kullanılır. [[K7 s. 2536]] Bu ayarlar yüksek tepe basıncı (>35–40 cmH₂O), barotravma ve volütravma olasılığını azaltır. [[K7 s. 2536]] Deneysel koşullarda alveolleri aşırı geren transalveoler basınç (>35 cmH₂O) akciğer hasarına katkıda bulunur. [[K7 s. 2536–2537]]</li>
<li><b>ARDS.</b> Tidal hacmin 12 mL/kg yerine 6 mL/kg tutulması ve plato basıncının 30 cmH₂O altında kalması ölüm olasılığını azaltır. [[K7 s. 2537]]</li>
<li><b>Kısmi destek.</b> Senkronize aralıklı zorunlu ventilasyonda (SIMV) genellikle düşük frekans (&lt;8/dk) seçilir, basınç desteği eklenebilir. [[K7 s. 2537]] Daha düşük plato basıncı (&lt;20–30 cmH₂O), kalp debisini korumak ve ventilasyon/perfüzyon ilişkilerini daha az bozmak için önerilir. [[K7 s. 2537]]</li>
<li><b>Spontan soluğun yükü.</b> Hasta her spontan inspirasyonda tüpün, istem valfinin ve devrenin direncini yenmek zorundadır. [[K7 s. 2537]] Erişkinde iç çapı 7,0 mm’den küçük tüpler direnci artırdığı için mümkünse kullanılmaz, SIMV sırasında 5–15 cmH₂O basınç desteği bu yükü karşılayabilir. [[K7 s. 2537]]</li>
<li><b>Akciğer hacmini koruma.</b> Pozitif basınca 5–8 cmH₂O PEEP eklemek fonksiyonel rezidüel kapasiteyi (FRK) ve gaz değişimini korur. [[K7 s. 2537]] Bu “fizyolojik” PEEP’in entübasyonla kaybolan intrinsik basıncı ve azalan FRK’yi telafi ettiği düşünülür. [[K7 s. 2537]] Uygun tidal hacimle bu düzeyde PEEP veriliyorsa aralıklı büyük hacimli iç çekme soluklarına gerek yoktur. [[K7 s. 2537]]</li></ul>
<h3>Hasta ventilatörle mücadele ediyorsa</h3>
<p>Tekrarlayan öksürük ve ıkınma hemodinamiyi ve gaz değişimini bozabilir, barotravmaya ve hastanın kendi solunum çabasıyla oluşan hasara zemin hazırlayabilir. [[K7 s. 2537]] Ajitasyonda veya mekanik frekans >16–18/dk olmasına rağmen taşipne sürüyorsa sedasyon, bazen de paralizi gerekebilir. [[K7 s. 2537]]</p>
<p>Morfin veya fentanil, genellikle midazolam olmak üzere benzodiazepinler, propofol ve deksmedetomidin tek başına veya birlikte, sıklıkla sürekli infüzyonla kullanılabilir. [[K7 s. 2537]] Kitap, infüzyon sendromu kaygısıyla uzun süreli propofol sedasyonundan kaçınılmasını belirtir. [[K7 s. 2537]] Ventilasyon başka türlü sağlanamıyorsa nondepolarizan kas gevşetici sedasyonla birlikte kullanılır. [[K7 s. 2537]]</p></section>
<section class="wrap blk ders-sec" id="yb05c-izlem"><h2>Hasta ve ventilatör aynı anda ne söylüyor?</h2>
<p class="intro">Pozitif hava yolu basıncının dolaşım ve akciğer üzerindeki olumsuz etkileri sürekli izlem gerektirir. [[K7 s. 2538]] İzlenen değerlerin birlikte nasıl değiştiği, sorunun hastada, tüpte, devrede veya ventilatörde olabileceğini gösterir. [[K7 s. 2538]]</p>
${sekil('alarm','Basınç izi, arter basıncı ve ekshale hacim birlikte','Değerler şematiktir. Bir bulgu örüntüsü olası nedeni düşündürür, tek bir basınç değeri tanı koydurmaz. [[K7 s. 2538]]')}
<ul><li><b>Hastayı izleyin.</b> Sürekli EKG, nabız oksimetresi ve kapnometri hemen her hastada kullanılır. [[K7 s. 2538]] Arter kan gazı örneklemesi için sıklıkla doğrudan arter basıncı izlemi uygulanır. [[K7 s. 2538]] Sıvı dengesi için alınan ve çıkarılan sıvılar doğru kaydedilmelidir. [[K7 s. 2538]] İdrar sondası çıkışı ölçmeyi kolaylaştırır ancak enfeksiyon riskini artırdığı için mümkünse kullanılmaz. [[K7 s. 2538]]</li>
<li><b>Yerleşimi ve akciğeri kontrol edin.</b> Akciğer grafisi tüp ve santral ven kateterinin yerini doğrulamak, barotravma, akciğer hastalığı veya ödem bulgularını araştırmak için sık kullanılır. [[K7 s. 2538]]</li>
<li><b>Her soluğu değerlendirin.</b> Başlangıç, tepe, plato ve ortalama hava yolu basınçlarıyla birlikte inspirasyon ve ekspirasyon hacimlerini izleyin. [[K7 s. 2538]] Mekanik ve spontan hacimleri ayrı değerlendirin ve verilen oksijen fraksiyonunu (FiO₂) kontrol edin. [[K7 s. 2538]]</li>
<li><b>Plato basıncı yükseliyorsa.</b> Aynı tidal hacimde plato basıncının artması kompliyansın kötüleştiğini düşündürür. [[K7 s. 2538]] Plato yükselirken kan basıncı düşüyorsa dinamik hiperinflasyon (oto-PEEP) söz konusu olabilir, ventilatörden ayırmak tanı ve hızla düzelme sağlayabilir. [[K7 s. 2538]]</li>
<li><b>Tepe basıncı yükseliyorsa.</b> Yetersiz aspirasyon veya büyük mukus tıkacı akıma direnci artırır, tepe basıncı yükselirken ekshale tidal hacim azalabilir. [[K7 s. 2538]]</li></ul>
${sekil('pozisyon','Hasta pozisyonunu inceleyin','Baş yukarı pozisyon ventilatör ilişkili pnömoni riskini azaltmak için kullanılır, oksijenasyon gereksinimi yüzüstü pozisyon gerektirebilir. [[K7 s. 2538]]')}
<div class="card"><h3>Kısa vaka · Ani basınç artışı</h3><p>Mekanik ventilasyon sırasında tepe inspirasyon basıncı birden yükselirken hastada ani hipotansiyon gelişiyor. [[K7 s. 2538]] Bu iki bulgu birlikte pnömotoraksı kuvvetle düşündürür. [[K7 s. 2538]]</p></div></section>

<section class="wrap blk ders-sec" id="yb05c-hazir"><h2>Desteği azaltmaya ve tüpü çıkarmaya hazır mı?</h2>
<p class="intro">Önce hastanın azalan desteği tolere edip edemeyeceği değerlendirilir, ardından desteğin hangi yöntemle çekileceğine karar verilir. [[K7 s. 2538–2539]] Ventilasyonu gerektiren nedenin düzelmiş veya kontrol altına alınmış olması beklenir. [[K7 s. 2539]]</p>
${sekil('hazirlik','Ayırma ve ekstübasyon karar akışı','Klinik uygunluk, spontan solunum ve hava yolunun korunması ayrı değerlendirilir. [[K7 s. 2539–2541]]')}
<ul><li><b>Düzeltilebilir yükler.</b> Bronkospazm, kalp yetersizliği, enfeksiyon, malnütrisyon ve fazla karbonhidrat verilmesine bağlı CO₂ üretim artışı tedavi edilmelidir. [[K7 s. 2539]] Asit–baz bozukluğu, anemi, bilinç değişikliği ve uyku yoksunluğu da ele alınır. [[K7 s. 2539]] Kronik akciğer hastalığı ve uzun süre kullanılmamaya bağlı solunum kası kaybı ayırmayı uzatabilir veya başarısız kılabilir. [[K7 s. 2539]] <a href="#/dersler/fizyoloji/70">Asit–baz fizyolojisi</a></li>
<li><b>Klinik hazır oluş.</b> Mekanik ventilasyon endikasyonu ortadan kalktığında genellikle pH >7,25, FiO₂ &lt;0,5 iken yeterli arteriyel satürasyon, spontan solunum, hemodinamik stabilite ve aktif miyokart iskemisi bulgularının yokluğu aranır. [[K7 s. 2539]] Arter kan gazları, solunum sayısı ve hızlı yüzeyel solunum indeksi (RSBI) değerlendirmeyi destekler. [[K7 s. 2539]]</li>
<li><b>Ekstübasyon.</b> Kaflı trakeostomi tüpü kalmayacaksa hava yolu refleksleri korunmuş olmalıdır, hastanın iş birliği yararlıdır. [[K7 s. 2539]] Ekstübasyon öncesinde %40–50 oksijen ve &lt;5 cmH₂O PEEP ile arteriyel O₂ satürasyonunun >%90 olması zorunludur. [[K7 s. 2539]]</li></ul>
<h3>Mekanik ölçütleri nasıl okuyalım?</h3>
<div class="yb05c-grid"><div class="card"><b>İnspirasyon gücü</b><p>Önerilen inspirasyon basıncı −25 cmH₂O’dan daha negatiftir. [[K7 s. 2540]]</p></div><div class="card"><b>Hacimler</b><p>Önerilen tidal hacim >5 mL/kg, vital kapasite >10 mL/kg’dır. [[K7 s. 2540]]</p></div><div class="card"><b>Dakika ventilasyonu</b><p>Tablo 58–5’te değer “&lt;10 mL” olarak basılmıştır. [[K7 s. 2540]]</p></div><div class="card"><b>Hızlı yüzeyel solunum</b><p>Tablo 58–5’te önerilen RSBI &lt;100’dür. [[K7 s. 2540]]</p></div></div>
<div class="note"><b>Atlas notu.</b> Kitap dakika ventilasyonu için “&lt;10 mL” der. [[K7 s. 2540]] Bu bir baskı hatasıdır, dakika ventilasyonu hacim/zamandır ve yaygın ayırma ölçütü &lt;10 L/dk’dır.</div>
<p>T-parçasında spontan solurken solunum sayısını (f, soluk/dk) ve tidal hacmi (litre) ölçün, RSBI = f/V<sub>T</sub> olarak hesaplayın. [[K7 s. 2539–2540]] Kitabın ana metnine göre indeks &lt;105 soluk/dk/L ise hastaların çoğu başarıyla ekstübe edilebilir, >120 ise bir miktar mekanik destek sürdürülmelidir. [[K7 s. 2540]]</p></section>

<section class="wrap blk ders-sec" id="yb05c-ayirma"><h2>SIMV, basınç desteği veya spontan solunum denemesi</h2>
<p class="intro">Desteği zorunlu soluk sayısını azaltarak, inspirasyon basıncını düşürerek veya hastayı T-parçasında ya da düşük CPAP altında gözleyerek çekebilirsiniz. [[K7 s. 2540]]</p>
${sekil('yontem','Desteğin basamaklarla azaltılması','Basamak süreleri ve başlangıç değerleri şematiktir. Azaltma miktarları, hedef aralıklar ve deneme süreleri K7’dendir. [[K7 s. 2540–2541]]')}
<ul><li><b>SIMV ile ayırma.</b> PaCO₂ genellikle &lt;45–50 mmHg ve solunum sayısı &lt;30/dk kaldığı sürece zorunlu frekans 1–2 soluk/dk azaltılır. [[K7 s. 2540]] Eşlik eden basınç desteği genellikle 5–8 cmH₂O’ya indirilir. [[K7 s. 2540]] Asit–baz bozukluğu veya kronik CO₂ retansiyonu varsa arteriyel pH (>7,35) PaCO₂’den daha yararlıdır. [[K7 s. 2540]] Her ayarda en az 15–30 dakika sonra kan gazı kontrol edilebilir, zorunlu frekans 2–4/dk düzeyine indiğinde oksijenasyon yeterliyse ventilasyon kesilir. [[K7 s. 2540–2541]]</li>
<li><b>PSV ile ayırma.</b> Basınç desteği her seferinde 2–3 cmH₂O azaltılırken tidal hacim, solunum sayısı ve arter kan gazları SIMV’deki gibi izlenir. [[K7 s. 2541]] Hedef 4–6 mL/kg tidal hacim, &lt;30/dk solunum ve kabul edilebilir PaO₂ ile PaCO₂’dir. [[K7 s. 2541]] Basınç desteği 5–8 cmH₂O’ya indiğinde hasta ayrılmış kabul edilir. [[K7 s. 2541]]</li>
<li><b>Otomatik tüp kompansasyonu.</b> Birçok merkezde ventilatör akımı kendiliğinden ayarlayarak yalnızca endotrakeal tüp direncini yenecek basıncı sağlar. [[K7 s. 2540]] Erişkinde olağan 7,5–8,5 mm tüplerde bu çoğunlukla 5 cmH₂O basınç desteği ve 5 cmH₂O PEEP’e karşılık gelir. [[K7 s. 2540]]</li></ul>
${sekil('tparca','T-parçasında gaz yolunu izleyin','Nemlendirilmiş oksijen–hava karışımı proksimal koldan girer, distal koldan çıkar. [[K7 s. 2541]]')}
<p>İnspirasyonda distal koldaki sisin tümüyle geriye çekilmemesi için giriş akımı yeterli olmalıdır, böylece hasta istenen oksijen konsantrasyonunu alır. [[K7 s. 2541]] Deneme boyunca hasta yakından gözlenir. [[K7 s. 2541]]</p>
<ul><li><b>Durdurun.</b> Yeni yorgunluk, göğüste çekilme, taşipne, taşikardi, aritmi, hipertansiyon veya hipotansiyon denemeyi sonlandırma nedenidir. [[K7 s. 2541]]</li>
<li><b>Sonucu değerlendirin.</b> Deneme iyi tolere ediliyor ve RSBI &lt;105 ise mekanik ventilasyon kalıcı olarak kesilebilir. [[K7 s. 2541]] Tüpü çıkarmak için hasta ayrıca hava yolunu koruyabilmeli ve temizleyebilmelidir. [[K7 s. 2541]]</li>
<li><b>Gerekirse yineleyin.</b> Uzun süre entübe kalan veya ağır akciğer hastalığı olanlarda aralıklı 10–30 dakikalık denemelerle başlanabilir. [[K7 s. 2541]] Hasta rahatsa, satürasyonu yeterliyse ve hiperkapni gelişmiyorsa süre her denemede genellikle 5–10 dakika uzatılır. [[K7 s. 2541]]</li>
<li><b>Atelektaziyi gözetin.</b> Uzun T-parçası denemelerinde larinksin devre dışı kalması ve fizyolojik PEEP’in kaybı ilerleyici atelektaziye katkıda bulunabilir. [[K7 s. 2541]] Böyle bir kaygı varsa 5 cmH₂O CPAP ile spontan solunum denemesi FRK’yi koruyup atelektaziyi önlemeye yardımcı olabilir. [[K7 s. 2541–2542]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05c-basinc"><h2>PEEP ile CPAP arasındaki basınç farkı</h2>
<p class="intro">Pozitif hava yolu basıncının başlıca endikasyonu, FRK azalmasına eşlik eden mutlak veya göreceli hipoksemidir. [[K7 s. 2542]] Tedavi spontan soluyan hastaya da mekanik ventilasyon alan hastaya da uygulanabilir. [[K7 s. 2542]]</p>
${sekil('iz','PEEP’ten CPAP’a: inspiratuvar gaz akımının etkisi','Basınç–zaman izleri şematiktir, inspiratuvar gaz akımı arttıkça spontan solukta basınç düşüşü küçülür. [[K7 s. 2543–2544]]')}
<ul><li><b>PEEP.</b> Mekanik soluğa eşlik eden ekspirasyonda pozitif basınç korunur. [[K7 s. 2542]] PEEP valfi bir eşik oluşturur, ekspiratuvar akıma ancak hava yolu basıncı ayarlanan düzeyi aştığında izin verir. [[K7 s. 2542]]</li>
<li><b>CPAP.</b> Spontan soluyan hastada pozitif basınç inspirasyonda da ekspirasyonda da korunur. [[K7 s. 2542]] Sabit düzey için yüksek inspiratuvar akım gerekir, saf CPAP’ta sürekli veya isteme yanıt veren 60–90 L/dk akım inspirasyondaki belirgin basınç düşüşünü önler. [[K7 s. 2542–2543]]</li>
<li><b>Arayüz.</b> Yapay hava yolu yoksa sıkı oturan maske kullanılabilir. [[K7 s. 2542]] Gastrik distansiyon ve regürjitasyon riski nedeniyle kitap maskeyi refleksleri sağlam hastada, normal alt özofagus sfinkter basıncından düşük CPAP düzeyleriyle (&lt;15 cmH₂O) sınırlar. [[K7 s. 2542]] Ekspirasyon basıncı >15 cmH₂O ise trakeal tüp veya trakeostomi tüpü kullanılır. [[K7 s. 2542]]</li>
<li><b>İstem valfi gecikiyorsa.</b> Bazı CPAP sistemleri hasta çabasına yeterince hızlı yanıt vermez ve inspirasyon işini artırır. [[K7 s. 2543]] Hacim hedefli modda düşük inspiratuvar basınç desteği eklenebilir veya basınç hedefli moda geçilebilir. [[K7 s. 2543]]</li>
<li><b>Karışık soluklar ve iki düzey.</b> Klinik uygulamada mekanik ve spontan soluklar bir arada olduğundan PEEP ve CPAP terimleri birbirinin yerine kullanılabilir. [[K7 s. 2543]] Çoğu modern yoğun bakım ventilatörü kontrollü ventilasyon, PSV ve CPAP/PEEP sağlayabilir. [[K7 s. 2543]] İki düzeyli cihazlar inspiratuvar (IPAP) ve ekspiratuvar (EPAP) basınçları spontan veya zaman çevrimli olarak uygular, bu uygulama BiPAP olarak da adlandırılır. [[K7 s. 2543]]</li></ul></section>
<section class="wrap blk ders-sec" id="yb05c-akciger"><h2>Alveol hangi basınçta açılır, ne zaman aşırı gerilir?</h2>
<p class="intro">PEEP ve CPAP transpulmoner genişletici basıncı artırarak FRK’yi yükseltebilir, kompliyansı ve ventilasyon/perfüzyon uyumunu iyileştirebilir. [[K7 s. 2542]] Venöz karışım azalırken arteriyel oksijen basıncı yükselir. [[K7 s. 2542]]</p>
${sekil('egri','Basınç–hacim eğrisinde PEEP’i kaydırın','Eğri şematiktir. IP alt bükülme noktası, E aşırı gerilme bölgesidir, eğim basınç değişikliği başına hacim değişimidir. 20 cmH₂O sınırı K7’dendir. [[K7 s. 2544–2545]]')}
<p>Başlangıç hacmi düşükse uygun PEEP veya CPAP, FRK’yi ve tidal solunumu kapanma kapasitesinin üzerine taşır. [[K7 s. 2544]] Kısmen çökmüş alveollerin genişlemesi başlıca mekanizma görünür, intrapulmoner şant azalınca arteriyel oksijenasyon düzelir. [[K7 s. 2544]] Alt bükülme noktasının üzerinde kollabe alveoller yeniden açılır ve küçük bir basınç artışı büyük hacim kazancı sağlar. [[K7 s. 2544–2545]]</p>
<p>Toplam ekstravasküler akciğer suyu azalmaz, ancak çalışmalar suyun alveol ve endotel arasındaki interstisyumdan peribronşiyal ve perihiler alanlara kayabildiğini düşündürür. [[K7 s. 2544]] Bu yeniden dağılım da oksijenasyona katkıda bulunabilir. [[K7 s. 2544]]</p>
<h3>Aşırı gerilme ve hava kaçağı</h3><ul>
<li><b>Solunum işi.</b> Aşırı PEEP veya CPAP alveol ve bronşları gerebilir, ölü boşluk ventilasyonunu artırır ve kompliyansı düşürür. [[K7 s. 2545]] Bu iki etki solunum işini belirgin artırabilir. [[K7 s. 2545]]</li>
<li><b>Sağ ventrikül.</b> Sağlam alveollerin aşırı genişlemesi kapillerleri sıkıştırarak pulmoner damar direncini ve sağ ventrikül ard yükünü artırabilir. [[K7 s. 2545]]</li>
<li><b>Havanın izlediği yol.</b> Alveol yırtılırsa hava bronşlar boyunca interstisyumdan mediastene ilerleyebilir (pnömomediastinum). [[K7 s. 2545]] Buradan plevraya veya perikarda geçerek pnömotoraks veya pnömoperikardiyum oluşturabilir. [[K7 s. 2545]] Doku planlarında ilerlerse subkutan amfizem, pnömoperitoneum veya pnömoretroperitoneum gelişebilir, kapanmayan kaçak bronkoplevral fistülle sonuçlanabilir. [[K7 s. 2545]]</li>
<li><b>Riski yorumlama.</b> PEEP veya CPAP >20 cmH₂O olduğunda barotravma daha sık görülür, ancak ilişki bu düzeylere eşlik eden yüksek tepe inspirasyon basıncıyla daha güçlü olabilir. [[K7 s. 2545]] Astım, interstisyel akciğer hastalığı, KOAH, sık soluk veya kısa ekspirasyona bağlı dinamik hiperinflasyon ve aşırı tidal hacim (>10–15 mL/kg) riski artırabilir. [[K7 s. 2545–2546]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05c-dolasim"><h2>PEEP titrasyonunda oksijen sunumu</h2>
<p class="intro">Arteriyel oksijen basıncı yükselse bile kalp debisi düşebilir. [[K7 s. 2547]] Amaç, aşırı FiO₂’nin (>0,5) olumsuz etkilerinden kaçınırken dokulara oksijen sunumunu artırmaktır. [[K7 s. 2547]]</p>
${sekil('titrasyon','PEEP artışında oksijenasyon, debi ve septum','Eğriler ve kalp kesiti şematiktir. >15 cmH₂O sınırı ve SaO₂ hedefi K7’dendir, yarar oksijenasyon kazancı ile dolaşım etkisi birlikte izlenerek değerlendirilir. [[K7 s. 2546–2547]]')}
<ul><li><b>Venöz dönüş.</b> Hava yolu basıncının toraks içine iletilmesi akciğer kompliyansı ile doğru orantılıdır, bu nedenle düşük kompliyanslı hastalar bu iletimden daha az etkilenir. [[K7 s. 2546]] Ortalama hava yolu ve intratorasik basınç yükseldikçe kalp debisi giderek düşebilir, başlıca mekanizma venöz dönüşün engellenmesi gibi görünür. [[K7 s. 2546]]</li>
<li><b>Ventriküllerin etkileşimi.</b> Alveoler aşırı gerilme pulmoner damar direncini ve sağ ventrikül hacmini artırdığında septum sola kayabilir ve sol ventrikül doluşu azalabilir. [[K7 s. 2546]] Sol ventrikül kompliyansı düşerse aynı debi için daha yüksek doluş basıncı gerekir. [[K7 s. 2546]] Damar içi hacmi artırmak debideki düşüşü genellikle kısmen karşılar, dolaşım depresyonu en sık ekspirasyon sonu basıncı >15 cmH₂O olduğunda görülür. [[K7 s. 2546]]</li>
<li><b>Böbrek ve karaciğer.</b> İntratorasik basınç artışı ve debi düşüşü her iki organın kan akımını azaltır. [[K7 s. 2546]] İdrar çıkışı, glomerüler filtrasyon ve serbest su klirensi düşer. [[K7 s. 2546]] <a href="#/dersler/fizyoloji/68">Renal filtrasyon</a></li>
<li><b>Beyin.</b> Ekspirasyon sonu basıncının yükselmesi beyinden kalbe venöz dönüşü engeller ve intrakraniyal kompliyans düşükse intrakraniyal basıncı artırabilir. [[K7 s. 2546]] Kafa içi basınç artışı bulgularında oksijenasyon gereksinimi ile bu olası zarar dengelenerek PEEP seçilir. [[K7 s. 2546]]</li></ul>
<h3>Basamak ve sonlanım noktası</h3>
<p>Kalp debisi ve hemoglobin konsantrasyonu yeterliyse yüksek FiO₂ gereksiniminden kaçınmak kolaylaşır, ideal olarak miks venöz oksijen basıncı izlenir. [[K7 s. 2547]] Oksijenasyon düzelirken debiyi korumak için sıvı infüzyonu veya inotrop destek gerekebilir. [[K7 s. 2547]]</p>
<p>Yararın riskten ağır bastığı düzeyi ararken PEEP genellikle 2–5 cmH₂O basamaklarla artırılır. [[K7 s. 2547]] Sık önerilen sonlanım noktası, FiO₂ ≤%50 iken arteriyel hemoglobin O₂ satürasyonunun %88–90’ın üzerine çıkmasıdır. [[K7 s. 2547]] Daha yüksek oksijen konsantrasyonlarının akciğere olası zararı nedeniyle birçok klinisyen FiO₂’yi %50 veya altına indirmeyi tercih eder. [[K7 s. 2547]] Alternatif olarak PEEP, miks venöz O₂ satürasyonu >%50–60 olacak şekilde ayarlanabilir. [[K7 s. 2547]]</p></section>

<section class="wrap blk ders-sec" id="yb05c-bakim"><h2>Sekresyon temizliği ve akciğer hacminin korunması</h2>
<p class="intro">Atelektaziye yoğun sekresyon birikiminin eşlik edip etmemesi uygulanacak solunum bakımını değiştirir. [[K7 s. 2548]] Etkili bir öksürük için yeterli inspiratuvar kapasite, sağlam glottis, güçlü karın kasları ve diyafram gerekir. [[K7 s. 2547]]</p>
${sekil('sekresyon','Atelektazide temizle, genişlet veya koru','Sekresyon birikimi hava yolu temizliğini, birikim olmadan atelektazi akciğerin yeniden genişletilmesini öne çıkarır. [[K7 s. 2548]]')}
${sekil('sekresyon_res','Mukus tıkacı ve segmental atelektazi','Kateterin konumu ve segmentlerin renkleri şematiktir. [[K7 s. 2548]]')}
<ul><li><b>Aerosol.</b> Aerosol sis, sıvı parçacıklarının gaz veya gaz karışımında asılı kalmasıyla oluşur. [[K7 s. 2547]] Aerosol su koyulaşmış sekresyonları gevşeterek trakeobronşiyal ağaçtan temizlenmelerini kolaylaştırabilir. [[K7 s. 2547]] Bronkodilatörler, mukolitikler ve vazokonstriktörler aerosolle verilebilir, bronkodilatör için ölçülü doz inhaler tercih edilir. [[K7 s. 2547]]</li>
<li><b>Öksürük ve drenaj.</b> Bronkodilatör içeren veya içermeyen aerosol sekresyonu gevşetirken öksürüğü de uyarabilir. [[K7 s. 2547]] Hipertonik salin instilasyonu mukolitik olarak ve öksürüğü uyarmak için kullanılmıştır. [[K7 s. 2547]] Göğüs perküsyonu, vibrasyon ve farklı loblara yönelik postüral drenaj yardımcıdır. [[K7 s. 2547]]</li>
<li><b>Sürdürülen maksimal inspirasyon.</b> Teşvik spirometresiyle yapılan manevra öksürüğü uyarabilir, atelektaziyi önlemeye ve normal akciğer hacmini korumaya yardım edebilir. [[K7 s. 2548]] Hastadan tam inspirasyon yapması, soluğunu 2–3 saniye tutması ve ardından ekspirasyon yapması istenir. [[K7 s. 2548]]</li>
<li><b>Yoğun sekresyon ve hipoksemi.</b> Atelektazi ve hipoksemiye bol, koyu sekresyon eşlik ediyorsa kateterle veya fiberoptik bronkoskopla aspirasyon gerekebilir. [[K7 s. 2548]] Sekresyon retansiyonu olmadan atelektazide kısa süreli maske CPAP’ı veya trakeal tüpten pozitif basınçlı ventilasyon sıklıkla etkilidir. [[K7 s. 2548]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05c-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="yb05c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb05c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb05c-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb05c-p2"><h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Ventilatördeki hastanın tepe inspirasyon basıncı aniden yükseliyor ve aynı anda arter basıncı düşüyor. [[K7 s. 2538]] Hangi tanı önceliklidir? Hangi farklı basınç ve hacim örüntüleri sizi başka bir nedene yöneltir?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Ani tepe basıncı artışına ani hipotansiyonun eşlik etmesi pnömotoraksı kuvvetle düşündürür. [[K7 s. 2538]]</li>
<li>Sabit tidal hacimde plato basıncı artıyorsa kompliyans düşmüş olabilir. [[K7 s. 2538]] Plato yükselirken kan basıncı düşüyorsa dinamik hiperinflasyonu düşünün, ventilatörden ayırma tanı ve tedavi sağlayabilir. [[K7 s. 2538]]</li>
<li>Tepe basıncı yükselirken ekshale hacim azalıyorsa akıma direnç artışını, özellikle sekresyon birikimi ve mukus tıkacını araştırın. [[K7 s. 2538]]</li>
<li>Akciğer grafisi tüp yerini, barotravma veya ödem bulgularını değerlendirmeye yardımcı olur. [[K7 s. 2538]]</li>
<li>Oksijenasyon için PEEP’i artırırken venöz dönüş ve kalp debisinde düşüş olabileceğini hesaba katın. [[K7 s. 2546–2547]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Basınç–hacim eğrisinde alveollerin açıldığı bölgeyi ve aşırı gerilmede eğimin azaldığı bölgeyi işaretleyin. [[K7 s. 2544–2545]] Sağ ventrikül ard yükünün ve septumun yer değiştirmesinin sol ventrikül doluşuna etkisini anlatın. [[K7 s. 2545–2546]]</div>
<h3>Ek sorular</h3><ul><li>T-parçasında hangi bulgular denemeyi durdurur? [[K7 s. 2541]]</li><li>Hasta ventilatörden ayrılabiliyor, tüpünü çıkarmadan önce neyi doğrularsınız? [[K7 s. 2539–2541]]</li><li>PEEP titrasyonunda arteriyel satürasyona alternatif hangi venöz sonlanım noktası izlenebilir? [[K7 s. 2547]]</li></ul></section>
<section class="wrap blk ders-sec" id="yb05c-ozet"><h2>Özet</h2><ul class="ozet"><li>İnspirasyonu sonlandıran ölçüt zaman, hacim, basınç veya akım olabilir. [[K7 s. 2533–2534]]</li>
<li>Başlangıç desteğini değerlendirirken verilen hacmi, basınçları ve dolaşım yanıtını birlikte izleyin. [[K7 s. 2536–2538]]</li>
<li>Ayırma denemesini tolere etmek ile hava yolunu koruyup temizleyebilmek ayrı kararlardır. [[K7 s. 2541]]</li>
<li>Sekresyon birikimiyle hipoksemik atelektazide aspirasyon gerekebilir, sekresyon retansiyonu yoksa kısa pozitif basınç uygulaması sıklıkla etkilidir. [[K7 s. 2548]]</li>
<li>PEEP’in oksijenasyona katkısı, aşırı gerilme ve kalp debisinde düşüş olasılığıyla dengelenmelidir. [[K7 s. 2545–2547]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="05c"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/yogun/05b">← Mekanik ventilasyon: ventilatör sınıflaması ve modlar</a><a href="#/dersler/yogun">İçindekiler →</a></nav></section>`
  };
})();
