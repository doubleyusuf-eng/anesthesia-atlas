VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23h-1'] = {
  no: 1, kok: 'TAP bloğunda hedef ve etki alanı', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1955–1956]]',
  onermeler: [
    { t: 'Hedef plan eksternal oblik ile internal oblik arasındadır.', d: false, n: 'İğne ucu internal oblik ile transversus abdominisin birbirine bakan fasyaları arasına yerleşir. [[K7 s. 1956]]' },
    { t: 'Subkostal sinir TAP bloğunun hedeflerinden biridir.', d: true, n: 'Subkostal sinir (T12), seyrinin bir bölümünde TAP içinde ilerler. [[K7 s. 1956]]' },
    { t: 'Tek taraflı TAP bloğu umbilikus altındaki iki karın yarısını da uyuşturur.', d: false, n: 'Tarif edilen duyu alanı umbilikusun altında, blokla aynı taraftadır. [[K7 s. 1956]]' },
    { t: 'İnguinal herni onarımında periton çekildiğinde ek anestezi gerekebilir.', d: true, n: 'Traksiyon sırasında intravenöz ya da lokal destek gerekebilir. [[K7 s. 1955]]' },
    { t: 'Periton delinmesine mutlaka bağırsak perforasyonu eşlik eder.', d: false, n: 'Periton, bağırsak perforasyonu olmadan da delinebilir. [[K7 s. 1955–1956]]' },
  ],
};
VERI.sorular['kl23h-2'] = {
  no: 2, kok: 'Rektus kılıfı bloğunda görüntü ve analjezi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1958–1960]]',
  onermeler: [
    { t: 'Linea alba iki rektus arasında hiperekoik görünür.', d: true, n: 'Orta hattın transvers taramasında iki kas arasındaki parlak yapı linea albadır. [[K7 s. 1959]]' },
    { t: 'Tek enjeksiyon tekniği viseral analjezi sağlar.', d: false, n: 'Blok yüzeyel orta hat girişimlerini kapsar, viseral yapılara analjezi sağlamaz. [[K7 s. 1958]]' },
    { t: 'Rektusu delen anterior kutanöz dallar hedeflenir.', d: true, n: 'Bu dallar 7.–12. interkostal sinirlerden gelir. [[K7 s. 1958]]' },
    { t: 'İğne probun lateralinden yatık açıyla girer.', d: true, n: 'Yatık giriş, ani hasta hareketinde iğnenin fazla derine ilerlemesi riskini azaltmayı amaçlar. [[K7 s. 1959]]' },
    { t: 'Lokal anestezik rektusun yüzeyel yüzüne bırakılır.', d: false, n: 'İğne rektusu geçer ve enjeksiyon kasın derin yüzünde yapılır. [[K7 s. 1959–1960]]' },
  ],
};
VERI.sorular['kl23h-3'] = {
  no: 3, kok: 'Kuadratus lumborum yaklaşımlarını ayırın', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1960–1962]]',
  onermeler: [
    { t: 'Posterior QL bloğunun hedefi QL ile psoas arasıdır.', d: false, n: 'Posterior hedef QL ile erektör spina arasındadır. [[K7 s. 1962]]' },
    { t: 'QL1 için hasta supin yatırılabilir.', d: true, n: 'Lateral yaklaşım supin ya da lateral pozisyonda uygulanabilir. [[K7 s. 1962]]' },
    { t: 'Transmusküler yaklaşımda iğne erektör spinayı QL’den önce geçer.', d: true, n: 'Posteromedial girişten sonra iğne sırasıyla erektör spinayı ve QL kas karnını geçer. [[K7 s. 1962]]' },
    { t: 'Üç QL yaklaşımı için de tarif edilen enjeksiyon hacmi 20–30 mL’dir.', d: true, n: 'Kitap lateral, posterior ve anterior hedeflerin her biri için aynı hacim aralığını verir. [[K7 s. 1962]]' },
    { t: 'Kitap yazıldığında üç tekniği karşılaştıran klinik veriler sınırlıydı.', d: true, n: 'Yayınların çoğu olgu serileri ve kadavra çalışmalarıydı. [[K7 s. 1960]]' },
  ],
};

// Aynı açıklamalar etkileşimli şekilde ve yükleme öncesi okumada kullanılır.
const KL23H_ADIM = {
  tap: [
    ['Yerleşim', 'Hasta tercihen lateral dekübit pozisyonundadır. [[K7 s. 1956]] Hareket kısıtlıysa TAP bloğu supin pozisyonda da yapılabilir. [[K7 s. 1956]]'],
    ['Tarama', 'Lineer probu inguinal ligamana paralel tutarak spina iliaca anterior superiorun hemen üstünü tarayın. [[K7 s. 1956]] Çok obez hastada kurvilineer prob kullanılabilir. [[K7 s. 1956]]'],
    ['İğne ucu', 'Probun hemen lateralinden (posteriorundan), görüntü düzlemi içinde girin. [[K7 s. 1956]] Fasyaları geçerken alınan dokunsal geri bildirimi izleyerek ucu internal obliğin derin, transversus abdominisin yüzeyel kenarının birleştiği parlak çizgiye ilerletin. [[K7 s. 1956]]'],
    ['Yayılım', 'Diğer fasiyal plan bloklarında olduğu gibi TAP bloğunda da büyük hacim kullanılır. [[K7 s. 1956]] Yaklaşık 30 mL lokal anestezik verilirken iki fasya yaprağının elips biçiminde ayrılması izlenir. [[K7 s. 1956]]'],
  ],
  rektus: [
    ['Orta hat', 'Hasta supin yatarken lineer probu karın orta hattına enine yerleştirin. [[K7 s. 1959]] İki rektus kası arasındaki hiperekoik linea alba, taramanın başlangıç noktasıdır. [[K7 s. 1959]]'],
    ['Lateral tarama', 'Probu yana kaydırınca rektus, enine kesitte iğ biçimli ve hipoekoik görünür. [[K7 s. 1959]] Kasın yüzeyinde ve derininde izlenen parlak fasyalar rektus kılıfını oluşturur. [[K7 s. 1959]]'],
    ['Giriş', 'İğne probun lateralinden, proba göre yatık açıyla girer. [[K7 s. 1959]] Bu açı, hasta aniden hareket ederse ucun fazla derine batma riskini azaltır. [[K7 s. 1959]]'],
    ['Hidrodiseksiyon', 'İğne rektus kasını geçip derin yüzüne ulaşır. [[K7 s. 1959]] Burada 20 mL lokal anestezik enjeksiyonu rektus kılıfını altındaki transversalis fasyasından ayırır. [[K7 s. 1959–1960]]'],
  ],
  ql: [
    ['Lateral · QL1', 'Hasta supin ya da lateral yatarken lineer veya büyük kurvilineer prob orta aksiller çizgiye enine yerleştirilir. [[K7 s. 1962]] İğne probun anterolateralinden girer ve transversus abdominisin posterior aponevrozunu deler. [[K7 s. 1962]] Bu aponevrozun derinine, QL’nin lateral yüzüne 20–30 mL lokal anestezik verilir. [[K7 s. 1961–1962]]'],
    ['Posterior · QL2', 'Hasta lateral dekübit pozisyonundayken lineer ya da kurvilineer prob orta aksiller çizgide enine tutulur. [[K7 s. 1962]] Prob posteriora kaydırılarak QL ile üzerindeki erektör spina kas grubu arasındaki sınır bulunur. [[K7 s. 1962]] İğne probun lateralinden düzlem içinde bu sınıra ilerletilir ve fasiyal plan 20–30 mL lokal anestezikle açılır. [[K7 s. 1962]]'],
    ['Anterior · transmusküler', 'Hasta lateral ya da pron yatar. [[K7 s. 1962]] Büyük kurvilineer prob orta aksiller çizgiden posteriora kaydırılarak QL, erektör spina ve psoas tanınır. [[K7 s. 1962]] İğne probun posteromedialinden girerek önce erektör spinayı, sonra QL kas karnını geçer. [[K7 s. 1962]] Verilen 20–30 mL lokal anesteziğin QL’nin ön yüzü ile psoas arasında yayılması beklenir. [[K7 s. 1962]]'],
  ],
};

const KL23H_RESIM = {
  tap_resim: {
    ad: 'Lateral karın duvarı', dosya: 'tap', boy: 683,
    giris: 'Yüzeyden derine üç kası ve iki derin kas arasındaki lokal anestezik yayılımını bulun. [[K7 s. 1956]]',
    noktalar: [
      {x: 657, y: 222, ad: 'Eksternal oblik', metin: 'Yüzeyden taramaya başlarken ilk kas işareti eksternal oblik tabakasıdır. [[K7 s. 1956]]'},
      {x: 645, y: 410, ad: 'İnternal oblik', metin: 'Ortadaki internal oblik kasını derin kenarına kadar izlediğinizde hedef planın yüzeyel sınırına ulaşırsınız. [[K7 s. 1956]]'},
      {x: 613, y: 570, ad: 'Transversus abdominis', metin: 'En derindeki kasın yüzeyel fasyası, lokal anestezikle açılacak planı alttan sınırlar. [[K7 s. 1956]]'},
      {x: 472, y: 520, ad: 'TAP içinde yayılım', metin: 'İğne ucu iki kasın fasya yaprakları arasındadır ve sıvı bu yaprakları birbirinden ayırır. [[K7 s. 1956]]'},
    ],
  },
  rektus_resim: {
    ad: 'Orta hattan enine kesit', dosya: 'rektus', boy: 342,
    giris: 'Orta hattı bulduktan sonra rektus kasını çevreleyen kılıfı ve bir tarafta gösterilen enjeksiyon düzeyini seçin. [[K7 s. 1958–1960]]',
    noktalar: [
      {x: 507, y: 215, ad: 'Linea alba', metin: 'İki rektusu orta hatta birbirinden ayıran linea alba ultrasonda parlak bir işaret olarak bulunur. [[K7 s. 1959]]'},
      {x: 304, y: 219, ad: 'Rektus abdominis', metin: 'Kasın orta kısmı geniş, uçları incedir ve kas dokusu çevresindeki fasyaya göre hipoekoiktir. [[K7 s. 1959]]'},
      {x: 294, y: 164, ad: 'Yüzeyel kılıf', metin: 'Rektusu yüzeyden sınırlayan fasya, derin yüzdeki fasya ile birlikte kasın kılıfını oluşturur. [[K7 s. 1959]]'},
      {x: 875, y: 145, ad: 'Lateralden giren iğne', metin: 'İğnenin yana doğru uzanan gövdesini ucuna kadar izleyin. [[K7 s. 1959]] Yatık giriş açısı ani hasta hareketinde fazla derine ilerleme olasılığını azaltır. [[K7 s. 1959]]'},
      {x: 708, y: 265, ad: 'Derin yüzde yayılım', metin: 'İğne kası geçtikten sonra verilen sıvı, rektus kılıfı ile altındaki transversalis fasyası arasında yayılır. [[K7 s. 1959–1960]]'},
    ],
  },
  ql_resim: {
    ad: 'Lomber enine kesit · üst taraf anterior', dosya: 'ql', boy: 572,
    giris: 'QL kasını ve komşu psoas ile erektör spinayı belirleyip üç yaklaşımın hedef yüzlerini karşılaştırın. [[K7 s. 1960–1962]]',
    noktalar: [
      {x: 400, y: 155, ad: 'Psoas', metin: 'Psoas, QL’nin anterior yüzüne komşudur; transmusküler yaklaşımda lokal anestezik bu iki kas arasına bırakılır. [[K7 s. 1962]]'},
      {x: 610, y: 225, ad: 'Kuadratus lumborum', metin: 'QL kasının lateral, posterior ve anterior yüzleri üç ayrı enjeksiyon hedefi tanımlar. [[K7 s. 1960]]'},
      {x: 545, y: 345, ad: 'Erektör spina', metin: 'Posterior blokta erektör spina ile QL arasındaki fasya açılır; anterior hedefte iğne erektör spinadan geçer. [[K7 s. 1962]]'},
      {x: 420, y: 240, ad: 'Transvers çıkıntı', metin: 'Kesitte psoas, QL ve erektör spina transvers çıkıntı çevresinde dizilir; transmusküler yaklaşımda iğne erektör spina ve QL’den geçerek psoas sınırına ulaşır. [[K7 s. 1962]]'},
      {x: 732, y: 238, ad: 'Lateral hedef (QL1)', metin: 'Tip 1 yaklaşımda iğne transversus abdominisin posterior aponevrozunu deler; 20–30 mL lokal anestezik QL’nin lateral yüzüne bırakılır. [[K7 s. 1962]]'},
      {x: 585, y: 272, ad: 'Posterior hedef (QL2)', metin: 'Tip 2 yaklaşımla verilen ilaç QL ile erektör spina arasındaki posterior fasiyal planı açar. [[K7 s. 1962]]'},
      {x: 480, y: 198, ad: 'Anterior hedef', metin: 'Transmusküler yaklaşımda iğne QL kas karnından geçip psoas ile QL arasındaki anterior plana ulaşır. [[K7 s. 1962]]'},
    ],
  },
  tap_poz_res: {
    ad: 'Yan karın duvarında prob ve iğne yerleşimi', dosya: 'tap-poz', boy: 687,
    giris: 'Kostal kenar ile iliak krest arasında probun ve düzlem içi iğnenin konumunu inceleyin. [[K7 s. 1956–1957]]',
    noktalar: [
      {x: 315, y: 240, ad: 'Kostal kenar', metin: 'Kostal kenar, probun üst sınırını kabaca gösteren yönlendirme işaretidir; kitap bu işareti adlandırmaz. Hasta tercihen lateral dekübitte, hareket kısıtlıysa supin yatırılır. [[K7 s. 1956]]'},
      {x: 585, y: 275, ad: 'İliak krest', metin: 'Prob inguinal ligamana paralel tutulur; üç kas tabakası ASIS’in hemen üstünde tanınır. [[K7 s. 1956]]'},
      {x: 556, y: 175, ad: 'Lineer ultrason probu', metin: 'Çok obez hastada lineer yerine kurvilineer prob kullanılır; kaslar hipoekoik, fasya sınırları hiperekoiktir. [[K7 s. 1956]]'},
      {x: 632, y: 185, ad: 'Düzlem içi iğne', metin: 'İğne probun lateralinden (posteriorundan) düzlem içi girer ve internal oblik ile transversus abdominis arasındaki fasyaya ilerletilir. [[K7 s. 1956]]'},
    ],
  },
};

const KL23H_NAV = [['tap','TAP'], ['rektus','Rektus kılıfı'], ['ql','Kuadratus lumborum'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']];
function kl23hListe(adimlar) {
  return `<ol class="kl23h-liste">${adimlar.map(([ad, metin]) => `<li><strong>${ad}.</strong> ${metin}</li>`).join('')}</ol>`;
}
function kl23hSekil(id, baslik, adimlar = []) {
  const resim = KL23H_RESIM[id];
  const satirlar = resim ? resim.noktalar.map(n => [n.ad, n.metin]) : adimlar;
  return `<div class="viz kl23h-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl23h_${id}">${resim ? resim.giris : ''}${satirlar.map(([ad, metin]) => `<p><strong>${ad}.</strong> ${metin}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
}

SAYFALAR['dersler/klinik/23h'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 23 · Ders 23h',
  baslik: 'Karın duvarı blokları (TAP, rektus kılıfı ve kuadratus lumborum)',
  lede: 'Alt karın, orta hat ve lomber bölge için farklı bloklar tanımlanır; enjeksiyonun hedefini kasları sınırlayan fasya planları belirler. [[K7 s. 1955–1956]] [[K7 s. 1958–1960]] [[K7 s. 1962]]',
  html: `
<nav class="wrap ders-nav">${KL23H_NAV.map(([id,ad]) => `<button data-scroll="kl23h-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23h-tap">
<h2>TAP bloğu · alt karın duvarı</h2>
<p class="intro">Subkostal (T12), ilioinguinal (L1) ve iliohipogastrik (L1) sinirler, seyirlerinin bir bölümünde internal oblik ile transversus abdominis arasında birlikte ilerler. [[K7 s. 1956]]</p>
${kl23hSekil('tap_resim','Katmanları bulun')}
<p>Ultrasonda yüzeyden derine eksternal oblik, internal oblik ve transversus abdominis seçilir. [[K7 s. 1956]] Kas dokusu çizgili ve hipoekoik, her kasın sınırındaki fasya ise hiperekoik görünür. [[K7 s. 1956]] İki derin kasın fasyaları arasına bırakılan lokal anestezik, sinirlerin geçtiği planı doldurur. [[K7 s. 1956]]</p>
${kl23hListe(KL23H_ADIM.tap)}
${kl23hSekil('tap_adim','Düzlem içi iğne ve eliptik yayılım')}
${kl23hSekil('tap_poz_res','Yan karın duvarında hasta, prob ve iğne yerleşimi')}
<ul class="kl23h-liste">
<li><strong>Etki alanı.</strong> Blok, umbilikusun altında ve girişimle aynı tarafta kalan karın duvarında anestezi sağlar. [[K7 s. 1956]]</li>
<li><strong>Kullanım.</strong> Başlıca kullanım alanları, alt karın duvarındaki küçük yüzeyel girişimlerde cerrahi anestezi ve umbilikus altındaki girişimlerden sonra analjezidir. [[K7 s. 1955]]</li>
<li><strong>İnguinal herni.</strong> Onarım sırasında periton çekildiğinde intravenöz veya lokal ek anestezi gerekebilir. [[K7 s. 1955]]</li>
<li><strong>Güvenlik.</strong> Periton delinebilir ve buna bağırsak perforasyonu eşlik edebilir. [[K7 s. 1955–1956]] Bu riski azaltmak için ultrason kullanımı kuvvetle önerilir. [[K7 s. 1956]]</li></ul>
<p><a href="#/dersler/anatomi/07c">Karın duvarının katmanlarını anatomi dersinde inceleyin →</a></p>
</section>
<section class="wrap blk ders-sec" id="kl23h-rektus">
<h2>Rektus kılıfı bloğu · orta hat</h2>
<p class="intro">Bu ultrason eşliğindeki karın duvarı alan bloğu, 7.–12. interkostal sinirlerin anterior kutanöz dallarını rektus abdominisi deldikleri yerde hedefler. [[K7 s. 1958]]</p>
${kl23hSekil('rektus_resim','Linea albadan rektusun derin yüzüne')}
<p>Lokal anestezik her iki rektusun derinine bırakıldığında orta hatta eliptik bir blok alanı oluşur. [[K7 s. 1958]] Alanın üst sınırı ksifoid çıkıntı, alt sınırı simfizis pubistir. [[K7 s. 1958]]</p>
${kl23hListe(KL23H_ADIM.rektus)}
${kl23hSekil('rektus_adim','Yatık giriş açısı ve hidrodiseksiyon')}
<ul class="kl23h-liste"><li><strong>Tek enjeksiyon tekniği.</strong> Umbilikal herni onarımı gibi yüzeyel orta hat girişimleri için cerrahi anestezi sağlar. [[K7 s. 1958]] Viseral yapılar analjezi alanının dışında kalır. [[K7 s. 1958]]</li>
<li><strong>Bilateral sürekli blok.</strong> Orta hat laparotomisini izleyen insizyon analjezisinde torakal epidural infüzyona göre daha az invaziv bir seçenektir. [[K7 s. 1958]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl23h-ql">
<h2>Kuadratus lumborum · üç yüz, üç yaklaşım</h2>
<p class="intro">Alt torakal ve lomber bölgelerde anestezi sağlamak amacıyla lokal anestezik kuadratus lumborum (QL) kasının farklı yüzlerine yönlendirilir. [[K7 s. 1960]]</p>
${kl23hSekil('ql_resim','Enine kesitte üç komşu kas')}
<p>Tip 1’in hedefi lateral yüz, tip 2’nin hedefi posterior yüz, transmusküler yaklaşımın hedefi ise QL’nin psoasa bakan anterior yüzüdür. [[K7 s. 1960]]</p>
${kl23hSekil('ql_sec','Yaklaşımı seçin ve iğnenin yolunu izleyin',KL23H_ADIM.ql)}
<h3>Klinik veriler ne gösteriyor?</h3>
<p>Kitap yazıldığında bu bloklar yakın zamanda tanımlanmıştı ve üç yaklaşımı doğrudan karşılaştıran klinik veri azdı. [[K7 s. 1960]] Yayınların büyük çoğunluğu olgu serileri veya kadavra çalışmalarıydı. [[K7 s. 1960]]</p>
<p>Klinik çalışmalarda sezaryen ve laparoskopik jinekolojik cerrahi sonrasında yarar gösterilmişti. [[K7 s. 1960]] Kadavra bulgularına dayanarak her yaklaşım için farklı etki mekanizmaları öne sürülmüştü. [[K7 s. 1960]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23h-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div data-viz="mtf" data-q="kl23h-1"></div><div data-viz="mtf" data-q="kl23h-2"></div><div data-viz="mtf" data-q="kl23h-3"></div></section>
<section class="wrap blk ders-sec" id="kl23h-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Umbilikal herni onarımı</h3><p>Yüzeyel orta hat cerrahisi için umbilikal herni onarımını ele alın. [[K7 s. 1958]] Hangi bloğu seçersiniz? Cerraha anestezi alanını nasıl tarif edersiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Her iki rektusun derininde anterior kutanöz dalları hedefleyen rektus kılıfı bloğunu seçerim. [[K7 s. 1958]]</li>
<li>Supin hastada lineer probu enine tutar, linea albayı bulur ve laterale tararım. [[K7 s. 1959]]</li>
<li>Ani harekette fazla derin girişi önlemek için probun lateralinden yatık açıyla ilerlerim. [[K7 s. 1959]]</li>
<li>Rektusun derin yüzünde 20 mL ile kılıfın transversalis fasyasından ayrılmasını izlerim. [[K7 s. 1959–1960]]</li>
<li>Yüzeyel orta hat cerrahisi için anestezi beklerim, ancak viseral analjezi beklemem. [[K7 s. 1958]]</li></ol>
<p class="note"><strong>Çizin/Anlatın.</strong> Enine kesitte linea alba ile iki rektusu çizin. [[K7 s. 1959]] Her iki kasın derinindeki hedefi ve ksifoidden simfizise kadar uzanan orta hat dağılımını gösterin. [[K7 s. 1958]]</p>
<h3>Olası ek sorular</h3><ul><li>İnguinal herni onarımında TAP bloğuna ne zaman ek anestezi gerekebilir?</li><li>Orta hat laparotomisi sonrasında blok nasıl sürdürülebilir?</li><li>Hangi QL yaklaşımında iğne iki kas karnını geçer?</li></ul></section>
<section class="wrap blk ders-sec" id="kl23h-ozet"><h2>Özet</h2><ul class="ozet">
<li>TAP, umbilikus altında aynı tarafın karın duvarını kapsar. [[K7 s. 1956]]</li>
<li>TAP’ta yaklaşık 30 mL ile internal oblik ve transversus abdominis arasında eliptik ayrılma izlenir. [[K7 s. 1956]]</li>
<li>Bilateral rektus kılıfı bloğu yüzeyel orta hattı kapsar, viseral analjezi sağlamaz. [[K7 s. 1958]]</li>
<li>Rektusun derin yüzünde 20 mL lokal anestezik kılıfı transversalis fasyasından ayırır. [[K7 s. 1959–1960]]</li>
<li>QL’de 20–30 mL için hedef lateral yüz, erektör spina komşuluğu veya psoas komşuluğudur. [[K7 s. 1961–1962]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23h"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/23g">← Servikal pleksus ve toraks duvarı blokları (interkostal, paravertebral, ESP, PECS, SAP)</a><a href="#/dersler/klinik/24a">Sonraki: ERAS'ın gelişimi ve preoperatif optimizasyon →</a></nav></section>`,
};
