VERI.sorular = VERI.sorular || {};
VERI.sorular['kl26-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Perioperatif hipotermi ve titreme', kaynak: '[[K7 s. 2293–2296]]',
  onermeler: [
    {t:'İndüksiyondan sonraki ilk saatte sıcaklık düşüşünü esas olarak çevreye ısı kaybı açıklar.', d:false, n:'İlk saatte baskın mekanizma vazodilatasyonla ısının çekirdekten periferik dokulara geçmesidir. [[K7 s. 2293]]'},
    {t:'Ön ısıtma, çekirdek ile perifer arasındaki sıcaklık farkını küçültür.', d:true, n:'Yarım saatlik basınçlı sıcak hava uygulaması bu farkı azaltarak ilk evredeki düşüşü sınırlar. [[K7 s. 2295]]'},
    {t:'Spinal anestezi titreme eşiğini yükseltir.', d:false, n:'Spinal ve epidural anestezi titreme eşiğini düşürür ve soğuğa vazokonstriktör yanıtı azaltır. [[K7 s. 2295]]'},
    {t:'Şiddetli postoperatif titreme oksijen tüketimini beş katına kadar çıkarabilir.', d:true, n:'Bu sırada arteriyel oksijen satürasyonu düşebilir ve miyokart iskemisi riski artabilir. [[K7 s. 2296]]'},
    {t:'Hipotermi hemoglobin–oksijen ayrışma eğrisini sağa kaydırır.', d:false, n:'Hipotermide eğri sola kayar. [[K7 s. 2293]]'}
  ]
};
VERI.sorular['kl26-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Malign hipertermi atağını tanıma', kaynak: '[[K7 s. 2297–2304]]',
  onermeler: [
    {t:'Halojenli bir anestezik tek başına atağı tetikleyebilir.', d:true, n:'Kitapta ele alınan son on yıldaki olguların yaklaşık yarısında tek tetikleyici volatil anesteziktir. [[K7 s. 2297]]'},
    {t:'Ventilasyon değişmeden soluk sonu karbondioksitin iki katına çıkması erken bir ipucudur.', d:true, n:'Beklenmeyen iki veya üç kat artış erken ve duyarlı bir bulgudur. [[K7 s. 2299]]'},
    {t:'Yaygın kas rijiditesinin bulunması tanı için zorunludur.', d:false, n:'Yaygın rijidite bazı ataklarda görülmez. [[K7 s. 2298]]'},
    {t:'Kontraktür testinde yalancı negatiflik sıfıra yakındır.', d:true, n:'Taze canlı kasla yapılan testte yalancı pozitiflik %10–20 olabilirken yalancı negatiflik sıfıra yakındır. [[K7 s. 2304]]'},
    {t:'Bazal kreatin kinaz yüksekliği tek başına yatkınlığı doğrular.', d:false, n:'Risk altındakilerin %50–70’inde bazal değer sürekli yüksek olabilir, ancak tanı koydurmaz. [[K7 s. 2304]]'}
  ]
};
VERI.sorular['kl26-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'Dantrolen ve tetikleyicisiz anestezi', kaynak: '[[K7 s. 2301–2307]]',
  onermeler: [
    {t:'Dantrolenin etkili yarı ömrü yaklaşık 24 saattir.', d:false, n:'Etkili yarı ömrü yaklaşık 6 saattir. [[K7 s. 2301]]'},
    {t:'Dantrolenle birlikte kalsiyum kanal blokeri vermek önerilir.', d:false, n:'Birlikte kullanım hiperkalemiyi kolaylaştırabileceği için kalsiyum kanal blokerlerinden kaçınılır. [[K7 s. 2303]]'},
    {t:'İlk atağın kontrolünden sonraki 24 saatte nüks görülebilir.', d:true, n:'Nüksü önlemek için 24–48 saat süreyle her 6 saatte bir 1 mg/kg intravenöz dantrolen önerilir. [[K7 s. 2302]]'},
    {t:'Tetikleyicisiz anestezi planlanan yatkın hastaya profilaktik dantrolen verilmelidir.', d:false, n:'Tetikleyicisiz teknik kullanıldığında intravenöz dantrolen profilaksisi uygun görülmez. [[K7 s. 2307]]'},
    {t:'Malign hipertermiye yatkın hastada lokal anesteziklerden kaçınılır.', d:false, n:'Kitap tüm lokal anestezikleri bu hastalar için güvenli kabul eder. [[K7 s. 2307]]'}
  ]
};

const KL26_NAV = [
  ['isi','Sıcaklık eğrisi'], ['isitma','Isıtma ve titreme'], ['kas','Kas metabolizması'],
  ['bulgu','Atağı tanıma'], ['kriz','İlk müdahale'], ['tani','Trismus ve testler'],
  ['ayrim','Ayırıcı tanı'], ['hazirlik','Güvenli anestezi'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
// Adım metinleri hem etkileşimli görünümde hem şekil yüklenmeden okunabilir.
const KL26_OKUMA = {
  isi: [
    ['İlk saat','Eğrinin dik inen bölümünde çekirdeğin 1–2 °C soğuması, başlıca sıcak gövde ile daha soğuk ekstremiteler arasındaki ısı alışverişini yansıtır. [[K7 s. 2293]]'],
    ['Sonraki 3–4 saat','Bu bölümde eğim azalır. [[K7 s. 2293]] Çekirdek sıcaklık düşmeye devam ederken baskın etken çevreye ısı kaybıdır, bu nedenle hastayı ve verilen sıvıları ısıtmak bu evreyi hedefler. [[K7 s. 2293–2295]]'],
    ['Plato','Yatay bölümde ısı alışverişi sürer. [[K7 s. 2293]] Hastanın metabolizmayla ürettiği ısı, çevreye verdiği ısıyı karşıladığı için çekirdek sıcaklık artık daha fazla düşmez. [[K7 s. 2293]]']
  ],
  isitma: [
    ['Isıtıcı ünite','Ameliyat sonrası hipotermide varsa basınçlı sıcak hava cihazı kullanılır, cihaz bulunmadığında ısıtıcı battaniye veya lamba ile vücut sıcaklığı normale getirilebilir. [[K7 s. 2291]][[K7 s. 2296]]'],
    ['Sıcak hava battaniyesi','İndüksiyondan önce yarım saat konvektif ısıtma, perifer ile çekirdek arasındaki sıcaklık farkını küçültür ve anestezinin ilk evresindeki çekirdek sıcaklık düşüşünü sınırlar. [[K7 s. 2295]]']
  ],
  kas: [
    ['Kanal','RyR1, iskelet kasında depolarizasyona katılan kalsiyum kanalıdır. [[K7 s. 2298]] Tetikleyici ajana maruziyet duyarlı kasta sarkoplazmik retikulumdan aniden kalsiyum salınmasına yol açabilir. [[K7 s. 2297]]'],
    ['Kasılma','Kalsiyum hücre içinde denetimsiz biçimde arttığında troponinin kasılma üzerindeki engelleyici etkisi kalkar, kasın kasılı kalmasıyla birlikte ATPaz etkinliği belirgin biçimde artar. [[K7 s. 2297]]'],
    ['Metabolizma','Kasın oksijen gereksinimi ve karbondioksit üretimi hızla yükselir. [[K7 s. 2297]] Hipermetabolizmanın ağır laktik asidoz ve ısı üretimi olarak görülen iki sonucu aynı kas sürecinden doğar. [[K7 s. 2297]]']
  ],
  bulgu: [
    ['Kapnografi','Ventilasyon değişmediyse soluk sonu CO₂’nin iki ya da üç katına çıkması üretim artışını düşündürür. [[K7 s. 2299]] Hasta spontan soluyorsa artan CO₂ yükü takipne olarak da kendini gösterebilir. [[K7 s. 2298]]'],
    ['Hemodinami','Erken hipertansiyon ve taşiaritmi sempatik aşırı etkinliği yansıtır. [[K7 s. 2298]] Hastanın basıncı başlangıçta yüksek olsa bile kısa süre sonra hipotansiyon ve kalp işlevinde baskılanma görülebilir. [[K7 s. 2298]]'],
    ['Kas hasarı','Koyu idrar miyoglobinüriye işaret edebilir. [[K7 s. 2298]] CK tepe değeri çoğu zaman anesteziden 12–18 saat sonra ölçülür, 20.000 IU/L üzerindeki değer MH şüphesini güçlendirir. [[K7 s. 2299]]']
  ],
  kriz: [
    ['Atak şüphesi','Tetikleyicilerin kesilmesi, yardım çağrılması ve dantrolenin hazırlanması ilk müdahaleye aittir. [[K7 s. 2300]] Hasta %100 oksijenle hiperventile edilir ve intravenöz dantrolen gecikmeden uygulanır. [[K7 s. 2301]]'],
    ['Süren asidoz','Dantrolenden sonra asit–baz dengesi çoğu hastada hızla düzelir. [[K7 s. 2302]] Metabolik asidoz sürüyorsa intravenöz bikarbonat kullanılırken hiperkarbinin daha da ağırlaşacağı hesaba katılır. [[K7 s. 2302]]'],
    ['Ağır hiperkalemi','Erişkinde ağır hiperkalemi için 25–50 g intravenöz dekstroza 10–20 ünite intravenöz regüler insülin eşlik eder. [[K7 s. 2301]] Glukoz ve insüline ek olarak diürez sağlanır. [[K7 s. 2302]]'],
    ['Ateş','Ateş görüldüğünde yüzey soğutmasına hemen geçilir, mide ve ameliyatta açılmış vücut boşlukları buzlu salinle yıkanır. [[K7 s. 2303]] Diğer yöntemler sonuç vermezse hipotermik baypas düşünülebilir. [[K7 s. 2303]]'],
    ['Atak kontrolü','İlk belirtilerin düzelmesi nüks olasılığını ortadan kaldırmaz. [[K7 s. 2302]] Dantrolen idamesinde her 6 saatte bir 1 mg/kg intravenöz doz uygulanması ve bunun 24–48 saat sürdürülmesi önerilir. [[K7 s. 2302]]']
  ],
  doz: [
    ['İlk uygulama','Kriz düşünülür düşünülmez ilk intravenöz doz 2,5 mg/kg olarak verilir. [[K7 s. 2301]] Tek uygulamada verilen miktarla, atak boyunca verilen dozların toplamını ayrı izleyin. [[K7 s. 2301]]'],
    ['Atak sürüyor','Atak sonlanmadıysa ilk uygulamadan 5 dakika sonra aynı miktar yeniden verilir, böylece iki uygulamanın toplamı 5 mg/kg olur. [[K7 s. 2301]]'],
    ['Sonraki değerlendirme','Atak hâlâ sürüyorsa 5 dakikalık aralıkla yinelenen üçüncü uygulama toplamı 7,5 mg/kg’a çıkarır. [[K7 s. 2301]] Atak kontrol altına alınmışsa akut tekrar dozları yerine nüksü önleme şeması kullanılır. [[K7 s. 2301–2302]]'],
    ['Kitaptaki üst sınır','Dört eşit akut doz verildiğinde toplam 10 mg/kg’a ulaşılır, kitaptaki üst sınır bu toplam miktar için belirtilmiştir. [[K7 s. 2301]] İdame dozunun büyüklüğü ve uygulama aralığı akut tedaviden farklıdır. [[K7 s. 2302]]']
  ],
  trismus: [
    ['Çene gevşemedi','Kas gevşeticinin dozu ve uygulanmasından sonra geçen süre değerlendirilir. [[K7 s. 2303]] Tam gevşeme için süre veya doz yetersizse bu durum gerçek masseter spazmından ayrılmalıdır. [[K7 s. 2303]]'],
    ['İzole spazm','Gerçek masseter spazmı tek bulguysa hasta MH’ye yatkın olabilir. [[K7 s. 2300]] Çoğu anestezist cerrahiyi tetikleyicisiz ajanlarla sürdürür, sonradan yüksek bulunan CK altta yatan bir miyopatiyi düşündürebilir. [[K7 s. 2303]]'],
    ['Ek bulgu','Spazma açıklanamayan hiperkarbi veya taşikardi eklenmesi MH olasılığını artırır. [[K7 s. 2298]] Atak düşünülüyorsa tetikleyiciler kesilir, yardım çağrılır ve hemen intravenöz dantrolen verilir. [[K7 s. 2300–2301]]']
  ],
  ayrim: [
    ['İnsüflasyon','Laparoskopik CO₂ insüflasyonu sırasında soluk sonu CO₂ ve kalp hızı birlikte yükselebilir. [[K7 s. 2304]] Belirgin metabolik asidoz ve venöz desatürasyon MH lehine ağırlık taşır. [[K7 s. 2304]]'],
    ['Tiroid fırtınası','Hipertiroidi zemininde genellikle postoperatif dönemde ortaya çıkan yüksek ateş ve taşiaritmiye bakın. [[K7 s. 2304]] Atriyal fibrilasyon ve hipokalemi bu olasılığı değerlendirmede yardımcıdır. [[K7 s. 2304]]'],
    ['Nöroleptik öyküsü','Doz değişikliği ile belirtilerin başlangıcı arasındaki süreyi sorgulayın. [[K7 s. 2306]] Rijiditeye diskinezi, bilinç değişikliği ve otonom dalgalanma eşlik etmesi nöroleptik malign sendromu düşündürür. [[K7 s. 2306]]']
  ],
  hazirlik: [
    ['Vaporizatör','Vaporizatör çıkarılır veya kapalı konumda sabitlenir. [[K7 s. 2307]] Modern anestezi cihazlarında tasarıma göre öneriler değiştiğinden, hazırlık için ameliyathanedeki modele özgü üretici talimatı incelenir. [[K7 s. 2307]]'],
    ['Taze gaz','Kitapta aktarılan uzlaşıda cihaz hava veya oksijenle, 10 L/dk taze gaz akımında en az 5 dakika yıkanır. [[K7 s. 2307]] Amaç volatil ajan düzeyini milyonda birin altına indirmektir. [[K7 s. 2307]]'],
    ['Absorban ve devre','Cihazın hazırlığına CO₂ absorbanı ile halka sistemin veya diğer solunum devresinin hortumlarının değiştirilmesi de dahildir. [[K7 s. 2307]] Genel anestezi uygulanan yerde dantrolen stoğu yeterli olmalıdır. [[K7 s. 2307]]']
  ]
};
function kl26Sekil(id, baslik, metin, foot) {
  return `<figure class="viz kl26-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl26_${id}"><dl>${KL26_OKUMA[id].map(([ad, bilgi]) => `<dt>${ad}</dt><dd>${bilgi}</dd>`).join('')}</dl></div><figcaption class="viz-cap">${metin}</figcaption>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</figure>`;
}

SAYFALAR['dersler/klinik/26'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 26', baslik: 'Perioperatif hipotermi ve malign hipertermi',
  lede: 'İndüksiyondan sonra çekirdek sıcaklık neden düşer? Ventilasyon değişmeden soluk sonu karbondioksit yükselirse hangi bulgular sizi malign hipertermi tedavisine yöneltir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL26_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl26-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl26-isi"><h2>İlk saatte ısı nereye gider?</h2>
<p class="intro">Aktif ısıtma uygulanmayan genel anestezide çekirdek sıcaklık ilk saatte genellikle 1–2 °C düşer, izleyen 3–4 saatte daha yavaş azalır ve sonunda sabitlenir. [[K7 s. 2291]]</p>
${kl26Sekil('isi','Genel anestezide çekirdek sıcaklık seyri (Şekil 52–1)','Eğrinin eğimi, ısının dokular arasında yer değiştirmesinden çevreye kaybına geçişi gösterir. [[K7 s. 2293–2294]]','Isıtmasız eğri K7 Şekil 52–1 verisidir (0 sa 37 °C → 1 sa 35 °C → 4 sa 34 °C); ön ısıtma ve aktif ısıtma eğrileri şematiktir [[K7 s. 2293–2295]].')}
<p>Çekirdek sıcaklık olağan koşullarda santral venöz kan sıcaklığına eşittir. [[K7 s. 2293]] Ekstrakorporeal perfüzyon sırasında ve sonrasında olduğu gibi sıcaklığın hızla değiştiği dönemlerde bu iki değer ayrılabilir. [[K7 s. 2293]]</p>
<p>Kitabın örnek eğrisinde başlangıçta 37 °C olan sıcaklık ilk saatte 35 °C’ye, dördüncü saatte 34 °C’ye iner ve yedinci saate kadar bu düzeyde kalır. [[K7 s. 2294]]</p><ol><li><b>Yeniden dağılım.</b> Genel, spinal veya epidural anestezinin yol açtığı vazodilatasyonla ısı, göğüs ve karın gibi sıcak bölgelerden daha soğuk kol ve bacaklara geçer. [[K7 s. 2293]] Bu evrede çevreye gerçek ısı kaybının katkısı küçüktür. [[K7 s. 2293]]</li>
<li><b>Çevreye kayıp.</b> İkinci evrede düşüşü sürdüren başlıca etken hastanın çevreye sürekli ısı vermesidir. [[K7 s. 2293]]</li>
<li><b>Plato.</b> Metabolik ısı üretimi ile çevreye kayıp eşitlendiğinde çekirdek sıcaklık kararlı düzeye ulaşır. [[K7 s. 2293]]</li></ol>
<p>Uyanık hastada terleme ve vazodilatasyon ile vazokonstriksiyon ve titremenin eşikleri birbirine yakındır, bu dar banda eşikler arası aralık denir. [[K7 s. 2294]] Çekirdek sıcaklık bir derecenin küçük bir kesri kadar değiştiğinde bile hipotalamus değişimin yönüne uygun yanıtı başlatır. [[K7 s. 2294]] <a href="#/dersler/fizyoloji/89">Vücut sıcaklığının fizyolojik denetimi →</a></p>
<p>Genel anestezikler hipotalamik refleksleri baskılayarak eşikler arasındaki aralığı genişletir. [[K7 s. 2294]] Örneğin solunan izofluran konsantrasyonundaki her yüzde puanlık artış vazokonstriksiyonun başladığı sıcaklığı 3 °C düşürür. [[K7 s. 2294]] Nöraksiyel blokta da aralık genişler ve ısı kaybı sürer. [[K7 s. 2294]] Bloke dermatomlardan gelen sıcaklık bilgisinin hipotalamusta farklı algılanması buna katkıda bulunuyor olabilir. [[K7 s. 2294]]</p></section>

<section class="wrap blk ders-sec" id="kl26-isitma"><h2>Hipotermiyi önleme ve derlenmede titreme</h2>
<p class="intro">Perioperatif hipotermi genellikle vücut sıcaklığının 36 °C’nin altına inmesi olarak tanımlanır. [[K7 s. 2292]] Yarım saatlik ön ısıtma çekirdek ile perifer arasındaki farkı azaltırken ameliyat sırasında ısıtma çevreye kaybı sınırlar. [[K7 s. 2295]]</p>
${kl26Sekil('isitma','Basınçlı sıcak havayla ısıtma','Basınçlı sıcak hava battaniyesi indüksiyondan önce ilk evredeki sıcaklık düşüşünü sınırlar. [[K7 s. 2295]]')}
<h3>Hangi hastada, ne zaman?</h3>
<ul><li><b>Riskli hasta.</b> Yaşın iki ucunda, abdominal veya uzun süren girişimlerde hipotermi daha sık görülür. [[K7 s. 2292]] Özellikle soğuk ameliyathanede önlem alınmazsa bu hastaların neredeyse tamamında gelişir. [[K7 s. 2292]]</li>
<li><b>Ameliyat sırasında.</b> Soğuk ameliyathane, geniş yaranın uzun süre açık kalması, oda sıcaklığında bol intravenöz sıvı verilmesi ve nemlendirilmemiş gazın yüksek akımla kullanılması kaybı artırabilir. [[K7 s. 2295]] Basınçlı sıcak hava veya sıcak su battaniyesi kullanmak, solunan gazı ısıtıp nemlendirmek, sıvıları ısıtmak ve oda sıcaklığını yükseltmek ikinci evreye yöneliktir. [[K7 s. 2295]]</li>
<li><b>Pasif örtüler.</b> Isıtılmış pamuklu battaniye veya ısı yansıtıcı örtü tüm vücudu kaplamadığında yararı sınırlı kalır. [[K7 s. 2295]]</li>
<li><b>Derlenmede.</b> Hipotermiyi düzeltmek için varsa basınçlı sıcak hava cihazı kullanılır, alternatif olarak ısıtıcı lamba ya da ısıtıcı battaniye seçilebilir. [[K7 s. 2296]]</li></ul>
<h3>Çekirdek sıcaklığın düşmesinin bedeli</h3>
<p>Titreme yokken hipotermi metabolik oksijen gereksinimini azaltır ve beyin ya da kalp iskemisinde koruyucu olabilir. [[K7 s. 2292]] Buna karşılık istemsiz perioperatif hipotermi artmış mortaliteyle ilişkilidir. [[K7 s. 2292]]</p>
<ul><li><b>Dolaşım ve oksijen.</b> Periferik damar direnci artar, hemoglobin–oksijen eğrisi sola kayar, aritmi ve miyokart iskemisi görülebilir. [[K7 s. 2293]] Derlenmede hipertansiyonla da ilişkilidir. [[K7 s. 2296]]</li>
<li><b>Kanama ve yara.</b> Trombosit işlev bozukluğu geri dönüşlü koagülopatiye yol açabilir. [[K7 s. 2293]] Hemostaz bozulabilir, transfüzyon gereksinimi ve cerrahi alan enfeksiyonu sıklığı artabilir. [[K7 s. 2296]] Yara iyileşmesi de bozulur. [[K7 s. 2293]]</li>
<li><b>Organlar ve derlenme.</b> Mental durum değişebilir, böbrek işlevi bozulabilir, ameliyat sonrası protein yıkımı ve stres yanıtı artabilir. [[K7 s. 2293]] İlaç metabolizması yavaşlar. [[K7 s. 2293]] Derlenme ünitesinde kalış ve kas gevşeticilerin etkisi uzayabilir, ikincisi özellikle yeni ekstübe edilmiş hastada tehlikelidir. [[K7 s. 2296]]</li></ul>
<h3>Titreyen hastayı değerlendirirken</h3>
<p>Derlenme veya yoğun bakım ünitesinde titreme hipotermiyi ya da genel anestezinin nörolojik art etkisini yansıtabilir. [[K7 s. 2295]] Doğumdan hemen sonra da sıktır. [[K7 s. 2295]] Titreme vücudun ısı üretme çabasıdır ve belirgin vazokonstriksiyon eşlik edebilir. [[K7 s. 2295]] Kısa bir genel anesteziden uyanırken bile postür alma, klonus veya Babinski bulgusuyla birlikte görülebilir. [[K7 s. 2295]]</p>
<p>Titreme daha çok hipotermi, uzun cerrahi ve yüksek volatil ajan konsantrasyonlarıyla ilişkilidir. [[K7 s. 2295]] Spinal ve epidural anestezi soğuğa vazokonstriktör yanıtı ve titreme eşiğini düşürse de bölgesel anesteziden sonra derlenmede titreme görülebilir. [[K7 s. 2295]] Sepsis, ilaç alerjisi ve transfüzyon reaksiyonu da dışlanmalıdır. [[K7 s. 2295]]</p>
<p>Şiddetli titreme bazen vücut sıcaklığını 38–39 °C’ye çıkarır ve metabolik asidoza yol açar, her ikisi de titreme durunca hızla düzelir. [[K7 s. 2295]] CO₂ üretimi ve kalp debisi artabilir, kalp ya da akciğer hastalığı olanlar bu yükü kötü tolere edebilir. [[K7 s. 2295–2296]]</p>
<p>Oksijen tüketimi beş katına kadar çıkabilir, arteriyel oksijen satürasyonu düşebilir ve miyokart iskemisi riski artabilir. [[K7 s. 2296]] Öncelik normotermiyi korumaktır, erişkinde gelişmiş titremeyi 12,5–25 mg intravenöz meperidin giderebilir. [[K7 s. 2296]] Entübe ve mekanik ventilasyondaki hastada normotermi sağlanıp anestezinin etkileri geçene kadar sedasyon ve kas gevşetici kullanılabilir. [[K7 s. 2296]]</p></section>

<section class="wrap blk ders-sec" id="kl26-kas"><h2>Malign hipertermide kas neden ısı üretir?</h2>
<p class="intro">Malign hipertermi (MH), duyarlı iskelet kasında hücre içi kalsiyumun kontrolsüz artışıyla seyreden kalıtsal bir hipermetabolizma hastalığıdır. [[K7 s. 2296–2297]]</p>
${kl26Sekil('kas','İskelet kasında RyR1 kanalı, kasılma ve hipermetabolizma','Sarkoplazmik retikulumdan kalsiyum salınması sürekli kasılma ve yüksek enerji tüketimiyle sonuçlanır. [[K7 s. 2297]]','Şematik hücresel model; RyR1 mekanizması ve ATPaz/O₂/CO₂ artışı kitaptan alınmıştır [[K7 s. 2297–2298, 2301]].')}
<p>Riyanodin reseptörü RyR1, kas depolarizasyonunda rol alan ve sarkoplazmik retikulumdan kalsiyum salan bir kanaldır. [[K7 s. 2298]] Kanalı kodlayan gen 19. kromozomdadır ve yatkın ailelerin çoğunda bilinen RyR1 mutasyonlarından biri bulunur. [[K7 s. 2298]] Farklı mutasyonlar aileler arasındaki karmaşık kalıtım örüntüsüne katkıda bulunur. [[K7 s. 2298]]</p>
<p>Kalsiyum aniden serbestleştiğinde troponin üzerindeki inhibisyon kalkar ve kasılma sürer. [[K7 s. 2297]] Adenozin trifosfataz (ATPaz) etkinliği belirgin artar, kas daha çok oksijen tüketip daha fazla CO₂ üretir ve ağır laktik asidoz ile hipertermi gelişebilir. [[K7 s. 2297]]</p>
<h3>Kimde, hangi maruziyetten sonra?</h3>
<ul><li><b>Sıklık.</b> Kitap MH sıklığını çocuklarda 15.000’de bir, erişkinlerde 40.000’de bir olarak verir. [[K7 s. 2296]] Bildirimler en çok genç erkeklerdedir, bebeklerde hemen hiç, ileri yaştakilerde az olgu bildirilmiştir, ancak her yaş ve iki cinsiyet de etkilenebilir. [[K7 s. 2296]]</li>
<li><b>Coğrafya.</b> Gen havuzlarındaki farklarla birlikte yatkınlık ülkeler arasında ve aynı ülke içinde değişir, ABD’de en yüksek sıklık Ortabatı’nın kuzeyinde görünmektedir. [[K7 s. 2296]]</li>
<li><b>Maruziyet ve zamanlama.</b> Bulgular çoğunlukla inhalasyon anesteziği veya süksinilkolin sonrası ortaya çıkar. [[K7 s. 2296]] Atak bazen uyanmadan bir saatten fazla zaman geçince, nadiren de bilinen bir tetikleyici olmadan başlayabilir. [[K7 s. 2296]]</li>
<li><b>Tetikleyici ilaçlar.</b> Kitabın listesinde eter, halotan, metoksifluran, enfluran, izofluran, desfluran, sevofluran ve depolarizan kas gevşetici süksinilkolin yer alır. [[K7 s. 2297]] Halojenli bir ajan tek başına yeterlidir, volatil ajan yokken süksinilkolinin tek başına tetikleyiciliği ise kitapta tartışmalı kabul edilir. [[K7 s. 2297]]</li>
<li><b>Geçmiş anestezi.</b> Eski olgularda halojenli ajan ve süksinilkolin birlikte kullanıldığında masseter rijiditesi gözlenmiştir. [[K7 s. 2297]] Süksinilkolinin daha seyrek kullanıldığı son on yıllık dönemde olguların yaklaşık yarısında tek tetikleyici volatil ajandır. [[K7 s. 2297]] Atak geçirenlerin yaklaşık yarısı daha önce bilinen bir tetikleyiciyle en az bir sorunsuz anestezi almıştır, her maruziyetin neden atağa dönüşmediği belirsizdir. [[K7 s. 2291]]</li></ul>
<h3>Yatkınlığı düşündüren öykü</h3>
<p>Atak geçirenlerin çoğunda benzer atak geçirmiş ya da halotan–kafein kontraktür testi anormal bir akraba vardır. [[K7 s. 2298]] Ailede anestezi komplikasyonu, açıklanamayan ateş veya kas krampları ipucu olabilir, egzersize bağlı rabdomiyoliz öyküsü olanlarda da atak bildirilmiştir. [[K7 s. 2300]] Sorunsuz eski anestezi ve olumsuz aile öyküsü yatkınlığı güvenle dışlamaz. [[K7 s. 2300]]</p>
<p>Santral kor hastalığı, multiminikor miyopatisi ve King–Denborough sendromunda yatkınlık artmış olabilir. [[K7 s. 2300]] Duchenne ve diğer musküler distrofiler, özgül olmayan miyopatiler, sıcak çarpması ve osteogenezis imperfektada MH benzeri bulgular bildirilmiştir, ancak MH ile ilişkileri tartışmalıdır. [[K7 s. 2300]]</p></section>

<section class="wrap blk ders-sec" id="kl26-bulgu"><h2>Monitördeki değişiklikten kas hasarına</h2>
<p class="intro">Anestezi sırasında açıklanamayan hiperkarbi, taşikardi, rijidite veya sıcaklık artışı erken uyarı verebilir, bu bulgulardan en az ikisinin birlikteliği MH olasılığını belirgin artırır. [[K7 s. 2298]]</p>
${kl26Sekil('bulgu','MH atağında kapnografi, hemodinami, sıcaklık ve kas yıkımı','CO₂ üretiminin, sempatik etkinliğin ve kas hasarının izleri farklı ölçümlerde görülür. [[K7 s. 2298–2299]]','Dalga biçimleri şematiktir; ETCO₂ 2–3× artışı, +1 °C/5 dk ve CK >20.000 IU/L (12–18 sa) kitaptan alınmıştır [[K7 s. 2298–2299]].')}
<ul><li><b>Ventilasyon ve metabolizma.</b> Ventilasyon ayarı değişmeden soluk sonu CO₂’nin beklenmedik biçimde iki ya da üç katına çıkması erken ve duyarlı bir işarettir. [[K7 s. 2299]] Spontan soluyan hastada CO₂ üretimindeki artış takipneye yol açar. [[K7 s. 2298]] Oksijen tüketimi artarken karışık venöz oksijen basıncı düşer, metabolik asidoz, siyanoz ve deride beneklenme görülebilir. [[K7 s. 2298]]</li>
<li><b>Dolaşım.</b> Sempatik aşırı etkinlik taşikardi, taşiaritmi, hipertansiyon ve benekli siyanoza yol açar. [[K7 s. 2298]] Başlangıçtaki hipertansiyonu hızla hipotansiyon ve kalp işlevinde baskılanma izleyebilir. [[K7 s. 2298]]</li>
<li><b>Kas ve sıcaklık.</b> Masseter spazmı veya yaygın rijidite görülebilir, ancak yaygın rijidite her zaman bulunmaz. [[K7 s. 2298–2299]] Ateş ve terleme gelişebilir, hipertermi erken bir bulgu olabilir ve geliştiğinde çekirdek sıcaklık her 5 dakikada 1 °C kadar yükselebilir. [[K7 s. 2298–2299]]</li>
<li><b>Kan gazı ve elektrolitler.</b> Tipik örüntü belirgin baz açığıyla birlikte metabolik ve respiratuvar asidoz, hiperkalemi, hipermagnezemi ve düşük karışık venöz oksijen satürasyonudur. [[K7 s. 2299]] Erken dönemde yalnız respiratuvar asidoz da bildirilmiştir. [[K7 s. 2299]] İyonize kalsiyum başlangıçta artıp sonra düşebilir, kas hasarına hipernatremi ve hiperfosfatemi eşlik edebilir. [[K7 s. 2299]]</li>
<li><b>Kas yıkımının izi.</b> Serum miyoglobini, kreatin kinaz (CK), laktat dehidrogenaz ve aldolaz genellikle yükselir. [[K7 s. 2299]] Koyu renkli idrar miyoglobinüriyi düşündürür. [[K7 s. 2298]] CK çoğunlukla anesteziden 12–18 saat sonra zirveye ulaşır, tepe değerinin 20.000 IU/L’yi aşması tanı şüphesini güçlendirir. [[K7 s. 2299]] Süksinilkolin, MH gelişmeden de miyoglobin ve CK’da belirgin artış yapabilir. [[K7 s. 2299]]</li></ul>
<p>İlk krizi atlatan hastada akut böbrek yetmezliği ve dissemine intravasküler koagülasyon (DİK) hızla gelişebilir. [[K7 s. 2299]] Nöbetle seyreden beyin ödemi ve karaciğer yetmezliği diğer komplikasyonlardır. [[K7 s. 2300]] DİK ve organ yetmezliğine bağlı MH ölümlerinin çoğunda dantrolen gecikmiş veya verilmemiştir. [[K7 s. 2300]]</p></section>

<section class="wrap blk ders-sec" id="kl26-kriz"><h2>MH krizinde ilk müdahale ve nüksü önleme</h2>
<p class="intro">Tetikleyiciyi hemen kesin ve intravenöz dantroleni gecikmeden verin, aynı sırada hipermetabolizmanın sonuçlarını tedavi edin. [[K7 s. 2292]] Kitap, hızlı tedaviye rağmen mortaliteyi %5–30 olarak bildirir. [[K7 s. 2300]]</p>
${kl26Sekil('kriz','Krizde hangi bulgu hangi müdahaleyi gerektirir?','İlk müdahaleden sonra süren asidoz, hiperkalemi veya ateş tedavinin yönünü belirler. [[K7 s. 2300–2303]]')}
<ol><li><b>Maruziyeti sonlandırın.</b> Volatil anesteziği ve süksinilkolini kesin, cerrahı haberdar edin ve yardım çağırın. [[K7 s. 2300]] Soda kireci, solunum hortumları ve balondan açığa çıkan eser miktarda anestezik bile zararlı olabilir. [[K7 s. 2301]] Artmış oksijen tüketimi ve kontrolsüz CO₂ üretimine karşı hastayı %100 oksijenle hiperventile edin. [[K7 s. 2301]]</li>
<li><b>Dantroleni başlatın.</b> Steril distile suyla hazırlanan dantrolen sodyumu mümkün olan en kısa sürede 2,5 mg/kg intravenöz verin. [[K7 s. 2300]] Atak sonlanana kadar 5 dakikada bir dozu tekrarlayın, kitap toplam üst sınırı 10 mg/kg olarak verir. [[K7 s. 2301]] Hidantoin türevi dantrolen RyR1 kanalına bağlanıp retikulumdan kalsiyum salınmasını baskılar ve kasılmayı doğrudan azaltır. [[K7 s. 2292]][[K7 s. 2301]]</li>
<li><b>Yanıtı izleyin.</b> Soluk sonu CO₂, elektrolitler, kan gazları, CK, serum miyoglobini, çekirdek sıcaklık, idrar miktarı ve rengi ile koagülasyon durumunu takip edin. [[K7 s. 2301]] Gerektiğinde ABD’de MHAUS’un 24 saatlik kriz hattındaki nöbetçi hekimlere danışılabilir (1-800-644-9737). [[K7 s. 2301]]</li></ol>
<aside class="note plain"><b>Atlas notu.</b> Kitap toplam üst sınırı 10 mg/kg olarak verir. [[K7 s. 2301]] Güncel MHAUS önerisinde bulgular sürerse bu sınır aşılabilir, Avrupa (EMHG 2020) kılavuzu ilk 2,5 mg/kg’dan sonra gerektikçe 1 mg/kg tekrar dozu önerir.</aside>
${kl26Sekil('doz','Atak sürerse toplam dantrolen dozu nasıl değişir?','Her basamak yalnız atak sürüyorsa verilecek akut dozu gösterir, toplamlar 2,5 mg/kg’lık dozların toplamıdır. [[K7 s. 2301]]')}
<h3>Hangi flakon hazırlanıyor?</h3>
<p>Geleneksel liyofilize preparatın ilk dozunu sulandırmak zaman alabilir, az hacimle hazırlanan yoğun form bu nedenle acil ilk doz için çekicidir. [[K7 s. 2301]] Aşağıdaki maliyet ve ilaç listesi bilgileri kitabın 2018 tarihli ABD merkez örneğine aittir. [[K7 s. 2302]]</p>
<div class="kl26-kartlar"><article class="card"><h4>Revonto</h4><p>Bir flakonda 20 mg dantrolen ve 3.000 mg mannitol bulunur, 60 mL steril suyla hazırlanır. [[K7 s. 2302]] Çözeltinin pH’sı yaklaşık 9,5 ve raf ömrü 3 yıldır. [[K7 s. 2302]] Örnekte flakon maliyeti 62 ABD dolarıdır ve preparat sonraki tedavi dozları için listede tutulmuştur. [[K7 s. 2302]]</p></article>
<article class="card"><h4>Ryanodex</h4><p>Bir flakonda 250 mg dantrolen ve 125 mg mannitol bulunur, 5 mL steril suyla hazırlanır. [[K7 s. 2302]] Çözeltinin pH’sı yaklaşık 10,3 ve raf ömrü 2 yıldır. [[K7 s. 2302]] Örnekte flakon maliyeti 2.581 ABD dolarıdır ve kullanımı ilk dozla sınırlandırılmıştır. [[K7 s. 2302]]</p></article></div>
<h3>İlk dozdan sonra bulguya göre tedavi</h3>
<ul><li><b>Asidoz.</b> Dantrolen sonrası çoğu hastada asit–baz dengesi hızla düzelir ve ek ilaç gerekmez. [[K7 s. 2302]] Metabolik asidoz sürüyorsa intravenöz sodyum bikarbonat verilir, bunun hiperkarbiyi ağırlaştıracağı hesaba katılır. [[K7 s. 2302]]</li>
<li><b>Hiperkalemi.</b> Ağır hiperkalemide erişkin için 25–50 g intravenöz dekstroz ve 10–20 ünite intravenöz regüler insülin verilir. [[K7 s. 2301]] Diürez de sağlanır, kitap MH tedavisinde intravenöz kalsiyum tuzlarına yararlı bir rol atfetmez. [[K7 s. 2302]]</li>
<li><b>Ritim ve dolaşım.</b> Hiperkalemi ve asidoz düzeltilmesine rağmen aritmi sürerse antiaritmik kullanılır. [[K7 s. 2301]] Gerektiğinde vazopresör ve inotrop verilir, dantrolenle birlikte kalsiyum kanal blokerleri hiperkalemiyi kolaylaştırabileceğinden kullanılmaz. [[K7 s. 2303]]</li>
<li><b>Miyoglobinüri.</b> Akut böbrek yetmezliğini önlemeye yönelik diürez için furosemid kullanılabilir. [[K7 s. 2303]] Geleneksel 20 mg’lık flakonda zaten 3 g mannitol bulunduğundan ek mannitol yerine furosemid veya bumetanid tercih edilir. [[K7 s. 2303]]</li>
<li><b>Ateş.</b> Ateş varsa hemen büyük arterlerin üzerine buz paketi, soğuk hava konveksiyonu ve soğutucu battaniye ile yüzeyden soğutma başlatılır. [[K7 s. 2303]] Soğuk intravenöz sıvı verilebilir, mide ve cerrahi olarak açık vücut boşlukları buzlu salinle yıkanır. [[K7 s. 2300]][[K7 s. 2303]] Diğer önlemler başarısızsa hipotermik kardiyopulmoner baypas uygun olabilir. [[K7 s. 2303]]</li></ul>
<h3>İdame ve ilaç güvenliği</h3>
<p>Dantrolenin etkili yarı ömrü yaklaşık 6 saattir. [[K7 s. 2301]] İlk ataktan sonraki 24 saat içinde nüks görülebildiği için belirtiler kontrol altına alındıktan sonra 24–48 saat boyunca her 6 saatte bir 1 mg/kg intravenöz dantrolen önerilir. [[K7 s. 2302]]</p>
<p>Akut uygulamanın en ciddi komplikasyonu yaygın kas güçsüzlüğüdür, solunum yetersizliği veya aspirasyon pnömonisi gelişebilir. [[K7 s. 2302]] Flebit yapabileceği için varsa santral venöz yol kullanılır. [[K7 s. 2302]] Spastik hastalıklarda kronik kullanım karaciğer işlev bozukluğuyla ilişkilidir, dantrolen tiroid fırtınası ve nöroleptik malign sendromda sıcaklığı düşürmek için de kullanılır. [[K7 s. 2302]]</p></section>

<section class="wrap blk ders-sec" id="kl26-tani"><h2>Vaka kartı · İndüksiyonda çene açılmıyor</h2>
<p class="intro">İndüksiyonda masseter rijiditesi gelişen her hasta MH’ye yatkın olabilir. [[K7 s. 2300]] Trismus, çene kaslarının ağzın tam açılmasını engelleyecek kadar kuvvetli kasılmasıdır. [[K7 s. 2303]]</p>
${kl26Sekil('trismus','Masseter spazmında karar','Kas gevşetici dozu ve bekleme süresini gözden geçirdikten sonra eşlik eden MH bulgularını değerlendirin. [[K7 s. 2298]][[K7 s. 2303]]')}
<div class="card"><h3>Karar anı</h3><p>Çocukta halotan ve süksinilkolin sonrası çene açılamıyor, başka MH bulgusu saptanmıyor. [[K7 s. 2303]] Önce yetersiz doz veya ilaç sonrası yeterince beklenmemesi nedeniyle çenenin gevşememesi ile gerçek spazmı ayırın. [[K7 s. 2303]] Miyotoni de spazm yapabilir, öykü, nörolojik muayene ve elektromiyografi ayırıma yardımcı olur. [[K7 s. 2303]]</p>
<p>Eski pediatrik serilerde bu ilaç birleşiminden sonra masseter rijiditesi en az %1 oranında görülmüş, bunların ancak küçük bir bölümünde MH gelişmiştir. [[K7 s. 2303]] Günümüzde bu birleşim seyrek kullanıldığından söz konusu tablo daha çok tarihsel önem taşır. [[K7 s. 2303]] Spazm izoleyse çoğu anestezist tetikleyicisiz ajanlarla cerrahiye devam eder, sonrasında yüksek CK altta yatan miyopatiye işaret edebilir. [[K7 s. 2303]]</p></div>
<h3>Ameliyattan sonra yatkınlığı doğrulama</h3>
<ul><li><b>Klinik öykü.</b> Tartışmasız bir MH atağından sağ çıkan hasta yatkın kabul edilir, tanı kuşkuluysa test gerekir. [[K7 s. 2304]] Risk altındakilerin %50–70’inde bazal CK kronik olarak yüksek olabilir, bu tek başına tanısal değildir. [[K7 s. 2304]]</li>
<li><b>Kontraktür testi.</b> Canlı iskelet kasından alınan taze biyopsi örneği kafein, halotan veya ikisini içeren banyoya konur. [[K7 s. 2304]] Yalancı pozitiflik %10–20 olabilir, yalancı negatiflik sıfıra yakındır ve testi dünyada az sayıda merkez uygular. [[K7 s. 2304]]</li>
<li><b>Genetik değerlendirme.</b> Hastanın ve birinci derece akrabalarının genetik testi daha kolay ve daha yaygın bir yaklaşımdır. [[K7 s. 2304]] Avrupa ve Kuzey Amerika kayıt sistemleri şüpheli hastaların tanınması ve tedavisine yardımcı olur, tanı ve testlerde standardizasyonu destekler. [[K7 s. 2304]] MHAUS genetik test ve tanı bilgilerini günceller, derneğin genel telefonu 1-800-986-4287’dir. [[K7 s. 2304]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl26-ayrim"><h2>Hiperkarbi, ateş ve rijiditenin ayırıcı tanısı</h2>
<p class="intro">MH’de metabolik asidoz ve venöz desatürasyon, benzer perioperatif tablolardakinden genellikle daha belirgindir. [[K7 s. 2304]]</p>
${kl26Sekil('ayrim','Aynı bulgudan ayırıcı ipucuna','CO₂ artışının bağlamı, potasyumun değişim yönü ve ilaç öyküsü olasılıkları ayırmaya yardım eder. [[K7 s. 2304–2306]]')}
<ul><li><b>Laparoskopi.</b> MH ile en sık karışan durum insüflasyonda kullanılan CO₂’ye bağlı hiperkarbidir, beklenmeyen soluk sonu CO₂ artışına taşikardi eşlik edebilir. [[K7 s. 2304]]</li>
<li><b>Tiroid fırtınası.</b> Tanınmamış veya yeterince kontrol edilmemiş hipertiroidide anestezi ve cerrahi fırtınayı tetikleyebilir, tablo genellikle ameliyattan sonra gelişir. [[K7 s. 2304]] Taşikardi, özellikle atriyal fibrilasyon, sıklıkla ≥40 °C ateş, hipotansiyon ve bazen konjestif kalp yetmezliği görülür, hipokalemi çok sıktır. [[K7 s. 2304]]</li>
<li><b>Feokromositoma.</b> Kalp hızı ve basınçta dramatik artışa aritmi veya iskemi eşlik edebilir, tipik olarak CO₂ üretimi, soluk sonu CO₂ ve sıcaklık artmaz. [[K7 s. 2304]] Nadiren katekolaminler metabolizmayı hızlandırırken vazokonstriksiyon ısı atılımını azaltır ve sıcaklık 38 °C’yi aşabilir. [[K7 s. 2304]]</li>
<li><b>Sepsis ve transfüzyon.</b> Ateş, takipne, taşikardi ve metabolik asidoz sepsiste de görülür, belirgin enfeksiyon odağı yoksa tanı güç olabilir. [[K7 s. 2304–2305]] Transfüzyon reaksiyonu da intraoperatif veya erken postoperatif hiperterminin ayırıcı tanısındadır. [[K7 s. 2305]]</li>
<li><b>Serotonin sendromu.</b> Beyinde serotonerjik etkinliği belirgin artırabilen ilaç birleşimleri hipertermi, konfüzyon, titreme, terleme, hiperrefleksi ve miyoklonusa yol açabilir. [[K7 s. 2305]] Monoamin oksidaz inhibitörünün meperidinle veya seçici serotonin geri alım inhibitörüyle birlikte kullanılması örnektir. [[K7 s. 2305]]</li>
<li><b>Diğer maddeler.</b> MDMA (ekstazi), kokain, amfetaminler, fensiklidin (PCP) ve liserjik asit dietilamid (LSD) hipertermi yapabilir. [[K7 s. 2305]]</li>
<li><b>Dışarıdan ısı ve santral hasar.</b> Özellikle çocuklarda ventilatör nemlendiricisi, ısıtıcı battaniye, lamba veya yüksek oda sıcaklığı aşırı ısınmaya neden olabilir. [[K7 s. 2305]] Beyin sapı, hipotalamus veya komşu bölgelerin hasarı da belirgin hipertermiyle ilişkili olabilir. [[K7 s. 2305]]</li></ul>
<h3>Nöroleptik malign sendromu nasıl ayırırsınız?</h3>
<p>Nöroleptik malign sendromda (NMS) hipertermi ve rijiditeye ekstrapiramidal hareketler (diskinezi), bilinç değişikliği ve otonom dalgalanma eşlik eder. [[K7 s. 2306]] Fenotiyazin, bütirofenon, tiyoksanten veya metoklopramid gibi antidopaminerjik ilaçların kullanımı sırasında gelişebilir. [[K7 s. 2306]] Daha seyrek olarak Parkinson hastasında levodopa veya amantadinin kesilmesini izler. [[K7 s. 2306]]</p>
<p>NMS’de temel sorun santral dopaminerjik iletimdeki dengesizlik, MH’de ise periferik kasta kalsiyum salınmasıdır. [[K7 s. 2306]] Nondepolarizan kas gevşeticiler NMS rijiditesini çözerken MH rijiditesini çözmez. [[K7 s. 2306]] NMS kalıtsal görünmez, saatler ile haftalar içinde gelişir ve olguların çoğu doz değişikliğini izleyen iki hafta içinde ortaya çıkar. [[K7 s. 2306]]</p>
<ul><li><b>Klinik seyir.</b> Ateş genellikle hafiftir ve rijiditenin derecesiyle orantılı görünür. [[K7 s. 2306]] Taşikardi, oynak kan basıncı, terleme, sekresyon artışı ve idrar inkontinansı otonom bozukluğu yansıtır. [[K7 s. 2306]]</li>
<li><b>Komplikasyonlar.</b> Rijidite dispne ve solunum sıkıntısına yol açabilir, sekresyon artışıyla birlikte aspirasyon pnömonisini kolaylaştırır. [[K7 s. 2306]] CK tipik olarak yükselir, rabdomiyolize miyoglobinemi, miyoglobinüri ve akut böbrek yetmezliği eşlik edebilir. [[K7 s. 2306]]</li>
<li><b>Tedavi.</b> Hafif olgular sorumlu ilaç kesildiğinde veya antiparkinson tedavi yeniden başlandığında hızla düzelir. [[K7 s. 2306]] Ağır tabloda oksijen verilir, solunum sıkıntısı veya bilinç değişikliği varsa trakea entübe edilir. [[K7 s. 2306]]</li>
<li><b>Rijidite.</b> Şiddet ve gelişme hızına göre kas paralizisi, dantrolen veya dopaminerjik ilaç (amantadin, bromokriptin, levodopa) kullanılabilir, kas sertliği çözülünce sıcaklık genellikle düşer. [[K7 s. 2306]]</li></ul>
<p>NMS ayrı bir sendrom olsa da bazı klinisyenler MH’ye yatkınlık oluşturabileceği düşüncesiyle bu hastalarda süksinilkolin ve volatil anestezik kullanmaktan kaçınır. [[K7 s. 2306]] MH’ye yatkın hastada ise fenotiyazinler güvenle kullanılabilir. [[K7 s. 2306]]</p></section>

<section class="wrap blk ders-sec" id="kl26-hazirlik"><h2>Yatkın hastada anestezi planı ve taburculuk</h2>
<p class="intro">Tetikleyicisiz anestezi uygulanan yatkın hastaya profilaktik intravenöz dantrolen verilmesi uygun değildir, ancak genel anestezi verilen her yerde yeterli dantrolen hazır bulunmalıdır. [[K7 s. 2307]]</p>
${kl26Sekil('hazirlik','Tetikleyicisiz anestezi için cihaz hazırlığı ve dantrolen stoğu','Volatil ajan kalıntısını azaltmak için vaporizatör, taze gaz yolu, absorban ve solunum devresi birlikte ele alınır. [[K7 s. 2307]]','Şematik ekipman illüstrasyonu; hazırlık ölçütleri K7 metninden alınmıştır [[K7 s. 2307]].')}
<ul><li><b>İlaç seçimi.</b> Propofol, etomidat, benzodiazepinler, ketamin, tiyopental ve metoheksital kullanılabilir. [[K7 s. 2307]] Opiyatlar, droperidol, azot protoksit, nondepolarizan kas gevşeticiler ve tüm lokal anestezikler de güvenli kabul edilir. [[K7 s. 2307]]</li>
<li><b>Cihazı arındırma.</b> Kitabın aktardığı uzlaşıya göre vaporizatörler çıkarılır veya kapalı konumda sabitlenir, cihaz en az 5 dakika boyunca 10 L/dk hava ya da oksijenle yıkanır. [[K7 s. 2307]] Bu işlemle volatil ajan konsantrasyonunun milyonda birin altına düşmesi beklenir. [[K7 s. 2307]]</li>
<li><b>Devre ve üretici talimatı.</b> CO₂ absorbanı ile halka sistemin ya da kullanılan diğer devrenin hortumları değiştirilir. [[K7 s. 2307]] Modern cihazların tasarımları ve gereken hazırlık farklı olduğundan kullanılan modele özgü üretici önerileri incelenmelidir. [[K7 s. 2307]]</li>
<li><b>Taburculuk.</b> Tetikleyicisiz anesteziyle sorunsuz girişim geçiren yatkın hasta standart ölçütleri karşıladığında derlenme veya günübirlik cerrahi ünitesinden taburcu edilebilir. [[K7 s. 2307]] Kitap, böyle bir girişimden sonra MH gelişen yatkın hasta bildirilmediğini belirtir. [[K7 s. 2307]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl26-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl26-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl26-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl26-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl26-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>İndüksiyonda masseter rijiditesi fark ettiniz. [[K7 s. 2303]] Ventilasyonu değiştirmediğiniz hâlde soluk sonu CO₂ iki katına çıkıyor ve taşikardi gelişiyor. [[K7 s. 2298–2299]] Bu değişiklik kararınızı nasıl etkiler, ekibe hangi işleri verirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Çenenin gevşememesinde doz ve bekleme süresini sorgularım, ancak açıklanamayan hiperkarbi ve taşikardi eklenince tabloyu izole trismus olarak değerlendirmem. [[K7 s. 2298–2299]][[K7 s. 2303]]</li>
<li>MH düşünerek volatil ajanı ve süksinilkolini keser, cerrahı bilgilendirir, yardım çağırır ve %100 oksijenle hiperventilasyona geçerim. [[K7 s. 2300–2301]]</li>
<li>Dantroleni hemen 2,5 mg/kg intravenöz veririm, atak sonlanana kadar 5 dakikada bir yinelerim, kitapta toplam üst sınır 10 mg/kg’dır. [[K7 s. 2301]]</li>
<li>Çekirdek sıcaklığı, kapnografiyi, kan gazını ve potasyumu izler, ateş, süren asidoz ve hiperkalemiyi tedavi ederim. [[K7 s. 2300–2303]] CK, miyoglobin, idrar miktarı ve rengi ile koagülasyonu takip ederim. [[K7 s. 2301]]</li>
<li>Belirtiler kontrol altına alındıktan sonra nüksü önlemek için her 6 saatte bir 1 mg/kg intravenöz dantroleni 24–48 saat sürdürürüm. [[K7 s. 2302]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Tetikleyicinin kesilmesinden itibaren oksijen ve dantrolen uygulamasını, ateş ve hiperkalemi için açılan tedavi dallarını ve nüks izlemine geçişi çizin. [[K7 s. 2300–2303]]</div>
<h3>Ek sorular</h3><ul><li>Yalnız masseter spazmı olsaydı anesteziyi nasıl sürdürürdünüz?</li><li>İki dantrolen formunu ne kadar steril suyla hazırlarsınız?</li><li>Önceki anestezinin sorunsuz geçmiş olması şüphenizi nasıl etkiler?</li><li>Kuşkulu bir atağın ardından hastayı ve ailesini nasıl değerlendirirsiniz?</li></ul></section>
<section class="wrap blk ders-sec" id="kl26-ozet"><h2>Özet</h2><ul class="ozet"><li>İlk saatteki hızlı düşüşü ısının yeniden dağılımı açıklar, ön ısıtma bu düşüşü azaltır. [[K7 s. 2293–2295]]</li><li>Ventilasyon sabitken soluk sonu CO₂’nin hızla yükselmesi MH’nin erken ipucudur, yaygın rijidite her hastada bulunmaz. [[K7 s. 2298–2299]]</li><li>Tetikleyicileri kesmek, oksijenle hiperventile etmek ve hemen intravenöz dantrolen vermek ilk müdahalenin temelidir. [[K7 s. 2300–2301]]</li><li>Atak kontrol altına alınınca nüksü önlemek için dantrolen 24–48 saat sürdürülür, tetikleyicisiz anestezisi sorunsuz geçen yatkın hasta ise standart ölçütlerle taburcu edilir. [[K7 s. 2302]][[K7 s. 2307]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="26"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/25c">← Transfüzyon komplikasyonları, masif transfüzyon, kan koruma ve orak hücre hastalığı</a><a href="#/dersler/klinik/27a">Sonraki: Adli yönler, ASA kapalı dava analizi ve istenmeyen anestezi sonuçları →</a></nav></section>`
};
