VERI.sorular = VERI.sorular || {};
VERI.sorular['kl11c-1'] = {
  no: 1, kok: 'Böbrek yetmezliğinde genel anestezi için önermeleri değerlendirin.', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1284–1286]]',
  onermeler: [
    { t: 'Fistüllü kolda manşonla kan basıncı ölçülebilir.', d: false, n: 'Manşonun oluşturduğu bası fistülde tromboz riski taşır. [[K7 s. 1284]]' },
    { t: 'Hiperkalemi yoksa entübasyon için süksinilkolin düşünülebilir.', d: true, n: 'Kitap bu koşulda süksinilkolin dozunu 1,5 mg/kg olarak verir. [[K7 s. 1285]]' },
    { t: 'Anemide kalp debisinin artması dokulara oksijen sunumunu destekler.', d: true, n: 'Artmış debi, anemide oksijen sunumunu koruyan başlıca telafi mekanizmasıdır. [[K7 s. 1285]]' },
    { t: 'Morfinin etkisi böbrek yetmezliğinde kısalır.', d: false, n: 'Morfin kullanılabilir ancak etkisi uzayabilir. [[K7 s. 1285]]' },
    { t: 'Laktatlı Ringer çözeltisi 4 mEq/L potasyum içerir.', d: true, n: 'Bu potasyum yükü, özellikle hiperkalemide yüksek hacimde replasman gerektiğinde önemlidir. [[K7 s. 1286]]' }
  ]
};
VERI.sorular['kl11c-2'] = {
  no: 2, kok: 'Azalmış böbrek rezervinde risk ve izlem için önermeleri değerlendirin.', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1286–1288]]',
  onermeler: [
    { t: 'Kreatinin klirensi 40–60 mL/dk olan hastalar genellikle belirtisizdir.', d: true, n: 'Hafif bozuklukta klinik belirti görülmese de böbrek rezervi azalmıştır. [[K7 s. 1286]]' },
    { t: 'İdrar çıkışının sürmesi böbrek işlevinin korunduğunu kanıtlar.', d: false, n: 'İdrar çıkışı izlenmelidir ancak tek başına işlevin korunduğunu göstermez. [[K7 s. 1287]]' },
    { t: 'Düşük doz dopaminin perioperatif böbrek koruyucu etkisi kanıtlanmıştır.', d: false, n: 'Bu amaçla dopamin infüzyonunun etkinliğini destekleyen kanıt bulunmadığı belirtilir. [[K7 s. 1287]]' },
    { t: 'Hipovolemik hastada anestezi indüksiyonu hipotansiyona yol açabilir.', d: true, n: 'Dolaşan hacim yetersizse indüksiyonla basınç sık düşer ve renal perfüzyon daha da bozulabilir. [[K7 s. 1288]]' },
    { t: 'İdrar çıkışı izlemi anlamlı kan kaybında gereksizdir.', d: false, n: 'Kan ya da sıvı kaybı belirginse hemodinami ve idrar çıkışı yakın izlenir. [[K7 s. 1287]]' }
  ]
};
VERI.sorular['kl11c-3'] = {
  no: 3, kok: 'Renovasküler hipertansiyonlu hastada önermeleri değerlendirin.', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1289–1292]]',
  onermeler: [
    { t: 'Proksimal renal arter darlığının tipik nedeni aterom plağıdır.', d: true, n: 'Olguların yaklaşık üçte ikisinde proksimal darlık ateromatözdür. [[K7 s. 1290]]' },
    { t: 'Darlığın işlevsel etkisini araştırmak için iki renal venden renin örnekleri alınabilir.', d: true, n: 'Selektif venöz örnekleme her böbrekten gelen kandaki plazma renin aktivitesini değerlendirmeyi sağlar. [[K7 s. 1290]]' },
    { t: 'Bilateral renal arter darlığında ACE inhibitörü böbrek yetmezliğini tetikleyebilir.', d: true, n: 'Bu risk nedeniyle kitap bilateral darlıkta ACE inhibitörlerini kontrendike sayar. [[K7 s. 1291]]' },
    { t: 'Revaskülarizasyondan hemen sonra arter basıncı genellikle kararlıdır.', d: false, n: 'Geç dönemde düzelme beklenebilse de erken dönemde basınç sıklıkla dalgalanır. [[K7 s. 1292]]' },
    { t: 'Bildirilen operatif ölümlerin çoğu miyokart enfarktüsüyle ilişkilidir.', d: true, n: 'Kitap bu ilişkiyi ileri yaşta eşlik eden koroner hastalığın sıklığıyla açıklar. [[K7 s. 1292]]' }
  ]
};

const KL11C_OKUMA = {
  entubasyon: [
    'Hiperkalemi saptanmamışsa endotrakeal entübasyonu kolaylaştırmak için 1,5 mg/kg süksinilkolin kullanılabilir. [[K7 s. 1285]]',
    'Hiperkalemide roküronyum 1 mg/kg, veküronyum 0,1 mg/kg ya da sisatraküryum 0,15 mg/kg düşünülebilir. [[K7 s. 1285]]',
    'Hiperkalemide diğer bir seçenek, kas gevşetici vermeden propofol ve lidokain ile indüksiyon ve entübasyondur. [[K7 s. 1285]]'
  ],
  fistul: [
    'Arteriyovenöz fistülü olan koldan manşonla kan basıncı ölçmeyin; bası fistülde tromboza yol açabilir. [[K7 s. 1284]]',
    'Kontrolü güç hipertansiyonda sürekli invaziv veya noninvaziv basınç izlemi gerekebilir. [[K7 s. 1284]]'
  ],
  ventilasyon: [
    'Spontan ventilasyon yetersiz kaldığında CO₂ giderek birikir ve solunumsal asidoz mevcut asidemiyi ağırlaştırabilir. [[K7 s. 1285]] Dolaşım ciddi biçimde baskılanabilir, serum potasyumu tehlikeli düzeylere çıkabilir. [[K7 s. 1285]]',
    'Solunumsal alkaloz hemoglobinin oksijen ayrışma eğrisini sola kaydırır. [[K7 s. 1285]] Önceden var olan hipokalsemi ağırlaşabilir ve serebral kan akımı azalabilir. [[K7 s. 1285]]'
,
    'Genel anestezideki böbrek yetmezliği hastasında kontrollü ventilasyon düşünülür; amaç CO₂ birikiminden de solunumsal alkalozdan da kaçınmaktır. [[K7 s. 1285]]'
  ],
  sivi: [
    'Fizyolojik etkisi sınırlı yüzeysel bir işlemde yalnız hissedilmeyen sıvı kayıplarını karşılamak yeterlidir. [[K7 s. 1285]]',
    'İdame veya resüsitasyon için önemli miktarda hacim gerektiğinde izotonik kristalloid, kolloid ya da ikisi birlikte kullanılabilir. [[K7 s. 1285]] Hiperkloremi böbrek işlevini olumsuz etkileyebildiğinden veriler Plasma-Lyte veya laktatlı Ringer gibi dengeli kristalloidlerin klorürden zengin %0,9 saline tercih edilmesini destekler. [[K7 s. 1285–1286]]',
    'Alkaloza hipokloremi eşlik ediyorsa tercih değişir ve dengeli kristalloid yerine %0,9 salin öne çıkar. [[K7 s. 1286]]',
    'Hiperkalemik hastaya büyük hacim vermek gerekiyorsa 4 mEq/L potasyum içeren laktatlı Ringer çözeltisinden kaçınılır. [[K7 s. 1286]]'
  ],
  rezerv: [
    'Böbreğin işlevsel rezervi geniştir: kreatinin klirensiyle değerlendirilen glomerüler filtrasyon hızı 120’den 60 mL/dk’ya düşerken klinik belirti veya bulgu ortaya çıkmayabilir. [[K7 s. 1286]]',
    'Klirens 40–60 mL/dk aralığında olduğunda hasta çoğu kez yakınma bildirmez. [[K7 s. 1286]] Bu hafif bozuklukta kalan işlevi korumak için normal dolaşan hacim ve normal böbrek perfüzyonu sürdürülmelidir. [[K7 s. 1286]]',
    'Kreatinin klirensinin 25–40 mL/dk’ya inmesi orta derecede bozukluğu, yani renal yetersizliği ifade eder. [[K7 s. 1286]] Azotemi daima vardır, hipertansiyon ve anemi sık görülür. [[K7 s. 1286]]'
  ],
  perfuzyon: [
    'Başlangıçta böbrek perfüzyonu zaten azalmış olabilir: hipovolemi üzerine anestezi indüksiyonu eklendiğinde arter basıncı sıklıkla düşer. [[K7 s. 1288]]',
    'Vazopresör verilmezse hipotansiyon genellikle entübasyon veya cerrahi uyarıya kadar sürer. [[K7 s. 1288]] Basınçtaki ilk düşüşün ardından sempatik uyarı ya da ilaçlar renal vazokonstriksiyona yol açarak perfüzyonu daha da azaltabilir. [[K7 s. 1288]]',
    'Perfüzyon azalması sürerse ameliyat sonrasında böbrek işlev bozukluğu veya yetmezliği gelişmesine katkıda bulunabilir. [[K7 s. 1288]] Bu gidişi önlemek için müdahale zamanı indüksiyondan öncedir: yeterli preoperatif hidrasyon çoğu hastada bu olay dizisinin başlamasını engeller. [[K7 s. 1288]]',
    'Damar içi hacim indüksiyondan önce yeterliyse hipotansiyon, ardından gelen renal vazokonstriksiyon ve süren hipoperfüzyon dizisi çoğu hastada başlamaz. [[K7 s. 1288]]'
  ],
  darlik: [
    'Sol renal arterin aortadan çıktığı yerden böbreğe kadar uzanan yolunu izleyin. [[K7 s. 1289–1291]]',
    'Aortaya komşu sarı plak lümeni bu uçta daraltır; proksimal yerleşimli aterom, özellikle 55 yaşından büyük erkeklerde görülen darlık biçimidir. [[K7 s. 1290]]',
    'Resimde dış yüzü düzgün görünen distal segmenti bulun; fibromüsküler displaziye bağlı darlık tipik olarak bu tarafta, aorta çıkışından daha uzakta yerleşir. [[K7 s. 1290]]',
    'Darlığın ötesinde böbreğe ulaşan perfüzyon basıncının düşmesi renin salınımını uyarır. [[K7 s. 1289]]'
  ],
  girisim: [
    'İzole renal arter darlığı perkütan stentle düzeltilebilir. [[K7 s. 1291]] İşlem lokal anesteziyle, bilinçli sedasyon veya derin sedasyon altında yapılabilir. [[K7 s. 1291]]',
    'Aortorenal baypasta safen ven, sentetik greft ya da hipogastrik arter segmenti kullanılır. [[K7 s. 1291]] Tekniğe göre aort kros klempi yönetimi güçleştirir; anastomoz sırasında etkilenen böbreğe topikal soğutma uygulanabilir. [[K7 s. 1292]]',
    'Sol renal artere splenik arterden baypas yapılabilir. [[K7 s. 1291]] Her açık girişimde büyük kan kaybı olasılığı nedeniyle geniş lümenli damar yolu ve sürekli intraarteriyel basınç izlemi kullanılır; heparinizasyon kanamayı artırır. [[K7 s. 1292]]',
    'Hastaların çoğunda hipertansiyon zamanla düzelir veya belirgin hafifler. [[K7 s. 1292]] Bununla birlikte erken postoperatif dönemde basınç oldukça değişken olabildiğinden yakın hemodinamik takip ameliyattan sonra da sürdürülür. [[K7 s. 1292]]'
  ],
  girisim_res: [
    'Kesin tanı renal arteriyografiyle konur ve aynı seansta perkütan balon anjiyoplasti ile stent uygulanabilir. [[K7 s. 1290]]',
    'İzole renal arter darlığında perkütan stent lokal anestezi ve bilinçli ya da derin sedasyonla yapılabilir. [[K7 s. 1291]]'
  ]
};
const KL11C_NOT = {
  entubasyon: 'Karar akışı K7 metninden çizilmiştir; bu bölümde kitap şekli yoktur. [[K7 s. 1284–1285]]',
  fistul: 'İki kol görünümü şematiktir; sağda bilek AV fistülü, solda manşon ve IV kanül görünür (kanülün yeri kitapta anlatılmaz). [[K7 s. 1284]]',
  ventilasyon: 'Kapnogram ve panel eğrileri şematiktir; kitap bu etkiler için sayı vermez. [[K7 s. 1285]]',
  sivi: 'Klorür noktaları şematiktir; kitaptaki tek sayısal değer laktatlı Ringer’in 4 mEq/L potasyumudur. [[K7 s. 1286]]',
  rezerv: 'Klirens sınırları kitaptandır; nefron simgeleri normal 120 mL/dk’ya göre orantılıdır. [[K7 s. 1286]]',
  perfuzyon: 'Eğriler şematiktir; kitap sırayı anlatır, sayısal değer vermez. [[K7 s. 1288]]',
  girisim_res: 'Ön görünüm şematiktir; sol renal arter başlangıcında kesit penceresiyle stent ve plak gösterilmiştir. [[K7 s. 1290–1291]]',
  girisim: 'Ön görünüm, şematik; hastanın solu görüntünün sağındadır. [[K7 s. 1291–1292]]'
};
const kl11cSekil = (ad, baslik) => `<div class="viz kl11c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl11c_${ad}">${KL11C_OKUMA[ad].map(m => '<p>' + m + '</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${KL11C_NOT[ad] ? '<p class="viz-foot">' + KL11C_NOT[ad] + '</p>' : ''}</div>`;
const KL11C_NAV = [['induksiyon','İndüksiyon'],['idame','Ventilasyon ve idame'],['sivi','Sıvı seçimi'],['rezerv','Böbrek rezervi'],['perfuzyon','Perfüzyon'],['vaka','Renal arter darlığı'],['girisim','Revaskülarizasyon'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
SAYFALAR['dersler/klinik/11c'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 11 · Ders 11c',
  baslik: 'Böbrek yetmezliğinde ve hafif-orta böbrek bozukluğunda intraoperatif yönetim',
  lede: 'İndüksiyonda potasyum ve dolaşan hacim ilaç seçimini nasıl değiştirir? Böbrek rezervi azalmış bir hastada hangi bulgular perfüzyonu değerlendirmeye yardım eder?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL11C_NAV.map(([id, ad]) => '<button type="button" data-scroll="kl11c-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl11c-induksiyon"><h2>Böbrek yetmezliğinde indüksiyon</h2>
<p class="intro">Bulantı, kusma veya gastrointestinal kanama varsa hızlı seri indüksiyon ve entübasyon yapılmalı, entübasyon için ilaç seçerken hiperkalemi dikkate alınmalıdır. [[K7 s. 1284–1285]]</p>
${kl11cSekil('entubasyon','Entübasyon planını potasyuma göre seçin')}
<h3>İndüksiyondan önce</h3>
<ul><li><b>Monitörizasyon.</b> Böbrek hastalığı ve yetmezliğinde perioperatif komplikasyon riski artar; izlemin kapsamını hastanın genel durumu ve planlanan ameliyat belirler. [[K7 s. 1284]]</li>
<li><b>Manşonun yeri.</b> Arteriyovenöz fistülü olan koldan manşonla basınç ölçmeyin; bası fistülde tromboza yol açabilir. [[K7 s. 1284]] Kontrolü güç hipertansiyonda sürekli invaziv veya noninvaziv basınç izlemi gerekebilir. [[K7 s. 1284]] <a href="#/dersler/fizik/06b">Kan basıncını ölçme yöntemleri</a></li>
<li><b>Hacim ve genel durum.</b> Düşkün ya da kritik hastada ve yakın zamanda hemodiyaliz görüp göreceli hipovolemisi süren hastada indüksiyon ajanının dozunu azaltın. [[K7 s. 1284–1285]]</li></ul>
${kl11cSekil('fistul','Fistüllü hastada manşon ve damar yolu yerleşimi')}
<div class="card"><h3>İndüksiyon ajanı ve hava yolu yanıtı</h3><p>Sık kullanılan seçenekler propofol 1–2 mg/kg ve etomidat 0,2–0,4 mg/kg’dır. [[K7 s. 1285]] Hava yolu girişimi ve entübasyona hipertansif yanıtı azaltmak için bir opioid, esmolol veya lidokain kullanılabilir. [[K7 s. 1285]]</p></div>
</section>
<section class="wrap blk ders-sec" id="kl11c-idame"><h2>İdame sırasında kalp debisi ve ventilasyon</h2>
<p class="intro">Anemide dokulara oksijen sunumunu telafi eden başlıca mekanizma artmış kalp debisidir; hipertansiyonu kontrol ederken debiyi mümkün olduğunca koruyun. [[K7 s. 1285]]</p>
${kl11cSekil('ventilasyon','Ventilasyon değişirse hangi organlar etkilenir?')}
<p>Genel anestezi alan böbrek yetmezliği hastasında kontrollü ventilasyon düşünülmelidir. [[K7 s. 1285]] Solunum planında hem karbondioksit birikiminin hem de solunumsal alkalozun sonuçlarını hesaba katın. [[K7 s. 1285]]</p>
<div class="cols"><div class="card"><h3>İdame seçenekleri</h3><p>Volatil anestezikler ve propofol idameye uygundur; opioid seçenekleri arasında fentanil, sufentanil, alfentanil ve remifentanil yer alır. [[K7 s. 1285]]</p></div><div class="card"><h3>Morfin ve meperidin</h3><p>Morfin kullanılabilir, ancak etkisi uzayabilir. [[K7 s. 1285]] Meperidinin metaboliti normeperidin biriktiği için meperidinden kaçının. [[K7 s. 1285]]</p></div></div></section>
<section class="wrap blk ders-sec" id="kl11c-sivi"><h2>Ne kadar sıvı, hangi çözelti?</h2>
<p class="intro">Sıvı seçimini önce işlemin yol açtığı kayıp, ardından hastanın klorür, potasyum ve asit–baz durumu belirler. [[K7 s. 1285–1286]]</p>
${kl11cSekil('sivi','Klinik durumu değiştirerek sıvı seçin')}
<ul><li><b>Üremi.</b> Üremiye eşlik eden glukoz intoleransı nedeniyle glukoz içermeyen çözeltiler kullanılmalıdır. [[K7 s. 1286]]</li>
<li><b>Kan kaybı.</b> Klinik gereksinime göre kolloid veya eritrosit süspansiyonu ile replasman yapılır. [[K7 s. 1286]] Allojenik kan transfüzyonuna eşlik eden immün baskılanma, ileride böbrek nakli yapılırsa greft reddi olasılığını azaltabilir. [[K7 s. 1286]]</li>
<li><b>Hidroksietil nişasta.</b> Kritik hastada, önceden böbrek işlevi bozuk hastada veya hacim resüsitasyonunda kullanımı akut böbrek hasarı (ABH) ve ölüm riskinde artışla ilişkilidir. [[K7 s. 1286]] Kitap, diğer koşullardaki kullanımının tartışmalı olduğunu ve araştırıldığını belirtir. [[K7 s. 1286]]</li>
<li><b>Replasmanın takibi.</b> Hangi çözeltinin kullanılacağına karar verdikten sonra ne kadar sıvı verileceğini dolaşımın durumuna göre değerlendirin. [[K7 s. 1285–1286]] Atım hacmi ve kalp debisinin noninvaziv ölçümleri intraoperatif sıvı tedavisine rehberlik edebilir. [[K7 s. 1286]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl11c-rezerv"><h2>Hafif ve orta bozuklukta böbrek rezervi</h2>
<p class="intro">Yakınması olmayan hastada bile kreatinin klirensindeki düşüş, ameliyat sırasında korunması gereken böbrek rezervinin azaldığını gösterebilir. [[K7 s. 1286]]</p>
${kl11cSekil('rezerv','Klirens aralığını klinik bulguyla eşleştirin')}
<p>Özellikle kalp cerrahisi ve aort rekonstrüksiyonu sonrası böbrek yetmezliği görece sıktır; orta derecede bozukluğu olan hastada anestezi yönetimi ileri yetmezlikteki kadar önemlidir. [[K7 s. 1286–1287]] <a href="#/dersler/fizyoloji/68">Renal filtrasyon ve geri emilim</a></p>
<h3>Akut kötüleşme riskini ne artırır?</h3>
<ul><li><b>Hacim ve perfüzyon.</b> İntravasküler hacim kaybı ve azalmış böbrek perfüzyonu postoperatif akut böbrek yetmezliğinin özellikle önemli nedenleridir. [[K7 s. 1287]]</li>
<li><b>Eşlik eden hastalık.</b> Sepsis, obstrüktif sarılık ve ezilme yaralanması önemli risk etkenleridir. [[K7 s. 1287]] Diyabet ile önceden var olan böbrek hastalığının birlikteliği perioperatif işlev kaybı ve yetmezlik riskini belirgin artırır. [[K7 s. 1287]]</li>
<li><b>İlaçlar ve kontrast.</b> Radyokontrast maddeler, bazı antibiyotikler, anjiyotensin dönüştürücü enzim (ACE) inhibitörleri ve nonsteroid antiinflamatuvar ilaçlar akut kötüleşmeye katkıda bulunabilir. [[K7 s. 1287]]</li></ul>
<h3>Koruyucu yaklaşım</h3>
<p>Postoperatif böbrek yetmezliği geliştiğinde mortalite %50’yi aşabildiğinden öncelik işlev kaybını önlemektir. [[K7 s. 1287]] Kalp ameliyatları, büyük aort rekonstrüksiyonları ve fizyolojik yükü ağır diğer girişimlerde yeterli hidrasyon ve renal kan akımının sürdürülmesi özellikle önemlidir. [[K7 s. 1287]]</p>
<p>Mannitol, düşük doz dopamin veya fenoldopam infüzyonu, kıvrım diüretikleri ve bikarbonat infüzyonunun bu amaçla kullanımı tartışmalıdır ve etkinliği kanıtlanmamıştır. [[K7 s. 1287]] K7, radyokontrast verilmeden önce uygulanan N-asetilsisteinin kontrasta bağlı ABH riskini azalttığını bildirir. [[K7 s. 1287]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitap N-asetilsisteinin kontrasta bağlı ABH riskini azalttığını söyler; doğrusu, büyük randomize çalışmalarda (ör. PRESERVE) yarar gösterilmemiştir ve güncel öneri koruma için yeterli hidrasyondur.</div></section>
<section class="wrap blk ders-sec" id="kl11c-perfuzyon"><h2>İndüksiyondan idameye renal perfüzyon</h2>
<p class="intro">Hafif ve orta böbrek bozukluğunda indüksiyon ajanını seçmekten daha önemli olan, indüksiyondan önce damar içi hacmin yeterli olmasını sağlamaktır. [[K7 s. 1288]]</p>
${kl11cSekil('perfuzyon','Hipovolemiden böbrek hasarına giden yolu izleyin')}
<h3>Ameliyata göre izlem</h3>
<ul><li><b>Sıvı kaybı azsa</b> Amerikan Anestezistler Derneğinin (ASA) temel monitörizasyon standartları uygulanır. [[K7 s. 1287]]</li>
<li><b>Kan veya sıvı kaybı belirginse</b> hemodinami ve idrar çıkışı yakın izlenir; idrar çıkışının 0,5 mL/kg/saat üzerinde olması tercih edilir. [[K7 s. 1287]] Diürezin sürmesi böbrek işlevinin korunduğunu garanti etmez. [[K7 s. 1287]]</li>
<li><b>Basınç hızla değişebilecekse</b> sürekli invaziv arter basıncı izlemi önemlidir. [[K7 s. 1287–1288]] Kontrolü kötü hipertansiyon ve sempatik uyarı, kardiyak ön yük veya ard yükte ani değişiklik beklenen girişimler bu gruba girer. [[K7 s. 1287–1288]]</li></ul>
<h3>İdamede perfüzyon neden düşer?</h3>
<div class="cols"><div class="card"><h4>Cerrahi nedenler</h4><p>Kanama, damar oklüzyonu, abdominal kompartman sendromu ve arteriyel emboliler böbrek işlevini bozabilir. [[K7 s. 1288]]</p></div>
<div class="card"><h4>Anestezi ve ventilasyon</h4><p>Miyokart depresyonu veya vazodilatasyon hipotansiyona, pozitif basınçlı ventilasyon venöz dönüşte azalmaya yol açabilir. [[K7 s. 1288]] Sempatoadrenal aktivasyon ve antidiüretik hormon salınımı da dolaylı olarak etkilidir. [[K7 s. 1288]]</p></div></div>
<p>İdame ajanlarının tümü kabul edilebilir; uzun süre düşük gaz akımıyla uygulanan sevofluran olası istisnadır. [[K7 s. 1288]] Damar içi hacmi normal ya da normalin biraz üzerinde tutacak miktarda intravenöz sıvı verildiğinde bu olumsuz etkilerin birçoğu önlenebilir veya geri döndürülebilir. [[K7 s. 1288]]</p>
<p>Ağırlıklı α-adrenerjik etkili fenilefrin ve norepinefrinin yüksek dozları böbrek işlevini olumsuz etkileyebilir. [[K7 s. 1288]] Hipotansiyonun nedenini düzeltecek transfüzyon gibi önlemler alınana kadar küçük aralıklı vazokonstriktör dozları veya kısa infüzyonlar böbrek kan akımını sürdürmeye yardım edebilir. [[K7 s. 1288]]</p>
<p>Önceden ABH veya yetmezliği olanlarda ve ABH riski taşıyanlarda yazarlar, sıvı verirken atım hacmi ve kalp debisinin noninvaziv takibinden yararlanır. [[K7 s. 1289]] Sıvı yüklenmesi kaygısı haklıdır; ancak diürezi normal hastada gereksinime uygun replasman ve izlemle akut sorun nadirdir. [[K7 s. 1289]] Yazarlar aşırı sıvı yükünün sonuçlarının ABH veya böbrek yetmezliğinin sonuçlarından daha kolay tedavi edilebildiğini vurgular. [[K7 s. 1289]]</p></section>
<section class="wrap blk ders-sec" id="kl11c-vaka"><h2>Vaka · Yeni başlayan hipertansiyon</h2>
<div class="card"><p>59 yaşında bir erkekte yakın zamanda hipertansiyon gelişmiş; sol renal arter darlığına stent planlanıyor ve ameliyat öncesi kan basıncı 180/110 mmHg ölçülüyor. [[K7 s. 1289]]</p></div>
${kl11cSekil('darlik','Sol renal arterde plağın yeri ve etkilediği böbrek')}
<p>Tek veya iki taraflı darlık, lezyonun distalinde perfüzyon basıncını azaltır ve jukstaglomerüler aygıttan renin salınımını tetikler. [[K7 s. 1289]] Dolaşımda artan anjiyotensin II periferik vazokonstriksiyona, aldosteron sodyum tutulumuna yol açar; sonuçta sistemik hipertansiyon sıklıkla ağırdır. [[K7 s. 1289]] <a href="#/dersler/fizyoloji/67">Böbrek anatomisi ve kan akımı</a></p>
<h3>Hangi bulgular darlığı düşündürür?</h3>
<ul><li><b>Başlangıç biçimi.</b> Çalışmaların çoğuna göre hipertansiyon olgularının %2–5’i renovasküler kökenlidir. [[K7 s. 1289]] Tipik öykü 35 yaşından önce veya 55 yaşından sonra görece ani başlangıçtır; önceden hipertansif hastada her yaşta akselere veya malign hipertansiyon gelişebilir. [[K7 s. 1289]]</li>
<li><b>Dağılım.</b> Yaklaşık üçte ikisinde proksimal aterom vardır; bunlar tipik olarak 55 yaşından büyük erkeklerdir. [[K7 s. 1290]] Kalan yaklaşık üçte birinde darlık daha distaldedir; neden çoğunlukla 35 yaşından genç kadınlarda görülen fibromüsküler hiperplazi (displazi) biçimindeki arter duvarı malformasyonudur. [[K7 s. 1290]] Renovasküler hipertansiyonlu hastaların %30–50’sinde darlık iki taraflıdır. [[K7 s. 1290]]</li>
<li><b>Daha seyrek nedenler.</b> Disekan anevrizma, emboli, poliarteritis nodoza, radyasyon, travma, retroperitoneal fibrozis veya tümöre bağlı dış bası ve renal arter hipoplazisi darlık yapabilir. [[K7 s. 1290]]</li>
<li><b>Sekonder hiperaldosteronizm.</b> Sodyum tutulumu ödemle kendini gösterebilir; metabolik alkaloz ve hipokalemi görülebilir. [[K7 s. 1290]] Hipokalemi kas güçsüzlüğüne, poliüriye, hatta tetaniye yol açabilir. [[K7 s. 1290]]</li></ul>
<p>Renovasküler hipertansiyon cerrahi veya mekanik girişimle düzeltilebilen az sayıdaki hipertansiyon nedenindendir; diğer örnekler aort koarktasyonu, feokromositoma, Cushing hastalığı ve primer hiperaldosteronizmdir. [[K7 s. 1289]]</p>
<h3>Şüpheden kesin tanıya</h3>
<p>Öyküye karnın orta bölümünde üfürüm eşlik edebilir; tanı laboratuvar ve görüntüleme ile doğrulanır. [[K7 s. 1290]] Kesin tanıyı renal arteriyografi koydurur ve aynı seansta perkütan balon anjiyoplasti ile stent uygulanabilir. [[K7 s. 1290]]</p>
<p>Arteriyografi anatomik darlığı gösterir; bu darlığın böbrek üzerindeki işlevsel etkisi ayrı bir sorudur. [[K7 s. 1290]] Bu etkiyi araştırmak için her iki renal ven selektif olarak kateterize edilip her böbrekten gelen kanda plazma renin aktivitesi ölçülebilir. [[K7 s. 1290]] Anjiyoplasti sonrası bir yılda yeniden darlık oranı %15’in altında tahmin edilir; anjiyoplasti ve stente uygun olmayan hastalar cerrahiye yönlendirilir. [[K7 s. 1290]]</p></section>
<section class="wrap blk ders-sec" id="kl11c-girisim"><h2>Revaskülarizasyonda anestezi planı</h2>
<p class="intro">Girişimden önce ideal olarak arter basıncı iyi kontrol edilir; açık cerrahide anestezi tekniğini genellikle hastanın kardiyovasküler işlevi belirler. [[K7 s. 1290–1292]]</p>
${kl11cSekil('girisim_res','Sol renal arterde perkütan stent yerleşimi')}
${kl11cSekil('girisim','Stent, açık cerrahi ve ameliyat sonrası izlem')}
<h3>Bu hastada stente hemen geçilir mi?</h3>
<p>Kitap, bu basınç değerini girişim kararı için sayısal bir eşik olarak kullanmaz; hastanın önce tıbbi tedavisinin düzenlenmesini ve arter basıncının olabildiğince iyi kontrol edilmesini ister. [[K7 s. 1290–1291]]</p>
<p>Hipertansiyon iyi kontrol edilmediğinde ameliyatta belirgin hipertansiyon, hipotansiyon, miyokart iskemisi ve aritmiler daha sık görülür. [[K7 s. 1290–1291]] Önceden var olan böbrek bozukluğunu değerlendirin ve hipokalemi gibi metabolik bozuklukları düzeltin. [[K7 s. 1291]] Endikasyon varsa eşlik eden aterosklerozun varlığı ve şiddeti ACC/AHA yaklaşımına göre değerlendirilir. [[K7 s. 1291]]</p>
<div class="cols"><div class="card"><h4>Basıncı kontrol etmek için</h4><p>Renin salınımı kısmen β₁ reseptörleri aracılığıyla gerçekleştiğinden perioperatif dönemde sık kullanılan β-blokerler özellikle etkilidir. [[K7 s. 1291]] Parenteral selektif metoprolol veya esmololün daha etkili olması beklense de nonselektif ajanlar benzer etkinlikte görünür. [[K7 s. 1291]] Kısa yarı ömrü ve titre edilebilmesi nedeniyle esmolol ameliyatta tercih edilebilir; doğrudan vazodilatörlerden klevidipin ve nikardipin de yararlıdır. [[K7 s. 1291]]</p></div>
<div class="card"><h4>İlaç seçiminde darlığın tarafı</h4><p>Her iki renal arter darsa ya da yalnız bir böbrek işlev görüyorsa ve darlık onun arterindeyse ACE inhibitörleri ve anjiyotensin reseptör blokerleri kontrendikedir. [[K7 s. 1291]] Bu hastalarda her iki ilaç grubu da böbrek yetmezliğini tetikleyebilir. [[K7 s. 1291]]</p></div></div>
<h3>Açık cerrahi seçenekleri</h3>
<ul><li>Transaortik renal endarterektomi veya safen ven, sentetik greft ya da hipogastrik arter segmentiyle aortorenal baypas yapılabilir. [[K7 s. 1291]]</li>
<li>Sol renal artere splenik arterden, sağ renal artere hepatik veya gastroduodenal arterden baypas yapılabilir. [[K7 s. 1291]]</li>
<li>Darlık içeren segment çıkarılıp renal arter aortaya yeniden anastomoze edilebilir; nadiren nefrektomi yapılır. [[K7 s. 1291]]</li></ul>
<h3>Açık girişimde izlem ve böbreğin korunması</h3>
<ul><li><b>Kanama ve klemp.</b> Büyük kan kaybı olasılığı geniş lümenli intravenöz erişimi zorunlu kılar; heparinizasyon kan kaybını artırır. [[K7 s. 1292]] Tekniğe göre aortaya kros klemp konması ve buna bağlı hemodinamik değişiklikler yönetimi güçleştirebilir. [[K7 s. 1292]]</li>
<li><b>Basınç ve akım.</b> Sürekli intraarteriyel basınç izlemi tüm açık girişimlerde kullanılır; santral venöz basınç izlemi sıklıkla yardımcıdır. [[K7 s. 1292]] Ventrikül işlevi kötü ise arteriyel nabız kontur analizi, özofageal Doppler veya transözofageal ekokardiyografiyle hedefe yönelik hemodinamik ve sıvı tedavisi düşünülmelidir; bu yaklaşım çoğu hastada uygun olabilir. [[K7 s. 1292]]</li>
<li><b>İskemi.</b> Hem darlık tarafındaki hem de sağlam böbreği korumak için yeterli hidrasyon, kalp debisi ve arter basıncı sürdürülür. [[K7 s. 1292]] Anastomoz sırasında etkilenen böbreğe topikal soğutma uygulanabilir. [[K7 s. 1292]]</li></ul>
<p>Bildirilen operatif mortalite %1–6’dır ve ölümlerin çoğu miyokart enfarktüsüyle ilişkilidir. [[K7 s. 1292]] Yazarlar bunun renovasküler hipertansiyonu olan yaşlı hastalarda koroner arter hastalığının görece sık olmasını yansıtabileceğini belirtir. [[K7 s. 1292]]</p></section>
<section class="wrap blk ders-sec" id="kl11c-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div data-viz="mtf" data-q="kl11c-1"></div><div data-viz="mtf" data-q="kl11c-2"></div><div data-viz="mtf" data-q="kl11c-3"></div></section>
<section class="wrap blk ders-sec" id="kl11c-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Sol renal artere stent</h3><p>59 yaşında, yeni hipertansiyon tanılı bir erkek sol renal arterine stent için hazırlanıyor; basıncı 180/110 mmHg. [[K7 s. 1289]] Bu bulguyu nasıl açıklarsınız? Girişim öncesinden derlenmeye kadar anestezi planınızı anlatın.</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Darlık sonrası perfüzyon basıncındaki düşüşü, renin salınımını, vazokonstriksiyonu ve sodyum tutulumunu ilişkilendirin. [[K7 s. 1289]]</li>
<li>Hipokalemi ve böbrek bozukluğunu araştırın; girişimden önce basıncı kontrol edin ve endikasyona göre aterosklerozu değerlendirin. [[K7 s. 1290–1291]]</li>
<li>Renin salınımındaki β₁ etkisinden hareketle beta blokajını açıklayın; bilateral darlıkta veya tek işlevsel böbreğin darlığında ACE inhibitörlerinin riskini belirtin. [[K7 s. 1291]]</li>
<li>Stent için lokal anestezi ve sedasyonu, açık girişim için geniş lümenli damar yolunu ve sürekli arter basıncı izlemini gerekçelendirin. [[K7 s. 1291–1292]]</li>
<li>Hidrasyon, kalp debisi ve arter basıncını koruyarak iki böbrekte de iskemi riskini azaltın. [[K7 s. 1292]]</li>
<li>Erken dönemde labil basınç nedeniyle yakın izlemi sürdürün ve operatif ölümlerin miyokart enfarktüsüyle ilişkisini hatırlayın. [[K7 s. 1292]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Renal arter darlığından başlayan şemayı anjiyotensin II ve aldosteron düzeyinde iki kola ayırın; her kolun hipertansiyona katkısını gösterin. [[K7 s. 1289]]</div>
<h3>Olası ek sorular</h3><ul><li>Darlığı hangi inceleme kesinleştirir, iki renal venden örnek almak hangi soruyu yanıtlar?</li><li>Açık revaskülarizasyonda heparinizasyon ve aort klempi hazırlığınızı nasıl değiştirir?</li><li>İndüksiyondan sonra basıncı düzelen bir hastada renal perfüzyon neden düşük kalabilir?</li></ul></section>
<section class="wrap blk ders-sec" id="kl11c-ozet"><h2>Özet</h2><ul class="ozet">
<li>Manşonu fistüllü koldan uzak tutun ve indüksiyon dozunu hastanın dolaşan hacmine göre ayarlayın. [[K7 s. 1284–1285]]</li>
<li>Entübasyon seçimini potasyuma göre yapın; idamede kalp debisini ve ventilasyonun asit–baz dengesine etkisini gözetin. [[K7 s. 1285]]</li>
<li>Sıvının hacmi kadar içeriği de önemlidir; hiperkalemi ile hipokloremik alkaloz farklı seçimler gerektirir. [[K7 s. 1285–1286]]</li>
<li>Rezervi azalmış böbrekte perfüzyonu korumak için indüksiyon öncesi hacim açığını giderin; tek başına idrar çıkışıyla yetinmeyin. [[K7 s. 1286–1288]]</li>
<li>Renal revaskülarizasyondan sonra hipertansiyon düzelebilir, ancak erken dönemde arter basıncı yakın takip gerektirir. [[K7 s. 1292]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="11c"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/11b">← Akut ve kronik böbrek yetmezliğinin sistemik etkileri ve preoperatif hazırlık</a><a href="#/dersler/klinik/12a">Sonraki: Sistoskopi, litotomi pozisyonu, TURP sendromu ve litotripsi →</a></nav></section>`
};
