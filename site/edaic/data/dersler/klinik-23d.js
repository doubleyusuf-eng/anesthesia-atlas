VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23d-1'] = {
  no: 1, kok: 'Pleksuslar ve femoral blok', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1907–1909]]',
  onermeler: [
    {t:'Lomber pleksusa T12 her zaman katılır.', d:false, n:'T12 katkısı değişkendir. [[K7 s. 1907]]'},
    {t:'Posterior femoral kutanöz sinir arka uyluğa duyu taşır.', d:true, n:'S1–S3 kökenli bu sinir piriformis çevresinde siyatik sinire eşlik eder. [[K7 s. 1908]]'},
    {t:'Safen sinir femoral sinirin en lateral dalıdır.', d:false, n:'Safen sinir en medial daldır. [[K7 s. 1909]]'},
    {t:'Femoral blok tek başına çoğu girişimde cerrahi anestezi sağlar.', d:false, n:'Tek başına cerrahi anestezi nadiren yeterlidir. [[K7 s. 1909]]'},
    {t:'Femoral blok sürerken yük vermeye çalışınca diz boşalabilir.', d:true, n:'Kuadrisepsin tek motor siniri bloke edilmiştir. [[K7 s. 1909]]'}
  ]
};
VERI.sorular['kl23d-2'] = {
  no: 2, kok:'Ultrason kesitinden blok düzlemine', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 1911–1916]]',
  onermeler:[
    {t:'Femoral arterin derinindeki parlaklık artefakt olabilir.', d:true, n:'Sıvıdan geçen ultrason dalgaları arter arkasında parlaklık artışı oluşturabilir. [[K7 s. 1911–1912]]'},
    {t:'Femoral sinirin yüzeyelindeki kateter derindeki katetere göre daha az motor blok oluşturur.', d:true, n:'Yüzeyel yerleşimde analjezi korunurken motor blok azalır. [[K7 s. 1913]]'},
    {t:'İnfrainguinal fasya iliaka bloğunda obturator sinir genellikle bloke olur.', d:false, n:'Bu yaklaşımla obturator sinirin tutulması çok enderdir. [[K7 s. 1914–1915]]'},
    {t:'Suprainguinal yaklaşımda kalça eklem dallarına ulaşma olasılığı artabilir.', d:true, n:'Sinirler daha proksimalde hedeflenir. [[K7 s. 1915]]'},
    {t:'Suprainguinal enjeksiyonda sıvının iliakus ile fasya iliaka arasında yayılması izlenir.', d:true, n:'Ultrasonda aranan yayılım bu iki yapı arasındadır. [[K7 s. 1916]]'}
  ]
};
VERI.sorular['kl23d-3'] = {
  no:3, kok:'Lateral uyluktan greft alınması', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 1916–1918]]',
  onermeler:[
    {t:'Lateral femoral kutanöz sinirin blokajıyla diz ekstansiyonu kaybolur.', d:false, n:'Bu sinir yalnız duyu lifleri taşır. [[K7 s. 1916]]'},
    {t:'Duyu bloğunun sınırı greft alınmadan önce işaretlenebilir.', d:true, n:'Cerrah kısmi kalınlıkta deri greftini işaretlenen alandan alabilir. [[K7 s. 1916]]'},
    {t:'Sinir kısa eksende sartorius ile tensor fasya lata arasında aranır.', d:true, n:'Hedef sartoriusun arka ve tensor fasya latanın ön kenarı arasındadır. [[K7 s. 1917]]'},
    {t:'İğne lineer probun medialinden girer.', d:false, n:'Kısa 22 G iğne probun lateralinden ilerletilir. [[K7 s. 1917]]'},
    {t:'Hedef düzlemde 5–10 mL lokal anestezik yayılımı izlenir.', d:true, n:'Bu hacim ultrason eşliğinde kaslar arasına verilir. [[K7 s. 1917]]'}
  ]
};

const KL23D_DALLAR = {
  kok: [
    ['Femoral','L2–L4','Femoral sinir','Kalça fleksiyonu ve diz ekstansiyonu','Femoral sinir başlıca kalça fleksörleri ile diz ekstansörlerini çalıştırır ve kalça ile uyluk duyusunun büyük bölümünü taşır. [[K7 s. 1909]]'],
    ['Lateral kutanöz','L2–L3','Lateral femoral kutanöz sinir','Lateral uyluk derisinin duyusu','Bu lomber pleksus dalı yalnız duyu taşır. [[K7 s. 1916]]'],
    ['Obturator','L2–L4','Obturator sinir','Lomber pleksusun uyluğa inen dalı','Obturator sinir, alt ekstremiteye giden üç ana lomber pleksus dalından biridir. [[K7 s. 1907–1908]]'],
    ['Sakral','L4–L5 ve S1–S4','Siyatik sinirin tibial ve peroneal kısımları','Arka uyluk, bacak ve ayağın çoğu','Arka uyluğun deri duyusunu S1–S3 kökenli posterior femoral kutanöz sinir sağlar. [[K7 s. 1908]]']
  ],
  duzlem: [
    ['İnfrainguinal','İnguinal ligamanın altı','Fasya altında 30–50 mL','Femoral + lateral femoral kutanöz','İki sinir fasya iliaka ile kaslar arasındaki aynı düzlemde seyreder. [[K7 s. 1914]] Aralarına verilen lokal anestezik genellikle ikisini de tutar. [[K7 s. 1914]]'],
    ['Suprainguinal','İnguinal ligamanın üstü','Fasya altında 50–60 mL','Kalça eklem dallarına olası yayılım','Hedefi başa doğru taşımak, sıvıyı pelvis içinde tutmayı amaçlar. [[K7 s. 1915]] Burada birbirine yaklaşan femoral, lateral femoral kutanöz ve obturator sinirler daha güvenilir biçimde bloke edilebilir. [[K7 s. 1915]]']
  ],
  tani: [
    ['Arterin arkası','Arterin derininde','Parlak alan','Olası akustik artefakt','Önce parlaklığın damarla ilişkisini değerlendirin. [[K7 s. 1911–1912]] Ultrason sıvı dolu arterden kolay geçtiğinde arka dokular parlak görünebilir ve özellikle deneyimsiz bir uygulayıcı bu alanı sinir sanabilir. [[K7 s. 1911–1912]]'],
    ['Arterin laterali','Arterin lateralinde','Fasya altında peteksi yapı','Femoral sinir ile uyumlu','Kesiti arterden laterale doğru okuyun ve fasya iliakanın altındaki iğ biçimli yapının iç dokusunu inceleyin. [[K7 s. 1911]] Düzlem içi yaklaşımda iğnenin ucu bu yapının hemen lateralinde görülür. [[K7 s. 1913]]'],
    ['Enjeksiyon','İğne sinirin lateralinde','Hipoekoik sıvı','Fasya altında sinir çevresine yayılım','İğne ucunun yerini saptadıktan sonra enjeksiyon sırasında sıvının dağılımını izleyin. [[K7 s. 1913]] Femoral blokta aranan görünüm, lokal anesteziğin sinirin çevresine fasya iliakanın derininden yayılmasıdır. [[K7 s. 1913]]']
  ],
  greft: [
    ['Ön uyluk','Greft yeri: ön uyluk','Femoral sinir','Kuadriseps motor bloğu','Ön uyluktan greft alınacaksa femoral blok seçenekler arasındadır. [[K7 s. 1909]] Blok çözülene kadar etkilenen bacağa yük verilmemelidir. [[K7 s. 1909]]'],
    ['Lateral uyluk','Greft yeri: lateral uyluk','Lateral femoral kutanöz sinir','Duyu alanını işaretle','Lateral uylukta tek başına sınırlı anestezi sağlayabilir veya femoral bloğu tamamlayabilir. [[K7 s. 1916]] Yakınında az sayıda yaşamsal yapı vardır ve komplikasyon son derece seyrektir. [[K7 s. 1916]]']
  ]
};
const KL23D_NOKTA = {
  kesit: [
    [100,170,'Sartorius','Düzlem içi yaklaşımda iğne sartoriustan geçerek fasya iliakanın derinine ilerler. [[K7 s. 1913]]'],
    [330,141,'Fasya iliaka','Femoral siniri ararken arterin lateralinde bu fasyanın altına bakılır. [[K7 s. 1911]]'],
    [261,190,'İğne ucu','Probun lateral kenarından giren iğne, proba paralel ilerletilir ve ucu sinirin hemen lateralinde görülür. [[K7 s. 1913]]'],
    [383,181,'Femoral sinir','Kısa eksende iğ biçimi ve bal peteğine benzeyen iç doku siniri tanımaya yardım eder. [[K7 s. 1911]]'],
    [574,179,'Femoral arter','Arterin derininde görülen yapay parlaklık sinirle karıştırılabilir. [[K7 s. 1911–1912]]'],
    [735,182,'Femoral ven','Yüksek frekanslı lineer probla inguinal kıvrımda arter ve venin enine kesitleri görüntülenir. [[K7 s. 1911]]']
  ],
  pozisyon:[
    [300,130,'SİAS','Spina iliaka anterior superior, lateral femoral kutanöz sinirin geçtiği başlangıç yüzey işaretidir. [[K7 s. 1916–1917]]'],
    [445,295,'İnguinal kıvrım / ligaman hattı','Prob bu hattın hemen distalinde transvers yerleştirilir. [[K7 s. 1917]]'],
    [445,455,'Sartorius kabartısı','Sinir, sartoriusun arka kenarı ile tensor fasya lata ön kenarı arasında aranır. [[K7 s. 1917]]'],
    [370,392,'Lineer prob','Sırtüstü hastada probla inguinal ligamanın hemen distalinde sartorius bulunur. [[K7 s. 1917]]'],
    [295,362,'Kısa 22 G iğne (probun lateralinde)','Kısa 22 G iğne lateralden girer ve iki kas arasındaki düzleme 5–10 mL lokal anestezik verir. [[K7 s. 1917]]'],
    [288,515,'Lateral uyluk (greft donör alanı)','Saf duyu bloğu sağladığından kısmi kalınlıkta deri grefti donör alanı analjezisinde seçilir; sınırı önceden işaretlenir. [[K7 s. 1916]]']
  ]
};
const KL23D_GIRIS = {
  kesit:'Lateral tarafı solda gösteren şematik kesitte siniri arterle ve üzerindeki fasyayla ilişkisine göre bulun. [[K7 s. 1911–1913]]',
  pozisyon:'Lateral femoral kutanöz blok için prob ve lateralindeki iğnenin yüzeydeki ilişkisini inceleyin. [[K7 s. 1917]]',
  papyon:'İnguinal ligamanda birleşen iki kası ve lokal anesteziğin yayılacağı düzlemi bulun. [[K7 s. 1916]]'
};

const KL23D_GIRISIM = [
 ['Kalça',[
  ['Asetabulumun açık redüksiyon ve internal fiksasyonu (ORİF)','Suprainguinal fasya iliaka veya femoral blok düşünülebilir. [[K7 s. 1909]] Nöraksiyel anestezi seçeneğine özellikle ağırlık verilir. [[K7 s. 1909]]'],
  ['Kalça artroplastisi, kalça kırığı veya ORİF','Suprainguinal ya da infrainguinal fasya iliaka ve femoral blok seçenekleri değerlendirilirken düşme riski özellikle gözetilir. [[K7 s. 1909]]'],
  ['Kalça artroskopisi','Suprainguinal fasya iliaka bloğunda düşme olasılığı hesaba katılır. [[K7 s. 1909]] Diğer seçenek perikapsüler sinir grubu bloğudur. [[K7 s. 1909]]']]],
 ['Uyluk',[
  ['Femur cismi ORİF','Femoral sinir veya fasya iliaka bloğu seçilebilir. [[K7 s. 1909]] Fasya iliaka için iki inguinal yaklaşım da seçenekler arasındadır. [[K7 s. 1909]]'],
  ['Distal femur ORİF','Femoral veya infrainguinal fasya iliaka bloğuna gerekirse subgluteal siyatik blok eklenebilir. [[K7 s. 1909]]'],
  ['Uyluktan deri grefti','Ön yüzde femoral, dış yüzde lateral femoral kutanöz blok seçilebilir. [[K7 s. 1909]] İnfrainguinal fasya iliaka da bir seçenektir. [[K7 s. 1909]]'],
  ['Diz üstü amputasyon','Femoral ve subgluteal siyatik blok birlikte kullanılır. [[K7 s. 1909]] Sürekli blok seçeneği özellikle değerlendirilir. [[K7 s. 1909]]']]],
 ['Diz',[
  ['Diz artroplastisi','Adduktor kanal bloğu seçilebilir. [[K7 s. 1909]] Cerrahi anestezi için lomber pleksus ve subgluteal siyatik blok birlikte kullanılabilir. [[K7 s. 1909]]'],
  ['Diz artroskopisi','Adduktor kanal bloğu seçenekler arasındadır. [[K7 s. 1910]]'],
  ['Patella ORİF veya tendon onarımı','Dizi sabitleyen ortez kullanılacağı varsayımıyla femoral blok seçilebilir. [[K7 s. 1910]]'],
  ['Ön çapraz bağ rekonstrüksiyonu','Adduktor kanal bloğu uygulanabilir. [[K7 s. 1910]] Hamstring otogrefti planlanıyorsa subgluteal siyatik blok eklenmesi değerlendirilir. [[K7 s. 1910]]'],
  ['Tibial plato ORİF','Tespit materyali lateraldeyse subgluteal siyatik, medialdeyse femoral blok düşünülür. [[K7 s. 1910]] Kompartman sendromu riski her zaman cerrahla görüşülür. [[K7 s. 1910]] Kaygı yüksekse blok ameliyat sonrası ilk güne bırakılabilir. [[K7 s. 1910]]']]],
 ['Bacak',[
  ['Tibia cismi ORİF veya intramedüller çivi','Siyatik blok seçilebilir. [[K7 s. 1910]] Dizden antegrad çivilemede adduktor kanal bloğu eklenebilir. [[K7 s. 1910]] Kompartman sendromu kaygısı yüksekse blok ameliyat sonrası ilk gün düşünülebilir. [[K7 s. 1910]]'],
  ['Diz altı amputasyon','Siyatik blok ile birlikte adduktor kanal veya femoral sinir bloğu uygulanabilir. [[K7 s. 1910]]']]],
 ['Ayak bileği ve ayak',[
  ['Ayak bileği artroplastisi, füzyonu veya ORİF','Siyatik blok ile sartorius altında safen sinir bloğu birleştirilir. [[K7 s. 1910]]'],
  ['Metatars ORİF','Siyatik blok seçilir ve birinci metatarsta distal safen blok eklenir. [[K7 s. 1910]]'],
  ['Halluks valgus düzeltmesi veya transmetatarsal amputasyon','Her iki girişimde de siyatik ve distal safen blok birlikte kullanılabilir. [[K7 s. 1910]]'],
  ['Ayak parmağı amputasyonu','Ayak bileği bloğu uygulanabilir. [[K7 s. 1910]]']]]
];
KL23D_NOKTA.papyon = [
  [170,132,'İç oblik kas','Kraniyal taraftaki iç oblik kas inguinal ligamanda sartoriusla buluşur. [[K7 s. 1916]]'],
  [808,164,'Sartorius','Kaudal taraftaki sartorius ile iç oblik kas birlikte papyon görünümünü oluşturur. [[K7 s. 1916]]'],
  [663,189,'Fasya iliaka','Ultrasonda iliakusun yüzeyel sınırındaki parlak çizgi fasya iliakadır. [[K7 s. 1916]]'],
  [299,195,'Lokal anestezik yayılımı','Sıvı fasya iliaka ile iliakus arasındaki düzlemi açar. [[K7 s. 1916]]'],
  [536,251,'İliakus','Yayılımın derin sınırını iliakus kası oluşturur. [[K7 s. 1916]]']
];
KL23D_NOKTA.fasya_prob = [
  [268,175,'SİAS','Spina iliaka anterior superior, suprainguinal prob yerleşiminin lateral sınırını belirler. [[K7 s. 1915–1916]]'],
  [315,268,'İnguinal kıvrım','İnfrainguinal yaklaşım kıvrımın altında, suprainguinal yaklaşım ise ligaman üzerinde kıvrıma dik uygulanır. [[K7 s. 1914–1916]]'],
  [510,415,'İnfrainguinal prob (enine)','Femoral damarlar ve fasya iliaka femoral blokla aynı biçimde tanınır; prob ligamanın altında enine durur, iğne probun lateralinden girip fasyayı ligamanın lateral üçte birine denk gelen yerde deler ve 30–50 mL verilir. [[K7 s. 1914]]'],
  [395,315,'Suprainguinal prob (parasagittal)','SİAS’ın hemen medialinde, ligamana yaklaşık dik parasagittal-oblik yerleştirilerek 50–60 mL verilir. [[K7 s. 1915–1916]]'],
  [590,315,'Femoral nabız bölgesi (medialde)','Medialdeki femoral damarlar tanındıktan sonra fasya iliaka altında yayılım sağlanır. [[K7 s. 1914]]']
];
const KL23D_NAV = [['pleksus','Pleksuslar'],['secim','Blok seçimi'],['femoral','Femoral blok'],['fasya','Fasya iliaka'],['lateral','Lateral uyluk'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
function kl23dSekil(ad, baslik, ayak) {
  const metinler = KL23D_DALLAR[ad] ? KL23D_DALLAR[ad].map(d => '<b>'+d.slice(1,4).join(' → ')+'</b> '+d[4]) : KL23D_NOKTA[ad].map(n => '<b>'+n[2]+'</b> '+n[3]);
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl23d_${ad}">${metinler.map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${ayak ? `<p class="viz-foot">${ayak}</p>` : ''}</div>`;
}
SAYFALAR['dersler/klinik/23d'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 23 · Ders 23d',
  baslik:'Lomber pleksus, femoral, fasya iliaka ve lateral femoral kutanöz sinir blokları',
  lede:'Kalça analjezisi ile lateral uyluktan deri grefti alınması aynı hedefi mi gerektirir? Ultrasonda hangi doku ilişkisi doğru düzlemi gösterir?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL23D_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="kl23d-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23d-pleksus"><h2>Kökten duyu alanına</h2>
<p class="intro">Alt ekstremitenin innervasyonunu lumbosakral pleksus sağlar. [[K7 s. 1907–1908]] Psoas içindeki lomber pleksus L1–L4 ön dallarından oluşur ve bazen T12’den de lif alır. [[K7 s. 1907]]</p>
${kl23dSekil('kok','Lumbosakral pleksus: kökten kasa ve deriye','Şematik ön görünüm; T12 katkısı değişken olduğu için kesik çizilmiştir. [[K7 s. 1907–1908]]')}
<p>Lomber pleksusun proksimal uyluğa inen üç ana dalı birlikte ön uyluğun hareket ve duyusuna, medial bacağın ise duyusuna katkıda bulunur. [[K7 s. 1907–1908]] Piriformis çevresinde posterior femoral kutanöz sinir siyatik sinirle birlikte seyreder. [[K7 s. 1908]]</p>
<p>İlgili anatomi dersleri · <a href="#/dersler/anatomi/04d">Lomber pleksus</a> · <a href="#/dersler/anatomi/04e">Sakral pleksus ve siyatik sinir</a></p></section>

<section class="wrap blk ders-sec" id="kl23d-secim"><h2>Girişime göre hangi blok seçilir?</h2>
<p class="intro">Greft alınacak uyluk yüzeyi değişince hedef sinir de değişir. [[K7 s. 1909]]</p>
${kl23dSekil('greft','Uyluk kesitinde donör alanı, duyu alanı ve motor blok','Duyu alanları şematiktir. [[K7 s. 1908–1909]] [[K7 s. 1916]] [[K7 s. 1918]]')}
<p>Girişimlerden birini bulmak için ameliyat bölgesini açın.</p>
${KL23D_GIRISIM.map(([bolge,satir])=>`<details class="kl23d-kart"><summary>${bolge}</summary><dl>${satir.map(([islem,blok])=>`<dt>${islem}</dt><dd>${blok}</dd>`).join('')}</dl></details>`).join('')}
</section>

<section class="wrap blk ders-sec" id="kl23d-femoral"><h2>Femoral siniri arterin neresinde ararsınız?</h2>
<p class="intro">İnguinal kıvrımda arterin lateraline, fasya iliakanın altına bakın. [[K7 s. 1911]] Arterin arkasındaki parlak alan sinir sanılabilir. [[K7 s. 1911–1912]]</p>
${kl23dSekil('kesit','Enine kesitte iğne ucunu ve femoral siniri bulun','Lateral solda, yüzeyel yukarıda. [[K7 s. 1911–1913]]')}
<h3>Sinir mi, akustik artefakt mı?</h3>
${kl23dSekil('tani','Ultrason görüntüsünde sinir, artefakt ve yayılım','Şematik B-mod görüntü; iğne probun lateral kenarından düzlem içi ilerler. [[K7 s. 1911–1913]]')}
<ul><li><b>Analjezi alanı.</b> Femoral blok tek başına cerrahi anesteziye nadiren yeter, ancak kalça, uyluk, diz ve ayak bileği ameliyatlarından sonra analjezi için sık kullanılır. [[K7 s. 1909]] Ayak bileği eklemine katkı en medial dal olan safen sinirden gelir ve bu dal medial bacak derisinin büyük bölümünün duyusunu taşır. [[K7 s. 1909]]</li>
<li><b>Hasta seçimi.</b> Komplikasyon oranı görece düşük, kontrendikasyon sayısı azdır. [[K7 s. 1909]] Giriş bölgesinde enfeksiyon, önceden yerleştirilmiş damar grefti ve bölgesel lenfadenopati dikkatle değerlendirilir. [[K7 s. 1909]]</li>
<li><b>Yük verme.</b> Kuadrisepsin tek motor kaynağı femoral sinirdir. [[K7 s. 1909]] Hasta ve bakım ekibi, blok çözülene kadar bacağa yük verilemeyeceğini ve denendiğinde dizin boşalacağını bilmelidir. [[K7 s. 1909]]</li>
<li><b>Sürekli blok.</b> Kateter sinirin yüzeyeline yerleştirildiğinde, sinirin derinindeki yerleşime kıyasla analjezi azalmadan daha az motor blok elde edilir. [[K7 s. 1913]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23d-fasya"><h2>Fasya iliaka altında yayılım</h2>
<p class="intro">Kalça, uyluk ve diz analjezisi için yüksek hacimli lokal anestezik fasya iliakanın altına verilir ve lomber pleksusun uç dallarına yayılır. [[K7 s. 1913]]</p>
${kl23dSekil('duzlem','İki yaklaşımda prob yeri ve fasya altı yayılım','Sağ hemipelvis, önden; lateral solda. SİAS spina iliaka anterior superior. [[K7 s. 1913–1916]]')}
${kl23dSekil('fasya_prob','İnfrainguinal ve suprainguinal prob yönleri','Enine infrainguinal ve ligamana dik parasagittal suprainguinal konumlar. [[K7 s. 1913–1916]]')}
<p>Eski kör yöntemde iğne önce fasya latayı, ardından fasya iliakayı geçerken iki ayrı direnç kaybı hissedilirdi. [[K7 s. 1913]] Bu yöntem görece güvenilir anestezi sağlasa da günümüzde ultrason eşliğinde blok tercih edilir. [[K7 s. 1913]]</p>
<h3>İnfrainguinal yaklaşım</h3>
<ol><li>Yüzey işaretlerine dayalı tekniğe benzeyen bu yaklaşımda, femoral bloktaki gibi önce femoral damarları ve fasya iliakayı tanıyın. [[K7 s. 1914]]</li>
<li>Fasyayı sartorius görünene kadar laterale doğru izleyin. [[K7 s. 1914]] Probun lateralinden girip fasyayı inguinal ligamanın yaklaşık lateral üçte birine denk gelen yerde geçin. [[K7 s. 1914]]</li>
<li>30–50 mL lokal anesteziğin fasya altında yayıldığını görün. [[K7 s. 1914]] Tarihsel “üçü bir arada” adına karşın obturator sinirin bu teknikle blokajı son derece seyrektir. [[K7 s. 1914–1915]]</li></ol>
<h3>Suprainguinal yaklaşım</h3>
${kl23dSekil('papyon','Papyon görünümü ve kraniyale yayılım','DSİA derin sirkumfleks iliak arter, LA lokal anestezik; arter ve kemik konumları şematiktir. [[K7 s. 1915–1916]]')}
<ol><li>Lineer probu spina iliaka anterior superiorun hemen medialine, ligaman üzerine koyun. [[K7 s. 1915–1916]] Prob hafif oblik parasagittal konumda ve ligamana yaklaşık dik olmalıdır. [[K7 s. 1915–1916]]</li>
<li>Papyonu tanıdıktan sonra ligaman hizasından veya hemen kaudalinden girerek fasya iliakayı delin. [[K7 s. 1916]]</li>
<li>50–60 mL lokal anesteziğin fasya ile iliakus arasında yayıldığını izleyin. [[K7 s. 1916]] Daha proksimal blok kalçanın eklem dallarını tutma olasılığını da artırabilir. [[K7 s. 1915]]</li></ol>
<p>Kitabın ultrason kesitinde derin sirkumfleks iliak arter ve iliakusun derininde spina iliaka anterior inferior da işaretlidir. [[K7 s. 1916]]</p></section>

<section class="wrap blk ders-sec" id="kl23d-lateral"><h2>Lateral uylukta yalnız duyu hedeflendiğinde</h2>
<p class="intro">Lateral femoral kutanöz sinir motor lif taşımaz ve kısmi kalınlıkta deri grefti alınacak lateral uyluğun analjezisi için uygun bir hedeftir. [[K7 s. 1916]]</p>
${kl23dSekil('pozisyon','Prob, lateral iğne girişi ve kısa eksen görüntüsü','Sinir iki kasın arasındaki aralıkta; iğne lateralden girer. [[K7 s. 1916–1917]]')}
<p>Sinir psoastan laterale çıkar, iliakus boyunca anterolaterale ilerler ve spina iliaka anterior superiorun altından, medialinden geçerek lateral uyluk derisine ulaşır. [[K7 s. 1916]]</p>
<ol><li>Sırtüstü hastada inguinal ligamanın hemen distalinde sartoriusu görüntüleyin. [[K7 s. 1917]]</li>
<li>Kısa eksende sartoriusun arka kenarı ile tensor fasya lata kasının ön kenarı arasındaki siniri bulun. [[K7 s. 1917]]</li>
<li>Kısa 22 G iğneyi probun lateralinden bu aralığa ilerletin ve 5–10 mL lokal anesteziğin burada yayıldığını izleyin. [[K7 s. 1917]]</li>
<li>Ameliyat öncesinde duyu bloğunun sınırını işaretleyin ki cerrah grefti bu alandan alabilsin. [[K7 s. 1916]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl23d-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
${[1,2,3].map(i=>`<div class="viz"><div data-viz="mtf" data-q="kl23d-${i}"></div></div>`).join('')}</section>
<section class="wrap blk ders-sec" id="kl23d-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Lateral uyluktan kısmi kalınlıkta deri grefti alınacaksa donör alanını nasıl uyuşturur ve cerraha nasıl gösterirsiniz? [[K7 s. 1916]]</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Lateral femoral kutanöz siniri seçerim çünkü lateral uyluğun duyusunu taşır ve motor bileşeni yoktur. [[K7 s. 1916]]</li>
<li>Hastayı sırtüstü yatırır, lineer probla inguinal ligamanın distalinde sartoriusu bulurum. [[K7 s. 1917]]</li>
<li>Siniri sartorius ve tensor fasya lata arasında kısa eksende görür, lateralden kısa 22 G iğneyle girerim. [[K7 s. 1917]]</li>
<li>5–10 mL lokal anesteziğin kaslar arasında yayılımını izlerim. [[K7 s. 1917]] Ameliyat öncesinde bloke olan deri alanını işaretlerim. [[K7 s. 1916]]</li></ol>
<p class="note"><b>Çizin/Anlatın.</b> Sartoriusun arka kenarıyla tensor fasya latanın ön kenarını çizin ve iğnenin lateralden ulaştığı düzlemi gösterin. [[K7 s. 1917]]</p>
<p><b>Ek sorular.</b> Donör alanı öne kayarsa hangi blok gündeme gelir? [[K7 s. 1909]] Femoral bloktan sonra yük verme konusunda hasta ve ekibe ne söylersiniz? [[K7 s. 1909]] İnfrainguinal fasya iliaka bloğunda hangi sinir sıklıkla korunur? [[K7 s. 1914–1915]]</p></section>
<section class="wrap blk ders-sec" id="kl23d-ozet"><h2>Özet</h2><ul class="ozet">
<li>Femoral blokta siniri arterin lateralinde, fasya iliakanın altında bulun. [[K7 s. 1911]] Kuadriseps bloğu çözülene kadar yük vermekten kaçının. [[K7 s. 1909]]</li>
<li>İnfrainguinal yaklaşım genellikle femoral ve lateral femoral kutanöz sinirleri tutar. [[K7 s. 1914]] Suprainguinal yaklaşım obturator sinire ve kalça eklem dallarına ulaşma olasılığını artırabilir. [[K7 s. 1915]]</li>
<li>Lateral uyluk greftinde duyu bloğunun sınırı cerraha donör alanını gösterir. [[K7 s. 1916]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23d"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/23c">← Üst ekstremite terminal sinir blokları ve IVRA (Bier bloğu)</a><a href="#/dersler/klinik/23e">Sonraki: Obturator sinir, adduktor kanal ve safen sinir blokları →</a></nav></section>`
};
