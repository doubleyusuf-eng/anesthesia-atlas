VERI.sorular = VERI.sorular || {};
VERI.sorular['kl22b-1'] = {
  no: 1, kok: 'Blok düzeyi ve organ işlevi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1801–1804]]',
  onermeler: [
    {t:'Motor bloğun üst sınırı genellikle sempatik bloğunkinden daha kraniyaldir.', d:false, n:'Sempatik blok en yukarıya ulaşabilir, motor blok ise genellikle duyu bloğunun birkaç segment altında kalır. [[K7 s. 1801]]'},
    {t:'Yüksek blokta kardiyak hızlandırıcı liflerin iletimi kesilebilir.', d:true, n:'T1–T4 kaynaklı sempatik liflerin blokajı bradikardiye katkıda bulunabilir. [[K7 s. 1802]]'},
    {t:'Yüksek torakal blokta tidal hacmin belirgin azalması olağandır.', d:false, n:'Tidal hacim korunurken zorlu ekspirasyonun zayıflaması vital kapasiteyi bir miktar düşürür. [[K7 s. 1803]]'},
    {t:'Mesane üzerindeki parasempatik denetim lumbosakral bloktan etkilenebilir.', d:true, n:'Lomber ve sakral blok hem sempatik hem parasempatik denetimi kesebilir. [[K7 s. 1804]]'},
    {t:'Fenilefrinin doğrudan etkisi kalp hızını artırmaktır.', d:false, n:'Doğrudan alfa etkisi damar direncini artırır, refleks yanıt bradikardiyi derinleştirebilir. [[K7 s. 1803]]'}
  ]
};
VERI.sorular['kl22b-2'] = {
  no:2, kok:'Hasta seçimi ve ilaç kesintisi', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 1806–1811]]',
  onermeler:[
    {t:'Giriş yerindeki enfeksiyon mutlak kontrendikasyondur.', d:true, n:'Kitap, giriş yerinde enfeksiyonu mutlak, sepsisi göreli kontrendikasyon olarak sınıflar. [[K7 s. 1806]]'},
    {t:'Önceden var olan nörolojik defisit ameliyat öncesi muayenede belgelenmelidir.', d:true, n:'Kitap mevcut defisitlerin ameliyat öncesi nörolojik muayenede ayrıntılı belgelenmesini ister, sonradan kötüleşmeyi bloktan ayırmak güç olabilir. [[K7 s. 1807]]'},
    {t:'Rivaroksaban için güvenli rezidüel anti-Xa eşiği kitapta tanımlanmıştır.', d:false, n:'Önerilen bekleme süresi dolmadan test düşünülebilir, ancak kabul edilebilir aktivite düzeyi belirlenmemiştir. [[K7 s. 1809]]'},
    {t:'Yeni koroner stentte antitrombosit tedavinin kesilmesi akut infarktüse yol açabilir.', d:true, n:'Stent trombozunu akut ST yükselmeli miyokart infarktüsü izleyebilir. [[K7 s. 1811]]'},
    {t:'Dabigatran için önerilen kesinti böbrek işlevinden bağımsızdır.', d:false, n:'Kitap kreatinin klirensi azaldıkça daha uzun kesinti bildirir. [[K7 s. 1809–1810]]'}
  ]
};
VERI.sorular['kl22b-3'] = {
  no:3, kok:'Heparin ve nöroaksiyel kateter', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 1811–1813]]',
  onermeler:[
    {t:'Kanlı epidural girişim cerrahinin mutlaka iptalini gerektirir.', d:false, n:'Sistemik heparin planlanıyorsa risk cerrahla görüşülür ve ameliyat sonrası yakın izlem gerekir. [[K7 s. 1811]]'},
    {t:'Dört günü aşan DMAH kullanımında blok öncesi trombosit sayısı istenir.', d:true, n:'Heparine bağlı trombositopeni düşük molekül ağırlıklı heparinle de görülebilir. [[K7 s. 1812]]'},
    {t:'Günde iki kez DMAH başlanacaksa kateter ilk dozdan önce çıkarılır.', d:true, n:'Bu rejimde ilk doz için hem bloktan hem kateterin çıkarılmasından itibaren gereken süre gözetilir. [[K7 s. 1812]]'},
    {t:'Günde tek doz DMAH rejiminde ikinci doz için ilk dozdan en az 24 saat geçmesi önerilir.', d:true, n:'İlk doz iğne girişinden en erken 12 saat, ikinci doz ilkinden en erken 24 saat sonra verilir. [[K7 s. 1812]]'},
    {t:'Fondaparinuksla profilaksiye ilişkin çalışma koşulları arasında tek iğne geçişi vardır.', d:true, n:'Kitap ayrıca atravmatik blok ve yerinde kateter bırakılmamasını belirtir. [[K7 s. 1812–1813]]'}
  ]
};

// Her dalın kısa yolu SVG'de, klinik koşulları canlı açıklamada görünür.
const KL22B_DALLAR = {
  lif: [
    ['Sempatik', ['Küçük miyelinli B lifi','Sıcaklık duyarlılığı','En kraniyal sınır'], 'Sıcaklık duyarlılığıyla değerlendirilen sempatik blok, ağrı ve hafif dokunmayla belirlenen duyu düzeyinden iki veya daha fazla segment yukarıya ulaşabilir. [[K7 s. 1801]]'],
    ['Duyu', ['Arka kök','Somatik ve visseral afferentler','Ağrı iletiminin kesilmesi'], 'Arka kök liflerindeki iletim kesilince hem vücut duvarından hem iç organlardan gelen ağrılı uyaranların iletimi engellenir. [[K7 s. 1801]]'],
    ['Motor', ['Ön kök','İskelet kasına giden uyarılar','Kas tonusunda kayıp'], 'Motor blok genellikle duyu bloğunun birkaç segment altında kalır, bu nedenle ağrı ve hareket muayeneleri aynı üst sınırı göstermeyebilir. [[K7 s. 1801]]']
  ],
  dolasim: [
    ['Venler', ['T5–L1 vazomotor lifleri','Vissera ve bacaklarda göllenme','Etkin dolaşan hacimde azalma'], 'Kapasitans damarlarının genişlemesi kanı venöz yatakta tutar ve kalp debisi sıklıkla düşer. [[K7 s. 1802]]'],
    ['Arterler', ['Arteriyel dilatasyon','Sistemik dirençte azalma','Blok üstünde kompansasyon'], 'Duyu bloğu alt torakal dermatomlarla sınırlıysa üstteki damarların daralması arteriyel genişlemenin basınca etkisini hafifletebilir. [[K7 s. 1802]]'],
    ['Yüksek blok', ['Sempatik bloğun yükselmesi','T1–T4 hızlandırıcı liflerin bloğu','Bradikardi ve hipotansiyon'], 'Yüksek blok kompansatuvar vazokonstriksiyonu engeller, arteriyel genişleme ve venöz göllenmeye bradikardi eklenirse basınç derinden düşebilir. [[K7 s. 1802]]']
  ],
  organ: [
    ['Solunum', ['Karın kaslarında blok','Zorlu ekspirasyonda zayıflama','Vital kapasitede küçük düşüş'], 'Diyaframın frenik sinir aracılığıyla C3–C5 liflerinden uyarılması, yüksek torakal düzeylerde bile tidal hacmin korunmasını açıklar. [[K7 s. 1803]]'],
    ['Bağırsak', ['Sempatik tonusta azalma','Vagal etkinliğin baskınlaşması','Aktif peristaltizm'], 'Bağırsak küçülüp kasılır, peristaltizm sürer ve genel anesteziye eklenen blok intestinal cerrahide çalışma koşullarını iyileştirebilir. [[K7 s. 1804]]'],
    ['Mesane', ['Lumbosakral blok','Otonom denetimin kaybı','Geçici idrar retansiyonu'], 'Mesane üzerindeki sempatik ve parasempatik denetim kesildiğinde retansiyon blok çözülene kadar sürebilir. [[K7 s. 1804]]'],
    ['Stres yanıtı', ['Cerrahi travma','Somatik ve visseral afferentler','Sistemik nöroendokrin yanıt'], 'Yerel inflamasyona eşlik eden sistemik yanıt, afferent iletim kesi öncesinde bloke edilip blok ameliyat sonrasında sürdürülürse en çok baskılanır. [[K7 s. 1804–1805]]']
  ],
  secim: [
    ['Mutlak', ['Giriş yerinde enfeksiyon','Mutlak kontrendikasyon','Nöroaksiyel blok uygulanmaz'], 'Onam alınamaması, koagülopati veya başka bir kanama diyatezi, ağır hipovolemi ve kafa içi basınç artışı da bu gruptadır. [[K7 s. 1806]]'],
    ['Göreli', ['Önceden var olan defisit','Göreli kontrendikasyon','Muayene ve kişisel risk dengesi'], 'Seçilmiş hastalarda perioperatif yarar nörolojik riske ağır basabilir, mevcut defisitlerin ayrıntılı kaydı değerlendirmeye temel oluşturur. [[K7 s. 1807]]'],
    ['Tartışmalı', ['Giriş yerinde eski sırt cerrahisi','Tartışmalı kontrendikasyon','Hasta ve işlemi birlikte tart'], 'Karmaşık cerrahi, uzun işlem, büyük kan kaybı ve solunumu bozabilecek manevralar da kitabın tartışmalı grubundadır. [[K7 s. 1807]]']
  ],
  oral: [
    ['Rivaroksaban',['Son doz → blok','72 saat kesinti','Kateter çıkışı → ilk doz: 6 saat'], 'Kateter yerindeyken rivaroksaban verilmişse çıkarmadan önce 22–26 saat beklenmesi veya anti-Xa aktivitesinin değerlendirilmesi önerilir. [[K7 s. 1809]]'],
    ['Apiksaban',['Son doz → blok','72 saat kesinti','Kateter çıkışı → ilk doz: 6 saat'], 'Kitap rivaroksabana benzer öneriler verir, ancak ameliyat sonrası yanlışlıkla apiksaban verilirse kateteri çıkarmadan önce 26–30 saat beklenmesini bildirir. [[K7 s. 1809]]'],
    ['Edoksaban',['Son doz → blok','72 saat kesinti','Kateter çıkışı → ilk doz: 6 saat'], 'Kateter yerindeyken edoksaban verilmişse çıkarma için 20–28 saat beklenmesi veya anti-Xa testi yapılması önerilir. [[K7 s. 1809]]'],
    ['Betriksaban',['Son doz → blok','3 gün kesinti','Kateter çıkışı → ilk doz: 5 saat'], 'Kateter yerindeyken betriksaban verilirse çıkarma öncesinde 72 saat beklenmesi önerilir, kreatinin klirensi 30 mL/dk altındaysa blok yapılmamalıdır. [[K7 s. 1809]]']
  ],
  klirens: [
    ['>80',['Kreatinin klirensi >80 mL/dk','Dabigatrana ara ver','Blok öncesi 72 saat'], 'Daha erken girişim düşünülürse trombin zamanı veya ekarin pıhtılaşma zamanı değerlendirilebilir, güvenli kabul edilen dabigatran aktivitesi tanımlanmamıştır. [[K7 s. 1809–1810]]'],
    ['50–79',['Kreatinin klirensi 50–79 mL/dk','Dabigatrana ara ver','Blok öncesi 96 saat'], 'Bu aralıkta kitap, böbrek işlevi daha iyi olan hastadaki 72 saatlik kesintiyi 96 saate uzatır. [[K7 s. 1809–1810]]'],
    ['30–49',['Kreatinin klirensi 30–49 mL/dk','Dabigatrana ara ver','Blok öncesi 120 saat'], 'Kreatinin klirensi 30–49 mL/dk ise bloktan önce önerilen ilaçsız süre 120 saattir. [[K7 s. 1810]]'],
    ['<30',['Kreatinin klirensi <30 mL/dk','Dabigatran kullanımı','Nöroaksiyel anestezi önerilmez'], 'En düşük klirens grubunda kitap, daha uzun bir bekleme süresi vermek yerine nöroaksiyel anesteziden kaçınılmasını önerir. [[K7 s. 1810]]']
  ],
  trombosit: [
    ['İdame',['Tiyenopiridin veya tikagrelor','Kateterin çıkarılması','İdame tedavisine dönüş'], 'Tiklopidin, klopidogrel ve prasugrel için yükleme planlanmıyorsa kateter çıkarılırken tedavi yeniden başlayabilir, tikagrelor için de benzer öneri verilir. [[K7 s. 1811]]'],
    ['Yükleme',['Tiyenopiridin veya tikagrelor','Kateterin çıkarılması','Yükleme için 6 saat bekle'], 'Kateterin çıkarılmasıyla yeniden ilaç verme arasındaki süreyi değiştirirken yükleme dozu gerekip gerekmediğini ayırt edin. [[K7 s. 1811]]'],
    ['Dipiridamol',['İlaç kesintisi → blok: 24 saat','Kateterin çıkarılması','Yeniden başlama: 6 saat sonra'], 'Kitap dipiridamol için bloktan önceki kesintiyi ve kateter çıkarıldıktan sonraki beklemeyi ayrı tanımlar. [[K7 s. 1811]]']
  ],
  heparin: [
    ['Düşük doz SC',['5000 ünite subkutan UFH','Dozdan sonra 4–6 saat','Blok veya kateter çıkarılması'], 'Düşük doz subkutan standart heparin profilaksisi kendi başına blok ya da kateter çıkarılması için kontrendikasyon oluşturmaz. [[K7 s. 1811]]'],
    ['Sistemik',['Önce nöroaksiyel blok','En az 1 saat','Ameliyat sırasında heparin'], 'Ameliyatta sistemik heparin verilecekse blok ile ilaç arasında en az bir saatlik aralık bırakılabilir. [[K7 s. 1811]]'],
    ['İnfüzyon',['Kateter yerindeyken heparin','İnfüzyona ara ver veya sonlandır','Koagülasyonu değerlendir'], 'Epidural kateter takıldıktan sonra başlanan heparin infüzyonunda kateter ancak heparine ara verilip koagülasyon değerlendirildikten sonra çıkarılır. [[K7 s. 1811]]']
  ],
  dmah: [
    ['Günde iki doz',['Blok → ilk doz: en az 12 saat','İlk dozdan önce kateteri çıkar','Çıkarma → doz: en az 4 saat'], 'Günde iki doz planında ameliyat sonrası ilk doz için bloktan geçen süre ile kateterin çıkarılmasından geçen süre birlikte gözetilir. [[K7 s. 1812]]'],
    ['Günde tek doz',['İğne → ilk doz: en az 12 saat','İlk doz → ikinci doz: en az 24 saat','Başka hemostatik ilaç var mı?'], 'Hemostazı etkileyen başka ilaç yoksa günde tek doz rejiminde kateter yerinde kalabilir. [[K7 s. 1812]]'],
    ['Tek dozda çıkarma',['Son DMAH dozu','12 saat sonra kateteri çıkar','Sonraki doz için 4 saat bekle'], 'Kateterin çıkarılmasından önceki 12 saatin başlangıcı son ilaç dozudur, sonraki dozun bekleme süresi ise kateterin çıkarılmasıyla başlar. [[K7 s. 1812]]']
  ],
  hedef: [
    ['Varfarin',['Faktörlerin üretimi','VII, IX, X ve protrombin','Üretimde azalma'], 'Varfarin birden çok faktörün üretimini azaltır, bu nedenle blok öncesi değerlendirmede protrombin zamanı ve INR ele alınır. [[K7 s. 1808–1809]]'],
    ['Anti-Xa',['Faktör Xa','Protrombinden trombin oluşumu','Xa düzeyinde inhibisyon'], 'Şekil fondaparinuks, rivaroksaban ve apiksabanı Xa basamağına yerleştirir, faktör Xa inhibitörlerinin etkisi Xa inhibisyon testleriyle değerlendirilebilir. [[K7 s. 1808–1810]]'],
    ['Heparinler',['Standart heparin veya DMAH','Faktör Xa ve trombin','İki hedefte inhibisyon'], 'Kitabın pıhtılaşma şemasında standart heparin ile düşük molekül ağırlıklı heparinden hem Xa hem trombin basamağına bağlantı vardır. [[K7 s. 1808–1809]]'],
    ['Dabigatran',['Protrombin → trombin','Doğrudan trombin inhibisyonu','Fibrin oluşumu etkilenir'], 'Dabigatran etkin trombini hedef alır, etkisini araştırmada trombin pıhtılaşma zamanı testlerinden yararlanılabilir. [[K7 s. 1809–1810]]']
  ],
  uyanik: [
    ['Erişkin lomber',['Genel anesteziyle birlikte blok','Hareket riski ↔ hasta geri bildirimi','Zamanlama tartışmalı'], 'Derin sedasyon veya anestezi altında lomber epidural ya da spinal ponksiyon uygulayan klinisyenler vardır. [[K7 s. 1815]]'],
    ['Torasik / servikal',['Torasik veya servikal ponksiyon','Olağan dışı durumlar dışında','Uyanık, yanıt verebilen hasta'], 'Uyanık ve yanıt verebilen hastada girişim lehine daha geniş bir görüş birliği vardır, ancak görüşler tümüyle aynı değildir. [[K7 s. 1815]]'],
    ['Çocuk',['Pediatrik nöroaksiyel girişim','Özellikle kaudal veya epidural','Genellikle genel anestezi altında'], 'Küçük çocukta kooperasyonun güçlüğü saf rejyonal tekniği sınırlayabilir, pediatrik kaudal ve epidural bloklar genellikle genel anestezi altında yapılır. [[K7 s. 1807]] [[K7 s. 1815]]']
  ]
};

const KL22B_NAV = [
  ['kok','Kök ve lif'], ['basinc','Dolaşım'], ['organ','Organ yanıtları'], ['secim','Hasta seçimi'],
  ['oral','Oral antikoagülanlar'], ['trombosit','Antitrombositler'], ['heparin','Standart heparin'],
  ['dmah','DMAH'], ['obstetri','Obstetrik karar'], ['uyanik','Uyanıklık'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
function kl22bSekil(ad, baslik) {
  const dallar = KL22B_DALLAR[ad] || [];
  const okuma = dallar.map(([etiket, yol, aciklama]) =>
    `<li><b>${etiket}.</b> ${yol.join(' → ')}. ${aciklama.match(/\[\[.*?\]\]$/)[0]} ${aciklama}</li>`).join('');
  const liste = okuma ? '<ul>'+okuma+'</ul>' : '';
  const tasinacak = ['secim','oral','trombosit','heparin','dmah','uyanik'].includes(ad);
  return `${tasinacak ? liste : ''}<div class="viz kl22b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl22b_${ad}">${tasinacak ? '' : liste}</div><p class="viz-cap" aria-live="polite"></p></div>`;
}
SAYFALAR['dersler/klinik/22b'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 22 · Ders 22b',
  baslik:'Nöroaksiyel blok fizyolojisi, endikasyon–kontrendikasyonlar ve antikoagülan kılavuzları',
  lede:'Ağrı duyusunun kaybolduğu düzey dolaşım yanıtını ne kadar açıklar? Antitrombotik tedavi alan hastada blok, kateterin çıkarılması ve ilacın yeniden başlanması nasıl zamanlanır?',
  html: `<nav class="wrap ders-nav" aria-label="Bu derste">${KL22B_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl22b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl22b-kok"><h2>Tek enjeksiyon, farklı blok düzeyleri</h2>
<p class="intro">En azından blok başlarken başlıca etki yerinin sinir kökü olduğu düşünülür, ancak spinal ve epidural anestezide omurilik içindeki yapılar da etkilenebilir. [[K7 s. 1800]]</p>
${kl22bSekil('lif','Hangi işlevi muayene ediyorsunuz?')}
<p class="viz-foot">Renkli kökler seçilen işlevin tipik blok sınırını gösterir. Segment aralıkları şematiktir. [[K7 s. 1801]]</p>
<ul><li><b>Spinal.</b> Beyin omurilik sıvısına verilen lokal anestezik subaraknoid aralıktaki köklerle doğrudan temas eder, küçük hacim ve dozla yoğun duyu ve motor bloğu sağlanabilir. [[K7 s. 1800–1801]]</li>
<li><b>Epidural ve kaudal.</b> İlaç epidural aralıkta kökleri çevreler, nöroaksiyel blok için daha büyük hacim ve daha fazla ilaç molekülü gerekir. [[K7 s. 1800–1801]] Epidural enjeksiyon için ideal seviye, uyuşturulacak dermatomların orta noktasıdır. [[K7 s. 1801]]</li>
<li><b>Cerrahi koşullar.</b> Arka kökte somatik ve visseral ağrının afferent iletimi, ön kökte motor ve otonom çıkış kesilir. [[K7 s. 1801]] Ağrının kesilmesine iskelet kası tonusunun kaybı eşlik ettiğinde cerrahi için elverişli koşullar oluşur. [[K7 s. 1801]]</li></ul>
<p>Küçük ve miyelinli lifler genellikle büyük ve miyelinsiz liflerden daha kolay bloke olur. [[K7 s. 1801]] Enjeksiyon seviyesinden uzaklaştıkça lokal anestezik derişiminin azalması, lif özellikleriyle birlikte diferansiyel bloğu açıklar. [[K7 s. 1801]] <a href="#/dersler/farmakoloji/11a">Lokal anesteziklerin etki mekanizması</a></p>
<p>Sempatik çıkış torakolomberdir, küçük miyelinli pregangliyonik B lifleri T1–L2’de spinal sinirlerle çıkar ve gangliyonda sinaps yapmadan önce zincirde birçok seviye ilerleyebilir. [[K7 s. 1801–1802]] Parasempatik çıkış kraniyosakraldir ve onuncu kraniyal sinir olan vagus nöroaksiyel bloktan korunur. [[K7 s. 1802]] Organ yanıtını azalan sempatik tonus, karşılıksız kalan parasempatik tonus veya ikisi birlikte belirler. [[K7 s. 1802]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-basinc"><h2>Blok yükselirken kan basıncı neden düşer?</h2>
<p class="intro">Kan basıncındaki düşüş değişkendir, kalp hızı da azalabilir ve her iki etki daha kraniyal dermatomlara yayılan geniş sempatik blokta belirginleşir. [[K7 s. 1802]]</p>
${kl22bSekil('dolasim','Dolaşım yanıtının üç bileşeni')}
<p>T5–L1 kaynaklı sempatik lifler arter ve ven düz kasındaki vazomotor tonusun başlıca belirleyicisidir. [[K7 s. 1802]] Baş yukarı pozisyon ve gebe uterusun vena kavaya basısı venöz göllenmeyi artırarak hipotansiyonu ağırlaştırabilir. [[K7 s. 1802]] Spinal anestezide bazen görülen ani bradikardi, tam kalp bloğu veya kardiyak arresti karşılıksız vagal tonus açıklayabilir. [[K7 s. 1802]]</p>
<h3>Önleme ile tedaviyi ayırın</h3>
<p>Önceden hipovolemisi olmayan sağlıklı hastada blok öncesi 10–20 mL/kg intravenöz sıvı yüklemesi hipotansiyonu güvenilir biçimde önlemez. [[K7 s. 1802]] Üçüncü trimesterde uterusun sola alınması bazı gebelerde venöz dönüşün mekanik engelini azaltır. [[K7 s. 1802]] Bu önlemlere karşın gelişen hipotansiyon gecikmeden tedavi edilmelidir. [[K7 s. 1803]]</p>
${kl22bSekil('konum','Baş aşağı pozisyonda kanın yeniden dağılımı')}
<ul><li><b>Venöz dönüş.</b> Baş aşağı pozisyon ototransfüzyon sağlayabilir, blok çözüldüğünde sıvı yükünü karşılayabilecek kalp ve böbrek işlevi varsa 5–10 mL/kg intravenöz bolus yardımcı olabilir. [[K7 s. 1803]]</li>
<li><b>Kalp hızı.</b> Aşırı veya semptomatik bradikardi atropinle, hipotansiyon vazopresörle tedavi edilir. [[K7 s. 1803]] Fenilefrin doğrudan alfa agonizmasıyla vazokonstriksiyon ve sistemik direnç artışı sağlar, refleks bradikardiyi artırabilir. [[K7 s. 1803]]</li>
<li><b>Ajan seçimi.</b> Efedrin doğrudan ve dolaylı beta etkileriyle hızı ve kontraktiliteyi artırır, dolaylı alfa etkisiyle damarları daraltır. [[K7 s. 1803]] Kitap obstetrik nöroaksiyel hipotansiyonda fenilefrini tercih eder, basıncı düzeltmek için norepinefrin de önerilmiştir. [[K7 s. 1803]]</li>
<li><b>Refleks yanıt.</b> Azalan venöz dönüşe eşlik eden serotonin salımı Bezold–Jarisch refleksini etkiler, bazı araştırmacılar 5-HT antagonisti ondansetronun bu refleksi zayıflatarak hipotansiyonu hafifletebileceğini öne sürmüştür. [[K7 s. 1803]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl22b-organ"><h2>Solunum, sindirim, mesane ve cerrahi stres</h2>
<p class="intro">Yüksek torakal blokta bile tidal hacim korunabilirken karın kaslarının zorlu ekspirasyona katkısı azalır, bu ayrım solunum rezervi sınırlı hastada önem kazanır. [[K7 s. 1803]]</p>
${kl22bSekil('organ','Organı seçerek işlev değişikliğini izleyin')}
<h3>Solunum rezervi sınırlıysa</h3>
<p>Ağır kronik akciğer hastalığında hasta aktif inspirasyon veya ekspirasyon için interkostal ve abdominal kaslara bağımlı olabilir. [[K7 s. 1803]] Yüksek blok bu kasları etkileyerek öksürüğü ve sekresyon temizliğini güçleştirir, bu nedenle blok dikkatle kullanılır, buna karşılık hava yolu girişimi ve pozitif basınçlı ventilasyondan kaçınmak yarar sağlayabilir. [[K7 s. 1803]]</p>
<p>Göbek üstü cerrahide ağır akciğer hastası için tek başına rejyonal anestezi uygun olmayabilir. [[K7 s. 1803]] Aynı hastada özellikle üst batın veya toraks cerrahisinden sonra seyreltik lokal anestezik ve opioid ile torakal epidural analjezi ya da intratekal opioid yararlı olabilir. [[K7 s. 1803–1804]] Yüksek risk grubunda postoperatif torakal epidural analjezinin pnömoniyi ve solunum yetersizliğini azaltabileceğini, oksijenlenmeyi iyileştirip mekanik ventilasyonu kısaltabileceğini düşündüren veriler vardır. [[K7 s. 1804]]</p>
<h3>Batın ve üriner sistem</h3>
<ul><li><b>Bağırsak ve karaciğer.</b> Açık batın cerrahisinden sonra lokal anestezikle epidural analjezi ve sistemik opioidin asgaride tutulması gastrointestinal işlevin dönüşünü hızlandırır. [[K7 s. 1804]] Ortalama arter basıncı düşerse hepatik kan akımı da azalır, bu ilişki nöroaksiyel tekniklere özgü değildir. [[K7 s. 1804]]</li>
<li><b>Böbrek ve mesane.</b> Sistemik basınç normalken otoregülasyon böbrek kan akımını korur, böbrek işlevi çok az etkilenir. [[K7 s. 1804]] İdrar sondası takılmayacaksa cerrahiye yetecek en kısa etkili lokal anestezik ve güvenli en düşük intravenöz sıvı hacmi tercih edilir. [[K7 s. 1804]] Retansiyon öyküsünde blok sonrasında mesane distansiyonu araştırılır. [[K7 s. 1804]] <a href="#/dersler/fizyoloji/71">Miksiyon fizyolojisi</a></li></ul>
<h3>Stres yanıtının kapsamı</h3>
<p>Cerrahi travmayla ACTH, kortizol, epinefrin, norepinefrin ve vazopresin düzeyleri yükselir, renin–anjiyotensin–aldosteron sistemi etkinleşir. [[K7 s. 1804–1805]] İntraoperatif veya postoperatif hipertansiyon, taşikardi, hiperglisemi, protein katabolizması, bağışıklık yanıtında baskılanma ve böbrek işlevinde değişiklik görülebilir. [[K7 s. 1805]]</p>
<p>Nöroaksiyel blok büyük invaziv batın veya toraks cerrahisinde bu yanıtı kısmen, alt ekstremite cerrahisinde bütünüyle baskılayabilir. [[K7 s. 1805]] En güçlü baskılanma için blok kesi öncesinde başlamalı ve ameliyat sonrasında sürmelidir. [[K7 s. 1805]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-secim"><h2>Hangi hasta, hangi cerrahi?</h2>
<p class="intro">Boyun altındaki birçok işlemde nöroaksiyel blok tek başına veya genel anesteziyle birlikte kullanılabilir, ancak cerrahiye uygunluk ve hastanın bilgilendirilmiş onamı gerekir. [[K7 s. 1805]]</p>
${kl22bSekil('secim','Girişim öncesinde sırt muayenesi')}
<p>Birincil anestezi olarak en elverişli alanlar alt batın, kasık, ürogenital sistem, rektum ve alt ekstremite cerrahisidir, lomber omurga cerrahisi de spinal anesteziyle yapılabilir. [[K7 s. 1805]] Gastrektomi gibi üst batın girişimlerinde hastayı rahat ettirecek duyu düzeyine güvenle ulaşmak güç olduğundan bu teknikler daha seyrek seçilir. [[K7 s. 1805]]</p>
<p>Yarar ve riskleri görüşürken hastayı zihinsel olarak hazırlayın ve blok çözülünceye kadar bacak hareketlerinin çok azalabileceğini ya da tümüyle kaybolabileceğini açıklayın. [[K7 s. 1805]] Pnömoperitoneum veya pnömotoraks gibi solunumu etkileyen manevralar ve olağan dışı uzun girişimler genellikle genel anesteziyle yapılır, nöroaksiyel blok eklenebilir. [[K7 s. 1805]]</p>
<ul><li><b>Mutlak.</b> Onam yokluğu, giriş yerinde enfeksiyon, koagülopati veya kanama diyatezi, ağır hipovolemi ve özellikle intrakraniyal kitleyle ilişkili kafa içi basınç artışı bu gruptadır. [[K7 s. 1806]]</li>
<li><b>Göreli.</b> Sepsis, iş birliği kurulamaması, mevcut nörolojik defisit, demiyelinizan lezyon, stenotik kapak hastalığı, sol ventrikül çıkış yolu obstrüksiyonu ve ağır spinal deformite sayılır. [[K7 s. 1806–1807]] Sepsis veya bakteriyemide etkenin epidural ya da subaraknoid aralığa taşınması kuramsal bir risktir. [[K7 s. 1806]]</li>
<li><b>Darlıkta yayılım.</b> Ağır aort veya mitral darlığı ve hipertrofik obstrüktif kardiyomiyopati göreli kontrendikasyonlar arasındadır. [[K7 s. 1806]] Kapak darlığında yakın izlem ve blok seviyesinin kontrolüyle, özellikle eyer bloğu gibi sınırlı dermatomal yayılım yeterliyse güvenli uygulama mümkün olabilir. [[K7 s. 1806]]</li>
<li><b>Tartışmalı.</b> Hedef seviyede geçirilmiş sırt cerrahisi, karmaşık veya uzun ameliyat, büyük kan kaybı ve solunumu bozacak manevralar ayrı değerlendirilir. [[K7 s. 1807]]</li></ul>
<p>Sırtın inspeksiyon ve palpasyonunda skar, skolyoz, deri lezyonu ve spinöz çıkıntıların seçilebilirliğini değerlendirin. [[K7 s. 1806]] Sağlıklı hastada rutin tarama gerekmez, ancak öykü koagülasyon bozukluğunu düşündürüyorsa uygun testler yapılmalıdır. [[K7 s. 1806]]</p>
<p>Mevcut defisit veya demiyelinizan hastalıkta sonradan bildirilen kötüleşmeyi blok komplikasyonundan ya da hastalığın bağımsız alevlenmesinden ayırmak mümkün olmayabilir. [[K7 s. 1807]] Önceden nöropatisi olan 567 hastanın geriye dönük incelemesinde ikisinde yeni veya kötüleşen nöropati görülmüştür, bu görece düşük bir risktir. [[K7 s. 1807]] Araştırmacılar yaralı sinirin ek hasara duyarlı olabileceğini belirtir, bazı klinisyenler bloktan kaçınsa da kişisel yarar–risk dengesi uygulamayı destekleyebilir. [[K7 s. 1807]]</p>
<p>Demans, psikoz veya duygusal dengesizlik gerekli iş birliğini güçleştirebilir, karar kişiye göre verilir. [[K7 s. 1807]] Sedasyonsuz küçük çocukta yalnız rejyonal teknik uygun olmayabilir, çocuklarda genel anesteziye rejyonal blok sık eklenir. [[K7 s. 1807]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-oral"><h2>Oral antikoagülanlar: üç ayrı zaman</h2>
<p class="intro">Kitabın aktardığı ASRA önerilerinde son dozdan bloğa, kateterin çıkarılmasından ilk postoperatif doza ve kateter yerindeyken verilen dozdan çıkarmaya kadar geçen süreler ayrı değerlendirilir. [[K7 s. 1808–1810]]</p>
${kl22bSekil('oral','Faktör Xa inhibitöründe ilacı seçin')}
<details class="kl22b-basvuru"><summary>Kateter yerindeyken yanlışlıkla doz verilirse</summary><p>Bu durumda süreyi planlanan sonraki dozdan geriye doğru saymak yerine verilmiş son dozdan kateterin çıkarılmasına doğru sayın. [[K7 s. 1809–1810]]</p><ul>
<li>Rivaroksabanda 22–26 saat bekleme veya çıkarmadan önce anti-Xa ölçümü önerilir. [[K7 s. 1809]]</li>
<li>Apiksaban için bildirilen bekleme 26–30 saat, edoksaban için 20–28 saattir ve edoksabanda anti-Xa ölçümü de bir seçenektir. [[K7 s. 1809]]</li>
<li>Betriksabanda kateteri çıkarmadan önce 72 saat beklenmesi önerilir, bu süre planlı çıkarmadan sonra tedaviye dönmek için verilen 5 saatten farklıdır. [[K7 s. 1809]]</li>
<li>Dabigatranda yanlışlıkla dozdan çıkarmaya 34–36 saat, planlı çıkarmadan tedaviye dönüşe 6 saat bırakılır. [[K7 s. 1810]]</li></ul></details>
<p>Epidural hematom sıklığı yaklaşık 150.000 epiduralde bir olarak bildirilmiştir, antitrombotik ilaç kullanımı arttıkça bu riske maruz kalan hasta sayısı artar. [[K7 s. 1808]] Olayın seyrekliği klinik araştırmaları güçleştirdiğinden önerilerin çoğu uzman görüşüne ve olgu serilerine dayanır. [[K7 s. 1808]] Buradaki aralıklar kitabın 2022 baskısında aktarılan önerilerdir, kitap uygulamada kılavuzun en son sürümünün incelenmesini ister. [[K7 s. 1808]]</p>
<ul><li><b>Varfarin.</b> Faktör VII, IX, X ve protrombin üretimini azaltır. [[K7 s. 1809]] Haftalar önce kesilmiş olmadıkça blok öncesinde normal protrombin zamanı ve uluslararası normalleştirilmiş oran (INR) genellikle belgelenir. [[K7 s. 1808]]</li>
<li><b>Hedef ve test.</b> Standart heparin ve düşük molekül ağırlıklı heparin (DMAH) faktör Xa ve trombini inhibe eder, rivaroksaban, apiksaban ve fondaparinuksun etkisi faktör Xa üzerindedir. [[K7 s. 1809]] Xa inhibisyonu anti-Xa testiyle, doğrudan trombin inhibitörü dabigatranın etkisi trombin pıhtılaşma zamanı testleriyle değerlendirilebilir. [[K7 s. 1809–1810]]</li>
<li><b>Erken girişim.</b> Rivaroksaban kesileli 72 saat olmadan blok düşünülüyorsa anti-Xa aktivitesi ölçülebilir, ancak kabul edilebilir bir aktivite eşiği tanımlanmamıştır. [[K7 s. 1809]]</li>
<li><b>Tedavi kesintisi.</b> Antitrombosit veya antitrombotik ilacı kesmeden önce hastanın tedavisini yürüten hekimlerle görüşülür, oral antikoagülasyona ara verilirken tromboz riski yüksekse heparinle köprüleme düşünülebilir. [[K7 s. 1808–1810]]</li></ul>
${kl22bSekil('hedef','Pıhtılaşma sırasında ilacın etki yerini bulun')}
<p>Kitabın şemasında faktör XII, prekallikrein ve yüksek molekül ağırlıklı kininojen ile başlayan yol ve doku faktörü–VII yolu faktör X düzeyinde birleşir. [[K7 s. 1808–1809]] İlk yolda XI, IX ve VIII gösterilir, ortak yolda protrombinden trombin ve fibrinojenden fibrin oluşumu, fibrinin plazminle yıkımı ve D-dimer yer alır. [[K7 s. 1808]] <a href="#/dersler/fizyoloji/72">Hemostaz fizyolojisi</a></p>
<h3>Dabigatran ve böbrek işlevi</h3>
<p>Dabigatran böbrek işlevine bağımlı olduğundan öneriler hastanın durumuna göre (böbrek işlevinin güvenilir biçimde belirlenmesi, 65 yaşın aşılmaması, hipertansiyon ve antitrombosit kullanımı olmaması) ayarlanabilir. [[K7 s. 1809]]</p>
${kl22bSekil('klirens','Kreatinin klirensine göre blok öncesi kesinti')}
<p>Kateter dabigatran yeniden başlanmadan 6 saat önce çıkarılır, yerinde kateter varken doz verilmişse çıkarma öncesinde 34–36 saat beklenir. [[K7 s. 1810]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-trombosit"><h2>Antitrombosit tedavi ve stent trombozu riski</h2>
<p class="intro">Normal koagülasyon profiline sahip, pıhtılaşmayı etkileyen başka ilaç almayan hastada tek başına aspirin veya diğer NSAİİ’ler blok ya da epidural kateter çıkarılmasına bağlı spinal hematom riskini artırmaz. [[K7 s. 1810]]</p>
${kl22bSekil('trombosit','Kateter çıkarılırken hangi tedaviye dönülecek?')}
<p>Daha güçlü antitrombositlerin etkisi geçip trombosit işlevi toparlanana kadar nöroaksiyel girişimden genellikle kaçınılır, bekleme süresi ajana göre değişir. [[K7 s. 1810]]</p>
<table class="kl22b-tablo"><caption>Kitapta bildirilen blok öncesi kesinti</caption><thead><tr><th scope="col">Ajan</th><th scope="col">Son dozdan itibaren</th></tr></thead><tbody>
<tr><th scope="row">Tiklopidin</th><td>10 gün [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Klopidogrel</th><td>5–7 gün [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Prasugrel</th><td>7–10 gün [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Tikagrelor</th><td>5–7 gün [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Absiksimab</th><td>24–48 saat [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Eptifibatid</th><td>4–8 saat [[K7 s. 1810]]</td></tr>
<tr><th scope="row">Dipiridamol</th><td>24 saat [[K7 s. 1811]]</td></tr></tbody></table>
<p>Klopidogrel ve prasugrelin metabolitleri P2Y12 reseptörünü bloke ederek agregasyonu engeller, tikagrelor aynı reseptörü doğrudan inhibe eder. [[K7 s. 1810–1811]] Prasugrel ve tikagrelor trombositleri klopidogrelden daha güçlü inhibe eder. [[K7 s. 1811]]</p>
<p>Yakın zamanda koroner stent takılan hastada ilacı kesmek stent trombozu ve akut ST yükselmeli miyokart infarktüsüyle sonuçlanabilir. [[K7 s. 1811]] Bu nedenle nöroaksiyel tekniğin yararı ve tedavi kesintisinin riski hasta ve tedaviyi yürüten hekimlerle birlikte tartılmalıdır. [[K7 s. 1811]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-heparin"><h2>Standart heparin: doz, yol ve kateter</h2>
<p class="intro">Fraksiyone olmayan heparinde (UFH) subkutan profilaksiyi, ameliyatta verilecek sistemik heparini ve başlamış intravenöz tedaviyi birbirinden ayırın. [[K7 s. 1811]]</p>
${kl22bSekil('heparin','Standart heparinin kullanım yolunu seçin')}
<ul><li><b>Profilaksi.</b> Subkutan 5000 ünite verildikten 4–6 saat sonra blok veya kateter çıkarılması önerilir, daha yüksek subkutan profilaksi dozlarında ek gecikme gerekir. [[K7 s. 1811]]</li>
<li><b>Sistemik heparin planı.</b> Kanlı spinal veya epidural kateter yerleştirilmesi ameliyatın mutlaka iptalini gerektirmez, risk cerrahla görüşülmeli ve hasta ameliyat sonrasında dikkatle izlenmelidir. [[K7 s. 1811]] Kateter çıkarılmadan koagülasyon değerlendirilir, kitap sistemik heparin dozu ile çıkarma arasını dozdan 1 saat önce veya dozdan 2–4 saat sonra olarak verir. [[K7 s. 1811]]</li>
<li><b>Tedavi dozu.</b> Terapötik intravenöz heparin alan ve parsiyel tromboplastin zamanı uzamış hastada nöroaksiyel anesteziden kaçınılmalıdır. [[K7 s. 1811]]</li>
<li><b>Kalp cerrahisi.</b> Bu girişimlerin gerektirdiği antikoagülasyonda spinal hematom riski belirsizdir, yazarlar pompasız koroner baypas sonrası epidural analjeziyi beklenen yararın ağır bastığı seyrek durumlarla sınırlar. [[K7 s. 1811]]</li></ul>
<p>Semptomatik epidural hematomun hızla tanınması ve boşaltılması nörolojik işlevin korunma olasılığını artırır. [[K7 s. 1811–1812]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-dmah"><h2>DMAH: günde bir ve iki dozun farkı</h2>
<p class="intro">DMAH ile postoperatif ilk dozun zamanını hesaplarken uygulama sıklığını ve kateterin yerinde olup olmadığını birlikte değerlendirin. [[K7 s. 1812]]</p>
${kl22bSekil('dmah','Ameliyat sonrası doz planını izleyin')}
<p>ABD’de enoksaparin 1993’te kullanılmaya başlandıktan sonra nöroaksiyel anesteziyle ilişkili spinal hematomlar bildirildi. [[K7 s. 1812]] Olguların çoğunda ilaç ameliyat sırasında veya erken postoperatif dönemde verilmişti, bazı hastalar eşzamanlı antitrombosit alıyordu. [[K7 s. 1812]]</p>
<ul><li><b>Bloktan önce.</b> DMAH kullanımı 4 günü aşmışsa heparine bağlı trombositopeni olasılığı nedeniyle trombosit sayısı istenir. [[K7 s. 1812]] Olağan dozdan sonra blok için 12 saat, yüksek dozda ise 24 saat beklenir, yüksek doza örnek 12 saatte bir 1 mg/kg enoksaparindir. [[K7 s. 1812]] Yüksek doz alan ileri yaştaki veya böbrek işlevi azalmış hastada anti-Xa aktivitesi kontrol edilmelidir. [[K7 s. 1812]]</li>
<li><b>Kanlı girişim.</b> Cerrahla görüşerek DMAH tedavisinin 24 saat ertelenmesi önerilir. [[K7 s. 1812]]</li>
<li><b>Fondaparinuks.</b> Nöroaksiyel anestezide bu anti-Xa ajanıyla profilaksi ancak çalışmalardaki koşullar sağlanıyorsa önerilir: iğne tek geçişte ilerlemeli, blok atravmatik olmalı ve yerinde kateter bırakılmamalıdır. [[K7 s. 1812–1813]] Koşullar sağlanamıyorsa başka bir tromboprofilaksi yöntemi düşünülür. [[K7 s. 1813]]</li>
<li><b>Fibrinoliz.</b> Fibrinolitik veya trombolitik tedavi almış hastada nöroaksiyel anestezi uygulanmamalıdır. [[K7 s. 1813]]</li></ul>
<p>Yazarlar koagülasyonu etkileyen ilaçların perioperatif yönetiminde ASRA Coags Regional uygulamasından yararlanılmasını ve ilaç seçenekleri arttıkça kuruluşların güncel önerilerinin izlenmesini önerir. [[K7 s. 1813–1814]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-obstetri"><h2>Obstetride ivedi veya acil girişim</h2>
<p class="intro">SOAP karar desteği gebe veya postpartum hastada normal böbrek işlevi, 40 kg üzerinde vücut ağırlığı ve başka nöroaksiyel kontrendikasyon bulunmadığı varsayımıyla kullanılır. [[K7 s. 1813–1814]]</p>
${kl22bSekil('soap','Doz grubu, son doz ve koagülasyona göre karar')}
<p>UFH’de koagülasyon ölçütü, aPTT’nin normal aralıkta olması veya anti-Xa aktivitesinin saptanmamasıdır. [[K7 s. 1813]] Aşağıdaki süreler son subkutan dozdan itibaren sayılır ve kitabın iki ayrı obstetrik şemasına aittir. [[K7 s. 1813–1814]]</p>
<h3>Standart heparin dalları</h3>
<ul><li><b>Düşük doz.</b> Günde iki veya üç kez 5000 ünite alan hastada son dozun üzerinden 4–6 saatten fazla geçtiyse nöroaksiyel girişim riski muhtemelen düşüktür. [[K7 s. 1813]] Daha erken başvuruda koagülasyon ölçütü karşılanıyorsa aynı sonuca varılır, karşılandığı gösterilemiyorsa zor hava yolu, genel anestezi ve spinal epidural hematom riskleri karşılaştırılır. [[K7 s. 1813]]</li>
<li><b>Orta doz.</b> Günde iki kez 7500–10.000 ünite, günlük toplam en fazla 20.000 ünite için zaman sınırı 12 saattir. [[K7 s. 1813]] En az 12 saat geçmişse ve koagülasyon ölçütü karşılanıyorsa risk muhtemelen düşüktür, ölçüt gösterilemiyorsa karar aciliyet, komorbiditeler ve hava yolu riskine bağlıdır. [[K7 s. 1813]] Henüz 12 saat dolmamışsa olumlu testte bireysel riskler tartılır, olumlu test yoksa artmış hematom olasılığı nedeniyle girişimden kaçınma düşünülür. [[K7 s. 1813]]</li>
<li><b>Yüksek doz.</b> Şemada tek dozun 10.000 üniteyi, günlük toplamın 20.000 üniteyi aşması belirtilir. [[K7 s. 1813]] En az 24 saat geçmiş ve koagülasyon ölçütü karşılanmışsa risk muhtemelen düşüktür, aksi test durumunda girişimden kaçınma düşünülür. [[K7 s. 1813]] Süre 24 saatten kısaysa değerlendirmeyi yönlendirecek veri çok azdır, artmış hematom riski nedeniyle girişimi yapmama seçeneği düşünülür. [[K7 s. 1813]]</li></ul>
<h3>Düşük molekül ağırlıklı heparin dalları</h3>
<ul><li><b>Düşük doz örnekleri.</b> Subkutan enoksaparin günde bir kez en fazla 40 mg veya günde iki kez 30 mg, dalteparin günde bir kez 5000 ünitedir. [[K7 s. 1814]] Son dozun üzerinden en az 12 saat geçtiyse girişim riski muhtemelen düşüktür. [[K7 s. 1814]]</li>
<li><b>Yüksek doz örnekleri.</b> Subkutan enoksaparin günde iki kez 1 mg/kg veya günde bir kez 1,5 mg/kg, dalteparin günde iki kez 120 ünite/kg veya günde bir kez 200 ünite/kg olarak verilir. [[K7 s. 1814]] Yüksek dozda en az 24 saat geçtiyse risk muhtemelen düşüktür. [[K7 s. 1814]] Düşük veya yüksek dozda ilgili süre dolmadıysa girişimden kaçınma düşünülür ve olası hematom riski genel anestezi riskiyle tartılır. [[K7 s. 1814]]</li>
<li><b>Orta doz.</b> Kitapta örnek olarak günde bir kez 40 mg’ı aşan enoksaparin ve günde bir kez 5000 üniteyi aşan dalteparin yer alır, iki dozlu şemada sırasıyla 1 mg/kg ve 120 ünite/kg altındaki dozlar anılır. [[K7 s. 1814]] Bu grupta 12–24 saat arasında belirli bir gecikme önermek için yayımlanmış veri yetersizdir. [[K7 s. 1814]]</li></ul>
<div class="note"><b>Atlas notu.</b> Kitabın orta doz kutusu düşük ve yüksek doz kutularındaki enoksaparin dozlarını (günde iki kez 30 mg, günde bir kez 1,5 mg/kg) yineler ve dalteparin için 200 yerine 2000 ünite/kg yazar. [[K7 s. 1814]] SOAP uzlaşısının özgününde orta doz, düşük doz üstü ve yüksek doz altı aralıktır: enoksaparin günde bir kez >40 mg veya günde iki kez >30 mg ama günde iki kez <1 mg/kg ya da günde bir kez <1,5 mg/kg; dalteparin günde bir kez >5000 ünite ama günde iki kez <120 ünite/kg ya da günde bir kez <200 ünite/kg.</div>
<details class="kl22b-basvuru"><summary>Karar ağacındaki üç sonuç nasıl okunur?</summary>
<ul><li><b>Risk muhtemelen düşük.</b> Süre ve gerekiyorsa koagülasyon sonucu ilgili dalın ölçütlerini karşılar, değerlendirme şemanın hasta seçimiyle ilgili varsayımlarına dayanır. [[K7 s. 1813–1814]]</li>
<li><b>Riskleri tart.</b> Özellikle orta doz UFH’de yalnızca testin uygun çıkması yeterli olmayabilir, son doz zamanı aynı test sonucuyla hangi dala gidileceğini değiştirir. [[K7 s. 1813]]</li>
<li><b>Girişimden kaçınmayı düşün.</b> Artmış olabilecek spinal epidural hematom riski kararı etkiler, DMAH şemasında bu risk genel anestezinin riskiyle birlikte ele alınır. [[K7 s. 1813–1814]]</li></ul></details>
<p>SOAP uzlaşısı hukuki bir bakım standardı tanımlamaz, her hastanın koşullarını gözeten sorumlu hekimin klinik değerlendirmesi esastır. [[K7 s. 1814]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-uyanik"><h2>Blok sırasında hasta uyanık mı olmalı?</h2>
<p class="intro">Genel anesteziye eklenecek lomber bloğun indüksiyondan önce mi sonra mı uygulanacağı tartışmalıdır. [[K7 s. 1815]]</p>
${kl22bSekil('uyanik','Girişim bölgesi ve hastanın geri bildirimi')}
<p>Uyutma lehindeki gerekçeler, seçim sunulsa çoğu hastanın uykuyu tercih etmesi ve yaralanmaya yol açabilecek ani hareket olasılığının azalmasıdır. [[K7 s. 1815]] Uyanık hasta ise paresteziyi ve enjeksiyon ağrısını bildirebilir, her iki belirti de postoperatif nörolojik defisitlerle ilişkilendirilmiştir. [[K7 s. 1815]]</p></section>

<section class="wrap blk ders-sec" id="kl22b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl22b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl22b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Tromboprofilaksi alan bir gebede ivedi nöroaksiyel girişim düşünülüyor. Son doz bilgisini nasıl kullanırsınız? Blok sonrası hipotansiyon ve bradikardi gelişirse yaklaşımınız nasıl değişir? [[K7 s. 1802–1803]] [[K7 s. 1813–1814]]</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Onamı, giriş yerini, volüm durumunu, kanama diyatezini ve kafa içi basınç artışını değerlendirin. [[K7 s. 1806]]</li>
<li>UFH ile DMAH’yi ayırın, doz grubunu ve son doz saatini öğrenin, böbrek işlevi, vücut ağırlığı ve ek kontrendikasyonlar bakımından SOAP varsayımlarını kontrol edin. [[K7 s. 1813–1814]]</li>
<li>UFH dalında gerektiğinde aPTT veya anti-Xa sonucunu karara katın, belirsizlikte aciliyeti, komorbiditeleri, zor hava yolu ve hematom risklerini tartın. [[K7 s. 1813]]</li>
<li>Blok sonrasında venöz göllenme ve arteriyel dilatasyonu, yüksek blokta kardiyak hızlandırıcı liflerin etkilenmesini ve gebe uterusun venöz dönüşe etkisini açıklayın. [[K7 s. 1802]]</li>
<li>Üçüncü trimesterde uterusu sola alın, hipotansiyonu gecikmeden tedavi edin, kitapta obstetrik hasta için tercih edilen fenilefrini ve belirgin ya da semptomatik bradikardide atropini gerekçelendirin. [[K7 s. 1802–1803]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Orta doz subkutan UFH dalını çizin, 12 saat sınırının iki tarafında koagülasyon sonucunun kararı nasıl değiştirdiğini gösterin. [[K7 s. 1813]]</div>
<div class="note plain"><b>Ek sorular.</b> Günde tek doz DMAH alan hastada kateteri ne zaman çıkarırsınız? [[K7 s. 1812]] Yakın zamanda takılmış koroner stent ilaç kesintisi kararını nasıl etkiler? [[K7 s. 1811]] Uyanık hastanın hangi iki bildirimi girişim sırasında önemlidir? [[K7 s. 1815]]</div></section>
<section class="wrap blk ders-sec" id="kl22b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Duyu düzeyi sempatik bloğun üst sınırını göstermez, motor blok genellikle daha aşağıda kalır. [[K7 s. 1801]]</li>
<li>Göllenme ve azalan damar direncine yüksek blokta bradikardi eklenebilir, ağır hipotansiyon gecikmeden tedavi edilir. [[K7 s. 1802–1803]]</li>
<li>Onam, koagülasyon, giriş yeri, volüm durumu ve kafa içi basıncı hasta seçiminin merkezindedir. [[K7 s. 1806]]</li>
<li>Antitrombotik tedavide ilaç ve doz kadar son dozun, girişimin ve kateterin çıkarılmasının birbirine göre zamanı önemlidir. [[K7 s. 1809–1812]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="22b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/22a">← Nöroaksiyel blokların rolü ve vertebral kanal–omurilik anatomisi</a><a href="#/dersler/klinik/22c">Sonraki: Nöroaksiyel teknikler ve spinal anestezi →</a></nav></section>`
};

