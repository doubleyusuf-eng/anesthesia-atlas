VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01e-1'] = {
  no: 1, kok: 'Nonopioid analjeziklerde yarar ve risk', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2030–2032]]',
  onermeler: [
    { t: 'Parasetamolün belirgin antiinflamatuvar etkisi vardır.', d: false, n: 'Analjezik ve antipiretiktir, antiinflamatuvar etkisi belirgin değildir. [[K7 s. 2030]]' },
    { t: 'Yiyecekler oral nonopioid analjeziklerin emilimini geciktirebilir.', d: true, n: 'Emilim gecikirken biyoyararlanım korunur. [[K7 s. 2031]]' },
    { t: 'Aspirinin trombosit agregasyonu üzerindeki etkisi geri dönüşlüdür.', d: false, n: 'Aspirinin geri dönüşsüz etkisi 1–2 hafta sürer. [[K7 s. 2031]]' },
    { t: 'İnfluenza geçiren çocukta aspirin Reye sendromunu tetikleyebilir.', d: true, n: 'Kitap influenza veya suçiçeği geçiren çocuklarda aspirinden kaçınılmasını belirtir. [[K7 s. 2031]]' },
    { t: 'Milnasipran başlıca karaciğerde metabolize edilerek elimine edilir.', d: false, n: 'Karaciğerde az metabolize olur ve büyük ölçüde değişmeden idrara geçer. [[K7 s. 2032]]' },
  ],
};
VERI.sorular['ag01e-2'] = {
  no: 2, kok: 'Adjuvan seçimi ve tedavinin izlenmesi', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2032–2036]]',
  onermeler: [
    { t: 'İntratekal baklofenin ani kesilmesi rabdomiyolize yol açabilir.', d: true, n: 'Ani kesilmede ağır spastisite, rijidite, rabdomiyoliz ve ölüm bildirilmiştir. [[K7 s. 2033]]' },
    { t: 'Karbamazepinin öngörülebilir emilimi kan düzeyi izlemini gereksiz kılar.', d: false, n: 'Emilim yavaş ve değişkendir, etkinliği değerlendirmek için kan düzeyi izlenir. [[K7 s. 2035]]' },
    { t: 'Sistemik lidokainin sağladığı analjezi ilacın farmakokinetik etkisinden uzun sürebilir.', d: true, n: 'Analjezi lokal anesteziğin farmakokinetik profilini aşabilir ve ağrı döngüsünü kırabilir. [[K7 s. 2035]]' },
    { t: 'Lidokain infüzyonunda ortaya çıkan tinnitus toksisiteyi düşündürür.', d: true, n: 'Nöbete ilerlemeyi önlemek için infüzyon yavaşlatılır veya durdurulur. [[K7 s. 2035]]' },
    { t: 'Postherpetik nevraljide lidokain bandı açık deri lezyonuna uygulanır.', d: false, n: 'Uygulama yeri kuru ve bütünlüğü korunmuş deri olmalıdır. [[K7 s. 2036]]' },
  ],
};
VERI.sorular['ag01e-3'] = {
  no: 3, kok: 'Opioid tedavisinde yol, süre ve güvenlik', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2037–2041]]',
  onermeler: [
    { t: 'Fentanil bandı çıkarıldığında deri yoluyla emilim hemen sonlanır.', d: false, n: 'Dermiste biriken fentanilin emilimi birkaç saat sürer. [[K7 s. 2041]]' },
    { t: 'Tolerans gelişen hastada kabızlık sürebilir.', d: true, n: 'Sedasyon ve bulantı hafifleyebilirken kabızlık birçok hastada devam eder. [[K7 s. 2037]]' },
    { t: 'Kalıcı spinal kateterin yeri kontrastlı floroskopiyle doğrulanır.', d: true, n: 'Geçici kateterle etkinlik sınanır, kalıcı kateterin konumu kontrastla gösterilir. [[K7 s. 2038]]' },
    { t: 'İntratekal kateterin ucunda gelişen granülom analjeziyi azaltabilir.', d: true, n: 'Uçta oluşan inflamatuvar kitle sistemin etkinliğini azaltabilir. [[K7 s. 2039]]' },
    { t: 'Spinal opioid tedavisi sırasında epidural hematom birkaç gün gecikmeyle belirti verebilir.', d: true, n: 'Belirtiler yerleştirmeden hemen sonra da birkaç gün sonra da görülebilir. [[K7 s. 2040]]' },
  ],
};

const AG01E_NAV = [
  ['nonopioid', 'Parasetamol ve NSAİİ'], ['noropati', 'Nöropatik ağrı'], ['spazm', 'Spazm ve distoni'],
  ['steroid', 'Kortikosteroidler'], ['lokal', 'Lokal anestezik ve klonidin'], ['oral', 'Oral opioidler'],
  ['spinal', 'Spinal tedavi'], ['deri', 'Fentanil bandı'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Özet'],
];

// Seçim, mekanizma, klinik karşılık ve şeklin kaynaklı okuma metni.
const AG01E_SEMA = {
  yolsec: [
    ['Ağrı değişti', 'Belirgin artış veya yeni nitelik', 'Tanıyı ve hastalık seyrini incele', 'Ağrının belirgin artması veya niteliğinin belirgin değişmesi tanının yeterliliğini ve hastalığın ilerleme olasılığını yeniden değerlendirmeyi gerektirir. [[K7 s. 2038]] Kanser hastasında cerrahi, radyoterapi, kemoterapi, hormon tedavisi veya nöroliz gibi ek tedavilerin katkısı da değerlendirilir. [[K7 s. 2038]]'],
    ['Oral yol yetersiz', 'Atak için hastanın ek doz isteği', 'Hasta kontrollü analjezi', 'Oral tedaviye yeterli yanıt alınamadığında parenteral infüzyon bir seçenektir. [[K7 s. 2038]] Taşınabilir sistemde hasta kontrollü uygulama, sürekli analjezi ihtiyacına ek olarak ortaya çıkan ağrı atağını hastanın kendisinin tedavi edebilmesini sağlar. [[K7 s. 2038]]'],
    ['Spinal yol seçildi', 'Geçici kateterle analjezi yanıtı', 'Kalıcı sistem için konum kontrolü', 'Kalıcı sisteme geçmeden önce geçici kateterin analjezi sağlayıp sağlamadığı sınanır. [[K7 s. 2038]] Etkinliğin gösterilmesiyle kalıcı kateterin doğru anatomik konumunun doğrulanması iki ayrı değerlendirmedir. [[K7 s. 2038]]'],
    ['Pompa etkisi azaldı', 'Tolerans veya uçta granülom', 'Olası nedeni ayırt et', 'İntratekal opioid tedavisinde en sık karşılaşılan sorun genellikle yavaş gelişen toleranstır. [[K7 s. 2040]] Kateter ucunda inflamatuvar kitle gelişmesi de tedavinin etkinliğini azaltabileceğinden aynı klinik bulgunun farklı bir açıklaması olabilir. [[K7 s. 2039]]'],
  ],
  plato: [
    ['25 µg/saat', 'Başlangıçtan platoya 12–40 saat', 'Ortalama düzey verilmemiş', 'Kitap bu bant hızını listeler, ancak ortalama plazma düzeyi için sayısal bir değer vermez. [[K7 s. 2041]]'],
    ['50 µg/saat', 'Başlangıçtan platoya 12–40 saat', 'Ortalama düzey 1 ng/mL', 'Bu bant için bildirilen ortalama plazma konsantrasyonu 1 ng/mL’dir ve hastalar arasında ilaç sunum hızı değişebilir. [[K7 s. 2041]]'],
    ['75 µg/saat', 'Başlangıçtan platoya 12–40 saat', 'Ortalama düzey 1,5 ng/mL', 'Bu bantta ortalama plazma konsantrasyonu 1,5 ng/mL’ye ulaşır, deri deposu nedeniyle bant çıkarılsa bile emilim hemen sona ermez. [[K7 s. 2041]]'],
    ['100 µg/saat', 'Başlangıçtan platoya 12–40 saat', 'Ortalama düzey 2 ng/mL', 'En yüksek nominal hız için kitap ortalama 2 ng/mL bildirir, plazma düzeyindeki artış ilk uygulama anında tamamlanmaz. [[K7 s. 2041]]'],
  ],
  cox: [
    ['Parasetamol', 'Prostaglandin sentezi azalır', 'Analjezi ve antipirezi', 'Parasetamol ağızdan veya intravenöz verilebilir ve prostaglandin sentezini baskılar. [[K7 s. 2030]] Ağrı ve ateş azalır, ancak belirgin bir antiinflamatuvar etki beklenmez. [[K7 s. 2030]]'],
    ['COX-1', 'Mukus ve tromboksan A₂', 'Mide ve trombosit etkileri', 'Birçok dokuda bulunan COX-1, midede koruyucu mukus üretimini, trombositlerde ise agregasyonu sağlayan tromboksan A₂ sentezini destekler. [[K7 s. 2030]]'],
    ['COX-2', 'İnflamasyonla indüklenir', 'Ülser ve tromboz dengesi', 'Selekoksib gibi seçici inhibitörlerde peptik ülser riski daha düşüktür, ancak miyokart enfarktüsü dahil trombotik olay riski artar. [[K7 s. 2030–2031]] Rofekoksib bu nedenle ABD pazarından çekilmiştir. [[K7 s. 2031]]'],
  ],
  sinir: [
    ['Geri alım', 'Serotonin / noradrenalin', 'Analjezik etki', 'Serotonin, noradrenalin veya her ikisinin presinaptik geri alımının baskılanması hem analjeziye hem antidepresan etkiye katkı verir. [[K7 s. 2031–2032]]'],
    ['Spontan deşarj', 'Patolojik sinirsel etkinlik', 'Antikonvülzan seçeneği', 'Özellikle trigeminal nevralji ve diyabetik nöropatide önemli olan spontan sinir deşarjlarını antikonvülzanlar baskılayabilir. [[K7 s. 2034–2035]]'],
    ['Dirençli ağrı', 'Ajitasyon veya psikoz', 'Nöroleptik seçeneği', 'Dirençli nöropatik ağrıda nöroleptikler zaman zaman yarar sağlayabilir, özellikle belirgin ajitasyon veya psikotik bulgular eşlik ediyorsa düşünülebilir. [[K7 s. 2033]]'],
  ],
  kas: [
    ['Spazm', 'Santral α₂ agonizması', 'Tizanidin', 'Multipl skleroz, bel ağrısı veya spastik diplejideki kas spazmı tizanidine yanıt verebilir. [[K7 s. 2033]] Siklobenzaprin de yararlı olabilir, ancak kesin etki mekanizması bilinmez. [[K7 s. 2033]]'],
    ['Spastisite', 'GABA-B reseptörü', 'Sürekli intratekal baklofen', 'Baklofen özellikle multipl skleroz veya omurilik yaralanmasına bağlı spazmda sürekli intratekal infüzyonla etkili olabilir. [[K7 s. 2033]]'],
    ['Fokal distoni', 'Motor uçta asetilkolin salımı ↓', 'Onabotulinumtoksin A', 'Enjekte edilen toksin motor sinir uçlarında asetilkolin salımını engeller, duysal liflerde bu etki görülmez. [[K7 s. 2042]] İstemsiz kasılmaya bağlı fokal distoni ve spastisitede kullanımını çalışmalar destekler. [[K7 s. 2042]]'],
  ],
  steroid: [
    ['Glukokortikoid', 'Yüksek doz / uzun kullanım', 'Metabolik ve doku etkileri', 'Aşırı glukokortikoid etki hipertansiyon, hiperglisemi ve Cushing görünümüne yol açabilir. [[K7 s. 2034]] Diyabetli hastada enjeksiyondan sonra da kan şekeri yükselebilir. [[K7 s. 2034]]'],
    ['Mineralokortikoid', 'Sodyum tutulumu', 'Kalp yetersizliği riski', 'Aşırı mineralokortikoid etki sodyum retansiyonu ve hipokalemi yapar, konjestif kalp yetersizliğini tetikleyebilir. [[K7 s. 2034]]'],
    ['Partikül', 'Kazara arter içine enjeksiyon', 'Tıkanma ve nöral hasar', 'Birçok preparat süspansiyondur ve partikül boyutu kazara arter içi enjeksiyonda nöral hasar riskini etkileyebilir. [[K7 s. 2034]] Kitap, baş ve boyun gibi damardan zengin alanlarda görece küçük partikül gerekçesiyle deksametazonu tercih eder. [[K7 s. 2034]]'],
  ],
  infuzyon: [
    ['Başlangıç', 'Lidokain veya prokain', 'Yavaş bolus / sürekli infüzyon', 'Sistemik uygulama sedasyon ve santral analjezi sağlar, nöropatik ağrıda zaman zaman kullanılır. [[K7 s. 2035]] Analjezi ilacın farmakokinetik etki süresini aşarak ağrı döngüsünü kırabilir. [[K7 s. 2035]]'],
    ['Toksisite', 'Tinnitus, nistagmus veya sedasyon', 'İnfüzyonu yavaşlat / durdur', 'Peltek konuşma, tinnitus, aşırı sedasyon veya nistagmus geliştiğinde nöbete ilerlemeyi önlemek için infüzyon yavaşlatılır veya kesilir. [[K7 s. 2035]]'],
    ['Olumlu yanıt', 'Antikonvülzana yetersiz yanıt', 'Oral meksiletin düşünülebilir', 'Antikonvülzanla yeterli rahatlama sağlanamazken intravenöz lokal anesteziğe yanıt alınması, uzun süreli oral antiaritmik tedaviden yarar görebilecek hastayı işaret edebilir. [[K7 s. 2035]]'],
  ],
  morfin: [
    ['Gereksinimi belirle', 'Hızlı salımlı oral morfin', 'Etkin yarı ömür 2–4 saat', 'Orta veya şiddetli kanser ağrısında hızlı salımlı oral morfinle günlük toplam gereksinim belirlenebilir. [[K7 s. 2036]]'],
    ['İdameyi düzenle', 'Aynı günlük toplam doz', 'Uzamış salım, 8–24 saat arayla', 'Günlük gereksinim belirlendikten sonra aynı toplam miktar uzamış salımlı morfinle, preparata göre 8–24 saat aralıklarla verilebilir. [[K7 s. 2036–2037]]'],
    ['Atak ağrısını ayır', 'İdame sırasında ağrı atağı', 'Gerektiğinde hızlı salım', 'Hızlı salımlı morfin bu aşamada yalnızca atak ağrısı için gerektiğinde kullanılır. [[K7 s. 2037]] Oral transmukozal fentanil pastili (200–1600 µg) diğer bir seçenektir, ancak maliyeti çok yüksektir. [[K7 s. 2037]]'],
  ],
};

const AG01E_RESIM = {
  pompa: {
    resim: 'img/agri/01e-pompa.webp', boy: 683, giris: 'Kesitte sırt üstte, ön karın duvarı alttadır. Pompa ile kateter ucunu birleştiren yolu izleyin. [[K7 s. 2039–2040]]',
    noktalar: [
      { x: 132, y: 555, ad: 'İmplante pompa', metin: 'İlaç rezervuarı anterolateral karın duvarındaki pompadadır ve cilt üzerinden belirli aralıklarla doldurulur. [[K7 s. 2039–2040]]' },
      { x: 43, y: 283, ad: 'Yan duvar tüneli', metin: 'İnce kateter kostal kenarın altından yan duvarı dolaşır ve karın duvarındaki pompayı intratekal aralığa bağlar. [[K7 s. 2039–2040]]' },
      { x: 514, y: 153, ad: 'Posterior intratekal uç', metin: 'Posterior girişten ilerletilen kateterin ucu intratekal aralıkta kalır, burada oluşan granülom ilaç sunumunun etkinliğini azaltabilir. [[K7 s. 2039]]' },
    ],
  },
  bant: {
    resim: 'img/agri/01e-bant.webp', boy: 437, giris: 'İlacı içeren bölmeden deriye doğru ilerleyin ve geçiş hızını belirleyen katmanı bulun. [[K7 s. 2041]]',
    noktalar: [
      { x: 511, y: 120, ad: 'Fentanil rezervuarı', metin: 'Rezervuarda bulunan yüksek miktardaki fentanil, ilacın deriden difüzyonunu sağlayan itici gücü oluşturur. [[K7 s. 2041]]' },
      { x: 216, y: 160, ad: 'Mikrogözenekli membran', metin: 'Rezervuar ile deri arasında bulunan bu membran banttan ilaç çıkış hızını sınırlar. [[K7 s. 2041]]' },
      { x: 688, y: 174, ad: 'Yapışkan polimer', metin: 'Yapışkan polimer ve hız sınırlayıcı membran ilaç rezervuarını deriden ayırır. [[K7 s. 2041]]' },
      { x: 355, y: 193, ad: 'Stratum korneum', metin: 'Deri yüzeyindeki bu tabaka, fentanilin deri yoluyla emilmesinin önündeki başlıca engeldir. [[K7 s. 2041]]' },
      { x: 767, y: 348, ad: 'Dermis', metin: 'Dermis ikincil depo işlevi görür, bant çıkarıldıktan sonra birkaç saat daha emilim olmasını bu depo açıklar. [[K7 s. 2041]]' },
    ],
  },
};

function ag01eSekil(id, baslik) {
  const dallar = AG01E_SEMA[id];
  const liste = dallar && id !== 'plato' ? '<ul class="ag01e-liste">' + dallar.map(d => '<li><b>' + d[0] + '.</b> ' + d[3] + '</li>').join('') + '</ul>' : '';
  const okuma = AG01E_RESIM[id] ? AG01E_RESIM[id].noktalar.map(n => '<p><b>'+n.ad+'.</b> '+n.metin+'</p>').join('') : id === 'plato' ? dallar.map(d => '<p>' + d[3] + '</p>').join('') : '';
  return liste + '<div class="viz ag01e-sekil"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="ag01e_' + id + '">' + okuma + '</div><p class="viz-cap" aria-live="polite"></p></div>';
}

SAYFALAR['dersler/agri/01e'] = {
  grup: 'dersler', eyebrow: 'Ağrı · Bölüm 1 · Ders 01e', baslik: 'Kronik ağrıda farmakolojik tedavi',
  lede: 'Nöropatik ağrıda spontan sinir deşarjları, spazmda kas etkinliği, kanser ağrısında ise gün boyu analjezi ve atak ağrısı farklı tedavi hedefleridir. [[K7 s. 2033–2037]]',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${AG01E_NAV.map(([id,ad]) => '<button type="button" data-scroll="ag01e-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01e-nonopioid">
<h2>Parasetamol ve NSAİİ seçerken hangi risk öne çıkar?</h2>
<p>Oral nonopioid analjezikler arasında salisilatlar, parasetamol ve nonsteroid antiinflamatuvar ilaçlar (NSAİİ) yer alır. [[K7 s. 2030]] Prostaglandinler nosiseptif girdiye duyarlılığı artırır ve ağrı sinyalini güçlendirir. [[K7 s. 2030]]</p>
${ag01eSekil('cox','COX-1 ve trombositlerin bir araya gelmesi')}
<p>NSAİİ’lerin siklooksijenazı (COX) baskılaması analjezik, antipiretik ve antiinflamatuvar etkilerini açıklar. [[K7 s. 2030]] Hem periferik hem santral etkileri olması muhtemeldir, özellikle ortopedik ve jinekolojik cerrahi sonrası ağrı iyi yanıt verebilir. [[K7 s. 2030–2031]] <a href="#/dersler/farmakoloji/10c">COX ve parasetamol farmakolojisi</a></p>
<ul class="ag01e-liste">
<li><b>Parasetamol ve karaciğer.</b> Yan etkileri azdır ancak yüksek doz hepatotoksiktir. [[K7 s. 2030]] Kitabın erişkin için verdiği günlük üst sınır 3000 mg’dır, önceki sınır 4000 mg/gün olarak belirtilir. [[K7 s. 2030]] İzoniazid, zidovudin, barbitüratlar ve alkol toksisiteyi artırabilir. [[K7 s. 2030]]</li>
<li><b>Emilim ve eliminasyon.</b> Oral nonopioidler bağırsaktan iyi emilir, yiyecek emilimi geciktirse de biyoyararlanımı değiştirmez. [[K7 s. 2031]] Çoğu proteine yüksek oranda (&gt;%80) bağlanır ve varfarin gibi ilaçları bağlanma yerinden ayırabilir. [[K7 s. 2031]] Hepatik metabolizma ve böbrekten atılım nedeniyle karaciğer veya böbrek işlev bozukluğunda doz azaltılır ya da alternatif seçilir. [[K7 s. 2031]]</li>
<li><b>Mide ve böbrek.</b> Doz artışını özellikle peptik ülser ve böbrek yetersizliği sınırlar. [[K7 s. 2030]] Aspirin ve diğer NSAİİ’lerle mide rahatsızlığı, yanma, bulantı ve gastrik mukozada ülser görülebilir. [[K7 s. 2031]] Diklofenağın jel veya bant biçimi oral kullanıma göre daha az mide yakınmasına yol açabilir. [[K7 s. 2031]] Akut böbrek hasarı özellikle önceden böbrek işlev bozukluğu olanlarda görülebilir. [[K7 s. 2031]]</li>
<li><b>Trombosit.</b> Seçici COX-2 inhibitörleri dışında agregasyon azalır. [[K7 s. 2031]] Aspirinin etkisi geri dönüşsüzdür ve 1–2 hafta sürer, diğer NSAİİ’lerde etki geri dönüşlüdür ve yaklaşık beş eliminasyon yarı ömrü (24–96 saat) sürer. [[K7 s. 2031]] Çoğu günübirlik işlemde bu etki ameliyat sonrası kanama sıklığını belirgin artırmaz. [[K7 s. 2031]]</li>
<li><b>Diğer riskler.</b> Baş dönmesi, baş ağrısı ve uyku hali görülebilir. [[K7 s. 2031]] Nazal polip, rinit ve astım birlikteliğinde bronkospazm ağırlaşabilir. [[K7 s. 2031]] Suçiçeği veya influenza geçiren çocukta aspirin Reye sendromunu tetikleyebileceğinden kullanılmamalıdır. [[K7 s. 2031]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01e-noropati">
<h2>Nöropatik ağrıda adjuvan seçimi</h2>
<p>Antidepresanlar özellikle nöropatik ağrıda yararlıdır ve analjezi için gereken doz depresyon tedavisindekinden düşüktür. [[K7 s. 2031]]</p>
${ag01eSekil('sinir','Sinapsta geri alım nasıl değişir?')}
<h3>Antidepresanlar</h3>
<p>Eski trisiklikler analjezide seçici serotonin geri alım inhibitörlerinden (SSRI) daha etkili görünür. [[K7 s. 2032]] Serotonin ve noradrenalin geri alım inhibitörleri (SNRI) analjezi ile yan etkiler arasında en uygun dengeyi sağlayabilir. [[K7 s. 2032]] Antidepresanlar opioid etkisini güçlendirir ve sıklıkla uyku düzenini iyileştirir. [[K7 s. 2032]] <a href="#/dersler/farmakoloji/18b">Antidepresanların farmakolojisi</a></p>
<p>Kitap, grup genelinde belirgin hepatik ilk geçiş ve yüksek protein bağlanması tarif eder. [[K7 s. 2032]] Çoğu lipofiliktir, dağılım hacmi geniştir ve eliminasyon yarı ömrü 1–4 gündür, birçoğunun aktif metaboliti vardır. [[K7 s. 2032]]</p>
<ul class="ag01e-liste">
<li><b>Reseptörden yan etkiye.</b> Antimuskarinik etkiler ağız kuruluğu, akomodasyon güçlüğü, idrar retansiyonu ve kabızlık yapar. [[K7 s. 2032]] Antihistaminik etkiler sedasyon ve mide pH’sında artış, α-adrenerjik blokaj ortostatik hipotansiyon yapabilir. [[K7 s. 2032]] Kinidin benzeri etki atriyoventriküler blok, QT uzaması ve torsades de pointes ile ilişkilidir. [[K7 s. 2032]]</li>
<li><b>İki SNRI.</b> Milnasipran ve duloksetin ABD’de fibromiyalji tedavisi için onaylıdır. [[K7 s. 2032]] Milnasipranın yarı ömrü 8 saattir, karaciğerde çok az metabolize olur ve çoğu değişmeden idrarla atılır. [[K7 s. 2032]] Duloksetin nöropatik ağrı ve depresyonda da yararlıdır, yarı ömrü 12 saattir ve karaciğerde oluşan metabolitlerinin çoğu idrarla atılır. [[K7 s. 2032]]</li>
<li><b>SNRI seçmeden önce.</b> Mutlak veya göreli kontrendikasyonlar arasında bilinen aşırı duyarlılık, monoamin oksidaz inhibitörleri (MAOİ) dahil santral etkili ilaç kullanımı, karaciğer veya böbrek işlev bozukluğu, kontrolsüz dar açılı glokom ve intihar düşüncesi bulunur. [[K7 s. 2032]]</li>
<li><b>SNRI ile izlem.</b> Sık bildirilen etkiler bulantı, kusma, kabızlık, ağız kuruluğu, baş ağrısı, baş dönmesi, uykusuzluk, aşırı terleme, sıcak basması, çarpıntı ve hipertansiyondur. [[K7 s. 2032]]</li>
</ul>
<h3>Antikonvülzanlar ve nöroleptikler</h3>
<p>Sık kullanılan antikonvülzanlar fenitoin, karbamazepin, valproik asit, klonazepam ve gabapentindir. [[K7 s. 2035]] Kitap bu grubu genel olarak proteine yüksek bağlanma ve görece uzun yarı ömürle tanımlar. [[K7 s. 2035]] <a href="#/dersler/farmakoloji/18c">İlaçlara göre antikonvülzan farmakolojisi</a></p>
<ul class="ag01e-liste">
<li><b>Endikasyon ve yanıt.</b> Pregabalin diyabetik periferik nöropati ve fibromiyalji için onaylıdır, diğer nöropatik ağrılarda da yaygın kullanılır. [[K7 s. 2035]] Lamotrijin ve topiramat etkili olabilir, levetirasetam ve okskarbazepin de adjuvan olarak kullanılmıştır. [[K7 s. 2035]] Gabapentin ve pregabalin akut ameliyat sonrası ağrıda da adjuvan olarak yarar sağlayabilir. [[K7 s. 2035]]</li>
<li><b>İzlem.</b> Karbamazepin yavaş ve öngörülemez emildiğinden en iyi etkiyi sağlamak için kan düzeyi izlenir. [[K7 s. 2035]] Fenitoin etkili olabilir, ancak diş eti hiperplazisine yol açabilir. [[K7 s. 2035]]</li>
<li><b>Dopamin blokajı.</b> Flufenazin, haloperidol, klorpromazin ve perfenazinin yararı muhtemelen mezolimbik dopamin reseptör blokajıyla ilişkilidir. [[K7 s. 2033]] Nigrostriatal blokaj maske yüz, küçük ve hızlanan adımlarla yürüme, dişli çark rijiditesi ve bradikinezi yapabilir. [[K7 s. 2033]]</li>
<li><b>Akut ve geç hareket bozuklukları.</b> Okülojirik kriz ve tortikollis akut distonilerdir. [[K7 s. 2033]] Uzun kullanımda akatizi (yerinde duramama) veya tardif diskinezi (dilde istemsiz koreoatetoid hareketler, dudak şapırdatma, gövdede dengesizlik) gelişebilir. [[K7 s. 2033]] Birçok nöroleptiğin ayrıca antihistaminik, antimuskarinik ve α-adrenerjik bloke edici etkileri vardır. [[K7 s. 2033]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01e-spazm">
<h2>Kas spazmı, spastisite ve fokal distoni</h2>
<p>Antispazmodikler kas-iskelet sistemi zorlanmalarında ve spazm veya kontraktüre eşlik eden ağrıda yararlı olabilir. [[K7 s. 2033]]</p>
${ag01eSekil('kas','Motor sinir ucunda botulinum toksininin etkisi')}
<p class="note"><b>Baklofen kesilirse.</b> İntratekal tedavinin aniden kesilmesi ateş, bilinç değişikliği, belirgin spastisite veya rijidite, rabdomiyoliz ve ölümle ilişkilendirilmiştir. [[K7 s. 2033]]</p>
<p>Onabotulinumtoksin A’nın ağrı sendromlarında enjeksiyonla kullanımı artmıştır ve ABD’de kronik migrenin önlenmesi için FDA onayı vardır. [[K7 s. 2042]] Analjeziyi açıklamak için lokal kan akımında düzelme, spazmın çözülmesi ve sinir lifleri üzerindeki kas basısının kalkması önerilmiştir. [[K7 s. 2042]]</p></section>
<section class="wrap blk ders-sec" id="ag01e-steroid">
<h2>Kortikosteroidlerde etki profili ve enjeksiyon riski</h2>
<p>Glukokortikoidler ağrı tedavisinde antiinflamatuvar ve olası analjezik etkileri için kullanılır. [[K7 s. 2033]] Uygulama topikal veya oral olabileceği gibi intravenöz, subkutan, bursa içi, eklem içi veya epidural de olabilir. [[K7 s. 2033]]</p>
${ag01eSekil('steroid','Süspansiyon partikülü arter dalına ulaşırsa')}
<p>Yüksek doz veya uzun kullanımda enfeksiyona yatkınlık, peptik ülser, osteoporoz, femur başında aseptik nekroz, proksimal miyopati, katarakt ve nadiren psikoz gelişebilir. [[K7 s. 2034]]</p>
<h3>Yedi preparatın karşılaştırması</h3>
<p>Her kartta önce uygulama yolları, ardından göreli glukokortikoid ve mineralokortikoid etkinlik, eşdeğer doz ve yarı ömür yer alır. [[K7 s. 2034]]</p>
<div class="ag01e-kartlar">${[
  ['Hidrokortizon','Oral, enjeksiyon, topikal','1','1','20','8–12'],
  ['Prednizon','Oral','4','0,8','5','12–36'],
  ['Prednizolon','Oral, enjeksiyon','4','0,8','5','12–36'],
  ['Metilprednizolon','Oral, enjeksiyon, topikal','5','0,5','4','12–36'],
  ['Triamsinolon','Oral, enjeksiyon, topikal','5','0,5','4','12–36'],
  ['Betametazon','Oral, enjeksiyon, topikal','25','0','0,75','36–72'],
  ['Deksametazon','Oral, enjeksiyon, topikal','25','0','0,75','36–72'],
].map(([ad,yol,g,m,doz,saat]) => '<div class="card"><h4>'+ad+'</h4><p>'+yol+'<br>Glukokortikoid etkinlik '+g+' · Mineralokortikoid etkinlik '+m+'<br>Eşdeğer doz '+doz+' mg · Yarı ömür '+saat+' saat. [[K7 s. 2034]]</p></div>').join('')}</div>
</section>
<section class="wrap blk ders-sec" id="ag01e-lokal">
<h2>Nöropatik ağrıda lokal anestezik ve klonidin</h2>
<p>Sistemik lokal anestezik uygulanırken analjezik yanıtla birlikte erken toksisite belirtileri de izlenir. [[K7 s. 2035]]</p>
${ag01eSekil('infuzyon','Toksisite bulgusunda infüzyon akışı')}
<ul class="ag01e-liste">
<li><b>İntravenöz seçenekler.</b> Kitap lidokain için 5–30 dakikada toplam 1–5 mg/kg, prokain için 1–2 saatte toplam 200–400 mg bildirir. [[K7 s. 2035]]</li>
<li><b>İnfüzyon boyunca.</b> Yetkin personel EKG’yi, kan basıncını, solunumu, nabız oksimetresini ve mental durumu izlemeli, tam resüsitasyon donanımı hemen erişilebilir olmalıdır. [[K7 s. 2035]] <a href="#/dersler/farmakoloji/11a">Lokal anestezik toksisitesi</a></li>
<li><b>Oral devam seçeneği.</b> Sınıf IB antiaritmik meksiletin genellikle iyi tolere edilir, kitapta 6–8 saatte bir 150–300 mg olarak verilir. [[K7 s. 2035]]</li>
<li><b>Lokal uygulama.</b> %5’e kadar topikal lidokain bazı nöropatik ağrılarda yararlı olabilir. [[K7 s. 2035]] Postherpetik nevralji için onaylı %5’lik bandın her birinde 700 mg lidokain bulunur. [[K7 s. 2035–2036]] Kuru ve sağlam deriye 1–3 bant uygulanabilir, 12 saat uygulamayı 12 saatlik bantsız dönem izler. [[K7 s. 2036]]</li>
</ul>
<h3>α₂ agonistiyle inen inhibisyonu güçlendirmek</h3>
<p>α₂-adrenerjik agonistlerin temel etkisi omurilik arka boynuzundaki inen inhibitör yolları etkinleştirmektir. [[K7 s. 2036]] Epidural ve intratekal uygulama özellikle nöropatik ağrıda ve opioid toleransında etkilidir. [[K7 s. 2036]]</p>
<p>Doğrudan etkili α₂ agonisti klonidin şiddetli ağrıda adjuvandır. [[K7 s. 2036]] Oral dozu günde iki kez 0,1–0,3 mg’dır, transdermal bant günde 0,1–0,3 mg verir ve genellikle 7 gün uygulanır. [[K7 s. 2036]] Epidural veya intratekal infüzyonda lokal anesteziğe ya da opioide eklenmesi özellikle nöropatik ağrıda sinerji, analjezi süresinde uzama veya her ikisini sağlayabilir. [[K7 s. 2036]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01e-oral">
<h2>Oral opioidler: sürekli ağrı ve atak ağrısı</h2>
<p>Kanser ağrısında idame tedavisini düzenlerken günlük toplam gereksinim ile gün içindeki geçici ağrı atakları ayrı değerlendirilir. [[K7 s. 2036–2037]]</p>
${ag01eSekil('morfin','Oral morfin idamesinde atak ağrısı')}
<p>Sık reçete edilen oral opioidler kodein, oksikodon ve hidrokodondur. [[K7 s. 2036]] İyi emilseler de hepatik ilk geçiş sistemik dolaşıma ulaşan miktarı sınırlar. [[K7 s. 2036]] Karaciğerde biyotransformasyon ve konjugasyonu böbrekten atılım izler, kodein karaciğerde morfine dönüşür. [[K7 s. 2036]] <a href="#/dersler/farmakoloji/10a">Opioid reseptörleri ve morfin</a> · <a href="#/dersler/farmakoloji/10b">Diğer opioidler ve antagonistler</a></p>
<ul class="ag01e-liste">
<li><b>Tramadol.</b> Bu sentetik oral opioid nöronal noradrenalin ve serotonin geri alımını da baskılar. [[K7 s. 2036]] Analjezisi kodein–parasetamol kombinasyonuna benzer görünür, solunum depresyonu belirgin olarak daha azdır ve mide boşalmasına etkisi küçüktür. [[K7 s. 2036]] Serotonin sendromu riski nedeniyle SSRI, SNRI veya MAOİ kullananlarda kitap tramadolü kontrendike sayar. [[K7 s. 2036]]</li>
<li><b>Tapentadol.</b> Akut ve kronik ağrıda kullanılan bu μ-opioid agonisti noradrenalin geri alımını da baskılar. [[K7 s. 2037]] Bulantı, kusma ve kabızlık daha az olabilir, ancak serotonin sendromu riski nedeniyle MAOİ, SSRI veya SNRI ile birlikte kullanılmamalıdır. [[K7 s. 2037]]</li>
<li><b>Hidromorfon ve metadon.</b> Hidromorfon daha az yan etki nedeniyle özellikle ileri yaştakilerde ve böbrek işlev bozukluğunda morfine alternatiftir. [[K7 s. 2037]] Metadonun yarı ömrü 15–30 saattir, klinik etki ise daha kısa ve değişken olup genellikle 6–8 saat sürer. [[K7 s. 2037]]</li>
</ul>
<h3>Yan etki, tolerans ve bağımlılığı ayırt etmek</h3>
<p>Oral opioidlerin yan etkileri diğer sistemik uygulamalardakilere benzer. [[K7 s. 2036]] Sabit aralıkla tedavide sıklıkla laksatif veya dışkı yumuşatıcı gerekir, kronik opioid alanların çoğunda dışkı yumuşatıcıya ihtiyaç sürer. [[K7 s. 2036–2037]]</p>
<ul class="ag01e-liste">
<li><b>Semptomları yönetme.</b> Bulantı için transdermal skopolamin, oral meklizin veya metoklopramid kullanılabilir. [[K7 s. 2037]] Kitap aşırı sedasyon için dekstroamfetamin veya metilfenidatı sabah 5 mg ve öğleden sonra erken saatte 5 mg olarak bildirir. [[K7 s. 2037]] Olası opioide bağlı solunum depresyonu için nalokson da reçete edilebilir. [[K7 s. 2037]]</li>
<li><b>Tolerans.</b> Aynı analjeziyi sürdürmek için giderek daha yüksek doz gerekmesidir. [[K7 s. 2037]] Gelişimi kişiden kişiye değişir, sedasyon, bulantı ve solunum depresyonu azalabilirken kabızlık sıklıkla sürer. [[K7 s. 2037]]</li>
<li><b>Fiziksel bağımlılık.</b> İlacın ani kesilmesi veya dozun aniden belirgin azaltılması yoksunluk belirtilerini ortaya çıkarır. [[K7 s. 2037]] Uzun süre yüksek doz alan tüm hastalarda fiziksel bağımlılık gelişir ve opioid antagonisti verilmesi de yoksunluğu tetikleyebilir. [[K7 s. 2037]]</li>
<li><b>Psikolojik bağımlılık.</b> İlacı elde etme isteği etrafında gelişen davranış değişiklikleriyle tanınır ve kanser hastalarında seyrektir. [[K7 s. 2037]]</li>
<li><b>Periferik antagonist.</b> Kan-beyin bariyerini geçmeyen metilnaltrekson veya alvimopan, analjeziyi belirgin azaltmadan sistemik yan etkileri hafifletebilir. [[K7 s. 2037]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01e-spinal">
<h2>Oral yol yetersiz kaldığında: infüzyon ve spinal pompa</h2>
<p>Ağrı belirgin şiddetlenmiş veya niteliği değişmişse tanının doğruluğu ve hastalığın ilerlemiş olma olasılığı yeniden değerlendirilir. [[K7 s. 2038]] Oral rejim yetersizse veya tolere edilemiyorsa intravenöz, spinal veya transdermal yol düşünülebilir. [[K7 s. 2038]]</p>
${ag01eSekil('pompa','İmplante sistem: karın duvarından posterior intratekal aralığa')}
<p>Kanser ağrısında cerrahi, radyoterapi, kemoterapi, hormon tedavisi veya nöroliz de yarar sağlayabilir. [[K7 s. 2038]] İntramüsküler opioid, emilimin öngörülememesi ve klinik etkinin gecikmesi ya da değişkenliği nedeniyle nadiren uygun seçenektir. [[K7 s. 2038]]</p>
<ul class="ag01e-liste">
<li><b>Parenteral yol.</b> Aralıklı intravenöz uygulama, sürekli intravenöz infüzyon veya ikisinin birlikteliği genellikle tercih edilir, subkutan uygulama da mümkündür. [[K7 s. 2038]] Taşınabilir pompanın hasta kontrollü analjezi özelliği, hastanın atak ağrısında ek doz uygulamasına olanak verir. [[K7 s. 2038]]</li>
<li><b>Spinal yol.</b> Diğer tekniklerle yetersiz analjezi veya kabul edilemez yan etki yaşayanlarda epidural ya da intratekal opioid, daha düşük toplam doz ve daha az sistemik yan etkiyle analjezi sağlar. [[K7 s. 2038]] Aralıklı bolusa göre sürekli spinal infüzyon ilaç gereksinimini, yan etkileri ve kateter tıkanma olasılığını azaltır. [[K7 s. 2038]] İntratekal morfin veya hidromorfon bazen miyoklonusa yol açabilir. [[K7 s. 2038]]</li>
<li><b>Sistem seçimi.</b> Uzun süreli epidural veya intratekal kateter perkütan yerleştirilebilir ya da cerrahi olarak implante edilebilir. [[K7 s. 2038]] Yürüyebilen hasta epidural katetere bağlı hafif bir dış pompa taşıyabilir. [[K7 s. 2038]] Beklenen yaşam süresi haftalarla sınırlıysa tünelli epidural kateter, birkaç ay veya daha uzunsa implante sistem daha uygundur. [[K7 s. 2039]]</li>
<li><b>Etkinlik ve konum.</b> Önce geçici kateterle analjezi sınanır, ardından kalıcı kateterin doğru konumu kontrastlı floroskopiyle doğrulanır. [[K7 s. 2038]] Tam implante intratekal sistemin pompası dışarıdan programlanabilir ve rezervuarı düzenli aralıklarla perkütan doldurulur. [[K7 s. 2038–2039]]</li>
<li><b>Güzergâh.</b> Sağ lateral dekübit pozisyonu hem intratekal aralığa hem ön karın duvarına erişim sağlar. [[K7 s. 2039]] Posterior insizyondan iğne intratekal aralığa ilerletilir, kateter iğneden geçirilerek posterior intratekal aralığa yerleştirilir. [[K7 s. 2039]] Proksimal uç sabitlenir, distal uç kostal kenarın altından yan duvar çevresinde tünellenerek anterolateral karın duvarındaki pompaya götürülür. [[K7 s. 2039–2040]]</li>
</ul>
${ag01eSekil('yolsec','Spinal tedavide beklenen süre ve sistem seçimi')}
<h3>Etki azalırsa veya komplikasyon gelişirse</h3>
<ul class="ag01e-liste">
<li><b>Tolerans ve granülom.</b> En sık sorun intratekal opioide toleranstır, genellikle yavaş gelişir ancak seyri her zaman yavaş değildir. [[K7 s. 2040]] Kateter ucundaki inflamatuvar kitle de etkinliği azaltabilir. [[K7 s. 2039]]</li>
<li><b>Adjuvan seçenekleri.</b> Aralıklı lokal anestezik veya opioidle birlikte bupivakain ya da ropivakain (2–24 mg/gün), klonidin veya GABA agonisti baklofen kullanılabilir. [[K7 s. 2040]] Klonidin özellikle nöropatik ağrıda yararlıdır, yüksek dozda hipotansiyon ve bradikardi olasılığı artar. [[K7 s. 2040]]</li>
<li><b>Klonidin birimlerini okurken.</b> Kitap 2–4 µg/kg/saat ve 48–800 µg/gün aralıklarını aynı cümlede verir, hangi koşulda hangisinin geçerli olduğunu açıklamaz. [[K7 s. 2040]] Bunlar kaynakta eşdeğerliği gösterilmiş bir doz çifti değildir. [[K7 s. 2040]]</li>
<li><b>Enfeksiyon ve hata.</b> Lokal deri enfeksiyonu, pompa cebi enfeksiyonu, menenjit ve diğer enfeksiyonlar gelişebilir. [[K7 s. 2040]] Çıkış yerine yakın gümüş emdirilmiş manşet yüzeyel enfeksiyonları azaltabilir. [[K7 s. 2040]] Programlama, rezervuar doldurma veya ilaç dilüsyonu hataları kalıcı hasara ya da ölüme yol açabilir. [[K7 s. 2040]]</li>
<li><b>Hematom ve solunum.</b> Epidural hematom yerleştirmeden hemen sonra veya günler sonra belirti verebilir. [[K7 s. 2040]] Spinal opioid aşırı dozuna bağlı solunum depresyonunda pompa infüzyon hızı en düşük ayara indirilip intravenöz nalokson infüzyonu başlanabilir. [[K7 s. 2040–2041]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01e-deri">
<h2>Fentanil bandı: yavaş başlangıç, gecikmiş sonlanma</h2>
<p>Özellikle oral ilaç alınamadığında transdermal fentanil, uzamış salımlı oral morfin veya oksikodona alternatif olabilir. [[K7 s. 2041]]</p>
${ag01eSekil('bant','Rezervuarlı bantta ilacın deriye geçtiği katmanlar')}
<p>Kitabın tarif ettiği tasarımda 10 mg fentanil transdermal difüzyon için yüksek itici güç oluşturur. [[K7 s. 2041]] Deriden emilimin başlıca engeli stratum korneumdur, dermis ise ikincil depo olarak işlev görür. [[K7 s. 2041]] Bant çıkarıldıktan sonra emilim saatlerce sürebilir ve bu yolla hepatik ilk geçiş atlanır. [[K7 s. 2041]]</p>
<ul class="ag01e-liste">
<li><b>Nominal hız ve süre.</b> Kitapta 25, 50, 75 ve 100 µg/saatlik bantlar 2–3 gün ilaç sağlar. [[K7 s. 2041]] En büyük bandın karşılığı kaynakta 60 mg/gün intravenöz morfin olarak verilir. [[K7 s. 2041]]</li>
<li><b>Plato.</b> Kandaki fentanil 12–40 saatte platoya ulaşır. [[K7 s. 2041]] Ortalama konsantrasyonlar 50 µg/saat için 1 ng/mL, 75 µg/saat için 1,5 ng/mL ve 100 µg/saat için 2 ng/mL’dir. [[K7 s. 2041]] Hastalar arası değişkenlik nedeniyle kitap gerçekleşen sunum hızını 50–200 µg/saat aralığında bildirir. [[K7 s. 2041]]</li>
<li><b>Değişen gereksinim.</b> Başlıca dezavantajlar ilaç sunumunun yavaş başlaması ve değişen opioid gereksinimine göre dozun hızla değiştirilememesidir. [[K7 s. 2041]] Bantların amaç dışı kullanıma yönlendirilmesi çok sayıda kazara ölümle ilişkilendirilmiştir. [[K7 s. 2041]]</li>
</ul>
${ag01eSekil('plato','Bant hızı ve ortalama plato konsantrasyonu')}
<h3>Kanser dışı kronik ağrıda yarar ve risk</h3>
<p>Fiziksel bağımlılık, bağımlılık bozukluğu, aşırı doz, endokrin değişiklikler, bağışıklık işlevinde bozulma, hiperaljezi ve yaşamı tehdit edebilen solunum depresyonu opioidlerin önemli riskleridir. [[K7 s. 2041]] Kanser dışı kronik ağrıda riskler beklenen veya elde edilen yararı aşabilir, bu nedenle tedavinin etkinliği ve uygunluğu sorgulanmaktadır. [[K7 s. 2041]] Kitap, ABD Hastalık Kontrol ve Önleme Merkezlerinin riskleri azaltmak amacıyla 2016’da yayımladığı kronik ağrıda opioid reçeteleme rehberini anmaktadır. [[K7 s. 2041]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01e-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="ag01e-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01e-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01e-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01e-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Oral opioid alan kanser hastasında ağrının niteliği değiştiğinde değerlendirmeye nereden başlarsınız? Oral tedavi artık tolere edilemiyorsa uygulama yolunu ve uzun süreli sistemi nasıl seçersiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Ağrının kaynağını ve hastalıkta ilerlemeyi yeniden değerlendirir, uygun olguda cerrahi, radyoterapi, kemoterapi, hormon tedavisi veya nörolizi gözden geçiririm. [[K7 s. 2038]]</li>
<li>İntravenöz aralıklı veya sürekli uygulamayı ve ataklar için hasta kontrollü analjeziyi değerlendiririm. [[K7 s. 2038]] Gereksinim hızlı değişiyorsa fentanil bandının yavaş başlaması ve çıkarıldıktan sonra da emilimin sürmesi seçimimi etkiler. [[K7 s. 2041]]</li>
<li>Analjezi yetersiz veya sistemik yan etkiler kabul edilemezse spinal yolu değerlendiririm, geçici kateterle etkinliği sınarım. [[K7 s. 2038]] Haftalarla sınırlı beklentide tünelli epidural kateteri, aylar veya daha uzun beklentide implante pompayı değerlendiririm. [[K7 s. 2039]]</li>
<li>Kalıcı konumu kontrastla doğrularım, izlemde tolerans, uç granülomu, enfeksiyon, hematom ve solunum depresyonunu göz önünde tutarım. [[K7 s. 2038–2041]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Posterior intratekal ucu ve anterolateral karın duvarındaki pompayı işaretleyin, aralarını kostal kenarın altından yan duvarı dolaşan kateterle birleştirin. [[K7 s. 2039–2040]]</div>
<h3>Ek sorular</h3><ul><li>Doz gereksiniminin artmasıyla ilacın ani kesilmesinde görülen belirtileri nasıl ayırırsınız?</li><li>Spinal opioid aşırı dozunda pompa ve antagonist için hangi iki adımı anlatırsınız?</li><li>Bant çıkarıldıktan sonra emilimi hangi doku sürdürür?</li></ul></section>
<section class="wrap blk ders-sec" id="ag01e-ozet"><h2>Özet</h2><ul class="ozet">
<li>NSAİİ seçiminde trombosit, mide, böbrek ve tromboz risklerini birlikte değerlendirin. [[K7 s. 2030–2031]]</li>
<li>Nöropatik ağrıda antidepresanla analjezi depresyon tedavisinden düşük dozda görülebilir, antikonvülzanlar ise spontan deşarjları baskılayabilir. [[K7 s. 2031–2032]] [[K7 s. 2034–2035]]</li>
<li>İntravenöz lokal anesteziğe yanıtı izlerken erken toksisite bulgularını da arayın. [[K7 s. 2035]]</li>
<li>Kanser ağrısında idame ile atak dozunu ayırın, ağrının niteliği değiştiğinde tanıyı ve hastalığın seyrini yeniden değerlendirin. [[K7 s. 2036–2038]]</li>
<li>İntratekal pompa ve transdermal bantta ilaç sunumu farklıdır, banda bağlı emilim bant çıkarıldığında hemen bitmez. [[K7 s. 2038–2041]]</li>
</ul><div data-viz="tamam" data-modul="agri" data-bolum="01e"></div>
<nav class="ders-gec" aria-label="Ders geçişi"><a href="#/dersler/agri/01d">← Nöropatik ağrı, herpes zoster, baş ağrısı, karın ve kanser ağrısı</a><a href="#/dersler/agri/01f">Sonraki: Girişimsel tedavi: baş-boyun ve paravertebral sinir blokları →</a></nav></section>`,
};
