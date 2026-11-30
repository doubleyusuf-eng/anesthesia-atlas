VERI.sorular = VERI.sorular || {};
VERI.sorular['kl13c-1'] = {
  no: 1, kok: 'Rezeksiyon için hazırlık', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1389–1390]]',
  onermeler: [
    { t: 'Santral venöz basınç tek başına dolaşan hacmi doğru gösterir.', d: false, n: 'Santral venöz basınç hacim durumunu güvenilir biçimde göstermez. [[K7 s. 1389]]' },
    { t: 'Özofagus varisleri bulunan hastada özofageal Doppler probu dikkatle yerleştirilir.', d: true, n: 'Aynı dikkat transözofageal ekokardiyografi probu için de gereklidir. [[K7 s. 1389]]' },
    { t: 'Hipotansif anestezi rezeksiyonda karaciğer işlevini korur.', d: false, n: 'Hipotansif anesteziden karaciğer işlevini bozabileceği için kaçınılır. [[K7 s. 1389]]' },
    { t: 'Hidatik kist içeriğinin dökülmesi anafilaksiye yol açabilir.', d: true, n: 'Kist açıldığında Echinococcus antijenleri açığa çıkabilir. [[K7 s. 1390]]' },
    { t: 'Perioperatif koagülopati epidural analjezinin kullanımını kolaylaştırır.', d: false, n: 'Koagülopati epidural analjezi seçeneğini sınırlayabilir. [[K7 s. 1390]]' }
  ]
};
VERI.sorular['kl13c-2'] = {
  no: 2, kok: 'Klemp ve reperfüzyon', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1394–1395]] [[K7 s. 1400–1401]]',
  onermeler: [
    { t: 'Az sayıda varisi olan alıcıda kava klemplenince venöz dönüş belirgin azalabilir.', d: true, n: 'Kavanın kısmen veya tamamen kapanması bu alıcıda düşük akıma yol açabilir. [[K7 s. 1394]]' },
    { t: 'Anhepatik evre portal reperfüzyonla başlar.', d: false, n: 'Anhepatik evre karaciğere kan girişinin kesilmesiyle başlar ve reperfüzyonla biter. [[K7 s. 1394]]' },
    { t: 'Anhepatik evrede sitrat yükü miyokart depresyonuna katkıda bulunabilir.', d: true, n: 'Metabolize edilemeyen sitrat hipokalsemiye ve buna bağlı miyokart depresyonuna yol açar. [[K7 s. 1400]]' },
    { t: 'Reperfüzyonda bradiaritmiler taşiaritmilerden daha sık görülür.', d: true, n: 'Kan hacmindeki ani artış, asidoz ve hiperkalemiyle her iki ritim bozukluğu da görülebilir, bradiaritmiler daha sıktır. [[K7 s. 1401]]' },
    { t: 'Nakilde traneksamik asit profilaktik olarak verilmelidir.', d: false, n: 'Kitap nakilde antifibrinolitiği saptanan hiperfibrinoliz için değerlendirir ve profilaktik kullanımı önermez. [[K7 s. 1401]]' }
  ]
};
VERI.sorular['kl13c-3'] = {
  no: 3, kok: 'Verici ve alıcının izlemi', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1393]] [[K7 s. 1395–1396]] [[K7 s. 1402]]',
  onermeler: [
    { t: 'Baş yükseltildiğinde serebral perfüzyonu değerlendirmek için arter transdüseri kalp düzeyinde sıfırlanır.', d: false, n: 'Bu amaçla sıfır referansı dış kulak yolu düzeyidir. [[K7 s. 1393]]' },
    { t: 'Canlı vericide brakiyal pleksus hasarı bildirilmiştir.', d: true, n: 'Göğüs kafesinin ekartasyonu bu risk artışına katkıda bulunabilir. [[K7 s. 1396]]' },
    { t: 'Greft izlemi için serum laktatı kullanılabilir.', d: true, n: 'Laktat, PT, bilirubin ve aminotransferazlarla birlikte izlenir. [[K7 s. 1402]]' },
    { t: 'Kava klempliyken renal ven basıncı artabilir.', d: true, n: 'Renal ven basıncının artması böbrek perfüzyonunu bozabilir. [[K7 s. 1402]]' },
    { t: 'Nakil sonrası safra kaçağı yeniden cerrahi gerektirebilir.', d: true, n: 'Safra kaçağı, kanama ve damar trombozu yeniden eksplorasyon nedenleri arasındadır. [[K7 s. 1395]]' }
  ]
};

const KL13C_OKUMA = {
  denge: [
    'Diseksiyonda venöz basıncı düşük tutmak karaciğerin kanla dolmasını ve cerrahi kanamayı azaltır. [[K7 s. 1389]]',
    'Dolaşan hacim karaciğeri perfüze etmeye yeterli olmalıdır. [[K7 s. 1389]] Arter dalga biçimi analizi, pletismografik değişkenlik indeksi (PVI), özofageal Doppler veya transözofageal ekokardiyografi (TEE) sıvı tedavisine yön verebilir. [[K7 s. 1389]]',
    'Fibrinoliz viskoelastik testte gösterildiğinde ε-aminokaproik asit veya traneksamik asit ameliyat sırasındaki kan kaybını azaltabilir. [[K7 s. 1389–1390]]'
  ],
  meld: [
    'Kitabın metninde MELD skoru 20 olan adayın nakil yapılmadığında üç aylık ölüm riski %20 olarak verilir. [[K7 s. 1392]]',
    'Aynı süre içinde MELD skoru 40 olan aday için öngörülen ölüm riski %71’e yükselir. [[K7 s. 1392]]'
  ],
  adaylik: [
    'Çocukta biliyer atrezi ve kalıtsal metabolizma hastalıkları nakil endikasyonları arasındadır. [[K7 s. 1391]] Biliyer atrezi çocuklarda en sık nedendir, Wilson hastalığı ise doğuştan metabolizma bozukluklarına bir örnektir. [[K7 s. 1397]]',
    'Erişkinde primer hepatoselüler malignite nakil endikasyonları içinde yer alabilir. [[K7 s. 1391]] Kitabın sınıflamasında tümörün karaciğer dışı yerleşimi veya metastatik olması mutlak kontrendikasyon grubuna girer. [[K7 s. 1391]]',
    'Kalp hastalığını değerlendirirken K7 tablosundaki iki ayrı ifadeye dikkat edin. [[K7 s. 1391]] Kitap ileri kalp hastalığını mutlak kontrendikasyonlar, ağır kardiyomiyopatiyi ise göreceli kontrendikasyonlar arasında sayar. [[K7 s. 1391]]',
    'Yüksek viral yükle seyreden HIV enfeksiyonu K7 tablosunda göreceli kontrendikasyondur. [[K7 s. 1391]] Aktif sepsis ise aynı tabloda mutlak kontrendikasyon olarak yer alır. [[K7 s. 1391]]'
  ],
  erisim: [
    'Kava klemplenecek alıcıda kan kaybına hazırlık için diyaframın üzerindeki venlerden birden çok geniş damar yolu sağlanır. [[K7 s. 1399]]',
    'Dirsek önündeki antekübital ven, nakil sırasında hızlı replasmanda kullanılabilen özel geniş kateter için bir giriş yeridir. [[K7 s. 1399]]',
    'Kitap, antekübital ven için 8,5 F kateter örneğini verir ve ayrıca 14 G veya daha geniş çaplı birden çok intravenöz yol önerir. [[K7 s. 1399]]',
    'Geniş kateter hızlı infüzyon cihazıyla birlikte kullanılabilir, sıvıların ısıtılması ve hastanın sıcak hava ile ısıtılması hipotermi riskini azaltmaya yöneliktir. [[K7 s. 1399]] Kan kaybı yalnız diseksiyona özgü olmadığı için bu erişim naklin her evresinde önem taşır. [[K7 s. 1399]]'
  ],
  bas: [
    'Baş yukarıdayken arter basıncı ölçümünün referansını dış kulak yolu düzeyinde belirleyin. [[K7 s. 1393]]',
    'Beyin ödeminde başın 20° yükseltilmesi serebral koruma önlemleri arasındadır. [[K7 s. 1393]]',
    'Dış kulak yolu, baş yükseltildiğinde serebral perfüzyon basıncını değerlendirmek için kullanılan anatomik referanstır. [[K7 s. 1393]]',
    'Arter basıncı transdüserini dış kulak yolu hizasında sıfırlayarak baş düzeyindeki arter basıncını ölçün. [[K7 s. 1393]]'
  ],
  hilus: [
    'Karaciğeri ayırırken ve grefti bağlarken aynı yapıların hangi sırayla ele alındığını izleyin. [[K7 s. 1398]]',
    'Klasik teknikte vena kava karaciğerin hem üstünde hem altında klemplenir. [[K7 s. 1398]]',
    'Greftin alt kava bağlantısı tamamlanır ve venöz anastomozlardan sonra önce kava klempleri kaldırılır. [[K7 s. 1398]]',
    'Portal ven klemplenen ilk damardır ve kava açıldıktan sonra portal klemp yavaşça açılır. [[K7 s. 1398]] Bu sıra ile önce sistemik venöz dönüş yeniden kurulur, ardından alıcının kanı greftteki koruma sıvısını yıkayarak dolaşıma taşır. [[K7 s. 1398]]',
    'Diseksiyonda hepatik arter bağlanır ve greftin arteriyel dolaşımı reperfüzyondan sonra yapılan anastomozla tamamlanır. [[K7 s. 1398]]',
    'Koledok diseksiyonda bağlanır ve safra yolu rekonstrüksiyonu en sona bırakılır. [[K7 s. 1398]]'
  ],
  evre: [
    'Diseksiyonda büyük damara bası venöz dönüşü bozabilir, karın içi varisin açılması ise hızla ağır kan kaybına yol açabilir. [[K7 s. 1394]]',
    'Anhepatik evrede venöz dönüş azalırsa hacim gerekebilir, ancak klempler açıldığında greftin konjesyona uğrama riski hacim tedavisini sınırlar. [[K7 s. 1400]]',
    'Kava klemplerinin açılması kalbe dönüşü başlatır, portal klemp açılınca greftteki koruma sıvısı ve iskemi sırasında biriken maddeler dolaşıma katılır. [[K7 s. 1398]]'
  ],
  metabolizma: [
    'Transfüzyon sürerken karaciğer çıkarıldığında sitratın metabolizması durur. [[K7 s. 1400]] Kalp işlevi bozuluyorsa iyonize kalsiyum düzeyini kontrol edin ve kalsiyum klorür gereksinimini bu sonuçla değerlendirin. [[K7 s. 1400]] Tekrarlanan dozlardan sonra aynı ölçüm bu kez tedavinin hiperkalsemiye yol açmasını önlemek için kullanılır. [[K7 s. 1400]]',
    'Arter kan gazında ilerleyen asidozu değerlendirirken bağırsaklardan ve alt vücuttan gelen metabolitlerin karaciğer tarafından temizlenemediğini dikkate alın. [[K7 s. 1400]] Alkali gereksinimini seri kan gazıyla izlemek aşırı bikarbonat verilmesini önlemeye yardımcı olur. [[K7 s. 1400–1401]]',
    'Klemp açıldığında potasyumun iki kaynağını birlikte düşünün: greftte kalan koruma sıvısı ve klemp distalinde kalmış dokular. [[K7 s. 1401]] Reperfüzyona eşlik eden asidoz ve kan hacmindeki artışla birlikte bu yük kalp ritmini bozabilir. [[K7 s. 1401]]'
  ],
  donus: [
    'Soğuk, asidotik, potasyumdan zengin sıvının kavaya boşalması ani hipotansiyona, sağ kalp işlev bozukluğuna, aritmiye veya kardiyak arreste yol açabilir. [[K7 s. 1394–1395]]',
    'Ağır endotel işlev bozukluğunda greft yeterince perfüze olmayabilir ve iskemi-reperfüzyon hasarı nadiren greftin baştan hiç işlev görmemesiyle sonuçlanabilir. [[K7 s. 1395]]',
    'Anhepatik evrede doku plazminojen aktivatörü artarken plazminojen aktivatör inhibitörü ve α₂-antiplazmin azalır. [[K7 s. 1401]] Bu değişiklikler reperfüzyonda sık görülen hiperfibrinolizi açıklayabilir. [[K7 s. 1401]] Burada sorulan, oluşmuş pıhtının çözülüp çözülmediğidir ve viskoelastik test bu süreci gösterebilir. [[K7 s. 1400–1401]]'
  ],
  inceleme: [
    'Greftin karaciğer işlevini ne ölçüde yerine getirdiğini izlemek için protrombin zamanı, bilirubin, aminotransferazlar ve laktat birlikte değerlendirilir. [[K7 s. 1402]] İzlemdeki değişikliğe özgül bir tanı koymak gerektiğinde karaciğer biyopsisi gerekir. [[K7 s. 1402]]',
    'Greftin kanlanması sorgulandığında öncelikli soru hepatik arterin açık olup olmadığı ve kanın bu damardan geçip geçmediğidir. [[K7 s. 1395]] Hepatik veya portal damar trombozunda ultrason incelemesi tanıyı düşündürebilir, anjiyografiyle doğrulama yapılabilir. [[K7 s. 1402]]',
    'Böbrek işlevi bozulduğunda ameliyat sırasındaki hipotansiyon dönemlerini ve kava klempi sırasında renal venlerde oluşan geri basıncı değerlendirin. [[K7 s. 1402]] Ameliyattan sonra siklosporin ve antibiyotiklerin böbrek üzerindeki etkilerini de hesaba katın. [[K7 s. 1402]]',
    'Nakilden sonra nörolojik durum bozulduğunda intrakraniyal kanama ve ensefalopati yanı sıra sodyumun hızlı yükselmesine bağlı ozmotik demiyelinizasyonu da düşünün. [[K7 s. 1402]] İmmünosüpresan toksisitesi de bu değerlendirmeye girer ve ilaç düzeyinin ölçülmesi yararlı olabilir. [[K7 s. 1402]]'
  ],
  izlem: [
    'Rahat, iş birliği kurabilen, fizyolojik olarak stabil ve kanamayan alıcı ameliyat sonunda ekstübasyon açısından değerlendirilebilir. [[K7 s. 1395]] [[K7 s. 1400]]',
    'Greft işlevini izlerken hepatik arterin açıklığını ve akımını kontrol etmekte gecikmeyin. [[K7 s. 1395]] Canlı vericiden nakil yapılan alıcıda birçok merkez implante Doppler probuyla gece boyunca hepatik arter akımını izler. [[K7 s. 1396]]',
    'Canlı vericide yeterli analjezi ameliyat sonunda rahat biçimde ekstübasyona olanak sağlar. [[K7 s. 1396]] TAP bloğu ile rektus kılıf bloğu birlikte kullanılabilir. [[K7 s. 1396]]'
  ]
};
const kl13cSekil = (id, baslik, dip = '') => `<div class="viz kl13c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl13c_${id}">${KL13C_OKUMA[id].map(t => '<p>'+t+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${dip ? '<p class="viz-foot">'+dip+'</p>' : ''}</div>`;
const KL13C_NAV = [['rez','Rezeksiyon'],['aday','Nakil adayı'],['hazirlik','Hazırlık ve beyin'],['cerrahi','Cerrahi sıra'],['evre','Diseksiyon ve klemp'],['reper','Reperfüzyon'],['sonra','Alıcı ve verici'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
SAYFALAR['dersler/klinik/13c'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 13 · Ders 13c', baslik:'Karaciğer rezeksiyonu ve karaciğer nakli',
  lede:'Karaciğerin diseksiyonu, venöz dönüşün kesilmesi ve greftin yeniden kanlanması sırasında anestezi planını nasıl değiştirirsiniz? [[K7 s. 1394–1395]]',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL13C_NAV.map(([id,ad])=>'<button type="button" data-scroll="kl13c-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl13c-rez"><h2>Rezeksiyon sırasında perfüzyon ve kanama</h2>
<p class="intro">Karaciğer cerrahisinde dolaşan hacmi korumak organın perfüzyonunu destekler, ancak yüksek santral venöz basınç (SVB) karaciğeri kanla doldurarak cerrahi kanamayı artırabilir. [[K7 s. 1389]]</p>
${kl13cSekil('denge','Hacim, santral venöz basınç ve kesi yüzeyi kanaması','Kaydırıcı göreli hacmi değiştirir; ölçer ve akışlar şematiktir, kitapta sayısal SVB hedefi verilmez. [[K7 s. 1389]]')}
<p>Karaciğer laserasyonunun onarımı, apsenin drenajı ve primer ya da metastatik tümörün rezeksiyonu sık girişimlerdir. [[K7 s. 1389]] Birçok hastada karaciğerin %80–85’ine kadar rezeksiyon yapılabilir. [[K7 s. 1389]] Eşlik eden hastalıklar, düşkünlük ve ciddi kan kaybı olasılığı bakımı güçleştirir. [[K7 s. 1389]] Hepatit ve siroz anestezi yönetimini zorlaştırır ve perioperatif ölüm riskini artırır. [[K7 s. 1389]]</p>
<ul><li><b>Kanamaya hazırlık.</b> Birden çok geniş damar yolu, santral venöz erişim ve kan ısıtıcıları gerekir. [[K7 s. 1389]] Masif transfüzyon bekleniyorsa hızlı infüzyon cihazı kullanımı kolaylık sağlar, arter basıncı genellikle doğrudan ve sürekli izlenir. [[K7 s. 1389]]</li>
<li><b>Hedefe yönelik sıvı.</b> Tek bir SVB ölçümü hacim durumunu güvenilir biçimde göstermez. [[K7 s. 1389]] Özofagus varisinde Doppler veya TEE probunu yerleştirirken dikkat gerekir. [[K7 s. 1389]] Karaciğer işlevini bozabileceği için hipotansif anesteziden kaçınılır. [[K7 s. 1389]]</li>
<li><b>Drenaj.</b> Apse veya kistin içeriği periton boşluğunu kirletebilir. [[K7 s. 1390]] Hidatik kist açılırsa yayılan Echinococcus antijenleri anafilaksiye neden olabilir. [[K7 s. 1390]]</li>
<li><b>Rezeksiyon sonrası.</b> Geniş rezeksiyondan sonra hipoglisemi, koagülopati ve sepsis gelişebilir. [[K7 s. 1390]] Karaciğer işlev bozukluğu, cerrahi alandan kanama ve koagülopatiye bağlı kan kaybı izlenir. [[K7 s. 1390]]</li>
<li><b>Derlenme.</b> Kesi ağrısı mobilizasyonu ve iyileşmeyi geciktirebilir, koagülopati epidural analjezi kullanımını sınırlayabilir. [[K7 s. 1390]] Transversus abdominis plan (TAP) bloğu etkili olabilir. [[K7 s. 1390]] Geniş rezeksiyon yapılan veya belirgin düşkün hastada mekanik ventilasyon gerekebilir. [[K7 s. 1390]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl13c-aday"><h2>Nakil adayı ve bekleme listesindeki risk</h2>
<p class="intro">Son dönem karaciğer hastalığında yaşamı tehdit eden komplikasyonlar, özellikle ilaçla veya nakil dışı cerrahiyle denetlenemediğinde, ortotopik nakil gündeme gelir. [[K7 s. 1397]]</p>
${kl13cSekil('meld','Nakil yapılmazsa üç ay içinde ölüm riski','Yalnız iki işaretli nokta kitabın metnindeki değerlerdir; kesik eğri bu iki noktadan geçen şematik bir çizgidir ve ara değer okumak için kullanılmaz. K7’nin aynı sayfasındaki şekil (Şekil 34–1) MELD ile üç aylık mortalite ilişkisini gösterir, ancak paragraftaki iki değerle örtüşmez. [[K7 s. 1392]]')}
<p>Şekilde iki skoru sırayla seçin ve çubukların uzunluğunu karşılaştırın. Gösterilen iki değer, kitabın metninde verilen ölüm olasılıklarıdır. [[K7 s. 1392]] Skorun yanıtladığı soru, hastanın bu karaciğerle nakil olmadan ne kadar süre hayatta kalabileceğidir. [[K7 s. 1391–1392]]</p>
<p>Viral hepatit veya hepatotoksin sonrası fulminan yetmezlikte yalnız tıbbi tedaviyle sağkalım beklenmiyorsa nakil yapılır. [[K7 s. 1397]] Kitabın aktardığı ABD uygulamasında UNOS, bekleme listesindeki önceliği belirlerken son dönem karaciğer hastalığı modelini (MELD) kullanır. [[K7 s. 1391–1392]]</p>
<div class="note"><b>K7’deki MELD hesabı.</b> Serum kreatinini ve toplam bilirubini mg/dL cinsinden alın, üçüncü girdi olarak INR’yi kullanın. [[K7 s. 1392]] Her girdi için alt sınır 1,0, kreatinin için üst sınır 4,0’dır. [[K7 s. 1392]] Kitapta basılan ifade <span class="kl13c-formul">10 × [0,957 × ln(kreatinin) + 0,378 × ln(bilirubin) + 1,120 × ln(INR)]</span> olup sonuç en yakın tam sayıya yuvarlanır. [[K7 s. 1392]]</div>
<h3>Hangi hastalar değerlendirilir?</h3>
${kl13cSekil('adaylik','Hastalığın yerini ve K7’deki grubunu görün','Anatomi şematiktir; grup K7 tablosuna göredir. Tam liste aşağıdaki kartlardadır. [[K7 s. 1391]]')}
<div class="kl13c-kartlar"><article class="card"><h4>Çocuk</h4><p>Sıklık sırası biliyer atrezi, doğuştan metabolizma kusurları, ardından postnekrotik sirozdur. [[K7 s. 1397]] Metabolik nedenler arasında α₁-antitripsin eksikliği, Wilson hastalığı, tirozinemi ve Crigler–Najjar tip I öne çıkar. [[K7 s. 1397]]</p><p>Kitabın tablosu ayrıca konjenital hepatik fibrozis, Alagille ve Byler hastalıkları, glikojen ve lizozomal depo hastalıklarını içerir. [[K7 s. 1391]] Hemofili, protoporfiri, ailesel hiperkolesterolemi ve primer hiperoksalüri de listelenir. [[K7 s. 1391]]</p></article>
<article class="card"><h4>Erişkin</h4><p>Sık nedenler postnekrotik (alkole bağlı olmayan) siroz, primer biliyer siroz ve sklerozan kolanjittir, primer karaciğer maligniteleri daha seyrektir. [[K7 s. 1397]]</p><p>Tablo primer sklerozan kolanjit ve primer hepatoselüler malignitelerin yanında otoimmün hepatiti, kriptojenik veya alkolik sirozu, sirozla birlikte viral hepatiti ve kronik viral hepatiti sayar. [[K7 s. 1391]] Alkole bağlı olmayan steatohepatit, fulminan hepatit, hepatik ven trombozu ve ailesel amiloid polinöropati de endikasyonlar arasındadır. [[K7 s. 1391]]</p></article>
<article class="card"><h4>K7’de mutlak kontrendikasyonlar</h4><p>Aktif sepsis, aktif madde veya alkol kötüye kullanımı ve ileri kalp hastalığı bu gruptadır. [[K7 s. 1391]] Ekstrahepatik malignite, metastatik malignite ve kolanjiyokarsinom da listelenir. [[K7 s. 1391]]</p></article>
<article class="card"><h4>K7’de göreceli kontrendikasyonlar</h4><p>Ağır obezite, ağır pulmoner hipertansiyon, ağır kardiyomiyopati ve yüksek viral yükle seyreden HIV enfeksiyonu bu gruptadır. [[K7 s. 1391]]</p></article></div>
<p>Yeni programda nakil anestezisi eğitimi ve deneyimi olan yetkilendirilmiş bir anesteziyolog sorumlu olarak atanır. [[K7 s. 1390]] Özel ekip, aday seçimini ve koroner arter hastalığı, sirotik kardiyomiyopati, portopulmoner hipertansiyon, hepatopulmoner ve hepatorenal sendrom, ensefalopati ve beyin ödeminin perioperatif sonuçlarını bilerek tüm alıcıların bakımını üstlenir. [[K7 s. 1390]] Bu yaklaşımla transfüzyon ve ameliyat sonrası ventilasyon gereksinimi azalmış, yoğun bakım yatışı kısalmıştır. [[K7 s. 1390]]</p></section>

<section class="wrap blk ders-sec" id="kl13c-hazirlik"><h2>Alıcının ameliyata hazırlanması</h2>
<p class="intro">Karaciğer hastalığındaki endotel işlev bozukluğu kalbi, beyni, böbrekleri ve akciğerleri etkiler, dolayısıyla organ desteği ameliyat sonrasında da sürer. [[K7 s. 1393]]</p>
${kl13cSekil('bas','Beyin ödeminde yatağın ve transdüserin konumu')}
<p>Adayların çoğunda MELD yüksektir, sarılık, böbrek yetmezliği ve koagülopati vardır. [[K7 s. 1392]] İleri zayıflık ve masif asit eşlik edebilir, kardiyak indeks sıklıkla artmış ve sistemik damar direnci azalmıştır. [[K7 s. 1392–1393]]</p>
<ul><li><b>Kalp ve akciğer.</b> Sirotik kardiyomiyopati, hepatopulmoner sendrom veya portopulmoner hipertansiyon görülebilir, iki akciğer tablosu bir arada bulunabilir. [[K7 s. 1393]] Birçok merkez rutin pulmoner arter kateteri yerine santral venöz kateter ve TEE kullanır, ancak portopulmoner hipertansiyon veya sirotik kardiyomiyopati kuşkusu seçimi değiştirebilir. [[K7 s. 1393]]</li>
<li><b>Böbrek.</b> Hepatorenal sendrom akut tübüler nekroza ilerleyebilir. [[K7 s. 1393]] Böbrek işlevi çok sınırlıysa veya yoksa ameliyatta sürekli venovenöz hemodiyalize (CVVHD) hemen erişebilmek hacim ve elektrolit yönetimini kolaylaştırabilir. [[K7 s. 1393]] Ağır bozukluklarda diyalizat bileşimi ayarlanarak sodyum ve potasyum yakından yönetilebilir. [[K7 s. 1393]]</li>
<li><b>Beyin.</b> Ensefalopatiyi beyin ödemi izleyebilir. [[K7 s. 1393]] Serebral perfüzyonu korumak için başı yükseltmeye hafif hipotermi, hafif hipokarbi ve ortalama arter basıncını destekleyen vazopresör eklenebilir. [[K7 s. 1393]]</li></ul>
<div class="card"><h3>Kafa içi basıncı yüksek veya yükselme riski olan alıcı</h3>
<ul><li>Mümkünse kafa içi basıncı (KİB) izleyin, hedefler KİB &lt;20 mmHg, serebral perfüzyon basıncı &gt;50 mmHg ve ortalama arter basıncı &gt;60 mmHg’dır. [[K7 s. 1395]]</li>
<li>Yatak başını 20–25° yükseltin, hava yolu ve ventilasyonu kontrol edin, sedasyonu örneğin propofolle düzenleyin. [[K7 s. 1395]] Gerektiğinde vazopressin veya norepinefrinle basıncı destekleyin. [[K7 s. 1395]]</li>
<li>Kitap bu özel durum için kontrollü hipotermiyi (32–33 °C), glisemik kontrolü, metabolik asidoz ve koagülopatinin etkin tedavisini ve CVVHD’yi sıralar. [[K7 s. 1395–1396]]</li></ul></div>
<h3>İndüksiyondan önce</h3>
${kl13cSekil('erisim','Hızlı infüzyon için antekübital erişim')}
<ul><li><b>Erişim ve ısı.</b> Her evrede kanama olabileceğinden diyaframın üstünde birden çok 14 G veya daha geniş çaplı venöz yol açın. [[K7 s. 1399]] Antekübital vene yerleştirilen özel 8,5 F kateter hızlı infüzyon cihazına bağlanabilir. [[K7 s. 1399]] Geniş santral kateter, kullanıma hazır hızlı infüzyon pompası, sıvı ısıtıcı ve sıcak hava ile yüzey ısıtması hazırlayın. [[K7 s. 1393]] [[K7 s. 1399]]</li>
<li><b>İzlem.</b> Doğrudan arter basıncını ve kalıcı idrar sondasıyla ameliyat boyunca idrar çıkışını izleyin. [[K7 s. 1399]] Seri hematokrit eritrosit replasmanına yön verir. [[K7 s. 1399]] Sık arter kan gazı, elektrolit, iyonize kalsiyum ve glukoz ölçümleri metabolik bozuklukları erken gösterir. [[K7 s. 1399]]</li>
<li><b>Hemostaz.</b> PT, aktive parsiyel tromboplastin zamanı, fibrinojen ve trombosit sayısı sık değerlendirilebilir. [[K7 s. 1399]] Yatak başı TEG, ROTEM veya Sonoclot genel pıhtı oluşumunu, trombosit işlevini ve fibrinolizi değerlendirmeye yardımcı olur. [[K7 s. 1399–1400]]</li>
<li><b>Hava yolu.</b> Belirgin abdominal distansiyon veya yakın zamanda üst gastrointestinal kanama nedeniyle hastaların çoğu tok kabul edilir. [[K7 s. 1400]] Genellikle hızlı seri indüksiyon uygulanır, sırtı yükseltilmiş yarı oturur konum hızlı desatürasyonu önlemeye ve batın açılana kadar ventilasyona yardımcı olur. [[K7 s. 1400]] KİB artışı yoksa hiperventilasyondan kaçınılır. [[K7 s. 1400]]</li>
<li><b>İdame.</b> Genellikle izofluran veya sevoflurana intravenöz fentanil veya sufentanil eklenir. [[K7 s. 1400]] Ağır ensefalopatide uçucu ajan konsantrasyonu bir minimum alveoler konsantrasyonun altında tutulur. [[K7 s. 1400]] Azot protoksitten genellikle kaçınılır. [[K7 s. 1400]]</li></ul>
<p><a href="#/dersler/klinik/13b">Sirozun çoklu organ etkileri ve perioperatif yönetimi</a> · <a href="#/dersler/fizik/06b">Arter basıncının ölçümü ve transdüserin sıfırlanması</a></p></section>

<section class="wrap blk ders-sec" id="kl13c-cerrahi"><h2>Greftin damar ve safra yolu bağlantıları</h2>
<p class="intro">Nakilde diseksiyon, anhepatik dönem ve yeni karaciğerin kanlandığı neohepatik dönem birbirini izler. [[K7 s. 1394]]</p>
${kl13cSekil('hilus','Hangi yapı klemplenir, hangi yapı yeniden bağlanır?')}
<ol><li><b>Diseksiyon.</b> Hokey sopası biçimli kesiden karaciğer serbestleştirilir, hepatik arter ve koledok bağlanır. [[K7 s. 1398]] Geriye inferior vena kava ve portal ven bağlantıları kalır, geniş abdominal varisler bu evreyi uzatıp kan kaybını artırabilir. [[K7 s. 1398]]</li>
<li><b>Karaciğerin çıkarılması.</b> Greft hazır olduğunda önce portal ven, ardından karaciğerin üst ve altındaki kava klemplenir ve karaciğer çıkarılır. [[K7 s. 1398]] Klasik teknikte greft suprahepatik ve infrahepatik kava ile portal vene anastomoze edilir. [[K7 s. 1398]] Venovenöz baypas kullanılabilir veya piggyback tekniğinde kava yalnız kısmen kapatılabilir. [[K7 s. 1398]]</li>
<li><b>Rekonstrüksiyon.</b> Venöz anastomozlar tamamlanınca önce kava klempleri kaldırılır, sonra portal ven yavaşça açılır. [[K7 s. 1398]] Hepatik arter anastomozu dolaşımı tamamlar. [[K7 s. 1398]] Donör koledoku genellikle alıcının koledokuna bağlanır veya Roux-en-Y koledokojejunostomi yapılır. [[K7 s. 1398]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl13c-evre"><h2>Diseksiyon ve anhepatik dönemde dolaşım</h2>
<p class="intro">Damar basısı ve kanama diseksiyonda basıncı düşürebilir, kava klempi yerleştirildiğinde ise aynı bulgu kalbe venöz dönüşün kesilmesine bağlı olabilir. [[K7 s. 1394]]</p>
${kl13cSekil('evre','Cerrahi basamağı ilerletip kalbe dönüşü izleyin','Akış yolları ve dönüş ölçeri şematiktir. [[K7 s. 1394]] İkinci basamak baypassız tam kava klempini gösterir; piggyback tekniğinde kava yalnız kısmen kapatılır. [[K7 s. 1398]]')}
<h3>Diseksiyonda kan kaybı</h3>
<p>Önceden var olan koagülopati, trombositopeni ve geçirilmiş batın cerrahisi kan kaybını belirgin artırır. [[K7 s. 1399]] Portal ve sistemik venler arasındaki geniş kollateraller karın duvarından da kanamaya yol açar. [[K7 s. 1399]] Kan kurtarma yöntemleri donör eritrositi gereksinimini azaltabilir. [[K7 s. 1399]] <a href="#/dersler/fizyoloji/73">Transfüzyon fizyolojisi</a></p>
<ul><li><b>Transfüzyon hedefi.</b> Kan kaybında eritrosit desteği hemoglobini 7 g/dL’nin üzerinde tutacak şekilde ayarlanır. [[K7 s. 1393]] Sistemik arter basıncını korurken SVB’yi düşük tutmak diseksiyonda kanamayı, reperfüzyonda ve sonrasında greft konjesyonunu ve buna bağlı işlev kaybını sınırlar. [[K7 s. 1394]]</li>
<li><b>Kanama ve test sonucu.</b> İyi işleyen yeni karaciğerle koagülopatilerin çoğu düzelir. [[K7 s. 1394]] Kanama sorunu yoksa pıhtılaşma kusurlarını ameliyat öncesinde veya sırasında düzeltmek genellikle gerekmez. [[K7 s. 1394]] Fibrinoliz, düşük iyonize kalsiyum ve hipotermi kanamayı artırabildiği için düzeltilir. [[K7 s. 1394]] İntraoperatif trombosit ve taze donmuş plazma transfüzyonu uzun dönem sağkalımın azalmasıyla ilişkilidir. [[K7 s. 1394]]</li>
<li><b>Masif transfüzyon.</b> Hipotermi, koagülopati, hiperkalemi, sitrata bağlı hipokalsemi ve enfeksiyon etkeni aktarımı olası komplikasyonlardır. [[K7 s. 1399]] İyonize kalsiyumu yakından izleyip gerektiğinde kalsiyum tuzu verin. [[K7 s. 1394]]</li>
<li><b>Sodyum ve potasyum.</b> Hiponatreminin hızlı düzeltilmesi ozmotik demiyelinizasyona yol açabilir. [[K7 s. 1394]] Hiperkalemide diürez, eritrosit gerekiyorsa yalnız yıkanmış eritrosit kullanımı veya CVVHD gerekebilir. [[K7 s. 1394]]</li></ul>
<h3>Karaciğer devre dışıyken</h3>
${kl13cSekil('metabolizma','Hangi yük birikir, hangi ölçüm yol gösterir?','Ölçerler şematiktir; kitaptaki sayılar kalsiyum klorür 1 g ve reperfüzyonda potasyumda 1–2 mEq/L geçici artıştır. [[K7 s. 1400–1401]]')}
<p>Anhepatik dönem karaciğere kan girişinin kesilmesiyle başlar ve greftin reperfüzyonuyla sona erer. [[K7 s. 1394]] Bazı merkezler visseral konjesyonu önlemek, venöz dönüşü artırmak ve olasılıkla böbrek işlevini korumak için venovenöz baypas kullanır. [[K7 s. 1394]]</p>
<ul><li><b>Düşük akım.</b> Özellikle hepatoselüler kanserli, az varisli alıcıda kavanın kısmen veya tamamen klemplenmesi kalbe dönüşü ciddi ölçüde azaltabilir. [[K7 s. 1394]] Düşük akımda pıhtılaşmayı önlemek için birçok merkez, koagülasyon normalse kava klempinden 3 dakika önce intravenöz 3000 ünite heparin verir. [[K7 s. 1394]] [[K7 s. 1400]] Dönüşü desteklemek için hacim verirken grefti yüklememek amacıyla vazopresör gerekebilir. [[K7 s. 1400]]</li>
<li><b>Sitrat yükü.</b> Kan ürünleriyle gelen sitrat karaciğer yokken metabolize edilemez, hipokalsemi ve ikincil miyokart depresyonu gelişir. [[K7 s. 1400]] Aralıklı kalsiyum klorür (1 g) gereksinimini iyonize kalsiyumla değerlendirmek aşırı replasmana bağlı hiperkalsemiyi önler. [[K7 s. 1400]]</li>
<li><b>Asit yükü.</b> Bağırsaklardan ve alt vücuttan gelen asidik metabolitler temizlenemediğinden asidoz ilerler. [[K7 s. 1400]] Burada bikarbonat gereksinimini belirleyen, arter kan gazında görülen asit-baz bozukluğudur. [[K7 s. 1400]] Fazlası hipernatremi ve hiperozmolaliteye yol açar, masif transfüzyonu izleyen metabolik alkalozu ağırlaştırır. [[K7 s. 1400–1401]] Büyük miktarda alkali gerekiyorsa trometamin düşünülebilir. [[K7 s. 1401]]</li>
<li><b>Glukoz.</b> Karaciğer yokken hipoglisemi olabilir, reperfüzyon sonrasında ise hiperglisemi daha sık görülür. [[K7 s. 1401]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl13c-reper"><h2>Portal klemp açıldığında</h2>
<p class="intro">Greftin kanlanmasıyla gelişen ani dolaşım bozukluğu ve greft dokusundaki iskemi-reperfüzyon hasarı ayrı mekanizmalara dayanır. [[K7 s. 1394–1395]]</p>
${kl13cSekil('donus','Reperfüzyondaki bulguyu mekanizmasına bağlayın','EKG, arter basıncı ve viskoelastik test izleri şematiktir. [[K7 s. 1394–1395]] [[K7 s. 1401]]')}
<ul><li><b>Potasyum ve asit.</b> Koruma sıvısı ve klemp distalindeki dokulardan gelen potasyum, alıcının serum potasyumunu geçici olarak 1–2 mEq/L’ye kadar yükseltebilir. [[K7 s. 1401]] Özellikle baypas kullanılmamışsa alt vücuttaki iskemik dokudan gelen asit yükü sistemik asidozu artırabilir, bazıları önceden sodyum bikarbonat önerir. [[K7 s. 1401]]</li>
<li><b>Dolaşım.</b> Greftten dönen sıvı embolik materyal ve vazoaktif maddeler de taşıyabilir. [[K7 s. 1394]] Hacimde ani artış, asidoz ve hiperkalemi taşiaritmiye veya daha sık bradiaritmiye yol açabilir. [[K7 s. 1401]] Önceden kalsiyum klorür ve sodyum bikarbonat verilmesi reperfüzyon sendromunun etkilerini kısmen önleyebilir, ancak sıklıkla inotrop desteği de gerekir. [[K7 s. 1394–1395]] [[K7 s. 1401]]</li>
<li><b>Emboli.</b> Organ çıkarıldıktan sonra sinüzoidlere giren hava, üç venöz klemp kaldırılıp kanlanma yeniden sağlandığında pulmoner veya paradoksal sistemik emboliye yol açabilir. [[K7 s. 1401]] Sistemik geçişi yaygın arteriyovenöz bağlantılar açıklayabilir, reperfüzyon sonrasında tromboemboli de mümkündür. [[K7 s. 1401]]</li>
<li><b>Yaygın sızıntı.</b> Hiperfibrinolizi yatak başı viskoelastik incelemeyle arayın. [[K7 s. 1401]] Saptandığında plazmin oluşumunu engelleyen ε-aminokaproik asit veya traneksamik asit endike olabilir, kitap nakilde profilaktik kullanımı önermez. [[K7 s. 1401]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl13c-sonra"><h2>Nakil sonrası alıcı, canlı verici ve çocuk</h2>
<p class="intro">Alıcıda greft işlevi ve damar açıklığı izlenirken sağlıklı canlı vericide analjezi, erken derlenme ve cerrahi komplikasyonlar ayrıca değerlendirilir. [[K7 s. 1395–1396]]</p>
${kl13cSekil('izlem','Hangi hastada neyi izleyeceksiniz?','Ekstübasyon akışı kitaptaki dört ölçütten kurulmuştur; karın duvarı kesiti şematiktir. [[K7 s. 1395–1396]] [[K7 s. 1400]] Seyir sorunsuzsa alıcı yoğun bakım gözleminden sonra nakil servisine geçer. [[K7 s. 1402]]')}
<p>Malnütrisyon, düşkünlük ve çoklu organ işlev bozukluğu bulunan alıcı iyileşene kadar yakın destek ve sürekli izlem gerektirir. [[K7 s. 1395]] Pek çok hasta entübe ve mekanik ventilasyonla yoğun bakıma alınır. [[K7 s. 1400]] Seyir sorunsuzsa yeterli gözlemden sonra hasta doğrudan nakil servisine geçebilir. [[K7 s. 1402]]</p>
<h3>Yoğun bakımda hangi bulgular aranır?</h3>
${kl13cSekil('inceleme','Klinik soruya uygun incelemeyi seçin','Doppler izi ve sodyum eğrisi şematiktir. [[K7 s. 1402]]')}
<div class="kl13c-kartlar"><article class="card"><h4>Greft ve cerrahi alan</h4><p>Greft işlev bozukluğu veya yetmezliği için PT, serum bilirubini, aminotransferaz aktivitesi ve laktat izlenir, özgül tanı karaciğer biyopsisi gerektirir. [[K7 s. 1402]] Süren kanama, safra kaçağı veya damar trombozu yeniden cerrahi eksplorasyon gerektirebilir. [[K7 s. 1395]] Safra yolu darlığı ile hepatik veya portal damar trombozunu da düşünün. [[K7 s. 1402]] Özellikle damar trombozundan ultrason incelemesinde kuşkulanıldığında tanı anjiyografiyle doğrulanır. [[K7 s. 1402]]</p></article>
<article class="card"><h4>Böbrek, sıvı ve solunum</h4><p>Sıvı yükü, metabolik alkaloz, hipokalemi, solunum yetmezliği ve plevral efüzyon görülebilir. [[K7 s. 1402]] Hipotansiyon, kava klempi sırasında renal ven basıncının yükselmesi ve siklosporin veya antibiyotik nefropatisi akut böbrek hasarına ya da yetmezliğine katkıda bulunabilir. [[K7 s. 1402]]</p></article>
<article class="card"><h4>Nörolojik durum</h4><p>Nöbet, intrakraniyal kanama, ensefalopati, sodyumda ani yükselmeye bağlı ozmotik demiyelinizasyon ve immünosüpresana bağlı nörotoksisite aranır. [[K7 s. 1402]] İmmünosüpresan kan düzeylerinin ölçümü toksisiteden kaçınmaya yardımcı olabilir. [[K7 s. 1402]]</p></article>
<article class="card"><h4>Enfeksiyon</h4><p>Sepsis riskini azaltmak için immünosüpresyon dikkatle yönetilir. [[K7 s. 1395]] Sistemik enfeksiyonların sık görülmesi nedeniyle birçok merkez antibiyotik ve antifungal profilaksisi verir. [[K7 s. 1402]]</p></article></div>
<h3>Rejeksiyon ve sağkalım</h3>
<p>Kitabın bildirdiği serilerde bazı merkezlerde bir yıllık sağkalım %80–85’i aşar, beş yıllık sağkalım %50–60’tır. [[K7 s. 1397]] Deneyim birikimi, naklin daha iyi anlaşılması, TEE ile değerlendirme ve izlemdeki gelişmeler sonuçların iyileşmesine katkıda bulunmuştur. [[K7 s. 1398]]</p>
<ul><li><b>İmmün yanıt.</b> Siklosporin ve takrolimus, yardımcı CD4 T hücrelerinin interlökin-2 (IL-2) ve diğer sitokinleri üretmesini baskılar. [[K7 s. 1397]] IL-2, greft reddinden sorumlu sitotoksik T hücrelerinin oluşup çoğalması ve T hücresine bağımlı humoral yanıtı sağlayan B hücrelerinin aktivasyonu için gereklidir. [[K7 s. 1397]]</li>
<li><b>İlaç seçimi.</b> Başlangıçta siklosporine genellikle kortikosteroid ve mikofenolat veya azatioprin gibi bir ajan eklenir. [[K7 s. 1397]] Takrolimus siklosporine dirençli rejeksiyonda etkilidir ve temel immünosüpresan olarak siklosporinin tercih edilen alternatifidir. [[K7 s. 1397]] Kitap lenfositlere yönelik monoklonal antikor anti-OKT-3’ün steroide dirençli akut rejeksiyondaki kullanımını aktarır. [[K7 s. 1397–1398]]</li></ul>
<div class="note plain"><b>Atlas notu.</b> Kitap anti-OKT-3’ü (muromonab-CD3) steroide dirençli rejeksiyonda yararlı sayar; bu ilaç 2010’da piyasadan çekilmiştir ve güncel tedavide yer almaz.</div>
<h3>Verici güvenliği ve pediatrik nakil</h3>
<p>Küçültülmüş greftler ve canlı vericiler çocuklarda nakledilebilir organ sayısını artırmıştır, seçilmiş pediatrik merkezlerde bir yıllık sağkalım %90 olarak bildirilir. [[K7 s. 1396]] Canlı verici seçeneği organ havuzunu genişletirken sağlıklı kişiyi hastalık ve ölüm riskine maruz bırakır. [[K7 s. 1396]] Aile üyelerinin hissedebileceği duygusal baskı göz önüne alınarak vericinin aydınlatılmış onamı özgür iradesiyle alınmalıdır. [[K7 s. 1396]]</p>
<ul><li><b>Kan kaybı.</b> Çoğu verici anestezi protokolü kanamayı azaltmak için SVB’yi 5 cmH₂O’nun altında tutar. [[K7 s. 1396]]</li>
<li><b>Vericide komplikasyonlar.</b> Geçici karaciğer işlev bozukluğu, yara enfeksiyonu, ameliyat sonrası kanama, portal ven trombozu, safra kaçağı ve çok seyrek olarak ölüm bildirilmiştir. [[K7 s. 1396]] Brakiyal pleksus hasarının daha sık görülmesi göğüs kafesinin ekartasyonuyla ilişkili olabilir. [[K7 s. 1396]]</li></ul>
<div class="card"><h3>Kitaptaki vaka · Yabani mantar sonrası fulminan yetmezlik</h3><p>Yabani mantar yiyen 23 yaşındaki kadında fulminan karaciğer yetmezliği gelişir ve nakilsiz sağkalım beklenmez. [[K7 s. 1396–1397]] Burada endikasyonu belirleyen, hepatotoksin sonrası yalnız tıbbi tedaviyle sağkalımın olası görülmemesidir. [[K7 s. 1397]]</p></div></section>

<section class="wrap blk ders-sec" id="kl13c-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl13c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl13c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl13c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl13c-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Yabani mantar sonrası fulminan karaciğer yetmezliği gelişen 23 yaşındaki kadının nakil olmadan yaşaması beklenmiyor. [[K7 s. 1396–1397]] Ameliyathaneyi nasıl hazırlarsınız ve cerrahi evreler boyunca hangi değişiklikleri beklersiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Hepatotoksine bağlı fulminan yetmezlikte tıbbi tedaviyle sağkalım beklentisini ve naklin aciliyetini açıklayın. [[K7 s. 1397]]</li>
<li>Geniş damar yolları, hızlı infüzyon, ısıtma, invaziv arter basıncı ve viskoelastik test hazırlığını tarif edin. [[K7 s. 1399–1400]] Beyin ödemi riski varsa serebral perfüzyon hedeflerini ekleyin. [[K7 s. 1395–1396]]</li>
<li>Diseksiyon kanamasında yeterli sistemik basınç ile düşük SVB’yi birlikte hedefleyin. [[K7 s. 1394]] Anhepatik evrede venöz dönüşü, iyonize kalsiyumu ve kan gazını takip edin. [[K7 s. 1400]]</li>
<li>Reperfüzyonda bradiaritmi, hiperkalemi, asidoz, emboli ve hiperfibrinolizi öngörün. [[K7 s. 1401]] Sonrasında greftin laboratuvar göstergelerini ve hepatik arter akımını izleyin. [[K7 s. 1395]] [[K7 s. 1402]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Portal ven ile kavanın iki klemp yerini işaretleyin ve venöz anastomozlardan sonra klemplerin hangi sırada açıldığını anlatın. [[K7 s. 1398]]</div>
<div class="note plain"><b>Ek sorular.</b> Az varisli bir alıcı kava klempini neden kötü tolere edebilir? [[K7 s. 1394]] Kalsiyum replasmanını hangi ölçüm yönlendirir? [[K7 s. 1400]] Reperfüzyonda antifibrinolitiği hangi bulgu destekler? [[K7 s. 1401]]</div></section>
<section class="wrap blk ders-sec" id="kl13c-ozet"><h2>Özet</h2><ul class="ozet">
<li>Diseksiyonda düşük SVB kanamayı azaltmaya yardımcı olur, yeterli dolaşan hacim ve sistemik arter basıncı korunmalıdır. [[K7 s. 1389]] [[K7 s. 1394]]</li>
<li>Kava klempi venöz dönüşü azaltabilir, anhepatik evrede sitrat ve asit yükü birikir. [[K7 s. 1394]] [[K7 s. 1400]]</li>
<li>Reperfüzyon hipotansiyon, aritmi ve hiperfibrinolizle seyredebilir. [[K7 s. 1394–1395]] [[K7 s. 1401]]</li>
<li>Alıcıda greft işlevi ve hepatik arter akımı, vericide analjezi ve cerrahi komplikasyonlar izlenir. [[K7 s. 1395–1396]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="13c"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/13b">← Siroz: çoklu organ etkileri ve perioperatif yönetim</a><a href="#/dersler/klinik/14a">Sonraki: Diyabetes mellitus: perioperatif glisemik yönetim →</a></nav></section>`
};
