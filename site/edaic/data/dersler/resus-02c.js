VERI.sorular = VERI.sorular || {};
VERI.sorular['rs02c-1'] = {
  no: 1, kok: 'Senkronize kardiyoversiyon', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 2406–2407]]',
  onermeler: [
    { t: 'Senkronizasyon enerjiyi R dalgasından hemen önce verir.', d: false, n: 'Cihaz enerjiyi R dalgasından hemen sonra verir. [[K7 s. 2406]]' },
    { t: 'İnstabil atriyal flutter senkronize kardiyoversiyon endikasyonudur.', d: true, n: 'İnstabil flutter ve atriyal fibrilasyonda senkronize şok önerilir. [[K7 s. 2406]]' },
    { t: 'İlk şok enerjisi cihazın önerisine göre seçilir.', d: true, n: 'İlk şokun başarı olasılığını artırmak için üreticinin önerdiği enerji kullanılır. [[K7 s. 2407]]' },
    { t: 'Otomatik odaklı multifokal atriyal taşikardiyi şokla sonlandırmak beklenir.', d: false, n: 'Odak hızlı ve kendiliğinden depolarize olur, şok hızı artırabilir. [[K7 s. 2406]]' },
    { t: 'Her senkronize şoktan sonra yeniden senkronizasyon gerekir.', d: true, n: 'Çoğu cihaz şoktan sonra senkronsuz moda döner. [[K7 s. 2407]]' }
  ]
};
VERI.sorular['rs02c-2'] = {
  no: 2, kok: 'Nabızlı taşikardide karar', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 2413–2414]]',
  onermeler: [
    { t: 'Algoritmada 0,12 saniyelik QRS geniş kabul edilir.', d: true, n: 'Geniş QRS dalı süre 0,12 saniyeye ulaştığında başlar. [[K7 s. 2413]]' },
    { t: 'Stabil, düzensiz geniş kompleksli taşikardi adenozin dalına girer.', d: false, n: 'Geniş QRS dalında adenozin ancak düzenli ve monomorfik ritimde düşünülür. [[K7 s. 2413]]' },
    { t: 'Stabil geniş kompleksli taşikardide prokainamid yüklemesinin üst sınırı 17 mg/kg’dır.', d: true, n: 'Aritmi baskılanmasa bile bu toplam doza ulaşınca yükleme durur. [[K7 s. 2414]]' },
    { t: 'Uzamış QT, sotalol infüzyonunu seçmek için gerekçedir.', d: false, n: 'Kaynak uzamış QT’de sotalolden kaçınılmasını ister. [[K7 s. 2414]]' },
    { t: 'Adenozinin ilk dozu 12 mg’dır.', d: false, n: 'İlk hızlı IV doz 6 mg, gerekirse ikinci doz 12 mg’dır. [[K7 s. 2414]]' }
  ]
};
VERI.sorular['rs02c-3'] = {
  no: 3, kok: 'Dolaşım döndüğünde ve travmatik arrestte', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 2415–2418]]',
  onermeler: [
    { t: 'K7’de dolaşım döndükten sonraki SpO₂ hedefinin alt sınırı %98’dir.', d: false, n: 'Şekildeki aralık %92–98’dir. [[K7 s. 2415]]' },
    { t: 'Komut almayan hastada kitap beyin BT’sini değerlendirmeye katar.', d: true, n: 'Komadaki hastanın dalında beyin BT’si ve EEG izlemi yer alır. [[K7 s. 2415]]' },
    { t: 'Travmada eşlik eden hipovolemi tamponad bulgularını maskeleyebilir.', d: true, n: 'Hipovolemik şokta tamponadın beklenen bulgularının birçoğu gizlenebilir. [[K7 s. 2417]]' },
    { t: 'Pnömatik antişok giysisi kademeli indirilirken hipotansiyon gelişebilir.', d: true, n: 'Hemodinami düzeldikten sonra bile giysi indirilirken basınç belirgin düşebilir. [[K7 s. 2418]]' },
    { t: 'Travmatik arrestte ultrason göğüs kompresyonlarını aksatmamalıdır.', d: true, n: 'Pnömotoraks ve tamponad için yatak başı ultrason kompresyonları kesmeden yapılır. [[K7 s. 2417]]' }
  ]
};

// Her seçim üstteki bulguyu alttaki karar ve kaynaklı gerekçe ile eşler.
const RS02C_DALLAR = {
  arrest: [
    ['NEA', 'Nabız yok · VT/VF yok', 'KPR + geri döndürülebilir neden', 'Monitörde ventriküler taşikardi (VT) veya ventriküler fibrilasyon (VF) dışında bir ritim varken nabız alınamaması nabızsız elektriksel aktivitedir (NEA). [[K7 s. 2408]] Adrenalin 1 mg IV bolus verilir ve 3–5 dakikada bir tekrarlanır. [[K7 s. 2408]]'],
    ['Asistoli', 'Asistoli', 'KPR + etkinlik denetimi', 'K7’nin asistoli şemasında adrenalin 1 mg IV, 3–5 dakikada bir yer alır. [[K7 s. 2410]] Aynı şekil vazopressini seçenek olarak tek doz 40 ünite gösterir. [[K7 s. 2410]]'],
    ['Asistoli sürüyor', 'Resüsitasyona karşın asistoli', 'Kalite, atipik bulgular ve destek', 'Resüsitasyonun durdurulup durdurulmayacağı sorulur, KPR’nin niteliği ve atipik klinik özellikler yeniden değerlendirilir. [[K7 s. 2410]] Sonlandırma düşünülüyorsa bu kararı destekleyen koşulların varlığı sorgulanır. [[K7 s. 2410]]']
  ],
  bradi: [
    ['Perfüzyon korunmuş', 'Bradikardiye bağlı bozulma yok', 'Monitörize et ve gözle', 'Kalp hızını hastanın klinik durumuyla birlikte yorumlayın ve altta yatan nedeni tedavi edin. [[K7 s. 2412]]'],
    ['Perfüzyon bozulmuş', 'Süren bradikardi + bozulma', 'Atropin', 'Hipotansiyon, akut bilinç değişikliği, şok bulguları, iskemik göğüs rahatsızlığı veya akut kalp yetersizliği bradikardiye bağlıysa atropin verilir. [[K7 s. 2412]]'],
    ['Atropin etkisiz', 'Atropine rağmen bozulma', 'Uyarım veya infüzyon', 'Transkütan uyarım, dopamin infüzyonu veya adrenalin infüzyonu seçeneklerdir. [[K7 s. 2412]] Uzman görüşü ve transvenöz uyarım düşünülür. [[K7 s. 2412]]']
  ],
  taki: [
    ['İnstabil', 'Taşikardiye bağlı bozulma', 'Senkronize kardiyoversiyon', 'Sedasyonu değerlendirin ve senkronize kardiyoversiyon uygulayın. [[K7 s. 2413]] Düzenli dar kompleksli ritimde adenozin de düşünülebilir. [[K7 s. 2413]]'],
    ['Stabil · dar', 'QRS < 0,12 sn', 'Vagal manevra', 'Vagal manevralar, ritim düzenliyse adenozin, ayrıca beta bloker veya kalsiyum kanal blokeri seçenekleri vardır. [[K7 s. 2413]] Uzman görüşünü değerlendirin. [[K7 s. 2413]]'],
    ['Stabil · geniş', 'QRS ≥ 0,12 sn', 'Morfoloji ve düzeni değerlendir', 'Antiaritmik infüzyonu ve uzman görüşünü düşünün. [[K7 s. 2413]] Bu dalda adenozin ancak ritim hem düzenli hem monomorfikse düşünülebilir. [[K7 s. 2413]]'],
    ['Dirençli', 'Kardiyoversiyona direnç', 'Nedeni ve şok enerjisini gözden geçir', 'Altta yatan nedeni, sonraki şokta enerjiyi yükseltme gereğini, antiaritmik eklemeyi ve uzman görüşünü değerlendirin. [[K7 s. 2413]]']
  ],
  sync: [
    ['Hazırlık', 'Bilinç ve klinik gidiş', 'Sedasyon ve monitörizasyon', 'İnstabilite veya hızlı kötüleşme yoksa bilinci açık hastayı sedatize edin. [[K7 s. 2406]] Monofazik ya da bifazik defibrilatörü açın, monitör kablolarını bağlayın, ritmin doğru görüntülendiğini doğrulayın ve yapışkan pedleri yerleştirin. [[K7 s. 2406]]'],
    ['R işareti', 'Senkronizasyonu aç', 'Her R dalgasında işareti doğrula', 'Sync modunu açıp monitörde R işaretlerini bulun. [[K7 s. 2406]] Gerekiyorsa her R işaretlenene kadar kazancı ayarlayın. [[K7 s. 2407]]'],
    ['Şarj ve şok', 'Cihaza uygun enerjiyi seç', 'Uyar → şarj et → teması kes → şok', 'İlk şok için cihazın önerdiği enerjiyi seçin ve şarj öncesi ekibi uzak durması için uyarın. [[K7 s. 2407]] Şarj düğmesine basın, dolduğunda herkesin hastayla temasının kesildiğini doğrulayın ve şok düğmesine basın. [[K7 s. 2407]]'],
    ['Şok sonrası', 'Monitörde ritmi kontrol et', 'Sonraki senkronize şok için sync', 'Taşikardi sürüyorsa üretici önerisine göre enerjiyi artırın ve her senkronize şoktan sonra sync modunu yeniden açın. [[K7 s. 2407]] Çoğu cihazın senkronsuz moda dönmesi, kardiyoversiyon VF’ye yol açarsa hemen defibrilasyona izin verir. [[K7 s. 2407]]']
  ],
  bakim: [
    ['İlk stabilizasyon', 'Spontan dolaşım geri döndü', 'Hava yolu, ventilasyon ve basınç', 'Henüz entübe edilmemiş hastada endotrakeal tüpü erken yerleştirin. [[K7 s. 2415]] Başlangıç hedefleri solunum sayısı 10/dk, SpO₂ %92–98, PaCO₂ 35–45 mmHg, sistolik basınç >90 mmHg ve ortalama arter basıncı >65 mmHg’dır. [[K7 s. 2415]]'],
    ['Kalp', '12 derivasyonlu EKG + hemodinami', 'Acil kardiyak girişimi değerlendir', 'ST yükselmeli miyokart enfarktüsü, kardiyojenik instabilite veya mekanik dolaşım desteği gereksiniminde acil kardiyak girişimi düşünün. [[K7 s. 2415]]'],
    ['Komut alıyor', 'Uyanık ve komut alıyor', 'Yoğun bakım ve nedenin tedavisi', 'Yoğun bakım yönetimini sürdürün, hızla geri döndürülebilen nedenleri tedavi edin ve devam eden bakım için uzman desteği alın. [[K7 s. 2415]]'],
    ['Komut almıyor', 'Komada', 'Sıcaklık yönetimi + beyin BT + EEG', 'K7’nin aktardığı 2020 şemasında hedefli sıcaklık yönetimi mümkün olan en kısa sürede başlatılır. [[K7 s. 2415]] Geri beslemeli soğutma cihazıyla 32–36 °C’de 24 saat hedeflenir, beyin BT’si alınır ve EEG izlenir. [[K7 s. 2415]]']
  ]
};
const rs02cDipnot = {arrest:'Şeritler şematiktir. [[K7 s. 2408]] [[K7 s. 2410]]', bradi:'EKG örneği şematiktir. [[K7 s. 2412]]', taki:'EKG örnekleri şematiktir. [[K7 s. 2413]]', sync:'İzler şematiktir. Enerji izinin başlangıcı şokun zamanını gösterir. [[K7 s. 2406–2407]]', bakim:'Kalp ve beyin eşzamanlı değerlendirilir. [[K7 s. 2415]]'};
const rs02cSekil = (id, baslik) => `<div class="viz rs02c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs02c_${id}">${(id === 'sync' ? [] : RS02C_DALLAR[id] || []).map(([ad,,,metin]) => '<p><b>'+ad+'</b> · '+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${rs02cDipnot[id] ? '<p class="viz-foot">'+rs02cDipnot[id]+'</p>' : ''}</div>`;
const RS02C_NAV = [
  ['arrest','Nabızsız ritim'], ['bradi','Bradikardi'], ['taki','Taşikardi'], ['sync','Kardiyoversiyon'],
  ['bakim','Arrest sonrası'], ['vaka','Travma vakası'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
SAYFALAR['dersler/resus/02c'] = {
  grup: 'dersler', eyebrow: 'Resüsitasyon · Bölüm 2 · Ders 02c', baslik: 'Resüsitasyon algoritmaları ve kardiyak arrest sonrası bakım',
  lede: 'Monitörde ritim var. Nabız da var mı? Ekip lideri hastanın öyküsünü, muayenesini ve EKG tanısını birleştirerek elektriksel tedaviyi ve ilaçları yönlendirir. [[K7 s. 2405]]',
  html: `<nav class="wrap ders-nav" aria-label="Ders bölümleri">${RS02C_NAV.map(([id,ad]) => '<button type="button" data-scroll="rs02c-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="rs02c-arrest"><h2>Nabız yoksa monitördeki ritmi ayırın</h2>
<p class="intro">NEA ve asistolide ilk iş yanıtı kontrol etmek, acil ekibi çağırmak, kompresyonlara başlamak ve hava yolunu açarak 30 kompresyona 2 soluk vermektir. [[K7 s. 2408]] [[K7 s. 2410]]</p>
${rs02cSekil('arrest','Nabızsız hastada ritmi seçin')}
<ul><li><b>İkincil değerlendirme.</b> IV veya intraosseöz erişim sağlayın, ilaçları verin, ritmi ve KPR etkinliğini izleyin. [[K7 s. 2408]] [[K7 s. 2410]] Kitaptaki etkinlik göstergelerinden biri soluk sonu CO₂ basıncının 10 mmHg üzerinde olmasıdır. [[K7 s. 2408]] [[K7 s. 2410]]</li>
<li><b>Hava yolu.</b> Şemalarda ileri hava yolu yerleştirme süresi &lt;10 saniyedir. [[K7 s. 2408]] [[K7 s. 2410]] Konumu klinik bulgularla ve doğrulama cihazıyla kontrol edin, ardından hava yolunu sabitleyin. [[K7 s. 2408]] [[K7 s. 2410]]</li>
<li><b>H nedenleri.</b> Hipovolemi, hipoksi, hidrojen iyonu artışı (asidoz), hiperpotasemi veya hipopotasemi ve hipotermi aranır. [[K7 s. 2408]]</li>
<li><b>T nedenleri.</b> Toksinler (ilaç aşırı dozu, kazara maruziyet), kardiyak tamponad, tansiyon pnömotoraks, koroner tromboz ve pulmoner tromboemboli değerlendirilir. [[K7 s. 2408]]</li></ul>
<p>Şoklanabilir ritimlerin algoritması için <a href="#/dersler/resus/02b">defibrilasyon ve resüsitasyon ilaçları</a> dersine dönün. [[K7 s. 2405]]</p>
<p>Kitap, COVID-19 döneminde resüsitasyon yapılmaması kararını görüşmenin etik sınırlarını ve personel güvenliğini gündeme getirir. [[K7 s. 2405]] Yazıldığı sırada enfekte hastalar için kabul edilmiş özel bir ileri kardiyak yaşam desteği değişikliği bildirmez. [[K7 s. 2405–2406]]</p>
<div class="note plain" style="margin-top:12px"><b>Atlas notu.</b> Kitaptaki asistoli şeması vazopressini (40 ünite) adrenaline seçenek olarak gösterir. 2015’ten beri AHA algoritmalarında vazopressin yoktur; kardiyak arrestte vazopressör olarak adrenalin kullanılır.</div></section>
<section class="wrap blk ders-sec" id="rs02c-bradi"><h2>Nabızlı bradikardi perfüzyonu bozuyor mu?</h2>
<p class="intro">Bradiaritmide hız tipik olarak 50/dk altındadır, ancak tedavi dalını süren ritmin hastada yol açtığı bulgular belirler. [[K7 s. 2412]]</p>
${rs02cSekil('bradi','Bradikardinin klinik etkisini seçin')}
<p>Hava yolunu açık tutun, gerektiğinde solunumu destekleyin ve hipoksemide oksijen verin. [[K7 s. 2412]] Ritmi, kan basıncını ve oksijen satürasyonunu izleyin, IV yol açın. [[K7 s. 2412]] Hipoksi ve toksik nedenleri araştırın, varsa 12 derivasyonlu EKG çekin ancak tedaviyi geciktirmeyin. [[K7 s. 2412]]</p></section>
<section class="wrap blk ders-sec" id="rs02c-taki"><h2>Nabızlı taşikardide önce instabilite, sonra QRS</h2>
<p class="intro">Taşiaritmide hız tipik olarak ≥150/dk’dır. [[K7 s. 2413]] Hipotansiyon, akut bilinç değişikliği, şok, iskemik göğüs rahatsızlığı veya akut kalp yetersizliğinin süren taşikardiden kaynaklanıp kaynaklanmadığını değerlendirin. [[K7 s. 2413]]</p>
${rs02cSekil('taki','Perfüzyona ve QRS genişliğine göre yol seçin')}
<p>Nedeni araştırıp tedavi ederken hava yolunu koruyun, gerekirse solunumu destekleyin, hipoksemide oksijen verin. [[K7 s. 2413]] Monitörde ritmi, basıncı ve oksimetriyi izleyin, IV yol açın ve varsa 12 derivasyonlu EKG çekin. [[K7 s. 2413]]</p>
<h3>İlaç seçildiğinde dozu ve durma ölçütünü kontrol edin</h3>
<ul class="rs02c-kartlar"><li><b>Adenozin.</b> İlk doz 6 mg hızlı IV bolustur, ardından serum fizyolojikle yıkayın. [[K7 s. 2414]] Gerekirse ikinci doz 12 mg’dır. [[K7 s. 2414]]</li>
<li><b>Stabil geniş QRS · prokainamid.</b> IV 20–50 mg/dk yükleyin. [[K7 s. 2414]] Aritmi baskılanırsa, hipotansiyon gelişirse, QRS süresi %50’den fazla artarsa veya toplam doz 17 mg/kg’a ulaşırsa yüklemeyi durdurun. [[K7 s. 2414]] İdame 1–4 mg/dk’dır, uzamış QT veya konjestif kalp yetersizliğinde kullanmaktan kaçının. [[K7 s. 2414]]</li>
<li><b>Stabil geniş QRS · amiodaron.</b> İlk 150 mg’ı IV yoldan 10 dakikada verin. [[K7 s. 2414]] VT yinelerse gerekirse tekrarlayın, ardından ilk 6 saat için 1 mg/dk idameye geçin. [[K7 s. 2414]]</li>
<li><b>Stabil geniş QRS · sotalol.</b> IV 100 mg (1,5 mg/kg) 5 dakikada verilir, uzamış QT’de kaçınılır. [[K7 s. 2414]]</li></ul></section>
<section class="wrap blk ders-sec" id="rs02c-sync"><h2>Senkronize şokun zamanlaması</h2>
<p class="intro">Senkronize moddaki defibrilatör enerjiyi yapışkan elektrotlar veya elde tutulan kaşıklar üzerinden QRS’nin R dalgasından hemen sonra verir. [[K7 s. 2406]]</p>
<ul>${RS02C_DALLAR.sync.map(([ad,,,metin]) => '<li><b>'+ad+'.</b> '+metin+'</li>').join('')}</ul>
${rs02cSekil('sync','EKG ile şok çıkışını aynı zaman çizgisinde okuyun')}
${rs02cSekil('cihaz','Monitör ve şoku ileten pedler')}
<p>Nabızlı, semptomatik ve instabil reentran supraventriküler taşikardi veya VT’de senkronize kardiyoversiyon tercih edilir, instabil atriyal fibrilasyon ve flutterda da önerilir. [[K7 s. 2406]] Kavşak taşikardisi ile ektopik veya multifokal atriyal taşikardide hücreler kendiliğinden hızla depolarize olur. [[K7 s. 2406]] Şok bu otomatik odağı genellikle susturamaz, hızı artırabilir. [[K7 s. 2406]]</p></section>
<section class="wrap blk ders-sec" id="rs02c-bakim"><h2>Dolaşım döndüğünde kalp ve beyni birlikte değerlendirin</h2>
<p class="intro">Spontan dolaşımın geri dönmesi (ROSC), ilk stabilizasyondan yoğun bakım yönetimine geçişi başlatır. [[K7 s. 2406]] Kardiyak girişim ve nöroproteksiyon kararları eş zamanlı ele alınır. [[K7 s. 2415]]</p>
${rs02cSekil('bakim','ROSC sonrası hedefleri ve bilinç dallarını inceleyin')}
<p>Çekirdek sıcaklığı özofagus, rektum veya mesaneden sürekli izleyin. [[K7 s. 2415]] Normoksi, normokapni ve öglisemiyi koruyun, akciğer koruyucu ventilasyon uygulayın ve EEG’yi sürekli veya aralıklı izleyin. [[K7 s. 2415]] Her iki bilinç dalında da geri döndürülebilir H ve T nedenlerine yeniden bakın. [[K7 s. 2415]]</p>
<div class="note plain" style="margin-top:12px"><b>Atlas notu.</b> Kitap 32–36 °C’de 24 saat sıcaklık yönetimini verir. Güncel ERC-ESICM 2021 kılavuzu komadaki hastada en az 72 saat ateşin (&gt;37,7 °C) önlenmesini önerir.</div>
<p>Olay sonrasında ekip üyeleriyle değerlendirme toplantısı yapmak duygusal ve psikolojik yükü hafifletmeyi, sonraki resüsitasyonlarda ekip çalışmasını iyileştirmeyi amaçlar. [[K7 s. 2406]]</p></section>
<section class="wrap blk ders-sec" id="rs02c-vaka"><h2>Vaka · Sinüs ritmi var, arter basıncı ölçülemiyor</h2>
<div class="card"><p>Toraks ve karında çok sayıda penetran yarası olan 16 yaşındaki erkek hasta acil laparotomi ve torakotomi için getirilir. [[K7 s. 2416]] Sahada entübe edilmiş, iki geniş damar yolundan sıvıya başlanmış ve pnömatik antişok giysisi şişirilmiştir. [[K7 s. 2416]] Ameliyathanede balon-valf ile ventile edilen hastanın ritmi sinüs taşikardisi (128/dk), kan basıncı ölçülemeyecek kadar düşüktür. [[K7 s. 2416]]</p></div>
${rs02cSekil('giysi','Pnömatik antişok giysisinin bası bölgeleri')}
<ul><li><b>İlk yanıt.</b> Arter basıncı yaşamsal organ perfüzyonuna yetmiyorsa hemen dış göğüs kompresyonlarına başlayın. [[K7 s. 2416]] Tüp konumunu oskültasyon ve varsa kantitatif dalga biçimli kapnografiyle doğrulayın, %100 oksijen verin. [[K7 s. 2416]] Kapnografi KPR etkinliğini de değerlendirmeye yardım eder. [[K7 s. 2416]]</li>
<li><b>Sinüs ritminde nabız yokluğu.</b> Ağır hipovolemi, tamponad, ventrikül rüptürü, disekan aort anevrizması, tansiyon pnömotoraks, ağır hipoksemi ve asidoz ya da pulmoner emboliyi düşünün, 1 mg IV adrenalin verin. [[K7 s. 2416]]</li>
<li><b>En olası neden.</b> Yaralanma örüntüsü hipovolemiyi düşündürür, kitap bu vakada yatak başı abdominal ultrasonda kollabe vena kavayı hipovolemi için patognomonik olarak niteler. [[K7 s. 2416]] Ekip ısıtılmış sıvıyı pompa veya hızlı infüzyon cihazıyla verirken ek damar yolu açılabilir. [[K7 s. 2416]] Kan ürünleri hazır olana dek %5 albümin veya Ringer laktat kullanılabilir, <a href="#/dersler/klinik/25c">masif transfüzyon protokolü</a> etkinleştirilir. [[K7 s. 2416]]</li></ul>
<div class="rs02c-kartlar"><div class="card"><h3>Tansiyon pnömotoraks</h3><p>Plevrada pozitif basınçlı hava inspiratuvar tepe basıncını artırır, venöz dönüşte azalma hipotansiyon ve taşikardiyle, atelektazi hipoksiyle birliktedir. [[K7 s. 2417]] Boyun venlerinde dolgunluk, iki yanda farklı solunum sesleri, trakeada deviasyon ve mediastenin karşı tarafa kayması aranır. [[K7 s. 2417]]</p></div>
<div class="card"><h3>Perikardiyal tamponad</h3><p>Perikart içeriği kalbi sıkıştırır, nabız basıncı daralır ve inspirasyonda sistolik basınç >10 mmHg düşebilir (pulsus paradoksus). [[K7 s. 2417]] Santral venöz basınç artışı ve boyun venlerinde dolgunluk, derinden gelen kalp sesleri, taşikardi, hipotansiyon ve santral venöz, atriyal ve ventrikül diyastol sonu basınçlarında eşitlenme aranır. [[K7 s. 2417]] Hipovolemi bu bulguları maskeleyebilir. [[K7 s. 2417]]</p></div></div>
<p>Her iki tanıda yatak başı ultrason kullanılabilir, kompresyonlar kesilmemelidir. [[K7 s. 2417]] Sıvı ve doğru dış kompresyonlara rağmen karotis veya femoral nabız yetersizse, travmada dış kompresyon çoğu kez etkisiz olduğundan gecikmeden acil torakotomi yapılır. [[K7 s. 2417]]</p>
<ul><li><b>Torakotominin amaçları.</b> Torasik aortayı klemplemek, tansiyon pnömotoraksı veya tamponadı gidermek, intratorasik kanamayı saptamak ve açık göğüs kompresyonu yapmaktır. [[K7 s. 2417]]</li>
<li><b>Yanıt ve hasta seçimi.</b> Aort klempi beyin ve miyokart perfüzyonunu artırır, diyafram altındaki kanamayı azaltır. [[K7 s. 2417]] Klempe yanıtsızlık ölümün güçlü bir göstergesidir, hastaneye yaşam belirtisi olmadan gelenlerin yaklaşık %2’si taburcu olabilir. [[K7 s. 2417]]</li>
<li><b>Giysiyi indirme.</b> Hemodinamik değerler düzeldikten sonra kademeli indirin. [[K7 s. 2418]] Bu sırada belirgin hipotansiyon ve iskemik dokuların reperfüzyonuna bağlı metabolik asidoz gelişebilir. [[K7 s. 2418]]</li></ul></section>
<section class="wrap blk ders-sec" id="rs02c-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="rs02c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs02c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs02c-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs02c-p2"><h2>Part II · SOE 4 · Resüsitasyon ve acil tıp</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Toraks ve karın yaralanması olan entübe genç hastada sinüs ritmi 128/dk, kan basıncı ölçülemiyor. [[K7 s. 2416]] İlk dakikada ekibinizi nasıl yönlendirirsiniz? Sıvı ve kompresyona yanıt alamazsanız hangi nedenleri ayırırsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Perfüzyon yetersizliğini tanıyın, göğüs kompresyonlarını başlatın. [[K7 s. 2416]]</li><li>Tüp yerini oskültasyon ve varsa dalga biçimli kapnografiyle doğrulayın, %100 oksijen verin. [[K7 s. 2416]]</li><li>Nabız yoksa NEA dalını izleyin, 1 mg IV adrenalin verin. [[K7 s. 2408]] [[K7 s. 2416]]</li><li>Kan kaybını öne alın, ekibe hızlı ısıtılmış sıvı ve masif transfüzyon görevlerini dağıtın. [[K7 s. 2416]]</li><li>Obstrüktif nedenleri muayene ve kompresyonu aksatmayan ultrasonla ayırın. [[K7 s. 2417]]</li><li>Yeterli santral nabız elde edilemezse bu vakada acil torakotominin amaçlarını açıklayın. [[K7 s. 2417]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Nabızsız sinüs ritminden başlayarak hipovolemi, tamponad ve tansiyon pnömotoraks dallarını çizin, her birine olgudaki ayırt edici bulguyu ekleyin. [[K7 s. 2416–2417]]</div>
<div class="note plain"><b>Ek sorular.</b> Hipovolemi tamponad muayenesini nasıl etkiler? [[K7 s. 2417]] Antişok giysisini ne zaman indirirsiniz? [[K7 s. 2418]] ROSC sağlanırsa komut alma durumu bakımı nasıl değiştirir? [[K7 s. 2415]]</div></section>
<section class="wrap blk ders-sec" id="rs02c-ozet"><h2>Özet</h2><ul class="ozet">
<li>NEA’da ritim görünse de nabız yoktur, KPR ve adrenalinle birlikte geri döndürülebilir nedeni arayın. [[K7 s. 2408]]</li>
<li>Nabızlı ritimde hızın klinik bozulmayı açıklayıp açıklamadığına bakın. [[K7 s. 2412–2413]]</li>
<li>Her R dalgası işaretlenmeli, tekrarlanan kardiyoversiyonda sync yeniden etkinleştirilmelidir. [[K7 s. 2406–2407]]</li>
<li>ROSC sonrası ventilasyonu ve basıncı hedefleyin, kardiyak girişim ve sıcaklık yönetimini birlikte değerlendirin. [[K7 s. 2415]]</li>
<li>Travmatik arrestte kan kaybı, tamponad ve tansiyon pnömotoraksı kompresyonlar sürerken araştırın. [[K7 s. 2416–2417]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="02c"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/resus/02b">← Defibrilasyon ve resüsitasyon ilaçları</a><a href="#/dersler/resus">İçindekiler →</a></nav></section>`
};
