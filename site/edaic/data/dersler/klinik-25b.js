VERI.sorular = VERI.sorular || {};
VERI.sorular['kl25b-1'] = {
  no: 1, kok: 'Alıcı serumu ile hangi eritrosit karşılaştırılır?', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 2262–2264]]',
  onermeler: [
    {t: 'Ters ABO gruplamasında alıcının eritrositleri kullanılır.', d: false, n: 'Alıcının serumu, ABO antijenleri bilinen eritrositlerle sınanır. [[K7 s. 2263]]'},
    {t: 'D antijenine tek maruziyetten sonra anti-D gelişme olasılığı %50–70’tir.', d: true, n: 'D-negatif kişi tek maruziyet sonrası bu olasılıkla duyarlanabilir. [[K7 s. 2263]]'},
    {t: 'İndirekt Coombs testinde antiglobulin eklenmesi, antikorla kaplanmış eritrositleri aglütine eder.', d: true, n: 'Tarama hücrelerine bağlanan serum antikorları bu yolla görünür hâle gelir. [[K7 s. 2263]]'},
    {t: 'Çapraz karşılaştırmada donör serumu ile alıcı eritrositleri karıştırılır.', d: false, n: 'Test için seçilen ünitenin eritrositleri ve alıcının serumu kullanılır. [[K7 s. 2263]]'},
    {t: 'ABO antikorları çoğunlukla IgG sınıfındadır.', d: false, n: 'Eksik ABO antijenlerine karşı gelişen doğal antikorların çoğu IgM’dir. [[K7 s. 2262]]'}
  ]
};
VERI.sorular['kl25b-2'] = {
  no: 2, kok: 'Kan bankasından ameliyathaneye', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 2264–2266]]',
  onermeler: [
    {t: 'CPDA-1 içindeki sitrat kalsiyumu bağlar.', d: true, n: 'Sitratın antikoagülan etkisi kalsiyumu bağlamasından kaynaklanır. [[K7 s. 2264–2265]]'},
    {t: 'Trombosit süspansiyonları rutin olarak 1–6 °C’de saklanır.', d: false, n: 'Bu aralık eritrositler içindir. [[K7 s. 2265]] Trombositler 20–24 °C’de saklanabilir. [[K7 s. 2265]]'},
    {t: 'Plazmanın hızla dondurulması faktör V ve VIII’in korunmasına yardım eder.', d: true, n: 'Bu iki labil faktörün inaktivasyonu hızlı dondurma ile sınırlanır. [[K7 s. 2265]]'},
    {t: 'Taze donmuş plazma yavaş çözdürüldüğünde fibrinojenden zengin bir çökelti elde edilir.', d: true, n: 'Kriyopresipitatta fibrinojen ve faktör VIII yoğunlaşır. [[K7 s. 2265]]'},
    {t: 'Transfüzyon setindeki 170 µm filtre pıhtıları ve artıkları tutar.', d: true, n: 'Eritrosit transfüzyonunda set bu amaçla filtre içermelidir. [[K7 s. 2266]]'}
  ]
};
VERI.sorular['kl25b-3'] = {
  no: 3, kok: 'Kanayan hastada bileşen seçimi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 2266–2268]]',
  onermeler: [
    {t: 'Bir ünite plazma erişkinde faktör düzeylerini genellikle normalin %30’una çıkarır.', d: false, n: 'Ünite başına beklenen artış %2–3’tür. [[K7 s. 2266]] Normalin %30’u tedavi hedefidir. [[K7 s. 2266]]'},
    {t: 'Rh-pozitif trombosit ünitesindeki eritrositler Rh-negatif alıcıyı duyarlılaştırabilir.', d: true, n: 'Az miktarda eritrosit bile D antijenine maruziyete yol açabilir. [[K7 s. 2267]]'},
    {t: 'Granülosit ünitesinin ışınlanması granülosit işlevini olumsuz etkileyebilir.', d: true, n: 'Işınlama bazı transfüzyon sorunlarını azaltırken hücre işlevini bozabilir. [[K7 s. 2267]]'},
    {t: 'Dengeli travma resüsitasyonunda bir ünite plazmaya iki ünite eritrosit verilir.', d: false, n: 'Kitaptaki oran birer ünite eritrosit, plazma ve trombosittir. [[K7 s. 2268]]'},
    {t: 'Perioperatif kanamada faktör konsantresi seçerken tromboz riski hesaba katılır.', d: true, n: 'Beklenen yarar, tromboz riskindeki olası artışa ağır basmalıdır. [[K7 s. 2268]]'}
  ]
};

// Etkileşimli şekillerin açıklamaları, çizim yüklenirken de okunabilir.
const KL25B_OKUMA = {
  grup: [
    'A grubunda eritrosit A antijeni taşır ve serumda genellikle anti-B bulunur. [[K7 s. 2262]]',
    'B grubunda eritrosit B antijeni taşır ve serumda genellikle anti-A bulunur. [[K7 s. 2262]]',
    'AB grubunda eritrositte her iki antijen vardır ve serumda bunlara karşı doğal antikor beklenmez. [[K7 s. 2262]]',
    'O grubunda eritrosit A veya B antijeni taşımaz ve serumda genellikle hem anti-A hem anti-B bulunur. [[K7 s. 2262]]'
  ],
  test: [
    'İleri gruplamada hastanın eritrositlerini anti-A ve anti-B içeren reaktiflerle ayrı ayrı sınayarak yüzeyde hangi antijenlerin bulunduğunu belirleyin. [[K7 s. 2263]]',
    'Ters gruplamada hastanın serumunu grubu bilinen eritrositlerle karşılaştırın. [[K7 s. 2263]] Doğal ABO antikorlarının hemen herkeste bulunması, ileri gruplama sonucunu bu yoldan doğrulamayı sağlar. [[K7 s. 2263]]',
    'Rh grubunu belirlemek için hasta eritrositlerini anti-D ile test edin. [[K7 s. 2263]] Hasta Rh-negatifse serumunu Rh-pozitif eritrositlerle karıştırarak anti-D varlığını araştırın. [[K7 s. 2263]]',
    'Antikor taramasında alıcının serumu, antijen bileşimi bilinen test eritrositleriyle karıştırılır. [[K7 s. 2263]] Özgül antikor varsa hücreyi kaplar ve sonradan eklenen antiglobulin eritrositleri aglütine eder. [[K7 s. 2263]]',
    'Çapraz karşılaştırma transfüzyonu tüpte taklit eder: alıcının serumu bu kez verilecek ünitenin eritrositleriyle karşılaşır. [[K7 s. 2263]]'
  ],
  karar: [
    'Tarama negatifken çapraz karşılaştırma yapılmadan ABO ve Rh uyumlu eritrosit verilirse ciddi hemolitik reaksiyon sıklığı 10.000’de birden düşüktür. [[K7 s. 2264]]',
    'Tarama pozitifse, transfüzyon olasılığı yüksekse veya hastada alloimmünizasyon riski varsa gereksinim doğmadan tam çapraz karşılaştırma yapılması sık kullanılan yaklaşımdır. [[K7 s. 2264]]',
    'Hızla kan kaybeden hastada grup biliniyorsa kısaltılmış çapraz karşılaştırma beş dakikadan kısa sürede ABO uyumunu doğrular. [[K7 s. 2264]]',
    'ABO ve Rh kesin bilinmiyorsa ve sonucu beklemek mümkün değilse O Rh-negatif eritrosit kullanılabilir. [[K7 s. 2264]]'
  ],
  banka: [
    'Bir ünite tam kanın santrifüjüyle yaklaşık 250 mL, hematokriti %70 olan eritrosit süspansiyonu elde edilir. [[K7 s. 2265]] Koruyucu salin eklendiğinde ünite hacmi sıklıkla 350 mL’ye ulaşır. [[K7 s. 2265]]',
    'Eritrositler ayrıldıktan sonra üst sıvının yeniden santrifüjü trombositleri plazmadan ayırır. [[K7 s. 2265]] Bu yolla hazırlanan bir trombosit ünitesi genellikle 50–70 mL plazma içerir. [[K7 s. 2265]]',
    'Bir ünite tam kandan yaklaşık 200 mL plazma elde edilir. [[K7 s. 2265]] Kalan plazmanın işlenip hızla dondurulması, labil faktör V ve VIII’in etkinliğini korumaya yardımcı olur. [[K7 s. 2265]]',
    'Taze donmuş plazma yavaş çözdürüldüğünde faktör VIII ve fibrinojenden zengin, jel kıvamlı bir çökelti oluşur. [[K7 s. 2265]] Ayrılan kriyopresipitat saklamak üzere yeniden dondurulabilir. [[K7 s. 2265]]'
  ],
  set: [
    'Her eritrosit ünitesini takmadan önce torba bilgilerini hem kan bankası belgesiyle hem de alıcının kimlik bilekliğiyle karşılaştırın. [[K7 s. 2266]]',
    'Transfüzyon setinde pıhtıları ve hücresel artıkları tutan 170 µm filtre bulunmalıdır. [[K7 s. 2266]]'
  ],
  plazma: [
    'Başlangıç tedavi dozu genellikle kilogram başına 10–15 mL taze donmuş plazmadır. [[K7 s. 2266]]',
    'Erişkinde verilen her üniteyle her bir pıhtılaşma faktörünün düzeyinde genellikle %2–3 artış beklenir. [[K7 s. 2266]]',
    'Tedavide amaç, pıhtılaşma faktörü konsantrasyonunu normal değerinin %30’una ulaştırmaktır. [[K7 s. 2266]]'
  ],
  hucre: [
    'Trombositopeni veya trombosit işlev bozukluğu kanamaya eşlik ediyorsa trombosit transfüzyonu gerekir. [[K7 s. 2267]]',
    'Çok düşük trombosit sayısında spontan kanama riski, cerrahi veya girişim öncesinde ise işlemle artan kan kaybı profilaksi kararını belirler. [[K7 s. 2267]]',
    'Nötropenik hastada bakteriyel enfeksiyon antibiyotiğe yanıt vermiyorsa lökaferezle hazırlanan granülosit transfüzyonu düşünülebilir. [[K7 s. 2267]]'
  ],
  travma: [
    'Büyük sivil travma merkezleri ağır travmada gelişen koagülopatiyi önlemek veya düzeltmek için resüsitasyonun erken döneminde bileşenleri sıklıkla eşit oranda verir. [[K7 s. 2268]]',
    'Özellikle plazma, trombosit ve kriyopresipitat kararlarını uygun laboratuvar testleriyle yönlendiren bir algoritma gereksiz transfüzyonu azaltır. [[K7 s. 2268]]',
    'Perioperatif koagülopati ve kanamada protrombin kompleks konsantresi veya rekombinant faktör VIIa, yararı olası tromboz riskine ağır bastığında tedaviye eklenebilir. [[K7 s. 2268]]'
  ]
};

const kl25bSekil = (id, baslik) => `<div class="viz kl25b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl25b_${id}">${KL25B_OKUMA[id].map(s => '<p>'+s+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
const KL25B_NAV = [
  ['grup','Kan grupları'], ['test','Uyumluluk testleri'], ['karar','Acil seçim'], ['banka','Kan bankası'],
  ['set','Eritrosit'], ['plazma','Plazma'], ['hucre','Hücresel ürünler'], ['travma','Kanama algoritması'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];

SAYFALAR['dersler/klinik/25b'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 25 · Ders 25b',
  baslik: 'Kan grupları, uyumluluk testleri ve intraoperatif kan bileşenleri',
  lede: 'Alıcının serumunu hangi eritrositle sınarsınız? Kanama test sonucunu bekleyemeyecek kadar hızlıysa hangi üniteyi seçersiniz?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL25B_NAV.map(([id,ad],i) => '<button type="button" data-scroll="kl25b-'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl25b-grup"><h2>Eritrositteki antijenden serumdaki antikora</h2>
<p class="intro">Eritrosit zarında en az 300 antijenik belirleyici olduğu tahmin edilir ve en az 20 kan grubu sistemi tanımlanmıştır. [[K7 s. 2262]] Çoğu transfüzyonda kararı ABO ve Rh belirler. [[K7 s. 2262]]</p>
${kl25bSekil('grup','Bir grup seçin ve serumda hangi antikoru beklediğinizi söyleyin')}
<p>Kişinin kendi eritrositinde bulunmayan antijenlere karşı geliştirdiği alloantikorlar en ciddi transfüzyon reaksiyonlarından sorumludur. [[K7 s. 2262]] Kendiliğinden oluşabilir veya önceki bir transfüzyon ya da gebelikle duyarlanma sonucunda gelişebilirler. [[K7 s. 2262]]</p>
<ul><li><b>ABO.</b> Grup, eritrositte A ve B antijeninin bulunup bulunmamasıyla belirlenir: A grubunda A, B grubunda B, AB grubunda ikisi birden vardır, O grubunda ikisi de yoktur. [[K7 s. 2262]] A veya B antijeni eksik kişilerin hemen hepsinde, yaşamın ilk yılında eksik antijene karşı ağırlıklı olarak IgM sınıfı antikor gelişir. [[K7 s. 2262]]</li>
<li><b>Rh.</b> Yaklaşık 46 Rh antijeni içinde D taşıyan kişi Rh-pozitif, taşımayan Rh-negatiftir. [[K7 s. 2262]] Kitap D pozitifliğini beyaz popülasyonda yaklaşık %85, siyah popülasyonda %92 olarak bildirir. [[K7 s. 2262]]</li>
<li><b>Duyarlanma.</b> ABO’dan farklı olarak Rh-negatif kişi genellikle Rh-pozitif kan aldıktan sonra veya Rh-negatif anne Rh-pozitif bebek doğurduğunda anti-D geliştirir. [[K7 s. 2262]] D antijenine bir kez maruz kalındığında olasılık %50–70’tir. [[K7 s. 2263]]</li>
<li><b>Diğer sistemler.</b> Lewis, P, Ii, MNS, Kidd, Kell, Duffy, Lutheran, Xg, Sid, Cartright, YK, Ss ve Chido Rodgers da eritrosit antijen sistemleridir. [[K7 s. 2262]] Kell, Kidd, Duffy ve Ss önemli istisnalardır, diğerlerine karşı alloantikorlar seyrek olarak ciddi hemolize yol açar. [[K7 s. 2262]]</li></ul>
<p><a href="#/dersler/fizyoloji/73">Transfüzyonun fizyolojik temeli →</a></p></section>
<section class="wrap blk ders-sec" id="kl25b-test"><h2>Uyumluluk testinde hangi örnekler karşılaşır?</h2>
<p class="intro">Amaç, verilecek eritrositteki antijen ile alıcının antikoru arasındaki reaksiyonu önceden saptamak ve önlemektir. [[K7 s. 2263]] En ağır reaksiyonlar ABO uyumsuzluğunda görülür: doğal antikor yabancı antijene bağlanır, komplemanı etkinleştirir ve damar içinde hemoliz gelişebilir. [[K7 s. 2263]]</p>
${kl25bSekil('test','Hücrenin ve serumun kime ait olduğunu izleyin')}
<p><b>ABO–Rh testi.</b> Hastanın eritrositleri anti-A ve anti-B içeren serumla sınanarak grup belirlenir. [[K7 s. 2263]] Doğal ABO antikorları hemen herkeste bulunduğundan grup, hastanın serumu antijeni bilinen eritrositlerle sınanarak doğrulanır. [[K7 s. 2263]] Rh durumu anti-D ile saptanır, Rh-negatif hastanın serumunda anti-D aranır. [[K7 s. 2263]]</p>
<p><b>Antikor taraması (indirekt Coombs)</b> ABO dışındaki hemolitik reaksiyonlara en sık yol açan serum antikorlarını araştırır ve 45 dakika sürer. [[K7 s. 2263]] Tüm donör kanlarında rutin uygulanır, olası alıcılarda da sıklıkla çapraz karşılaştırma yerine istenir. [[K7 s. 2263]]</p>
<p>Çapraz karşılaştırma transfüzyonu taklit eder: donör eritrositleri alıcının serumuyla karıştırılır. [[K7 s. 2263]] <b>Üç işlevi</b> ABO ve Rh grubunu doğrulamak, diğer kan grubu sistemlerine karşı antikorları tanımak ve düşük titreli ya da güç aglütinasyon yapan antikorları yakalamaktır. [[K7 s. 2263–2264]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-karar"><h2>Tarama yeterli mi, ünite şimdi mi gerekli?</h2>
<p class="intro">Planlı cerrahide üniteye gereksinim olasılığı test seçimini etkilerken hızla kan kaybeden hastada gruplama bile tamamlanmadan transfüzyon gerekebilir. [[K7 s. 2264]]</p>
${kl25bSekil('karar','Klinik durumu seçip hangi güvenceyi elde ettiğinizi görün')}
<p><b>Grup ve tarama mı, grup ve çapraz karşılaştırma mı?</b> Tarama negatifken çapraz karşılaştırmasız verilen ABO ve Rh uyumlu eritrositte ciddi hemolitik reaksiyon sıklığı 10.000’de birden azdır. [[K7 s. 2264]] Bu nedenle çapraz karşılaştırma önceden çoğu zaman yalnız tarama pozitifse, transfüzyon olasılığı yüksekse veya alloimmünizasyon riski varsa yapılır. [[K7 s. 2264]]</p>
<p><b>Süreyi yorumlayın.</b> Antikor taraması ile tam çapraz karşılaştırma yaklaşık aynı süreyi alır, ancak aranan antikorların kapsamı ve kullanılan eritrosit örneği farklıdır. [[K7 s. 2263–2264]] Tam çapraz karşılaştırma 45 dakika ve ek maliyet gerektirir. [[K7 s. 2264]] Tarama panelinin olağan kapsamı dışında kalan seyrek antikorları da saptayabildiği için en yüksek güvenliği sağlar. [[K7 s. 2264]]</p>
<p>Acil seçimde “evrensel donör” ifadesi, alıcının grubu belirsizken kullanılabilen O Rh-negatif <b>eritrositleri</b> tarif eder. [[K7 s. 2264]] Masif transfüzyon protokollerinde ve travma resüsitasyonunda eritrosit, taze donmuş plazma ve trombositler sıklıkla dengeli oranda (1:1:1) kullanılır. [[K7 s. 2264]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-banka"><h2>Bir ünite tam kandan hangi ürünler elde edilir?</h2>
<p class="intro">Toplanan ünitelerin hemen hepsi eritrosit, trombosit ve plazmaya ayrıldığı için sivil uygulamada transfüzyona hazır tam kan nadir bulunur. [[K7 s. 2265]]</p>
${kl25bSekil('banka','Ayırma işlemini seçerek ürünün kökenini izleyin')}
<div class="viz kl25b-sekil"><div class="viz-head"><h3>Kan bankasından dört temel bileşen</h3></div><div data-viz="kl25b_bilesenler"></div><p class="viz-cap" aria-live="polite">Eritrosit (1–6 °C), taze donmuş plazma, trombosit (20–24 °C) ve kriyopresipitat. [[K7 s. 2265]]</p></div>
<p><b>Bağışçı ve ünite taraması.</b> Önce bağışçı veya alıcıya zarar verebilecek tıbbi durumlar dışlanır. [[K7 s. 2264]] Alınan kanın grubu belirlenir, antikor taraması yapılır ve hepatit B, hepatit C, sifiliz ile insan immün yetmezlik virüsü açısından test edilir. [[K7 s. 2264]]</p>
<p><b>Koruyucu çözelti.</b> En sık kullanılan CPDA-1’de sitrat kalsiyumu bağlayarak pıhtılaşmayı engeller, fosfat tampon görevi görür. [[K7 s. 2264–2265]] Dekstroz eritrosite enerji sağlar, adenozin ise adenozin trifosfat (ATP) sentezi için öncüldür. [[K7 s. 2265]]</p>
<div class="kl25b-kartlar">
<div class="card"><h3>Eritrosit</h3><p>CPDA-1 ile 35 gün saklanabilir, ardından hücre canlılığı hızla azalır. [[K7 s. 2265]] AS-1 (Adsol) veya AS-3 (Nutrice) raf ömrünü 6 haftaya uzatır. [[K7 s. 2265]]</p><p>Olağan saklama sıcaklığı 1–6 °C’dir. [[K7 s. 2265]] Nadir fenotipler için genellikle hipertonik gliserolde dondurma seçilir ve saklama süresi 10 yıla ulaşabilir. [[K7 s. 2265]]</p></div>
<div class="card"><h3>Trombosit</h3><p>20–24 °C’de 5 gün saklanabilir. [[K7 s. 2265]] Günümüzde çoğu trombosit aferezle toplanır ve bir aferez ünitesi, tam kandan hazırlanan 6–8 ünitedeki trombosit sayısına eşdeğerdir. [[K7 s. 2265]]</p></div>
<div class="card"><h3>Plazma</h3><p>Saklama için dondurulur ve çözüldükten sonra 24 saat içinde transfüze edilmelidir. [[K7 s. 2265]]</p></div></div>
<p><b>Lökosit azaltma.</b> ABD dahil birçok ülke, transfüzyonla ilişkili ateşli reaksiyon, enfeksiyon ve immün baskılanma riskini azaltmak amacıyla lökositi azaltılmış ürünleri hızla benimsemiştir. [[K7 s. 2265]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-set"><h2>Eritrosit ünitesini hastaya bağlamadan önce</h2>
<p class="intro">Kan bankası kaynaklarının verimli kullanılması için eritrositler genellikle süspansiyon olarak verilir. [[K7 s. 2266]] Cerrahi hastada ayrıca hacim gerekiyorsa ikinci bir damar yolundan eşzamanlı kristalloid veya kolloid uygulanabilir. [[K7 s. 2266]]</p>
${kl25bSekil('set','Üniteyi, filtreyi ve ısıtılacak hattı resim üzerinde bulun')}
<p>İntraoperatif eritrosit transfüzyonunda kan infüzyon sırasında 37 °C’ye ısıtılmalıdır. [[K7 s. 2266]] Özellikle 2–3 üniteden fazla verilecekse ısıtmanın ihmal edilmesi derin hipotermiye yol açabilir. [[K7 s. 2266]]</p>
<p>Depolanmış kanda 2,3-difosfogliserat (2,3-DPG) düzeyi genellikle düşüktür. [[K7 s. 2266]] Hipotermi de eklenince hemoglobin–oksijen ayrışma eğrisi belirgin biçimde sola kayabilir ve kuramsal olarak doku hipoksisini kolaylaştırabilir. [[K7 s. 2266]] <a href="#/dersler/fizyoloji/08">Oksijen taşınması ve ayrışma eğrisi →</a></p></section>
<section class="wrap blk ders-sec" id="kl25b-plazma"><h2>Taze donmuş plazma hangi açığı kapatır?</h2>
<p class="intro">Taze donmuş plazma (TDP), pıhtılaşma faktörlerinin çoğu dahil tüm plazma proteinlerini içerir. [[K7 s. 2266]]</p>
${kl25bSekil('plazma','Başlangıç dozu, ünite başına yanıt ve tedavi hedefini ayırın')}
<ul><li><b>Faktör replasmanı.</b> İzole faktör eksikliği, varfarin etkisinin geri çevrilmesi ve karaciğer hastalığına bağlı koagülopatinin düzeltilmesi kitabın saydığı endikasyonlardır. [[K7 s. 2266]]</li>
<li><b>Süren kanama.</b> Masif transfüzyon alan hastada trombosit verildikten sonra kanama sürüyorsa TDP kullanılabilir. [[K7 s. 2266]] Antitrombin III eksikliği veya trombotik trombositopenik purpurası olan hastalar da yarar görür. [[K7 s. 2266]]</li>
<li><b>İzlem.</b> Yazarlar koagülopatide TDP ve trombosit uygulamasını tromboelastografi (TEG), rotasyonel tromboelastometri (ROTEM) veya Sonoclot gibi hasta başı testlerle yönlendirmeyi önerir. [[K7 s. 2266]]</li>
<li><b>Uyum ve güvenlik.</b> Her TDP ünitesinin enfeksiyon riski bir ünite tam kanla aynıdır ve bazı alıcılar plazma proteinlerine duyarlanabilir. [[K7 s. 2266]] Kitaba göre genellikle ABO uyumlu ünite seçilir, ancak bu zorunlu tutulmaz. [[K7 s. 2266]] TDP de genellikle transfüzyondan önce 37 °C’ye ısıtılmalıdır. [[K7 s. 2266]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl25b-hucre"><h2>Trombosit ve granülosit hangi durumda seçilir?</h2>
<p class="intro">Trombosit seçiminde kanama, hücre sayısı ve işlevi birlikte değerlendirilir. [[K7 s. 2267]] Granülosit için belirleyici durum ise nötropeniye eşlik eden, antibiyotiğe yanıtsız bakteriyel enfeksiyondur. [[K7 s. 2267]]</p>
${kl25bSekil('hucre','Başlangıç sayısını ve ünite türünü değiştirin')}
<div class="note"><b>Atlas notu · Trombosit sayılarının birimi.</b> Kitap 10.000–20.000 gibi sayıları ×10⁹/L ile birlikte basar. [[K7 s. 2267]] Bu sayıların doğru birimi /µL’dir (10.000/µL = 10 × 10⁹/L).</div>
<dl class="kl25b-degerler"><dt>Spontan kanama</dt><dd>Sayı 10.000–20.000/µL’nin altındaysa spontan kanama riski arttığı için profilaktik trombosit endikedir. [[K7 s. 2267]]</dd>
<dt>Cerrahi veya invaziv işlem</dt><dd>50.000/µL altında ameliyatta kan kaybı artar ve işlem öncesinde sıklıkla profilaktik trombosit verilir. [[K7 s. 2267]] Sayı 50.000/µL’nin üzerindeyse ve trombosit işlevi normalse vajinal doğum veya küçük cerrahi işlemler yapılabilir. [[K7 s. 2267]]</dd>
<dt>Beklenen sayısal artış</dt><dd>Tam kandan hazırlanan bir üniteyle 5.000–10.000/µL, bir aferez ünitesiyle 30.000–60.000/µL artış beklenebilir. [[K7 s. 2267]]</dd></dl>
<p><b>ABO ve sağkalım.</b> Verilen trombositler genellikle 1–7 gün yaşar. [[K7 s. 2267]] ABO uyumu tercih edilir ve sağkalımı uzatabilir, ancak zorunlu değildir. [[K7 s. 2267]] Çok sayıda ABO uyumsuz ünite verilirse her ünitedeki 70 mL plazmanın anti-A veya anti-B antikorları alıcının eritrositlerinde hemolize yol açabilir. [[K7 s. 2267]]</p>
<p><b>Rh ve duyarlanma.</b> Rh-pozitif trombosit ünitesinde kalan az sayıdaki eritrosit, Rh-negatif alıcıyı duyarlılaştırabilir. [[K7 s. 2267]] Rh immünoglobulini bu maruziyetten sonra duyarlanmaya karşı koruma sağlayabilir. [[K7 s. 2267]]</p>
<p><b>Granülosit desteği.</b> Dolaşımdaki ömrü çok kısa olduğundan genellikle günde 10¹⁰ granülosit gerekir. [[K7 s. 2267]] Ünitenin ışınlanması graft-versus-host reaksiyonunu, pulmoner endotel hasarını ve diğer lökosit transfüzyonu sorunlarını azaltır, ancak granülosit işlevini bozabilir. [[K7 s. 2267]]</p>
<p>Granülosit koloni uyarıcı faktör (G-CSF) ve granülosit-makrofaj koloni uyarıcı faktörün (GM-CSF) kullanılabilir olması granülosit transfüzyonu gereksinimini büyük ölçüde azaltmıştır. [[K7 s. 2267]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-travma"><h2>Ağır travmada dengeli başlangıç, koagülopatide hedefli tedavi</h2>
<p class="intro">Askerî travma deneyiminden sivil travma bakımına geçen hasar kontrol resüsitasyonunda, her eritrosit ünitesine birer ünite TDP ve trombosit eşlik eder (1:1:1). [[K7 s. 2268]] Bu erken eşit oranlı yaklaşım, travmaya bağlı koagülopatiyi önlemeyi veya düzeltmeyi amaçlar. [[K7 s. 2268]]</p>
${kl25bSekil('travma','Erken replasmanı ve teste göre tedavi seçeneklerini karşılaştırın')}
<p>Cerrahide gereksiz kan ürünü kullanımı hem risk taşır hem de pahalı ve sınırlı kaynakları tüketir. [[K7 s. 2268]] Özellikle plazma, trombosit ve kriyopresipitatta uygun laboratuvar testleriyle yönlendirilen bir transfüzyon algoritması gereksiz kullanımı azaltır. [[K7 s. 2268]] Askerî travma, elektif kalp ve ortopedi cerrahisi çalışmalarına dayanarak kan kaybını azaltmak amacıyla sıklıkla profilaktik traneksamik asit veya epsilon-aminokaproik asit uygulanır. [[K7 s. 2268]] Protrombin kompleks konsantresi veya rekombinant faktör VIIa gibi faktör konsantreleri, yarar olası tromboz riskine ağır bastığında perioperatif koagülopati ve kanama tedavisine eklenir. [[K7 s. 2268]]</p></section>
<section class="wrap blk ders-sec" id="kl25b-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="kl25b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl25b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl25b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl25b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><span class="tag basic">Açılış sorusu</span><p>Ağır travmada hasta hızla kan kaybediyor ve kan grubu henüz kesinleşmedi. [[K7 s. 2264–2268]] Hangi eritrositle başlarsınız, üniteyi bağlarken neyi kontrol eder ve kanama sürdükçe bileşen seçimini nasıl yönlendirirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Sonuç beklenemiyorsa O Rh-negatif eritrosit kullanılabilir, grup biliniyorsa kısaltılmış çapraz karşılaştırmayla ABO uyumu beş dakikadan kısa sürede doğrulanır. [[K7 s. 2264]]</li>
<li>Her üniteyi kan bankası belgesi ve kimlik bilekliğiyle eşleştiririm, 170 µm filtreli set kullanır ve kanı infüzyon sırasında 37 °C’ye ısıtırım. [[K7 s. 2266]]</li>
<li>Ağır travmanın erken resüsitasyonunda her eritrosit ünitesine birer ünite TDP ve trombosit eklenmesi dengeli yaklaşımdır. [[K7 s. 2268]]</li>
<li>Kanama ve koagülopati sürerken uygun laboratuvar verileriyle bileşeni seçerim, TDP ve trombosit kararında hasta başı koagülasyon analizinden yararlanırım. [[K7 s. 2266–2268]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Hızlı kan kaybından başlayan iki dallı bir şemada ABO/Rh biliniyorsa ve bilinmiyorsa izlenecek yolu gösterin. [[K7 s. 2264]]</div>
<div class="note plain"><b>Ek sorular.</b> Taramada kullanılan eritrositle çapraz karşılaştırmadaki eritrosit nasıl ayrılır? [[K7 s. 2263]] Trombosit ünitesinin plazması ile içerdiği az sayıda eritrosit alıcı için hangi farklı riskleri taşır? [[K7 s. 2267]]</div></section>
<section class="wrap blk ders-sec" id="kl25b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Antikor taraması sık karşılaşılan ABO dışı antikorları arar, çapraz karşılaştırma seçilen ünitenin eritrositlerini alıcının serumuyla sınar. [[K7 s. 2263–2264]]</li>
<li>Her eritrosit ünitesinde kimlik eşleşmesi, filtre ve ısıtma ayrı güvenlik basamaklarıdır. [[K7 s. 2266]]</li>
<li>Erken ağır travmada eşit oranlı bileşen desteği, perioperatif koagülopatide ise laboratuvarla yönlendirilen bileşen seçimi öne çıkar. [[K7 s. 2268]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="25b"></div>
<div class="ders-gec"><a href="#/dersler/klinik/25a">← İntravasküler hacim değerlendirmesi, kristalloid/kolloidler ve perioperatif sıvı</a><a href="#/dersler/klinik/25c">Sonraki: Transfüzyon komplikasyonları, masif transfüzyon, kan koruma ve orak hücre hastalığı →</a></div></section>`
};
