VERI.sorular = VERI.sorular || {};
VERI.sorular['kl24b-1'] = {
  no: 1, kok: 'Profilaksi ve cerrahi stres', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 2103–2105]]',
  onermeler: [
    {t:'İntravenöz profilaktik antibiyotiğin ilk dozu cilt insizyonunu izleyen saatte verilir.', d:false, n:'İlk doz, insizyondan önceki bir saat içinde verilir. [[K7 s. 2103]]'},
    {t:'Cerrahi streste periferik glukoz alımı azalabilir.', d:true, n:'Geçici insülin direncinde periferik alım azalırken endojen glukoz üretimi artar. [[K7 s. 2104]]'},
    {t:'Nöroaksiyel blok planlandığında antitrombotik ilacın zamanı epidural hematom riski açısından önemlidir.', d:true, n:'Antitrombotik uygulaması ile nöroaksiyel girişimin zamanlaması birlikte planlanır. [[K7 s. 2103]]'},
    {t:'Lomber epidural abdominal insizyonu genellikle yeterli segmental analjeziyle örter.', d:false, n:'Abdominal insizyonda lomber epiduralin segmental kapsamı sıklıkla yetersiz kalır. [[K7 s. 2105]]'},
    {t:'Minimal invaziv cerrahiye epidural eklemek hastanede kalışı düzenli olarak kısaltır.', d:false, n:'Bu ortamda yarar belirsizdir ve bazı hastalarda yatış uzayabilir. [[K7 s. 2105]]'}
  ]
};
VERI.sorular['kl24b-2'] = {
  no: 2, kok: 'Analjezi seçimi ve derlenme', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 2106–2112]]',
  onermeler: [
    {t:'Epidural lokal anestezik ve düşük doz opioid, hareketle ağrıda sistemik opioidlerden daha iyi analjezi sağlar.', d:true, n:'Üstünlük hem istirahatte hem hareket sırasında bildirilmiştir. [[K7 s. 2106]]'},
    {t:'Kolorektal cerrahide spinal analjezi, sistemik opioide göre inflamatuvar yanıtı da azaltmıştır.', d:false, n:'Karşılaştırmada kortizol ve glukoz daha düşükken inflamatuvar yanıt benzer bulunmuştur. [[K7 s. 2109]]'},
    {t:'İntravenöz lidokain antihiperaljezik özellik taşır.', d:true, n:'Kitap analjezik, antihiperaljezik ve antiinflamatuvar etkiler bildirir. [[K7 s. 2109]]'},
    {t:'Belirgin ağrı beklenen girişimlerde intraoperatif remifentanil akut opioid toleransıyla ilişkilidir.', d:true, n:'Bu hastalarda hiperaljezi ve ameliyat sonrası analjezik gereksiniminde artış da bildirilmiştir. [[K7 s. 2111]]'},
    {t:'Deksmedetomidinle opioid ikamesini inceleyen çok merkezli çalışma güvenlik sorunu olmadan tamamlanmıştır.', d:false, n:'Deksmedetomidin kolundaki güvenlik kaygıları çalışmanın erken durdurulmasına yol açmıştır. [[K7 s. 2111–2112]]'}
  ]
};
VERI.sorular['kl24b-3'] = {
  no: 3, kok: 'Doku oksijenlenmesi ve hedefe yönelik sıvı tedavisi', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 2112–2115]]',
  onermeler: [
    {t:'Çekirdek sıcaklığının 1,9 °C düşmesi yara enfeksiyonu sıklığını üç katına çıkarır.', d:true, n:'Kitap bu artışı cerrahi yara enfeksiyonu için bildirir. [[K7 s. 2112]]'},
    {t:'RELIEF çalışmasında akut böbrek hasarı liberal kolda daha sık görülmüştür.', d:false, n:'Akut böbrek hasarı kısıtlayıcı sıvı alanlarda daha sıktır. [[K7 s. 2113]]'},
    {t:'Atım hacmi değişkenliği hedefe yönelik tedavide izlenebilen ölçütlerdendir.', d:true, n:'Atım hacmi ve nabız basıncı değişkenlikleri hemodinamik değerlendirmeye katılabilir. [[K7 s. 2114]]'},
    {t:'Kitabın replasman tablosunda açık abdomende hissedilmeyen kayıp 1 mL/kg/sa olarak verilir.', d:true, n:'Bu kayıp açık abdomende 1, kapalı abdomende 0,5 mL/kg/sa dengeli kristalloide karşılık gelir. [[K7 s. 2115]]'},
    {t:'Erken mobilizasyon periferik dokuların oksijenlenmesini iyileştirir.', d:true, n:'Yatak istirahatinden kaçınma santral ve periferik oksijenlenmeyi iyileştirir, derin ven trombozu riskini de azaltabilir. [[K7 s. 2113]]'}
  ]
};

// Şekiller bu açıklamaları seçimle gösterir. Şekil yüklenirken metin de okunabilir.
const KL24B_YOLLAR = {
  zaman: [
    {ad:'Kolorektal hazırlık', yol:['Mekanik bağırsak hazırlığı','Ameliyattan 24 saat önce','Oral antibiyotik'], metin:'Büyük ulusal veri tabanlarında, kolorektal cerrahiden 24 saat önce oral antibiyotik alan ve mekanik bağırsak hazırlığı yapılan hastalarda cerrahi alan enfeksiyonu daha azdı. [[K7 s. 2103]] Karşılaştırma grupları yalnız mekanik hazırlık yapılanlar ve mekanik hazırlık yapılmayanlardı. [[K7 s. 2103]]'},
    {ad:'İnsizyon', yol:['Cilt insizyonu planı','Önceki 1 saat içinde','İntravenöz antibiyotik'], metin:'Uygun antibiyotiği seçip cilt insizyonundan önceki bir saat içinde intravenöz vermek cerrahi alan enfeksiyonu riskini azaltır. [[K7 s. 2103]]'},
    {ad:'Uzayan cerrahi', yol:['Süre ve tahmini kan kaybı','Plazma yarı ömrünü değerlendir','Gerekirse dozu yinele'], metin:'Uzun girişimde yeterli doku derişimini sürdürmek için tekrar dozunu antibiyotiğin plazma yarı ömrüne ve tahmini kan kaybına göre zamanlayın. [[K7 s. 2103]]'},
    {ad:'Kesme zamanı', yol:['Ameliyat sonu','Genellikle 24 saat içinde kes','Kardiyotorasikte 48 saate kadar'], metin:'Cerrahi alan profilaksisi ameliyattan sonraki 24 saat içinde sonlandırılır. [[K7 s. 2103]] Kitabın aktardığı kılavuzlarda kardiyotorasik hastalarda süre ameliyattan sonra 48 saate uzayabilir. [[K7 s. 2103]]'}
  ],
  stres: [
    {ad:'Metabolik yanıt', yol:['İnsizyon ve invaziv işlem','Geçici insülin direnci','Periferik glukoz alımı azalır'], metin:'İnsizyondan sonraki invaziv işlemler de nöroendokrin, metabolik, inflamatuvar ve immün yanıtları uyarır. [[K7 s. 2104]] Katabolizmaya, endojen glukoz üretiminde artış ve periferik alımda azalma ile tanınan geri dönüşlü insülin direnci eşlik edebilir. [[K7 s. 2104]]'},
    {ad:'Cerrahi yaklaşım', yol:['Daha az invaziv girişim','Daha hafif cerrahi stres','Daha az cerrahi komplikasyon'], metin:'Aynı girişim açık yöntemle karşılaştırıldığında laparoskopide özellikle cerrahi alan enfeksiyonları daha seyrektir. [[K7 s. 2104]] Laparoskopi sonrasında ağrı daha az, solunum işlevi daha iyi ve ileri yaştaki hastalarda morbidite daha düşüktür. [[K7 s. 2104]]'},
    {ad:'Nöral blok', yol:['Spinal veya epidural lokal anestezik','Nosiseptif iletinin kesilmesi','Stres yanıtının hafiflemesi'], metin:'Nöroaksiyel lokal anestezikler cerrahi nosiseptif uyarıyı bloke ederek metabolik, inflamatuvar ve nöroendokrin yanıtı hafifletir. [[K7 s. 2105]]'}
  ],
  blok: [
    {ad:'Lidokain', yol:['İntratekal lokal anestezik','Lidokain 30–40 mg','Lipofilik opioid eklenebilir'], metin:'Spinal anestezide küçük doz seçeneklerinden biri intratekal lidokain 30–40 mg’dır. [[K7 s. 2108]] Lipofilik intratekal opioid olarak fentanil 10–25 µg veya sufentanil 5–10 µg kullanılabilir. [[K7 s. 2109]]'},
    {ad:'Bupivakain', yol:['İntratekal lokal anestezik','Bupivakain 3–10 mg','Lipofilik opioid eklenebilir'], metin:'Küçük doz intratekal bupivakain için verilen aralık 3–10 mg’dır. [[K7 s. 2108]] Bu dozla intratekal fentanil 10–25 µg veya sufentanil 5–10 µg kullanıldığında motor blok sınırlanırken analjezi uzayabilir. [[K7 s. 2108–2109]]'},
    {ad:'Ropivakain', yol:['İntratekal lokal anestezik','Ropivakain 5–10 mg','Lipofilik opioid eklenebilir'], metin:'Diğer seçenek intratekal ropivakain 5–10 mg ile fentanil 10–25 µg veya sufentanil 5–10 µg kombinasyonudur. [[K7 s. 2108–2109]]'},
    {ad:'Periferik blok', yol:['Tek enjeksiyon veya sürekli infüzyon','Afferent nosiseptif iletim kesilir','Sistemik opioid gereksinimi azalır'], metin:'Lokal anestezikle periferik sinir bloğu sistemik opioid gereksinimini ve yan etkilerini azaltarak iyileşmeyi kolaylaştırır. [[K7 s. 2109]] İlaç, doz ve derişim seçilirken uzun motor blok nedeniyle mobilizasyon ve taburculuğun gecikmesinden kaçınılır. [[K7 s. 2109]]'}
  ],
  ilac: [
    {ad:'İV lidokain', yol:['Kolorektal cerrahi veya prostatektomi','Bolusu izleyen sürekli infüzyon','Opioid gereksiniminde azalma'], metin:'Kolorektal ve radikal retropubik prostat cerrahisinde intravenöz lidokain yeterli analjezi sağlarken opioid ve genel anestezik gereksinimini azaltır. [[K7 s. 2109]] Bağırsak işlevinin daha erken dönmesi ve taburculuğun hızlanması da bildirilmiştir. [[K7 s. 2109]]'},
    {ad:'β-bloker', yol:['Laringoskopi ve entübasyon','Sempatik yanıtın baskılanması','Hemodinamik stabilite'], metin:'β-blokerler laringoskopi ve entübasyonda sempatik yanıtı, cerrahi stres sırasında ise dolaşımdaki katekolamin artışını sınırlar. [[K7 s. 2110]] Riskli nonkardiyak cerrahi hastalarında kardiyovasküler olayları önleyebildikleri ve ameliyat ile uyanma sırasında hemodinamik stabiliteyi destekledikleri gösterilmiştir. [[K7 s. 2110]]'},
    {ad:'α₂-agonist', yol:['Klonidin veya deksmedetomidin','Anestezik ve analjezik etki','Hipotansiyon ve bradikardi riski'], metin:'Her iki α₂-agonist de anestezik ve analjezik etki gösterir ve her ikisiyle hipotansiyon ve bradikardi bildirilmiştir. [[K7 s. 2110]] Deksmedetomidinin hızlandırılmış iyileşme programındaki yeri sınırlı ölçüde incelenmiştir. [[K7 s. 2110]]'}
  ],
  derlenme: [
    {ad:'Bulantı riski', yol:['Ameliyat öncesi risk sınıflaması','Yüksek riskte propofol TİVA','Multimodal korunma'], metin:'Postoperatif bulantı ve kusma (PONV) riski yüksekse propofolle total intravenöz anestezi (TİVA) sıklıkla multimodal yaklaşımın parçasıdır. [[K7 s. 2111]]'},
    {ad:'Şiddetli ağrı beklentisi', yol:['İntraoperatif remifentanil','Hiperaljezi ve akut tolerans','Sonrasında daha çok analjezik'], metin:'Ameliyat sonrası şiddetli ağrı beklenen hastada remifentanil kullanımı opioide bağlı hiperaljezi, akut tolerans ve artan analjezik gereksinimiyle ilişkilendirilmiştir. [[K7 s. 2111]]'},
    {ad:'Opioid ikamesi', yol:['Nonkardiyak cerrahi','Deksmedetomidin infüzyonu','Bradikardi ve hipoksi'], metin:'Çok merkezli randomize çalışmada intraoperatif opioid yerine deksmedetomidin verilince PONV ve opioid tüketimi azaldı. [[K7 s. 2111–2112]] Buna karşılık bradikardi ve hipoksi riski arttı, derlenme ünitesinde kalış uzadı ve çalışma güvenlik kaygısıyla erken durduruldu. [[K7 s. 2111–2112]]'}
  ],
  doku: [
    {ad:'Isı kaybı', yol:['Çekirdek sıcaklığı düşer','Hücresel immün yanıt baskılanır','Yara enfeksiyonu riski artar'], metin:'Hipotermi sempatik deşarjı artırır ve hücresel bağışıklığı baskılar, böylece kardiyovasküler morbidite ve yara enfeksiyonu riski artar. [[K7 s. 2112]] Çekirdek sıcaklığında 1,9 °C düşüşle cerrahi yara enfeksiyonu üç katına çıkar. [[K7 s. 2112]]'},
    {ad:'Oksijen desteği', yol:['İnspiryum oksijeni > %60','Arteriyel ve deri altı O₂ artar','Rutin yüksek fraksiyon belirsiz'], metin:'Erken çalışmalarda ameliyat sırasında ve sonrasındaki 2 saat boyunca %60 üzerinde inspiryum oksijeni arteriyel ve deri altı oksijen basıncını artırdı. [[K7 s. 2112]] Bu çalışmalarda atelektazi veya hiperkapni artmadan yara enfeksiyonunun ve PONV’nin azalabileceği görüldü. [[K7 s. 2112]]'},
    {ad:'Mobilizasyon', yol:['Yatak istirahatini kısalt','Santral ve periferik oksijenlenme artar','Derin ven trombozu azalabilir'], metin:'Rejyonal teknikler damar direncini azaltır, periferik perfüzyonu ve oksijenlenmeyi iyileştirebilir, derin ven trombozu riskini düşürebilir. [[K7 s. 2112]] Erken mobilizasyon santral ve periferik oksijenlenmeyi iyileştirir ve tromboz riskini de azaltabilir. [[K7 s. 2113]]'}
  ],
  sivi: [
    {ad:'Kısıtlayıcı kol', yol:['RELIEF · izotonik kristalloid','≤5 mL/kg/sa','Akut böbrek hasarı daha sık'], metin:'Kitapta bu soruyu inceleyen en büyük çok merkezli randomize çalışma olarak aktarılan RELIEF’te, majör cerrahi geçiren hastalarda izotonik kristalloidlerle kısıtlayıcı tedavi (≤5 mL/kg/sa), daha liberal tedaviyle (8 mL/kg/sa) karşılaştırıldı. [[K7 s. 2113]] Akut böbrek hasarı kısıtlayıcı kolda daha sıktı. [[K7 s. 2113]]'},
    {ad:'Liberal kol', yol:['RELIEF · izotonik kristalloid','8 mL/kg/sa','24 saatte ağırlık artışı <2 kg'], metin:'Liberal kolda daha çok sıvı verildiği halde 24 saatte ağırlık artışı 2 kg’ın altında kaldı ve postoperatif sonuçlar daha kötü değildi. [[K7 s. 2113]]'},
    {ad:'Sıvı yüklenmesi', yol:['Özellikle fazla kristalloid','Doku oksijenlenmesinde azalma','Ödem ve iyileşmede gecikme'], metin:'Aşırı sıvı yükü çoğu kez 3–6 kg ağırlık artışına yol açar ve ameliyat sonrası mobilizasyonu güçleştirebilir. [[K7 s. 2113]] Bu gözlemi RELIEF’in liberal kolundaki ölçülmüş ağırlık değişimiyle karşılaştırın. [[K7 s. 2113]]'}
  ],
  kayip: [
    {ad:'Hissedilmeyen kayıp', yol:['Ekstrasellüler kayıp','İzotonik dengeli kristalloid','Kapalı 0,5 · açık 1 mL/kg/sa'], metin:'Kitabın ilk replasman tablosunda hissedilmeyen kayıp için kristalloid miktarı abdomen kapalıysa 0,5 mL/kg/sa, açıksa 1 mL/kg/sa olarak verilir. [[K7 s. 2115]]'},
    {ad:'İdrar çıkışı', yol:['Böbrekleri sağlıklı hasta','Ölçülen idrar miktarı','İzotonik dengeli kristalloid'], metin:'Tabloda sağlıklı böbrek için ilk yaklaşım, ölçülmüş idrar miktarını izotonik dengeli kristalloide esas almaktır. [[K7 s. 2115]]'},
    {ad:'Kan kaybı', yol:['Anlamlı intravasküler kayıp','Tahmini kan kaybı','Dengeli izoonkotik kolloid'], metin:'Kitap fizyolojik açıdan önemli kan kaybında sıklıkla izoonkotik kolloid kullanıldığını belirtir. [[K7 s. 2114]] İlk replasman tablosunda dengeli solüsyondaki kolloid miktarı tahmini kan kaybına göre belirlenir. [[K7 s. 2115]]'},
    {ad:'Ek ön yük açığı', yol:['Kalan ön yük açığı','Klinik değerlendirme','Kolloid miktarını uyarla'], metin:'Ek ön yük açığında kolloid miktarını klinik tahmin belirler. [[K7 s. 2115]] Kitap olanak varsa PiCCO veya özofageal Doppler gibi ileri monitörizasyonla değerlendirmeyi önerir. [[K7 s. 2115]]'}
  ]
};

const KL24B_BOLGELER = [
  {ad:'Toraks cerrahisi', metin:'Torakotomi, pektus onarımı ve torasik aort anevrizması onarımı için şekilde torakal bölgenin üst kısmı gösterilir. [[K7 s. 2108]]'},
  {ad:'Üst abdomen cerrahisi', metin:'Özofajektomi, gastrektomi, pankreatektomi ve karaciğer rezeksiyonu için torakal bölgenin orta kısmı işaretlenir. [[K7 s. 2108]]'},
  {ad:'Alt abdomen cerrahisi', metin:'Abdominal aort anevrizması onarımı, kolektomi, bağırsak rezeksiyonu ve abdominoperineal rezeksiyon için alt torakal bölge gösterilir. [[K7 s. 2108]]'}
];
const kl24bSekil = (ad, baslik) => {
  const metinler = KL24B_YOLLAR[ad] || KL24B_BOLGELER;
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl24b_${ad}">${metinler.map(m => `<p>${m.metin}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
};

const KL24B_NAV = [
  ['korunma','Profilaksi'], ['stres','Cerrahi stres'], ['epidural','Epidural'], ['spinal','Spinal ve periferik blok'],
  ['ilac','İV adjuvanlar'], ['derlenme','Anestezi ve PONV'], ['doku','Isı ve oksijen'], ['sivi','Sıvı dengesi'],
  ['hedef','Hedefe yönelik tedavi'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
const kl24bKartlar = satirlar => `<dl class="kl24b-kartlar">${satirlar.map(([ad,metin]) => `<div><dt>${ad}</dt><dd>${metin}</dd></div>`).join('')}</dl>`;

SAYFALAR['dersler/klinik/24b'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 24 · Ders 24b',
  baslik:'İntraoperatif ERAS stratejileri: stres yanıtı, rejyonal ve hedefe yönelik sıvı',
  lede:'Açık kolektomide hangi epidural bölgeyi seçersiniz? Aynı girişim laparoskopik yapıldığında ne değişir? Ameliyat bitiminde sıvı tedavinizi hangi bulgularla savunursunuz?',
  html:`<nav class="wrap ders-nav" aria-label="Bu derste">${KL24B_NAV.map(([id,ad],i) => `<button type="button" data-scroll="kl24b-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl24b-korunma"><h2>İnsizyondan önce hangi profilaksi gerekir?</h2>
<p class="intro">Antibiyotiğin zamanı insizyona, antitrombotik ilacın zamanı ise nöroaksiyel girişim planına bağlıdır. [[K7 s. 2103]]</p>
${kl24bSekil('zaman','Antibiyotik zaman çizelgesi')}
<h3>Nöroaksiyel girişim planlanıyorsa</h3><p>Antitrombotik profilaksi perioperatif venöz tromboemboliyi ve buna bağlı morbidite ile mortaliteyi azaltır. [[K7 s. 2103]] Pnömatik kompresyon cihazları ve antikoagülan ilaçlar yaygın kullanılan seçeneklerdir. [[K7 s. 2103]] Nöroaksiyel teknik uygulanacak hastada epidural hematom riskini azaltmak için antitrombotik ilacın zamanlaması özellikle önemlidir. [[K7 s. 2103]] Kitap, antikoagüle hastada rejyonal anestezi için ilaca özgü zamanlamayı nöroaksiyel anestezi bölümündeki uluslararası önerilere yönlendirir. [[K7 s. 2103]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-stres"><h2>Cerrahi uyarıdan insülin direncine</h2>
<p class="intro">Stres yanıtının büyüklüğü cerrahi uyarının şiddeti, hipotermi ve psikolojik stresle ilişkilidir. [[K7 s. 2104]]</p>
${kl24bSekil('stres','Cerrahi uyarıdan glukoz yanıtına giden yol')}
<div class="viz"><div class="viz-head"><h3>Açık laparotomi ve laparoskopik portlar</h3></div><div data-viz="kl24b_karin"></div><p class="viz-cap">Küçük port kesileri cerrahi doku travmasını ve stres yanıtını azaltır. [[K7 s. 2104]]</p></div>
<p>Stres yanıtı organ işlevini ve perioperatif sonuçları bozabilir. [[K7 s. 2104]] Normoterminin korunması, nöral blok ve girişimin invazivliğini azaltmak bu yanıtı sınırlayarak organ işlev bozukluğu ve komplikasyon riskini düşürmeyi amaçlar. [[K7 s. 2104]]</p>
<p>Minimal invaziv girişimlerin güvenliğine ilişkin veriler yeterli eğitim ve deneyime sahip cerrahların sonuçlarına dayanır. [[K7 s. 2104]] Laparoskopiyi iyileşme programına katmanın yararı uzun döneme de yansır. [[K7 s. 2104]] Robotik cerrahi, laparoskopide piyesin doğal açıklıktan çıkarılması, endoskopik girişimler ve minimal invaziv ortopedik cerrahi stresi azaltan diğer gelişmelerdir. [[K7 s. 2104]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-epidural"><h2>Epidural analjezi hangi insizyona uyar?</h2>
<p class="intro">Majör açık toraks ve abdomen cerrahisinde lokal anestezikle torakal epidural analjezi (TEA) önerilir. [[K7 s. 2105]]</p>
${kl24bSekil('omurga','Cerrahi alana göre epidural kateter bölgesi')}
<p>Açık cerrahide TEA etkili analjezi sağlar, mobilizasyon ve fizik tedaviyi kolaylaştırır, ileusun hem sıklığını hem şiddetini azaltır. [[K7 s. 2105]] Minimal invaziv cerrahide bu üstünlük daha belirsizdir ve epidural bazı hastalarda derlenmeyi geciktirip yatışı uzatabilir. [[K7 s. 2105]]</p>
<p>Abdominal insizyonda lomber epidural sıklıkla segmental olarak yetersiz kaldığından önerilmez. [[K7 s. 2105]] Üriner retansiyon kateter gereksinimini ve idrar yolu enfeksiyonu riskini artırır. [[K7 s. 2105]] Bacaklardaki duyu ve motor blok mobilizasyonu ve iyileşmeyi geciktirir, düşme riskini artırır. [[K7 s. 2105]]</p>
<h3>Programlarda hangi teknikler kullanılmış?</h3>
<p>Kartlarda girişim yolu, kullanılan seçenekler ve bildirilen hastanede kalış süresi birlikte verilmiştir. [[K7 s. 2106]] TAP, transversus abdominis plan bloğudur. [[K7 s. 2106]]</p>
${kl24bKartlar([
 ['Kolorektal rezeksiyon · 2–4 gün','Laparotomi veya laparoskopide TEA, intratekal analjezi, preperitoneal yara içine ropivakain infüzyonu, intraperitoneal lokal anestezik, İV lidokain veya TAP bloğu. [[K7 s. 2106]]'],
 ['Fıtık onarımı · 2–4 saat','Açık onarımda lokal infiltrasyon, ilioinguinal sinir bloğu veya TAP bloğu. [[K7 s. 2106]]'],
 ['Gastrektomi · 3–4 gün','Laparotomi veya laparoskopide TEA, yara içine lokal anestezik infüzyonu veya subkostal TAP bloğu. [[K7 s. 2106]]'],
 ['Toraks cerrahisi · 1–4 gün','Torakotomide TEA veya interkostal blok. [[K7 s. 2106]]'],
 ['Özofagus veya açık aort cerrahisi · 3–5 gün','Her iki girişimde laparotomi için TEA. [[K7 s. 2106]]'],
 ['Karaciğer cerrahisi · 4 gün','Laparotomide TEA, intratekal analjezi veya yara içine lokal anestezik infüzyonu. [[K7 s. 2106]]'],
 ['Pankreatikoduodenektomi · 5–8 gün','Laparotomi veya laparoskopide TEA, yara içine lokal anestezik infüzyonu veya TAP bloğu. [[K7 s. 2106]]'],
 ['Nefrektomi · 2–4 gün','Laparotomi veya laparoskopide TEA. [[K7 s. 2106]]'],
 ['Histerektomi · 1–2 gün','Laparotomi veya laparoskopide TAP bloğu. [[K7 s. 2106]]'],
 ['Radikal sistektomi · 5–7 gün','Laparotomide TEA veya yara içine lokal anestezik infüzyonu. [[K7 s. 2106]]'],
 ['Kalça veya diz artroplastisi · 1–3 gün','Açık girişimde sürekli periferik sinir bloğu (femoral ve siyatik) veya yüksek hacimli periartiküler infiltrasyon. [[K7 s. 2106]]']
])}
<h3>Torakal epidural infüzyonda bileşim neyi değiştirir?</h3>
<p>Düşük doz opioid ile lokal anesteziğin epidural yoldan birleşimi hem istirahatte hem harekette sistemik opioidden daha iyi analjezi sağlar. [[K7 s. 2106]] Sistemik opioid ve yan etkileri azalınca oral beslenme, mobilizasyon ve egzersiz daha erken başlayabilir, vücut kütlesi kaybı sınırlanır. [[K7 s. 2106]]</p>
${kl24bKartlar([
 ['Yalnız lokal anestezik','%0,125 bupivakainle bulantı-kusma, kaşıntı, sedasyon ve solunum depresyonu azalırken hipotansiyon ve motor blok artar. [[K7 s. 2107]]'],
 ['Düşük derişimli karışımlar','%0,1 veya %0,05 bupivakainin her biri hidromorfon 5–10 µg/mL veya fentanil 2–5 µg/mL ile eşleştirilebilir. [[K7 s. 2107]]'],
 ['Diğer karışım','%0,05 bupivakaine hidromorfon 20 µg/mL veya fentanil 5–10 µg/mL eklenebilir. [[K7 s. 2107]] Kitap bu üç kombine rejimin hepsinde hem hemodinamik hem opioide bağlı yan etkilerin azaldığını belirtir. [[K7 s. 2107]]'],
 ['Yalnız opioid','Hidromorfon 20–40 µg/mL ile hipotansiyon ve motor blok azalırken bulantı-kusma, kaşıntı, sedasyon ve solunum depresyonu artar. [[K7 s. 2107]]']
])}
<p>Epidural analjezi postoperatif hiperglisemik yanıtı hafifletir ve dışarıdan verilen glukozun kullanımını kolaylaştırır. [[K7 s. 2106]] Böylece insülin direnci sınırlanır, amino asit kaybı önlenir ve yağsız vücut kütlesi korunur. [[K7 s. 2106]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-spinal"><h2>Spinal ve periferik blokta hareketi korumak</h2>
<p class="intro">Hızlı iyileşmede, özellikle günübirlik cerrahide, spinal anestezinin uzun süren motor bloğu derlenmeyi geciktirebilir. [[K7 s. 2108–2109]]</p>
${kl24bSekil('blok','İntratekal kombinasyon ve periferik blok seçimi')}
<p>Hızlı iyileşmede küçük intratekal lokal anestezik dozuna lipofilik opioid eklemek motor bloğu sınırlarken analjezi süresini derlenmeyi geciktirmeden uzatabilir. [[K7 s. 2108–2109]] Çok kısa etkili intratekal 2-kloroprokain süreci daha da hızlandırabilir, ancak kitap bu kullanımı tartışmalı bulur. [[K7 s. 2109]]</p>
<p>Spinal opioidler bulantı, kaşıntı ve idrar retansiyonuna yol açabilir. [[K7 s. 2109]] Klonidin, taburculuğu geciktirebilen opioid yan etkilerinden kaçınmak için bir seçenektir. [[K7 s. 2109]] Lokal anesteziğe intratekal klonidin eklenmesi etkili analjezi sağlarken intratekal morfinden daha az idrar retansiyonuna yol açmıştır. [[K7 s. 2109]]</p>
<p>Kolorektal cerrahide spinal lokal anestezik ve morfin alanlarda sistemik opioid alanlara göre kortizol ve glukoz daha düşük, inflamatuvar yanıt ise benzer bulunmuştur. [[K7 s. 2109]] Hızlandırılmış kalp cerrahisinde rejyonal tekniklerin güvenlik ve etkinliği için sonuçlar çelişkilidir ve ek çalışma gerekir. [[K7 s. 2109]]</p>
<p>İlaçların etki mekanizmasını <a href="#/dersler/farmakoloji/11a">lokal anestezikler dersinde</a> inceleyin.</p></section>

<section class="wrap blk ders-sec" id="kl24b-ilac"><h2>İntravenöz lidokain ve adrenerjik adjuvanlar</h2>
<p class="intro">Sistemik adjuvan seçerken analjezik yarar, kanıtın hangi ameliyattan geldiği ve dolaşıma etkisi birlikte değerlendirilir. [[K7 s. 2109–2110]]</p>
${kl24bSekil('ilac','Lidokain dozu ve adrenerjik sinaps')}
${kl24bKartlar([
 ['İV lidokain · yükleme ve idame','Kitaptaki bolus 100 mg veya 1,5–2 mg/kg, ardından sürekli İV infüzyon 1,5–3 mg/kg/sa veya 2–3 mg/dk’dır. [[K7 s. 2109]] Analjezik, antihiperaljezik ve antiinflamatuvar etkileri vardır. [[K7 s. 2109]] Kısa bir infüzyon da yarar sağlayabilir, ancak işleme göre en etkili doz ve süre belirlenmemiştir. [[K7 s. 2110]] Bazı durumlarda rejyonal bloğun yerini alabileceği görüşü ERAS programlarında doğrulanmayı bekler. [[K7 s. 2109–2110]]'],
 ['β-blokaj · metabolizma ve analjezi','Adrenerjik uyarı azalınca enerji gereksiniminin düşmesi antikatabolik etkiyi açıklayabilir. [[K7 s. 2110]] Kritik hastalarda parenteral beslenmeyle birlikte β-blokaj altında pozitif protein dengesi bildirilmiştir. [[K7 s. 2110]] İV esmolol volatil anestezik gereksinimini ve minimum alveoler konsantrasyonu azaltır. [[K7 s. 2110]] Postoperatif ağrı şiddeti, opioid tüketimi ve PONV de azalabilir, ancak ERAS içinde adjuvan analjezik rolü kesinleşmemiştir. [[K7 s. 2110]]'],
 ['β-blokaj · başlama kararı','Kardiyak olayları önleme amacıyla perioperatif dönemde yeni β-bloker başlanmamalıdır, çünkü bu strateji mortalite ve inme riskini artırır. [[K7 s. 2110]]'],
 ['Klonidin · blok süresi','Postoperatif ağrı, opioid tüketimi ve opioide bağlı yan etkiler azalır, nöroaksiyel ve periferik lokal anestezik blok uzar. [[K7 s. 2110]] Hızlandırılmış kardiyovasküler cerrahide spinal morfinle klonidin, ekstübasyona kadar geçen süreyi kısaltır, etkili analjezi sağlar ve derlenme kalitesini artırır. [[K7 s. 2110]]']
])}</section>

<section class="wrap blk ders-sec" id="kl24b-derlenme"><h2>Kısa etkili ajanlar ve bulantının önlenmesi</h2>
<p class="intro">Erken beslenmeyi ve derlenmeyi geciktiren PONV için riski ameliyattan önce sınıflandırmak, girişim türünden bağımsız olarak koruyucu strateji seçmeyi kolaylaştırır. [[K7 s. 2113]]</p>
${kl24bSekil('derlenme','Ajanın kazancı ve bedeli')}
<p>İntravenöz propofol çoğu girişimde derin sedasyon ve genel anestezi indüksiyonu için tercih edilir. [[K7 s. 2111]] Desfluran ve sevofluran diğer volatil ajanlara göre uyanmayı ve derlenme ünitesinde kalışı kısaltabilir, buna bağlı maliyeti azaltabilir. [[K7 s. 2111]] Bispektral indeksle (BIS) derin genel anesteziden kaçınmanın postoperatif deliryum ve bilişsel işlev bozukluğunu azalttığına ilişkin kanıt tartışmalıdır. [[K7 s. 2111]]</p>
<p>Azot protoksit hızlı kinetiği, düşük maliyeti ve anestezik-analjezik gereksinimini azaltması nedeniyle diğer inhalasyon ajanlarına eklenebilir. [[K7 s. 2111]] Bağırsak distansiyonu laparoskopik görüşü bozabilir ve PONV riski artabilir, bu yüzden son otuz yılda rutin kullanımı azalmıştır. [[K7 s. 2111]]</p>
<p>Fentanil, alfentanil ve remifentanil, propofol veya inhalasyon ajanlarıyla ve rejyonal ya da lokal tekniklerle birlikte kullanılabilir. [[K7 s. 2111]] Multimodal analjezide perioperatif sürecin her evresinde opioid gereksinimini azaltmak yan etkileri sınırlayıp derlenmeyi iyileştirmeyi amaçlar. [[K7 s. 2111]]</p>
<p>Opioidsiz anestezi opioid temelli anesteziyle karşılaştırıldığında PONV’yi ve postoperatif opioid kullanımını azaltmıştır. [[K7 s. 2111]] Bu yaklaşım PONV, uyku apnesi veya solunum depresyonu riski yüksek kişilerde düşünülebilir. [[K7 s. 2111]] PONV’nin önlenmesine ve tedavisine ilişkin uzlaşı kılavuzları vardır. [[K7 s. 2113]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-doku"><h2>Normotermi ve doku oksijenlenmesi</h2>
<p class="intro">Anesteziklerin termoregülasyonu baskılaması, serin ameliyathane ve girişim sırasındaki ısı kaybı tüm cerrahi hastalarında hipotermiye yol açabilir. [[K7 s. 2112]]</p>
${kl24bSekil('doku','Isı, oksijen ve damar çapının yara dokusuna etkisi')}
<p>Hipotermi riski girişimin süresi ve kapsamıyla artar. [[K7 s. 2112]] Kanama ve transfüzyon gereksinimi artabilir, birçok anesteziğin metabolizması yavaşladığından derlenme belirgin biçimde uzayabilir. [[K7 s. 2112]]</p>
<p>Cerrahi stresin akciğer işlevini bozması arteriyel hipoksemiye, periferik vazokonstriksiyon ise yerel doku hipoksisine yol açar. [[K7 s. 2112]] Perioperatif hipoksi kardiyovasküler ve serebral komplikasyonları artırabildiği için önlenmelidir. [[K7 s. 2112]]</p>
<p>Oksijen desteğiyle bazı klinik sonuçlar iyileşebilse de rutin yüksek inspiryum oksijen fraksiyonunu önermek için kanıt yeterli değildir. [[K7 s. 2112]] Kitapta aktarılan meta-analiz mortalitede %20 artış olasılığını dışlayamamıştır. [[K7 s. 2112]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-sivi"><h2>Ne kadar sıvı? RELIEF çalışmasını okumak</h2>
<p class="intro">Majör cerrahide hem aşırı kısıtlayıcı hem aşırı liberal sıvı uygulaması daha sık postoperatif komplikasyonla ilişkilidir. [[K7 s. 2113]]</p>
${kl24bSekil('sivi','RELIEF kollarında verilen kristalloid hacmi')}
<p>Gözlemsel çalışmalarda uygulayıcılar arasında büyük fark vardır. [[K7 s. 2113]] Dikkat çoğunlukla hipovolemiye yönelir, oysa aşırı sıvı ve sonuçları ameliyathanede daha zor fark edilir ve muhtemelen daha sıktır. [[K7 s. 2113]]</p>
<ul><li><b>Akciğer.</b> Özellikle kristalloid yükü pulmoner ödem ve pnömoniyle ilişkilidir. [[K7 s. 2113]]</li>
<li><b>Yara ve bağırsak.</b> Azalmış doku oksijenlenmesi, anastomoz kaçağı, yara enfeksiyonu, postoperatif ileus ve uzamış yatış bildirilmiştir. [[K7 s. 2113]]</li></ul>
<p>RELIEF sonuçlarına dayanarak kitap, majör nonkardiyak cerrahide izotonik dengeli kristalloidlerle ameliyat sonunda 1–2 L pozitif dengeyi hedefler. [[K7 s. 2113]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-hedef"><h2>Hedefe yönelik sıvı ve hemodinamik tedavi</h2>
<p class="intro">Yüksek cerrahi riskte kitap, hem hipovolemiden hem de sıvı fazlasından kaçınmak için hemodinamik ölçümlere göre uyarlanan sıvı tedavisini öne çıkarır. [[K7 s. 2114]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Kayıp</th><th>İlk seçenek</th><th>Miktar</th></tr></thead><tbody>
<tr><td>Hissedilmeyen (ekstrasellüler)</td><td>İzotonik dengeli kristalloid</td><td>Abdomen kapalı 0,5 mL/kg/sa, açık 1 mL/kg/sa [[K7 s. 2115]]</td></tr>
<tr><td>İdrar (sağlıklı böbrek)</td><td>İzotonik dengeli kristalloid</td><td>Ölçülen idrar miktarı kadar [[K7 s. 2115]]</td></tr>
<tr><td>Kan kaybı</td><td>Dengeli izoonkotik kolloid</td><td>Tahmini kan kaybına göre [[K7 s. 2115]]</td></tr>
<tr><td>Ek ön yük açığı</td><td>Dengeli izoonkotik kolloid</td><td>Klinik tahmin; olanak varsa PiCCO ya da özofageal Doppler [[K7 s. 2115]]</td></tr>
</tbody></table></div>
${kl24bSekil('kayip','Sıvı kompartımanlarında kayıp ve replasman')}
<div class="viz"><div class="viz-head"><h3>Özofageal Doppler ile akım izlemi</h3></div><div data-viz="kl24b_doppler"></div><p class="viz-cap">Özofageal Doppler, hedefe yönelik sıvı yönetiminde kullanılan noninvaziv yöntemlerden biridir. [[K7 s. 2114]]</p></div>
<p>Kalp hızı, kan basıncı, atım hacmi, nabız basıncı değişkenliği ve atım hacmi değişkenliği değerlendirmeye girer. [[K7 s. 2114]] Arter basınç dalgasının nabız kontur analizi, transözofageal ekokardiyografi ve özofageal Doppler gibi noninvaziv kalp debisi yöntemleri bu ölçümleri sağlar. [[K7 s. 2114]]</p>
<p>Ekstrasellüler kayıplar için izotonik dengeli kristalloid seçilirken klinik açıdan önemli kan kaybı ayrı değerlendirilir. [[K7 s. 2114–2115]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
${[1,2,3].map(i => `<div class="viz"><div data-viz="mtf" data-q="kl24b-${i}"></div></div>`).join('')}</section>
<section class="wrap blk ders-sec" id="kl24b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açık kolektomi</h3><p>Bir açık kolektomi için ERAS planınızı sunmanız isteniyor. İnsizyon öncesinde neyi zamanlar, hangi epidural bölgeyi seçer ve sıvı tedavisini nasıl izlersiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>İV antibiyotiği insizyondan önceki saat içinde verin ve antitrombotik ilacın zamanını nöroaksiyel girişimle uyumlu planlayın. [[K7 s. 2103]]</li>
<li>Kolektomi için alt torakal epidural bölgeyi gösterin. [[K7 s. 2108]] Açık cerrahide analjezi, mobilizasyon ve ileus açısından beklenen yararı açıklayın. [[K7 s. 2105]]</li>
<li>Motor blok, idrar retansiyonu ve sistemik opioid yan etkilerinin derlenme üzerindeki etkilerini tartışın. [[K7 s. 2105–2106]]</li>
<li>Isı kaybını ve PONV riskini değerlendirin. [[K7 s. 2112–2113]] Hemodinamik ölçümleri ve kayıp türünü kullanarak replasmanı yönlendirin. [[K7 s. 2114–2115]]</li></ol>
<p class="note"><b>Çizin/Anlatın.</b> Ekstrasellüler ve intravasküler kayıpları iki dala ayırın, her dalda sıvıyı ve miktarı belirleyen ölçümü gösterin. [[K7 s. 2115]]</p>
<p><b>Ek sorular.</b> Aynı ameliyat laparoskopik yapılsa epiduralin beklenen yararı nasıl değişirdi? [[K7 s. 2105]] RELIEF’te hangi sonlanım aşırı kısıtlamaya karşı uyarır? [[K7 s. 2113]] Yüksek oksijen fraksiyonunu neden rutin seçmezsiniz? [[K7 s. 2112]]</p></section>
<section class="wrap blk ders-sec" id="kl24b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Nöral blok, normotermi ve daha az invaziv cerrahi stres yanıtını hafifletir. [[K7 s. 2104–2105]]</li>
<li>Açık abdominal cerrahide epidural bölgeyi insizyona uydurmak analjeziyi ve erken hareketi destekler. [[K7 s. 2105–2108]]</li>
<li>Opioidi azaltırken yerine seçilen ilacın solunum ve dolaşım üzerindeki sonuçlarını da hesaba katın. [[K7 s. 2111–2112]]</li>
<li>Majör nonkardiyak cerrahide kitabın hedefi ameliyat sonunda 1–2 L pozitif dengedir. [[K7 s. 2113]] Yüksek riskte sıvıyı hemodinamik yanıt ve kaybın niteliğine göre seçin. [[K7 s. 2114–2115]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="24b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/24a">← ERAS'ın gelişimi ve preoperatif optimizasyon</a><a href="#/dersler/klinik/24c">Sonraki: Postoperatif multimodal analjezi, ileus önleme ve ERAS uygulaması →</a></nav></section>`
};
