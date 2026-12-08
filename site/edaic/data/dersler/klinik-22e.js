VERI.sorular = VERI.sorular || {};
VERI.sorular['kl22e-1'] = {
  no: 1, kok: 'Blok beklenenden yükseğe çıktığında', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1846–1849]]',
  onermeler: [
    { t: 'Bulantı hipotansiyondan önce başlayabilir.', d: true, n: 'Bulantı sıklıkla kan basıncındaki düşüşten önce görülür. [[K7 s. 1846]]' },
    { t: 'Yüksek spinalde apnenin en sık nedeni frenik paralizidir.', d: false, n: 'Uzamış ağır hipotansiyona bağlı medüller hipoperfüzyon daha sık sorumludur. [[K7 s. 1847]]' },
    { t: 'Kranial sinirlere ulaşan blok total spinal olarak adlandırılır.', d: true, n: 'Yayılımın kranial sinirleri kapsaması total spinalin ayırt edici özelliğidir. [[K7 s. 1847]]' },
    { t: 'Subdural enjeksiyonun etkisi mutlaka hemen başlar.', d: false, n: 'Epidural dozun subdural verilmesinde başlangıç 15–30 dakika gecikebilir. [[K7 s. 1849]]' },
    { t: 'Spinal sırasında kardiyak arrest genç ve sağlıklı hastalarda da bildirilmiştir.', d: true, n: 'Bildirilen arrestlerin birçoğu bu gruptadır ve sıklıkla öncesinde bradikardi görülmüştür. [[K7 s. 1847]]' }
  ]
};
VERI.sorular['kl22e-2'] = {
  no: 2, kok: 'Dura ponksiyonu sonrası baş ağrısı', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1850–1851]]',
  onermeler: [
    { t: 'Baş ağrısının sırtüstü yatınca artması tipiktir.', d: false, n: 'Ağrı oturmakla veya ayağa kalkmakla artar, düz yatmakla hafifler. [[K7 s. 1850]]' },
    { t: 'Aynı çapta kalem uçlu iğneyle risk kesici uçtakinden düşüktür.', d: true, n: 'İğnenin hem çapı hem de ucunun biçimi PDPH olasılığını etkiler. [[K7 s. 1851]]' },
    { t: 'Her kazara dura ponksiyonundan sonra profilaktik kan yaması önerilir.', d: false, n: 'Herkeste baş ağrısı gelişmez ve profilaksinin etkinliği ikna edici bulunmamıştır. [[K7 s. 1851]]' },
    { t: 'Epidural kan yaması için hastanın kendi kanı kullanılabilir.', d: true, n: 'Ponksiyon düzeyinde veya bir alt aralıkta epidural alana 15–20 mL otolog kan verilir. [[K7 s. 1851]]' },
    { t: 'İşlem sırasında BOS görülmemesi PDPH olasılığını dışlar.', d: false, n: 'İğne ucunun durayı zedelemesi görünürde sorunsuz bir epiduralden sonra bile baş ağrısına yol açabilir. [[K7 s. 1850]]' }
  ]
};
VERI.sorular['kl22e-3'] = {
  no: 3, kok: 'Blok çözüldükten sonra ağrı ve nörolojik bulgular', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1852–1855]]',
  onermeler: [
    { t: 'TNS tanımında motor kayıp bulunur.', d: false, n: 'Geçici nörolojik semptomlarda bacaklara yayılan bel ağrısına motor veya duyusal defisit eşlik etmez. [[K7 s. 1854–1855]]' },
    { t: 'Epidural kateterin çıkarılması da hematomla ilişkili olabilir.', d: true, n: 'Bazı hematomlar kateter çıkarıldıktan hemen sonra ortaya çıkmıştır. [[K7 s. 1852]]' },
    { t: 'Hematom şüphesinde görüntüleme ve nöroşirürji değerlendirmesi acildir.', d: true, n: 'Nöronal iskemi kalıcı sekel bırakabileceğinden MR veya BT ve konsültasyon hemen istenir. [[K7 s. 1852]]' },
    { t: 'Epidural apsenin prognozu tanı anındaki nörolojik kayıpla ilişkilidir.', d: true, n: 'Tanı konduğunda işlev kaybının derecesi sonucu öngörmede önemlidir. [[K7 s. 1853]]' },
    { t: 'Enjeksiyon ağrılıysa enjeksiyon hemen kesilip iğne geri çekilir.', d: true, n: 'Ağrılı enjeksiyon durmayı gerektirir, süren parestezide iğne yeniden yönlendirilir. [[K7 s. 1852]]' }
  ]
};

// İlk çizim yüklenirken ve betiksiz okumada adımların açıklamaları erişilebilir kalır.
const KL22E_AKIS = {
  risk: [
    ['Yanıt', 'Doğru yere enjeksiyon', 'Aşırı fizyolojik yanıt', 'Yayılım ve dolaşım', 'İdrar retansiyonu, yüksek blok, total spinal, kardiyak arrest, anterior spinal arter sendromu ve Horner sendromu bu gruptadır. [[K7 s. 1844–1845]]'],
    ['Girişim', 'İğne veya kateter', 'Travma ya da yanlış yer', 'Doku ve işlev kaybı', 'Bel ağrısı, dural kaçakla baş ağrısı, diplopi veya tinnitus, kök ya da omurilik hasarı, kauda ekuina sendromu ve spinal kanal içinde kanama görülebilir. [[K7 s. 1845–1846]]'],
    ['Toksisite', 'Lokal anestezik', 'Sistemik veya nöral etki', 'Belirti örüntüsü', 'İlaç toksisitesi başlığı sistemik lokal anestezik toksisitesini, geçici nörolojik semptomları ve kauda ekuina sendromunu kapsar. [[K7 s. 1845–1846]]']
  ],
  yuksek: [
    ['Erken ipucu', 'Bulantı veya dispne', 'Kollarda uyuşma, güçsüzlük', 'Blok düzeyini değerlendir', 'Hastanın nefes darlığı ya da kollarında güçsüzlük tarif etmesi, spinal veya epidural bloğun beklenen dermatomları aştığını düşündürür. [[K7 s. 1846]]'],
    ['Solunum', 'Servikal yayılım', 'Solunum yetersizliği', 'Oksijen ve ventilasyon', 'Hastayı rahatlatın, oksijen verin ve solunumu destekleyin. [[K7 s. 1847]] Yetersizlik belirginleşirse entübasyon ve mekanik ventilasyon gerekebilir. [[K7 s. 1847]]'],
    ['Dolaşım', 'Hipotansiyon ve bradikardi', 'Hızlı sıvı ve vazopresör', 'Bradikardiye erken atropin', 'Hipotansiyonda intravenöz sıvıyı hızla verin ve intravenöz vazopresör kullanın. [[K7 s. 1847]] Efedrin veya epinefrin kalp hızını ve arter basıncını birlikte yükseltebilir. [[K7 s. 1847]]']
  ],
  yer: [
    ['İntratekal', 'Epidural veya kaudal doz', 'Subaraknoid alana giriş', 'Hızlı total spinal', 'Epidural ve kaudal anestezi için kullanılan miktar spinal dozun 5–10 katıdır. [[K7 s. 1849]] Bu miktar yanlışlıkla intratekal verildiğinde başlangıç genellikle hızlıdır. [[K7 s. 1849]]'],
    ['Subdural', 'Dura ile araknoid arası', 'Kraniyale uzanan alan', 'Gecikmiş, yamalı blok', 'Subdural potansiyel boşluk kafatası içine kadar uzandığı için ilaç epidural alandakinden daha yükseğe yayılabilir. [[K7 s. 1849]] Epidural dozla yüksek spinale benzeyen, 15–30 dakika gecikmeli ve yer yer tutmayan bir blok görülebilir. [[K7 s. 1849]]'],
    ['Damar içi', 'Epidural vene enjeksiyon', 'Yüksek serum düzeyi', 'Santral ve kardiyak bulgular', 'İğnenin ucu bir epidural vende olabilir veya daha sonra vene girmiş kateterden ilaç verilebilir. [[K7 s. 1848]] Kulak çınlaması ve dilde değişik duyumlar erken ipuçlarıdır. [[K7 s. 1848]]']
  ],
  bas: [
    ['Kaçak', 'Durada açıklık', 'BOS kaybı üretimi aşar', 'İntrakraniyal hipotansiyon', 'Önerilen mekanizmada beyin omurilik sıvısı (BOS) duradaki açıklıktan üretildiğinden hızlı kaçar ve kafa içi basıncı düşer. [[K7 s. 1850]]'],
    ['Pozisyon', 'Oturma veya ayağa kalkma', 'Baş ağrısında artış', 'Düz yatınca rahatlama', 'Beyni destekleyen zarlar, özellikle dura ve tentoryum gerilir. [[K7 s. 1850]] Damarlardaki ve kranial sinirlerdeki çekilme de ağrıya katkıda bulunabilir. [[K7 s. 1850]]'],
    ['Eşlikçiler', 'Kranial sinirde çekilme', 'Diplopi veya tinnitus', 'Eşlik eden bulguyu sorgula', 'Çift görme geliştiğinde çoğunlukla altıncı kranial sinir etkilenmiştir. [[K7 s. 1850]] BOS kaybına bağlı basınç düşüşü intraserebral venlerde yırtılma ve subdural hematoma da yol açabilir. [[K7 s. 1850]]']
  ],
  yama: [
    ['Giriş düzeyi', 'Dura ponksiyonunun düzeyi', 'Aynı aralık veya bir alt aralık', 'Hedef epidural boşluk', 'Önce ponksiyonun hangi aralıkta olduğunu belirleyin. [[K7 s. 1851]] Kan yamasında kan, BOS’un bulunduğu alana değil, duranın dışında epidural boşluğa verilir. [[K7 s. 1851]]'],
    ['Etki', '15–20 mL otolog kan', 'Kitle etkisi veya pıhtılaşma', 'BOS kaçağında azalma', 'Enjeksiyonun hedefi süren kaybı durdurmaktır. [[K7 s. 1851]] Kaçağın kapanmasıyla kafa içi basıncının yeniden yükselmesi aynı anda tamamlanmayabilir. [[K7 s. 1851]]'],
    ['İlk yama', 'Baş ağrısı olan hastalar', 'İlk kan yaması', 'Yaklaşık %90 yanıt', 'İlk yüzde, kan yaması yapılan hastaların tümünü tanımlar. [[K7 s. 1851]] Ağrı çoğunlukla hemen geçse de tam rahatlamanın birkaç saat sürebileceğini hastaya açıklayın. [[K7 s. 1851]]'],
    ['İkinci yama', 'İlk yamaya yanıt vermeyenler', 'İkinci kan yaması', 'Bu grubun yaklaşık %90’ı rahatlar', 'İkinci yüzdeyi okurken paydayı değiştirin. [[K7 s. 1851]] Bu kez söz konusu olan, ilk enjeksiyondan yarar görmeyen ve ikinci kez kan yaması uygulanan hastalardır. [[K7 s. 1851]]']
  ],
  agri: [
    ['Hematom', 'Ani bel ve bacak ağrısı', 'Güç veya sfinkter kaybı', 'Hemen MR/BT ve konsültasyon', 'Keskin ağrıya motor güçsüzlük, sfinkter işlev bozukluğu ya da ikisi birden eşlik edebilir. [[K7 s. 1852]] Başlangıç genellikle epidural apsedekinden daha anidir. [[K7 s. 1852]]'],
    ['Apse', 'Bel ağrısı ve ateş', 'Radiküler ağrı veya defisit', 'Apseyi acilen araştır', 'Epidural sonrası ateşle birlikte bel ağrısı apseyi akla getirmelidir. [[K7 s. 1853]] Kök ağrısı veya nörolojik kayıp eklendiğinde inceleme daha da acildir. [[K7 s. 1853]]'],
    ['TNS', 'Spinal blok çözülür', 'Bacağa yayılan ağrı', 'Motor ve duyusal kayıp yok', 'Geçici nörolojik semptomlar (TNS), geçici radiküler irritasyon adıyla da tanımlanır. [[K7 s. 1854]] Ağrı spinal anestezi çözüldükten sonra başlar ve birkaç gün içinde kendiliğinden geçer. [[K7 s. 1854–1855]]']
  ],
  apse: [
    ['Lokal ağrı', 'Omurga üzerinde ağrı', 'Perküsyonla artış', 'Erken tanı fırsatı', 'İlk evrede omurga üzerine perküsyon bel ağrısını artırır. [[K7 s. 1853]]'],
    ['Kök ağrısı', 'Ağrının niteliği değişir', 'Sinir kökü boyunca yayılım', 'İncelemeyi hızlandır', 'İkinci evrede radiküler ağrı gelişir. [[K7 s. 1853]]'],
    ['İşlev kaybı', 'Motor veya duyusal defisit', 'Sfinkter de etkilenebilir', 'Nörolojik durumu belirle', 'Üçüncü evrede kas gücü, duyu veya sfinkter işlevinde kayıp vardır. [[K7 s. 1853]]'],
    ['Paralizi', 'İleri nörolojik tutulum', 'Parapleji veya paralizi', 'Tanıdaki defisit prognozla ilişkili', 'Dördüncü evreye paralizi damgasını vurur. [[K7 s. 1853]] Evrelerin ilerleme hızı değişebilir ve tanının erken evrede konması önemlidir. [[K7 s. 1853]]']
  ],
  kateter: [
    ['Yerleştirirken', 'Süren parestezi', 'Kök travması olasılığı', 'İğnenin yönünü değiştir', 'Parestezinin sürmesi ile ilacın verilmesi sırasında ağrı ortaya çıkması iki ayrı uyarıdır. [[K7 s. 1852]] Ağrılı enjeksiyonda ilk işlem ilaç vermeyi hemen kesmek ve iğneyi geri çekmektir. [[K7 s. 1852]]'],
    ['Geri çekerken', 'İğne henüz yerinde', 'Kateteri çekmek gerekiyor', 'İğneyle birlikte geri çek', 'Kateteri tek başına iğnenin içinden çekmek dokuda kopmuş bir parça kalmasına neden olabilir. [[K7 s. 1854]] Parça kopmuşsa bir sonraki karar parçanın hangi dokuda kaldığına bağlıdır. [[K7 s. 1854]]'],
    ['Kopma sonrası', 'Parçanın kaldığı yer', 'Epidural boşluk veya yüzeyel doku', 'İzlem veya cerrahi çıkarma', 'Epidural boşlukta kalan parça için birçok uzmanın yaklaşımı hastayı gözlemektir. [[K7 s. 1854]] Yüzeyel dokuda kalan parça için kitap cerrahi çıkarmayı önerir. [[K7 s. 1854]]']
  ],
  vaka: [
    ['Spinal doz', 'Epidural iğneden BOS', 'Spinal dozla tek enjeksiyon', 'İğne ve enjektörü kısa süre tut', 'Epidural iğneden spinal doz verilebilir. [[K7 s. 1856]] Geniş dura deliğinden ilacın geri kaçışını azaltmak için iğne ve enjektör birkaç an yerinde tutulur. [[K7 s. 1856]]'],
    ['Kateter', 'Kateteri subaraknoid geçir', 'Sürekli spinal anestezi', 'Gerekirse yeniden dozla', 'Kateter ek spinal doza olanak verir ve dura ponksiyonu baş ağrısı sıklığını azaltabilir. [[K7 s. 1856]] L2’nin belirgin altında, kauda ekuina yaralanmasını önlemek için kateter 2–3 cm’den fazla ilerletilmemelidir. [[K7 s. 1856]]'],
    ['Genel', 'Zor hava yolu', 'Uyanık fiberoptik entübasyon', 'Ardından genel anestezi', 'Nöroaksiyel teknikten vazgeçilirse seçenek, hastanın hava yolunu uyanık fiberoptik entübasyonla güvenceye aldıktan sonra genel anesteziye geçmektir. [[K7 s. 1855–1856]]']
  ]
};
const KL22E_RISKLER = [
  { ad: 'Genç gebe', alt: 20, ust: 50, oran: '%20–50’ye kadar',
    aciklama: 'Genç gebe hastada geniş epidural iğneyle kazara dura ponksiyonu düşünün. [[K7 s. 1851]] Hasta özellikleri ve iğne çapı aynı yönde etki eder, kitap en yüksek riskin bu koşullarda beklendiğini belirtir. [[K7 s. 1851]]' },
  { ad: 'Sezaryen', alt: 3, ust: 4, oran: '%3–4 kadar düşük',
    aciklama: 'Bu kez işlem, ince kalem uçlu iğneyle sezaryen için yapılan spinal anestezidir. [[K7 s. 1851]] Gebelik iki örnekte de ortaktır, ancak işlemin niteliği ve iğne farklıdır. [[K7 s. 1851]] Gösterilen değerler bu çalışmalarda bildirilen düşük oranlardır. [[K7 s. 1851]]' },
  { ad: 'Yaşlı erkek', alt: 0, ust: 1, oran: '%1’in altında',
    aciklama: 'Yaşlı erkek hastada 27 G kalem uçlu iğneyle spinal anestezi için beklenen olasılığı okuyun. [[K7 s. 1851]] Burada kitap tek bir olay oranı vermek yerine sıklığın yüzde birin altında olmasını bekler. [[K7 s. 1851]]' }
];
const KL22E_NAV = [
  ['risk','Komplikasyon haritası'], ['yuksek','Yüksek blok'], ['yer','Enjeksiyon yeri'], ['bas','Baş ağrısı'],
  ['igne','PDPH riski ve tedavisi'], ['agri','Bel ve bacak ağrısı'], ['apse','Enfeksiyon ve kateter'],
  ['vaka','Vaka'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
function kl22eSekil(ad) {
  return '<div class="viz"><div data-viz="kl22e_' + ad + '"><ul>' +
    KL22E_AKIS[ad].map(a => '<li><b>' + a.slice(1, 4).join(' → ') + '</b> · ' + a[4] + '</li>').join('') + '</ul></div><p class="viz-cap" aria-live="polite"></p></div>';
}
SAYFALAR['dersler/klinik/22e'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 22 · Ders 22e',
  baslik: 'Nöroaksiyel blok komplikasyonları (PDPH, hematom, total spinal, TNS)',
  lede: 'Bulantıyla başlayan yüksek blok, ayağa kalkınca artan baş ağrısı ve güçsüzlükle gelen bel ağrısı farklı kararlar gerektirir. [[K7 s. 1846–1847]] [[K7 s. 1850–1852]]',
  html: `
<nav class="wrap ders-nav">${KL22E_NAV.map(([id,ad]) => '<button data-scroll="kl22e-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl22e-risk"><h2>Komplikasyonu mekanizmasına göre tanıyın</h2>
<p>Spinal, epidural ve kaudal bloktan sonraki istenmeyen etkiler hafif yakınmalardan kalıcı sakatlığa ve yaşamı tehdit eden tablolara kadar uzanır. [[K7 s. 1844]] İlk ayrım, doğru yere verilen ilacın aşırı etkisi, iğne veya kateterle ilişkili sorun ve ilaç toksisitesi arasındadır. [[K7 s. 1844]]</p>
${kl22eSekil('risk')}
<p>Girişim sorunları arasında etkisiz ya da yetersiz anestezi, subdural blok, epidural girişimde istenmeyen subaraknoid blok ve damar içine enjeksiyon bulunur. [[K7 s. 1845–1846]] Kateterin kesilip içeride kalması, araknoidit, menenjit ve epidural apse de aynı başlık altında değerlendirilir. [[K7 s. 1845]]</p>
<h3>Bir araştırmada gözlenen olay sayıları</h3>
<p>Her sütunu kendi işlem sayısıyla birlikte okuyun. [[K7 s. 1846]] Spinal grupta 40.640, epidural grupta 30.413 uygulama vardır ve hücreler bu uygulamalarda bildirilen olay sayılarını gösterir. [[K7 s. 1846]]</p>
<table class="kl22e-sayilar"><caption>Fransa’daki prospektif araştırmada spinal ve epidural anesteziyle ilişkili ciddi olaylar. [[K7 s. 1846]]</caption>
<thead><tr><th scope="col">Olay</th><th scope="col">Spinal</th><th scope="col">Epidural</th></tr></thead>
<tbody><tr><th scope="row">Kardiyak arrest</th><td>26</td><td>3 [[K7 s. 1846]]</td></tr><tr><th scope="row">Ölüm</th><td>6</td><td>0 [[K7 s. 1846]]</td></tr><tr><th scope="row">Nöbet</th><td>0</td><td>4 [[K7 s. 1846]]</td></tr><tr><th scope="row">Kauda ekuina sendromu</th><td>5</td><td>0 [[K7 s. 1846]]</td></tr><tr><th scope="row">Parapleji</th><td>0</td><td>1 [[K7 s. 1846]]</td></tr><tr><th scope="row">Radikülopati</th><td>19</td><td>5 [[K7 s. 1846]]</td></tr></tbody></table>
<p>Örneğin spinal gruptaki 26 arrest ile 6 ölüm ayrı sonlanımlardır. [[K7 s. 1846]] Epidural grupta nöbet bildirilen 4 olgu vardır, aynı seride spinal anestezi sonrası nöbet kaydedilmemiştir. [[K7 s. 1846]]</p>
<h3>Hasar bildirimleri nasıl okunur?</h3>
<p>Geniş bir rejyonal anestezi araştırmasında spinal ve epidural anestezide ciddi komplikasyonlar seyrek bulunmuştur. [[K7 s. 1846]] Amerikan Anestezistler Derneğinin kapanmış tazminat dosyaları ise ameliyathanedeki rejyonal anesteziyle ilgili başvuruların nedenlerini gösterir. [[K7 s. 1846]]</p>
<ul><li><b>Başvuruların payı.</b> 1980–1999 arasındaki 20 yılda tüm başvuruların %18’i rejyonal anesteziyle ilgilidir. [[K7 s. 1846]]</li>
<li><b>Sonuç.</b> Bu dosyaların %64’ünde hasar geçici veya sakatlık bırakmayacak nitelikte değerlendirilmiştir. [[K7 s. 1846]] Ölüm %13, kalıcı sinir hasarı %10, kalıcı beyin hasarı %8 ve diğer kalıcı hasarlar %4 oranında bildirilmiştir. [[K7 s. 1846]]</li>
<li><b>Teknik ve hasta grubu.</b> Rejyonal anestezi başvurularının %42’si lomber epidural, %34’ü spinal anesteziyle ilişkilidir ve obstetrik hastalar ağırlıktadır. [[K7 s. 1846]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl22e-yuksek"><h2>Yükselen blokta solunum ve dolaşımı birlikte destekleyin</h2>
<p>Aşırı doz, yaşlı, gebe, obez veya çok kısa boylu hastada standart dozun azaltılmaması, olağandışı duyarlılık ya da beklenmedik yayılım yüksek bloğa yol açabilir. [[K7 s. 1846]] Bulantı, ölçülen kan basıncı düşmeden önce ortaya çıkabilir. [[K7 s. 1846]]</p>
${kl22eSekil('yuksek')}
<div class="cols"><article class="card"><h3>Yüksek spinal ile total spinal</h3><p>Spinal blok servikal düzeylere çıktığında ağır hipotansiyon, bradikardi ve solunum yetersizliği gelişir. [[K7 s. 1847]] Bilinç kaybı, apne ve hipotansiyonla seyreden tablo yüksek spinal, kranial sinirler de tutulduğunda total spinal olarak adlandırılır. [[K7 s. 1847]]</p><p>Apne, C3–C5 köklerinin blokajına bağlı frenik paraliziden çok, ağır ve sürekli hipotansiyonun medülla perfüzyonunu azaltmasına bağlanır. [[K7 s. 1847]] Bildirilen anterior spinal arter sendromunda uzamış ağır hipotansiyonla spinal kanal basıncındaki artışın birlikte rol oynadığı düşünülür. [[K7 s. 1847]]</p></article>
<article class="card"><h3>Bradikardiden arreste</h3><p>Eski arrest bildirimlerinin bir bölümü rutin nabız oksimetresinden önceye aittir. [[K7 s. 1847]] Aşırı sedasyon, fark edilmeyen hipoventilasyon ve hipoksi bu olaylara katkıda bulunmuş olabilir. [[K7 s. 1847]]</p><p>Büyük prospektif çalışmalarda spinal anestezi sırasında arrest sıklığının 1/1.500’e kadar çıkabileceği bildirilmiştir. [[K7 s. 1847]] Olguların birçoğu genç ve sağlıklı hastalardır ve sıklıkla arrest öncesinde bradikardi görülmüştür. [[K7 s. 1847]] Hipovolemi, hipotansiyon ve bradikardi gecikmeden tedavi edilmelidir. [[K7 s. 1847]]</p></article></div>
<p><b>Sakral etkiler.</b> S2–S4 kök liflerinin lokal anestezikle blokajı mesane tonusunu düşürür ve işeme refleksini baskılar. [[K7 s. 1848]] Epidural opioidler de normal işemeyi bozabilir. [[K7 s. 1848]] <a href="#/dersler/fizyoloji/71">İşeme refleksinin fizyolojisi →</a></p>
</section>
<section class="wrap blk ders-sec" id="kl22e-yer"><h2>Beklenen blok oluşmadığında ilacın gittiği yeri düşünün</h2>
<p>Başarısızlık oranı düşük olmakla birlikte ölçülebilir ve genellikle uygulayıcının deneyimi arttıkça azalır. [[K7 s. 1848]] Spinal iğneden BOS gelmesi tek başına başarılı anesteziyi garanti etmez. [[K7 s. 1848]]</p>
${kl22eSekil('yer')}
<ul><li><b>Yetersiz spinal.</b> Enjeksiyon sırasında iğne hareket edebilir, iğne açıklığı subaraknoid alana tam girmemiş olabilir veya ilaç subdural alana ya da sinir kökü kılıfına verilebilir. [[K7 s. 1848]] <a href="#/dersler/klinik/22d">Başarısız epidural bloğun nedenleri →</a></li>
<li><b>Subdural blok.</b> Epidural için hazırlanan ilaç miktarı daha fazla olduğundan yanlış yere verilen epidural doz, yanlış yere verilen spinal dozdan daha ciddi sonuç doğurur. [[K7 s. 1849]] Etkiler bir saatten birkaç saate kadar sürebilir. [[K7 s. 1849]] Yüksek spinaldeki gibi destek tedavisi uygulanır, gerekirse entübasyon, mekanik ventilasyon ve dolaşım desteği sağlanır. [[K7 s. 1849]]</li>
<li><b>Önleme.</b> Epidural ve kaudal girişimde her enjeksiyondan önce iğne veya kateterden dikkatle aspire edin, test dozu kullanın ve lokal anesteziği bölerek verin. [[K7 s. 1848–1849]] Her fraksiyonu yeni bir test dozu gibi değerlendirin ve hastayı erken bulgular yönünden yakından izleyin. [[K7 s. 1848]] Bu önlemler hem damar içi enjeksiyon hem de istenmeyen total spinal riskini azaltmaya yardımcı olur. [[K7 s. 1848–1849]]</li></ul>
<h3>Lokal anestezik sistemik toksisitesi (LAST)</h3>
<p>Epidural ve kaudal blokta damar içine enjeksiyon serum ilaç düzeyini hızla yükseltebilir, olağan spinal doz sistemik toksisite oluşturmayacak kadar küçüktür. [[K7 s. 1848]] Aşırı emilim de toksik kan düzeyi oluşturabilir, ancak uygun epidural veya kaudal dozla bu yol seyrektir. [[K7 s. 1854]]</p>
<div class="cols"><article class="card"><h4>Hangi bulgular?</h4><p>Santral sinir sisteminde nöbet ve bilinç kaybı, dolaşımda hipotansiyon, aritmi, kontraktilitede azalma ve asistoli görülebilir. [[K7 s. 1848]]</p><p>Sinir bloğu oluşturma gücü arttıkça nöbet ve kardiyak toksisite oluşturma gücü de benzer sırayla artar. [[K7 s. 1849]] Kloroprokainin gücü görece düşüktür ve metabolizması çok hızlıdır. [[K7 s. 1849]] Lidokain ve mepivakain orta grupta, levobupivakain, ropivakain, bupivakain ve tetrakain en güçlü ve en toksik gruptadır. [[K7 s. 1849]] <a href="#/dersler/farmakoloji/11a">Lokal anesteziklerin etkisi ve toksisitesi →</a></p></article>
<article class="card"><h4>Arrest gelişirse</h4><ol><li>İleri kardiyak yaşam desteğini başlatın. [[K7 s. 1848]]</li><li>%20 lipid emülsiyonunu 1,5 mL/kg bolus verin. [[K7 s. 1848]] Kitap devam infüzyonu için 0,25 mL/kg yazar ancak zaman birimi belirtmez. [[K7 s. 1848]]</li><li>Epinefrini 10 mikrogram/kg’lık büyük doz yerine 1 mikrogram/kg’lık artımlarla verin. [[K7 s. 1849]]</li><li>Kalp işlevi geri dönmezse ilave lipidle 10 mL/kg’a kadar çıkılabilir. [[K7 s. 1849]] Resüsitasyona yanıt alınamazsa kardiyopulmoner baypas kullanılabilir. [[K7 s. 1849]]</li></ol><p>Lipid emülsiyonu kanda lokal anesteziği toplayan bir rezervuar oluşturarak ilacın kalp ve beyinden uzaklaştırılmasına yardım eder. [[K7 s. 1848–1849]]</p><p class="note plain"><b>Atlas notu.</b> Kitap lipid infüzyonunun zaman birimini vermez; güncel LAST kontrol listelerinde devam hızı 0,25 mL/kg/dk’dır.</p></article></div></section>
<section class="wrap blk ders-sec" id="kl22e-bas"><h2>Dura ponksiyonu sonrası baş ağrısı (PDPH)</h2>
<p>Ayırt edici soru ağrının hangi pozisyonda arttığıdır. [[K7 s. 1850]] Oturunca veya ayağa kalkınca şiddetlenen, düz yatınca azalan baş ağrısı genellikle işlemden 12–72 saat sonra başlar, bazen hemen ortaya çıkar. [[K7 s. 1850]]</p>
${kl22eSekil('bas')}
<ul><li><b>Hangi girişimden sonra?</b> Tanısal lomber ponksiyon, miyelografi ve spinal anestezi gibi duranın geçildiği işlemlerden sonra PDPH gelişebilir. [[K7 s. 1850]] Epidural iğnenin epidural aralığı geçip subaraknoid boşluğa girmesi kazara dura ponksiyonudur. [[K7 s. 1850]] Epidural kateter de herhangi bir zamanda durayı delebilir. [[K7 s. 1850]]</li>
<li><b>Ponksiyon fark edildi mi?</b> Epidural iğneden BOS akması veya kateterden BOS aspire edilmesi genellikle olayı hemen gösterir. [[K7 s. 1850]] Yalnızca iğne ucunun durayı çizip geçmesiyle, görünürde sorunsuz bir epidural anesteziden sonra da PDPH gelişebilir. [[K7 s. 1850]]</li>
<li><b>Ağrı nasıl?</b> Tipik olarak iki taraflıdır, alında, gözlerin arkasında veya oksipital bölgede hissedilir ve boyna yayılır. [[K7 s. 1850]] Sürekli ya da zonklayıcı olabilir, fotofobi ve bulantı eşlik edebilir. [[K7 s. 1850]]</li>
<li><b>Başka hangi nedenler var?</b> Dura ponksiyonu öyküsü olan hastanın baş ağrısını değerlendirirken migreni, kafein yoksunluğunu, meningeal enfeksiyonu ve subaraknoid kanamayı da düşünün. [[K7 s. 1851]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl22e-igne"><h2>İğne ucu, hasta özellikleri ve kan yaması</h2>
<p>Dura ponksiyonundan sonra kimin baş ağrısı yaşayacağı hem iğnenin çapına ve uç biçimine hem de hastanın özelliklerine bağlıdır. [[K7 s. 1851]]</p>
<div class="viz"><div data-viz="kl22e_igne"><p>İğnelerin çapı aynı olduğunda kesici uçla baş ağrısı olasılığı, kalem uçlu iğneye göre daha yüksektir. [[K7 s. 1851]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Risk hangi koşullarda değişir?</h3>
<div class="viz"><div data-viz="kl22e_oran"><ul>${KL22E_RISKLER.map(r => '<li><b>' + r.ad + ' · ' + r.oran + '</b> ' + r.aciklama + '</li>').join('')}</ul></div><p class="viz-cap" aria-live="polite"></p></div>
<ul><li>Daha geniş iğne, genç yaş, kadın cinsiyet ve gebelik risk artışıyla ilişkilidir. [[K7 s. 1851]] Genç bir gebede geniş epidural iğneyle kazara dura ponksiyonu bu etkenleri bir araya getirir, beklenen risk %20–50’ye kadar çıkabilir. [[K7 s. 1851]]</li>
<li>Yaşlı bir erkekte 27 G kalem uçlu iğneyle beklenen oran %1’in altındadır. [[K7 s. 1851]] Sezaryen için ince kalem uçlu iğneyle spinal anestezi uygulanan obstetrik hastalarda %3–4 kadar düşük oranlar bildirilmiştir. [[K7 s. 1851]]</li></ul>
<h3>Konservatif tedavi ve kan yaması</h3>
<ol><li><b>Pozisyon ve analjezi.</b> Sırtüstü yatış dural açıklıktan sıvı çıkışını sağlayan hidrostatik basıncı ve baş ağrısını azaltır. [[K7 s. 1851]] Ağrı için parasetamol, nonsteroid antiinflamatuvar ilaçlar (NSAİİ) veya opioidler kullanılabilir. [[K7 s. 1851]]</li>
<li><b>Sıvı, kafein ve ıkınmayı azaltma.</b> Oral veya intravenöz sıvı ve kafein BOS üretimini uyarır. [[K7 s. 1851]] Kafein ayrıca intrakraniyal damarları daraltır, çünkü BOS kaçağıyla düşen kafa içi basıncına yanıt olarak serebral vazodilatasyon geliştiği düşünülür. [[K7 s. 1851]] Dışkı yumuşatıcılar ve yumuşak diyet Valsalva ile ıkınmayı azaltmaya yöneliktir. [[K7 s. 1851]]</li>
<li><b>Diğer yaklaşım.</b> Posterior nazofarenkse sürüntü çubuklarıyla lokal anestezik uygulanan sfenopalatin ganglion bloğu önerilmiş bir seçenektir. [[K7 s. 1851]] Konservatif tedaviye karşın baş ağrısı günlerce sürebilir. [[K7 s. 1851]]</li>
<li><b>Epidural kan yaması.</b> Dura ponksiyonunun yapıldığı aralıktan veya bir alt aralıktan epidural boşluğa 15–20 mL otolog kan verilir. [[K7 s. 1851]] Sık kullanılan bu etkili tedavinin, kitle etkisiyle veya pıhtı oluşturarak devam eden BOS kaçağını durdurduğu düşünülür. [[K7 s. 1851]]</li>
<li><b>Yanıtı değerlendirirken.</b> Ağrı genellikle hemen ve tamamen geçer, ancak BOS üretimiyle kafa içi basıncının yeniden yükselmesi birkaç saat sürebilir. [[K7 s. 1851]] İlk yamaya yaklaşık %90 yanıt alınır, ilkine yanıt vermeyenlerin de yaklaşık %90’ı ikinci enjeksiyonla rahatlar. [[K7 s. 1851]]</li></ol>
${kl22eSekil('yama')}
<div class="viz"><div class="viz-head"><h3>Epidural kan yaması uygulaması</h3></div><div data-viz="kl22e_yama_resim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">15–20 mL otolog kan epidural alana verilir; koruyucu kan yaması önerilmez. [[K7 s. 1851]]</p></div>
<p>Kitabın yazarları kazara dura ponksiyonundan sonra koruyucu kan yamasını önermez. [[K7 s. 1851]] Her hastada PDPH gelişmez ve profilaktik uygulamanın yeterince etkili olduğu gösterilmemiştir. [[K7 s. 1851]]</p></section>
<section class="wrap blk ders-sec" id="kl22e-agri"><h2>Bel ve bacak ağrısı olduğunda nörolojik işlevi sorgulayın</h2>
<p>Girişimden sonra hafif lokal ağrı sık karşılaşılan bir yakınmayken kalıcı nörolojik kayıp, görünürde sorunsuz bir bloktan sonra bile hematom ve apsenin dışlanmasını gerektirir. [[K7 s. 1850]] [[K7 s. 1852]]</p>
${kl22eSekil('agri')}
<div class="viz"><div class="viz-head"><h3>Epidural hematom ve apse sagittal kesiti</h3></div><div data-viz="kl22e_agri_resim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Nörolojik kayıpla gelen bel ağrısında acil görüntüleme ve nöroşirürji değerlendirmesi gerekir. [[K7 s. 1852–1853]]</p></div>
<h3>Lokal doku travması ve doğrudan sinir hasarı</h3>
<p>İğne deri, deri altı, kas ve bağlardan geçerken oluşan travma, morarma ve lokal inflamasyona yol açar. [[K7 s. 1850]] Refleks kas spazmı eşlik edebilir. [[K7 s. 1850]] Genel anestezi alan hastaların da %25–30’a kadarı ameliyat sonrası bel ağrısı bildirir ve toplumda kronik bel ağrısı yaygındır. [[K7 s. 1850]]</p>
<p>Lokal hassasiyet veya ağrı çoğu kez hafif ve kendini sınırlayıcıdır, bazen haftalar sürer. [[K7 s. 1850]] Tedavi gerekirse parasetamol veya NSAİİ genellikle yeterlidir, ancak bel ağrısı hematom ya da apsenin ilk uyarısı da olabilir. [[K7 s. 1850]]</p>
<ul><li><b>Kök ve omurilik.</b> Konusun sonlandığı düzeyin altında blok yapmak omurilik yaralanmasını önleyebilir. [[K7 s. 1852]] Kitap konus düzeyini erişkinde L1, çocukta L3 olarak verir. [[K7 s. 1852]] Kökün doğrudan travmasıyla oluşan periferik nöropatilerin çoğu düzelir, bazıları kalıcıdır. [[K7 s. 1852]]</li>
<li><b>İşlemdeki uyarı.</b> Nöroaksiyel anestezi veya analjezi sırasında süren parestezide iğneyi yeniden yönlendirin. [[K7 s. 1852]] Enjeksiyon ağrılıysa hemen durun ve iğneyi geri çekin. [[K7 s. 1852]] Omurilik içine enjeksiyon paraplejiye, konus hasarı yalnız sakral sinirlerde işlev bozukluğuna yol açabilir. [[K7 s. 1852]]</li>
<li><b>Doğum sonrası.</b> Lateral femoral kutanöz nöropati ve düşük ayak, obstetrik epidural analjezi yaygınlaşmadan önce de doğum komplikasyonları arasında tanımlanmıştır. [[K7 s. 1852]] Yeni bir defisitin zamanlaması tek başına doğrudan blok hasarını göstermez. [[K7 s. 1852]]</li></ul>
<h3>Hematomda kararı geciktirmeyin</h3>
<p>İğnenin veya kateterin epidural venleri zedelemesi çoğu kez klinik sonuç doğurmayan küçük kanamalara neden olur. [[K7 s. 1852]] Spinal kanal hematomu sıklığı epidural blok için yaklaşık 1/150.000, spinal anestezi için yaklaşık 1/220.000 olarak tahmin edilmiştir. [[K7 s. 1852]]</p>
<ul><li><b>Kimde, ne zaman?</b> Bildirilen olguların büyük çoğunluğunda hastalığa veya ilaca bağlı koagülasyon bozukluğu vardır. [[K7 s. 1852]] Kateterin yerleştirilmesi kadar çıkarılması da kanamaya yol açabilir, bazı hematomlar çıkarılmanın hemen ardından gelişmiştir. [[K7 s. 1852]]</li>
<li><b>Şüphe varsa.</b> Manyetik rezonans (MR) veya bilgisayarlı tomografi (BT) ile birlikte hemen nöroşirürji konsültasyonu isteyin. [[K7 s. 1852]] Gecikme nöronal iskemiye bağlı kalıcı sekelle sonuçlanabilir, erken cerrahi dekompresyon yapılan birçok hastada iyi nörolojik düzelme bildirilmiştir. [[K7 s. 1852]]</li>
<li><b>Girişim öncesi karar.</b> Kitap koagülopati, belirgin trombositopeni, trombosit işlev bozukluğu veya fibrinolitik/trombolitik tedavi varlığında nöroaksiyel anesteziden kaçınılmasını önerir. [[K7 s. 1853]] Bu hastalarda uygulama kılavuzları gözden geçirilmeli ve tartılan yarar ile risk aydınlatılmış onam görüşmesinde açıkça ele alınmalıdır. [[K7 s. 1853]]</li></ul>
<h3>TNS’de ilaç ve pozisyon örüntüsü</h3>
<p>İlk kez 1993’te tanımlanan TNS en sık hiperbarik lidokainle ilişkilidir ve bildirilen sıklık %12’ye kadar çıkar. [[K7 s. 1854–1855]] Tetrakainle %2, bupivakainle %1 oranında bildirilmiştir. [[K7 s. 1855]] Mepivakain, prilokain, prokain ve subaraknoid ropivakainle de görülmüş, epidural anesteziden sonra olgu bildirimleri yapılmıştır. [[K7 s. 1855]]</p>
<p>En yüksek sıklık günübirlik hastalarda, özellikle litotomi pozisyonunda ameliyat olan erkeklerdedir. [[K7 s. 1855]] En düşük sıklık, litotomi dışındaki pozisyonlarda ameliyat edilen yatan hastalarda bildirilmiştir. [[K7 s. 1855]]</p></section>
<section class="wrap blk ders-sec" id="kl22e-apse"><h2>Epidural apsede ilk ipucundan tedaviye</h2>
<p>Epidural apse seyrek fakat ağır sonuçlu olabilir ve bildirilen sıklık 6.500 epiduralde bir ile 500.000 epiduralde bir arasında değişir. [[K7 s. 1853]] Anesteziyle ilişkili olguların çoğunda epidural kateter vardır. [[K7 s. 1853]] Bir seride kateter takılmasından belirtilere kadar ortalama 5 gün geçmiş, bazı hastalarda başvuru haftalarca gecikmiştir. [[K7 s. 1853]]</p>
${kl22eSekil('apse')}
<h3>Apse düşünüldüğünde</h3>
<ol><li>Kateter hâlâ yerindeyse çıkarın ve ucunu kültüre gönderin. [[K7 s. 1853–1854]] Giriş yerini enfeksiyon açısından inceleyin, sıkmakla irin geliyorsa örnekleyin ve kan kültürleri alın. [[K7 s. 1854]]</li>
<li>Şüphe yüksekse kültürler alındıktan sonra stafilokokları kapsayan tedavi başlanabilir. [[K7 s. 1854]] En sık etkenler <i>Staphylococcus aureus</i> ve <i>S. epidermidis</i>’tir. [[K7 s. 1854]]</li>
<li>Tanıyı doğrulamak veya dışlamak için MR veya BT yapın, nöroşirürji ve enfeksiyon hastalıkları uzmanlarına gecikmeden danışın. [[K7 s. 1854]]</li>
<li>Antibiyotik yanında genellikle laminektomiyle dekompresyon gerekir. [[K7 s. 1854]] Floroskopi veya BT eşliğinde perkütan drenaj da uygulanmıştır. [[K7 s. 1854]]</li></ol>
<div class="cols"><article class="card"><h3>Menenjit, araknoidit ve sterilite</h3><p>Ekipman veya enjekte edilen çözeltinin kontaminasyonu ya da cilt mikroorganizmalarının içeri taşınması subaraknoid boşlukta enfeksiyona yol açabilir. [[K7 s. 1853]] Yerinde bırakılan kateter cilt florasıyla kolonize olabilir. [[K7 s. 1853]]</p><p>Sıkı steril teknik uygulanmalıdır. [[K7 s. 1853]] Doğum odasında kurum politikası yakınların bulunmasına izin veriyorsa steril tepsiye yaklaşırken kontaminasyondan kaçınmaları anlatılır. [[K7 s. 1853]] Oral floranın tepsiye ulaşmasını önlemek için maske takmaları istenir. [[K7 s. 1853]]</p></article>
<article class="card"><h3>Kateter kullanımında korunma</h3><p>Önerilen önlemler kateter manipülasyonunu azaltmak, mümkün olduğunda sistemi kapalı tutmak ve 0,22 µm gözenekli bakteri filtresi kullanmaktır. [[K7 s. 1854]] Bir başka öneri, belirlenmiş sürede kateteri çıkarmak veya kateter, filtre ve solüsyonu değiştirmektir. [[K7 s. 1854]] Bazı klinisyenler tüm epidural kateterleri 4 gün sonra çıkarır veya değiştirir. [[K7 s. 1854]]</p>
<p>Kateteri yerindeki iğnenin içinden geri çekmek kesilip dokuda kalmasına yol açabilir. [[K7 s. 1854]] Geri çekmek gerekirse ikisini dikkatle birlikte çıkarın. [[K7 s. 1854]] Kopan parça epidural boşluktaysa birçok uzman yerinde bırakıp izlemeyi, yüzeyel dokudaysa cerrahi olarak çıkarmayı önerir. [[K7 s. 1854]]</p></article></div>
${kl22eSekil('kateter')}</section>
<section class="wrap blk ders-sec" id="kl22e-vaka"><h2>Vaka · Sistoskopi ve üreter stenti</h2>
<article class="card"><p>Büyük böbrek taşı nedeniyle sistoskopi ve stent planlanan 56 yaşındaki erkeğin C3–C6 füzyonu ve L3–L5 laminektomi ile füzyon öyküsü vardır. [[K7 s. 1855]] Boynunu fleksiyona veya ekstansiyona getiremez, hava yolu Mallampati IV’tür. [[K7 s. 1855]] Seçenekler anlatılınca epidural anesteziyi seçer, ancak L1–L2 girişiminde dura delinir. [[K7 s. 1856]]</p></article>
${kl22eSekil('vaka')}
<p>Sistoskopi ve stent için genellikle genel ya da nöroaksiyel anestezi gerekir, seçim aydınlatılmış onam sonrası hastanın tercihine dayanır. [[K7 s. 1855]] Boyun hareketinin yokluğu ve hava yolu anatomisi entübasyonun, muhtemelen ventilasyonun da güç olacağını düşündürür. [[K7 s. 1855]]</p>
<p>Lomber cerrahinin değiştirdiği anatomi girişimi güçleştirip başarısızlığı, epiduralde kazara dura ponksiyonunu, paresteziyi ve öngörülemeyen ilaç yayılımını artırabilir. [[K7 s. 1855]] Epiduralde sempatektomi ve basınç düşüşü spinale göre daha yavaş gelişir. [[K7 s. 1856]] Her ikisinde belirgin hipotansiyon vazokonstriktör ve sıvıyla, bradikardi antikolinerjikle tedavi edilir. [[K7 s. 1856]]</p>
<p><b>Komşu aralıktan yeniden epidural?</b> Lokal anesteziğin bir kısmı geniş dura deliğinden subaraknoid boşluğa geçebilir. [[K7 s. 1856]] Duyusal ve motor blok bu nedenle beklenenden yükseğe çıkabilir. [[K7 s. 1856]]</p></section>
<section class="wrap blk ders-sec" id="kl22e-p1"><h2>Part I · Çoklu doğru/yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div data-viz="mtf" data-q="kl22e-1"></div><div data-viz="mtf" data-q="kl22e-2"></div><div data-viz="mtf" data-q="kl22e-3"></div></section>
<section class="wrap blk ders-sec" id="kl22e-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<p><b>Senaryo.</b> Servikal ve lomber füzyonlu, Mallampati IV hava yolu olan hasta üreter stenti için epidurali seçti. [[K7 s. 1855–1856]] L1–L2’de epidural iğneden BOS geliyor. [[K7 s. 1856]] Hastaya hangi seçenekleri sunarsınız?</p>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Boyun hareket kısıtlılığı ile güç entübasyon ve olası güç ventilasyonu, lomber cerrahi ile teknik başarısızlık ve öngörülemeyen yayılımı ilişkilendirin. [[K7 s. 1855]]</li><li>Epidural iğneden spinal doz, subaraknoid kateterle sürekli spinal ve uyanık fiberoptik entübasyon sonrası genel anestezi seçeneklerini açıklayın. [[K7 s. 1856]]</li><li>Tek enjeksiyonda geri kaçağı, sürekli spinalde kauda ekuina yaralanmasını ve komşu düzeyde epidural uygulanırsa yüksek blok riskini ele alın. [[K7 s. 1856]]</li></ol>
<p><b>Çizin/Anlatın.</b> Dura ponksiyonundan sonra üç seçeneği dallanan bir şemayla gösterin ve yüksek blok gelişirse oksijenasyon, ventilasyon ve dolaşım desteğini adım adım anlatın. [[K7 s. 1847]] [[K7 s. 1856]]</p>
<h3>Ek sorular</h3><ul><li>Baş ağrısının pozisyonla ilişkisini nasıl sorgularsınız?</li><li>Kan yamasını hangi aralıkta, ne kadar kanla yaparsınız?</li><li>Kateter çıkarıldıktan sonra ani bel ağrısı ve güç kaybında hangi inceleme ve konsültasyonu istersiniz?</li></ul></section>
<section class="wrap blk ders-sec" id="kl22e-ozet"><h2>Özet</h2><ul class="ozet"><li>Yükselen blokta bulantı ve kol güçsüzlüğünü ciddiye alın, oksijenasyon, ventilasyon ve dolaşımı destekleyin. [[K7 s. 1846–1847]]</li><li>Düz yatmakla hafifleyen baş ağrısı PDPH’yi düşündürür, epidural kan yaması etkin bir tedavidir. [[K7 s. 1850–1851]]</li><li>Akut ağrı ve motor kayıpta hematomu, ateşli bel ağrısında apseyi araştırın. [[K7 s. 1852–1853]]</li><li>TNS’de blok çözüldükten sonra bacaklara yayılan ağrı vardır, muayenede duyu ve motor işlev korunur. [[K7 s. 1854–1855]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="22e"></div>
<div class="ders-gec"><a href="#/dersler/klinik/22d">← Epidural ve kaudal anestezi</a><a href="#/dersler/klinik/23a">Sonraki: Periferik sinir blokları: ilkeler, ultrason, kateterler ve fasyal planlar →</a></div></section>`
};
