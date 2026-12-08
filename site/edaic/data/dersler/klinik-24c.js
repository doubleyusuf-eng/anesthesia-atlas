VERI.sorular = VERI.sorular || {};

const KL24C = {
  derlenme: [
    ['Hipotermik hasta', 'Isı kaybı', 'Oksijen tüketimi artar', 'Titremenin başlıca nedeni perioperatif hipotermidir, ancak ısı düzenlenmesinden bağımsız mekanizmalar da rol oynayabilir. [[K7 s. 2115]] Titremeyi önlemek için öncelikle ısı kaybını sınırlayın. [[K7 s. 2116]]'],
    ['Yaşlı hasta', 'Isı düzenleme zayıflar', 'Titreme seyrekleşir', 'Yaş ilerledikçe termoregülasyonun etkinliği azalır ve titreme daha seyrek görülür. [[K7 s. 2116]] Titreme geliştiğinde kardiyovasküler morbidite özellikle yaşlı hastada önem kazanır. [[K7 s. 2115–2116]]'],
    ['Hipoksi', 'Hipoksinin doğrudan etkisi', 'Titreme baskılanabilir', 'Hipoksi titremeyi doğrudan baskılayabilir. [[K7 s. 2116]] Bu nedenle hipoksik hastalarda titreme seyrektir. [[K7 s. 2116]]']
  ],
  ilac: [
    ['NSAİİ', 'Sistemik opioide NSAİİ ekle', 'Opioid gereksinimi azalır', 'Nonsteroid antiinflamatuvar ilaç (NSAİİ) eklendiğinde ağrı şiddeti azalır ve daha az opioid gerekir. [[K7 s. 2116]] Bulantı ve kusma, sedasyon ve idrar retansiyonu da azalır. [[K7 s. 2116]]'],
    ['Parasetamol', 'Parasetamol ile rejyonal analjezi', 'Ek ağrı için NSAİİ seçeneği', 'Parasetamolün rejyonal anestezi ve analjeziyle düzenli kullanılması, NSAİİ’yi yalnız araya giren ağrı için saklamayı sağlayabilir. [[K7 s. 2117]] Böylece NSAİİ yan etkilerine maruziyet sınırlanabilir. [[K7 s. 2117]]'],
    ['Kronik opioid', 'Düşük doz ketamin', 'Opioid tüketimi azalabilir', 'Perioperatif düşük doz ketamin bolusu veya infüzyonu ağrı, opioid tüketimi ve PONV’de belirgin azalmayla ilişkilidir. [[K7 s. 2117–2118]] Özellikle kronik opioid kullanan hastalar yarar görebilir. [[K7 s. 2118]]'],
    ['Oral yola geçiş', 'Parenteral opioid gerekirse', 'Hasta kontrollü analjezi', 'Oral analjeziye geçerken parenteral opioidler sık kullanılır. [[K7 s. 2118]] Hasta kontrollü analjezi (PCA), hemşirenin istek üzerine verdiği parenteral opioide göre ağrıyı daha iyi giderir, memnuniyeti artırır ve opioid yan etkilerini azaltır. [[K7 s. 2118]]']
  ],
  pca: [
    ['Ketamin', 'İstem dozu 1 mg', 'Kilit süresi 7 dakika', 'Kitabın tablosunda postoperatif ketamin PCA uygulaması miligram cinsinden verilir. [[K7 s. 2119]] Bu örnekte bir istemle verilen miktar 1 mg, kilit süresi 7 dakikadır. [[K7 s. 2119]] Sedasyon düzeyine ek olarak nistagmus, halüsinasyon ve kardiyovasküler etkiler izlenir. [[K7 s. 2119]]'],
    ['Klonidin', 'İstem dozu 20 µg', 'Kilit süresi 5 dakika', 'Klonidin için postoperatif hasta kontrollü uygulama, ameliyattan önceki oral uygulamadan ayrı bir seçenektir. [[K7 s. 2119]] Tablodaki PCA örneğinde istem başına 20 µg verilir ve kilit süresi 5 dakikadır. [[K7 s. 2119]]'],
    ['Deksmedetomidin', 'İstem dozu 5 µg', 'Kilit süresi 5 dakika', 'Deksmedetomidin için verilen postoperatif PCA örneğinde istem dozu 5 µg ve kilit süresi 5 dakikadır. [[K7 s. 2119]] Bu değerler aynı tabloda kilogram başına ifade edilen IV yükleme dozu ve saatlik infüzyon hızından ayrı okunur. [[K7 s. 2119]]']
  ],
  blok: [
    ['Açık cerrahi', 'Açık toraks veya karın cerrahisi', 'Torakal epidural', 'Sistemik opioidle karşılaştırıldığında torakal epidural hem istirahatte hem hareket sırasında daha iyi analjezi sağlar. [[K7 s. 2120]] Bu yarar ağırlıklı olarak açık karın ve toraks ameliyatlarında gösterilmiştir. [[K7 s. 2120]]'],
    ['Minimal invaziv', 'Minimal invaziv toraks veya karın', 'Epiduralin yararı belirsiz', 'Minimal invaziv abdominal ve torasik cerrahide aynı üstünlük gösterilmemiştir. [[K7 s. 2120]] Bazı çalışmalarda epidural uygulaması hastanede derlenme süresini uzatmış olabilir. [[K7 s. 2120]]'],
    ['Epidural kontrendike', 'Açık abdominal cerrahi', 'Yara yerine infüzyon', 'Epidural uygulanamayan açık abdominal cerrahi hastasında yara yerine lokal anestezik infüzyonu ağrı kontrolünü iyileştirip opioid gereksinimini azaltabilir. [[K7 s. 2121]]'],
    ['Ortopedi', 'Günübirlik veya yatan hasta', 'Periferik sinir bloğu', 'Hızlandırılmış ortopedik bakımda tek enjeksiyon ya da sürekli periferik blok derlenmeyi hızlandırabilir, analjeziyi ve hasta memnuniyetini artırabilir. [[K7 s. 2120]] Bazı girişimlerde birden çok siniri bloke etmek tek sinir bloğundan daha iyi analjezi sağlar. [[K7 s. 2120]]']
  ],
  hareket: [
    ['Oturma', 'Ameliyat günü öğleden sonra veya akşam', 'Sandalyede oturma', 'İlk hedefi servisteki hasta ve ekiple paylaşın: ameliyat gününün öğleden sonrasında veya akşamında hasta yatağın yanındaki rahat sandalyede oturmaya teşvik edilir. [[K7 s. 2122]]'],
    ['Yürüme', 'Aynı gün veya ertesi gün', 'Yürüyüşe başlama', 'Ağrı kontrolünü, hastanın yürümesi ve fizyoterapiye katılması sırasında değerlendirin. [[K7 s. 2122]] Bacak güçsüzlüğü veya sersemlik gibi yan etkiler varsa bunları analjezi planıyla birlikte gözden geçirin. [[K7 s. 2122]]'],
    ['Yataktan kalkamıyor', 'Yatak içi hareket', 'Derin solunum egzersizleri', 'Hasta yataktan çıkamıyorsa yapabileceği fiziksel egzersizleri ve derin solunum egzersizlerini yatak içinde gösterin, bunları yapması için hastayı teşvik edin. [[K7 s. 2122]]']
  ],
  ileus: [
    ['Refleks', 'Sempatik inhibitör refleksler', 'Torakal epidural lokal anestezik', 'Açık abdominal cerrahide torakal epidural lokal anestezik infüzyonu, bağırsak hareketini baskılayan spinal sempatik refleksleri azaltır. [[K7 s. 2123]] Böylece analjeziyle birlikte bağırsak işlevi de daha hızlı düzelir, ancak laparoskopide aynı etki görülmeyebilir. [[K7 s. 2123]]'],
    ['İnflamasyon', 'Cerrahi travma', 'Minimal invaziv yaklaşım', 'Ameliyatın başlattığı yerel inflamasyon ileusa katkıda bulunur. [[K7 s. 2123]] Minimal invaziv girişimler açık cerrahiye göre daha az stres ve inflamasyonla, dolayısıyla bağırsak işlevinin daha erken dönmesiyle ilişkilidir. [[K7 s. 2123]]'],
    ['Opioid', 'Sistemik opioidler', 'Multimodal analjezi', 'Ameliyat sırasında ve sonrasında verilen sistemik opioidler bağırsak hareketini baskılar. [[K7 s. 2123]] Opioidi azaltan ya da opioidsiz multimodal teknikler ileus süresini kısaltır, bazen ileusu bütünüyle önleyebilir. [[K7 s. 2123]]'],
    ['Sıvı', 'Fazla intravenöz sıvı', 'Bağırsak mukozasında ödem', 'Fazla sıvı mukozada ödem yaparak bağırsak işlevinin dönüşünü geciktirir. [[K7 s. 2124]] Aşırı kısıtlama da ileusun sıklığını ve şiddetini artırır. [[K7 s. 2124]] Büyük sıvı kaymaları beklenen majör cerrahide veya gastrointestinal komplikasyon riski yüksekse hedefe yönelik tedavi yararlı olabilir. [[K7 s. 2124]]']
  ],
  program: [
    ['Hazırlık', 'Literatür ve yerel veriler', 'Ekip, saha ziyareti ve eğitim', 'Programa ilgi duyanlar literatürü ve kendi sonuçlarını inceler, ekip üyelerini bir araya getirir ve yerinde gözlemle eğitim düzenler. [[K7 s. 2126]]'],
    ['Başlatma', 'Ortak protokol ve bakım planı', 'Belirli bir girişimde başlat', 'Ekip toplantılarında protokolü ve bakım planını yazın, ardından seçilen cerrahi girişim için programı başlatın. [[K7 s. 2126]]'],
    ['Hasta bakımı', 'Değerlendirme, hazırlık ve eğitim', 'Ağrı, beslenme ve fizyoterapi', 'Hastayı değerlendirin, ameliyata hazırlayın ve eğitin. [[K7 s. 2126]] Cerrahi stresi azaltan girişimi uygun perioperatif bakımla destekleyin, ağrıyı tedavi edin, beslenme ve fizyoterapiyi yürütün. [[K7 s. 2126]]'],
    ['Geri bildirim', 'Taburculuk talimatı ve izlem', 'Sonuçları ekiple değerlendir', 'Taburculukta analjezik kullanımını da içeren hastaya özgü talimat verin ve hastayı izleyin. [[K7 s. 2126]] Ekip sonuçları değerlendirdikten sonra programa eklenecek girişimleri planlar ve yeniden yerel verilere ve literatüre döner. [[K7 s. 2126]]']
  ]
};

(() => {
  const sekil = (id, baslik, giris = '') => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl24c_${id}">${(KL24C[id] || []).map(row => '<p>'+row[3]+'</p>').join('')}</div><p class="viz-cap" aria-live="polite">${giris}</p></div>`;
  const bolum = (id, ad, fikir, icerik) => `<section class="wrap blk ders-sec" id="kl24c-${id}"><h2>${ad}</h2><p class="intro">${fikir}</p>${icerik}</section>`;
  const ilaclar = [
    ['Lidokain', 'IV 1,5 mg/kg yüklemeyi, cilt kapanana dek 1,5–2 mg/kg/sa, ardından postoperatif 1 mg/kg/sa infüzyon izler.','Tablo preoperatif kullanım için bolusu veya indüksiyondan 30 dk öncesini belirtir, intraoperatif ve perioperatif kullanımı da listeler.','Postoperatif süre 30 dk–48 saattir.','Kalp cerrahisi, açık veya laparoskopik abdominal cerrahi, torakotomi, histerektomi ve laparoskopik prostatektomide yarar bildirilmiştir.','Tonsillektomi ve ortopedide yarar gösterilmemiştir.','Merkezi sinir sistemi ve kardiyovasküler sistemde lokal anestezik toksisitesi bulgularını izleyin.'],
    ['Ketamin', 'IV 0,5–1 mg/kg sonrası sürekli infüzyon 2–10 µg/kg/dk’dır.','Tablo preoperatif, postoperatif ve perioperatif kullanımı, ameliyattan sonra 4–72 saatlik süreyi bildirir.','Postoperatif PCA örneğinde istem dozu 1 mg, kilit süresi 7 dk’dır.','Kalp cerrahisi, torakotomi, abdominal cerrahi ve kronik opioid kullanımında yarar gösterilmiş, jinekoloji ve ortopedide gösterilmemiştir.','Omurga cerrahisi, kronik ağrıyı önleme ve opioide bağlı hiperaljezide sonuçlar değişkendir.','Sedasyon, nistagmus, halüsinasyonlar ve kardiyovasküler etkiler izlenir.'],
    ['Gabapentin', 'Oral 300–1200 mg kullanılmıştır, preoperatif tek doz cerrahiden 1–2,5 saat önce verilir ve tabloda postoperatif kullanım da yer alır.','Histerektomi ve omurga cerrahisinde yarar gösterilmiş, kolesistektomi ve kalça artroplastisinde gösterilmemiştir.','Kronik ağrıyı önlemede sonuçlar değişkendir.','Gabapentinoidlerde sedasyon düzeyi, uyku hali, baş dönmesi ve bacak ödemi izlenir.'],
    ['Pregabalin', 'Preoperatif veya postoperatif oral doz 75–300 mg’dır.','Histerektomide yarar gösterilmiş, laparoskopik kolesistektomide gösterilmemiştir.','Kronik ağrıyı önlemede sonuçlar değişkendir.'],
    ['Magnezyum sülfat', 'Preoperatif veya intraoperatif IV yükleme 30–50 mg/kg, ardından sürekli infüzyon 8–15 mg/kg/sa olarak bildirilmiştir.','Kalp cerrahisi, kolesistektomi, alt ekstremite ortopedisi, jinekoloji ve günübirlik cerrahide yarar gösterilmiştir.','Uyku hali, nöromüsküler işlev, solunum depresyonu ve bradikardi açısından izleyin.'],
    ['Steroidler', 'Preoperatif IV deksametazon 8–16 mg veya metilprednizolon 125 mg kullanılmıştır.','Kalça artroplastisi, meme cerrahisi ve laparoskopik kolesistektomide yarar bildirilmiştir.','Kan şekeri, gastrointestinal kanama ve yara iyileşmesi izlenir.'],
    ['Klonidin', 'Oral doz 3–5 µg/kg olup cerrahiden 60–90 dk önce verilir, tabloda IV doz 150 µg olarak bildirilir.','Preoperatif ve intraoperatif kullanımın yanında postoperatif PCA için 20 µg istem dozu ve 5 dk kilit süresi yer alır.','Oral yolla total diz artroplastisi ve histerektomide yarar gösterilmiş, abdominal cerrahi ve prostatektomide gösterilmemiştir.','IV yolla abdominal ve omurga cerrahisinde yarar gösterilmiş, kolesistektomide gösterilmemiştir.','α₂ agonistlerinde sedasyon, hipotansiyon ve bradikardiyi izleyin.'],
    ['Deksmedetomidin', 'IV yükleme 0,5–1 µg/kg, ardından sürekli infüzyon 0,2–0,4 µg/kg/sa olarak bildirilmiştir.','Preoperatif ve intraoperatif kullanıma ek olarak postoperatif PCA örneğinde istem dozu 5 µg, kilit süresi 5 dk’dır.','Torakotomi, abdominal cerrahi, histerektomi ve bariatrik cerrahide yarar gösterilmiştir.']
  ];
  const kartlar = ilaclar.map(([ad,...satir]) => `<details class="kl24c-kart"><summary>${ad}</summary><ul>${satir.map(s => '<li>'+s+' [[K7 s. 2119]]</li>').join('')}</ul></details>`).join('');
  const nav = [['derlenme','Derlenme'],['ilac','Sistemik analjezi'],['blok','Rejyonal teknik'],['servis','Mobilizasyon'],['ileus','İleus'],['program','ERAS uygulaması'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
  SAYFALAR['dersler/klinik/24c'] = {
    grup:'dersler', eyebrow:'Klinik · Bölüm 24 · Ders 24c', baslik:'Postoperatif multimodal analjezi, ileus önleme ve ERAS uygulaması',
    lede:'Hasta yürürken ağrısı nasıl? Oral beslenmesini ne geciktiriyor? Servis ekibi iyileşmeyi hangi sonuçlarla izleyebilir?',
    html:`<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad],i)=>'<button type="button" data-scroll="kl24c-'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+ad+'</button>').join('')}</nav>
${bolum('derlenme','Derlenme ünitesinde titreme ve bulantı','Titreme oksijen tüketimini artırır ve anestezi sonrası bakım ünitesinde (PACU) kalışı uzatabilir. [[K7 s. 2115–2116]]',
sekil('derlenme','Hipotermide titreme: kim titrer, ne artar?')+`
<p>Titreme sırasında katekolamin salınımı, kalp debisi, kalp hızı ve arter basıncı artabilir. [[K7 s. 2115]] Kafa içi ve göz içi basınçları da yükselebilir. [[K7 s. 2115]] Artan kardiyovasküler yük ve uzayan PACU izlemi perioperatif maliyete yansır. [[K7 s. 2115–2116]]</p>
<p>Titremeyi azaltmak için meperidin, klonidin veya tramadol kullanılabilir. [[K7 s. 2116]]</p>
<p>Postoperatif bulantı ve kusmada (PONV) tıbbi ve cerrahi nedenler dışlanınca farmakolojik tedaviyi geciktirmeyin. [[K7 s. 2116]]</p>`)}
${bolum('ilac','Multimodal analjezi ve adjuvan seçimi','Farklı mekanizmalarla etkili ilaçları birleştirmek, etkilerin toplanması veya birbirini güçlendirmesi sayesinde daha düşük dozlarla ağrıyı ve yan etkileri azaltabilir. [[K7 s. 2116]]',
sekil('ilac','Hangi seçim opioid yükünü nasıl değiştirir?')+`
<p>Hızlandırılmış iyileşme programlarında (ERAS) bu yaklaşım rutin kullanılır. [[K7 s. 2116]] İlaçlara yara yerine lokal anestezik infüzyonu, epidural veya intratekal analjezi, tek enjeksiyon ya da sürekli periferik sinir bloğu eşlik edebilir. [[K7 s. 2116]]</p>
<ul>
<li><b>NSAİİ seçerken.</b> Gastrointestinal kanama ve yara kanaması artabilir, böbrek işlevi azalabilir ve yara iyileşmesi bozulabilir. [[K7 s. 2116]] Gastrointestinal anastomozun iyileşmesini bozup kaçak riskini artırıp artırmadıkları tartışmalıdır. [[K7 s. 2116]]</li>
<li><b>Selektif COX-2 inhibitörleri.</b> Ağrıyı, opioid gereksinimini ve opioide bağlı yan etkileri azaltırlar. [[K7 s. 2117]] NSAİİ ile ilişkili trombosit işlev bozukluğu ve gastrointestinal kanama daha seyrek görülür, ancak böbrek üzerindeki etkiler tartışmalıdır. [[K7 s. 2117]] Kardiyovasküler cerrahide güvenlik kaygısı özellikle rofekoksib ve valdekoksib için bildirilmiştir. [[K7 s. 2117]] Kardiyovasküler risk etkenleri az olan ve damar dışı cerrahi geçiren hastalarda selekoksib veya valdekoksible risk artışı kanıtlanmamıştır. [[K7 s. 2117]] Analjezik etkinlik, güvenlik, sonuçlara etki ve ERAS’taki yer için daha fazla çalışma gerekir. [[K7 s. 2117]]</li>
<li><b>Parasetamol.</b> Oral, rektal veya parenteral kullanılabilir. [[K7 s. 2117]] Analjezik etkisi NSAİİ’lerden %20–30 daha düşük olsa da güvenlik profili daha elverişlidir. [[K7 s. 2117]] NSAİİ ile birlikte etkinliği artar, ortopedik ve abdominal cerrahide ağrı ve opioid tüketimi azalır. [[K7 s. 2117]] Opioid yan etkileri ise azalmayabilir. [[K7 s. 2117]] <a href="#/dersler/farmakoloji/10c">NSAİİ ve parasetamolün etki mekanizmaları</a></li>
<li><b>Gabapentinoidler.</b> Tek preoperatif oral gabapentin veya pregabalin dozu ilk 24 saatte ağrıyı ve opioid tüketimini azaltabilir. [[K7 s. 2117]] Uygun doz, uygulama süresi ve kronik postoperatif ağrı sıklığına etki tartışmalıdır. [[K7 s. 2117]] Sedasyon ve baş dönmesi özellikle yaşlılarda düşme riskini artırabilir. [[K7 s. 2117]]</li>
<li><b>NMDA reseptör antagonistleri.</b> Bu gruptaki ketaminin yanında magnezyum da ağrıyı ve opioid tüketimini azaltabilir. [[K7 s. 2117–2118]] Magnezyum için en uygun doz belirsizdir, hipotansiyon yapabilir ve nöromüsküler bloğu güçlendirebilir. [[K7 s. 2118]]</li>
<li><b>IV lidokain.</b> Multimodal rejimde infüzyon kullanımını destekleyen kanıt vardır. [[K7 s. 2118]] Majör abdominal cerrahide bağırsak işlevinin daha hızlı dönmesi ve yatışın kısalmasıyla ilişkilidir. [[K7 s. 2118]] Sıklıkla sürekli kardiyovasküler izlem önerildiğinden kullanım genellikle PACU, yoğun bakım veya monitörlü servisle sınırlıdır. [[K7 s. 2118]] Bazı merkezler sürekli monitörizasyon olmayan cerrahi servisler için özel perioperatif protokoller geliştirmiştir. [[K7 s. 2118]]</li>
<li><b>Sistemik opioid.</b> Opioid gereksinimini azaltan yöntemlere rağmen cerrahi ağrının tedavisinde temel seçeneklerden biridir. [[K7 s. 2118]] Oral oksikodon veya hidrokodon, NSAİİ, parasetamol ya da her ikisiyle birlikte sık kullanılır. [[K7 s. 2118]]</li></ul>
<h3>Çalışmalarda kullanılan adjuvan dozları ve izlem</h3>
<p>Kitabın adjuvan tablosunda yarar, ağrının, opioid tüketiminin ya da opioide bağlı yan etkilerin birinde veya birkaçında azalma ile tanımlanır. [[K7 s. 2119]] Etkinlik girişime ve uygulama yoluna göre değişir. [[K7 s. 2119]]</p>
${sekil('pca','Adjuvanı seçin: istem dozu ve kilit süresi nasıl değişiyor?')}
<div class="kl24c-kartlar">${kartlar}</div><p>Tabloda ketamin, gabapentinoidler ve α₂ agonistlerinin merkezi sinir sistemi izlemi için verilen dipnot, psikotomimetik etkilerin doza bağlı olduğunu belirtir. [[K7 s. 2119]]</p>`)}
${bolum('blok','Rejyonal tekniği girişime göre seçmek','Epidural blok analjezi sağlarken cerrahiye nöroendokrin stres yanıtını ve katabolizmayı hafifletir, morbiditeyi azaltır ve işlevsel toparlanmayı hızlandırır. [[K7 s. 2119–2120]]',
sekil('blok','Cerrahi bağlamı seçin: hangi teknik, nereye?')+sekil('blok_resim','Açık cerrahide kateter ve infüzyon pompaları')+`
<h3>Epidural karışım ve motor blok</h3>
<p>Uzun etkili lokal anestezikler lipofilik opioidlerle sürekli epidural infüzyon veya hasta kontrollü epidural analjezi (PCEA) şeklinde verilebilir. [[K7 s. 2120]] Sık kullanılan konsantrasyonlar aşağıdadır. [[K7 s. 2120]]</p>
<ul><li>Ropivakain %0,2. [[K7 s. 2120]]</li><li>Bupivakain %0,0625–0,125. [[K7 s. 2120]]</li><li>Levobupivakain %0,1–0,125. [[K7 s. 2120]]</li></ul>
<p>Düşük doz lokal anesteziği lomber yerine torakal düzeyden vermek, mobilizasyonu ve iyileşmeyi geciktirebilen ve düşme riskini artıran bacak motor bloğunu önler. [[K7 s. 2120]] Epidural lokal anesteziğe opioid eklemek bağırsak işlevinin dönüşünü geciktirmeden analjezi kalitesini artırır. [[K7 s. 2120]]</p>
<h3>Periferik bloktan yara infüzyonuna</h3><ul>
<li><b>Gövde blokları.</b> Paravertebral ve diğer gövde blokları, epidurale özgü yan etkiler olmaksızın benzer pariyetal analjezi sağlar, ancak ERAS bağlamında yeterince çalışılmamıştır. [[K7 s. 2120]] Ultrasonla sinirin seçilmesi ve lokal anesteziğin ilgili kompartıman yakınına verilmesi karın ve göğüs duvarı bloklarına ilgiyi artırmıştır. [[K7 s. 2120–2121]]</li>
<li><b>Ortopedik cerrahi.</b> Periferik bloklar sistemik opioidi azaltarak yan etki riskini sınırlar. [[K7 s. 2120]] Uygun hasta seçimi ve kurumun bakım protokolüne sıkı uyum, başarının ve risk azaltmanın parçasıdır. [[K7 s. 2120]] Tek perinöral lipozomal bupivakain enjeksiyonuyla analjezi ameliyat sonrasında 72 saate kadar uzatılmaya çalışılmıştır. [[K7 s. 2121]] İlk çalışmalar beklenen yararı tutarlı biçimde göstermemiştir ve ERAS’taki yeri belirsizdir. [[K7 s. 2121]]</li>
<li><b>Yüksek hacimli infiltrasyon.</b> Total kalça ve diz protezinde lokal anestezik ile epinefrin karışımı sistemik NSAİİ eşliğinde veya sistemik NSAİİ eklenmeden kullanılabilir. [[K7 s. 2121]] Özellikle ERAS uygulayan birçok merkezde periferik blokların yerini almaktadır, ancak bloklara üstünlüğünü gösteren yeterli kanıt yoktur. [[K7 s. 2121]] Metabolik ve inflamatuvar yanıtlarla analjezi dışındaki sonuçlara etkisi bilinmez. [[K7 s. 2121]] Periferik bloklar ve rehabilitasyonun işlevsel sonuçlara katkısı da tam aydınlatılmamıştır. [[K7 s. 2121]]</li>
<li><b>Yara infüzyonu.</b> Açık abdominal cerrahi dışında başka girişimlerde de analjezik etkinlik gösterilmiştir. [[K7 s. 2121]] Değişken sonuçlar lokal anesteziğin türüne, konsantrasyonuna ve dozuna, kateterin konumuna veya uygulama biçimine bağlı olabilir. [[K7 s. 2121]]</li>
<li><b>İntraperitoneal uygulama.</b> Lokal anesteziğin instilasyonu veya nebülizasyonu açık ve laparoskopik abdominal cerrahide ağrı şiddetini ve opioid tüketimini azaltır. [[K7 s. 2121]] Multimodal tedavideki kesin yeri henüz belirlenmemiştir. [[K7 s. 2121]]</li></ul>`)}
${bolum('servis','Serviste hedef: yürüyebilen ve beslenebilen hasta','Akut ağrı servisi ve cerrah, analjeziyi hasta ve girişime göre düzenler, ağrı kontrolünü ve yan etkileri sürekli değerlendirir. [[K7 s. 2122]]',
sekil('servis','Yatak çevresini mobilizasyona hazırlayın','Yatak yanında sandalye ve yürütece kolay erişim oturmayı, ayağa kalkmayı ve yürümeyi destekler, düşme riskini azaltmaya yardımcı olur. [[K7 s. 2122]]')+`
<p>Cerrah, anestezi ekibi, hemşire, beslenme uzmanı, fizyoterapist, eczacı, konsültanlar ve vaka yöneticisi veya sosyal hizmet uzmanı girişime özgü standart protokolle çalışır. [[K7 s. 2122]] Eğitimli ve iyi örgütlenmiş akut ağrı servisi bu ekibe analjezi ve yan etki yönetiminde destek verir. [[K7 s. 2122]]</p>
${sekil('hareket','Hastanın yapabildiği harekete göre bakım planı')}
${sekil('hareket_resim','Yatak içi egzersiz, spirometre ve mobilizasyon')}
<ul><li><b>Hareket.</b> Rutin yatak istirahatinden kaçının, ameliyat günü öğleden sonra veya akşam hastayı sandalyede oturmaya teşvik edin. [[K7 s. 2122]] Yürüyüş aynı gün veya ertesi gün başlar. [[K7 s. 2122]] Yataktan kalkamayan hastaya yatakta fiziksel egzersiz ve derin solunum egzersizi öğretin. [[K7 s. 2122]]</li>
<li><b>İşlev.</b> Ağrıyı sıfırlamaya çalışmak yerine hastanın yürürken ve fizyoterapi yaparken yeterince rahat olmasını hedefleyin. [[K7 s. 2122]] Yeterli analjezi ve düşük yan etki yükü hem hareketi hem oral alımı destekler. [[K7 s. 2122]] Sersemlik, sedasyon, bulantı ve kusma, idrar retansiyonu, ileus ve bacak güçsüzlüğünü sorgulayın. [[K7 s. 2122]]</li>
<li><b>Yatış.</b> Opioide bağlı PONV günübirlik cerrahi sonrası plansız yatışın en sık nedenidir. [[K7 s. 2122]] Opioide bağlı ileus ise uzamış yatışın en sık nedenleri arasındadır ve her iki sorun da maliyeti artırır. [[K7 s. 2122]]</li></ul>`)}
${bolum('ileus','Bağırsak işlevinin dönüşünü ne geciktirir?','Postoperatif ileus enteral beslenmeyi geciktirir, hastada belirgin rahatsızlık yaratır, uzamış yatışın ve önlenebilir hastane maliyetlerinin başlıca nedenlerindendir. [[K7 s. 2123]]',
sekil('ileus','İleusun dört mekanizması: önce baskı, sonra önlem')+`
<p>Erken enteral beslenme daha düşük postoperatif morbiditeyle ilişkili olduğundan ERAS içinde ileusun hem sıklığını hem şiddetini azaltmak önemlidir. [[K7 s. 2123]]</p>
<ul><li><b>Nazogastrik tüp.</b> Abdominal cerrahiden sonra bağırsak işlevinin dönüşünü hızlandırmaz, aspirasyon riskini ve buna bağlı pulmoner morbiditeyi artırabilir. [[K7 s. 2123]] Gastrointestinal girişimlerde de mümkünse kullanmayın, gerekiyorsa süreyi çok kısa tutun. [[K7 s. 2123]]</li>
<li><b>Laksatif ve prokinetik.</b> Magnezyum sütü ve bisakodil ileus süresini kısaltır, metoklopramid gibi prokinetikler etkisizdir. [[K7 s. 2123]] Neostigmin peristaltizmi artırır ancak PONV sıklığını da artırabilir. [[K7 s. 2123]]</li>
<li><b>Sakız.</b> Beslenmeyi taklit ederek gastrointestinal refleksleri uyarması nedeniyle güvenli ve düşük maliyetli bir seçenek olarak önerilmiştir. [[K7 s. 2123]] Ancak çok merkezli randomize çalışma, ERAS programında sonuçları iyileştirmek amacıyla sakız eklenmesini desteklememiştir. [[K7 s. 2123]]</li>
<li><b>Periferik μ-reseptör antagonizması.</b> Metilnaltrekson ve alvimopanın kan-beyin bariyerini geçişi sınırlıdır. [[K7 s. 2123–2124]] Böylece sistemik opioid analjezisini antagonize etmeden opioidin bağırsak üzerindeki olumsuz etkisini azaltırlar. [[K7 s. 2123–2124]]</li></ul>
<div class="card"><h3>Klinik durum · Yüksek doz IV morfin alan laparotomi hastası</h3>
<p>Bu grupta alvimopan ileus süresini <b>16–18 saat</b> kısaltır, nazogastrik tüpün yeniden takılmasını, hastanede kalışı ve yeniden yatışı azaltır. [[K7 s. 2124]] Bu yararlar özellikle bağırsak rezeksiyonu geçirenlerde bildirilmiştir. [[K7 s. 2124]]</p>
<p>Alvimopana rağmen bağırsak işlevi opioid tüketimini sınırlayan multimodal ERAS hastalarından daha yavaş döner. [[K7 s. 2124]] Meta-analizde yarar açık cerrahide, minimal invaziv cerrahiyle birlikte ERAS uygulanan hastalara göre daha belirgindir. [[K7 s. 2124]]</p></div>`)}
${bolum('program','ERAS programı nasıl kurulur ve sürdürülür?','Başarı, perioperatif ekibin kanıta dayalı disiplinler arası uzlaşıya varabilmesine ve bunu istemesine bağlıdır. [[K7 s. 2124]]',
sekil('program','Bir cerrahi girişimden bir sonraki protokole')+`
<p>Drenlerin rutin kullanımı, beslenme ve hareket kısıtlamaları, aşırı veya aşırı kısıtlı sıvı tedavisi ve yatak istirahati kanıt açısından yeniden incelenmelidir. [[K7 s. 2124]] Hastanın katılımı ve ailesiyle birlikte beklentileri programın temel ama sık gözden kaçan bir parçasıdır. [[K7 s. 2124]]</p>
<ul><li><b>Cerrah ve anestezi ekibi.</b> Transvers insizyon veya minimal invaziv girişim için cerrahın yeni teknikler öğrenmesi gerekebilir. [[K7 s. 2124]] Torakal epidural ve periferik bloklar, stres yanıtının ilaçla düzenlenmesi, hedefe yönelik sıvı ve hemodinami tedavisi ve akut ağrı servisi anestezi ekibinin sorumluluklarını genişletir. [[K7 s. 2124–2125]]</li>
<li><b>Hemşirelik.</b> Etkin analjezi ve semptom tedavisi, erken yürüyüş, fizyoterapi ve beslenme, idrar sondasının erken çıkarılması ya da hiç takılmaması servis bakımını değiştirir. [[K7 s. 2125]] Bunların uygulanması iyi yönetilen, eğitimli ve istekli bir hemşirelik ekibi gerektirir. [[K7 s. 2125]]</li>
<li><b>Kurum.</b> Hedefler, uzmanlık, deneyim, kaynaklar ve kurum içi karar süreçleri değiştiğinden her yerde uygulanabilecek tek bir hazır protokol yoktur. [[K7 s. 2125]] Her program sürekli kalite iyileştirme çalışması olarak görülmelidir. [[K7 s. 2125]] Benzer girişimler için o hastaları tanıyan cerrahi, anestezi, hemşirelik, eczacılık, fizyoterapi, beslenme ve yönetim temsilcileri standart bir bakım yolu oluşturur. [[K7 s. 2125]] Ekip etkinlik ve maliyeti sürekli izler, sonuçlara göre protokolü düzeltir ve bakım verenlere geri bildirim verir. [[K7 s. 2125]]</li></ul>
<h3>Hastanın gözünden sonuç</h3>
<p>Perioperatif cerrahi bakım modeli (<i>perioperative surgical home</i>) günübirlik cerrahi, minimal invaziv teknikler, hızlandırılmış iyileşme ve disiplinler arası bakım deneyimini birleştirir. [[K7 s. 2126]] Anestezi ekibi cerrahi tanıdan değerlendirme ve hazırlığa, iyileşmeden birinci basamağa dönüşe uzanan bakımın yönetiminde yer alır. [[K7 s. 2126]]</p>
<p>Model, komplikasyonların sıklığını ve şiddetini, yatış süresini, yeniden yatışı, işe ve kemoterapiye dönüşü hastanın bakış açısından kalite ve maliyetle birlikte değerlendirir. [[K7 s. 2126]] Bu sonuçları iyileştirmek hastanın aldığı bakımın değerini artırır ve yeni klinik eğitim standartları gerektirir. [[K7 s. 2126]]</p>`)}
<section class="wrap blk ders-sec" id="kl24c-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="kl24c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl24c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl24c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl24c-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Laparotomi sonrası yüksek doz IV morfin alan hastada, analjeziyi sürdürürken bağırsak işlevinin dönüşünü nasıl desteklersiniz? [[K7 s. 2123–2124]]</p></div>
<h3>Cevap iskeleti</h3><ol><li>Ağrıyı hareket sırasında değerlendirin, yürüme ve beslenmeyi sınırlayan yan etkileri sorgulayın. [[K7 s. 2122]]</li>
<li>Opioid gereksinimini azaltacak bir multimodal rejim seçin, açık cerrahide torakal epidural lokal anesteziği değerlendirin. [[K7 s. 2123]] Epidural kontrendikeyse yara infüzyonunu tartışın. [[K7 s. 2121]]</li>
<li>Hem fazla sıvıdan hem aşırı kısıtlamadan kaçının. [[K7 s. 2124]] Rutin nazogastrik tüp yerine erken enteral alımı ve serviste hareketi destekleyin. [[K7 s. 2122–2123]]</li>
<li>Alvimopanın periferik etkisini, yüksek doz morfin alan laparotomi grubundaki yararını ve opioid azaltıcı ERAS ile karşılaştırmanın sonucunu açıklayın. [[K7 s. 2123–2124]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> İleusa giden dört yolu çizin ve her biri için ilgili girişimi anlatın. [[K7 s. 2123–2124]]</div>
<h3>Ek sorular</h3><ul><li>Laparoskopiden sonra epiduralin beklenen yararı nasıl değişir? [[K7 s. 2120]]</li><li>Yataktan kalkamayan hastayla fizyoterapiye nasıl başlarsınız? [[K7 s. 2122]]</li><li>Taburculuk sonrasında programın başarısını hastanın bakış açısından nasıl ölçersiniz? [[K7 s. 2126]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl24c-ozet"><h2>Özet</h2><ul class="ozet">
<li>Analjeziyi hastanın yürüyebilmesi, fizyoterapiye katılabilmesi ve beslenebilmesi üzerinden değerlendirin. [[K7 s. 2122]]</li>
<li>İleusu azaltmak için cerrahi stres, inhibitör refleksler, opioidler ve sıvı yönetimini birlikte ele alın. [[K7 s. 2123–2124]]</li>
<li>Girişime özgü protokolü yerel sonuçlar, maliyet ve hasta izlemiyle güncelleyin. [[K7 s. 2125–2126]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="24c"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/24b">← İntraoperatif ERAS stratejileri: stres yanıtı, rejyonal ve hedefe yönelik sıvı</a><a href="#/dersler/klinik/25a">Sonraki: İntravasküler hacim değerlendirmesi, kristalloid/kolloidler ve perioperatif sıvı →</a></nav></section>`
  };
})();

VERI.sorular['kl24c-1'] = {
  no:1, kagit:'Paper B · Klinik anestezi', kok:'Derlenme ve sistemik analjezi hakkında karar verin.', kaynak:'[[K7 s. 2115–2119]]',
  onermeler:[
    {t:'Hipoksi postoperatif titremeyi belirginleştirir.',d:false,n:'Hipoksi titremeyi doğrudan baskılayabilir. [[K7 s. 2116]]'},
    {t:'Parasetamol opioid tüketimini azaltsa da opioid yan etkileri azalmayabilir.',d:true,n:'Opioid gereksinimindeki azalmaya yan etkilerde azalma eşlik etmeyebilir. [[K7 s. 2117]]'},
    {t:'Ketamin kronik opioid kullanan hastalarda özellikle yararlı olabilir.',d:true,n:'Düşük doz perioperatif ketaminle özellikle bu grupta yarar bildirilmiştir. [[K7 s. 2118]]'},
    {t:'Magnezyum nöromüsküler bloğu zayıflatır.',d:false,n:'Magnezyum nöromüsküler bloğu güçlendirebilir. [[K7 s. 2118]]'},
    {t:'Adjuvan tablosundaki ketamin PCA örneğinde kilit süresi 5 dakikadır.',d:false,n:'Ketamin için istem dozu 1 mg ve kilit süresi 7 dakikadır. [[K7 s. 2119]]'}
  ]
};
VERI.sorular['kl24c-2'] = {
  no:2, kagit:'Paper B · Klinik anestezi', kok:'Rejyonal analjezi ve hareketle ilgili önermeleri değerlendirin.', kaynak:'[[K7 s. 2120–2122]]',
  onermeler:[
    {t:'Torakal epiduralin analjezik üstünlüğü ağırlıklı olarak açık cerrahide gösterilmiştir.',d:true,n:'Açık abdominal ve torasik girişimlerde istirahat ve hareket ağrısı sistemik opioide göre daha iyi kontrol edilir. [[K7 s. 2120]]'},
    {t:'Epidural lokal anesteziğe opioid eklenmesi bağırsak işlevinin dönüşünü geciktirir.',d:false,n:'Epidural karışıma opioid eklenmesi bağırsak işlevinin dönüşünü geciktirmeden analjeziyi iyileştirir. [[K7 s. 2120]]'},
    {t:'Lipozomal bupivakainle beklenen uzun analjezi her çalışmada gösterilmiştir.',d:false,n:'İlk çalışmalar beklenen yararı tutarlı biçimde göstermemiştir. [[K7 s. 2121]]'},
    {t:'Yara infüzyonunun etkinliği kateter konumuna bağlı olabilir.',d:true,n:'Değişken sonuçların olası nedenleri arasında kateterin konumu ve uygulama biçimi bulunur. [[K7 s. 2121]]'},
    {t:'Yataktan kalkamayan hastaya yatakta derin solunum egzersizleri öğretilebilir.',d:true,n:'Bu hastalarda yatakta fiziksel egzersiz ve derin solunum desteklenir. [[K7 s. 2122]]'}
  ]
};
VERI.sorular['kl24c-3'] = {
  no:3, kagit:'Paper B · Klinik anestezi', kok:'İleus ve ERAS sonuçlarını değerlendirin.', kaynak:'[[K7 s. 2123–2126]]',
  onermeler:[
    {t:'Rutin nazogastrik tüp bağırsak işlevinin dönüşünü hızlandırır.',d:false,n:'Nazogastrik tüp bu süreyi kısaltmaz ve aspirasyon riskini artırabilir. [[K7 s. 2123]]'},
    {t:'Neostigmin peristaltizmi artırırken PONV sıklığını da artırabilir.',d:true,n:'Neostigminin peristaltik etkisine bulantı ve kusmada artış eşlik edebilir. [[K7 s. 2123]]'},
    {t:'Aşırı sıvı kısıtlaması ileusu ağırlaştırabilir.',d:true,n:'Hem fazla sıvı hem aşırı kısıtlama ileusun sıklığını ve şiddetini artırır. [[K7 s. 2124]]'},
    {t:'Yüksek doz IV morfin alan laparotomi hastalarında alvimopan ileus süresini 16–18 saat kısaltır.',d:true,n:'Bu kısalma yüksek doz IV morfin alan laparotomi grubunda bildirilmiştir. [[K7 s. 2124]]'},
    {t:'İşe dönüş ve kemoterapiye dönüş hasta açısından izlenebilecek sonuçlardır.',d:true,n:'Perioperatif cerrahi bakım modeli bu sonuçları kalite ve maliyet değerlendirmesine katar. [[K7 s. 2126]]'}
  ]
};
