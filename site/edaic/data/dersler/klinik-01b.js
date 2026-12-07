VERI.sorular = VERI.sorular || {};
VERI.sorular['kl01b-1'] = {
  no: 1, kok: 'Premedikasyon seçiminde klinik amaç', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 554]]',
  onermeler: [
    { t: 'Elektif cerrahide sedatif genellikle hasta hazırlık alanına gelmeden verilir.', d: false, n: 'Günübirlik cerrahi ve aynı gün yatış yaygınlaştığından bu alana gelmeden sedatif verilmesi çok seyrektir. [[K7 s. 554]]' },
    { t: 'Ayrılık kaygısı beklenen çocukta nazal deksmedetomidin bir seçenektir.', d: true, n: 'Hazırlık alanında kullanılan seçenekler arasında nazal deksmedetomidin ile oral veya intravenöz midazolam vardır. [[K7 s. 554]]' },
    { t: 'Uyanık hastada ağrılı blok öncesi fentanilin verilme amacı sekresyonları azaltmaktır.', d: false, n: 'Küçük doz opioid burada ağrılı girişim için verilir. [[K7 s. 554]]' },
    { t: 'Hava yolu cerrahisi öncesi glikopirolat sekresyonları azaltabilir.', d: true, n: 'Glikopirolat veya atropin cerrahi öncesinde verilerek hava yolu sekresyonları azaltılabilir. [[K7 s. 554]]' },
    { t: 'Multimodal analjezi için hazırlık alanında opioid başlanması zorunludur.', d: false, n: 'Kitap belirgin ağrı bekleniyorsa nonsteroid antiinflamatuvarlar, parasetamol, gabapentinoidler ve bulantı önleyicilerden oluşan farklı kombinasyonlar tarif eder. [[K7 s. 554]]' }
  ]
};
VERI.sorular['kl01b-2'] = {
  no: 2, kok: 'Perioperatif kaydın içeriği ve zamanı', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 555–558]]',
  onermeler: [
    { t: 'Uygulanmayacak konsültan önerisi için değerlendirme notuna açıklama yazılması özellikle önemlidir.', d: true, n: 'Konsültasyon önerisini kaydedin ve farklı bir yol izleyecekseniz gerekçesini açıklayın. [[K7 s. 555]]' },
    { t: 'Elektronik anestezi kaydında artefakt gerçek ölçüm gibi saklanabilir.', d: true, n: 'Otomatik aktarımda artefaktın fark edilmeden kayda geçmesi mümkündür. [[K7 s. 556]]' },
    { t: 'İntraoperatif ilaç kaydında doz ve saat varsa uygulama yolu çıkarılabilir.', d: false, n: 'Uygulama yolu, doz ve saat birlikte belgelenir. [[K7 s. 556]]' },
    { t: 'ABD uygulamasında arter basıncı ve kalp hızı en az beş dakikada bir grafik olarak kaydedilir.', d: true, n: 'Ardışık grafik kayıtlar arasındaki süre beş dakikayı aşmamalıdır. [[K7 s. 557]]' },
    { t: 'Yatan hastada 48 saatlik derlenme değerlendirme süresi indüksiyonla başlar.', d: false, n: 'Süre anestezi sonrası bakım ünitesinden çıkışla başlar. [[K7 s. 557]]' }
  ]
};
VERI.sorular['kl01b-3'] = {
  no: 3, kok: 'ABD’de malpraktis olgusunun değerlendirilmesi', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 558–560]]',
  onermeler: [
    { t: 'Kalıcı zarar gösterildiğinde yükümlülük ihlali ile zarar arasındaki bağ da kanıtlanmış olur.', d: false, n: 'Zarar ile nedensellik ayrı unsurlardır ve davacı aradaki bağı göstermelidir. [[K7 s. 559]]' },
    { t: 'Bakım standardı değerlendirilirken olgunun özgül koşulları dikkate alınır.', d: true, n: 'Ölçüt, benzer koşullarda makul ve ihtiyatlı bir hekimin göstereceği bakımdır ve her olgunun kendine özgü koşulları hesaba katılır. [[K7 s. 559]]' },
    { t: 'Çalışamayan hastanın gelir kaybı özel zarar örneğidir.', d: true, n: 'Gelir kaybı özel zarar, ağrı ve ıstırap genel zarar kapsamında örneklenir. [[K7 s. 559]]' },
    { t: 'ABD’de hukuk davasında nedensellik için kanıtların ağır basması yeterlidir.', d: true, n: 'İleri sürülen nedenin doğru olması karşı olasılığa göre daha olası bulunmalıdır. [[K7 s. 560]]' },
    { t: 'Bakım standardı ihlal edilmişse imzalı onam tek başına sorumluluğu kaldırmaz.', d: true, n: 'Hastanın bilgilendirilmiş onamı, standardın altında uygulama yapan hekimi sorumluluktan kurtarmaz. [[K7 s. 560]]' }
  ]
};

// Her seçim bir klinik soruyu, kısa karar yolunu ve kaynaklı gerekçesini taşır.
const KL01B_DALLAR = {
  ilac: [
    ['Çocuk', 'Ebeveynden ayrılma', 'Ayrılık kaygısı', 'Hazırlık alanında premedikasyon', 'Özellikle 2–10 yaşındaki çocuk ve ebeveynleri ayrılık kaygısı yaşayabilir. [[K7 s. 554]] Bu çocuklar ameliyat öncesi hazırlık alanında verilen premedikasyondan yarar görebilir. [[K7 s. 554]] Sık kullanılan seçenekler ağızdan ya da intravenöz midazolam ve burundan deksmedetomidindir. [[K7 s. 554]]'],
    ['Erişkin', 'Damar yolu açılmış erişkin', 'Sedasyon', 'İntravenöz midazolam', 'Erişkinde damar yolu açıldıktan sonra sıklıkla 1–5 mg intravenöz midazolam verilir. [[K7 s. 554]]'],
    ['Uyanık girişim', 'Rejyonal blok veya santral kateter', 'Girişime bağlı ağrı', 'Küçük doz opioid', 'Uyanık hastaya ağrılı bir işlem yapılacaksa, örneğin rejyonal blok uygulanacak ya da santral venöz kateter takılacaksa, sıklıkla küçük doz opioid verilir. [[K7 s. 554]] Tipik seçim fentanildir. [[K7 s. 554]]'],
    ['Hava yolu', 'Hava yolu cerrahisi veya manipülasyonu', 'Sekresyonların azaltılması', 'Glikopirolat veya atropin', 'Hava yolu cerrahisi ya da kapsamlı hava yolu manipülasyonu beklenen hasta, ameliyat öncesi antikolinerjik verilmesinden yarar görür. [[K7 s. 554]] Amaç, ameliyat öncesinde ve sırasında hava yolu sekresyonlarını azaltmaktır. [[K7 s. 554]]'],
    ['Ameliyat sonrası ağrı', 'Belirgin ağrı beklentisi', 'Multimodal analjezi', 'Hazırlık alanında ilaç seçimi', 'Ameliyat sonrası belirgin ağrı bekleniyorsa hazırlık alanında sıklıkla multimodal analjezi planlanır. [[K7 s. 554]] Nonsteroid antiinflamatuvar ilaçlar, parasetamol ve gabapentinoidler farklı kombinasyonlarda kullanılabilir, plana bulantı önleyici ilaçlar da katılabilir. [[K7 s. 554]]']
  ],
  once: [
    ['Bulgular', 'Öykü ve muayene', 'Anestezi kararını etkileyen bulgular', 'Kalıcı hasta dosyası', 'Tıbbi ve cerrahi öyküyü, önceki anestezileri, hastanın güncel ilaçlarını ve alerjilerini kaydedin. [[K7 s. 555]] Ameliyat günü hangi ilaçları aldığını ayrıca belirtin. [[K7 s. 555]] Muayene bulguları, ASA fiziksel durum sınıfı, ilgili laboratuvar ve görüntüleme sonuçları ile elektrokardiyogram değerlendirme notunda yer alır. [[K7 s. 555]]'],
    ['Konsültasyon', 'Konsültan görüşü', 'Öneri uygulanacak mı?', 'Öneri ve klinik gerekçe', 'Görüş bildiren uzmanların önerilerini kaydedin. [[K7 s. 555]] Özellikle konsültanın önerdiğinden farklı bir yol izleyecekseniz bu kararın açıklaması dosyada bulunmalıdır. [[K7 s. 555]]'],
    ['Plan ve onam', 'Anestezi planı ve seçenekler', 'Hasta veya yasal temsilciyle görüşme', 'Anlaşılan ve kabul edilen plan', 'Genel anestezi, rejyonal anestezi veya sedasyon seçimini belirtin. [[K7 s. 555]] İnvaziv izlem ya da ileri bir teknik kullanılacaksa bunu plana ekleyin. [[K7 s. 555]] Önerinin ve alternatiflerin yararlarını, sakıncalarını ve göreli risklerini açıkladığınızı, hastanın bunları anlayıp kabul ettiğini anlatan kısa bir not yazabilirsiniz. [[K7 s. 555]]'],
    ['Son kontrol', 'İlk değerlendirmeden sonra', 'Hastanın durumu değişti mi?', 'İndüksiyondan hemen önce kayıt', 'ABD’de Joint Commission (TJC), anesteziden hemen önce hastanın yeniden değerlendirilmesini ister. [[K7 s. 555]] Hasta başka bir gün görülmüşse dosyaya sonradan giren tetkik ve konsültasyonlara bakılabilir. [[K7 s. 555]] İlk değerlendirmeden bu yana bir dakikadan az geçmiş olsa bile değişiklik saptanmadığı belgelenmelidir. [[K7 s. 555]]']
  ],
  sira: [
    ['Başlangıç', 'Anestezi öncesi hazırlık', 'Cihaz ve hastanın kontrolü', 'Kontrollerin yapıldığına ilişkin kayıt', 'Anestezi cihazının ve kullanılacak diğer ekipmanın ameliyat öncesinde kontrol edildiğini belgeleyin. [[K7 s. 556]] Hastanın indüksiyondan hemen önce yeniden değerlendirildiği intraoperatif kayıtta da görünmelidir. [[K7 s. 556]]'],
    ['İlaç ve sıvı', 'Hastaya ne verildi?', 'İlaç, intravenöz sıvı, kan ürünü', 'İlaç için saat, doz ve yol', 'Her intraoperatif ilacın uygulama saatini, dozunu ve hangi yoldan verildiğini yazın. [[K7 s. 556]] Verilen intravenöz sıvılar ve kan ürünleriyle birlikte tahmini kan kaybını ve idrar çıkışını kaydedin. [[K7 s. 556]]'],
    ['İşlem', 'Hangi teknik kullanıldı?', 'İşlem notu ve özel teknik', 'Olayın zamanı ve uygulanış biçimi', 'Trakeal entübasyon ve invaziv monitör yerleştirilmesi gibi işlemler için ilgili işlem notunu ekleyin. [[K7 s. 556]] Hipotansif anestezi, tek akciğer ventilasyonu, yüksek frekanslı jet ventilasyon veya kardiyopulmoner baypas uygulandıysa belirtin. [[K7 s. 556]] İndüksiyon, pozisyon verme, cerrahi insizyon ve ekstübasyonun ne zaman ve nasıl gerçekleştiğini kaydedin. [[K7 s. 556]]'],
    ['İzlem', 'Monitörler ve laboratuvar', 'Ölçümler zaman ekseninde', 'Basınç ve kalp hızı en az 5 dk’da bir', 'ABD’deki uygulama rehberleri ve yerleşik uygulama uyarınca arter basıncı ve kalp hızı en az beş dakikada bir grafik olarak kaydedilir. [[K7 s. 557]] Diğer monitör verileri de genellikle grafikle gösterilir, teknikler ve komplikasyonlar metinle anlatılır. [[K7 s. 557]] Ameliyat sırasında elde edilen laboratuvar sonuçları kayda girer, bağlantılı bir elektronik sistemde sonuçlar dosyanın başka bir bölümünde bulunabilir. [[K7 s. 556]]'],
    ['Kritik olay', 'Aritmi veya kardiyak arrest', 'Olayların zamanı ve sırası', 'Gerekirse ayrı olay notu', 'Olağan dışı olayları ve komplikasyonları belirtin. [[K7 s. 556]] El yazısıyla doldurulan standart anestezi formu arrestin seyrini anlatmaya yetmeyebilir. [[K7 s. 557]] Böyle bir durumda dosyaya ayrıca olayın akışını anlatan bir not eklemek gerekebilir. [[K7 s. 557]]']
  ],
  sonra: [
    ['Devir', 'Ameliyathaneden çıkış', 'Hastaya eşlik et', 'Devir sırasındaki klinik durum', 'Anestezi sonrası bakım ünitesi (PACU) veya yoğun bakım hemşiresine teslim anındaki durumu intraoperatif kayda yazın. [[K7 s. 557]] PACU’ya götürdüğünüz hastanın normal vital bulguları ölçülene ve durumunun stabil olduğuna karar verilene kadar yanında kalın. [[K7 s. 557]] Stabil olmayan bir hastanın bakımını başka bir hekime devretmek gerekebilir. [[K7 s. 557]]'],
    ['Üniteden çıkış', 'PACU’dan çıkmadan önce', 'Anesteziden derlenme ve komplikasyonlar', 'Son durum ve gidilecek yer', 'Anesteziyolog, hasta üniteden ayrılmadan önce derlenmeyi, belirgin anestezi ilişkili komplikasyonları ve erken postoperatif durumu yazmalıdır. [[K7 s. 557]] Yönlendirildiği yerin günübirlik bakım alanı, yataklı servis, yoğun bakım ünitesi veya ev olduğunu belirtmelidir. [[K7 s. 557]]'],
    ['Yatan hasta', 'PACU’dan çıkıştan sonra', '48 saat içinde en az bir değerlendirme', 'Genel durum, komplikasyon ve tedavisi', 'Yatan her hastada anesteziden derlenme, PACU’dan çıkışı izleyen 48 saat içinde en az bir kez değerlendirilmelidir. [[K7 s. 557]] Hastanın genel durumunu, anesteziyle ilişkili komplikasyon olup olmadığını ve varsa hangi tedbirlerin alındığını kaydedin. [[K7 s. 557–558]]']
  ],
  olgu: [
    ['Yükümlülük', 'Hekim–hasta ilişkisi kuruldu mu?', 'Mesleki yükümlülük', 'Bakım standardına uyma görevi', 'Hekim ile hasta arasında mesleki ilişki kurulduğunda hekim hastaya karşı yükümlülük üstlenir. [[K7 s. 558–559]] Bu yükümlülüklerden biri bakım standardına uymaktır. [[K7 s. 559]]'],
    ['İhlal', 'Hekim yükümlülüğünü yerine getirdi mi?', 'Beklenen ve sunulan bakım', 'Yükümlülüğün ihlali', 'Üstlenilen yükümlülük yerine getirilmezse ihlal söz konusudur. [[K7 s. 559]] Anesteziye özgü bilgi ve beceride anesteziyologdan beklenen düzey, pratisyen hekime veya başka bir uzmanlık dalındaki hekime göre daha yüksektir. [[K7 s. 559]]'],
    ['Zarar', 'Hasta nasıl etkilendi?', 'Ortaya çıkan zarar', 'Genel zarar veya özel zarar', 'Davacı bir zararın meydana geldiğini göstermelidir. [[K7 s. 559]] Ağrı ve ıstırap genel zarar, gelir kaybı özel zarar örneğidir. [[K7 s. 559]] Olguda hasta kalıcı nöropsikolojik kayıplar nedeniyle işine dönememiştir. [[K7 s. 558]]'],
    ['Nedensellik', 'İhlal ile zarar bağlantılı mı?', 'İhlal olmasaydı zarar doğar mıydı?', 'Zararın yakın nedeni', 'Davacı, yükümlülük ihlalinin zararın yakın nedeni olduğunu göstermelidir. [[K7 s. 559]] Genellikle ihmal olmasaydı zararın doğmayacağını ya da hekimin eyleminin zararın oluşmasında önemli bir etken olduğunu kanıtlama yükü davacıdadır. [[K7 s. 559]]']
  ],
  kanit: [
    ['Grafide anahtar', 'Torakotomi sonrası akciğer grafisi', 'Hastanın içinde anahtar görülmesi', 'Res ipsa loquitur', 'Torakotomi sonrasında çekilen grafide hastanın içinde bir anahtar demeti görülmesi, res ipsa loquitur ilkesine örnektir. [[K7 s. 559]] “Olay kendi adına konuşur” anlamındaki bu ilke, yalnızca eldeki bulgudan hareketle ihmal sonucuna varılmasına izin verir. [[K7 s. 559]]'],
    ['Arrest', 'Laparoskopik kolesistektomide arrest', 'Başka bir neden mümkün mü?', 'Nedensellik ayrıca gösterilmeli', 'Bu olguda arrestin kendisi res ipsa loquitur ilkesini uygulamaya yetmez. [[K7 s. 559–560]] Bunun için davacının, ihmal olmadan arrest gelişemeyeceğini ve olayın anesteziyoloğun denetimi dışındaki bir nedene bağlanamayacağını göstermesi gerekirdi. [[K7 s. 560]]']
  ]
};

(function () {
  const nav = [
    ['ilac', 'Premedikasyon'], ['once', 'Preoperatif not'], ['sira', 'Ameliyat kaydı'],
    ['sonra', 'Derlenme'], ['olgu', 'Arrest olgusu'], ['kanit', 'Nedensellik ve onam'],
    ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Özet']
  ];
  function sekil(id, baslik, foot) {
    const secimler = KL01B_DALLAR[id].map(([ad, , , , metin]) => '<p><b>' + ad + '</b> · ' + metin + '</p>').join('');
    return '<div class="viz kl01b-sekil"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="kl01b_' + id + '">' + secimler + '</div><p class="viz-cap" aria-live="polite"></p>' + (foot ? '<p class="viz-foot">' + foot + '</p>' : '') + '</div>';
  }
  SAYFALAR['dersler/klinik/01b'] = {
    grup: 'dersler', eyebrow: 'Klinik · Bölüm 1 · Ders 01b',
    baslik: 'Premedikasyon, perioperatif dokümantasyon ve olgu tartışması',
    lede: 'Hastayı hazırlarken hangi sorunu çözmek istiyorsunuz? Bir sonraki hekim dosyayı açtığında neyi görebilmeli?',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad]) => '<button type="button" data-scroll="kl01b-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl01b-ilac"><h2>Premedikasyon hangi amaca hizmet edecek?</h2>
<p class="intro">Klasik bir çalışmada ameliyat öncesi anesteziyolog ziyareti, hastanın kaygısını sedatif ilaçlardan daha fazla azaltmıştır. [[K7 s. 554]]</p>
${sekil('ilac','Premedikasyon: nerede, hangi yolla, hangi amaçla?','Hasta servisten ameliyathaneye ilerlerken ilaç bugün hazırlık alanında, hedefe göre verilir. Etki ölçerleri şematiktir; ilaç, yol ve doz [[K7 s. 554]].')}
<div class="viz kl01b-sekil"><div class="viz-head"><h3>Hazırlık alanında premedikasyon uygulaması</h3></div><div data-viz="kl01b_ilac_res"></div><p class="viz-cap" aria-live="polite">Günübirlik cerrahide sedatif ilaçlar servisten değil hazırlık alanında hedefe göre verilir. [[K7 s. 554]]</p></div>
<details class="kl01b-soru"><summary>Uyanık girişim ağrısı ile ameliyat sonrası ağrı beklentisi seçimi nasıl değiştirir?</summary><p>Rejyonal blok öncesinde uyanık hastanın karşılaşacağı ağrı, iğneyle yapılacak girişime bağlıdır ve hazırlıkta küçük doz fentanil verilmesinin nedeni budur. [[K7 s. 554]] Ameliyattan sonra belirgin ağrı beklenen hastada ise hedef erken derlenme dönemine uzanır ve hazırlık alanında farklı ilaç grupları bir araya getirilebilir. [[K7 s. 554]]</p></details>
<h3>İlacın yeri ve zamanı</h3>
<p>Eskiden sedasyon ve antikolinerjiklerin tüm hastalara yarar sağladığı düşünülür, bunlara sıkça bir opioid eklenirdi. [[K7 s. 554]] Bu yaklaşımla hemen her hastaya ameliyat öncesi hazırlık alanına ulaşmadan premedikasyon verilirdi. [[K7 s. 554]]</p>
<p>Günübirlik cerrahi ve ameliyat günü hastaneye yatış yaygınlaşınca uygulamanın zamanı değişti. [[K7 s. 554]] Elektif cerrahiye gelen hastaya hazırlık alanına ulaşmadan sedatif-hipnotik veya opioid verilmesi artık çok seyrektir. [[K7 s. 554]] Premedikasyon kararı, o hastada hedeflenen etkiye dayanmalıdır. [[K7 s. 554]]</p></section>
<section class="wrap blk ders-sec" id="kl01b-once"><h2>Preoperatif not hangi kararı belgeler?</h2>
<p class="intro">Ameliyat öncesi değerlendirme hastanın kalıcı dosyasına girer ve anestezi planının hangi bulgulara dayandığını gösterir. [[K7 s. 555]] <a href="#/dersler/klinik/01a">Öykü, muayene, ASA sınıfı ve tetkik seçimi →</a></p>
${sekil('once','Değerlendirme dosyası: bulgudan indüksiyon öncesi kontrole','Her adımda dosyaya bir sayfa eklenir; son kontrol indüksiyondan hemen öncedir [[K7 s. 555]].')}
<h3>Onamın dosyada görünmesi</h3>
<p>Değerlendirme notuna hasta veya yasal temsilcisiyle yapılan aydınlatılmış onam görüşmesini yazın. [[K7 s. 555]] Bazı merkezlerde anestezi onamı, cerrahi girişimin onam belgesinde yer alır. [[K7 s. 555]] Bir başka uygulama, aynı bilgileri içeren ayrı bir anestezi onam formunu hastanın okuyup imzalamasıdır. [[K7 s. 555]]</p>
<details class="kl01b-soru"><summary>Önceki değerlendirme dosyadayken son kontrolde hangi soruya dönersiniz?</summary><p>Önceki not o günkü bulguları ve üzerinde uzlaşılan planı gösterir. [[K7 s. 555]] Anesteziden hemen önce yanıtlanması gereken soru, ilk görüşme ile indüksiyon arasında hastanın durumunda değişiklik olup olmadığıdır. [[K7 s. 555]] Önceki bir tarihte istenmiş tetkikin yeni çıkan sonucu veya dosyaya sonradan eklenen uzman görüşü bu kontrolün parçası olabilir. [[K7 s. 555]]</p></details>
<h3>Kayıt kim için tutulur?</h3>
<ul><li><b>Bakımı devralan ekip.</b> Hekimin görevi güvenli, nitelikli ve maliyet açısından etkin bakım sunmayı ve yaptıklarını belgelemeyi kapsar. [[K7 s. 554]] Daha sonra hastayla karşılaşan ekip, önceki bakımı kayıtlardan izler ve verilen hizmetin kalitesini değerlendirebilir. [[K7 s. 554]]</li>
<li><b>Hekim ve hastane.</b> Kitabın anlattığı ödeme sisteminde hizmet belgelenmezse hekim ücret alamaz, eksik belge de hak edilen ödemenin tamamını desteklemeyebilir. [[K7 s. 554]] Hastanenin maliyetini karşılaması güçleşebilir ve kayıtlardan yatışın gereksiz olduğu ya da gereğinden uzun sürdüğü izlenimi doğabilir. [[K7 s. 554–555]]</li>
<li><b>Dosyayı sonradan inceleyenler.</b> Malpraktis iddiasında dağınık veya yetersiz belgeler savunmaya sınırlı destek sağlar. [[K7 s. 555]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl01b-sira"><h2>Ameliyat kaydından olayların sırası okunabiliyor mu?</h2>
<p class="intro">Anestezi kaydı intraoperatif izlemi belgeler, aynı hastanın sonraki anestezilerine yol gösterir ve kalite değerlendirmesi ile faturalandırmaya veri sağlar. [[K7 s. 556]]</p>
${sekil('sira','Anestezi kaydı: hangi bilgi nereye yazılır?','Kayıt ızgarası 5 dakikalık aralıklarla çizilmiştir; KB (∨ ∧) ve KH (•) değerleri şematiktir. Kayıt içeriği [[K7 s. 556–557]].')}
<div class="viz kl01b-sekil"><div class="viz-head"><h3>Anestezi iş istasyonu: monitör, AIMS ve kağıt kayıt</h3></div><div data-viz="kl01b_sira_res"></div><p class="viz-cap" aria-live="polite">Elektronik kayıtta artefakt gerçek ölçüm gibi geçebilir ve dikkat hastadan ekrana kayabilir. [[K7 s. 556–557]]</p></div>
<h3>Elektronik kayıt ve hasta başı</h3>
<p>Kağıt veya elektronik ortamda tutulan kayıt kısa, doğru ve klinik açıdan ilgili bilgileri içermelidir. [[K7 s. 556]] Anestezi bilgi yönetim sistemleri (AIMS) kaydın bazı bölümlerini otomatik oluşturur. [[K7 s. 556]] Kağıt kayda göre kuramsal ve pratik üstünlükleri olsa da bu sistemlerin kendine özgü sorunları vardır. [[K7 s. 556]]</p>
<ul><li>Artefakt gerçek bir ölçüm gibi kayda geçebilir ve bu hata gözden kaçabilir. [[K7 s. 556]]</li><li>Bilgisayara yönelen dikkat hastadan uzaklaşabilir. [[K7 s. 556]]</li><li>Cihaz veya yazılım çalışmayı durdurabilir ve elektronik sistem maliyeti artırır. [[K7 s. 556]]</li></ul>
<details class="kl01b-soru"><summary>Bir sonraki anesteziyolog entübasyonun nasıl yapıldığını nereden öğrenir?</summary><p>Arter basıncı ve kalp hızının grafiği hastanın izlemine ilişkin zamanlı verileri sunar. [[K7 s. 557]] Entübasyonun uygulanışına ilişkin bilgi ise ilgili işlem notunda yer alır. [[K7 s. 556]] Girişim sırasında bir komplikasyon geliştiyse olayın anlatımı da dosyaya metin olarak girer. [[K7 s. 557]] Bu kayıt aynı hastaya ileride anestezi verecek kişi için başvuru kaynağıdır. [[K7 s. 556]]</p></details>
<p><a href="#/dersler/fizik/06b">Arter basıncı nasıl ölçülür? Manşon ve invaziv ölçüm dersi →</a></p>
<h3>Kardiyak arrestte zamanların tutarlılığı</h3>
<p>Arrest sırasında anestezi kaydı, hemşire notları, resüsitasyon formu ve diğer hekimlerin dosya girişleri eşzamanlı tutulabilir. [[K7 s. 557]] Olayların zamanını dikkatle kaydetmek, aynı müdahale için birbirinden farklı saatler bildirilmesini önler. [[K7 s. 557]]</p>
<p>Davacı vekilleri saat uyuşmazlıklarını yetersizlik, yanlış kayıt veya yanıltma kanıtı olarak ileri sürebilir. [[K7 s. 557]] Eksik, hatalı veya okunaksız kayıtlar, temelsiz bir iddia karşısında bile hekimin savunmasını güçleştirir. [[K7 s. 557]]</p></section>
<section class="wrap blk ders-sec" id="kl01b-sonra"><h2>Derlenme kaydı ne zaman tamamlanır?</h2>
<p class="intro">Hastayı derlenme ünitesine teslim etmek, üniteden çıkışını değerlendirmek ve yatan hastanın derlenmesini yeniden görmek ayrı kayıt anlarıdır. [[K7 s. 557]]</p>
${sekil('sonra','Devirden servis değerlendirmesine zaman çizelgesi','Ameliyathane ve PACU süreleri ölçeksizdir; servis ekseni PACU çıkışından sonraki saatleri gösterir [[K7 s. 557–558]].')}
<details class="kl01b-soru"><summary>Servise giden hastada hangi iki zaman noktasını ayırırsınız?</summary><p>İlki hasta henüz PACU’dayken yazılan çıkış notudur ve hastanın o andaki durumuyla bakımın nerede süreceğini bildirir. [[K7 s. 557]] İkincisi serviste yatan hastanın anesteziden derlenmesini yeniden değerlendirmektir. [[K7 s. 557]] Bunun için 48 saatin dolması beklenmez, değerlendirme üniteden çıkışı izleyen bu süre içinde en az bir kez yapılır. [[K7 s. 557]]</p></details>
<h3>Postoperatif notun içeriği</h3>
<p>ABD’de Centers for Medicare and Medicaid Services (CMS), 2009’dan itibaren her postoperatif notta aşağıdaki alanların bulunmasını ister. [[K7 s. 557–558]]</p>
<dl class="kl01b-liste">
<dt>Solunum</dt><dd>Solunum sayısını, hava yolunun açıklığını ve oksijen satürasyonunu kaydedin. [[K7 s. 558]]</dd>
<dt>Dolaşım</dt><dd>Nabız hızını ve kan basıncını belirtin. [[K7 s. 558]]</dd>
<dt>Bilinç ve sıcaklık</dt><dd>Mental durumu ve vücut sıcaklığını ayrı ayrı kaydedin. [[K7 s. 558]]</dd>
<dt>Semptomlar ve hidrasyon</dt><dd>Ağrıyı, bulantı ve kusmayı, ayrıca hastanın postoperatif hidrasyon durumunu değerlendirin. [[K7 s. 558]]</dd></dl>
<p>Anesteziyolog, süreklilik sağlayan bir perioperatif bakım programında yer alıyorsa veya ameliyat sonrası ağrıyı tedavi ediyorsa hastanın erken derlenme dönemindeki bakımını sürdürebilir. [[K7 s. 558]]</p></section>
<section class="wrap blk ders-sec" id="kl01b-olgu"><h2>Olgu tartışması · Elektif cerrahide kardiyak arrest</h2>
<div class="kl01b-vaka"><strong>Vaka kartı</strong>
<p>Sağlıklı, 45 yaşında bir erkekte elektif laparoskopik kolesistektomi sırasında kardiyak arrest gelişiyor. [[K7 s. 558]] Kardiyopulmoner resüsitasyon başarılı oluyor, ancak kalıcı nöropsikolojik kayıplar hastanın işine dönmesini engelliyor. [[K7 s. 558]] Bir yıl sonra hasta anesteziyolog, cerrah ve hastane aleyhine şikâyette bulunuyor. [[K7 s. 558]]</p></div>
${sekil('olgu','Malpraktis iddiası: dört halkalı zincir','Bir halka gösterilemezse iddia kurulamaz; ölçek üzerindeki konumlar şematiktir [[K7 s. 558–559]].')}
<details class="kl01b-soru"><summary>Hastanın işine dönememesi dört unsurdan hangisini aydınlatır?</summary><p>Kalıcı nöropsikolojik kayıplar ve çalışma yaşamına dönememe, arrestten sonra hastanın nasıl etkilendiğini gösterir. [[K7 s. 558]] Gelir kaybı ileri sürülürse bu, zararın ekonomik yönüdür. [[K7 s. 559]] Hangi yükümlülüğün yerine getirilmediği ve bu eksikliğin zarara nasıl yol açtığı ayrıca değerlendirilir. [[K7 s. 559]] Başlangıçta sağlıklı olan bu hastada bile arrestin anesteziyoloğun denetimi dışındaki bir nedenden kaynaklanma olasılığı ele alınmalıdır. [[K7 s. 558–560]]</p></details>
<h3>Bakım standardını kim belirler?</h3>
<p>Ölçüt, benzer koşullarda makul ve ihtiyatlı bir hekimin karşılayacağı asgari bakım düzeyidir. [[K7 s. 559]] Hekimden sağlanabilecek en iyi veya ideal sonucu elde etmesi beklenmez. [[K7 s. 559]] Yargılamada bu standardı çoğunlukla bilirkişiler açıklar. [[K7 s. 559]]</p>
<p>ABD’de olayın gerçekleştiği eyaletin veya yargı çevresinin hukuku uygulanır. [[K7 s. 559]] Bazı eyaletler bilirkişinin yakın zamanda aynı eyalette ya da komşu bir eyalette hekimlik yapmış olmasını isterken bazılarında ikamet koşulu aranmaz. [[K7 s. 559]]</p>
<p>Her olgu kendi koşullarında değerlendirilir. [[K7 s. 559]] Hukuk, hekimler arasında görüş ayrılıkları ve farklı tıbbi yaklaşımlar olabileceğini kabul eder. [[K7 s. 559]]</p></section>
<section class="wrap blk ders-sec" id="kl01b-kanit"><h2>Arrest tek başına ihmali gösterir mi?</h2>
<p class="intro">Davacının genellikle zararla hekimin ihmali arasındaki bağı göstermesi gerekir, ancak bazı bulgular tek başına ihmal çıkarımına izin verebilir. [[K7 s. 559]]</p>
${sekil('kanit','Bulgu kendi adına konuşur mu? Kanıtların ağır basması','Terazi hukuk davasındaki ölçütü gösterir: bağın varlığı yokluğundan daha olası olmalıdır; kaydırıcıdaki yüzde değerleri şematiktir, anahtar örneği ve res ipsa loquitur [[K7 s. 559–560]].')}
<div class="viz kl01b-sekil"><div class="viz-head"><h3>Torakotomi sonrası grafide res ipsa loquitur</h3></div><div data-viz="kl01b_kanit_res"></div><p class="viz-cap" aria-live="polite">Ameliyat sonrası akciğer grafisinde anahtar demeti görülmesi, başka kanıt aramaksızın ihmal çıkarımına izin veren klasik örnektir. [[K7 s. 559]]</p></div>
<p>ABD’de hukuk davasında nedensellik için kanıtların ağır basması, yani iddia edilen bağın varlığının yokluğundan daha olası bulunması yeterlidir. [[K7 s. 560]] Ceza davasında ise isnat edilen suçun her bir unsuru makul şüphenin ötesinde kanıtlanmalıdır. [[K7 s. 560]]</p>
<details class="kl01b-soru"><summary>Komplikasyon sonrasındaki görüşmede aile ve onam kaydı nasıl değerlendirilir?</summary><p>Ameliyat sırasında bilinçsiz olan hastayla yeniden görüşmek, anesteziyoloğun hasta ile ilişki kurabileceği sınırlı fırsatlardan biridir. [[K7 s. 560]] Hastanın itirazı yoksa aile bu görüşmeye katılabilir. [[K7 s. 560]] Önceden alınmış onam değerlendirilirken, hastaya öngörülebilir riskin ve tedavi seçeneklerinin açıklanıp açıklanmadığına, uygun bilgi verilseydi makul bir kişinin nasıl karar vereceğine bakılır. [[K7 s. 560]]</p></details>
<h3>Dava açılma olasılığını etkileyen etkenler</h3>
<dl class="kl01b-liste"><dt>Hasta ve ailesiyle ilişki</dt><dd>Anesteziyolog çoğu zaman hastayla anesteziden hemen önce tanışır ve bakımın önemli bir bölümünde hasta bilinçsizdir. [[K7 s. 560]] Bu nedenle ameliyat öncesi ve sonrası ziyaretler iyi bir ilişki kurmak için eldeki tek fırsatlar olabilir. [[K7 s. 560]] Hasta karşı çıkmıyorsa, özellikle intraoperatif komplikasyon sonrasındaki görüşmeye aile üyelerini de katın. [[K7 s. 560]]</dd>
<dt>Aydınlatılmış onam</dt><dd>Kitabın ele aldığı ABD hukukunda, karar verme yeterliği bulunan hastaya rızası olmadan müdahale etmek saldırı ve izinsiz fiziksel temas sayılır. [[K7 s. 560]] Hasta, düşünülen işlemi, makul olarak öngörülebilir riskleri, olası yararları ve tedavi alternatiflerini bilmelidir. [[K7 s. 560]]</dd>
<dt>Onamın sınırlılığı</dt><dd>Jüri, uygun biçimde bilgilendirilen makul bir kişinin tedaviyi reddedeceğine kanaat getirirse, işlem kusursuz uygulansa bile hekim o komplikasyondan sorumlu tutulabilir. [[K7 s. 560]] Belgelenmiş onam da bakım standardını ihlal eden hekimi sorumluluktan kurtarmaz. [[K7 s. 560]]</dd>
<dt>Belgelemenin niteliği</dt><dd>Perioperatif ziyaretler, onam görüşmesi, uzman konsültasyonları, ameliyat sırasındaki olaylar ve ameliyat sonrası bakım dikkatle kaydedilmelidir. [[K7 s. 560]] Pek çok mahkeme ve jüri, belgelenmemiş bir işlemi yapılmamış kabul edebilir. [[K7 s. 560]] Tıbbi kayıtlar kasıtlı olarak imha edilmemeli veya değiştirilmemelidir. [[K7 s. 560]]</dd></dl></section>

<section class="wrap blk ders-sec" id="kl01b-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="kl01b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl01b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl01b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl01b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<p>Elektif laparoskopik kolesistektomide arrest geçiren 45 yaşındaki hasta, başarılı resüsitasyona rağmen kalıcı nöropsikolojik kayıplar nedeniyle işine dönemiyor. [[K7 s. 558]] Olayı nasıl belgelersiniz ve hastanın bir yıl sonra açtığı davada hangi sorulara yanıt aranır? [[K7 s. 558–559]]</p>
<h3>Cevap iskeleti</h3>
<ol><li>Arrestin zamanını, resüsitasyonun seyrini ve devir sırasındaki durumu belirtirim, standart formun yetmediği yerde ayrı olay notu yazarım. [[K7 s. 557]]</li>
<li>Anestezi, hemşire ve resüsitasyon kayıtlarındaki saatlerin tutarlılığını gözetirim. [[K7 s. 557]] Postoperatif notta komplikasyonu, genel durumu ve alınan önlemleri belirtirim. [[K7 s. 557–558]]</li>
<li>Hekim–hasta ilişkisinden doğan görevi tanımlar, uygulamayı benzer koşullardaki anestezi uzmanından beklenen bakım standardıyla karşılaştırırım. [[K7 s. 558–559]]</li>
<li>Kalıcı işlev kaybıyla yükümlülüğün ihlalini ayrı değerlendiririm ve iddia edilen ihlalin zararın yakın nedeni olup olmadığını sorgularım. [[K7 s. 558–559]]</li></ol>
<h3>Çizin/Anlatın</h3><p>Yükümlülük → ihlal → zarar → nedensellik dizisini çizin ve olgudaki iş kaybını uygun başlık altında açıklayın. [[K7 s. 558–559]] Arrestin tek başına neden ihmal kanıtı sayılamadığını anlatın. [[K7 s. 559–560]]</p>
<h3>Ek sorular</h3><ul><li>Bakım standardını tanımlarken bilirkişinin uzmanlığı ve olayın geçtiği eyalet neden önemlidir? [[K7 s. 559]]</li><li>Teknik olarak doğru uygulanan bir işlemde eksik bilgilendirme sorumluluğu nasıl etkileyebilir? [[K7 s. 560]]</li><li>Hasta servise çıkarsa anesteziden derlenmeyi hangi süre içinde tekrar değerlendirirsiniz? [[K7 s. 557]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl01b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Premedikasyonda kaygı, girişim ağrısı, sekresyonlar veya beklenen postoperatif ağrı ilaç seçimini yönlendirir. [[K7 s. 554]]</li>
<li>Preoperatif not bulgular, plan, onam ve son değerlendirmenin izini taşır. [[K7 s. 555]]</li>
<li>İntraoperatif kayıtta uygulamalar ve olayların zamanı, devirde hastanın durumu görünmelidir. [[K7 s. 556–557]]</li>
<li>Yatan hastada PACU’dan çıktıktan sonraki 48 saat içinde derlenme en az bir kez değerlendirilir. [[K7 s. 557]]</li>
<li>İhmal iddiası için yükümlülük, ihlal, zarar ve nedensellik gösterilmelidir. [[K7 s. 558–559]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="01b"></div>
<nav class="kl01b-gecis" aria-label="Ders geçişi"><a href="#/dersler/klinik/01a">← Preoperatif değerlendirme, öykü, muayene ve laboratuvar</a><a href="#/dersler/klinik/02a">Sonraki: Hava yolu anatomisi, değerlendirme, preoksijenasyon ve maske ventilasyonu →</a></nav></section>`
  };
})();
