VERI.sorular = VERI.sorular || {};
const KL22C_OKUMA = {
  oturus: [
    'Sırtın dışbükey konturunu izleyin. Lomber fleksiyonla omurga cilde yaklaşırken komşu çıkıntılar arasından ulaşılabilen interlaminar hedef büyür. [[K7 s. 1817–1819]]',
    'Dirseğin uyluk üzerinde desteklendiği yere bakın. Hasta bu desteği yatak yanındaki masadan da alabilir veya bir yastığı kucaklayabilir. [[K7 s. 1817]]'
  ],
  giris: [
    'Üstteki vertebranın spinöz çıkıntısını bulun. Paramedian girişte cilt kabarcığının konumu bu çıkıntının alt kenarının 2 cm lateraline göre belirlenir. [[K7 s. 1821–1822]]',
    'İğneye komşu laminayı izleyin. Paramedian girişte temasın yüzeysel ya da derin olması, alt laminanın hangi bölümüne ulaşıldığını kestirmeye yardım eder. [[K7 s. 1822–1823]]',
    'İğne lateralden orta hatta doğru ilerler. Paraspinöz kas içindeki ilk bölümde direncin düşük olması bu giriş yolu ile uyumludur. [[K7 s. 1822]]'
  ],
  uclar: [
    'Kesici yüzün uca kadar açık olduğunu izleyin. Quincke iğnesinde çözelti bu terminal açıklıktan verilir. [[K7 s. 1824]]',
    'Whitacre iğnesinin yuvarlak ucu ile yan açıklığını ayrı ayrı bulun. İlacın çıkış noktası iğnenin en uç noktası değildir. [[K7 s. 1824]]',
    'Sprotte iğnesinin uzun penceresini izleyin. Uca yakın bölümü durayı geçtiğinde BOS akabilir, gerideki bölüm dışarıdaysa dozun tamamı intratekal aralığa ulaşmayabilir. [[K7 s. 1824]]'
  ],
  temas: [
    'Orta hatta henüz yüzeydeyken kemik hissedilmesi, iğnenin alttaki spinöz çıkıntıya dayandığını düşündürür ve yeniden yönlendirme gerektirir. [[K7 s. 1821]]',
    'Daha derindeki orta hat temasında olası engel üst spinöz çıkıntıdır. [[K7 s. 1821]] İğne orta hattan sapmışsa aynı derinlikte laminaya da dayanabilir. [[K7 s. 1821]]',
    'Paramedian yolda yüzeysel temas, alttaki laminanın medialiyle uyumludur. [[K7 s. 1822]] Düzeltmenin ana bileşeni yukarı doğrudur, gerekirse hafif lateral yön de verilir. [[K7 s. 1822]]',
    'Paramedian yolda derin temas, laminanın daha lateralinde olduğunuzu düşündürür. [[K7 s. 1822–1823]] Yönü esas olarak orta hatta doğru değiştirin, kraniyale verilen ek açı hafif olsun. [[K7 s. 1822]]'
  ],
  barisite: [
    'Baş aşağıdayken ağır çözelti baş tarafına ilerlerken hafif çözelti ayak tarafına yönelir. [[K7 s. 1826]] İzobarik çözelti enjeksiyon düzeyinde kalma eğilimindedir. [[K7 s. 1826]]',
    'Baş yukarı alındığında yerçekimine göre aşağıdaki uç değişir. [[K7 s. 1826]] Hiperbarik çözelti kaudale, hipobarik çözelti sefale yönelir. [[K7 s. 1826]]',
    'Lateral pozisyon korunursa karşılaştırma alttaki ve üstteki taraf arasındadır. [[K7 s. 1826]] Alttaki tarafta hiperbarik çözeltinin etkisi artar, üstteki tarafta hipobarik çözelti daha yüksek düzeye ulaşır. [[K7 s. 1826]]'
  ],
  sure: [
    'Günübirlik cerrahide %1,5 mepivakainden 30 mg seçildiğinde tablo T9 ve 1–2 saat bildirir. [[K7 s. 1830]] Bu dozda 10 µg fentanil eklenmesi yeterli cerrahi süre sağlamaya yardım edebilir. [[K7 s. 1830]]',
    '45 mg seçildiğinde bildirilen düzey T6, süre 1,5–3 saattir. [[K7 s. 1830]] Karşılaştırma sade mepivakain içindir, epinefrin eklenmesi önerilmez. [[K7 s. 1830]]',
    '60 mg seçildiğinde tabloda T5 ve 2–3,5 saat görülür. [[K7 s. 1830]] Her 15 mg değişim derlenme basamaklarının zamanını yaklaşık 20–30 dakika değiştirebilir. [[K7 s. 1830]]'
  ],
  hedef: [
    'Otururken verilen hiperbarik ilaçtan sonra hasta 3–5 dakika oturmayı sürdürürse alt lomber ve sakral sinirlerle sınırlı bir eyer bloğu elde edilebilir. [[K7 s. 1831]]',
    'Oturur pozisyondaki enjeksiyondan hemen sonra hasta sırtüstü yatırıldığında hiperbarik ilaç torakolomber eğrinin daha aşağıda kalan bölümüne doğru sefalik yönde ilerler. [[K7 s. 1831]]',
    'Lateral enjeksiyondan sonra ameliyat tarafı altta kalacak şekilde yaklaşık 5 dakika beklenirse hiperbarik ilaç bu tarafta daha yüksek ve daha yoğun blok oluşturma eğilimindedir. [[K7 s. 1831]]'
  ]
};
(function () {
  const soru = (no, kok, kaynak, onermeler) => ({
    no, kok, kaynak, kagit: 'Paper B · Klinik anestezi',
    onermeler: onermeler.map(([t, d, n]) => ({ t, d, n }))
  });
  VERI.sorular['kl22c-1'] = soru(1, 'Yüzey işaretleri ve yaklaşım için karar verin.', '[[K7 s. 1815–1823]]', [
    ['Servikal bölgede ilk palpe edilen spinöz çıkıntı C7’dir.', false, 'İlk palpe edilen C2, en belirgin olan C7’dir. [[K7 s. 1816]]'],
    ['Kollar yandayken skapulanın alt açısı genellikle T7 düzeyindedir.', true, 'Bu pozisyonda T7 spinöz çıkıntısı skapulanın alt açısıyla hizalanır. [[K7 s. 1816]]'],
    ['Paramedian yolda iğne önce interspinöz bağların büyük bölümünden geçer.', false, 'Giriş bu bağların lateralindedir ve iğne paraspinöz kaslardan geçer. [[K7 s. 1821–1822]]'],
    ['Orta hatta yüzeysel kemik teması alttaki spinöz çıkıntıyı düşündürür.', true, 'Derin temasta ise üst spinöz çıkıntı veya lamina olasılığı değerlendirilir. [[K7 s. 1821]]'],
    ['Doğum analjezisinde asgari izlem için tek başına nabız oksimetresi yeterlidir.', false, 'Kan basıncı da izlenir. [[K7 s. 1815]]']
  ]);
  VERI.sorular['kl22c-2'] = soru(2, 'Spinal iğne ve intratekal yerleşim için karar verin.', '[[K7 s. 1824–1825]]', [
    ['Quincke iğnesinde enjeksiyon uçtan yapılır.', true, 'Quincke’nin keskin ucu aynı zamanda enjeksiyon açıklığıdır. [[K7 s. 1824]]'],
    ['Sprotte iğnesinde serbest BOS akışı, yan açıklığın tümünün durayı geçtiğini kanıtlar.', false, 'Açıklığın yalnız distal bölümü intratekal olsa da BOS gelebilir. [[K7 s. 1824]]'],
    ['Lümeni tam kapatan mandren epitel hücrelerinin taşınmasını önlemek içindir.', true, 'Mandren, hücrelerin subaraknoid aralığa taşınabileceği lümeni kapatır. [[K7 s. 1824]]'],
    ['Enjektör takılınca BOS aspire edilemiyorsa iğne yerinden oynamış olabilir.', true, 'Önce serbest akım görülüp sonra aspirasyon kaybolduğunda yer değiştirme olasıdır. [[K7 s. 1825]]'],
    ['Kalıcı parestezide iğneyi geri çekip yeniden yönlendirmek gerekir.', true, 'Kalıcı parestezi veya enjeksiyon sırasında ağrı bu yaklaşımı gerektirir. [[K7 s. 1825]]']
  ]);
  VERI.sorular['kl22c-3'] = soru(3, 'Spinal bloğun dağılımı ve süresi için karar verin.', '[[K7 s. 1826–1831]]', [
    ['Baş aşağı konumda hipobarik çözelti sefale yayılır.', false, 'Baş aşağıyken hipobarik çözelti kaudale yönelir. [[K7 s. 1826]]'],
    ['Aynı dozla lomber BOS hacmi azaldıkça daha geniş dermatomal yayılım beklenir.', true, 'Lomber BOS hacmi ile dermatomal yayılım ters ilişkilidir. [[K7 s. 1829]]'],
    ['Otururken hiperbarik enjeksiyondan hemen sonra sırtüstüne dönmek sefalik yayılımı artırabilir.', true, 'İlaç torakolomber eğrinin aşağıda kalan bölümüne ilerler. [[K7 s. 1831]]'],
    ['Epinefrin ropivakain bloğunu uzatır.', false, 'Ropivakain için epinefrinle uzama bildirilmez. [[K7 s. 1830]]'],
    ['Fenilefrin tetrakain bloğunu uzatabilir.', true, 'Tabloda bu uzama tetrakain için bildirilirken bupivakain için bildirilmez. [[K7 s. 1830]]']
  ]);

  const nav = [['hazirlik','Hazırlık ve pozisyon'],['yol','Giriş yolu'],['igne','İğne ve BOS'],['yayilim','Barisite ve yayılım'],['ilac','İlaç ve doz'],['hedef','Cerrahi hedef'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
  const sekil = (id, ad) => '<div class="viz"><div class="viz-head"><h3>'+ad+'</h3></div><div data-viz="kl22c_'+id+'">'+KL22C_OKUMA[id].map(m=>'<p>'+m+'</p>').join('')+'</div><p class="viz-cap" aria-live="polite"></p></div>';
  const kart = (ad, metin) => '<article class="card"><h4>'+ad+'</h4><p>'+metin+'</p></article>';
  const doz = (ad, satirlar) => kart(ad, satirlar.map(s=>s+' [[K7 s. 1830]]').join('<br>'));
  SAYFALAR['dersler/klinik/22c'] = {
    grup:'dersler', eyebrow:'Klinik · Bölüm 22 · Ders 22c', baslik:'Nöroaksiyel teknikler ve spinal anestezi',
    lede:'Orta hattı nasıl bulursunuz? İğne doğru yerdeyken bile ilaç neden beklediğiniz düzeye ulaşmayabilir?',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad])=>'<button type="button" data-scroll="kl22c-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl22c-hazirlik"><h2>Hazırlık, yüzey işaretleri ve pozisyon</h2>
<p class="intro">Nöroaksiyel blok uygulanacak yerde entübasyon, resüsitasyon ve genel anestezi için gereken ilaç ve cihazlar hemen kullanılabilir olmalıdır. [[K7 s. 1815]]</p>
${sekil('oturus','Otururken lomber fleksiyonu bulun')}
<p>Hastaya işlem sırasında ne bekleyeceğini anlatmak kaygıyı azaltır, uygun hazırlık ve premedikasyon blok uygulamasını kolaylaştırır. [[K7 s. 1815]] Bu açıklama, obstetrik anestezide sık olduğu gibi premedikasyon yapılmadığında özellikle önemlidir. [[K7 s. 1815]] Sedasyonda hipoksemiyi önlemek için yüz maskesi veya nazal kanülle ek oksijen gerekebilir. [[K7 s. 1815]]</p>
<ul><li><b>Doğum analjezisi.</b> Asgari izlem kan basıncı ölçümü ve nabız oksimetresini içerir. [[K7 s. 1815]]</li><li><b>Cerrahi anestezi.</b> Blok sırasında genel anestezidekiyle aynı monitörizasyon uygulanır. [[K7 s. 1815]]</li></ul>
<h3>Hangi çıkıntı hangi düzeyi gösterir?</h3>
<p>Spinöz çıkıntıları palpe ederek orta hattı bulun, ardından bir referans noktasından yukarıya veya aşağıya doğru sayarak aralığı belirleyin. [[K7 s. 1815–1816]] İşaretler kolayca seçiliyorsa ultrasonun ek katkısı daha azdır. [[K7 s. 1815]]</p>
<ul><li><b>Boyun.</b> Parmakla ilk seçilen spinöz çıkıntı C2, en belirgin çıkıntı ise C7’dir (vertebra prominens). [[K7 s. 1816]]</li><li><b>Skapula.</b> Kollar gövdenin yanında dururken skapulaların alt açıları genellikle T7 spinöz çıkıntısıyla aynı düzlemdedir. [[K7 s. 1816]]</li><li><b>İliak kristalar.</b> İki kristanın en yüksek noktalarını birleştiren Tuffier çizgisi çoğu hastada L4 gövdesinden veya L4–L5 aralığından geçer. [[K7 s. 1816]]</li><li><b>Sakrum.</b> Posterior superior iliak spinaları birleştiren çizgi posterior S2 foramenlerini keser. [[K7 s. 1816]] Zayıf kişilerde sakrum kolay palpe edilir. [[K7 s. 1816]] Kaudal giriş yeri olan sakral hiatus, koksiks üzerinde, gluteal kıvrımların hemen üstünde veya arasında bir çöküntü olarak hissedilir. [[K7 s. 1816]]</li></ul>
<h3>Pozisyonun kazandırdığı alan</h3>
<div class="kl22c-kartlar">
${kart('Oturarak','Özellikle obez hastada orta hat, yan yatar konuma göre daha kolay bulunabilir. [[K7 s. 1817]] Hasta dirseklerini uyluklarına veya yatak yanındaki masaya dayayabilir ya da bir yastığı kucaklayabilir. [[K7 s. 1817]] Yardımcı, hastanın sırtını yuvarlamasına destek olabilir. [[K7 s. 1818]] Fleksiyon komşu çıkıntılar arasındaki hedefi genişletir ve omurgayı cilde yaklaştırır. [[K7 s. 1817–1819]]')}
${kart('Yan yatarak','Birçok klinisyen lateral dekübiti tercih eder. [[K7 s. 1819]] Hasta dizlerini bükerek karnına ya da göğsüne çeker, yardımcı bu fetal pozisyonun alınmasına ve korunmasına destek olur. [[K7 s. 1819–1820]]')}
${kart('Buie pozisyonu','Anorektal girişimlerde izobarik veya hipobarik çözeltiyle blok, ameliyatın yapılacağı çakı (jackknife) pozisyonunda uygulanabilir. [[K7 s. 1820]] Bloktan sonra hastayı taşımak gerekmez, ancak beyin omurilik sıvısı (BOS) serbest akmadığından subaraknoid yerleşim aspirasyonla doğrulanır. [[K7 s. 1820]] Floroskopi gerektiğinde genellikle yüzüstü pozisyon kullanılır. [[K7 s. 1820]]')}
</div></section>
<section class="wrap blk ders-sec" id="kl22c-yol"><h2>Orta hat mı, paramedian yol mu?</h2>
<p class="intro">Orta hatta ilerleyen iğne bağlardan geçerken direnç kazanır, paramedian girişte ise başlangıçta paraspinöz kas içinde az direnç hissedilebilir. [[K7 s. 1821–1822]]</p>
${sekil('temas','Kemikle karşılaşınca derinlik ne anlatır?')}
<p>Önce omurgayı palpe edin ve hastayı, yere paralel ilerleyen iğne derinde de orta hatta kalacak biçimde yerleştirin. [[K7 s. 1821]] Uygun antibakteriyel solüsyonla alanı hazırlayıp delikli steril örtüyü serin. [[K7 s. 1821]] Solüsyon kuruyunca seçilen düzeyde iki spinöz çıkıntı arasındaki çöküntüyü yeniden palpe edin. [[K7 s. 1821]]</p>
<ol><li><b>Cilt ve yön.</b> Seçilen aralıkta 25 G iğneyle intradermal lokal anestezik kabarcığı oluşturun, daha derin infiltrasyonda daha uzun iğne kullanılabilir. [[K7 s. 1821]] İşlem iğnesini orta hattan hafif sefale yöneltin. [[K7 s. 1821]] Servikal ve lomber çıkıntılar yataya yakındır, tam fleksiyonda epidural girişte iğneye hafif sefalik açı verilir ya da hiç verilmez. [[K7 s. 1815–1816]] Torakal çıkıntılar kaudale eğilip üst üste binebildiğinden burada daha belirgin sefalik açı gerekir. [[K7 s. 1816]]</li>
<li><b>İlk direnç.</b> Cilt altı dokuda iğne az dirençle ilerlerken supraspinöz ve interspinöz bağlara girince direnç artar, iğne sırta daha sıkı tutunur. [[K7 s. 1821]] Yüzeysel kemik temasında alt spinöz çıkıntıyı, derin temasta orta hattaysanız üst çıkıntıyı, lateraldeyseniz laminayı düşünerek yönü değiştirin. [[K7 s. 1821]]</li>
<li><b>Ligamentum flavum ve ötesi.</b> Sarı bağa girerken direnç belirgin artar. [[K7 s. 1821]] Epidural girişte bağ geçildiğinde hava veya salin enjeksiyonuna karşı direnç birden kaybolur. [[K7 s. 1821]] Spinal girişte iğne epidural aralığı da geçer ve dura ile araknoidi delince serbest BOS akışı görülür. [[K7 s. 1821]]</li></ol>
<h3>Paramedian giriş ve görüntüleme</h3>
${sekil('giris','Paramedian girişin kemik komşulukları')}
<p>Ağır artrit, kifoskolyoz veya geçirilmiş omurga cerrahisi pozisyon vermeyi güçleştiriyorsa paramedian yol seçilebilir. [[K7 s. 1821]] Bazı klinisyenler bu yolu torakal epidural ponksiyon için rutin kullanır. [[K7 s. 1821]] Steril hazırlıktan sonra cilt kabarcığı hedef aralığın üst spinöz çıkıntısının alt kenarından <b>2 cm lateralde</b> oluşturulur. [[K7 s. 1821–1822]]</p>
<p>İğne interspinöz bağların çoğunun dışından geçer ve orta hatta doğru <b>10–25°</b> açıyla ilerletilir. [[K7 s. 1822]] Yüzeysel temasta olası engel alt laminanın medial bölümüdür, yönü ağırlıklı olarak yukarı, gerekirse biraz laterale çevirin. [[K7 s. 1822–1823]] Derin temasta alt laminanın lateral bölümünü düşünün, iğneyi hafif kraniyale ve daha çok orta hatta yöneltin. [[K7 s. 1822–1823]]</p>
<p>Ultrason, nöroaksiyel blok uygulamasını diğer bazı girişimlerdeki ölçüde değiştirmemiştir. [[K7 s. 1824]] Palpasyon yetersizse ultrason düzey ve aralık seçiminde yardımcı olabilir, ancak bunları tanımak özel eğitim gerektirir. [[K7 s. 1824]] Lomber paramedian longitudinal görüntüde ligamentum flavum, posterior ve anterior dura ile posterior longitudinal bağ ayırt edilir. [[K7 s. 1816]] Bazı klinisyenler torakal epidural girişimleri floroskopiyle yapar ve yerleşimi radyokontrast maddeyle doğrular. [[K7 s. 1824]]</p></section>
<section class="wrap blk ders-sec" id="kl22c-igne"><h2>Spinal iğne, kateter ve yerleşim kontrolü</h2>
<p class="intro">BOS’un iğneden gelmesi dural ponksiyonu doğrular, ancak uzun yan açıklıklı bir iğnede dozun tamamının intratekal verileceğini tek başına göstermez. [[K7 s. 1824–1825]]</p>
${sekil('uclar','İğne ucunu ve ilacın çıktığı açıklığı eşleştirin')}
<p>Spinal iğnelerin çapı, uzunluğu, uç biçimi ve eğimi değişir. [[K7 s. 1824]] Her iğnede lümeni tam dolduran, çıkarılabilir bir mandren bulunması epitel hücrelerinin subaraknoid aralığa taşınmasını önler. [[K7 s. 1824]] Temel ayrım kesici uç ile künt kalem ucu arasındadır. [[K7 s. 1824]]</p>
<ul><li><b>Quincke.</b> Kesici iğnede enjeksiyon uçtaki açıklıktan yapılır. [[K7 s. 1824]]</li><li><b>Whitacre.</b> Kalem uç yuvarlaktır ve enjeksiyon yandaki açıklıktan yapılır. [[K7 s. 1824]] Künt uçların kullanıma girmesi dural ponksiyon sonrası baş ağrısı sıklığını belirgin azaltmıştır, daha ince iğnelerde de risk genellikle daha düşüktür. [[K7 s. 1824]]</li><li><b>Sprotte.</b> Uzun yan açıklık benzer çaptaki iğnelere göre daha güçlü BOS akışı sağlar. [[K7 s. 1824]] Açıklığın distal kısmı intratekal, proksimal kısmı duranın dışında kalırsa serbest BOS görülmesine rağmen ilacın bir kısmı dışarıda kalır ve blok başarısız olabilir. [[K7 s. 1824]]</li></ul>
<h3>İki geçiş hissinden duyusal düzeye</h3>
<p>Spinal anestezide orta hat veya paramedian yaklaşım oturur, yan yatar ya da yüzüstü pozisyonda kullanılabilir. [[K7 s. 1825]] Derinde hissedilen iki geçişten ilki ligamentum flavuma, ikincisi dura-araknoid membrana karşılık gelir. [[K7 s. 1825]] Mandreni çıkarıp serbest BOS akışını kontrol edin, ince iğnede BOS’u göstermek için aspirasyon gerekebilir. [[K7 s. 1825]] Kitap ince iğne için “&lt;25 gauge” ifadesini kullanır. [[K7 s. 1825]]</p>
<p>Başta BOS akarken enjektör takıldıktan sonra aspirasyon yapılamıyorsa iğne muhtemelen yer değiştirmiştir. [[K7 s. 1825]] Kalıcı parestezide veya ilacı enjekte ederken ağrı geliştiğinde iğneyi geri çekip yeniden yönlendirin. [[K7 s. 1825]] Bloğun duyusal sınırını dermatomlar boyunca künt iğne ya da buzla değerlendirin. [[K7 s. 1823]]</p>
<div class="note"><b>Kateterin yolunu etiketleyin.</b> Epidural giriş sırasında kazara dural ponksiyon olursa sürekli spinal anestezi için sıklıkla epidural amaçlı üretilmiş daha geniş kateter kullanılır. [[K7 s. 1825]] Aşırı doz verilmesini önlemek için kateterin subaraknoid yerleşimli olduğu açıkça belirtilmelidir. [[K7 s. 1825]]</div></section>

<section class="wrap blk ders-sec" id="kl22c-yayilim"><h2>Barisite, yerçekimi ve lomber BOS hacmi</h2>
<p class="intro">Blok düzeyini öngörürken önce çözeltinin BOS’a göre yoğunluğunu, enjeksiyon sırasındaki ve hemen sonrasındaki pozisyonu, ilaç dozunu ve giriş düzeyini birlikte değerlendirin. [[K7 s. 1826–1827]]</p>
${sekil('barisite','Aynı pozisyonda üç çözeltinin yönünü karşılaştırın')}
<p>Barisite, lokal anesteziğin BOS’a göre yoğunluğunu ifade eder, BOS’un 37 °C’de özgül ağırlığı 1,003–1,008’dir. [[K7 s. 1826]] Glukoz eklemek çözeltiyi hiperbarik, steril su veya fentanil eklemek hipobarik hale getirebilir. [[K7 s. 1826]] Glukoz içermeyen anestezikler izobarik bir karışım elde etmek amacıyla BOS ile en az 1:1 oranında karıştırılabilir. [[K7 s. 1826]]</p>
<ul><li><b>Baş aşağı.</b> BOS’tan yoğun olan hiperbarik ilaç sefale, daha az yoğun olan hipobarik ilaç kaudale hareket eder. [[K7 s. 1826]]</li><li><b>Baş yukarı.</b> Yerçekimine göre aşağıda kalan uç artık kaudaldir, hiperbarik ilaç kaudale çöker, hipobarik ilaç sefale yükselir. [[K7 s. 1826]]</li><li><b>Lateral dekübit.</b> Yan yatış sürdürülürse hiperbarik çözelti alttaki tarafta daha güçlü blok oluştururken hipobarik çözelti üstteki tarafta daha yüksek düzeye ulaşabilir. [[K7 s. 1826]] İzobarik çözelti ise enjeksiyon düzeyinde kalma eğilimindedir. [[K7 s. 1826]]</li></ul>
<h3>Preparat değişince özgül ağırlık nasıl değişir?</h3>
<p>Aynı ajanın sade ve dekstrozlu preparatlarını ayrı okuyun, aşağıdaki değerler ilacın BOS’a göre hareketini yorumlamak için kullanılan özgül ağırlıklardır. [[K7 s. 1826–1827]]</p>
<table class="tbl kl22c-tablo"><thead><tr><th>İlaç</th><th>Preparat ve özgül ağırlık</th></tr></thead><tbody>
<tr><th>Bupivakain</th><td>%0,5 sade → 0,9990–1,0058 [[K7 s. 1827]]<br>%8,25 dekstrozda %0,5 → 1,0227–1,0278 [[K7 s. 1827]]</td></tr>
<tr><th>Lidokain</th><td>%2 sade → 1,0004–1,0066 [[K7 s. 1827]]<br>%7,5 dekstrozda %5 → 1,0262–1,0333 [[K7 s. 1827]]</td></tr>
<tr><th>Tetrakain</th><td>Suda %0,5 → 0,9977–0,9997 [[K7 s. 1827]]<br>%5 dekstrozlu suda %0,5 → 1,0133–1,0203 [[K7 s. 1827]]</td></tr></tbody></table>
<h3>Doz aynıyken düzey neden değişir?</h3>
<p>Daha yüksek doz veya daha sefalik enjeksiyon yeri genel olarak daha yüksek blokla sonuçlanır. [[K7 s. 1826]] İğnenin ağzı ya da yan açıklığı sefale bakarken yapılan enjeksiyon da laterale veya kaudale yöneltilene göre daha yüksek düzey oluşturabilir. [[K7 s. 1826]] Boy, yaş, BOS, omurga eğriliği, ilaç hacmi, karın içi basınç, iğne yönü ve gebelik diğer belirleyicilerdir. [[K7 s. 1826–1827]]</p>
<div class="kl22c-kartlar">
${kart('Normal eğrilik','Sırtüstü hastada hiperbarik çözelti kanalın aşağıda kalan torakal bölümüne, genellikle T4–T8 bölgesine yönelir. [[K7 s. 1827]] Kitaptaki şekil en alçak noktayı çoğunlukla T5–T7 arasında gösterir. [[K7 s. 1828]] Normal anatomi için metinde torakolomber eğriliğin tepesi T4 olarak verilir ve sırtüstü hiperbarik bloğun T4’te veya altında kalması beklenir. [[K7 s. 1827]]')}
${kart('Skolyoz veya kifoskolyoz','Vertebra gövdeleri ile spinöz çıkıntıların rotasyonu ve açılanması orta hattı ve interlaminar aralığı bulmayı güçleştirir. [[K7 s. 1827–1828]] Önceden omurga grafilerini incelemek yardımcı olabilir, ağır eğrilikte lomber giriş için paramedian yol tercih edilebilir. [[K7 s. 1828]] Subaraknoid aralığın konturu da değiştiğinden son blok düzeyi etkilenir. [[K7 s. 1828]]')}
${kart('Geçirilmiş omurga cerrahisi','Laminektomi veya füzyon düzeyinde interspinöz ve interlaminar aralıkları ayırt etmek güç olabilir. [[K7 s. 1828]] Paramedian yol daha kolay olabilir ya da ameliyat sahasının üstünden giriş seçilebilir. [[K7 s. 1828]] Cerrahi sonrası anatomi nedeniyle blok eksik kalabilir veya düzeyi beklenenden farklı olabilir. [[K7 s. 1828]]')}
${kart('Karın içi basınç ve gebelik','Lomber BOS hacmi azaldıkça aynı enjeksiyon hacmiyle daha fazla dermatoma yayılım görülür. [[K7 s. 1829]] Gebelikte, asitte ve büyük abdominal tümörlerde basınç artışı epidural venleri dolgunlaştırıp BOS hacmini azaltabilir. [[K7 s. 1829]] Term gebede, özellikle lateral pozisyonda başlanan blokta, bazı klinisyenler gebe olmayan hastaya göre dozu üçte bir azaltır. [[K7 s. 1829]]')}
${kart('Yaş ve ileri deformite','Yaşlılarda aynı dozla daha yüksek blok görülmesini muhtemelen BOS hacminin yaşla azalması açıklar. [[K7 s. 1829]] Ağır kifoz veya kifoskolyozda da BOS hacmi azalabilir, özellikle hipobarik teknik ya da hızlı enjeksiyonla düzey sıklıkla beklenenden yüksek olur. [[K7 s. 1829]]')}
</div></section>
<section class="wrap blk ders-sec" id="kl22c-ilac"><h2>Spinal anestezikler ve adjuvanlar</h2>
<p class="intro">Spinal anestezide yalnız koruyucusuz lokal anestezik çözeltileri kullanılır, geçmişte kullanılan çok sayıda ajandan bugün sınırlı bir grup tercih edilir. [[K7 s. 1829]]</p>
${sekil('sure','Mepivakain dozunu seçip düzeyi ve süreyi okuyun')}
<p>Preparat, doz ve girişimi birlikte okuyun. Aşağıdaki süreler saat cinsindendir ve epinefrinli uygulamaya ait süre yalnız kitapta verildiği yerde belirtilmiştir. [[K7 s. 1830]] Lokal anesteziklerin etki mekanizması için <a href="#/dersler/farmakoloji/11a">farmakoloji dersine</a> geçebilirsiniz.</p>
<div class="kl22c-kartlar">
${doz('2-kloroprokain',['%1, %2 veya %3 preparatta 30–60 mg, günübirlik cerrahide T8 düzeyi ve sade uygulamada 1–2 saatlik süreyle verilir.','Grip benzeri belirtiler nedeniyle epinefrin önerilmez.'])}
${doz('Lidokain',['%2 çözeltiden 40–50 mg ile günübirlik girişimler için T8 düzeyi ve sade uygulamada 1–2 saat bildirilir.','Epinefrinin katkısı sınırlı olduğundan eklenmesi önerilmez.'])}
${doz('Mepivakain',['%1,5 preparat günübirlik cerrahi, diz artroskopisi ve prostatın transüretral rezeksiyonu için listelenir.','30 mg ile T9 ve 1–2 saat, 45 mg ile T6 ve 1,5–3 saat, 60 mg ile T5 ve 2–3,5 saat verilir.','Lidokaine alternatif olmakla birlikte geçici nörolojik belirtiler mepivakainle de görülür, epinefrin eklenmesi önerilmez.','Dozdaki her 15 mg değişim günübirlik derlenme basamaklarına ulaşmayı 20–30 dakika erkene alır veya geciktirir.','Fentanil 10 µg cerrahi bloğu uzatır, günübirlik derlenme süresini uzatmaz ve 30 mg mepivakainle yeterli süre için eklenmesi muhtemelen uygundur.'])}
${doz('Bupivakain · %0,5',['Günübirlik alt ekstremite cerrahisinde 7,5 mg ile 1–2 saat, total kalça veya diz artroplastisi ve femurun açık redüksiyon–iç fiksasyonunda 10 mg ile 2 saat bildirilir.','15 mg için süre sade uygulamada 3 saat, epinefrinle 4–5 saattir.'])}
${doz('Bupivakain · %8,25 dekstrozda %0,75',['Perine ve alt ekstremite için 4–10 mg ile süre sade uygulamada 1,5–2 saat, epinefrinle 1,5–2,5 saattir.','Alt batın için 12–14 mg, üst batın için 12–18 mg listelenir.','Tek taraflı günübirlik diz ameliyatında 4–5 mg etkili olabilir, bu örnekte hasta bloktan sonra ameliyat tarafı altta 6 dakika yan yatırılır.'])}
${doz('Ropivakain',['%0,5 veya %0,75 çözeltiden 15–17,5 mg için T10 ve 2–3 saat, 18–22,5 mg için T8 ve 3–4 saat bildirilir.','Eşit hacimde %1 ropivakain ile %10 dekstroz karışımından 18–22,5 mg için T4 ve 1,5–2 saat verilir.','Epinefrin ropivakain bloğunu uzatmaz.'])}
${doz('Tetrakain',['%1 tetrakain ve %10 dekstrozdan elde edilen %0,5 hiperbarik çözeltide perine veya alt ekstremite için 4–8 mg listelenir.','Bu doz aralığında süre sade kullanımda 1,5–2 saat, epinefrinle 3,5–4 saattir.','Alt batında 10–12 mg, üst batında 10–16 mg verilir.'])}
</div><h3>Adjuvanın katkısı ve bedeli</h3>
<p>Opioidler, klonidin ve vazokonstriktörler (α-adrenerjik agonistler, epinefrin) blok kalitesini artırabilir, süresini uzatabilir veya iki etkiyi birlikte sağlayabilir. [[K7 s. 1829]] Vazokonstriktörler lokal anesteziğin BOS’tan alınmasını yavaşlatıyor görünür ve zayıf bir spinal analjezik etkiye sahip olabilir. [[K7 s. 1829]]</p>
<ul><li><b>Opioidler.</b> Fentanil 10–25 µg ile 1–2 saat, sufentanil 1,25–5 µg ile 1 saat, morfin 125–250 µg ile 4–24 saat bildirilir. [[K7 s. 1830]] Kaşıntı, bulantı, idrar retansiyonu, sedasyon, ileus ve solunum depresyonu görülebilir. [[K7 s. 1830]] Morfinle solunum depresyonu gecikebilir, yaşlılarda veya uyku apnesi olanlarda doz azaltılır. [[K7 s. 1830]]</li>
<li><b>Epinefrin.</b> 0,1–0,2 mg (100–200 µg) sinirin lokal anestezikle temas süresini uzatır, α-adrenerjik modülasyon da katkıda bulunur. [[K7 s. 1829–1830]]</li>
<li><b>Fenilefrin.</b> 1000–2000 µg tetrakainin etkisini epinefrinden daha fazla uzatır, bupivakainin süresini uzatmaz. [[K7 s. 1830]] Hipotansiyon ve geçici nörolojik belirtiler görülebilir. [[K7 s. 1830]]</li>
<li><b>Klonidin.</b> 15–150 µg motor ve duyusal bloğu uzatır, hipotansiyon ve sedasyona yol açabilir. [[K7 s. 1830]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl22c-hedef"><h2>Cerrahi hedefe göre pozisyonu korumak</h2>
<p class="intro">Hiperbarik spinal anestezide enjeksiyondan hemen sonraki pozisyon, ameliyat sahasında oluşacak bloğun dağılımını etkiler. [[K7 s. 1830–1831]]</p>
${sekil('hedef','Hedefi seçin ve enjeksiyondan sonraki konumu izleyin')}
<p>Kitap, yakın geçmişe kadar Kuzey Amerika’da hiperbarik tekniğin izobarik veya hipobarik tekniklerden daha sık kullanıldığını belirtir. [[K7 s. 1830]] Aynı ilaç oturan hastaya verildiğinde izleyen dakikalardaki pozisyonla farklı hedeflere yönelir. [[K7 s. 1831]]</p>
<ul><li><b>Eyer bloğu.</b> Hiperbarik enjeksiyondan sonra hasta 3–5 dakika oturursa blok alt lomber sinirler ile sakral sinirlerde sınırlı kalabilir. [[K7 s. 1831]] Hemen sırtüstüne geçirilirse ilaç torakolomber eğrinin aşağıda kalan kısmına, daha sefale ilerler. [[K7 s. 1831]]</li>
<li><b>Tek taraflı alt ekstremite cerrahisi.</b> Hiperbarik enjeksiyonu lateral dekübitte, ameliyat edilecek ekstremite alttayken yapıp hastayı yaklaşık 5 dakika bu pozisyonda tutmak o tarafta daha yoğun ve yüksek blok sağlayabilir. [[K7 s. 1831]]</li></ul>
<div class="card"><h3>Klinik örnek · Kırık tarafa yatmak güçse</h3><p>Kalça veya alt ekstremite kırığı ameliyatında rejyonal anestezi seçilirse hipobarik ya da izobarik spinal anestezi yararlı olabilir, çünkü hastanın kırık ekstremitenin üzerine yatması gerekmez. [[K7 s. 1831]]</p></div></section>
<section class="wrap blk ders-sec" id="kl22c-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div data-viz="mtf" data-q="kl22c-1"></div><div data-viz="mtf" data-q="kl22c-2"></div><div data-viz="mtf" data-q="kl22c-3"></div></section>
<section class="wrap blk ders-sec" id="kl22c-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Kalça kırığı için spinal anestezi seçildi. Hastayı kırık tarafına yatırmadan nasıl pozisyon verir, intratekal yerleşimi nasıl doğrular ve bloğun dağılımını nasıl öngörürsünüz? [[K7 s. 1825–1826]] [[K7 s. 1831]]</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Entübasyon ve resüsitasyon donanımını, ilaçları ve cerrahi anestezi için gereken monitörizasyonu hazırlayın. [[K7 s. 1815]]</li>
<li>Hipobarik ya da izobarik çözeltiyle kırık taraf üstte kalabilir. [[K7 s. 1831]] Hipobarik çözeltide üst tarafta daha yüksek blok bekleyin. [[K7 s. 1826]]</li>
<li>Palpasyonla orta hattı ve aralığı bulun, zor anatomide paramedian yaklaşımı ve ultrasonu değerlendirin. [[K7 s. 1815–1816]] [[K7 s. 1821–1824]]</li>
<li>Mandreni çıkarıp BOS’u kontrol edin, kalıcı parestezi veya enjeksiyonla ağrı olursa iğneyi geri çekerek yeniden yönlendirin. [[K7 s. 1825]]</li>
<li>Doz, giriş düzeyi, barisite ve pozisyonu birlikte yorumlayın, duyusal sınırı buz veya künt iğneyle değerlendirin. [[K7 s. 1823]] [[K7 s. 1826–1827]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Yan yatan hastada alt ve üst tarafları işaretleyin, hiperbarik ve hipobarik ilaçların yönlerini ayrı oklarla gösterin. [[K7 s. 1826]]</div>
<div class="note plain"><b>Ek sorular.</b> Sprotte iğnesinden BOS gelmesine rağmen blok neden başarısız olabilir? [[K7 s. 1824]] Lomber BOS hacmi azaldığında aynı dozun etkisi nasıl değişir? [[K7 s. 1829]]</div></section>
<section class="wrap blk ders-sec" id="kl22c-ozet"><h2>Özet</h2><ul class="ozet">
<li>Fleksiyon interlaminar hedefi genişletir, belirgin yüzey işaretleri aralığı seçmeye yardımcı olur. [[K7 s. 1816–1819]]</li>
<li>Kemik temasını yorumlarken orta hat ile paramedian yolu ve temasın derinliğini ayırın. [[K7 s. 1821–1823]]</li>
<li>Serbest BOS ile uzun yan açıklığın bütünüyle intratekal olması farklı bulgulardır. [[K7 s. 1824–1825]]</li>
<li>Doz, enjeksiyon yeri, barisite ve hastanın konumu yayılımın başlıca belirleyicileridir. [[K7 s. 1826–1827]]</li>
<li>Adjuvanın blok süresine etkisini kullanılan lokal anestezikle birlikte değerlendirin. [[K7 s. 1829–1830]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="22c"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/22b">← Nöroaksiyel blok fizyolojisi, endikasyon–kontrendikasyonlar ve antikoagülan kılavuzları</a><a href="#/dersler/klinik/22d">Sonraki: Epidural ve kaudal anestezi →</a></nav></section>`
  };
})();
