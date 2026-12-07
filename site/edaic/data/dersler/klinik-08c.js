VERI.sorular = VERI.sorular || {};
VERI.sorular['kl08c-1'] = {
  no: 1, kok: 'Omurga cerrahisinde pozisyon ve kanama', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1136–1138]]',
  onermeler: [
    { t: 'Pron pozisyonda karna bası epidural venleri boşaltır.', d: false, n: 'Bası venöz dönüşü engelleyebilir ve epidural venleri genişleterek kan kaybını artırabilir. [[K7 s. 1137]]' },
    { t: 'Servikal instabilitede uyanık fiberoptik entübasyon bir seçenektir.', d: true, n: 'Diğer seçenek indüksiyon sonrası boynu aynı eksende sabitleyerek entübasyondur. [[K7 s. 1136]]' },
    { t: 'Köpük baş yastığı uzun girişimlerde orbitayı basıdan kesin olarak korur.', d: false, n: 'Köpük zamanla orbita, çene ve maksillaya bası yapabilir. [[K7 s. 1137]]' },
    { t: 'Torakal omurga cerrahisinde komşu büyük damar yaralanması ani ve masif kanamaya yol açabilir.', d: true, n: 'Torakal ve lomber girişimlerde bu olasılık vardır. [[K7 s. 1138]]' },
    { t: 'Kontrollü hipotansiyon görme kaybı riskini azaltır.', d: false, n: 'Kanamayı azaltmak için önerilmiş olan bu yöntem perioperatif görme kaybı riskini artırabilir. [[K7 s. 1137]]' }
  ]
};
VERI.sorular['kl08c-2'] = {
  no: 2, kok: 'Hipofiz tümöründe klinik bulgular', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1139–1141]]',
  onermeler: [
    { t: 'Optik kiazmanın basısı bitemporal hemianopsiyle kendini gösterebilir.', d: true, n: 'Her iki temporal görme alanının kaybı kiazma basısının klasik bulgusudur. [[K7 s. 1141]]' },
    { t: 'Basıya bağlı hipofiz yetersizliğinde TSH salgısı genellikle ilk bozulan işlevdir.', d: false, n: 'Kayıp genellikle gonadotropinlerle başlar, ardından GH, ACTH ve TSH etkilenir. [[K7 s. 1141]]' },
    { t: 'Dopamin reseptör antagonistleri prolaktin salgısını artırır.', d: true, n: 'Bu ilaçlar prolaktin salınımını artırabilir. [[K7 s. 1139]]' },
    { t: 'Erişkinde GH salgılayan adenom trakeal entübasyonu güçleştirebilir.', d: true, n: 'Akromegalide en ciddi anestezi sorunu trakeal entübasyon güçlüğüdür. [[K7 s. 1141]]' },
    { t: 'Hipofiz apopleksisinde hipoglisemi beklenmez.', d: false, n: 'Hipofiz içine kanama akut panhipopitüitarizm, dolaşım kararsızlığı ve hipoglisemi yapabilir. [[K7 s. 1141]]' }
  ]
};
VERI.sorular['kl08c-3'] = {
  no: 3, kok: 'Transsfenoidal cerrahide anestezi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1140–1142]]',
  onermeler: [
    { t: 'Hafif baş yukarı supin pozisyon venöz hava embolisi olasılığını ortadan kaldırır.', d: false, n: 'Bu pozisyon venöz hava embolisine zemin hazırlayabilir. [[K7 s. 1140]]' },
    { t: 'Optik sinirleri tutan büyük tümörlerde görsel uyarılmış potansiyeller izlenebilir.', d: true, n: 'Bu izlem optik sinir tutulumu olan büyük tümörlerde bir seçenektir. [[K7 s. 1141]]' },
    { t: 'Lomber dren dura kapatıldıktan sonra BOS kaçağı olasılığını azaltmak için kullanılabilir.', d: true, n: 'Dren ayrıca intrakraniyal basıncı düşürmeye ve cerrahi görüşü iyileştirmeye yardımcı olur. [[K7 s. 1142]]' },
    { t: 'Mikroskop altında çalışılırken etkin nöromüsküler blok önemlidir.', d: true, n: 'Amaç mikroskopik diseksiyon sırasında hastanın hareketini önlemektir. [[K7 s. 1142]]' },
    { t: 'Diabetes insipidus ameliyat sırasında da başlayabilir.', d: true, n: 'Daha sık ameliyat sonrasında görülür ve çoğu kez geçicidir. [[K7 s. 1140]]' }
  ]
};

const KL08C_NAV = [
  ['plan','Cerrahi plan'], ['pron','Pron pozisyon'], ['izlem','Omurilik izlemi'],
  ['vaka','Hipofiz vakası'], ['hormon','Hormonlar ve adenomlar'], ['yol','Cerrahi yol'],
  ['anestezi','Hipofiz anestezisi'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
SAYFALAR['dersler/klinik/08c'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 8 · Ders 08c', baslik: 'Omurga cerrahisi ve hipofiz tümörü rezeksiyonu',
  lede: 'Omurga cerrahisinde hastayı çevirirken dolaşım, gözler ve omurilik korunmalıdır. [[K7 s. 1136–1138]] Hipofiz cerrahisinde ise görme alanındaki kayıp ve hormon örüntüsü, kitlenin hangi yapıları etkilediğini düşündürür. [[K7 s. 1140–1141]]',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL08C_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl08c-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl08c-plan">
<h2>Omurga cerrahisinde girişim ve hava yolu planı</h2>
<p class="intro">En sık cerrahi gerekçe, travma ya da dejenerasyon sonucu omuriliğe veya sinir köküne basının belirti vermesidir. [[K7 s. 1135]]</p>
<div class="viz"><h3>Cerrahi yaklaşım anestezi planını nasıl değiştirir?</h3><div data-viz="kl08c_plan"></div><p class="viz-cap" aria-live="polite">Girişim yoluna göre ventilasyon ve pozisyon gereksinimi değişir. [[K7 s. 1136]]</p></div>
<p>Bir disk ya da osteofit spinal kanala veya intervertebral foramene doğru çıkıntı yaparak bası oluşturabilir. [[K7 s. 1135]] Erişkinde disk prolapsusu sıklıkla dördüncü veya beşinci lomber, beşinci veya altıncı servikal düzeydedir. [[K7 s. 1135]] Osteofitlerle seyreden spondiloz genellikle ileri yaşta görülür ve alt servikal omurgayı lomber bölgeden daha sık tutar. [[K7 s. 1135–1136]]</p>
<ul>
<li><b>Cerrahinin amacı.</b> Skolyoz gibi bir deformite düzeltilebilir, omurilik dekomprese edilebilir ya da travma veya dejenerasyonla bütünlüğü bozulan omurgaya füzyon uygulanabilir. [[K7 s. 1136]] Diğer endikasyonlar tümör veya vasküler malformasyon rezeksiyonu ile apse veya hematom drenajıdır. [[K7 s. 1136]]</li>
<li><b>Başlangıç muayenesi.</b> Var olan nörolojik defisitleri kaydedin ve boynun hareket açıklığını değerlendirin. [[K7 s. 1136]] Hava yolu muayenesinde anatomik farklılıkların yanı sıra hastalık, traksiyon, boyunluk veya başka bir cihazın boynu ne ölçüde kısıtladığını araştırın. [[K7 s. 1136]]</li>
<li><b>İnstabil servikal omurga.</b> Hasta uyanıkken fiberoptik entübasyon yapılabilir veya indüksiyondan sonra baş ve boyun aynı eksende sabit tutularak trakea entübe edilebilir. [[K7 s. 1136]]</li>
<li><b>Girişim yolu.</b> Transtorasik yaklaşım tek akciğer ventilasyonu gerektirir. [[K7 s. 1136]] Ön ve arka yaklaşımlar birleştirildiğinde ameliyatın ortasında hastaya yeniden pozisyon vermek gerekir. [[K7 s. 1136]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl08c-pron">
<h2>Pron pozisyon verirken hangi yapılar korunur?</h2>
<p class="intro">Omurga girişimlerinin çoğunda indüksiyon ve trakeal entübasyon sırtüstü yapılır, ardından hasta boynu nötral tutularak yüzüstü çevrilir. [[K7 s. 1136]]</p>
<div class="viz"><h3>Yandan görünümde destekler ve temas noktaları</h3><div data-viz="kl08c_pron"></div><p class="viz-cap" aria-live="polite">Göğüs desteklenirken karın serbest kalmalıdır. [[K7 s. 1137]]</p></div>
<p>Ön servikal girişimde sırtüstü pozisyon anestezi yönetimini kolaylaştırır ancak trakea, özofagus, rekürren laringeal sinir, sempatik zincir, karotis arteri ve juguler ven yaralanabilir. [[K7 s. 1136]] Servikal girişimde bazen oturur, lomber girişimde ise yan yatar pozisyon seçilir. [[K7 s. 1136]]</p>
<div class="kl08c-grid">
<div class="card"><h3>Baş ve gözler</h3><p>Baş hastanın olağan hareket açıklığını aşmadan yana döndürülebilir, ancak daha sık yüz aşağıda yastıkla desteklenir veya pim ya da klemp ile sabitlenir. [[K7 s. 1136–1137]] Her iki göz küresini basıdan koruyun, çünkü kornea abrazyonu veya retina iskemisi gelişebilir. [[K7 s. 1137]]</p><p>Özel baş yastığı göz, burun ve kulakların aralıklarla kontrolüne izin verir. [[K7 s. 1137]] Köpük yastık bile zamanla çene, orbita ve maksillaya basabilir. [[K7 s. 1137]] Yastık üzerinde başı çevirmek güç olduğundan uzun girişimlerde yüzü basıdan kurtarmak için pimle tespit seçilebilir. [[K7 s. 1137]]</p></div>
<div class="card"><h3>Göğüs, karın ve kollar</h3><p>Ventilasyonu kolaylaştırmak için toraks paralel köpük veya jel rulolara, başka bir yumuşak desteğe ya da çerçevenin özel desteklerine oturtulur. [[K7 s. 1137]] Kollar rahatça gövde yanına alınabilir veya dirsekler bükülü olarak uzatılabilir, omuz aşırı abdüksiyondan korunur. [[K7 s. 1137]]</p><p>Burun, kulak, alın, çene, memeler ve genital bölgede temas bası yarasına yol açabilir. [[K7 s. 1137]]</p></div>
</div>
<p>Hastayı çevirirken hipotansiyon gelişebilir. [[K7 s. 1137]] Özellikle obez hastada karna bası venöz dönüşü engelleyebilir, epidural venleri genişletebilir ve cerrahi kanamayı artırabilir. [[K7 s. 1137]] Göğüs ruloları üzerinde karın serbestçe sarkabildiğinde venöz basınç artışı hafifleyebilir. [[K7 s. 1137]]</p>
<div class="viz"><h3>Karın basısı epidural venleri nasıl doldurur?</h3><div data-viz="kl08c_ven"></div><p class="viz-cap" aria-live="polite">Karın serbest kaldığında vena kava açık kalır ve epidural venlerdeki basınç artışı hafifler. [[K7 s. 1137]]</p></div>
<h3>Görme kaybı ve ekstübasyon riski</h3>
<ul><li><b>Mekanizma.</b> Perioperatif görme kaybının nedenleri iskemik optik nöropati, perioperatif glokom ve kortikal düzeyde hipotansiyon ya da embolidir. [[K7 s. 1137]]</li>
<li><b>Risk etkenleri.</b> Baş aşağı pozisyonda uzun süren ameliyat, büyük kan kaybı, göreceli hipotansiyon, diyabet, obezite ve sigara kullanımı riski artırır. [[K7 s. 1137]] Kanamayı azaltmak amacıyla geçmişte önerilen kontrollü hipotansiyon düşünülürken görme kaybı riskinin artabileceği hesaba katılmalıdır. [[K7 s. 1137]]</li>
<li><b>Hava yolu.</b> Uzun süre baş aşağı kalan hastada yüz ve hava yolu ödemi gelişebilir. [[K7 s. 1137]] Yeniden entübasyon gerekirse hava yolunu güvenceye almak başlangıçtakinden daha güç olabilir. [[K7 s. 1137]]</li></ul><details><summary>Göğüs desteği yerindeyken kontrolde neye bakarsınız?</summary>
<p>Toraksın destek üzerinde olması ventilasyonu kolaylaştırır, ancak karın da desteğe dayanıyorsa venöz dönüş yine engellenebilir. [[K7 s. 1137]] Kontrolü yüzde de sürdürün, çünkü ameliyatın başlangıcında uygun görünen yumuşak bir yastık zaman içinde bası oluşturabilir. [[K7 s. 1137]]</p></details>
</section>

<section class="wrap blk ders-sec" id="kl08c-izlem">
<h2>Kan kaybını öngörmek ve omurilik işlevini izlemek</h2>
<p class="intro">Enstrümantasyon sırasında aşırı distraksiyon omuriliği yaralayabilir, bu nedenle ameliyat devam ederken işlev kaybını fark edebilecek bir yöntem gerekir. [[K7 s. 1136–1138]]</p>
<div class="viz"><h3>Distraksiyon sırasında motor işlev nasıl değerlendirilir?</h3><div data-viz="kl08c_izlem"></div><p class="viz-cap" aria-live="polite">Uyandırma testi veya sürekli uyarılmış potansiyel izlemi kullanılabilir. [[K7 s. 1138]]</p></div>
<p>Birden çok düzeyde füzyon ve enstrümantasyon büyük kan kaybıyla seyredebilir, bu nedenle sıklıkla eritrosit geri kazanım cihazı kullanılır. [[K7 s. 1136]] Torakal ve lomber girişimlerde komşu büyük damarların yaralanması aniden masif kanamaya yol açabilir. [[K7 s. 1138]] Önemli kan kaybı bekleniyorsa veya hastada kalp hastalığı varsa hasta çevrilmeden ya da pozisyon verilmeden önce invaziv arter basıncı izlemi düşünülür. [[K7 s. 1138]]</p>
<ul><li><b>Uyandırma testi.</b> Harrington çubuğu veya pedikül vidası ile tespitte distraksiyonun omuriliği zedeleyebileceğini hesaba katın. [[K7 s. 1136]] Azot protoksit ve opioid anestezisiyle ya da total intravenöz anesteziyle hasta distraksiyondan sonra motor işlevi sınamak üzere uyandırılabilir. [[K7 s. 1138]] Hareketin korunduğu gösterilince anestezi yeniden derinleştirilir. [[K7 s. 1138]]</li>
<li><b>Sürekli izlem.</b> Somatosensoriyel ve motor uyarılmış potansiyeller hastayı uyandırmadan izlem sağlar. [[K7 s. 1138]] Derin inhalasyon anestezisinden ve nöromüsküler paraliziden kaçınılır, propofol, opioid veya ketamin infüzyonları kullanılır. [[K7 s. 1138]]</li></ul><details><summary>Hastayı çevirmeden önce hangi iki soruyu ayrı ayrı yanıtlamalısınız?</summary>
<p><b>Arter basıncını ne zaman izlemeliyim?</b> Karar beklenen kan kaybına ve hastanın önceden bilinen kalp hastalığına bağlıdır, arter hattı gerekiyorsa yerini hastayı çevirmeden önce planlayın. [[K7 s. 1138]]</p>
<p><b>Omurilik işlevini ne zaman değerlendireceğim?</b> Uyandırma testinde motor yanıtı distraksiyondan sonra ararsınız, sürekli uyarılmış potansiyel izlemini seçtiğinizde ise anestezi tekniğini baştan buna göre düzenlersiniz. [[K7 s. 1138]]</p></details>
</section>

<section class="wrap blk ders-sec" id="kl08c-vaka">
<h2>Vaka kartı · Amenore, galaktore ve görme alanı kaybı</h2>
<div class="card"><p>41 yaşında bir kadın, 10 mm çapında hipofiz tümörünün rezeksiyonu için ameliyathaneye geliyor. [[K7 s. 1138]] Amenore ve galaktoreye yakın zamanda görme keskinliğinde azalma ve bitemporal hemianopsi eklenmiş. [[K7 s. 1138]]</p></div>
<div class="viz"><h3>Hangi bulgu hangi mekanizmaya işaret eder?</h3><div data-viz="kl08c_bulgu"></div><p class="viz-cap" aria-live="polite">Bu olguda hormon fazlalığı ile komşu yapıya basının bulguları bir aradadır. [[K7 s. 1138–1141]]</p></div>
<p>Sella içi veya çevresindeki tümörler intrakraniyal neoplazilerin %10–15’ini oluşturur. [[K7 s. 1140]] En sık hipofiz adenomu, ardından kraniyofarenjiyom ve parasellar menenjiyom görülür. [[K7 s. 1140]] Hipofizin primer malign tümörleri ve metastazları seyrektir. [[K7 s. 1140]]</p>
<p>Hormon salgılayan işlevsel tümörler görece küçükken, genellikle çapları 10 mm’nin altındayken belirti verir. [[K7 s. 1140]] Bu kadındaki hipersekresyon örüntüsü en sık sekretuar adenom tipi olan prolaktin salgılayan adenoma uyar. [[K7 s. 1141]] Optik kiazma basısı iki gözde de temporal görme alanının kaybını açıklar. [[K7 s. 1141]]</p>
<p>Diğer tümörler daha geç dönemde baş ağrısı, bulantı ve kusma gibi kafa içi basınç artışı belirtileriyle veya komşu yapılara basının yol açtığı görme bozukluğu ve hipofiz yetersizliğiyle ortaya çıkabilir. [[K7 s. 1140–1141]]</p>
<ul><li><b>İlerleyici bası.</b> Normal bez dokusu sıkıştıkça genellikle önce gonadotropinler, ardından büyüme hormonu, ACTH ve son olarak TSH salgısı bozulur. [[K7 s. 1141]] Diabetes insipidus ameliyat öncesinde de görülebilir. [[K7 s. 1141]]</li>
<li><b>Ani kötüleşme.</b> Nadiren bez içine kanama hipofiz apopleksisine yol açar. [[K7 s. 1141]] Akut panhipopitüitarizmle birlikte hızla genişleyen kitle bulguları, hemodinamik kararsızlık ve hipoglisemi görülebilir. [[K7 s. 1141]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08c-hormon">
<h2>Hormon örüntüsünden anestezi riskine</h2>
<p class="intro">Salgılanan hormon, ACTH fazlalığındaki metabolik bulgulardan büyüme hormonu fazlalığındaki zor entübasyona kadar farklı klinik tabloları açıklar. [[K7 s. 1141]]</p>
<div class="viz"><h3>Sekretuar adenomun klinik yüzü</h3><div data-viz="kl08c_adenom"></div><p class="viz-cap" aria-live="polite">Büyüme hormonu fazlalığının iskelete etkisi epifizlerin açık veya kapalı olmasına bağlıdır. [[K7 s. 1141]]</p></div>
<div class="kl08c-grid"><div class="card"><h3>ACTH salgılayan adenom</h3><p>Cushing hastalığında santral obezite, aydede yüzü, karında strialar, proksimal kas güçsüzlüğü, hipertansiyon ve osteoporoz görülebilir. [[K7 s. 1141]] Glukoz toleransı genellikle bozulur, ancak belirgin diyabet oranı %20’nin altındadır. [[K7 s. 1141]] Kadınlarda hirsutizm, akne ve amenore de sıktır. [[K7 s. 1141]]</p></div>
<div class="card"><h3>Büyüme hormonu salgılayan adenom</h3><p>Bu adenomlar çoğu kez büyüktür. [[K7 s. 1141]] Puberte öncesi epifizler açıkken tüm iskeletin aşırı büyümesi gigantizme yol açar. [[K7 s. 1141]] Erişkinde epifizler kapandıktan sonra akromegali gelişir, büyüme yumuşak dokularda ve el, ayak, burun, mandibula gibi uç bölgelerde belirgindir. [[K7 s. 1141]]</p><p>Osteoartrit sıklıkla temporomandibüler eklemi ve omurgayı tutar. [[K7 s. 1141]] Diyabet, miyopati ve nöropati sık görülür, hipertansiyon, erken koroner hastalık ve bazı hastalarda kardiyomiyopati tabloya eşlik eder. [[K7 s. 1141]] Anestezi açısından en ciddi sorun trakeal entübasyon güçlüğüdür. [[K7 s. 1141]]</p></div></div>
<h3>Vaka için hormon–hedef eşleştirmesi</h3>
<p>Ön lobda farklı hücreler özgül hormonlar salgılar. [[K7 s. 1138]] Hipotalamik düzenleyici peptitler adenohipofize portal kapiller sistemle ulaşır. [[K7 s. 1139]] FSH, LH, ACTH, TSH ve bunların salgılatıcı hormonları hedef organ ürünlerinin negatif geri bildirimi altındadır. [[K7 s. 1139]] Örneğin dolaşımda tiroit hormonu arttığında hem TSH salgılatıcı faktör hem TSH baskılanır. [[K7 s. 1139]]</p>
<ul><li><b>ACTH ve TSH.</b> Adrenokortikotropik hormon adrenal korteksten glukokortikoid salgısını uyarır, adrenal korteksin normal miktarda glukokortikoid üretebilmesi hipofizden salgılanan ACTH’ye bağımlıyken mineralokortikoid üretimi aynı bağımlılığı göstermez. [[K7 s. 1139]] Tiroit uyarıcı hormon tiroksin sentezini ve salınmasını hızlandırır, normal tiroit işlevi için gereklidir. [[K7 s. 1139]]</li>
<li><b>FSH ve LH.</b> Folikül uyarıcı hormon ve lüteinleştirici hormon, normal testosteron üretimi, spermatogenez ve döngüsel over işlevi için gereklidir. [[K7 s. 1138–1139]]</li>
<li><b>GH ve prolaktin.</b> Büyüme hormonu doku büyümesini, protein sentezini ve yağ asidi mobilizasyonunu artırır. [[K7 s. 1139]] Hücrelerin glukoz alımı ve kullanımı azalırken insülin salgısı artar. [[K7 s. 1139]] Prolaktin gebelikte meme gelişimini destekler, dopamin reseptör antagonistleri prolaktin salgısını artırır. [[K7 s. 1139]]</li>
<li><b>Arka lob.</b> Nörohipofiz arka lobu, hipofiz sapını ve median eminensi kapsar. [[K7 s. 1138]] Antidiüretik hormon (ADH, vazopressin) supraoptik, oksitosin ise paraventriküler nöronlarda sentezlenir, akson boyunca arka loba taşınır ve buradan salınır. [[K7 s. 1139]]</li>
<li><b>ADH ve oksitosin.</b> ADH salgısını öncelikle hipotalamik osmoreseptörler, daha az ölçüde periferik damar gerilme reseptörleri düzenler. [[K7 s. 1139]] ADH toplayıcı kanalların su geçirgenliğini değiştirerek hücre dışı ozmolariteyi ve kan hacmini düzenler. [[K7 s. 1139]] Oksitosin emme sırasında areoladaki miyoepitelyal hücreler aracılığıyla sütün boşalmasına katkıda bulunur ve doğumda uterus aktivitesini artırır. [[K7 s. 1139]]</li></ul>
<details><summary>Vakadaki galaktoreyi yorumlarken hangi iki hormonun işlevini ayırırsınız?</summary>
<p>Olguda amenoreye eşlik eden galaktore en sık sekretuar adenom tipine, yani prolaktin fazlalığına işaret eder. [[K7 s. 1138–1141]] Emme uyarısına yanıt olarak sütün boşalmasında ise arka lobdan salınan oksitosinin areoladaki miyoepitelyal hücrelere etkisi rol oynar. [[K7 s. 1139]]</p></details>
<p><a href="#/dersler/fizyoloji/80">Hormon eksenlerini gözden geçir · Hipotalamus ve hipofiz</a></p></section>

<section class="wrap blk ders-sec" id="kl08c-yol">
<h2>Sellaya hangi yoldan ulaşılır?</h2>
<p class="intro">Hipofiz bir sapla beyne bağlanır ve sfenoid kemiğin sella turcica adı verilen çukurunda yer alır. [[K7 s. 1139]]</p>
<div class="viz"><h3>Sfenoid sinüsün tavanından sellaya</h3><div data-viz="kl08c_sella"></div><p class="viz-cap" aria-live="polite">Sinüs tavanı ile sella tabanı cerrahi yolun son kemik sınırını oluşturur. [[K7 s. 1140]]</p></div>
<ul><li><b>Ön, arka ve alt sınırlar.</b> Bu üç yönde bezi kemik çevreler. [[K7 s. 1139]]</li>
<li><b>Yan komşuluk.</b> Kavernöz sinüs, karotis arterinin kavernöz parçasıyla ve III, IV, V1 ve VI. kraniyal sinirlerle yakın komşuluğu açıklar. [[K7 s. 1139–1140]]</li>
<li><b>Üst sınır.</b> Kalın bir dura kıvrımı olan diyafragma sella, sellanın çatısını oluşturur ve genellikle sapı sıkıca sarar. [[K7 s. 1140]] Optik sinirler ve kiazma sapa çok yakındır, hipotalamus sapın hemen üzerinde ve onunla devamlılık içindedir. [[K7 s. 1140]]</li></ul>
<div class="viz"><h3>Kitle boyutu ve uzanımına göre cerrahi yol</h3><div data-viz="kl08c_yol"></div><p class="viz-cap" aria-live="polite">Kitap yaklaşımı tarif ederken tümörün çapını ve suprasellar uzanımını birlikte değerlendirir. [[K7 s. 1140]]</p></div>
<p>Kitabın tarifinde çapı 10 mm’den küçük tümörlere genellikle transsfenoidal yoldan yaklaşılır. [[K7 s. 1140]] Daha büyük tümörler ve belirgin suprasellar uzanımı olanlar için bifrontal kraniyotomi anlatılır. [[K7 s. 1140]] Vaka kartında çap tam 10 mm olarak verilmiştir ve suprasellar uzanımın derecesi belirtilmemiştir. [[K7 s. 1138]]</p>
<p>Kitap, antibiyotik profilaksisiyle transsfenoidal yaklaşımda morbidite ve mortalitenin belirgin olarak daha düşük olduğunu bildirir. [[K7 s. 1140]] Tarif edilen mikroskopik girişimde üst dudağın altındaki diş eti mukozası açılır, burun boşluğuna girilir ve nazal septum boyunca ilerlenir. [[K7 s. 1140]] Cerrah sfenoid sinüsün tavanını geçerek sella tabanına ulaşır. [[K7 s. 1140]]</p>
<p class="atlas-not"><strong>Atlas notu:</strong> Kitap sublabial mikroskopik girişimi ve 10 mm üstü tümörlerde kraniyotomiyi tarif eder. Günümüzde makroadenomların çoğu da endoskopik endonazal transsfenoidal yoldan çıkarılır; kraniyotomi seçilmiş geniş suprasellar veya lateral uzanımlı olgulara kalır.</p></section>

<section class="wrap blk ders-sec" id="kl08c-anestezi">
<h2>Transsfenoidal rezeksiyonda anestezi planı</h2>
<p class="intro">Kraniyotomi için geçerli anestezi ilkeleri burada da kullanılır, ancak bu hastalarda kafa içi basınç artışı bulguları seyrektir. [[K7 s. 1142]]</p>
<div class="viz"><h3>İndüksiyondan derlenmeye</h3><div data-viz="kl08c_surec"></div><p class="viz-cap" aria-live="polite">Ameliyat planı enfeksiyon ve hormon yetersizliği için profilaksiyi, kanamaya hazırlığı ve ameliyat sonrası su dengesi bozukluğunu kapsar. [[K7 s. 1140–1142]]</p></div>
<div class="viz"><h3>Transsfenoidal rezeksiyonda ameliyathane düzeni</h3><div data-viz="kl08c_surec_res"></div><p class="viz-cap" aria-live="polite">Baş yukarı eğim, prekordiyal Doppler, geniş venöz yol, lomber dren ve mikroskop birlikte planlanır. [[K7 s. 1140–1142]]</p></div>
<div class="kl08c-grid">
<div class="card"><h3>İndüksiyon öncesi</h3><p>Çoğu merkez profilaktik glukokortikoid verir. [[K7 s. 1140]] Kitap, genellikle indüksiyondan önce intravenöz antibiyotik profilaksisi ve 100 mg hidrokortizon uygulandığını belirtir. [[K7 s. 1142]] İzlem kraniyotomiye benzer şekilde planlanır, olası masif kanama için geniş lümenli venöz erişim tercih edilir. [[K7 s. 1141]]</p></div>
<div class="card"><h3>Mikroskopla diseksiyon</h3><p>Etkin nöromüsküler blok cerrah mikroskopla çalışırken hastanın hareket etmesini önler. [[K7 s. 1142]] Birçok klinisyen ameliyat sonrası pnömosefaliyle ilişkili sorunlardan kaçınmak için azot protoksit kullanmaz. [[K7 s. 1142]] Lomber dren sıklıkla kafa içi basıncı düşürmek, cerrahi görüşü kolaylaştırmak ve dura kapatılınca beyin omurilik sıvısı (BOS) kaçağı olasılığını azaltmak için yerleştirilir. [[K7 s. 1142]]</p></div>
<div class="card"><h3>Kanama ve sinir hasarı</h3><p>Mukoza kanamasını azaltmak için epinefrin içeren solüsyon enjekte edilmesi gerekir. [[K7 s. 1140]] Girişim boyunca cerrahi sahadan gelen kan ve doku artıkları hem farenkste hem de midede birikebilir. [[K7 s. 1140]] Kavernöz sinüse veya internal karotise yanlışlıkla girilmesi ciddi kanamaya neden olabilir, kraniyal sinirler de zarar görebilir. [[K7 s. 1140]] Optik sinirleri tutan büyük tümörlerde görsel uyarılmış potansiyeller izlenebilir. [[K7 s. 1141]]</p></div>
<div class="card"><h3>Pozisyon ve endokrin izlem</h3><p>Supin, hafif baş yukarı pozisyon venöz hava embolisine yatkınlık oluşturabilir. [[K7 s. 1140]] Emboliyi saptamak için prekordiyal Doppler kullanılabilir. [[K7 s. 1141]] Hipofiz işlev kaybı girişimin olası sonuçlarındandır. [[K7 s. 1140]] Ameliyat sonrası hastaların %40’ına varan bölümünde diabetes insipidus gelişebilir, ancak çoğunlukla geçicidir ve daha seyrek olarak ameliyat sırasında başlar. [[K7 s. 1140]]</p></div></div>
<p><a href="#/dersler/klinik/08a">Kraniyotomi ilkelerini gözden geçir · İntrakraniyal hipertansiyon ve kitle cerrahisi</a></p><details><summary>Hangi komplikasyon için hangi izlem aracı?</summary>
<p>Görsel uyarılmış potansiyel izlemini gerektirebilecek bulgu tümörün optik sinirleri tutmasıdır. [[K7 s. 1141]] Prekordiyal Doppler ile yanıt aranan soru ise venöz dolaşıma hava girip girmediğidir. [[K7 s. 1141]] Olası büyük damar kanaması için ayrıca geniş lümenli venöz erişim planlanır. [[K7 s. 1140–1141]]</p></details>
</section>

<section class="wrap blk ders-sec" id="kl08c-p1"><h2>Part I · Çoklu doğru/yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="kl08c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl08c-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>41 yaşındaki hastanın 10 mm hipofiz kitlesine amenore, galaktore ve bitemporal hemianopsi eşlik ediyor. [[K7 s. 1138]] Bulguları nasıl birleştirirsiniz? Transsfenoidal rezeksiyon planlanırsa hangi hazırlıkları yaparsınız?</p></div>
<details><summary>Cevap iskeleti</summary><ol>
<li>Hormon fazlalığı prolaktin salgılayan adenomu, görme alanı kaybı ise optik kiazmatik basıyı düşündürür. [[K7 s. 1141]]</li>
<li>Yaklaşımı değerlendirirken çapla birlikte suprasellar uzanımı sorgularım. [[K7 s. 1140]] İndüksiyondan önce intravenöz antibiyotik ve glukokortikoid desteğini planlarım, kitapta belirtilen hidrokortizon dozu 100 mg’dır. [[K7 s. 1142]]</li>
<li>Kavernöz sinüs veya karotis kanaması için geniş lümenli venöz erişim sağlarım. [[K7 s. 1140–1141]] Hafif baş yukarı pozisyonda hava embolisi olasılığını gözetir, prekordiyal Doppler kullanımını değerlendiririm. [[K7 s. 1140–1141]]</li>
<li>Mikroskopik cerrahide hareketsizlik için nöromüsküler blok sağlarım. [[K7 s. 1142]] Derlenmede hipofiz yetersizliği ve genellikle geçici olan diabetes insipidus olasılığını izlerim. [[K7 s. 1140]]</li></ol></details>
<details><summary>Çizin/Anlatın</summary><p>Sella kesitinde alttan sfenoid sinüsü, yanlarda kavernöz sinüsleri, üstte sap ile optik kiazmanın komşuluğunu gösterin. [[K7 s. 1139–1140]] Bu çizim üzerinde cerrahi yolu, olası kanama kaynağını ve hastanın görme alanı kaybını açıklayın.</p></details>
<details><summary>Ek sorular</summary><ul><li>Hipofiz apopleksisini hangi dolaşım ve metabolizma bulguları düşündürür?</li><li>GH salgılayan bir adenom hava yolu değerlendirmenizi nasıl değiştirir?</li><li>Nöromüsküler blok açısından bu plan omurga enstrümantasyonunda motor uyarılmış potansiyel izleminden nasıl ayrılır?</li></ul></details></section>
<section class="wrap blk ders-sec" id="kl08c-ozet"><h2>Özet</h2><ul>
<li>Pron hastada boynu nötral tutun, göğsü destekleyip karnı serbest bırakın ve yüzdeki bası noktalarını düzenli kontrol edin. [[K7 s. 1136–1137]]</li>
<li>Omurilik izlemi anestezi seçimini değiştirir, sürekli uyarılmış potansiyel izlemi nöromüsküler paraliziden kaçınmayı gerektirir. [[K7 s. 1138]]</li>
<li>Hipofiz kitlesinde salgı fazlalığı, sağlam bezin yetersizliği ve komşu yapı basısı farklı klinik ipuçları verir. [[K7 s. 1140–1141]]</li>
<li>Transsfenoidal rezeksiyonda damar yaralanması, venöz hava embolisi, hormon eksikliği ve diabetes insipidus olasılığını ameliyat planına katın. [[K7 s. 1140–1141]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="08c"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/08b">← Kafa travması, intrakraniyal anevrizma, AVM ve akut iskemik inme</a><a href="#/dersler/klinik/09a">Sonraki: Serebrovasküler hastalık ve epilepsi →</a></nav></section>`
};
