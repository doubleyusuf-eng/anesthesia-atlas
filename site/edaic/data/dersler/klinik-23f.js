VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23f-1'] = {
  no: 1, kagit: 'Paper B · Klinik', kok: 'Siyatik blokta düzey seçimi', kaynak: '[[K7 s. 1928–1932]]',
  onermeler: [
    {t:'Siyatik blok medial ayak bileği derisini tek başına uyuşturur.', d:false, n:'Medial bacak ve ayak bileğinin deri duyusunu safen sinir taşır. [[K7 s. 1928]]'},
    {t:'Parasakral yaklaşım posterior femoral kutanöz siniri güvenilir biçimde kapsar.', d:true, n:'Bu düzeyde sakral pleksusun terminal dalları birlikte bloke edilir. [[K7 s. 1929]]'},
    {t:'Subgluteal kesitte siyatik sinir kuadratus femorisin derinindedir.', d:false, n:'Üçgen kesitli sinir kuadratus femorisin yüzeyinde, gluteal fasyanın hemen derininde görülür. [[K7 s. 1930]]'},
    {t:'Popliteal yaklaşım hamstring işlevini büyük ölçüde korur.', d:true, n:'Diz fleksiyonuyla ayağı kaldırabilmek yürümeyi kolaylaştırır. [[K7 s. 1932]]'},
    {t:'Parasakral blokta beklenen uyarı yanıtı yalnız gluteal kasılmadır.', d:false, n:'İğne ilerletilirken bacakta veya ayakta motor yanıt aranır. [[K7 s. 1930]]'}
  ]
};
VERI.sorular['kl23f-2'] = {
  no: 2, kagit:'Paper B · Klinik', kok:'Popliteal ultrason kesiti ve enjeksiyon', kaynak:'[[K7 s. 1932–1935]]',
  onermeler: [
    {t:'Popliteal ven, tarif edilen üst fossa kesitinde arterin lateralindedir.', d:true, n:'Medialden laterale doğru semitendinozus tendonu, arter ve ven sıralanır. [[K7 s. 1932]]'},
    {t:'Cerrahi anestezi için sinirin tüm çevresinde yayılım aranır.', d:true, n:'Bu dağılım için iğne ucunu yeniden yönlendirmek ve ilacı bölerek vermek çoğu kez gerekir. [[K7 s. 1935]]'},
    {t:'Tek başına analjezi için çevresel yayılım zorunludur.', d:false, n:'Sinirin yüzeyine veya derinine tek enjeksiyon kabul edilebilir. [[K7 s. 1935]]'},
    {t:'Subparanöral enjeksiyon cerrahi blok için gereken hacmi azaltır.', d:true, n:'Paranöral kılıf içine enjeksiyon başlangıcı da hızlandırır. [[K7 s. 1935]]'},
    {t:'İntrafasiküler enjeksiyonun oluşturduğu akson hasarı geçicidir.', d:false, n:'Fasikül içine enjeksiyon geri dönüşsüz akson hasarına yol açabilir. [[K7 s. 1935]]'}
  ]
};
VERI.sorular['kl23f-3'] = {
  no:3, kagit:'Paper B · Klinik', kok:'Ayak bileği sinirleri ve PENG', kaynak:'[[K7 s. 1936–1940]]',
  onermeler: [
    {t:'İlk dorsal parmak aralığının duyusu yüzeyel peroneal sinirle taşınır.', d:false, n:'Birinci dorsal aralık derin peroneal sinirin duyu alanıdır. [[K7 s. 1936]]'},
    {t:'Safen sinir femoral sinirin terminal dalıdır.', d:true, n:'Ayağın beş duyu siniri içinde siyatik kökenli olmayan tek dal safendir. [[K7 s. 1936]]'},
    {t:'Sural sinir için enjeksiyon lateral malleolün arkasında deri altına yapılır.', d:true, n:'Tarif edilen infiltrasyon hacmi 5 mL’dir. [[K7 s. 1939]]'},
    {t:'Ayak bileği bloğu diz altı turnike ağrısını karşılamaz.', d:true, n:'Blok ayakta anestezi sağlasa da diz altındaki turnike için analjezi sağlamaz. [[K7 s. 1938–1939]]'},
    {t:'PENG bloğunun hedefi ön kalça kapsülüne giden artiküler dallardır.', d:true, n:'Fasyal düzlem bloğu femoral ve obturator sinirlerin eklem dallarını hedefler. [[K7 s. 1939]]'}
  ]
};

const KL23F_NAV = [
  ['duzey','Blok düzeyi'], ['parasakral','Parasakral'], ['subgluteal','Subgluteal'],
  ['popliteal','Popliteal'], ['bilek','Ayak bileği'], ['peng','PENG'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
// Her seçenek için klinik soru, karar yolundaki basamaklar ve kaynaklı gerekçe.
const KL23F_YOLLAR = {
  duzey: [
    {ad:'Arka uyluk', yol:['Arka uyluk derisi','Posterior femoral kutanöz sinir','Parasakral blok'], metin:'Posterior femoral kutanöz sinir arka uyluktan popliteal fossaya uzanan derinin duyusunu taşır. [[K7 s. 1929]] Proksimale gidildikçe bu sinirin de bloke olma olasılığı artar. [[K7 s. 1929]]'},
    {ad:'Arka diz', yol:['Arka diz cerrahisi','Femoral veya lomber pleksus bloğu','Subgluteal siyatik blokla birleştir'], metin:'Diz cerrahisinde femoral sinir veya lomber pleksus bloğuna siyatik blok eklenecekse kitap subgluteal yaklaşımı tercih eder. [[K7 s. 1930]]'},
    {ad:'Ayak ve ayak bileği', yol:['Ayak veya ayak bileği cerrahisi','Popliteal siyatik blok','Medial alan için safen blok'], metin:'Popliteal blok ayak ve ayak bileği cerrahisinde geniş kapsama sağlar. [[K7 s. 1932]] Diz altında tam anestezi için siyatik bloğa safen ya da femoral blok eklenebilir. [[K7 s. 1932]]'}
  ],
  subgluteal: [
    {ad:'Kemik penceresi', yol:['Sims pozisyonu veya yüzüstü','Prob transvers, iki kemik arasında','İki kemik aynı kesitte'], metin:'Hasta Sims pozisyonunda veya yüzüstüdür. Geniş konveks prob iskial tüberozite ile büyük trokanter arasındaki orta noktaya transvers yerleştirilir; iki kemik aynı kesitte görülmelidir. [[K7 s. 1930]] Çok zayıf hastada lineer prob yeterli olabilir. [[K7 s. 1930]]'},
    {ad:'Sinir kesiti', yol:['Gluteal kaslar','Derin fasya altında üçgen sinir','Kuadratus femoris'], metin:'Gluteal kasların derin sınırını çizen fasyayı izleyin. [[K7 s. 1930]] Siyatik sinir iki kemik arasında yaklaşık ortada, fasyanın hemen altında ve kuadratus femorisin yüzeyinde görülür. [[K7 s. 1930]]'},
    {ad:'İğne ve yayılım', yol:['Büyük trokanter tarafı','Gluteus maksimus altında iğne ucu','Sinir çevresinde yayılım'], metin:'İğne probun hemen lateralinden ultrason düzleminde ilerletilir. [[K7 s. 1932]] Uç gluteus maksimusun derininde, sinirin yanında görülünce lokal anesteziğin sinir çevresine yayılımı izlenir. [[K7 s. 1932]]'}
  ],
  popliteal: [
    {ad:'Cerrahi anestezi', yol:['Cerrahi blok','Ucu yönlendir, bölerek enjekte et','Sinirin tüm çevresinde yayılım'], metin:'İlacı genellikle birkaç küçük enjeksiyona bölmek ve iğne ucunu yeniden yönlendirmek gerekir. [[K7 s. 1935]] Ultrason kesitinde sinirin her yanına lokal anestezik ulaştığı görülmelidir. [[K7 s. 1935]]'},
    {ad:'Yalnız analjezi', yol:['Analjezi','Yüzeyel veya derin yaklaşım','Tek enjeksiyon kabul edilebilir'], metin:'Cerrahi anestezi gerekmiyorsa sinirin derinine veya yüzeyine tek enjeksiyon yeterli olabilir. [[K7 s. 1935]] Bu durumda paranöral kılıf içine girmenin getirisi sınırlıdır. [[K7 s. 1935]]'},
    {ad:'Kılıf içi', yol:['Subparanöral enjeksiyon','Daha hızlı başlangıç, azalan hacim','Fasikül içine girmekten kaçın'], metin:'Paranöral kılıf içine enjeksiyon cerrahi blok başlangıcını hızlandırır ve gereken hacmi azaltır. [[K7 s. 1935]] İntrafasiküler enjeksiyon ise geri dönüşsüz akson hasarı oluşturabilir. [[K7 s. 1935]]'}
  ],
  bilek: [
    {ad:'Derin peroneal', yol:['Birinci dorsal parmak aralığı','Dorsalis pedis nabzının laterali','Kemik teması → geri çekerken 5 mL'], metin:'Ekstansör hallusis longus ile ekstansör digitorum longus tendonları arasındaki olukta dorsalis pedis nabzı sıklıkla alınır. [[K7 s. 1939]] Kısa, ince iğneyle nabzın hemen lateralinden cilde dik girilir; kemiğe değdikten sonra geri çekilirken 5 mL lokal anestezik verilir. [[K7 s. 1939]] Sinir ilk dorsal parmak aralığının duyusunu ve parmak ekstansörlerinin motor işlevini taşır. [[K7 s. 1936]]'},
    {ad:'Yüzeyel peroneal', yol:['Ayak sırtı ve parmaklar','Aynı girişten lateral malleole','Deri altına 5 mL'], metin:'Öndeki aynı giriş noktasından lateral malleole doğru deri altına 5 mL lokal anestezik verilerek kabarıklık oluşturulur. [[K7 s. 1939]] Ayak ve parmak sırtının (ilk aralık dışında) duyusunu taşır. [[K7 s. 1936]]'},
    {ad:'Safen', yol:['Anteromedial ayak','Aynı girişten medial malleole','Mediale infiltrasyon · 5 mL'], metin:'İğne geri çekilip aynı giriş yerinden mediale yönlendirilir ve medial malleole doğru 5 mL lokal anestezik verilir. [[K7 s. 1939]] Anteromedial ayak duyusunu taşır. [[K7 s. 1936]]'},
    {ad:'Tibial', yol:['Plantar ve kalkaneal dallar','Medial malleol arkasında nabız','Fleksör retinakulum altına 5 mL'], metin:'Medial malleol arkasında posterior tibial arter nabzı bulunur. [[K7 s. 1939]] Kısa, ince iğneyle arterin hemen arkasından girilir ve fleksör retinakulumun derinindeki aralığa 5 mL verilir. [[K7 s. 1939]] Topuk, medial ve kısmen lateral taban ile parmak uçlarının duyusunu taşır. [[K7 s. 1936]]'},
    {ad:'Sural', yol:['Sural sinir','Lateral malleolün arkası','Deri altına 5 mL'], metin:'Lateral malleolün arkasında deri altına 5 mL lokal anestezik infiltre edilir. [[K7 s. 1939]] Lateral ayağın duyusunu taşır. [[K7 s. 1936]]'}
  ],
  peng: [
    {ad:'Hedef', yol:['Femoral ve obturator sinir','Ön kapsüle giden eklem dalları','Kalça analjezisi'], metin:'Perikapsüler sinir grubu (PENG) bloğu, femoral ve obturator sinirlerin ön kalça kapsülüne ulaşan artiküler dallarını bir fasyal düzlemde hedefler. [[K7 s. 1939]] Amaç, motor bloksuz kalça analjezisidir. [[K7 s. 1939–1940]]'},
    {ad:'Kanıt', yol:['Kitabın yazıldığı dönemde','Olgu serileri ve süren çalışmalar','Motor işlevi koruma olasılığı'], metin:'Kitabın yazıldığı dönemde kullanımını destekleyen veriler olgu serileriyle sınırlıydı ve klinik araştırmalar sürüyordu. [[K7 s. 1940]]'}
  ]
};

const KL23F_RESIMLER = {
  yan: {ad:'Yan yatış', resim:'img/klinik/23f-parasakral.webp', boy:577, noktalar:[
    {x:520,y:130,ad:'Üstteki kalça',metin:'Ameliyat edilecek taraf üstte kalır; parasakral girişin kemik işaretleri bu tarafta belirlenir. [[K7 s. 1929–1930]]'},
    {x:701,y:205,ad:'Üstteki alt ekstremite',metin:'Stimülasyonla aranan son nokta, işlem tarafında bacakta veya ayakta alınan motor yanıttır. [[K7 s. 1930]]'},
    {x:428,y:176,ad:'SIPS bölgesi (yaklaşık)',metin:'Spina iliaka posterior superior, ameliyat tarafındaki dikey yüzey çizgisinin üst ucudur. [[K7 s. 1929–1930]]'},
    {x:476,y:188,ad:'Giriş bölgesi (yaklaşık)',metin:'Uzun stimülasyon iğnesi çizgi üzerinde SIPS’nin 6 cm inferiorundan, parasagittal düzlemde girer. [[K7 s. 1930]]'},
    {x:540,y:206,ad:'İskial tüberozite bölgesi (yaklaşık)',metin:'Dikey çizginin alt ucudur; çizgi SIPS ile iskial tüberoziteyi birleştirir. [[K7 s. 1929–1930]]'}
  ]},
  prob: {ad:'Diz arkası', resim:'img/klinik/23f-popliteal.webp', boy:1536, noktalar:[
    {x:487,y:684,ad:'Lineer prob',metin:'Yüksek frekanslı lineer prob diz arkasına transvers yerleştirildiğinde fossadaki damarlar ve sinir ya da dalları enine kesitte aranır. [[K7 s. 1933]]'},
    {x:472,y:830,ad:'Diz fleksiyon çizgisi',metin:'Fleksiyon çizgisinin proksimalinde arter semitendinozus tendonunun hemen lateralinde, ven ise arterin lateralinde yer alır. [[K7 s. 1932]]'},
    {x:318,y:640,ad:'Biseps femoris tarafı (lateral)',metin:'Üst fossanın lateral sınırı biseps femoris tendonudur; sinir sıklıkla bu kasın medial kenarına komşudur. [[K7 s. 1932–1933]]'},
    {x:652,y:640,ad:'Semitendinozus/semimembranozus tarafı (medial)',metin:'Medial sınırı bu iki tendon oluşturur; arter semitendinozusun hemen lateralindedir. [[K7 s. 1932]]'},
    {x:326,y:716,ad:'İğne girişi',metin:'İğne probun lateralinden, biseps femorisi geçerek ultrason düzleminde ilerletilir. [[K7 s. 1935]]'},
    {x:336,y:905,ad:'Fibula başı bölgesi',metin:'Ortak peroneal sinir fossayı fibula başı ile boynu arasından terk eder. [[K7 s. 1932]]'},
    {x:470,y:1150,ad:'Gastroknemius',metin:'Tibial sinir gastroknemiusun arkasında derine ilerler. [[K7 s. 1932]]'}
  ]},
  ayak: {ad:'Ayak sırtı', resim:'img/klinik/23f-bilek.webp', boy:1536, noktalar:[
    {x:673,y:364,ad:'Medial malleol',metin:'Bu kemik çıkıntının hemen önünde safen sinir aranır; arkasında posterior tibial arterin nabzı tibial sinir için kılavuzdur. [[K7 s. 1936–1939]]'},
    {x:333,y:459,ad:'Lateral malleol',metin:'Öndeki giriş yerinden bu çıkıntıya doğru deri altı infiltrasyonu yüzeyel peroneal siniri, çıkıntının arkasındaki enjeksiyon ise sural siniri hedefler. [[K7 s. 1939]]'},
    {x:505,y:470,ad:'Ön ortak giriş (EHL–EDL oluğu)',metin:'Dorsalis pedis nabzının hemen lateralinden cilde dik girilir; kemiğe değince geri çekilirken 5 mL verilir. Aynı girişten lateral ve mediale deri altı infiltrasyon yapılır. [[K7 s. 1939]]'},
    {x:622,y:405,ad:'Medial malleol önü',metin:'Safen sinirin en tutarlı yeri; öndeki girişten mediale 5 mL infiltre edilir. [[K7 s. 1936–1939]]'},
    {x:430,y:800,ad:'Ayak sırtı',metin:'İlk parmak aralığı dışında ayak ve parmak sırtının duyusu yüzeyel peroneal sinire aittir. [[K7 s. 1936]]'},
    {x:596,y:1234,ad:'Birinci dorsal parmak aralığı',metin:'Başparmakla ikinci parmak arasındaki dorsal aralığın duyusunu derin peroneal sinir taşır; ayak sırtının geri kalan peroneal duyu alanı yüzeyel dala aittir. [[K7 s. 1936]]'}
  ]}
};
function kl23fResim(id, baslik, giris) {
  return kl23fSekil(id, baslik, giris) + `<details class="kl23f-okuma"><summary>Resimdeki işaretleri okuyun</summary><dl>${KL23F_RESIMLER[id].noktalar.map(n=>`<dt>${n.ad}</dt><dd>${n.metin}</dd>`).join('')}</dl></details>`;
}
function kl23fSekil(id, baslik, giris) {
  return `<div class="viz"><div class="viz-head">${baslik}</div><div data-viz="kl23f_${id}"></div><p class="viz-cap">${giris}</p></div>`;
}
function kl23fYol(id, baslik) {
  const secimler = KL23F_YOLLAR[id];
  return kl23fSekil(id, baslik, secimler[0].metin) +
    `<details class="kl23f-okuma"><summary>Şemanın tüm açıklamaları</summary><dl>${secimler.map(s=>`<dt>${s.yol.join(' → ')}</dt><dd>${s.metin}</dd>`).join('')}</dl></details>`;
}

SAYFALAR['dersler/klinik/23f'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 23 · Ders 23f',
  baslik:'Siyatik sinir (parasakral, subgluteal, popliteal), ayak bileği ve PENG blokları',
  lede:'Arka dizden ayak parmaklarına kadar cerrahi alanı hangi sinirler kapsar? Blok düzeyini seçerken deri duyusunu, eklem kapsülünü ve korunması istenen hareketi birlikte değerlendirin. [[K7 s. 1928–1932]]',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL23F_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="kl23f-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23f-duzey"><h2>Siyatik blok hangi alanı kapsar?</h2>
<p class="intro">Arka diz, bacak, ayak bileği ve ayağın duyusunu büyük ölçüde siyatik sinir taşır; medial bacak ve medial ayak bileği safen sinire aittir. [[K7 s. 1928]]</p>
${kl23fYol('duzey','Siyatik sinirin seyri: cerrahi alana göre blok düzeyi')}
<p>Siyatik sinir lumbosakral trunkustan köken alır ve L4–L5 ile S1–S3 köklerinin liflerini içerir. [[K7 s. 1928]] Büyük siyatik foramenden pelvisi terk eder, uyluğun arkasında ilerler ve popliteal bölgede tibial sinir ile ortak peroneal sinire ayrılır. [[K7 s. 1928]]</p>
<p>Siyatik sinir hamstring kaslarını ve dizin distalindeki bütün kasları innerve eder. [[K7 s. 1928–1929]] Seyri boyunca farklı düzeylerde bloke edilebilir; arka uyluk, diz, bacak ve ayak cerrahisi başlıca kullanım alanlarıdır. [[K7 s. 1929]]</p>
<p><a href="#/dersler/anatomi/04e">Sakral pleksus ve siyatik sinirin anatomisi</a></p><p>Arka uyluğun deri duyusu ayrıca değerlendirilmelidir: posterior femoral kutanöz sinirin bloğa katılması seçilen yaklaşıma bağlıdır. [[K7 s. 1929]] Medial bacak derisi ve ayak bileği eklem kapsülünün tam anestezisi için <a href="#/dersler/klinik/23e">safen blok</a> gerekebilir. [[K7 s. 1932]]</p></section>
<section class="wrap blk ders-sec" id="kl23f-parasakral"><h2>Parasakral blok: sakral pleksusun tamamı</h2>
<p class="intro">Parasakral yaklaşım L4–S4 kökenli sakral pleksusu bloke eder; posterior femoral kutanöz sinir dahil bütün terminal dalları güvenilir biçimde uyuşturan tek periferik bloktur. [[K7 s. 1929]]</p>
${kl23fResim('yan','Ameliyat tarafını bulun','Hasta, ameliyat edilecek taraf üstte kalacak şekilde yan yatırılır. [[K7 s. 1929]]')}
<ol class="iskelet"><li><b>Yüzey işaretleri.</b> Spina iliaka posterior superior ile iskial tüberoziteyi birleştiren dikey çizgiyi belirleyin. [[K7 s. 1929–1930]]</li>
<li><b>Giriş.</b> Bu çizgi üzerinde spina iliaka posterior superiorun 6 cm inferiorundan uzun bir stimülasyon iğnesiyle girilir. [[K7 s. 1930]] İğne parasagittal düzlemde, vücut eksenine dik yönlendirilir. [[K7 s. 1930]]</li>
<li><b>Son nokta.</b> Bacakta veya ayakta motor yanıt alınana kadar ilerlenir; bu yanıt genellikle yaklaşık 7 cm derinlikte görülür. [[K7 s. 1930]]</li></ol>
${kl23fSekil('parasakral','Yüzey çizgisi, 6 cm giriş ve ≈7 cm derinlik','SIPS ile iskial tüberozite arasındaki çizgiden giriş noktasına ve iğne derinliğine geçin. [[K7 s. 1929–1930]]')}
<details class="kl23f-okuma"><summary>Altı ve yedi santimetre hangi iki ayrı ölçümü anlatır?</summary><p>İlk ölçüm cilt üzerinde, spina iliaka posterior superiordan iskial tüberozite yönüne yapılır ve giriş noktasını belirler. [[K7 s. 1929–1930]] İkinci ölçüm, bacak ya da ayakta yanıtın genellikle alındığı yaklaşık iğne derinliğidir. [[K7 s. 1930]]</p></details>
<p class="note"><b>Güvenlik.</b> Pelvik organ yaralanması olasılığı nedeniyle iğne ilerletilirken özellikle dikkat gerekir. [[K7 s. 1930]]</p></section>
<section class="wrap blk ders-sec" id="kl23f-subgluteal"><h2>Subgluteal blok: iki kemiği aynı kesitte bulun</h2>
<p class="intro">Arka diz ve posterior femoral kutanöz sinirin kapsanması istendiğinde subgluteal yaklaşım kullanılabilir; kutanöz sinir parasakral blok kadar sık uyuşmaz. [[K7 s. 1930]]</p>
${kl23fSekil('sims','Sims pozisyonunda kemik işaretler ve konveks prob','Prob büyük trokanter ile iskial tüberozite arasına konur. [[K7 s. 1930–1931]]')}
${kl23fYol('subgluteal','Ultrason penceresinden enjeksiyona')}
<p>Giriş, sinir stimülatörüyle uygulanan klasik Labat yaklaşımının hemen distalindedir. [[K7 s. 1930]] Labat düzeyinde blok çok derindir; siyatik sinir pelvik organlara daha yakındır ve ultrasonla güç seçilir. [[K7 s. 1930]]</p>
<p>Örnek girişimler tibia plato kırığının cerrahi tespiti, diz artroplastisi ve diz altı amputasyonudur. [[K7 s. 1930]] Obez hastalarda veya amputasyon sonrası anatomik ilişkiler değiştiğinde sinir stimülasyonu ultrasona yardımcı olabilir. [[K7 s. 1932]]</p>
<p>Subgluteal kesitte siyatik sinirin yanı sıra posterior femoral kutanöz sinir, inferior gluteal arter ve ven tanımlanır. [[K7 s. 1931]] Lokal anestezik etkisi sürerken koltuk değneğiyle yürüme amaçlanıyorsa hamstringleri daha az etkileyen popliteal yaklaşım düşünülebilir. [[K7 s. 1930]]</p></section>
<section class="wrap blk ders-sec" id="kl23f-popliteal"><h2>Popliteal blok: damarları, siniri ve yayılımı ayırt edin</h2>
<p class="intro">Popliteal blok ayak ve ayak bileğini kapsarken hamstring işlevini büyük ölçüde korur; diz fleksiyonuyla ayağı kaldırabilmek yürümeyi kolaylaştırır. [[K7 s. 1932]]</p>
${kl23fResim('prob','Fossa tepesinde probun yönü','Yüzüstü hastada popliteal fossanın tepesi bulunur ve yüksek frekanslı lineer prob transvers yerleştirilir. [[K7 s. 1933]]')}
<ul><li><b>Sınırlar.</b> Üst fossayı lateralde biseps femoris tendonu, medialde semitendinozus ve semimembranozus tendonları sınırlar. [[K7 s. 1932]] Siyatik sinir fossa içinde veya hemen proksimalinde iki dala ayrılır. [[K7 s. 1932–1933]]</li>
<li><b>Medialden laterale.</b> Diz fleksiyon çizgisinin proksimalinde popliteal arter semitendinozus tendonunun hemen lateralinde, ven de arterin lateralindedir. [[K7 s. 1932]] Tibial ve ortak peroneal sinirler venin hemen yüzeyel ve lateralinde, biseps tendonunun medialinde, ciltten 2–6 cm derindedir. [[K7 s. 1932]]</li>
<li><b>Distal seyir.</b> Tibial sinir gastroknemiusun arkasında derine ilerler. [[K7 s. 1932]] Ortak peroneal sinir fibula başı ile boynu arasından fossayı terk ederek bacağa ulaşır. [[K7 s. 1932]]</li></ul>
<p>Transvers kesitte femur, biseps femoris, popliteal damarlar ve siyatik sinir ya da dalları belirlenir. [[K7 s. 1933]] Sinir sıklıkla biseps femorisin medial kenarına komşudur. [[K7 s. 1933]] Damarların yakınlığı nedeniyle bu bölgenin başlıca özgül riski damar ponksiyonudur. [[K7 s. 1932]]</p>
<details class="kl23f-okuma"><summary>Transvers kesitte iki ayrı sinir görmek ne anlama gelir?</summary><p>Kesit, siyatik sinirin tibial ve ortak peroneal dallara ayrıldığı düzeyin distalinden geçebilir. [[K7 s. 1932–1933]] Sinirleri tanırken venin yüzeyel ve lateral tarafını, ardından biseps femorisin medial kenarını kontrol edin. [[K7 s. 1932–1933]]</p></details>
${kl23fYol('popliteal','Enjeksiyon hedefini karşılaştırın')}
<p class="viz-foot">Kesit şematiktir. Renkli alanı sinire ve paranöral kılıfa göre okuyun. [[K7 s. 1935]]</p>
<p>Yan yatış veya sırtüstü pozisyon da kullanılabilir; sırtüstü hastada bacak birkaç yastıkla yükseltilir. [[K7 s. 1935]] Her iki alternatifte de uygulama yüzüstü pozisyona göre teknik olarak daha güçtür. [[K7 s. 1935]]</p><p>İğne probun lateralinden girip biseps femorisi geçer; sinire derinden veya yüzeyden yaklaşırken ucu ultrason düzleminde izlenir. [[K7 s. 1935]] Sürekli popliteal blokta subparanöral tekniğin tek enjeksiyon için tanımlananlar dışında ek yararı yoktur. [[K7 s. 1935]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23f-bilek"><h2>Ayak bileği: beş sinir, ortak giriş yolları</h2>
<p class="intro">Ayak cerrahisinde ayak bileği bloğu hızlı, az donanım gerektiren ve düşük riskli bir anestezi seçeneğidir. [[K7 s. 1936]]</p>
${kl23fResim('ayak','Ayak sırtında yüzey işaretleri','Medial malleol önü ile birinci dorsal parmak aralığını bulun. [[K7 s. 1936]]')}
<div class="kl23f-sinirler">
<article><h3>Safen</h3><p>Femoral sinirin terminal dalıdır ve ayağın duyusunu taşıyan beş sinir içinde siyatik sinirden gelmeyen tek sinirdir. [[K7 s. 1936]] En tutarlı yüzey işareti medial malleolün hemen önüdür; anteromedial ayak derisinin duyusunu taşır. [[K7 s. 1936]]</p></article>
<article><h3>Derin peroneal</h3><p>Ortak peroneal sinirden ayrılıp bacağın ön kompartımanında ilerler. [[K7 s. 1936]] Ayak bileğine iki uzun ekstansör tendon arasından, dorsalis pedis arterinin hemen lateralinden girer. [[K7 s. 1936]] Parmak ekstansörlerini innerve eder ve ilk dorsal parmak aralığının duyusunu taşır. [[K7 s. 1936]]</p></article>
<article><h3>Yüzeyel peroneal</h3><p>Ortak peroneal sinirin bu dalı lateral kompartımanda ilerlerken ayağı eversiyona getiren kaslara motor dallar verir. [[K7 s. 1936]] Ayak bileğinde ekstansör digitorum longus ve ekstansör retinakulumun yüzeyindedir; ilk parmak aralığı dışında ayak ve parmak sırtının duyusunu taşır. [[K7 s. 1936]]</p></article>
<article><h3>Tibial</h3><p>Soleusun derin yüzünde ilerleyip medial malleol arkasından ayağa girer ve kalkaneal, lateral plantar ve medial plantar dallarına ayrılır. [[K7 s. 1936]] Medial malleol düzeyinde posterior tibial arterin arkasındadır; topuk, medial taban, lateral tabanın bir kısmı ve parmak uçlarının duyusunu taşır. [[K7 s. 1936]]</p></article>
<article><h3>Sural</h3><p>Tibial sinirin dalıdır; ayağa Aşil tendonu ile lateral malleol arasından girer ve lateral ayağın duyusunu taşır. [[K7 s. 1936]] Yüzey işareti lateral malleolün arka tarafıdır. [[K7 s. 1939]]</p></article></div>
${kl23fYol('bilek','Ayak bileği kesiti: siniri seçin, giriş yolunu izleyin')}
<p><a href="#/dersler/anatomi/04f">Popliteal fossa ve ayak sinirlerinin anatomisi</a></p><p>Tüm ayağı uyuşturmak için beş sinirin de bloke edilmesi gerekir; çoğu girişimin cerrahi alanı daha sınırlıdır. [[K7 s. 1938]] Ön taraftaki ortak girişten iğneyi yeniden yönlendirmek cilt ponksiyonu sayısını azaltır. [[K7 s. 1938–1939]]</p>
<details class="kl23f-okuma"><summary>Aynı kemik işareti nasıl iki farklı sinire götürür?</summary><p>Medial malleolün önüne yönelen infiltrasyon safen siniri hedefler. [[K7 s. 1936–1939]] Medial malleolün arkasına geçildiğinde ise yol gösterici işaret arter nabzıdır; tibial sinir için ilaç fleksör retinakulumun derinine bırakılır. [[K7 s. 1939]]</p></details>
<p><b>Hasta konforu.</b> Beş ayrı enjeksiyon rahatsızlık verebildiğinden işlem öncesi yeterli sedasyon ve analjezi özellikle önemlidir. [[K7 s. 1936]] <b>İskemi.</b> Aşırı enjeksiyon hacminden ve epinefrin gibi vazokonstriktörlerden kaçınılır. [[K7 s. 1936]]</p>
<p><b>Sınırlar.</b> Siyatik bloktan farklı olarak ayak bileği bloğu diz altı turnike ağrısına analjezi sağlamaz ve perinöral kateter yerleştirmeye elvermez. [[K7 s. 1938–1939]]</p></section>
<section class="wrap blk ders-sec" id="kl23f-peng"><h2>PENG: ön kalça kapsülünün analjezisi</h2>
<p class="intro">Kalça kırığı, artroplasti veya artroskopide motor işlevi koruyarak analjezi sağlamak PENG bloğunun olası kullanım alanıdır. [[K7 s. 1940]]</p>
${kl23fSekil('pengprob','PENG bloğunda yüzey işaretleri ve prob konumu','Şematik hasta konumu: ön kalça kapsülü hedeflenir; kitap yüzey işareti vermez. [[K7 s. 1939]]')}
${kl23fYol('peng','Anatomik hedef ve kanıt düzeyi')}
<p>Kitap, o dönemde yeni tarif edilmiş bu teknikle motor blok gelişmeden kalça analjezisi sağlanmasını klinik araştırmaların aydınlatacağı bir olasılık olarak sunar. [[K7 s. 1939–1940]]</p>
<p class="note plain"><b>Atlas notu.</b> Kitap yalnız olgu serisi kanıtından söz eder; bugün kalça kırığı ve artroplastide PENG bloğunu inceleyen randomize çalışmalar vardır. Yüksek hacimlerde kuadriseps güçsüzlüğü bildirildiğinden motor koruma kesin değildir.</p></section>
<section class="wrap blk ders-sec" id="kl23f-p1"><h2>Part I · Çoklu doğru/yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div data-viz="mtf" data-q="kl23f-1"></div><div data-viz="mtf" data-q="kl23f-2"></div><div data-viz="mtf" data-q="kl23f-3"></div></section>
<section class="wrap blk ders-sec" id="kl23f-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Ayak bileği cerrahisi için anestezi planlıyorsunuz. Blok sürerken hastanın koltuk değneğiyle yürümesi isteniyor. Hangi düzeyi seçersiniz? Medial alanı ve cerrahi anestezi için yeterli yayılımı nasıl değerlendirirsiniz?</p></div>
<ol class="iskelet"><li>Popliteal yaklaşımı seçerim; hamstring işlevinin büyük bölümü korununca diz fleksiyonuyla ayak kaldırılabilir. [[K7 s. 1930–1932]]</li>
<li>Medial bacak derisi ve ayak bileği eklem kapsülünün tam anestezisi için safen ya da femoral blok eklerim. [[K7 s. 1932]]</li>
<li>Yüzüstü pozisyonda lineer probla fossa tepesinde transvers kesit alır; femur, biseps femoris, damarlar ve siniri ayırt ederim. [[K7 s. 1933]]</li>
<li>İğneyi lateralden düzlem içinde ilerletir, gerekirse ucu yeniden yönlendirerek anesteziğin siniri çevrelediğini görürüm. [[K7 s. 1935]]</li>
<li>Damar ponksiyonu riskini gözetirim. [[K7 s. 1932]] Subparanöral uygulamada fasikül içine enjeksiyondan kaçınırım. [[K7 s. 1935]]</li></ol>
<p class="note"><b>Çizin / Anlatın.</b> Üst popliteal fossada arter, ven, iki sinir ve biseps tendonunun göreli konumlarını çizin; iğnenin lateralden gelişini anlatın. [[K7 s. 1932–1935]]</p>
<p><b>Olası ek sorular.</b> Yalnız analjezi isteseydiniz yayılım hedefiniz nasıl değişirdi? Diz altı turnike kullanılacaksa ayak bileği bloğunun sınırı nedir? PENG için 2022 baskısında motor işlev hakkında hangi çıkarım yapılabilir?</p></section>
<section class="wrap blk ders-sec" id="kl23f-ozet"><h2>Özet</h2>
<ul class="ozet"><li>Arka uyluk derisini güvenilir biçimde kapsamak için sakral pleksus düzeyini düşünün. [[K7 s. 1929]]</li><li>Subgluteal kesitte iki kemik arasındaki üçgen siyatik siniri gluteal fasyanın altında arayın. [[K7 s. 1930]]</li><li>Popliteal blokta cerrahi anestezi için çevresel yayılımı izleyin. [[K7 s. 1935]]</li><li>Ayak bileğinde sinir seçimini cerrahi alana göre yapın; tüm ayak için beş sinir gerekir. [[K7 s. 1938]]</li><li>PENG ön kapsülün eklem dallarını hedefler; motor koruma kitabın yayımlandığı dönemde araştırılan bir olasılıktır. [[K7 s. 1939–1940]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23f"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/23e">← Obturator sinir, adduktor kanal ve safen sinir blokları</a><a href="#/dersler/klinik/23g">Sonraki: Servikal pleksus ve toraks duvarı blokları (interkostal, paravertebral, ESP, PECS, SAP) →</a></nav></section>`
};
