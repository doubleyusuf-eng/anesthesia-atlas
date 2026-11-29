VERI.sorular = VERI.sorular || {};
VERI.sorular['kl14b-1'] = {
  no: 1, kok: 'Hipertiroidide perioperatif kararlar', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1417–1419]]',
  onermeler: [
    { t: 'Elektif cerrahi için istirahat taşikardisinin düzelmesi tek başına yeterlidir.', d: false, n: 'Klinik düzelmeye normal T₃ ve T₄ düzeyleri de eşlik etmelidir. [[K7 s. 1417]]' },
    { t: 'Tiroit fırtınası ameliyat sırasında başlayabilir.', d: true, n: 'Başlangıç çoğu kez ameliyattan 6–24 saat sonradır, ancak intraoperatif başlangıç da mümkündür. [[K7 s. 1418]]' },
    { t: 'Hipertiroidi inhalasyon anesteziklerinin minimum alveoler konsantrasyonunu artırır.', d: false, n: 'Hipertiroidide minimum alveoler konsantrasyon artmaz. [[K7 s. 1418]]' },
    { t: 'Fırtınada sodyum iyodür propiltiyourasilden sonra verilir.', d: true, n: 'K7 fırtına tedavisinde propiltiyourasilin ardından sodyum iyodür verilmesini tarif eder. [[K7 s. 1418]]' },
    { t: 'Tek taraflı rekürren laringeal sinir felcinin tipik bulgusu afonidir.', d: false, n: 'Tek taraflı felç ses kısıklığına, iki taraflı felç afoni ve stridora yol açar. [[K7 s. 1418–1419]]' }
  ]
};
VERI.sorular['kl14b-2'] = {
  no: 2, kok: 'Hipotiroidide anestezi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1419–1421]]',
  onermeler: [
    { t: 'Miksödem komasında hipoventilasyon görülebilir.', d: true, n: 'Ağır hormon eksikliğinde koma, hipotermi ve hipoventilasyon birlikte görülebilir. [[K7 s. 1420]]' },
    { t: 'Acil koroner baypas gereken hastada hafif hipotiroidi mutlak kontrendikasyondur.', d: false, n: 'Hafif veya orta derecede hipotiroidi gerekli cerrahiyi mutlak olarak engellemez. [[K7 s. 1420]]' },
    { t: 'Dirençli hipotansiyonda primer adrenal yetersizlik düşünülmelidir.', d: true, n: 'Klinik hipotiroidiye primer adrenal yetersizlik eşlik edebilir. [[K7 s. 1421]]' },
    { t: 'Hipotermi genel anesteziden derlenmeyi geciktirebilir.', d: true, n: 'Hipotermi, solunum depresyonu ve ilaç metabolizmasının yavaşlaması derlenmeyi uzatabilir. [[K7 s. 1421]]' },
    { t: 'Düşük T₃ ile normal TSH her zaman primer hipotiroidiyi gösterir.', d: false, n: 'Bu örüntü büyük ameliyatlardan sonra ötiroit hasta sendromunda görülebilir. [[K7 s. 1420]]' }
  ]
};
VERI.sorular['kl14b-3'] = {
  no: 3, kok: 'Kalsiyum bozukluklarında bulgu ve mekanizma', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1423–1426]]',
  onermeler: [
    { t: 'Hipoalbüminemi tek başına iyonize kalsiyumu düşürür.', d: false, n: 'Albümin azaldığında toplam kalsiyum düşerken iyonize fraksiyon değişmez. [[K7 s. 1425]]' },
    { t: 'Hiperkalsemide QT kısalabilir.', d: true, n: 'QT genellikle kısalır, ancak serum kalsiyumu 16 mg/dL üzerinde ise uzayabilir. [[K7 s. 1423–1424]]' },
    { t: 'Hiperventilasyon alkalozu hipokalsemiyi ağırlaştırabilir.', d: true, n: 'Alkaloz iyonize kalsiyum düzeyini daha da düşürür. [[K7 s. 1426]]' },
    { t: 'Hipokalsemi inspiratuvar stridora yol açabilir.', d: true, n: 'Nöromüsküler uyarılabilirlik artışı laringospazm ve inspiratuvar stridorla kendini gösterebilir. [[K7 s. 1425]]' },
    { t: 'Hiperparatiroidiye bağlı osteoporoz, taşıma sırasında kırık riskini artırır.', d: true, n: 'Anestezi girişimleri, pozisyon verme ve taşıma sırasında omurga veya uzun kemikler kırılabilir. [[K7 s. 1424]]' }
  ]
};

// Her seçim soldan sağa (dar ekranda yukarıdan aşağıya) bir klinik ilişkiyi izletir.
const KL14B_AKIS = {
  hormon: [
    ['Sentez', 'Besinle alınan iyot', 'Tiroitte iyodür', 'Tirozinden T₃ ve T₄', 'Bağırsaktan emilen iyot iyodüre dönüşür ve aktif taşımayla beze girer. [[K7 s. 1416]] İyot tirozine bağlanır, oluşan triiyodotironin (T₃) ve tiroksin (T₄) proteinlere bağlı olarak bezde depolanır. [[K7 s. 1416]]'],
    ['Dönüşüm', 'Bezden ağırlıkla T₄', 'Periferde iyot kaybı', 'Dolaşımdaki T₃', 'Tiroit daha çok T₄ salgılar, ancak T₃ daha güçlüdür ve proteinlere daha az bağlanır. [[K7 s. 1416]] Dolaşımdaki T₃’ün çoğu periferde T₄’ten bir iyot atomunun ayrılmasıyla oluşur. [[K7 s. 1416]]'],
    ['Denetim', 'Hipotalamustan TRH', 'Ön hipofizden TSH', 'Tiroit hormonu sentezi', 'Geri bildirimde hipotalamik tirotropin salgılatıcı hormon (TRH) ve ön hipofizin tiroit uyarıcı hormonu (TSH) görev alır. [[K7 s. 1416]] Bezin özdüzenlemesi ve iyot alımının yeterliliği de sentezi belirler. [[K7 s. 1416]]']
  ],
  hazirlik: [
    ['Elektif girişim', 'Klinik hipertiroidi', 'Tıbbi tedaviyle ötiroidi', 'Elektif cerrahi', 'Subtotal tiroidektomi dahil tüm elektif girişimleri klinik ve biyokimyasal ötiroidiye kadar erteleyin. [[K7 s. 1417]] İstirahatte taşikardi kalmamalı, T₃ ve T₄ normal düzeylere gelmelidir. [[K7 s. 1417]]'],
    ['Ameliyat sabahı', 'Ameliyat sabahı', 'Antitiroit ilacı sürdür', 'β-blokeri sürdür', 'Antitiroit ilaçlar ve β-blokerler ameliyat sabahı dahil sürdürülür. [[K7 s. 1417]] Propiltiyourasil ve metimazolün yarı ömürleri kısa olduğundan dozun aksatılmaması özellikle önemlidir. [[K7 s. 1417]]'],
    ['Acil girişim', 'Bekleyemeyen cerrahi', 'Hiperdinamik dolaşım', 'Esmolol infüzyonu', 'Klinik hipertiroidiye rağmen acil cerrahi gerekiyorsa intraoperatif esmolol infüzyonu dolaşımı kontrol edebilir. [[K7 s. 1418]] Hipertiroidi öyküsünde kardiyovasküler işlevi ve vücut sıcaklığını yakından izleyin. [[K7 s. 1418]]']
  ],
  firtina: [
    ['Tanı', 'Tiroit fırtınası', 'Hiperpireksi ve taşikardi', 'Bilinç değişikliği, hipotansiyon', 'Ajitasyon, deliryum veya koma dolaşım bozukluğuna eşlik edebilir. [[K7 s. 1418]] Başlangıç çoğunlukla ameliyat sonrası 6–24 saat içindedir, ancak ameliyat sırasında malign hipertermiyi taklit edebilir. [[K7 s. 1418]]'],
    ['Dolaşım ve ısı', 'Sıvı + soğutma', 'İV β-bloker', 'Kalp hızı 100/dk altında', 'Yoğun tedavi ve yakın izlem gerektiren bu acilde hidrasyon ve soğutmaya intravenöz (İV) β-bloker eklenir. [[K7 s. 1418]] Genellikle esmolol infüzyonu kalp hızı 100/dk altına inecek şekilde ayarlanır. [[K7 s. 1418]]'],
    ['Sentez → salım', 'Propiltiyourasil', 'Ardından sodyum iyodür', 'İyodür: 1 g / 12 saat', 'Propiltiyourasil 250–500 mg, 6 saatte bir ağızdan veya nazogastrik tüple verilir. [[K7 s. 1418]] Ardından 1 g sodyum iyodür intravenöz yoldan 12 saatte uygulanır. [[K7 s. 1418]]'],
    ['Eşlik eden neden', 'Adrenal baskılanma', 'Hidrokortizon', '100–200 mg / 8 saat', 'Eşlik edebilecek adrenal baskılanmaya karşı 8 saatte bir 100–200 mg hidrokortizon veya eşdeğeri verilir. [[K7 s. 1418]] Enfeksiyon gibi krizi başlatan neden aynı zamanda tedavi edilir. [[K7 s. 1418]]']
  ],
  boyun: [
    ['Ses değişikliği', 'Rekürren sinir felci', 'Tek taraf: ses kısıklığı', 'İki taraf: afoni ve stridor', 'Derin ekstübasyondan hemen sonra laringoskopiyle vokal kord hareketi değerlendirilebilir, ancak buna nadiren gerek duyulur. [[K7 s. 1419]] Bir veya iki kordun hareketsizliği yeniden entübasyon ve yara eksplorasyonu gerektirebilir. [[K7 s. 1419]]'],
    ['Bası yapan hematom', 'Boyun yarasını aç', 'Pıhtıyı boşalt', 'Entübasyonu değerlendir', 'Hematom trakeayı sıkıştırabilir, özellikle trakeomalazide hava yolu kapanabilir. [[K7 s. 1419]] Anatomi bozulduğundan entübasyon güçleşebilir. [[K7 s. 1419]] Erken postoperatif dönemde cerrah yoksa anestezi ekibi basıyı gidermek üzere yarayı açmaya hazır olmalıdır. [[K7 s. 1419]]'],
    ['Kalsiyum düşüşü', 'Dört bezin çıkarılması', 'Parathormon eksikliği', '12–72 saatte hipokalsemi', 'Dört paratiroit bezinin tümünün yanlışlıkla çıkarılması akut hipokalsemiye yol açar. [[K7 s. 1419]] Bu komplikasyonun zaman aralığı ameliyat sonrasındaki 12–72 saattir. [[K7 s. 1419]]']
  ],
  hipo: [
    ['Hafif–orta', 'Gerekli cerrahi', 'Ötiroidi ideal hedef', 'Aciliyeti değerlendir', 'Hafif veya orta hipotiroidi gerekli bir girişime mutlak engel değildir. [[K7 s. 1420]] Örneğin acil koroner baypas gereken hastada ötiroidi sağlanana kadar beklemek zorunlu değildir. [[K7 s. 1420]]'],
    ['Ağır', 'Düzeltilmemiş ağır hipotiroidi', 'Elektif cerrahiyi ertele', 'Acil cerrahi öncesi İV T₃', 'Ağır hipotiroidide veya miksödem komasında elektif cerrahi yapılmaz. [[K7 s. 1420]] K7, ivedi veya acil girişim öncesinde bu hastalara intravenöz T₃ verilmesini önerir. [[K7 s. 1420]]'],
    ['Miksödem koması', 'İV T₃ ile replasman', 'İskemi ve aritmi için EKG', 'Adrenal ve solunum desteği', 'K7 bu tabloda periferik dönüşüme ihtiyaç bırakmamak için T₄ yerine intravenöz T₃ tarif eder. [[K7 s. 1420]] Sık eşlik eden adrenal baskılanma nedeniyle örneğin 8 saatte bir 100 mg İV hidrokortizon verilir. [[K7 s. 1420]] Bazı hastalar ventilasyon desteği ve dışarıdan ısıtma gerektirir. [[K7 s. 1420]]']
  ],
  eksen: [
    ['PTH', 'Parathormon', 'Kemikten kalsiyum salınır', 'Böbrekte kalsiyum tutulur', 'Kalsiyum dengesinin başlıca düzenleyicisi parathormon (PTH), kemik ve diş rezorpsiyonunu artırır, böbrekten kalsiyum kaybını azaltır. [[K7 s. 1421]] Renal fosfat atılımını artırdığı için serum fosfatı düşer. [[K7 s. 1421]]'],
    ['FGF23', 'Kemikten FGF23', 'Böbrekte α-klotho gerekli', 'Fosfatüri ↑, D₃ üretimi ↓', 'Kemik kökenli fibroblast büyüme faktörü 23 (FGF23), böbrekten fosfat atılımını artırır ve D₃ vitamini üretimini azaltır. [[K7 s. 1421]] Bu etki için α-klothonun FGF reseptörünü etkinleştirmesi gerekir. [[K7 s. 1421]]'],
    ['D vitamini', 'Besin veya deride sentez', 'Karaciğer ve böbrek', 'Aktif 1,25(OH)₂D₃', 'Bu steroid hormon besinlerden emilebilir veya kolesterol türevlerinden sentezlenebilir. [[K7 s. 1422]] Ultraviyole ışık 7-dehidrokalsiferolün D₃’e dönüşümünü kolaylaştırır, karaciğer ve böbrekte hidroksilasyon etkin molekülü oluşturur. [[K7 s. 1422]]']
  ],
  yuksek: [
    ['Primer', 'Primer hiperparatiroidi', 'Tek adenom: eksizyon', 'Hiperplazi: dört bez gerekebilir', 'Primer hiperparatiroidiye adenom, bez hiperplazisi veya bazı karsinomlar neden olur. [[K7 s. 1423]] Tek adenomun çıkarılması sporadik primer hastalıkta birçok hastayı iyileştirir, hiperplazide ise sıklıkla dört bezin çıkarılması gerekir. [[K7 s. 1423]]'],
    ['Sekonder', 'Son dönem böbrek hastalığı', 'Hipokalsemi', 'Uyumsal PTH artışı', 'Son dönem böbrek hastalığı veya bağırsak malabsorpsiyonu hipokalsemiye yol açabilir. [[K7 s. 1423]] Buradaki PTH artışı düşük kalsiyuma verilen uyum yanıtıdır. [[K7 s. 1423]]'],
    ['Tümör', 'Malignite', 'PTH ilişkili peptit / osteoliz', 'Hiperkalsemi', 'Hastanede yatanlarda hiperkalseminin en sık nedeni malignitedir. [[K7 s. 1423]] Akciğer veya karaciğer karsinomu PTH ilişkili peptit salgılayabilir. [[K7 s. 1423]] Miyelom, lenfoma ve lösemide kemik invazyonu osteolitik hiperkalsemi yapabilir. [[K7 s. 1423]]']
  ]
};

const kl14bSekil = (ad, baslik) => `<div class="viz kl14b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl14b_${ad}">${(KL14B_AKIS[ad] || []).map(([etiket, bas, orta, son, metin]) => `<div><b>${etiket}</b><ul><li>${bas}</li><li>${orta}</li><li>${son}</li></ul><p>${metin}</p></div>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
const KL14B_NAV = [['hormon','Tiroit hormonu'],['hazirlik','Hipertiroidi'],['firtina','Tiroit fırtınası'],['boyun','Tiroidektomi sonrası'],['hipo','Hipotiroidi'],['eksen','Kalsiyum dengesi'],['yuksek','Hiperkalsemi'],['dusuk','Hipokalsemi'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
SAYFALAR['dersler/klinik/14b'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 14 · Ders 14b',
  baslik: 'Tiroit (tiroit fırtınası, hipotiroidi) ve paratiroit hastalıkları',
  lede: 'Tiroit hastasında hangi ameliyat bekleyebilir? Tiroidektomi sonrasında ateş, stridor veya tetani geliştiğinde hangi bulgu ilk müdahalenizi belirler?',
  html: `<nav class="wrap ders-nav" aria-label="Bu derste">${KL14B_NAV.map(([id,ad]) => `<button type="button" data-scroll="kl14b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl14b-hormon"><h2>Tiroit hormonu metabolizmayı ve dolaşımı nasıl değiştirir?</h2>
<p class="intro">Bezin başlıca salgısı T₄ olsa da dokuların metabolizma hızını belirleyen güçlü hormon T₃’tür. [[K7 s. 1416]]</p>
${kl14bSekil('hormon','İyottan etkin hormona')}
<p>T₃ karbonhidrat ve yağ metabolizmasını hızlandırır ve büyümede rol oynar. [[K7 s. 1416]] Metabolizma hızlandıkça oksijen tüketimi ve karbondioksit üretimi artar, kalp daha hızlı ve güçlü kasılır. [[K7 s. 1416]]</p>
<a href="#/dersler/fizyoloji/81">Fizyoloji 81 · Tiroit, paratiroit ve adrenal bezler</a></section>

<section class="wrap blk ders-sec" id="kl14b-hazirlik"><h2>Hipertiroidide hasta ameliyata hazır mı?</h2>
<p class="intro">Yeni başlayan atriyal fibrilasyon hipertiroidinin klasik başvuru bulgusudur. [[K7 s. 1417]] Anormal tiroit işlev testleri tanıyı doğrular, T₃ ve T₄ yüksekliği ile TSH düşüklüğü görülebilir. [[K7 s. 1417]]</p>
${kl14bSekil('hazirlik','Cerrahinin zamanına göre hazırlık')}
<h3>Nedeni ve klinik örüntüyü bulun</h3><ul>
<li><b>Nedenler.</b> Graves hastalığı, toksik multinodüler guatr, TSH salgılayan hipofiz tümörü, sıcak tiroit adenomu veya kazara ya da kasıtlı aşırı hormon alımı hipertiroidiye yol açabilir. [[K7 s. 1416]]</li>
<li><b>Muayene.</b> Kilo kaybı, sıcağa tahammülsüzlük, kas güçsüzlüğü, ishal, canlı refleksler ve sinirliliğe aritmiler eşlik edebilir. [[K7 s. 1417]] İnce tremor, ekzoftalmi ve guatr özellikle Graves’i düşündürür, kalpte sinüs taşikardisi veya konjestif yetersizlik de görülebilir. [[K7 s. 1417]]</li>
<li><b>İlaçların hedefi.</b> Propiltiyourasil ve metimazol sentezi, potasyum veya sodyum iyodür salımı engeller. [[K7 s. 1417]] Propranolol gibi β-blokerler adrenerjik belirtileri maskeler, bez işlevini değiştirmeden periferik T₄–T₃ dönüşümünü azaltır. [[K7 s. 1417]]</li>
<li><b>Kalıcı tedavi.</b> Graves’te genellikle antitiroit ilaç veya radyoaktif iyot kullanılır. [[K7 s. 1417]] Radyoaktif iyot tiroit hücrelerinin işlevini ortadan kaldırır ve hipotiroidiye yol açabilir, gebelerde önerilmez. [[K7 s. 1417]] Tıbbi tedaviye nadir bir alternatif olan subtotal tiroidektomi genellikle büyük toksik multinodüler guatr veya tek toksik adenom için ayrılır. [[K7 s. 1417]]</li></ul>
<h3>İndüksiyon ve cerrahi uyarı</h3><ul>
<li>Büyük guatr veya kitlede preoperatif görüntüleme mediastene uzanımı araştırır, tam rezeksiyon için sternotomi gerekebilir. [[K7 s. 1417]] Graves ekzoftalmisinde kornea abrazyonu ve ülserasyonu riski artar. [[K7 s. 1418]]</li>
<li>Yetersiz tedavi edilmiş hasta hipovolemik olabilir ve indüksiyonda basıncı düşebilir. [[K7 s. 1418]] Laringoskopi veya insizyonda anestezi yüzeyel kalırsa taşikardi, hipertansiyon veya ventriküler aritmi gelişebilir. [[K7 s. 1418]]</li>
<li>Aktif veya yakın zamanda düzeltilmiş hastalıkta ketamin, dolaylı adrenerjik agonist efedrin ve diğer sempatik uyarıcılardan kaçınılması uygundur, çünkü nabız ve basınç aşırı yükselebilir. [[K7 s. 1418]]</li>
<li>Tirotoksikoza miyopati veya miyastenia gravis eşlik edebildiğinden nöromüsküler blokerleri dikkatle verin. [[K7 s. 1418]] Hipertiroidi inhalasyon anesteziklerinin minimum alveoler konsantrasyonunu artırmaz. [[K7 s. 1418]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14b-firtina"><h2>Tiroit fırtınasını tanıma ve tedavi</h2>
<p class="intro">Cerrahi geçiren hipertiroidili hastada en ciddi tehdit hiperpireksi, taşikardi, bilinç değişikliği ve hipotansiyonla seyreden tiroit fırtınasıdır. [[K7 s. 1418]]</p>
${kl14bSekil('firtina','Tedavide hedef ve ilaç sırası')}
<p><b>Ayırıcı tanı.</b> Kas rijiditesi, kreatin kinaz yüksekliği ve belirgin metabolik (laktik) ve solunumsal asidoz malign hipertermiyle uyumludur, tiroit fırtınasında beklenmez. [[K7 s. 1418]]</p></section>

<section class="wrap blk ders-sec" id="kl14b-boyun"><h2>Tiroidektomiden sonra ses değişikliği ve hava yolu basısı</h2>
<p class="intro">Ameliyat sonrası hava yolu tıkanıklığında rekürren laringeal sinir felci ile trakeaya bası yapan yara hematomu farklı müdahaleler gerektirebilir. [[K7 s. 1418–1419]]</p>
${kl14bSekil('boyun','Bulgudan müdahaleye')}
<p>Boyun eksplorasyonundan sonra akılda tutulacak bir diğer nadir komplikasyon pnömotorakstır. [[K7 s. 1419]] Paratiroidektomiden sonraki önemli cerrahi komplikasyonlar da subtotal tiroidektomidekilere benzer. [[K7 s. 1424]]</p></section>

<section class="wrap blk ders-sec" id="kl14b-hipo"><h2>Hipotiroidide cerrahi kararından derlenmeye</h2>
<p class="intro">Erişkinde hipotiroidi silik yakınmalarla başlayabilir, ağırlaştığında kalp hızı, miyokart kontraktilitesi, atım hacmi ve kalp debisi birlikte azalır. [[K7 s. 1419]]</p>
${kl14bSekil('hipo','Hastalığın ağırlığına göre karar')}
<h3>Öykü, muayene ve laboratuvar</h3><ul>
<li><b>Köken.</b> Hashimoto tiroiditi gibi otoimmün hastalıklar, tiroidektomi, radyoaktif iyot, antitiroit ilaçlar ve iyot eksikliği nedenler arasındadır. [[K7 s. 1419]] Hipotalamus–hipofiz ekseni yetersizliği sekonder hipotiroidiye, yenidoğan dönemindeki hormon eksikliği ise fiziksel ve zihinsel gelişim geriliğine (kretenizm) yol açar. [[K7 s. 1419]]</li>
<li><b>Erişkin bulguları.</b> İnfertilite, kilo alımı, soğuğa tahammülsüzlük, kaslarda çabuk yorulma, letarji, kabızlık, reflekslerde azalma, donuk yüz ifadesi ve depresyon görülebilir. [[K7 s. 1419]] İleri evrede periferik vazokonstriksiyon ekstremiteleri soğuk ve alacalı kılar, plevral, abdominal ve perikardiyal efüzyonlar sıktır. [[K7 s. 1419]]</li>
<li><b>Testin yorumu.</b> Daha sık olan primer hipotiroidiyi sekonder hastalıktan ayıran bulgu yüksek TSH’dir, sıklıkla serbest veya toplam T₃ de düşüktür. [[K7 s. 1419]] Büyük ameliyatlardan sonra ve birçok kronik veya kritik hastalıkta normal TSH ile düşük T₃ birlikteliği ötiroit hasta (nontiroidal hastalık) sendromunda görülür. [[K7 s. 1420]]</li>
<li><b>Replasman.</b> Ağızdan verilen tiroit hormonunun fizyolojik etkisi birkaç günde, belirgin klinik düzelme ise birkaç haftada ortaya çıkar. [[K7 s. 1419–1420]] Ötiroit hale gelenler ameliyat sabahı olağan dozu alabilir, ancak T₄’ün yaklaşık 8 günlük yarı ömrü nedeniyle tek dozun atlanması klinik önem taşımaz. [[K7 s. 1420]]</li></ul>
<p><b>Miksödem komasını tanıyın.</b> Enfeksiyon, cerrahi veya travma özellikle ileri yaştaki hastada yaşamı tehdit eden bu tabloyu tetikleyebilir. [[K7 s. 1420]] Koma, hipoventilasyon, hipotermi ve konjestif kalp yetersizliğine uygunsuz antidiüretik hormon salımına bağlı hiponatremi eşlik edebilir. [[K7 s. 1420]]</p>
<h3>Anestezi sırasında hangi rezervler azalmıştır?</h3><ul>
<li><b>Solunum.</b> Semptomatik hastada ilaca bağlı solunum depresyonu kolay gelişir, hipoksiye yanıt olarak dakika ventilasyonu artmayabilir. [[K7 s. 1420]] Bu nedenle ameliyat öncesi sedasyonu en aza indirin. [[K7 s. 1420]]</li>
<li><b>Dolaşım.</b> Düşük debi, baskılanmış baroreseptör refleksleri ve düşük damar içi hacim anesteziklerin hipotansif etkisini güçlendirir. [[K7 s. 1421]] İndüksiyonda ketamin veya etomidat düşünülebilir, dirençli hipotansiyonda eşlik eden primer adrenal yetersizliği sorgulayın. [[K7 s. 1421]]</li>
<li><b>Eşlik eden sorunlar.</b> Hipoglisemi, anemi ve hiponatremi bulunabilir, büyük dil entübasyonu güçleştirebilir ve düşük bazal metabolizma hipotermiye zemin hazırlar. [[K7 s. 1421]]</li>
<li><b>Derlenme.</b> Hipotermi, solunum depresyonu ve yavaş ilaç biyotransformasyonu uyanmayı geciktirebilir. [[K7 s. 1421]] Solunumu baskılayan opioidlere bağımlılığı azaltmak için ameliyat sonrası ağrıda multimodal analjezi uygundur. [[K7 s. 1421]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14b-eksen"><h2>Paratiroit, D vitamini, kemik ve böbrek</h2>
<p class="intro">Vücut kalsiyumunun %99’u iskelettedir. [[K7 s. 1422]] Kandaki kalsiyumun %40’ı proteinlere bağlıdır, kalan %60’ı iyonize veya organik iyonlarla kompleks haldedir ve fizyolojik açıdan en önemli kısım serbest iyonize kalsiyumdur. [[K7 s. 1422]]</p>
${kl14bSekil('eksen','Hormonun kaynağından hedef organa')}
<h3>Hormonların hedef organdaki etkileri</h3><dl class="kl14b-kartlar">
<dt>Parathormon</dt><dd>Kemikten kalsiyum ve fosfat rezorpsiyonunu artırır, böbrekte kalsiyum geri emilimini artırırken fosfat ve bikarbonat geri emilimini azaltır. [[K7 s. 1422]] Bağırsak üzerindeki etkisi dolaylıdır, böbrekte 25-hidroksivitamin D₃’ün 1,25-dihidroksivitamin D₃’e dönüşümünü artırarak bağırsaktan kalsiyum emilimini destekler. [[K7 s. 1421–1422]]</dd>
<dt>Kalsitonin</dt><dd>Tiroitteki parafoliküler C hücrelerinden salınır ve bazı hayvan türlerinde PTH’nin kalsiyum üzerindeki etkisini dengeler. [[K7 s. 1421]] İnsanda ilaç olarak etkilidir, normal fizyolojideki rolü ise önemsiz görünür. [[K7 s. 1421–1422]] Osteoklastik rezorpsiyonu baskılar, kalsiyum ve fosfatın renal geri emilimini azaltır. [[K7 s. 1422]] K7 tablosu ayrıca fosfat geri emiliminin baskılanmasını ve idrarla sodyum ve kalsiyum atılımının artmasını bildirir. [[K7 s. 1422]]</dd>
<dt>Aktif D vitamini</dt><dd>Çekirdekteki D vitamini reseptörüne bağlanarak belirli genlerin ifadesini düzenler. [[K7 s. 1422]] Kemik büyümesini ve yeniden yapılanmasını destekler, kalsiyum ve fosfat dengesine katkı sağlar ve bağırsaktan kalsiyum emilimini artırır. [[K7 s. 1422]] K7 tablosunda renal kalsiyum geri emilimini azaltıcı etkinin PTH’nin etkisinden muhtemelen daha az önemli olduğu belirtilir. [[K7 s. 1422]]</dd></dl>
<p><b>Eksiklik.</b> Besinle yetersiz alıma güneş ışığından yoksunluk eklenirse çocuklarda raşitizm, erişkinlerde osteomalazi gelişir. [[K7 s. 1426]] Düşük düzeyler yaşlılarda, uzak kuzey enlemlerinde yaşayanlarda ve dışarı çıkamayacak kadar kırılgan veya hasta kişilerde daha sıktır. [[K7 s. 1426]]</p>
<p><b>Kanıtın sınırı.</b> D vitamininin bağışıklıkta rolü vardır, ancak bu rolün ayrıntıları ve takviyenin bağışıklık yeterliliğine etkisi belirsizdir. [[K7 s. 1422]] Düşük düzeylerle birçok hastalık ilişkilendirilse de nedensellik, zorunlu replasman eşiği, en iyi yerine koyma yöntemi ve klinik sonuçların iyileşip iyileşmediği açık değildir. [[K7 s. 1426]] Cerrahi hastasında kanıt daha da belirsizdir. [[K7 s. 1426]]</p></section>

<section class="wrap blk ders-sec" id="kl14b-yuksek"><h2>Hiperparatiroidi ve hiperkalsemi</h2>
<p class="intro">Hiperparatiroidinin klinik bulgularının hemen tamamını yüksek serum kalsiyumu açıklar, tedavi seçimini ise altta yatan neden belirler. [[K7 s. 1423]]</p>
${kl14bSekil('yuksek','PTH artışı ve tümör ilişkili hiperkalsemi')}
<p>Paratiroit dışında yerleşmiş nadir bir tümörün PTH üretmesi ektopik hiperparatiroidiye yol açar. [[K7 s. 1423]] Solid tümörlerin kemik metastazları, D vitamini zehirlenmesi, süt-alkali sendromu, lityum, sarkoidoz ve uzun süreli hareketsizlik hiperkalseminin daha seyrek nedenleridir. [[K7 s. 1423]]</p>
<h3>Yüksek kalsiyumun organ bulguları</h3><ul>
<li><b>Kalp.</b> Hipertansiyon, ventriküler aritmiler, EKG’de kısa QT ve geniş T dalgası görülebilir. [[K7 s. 1423]] Serum kalsiyumu 16 mg/dL’yi aşarsa QT tersine uzayabilir. [[K7 s. 1424]]</li>
<li><b>Böbrek.</b> İdrarı yoğunlaştırma kusuru, poliüri, polidipsi, dehidratasyon, taş, hiperkloremik metabolik asidoz ve böbrek yetersizliği görülebilir. [[K7 s. 1423]]</li>
<li><b>Sindirim.</b> Kabızlık, bulantı, kusma, iştahsızlık, pankreatit ve peptik ülser gelişebilir. [[K7 s. 1423–1424]]</li>
<li><b>Kas, kemik ve bilinç.</b> Kas güçsüzlüğü ve osteoporozun yanı sıra deliryum, psikoz ve koma görülebilir. [[K7 s. 1424]]</li></ul>
<h3>Anestezi öncesinde ve sırasında</h3><ol>
<li>Hiperparatiroidiye bağlı hiperkalsemide izotonik salinle hidrasyon ve furosemitle desteklenen diürez çoğu kez kalsiyumu 14 mg/dL’nin (7 mEq/L veya 3,5 mmol/L) altına indirir. [[K7 s. 1424]]</li>
<li>Malignite hiperkalsemisinde İV pamidronat veya etidronat gerekebilir. [[K7 s. 1424]] Bu bisfosfonatlar yetersiz kalırsa veya kontrendikeyse plikamisin (mitramisin), glukokortikoid, kalsitonin veya diyaliz gerekebilir. [[K7 s. 1424]]</li>
<li>Hipoventilasyondan kaçının, çünkü asidoz iyonize kalsiyumu artırır ve yüksek kalsiyum aritmilere yol açabilir. [[K7 s. 1424]] Kalsiyumun nöromüsküler kavşaktaki etkisine bağlı kas güçsüzlüğü bulunan hastada nöromüsküler blokerlere yanıt değişebilir. [[K7 s. 1424]]</li>
<li>Hiperparatiroidinin ağırlaştırdığı osteoporozda hastaya pozisyon verirken, taşırken ve anestezi girişimlerinde omurga ve uzun kemik kırığı riskini gözetin. [[K7 s. 1424]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl14b-dusuk"><h2>Hipoparatiroidi ve hipokalsemi</h2>
<p class="intro">Hipoparatiroidi çoğunlukla paratiroidektomi sonrasındaki PTH eksikliğinden kaynaklanır, belirtileri düşen kalsiyum düzeyi oluşturur. [[K7 s. 1425]] Tetani hipokalseminin klasik başvuru bulgusudur. [[K7 s. 1425]]</p>
${kl14bSekil('trousseau','Trousseau bulgusu: manşondan ele')}
<p><b>Yatak başında iki bulgu.</b> Trousseau bulgusunda üst kol manşonunun sistolik basıncın üzerinde 3 dakika şişirilmesi karpal spazmı ortaya çıkarır. [[K7 s. 1425]] Chvostek bulgusunda fasiyal sinir üzerine hafifçe vurunca yüz kaslarında ağrılı seğirme görülür. [[K7 s. 1425]]</p>
<ul><li><b>Nedeni ayırın.</b> Böbrek yetersizliği, hipomagnezemi, D vitamini eksikliği veya akut pankreatit de hipokalsemi yapabilir. [[K7 s. 1425]] Albüminin 1 g/dL düşmesi toplam kalsiyumu 0,8 mg/dL düşürür, ancak hipoalbüminemi tek başına etkin iyonize kalsiyumu değiştirmez. [[K7 s. 1425]]</li>
<li><b>Kalp.</b> QT uzaması, hipotansiyon ve konjestif kalp yetersizliği görülebilir. [[K7 s. 1425]]</li>
<li><b>Sinir sistemi.</b> Artmış nöromüsküler uyarılabilirlik laringospazm, inspiratuvar stridor, tetani ve nöbetle kendini gösterebilir. [[K7 s. 1425]] Ağız çevresinde parestezi, demans, depresyon ve psikoz da görülebilir. [[K7 s. 1425]]</li></ul>
${kl14bSekil('albumin','Albümin düşüşü toplam kalsiyumu ne kadar değiştirir?')}
<h3>Hangi düşüş müdahale gerektirir?</h3><ul>
<li>Semptomatik hipokalsemide intravenöz kalsiyum tuzları kullanılır. [[K7 s. 1425]] Ağır hipokalseminin kardiyak bulguları varsa serum kalsiyumu mutlaka normale getirilmelidir. [[K7 s. 1426]]</li>
<li>Kardiyopulmoner baypas veya albümin infüzyonu sonrası hafif hipokalsemi sıktır. [[K7 s. 1425]] Birçok erişkinde hemodinami etkilenmez ve PTH–D vitamini ekseni iyonize kalsiyumu normale getirir, dolayısıyla tedavi gerekmeyebilir. [[K7 s. 1425]]</li>
<li>Hiperventilasyon veya sodyum bikarbonatın oluşturduğu alkaloz iyonize kalsiyumu daha da azaltır. [[K7 s. 1426]] Sitratlı kan ürünleri kalsiyumu genellikle belirgin düşürmese de önceden hipokalsemisi olan hastada dikkatle verilmelidir. [[K7 s. 1426]]</li>
<li>Albümin kalsiyumu bağlayarak iyonize fraksiyonu azaltır, bu nedenle bolus albüminden kaçının ve hipokalsemiye bağlı koagülopati olasılığını gözetin. [[K7 s. 1426]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl14b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl14b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl14b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl14b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><b>Vaka açılışı</b><p>Hipertiroidili hastada ameliyat sonrasında hiperpireksi, taşikardi, ajitasyon ve hipotansiyon gelişiyor. [[K7 s. 1418]] Hangi tanıyı düşünürsünüz ve tedaviyi nasıl sıralarsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Tiroit fırtınasını düşünürüm, genellikle ameliyattan 6–24 saat sonra başlasa da intraoperatif başlangıç mümkündür. [[K7 s. 1418]] Rijidite, kreatin kinaz yüksekliği ve belirgin asidoz malign hipertermiyi destekler. [[K7 s. 1418]]</li>
<li>Yakın izlem altında sıvı ve soğutma uygular, İV esmololle kalp hızını 100/dk altına indirmeyi hedeflerim. [[K7 s. 1418]]</li>
<li>Propiltiyourasili 6 saatte bir 250–500 mg ağızdan veya nazogastrik tüple veririm, ardından 1 g İV sodyum iyodürü 12 saatte uygularım. [[K7 s. 1418]]</li>
<li>Olası adrenal baskılanma için hidrokortizon (8 saatte bir 100–200 mg) veya eşdeğerini veririm, enfeksiyon gibi tetikleyicileri tedavi ederim. [[K7 s. 1418]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Tiroit bezinde sentez ve salımı iki kutu halinde çizin, propiltiyourasil ve iyodürü hedeflerine yerleştirin ve veriliş sırasını anlatın. [[K7 s. 1417–1418]]</div>
<div class="note plain"><b>Ek sorular.</b> Tiroidektomi sonrası hematom hava yolunu sıkıştırıyorsa ilk müdahaleniz nedir? [[K7 s. 1419]] Ses kısıklığı ile afoni hangi sinir hasarlarını düşündürür? [[K7 s. 1418–1419]] Tetani ve uzamış QT ortaya çıkarsa hangi elektroliti düzeltirsiniz? [[K7 s. 1425–1426]]</div></section>
<section class="wrap blk ders-sec" id="kl14b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Hipertiroidide elektif girişim için normal T₃ ve T₄ ile istirahat taşikardisinin kaybolmasını bekleyin. [[K7 s. 1417]]</li>
<li>Tiroit fırtınasında dolaşım ve sıcaklığı kontrol ederken propiltiyourasili iyodürden önce verin. [[K7 s. 1418]]</li>
<li>Tiroidektomi sonrası bası yapan hematomda yarayı açıp pıhtıyı boşaltın, ardından entübasyon gereksinimini yeniden değerlendirin. [[K7 s. 1419]]</li>
<li>Ağır hipotiroidide solunum depresyonu, hipotermi ve hipotansiyon anestezi planını belirler. [[K7 s. 1420–1421]]</li>
<li>Hiperkalsemide hipoventilasyonun oluşturduğu asidoz iyonize kalsiyumu yükseltir, hipokalsemide ise alkaloz etkin kalsiyumu daha da düşürür. [[K7 s. 1424]] [[K7 s. 1426]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="14b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/14a">← Diyabetes mellitus: perioperatif glisemik yönetim</a><a href="#/dersler/klinik/14c">Sonraki: Adrenal hastalıklar (feokromositoma, Cushing, Addison), morbid obezite ve karsinoid →</a></nav></section>`
};
