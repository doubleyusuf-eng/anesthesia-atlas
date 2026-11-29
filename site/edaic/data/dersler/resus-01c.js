VERI.sorular = VERI.sorular || {};
VERI.sorular['rs01c-1'] = {
  no: 1, kok: 'Yanık derinliği ve sıvı replasmanı', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 1556–1558]]',
  onermeler: [
    { t: 'Güneş yanığına bağlı birinci derece alan, Parkland hesabına katılır.', d: false, n: 'Epidermisle sınırlı alan sıvı hesabından çıkarılır. [[K7 s. 1556]]' },
    { t: 'Tam kat yanığın merkezinde duyu kaybolabilir.', d: true, n: 'Derin sinir yapıları yıkılsa bile çevredeki canlı doku çok ağrılı olabilir. [[K7 s. 1556]]' },
    { t: 'Modifiye Brooke formülü ilk gün için 4 mL/kg/% kullanır.', d: false, n: 'Modifiye Brooke katsayısı 2, Parkland katsayısı 4 mL/kg/% yanık alandır. [[K7 s. 1557]]' },
    { t: 'Parkland hesabındaki hacmin yarısı yanığı izleyen ilk 8 saate ayrılır.', d: true, n: 'Diğer yarı sonraki 16 saatte verilir. [[K7 s. 1557]]' },
    { t: 'Bir yaşından küçük bebekte hedef idrar çıkışı 0,5 mL/kg/saattir.', d: false, n: 'Bu yaş grubunda hedef 1–2 mL/kg/saattir. [[K7 s. 1558]]' },
  ],
};
VERI.sorular['rs01c-2'] = {
  no: 2, kok: 'Yanıkta yanıltıcı bulgular ve güvenlik', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 1559–1561]]',
  onermeler: [
    { t: 'Sedasyona bağlı hipotansiyon plan dışı sıvı yüklenmesine yol açabilir.', d: true, n: 'Hacim açığı dışındaki basınç düşüşüne ek sıvıyla yanıt vermek hesaplanan hacmin aşılmasına neden olabilir. [[K7 s. 1559]]' },
    { t: 'Foley ile ölçümde sıvı verilir verilmez basınç okunur.', d: false, n: 'Mesanenin gevşemesi için 20 mL sıvı verildikten sonra 60 saniye beklenir. [[K7 s. 1559]]' },
    { t: 'Karbonmonoksit maruziyetinde pulse oksimetre satürasyonu yüksek gösterebilir.', d: true, n: 'Cihaz oksihemoglobini karboksihemoglobinden ayıramaz. [[K7 s. 1560]]' },
    { t: 'Yüz kıllarındaki yanık tek başına entübasyon endikasyonudur.', d: false, n: 'Acil kararda ses kısıklığı, dispne, takipne veya bilinç değişikliği aranır. [[K7 s. 1561]]' },
    { t: 'Erken rejyonal analjezi kompartman sendromunun belirtilerini örtebilir.', d: true, n: 'Analjezi seçimi yanığa bağlı klinik bulguların izlenmesini de etkiler. [[K7 s. 1561]]' },
  ],
};
VERI.sorular['rs01c-3'] = {
  no: 3, kok: 'Travma triyajı ve kanayan hasta', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 1562–1567]]',
  onermeler: [
    { t: 'Kitlesel yaralanmayı tanımlamak için sabit bir hasta sayısı gerekir.', d: false, n: 'Belirleyici olan başvuruların hastanenin kullanılabilir kapasitesini aşmasıdır. [[K7 s. 1562]]' },
    { t: 'Yaşlılarda oral antikoagülan kullanımı düşme sonrası 30 günlük mortalitenin bağımsız belirleyicisidir.', d: true, n: 'Benzer yaralanmalarda antikoagülan alan grupta GKS daha düşük ve morbidite daha yüksektir. [[K7 s. 1562]]' },
    { t: 'CAVEAT incelemesi ekstremiteleri de kapsar.', d: true, n: 'Göğüs, abdomen, vena kava ve ekstremitelerin yatak başı ultrasonla değerlendirilmesi triyajı destekler. [[K7 s. 1563]]' },
    { t: 'Pıhtılaşmanın işlevsel değerlendirmesi bileşen tedavisinin seçimini değiştirebilir.', d: true, n: 'TEG veya ROTEM örüntüsü trombosit, fibrinojen ve plazma gereksinimini değerlendirmeye yardım eder. [[K7 s. 1566]]' },
    { t: 'Olguda kanama durduktan sonra ek transfüzyonun dolaşım yükünü artırabileceği hesaba katılmıştır.', d: true, n: 'Normal pıhtılaşma örüntüsü ve düzelmekte olan asidozla birlikte dolaşım yüklenmesi riski vazopresör kararında etkili olmuştur. [[K7 s. 1567]]' },
  ],
};

const RS01C_NAV = [
  ['derinlik','Yanık derinliği'], ['sivi','Alan ve sıvı'], ['kompartman','Sıvı yükü'],
  ['solunum','Duman ve hava yolu'], ['yas','Yaşlıda travma'], ['triyaj','Kapasite ve triyaj'],
  ['vaka','Abdominal travma'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet'],
];
const RS01C_OKUMA = {
  derinlik: [
    ['Epidermis', 'Yalnız güneş yanığı görülen yüzeyi işaretlediğinizde hasar sınırı epidermiste kalır. [[K7 s. 1556]] Başka bölgede daha derin bir yanık saptanması, bu yüzeysel alanın replasman hesabına katılmasını gerektirmez. [[K7 s. 1556]]'],
    ['Kısmi kalınlık', 'Bülün altındaki hasar dermise ulaşmıştır ancak dermisin bir bölümü korunur. [[K7 s. 1556]] Greft gereksinimini değerlendirirken yanığın derinliğiyle birlikte yaranın yerini ve büyüklüğünü de göz önünde bulundurun. [[K7 s. 1556]]'],
    ['Tam kalınlık', 'Çok ağrılı çevre dokusu ile duyusuz merkez aynı yarada bulunabilir. [[K7 s. 1556]] Merkezde ağrı duyulmaması, o alanda sinir ve damarları da içeren daha derin bir yıkımla açıklanabilir. [[K7 s. 1556]]'],
  ],
  sok: [
    ['İlk 30 dakika', 'Vazokonstriksiyonla debinin hızla düşmesi dolaşan hacim normal olsa bile dokulara giden akımı azaltır. [[K7 s. 1556]] Altta yatan ciddi bir hastalık bu ilk hemodinamik yanıtın tolere edilmesini güçleştirebilir. [[K7 s. 1556]]'],
    ['48 saat içinde', 'Zaman çizgisindeki toparlanma yeterli intravenöz sıvı verildiği koşul için geçerlidir. [[K7 s. 1556]] Dolaşan hacmin protokole uygun kristalloidle yeniden sağlanması bu nedenle erken tedavinin merkezindedir. [[K7 s. 1556]]'],
    ['İyileşme dönemi', 'Kardiyak işlevin normale dönmesi yanıtın son aşaması değildir. [[K7 s. 1556]] Dokuların iyileşmesi metabolik gereksinimi artırırken dolaşım tipik olarak hiperdinamik bir özellik kazanır. [[K7 s. 1556]]'],
  ],
  alan: [
    ['Erişkin', 'Bir bacağın iki yüzü birlikte tutulmuşsa ön yüzün %9’una arka yüzün %9’u eklenir. [[K7 s. 1558]] İki bacak birden etkilenmişse her ekstremitenin ilgili yüzlerini ayrı değerlendirirsiniz. [[K7 s. 1558]]'],
    ['Çocuk', 'Çocukta başın yalnız ön yüzü erişkindeki aynı bölgenin iki katı alan payına sahiptir. [[K7 s. 1557–1558]] Çocuk çiziminde arkada sırt ve iki kalça için ayrı verilen paylar toplamda ön gövdenin payına eşittir. [[K7 s. 1557]]'],
  ],
  hacim: [
    ['Parkland', 'Şemada hacim kilogram başına gösterilir, hastanın hacmini bulmak için bu değeri vücut ağırlığıyla çarpın. [[K7 s. 1557]] Seçilen alanda ilk günün planı bütünüyle uygulanırsa ikinci gün ilk gün hacminin yarısı kadar sıvı verilir. [[K7 s. 1557]]'],
    ['Modifiye Brooke', 'Aynı ağırlık ve aynı yanık yüzdesinde modifiye Brooke ile ilk gün için hesaplanan hacim Parkland hacminin yarısıdır. [[K7 s. 1557]] Her iki yöntemde de ilk 8 saatte verilen hacim sonraki 16 saatte verilene eşittir. [[K7 s. 1557]]'],
  ],
  mesane: [
    ['Foley kateteri', 'Mesane lümenindeki basınç karın içi basıncın değerlendirilmesine aracılık eder. [[K7 s. 1559]] Bu ölçüm özellikle çevresel abdominal yanığı olan veya önerilenin üzerinde sıvı alan hastanın izleminde önemlidir. [[K7 s. 1559]]'],
    ['Üç yollu musluk', 'Transdüserin basınç hattı Foley kateterinin drenaj tüpüyle birleştiği yerdeki üç yollu musluğa bağlanır. [[K7 s. 1559]]'],
    ['Drenaj tüpü', 'Foley ile drenaj tüpünün birleşimini bulun ve bu birleşimden ayrılan basınç hattını transdüsere kadar izleyin. [[K7 s. 1559]]'],
    ['Basınç transdüseri', 'Sıfır düzeyi pelvis girişinin kenarıdır. [[K7 s. 1559]] Mesaneye sıvı verdikten sonra hemen okursanız kasın gevşemesi için kitapta belirtilen 60 saniyeyi beklememiş olursunuz. [[K7 s. 1559]]'],
  ],
  hava: [
    ['Yüz yanığı', 'Yüzey görünümü muayeneyi başlatır, ancak yüzdeki yanık ya da kavrulmuş burun kılları tek başına acil entübasyon kararını verdirmez. [[K7 s. 1561]] Sesi, solunum biçimini ve bilinci değerlendirin. [[K7 s. 1561]]'],
    ['Ses veya solunum', 'Ses kısıklığı, solunum güçlüğü ya da takipne varsa acil hava yolu yönetimi gerekir. [[K7 s. 1561]] Mekanik ventilasyon sırasında oksijenlenmeyi, duman maruziyetinde yanıltıcı olabilen pulse oksimetre yerine ölçülen oksijen düzeyiyle izleyin. [[K7 s. 1560–1561]]'],
    ['Bilinç değişikliği', 'Duman soluyan hastada bilinç değişikliğini değerlendirirken CO yanında siyanür zehirlenmesini de düşünün. [[K7 s. 1560]] Yüksek inspiratuvar oksijenle mekanik ventilasyonu ve erken kan gazında HbCO ölçümünü birlikte planlayın. [[K7 s. 1560–1561]]'],
  ],
  dusme: [
    ['Mekanizma', 'Ayakta duran bir kişinin düşmesiyle ortaya çıkan intrakraniyal kanama, iskelet kırığı veya büyük damar hasarı ciddi sonuçlara yol açabilir. [[K7 s. 1562]] Düşmenin sık görülmesi önleme çalışmalarının önemini artırır. [[K7 s. 1562]]'],
    ['Fizyolojik rezerv', 'Aynı yaralanma şiddetinde bile ileri yaştaki grubun mortalitesi daha yüksek bulunmuştur. [[K7 s. 1562]] Kişinin toparlanma kapasitesini değerlendirirken travmadan önceki hastalıklarının fizyolojik rezerv üzerindeki etkisini sorgulayın. [[K7 s. 1561]]'],
    ['İlaç öyküsü', 'Benzer şekilde yaralanmış iki yaşlı hastayı karşılaştırırken oral antikoagülan kullanımını ayrıca sorun. [[K7 s. 1562]] Bu öykü daha düşük GKS ve daha yüksek morbiditeyle ilişkilidir ve düşmeden sonraki 30 günlük mortaliteyi bağımsız olarak öngörür. [[K7 s. 1562]]'],
  ],
  triyaj: [
    ['Kapasite yeterli', 'Çoklu yaralanmada aynı olaydan gelen birkaç hasta hastanenin tüm işleyişini kesintiye uğratmayabilir. [[K7 s. 1562]] Kritik olmayan hastalara ayrılmış kaynakların kısa süre için yeniden görevlendirilmesi başvuruları karşılamaya yetebilir. [[K7 s. 1562]]'],
    ['Kapasite aşıldı', 'Başvurular kaynakları aşınca elektif işler aksar ve kritik olmayan hastalar başka kurumlara yönlendirilir. [[K7 s. 1562]] Bu aşamada mevcut cerrahi kapasiteyi, yoğun bakım yataklarını ve kan ürünlerini kurtarılabilir kritik yaralılara ayırabilmek için triyaj gerekir. [[K7 s. 1562–1563]]'],
  ],
  vaka: [
    ['İndüksiyon', 'Cerrah kesiye hazır, kan ürünleri salonda ve kesi alanı hazırken indüksiyona geçilir. [[K7 s. 1564–1565]] Arter basıncının invaziv izlemi henüz kurulmamış olsa da yaşamı tehdit eden kanamanın cerrahi kontrolü bekletilmez. [[K7 s. 1564–1565]]'],
    ['Tamponad', 'Tamponad ve aort basısı uygulanırken kan bileşenleri hızla verilir. [[K7 s. 1565–1566]] Soluk sonu CO₂ artışı, aort dolgunluğunun geri gelmesi ve manşon ölçümü cerrahın eksplorasyona yeniden başladığı anı tarif eder. [[K7 s. 1566]]'],
    ['Pıhtılaşma testi', 'Hemoglobin düşükken işlevsel test hiperkoagülasyon gösterir. [[K7 s. 1566]] Anestezist bu olguda eritrositin diğer iki bileşene oranını artırır ve kanama kaynakları kontrol edilince hızlı infüzyon gereksinimini cerrahi ekiple yeniden değerlendirir. [[K7 s. 1566]]'],
    ['Hemostaz sonrası', 'Sistolik basınç tekrar düştüğünde kanamanın kontrol edilmiş olması kararı değiştirir. [[K7 s. 1567]] Düzelmekte olan asidoz, normal işlevsel test ve ek transfüzyonun yükü birlikte değerlendirilerek olguya özgü vazopresör seçimi yapılır. [[K7 s. 1567]]'],
  ],
};
function rs01cSekil(id, ad, metin) {
  const okumalar = RS01C_OKUMA[id];
  const anahtar = okumalar ? `<details class="rs01c-okuma"><summary>Şeklin tüm açıklamalarını oku</summary><dl>${okumalar.map(([ad, bilgi]) => `<dt>${ad}</dt><dd>${bilgi}</dd>`).join('')}</dl></details>` : '';
  return `<figure class="viz rs01c-sekil"><div class="viz-head"><b>${ad}</b></div><div data-viz="rs01c_${id}"></div><figcaption class="viz-cap">${metin}</figcaption>${anahtar}</figure>`;
}

SAYFALAR['dersler/resus/01c'] = {
  grup: 'dersler', eyebrow: 'Resüsitasyon · Bölüm 1 · Ders 01c', baslik: 'Yanıklar ve travma bakımında yeni yaklaşımlar',
  lede: 'Hangi yanık alanını sıvı hesabına katarsınız? Bir travma hastasında kanama kontrol altına alındığında resüsitasyon kararınız nasıl değişir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${RS01C_NAV.map(([id,ad]) => `<button type="button" data-scroll="rs01c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="rs01c-derinlik"><h2>Yanığın derinliği sıvı hesabını nasıl değiştirir?</h2>
<p class="intro">Sıvı replasmanını planlarken önce ısı hasarının deride ne kadar derine ulaştığını, sonra o derinlikteki yanığın kapladığı alanı belirleyin. [[K7 s. 1556–1557]]</p>
${rs01cSekil('derinlik','Deri kesitinde yanık sınırını seçin (şematik)','Yanık epidermisle sınırlı kalabilir, dermisin bir bölümüne ilerleyebilir ya da dermisin tamamını tutabilir. [[K7 s. 1556]]')}
<p>Yanığın genişliği ve derinliği ısı kaynağının sıcaklığına ve temas süresine bağlıdır. [[K7 s. 1555]] Çocuklarda vücut yüzeyi kütleye göre büyüktür, yaşlılarda ise ince deri aynı ısı maruziyetinde daha derin yanar. [[K7 s. 1555]] Kitap, kazaya bağlı ölümlerin nedenleri arasında yanıkları motorlu taşıt kazalarından sonra ikinci sırada verir. [[K7 s. 1555]]</p>
<ul><li><b>Birinci derece.</b> Güneş yanığı ve yüzeysel termal hasar epidermisle sınırlıdır. [[K7 s. 1556]] Bu alan için sıvı replasmanı gerekmez ve aynı hastada daha derin yanıklar bulunsa bile hesapta bu alan dışarıda tutulur. [[K7 s. 1556]]</li>
<li><b>İkinci derece.</b> Hasar epidermisi geçerek dermisin bir bölümüne uzanır ve bül oluşur. [[K7 s. 1556]] Bu kısmi kalınlık yanığı yüzeysel veya derin olabilir. [[K7 s. 1556]] Toplam vücut yüzey alanının (TVYA) %20’sinden fazlasını tutarsa sıvı replasmanı gerekir, yaranın yerine ve büyüklüğüne göre greft de gerekebilir. [[K7 s. 1556]]</li>
<li><b>Üçüncü derece.</b> Dermisin tam kalınlığı boyunca sinirler, damarlar, lenf yolları ve diğer derin yapılar yıkılabilir. [[K7 s. 1556]] Ağır hasara karşın merkez duyusuzken çevresindeki canlı dokunun çok ağrılı olması bu ayrımı gösterir. [[K7 s. 1556]] İyileşme için hemen her zaman debridman ve deri grefti gerekir. [[K7 s. 1556]]</li></ul>
<h3>Yanık şoku ve ardından gelen dolaşım yanıtı</h3>
<p>Kitap majör yanığı, ikinci veya üçüncü derece yanığın TVYA’nın en az %20’sini tutması olarak tanımlar. [[K7 s. 1556]] Özellikle bu derinliklerde alan %20’yi geçtiğinde yanığa özgü bakım en iyi yanık tedavi merkezinde sağlanır. [[K7 s. 1555–1556]] Oksijen tedavisine ve yoğun sıvı resüsitasyonuna erken başlanması sağkalımı artırır. [[K7 s. 1556]]</p>
${rs01cSekil('sok','İlk yarım saatten iyileşme dönemine','Erken hipoperfüzyonu, yeterli damar içi sıvı verildiğinde dolaşımın toparlanması izler, zaman ekseni şematiktir. [[K7 s. 1556]]')}
<p>İlk 30 dakikada şiddetli vazokonstriksiyon kalp debisini %50’ye kadar düşürebilir. [[K7 s. 1556]] Bu erken normovolemik hipoperfüzyon yanık şokudur, eşlik eden ciddi hastalığı olan kişi bunu güç tolere edebilir. [[K7 s. 1556]] Başlangıçta plazma hacmi ve idrar çıkışı da azalır. [[K7 s. 1556]]</p>
<p>Sağkalım dolaşan hacmin yeniden sağlanmasına ve protokole göre kristalloid verilmesine bağlıdır. [[K7 s. 1556]] Yeterli sıvıyla kardiyak işlev 48 saat içinde normale döner, ardından iyileşmenin metabolik yüküyle tipik olarak hiperdinamik dolaşım gelişir. [[K7 s. 1556]]</p></section>

<section class="wrap blk ders-sec" id="rs01c-sivi"><h2>Yanık alanından ilk iki günün sıvı planına</h2>
<p class="intro">Dokuzlar Kuralı yanık yüzeyinin yüzdesini verir, Parkland ve modifiye Brooke bu yüzdeyi ilk günün kristalloid hacmine çevirir. [[K7 s. 1557–1558]]</p>
${rs01cSekil('alan','Aynı bölge çocukta ve erişkinde ne kadar alan tutar?','Dokuzlar Kuralı’nda başın ve bacağın payları yaş grubuna göre değişir. [[K7 s. 1557–1558]]')}
<p>Ön ve arka yüzleri ayrı değerlendirin, yalnız sıvı replasmanı hesabına giren derinlikteki bölgelerin yüzdelerini toplayın. [[K7 s. 1556–1558]] Bir kol veya bacak için verilen yüzey payı tek ekstremiteye aittir. [[K7 s. 1557–1558]]</p>
<ul><li><b>Erişkin.</b> Başın ön ve arka yüzü ayrı ayrı %4,5, her kolun ön ve arka yüzü ayrı ayrı %4,5’tir. [[K7 s. 1558]] Gövdenin önü %18, arkası %18, perine %1, her bacağın ön ve arka yüzü ayrı ayrı %9’dur. [[K7 s. 1558]]</li>
<li><b>Çocuk.</b> Başın ön ve arka yüzü ayrı ayrı %9, her kolun ön ve arka yüzü ayrı ayrı %4,5’tir. [[K7 s. 1557]] Önde gövde %18, arkada sırt %13 ve her kalça %2,5’tir. [[K7 s. 1557]] Her bacağın ön ve arka yüzü ayrı ayrı %7’dir. [[K7 s. 1557]]</li></ul>
${rs01cSekil('hacim','Protokolü değiştirin ve aynı yanık için hacimleri karşılaştırın','İlk 24 saatin hesabında kilogram başına ve yanık yüzdesi başına kullanılan katsayı protokole bağlıdır. [[K7 s. 1557]]')}
<p><b>Hangi sıvı?</b> Künt veya penetran travmadaki kanama yaklaşımından farklı olarak yanık resüsitasyonunda dengeli kristalloid tercih edilir. [[K7 s. 1556–1557]] Kitap başlangıç replasmanında albümin, hidroksietil nişasta, normal salin, hipertonik salin ve kanı dengeli kristalloide alternatif ilk seçenekler olarak önermez. [[K7 s. 1556–1557]] Sıvı tiplerinin özellikleri için <a href="#/dersler/klinik/25a">İntravasküler hacim ve kristalloidler</a> dersine bakın. [[K7 s. 1556–1557]]</p>
<p>Başlangıçta hipertonik salin verilenlerde akut böbrek yetersizliği, kan verilenlerde ölüm daha sık görülmüştür. [[K7 s. 1557]] Albüminle resüsitasyonun sonucu kristalloidle elde edilenden farklı bulunmamıştır. [[K7 s. 1557]]</p>
<ol><li><b>İlk günün toplamı.</b> Erişkinde Parkland için 4 mL, modifiye Brooke için 2 mL’yi vücut ağırlığı (kg) ve yanık alanının yüzde değeriyle çarpın. [[K7 s. 1557]]</li>
<li><b>Saatleri yaralanmadan başlatın.</b> İnfüzyon ilk 24 saat boyunca sürer, hesaplanan hacmin yarısı ilk 8 saatte, kalanı sonraki 16 saatte verilir. [[K7 s. 1557]]</li>
<li><b>İdrar çıkışına göre ayarlayın.</b> Erişkinde 0,5–1,0 mL/kg/saat idrar dolaşan hacmin yeterliliğine işaret eder, çıkış 1,0 mL/kg/saati aşarsa infüzyon yavaşlatılır. [[K7 s. 1557]] Bu hedef erken resüsitasyon boyunca izlenir. [[K7 s. 1557]]</li>
<li><b>İkinci gün.</b> Her iki protokolde de ikinci 24 saatte verilecek hacim, ilk 24 saatte fiilen verilen hacmin yarısıdır. [[K7 s. 1557]]</li></ol>
<p>Çocuklarda da aynı sıvı protokolleri kullanılır, ancak 30 kg’ın altında intravenöz sıvı %5 dekstroz içermelidir. [[K7 s. 1558]] Çocukta hedef idrar çıkışı 1,0 mL/kg/saat, bir yaşından küçük bebekte 1–2 mL/kg/saattir. [[K7 s. 1558]]</p></section>

<section class="wrap blk ders-sec" id="rs01c-kompartman"><h2>Hacim hedefi aşılırsa neyi yeniden değerlendirirsiniz?</h2>
<p class="intro">Dolaşan hacim dışındaki bir nedenle değişen hemodinamiye ek sıvıyla karşılık verilmesi, planlanan hacmin giderek aşılmasına yol açabilir (fluid creep). [[K7 s. 1559]]</p>
${rs01cSekil('mesane','Foley üzerinden mesane basıncı ölçümü','Foley ile drenaj tüpünün birleşimindeki üç yollu musluk, mesaneyi basınç transdüserine bağlar. [[K7 s. 1559]]')}
<p><b>Hesabı ve hipotansiyonun nedenini kontrol edin.</b> Birinci derece yanığı alana eklemek başlangıç hedefini olduğundan yüksek gösterir. [[K7 s. 1559]] Uzamış sedasyonun yol açtığı hipotansiyonda vazokonstriktör yerine art arda sıvı verilmesi de planın aşılmasına neden olabilir. [[K7 s. 1559]] Bu yüklenme abdominal kompartman sendromu ve akciğer komplikasyonlarıyla ilişkilidir ve resüsitasyona bağlı morbidite doğurabilir. [[K7 s. 1559]]</p>
<ol><li><b>Riski tanıyın.</b> Karnı çepeçevre saran yanık veya 6 mL/kg/% yanık alanı aşan intravenöz sıvı, erişkinde de çocukta da abdominal kompartman sendromu riski taşır. [[K7 s. 1559]]</li>
<li><b>Ölçümü hazırlayın.</b> Transdüseri Foley ile drenaj hattının birleşimindeki musluğa bağlayıp pelvis girişinin kenarı düzeyinde sıfırlayın. [[K7 s. 1559]]</li>
<li><b>Mesanenin gevşemesini bekleyin.</b> Mesaneye 20 mL sıvı verin ve 60 saniye sonra lümen içi basıncı okuyarak karın içi basıncı değerlendirin. [[K7 s. 1559]]</li>
<li><b>Bulguyu yorumlayın.</b> Kitapta karın içi basıncın 20 mmHg’yi aşması dekompresyon gerekçesidir. [[K7 s. 1559]] Laparotomi kesisi yanık dokuya yakınsa özellikle intraabdominal <i>Pseudomonas</i> enfeksiyonu riski artar. [[K7 s. 1559]]</li></ol>
<p>Karın içi basıncı erken ve sık değerlendirmek, hipotansiyonun hipovolemi dışındaki nedenlerini araştırmak önleyici yaklaşımın parçalarıdır. [[K7 s. 1559]] Kompartman sendromu gelişmesi akciğer işlevini de olumsuz etkileyebilir. [[K7 s. 1560]]</p>
<h3>Akciğer komplikasyonları</h3>
<p>Ağır yanıklara sıklıkla akciğer hasarı eşlik eder ve önerilenden fazla sıvı verilmesi pnömoni sıklığında artışla ilişkilidir. [[K7 s. 1559]] Trakeal silya etkinliğinde azalma, resüsitasyona bağlı akciğer ödemi, bağışıklık yanıtında zayıflama ve trakeal entübasyon pnömoniye yatkınlık yaratır. [[K7 s. 1559–1560]]</p>
<p>Verilen intravenöz hacmi yakından izleyip kaydedin ve Amerikan Yanık Derneğinin kitapta aktarılan Parkland veya modifiye Brooke planıyla karşılaştırın. [[K7 s. 1560]] Hedefin üzerindeki her artışın gerekçesini yeniden değerlendirin. [[K7 s. 1560]]</p></section>
<section class="wrap blk ders-sec" id="rs01c-solunum"><h2>Duman inhalasyonu ve yanık anestezisi</h2>
<p class="intro">İlk muayenede hava yolunu inceleyin, yanık ve duman inhalasyonu sonrası bilinç değişikliğinde karbonmonoksit (CO) ve siyanürü birlikte düşünün. [[K7 s. 1560–1561]]</p>
${rs01cSekil('hava','Hava yolu bulgusu sonraki adımı nasıl değiştirir?','Yüzde yanık görülmesiyle ses veya solunumun değişmesi aynı entübasyon kararını doğurmaz. [[K7 s. 1561]]')}
<ul><li><b>Muayene.</b> Yüz kılları ve burun kıllarının yanmış olması tek başına trakeal entübasyon gerekçesi değildir. [[K7 s. 1561]] Ses kısıklığı, dispne, takipne veya bilinç düzeyinde değişiklik acil hava yolu yönetimi, mekanik ventilasyon ve oksijen tedavisi gereğini gösterir. [[K7 s. 1561]]</li>
<li><b>Oksijen sunumu.</b> CO’nun hemoglobine afinitesi oksijeninkinin yaklaşık 250 katıdır. [[K7 s. 1560]] Oluşan karboksihemoglobin (HbCO), oksijen bağlayabilecek hemoglobini azaltır ve oksihemoglobin ayrışma eğrisini sola kaydırır. [[K7 s. 1560]] Böylece hem taşıma kapasitesi hem dokulara oksijen verilmesi bozulur. [[K7 s. 1560]]</li>
<li><b>Ölçüm.</b> Pulse oksimetre oksihemoglobin ile HbCO’yu ayıramaz ve satürasyonu yanıltıcı biçimde yüksek gösterebilir. [[K7 s. 1560]] Arteriyel veya venöz kan gazı örneğinde HbCO doğrudan ölçülebilir, değerlendirmede arter kan gazı erken alınmalıdır. [[K7 s. 1560–1561]]</li>
<li><b>Ventilasyon.</b> Duman maruziyetiyle birlikte bilinç değişikliğinde entübasyon ve yüksek inspiratuvar oksijen konsantrasyonuyla mekanik ventilasyon endikedir. [[K7 s. 1560]] Ölçülen oksijen değerine göre yeterli satürasyonu sağlayan en düşük tidal hacimler seçilir. [[K7 s. 1561]]</li></ul>
<div class="card"><h3>HbCO sonucunu okurken</h3><ul>
<li>Düzenli sigara içenlerde HbCO %10’a ulaşabilir, kitap %10 üzerini klinik açıdan önemli zehirlenme düzeyi olarak verir. [[K7 s. 1560]]</li>
<li>Kitap HbCO %20’yi aştığında doku oksijenlenmesini iyileştirmek ve CO atılımını hızlandırmak için entübasyon ve mekanik ventilasyon bildirir. [[K7 s. 1560]]</li>
<li>Kitap ölümle ilişkili düzeyi %60 üzeri olarak verir ve nedeni ne olursa olsun CO zehirlenmesinde hiperbarik oksijen endikasyonu tanımlar. [[K7 s. 1560]] Uzun dönem sonuçlarını azaltmak için birden fazla seans gerektiğini belirtir. [[K7 s. 1560]] <b>Atlas notu.</b> Güncel uygulamada hiperbarik oksijen her CO zehirlenmesinde değil, bilinç kaybı, nörolojik bulgu, gebelik veya yüksek HbCO gibi ağır olgularda düşünülür.</li></ul></div>
<h3>Isı, kas gevşetici ve analjezi</h3>
<ul><li><b>Ortamı hastadan önce hazırlayın.</b> Yanık hastasında sıcaklık düzenlemesi bozulur ve resüsitasyon ortamının vücut sıcaklığına yakın tutulması gerekir. [[K7 s. 1560]] Kitap yanık bakım ortamı için yaklaşık 40 °C bildirir ve radyan ısıtma, sıcak hava üflemeli cihazlar ve sıvı ısıtıcıları tarif eder. [[K7 s. 1560]] <b>Atlas notu.</b> Kitaptaki 40 °C, aynı paragraftaki vücut sıcaklığına yakın ortam ilkesini aşar; uygulamada salon bunun altında sıcak tutulur ve hasta aktif ısıtılır.</li>
<li><b>Süksinilkolin için zamanı sorun.</b> Kitap, yanığı izleyen erken dönemde ilk 48 saate kadar entübasyonu kolaylaştırmak için süksinilkolin kullanılabileceğini belirtir. [[K7 s. 1561]] TVYA’nın %20’sini aşan majör yanıkta nöromüsküler son plak hasarını asetilkolin reseptörlerinin artışı izler. [[K7 s. 1561]] Kitaba göre 48 saatten sonra süksinilkolin ölümcül hiperkalemiye yol açabilir ve risk iki yıla kadar sürebilir. [[K7 s. 1561]] Mekanizma için <a href="#/dersler/farmakoloji/12b">Depolarizan kas gevşeticiler</a> dersine bakın. [[K7 s. 1561]]</li>
<li><b>Ağrıyı ve izlemi birlikte planlayın.</b> Yanık tedavisinde opioid toleransı ve psikososyal güçlükler sık karşılaşılan kaygılardır, multimodal analjezi avantaj sağlar. [[K7 s. 1561]] Rejyonal analjezi yararlı olabilir ancak erken dönemde kompartman sendromunu veya ilk yaralanmaya ait başka önemli bulguları maskeleyebilir. [[K7 s. 1561]]</li></ul></section>

<section class="wrap blk ders-sec" id="rs01c-yas"><h2>Yaşlı hastada ayakta durma yüksekliğinden düşme</h2>
<p class="intro">Yaşlı bir hastada hafif görünen travmanın sonucunu, fizyolojik rezervi ve toparlanma kapasitesini azaltan hastalıklar kronolojik yaştan daha fazla etkileyebilir. [[K7 s. 1561]]</p>
${rs01cSekil('dusme','Düşmenin ardından riski katmanlandırın','Yaralanma şiddeti benzer olduğunda bile yaş ve antikoagülan kullanımı sonuçların yorumunu değiştirir. [[K7 s. 1562]]')}
<p>Yaşlılar dünyada travma merkezlerine başvuranlar içinde en hızlı büyüyen gruptur ve görece küçük travmalardan sonra bile ciddi komplikasyon ve ölüm riskleri yüksektir. [[K7 s. 1561]] Geriatrik travma için kesin bir yaş sınırı yoktur, bazı çalışmalarda sonuçların 45–55 yaş arasında kötüleşmeye başladığı gözlenmiştir. [[K7 s. 1561–1562]] Bu gözlem travmadan sonra kullanılabilir fizyolojik rezervin beklenenden daha erken azalabileceğini düşündürür. [[K7 s. 1562]]</p>
<ul><li><b>Yaralanma şiddeti aynıysa.</b> Bazı çalışmalarda, yaralanma şiddeti bakımından eşleştirilen 65 yaş üzerindeki kişilerde ölüm riski 65 yaş altındakilerin iki katı bulunmuştur. [[K7 s. 1562]]</li>
<li><b>Mekanizma basitse.</b> Ayakta durma yüksekliğinden düşme 65 yaş üzerindeki yaralanmaların %90’ından sorumludur ve düşmeleri önlemek giderek önem kazanan bir halk sağlığı konusudur. [[K7 s. 1562]] İntrakraniyal kanama, iskelet kırıkları ve toraks ya da abdomen içindeki büyük damar yaralanmaları morbiditeyi ve mortaliteyi artırır. [[K7 s. 1562]]</li>
<li><b>Oral antikoagülan varsa.</b> Benzer travma geçiren yaşlılar arasında bu ilaçları kullananların Glasgow Koma Skalası (GKS) puanı daha düşük, morbiditesi daha yüksektir. [[K7 s. 1562]] Oral antikoagülan kullanımı, düşme sonrası 30 günlük ölümün bağımsız bir öngördürücüsüdür. [[K7 s. 1562]]</li></ul></section>

<section class="wrap blk ders-sec" id="rs01c-triyaj"><h2>Çoklu yaralanmadan kitlesel yaralanmaya</h2>
<p class="intro">Aynı olaydan gelen hasta sayısının anlamı hastanenin olağan acil bakım kapasitesine bağlıdır, kitlesel yaralanmayı tanımlayan sabit bir sayı yoktur. [[K7 s. 1562]]</p>
${rs01cSekil('triyaj','Hastanenin kapasitesine göre yolu seçin','Olağan kaynaklar aşıldığında triyaj, kritik hastalar için gerekli kapasitenin korunmasını sağlar. [[K7 s. 1562–1563]]')}
<p>Travma merkezlerinde kitlesel yaralanmaya hazırlık tatbikatları yaygınlaşmıştır ve anesteziyoloji ekibi de bu hazırlığa katılmalıdır. [[K7 s. 1562]] Tek bir travmatik olaydan birden fazla kişinin aynı kuruma gelmesi çoklu yaralanmadır. [[K7 s. 1562]] Küçük bir hastanede bu başvurular kapasiteyi aşabilirken kentte veya kent çevresindeki çoğu travma merkezi kaynaklarını kısa süreliğine öncelikli hastalara kaydırarak olağan işleyişini sürdürebilir. [[K7 s. 1562]]</p>
<p>Başvurular mevcut kaynakları aştığında kritik olmayan hastaların başka merkezlere yönlendirilmesi gerekir ve elektif cerrahi dahil olağan hastane işleri kesintiye uğrar. [[K7 s. 1562]] Triyajda yatak başı ultrasonla göğüs, abdomen, vena kava ve ekstremitelerin incelenmesi (CAVEAT), ağır yaralının kurtarılabilirliğinin hızla değerlendirilmesine yardım eder. [[K7 s. 1562–1563]]</p>
<h3>Hazırlıkta hangi başvurular öngörülebilir?</h3>
<p>Kitabın tahminleri otobüs ve tren kazaları, açık alandaki patlamalar veya kişilerin bina içinde mahsur kalmadığı saldırılar gibi olaylara aittir. [[K7 s. 1563]] Olayın niteliğini ve muhtemel yaralı sayısını öğrenmek hangi kaynaklara ihtiyaç duyulacağını kestirmeyi sağlar. [[K7 s. 1563]]</p>
<ul><li>Yaklaşık %10 olay yerinde ölür, bir diğer %10 kritik yaralıdır ve acil cerrahi gerektirir. [[K7 s. 1563]]</li><li>Yaklaşık %20 ilk 8 saat içinde cerrahi gerektirir, %30 için acil olmayan girişimler öngörülür. [[K7 s. 1563]]</li></ul>
<p><b>İlk başvuru haber verilmeden gelebilir.</b> Çevredekiler veya kolluk görevlileri yaralıyı travma hizmeti vermese bile en yakın hastaneye taşıyabilir. [[K7 s. 1563]] Böylece olay yerinde ilk müdahale ekipleri zaten yoğunken merkezler arası nakil ihtiyacı doğar. [[K7 s. 1563]]</p>
<p><b>Kaynaklar tükendiğinde.</b> Kitap kitlesel yaralanma koşullarında kurtarılabilir hastalar için kapasite ayrılmasını, nabzı olanların öncelenmesini ve cerrahi kaynak, yoğun bakım yatağı ve kan ürünlerinin bu hastalara ayrılmasını tarif eder. [[K7 s. 1563]]</p></section>

<section class="wrap blk ders-sec" id="rs01c-vaka"><h2>Vaka kartı · Künt abdominal travma</h2>
<div class="card"><p>Önceden sağlıklı, 22 yaşında, 70 kg erkek bir önceki akşam karnına tekrarlayan tekmeler almış, sabah evde bayılınca annesi onu saat 09.00’da acile getirmiştir. [[K7 s. 1563]] Soluk ve letarjiktir, nabzı 140/dk, kan basıncı 60/34 mmHg’dir ve FAST incelemesinde karında serbest sıvı vardır. [[K7 s. 1563]]</p></div>
${rs01cSekil('vaka','Kanama kontrolüne göre resüsitasyon kararını izleyin','Bu olguda hasar kontrol cerrahisi ve kan bileşenleriyle resüsitasyon aynı anda yürütülür. [[K7 s. 1565–1566]]')}
<h3>İndüksiyondan önce hangi işler eşzamanlı yürür?</h3>
<p>Antekübital bölgeden iki adet 18 G damar yolu açılır, kan grubu ve çapraz karşılaştırma için örnek gönderilir, masif transfüzyon protokolü başlatılır. [[K7 s. 1563–1564]] Hasta acile gelişinden itibaren 16 dakika içinde ameliyathaneye alınır. [[K7 s. 1564]] İndüksiyonla dolaşım çökerse cerrahın hemen kesi yapabilmesi için hazırlıklar önceden tamamlanır. [[K7 s. 1564]]</p>
<ul><li><b>Hipotermiyi önleyin.</b> Hasta örtülene kadar salon olabildiğince sıcak tutulur, çeneden ayak parmaklarına kadar cilt indüksiyon öncesinde veya sırasında ılık solüsyonla hazırlanır. [[K7 s. 1564]]</li>
<li><b>Kanı ve ekibi hazır edin.</b> İndüksiyon öncesi eritrosit ve diğer kan ürünlerinin hazır olması istenir, olguda çapraz karşılaştırma beklenmeden 0 Rh negatif eritrosit salona getirilir. [[K7 s. 1564]] Isıtılmış intravenöz sıvı hızla verilirken standart ASA monitörleri takılır, preoksijenasyon yapılır ve cerrahlar steril olarak hazırlanır. [[K7 s. 1564]]</li>
<li><b>İnsizyonu geciktirmeyin.</b> İnvaziv monitörizasyon kateterleri ve ultrason hazır bulundurulur, arter veya santral ven kateteri için kesi bekletilmez. [[K7 s. 1564]] Yeterli personel varsa steril hazırlanmış ikinci bir ekip üyesi cerrahla aynı anda, gerektiğinde yatak başı ultrason kullanarak damar yollarını yerleştirebilir. [[K7 s. 1564–1565]]</li></ul>
<p>Letarji serebral hipoperfüzyona, beyin travmasına veya intoksikasyona bağlı olabilir. [[K7 s. 1564]] Künt mekanizma nedeniyle ayrıntılı nörolojik değerlendirme yapılana kadar servikal immobilizasyon korunur, dolu mide varsayımıyla hızlı seri indüksiyon ve entübasyon planlanır. [[K7 s. 1564]] Benzodiazepin, opioid ve propofolün sempatik tonusu azaltması bu hastada yaşamı tehdit edebilir. [[K7 s. 1564]]</p>
<p>Bu vakada örtüler yerleştirilmiş, cerrah ve kan hazırken intravenöz 0,4 mg skopolamini hemen intravenöz 100 mg süksinilkolin izler. [[K7 s. 1565]] Servikal omurga eksende sabit tutularak videolaringoskopla tüp geçirilir, konumu doğrulanıp sabitlenince cerrah insizyona başlar. [[K7 s. 1565]] Tam laparotomi sırasında sol subklavyen kateteri ikinci anestezist yerleştirir. [[K7 s. 1565]] Kan cerrahi alandan boşalırken dolaşım çöker, arter hattı henüz yoktur ve ilk masif transfüzyon paketi odaya ulaşır. [[K7 s. 1565]]</p>
<h3>Aktif kanama, hemostaz ve sonrasındaki hipotansiyon</h3>
<ol><li><b>Kanama sürerken.</b> Hasar kontrol cerrahisinin önceliği kanamayı durdurmak, dolaşım toparlanana kadar zaman kazanmak ve batında gastrointestinal kontaminasyonu sınırlamaktır. [[K7 s. 1565]] Cerrah batını tamponlar ve aortaya bası uygular, kitap bu kan kaybına bağlı kollapsta aort basısını en etkili girişim olarak tanımlar ve KPR’nin yarar sağlamadığını belirtir. [[K7 s. 1565–1566]]</li>
<li><b>Kan bileşenlerini birlikte verin.</b> Hasar kontrol resüsitasyonunda tam kanı taklit etmek için eritrosit, taze donmuş plazma ve trombosit üniteleri başlangıçta 1:1:1 oranında verilir. [[K7 s. 1565]] Kristalloidin sınırlanması ve kan ürünlerinin ısıtılması hipotermi, asidoz ve travmaya bağlı koagülopatiyi azaltır, trombosit hariç ürünler büyük hacim verebilen ısıtıcıdan geçirilir. [[K7 s. 1565]] Kan bileşenlerinin genel özellikleri <a href="#/dersler/fizyoloji/73">Transfüzyon</a> dersindedir. [[K7 s. 1565]]</li>
<li><b>Cerrahiye dönüşü izleyin.</b> Aktif hemostaz sırasında sistolik 80–90 mmHg’ye izin verilmesi gelişen pıhtının bozulmasını, kan kaybını ve transfüzyon gereksinimini azaltır. [[K7 s. 1565–1566]] Hızlı infüzyonla soluk sonu CO₂ yükselir, cerrah aortun daha dolgun olduğunu hisseder ve manşonla sistolik basınç 82 mmHg ölçülünce bir tamponu çıkararak eksplorasyona döner. [[K7 s. 1566]] Devam eden instabilite nedeniyle cerrahiye tekrar tekrar ara verilir ve sonunda ultrasonla brakiyal arter hattı yerleştirilir. [[K7 s. 1566]]</li>
<li><b>Oranı test sonucuna göre değiştirin.</b> Tromboelastografi (TEG) veya rotasyonel tromboelastometri (ROTEM) pıhtı oluşumunu işlevsel olarak değerlendirir ve örneklemeden itibaren 5 dakika içinde sonuç verebilir. [[K7 s. 1566]] Pıhtı örüntüsü trombosit, fibrinojen ve plazma seçimine yol gösterir, pıhtı yıkımının saptanması antifibrinolitik tedavi gereğini düşündürür. [[K7 s. 1566]]</li>
<li><b>Kanama kaynağını yeniden sorun.</b> Kan gazında metabolik asidoz, hemoglobin 7,0 g/dL ve işlevsel testte hiperkoagülasyon saptanınca olguda eritrosit, plazma ve trombosit oranı 3:1:1’e değiştirilir. [[K7 s. 1566]] Dalak rüptürü ve böbrek laserasyonundan kanama kontrol edilince anestezist, instabilite tekrarlamadıkça hızlı kan ürünü infüzyonuna gerek kalmadığını ekibe bildirir. [[K7 s. 1566]]</li></ol>
<p><b>Hemostaz sonrası karar.</b> Cerrahlar başka yaralanma ararken sistolik basınç 70 mmHg’ye iner, santral sıcaklık 35,5 °C, baz fazlası −4 mmol ve hemoglobin 10,0 g/dL’dir. [[K7 s. 1567]] Asidoz gerilemiş, TEG örüntüsü ve iyonize kalsiyum normal bulunmuştur. [[K7 s. 1567]] Kitap, kanama cerrahi olarak durduktan sonra transfüzyondan vazopresöre geçiş için tanımlanmış bir eşik vermez. [[K7 s. 1566–1567]]</p>
<p>Önceden sağlıklı bu hastada ek kan ürünlerinin transfüzyonla ilişkili dolaşım yüklenmesi (TACO) riskini artıracağı düşünülerek düşük doz vazopressin ve epinefrin infüzyonları seçilir. [[K7 s. 1567]] Basınç ve kalp hızı normale döner, batın geçici olarak kapatılır ve hasta entübe, sedasyon altında cerrahi yoğun bakıma alınır. [[K7 s. 1567]]</p>
<p><b>Ameliyat sırasında başlayan kanamaya ne taşınabilir?</b> Travmada hipotansiyon sıklıkla bir saatten uzun sürerken cerrahi kanama genellikle hızla tanınır, resüsitasyondan önce derin asidoz gelişmesi daha az beklenir. [[K7 s. 1567]] Ameliyattaki koagülopati daha çok dilüsyonla, travmadaki ise endotel kaynaklı pıhtı yıkımıyla ilişkilidir. [[K7 s. 1567]] Bu nedenle travma yaklaşımının bütünüyle aktarılması desteklenmez. [[K7 s. 1567]]</p>
<p>Kitap hemodinamiyi bozan akut cerrahi kanamada üç ilkeyi korur: kaynak bulunup kontrol edilene kadar daha düşük sistolik basınca izin vermek, kristalloidi sınırlayıp kan ürünlerine öncelik vermek ve bileşenleri TEG veya ROTEM ile yönlendirmek. [[K7 s. 1567]]</p></section>
<section class="wrap blk ders-sec" id="rs01c-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="rs01c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs01c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs01c-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs01c-p2"><h2>Part II · SOE 4 · Resüsitasyon ve acil tıp</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Künt abdominal travmalı hastada FAST pozitif, nabız 140/dk ve kan basıncı 60/34 mmHg. [[K7 s. 1563]] Cerrah kesi için hazırlanırken hangi işleri birlikte yürütürsünüz? Kanama durduktan sonra basınç tekrar düşerse neye göre karar verirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>İndüksiyon öncesi ekibi ve kan ürünlerini hazırlayın, hastayı ısıtın, preoksijenasyon ve standart monitörizasyonu eşzamanlı yürütün. [[K7 s. 1564]]</li>
<li>Servikal immobilizasyonu koruyarak hızlı seri indüksiyon planlayın, dolaşımın sempatik tonusa bağımlılığını hesaba katın ve invaziv hat için kesiyi geciktirmeyin. [[K7 s. 1564–1565]]</li>
<li>Kanama kontrolünü resüsitasyonla eşleştirin, kristalloidi sınırlayın ve eritrosit, plazma, trombosit için başlangıçta 1:1:1 oranını tarif edin. [[K7 s. 1565]]</li>
<li>Aktif hemostazdaki sistolik 80–90 mmHg yaklaşımını ve pıhtılaşma örüntüsüne göre bileşenlerin nasıl değiştirilebileceğini açıklayın. [[K7 s. 1565–1566]]</li>
<li>Kanama durduğunda hemoglobini, asidozun seyrini, işlevsel pıhtılaşma testini ve iyonize kalsiyumu birlikte yorumlayın, ek transfüzyonun dolaşım yükünü tartın. [[K7 s. 1566–1567]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Bir zaman çizgisinde tamponad, 1:1:1 transfüzyon, işlevsel teste göre 3:1:1’e geçiş ve cerrahi hemostazı sıralayın. [[K7 s. 1565–1566]] Son hipotansiyon kararını bu çizgide nereye yerleştirirsiniz? [[K7 s. 1567]]</div>
<div class="note plain"><b>Ek sorular.</b> Bu olguda indüksiyon öncesi neden çapraz karşılaştırma beklenmedi? [[K7 s. 1564]] Ameliyatta yeni başlayan kanamada hangi üç ilke geçerliliğini korur? [[K7 s. 1567]] Aynı kaynaklar kitlesel yaralanmada nasıl önceliklendirilir? [[K7 s. 1562–1563]]</div></section>
<section class="wrap blk ders-sec" id="rs01c-ozet"><h2>Özet</h2><ul class="ozet">
<li>Yanığın derecesi sıvı hesabına girecek alanı belirler, yüzeysel eritemi alana eklemek ilk hacim hedefini şişirir. [[K7 s. 1556–1559]]</li>
<li>Yanık sıvısında başlangıç planını vücut ağırlığı ve yanık alanı, planın uygulanışını idrar çıkışı yönlendirir. [[K7 s. 1557–1558]]</li>
<li>Hipotansiyona ek sıvı vermeden önce nedeni yeniden değerlendirin, özellikle çevresel abdominal yanıkta mesane basıncını izleyin. [[K7 s. 1559]]</li>
<li>Duman inhalasyonunda pulse oksimetre yanıltabilir, hava yolu bulgularını ve ölçülen HbCO’yu birlikte değerlendirin. [[K7 s. 1560–1561]]</li>
<li>Yaşlıda ayakta durma yüksekliğinden düşme bile ağır yaralanmaya yol açabilir, kitlesel olayda ise müdahale önceliğini belirlerken hastanenin kullanılabilir kaynakları da hesaba katılır. [[K7 s. 1562–1563]]</li>
<li>Abdominal travma vakasında kanama kaynağının kontrolü ve pıhtılaşma örüntüsü, resüsitasyonun her aşamasında sonraki kararı değiştirmiştir. [[K7 s. 1565–1567]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="01c"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/resus/01b">← Kesin travma girişimleri, travmatik beyin hasarı ve omurilik yaralanması</a><a href="#/dersler/resus/02a">Sonraki: KPR: hava yolu, solunum ve dolaşım →</a></nav></section>`,
};
