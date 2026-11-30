VERI.sorular = VERI.sorular || {};
VERI.sorular['kl02d-1'] = {
  no:1, kok:'Entübasyondan sonra monitör bulguları', kagit:'Paper B · Klinik anestezi', kaynak:'[[K7 s. 618–624]]',
  onermeler:[
    {t:'Jet ventilasyonunda yeterli oksijenlenme hiperkapni olasılığını dışlar.',d:false,n:'Oksijenlenme yeterliyken karbondioksit birikebilir. [[K7 s. 618]]'},
    {t:'Ani bir soluk sonu karbondioksit düşüşü devre kaçağından kaynaklanabilir.',d:true,n:'Kaçak, pulmoner emboli ve kalp debisindeki ani düşüş birlikte düşünülür. [[K7 s. 620]]'},
    {t:'Boyun fleksiyonuyla tüp ucu genellikle karinadan uzaklaşır.',d:false,n:'Fleksiyon tüp ucunu çoğunlukla karinaya yaklaştırır. [[K7 s. 624]]'},
    {t:'Sığ yerleşmiş bir tüpün kafı tiroid kıkırdak üzerinde palpe edilebilir.',d:true,n:'Larengeal düzeyde hissedilen kaf yetersiz derinliği düşündürür. [[K7 s. 624]]'},
    {t:'Hava yolu basıncındaki düşüş tüpün kıvrılması için tipik bir bulgudur.',d:false,n:'Kıvrılma basıncı yükseltebilir, düşüş ise kaçak veya istemsiz ekstübasyonu düşündürür. [[K7 s. 620]]'}
  ]
};
VERI.sorular['kl02d-2'] = {
  no:2, kok:'Ekstübasyon ve larengeal refleksler', kagit:'Paper B · Klinik anestezi', kaynak:'[[K7 s. 620–625]]',
  onermeler:[
    {t:'Farenks aspirasyonunda soluk tutma yüzeyel anesteziyi düşündürür.',d:true,n:'Öksürme veya soluk tutma, uyarana yanıtın sürdüğünü gösterir. [[K7 s. 620]]'},
    {t:'Uyanık ekstübasyonda tüpe karşı öksürük göz içi basıncını artırabilir.',d:true,n:'Öksürüğe eşlik eden basınç artışı göz içini de etkiler. [[K7 s. 620]]'},
    {t:'Ekstübasyon sonrası ses kısıklığı rekürren larengeal sinir hasarından kaynaklanabilir.',d:true,n:'Vokal kord paralizisi hem sesi hem aspirasyondan korunmayı etkiler. [[K7 s. 623]]'},
    {t:'Trakeal tüpe lokal anestezik jel sürülmesi ameliyat sonrası boğaz ağrısını azaltır.',d:false,n:'Çalışmalarda azalma gösterilmemiş, bazılarında yakınmalar artmıştır. [[K7 s. 623]]'},
    {t:'Laringospazm sırasında güçlü inspiratuvar çaba akciğer ödemine yol açabilir.',d:true,n:'Kapalı hava yoluna karşı oluşan büyük negatif intratorasik basınç ödeme neden olabilir. [[K7 s. 625]]'}
  ]
};
VERI.sorular['kl02d-3'] = {
  no:3, kok:'Submandibular apse ve uyanık entübasyon', kagit:'Paper B · Klinik anestezi', kaynak:'[[K7 s. 628–634]]',
  onermeler:[
    {t:'Ağız tabanıyla sınırlı enfeksiyon genellikle nazal entübasyona engeldir.',d:false,n:'Nazal yol çoğunlukla kullanılabilir, hiyoid düzeyine uzanan hipofarenks tutulumu ise translarengeal geçişi zorlaştırır. [[K7 s. 628]]'},
    {t:'Glikopirolat kan-beyin bariyerini geçmeden üst hava yolu sekresyonlarını azaltır.',d:true,n:'Bu özellik vakada premedikasyon seçimini destekler. [[K7 s. 630]]'},
    {t:'Transtrakeal lidokain enjeksiyonu inspirasyon sonunda yapılır.',d:false,n:'Kaynak, intratrakeal konum doğrulandıktan sonra ekspirasyon sonunda enjeksiyonu tarif eder. [[K7 s. 631]]'},
    {t:'Benzokain spreyi methemoglobinemiye neden olabilir.',d:true,n:'Yazarlar bu risk nedeniyle lidokaini tercih eder. [[K7 s. 632]]'},
    {t:'Entübasyon amaçlı larengeal maske içinden fiberoptik geçiş sonrasında karina görülerek konum doğrulanabilir.',d:true,n:'Ventilasyon yeterliyse tüp yüklü bronkoskop maskeden geçirilir ve karina görülür. [[K7 s. 634]]'}
  ]
};

const KL02D_RESIMLER = (() => {
  const nokta = (x,y,ad,metin)=>({x,y,ad,metin});
  return {
    tel_res:{
      baslik:'Seldinger tekniğinde kateter, tel ve tüp',
      giris:'Üç görünümde aynı krikotiroid giriş yerini izleyin. [[K7 s. 616–618]]',
      gorunumler:[
        {ad:'Kateter',resim:'img/klinik/02d-tel.webp',en:1024,boy:342,kirp:[0,0,336,342],noktalar:[
          nokta(222,49,'Hiyoid','Üst larengeal blokta büyük boynuzu elle bulunur. [[K7 s. 631]]'),
          nokta(220,121,'Tiroid kıkırdak','Krikotiroid membran bu kıkırdağın altında yer alır. [[K7 s. 616]]'),
          nokta(221,169,'Krikotiroid membran','Kateter bu membrandan geçer. [[K7 s. 616]]'),
          nokta(220,213,'Krikoid kıkırdak','Membran bu kıkırdak ile tiroid kıkırdak arasındadır. [[K7 s. 616]]'),
          nokta(224,270,'Trakea halkaları','Kateter membrandan geçip trakea lümenine girer. [[K7 s. 616]]'),
          nokta(261,200,'Kateter','Enjektörden hava aspire edilmesi trakeaya girildiğini gösterir. [[K7 s. 616]]')
        ]},
        {ad:'Kılavuz tel',resim:'img/klinik/02d-tel.webp',en:1024,boy:342,kirp:[340,0,338,342],noktalar:[
          nokta(418,178,'Kılavuz tel','Tel kateterin içinden trakeaya ilerletilir. [[K7 s. 616]]')
        ]},
        {ad:'Dilatatör ve tüp',resim:'img/klinik/02d-tel.webp',en:1024,boy:342,kirp:[680,0,344,342],noktalar:[
          nokta(974,286,'Dilatatör','Konik uç tel üzerinden ilerleyerek giriş yolunu genişletir. [[K7 s. 616]]'),
          nokta(809,187,'Solunum tüpü','Dilatatör tel üzerinden geçirildikten sonra solunum tüpü yerleştirilir. [[K7 s. 616]]')
        ]}
      ]
    },
    blok_res:{
      baslik:'Uyanık entübasyonda üç blok yeri',
      giris:'Ağız içindeki ve boyundaki üç hedefi seçin. [[K7 s. 630–631]]',
      gorunumler:[{ad:'Yandan görünüm',resim:'img/klinik/02d-blok.webp',en:1024,boy:936,noktalar:[
        nokta(598,312,'Palatoglossal arkın tabanı','Ön tonsil plikasının tabanına iki taraflı enjeksiyon glossofarengeal sinirin dallarını bloke eder. [[K7 s. 630–631]]'),
        nokta(669,436,'Tirohiyoid membran','Üst larengeal sinirin iç dalı, hiyoidin büyük boynuzunun 1 cm altında hedeflenir. [[K7 s. 631]]'),
        nokta(498,729,'Krikotiroid membran','Transtrakeal blokta bu membran geçilir ve hava aspirasyonuyla lümen doğrulanır. [[K7 s. 631]]')
      ]}]
    },
    boyun:{baslik:'Ön boyunda iki farklı membran',giris:'Ön boyun erişiminde krikotiroid membran geçilir. [[K7 s. 616]] Üst larengeal sinirin iç dalı tirohiyoid membranı deler. [[K7 s. 631]]',
    gorunumler:[{ad:'Önden',resim:'img/klinik/02d-boyun.webp',en:1024,boy:683,noktalar:[
      nokta(510,113,'Hiyoid','Üst larengeal blok tarifinde ilk olarak hiyoid kemik bulunur. [[K7 s. 631]]'),
      nokta(489,169,'Tirohiyoid membran','Üst larengeal sinirin iç dalı bu membranı geçer. [[K7 s. 631]]'),
      nokta(507,302,'Tiroid kıkırdak','Kafın bu düzeyde palpe edilmesi yetersiz tüp derinliğini düşündürür. [[K7 s. 624]]'),
      nokta(508,431,'Krikotiroid membran','Cerrahi krikotirotomide yatay kesiyle açılıp solunum tüpünün yerleştirildiği membran buradadır. [[K7 s. 616]]')
    ]}]},
    stabilizasyon:{baslik:'Hat içi stabilizasyonda baş desteği',giris:'Kitabın servikal yaralanma şüphesindeki laringoskopi örneğinde bir ekip üyesi baş ve boynu sabit tutar. [[K7 s. 629]]',
    gorunumler:[{ad:'Baş desteği',resim:'img/klinik/02d-stabilizasyon.webp',en:1024,boy:1086,noktalar:[
      nokta(320,300,'Manuel destek','Bir kişi laringoskopi sırasında baş ve boyun hareketini önlemek için başı sabit tutar. [[K7 s. 629]]'),
      nokta(666,681,'Servikal boyunluk','Kitabın tarif ettiği uygulamada takılı olan servikal boyunluk yerinde bırakılır. [[K7 s. 629]]'),
      nokta(169,566,'Sırt tahtası','Laringoskopi sırasında hasta sırt tahtası üzerinde desteklenir. [[K7 s. 629]]')
    ]}]},
    maske:{baslik:'Entübasyon amaçlı larengeal maske',giris:'Maskenin kanalı, ventilasyon yeterliyse üzerine tüp yüklenmiş bronkoskopun trakeaya ilerlemesine olanak verir. [[K7 s. 634]]',
    gorunumler:[{ad:'Cihazın dış görünümü',resim:'img/klinik/02d-laringeal-maske.webp',en:1024,boy:683,noktalar:[
      nokta(71,101,'Proksimal açıklık','ETT yüklenmiş fiberoptik bronkoskop yeterli ventilasyon sağlanan maskenin kanalına buradan girer. [[K7 s. 634]]'),
      nokta(282,408,'Entübasyon kanalı','Bronkoskop ve üzerine yüklenen ETT maskenin kanalı içinden ilerletilebilir. [[K7 s. 634]]'),
      nokta(800,576,'Larengeal maske','Videolaringoskopi ve bujiyle entübasyon başarısız olduğunda kitap entübasyon amaçlı larengeal maske denenmesini önerir. [[K7 s. 634]]')
    ]}]}
  };
})();

// Şekil kurulunca bu metinlerden yalnız seçilen yol görünür.
const KL02D_SEMALAR = {
  tel:[
    ['Giriş','Krikotiroid membran','Trakeaya kateter','Enjektöre bağlı kateter krikotiroid membrandan ilerletilir. [[K7 s. 616]] Tel geçirilmeden önce enjektöre havanın aspire edilebilmesi trakea içinde bulunulduğunu gösterir. [[K7 s. 616]]'],
    ['Kılavuz','Kateter lümeni','Trakeaya tel','Kılavuz tel kateterin içinden trakeaya ilerletilir. [[K7 s. 616]] Kateter çıkarılırken tel giriş yolunu korur ve cilde telin girdiği noktada kesi yapılır. [[K7 s. 617]]'],
    ['Dilatasyon','Tel üzerinde dilatatör','Solunum tüpü','Dilatatör kılavuz telin üzerinden ilerletilir. [[K7 s. 616]] Tüp ve introdüser telin üzerinden birlikte geçirilerek trakeaya yerleştirilir. [[K7 s. 618]]']
  ],
  monitor:[
    ['Satürasyon ↓','Oksijen ve ventilasyon','İki akciğeri dinle','Devreyi kontrol ederken iki hemitorakstaki sesleri karşılaştırın. [[K7 s. 619]] Çocukta tüpün bronşa ilerlemesi, obez hastada ise düşük fonksiyonel rezidüel kapasite ve atelektazi özellikle akla gelir. [[K7 s. 619]]'],
    ['ETCO₂ ↓','Dolaşım veya devre','Emboli · kaçak','Ani düşüşte pulmoner tromboemboli ile venöz hava embolisi ayırıcı tanıdadır. [[K7 s. 620]] Kalp debisini aniden düşüren başka bir olay ya da devre kaçağı da aynı sinyali oluşturabilir. [[K7 s. 620]]'],
    ['ETCO₂ ↑','Atılım veya üretim','Absorban ve devre','Hipoventilasyonda atılım yetersiz kalabilir. [[K7 s. 620]] Sepsis ve malign hipertermide artan üretimi, devrede ise tükenmiş absorbanı veya arızayı araştırın. [[K7 s. 620]]'],
    ['Basınç ↑','Tüp açıklığı','Akciğer kompliyansı','Tüpü aspire ederek açıklığı kontrol edin. [[K7 s. 620]] Oskültasyon bronkospazmı, ödemi, bronşa yerleşmiş tüpü veya pnömotoraksı ayırt etmeye yardımcı olabilir. [[K7 s. 620]]'],
    ['Basınç ↓','Devre bütünlüğü','Tüp hâlâ yerinde mi?','Aynı devrede daha düşük hava yolu basıncı görülürse kaçak araştırılır. [[K7 s. 620]] İstemsiz ekstübasyon da bu değişikliğe neden olabilir. [[K7 s. 620]]']
  ],
  derinlik:[
    ['Özofagus','Kordlardan geçiş','Ekspirasyonda CO₂','Tüpün kordlar arasından geçtiğini görün ve ekspirasyon gazında CO₂ arayın. [[K7 s. 623]] Mide üzerinde fokurdama duyulması ve bilateral solunum seslerinin yokluğu özofagus yerleşimi açısından uyarıcıdır. [[K7 s. 623]]'],
    ['Fazla derin','Ana bronş','Tek taraflı ses','Trakeal yerleşim daha önce doğrulanmış olsa bile seslerin tek taraflı hâle gelmesi bronş entübasyonunu düşündürür. [[K7 s. 623–624]] Kaf şişirilirken sternal çentikte hissedilememesi, solunum balonunun sertleşmesi ve yüksek tepe basıncı bu olasılığı destekler. [[K7 s. 624]]'],
    ['Fazla sığ','Larinkste kaf','Hipofarenkse kayma','Kaf şişirilirken tiroid kıkırdak üzerinde hissediliyorsa tüp yeterince ilerlememiş olabilir. [[K7 s. 624]] Kaf larinksi zedeleyebilir ve tüp ucu yukarıya, hipofarenkse kayabilir. [[K7 s. 624]]']
  ],
  duzey:[
    ['Öksürme','Yüzeyel anestezi','Ekstübasyonu ertele','Farenks aspirasyonuna öksürme veya nefes tutmayla yanıt veren hastada laringospazm riski yüksektir. [[K7 s. 620]] Derin anestezi ile uyanıklık arasındaki bu geçiş döneminden kaçınılır. [[K7 s. 620]]'],
    ['Yanıt yok','Derin anestezi','Aspirasyon riskini tart','Uyarana yanıt olmaması derin düzeyi destekler. [[K7 s. 620]] Öksürüğün etkileri sakıncalıysa bu seçenek düşünülebilir, ancak aspirasyon riski ve sonrasında hava yolunun korunabilirliği hesaba katılmalıdır. [[K7 s. 620–621]]'],
    ['Amaçlı hareket','Uyanık hasta','Öksürüğe hazırlık','Göz açma veya amaçlı hareket yeterli uyanıklığın ipucudur. [[K7 s. 620]] Tüp üzerindeyken öksürmeye bağlı basınç artışları ve özellikle astımlı hastada bronkospazm dikkate alınır. [[K7 s. 620]]']
  ],
  cikis:[
    ['Hazır oluş','Kas gücü ve derinlik','Farenksi aspire et','Nöromüsküler blokerin etkisinin yeterince geçtiğini gösterin. [[K7 s. 620]] Derin veya uyanık ekstübasyon seçeneklerinin her ikisinde de kan ve sekresyonların aspire edilmesi riskini azaltmak için farenks temizlenir. [[K7 s. 621]]'],
    ['Oksijen','Tüp yerindeyken','%100 oksijen','Tüp çıktıktan sonra hava yolu yeniden kurulamayabilir. [[K7 s. 621]] Bu olasılığa karşı hastaya tüp henüz trakeadayken %100 oksijenle ventilasyon uygulanır. [[K7 s. 621]]'],
    ['Tüpü çıkarma','Bağı çöz · kafı indir','Tek düzgün hareket','Tüpün tespit bandını veya bağını ekstübasyondan hemen önce çözün ve kafı indirin. [[K7 s. 621]] Tüpü tek ve düzgün bir hareketle çıkardıktan sonra yüze oksijen maskesi yerleştirin. [[K7 s. 621]]'],
    ['Nakil','Yüz maskesi','Derlenme alanına geçiş','Tüp çıkarıldıktan sonra oksijenin verildiği yol değişir. [[K7 s. 621]] Yüz maskesinden oksijen verilmesi, anestezi sonrası bakım alanına nakledilirken de devam eder. [[K7 s. 621]]']
  ],
  perfuzyon:[
    ['Kaçak kesiliyor','Genellikle ≥20 mmHg','Yerel akım %75 azalır','Rutin pozitif basınçlı ventilasyonda yalnız sızdırmazlık sağlayacak kadar şişirilmiş kaf bile temas ettiği bölgede kan akımını azaltır. [[K7 s. 623]] Kitap bu koşulda trakeal akımdaki azalmayı %75 olarak bildirir. [[K7 s. 623]]'],
    ['Kapiller bası','Yaklaşık 30 mmHg','İskemik hasar','Duyarlı dokular üzerinde süren bası, yaklaşık 30 mmHg olan kapiller-arteriyoler basıncı geçtiğinde iskemiye yol açabilir. [[K7 s. 622–623]] İnflamasyonu ülserasyon, granülasyon ve darlık izleyebilir. [[K7 s. 623]]'],
    ['Perfüzyon azalıyor','Hipotansiyon veya ek bası','Mukozal akım durabilir','Kafın daha da şişirilmesiyle veya indüklenmiş hipotansiyonla mukozanın kan akımı tamamen ortadan kalkabilir. [[K7 s. 623]] Aynı bölgedeki bası değerlendirilirken hastanın dolaşım durumu da önem taşır. [[K7 s. 623]]']
  ],
  zaman:[
    ['Girişim','Bleyd ve tüp geçişi','Travma · refleks yanıt','Girişim anında diş ve yumuşak doku travmasının yanında yanlış yerleşimi sorgulayın. [[K7 s. 621]] Kafın delinmesi ve laringospazm da bu aşamada görülebilir. [[K7 s. 622]]'],
    ['Tüp yerinde','Basınç ve yer değişimi','Mukoza · tüp açıklığı','Tüp sabit görünse bile kafın larinks düzeyine kayması veya bronş entübasyonu mümkündür. [[K7 s. 622]] Temas yüzeylerindeki ülserasyon ve tüpün tıkanması aynı dönemin farklı sorunlarıdır. [[K7 s. 622]]'],
    ['Tüp çıktı','Ses ve hava yolu','Ödem · aspirasyon','Ses kısıklığı vokal kord paralizisi veya granülomdan kaynaklanabilir. [[K7 s. 622]] Hava yolu açıklığını etkileyen ödem ve stenozun yanında yutma güvenliğini etkileyen larengeal işlev bozukluğunu değerlendirin. [[K7 s. 622]]']
  ],
  spazm:[
    ['Tetiklenme','Sekresyon veya tüp','Glottisin kapanması','Üst larengeal sinirin duyusal uyarılması larenks kaslarında güçlü ve istemsiz kasılma oluşturabilir. [[K7 s. 625]] Ekstübasyonda tüpün geçişi veya farenksteki sekresyon bu refleksi başlatabilir. [[K7 s. 625]]'],
    ['İlk yanıt','Maske ve balon','Nazik pozitif basınç','Kitabın seçenekleri %100 oksijenle nazik pozitif basınçlı ventilasyon veya 1–1,5 mg/kg intravenöz lidokaindir. [[K7 s. 625]] Kapalı hava yoluna karşı şiddetli inspirasyon negatif basınçlı akciğer ödemine yol açabilir. [[K7 s. 625]]'],
    ['Spazm ve hipoksi','Süksinilkolin','Kontrollü ventilasyon','Spazm devam eder ve hipoksi gelişirse 0,25–0,5 mg/kg süksinilkolin gerekebilir. [[K7 s. 625]] Amaç larenks kaslarının gevşemesiyle kontrollü ventilasyona geçebilmektir. [[K7 s. 625]]']
  ],
  vaka:[
    ['Trismus','Sınırlı ağız açıklığı','Uyanık yolu planla','Apse vakasında ağız açıklığını trismus kısıtlar, bilgisayarlı tomografi hava yolunun sola itildiğini gösterir. [[K7 s. 629]] Maske oturabilecek görünse bile bunlar indüksiyonu erteleme nedenleridir. [[K7 s. 629]]'],
    ['Püy riski','Aspirasyon riski','Refleksleri koru','Apsenin ağız içine boşalması aspirasyon pnömonisi olasılığını artırır. [[K7 s. 628]] Bu riski taşıyan hastada lokal anesteziyi nazal pasajlarla sınırlamak daha uygun olabilir. [[K7 s. 632]]'],
    ['Boyunda şişlik','Bozulmuş anatomi','Deneyimli cerrahi ekip','Retrograd tel veya kateter geçirme kuramsal seçeneklerdir, ancak bu vakadaki şişlik ve anatomik bozulma uygulamayı zorlaştırır. [[K7 s. 632–633]] Deneyimli yardımın hemen hazır bulunması önemlidir. [[K7 s. 633]]']
  ],
  blok:[
    ['Orofarenks','Palatoglossal ark','Glossofarengeal dallar','Dilin arka üçte biri ile orofarenks duyusunu taşıyan dallar iki taraflı hedeflenir. [[K7 s. 630]] Ön tonsil plikası tabanına her yanda 2 mL lokal anestezik verilir. [[K7 s. 630]]'],
    ['Üst larengeal','Hiyoid büyük boynuzu','Tirohiyoid membran','İç dalın tirohiyoid membranı deldiği bölgeyi hiyoidin büyük boynuzuna göre bulun. [[K7 s. 631]] Kitap her iki tarafta boynuzun 1 cm altına 3 mL %2 lidokain tarif eder. [[K7 s. 631]]'],
    ['Trakea','Krikotiroid membran','Ekspirasyon sonu','Membran geçilince enjektöre hava gelmesi trakeal konumu doğrular. [[K7 s. 631]] Ekspirasyon sonunda verilen 4 mL %4 lidokain, ardından gelen inspirasyon ve öksürükle dağılır. [[K7 s. 631]]']
  ],
  kurtarma:[
    ['Video ve buji başarısız','Entübasyon amaçlı maske','Ventilasyonu değerlendir','Beklenmeyen güçlükte videolaringoskopi ve bujiyle entübasyon başarısız olursa entübasyon amaçlı larengeal maske denenir. [[K7 s. 634]] Sonraki fiberoptik geçiş için maske üzerinden ventilasyon yeterli olmalıdır. [[K7 s. 634]]'],
    ['Ventilasyon yeterli','Maskeden FOB ve tüp','Karinayı gör','ETT önce fiberoptik bronkoskopa yüklenir ve bronkoskop larengeal maske içinden trakeaya yönlendirilir. [[K7 s. 634]] Yerleşimi doğrulamak için trakeanın sonunda karina görülür. [[K7 s. 634]]'],
    ['Oksijenasyon olanaksız','Entübasyon da olanaksız','Ön boyun erişimi','Ventilasyonun yetersiz kaldığı dalda hem entübasyon hem oksijenasyon başarısızsa ön boyundan hava yolu gerekir. [[K7 s. 616]] Kitap, yerel ekibin tercih ettiği yöntemi acilden önce simülasyonda çalışmasını önerir. [[K7 s. 619]]']
  ]
};

(() => {
  // Her metin parçası tek bir kaynak sayfasına veya sayfa aralığına bağlıdır.
  const bilgi = (sayfa, metin) => metin.split(/(?<=\.)\s+/u)
    .map(cumle => cumle + ' [[K7 s. ' + sayfa + ']]').join(' ');
  const kart = (ad, sayfa, metin) => '<div class="card"><h3>'+ad+'</h3><p>'+bilgi(sayfa,metin)+'</p></div>';
  const sekil = (id, ad) => '<div class="viz"><div class="viz-head">'+ad+'</div><div data-viz="kl02d_'+id+'">'+(KL02D_RESIMLER[id] ? KL02D_RESIMLER[id].gorunumler[0].noktalar.map(n=>'<p><b>'+n.ad+'</b> '+n.metin+'</p>').join('') : '')+(KL02D_SEMALAR[id] || []).map(([ad,,,metin])=>'<p><b>'+ad+'</b> '+metin+'</p>').join('')+'</div><p class="viz-cap"></p></div>';
  const nav = [['fona','Ön boyun erişimi'],['izlem','Monitör bulguları'],['konum','Tüp konumu'],['ekstubasyon','Ekstübasyon'],['hasar','Komplikasyonlar'],['refleks','Refleks yanıtlar'],['vaka','Apse vakası'],['blok','Uyanık girişim'],['kurtarma','Kurtarma planı'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
  SAYFALAR['dersler/klinik/02d'] = {
    grup:'dersler', eyebrow:'Klinik · Bölüm 2 · Ders 02d', baslik:'Cerrahi hava yolu, ekstübasyon, komplikasyonlar ve zor hava yolu yönetimi',
    lede:'Tüp takıldıktan sonra satürasyon düşerse önce neyi kontrol edersiniz? Trismusu olan bir hastada hava yolunu kaybetmeden indüksiyona nasıl geçersiniz?',
    html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad],i)=>'<button type="button" data-scroll="kl02d-'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl02d-fona"><h2>Ön boyundan hava yolu hangi durumda gerekir?</h2>
<p class="intro">${bilgi(616,'Entübasyon ve oksijenasyon birlikte başarısız olduğunda ön boyundan hava yolu (FONA) gerekir. Seçilmiş hastalarda bu durum öngörülerek önceden de erişim sağlanabilir.')}</p>
${sekil('boyun','Membranları ayırt edin')}
${sekil('tel','Seldinger setinde kılavuzun rolü')}
${sekil('tel_res','Seldinger tekniğinde kateter, tel ve tüp')}
<p>${bilgi(616,'Trakeostomi çoğunlukla elektif bir cerrahi girişimdir. Acil seçenekler arasında cerrahi krikotirotomi, kateter veya iğneyle krikotirotomi, transtrakeal jet ventilasyonu ve retrograd entübasyon yer alır.')}</p>
<div class="kl02d-kartlar">
${kart('Bistüri ile erişim', '616–619','Cerrahi krikotirotomide krikotiroid membran yatay kesiyle açılır ve solunum tüpü yerleştirilir. Kitabın aktardığı Difficult Airway Society yaklaşımı, ön boyun erişimi için bistüri, buji ve küçük bir endotrakeal tüpü (ETT) tercih eder.')}
${kart('Tel üzerinden erişim','616–618','Seldinger setinde enjektöre bağlı kateter membrandan trakeaya geçirilir. Hava aspire edilince kılavuz tel ilerletilir, kateter çıkarılır ve telin giriş yerinde kesi yapılır. Dilatatör tel üzerinden ilerletilir, ardından tüp introdüseriyle birlikte trakeaya yerleştirilir.')}
${kart('Kateterle oksijen verme',618,'Enjektöre takılı 16 G veya 14 G intravenöz kanül membrandan karina yönüne ilerletilir ve hava aspire edilir. Jet sistemi varsa bağlanır, kanül sabitlenir ve oksijen birer saniyelik kısa atımlarla verilir. Basınç kanülü dışarı itebilir ve deri altına oksijen verilmesi ağır amfizeme neden olabilir.')}
${kart('Ekspirasyon yolu',618,'Verilen gazın dışarı çıkabilmesi barotravmayı önlemek için gereklidir. Subkütan veya mediastinal amfizem gelişebilir, oksijenlenme yeterli görünürken karbondioksit birikebilir. Jetle geçici ventilasyon sonrasında genellikle cerrahi hava yolu ya da trakeal entübasyon gerekir. Kitap, kurtarmada jet tekniği yerine bistüriyle krikotirotominin giderek daha çok tercih edildiğini bildirir.')}
${kart('Jet sistemi bulunmuyorsa',618,'Kitap, katetere 3 mL enjektör takılıp pistonunun çıkarılmasını ve gövdeye iç çapı 7,0 mm olan ETT’nin konnektörünün oturtulmasını tarif eder. Buradan solunum devresi veya kendiliğinden şişen balon bağlanabilir. Bu düzenekte de ekspirasyon için yeterli çıkış gerekir.')}
${kart('Retrograd yol','618–619','Membrandan geçen kateter içindeki tel başa yönlendirilerek ağız veya burundan çıkarılır. Boyundaki uç, membran içinden kaybolmaması için klemple tutulur. Tel, üzerine tüp yüklenmiş fiberoptik bronkoskoptan (FOB) geçirilerek yerleştirme ve doğrulamaya yardım eder. Alternatif olarak küçük bir ETT tel üzerinden ilerletilir ve konum sağlanınca tel çekilir. Membrandan geçirilen epidural iğne ve kateter de telin yerini alabilir.')}
</div><p>${bilgi(619,'Acil durumda ekibin tanıdığı bir tekniği kullanabilmesi için yerel olarak tercih edilen yöntemlerin simülasyonda çalışılması özellikle önerilir.')}</p>
<a href="#/dersler/anatomi/01c">Larinks anatomisini inceleyin →</a></section>

<section class="wrap blk ders-sec" id="kl02d-izlem"><h2>Tüp takıldıktan sonra hangi sinyal değişti?</h2>
<p class="intro">${bilgi(619,'Tüp yerleştirilince iki akciğerde solunum sesleri hemen dinlenir. Dalga biçimli soluk sonu karbondioksit (ETCO₂) ölçümü altın standarttır, ancak CO₂ üretimi için kalp debisinin bulunması gerekir.')}</p>
${sekil('monitor','Monitördeki değişikliği seçin')}
<div class="kl02d-kartlar">
${kart('Satürasyon düşüyor',619,'Özellikle bebekte ve küçük çocukta tüpün bronşa ilerlemesi sık bir nedendir. Oksijen kaynağının açık olup olmadığı, hastanın ventile edilip edilmediği ve devrenin bütünlüğü kontrol edilir. Hemen her akciğer hastalığı ventilasyon/perfüzyon uyumsuzluğuna yol açabilir.')}
${kart('Akciğerleri karşılaştırın',619,'İki taraflı solunum sesi aranırken hışıltı, ronküs ve raller dinlenir. Neden belirsizse ameliyat sırasında akciğer grafisi veya yatak başı ultrasonografi gerekebilir. Fiberoptik bronkoskopi hem tüpün yerini gösterir hem mukus tıkaçlarının temizlenmesini sağlar.')}
${kart('Oksijenlenmeye yönelik müdahale',619,'Bronkospazmda bronkodilatör verilir ve inhalasyon anestezisi derinleştirilir. Obez hastada azalmış fonksiyonel rezidüel kapasite ve atelektazi desatürasyona katkıda bulunabilir. Ekspirasyon sonunda pozitif basınç uygulanması oksijenlenmeyi iyileştirebilir.')}
${kart('ETCO₂ düşüyor',620,'Ani düşüşte pulmoner tromboemboli ve venöz hava embolisi akla gelir. Kalp debisini aniden azaltan diğer nedenler ve devre kaçağı da araştırılır.')}
${kart('ETCO₂ yükseliyor',620,'Hipoventilasyon, malign hipertermi veya sepsiste artmış CO₂ üretimi, tükenmiş CO₂ absorbanı ve solunum devresindeki arıza farklı olasılıklardır.')}
${kart('Hava yolu basıncı değişiyor',620,'Yükseliş, tüpte tıkanma ya da kıvrılma veya akciğer kompliyansında azalmayı düşündürür. Tüpün açıklığı aspirasyonla kontrol edilir. Oskültasyonda bronkospazm, akciğer ödemi, bronş entübasyonu ve pnömotoraks bulguları aranır. Basınç düşüşünde devre kaçağı veya istemsiz ekstübasyon araştırılır.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-konum"><h2>Trakeada görülen tüp doğru derinlikte mi?</h2>
<p class="intro">${bilgi('623–624','Tüpün vokal kordlardan geçtiğini görmek özofagus entübasyonunu dışlamaya yardım eder. Trakeaya girmiş bir tüp yine de bir ana bronşa kadar ilerlemiş veya kafı larinkste kalmış olabilir.')}</p>
${sekil('derinlik','Konumu bulgularla eşleştirin')}
<div class="kl02d-kartlar">
${kart('Özofagus',623,'Fark edilmeyen özofagus entübasyonu yıkıcı sonuçlar doğurabilir. Tüpün kordlar arasından geçişini izleyin, iki hemitoraksı dinleyin ve ventilasyon sırasında mide üzerinde fokurdama sesi arayın. Ekspire edilen CO₂ en güvenilir otomatik göstergedir. Akciğer grafisi, hava yolu ultrasonografisi veya FOB doğrulamaya yardım edebilir.')}
${kart('Ana bronş','623–624','Derine ilerletilen tüp genellikle sağ ana bronşa girer, çünkü sağ bronşun trakeayla yaptığı açı sola göre daha az keskindir. Tek taraflı solunum sesi, beklenmedik hipoksi, kaf şişirilirken sternal çentikte hissedilememesi ve balonun sertleşmesi ipucudur. Tepe inspiratuvar basınç artabilir. Yüksek inspiratuvar oksijen konsantrasyonunda pulse oksimetri bu hatayı güvenilir biçimde göstermez.')}
${kart('Larinks ve boyun hareketi',624,'Tiroid kıkırdak üzerinde hissedilen kaf, tüpün sığ yerleştiğini düşündürür. Larengeal travma ve tüp ucunun hipofarenkse kayması mümkündür. Asgari değerlendirme akciğer oskültasyonu, rutin kapnografi ve gerektiğinde kaf palpasyonunu içerir. Pozisyon değişince konum yeniden doğrulanır. Boyun ekstansiyonu veya yana rotasyon çoğunlukla ucu karinadan uzaklaştırır, fleksiyon yaklaştırır.')}
</div>
${sekil('hareket','Boyun hareketi tüp ucunu hangi yöne taşır?')}
<p class="viz-foot">Şematik gösterim · Tüpün konumu hasta yeniden pozisyonlandığında kontrol edilir. [[K7 s. 624]]</p>
<div class="kl02d-kartlar">
${kart('Perforasyonu tanıyın',624,'Zorlayıcı girişimden kaçınılır. Özofagus entübasyonu rüptür ve mediastinite yol açabilir. Şiddetli boğaz ağrısı, ateş, sepsis ve krepitasyonla fark edilen deri altı hava uyarıcıdır. Ölümü önlemek için erken müdahale gerekir. Özofagus perforasyonundan kuşkulanıldığında kulak burun boğaz veya göğüs cerrahisi görüşü alınması önerilir. Tekrarlanan zorlayıcı girişimler veya kafın kordların alt yüzüne uyguladığı aşırı basınç vokal kordları zedeleyebilir.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-ekstubasyon"><h2>Ekstübasyon için doğru anı seçmek</h2>
<p class="intro">${bilgi(620,'Genellikle hasta ya derin anestezideyken ya da uyandığında ekstübe edilir. Her iki seçenekte de önce nöromüsküler bloktan yeterli derlenme gösterilmelidir.')}</p>
${sekil('duzey','Farenks aspirasyonuna yanıt kararı nasıl değiştirir?')}
<div class="kl02d-kartlar">
${kart('Yüzeyel anestezi',620,'Farenks aspirasyonu sırasında nefes tutma veya öksürme yüzeyel düzeyi düşündürür. Derin anestezi ile uyanıklık arasındaki bu dönemde laringospazm riski arttığı için tüpün çıkarılmasından kaçınılır. Uyarana hiç yanıt olmaması derin anesteziyle uyumludur. Göz açma veya amaçlı hareket ise ekstübasyon için yeterli uyanıklığı düşündürür.')}
${kart('Uyanık ekstübasyonun yükü',620,'Uyanık hastanın tüpe karşı öksürmesi kalp hızını, santral venöz ve arteriyel basıncı artırır. Kafa içi, karın içi ve göz içi basınçlar da yükselir. Yara ayrışabilir veya kanama artabilir. Astımlı hastada uyanıkken tüpün varlığı bronkospazmı tetikleyebilir.')}
${kart('Yanıtı azaltma','620–621','Bazı uygulayıcılar öksürüğün etkilerini sınırlamak için aspirasyon ve ekstübasyondan 1–2 dakika önce 1,5 mg/kg intravenöz lidokain verir. Bu etkileri tolere edemeyecek hastada derin ekstübasyon tercih edilebilir. Bu seçim için aspirasyon riski düşük olmalı ve tüp çıktıktan sonra hava yolu açıklığını korumakta güçlük beklenmemelidir.')}
</div>
${sekil('cikis','Ekstübasyon ve nakil sırası')}
<div class="kl02d-kartlar">
${kart('Tüp çıkmadan önce',621,'Kan ve sekresyonların aspirasyon riskini azaltmak için farenks iyice aspire edilir. Tüp çıkarıldıktan sonra hava yolunu yeniden sağlamada güçlük yaşanabileceği için hasta %100 oksijenle ventile edilir. Hemen öncesinde tüpün bandı veya bağı çözülür ve kafı indirilir.')}
${kart('Çıkarırken ve nakilde',621,'Tüp tek ve düzgün bir hareketle çekilir. Yüz maskesiyle oksijen verilir ve anestezi sonrası bakım alanına nakil boyunca sürdürülür.')}
</div></section>
<section class="wrap blk ders-sec" id="kl02d-hasar"><h2>Komplikasyonu zamanına göre aramak</h2>
<p class="intro">${bilgi('621–622','Laringoskopi ve entübasyonun komplikasyonları girişim anında, tüp yerindeyken veya ekstübasyondan sonra ortaya çıkabilir. Hipoksi ve hiperkarbinin yanı sıra yerleşim hataları, diş ve hava yolu travması, refleks yanıtlar ve cihaz arızaları değerlendirilir.')}</p>
${sekil('zaman','Komplikasyonların zaman çizelgesi')}
<div class="kl02d-kartlar">
${kart('Laringoskopi ve tüp geçişi','621–622','Tüp özofagusa ya da bronşa girebilir, kaf larinkste kalabilir veya delinebilir. Metal bleyd ve sert tüp diş hasarı, dudak, dil veya mukoza yırtığı, boğaz ağrısı, mandibula çıkığı ya da retrofarengeal diseksiyonla ilişkili olabilir. Hipoksi, hiperkarbi, hipertansiyon, taşikardi, kafa içi ve göz içi basınç artışı ve laringospazm bu dönemde görülebilir. Diş hasarı genellikle düşük tutarlı olsa da sık rastlanan bir tazminat talebi nedenidir.')}
${kart('Tüp yerindeyken',622,'Tüp istemeden çıkabilir, bronşa ilerleyebilir veya kaf larinks düzeyine kayabilir. Mukoza inflamasyonu ve ülserasyonu, burunda sıyrılma, tüpte tıkanma ve yangın ya da patlama bu dönemin komplikasyonlarıdır.')}
${kart('Tüp çıktıktan sonra',622,'Glottiste, subglottiste veya trakeada ödem ve darlık gelişebilir. Ses kısıklığının altında vokal kord granülomu ya da paralizisi yatabilir. Larengeal işlev bozukluğu ve aspirasyonun yanı sıra laringospazm ve negatif basınçlı akciğer ödemi görülebilir.')}
</div>
${sekil('perfuzyon','Basının mukozal kan akımına etkisi')}
<div class="kl02d-kartlar">
${kart('Kaf basıncı ve perfüzyon','622–623','Dış bası kapiller-arteriyoler basıncı (yaklaşık 30 mmHg) aşarsa iskemi, inflamasyon, ülserasyon, granülasyon ve sonunda stenoz gelişebilir. Pozitif basınçlı ventilasyonda kaçağı önleyen en düşük kaf basıncı bile (genellikle en az 20 mmHg) temas bölgesindeki trakeal kan akımını %75 azaltır. Kafın daha fazla şişirilmesi veya indüklenmiş hipotansiyon mukozal akımı tamamen kesebilir.')}
${kart('Çocukta krup',623,'Entübasyon sonrası glottik, larengeal ya da trakeal ödemin yol açtığı krup özellikle çocukta ağır seyredebilir. Ekstübasyon sonrası ödemi önlemede kortikosteroidlerin yararı tartışmalıdır. Sık kullanılan örnek deksametazon 0,2 mg/kg, en çok 12 mg’dır.')}
${kart('Ses ve boğaz yakınmaları',623,'Kaf basısı veya başka bir travmayla rekürren larengeal sinir hasarlanırsa vokal kord paralizisi, ses kısıklığı ve aspirasyon riski doğar. Obezite, birden çok entübasyon girişimi ve uzun anestezi süresi ses kısıklığıyla ilişkili görünür. Tüp ucuna veya kafına suda çözünen kayganlaştırıcı ya da lokal anestezik jel sürmek yakınmaları azaltmamış, bazı çalışmalarda artırmıştır. Kadınlarda 6,5, erkeklerde 7,0 boy tüplerle daha az boğaz ağrısı bildirilmiştir.')}
${kart('Tekrar denemeden önce',623,'Zor entübasyonda tekrarlanan laringoskopi periglottik ödem oluşturabilir. Başlangıçta maskeyle ventile edilebilen hastada da maske ventilasyonu artık mümkün olmayabilir.')}
${kart('Cihazı değerlendirin',625,'Valf ve kaf hasarı seyrek değildir, tüp takılmadan önce dikkatle incelenir. Kıvrılma, aspire edilen yabancı cisim veya lümende koyulaşıp kuruyan sekresyonlar tüpü tıkayabilir. Oksijen veya azot protoksitten zengin ortamda koter ya da lazer polivinil klorür tüpü tutuşturabilir.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-refleks"><h2>Hava yolu uyarısına verilen yanıt</h2>
<p class="intro">${bilgi('624–625','Yüzeyel genel anestezide laringoskopi ve entübasyon hipertansiyon ve taşikardiye yol açar. Larengeal maske yerleştirilirken hemodinamik değişiklikler genellikle daha azdır.')}</p>
${sekil('spazm','Laringospazmda uyarandan ventilasyona')}
<div class="kl02d-kartlar">
${kart('Hemodinamik yanıt','624–625','Laringoskopiden kısa süre önce intravenöz propofol, lidokain, opioid, beta bloker veya daha derin inhalasyon anestezisi yanıtı hafifletebilir. Geçici hipertansiyonu sınırlayabilen ilaçlar arasında sodyum nitroprussid, nitrogliserin, esmolol, nikardipin ve klevidipin bulunur. Özellikle ventriküler erken vurular yüzeyel anesteziye işaret edebilir. Kafa içi ve göz içi basınçlar da yükselebilir.')}
${kart('Glottisin kapanması',625,'Üst larengeal sinirin duyusal uyarılması larenks kaslarının güçlü, istemsiz kasılmasına neden olabilir. Farenks sekresyonları ve ekstübasyonda tüpün larinksten geçmesi tetikleyicilerdir. Derin anestezide ya da iyice uyanınca ekstübasyon çoğu kez koruyucudur, ancak uyanık hastada da nadiren spazm gelişebilir.')}
${kart('Ventilasyonu yeniden sağlama',625,'Maske ve anestezi balonuyla %100 oksijen kullanılarak nazik pozitif basınçlı ventilasyon uygulanır veya intravenöz lidokain (1–1,5 mg/kg) verilir. Spazm sürer ve hipoksi gelişirse larenks kaslarını gevşetip kontrollü ventilasyona izin vermek için süksinilkolin (0,25–0,5 mg/kg) gerekebilir. Buna küçük doz propofol veya başka bir anestezik eklenebilir.')}
${kart('Kapalı glottise karşı soluma',625,'Hava almak için çabalayan hastada büyük negatif intratorasik basınç akciğer ödemine yol açabilir. Bu komplikasyon özellikle sağlıklı ve fiziksel açıdan güçlü hastalarda görülür. Uzamış entübasyon ve genel anesteziden sonra larengeal reflekslerin baskılanması ise aspirasyonu kolaylaştırır.')}
${kart('Bronkospazm',625,'Entübasyonun tetikleyebildiği bir diğer refleks yanıt bronkospazmdır. En sık astımlı hastalarda görülür ve bazen endobronşiyal entübasyonun ipucudur.')}
${kart('COVID-19 ve ekibin korunması',626,'Entübasyon aerosol oluşturur ve yakındaki çalışanları enfeksiyon riskine sokar. Kişisel koruyucu donanımı giyip çıkarma gerçek girişimden önce çalışılmalıdır. Kitabın yazıldığı dönemde erken entübasyon yaklaşımı yerini daha fazla ek oksijen ve uyanık pron pozisyonuna bırakmaktaydı, bu da entübasyon gereksinimini azaltabilir. İlk öneriler videolaringoskopiyi, mümkünse uyanık girişimden kaçınmayı ve balon-maske ventilasyonunu önlemek için hızlı seri indüksiyonu içeriyordu. Yazarlar önerilerin değişebileceğini vurgular ve güncel ulusal enfeksiyon kontrol önerilerine başvurulmasını ister.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-vaka"><h2>Vaka · Sağ submandibular apse</h2>
<p class="intro">${bilgi(626,'Uzun süredir tütün ve alkol kullanan 47 yaşındaki erkek, sağ submandibular apsenin acil drenajı için getiriliyor.')}</p>
${sekil('vaka','Muayene bulgusunun planı nasıl değiştirdiğini görün')}
<div class="card"><h3>Muayene ve görüntüleme</h3><p>${bilgi(629,'Mandibula altında şişlik ve ağız açılmasını sınırlayan trismus var. Maske yüze oturabilecek gibi görünüyor. Baş-boyun BT’sinde enfeksiyon doku planları boyunca yayılmış ve hava yolunu sola itmiş.')}</p></div>
<p>${bilgi('626–627','Anormal hava yolunda genel anestezi indüksiyonunu izleyen direkt laringoskopi ve oral entübasyon tehlikeli, hatta olanaksız olabilir. Öykü, baş-boyun muayenesi ve önceki anestezi kayıtları birlikte değerlendirilir. Ağır yüz deformitesi maskenin sızdırmazlığını bozabilir. Hipofarenks hastalığında açıklık uyanıklık sırasındaki kas tonusuna bağımlı olabilir. Bu iki grupta hava yolu güvenceye alınana kadar indüksiyon, sedasyon veya paralizi ile apne oluşturmaktan genellikle kaçınılır.')}</p>
<h3>Zor entübasyonla ilişkili durumlar</h3>
<div class="kl02d-kartlar">
${kart('Kitle ve enfeksiyon','627–628','Kistik higroma, hemanjiyom ve hematom kitle etkisi yaratabilecek örneklerdir. Hematom boyun cerrahisinden sonra da görülebilir. Submandibular veya peritonsiller apse ve epiglottit enfeksiyon örnekleridir.')}
${kart('Doğumsal durumlar ve anatomi','627–628','Pierre Robin, Treacher Collins ve Goldenhar sendromları, larengeal atrezi ve kraniyofasiyal disostozla güçlük görülebilir. Mikrognati, prognatizm, büyük dil, yüksek kemerli damak, kısa boyun ve belirgin üst kesici dişler anatomik ipuçlarıdır.')}
${kart('Travma ve hareket kısıtlılığı','627–628','Larenks, mandibula veya maksilla kırığı, inhalasyon yanığı ve servikal omurga yaralanması güçlükle ilişkilidir. Obezite ve yabancı cisim de listede yer alır. Romatoid artrit, ankilozan spondilit ve halo traksiyonu boyun ekstansiyonunu kısıtlayabilir. Romatoid artrit aritenoidleri de hareketsiz bırakabilir.')}
${kart('Ölçüm ve gözlem',628,'Boyun ekstansiyonunun 35° altında, mandibula ucu–hiyoid mesafesinin 7 cm altında olması güç laringoskopi lehinedir. Baş tam ekstansiyonda ve ağız kapalıyken sternomental mesafenin 12,5 cm altında olması da ipucudur. Dil istemli olarak öne çıkarıldığında uvulanın iyi görülememesi önemlidir. Hiçbir muayene tekniği kesin değildir, güçlük belirtileri silik olabilir.')}
${kart('Enfeksiyonun uzanımı',628,'Paraliziyle düzelmesi beklenmeyen temporomandibular eklem kısıtlılığında nazal fiberoptik yol düşünülür. Ağız tabanına sınırlı enfeksiyon genellikle nazal geçişi engellemez. Hipofarenks hiyoid düzeyine kadar tutulmuşsa her translarengeal girişim zorlaşır.')}
${kart('Obstrüksiyon ve aspirasyon',628,'Göğüste çekilme ve stridor obstrüksiyonu, ajitasyon, huzursuzluk, kaygı veya letarji hipoksiyi düşündürür. Yakın zamanda yemek yenmesi veya apseden ağza püy boşalması aspirasyon pnömonisi olasılığını artırır. Bu koşullarda topikal anestezi gibi larengeal refleksleri ortadan kaldıran tekniklerden kaçınılır.')}
</div>
${sekil('stabilizasyon','Hat içi stabilizasyonda baş desteği')}
<div class="kl02d-kartlar">
${kart('Servikal omurga','628–629','Servikal artrit veya geçirilmiş füzyon koklama pozisyonunu güçleştirebilir. Bu hastalarda ve boynu instabil ya da henüz değerlendirilip güvenli bulunmamış travma hastasında fiberoptik entübasyon düşünülebilir. Alternatif, manuel hat içi stabilizasyonla laringoskopidir. Kitabın örneğinde bir kişi sırt tahtasındaki hastanın baş ve boynunu hareket ettirmeden tutar, mevcut boyunluk yerinde kalır. İkinci kişi krikoid bası uygular, üçüncü kişi laringoskopi ve entübasyonu yapar.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-blok"><h2>Uyanık entübasyonu planlamak</h2>
<p class="intro">${bilgi(629,'Bu vakada ağız açıklığı az, glottisin konumu ve biçimi değişmiştir. Hava yolu güvenceye alınana kadar indüksiyon ertelenir.')}</p>
${sekil('blok','Duyu alanına göre lokal anestezi seçenekleri')}
${sekil('blok_res','Uyanık entübasyonda üç blok yeri')}
<p>${bilgi(629,'Oral veya nazal entübasyon uyanık ya da anestezi altındaki hastada direkt, fiberoptik veya video yardımlı görüntülemeyle yapılabilir. Bu hasta için uyanık fiberoptik entübasyon, uyanık videolaringoskopi veya uyanıkken optik stile kullanımı seçeneklerdir. Seçim mevcut donanıma, ekibin deneyimine ve tercihine bağlıdır.')} <a href="#/dersler/klinik/02c">Entübasyon tekniklerini gözden geçirin →</a></p>
<div class="kl02d-kartlar">
${kart('Hazırlık ve iletişim','629–630','Acil cerrahi hava yolu gerekebilir. Cerrahı da içeren deneyimli ekip ameliyathanede bulunur, malzemeler açılarak hazır edilir. Boyun hazırlanıp örtülebilir. Planlanan her basamağı hastaya anlatmak genellikle iş birliğini artırır.')}
${kart('Premedikasyon',630,'Bilinç kaybı veya hava yolu reflekslerinin bozulması obstrüksiyon ya da aspirasyonla sonuçlanabilir. Glikopirolat kan-beyin bariyerini geçmeden üst hava yolu sekresyonlarını azalttığı için uygun bir seçenektir. Parenteral sedatifler çok dikkatli titre edilir. Deksmedetomidin ve ketamin solunum çabasını koruyabilen seçeneklerdir.')}
${kart('Glossofarengeal blok','630–631','Dilin arka üçte biri ve orofarenks duyusu için glossofarengeal sinirin lingual ve bazı farengeal dalları hedeflenir. Dil basacağıyla dil yana çekilir, 25 G spinal iğneyle palatoglossal arkın (ön tonsil plikası) tabanına her iki tarafta 2 mL lokal anestezik verilir. Bu lingual dallar, trigeminal sinirin dalı olan lingual sinirden farklıdır.')}
${kart('Üst larengeal blok',631,'Epiglot altındaki hava yolunun anestezisi için iki taraflı üst larengeal blok ve transtrakeal blok birlikte kullanılabilir. Hiyoidin her büyük boynuzunun 1 cm altına 3 mL %2 lidokain infiltre edilir. Bu nokta üst larengeal sinirin iç dalının tirohiyoid membranı geçtiği bölgedir.')}
${kart('Transtrakeal blok',631,'Boyun ekstansiyondayken krikotiroid membran tanınır ve geçilir. Hava aspirasyonuyla intratrakeal konum doğrulanınca ekspirasyon sonunda trakeaya 4 mL %4 lidokain verilir. Ardından gelen derin inspirasyon ve öksürük ilacı trakeaya dağıtır.')}
${kart('Tolerans ve refleks kaybı','631–632','Bloklar uyanık hastanın tüpü tolere etmesini kolaylaştırabilir. Koruyucu öksürük ve yutma reflekslerinin baskılanması aspirasyon riskini artırır. Farenksin topikal anestezisi nadiren glottis çapının refleks kontrolünü bozarak geçici obstrüksiyon yapabilir. Ayaktan bronkoskopide olduğu gibi girişimden önce birkaç dakika atomize lidokain solutmak daha basit bir seçenektir.')}
${kart('Vakada nazal hazırlık',632,'Aspirasyon riski nedeniyle lokal anesteziyi burun pasajlarıyla sınırlamak daha uygun olabilir. %4 kokain, %4 lidokain ile %0,25 fenilefrin karışımına üstünlük sağlamaz ve kardiyovasküler yan etki yapabilir. Güvenli en yüksek lokal anestezik dozu önceden hesaplanır ve aşılmaz. Pamuk uçlu aplikatörlerle nazal mukozaya uygulama, lidokain jeliyle kayganlaştırılmış nazal hava yolu en az rahatsızlıkla yerleşene kadar sürdürülür. Benzokain spreyi methemoglobinemi yapabildiğinden yazarlar lidokaini tercih eder.')}
</div></section>
<section class="wrap blk ders-sec" id="kl02d-kurtarma"><h2>İlk teknik başarısız olursa</h2>
<p class="intro">${bilgi(634,'Beklenmeyen zor hava yolu elektif cerrahide de yoğun bakım, acil servis veya yataklı servisteki acil entübasyonda da ortaya çıkabilir.')}</p>
${sekil('kurtarma','Kurtarma yolunda ventilasyon kararını izleyin')}
${sekil('maske','Entübasyon amaçlı larengeal maskeyi inceleyin')}
<p>${bilgi(634,'Videolaringoskopi, entübasyon bujisiyle denemeye rağmen başarısızsa entübasyon amaçlı larengeal maske denenir. Maske ile yeterli ventilasyon sağlanıyorsa üzerine ETT yüklenmiş FOB maskeden trakeaya ilerletilebilir. Karinanın görülmesi konumu doğrular.')}</p>
<div class="kl02d-kartlar">
${kart('Vakaya özgü tehlike',632,'Paralizi uygulanmamış hastada uyanıkken bile laringospazm gelişebilir ve pozitif basınçlı maske ventilasyonu olanaksızlaşabilir. Spazm süksinilkolinle çözülse bile farengeal kasların gevşemesi üst hava yolunu kapatabilir. Hasta hâlâ ventile edilemiyorsa acil krikotirotomi yaşam kurtarıcı olabilir.')}
${kart('Retrograd tekniğin sınırı','632–633','Retrograd kılavuz tel veya epidural kateter başa yönlendirilerek ağızdan ya da burundan alınabilir. Üzerinden geçirilen ETT larinkse girdikten sonra kılavuz çekilir. Telin FOB aspirasyon kanalından veya üzerine ETT yüklenmiş reentübasyon stilesinin lümeninden geçirilmesi, kalın şaft sayesinde tüpün larinks girişindeki dönüşünü kolaylaştırabilir. Bu hastada boyundaki şişlik ve anatominin bozulması retrograd girişimleri zorlaştırır. Öngörülen olağandışı güçlükte deneyimli yardım hemen erişilebilir olmalıdır.')}
</div>
<h3>Taşınabilir zor hava yolu arabasında ne aranır?</h3>
<ul>
<li>${bilgi(633,'Görüntüleme için rutinden farklı tasarım ve boyda rijit bleydler, fiberoptik entübasyon donanımı, çeşitli video ve indirekt laringoskoplar önerilir.')}</li>
<li>${bilgi(633,'Farklı boylarda ETT ve larengeal maskeler ile tüpü yönlendiren araçlar hazır bulundurulur. Yarı rijit stile, jet ventilasyonuna izin veren içi boş stile, ışıklı stile ve tüpün distal ucunu yönlendiren forseps örneklerdir.')}</li>
<li>${bilgi(633,'Retrograd entübasyon seti ve cerrahi olmayan acil ventilasyona uygun en az bir cihaz önerilir. Transtrakeal jet ventilatörü, içi boş jet stilesi veya Combitube bu ikinci gruba örnektir.')}</li>
<li>${bilgi(633,'Acil cerrahi erişim için krikotirotomi malzemesi ve ekspire edilen CO₂’yi saptayan bir dedektör de listede yer alır. Arabanın içeriği uygulayıcının ve kurumun gereksinimlerine, deneyimine ve tercihlerine uyarlanır.')}</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl02d-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl02d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl02d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl02d-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl02d-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Sağ submandibular apsesi olan 47 yaşındaki hastada trismus var ve BT’de hava yolu sola itilmiş. [[K7 s. 626–629]] Maskenin oturması mümkün görünüyor. [[K7 s. 629]] Drenaj öncesinde hava yolunu nasıl güvenceye alırsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Önceki anestezi kayıtlarını, ağız açıklığını, obstrüksiyon ve hipoksi bulgularını, ağız içine püy akışını ve yakın zamanda yemek yeme öyküsünü sorgularım. [[K7 s. 626–628]]</li>
<li>Glottisin yer değiştirmesi ve trismus nedeniyle indüksiyonu erteler, deneyim ve donanıma göre uyanık fiberoptik, video veya optik stile tekniğini seçerim. [[K7 s. 629]]</li>
<li>Planı hastaya açıklar, sekresyonlar için glikopirolatı düşünür, parenteral sedasyonu dikkatle titre ederim. [[K7 s. 630]] Aspirasyon riski nedeniyle lokal anesteziyi burunla sınırlamayı değerlendiririm. [[K7 s. 632]]</li>
<li>Cerrahı ameliyathaneye çağırır, boynu ve açık cerrahi hava yolu setini hazırlarım. [[K7 s. 629–630]] Boyundaki şişlik retrograd tel geçişini de güçleştirebilir. [[K7 s. 633]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Uyanık girişimde glottisin kapanmasından başlayın. [[K7 s. 632]] Süksinilkolinden sonra farengeal tonusun kaybı ile ventilasyonun neden hâlâ sağlanamayabileceğini ve cerrahi erişimin hangi noktada gerektiğini gösterin. [[K7 s. 632]]</div>
<div class="note plain"><b>Ek sorular</b><ul><li>Kafı tiroid kıkırdakta hissederseniz tüpün hangi konumundan kuşkulanırsınız? [[K7 s. 624]]</li><li>Ekstübasyonda laringospazm sürerken hipoksi gelişirse ne yaparsınız? [[K7 s. 625]]</li><li>Entübasyon amaçlı larengeal maske içinden FOB ile hangi koşulda ilerlersiniz? [[K7 s. 634]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl02d-ozet"><h2>Özet</h2><ul class="ozet">
<li>Entübasyon ve oksijenasyon birlikte başarısızsa ön boyun erişimi gerekir. [[K7 s. 616]]</li>
<li>Dalga biçimli kapnografi ve iki taraflı oskültasyon tüp yerleşiminin değerlendirilmesinde birbirini tamamlar. [[K7 s. 619]] Hasta yeniden pozisyonlandığında tüpün derinliğini tekrar kontrol edin. [[K7 s. 624]]</li>
<li>Ekstübasyondan önce kas gücünün derlenmesini, anestezi düzeyini, aspirasyon riskini ve tüp çıktıktan sonra hava yolunu koruyabilme olasılığını birlikte değerlendirin. [[K7 s. 620–621]]</li>
<li>Submandibular apse ve trismusta indüksiyon öncesinde hava yolunu güvenceye almayı ve deneyimli ekiple cerrahi kurtarmayı planlayın. [[K7 s. 629–630]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="02d"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/02c">← Direkt, nazotrakeal ve fleksibl fiberoptik entübasyon</a><a href="#/dersler/klinik/03a">Sonraki: Kalp dışı cerrahide preoperatif kardiyak risk değerlendirmesi →</a></nav></section>`
  };
})();
