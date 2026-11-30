VERI.sorular = VERI.sorular || {};
VERI.sorular['kl04a-1'] = {
  no: 1, kok: 'Pompa ve devre güvenliği', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 812–815]]',
  onermeler: [
    {t:'Santrifüj pompada devir sayısı tek başına debiyi verir.', d:false, n:'Distal basınç akımı etkilediği için debi akımölçerle izlenir. [[K7 s. 813–814]]'},
    {t:'Roller pompa boş rezervuardan hastaya hava gönderebilir.', d:true, n:'Pompa hava içeren hattı da sıkıştırarak içeriğini ileri iter. [[K7 s. 812–813]]'},
    {t:'Arter filtresindeki tıkanmayı saptamak için basınç filtrenin girişinde ölçülür.', d:true, n:'Filtre öncesi arter hattı basıncı bu amaçla izlenir. [[K7 s. 814]]'},
    {t:'Membran oksijenatörde PaCO₂ ayarı için başlıca değişken oksijen yüzdesidir.', d:false, n:'PaCO₂ membranın gaz tarafından geçen toplam gaz akımıyla ayarlanır. [[K7 s. 813]]'},
    {t:'Kardiyotomi aspiratörü kanı önce ayrı bir yıkama rezervuarına gönderir.', d:false, n:'Kardiyotomi aspirasyonu ana rezervuara döner, ayrı toplama ve yıkama eritrosit kurtarma sistemine aittir. [[K7 s. 814–815]]'}
  ]
};
VERI.sorular['kl04a-2'] = {
  no: 2, kok: 'Miyokard koruması ve reperfüzyon', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 816–820]]',
  onermeler: [
    {t:'Potasyum kardiyoplejisi kalbi diyastolde durdurur.', d:true, n:'Hücre dışı potasyum yükselince transmembran potansiyel farkı küçülür ve diyastolik arrest gelişir. [[K7 s. 818]]'},
    {t:'Ventrikül distansiyonu subendokardiyal perfüzyonu iyileştirir.', d:false, n:'Distansiyon subendokardiyal akımı azaltırken oksijen gereksinimini artırır. [[K7 s. 818]]'},
    {t:'Retrograd kardiyopleji koroner sinüs yoluyla verilebilir.', d:true, n:'Kateter sağ atriyumdan koroner sinüse ilerletilir. [[K7 s. 818]]'},
    {t:'Reperfüzyonun hemen başında hiperkalsemiden kaçınılır.', d:true, n:'İskemi sonrasında hücre içi kalsiyum birikimi miyokard hasarına katkıda bulunabilir. [[K7 s. 819–820]]'},
    {t:'Klemp açıldıktan sonra kalbe boş durumda toparlanma süresi tanınır.', d:true, n:'Baypastan ayırmadan önce kalbin boşken 5–10 dakika kasılması metabolik yükünü sınırlar. [[K7 s. 820]]'}
  ]
};
VERI.sorular['kl04a-3'] = {
  no: 3, kok: 'Sıcaklık, inflamasyon ve ilaçlar', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 816–822]]',
  onermeler: [
    {t:'Ilık baypas için verilen sıcaklık aralığı 20–32 °C’dir.', d:false, n:'Ilık baypasta sıcaklığın kendiliğinden 30–35 °C’ye düşmesine izin verilebilir. [[K7 s. 816]]'},
    {t:'Devre yüzeyi komplemanı yalnız klasik yoldan etkinleştirir.', d:false, n:'Klasik yolun yanında alternatif yol da etkinleşir. [[K7 s. 821]]'},
    {t:'Baypas başlarken suda çözünen ilaçların çoğunun plazma konsantrasyonu hızla düşer.', d:true, n:'Nondepolarizan kas gevşeticiler bu gruba örnektir. [[K7 s. 821]]'},
    {t:'Heparin etkisiyle açığa çıkan serbest yağ asitleri ilaçların plazma proteinlerine bağlanmasını artırır.', d:false, n:'Serbest yağ asitleri bağlanma için ilaçlarla yarışabilir. [[K7 s. 821–822]]'},
    {t:'Baypasta sabit infüzyonla kan konsantrasyonu genellikle giderek azalır.', d:false, n:'Azalan eliminasyon ve metabolizma çoğunlukla zamanla birikime yol açar. [[K7 s. 822]]'}
  ]
};

const KL04A_NAV = [
  ['devre','Kan yolu'], ['pompa','Pompa başı'], ['yardim','Yardımcı devreler'],
  ['sogutma','Hipotermi'], ['koruma','Miyokard'], ['pleji','Kardiyopleji'],
  ['donus','Reperfüzyon'], ['yanit','Sistemik yanıt'], ['ilac','İlaçlar'],
  ['guven','Cerrahi güvenlik'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];

const KL04A_OKUMA = {
  antegrad: [
    ['Aort çapraz klempi','Klemp kapalıyken makinenin vücuda gönderdiği kan koroner arterlerin ağzına ulaşamaz ve koroner akım durur. [[K7 s. 817]]'],
    ['Antegrad kateterin ucu','Uç, klemp ile aort kapağı arasındaki proksimal aortadadır. [[K7 s. 817–818]] Bu yoldan verilen kardiyopleji koroner dolaşıma antegrad yönde girer. [[K7 s. 818]]'],
    ['Koroner ostium','Koroner arterlere giren çözelti ileri dereceli bir darlığın ötesine yeterince ulaşmayabilir ve en çok korunmaya gereksinimi olan alan yetersiz korunabilir. [[K7 s. 819]]'],
    ['Aort kapağı','Aort kapağı, kardiyopleji kateterinin bulunduğu aort kesiminin kalp tarafındaki sınırıdır. [[K7 s. 817–818]] Yeterli bir kapak aortadan sol ventriküle kan kaçışını önler. [[K7 s. 814]]']
  ],
  "devre": [
    [
      "Roller pompa",
      "Rezervuardan çıkan kan önce oksijenatör ve ısı değiştiriciden geçer, ardından roller pompa kanı filtreden arter kanülüne doğru iter. [[K7 s. 812–814]]"
    ],
    [
      "Santrifüj pompa",
      "Pompanın yerini izleyin. Santrifüj baş genellikle rezervuarın çıkışı ile oksijenatörün girişi arasındadır ve çıkış basıncı yükselince aynı devirdeki debi azalır. [[K7 s. 813–814]]"
    ]
  ],
  "pompa": [
    [
      "Çift kollu baş",
      "Merkezden iki yana uzanan kollar döndükçe makaralar hortum boyunca ilerler ve geniş lümenli hortumun içindeki kanı ileri doğru sürer. [[K7 s. 813]]"
    ],
    [
      "Makara",
      "Makara hortumu hazneye bastırır. [[K7 s. 813]] Sıkışma tam oklüzyon oluşturmayacak biçimde tutulduğunda eritrositler üzerindeki aşırı mekanik travma sınırlanır. [[K7 s. 813]]"
    ],
    [
      "Pompa hortumu",
      "Rezervuardan gelen hat hava içeriyorsa roller baş hortumu sıkıştırmaya devam eder ve devreden hastaya hava gönderebilir. [[K7 s. 812–813]]"
    ]
  ],
  "yardim": [
    [
      "Sağ üst pulmoner ven",
      "Bu yaklaşımda kateter sağ üst pulmoner venden girer ve damarın sol atriyuma açıldığı yerden kalp içine ilerler. [[K7 s. 815]]"
    ],
    [
      "Sol atriyum",
      "Kateterin atriyum içindeki bölümünü izleyin. Sol atriyum, pulmoner ven girişini mitral kapağa bağlayan geçiş boşluğudur. [[K7 s. 815]]"
    ],
    [
      "Mitral kapak",
      "Sol ventrikülü bu yoldan boşaltmak için kateterin mitral kapak açıklığından geçmesi ve ucunun ventrikülde bulunması gerekir. [[K7 s. 815]]"
    ],
    [
      "Vent kateterinin ucu",
      "Tam baypasta bile biriken kan uçtan aspire edilir. [[K7 s. 815]] Vent pompasıyla çekilen kan normalde filtreyi geçtikten sonra ana venöz rezervuara ulaşır. [[K7 s. 815]]"
    ]
  ],
  "sogutma": [
    [
      "Ilık baypas",
      "Çekirdek sıcaklığının aşağıya doğru sürüklenmesine izin verildiğinde 30–35 °C’de ılık baypas sağlanabilir ve sistemik perfüzyon pompayla sürdürülür. [[K7 s. 816]]"
    ],
    [
      "Sistemik hipotermi",
      "Pompa dolaşımı sürerken ısı değiştiriciden geçen kan soğutulabilir. [[K7 s. 813]] Çekirdek sıcaklığın 20–32 °C’ye düşürülmesi metabolik oksijen gereksinimini azaltır. [[K7 s. 816]]"
    ],
    [
      "Dolaşım arresti",
      "Karmaşık onarımlarda 15–18 °C’ye inilmesi kalp ve makine birlikte durduğunda 60 dakikaya kadar total dolaşım arrestine olanak sağlayabilir. [[K7 s. 816]]"
    ]
  ],
  "koruma": [
    [
      "Klemp kapalı",
      "Koroner akım kesilince yağ asidi oksidasyonu aksar ve hücre, enerjisini ağırlıklı olarak anaerobik yoldan sağlar. [[K7 s. 817]] Yüksek enerjili fosfatların hızla tükenmesine giderek derinleşen asidoz eşlik eder. [[K7 s. 817]]"
    ],
    [
      "Ventrikül dolu",
      "Distansiyonda oksijen gereksinimi artarken kalp duvarının subendokardiyal bölümüne giden akım azalır. [[K7 s. 818]] Aynı kalbin fibrilasyona girmesi tüketimi daha da artırabilir. [[K7 s. 818]]"
    ],
    [
      "Klemp açık",
      "Klemp açıldığı halde arter basıncı düşükse veya greft tıkalı, kıvrılmış ya da spazmdaysa distal miyokardın kanlanması yine yetersiz kalabilir. [[K7 s. 817]]"
    ]
  ],
  "pleji": [
    [
      "Antegrad",
      "Çapraz klemp ile kapak arasında kalan aort kökünden verilen çözelti koroner arterlere girer, ancak ileri darlığın ötesindeki miyokarda yeterince ulaşmayabilir. [[K7 s. 817–819]]"
    ],
    [
      "Retrograd",
      "Sağ atriyumdan yerleştirilen kateterin ucu koroner sinüstedir. [[K7 s. 818]] İleri koroner obstrüksiyonun distalini koruyabilmek, cerrahların bu yolu tercih etme nedenlerinden biridir. [[K7 s. 819]]"
    ],
    [
      "Birlikte",
      "Antegrad ve retrograd yollar birbirini tamamlamak amacıyla birlikte kullanılabilir. [[K7 s. 819]] Bazı merkezler bu yaklaşımla her iki yolun tek başına uygulanmasından daha iyi sonuçlar bildirmiştir. [[K7 s. 819]]"
    ]
  ],
  "donus": [
    [
      "Klemp öncesi",
      "Koroner otoregülasyon değiştiğinden klemp kaldırılmadan hemen önce sistemik perfüzyon basıncı düşürülür. [[K7 s. 820]] Düşük potasyumlu çözelti veya sıcak kan kardiyoplejisiyle metabolitler yıkanabilir. [[K7 s. 820]]"
    ],
    [
      "İlk akım",
      "Klemp kalkıp kan yeniden koroner yatağa ulaştığında sistemik perfüzyon basıncı ilk aşamada yaklaşık 40 mmHg’ye getirilir. [[K7 s. 820]]"
    ],
    [
      "Kademeli artış",
      "İlk düşük basınç döneminden sonra basınç kademeli olarak artırılır ve yaklaşık 70 mmHg düzeyinde sürdürülür. [[K7 s. 820]]"
    ],
    [
      "Boş kalp",
      "Kalp yüklenmeden yeniden kasılırken metabolik gereksinimin düşük tutulması amaçlanır. [[K7 s. 820]] Ayrılma denenmeden önce 5–10 dakikalık toparlanma süresi tanınır, asidoz ve hipoksemi düzeltilir. [[K7 s. 820]]"
    ]
  ],
  "yanit": [
    [
      "Kompleman",
      "Devre yüzeyiyle karşılaşan kanda alternatif kompleman yolu ile klasik yol birlikte etkinleşir. [[K7 s. 821]] Klasik yolun etkisi trombositlere, koagülasyona, plazminojene ve kallikreine uzanır. [[K7 s. 821]]"
    ],
    [
      "Trombosit",
      "Mekanik temas trombositleri etkinleştirse de yüzey glikoprotein reseptörleri değişir ve azalır. [[K7 s. 821]] İşlev kaybı diğer hemostaz bozukluklarına eklenip kanamayı artırabilir. [[K7 s. 821]]"
    ],
    [
      "Lökosit",
      "Kanın cihazla mekanik teması lökositleri de etkinleştirir ve sepsistekine benzer bir inflamatuvar yanıt gelişebilir. [[K7 s. 821]] Lökositlerin uzaklaştırılması inflamasyonu azaltır. [[K7 s. 821]]"
    ]
  ],
  "ilac": [
    [
      "Suda çözünür",
      "Başlangıç sıvısının kana karışmasıyla dağılım hacmi aniden genişler ve suda çözünen ilaçların çoğunda kan düzeyi hızla düşer. [[K7 s. 821]]"
    ],
    [
      "Yağda çözünür",
      "Aynı başlangıç anında fentanil ve sufentanil gibi yağda çözünen ilaçların kan düzeyindeki değişim önemsiz kalabilir. [[K7 s. 821]]"
    ],
    [
      "Süren infüzyon",
      "Böbrek ve karaciğer perfüzyonunun azalması eliminasyonu, hipotermi metabolizmayı yavaşlatır. [[K7 s. 822]] Devreye girişteki ani seyrelmeden farklı olarak süren infüzyonda kan konsantrasyonu giderek yükselebilir. [[K7 s. 821–822]]"
    ]
  ],
  "guven": [
    [
      "Vena kava",
      "Kanülasyon sırasında kalbin veya vena kavaların manipülasyonu ventrikülün dolmasını engelleyebilir ve bunun sonucunda arter basıncı düşebilir. [[K7 s. 808]]"
    ],
    [
      "Aort klemplenir",
      "Aort cerrahisinde klemp konduğunda sol ventrikülün karşısındaki yük birden artar. [[K7 s. 809]] Ventrikül işlevi kötü veya koroner hastalığı olan hastada iskemi ve akut yetersizlik gelişebilir. [[K7 s. 809]]"
    ],
    [
      "Aort klempi kalkar",
      "Ard yükte ani düşüşe kan kaybı ve alt vücuttan gelen vazodilatör asit metabolitler eklenirse klemp kaldırıldıktan sonra ağır hipotansiyon gelişebilir. [[K7 s. 809–810]]"
    ]
  ]
};
SAYFALAR['dersler/klinik/04a'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 4 · Ders 04a',
  baslik:'Kardiyopulmoner baypas: devre, hipotermi, kardiyopleji ve fizyolojik etkiler',
  lede:'Baypas devresi sistemik dolaşımı sürdürür. [[K7 s. 810]] Aort klempi ise koroner akımı keser. [[K7 s. 817]] Kalbi korumak için dolaşım desteği ile miyokardın kendi oksijen gereksinimini ayrı ayrı düşünmek gerekir. [[K7 s. 816–818]]',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL04A_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl04a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-devre"><h2>Kan hastadan makineye, makineden hastaya nasıl gider?</h2>
<p class="intro">Kardiyopulmoner baypasta (KPB) kanın hemen tamamı kalp ve akciğerleri dolaşmadan sistemik arterlere ulaşır. [[K7 s. 807]] Tam baypasta gaz değişimini ve sistemik kan akımını makine sağlar. [[K7 s. 810]]</p>
<div class="viz"><h3>Pompayı seçin, rezervuar düzeyini değiştirip kanın yolunu izleyin</h3><div data-viz="kl04a_devre">${KL04A_OKUMA.devre.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Devre bileşenleri ve sırası K7 Şekil 22–1’deki temel tasarıma göre çizildi; oranlar şematiktir. [[K7 s. 811–814]]</p></div>
<p><b>Venöz uç.</b> Sağ atriyuma, üst veya alt vena kavaya ya da femoral vene yerleştirilen bir veya iki kanül, kanı hortumla rezervuara taşır. [[K7 s. 812]] Yatar durumdaki hasta ile aşağıdaki rezervuar arasındaki yükseklik farkı arttıkça drenajı sağlayan basınç farkı artar. [[K7 s. 812]] Kanül veya hortum direncinin artması ise akımı azaltır. [[K7 s. 812]]</p>
<p>Sıvıyla doldurulmuş hat bir sifon gibi çalışır. [[K7 s. 812]] Venöz hatta giren hava bir hava kilidi oluşturarak akımı kesebilir. [[K7 s. 812]] Özellikle küçük venöz kanülle drenaj yetersizse sert duvarlı rezervuara kontrollü vakum uygulanabilir veya santrifüj pompayla drenaj desteklenebilir. [[K7 s. 812]]</p>
<p><b>Gaz değişimi.</b> Kitabın roller pompalı düzeninde kan rezervuarın altından yerçekimiyle oksijenatöre geçer. [[K7 s. 812]] İnce, gaz geçirgen silikon membranın öteki yüzünde ağırlıklı olarak oksijen içeren gaz karışımı bulunur ve bu karışıma sıklıkla volatil anestezik eklenir. [[K7 s. 812–813]] Oksijen yüzdesini değiştirerek PaO₂, membrandan geçen toplam gaz akımını değiştirerek PaCO₂ ayrı ayrı ayarlanabilir. [[K7 s. 813]]</p>
<p><b>Isı değişimi.</b> Oksijenatörden çıkan kan, ayrı bir bölmede dolaşan suyun sıcaklığına göre iletimle soğur veya ısınır. [[K7 s. 813]] Isınan kanda gazların çözünürlüğü azalır. [[K7 s. 813]] Yeniden ısıtma sırasında oluşabilecek kabarcıkları tutmak için ünitede bir filtre veya kapan bulunur. [[K7 s. 813]]</p>
<p><b>Arteriyel uç.</b> Pompanın ileri sürdüğü kan son bir arter filtresinden geçer ve genellikle çıkan aortaya, daha seyrek femoral artere yerleştirilen kanülle hastaya döner. [[K7 s. 814]] Aort kapağı yeterliyse geri verilen kan sol ventriküle kaçmaz. [[K7 s. 814]] Ortalama arter basıncı çoğunlukla normalin altındadır ve sistemik akım genellikle nabızsızdır. [[K7 s. 810]]</p>
<h3>Baypası başlatmadan önce</h3>
<ul><li>Rezervuar, oksijenatör ve ısı değiştirici modern makinelerde tek kullanımlık tek bir ünite içinde bulunabilir. [[K7 s. 811]] Ana pompa, arter filtresi, venöz ve arteriyel hortumlar devreyi tamamlar. [[K7 s. 811]] Ek filtreler ve alarmlarla birlikte hat üzerinde basınç, oksijen satürasyonu ve sıcaklık izlenir. [[K7 s. 811]]</li>
<li>Erişkin devresine genellikle 1200–1800 mL kabarcıksız başlangıç sıvısı (prime) konur. [[K7 s. 812]] Temel sıvı çoğunlukla laktatlı Ringer gibi dengeli bir tuz çözeltisidir. [[K7 s. 812]] Albümin veya nişasta, diürezi desteklemek için mannitol, 500–5000 ünite heparin ve bikarbonat eklenebilir. [[K7 s. 812]]</li>
<li>Kristaloid başlangıç sıvısı erişkinde dolaşıma karışınca hematokrit genellikle yaklaşık %22–27’ye düşer. [[K7 s. 812]] Küçük çocuklarda ve ağır anemili erişkinlerde aşırı seyrelmeyi sınırlamak için başlangıç sıvısına kan katılır. [[K7 s. 812]]</li>
<li>Makineyi bu konuda eğitimli ve sertifikalı perfüzyonist yönetir. [[K7 s. 811]] Cerrahın, anestezistin ve perfüzyonistin işlem boyunca açık iletişim kurması, kalp ve büyük damarlar üzerindeki her cerrahi manevranın dolaşım etkisini önceden karşılamaya yardım eder. [[K7 s. 810–811]]</li></ul>

<details><summary>Rezervuar düzeyi düşüyor. Kanı hangi yollarda ararsınız?</summary>
<p>Önce hastadan rezervuara uzanan yolu izleyin. Hasta ile rezervuar arasındaki yükseklik farkı ve venöz hattın direnci gelen akımı belirler. [[K7 s. 812]] Hattaki hava sifonu kesebilir, küçük bir kanül ise drenajı kısıtlayabilir. [[K7 s. 812]]</p>
<p>Ardından cerrahi sahadan aspire edilen kanın nereye gittiğini ayırt edin. Kardiyotomi aspirasyonu kanı ana rezervuara geri getirirken eritrosit kurtarma sistemine alınan kan ayrı bir rezervuarda bekler. [[K7 s. 814–815]] Özellikle hızlı kanamada ikinci yolun yoğun kullanımı devre hacmini azaltır. [[K7 s. 815]]</p></details>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-pompa"><h2>Aynı devir her pompada aynı anlama mı gelir?</h2>
<p class="intro">Roller pompada her devir belirli bir hacmi ileri iter. [[K7 s. 812]] Santrifüj pompada ise aynı devirdeki akım, pompanın karşısındaki basınca göre değişir. [[K7 s. 813–814]]</p>
<div class="viz"><h3>Roller pompanın başını inceleyin</h3><div data-viz="kl04a_pompa">${KL04A_OKUMA.pompa.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Roller pompa.</b> Elektrik motoruyla dönen çift kollu (pozitif yer değiştirmeli) başın makaraları geniş çaplı hortumu hazne duvarına doğru sıkıştırır. [[K7 s. 813]] Hortumun tam kapatılmaması aşırı eritrosit travmasını önler. [[K7 s. 813]] İleri akım neredeyse süreklidir, karşılaşılan dirence rağmen sürer ve dakikadaki devir sayısıyla doğru orantılıdır. [[K7 s. 813]]</p>
<p>Rezervuar boşalırsa aynı mekanizma havayı hastanın arterine kadar itebilir ve organ hasarına, hatta ölüme yol açabilir. [[K7 s. 807]] Düşük rezervuar düzeyi alarmı bu yüzden önemlidir. [[K7 s. 812]] Elektrik kesilirse bazı modellerde yedek batarya devreye girer. [[K7 s. 813]] Tüm roller pompalarda elle çevirme kolu vardır, ancak uzun süre bu şekilde akım sağlamak güçtür. [[K7 s. 813]]</p>
<p><b>Santrifüj pompa.</b> Plastik gövde içindeki koniler dönünce merkezdeki girişten alınan kan çevreye doğru hızlanır. [[K7 s. 813]] Olağan yerleşimi rezervuar ile oksijenatör arasındadır. [[K7 s. 814]] Distal basınç yükselirse aynı devirde debi düşer. [[K7 s. 813–814]] Akımölçerde görülen azalmayı karşılamak için pompanın hızı artırılır. [[K7 s. 813–814]] Oklüzyon yapmadığından kana verdiği mekanik hasar roller pompaya göre daha azdır ve hastaya hava pompalayamaz. [[K7 s. 814]]</p>
<p><b>Pulsatil akım.</b> Bazı roller pompalarda başın anlık dönüş hızı değiştirilerek veya oluşmuş akıma sonradan pulsasyon eklenerek nabızlı akım sağlanabilir. [[K7 s. 814]] Kitabın tarif ettiği santrifüj pompalarda bu seçenek yoktur. [[K7 s. 814]] Bazı klinisyenler pulsatil akımın doku perfüzyonunu ve oksijen ekstraksiyonunu artırdığını, stres hormonu salınımını ve sistemik damar direncini azalttığını düşünür. [[K7 s. 814]] Araştırma sonuçları çelişkilidir ve klinik yarar konusunda görüş birliği yoktur. [[K7 s. 814]]</p>
<h3>Arter filtresini nasıl izlersiniz?</h3>
<ul><li>Kardiyotomi aspirasyonuyla trombüs, yağ damlacıkları ve doku parçaları devreye girebilir. [[K7 s. 814]] Son filtre sistemik emboli olasılığını azaltır, ancak 27–40 µm’lik filtre açıklığından küçük parçacıklar geçebilir. [[K7 s. 814]]</li>
<li>Tıkanmayı saptamak için arter hattı basıncı filtrenin önünden ölçülür. [[K7 s. 814]] Filtreye paralel bir baypas kolu vardır ve bu kol normalde klemplidir. [[K7 s. 814]]</li>
<li>Filtre gaz kabarcıklarını da tutar ve biriken gaz üzerindeki musluktan boşaltılabilir. [[K7 s. 814]]</li></ul>

</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-yardim"><h2>Cerrahi sahadan ve sol ventrikülden dönen kan</h2>
<p class="intro">Yardımcı pompalar cerrahi sahadaki kanı toplamak, sol ventrikülü boşaltmak ve kardiyopleji vermek için ayrı ayrı kullanılabilir. [[K7 s. 811]]</p>
<div class="viz"><h3>Vent kateterini girişten ucuna kadar izleyin</h3><div data-viz="kl04a_yardim">${KL04A_OKUMA.yardim.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Kanı hangi rezervuara topluyorsunuz?</h3>
<ul><li><b>Kardiyotomi aspirasyonu.</b> Cerrahi sahadan alınan kan doğrudan ana venöz rezervuara gider ve devrenin hacmine geri katılır. [[K7 s. 814]] Bunun bedeli, aspire edilen yağın ve diğer artıkların aynı yoldan devreye girip organlara embolize olabilmesidir. [[K7 s. 814]]</li>
<li><b>Eritrosit kurtarma sistemi.</b> Ayrı rezervuarda yeterli kan toplanınca veya ameliyat sonunda kan santrifüj edilir, yıkanır ve hastaya verilir. [[K7 s. 814–815]] Hızlı kanamada aspirasyonun büyük kısmı böyle yapılırsa kan ana rezervuara hemen dönmediği için baypas devresinin hacmi azalır. [[K7 s. 815]]</li>
<li><b>Aspirasyon basıncı.</b> Aşırı negatif basınç eritrosit travmasına katkıda bulunabilir. [[K7 s. 815]] Standart duvar aspiratörünün yüksek negatif basıncı eritrositleri fazla zedelediğinden buradan toplanan kan kurtarma için kullanılamaz. [[K7 s. 815]]</li></ul>
<h3>Tam baypasta sol ventrikül neden dolar?</h3>
<p>Bronşiyal arterler aortadan veya interkostal arterlerden çıkar ve akciğere kalan kan akımını sağlar. [[K7 s. 815]] Bu akım, Thebesius damarlarından gelen kan veya aort yetersizliği sol ventrikülün yeniden dolmasına yol açabilir. [[K7 s. 815]] Aort yetersizliği yapısal kapak bozukluğuna bağlı olabileceği gibi kalbin cerrahi manipülasyonu sırasında da ortaya çıkabilir. [[K7 s. 815]]</p>
<p>Distansiyon miyokardın korunmasını bozduğunda vent kateteriyle dekompresyon gerekir. [[K7 s. 815]] Sağ üst pulmoner venden girilen kateter sol atriyumdan ve mitral kapaktan geçerek sol ventriküle ulaşır. [[K7 s. 815]] Alternatif girişler sol ventrikül apeksi ve aort kapağı üzerinden geçen yoldur. [[K7 s. 815]] Aspire edilen kan genellikle filtreden geçirilip venöz rezervuara döner. [[K7 s. 815]]</p>
<h3>Kardiyopleji ve ultrafiltrasyon</h3>
<p>Kardiyopleji çoğunlukla ayrı bir yardımcı pompayla verilir; böylece uygulama basıncı ve hızı ayarlanabilir, ayrı ısı değiştirici de çözeltinin sıcaklığını denetler. [[K7 s. 815]] Daha seyrek olarak soğuk intravenöz sıvı torbası basınçlandırılarak infüzyon yapılır. [[K7 s. 815]]</p>
<p>Ultrafiltreye kan, ana pompanın arter tarafından veya bir yardımcı pompayla venöz rezervuardan yönlendirilebilir. [[K7 s. 815]] İçi boş kapiller liflerin duvarından hidrostatik basınçla su ve elektrolit geçerken hücreler ve proteinler kan tarafında kalır. [[K7 s. 815]] Böylece transfüzyon yapılmadan hematokrit yükseltilebilir. [[K7 s. 815]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-sogutma"><h2>Sistemik soğutma ile kalbin soğutulmasını ayırın</h2>
<p class="intro">Vücut sıcaklığındaki her 10 °C düşüş metabolik oksijen gereksinimini genel olarak yarıya indirir. [[K7 s. 816]] Soğutma derecesi, pompanın çalışmaya devam ettiği baypas ile geçici total dolaşım arresti arasındaki ayrımı anlamayı sağlar. [[K7 s. 816]]</p>
<div class="viz"><h3>Sıcaklığı değiştirip oksijen gereksinimini okuyun</h3><div data-viz="kl04a_sogutma">${KL04A_OKUMA.sogutma.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Eğri “her 10 °C’de yarıya iner” kuralından çizildi; 37 °C başlangıç noktası şematiktir. [[K7 s. 816–817]]</p></div>
<ul><li><b>Sistemik hipotermi.</b> KPB başladıktan sonra çekirdek sıcaklık kontrollü olarak 20–32 °C’ye indirilebilir. [[K7 s. 816]] Organ hasarını sınırlamak amacıyla uygulanan soğutmanın derecesi değişebilir. [[K7 s. 810]]</li>
<li><b>Ilık baypas.</b> Sıcaklığın kendiliğinden 30–35 °C’ye düşmesine izin verilebilir. [[K7 s. 816]] Dolayısıyla ılık baypas da çekirdek sıcaklığın normalin altına inmesine izin veren bir yaklaşımdır. [[K7 s. 816]]</li>
<li><b>Derin hipotermi.</b> Karmaşık onarımlarda 15–18 °C’ye kadar soğutma, kalbin ve pompanın birlikte durdurulduğu total dolaşım arrestine 60 dakikaya kadar olanak verebilir. [[K7 s. 816]]</li></ul>
<p>Soğutmanın karşılığında trombosit işlevi bozulabilir, koagülopati gelişebilir ve miyokard kontraktilitesi baskılanabilir. [[K7 s. 816]] Cerrahi işlem tamamlanırken ısı değiştiriciyle yeniden ısıtılarak normal vücut sıcaklığına dönülür. [[K7 s. 816]]</p>
<p><b>Hangi sıcaklık ölçülüyor?</b> Kalbin çevresine buzlu karışım uygulanması topikal hipotermidir. [[K7 s. 810]] Miyokard sıcaklığı sıklıkla doğrudan ölçülür ve genellikle 10–15 °C arzu edilir. [[K7 s. 817]] Bu değer tüm hastanın çekirdek sıcaklığı için verilen aralıklardan ayrıdır. [[K7 s. 816–817]]</p>
<p><b>Anestezi derinliği.</b> 34 °C’nin altındaki hipotermi genel anesteziklerin potensini artırır. [[K7 s. 808]] Özellikle yeniden ısıtma döneminde anestezik verilmemesi intraoperatif farkındalık ve sonradan hatırlamayla sonuçlanabilir. [[K7 s. 808]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-koruma"><h2>Klemp altındaki miyokard neden savunmasızdır?</h2>
<p class="intro">Aort çapraz klempi sistemik pompa akımının koroner arterlere ulaşmasını tamamen engeller. [[K7 s. 817]] Miyokardı korumak için koroner akım kesilmişken enerji tüketimini azaltmak gerekir. [[K7 s. 817]]</p>
<div class="viz"><h3>Sol ventrikül duvarında oksijen sunumu ile gereksinimini karşılaştırın</h3><div data-viz="kl04a_koruma">${KL04A_OKUMA.koruma.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Çubuklar yalnız yönü gösterir; ölçek şematiktir. [[K7 s. 817–818]]</p></div>
<p>Kalp cerrahisinde çabuk ve eksiksiz onarım, kalbe verilen fiziksel travmanın sınırlanmasıyla birlikte önem taşır. [[K7 s. 816]] Hemen her hastada en azından küçük bir miyokard hasarı oluşur, ancak iyi korumayla hasarın çoğu geri dönebilir. [[K7 s. 816]] Baypas öncesi veya sonrasındaki hemodinamik bozulma ve cerrahi teknik de hasar yaratabilir, fakat en sık neden baypas sırasında korumanın yetersiz kalması gibi görünür. [[K7 s. 816]]</p>
<h3>Oksijen sunumu ile tüketimi nerede ayrışır?</h3>
<ul><li><b>Koroner akım kesildiğinde</b> hücrenin başlıca enerji kaynağı anaerobik metabolizma olur, yağ asitlerinin oksidasyonu aksar. [[K7 s. 817]] Yüksek enerjili fosfatlar hızla tükenir, asidoz ilerler ve hücre içinde kalsiyum birikir. [[K7 s. 817]]</li>
<li><b>Ventrikül fibrilasyona girdiğinde</b> miyokardın oksijen gereksinimi tehlikeli biçimde artabilir. [[K7 s. 818]] Distansiyon da oksijen tüketimini artırır ve subendokardiyal akımı bozarak sunumu düşürür. [[K7 s. 818]] Bu iki durumun birlikte bulunması özellikle zararlıdır. [[K7 s. 818]]</li>
<li><b>Klemp açıldığında</b> düşük arter basıncı, greft ağzının tıkanması, koroner arter veya greft spazmı ve reperfüzyon hasarı iskemiye yol açabilir. [[K7 s. 817]] Uzunluğu uygun olmayan greft kıvrılabilir, kalbin döndürülmesi koronerleri sıkıştırabilir veya bükebilir. [[K7 s. 817]] Trombüs, trombosit, hava, yağ ve aterom artıkları da koroner emboli kaynağıdır. [[K7 s. 817]]</li></ul>
<h3>Hangi hastada, hangi bulguyu ararsınız?</h3>
<p>Ameliyat öncesi ventrikül işlevi kötü, ventrikülü hipertrofik veya yaygın ağır koroner hastalığı olanlarda risk en yüksektir. [[K7 s. 816]] İleri dereceli bir koroner darlığın distalindeki miyokard özellikle savunmasızdır. [[K7 s. 817]] Hastaların duyarlılığı ve kullanılan koruma teknikleri değiştiği için herkes için güvenli bir klemp veya KPB süresi vermek güçtür. [[K7 s. 817]] Çoğu zaman kaçınılmaz olsa da 120 dakikayı aşan KPB riski artırır. [[K7 s. 817]]</p>
<p>Baypas sonunda düşük kalp debisi, transözofageal ekokardiyografide (TEE) kötüleşen ventrikül işlevi veya aritmi yetersiz korumayı düşündürür. [[K7 s. 816]] Elektriksel kalp pili sık kullanıldığından elektrokardiyogramda iskemi bulgularını seçmek güç olabilir. [[K7 s. 816]] İskemi ve reperfüzyon sonrası sersemlemiş miyokardın sistolik ve diyastolik işlevi zamanla düzelir ve çoğunlukla pozitif inotroplara yanıt verir. [[K7 s. 816–817]] Nekroz ise kalıcı hasar oluşturur. [[K7 s. 817]]</p>
<p>Reperfüzyonda oksijen kökenli serbest radikaller, hücre içine aşırı kalsiyum girişi, anormal endotel–lökosit etkileşimi ve hücresel ödem hasara katkıda bulunabilir. [[K7 s. 816]] Gereğinden fazla pozitif inotrop veya kalsiyum tuzu kullanılması da perioperatif miyokard hasarını artırabilir. [[K7 s. 818]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-pleji"><h2>Potasyum kardiyoplejisi neyi korur?</h2>
<p class="intro">Potasyumla elektriksel ve mekanik aktivitenin durması enerji harcamasını azaltır, soğutma ise miyokardın bazal oksijen tüketimini düşürür. [[K7 s. 817]] Amaç hücre bütünlüğünü ve kullanılabilir yüksek enerjili fosfatları korumaktır. [[K7 s. 817]]</p>
<div class="viz"><h3>Kardiyoplejinin koroner yataktaki yolunu izleyin</h3><div data-viz="kl04a_pleji">${KL04A_OKUMA.pleji.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Damar düzeni ve darlık kaydırıcısı şematiktir. [[K7 s. 818–819]]</p></div>
<p>KPB başlayıp aort klemplendikten sonra koroner dolaşıma potasyumdan zengin kristaloid veya kan–kristaloid çözeltisi verilir. [[K7 s. 818]] Hücre dışı potasyumun artması membran boyunca potansiyel farkını azaltır ve kalp diyastolde durur. [[K7 s. 818]] İlk doz soğuk olabilir veya sıcak bir başlangıç dozunu soğuk uygulama izleyebilir. [[K7 s. 817]]</p>
<p>Soğuk kardiyopleji çoğunlukla aralıklı verilir ve yaklaşık 30 dakikada bir yenilenmesi gerekir. [[K7 s. 818]] Çözelti yavaş yavaş yıkanırken komşu inen aortadaki kan ve daha sıcak ameliyathane havası miyokardı ısıtır. [[K7 s. 818]] Tekrarlanan dozlar anaerobik metabolizmayı baskılayan metabolitlerin aşırı birikmesini de önleyebilir. [[K7 s. 818]] Korumanın sürdürülmesinde sistemik hipotermi ve kalbe uygulanan buzlu karışım yardımcı olabilir. [[K7 s. 817]]</p>
<h3>Çözeltinin içeriğini işleviyle eşleştirin</h3>
<ul><li><b>Potasyum.</b> Tarifler değişse de başlangıç dozunda K⁺ için verilen aralık 10–40 mEq/L’dir. [[K7 s. 818–819]] Kitap, aşırı potasyum yükünü ve baypas sonunda hiperkalemiyi sınırlamak için konsantrasyonun 40 mEq/L’nin altında tutulduğunu ayrıca belirtir. [[K7 s. 819]]</li>
<li><b>Sodyum.</b> İskemi hücre içi sodyumu artırma eğiliminde olduğu için çözeltideki konsantrasyon genellikle plazmadakinden düşüktür (&lt;140 mEq/L). [[K7 s. 819]]</li>
<li><b>Kalsiyum ve magnezyum.</b> Hücre bütünlüğü için az miktarda kalsiyum (0,7–1,2 mmol/L) gerekir. [[K7 s. 819]] Hücre içine aşırı kalsiyum girişini sınırlamak üzere çoğunlukla magnezyum (1,5–15 mmol/L) eklenir. [[K7 s. 819]]</li>
<li><b>Tampon.</b> Asit metabolitlerin birikimini sınırlamak için en sık bikarbonat kullanılır, histidin ve trometamin (THAM) diğer seçeneklerdir. [[K7 s. 819]] Alkali perfüzatlarla daha iyi miyokard koruması bildirilmiştir. [[K7 s. 819]]</li>
<li><b>Diğer katkılar.</b> Hipertonik mannitol hücresel ödemi sınırlamak amacıyla, lidokain veya glukokortikoidler olası membran stabilize edici etkileri için eklenebilir. [[K7 s. 819]] Glukoz, glutamat ve aspartat enerji substratı sağlayabilir, ancak korumanın ana hedefi tüketimi azaltmaktır. [[K7 s. 817–819]]</li></ul>
<h3>Taşıyıcı ve uygulama yolu</h3>
<div class="viz"><h3>Klemp ve kapak arasında kateterin ucunu bulun</h3><div data-viz="kl04a_antegrad">${KL04A_OKUMA.antegrad.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p>Kuzey Amerika’da kardiyopleji taşıyıcısı olarak kan sık kullanılır. [[K7 s. 819]] Oksijenlenmiş kanla verilen çözeltinin oksijen içeriği kristaloidinkinden yüksek olabilir ve bazı yüksek riskli hastalar kan kardiyoplejisinden yarar görebilir. [[K7 s. 819]]</p>
<p>Antegrad kateter aort kapağı ile çapraz klemp arasındaki proksimal aortaya yerleştirilir. [[K7 s. 817–818]] İleri darlığın ötesine bu yolla yeterli çözelti ulaşmayabileceğinden birçok cerrah sağ atriyumdan koroner sinüse yerleştirilen kateterle retrograd kardiyopleji verir. [[K7 s. 818–819]] Bazı merkezler iki yön birlikte kullanıldığında tek başına her birine göre daha iyi sonuç bildirmiştir. [[K7 s. 819]]</p>
<p>Sürekli sıcak kan kardiyoplejisinin aralıklı soğuk uygulamadan üstün olabileceği öne sürülmüştür, ancak pek çok cerrah kansız bir ameliyat sahası için sürekli uygulamadan kaçınır. [[K7 s. 819]] Gerçek normotermide çalışmak, sistemik hipoterminin beyin hasarına karşı olası korumasının kaybı bakımından da kaygı yaratır. [[K7 s. 819]]</p>
<details><summary>Aort klempi kapalıyken sistemik akım miyokardı neden korumaz?</summary>
<p>Arter kanülünden verilen kan vücuda ulaşırken çapraz klemp koroner arterleri bu akımdan ayırır. [[K7 s. 817]] Bu yüzden aort köküne verilen antegrad çözeltinin kateter ucu klempin kapak tarafında kalır. [[K7 s. 817–818]]</p>
<p>Çözeltinin doğru girişten verilmesi her koroner bölgenin eşit korunacağını göstermez. [[K7 s. 819]] İleri darlığın distalindeki hücreler iskemiye özellikle duyarlıdır ve antegrad çözelti tam bu bölgeye yetersiz ulaşabilir. [[K7 s. 817–819]] Koroner sinüsten retrograd uygulamanın gerekçesini bu dağılım sorunu üzerinden açıklayın. [[K7 s. 819]]</p></details>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-donus"><h2>Klemp açılırken reperfüzyonu nasıl yönetirsiniz?</h2>
<p class="intro">Uzun bir iskemik dönemden sonra kanın yeniden ulaşması hücre içi kalsiyumun hızla artmasına, yaygın hasara ve bazen nekroza yol açabilir. [[K7 s. 819]] Koroner otoregülasyon değiştiği için reperfüzyon basıncını yakından denetlemek gerekir. [[K7 s. 820]]</p>
<div class="viz"><h3>Reperfüzyon basıncını evre evre izleyin</h3><div data-viz="kl04a_donus">${KL04A_OKUMA.donus.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Yalnız ≈40 ve ≈70 mmHg ile 5–10 dk kitaptandır; zaman ekseni şematiktir. [[K7 s. 820]]</p></div>
<ul><li><b>Klemp açılmadan önce.</b> Potasyumu azaltılmış kardiyopleji biriken metabolitlerin uzaklaştırılmasını sağlayabilir. [[K7 s. 820]] Diğer seçenek sıcak kan kardiyoplejisiyle son bir yıkamadır (hot shot). [[K7 s. 820]] Böylece metabolitler uzaklaştırılırken enerji substratları da yerine konabilir. [[K7 s. 820]]</li>
<li><b>Akım yeniden başlarken.</b> Klemp kaldırılmadan hemen önce sistemik perfüzyon basıncı düşürülür. [[K7 s. 820]] Klemp açıldıktan sonra basınç önce yaklaşık 40 mmHg’ye getirilir, ardından kademeli artırılıp yaklaşık 70 mmHg’de tutulur. [[K7 s. 820]] Erken reperfüzyonda hiperkalsemiden kaçınılır. [[K7 s. 820]]</li>
<li><b>Ayrılmadan önce.</b> Kalbe boşken yeniden kasılıp toparlanması için 5–10 dakika daha tanınması metabolik gereksinimi sınırlar. [[K7 s. 820]] Hastayı pompadan ayırmayı denemeden önce asidoz ve hipoksemi düzeltilir. [[K7 s. 820]]</li>
<li><b>Serbest radikaller.</b> İskemi–reperfüzyon hasarında oksijen kökenli radikaller rol oynayabilir. [[K7 s. 819]] Bunları temizleyebilen mannitol hasarı hafifletebilir ve sıklıkla hem kardiyoplejiye hem devrenin başlangıç sıvısına katılır. [[K7 s. 819–820]]</li></ul>
<h3>Havanın çıkarılması ve ilk ejeksiyon</h3>
<p>Açık kalp girişimlerinde ilk ejeksiyondan önce ve ejeksiyon başlarken kalp boşluklarının havasını çıkarmak ve vent uygulamak kritik önem taşır. [[K7 s. 818]] Amaç koroner hava embolisini ve inmeye yol açabilecek serebral hava embolisini önlemektir. [[K7 s. 818]] Koroner baypas greftlerindeki havanın da uzaklaştırılması gerekir. [[K7 s. 818]]</p>
<p>Küçük bir kabarcık bile miktarına ve yerleşimine bağlı olarak KPB sonunda ventrikül işlevini bozabilir. [[K7 s. 818]] Sırtüstü hastada sağ koroner ostium aort kökünde daha yukarıda kaldığından hava sol ostiuma göre buraya daha kolay gidebilir. [[K7 s. 818]]</p>
<h3>Kalp iyi kasılmıyorsa</h3>
<p>Yetersiz koruma kadar kardiyoplejinin yeterince yıkanmaması veya kalbin toparlanmaya zaman bulamaması da asistoliye, ileti bloğuna ya da zayıf kasılmaya neden olabilir. [[K7 s. 820]] Yüksek potasyumlu çözeltinin aşırı hacimde verilmesi baypas sonrasında süren sistemik hiperkalemiye yol açabilir. [[K7 s. 820]] Kalsiyum tuzları hiperkaleminin etkisini kısmen karşılar, ancak fazla kalsiyum miyokard hasarını ağırlaştırabilir. [[K7 s. 820]] Olağan seyirde kardiyopleji bileşenleri kalpten temizlendikçe performans zamanla iyileşir. [[K7 s. 820]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-yanit"><h2>Devre kanla temas ettiğinde hangi sistemler etkinleşir?</h2>
<p class="intro">KPB’nin başlangıcına stres hormonlarında yükselme ve değişen şiddette sistemik inflamasyon eşlik eder. [[K7 s. 807]] Yanıtın büyüklüğünü anestezi derinliği, kan basıncı, cerrahi onarımın türü ve pompa akımının pulsatil olması etkileyebilir. [[K7 s. 820]]</p>
<div class="viz"><h3>Devre yüzeyinde hangi sistemin etkinleştiğini seçin</h3><div data-viz="kl04a_yanit">${KL04A_OKUMA.yanit.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<ul><li><b>Endokrin yanıt.</b> Katekolaminler, kortizol, arjinin vazopressin ve anjiyotensin düzeylerinde artış gözlenir. [[K7 s. 820]]</li>
<li><b>Hümoral yanıt.</b> Kompleman, koagülasyon, fibrinoliz ve kallikrein sistemleri etkinleşir. [[K7 s. 820]] Kanın devrenin iç yüzeyiyle teması komplemanın alternatif (C3) ve klasik yollarını uyarır. [[K7 s. 821]] Klasik yol ayrıca koagülasyon kaskadını, trombositleri, plazminojeni ve kallikreini etkinleştirir. [[K7 s. 821]]</li>
<li><b>Hücresel yanıt.</b> Devre içindeki mekanik travma trombositleri ve lökositleri etkinleştirir, oksijen kökenli serbest radikal üretimi artar. [[K7 s. 821]] Sepsis veya travmadakine benzeyen sistemik inflamatuvar yanıt gelişebilir. [[K7 s. 821]]</li>
<li><b>Kanama eğilimi.</b> KPB trombosit yüzeyindeki glikoprotein reseptörlerini değiştirir ve sayılarını azaltır. [[K7 s. 821]] Ortaya çıkan işlev bozukluğu muhtemelen perioperatif kanamayı artırır ve eşlik eden diğer pıhtılaşma bozukluklarını ağırlaştırır. [[K7 s. 821]]</li></ul>
<h3>Yanıtı azaltmak klinik sonucu değiştirir mi?</h3>
<p>Lökositlerin uzaklaştırılması inflamasyonu azaltır ve komplikasyonları azaltabilir. [[K7 s. 821]] Bazı çalışmalarda lökositleri azaltılmış kan kardiyoplejisi miyokardın korunmasını iyileştirmiştir. [[K7 s. 821]] Hemofiltrasyonun çocuklarda yararlı olduğu görülmektedir ve bunun inflamatuvar sitokinlerin uzaklaştırılmasıyla ilişkili olduğu düşünülür. [[K7 s. 821]]</p>
<p>Yüksek doz C ve E vitaminleri ile mannitol gibi radikal temizleyiciler bazı çalışmalarda sonuçları iyileştirmiştir, ancak bu amaçla kullanımları araştırma aşamasındadır. [[K7 s. 821]] Baypas öncesi ve sırasında sistemik kortikosteroidler inflamatuvar yanıtı değiştirebilir. [[K7 s. 821]] Rutin sistemik kortikosteroid veya statin kullanımının hasta sonuçlarına yararı tartışmalıdır. [[K7 s. 821]]</p>
<p>Proteaz inhibitörü aprotinin KPB sonrası inflamasyonu ve cerrahi kanamayı azaltmıştır. [[K7 s. 821]] Kitap, ruhsatlı endikasyonlar dışına yaygınlaşan kullanımda mortalitenin arttığını ve ilacın Kuzey Amerika’da artık bulunmadığını bildirir. [[K7 s. 821]]</p>
<div class="note plain"><b>Atlas notu · Avrupa’da aprotinin.</b> Kitap aprotininin Kuzey Amerika’da bulunmadığını söyler; Avrupa İlaç Ajansı 2012’de askıyı kaldırmıştır. Avrupa’da ilaç, büyük kan kaybı riski yüksek erişkinlerde izole KABG için kısıtlı endikasyonla kullanılabilir.</div>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-ilac"><h2>Baypas başlarken ve sürerken ilaç düzeyleri</h2>
<p class="intro">Devre ilk kez dolaşıma katıldığında görülen ani konsantrasyon değişimi ile süren infüzyonda zaman içinde ortaya çıkan birikimin nedenleri farklıdır. [[K7 s. 821–822]]</p>
<div class="viz"><h3>KPB başlarken ve sürerken kan ilaç düzeyini karşılaştırın</h3><div data-viz="kl04a_ilac">${KL04A_OKUMA.ilac.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Eğriler yalnız yönü gösterir; kitap sayısal değer vermez. [[K7 s. 821–822]]</p></div>
<p><b>İlk dakikalar.</b> Suda çözünen ilaçların çoğunun plazma ve serum konsantrasyonu KPB başlangıcında hızla düşer, nondepolarizan kas gevşeticiler buna örnektir. [[K7 s. 821]] Yağda çözünen ilaçların çoğunda, örneğin fentanil ve sufentanilde, bu değişim klinik olarak önemsiz kalabilir. [[K7 s. 821]]</p>
<p>Hemodilüsyon dağılım hacmini birden artırır ve proteinlere bağlanma azalır. [[K7 s. 821]] Doku perfüzyonu değiştikçe periferik ve santral kompartımanlar arasında yeniden dağılım da değişir. [[K7 s. 821]] Opioidler gibi bazı ilaçlar devre elemanlarına bağlanır, ancak bunun kan konsantrasyonuna etkisi önemsizdir. [[K7 s. 821]] Dağılımın temel kavramları için <a href="#/dersler/farmakoloji/06b">Kompartıman modelleri</a> dersine bakın.</p>
<p><b>Heparin verilince.</b> Heparin lipoprotein lipazın salınmasına ve etkinleşmesine yol açar. [[K7 s. 821]] Bu enzim plazma trigliseritlerini serbest yağ asitlerine parçalar. [[K7 s. 821–822]] Serbest yağ asitleri ilaçlarla plazma proteinlerine bağlanma açısından yarışabilir ve serbest kalsiyum iyonlarını bağlayabilir. [[K7 s. 822]]</p>
<p><b>İnfüzyon sürerken.</b> Karaciğer ve böbrek perfüzyonundaki azalma eliminasyonu, hipotermi ise metabolizmayı yavaşlatır. [[K7 s. 822]] Sabit hızda infüzyonla kan konsantrasyonu bu nedenle genellikle giderek yükselir. [[K7 s. 822]] Etki yeri konsantrasyonunu sabit tutacak biçimde ayarlanan hedef kontrollü infüzyonda bile bu durum görülebilir. [[K7 s. 822]] Modelin farmakokinetik verileri KPB uygulanmayan hastalardan gelir, ancak propofolün hedef kontrollü infüzyonu bu genel eğilimin istisnası olabilir. [[K7 s. 822]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-guven"><h2>Cerrahi adımı bilmek hangi tehlikeyi öngördürür?</h2>
<p class="intro">Kalp ve büyük damarların manipülasyonu dolaşımı belirgin biçimde değiştirebilir. [[K7 s. 810]] Anestezist, cerrahın hangi adımda olduğunu izleyerek o adıma özgü sorunu önceden değerlendirebilir. [[K7 s. 810]]</p>
<div class="viz"><h3>Cerrahi adımı seçip arter basıncı izini izleyin</h3><div data-viz="kl04a_guven">${KL04A_OKUMA.guven.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Basınç izi şematiktir; kitap sayısal değer vermez. [[K7 s. 808–810]]</p></div>
<h3>Hazırlık ve baypasa giriş</h3>
<ul><li><b>İşlevsel rezerv.</b> Aktivite toleransı, ejeksiyon fraksiyonu gibi kontraktilite ölçümleri, koroner darlıkların yeri ve şiddeti, duvar hareketleri, diyastol sonu basınçları, kalp debisi, kapak alanları ve gradiyentleri birlikte değerlendirilir. [[K7 s. 807]] İki boyutlu çok düzlemli TEE bölgesel ve genel ventrikül işlevini, boşluk boyutlarını, kapak anatomisini ve kalp içi havayı gösterebilir. [[K7 s. 808]] <a href="#/dersler/klinik/04b">Hazırlık ve perioperatif TEE</a></li>
<li><b>Yeniden sternotomi.</b> Sağ ventrikül veya önceki koroner greft sternuma yapışmış olabilir. [[K7 s. 807–808]] Sternum yeniden açılırken bu yapıların yaralanma olasılığı nedeniyle transfüzyon için hemen kullanılabilir kan bulunmalıdır. [[K7 s. 807–808]]</li>
<li><b>İndüksiyon ve kanülasyon.</b> Anestezik gereksinimi değişkendir. İleri işlev kaybında anestezikler küçük, artımlı dozlarda verilir ve ventrikül işlevi azaldıkça inhalasyon ajanlarına tolerans genellikle düşer. [[K7 s. 808]] Kalp ve vena kavalar manipüle edilirken ventrikül doluşu bozulup hipotansiyon gelişebilir. [[K7 s. 808]] Tamponadda genel anestezi indüksiyonu ağır hipotansiyonu ve kardiyak arresti tetikleyebilir. [[K7 s. 809]]</li>
<li><b>Hemostaz planı.</b> Akut yaygın damar içi pıhtılaşmayı ve pompa içinde pıhtı oluşmasını önlemek için KPB başlamadan antikoagülasyon sağlanmalıdır. [[K7 s. 808]] Yeniden ameliyat, mevcut koagülopati, uzun ve karmaşık girişim veya kan ürünlerinin reddi (örneğin Yehova Şahitlerinde) antifibrinolitik tedavinin özellikle yararlı olabileceği durumlardır. [[K7 s. 808]] Yakın zamanda glikoprotein IIb/IIIa inhibitörü (absiksimab, eptifibatid veya tirofiban) verilmesine bağlı yüksek kanama riski de bu gruptadır. [[K7 s. 808]]</li></ul>
<h3>Baypas sonrası kanama ve protamin</h3>
<ul><li><b>Protamin.</b> Bazı olumsuz hemodinamik etkiler immün kökenlidir. [[K7 s. 808]] Protamin 5–10 dakikada yavaş verildiğinde genellikle az etki görülür. [[K7 s. 808]] Hızlı uygulamanın neden olduğu vazodilatasyon çoğunlukla pompa oksijenatöründen kan ve küçük doz fenilefrinle düzeltilebilir. [[K7 s. 808–809]] Ağır reaksiyonda miyokard depresyonu ve belirgin pulmoner hipertansiyon gelişebilir. [[K7 s. 809]] Önceden NPH gibi protamin içeren insülin kullanan diyabetli hastalarda risk daha yüksek olabilir. [[K7 s. 809]]</li>
<li><b>Süren kanama.</b> İki saati aşan baypastan sonra kanama sıktır ve çoğunlukla birden çok neden bulunur. [[K7 s. 809]] Cerrahi kanama odağı, heparin etkisinin eksik geri döndürülmesi, trombositopeni, trombosit işlev bozukluğu ve hipotermiye bağlı pıhtılaşma kusuru araştırılır. [[K7 s. 809]] Önceden tanınmamış hemostaz bozukluğu, yeni faktör eksikliği veya hipofibrinojenemi de sorumlu olabilir. [[K7 s. 809]]</li>
<li><b>Dren izlemi.</b> Hemostaz kusuru yokken ilk iki saatte 250–300 mL/saatin (10 mL/kg/saat) üzerinde toraks drenajı aşırıdır ve cerrahi yeniden inceleme gerektirebilir. [[K7 s. 809]] Kan iyi drene edilmeyen bir bölgede birikirse tamponad gelişebilir ve göğsün hemen yeniden açılması gerekebilir. [[K7 s. 809]]</li></ul>
<h3>Şant ve damar cerrahisinde yön değişiklikleri</h3>
<ul><li><b>Sağdan sola şant.</b> Pulmoner damar direncini artıran asidoz, hiperkapni, hipoksi, artmış sempatik tonus ve yüksek ortalama hava yolu basınçlarından kaçınılır. [[K7 s. 809]] %100 oksijenle hiperventilasyon ve buna bağlı hipokapni direnci düşürmede genellikle etkilidir. [[K7 s. 809]] Soldan sağa şantta ise sistemik vazodilatasyon ve pulmoner direnç artışı yararlı olabilir. [[K7 s. 809]]</li>
<li><b>Aort cerrahisi.</b> Aort klemplendiğinde sol ventrikülün ard yükündeki ani artış, özellikle ventrikül disfonksiyonu veya koroner hastalıkta akut sol ventrikül yetersizliğine ve iskemiye yol açabilir. [[K7 s. 809]] En belirgin hemodinamik kararsızlık klemp açıldıktan sonra görülür. [[K7 s. 809–810]] Ard yükün aniden düşmesi, kanama ve iskemik alt vücuttan salınan vazodilatör asit metabolitler ağır sistemik hipotansiyon oluşturabilir. [[K7 s. 809–810]]</li>
<li><b>Karotis cerrahisi.</b> Anestezi yönetiminde hem beyin hem kalp perfüzyonunu yeterli tutmaya öncelik verilir. [[K7 s. 810]]</li></ul>

</section>
<section class="wrap blk ders-sec" id="kl04a-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="kl04a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl04a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Aort klempi açılmak üzere. Baypastan ayrılmaya hazırlanırken kalp boşluklarında hava görürseniz ne yaparsınız? İlk kasılmalar zayıfsa olası nedenleri nasıl ayırırsınız? [[K7 s. 816–820]]</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Kalp boşluklarında ve greftlerde havanın çıkarılmasını, ilk ejeksiyondan önce ve ejeksiyon sırasında vent uygulanmasını cerrahi ekiple değerlendirin. [[K7 s. 818]]</li>
<li>Klemp öncesi perfüzyon basıncını azaltın, açılınca önce yaklaşık 40 mmHg’ye, sonra kademeli olarak yaklaşık 70 mmHg’ye getirin. [[K7 s. 820]]</li>
<li>Kalbin boşken 5–10 dakika toparlanmasına izin verin ve ayrılma öncesinde hipoksemi ile asidozu düzeltin. [[K7 s. 820]]</li>
<li>TEE ile ventrikül işlevini değerlendirin, iskemi, koroner hava embolisi, greftte tıkanma veya kıvrılma ve reperfüzyon hasarını düşünün. [[K7 s. 816–818]] Kardiyoplejinin eksik yıkanmasını ve süren hiperkalemiyi de hesaba katın. [[K7 s. 820]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Çapraz klemp, aort kapağı ve koroner sinüsü işaretleyerek antegrad ve retrograd kardiyoplejinin giriş yerlerini çizin. [[K7 s. 817–819]]</div>
<div class="note plain"><b>Ek sorular</b><ul><li>Sırtüstü hastada hangi koroner ostiuma hava daha kolay gidebilir? [[K7 s. 818]]</li><li>Fibrilasyonla birlikte ventrikül distansiyonu neden özellikle zararlıdır? [[K7 s. 818]]</li><li>Sersemlemiş miyokardı nekrozdan ayıran zaman içindeki özellik nedir? [[K7 s. 816–817]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl04a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Rezervuar düzeyi roller pompanın hava göndermesini önlemek, akımölçer ise santrifüj pompanın gerçek debisini bilmek için izlenir. [[K7 s. 812–814]]</li>
<li>Gaz karışımındaki oksijen oranı PaO₂’yi, oksijenatörden geçen gaz akımı PaCO₂’yi ayarlamayı sağlar. [[K7 s. 813]]</li>
<li>Hipotermi bazal tüketimi azaltır, potasyum kardiyoplejisi elektriksel ve mekanik işi durdurur. [[K7 s. 817–818]]</li>
<li>Kalbin havasını çıkarmak, reperfüzyon basıncını kademeli artırmak ve boşken toparlanmasına izin vermek ayrılma hazırlığının parçalarıdır. [[K7 s. 818–820]]</li>
<li>KPB inflamasyonu ve trombosit işlev bozukluğunu tetikleyebilir, ilaçların dağılım ve eliminasyonunu değiştirebilir. [[K7 s. 820–822]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="04a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/03h">← Kalp nakilli hastada anestezi ve perioperatif senkop değerlendirmesi</a><a href="#/dersler/klinik/04b">Sonraki: Erişkin kalp cerrahisinde hazırlık, monitörizasyon ve perioperatif TEE →</a></nav></section>`
};
