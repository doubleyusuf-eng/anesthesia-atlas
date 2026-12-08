VERI.sorular = VERI.sorular || {};
VERI.sorular['kl20b-1'] = {
  no: 1, kok: 'Ameliyat çevresinde bilişsel değişim', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1740–1744]]',
  onermeler: [
    {t:'Normal yaşlanmada serebral otoregülasyon kaybolur.', d:false, n:'Kan akımı azalsa da metabolizmayla eşleşme ve otoregülasyon korunur. [[K7 s. 1740]]'},
    {t:'İlk haftada bozuk çıkan test ameliyat öncesinden var olan bozukluğu gösterebilir.', d:true, n:'Başlangıç düzeyi bilinmiyorsa testteki bozukluğun yeni olduğu söylenemez. [[K7 s. 1741]]'},
    {t:'Deliryum tanısı için nörodavranışsal test şarttır.', d:false, n:'Konfüzyonla seyreden deliryumun tanısı kliniktir. [[K7 s. 1741]]'},
    {t:'Cerrahi bekleyen yaşlıda kırılganlık postoperatif deliryumu öngörür.', d:true, n:'Kırılganlık ve önceden bozulmuş biliş, risk değerlendirmesinde önemlidir. [[K7 s. 1741]]'},
    {t:'Benzodiazepinler deliryumu önlemek için önerilir.', d:false, n:'Amerikan Geriatri Derneği bu ilaçlardan kaçınmayı önerir. [[K7 s. 1743]]'}
  ]
};
VERI.sorular['kl20b-2'] = {
  no: 2, kok: 'Yaşlanma ve anestezik gereksinimi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1745–1747]]',
  onermeler: [
    {t:'Kırk yaşından sonra MAC her on yılda %4 azalır.', d:true, n:'Kitap yaşa bağlı inhalasyon anesteziği gereksinimini bu azalmayla ifade eder. [[K7 s. 1745]]'},
    {t:'Yaşlıda midazolamın eliminasyon yarı ömrü yaklaşık yarıya iner.', d:false, n:'Yarı ömür yaklaşık %50 uzarken gereksinim yaklaşık %50 azalır. [[K7 s. 1747]]'},
    {t:'Fentanile artmış duyarlılık esas olarak farmakodinamiktir.', d:true, n:'Yaş, fentanilin farmakokinetiğini belirgin biçimde değiştirmez. [[K7 s. 1746]]'},
    {t:'Propofolün sistemik klirensi yaşla azalır.', d:true, n:'Sistemik klirens ve hızla dengelenen periferik kompartımanın hacmi azalır. [[K7 s. 1746]]'},
    {t:'Sisatrakuryumun farmakolojik profili yaşla belirgin değişir.', d:false, n:'Atrakuryum ve sisatrakuryumun profili yaştan belirgin biçimde etkilenmez. [[K7 s. 1747]]'}
  ]
};
VERI.sorular['kl20b-3'] = {
  no: 3, kok: 'Subtrokanterik kırıkta anestezi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1748–1750]]',
  onermeler: [
    {t:'İleri yaş tek başına spinal anesteziye kontrendikasyondur.', d:false, n:'İleri yaş her iki teknikle de uyumludur. [[K7 s. 1748]]'},
    {t:'Kalça cerrahisi için T10 duyusal düzeye ulaşan spinal veya epidural blok kullanılabilir.', d:true, n:'Teknik seçiminde bu düzeyin yanı sıra hastanın iş birliği ve hareketsiz kalabilmesi önemlidir. [[K7 s. 1748]]'},
    {t:'Sempatik tonus geri dönerken sıvı yüklenmiş hastada kalp yetersizliği gelişebilir.', d:true, n:'Kalp rezervi sınırdaysa blok çözülürken konjesyon ortaya çıkabilir. [[K7 s. 1748]]'},
    {t:'Subtrokanterik kırıkta gizli kan kaybı bir litreyi aşabilir.', d:true, n:'Bu kayıp propofolle indüksiyondaki basınç düşüşünü ağırlaştırabilir. [[K7 s. 1749]]'},
    {t:'Genel anestezide hasta yatağında entübe edilip sonra ameliyat masasına alınabilir.', d:true, n:'Bu sıra, uyanık hastaya ağrılı pozisyon verilmesini önler. [[K7 s. 1749]]'}
  ]
};

const KL20B_NAV = [
  ['beyin','Beyin ve biliş'], ['deliryum','Deliryumu önleme'], ['dagilim','Dağılım ve yanıt'],
  ['ajan','Anestezik seçimi'], ['kirik','Kırık vakası'], ['teknik','Teknik seçimi'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
SAYFALAR['dersler/klinik/20b'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 20 · Ders 20b',
  baslik:'Yaşlıda sinir sistemi (deliryum/PND), farmakolojik değişimler ve kalça kırığı',
  lede:'Kalça kırığı olan yaşlı bir hastada ameliyat öncesi bilişi neden sorgularsınız? Anestezi tekniğini, dozu ve izlemi hangi bulgular değiştirir?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL20B_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl20b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl20b-beyin"><h2>Ameliyat sonrasındaki değişimi başlangıç düzeyiyle okuyun</h2>
<p class="intro">Deliryum klinikte tanınan bir konfüzyon tablosudur, postoperatif bilişsel işlev bozukluğu (POCD) ise nörodavranışsal testlerle saptanır. [[K7 s. 1741]]</p>
<div class="viz"><div class="viz-head">Biliş hangi zamanda ölçüldü?</div><div data-viz="kl20b_zaman"></div><p class="viz-cap"></p><p class="viz-foot">Zaman noktalarını karşılaştırırken önce hasta grubuna bakın. Ameliyat öncesi oran elektif eklem artroplastisi hastalarına, üç aya kadarki oran ise majör cerrahi geçiren 60 yaş üstü hastalara aittir. [[K7 s. 1741]] [[K7 s. 1744]] Bu oranlar aynı hastaların zaman içindeki iyileşmesini ölçmez. [[K7 s. 1741]] [[K7 s. 1744]] Tek hasta izlerindeki test puanı ve eşik şematiktir; ilk haftadaki sonucun başlangıç ölçümü olmadan yorumlanamayacağını gösterir. [[K7 s. 1741]]</p></div>
<p>Perioperatif nörobilişsel bozukluklar (PND), ameliyat öncesinde ve sonrasında görülen bilişsel bozuklukları kapsar. [[K7 s. 1744]] İlk haftadaki anormal test, cerrahi ve anestezi öncesinde de var olan bir kaybı yansıtabilir. [[K7 s. 1741]]</p>
<ul><li><b>Ameliyat öncesi.</b> Elektif total eklem artroplastisine gelen yaşlıların bir çalışmada %20’sinde başlangıçta bilişsel bozukluk vardı. [[K7 s. 1741]] Aynı çalışmada üçüncü aydaki POCD, cerrahi veya anestezi türünden bağımsızdı. [[K7 s. 1741]]</li>
<li><b>İlk hafta.</b> Yaşlı hastaların %30’una kadarında nörodavranışsal testler anormal bulunabilir. [[K7 s. 1741]]</li>
<li><b>Üç aya kadar.</b> Bazı çalışmalarda, majör cerrahi geçiren 60 yaş üstü hastaların %10–15’inde bu sürede POCD gösterilmiştir. [[K7 s. 1744]] Bazı hastalarda kayıp uzun sürebilir veya kalıcı olabilir. [[K7 s. 1744]]</li></ul>
<h3>Yaşlanan beyinde hangi işlevler korunur?</h3>
  <div class="viz"><div class="viz-head">Genç ve yaşlı beyin koronal kesiti</div><div data-viz="kl20b_beyin"></div><p class="viz-cap">Genç erişkin ile 85 yaş beyninin şematik karşılaştırması. [[K7 s. 1740]]</p><p class="viz-foot">Yapısal fark şematiktir; kitap yaşla beyin kütlesinin azaldığını ve nöron kaybının özellikle frontal kortekste olduğunu bildirir. [[K7 s. 1740]]</p></div>
<p>Beyin kütlesi azalır, nöron kaybı en belirgin olarak kortekste, özellikle frontal loblarda görülür. [[K7 s. 1740]] Serebral kan akımı nöron kaybıyla orantılı olarak yaklaşık %10–20 azalır, ancak metabolik hızla eşleşme ve otoregülasyon korunur. [[K7 s. 1740]]</p>
<p>Dendritlerin dallanması, sinaps sayısı ve nörotransmiter sentezi azalır. [[K7 s. 1740]] Serotonerjik, adrenerjik ve GABA bağlanma bölgeleri azalırken astrosit ve mikroglia sayısı artar. [[K7 s. 1740]] Genel anestezik gereksinimi azalır, aynı hacimde epidural lokal anestezik daha geniş yayılma eğilimindedir ve aynı spinal dozdan daha uzun etki beklenir. [[K7 s. 1740–1741]]</p>
<h3>Derlenmeyi ve kalıcı kaybı yorumlarken</h3>
<p>Genel anestezinin merkezi etkilerinden derlenme, özellikle başlangıçta konfüze veya dezoryante olan yaşlıda daha uzun sürebilir. [[K7 s. 1743–1744]] Günübirlik cerrahi sonrası evde bakım desteği bulunmayan hasta daha fazla öz bakım üstlenmek zorunda kalabilir. [[K7 s. 1744]]</p>
<p>Hastalık yoksa perioperatif bilişsel kayıp genellikle küçüktür ve en çok kısa süreli bellek etkilenir gibi görünür. [[K7 s. 1744]] Fiziksel ve zihinsel etkinliğin sürdürülmesi bilişin korunmasına yardımcı olabilir. [[K7 s. 1744]] Yatarak tedavi gören yaşlıların POCD riski günübirlik hastalardan daha yüksek görünür. [[K7 s. 1744]]</p>
<p>İlaç etkisi, ağrı, önceden var olan beyin işlev bozukluğu, hipotermi ve metabolik bozukluklar POCD’ye birlikte katkıda bulunabilir. [[K7 s. 1744]] Kalp ve büyük ortopedi ameliyatlarında intraoperatif arteriyel emboliler de rol oynayabilir. [[K7 s. 1744]]</p>
<p>Cerrahi olmaksızın verilen anestezi, özellikle yaşlı hayvanlarda öğrenmeyi haftalarca bozabilir. [[K7 s. 1744]] Genel anesteziklerin tek başına yaşlı veya bebek insan beyninde nörotoksisiteye yol açıp açmadığı belirsizdir. [[K7 s. 1741]] Hastalığa eşlik eden inflamasyon ve nöroendokrin stres yanıtı anesteziden bağımsız olarak beyin hasarına katkıda bulunabilir. [[K7 s. 1741]]</p>
<p>Bilişsel gerilemenin mekanizması kesinleşmemiştir. [[K7 s. 1744]] Bispektral indeksle anestezi derinliğini izlemenin yararı, cerrahi inflamasyonun azaltılması ve nöron hasarını gösterecek biyobelirteçler araştırılmaktadır. [[K7 s. 1744]]</p></section>
<section class="wrap blk ders-sec" id="kl20b-deliryum"><h2>Deliryum için yatkınlığı ve tetikleyicileri ayırın</h2>
<p class="intro">Deliryum özellikle önceden bilişsel bozukluğu olanlarda ve kalça cerrahisinden sonra sıktır, cerrahi bekleyen yaşlılarda sık görülen kırılganlık da deliryumu öngörür. [[K7 s. 1741]]</p>
<div class="viz"><div class="viz-head">Hangi dönemde ne aranır?</div><div data-viz="kl20b_risk"></div><p class="viz-cap"></p><p class="viz-foot">Yatkınlık değerlendirmesine hastanın ameliyata getirdiği özelliklerle başlayın. [[K7 s. 1742]] Sonra ameliyathanede ve serviste eklenen etkenleri arayın. [[K7 s. 1742]] Örneğin önceden var olan bir işitme kaybı ile ameliyattan sonra gelişen hipoksemi farklı aşamalarda ele alınır. [[K7 s. 1742]] Şekildeki eşik ve katman yükseklikleri şematiktir: yatkınlığı yüksek hastada daha az tetikleyici deliryuma yetebilir. [[K7 s. 1741–1742]]</p></div>
<h3>Ameliyat öncesinde yatkınlık</h3>
<ul><li><b>Hasta ve biliş.</b> İleri yaş, erkek cinsiyet, demans, hafif bilişsel bozukluk veya ameliyat öncesi bellek yakınması yatkınlıkla ilişkilidir. [[K7 s. 1742]]</li>
<li><b>Damar ve metabolizma.</b> İntrakraniyal ya da karotis darlığı, periferik damar hastalığı ve geçirilmiş inme veya geçici iskemik atak ateroskleroz başlığı altında yer alır. [[K7 s. 1742]] Diyabet, hipertansiyon, atriyal fibrilasyon, düşük albümin ve elektrolit bozukluğu diğer eşlik eden etkenlerdir. [[K7 s. 1742]]</li>
<li><b>Ruhsal durum ve günlük yaşam.</b> Anksiyete, depresyon, benzodiazepin kullanımı, işlevsel veya duyusal kayıp, alkol kullanımı, uykusuzluk ve sigara öyküsü sorgulanır. [[K7 s. 1742]]</li></ul>
<h3>Ameliyatla birlikte ortaya çıkan tetikleyiciler</h3>
<ul><li><b>Cerrahi.</b> Kalça kırığı, kalp ve damar cerrahisi, ameliyatın süresi ve aciliyeti, şok veya hipotansiyon, aritmi ve düşük kalp debisi risk değerlendirmesine girer. [[K7 s. 1742]]</li>
<li><b>Anestezi.</b> İntraoperatif sıcaklık, benzodiazepin veya propofol verilmesi, kan transfüzyonu, anestezinin türü ve süresi ile bilişi etkileyen ilaçlar ilişkili etkenlerdir. [[K7 s. 1742]]</li>
<li><b>Erken dönem.</b> Düşük hematokrit, kardiyojenik şok, hipoksemi, uzamış entübasyon, sedasyon yönetimi ve ağrı dikkate alınır. [[K7 s. 1742]]</li>
<li><b>Geç dönem.</b> Düşük albümin, elektrolit bozukluğu, iyatrojenik komplikasyon, ağrı, enfeksiyon, karaciğer veya böbrek yetersizliği ve uyku–uyanıklık düzeninde bozulma araştırılır. [[K7 s. 1742]] Alkol yoksunluğu da postoperatif tetikleyiciler arasındadır. [[K7 s. 1742]]</li></ul>
<h3>Serviste önleme planı</h3>
<div class="kl20b-kartlar">
<div class="card"><h4>Yönelim, duyular ve hareket</h4><p>Saat, takvim veya yönelim panosuyla hastanın zamanı ve bulunduğu yeri takip etmesine yardımcı olun. [[K7 s. 1743]] Gözlük ve işitme cihazı ya da ses yükselticisiyle duyusal girdiyi destekleyin, erken mobilizasyon ve rehabilitasyon sağlayın. [[K7 s. 1743]]</p></div>
<div class="card"><h4>İlaçlar ve ağrı</h4><p>Bilişi etkileyen ilaçlardan kaçının, gereksiz psikoaktif ilaçları kaldırın ve bir ağrı yönetim protokolü uygulayın. [[K7 s. 1743]] Amerikan Geriatri Derneği mümkünse nonopioid analjeziyi, meperidin, antikolinerjik etkili ilaçlar ve benzodiazepinlerden kaçınmayı önerir. [[K7 s. 1743]]</p></div>
<div class="card"><h4>Sıvı ve beslenme</h4><p>Sıvı tedavisini düzenleyin, elektrolitleri izleyip eksikleri yerine koyun ve yeterli beslenmeyi bir protokolle sağlayın. [[K7 s. 1743]]</p></div>
<div class="card"><h4>Hastaneye bağlı komplikasyonlar</h4><p>Bağırsak bakım protokolü uygulayın, üriner kateteri erken çıkarın ve postoperatif komplikasyonları sistematik olarak izleyin. [[K7 s. 1743]] Beyne yeterli oksijen sunumu için ek oksijen ve hematokrit çok düşükse transfüzyon önlemler arasındadır. [[K7 s. 1743]]</p></div></div>
<p>Yaşlılar özellikle skopolamin ve atropin gibi santral etkili antikolinerjiklere duyarlıdır. [[K7 s. 1744]] Antikolinerjikler ve benzodiazepinler deliryum riskinde artışla ilişkilidir. [[K7 s. 1747]] Tek bir çalışmada ketaminin 0,5 mg/kg tek bolusla deliryum sıklığını azaltabileceği öne sürülmüştür. [[K7 s. 1747]] Parkinson hastasında antikolinerjik ve antidopaminerjik özellik taşıyan sedatifler ve bulantı ilaçları istenmeyen etkilere yol açabilir. [[K7 s. 1747]]</p></section>
<section class="wrap blk ders-sec" id="kl20b-dagilim"><h2>Aynı dozdan aynı yanıt beklenir mi?</h2>
<p class="intro">Yaşlanma hem verilen doz ile plazma konsantrasyonu arasındaki ilişkiyi (farmakokinetik), hem de bu konsantrasyonun klinik etkisini (farmakodinamik) değiştirir. [[K7 s. 1745]]</p>
<div class="viz"><div class="viz-head">Aynı doz iki farklı kaba dökülürse</div><div data-viz="kl20b_dagilim"></div><p class="viz-cap"></p><p class="viz-foot">Kabın genişliği dağılım hacmini, sıvı düzeyi plazma konsantrasyonunu, alttaki boru klirensi temsil eder; ölçüler şematiktir. Aynı dozun ulaşacağı düzeyi dağılım hacmi, düşüş hızını hacim ile klirens birlikte belirler; o düzeyin oluşturacağı etki ise farmakodinamik duyarlılığa bağlıdır. [[K7 s. 1745]]</p></div>
<p>Kas kütlesi giderek azalırken yağ dokusunun payı özellikle yaşlı kadınlarda artar ve toplam vücut suyu azalır. [[K7 s. 1745]] Suda çözünen bir ilacın dağılım hacmi küçüldüğünde aynı doz plazmada daha yüksek konsantrasyona ulaşabilir. [[K7 s. 1745]] Yağda çözünen ilaç için ise genişleyen dağılım hacmi teorik olarak plazma konsantrasyonunu düşürebilir. [[K7 s. 1745]]</p>
<p>Konsantrasyonu belirgin ölçüde değiştiren bir dağılım hacmi değişikliği eliminasyon süresine de yansır. [[K7 s. 1745]] Buna karaciğer ve böbrek işlevlerindeki gerileme eklendiğinde klirens düşer ve pek çok ilacın etkisi uzar. [[K7 s. 1745]]</p>
<ul><li><b>Bağlanma.</b> Kitap albümine bağlanan asidik ilaçlara barbitüratları, benzodiazepinleri ve opioid agonistlerini, bazik ilaçların α₁-asit glikoproteine bağlanmasına lokal anestezikleri örnek verir. [[K7 s. 1745]] Eşlik eden hastalıklar bu proteinlerin plazma düzeylerini, dolayısıyla dağılım ve eliminasyonu değiştirebilir. [[K7 s. 1745]]</li>
<li><b>Doz seçimi.</b> Başlıca farmakodinamik değişiklik, minimum alveoler konsantrasyonda (MAC) azalmayla kendini gösteren düşük anestezik gereksinimidir. [[K7 s. 1745]] Aynı yaştaki bireyler arasındaki farklar ve hastalıklar genellemeyi güçleştirir, dikkatli titrasyon yan etkiyi ve beklenmedik uzun etkiyi sınırlamaya yardımcı olur. [[K7 s. 1745]]</li>
<li><b>İlaç seçimi.</b> Kısa etkili intravenöz propofol, remifentanil ve süksinilkolin yararlı olabilir. [[K7 s. 1745]] Karaciğer veya böbrek işlevine ya da bu organların kan akımına az bağımlı inhalasyon ajanları, atrakuryum ve sisatrakuryum da seçeneklerdir. [[K7 s. 1745]]</li></ul>
<p><a href="#/dersler/farmakoloji/02b">Dağılım ve metabolizma dersine geçin →</a></p></section>
<section class="wrap blk ders-sec" id="kl20b-ajan"><h2>Hangi ilaçta doz, hangi ilaçta süre değişir?</h2>
<p class="intro">Yaşlıda anestezik gereksinimi genellikle azalır, ancak başlangıç hızı, aynı etki için gereken konsantrasyon ve derlenme süresi her ajan için ayrı değerlendirilir. [[K7 s. 1745–1747]]</p>
<div class="viz"><div class="viz-head">Volatil anestezide başlangıç ve uyanma</div><div data-viz="kl20b_volatil"></div><p class="viz-cap"></p><p class="viz-foot">Eğriler şematiktir; kesikli çizgi normal kalp debisi ve gaz değişimiyle başvuru eğrisidir. Kalp debisi ve ventilasyon/perfüzyon uyumsuzluğu, bir inhalasyon ajanı verilmeye başlandığında etkisinin ne hızla ortaya çıkacağını değiştirir. [[K7 s. 1746]] Uyanmayı değerlendirirken ajanın dokulara dağılımı ve akciğerden uzaklaştırılması önem kazanır. [[K7 s. 1746]]</p></div>
<p>Kırk yaşından sonra her on yıllık yaş artışında inhalasyon ajanlarının MAC değeri %4 azalır. [[K7 s. 1745]] Anestezikler beyin bölgeleri arasındaki bağlantıyı azaltarak bilinç kaybına yol açar, yaşla değişen işlevsel bağlantı örüntüleri artmış duyarlılığa katkıda bulunabilir. [[K7 s. 1745–1746]]</p>
<p>Düşük kalp debisi inhalasyonla indüksiyonu hızlandırırken belirgin ventilasyon/perfüzyon bozukluğu başlangıcı geciktirir. [[K7 s. 1746]] Artmış yağ kitlesiyle genişleyen dağılım hacmi ve azalmış pulmoner gaz değişimi volatil ajanlardan uyanmayı geciktirebilir. [[K7 s. 1746]] Modern ajanlar az metabolize edildiği için karaciğer işlev kaybının önemi daha sınırlıdır, hızla uzaklaştırılan sevofluran ve desfluran uyanmayı hızlandırmak için seçilebilir. [[K7 s. 1746]]</p>
<h3>İntravenöz ajanları karşılaştırın</h3>
<p>Propofol, etomidat, opioid, benzodiazepin ve barbitürat gereksinimi genel olarak azalır. [[K7 s. 1746]] Seksenli yaşlardaki tipik bir hasta, 20 yaşındaki bir hastadan daha küçük propofol indüksiyon dozuna ihtiyaç duyar. [[K7 s. 1746]]</p>
<div class="kl20b-kartlar"><div class="card"><h4>Propofol</h4><p>Hızlı eliminasyon indüksiyon için elverişlidir, ancak gençlerle karşılaştırıldığında apne ve hipotansiyon daha olasıdır. [[K7 s. 1746]] Anestezi için gereken kan düzeyi yaklaşık %50 daha düşüktür. [[K7 s. 1746]] Hızla dengelenen periferik kompartımanın hacmi ve sistemik klirens de azalır, dolayısıyla duyarlılık artışının hem kinetik hem dinamik bileşeni vardır. [[K7 s. 1746]]</p></div>
<div class="card"><h4>Etomidat</h4><p>Yaşla ilk dağılım hacmi belirgin biçimde küçülür. [[K7 s. 1746]] Genç hastayla aynı elektroensefalografik (EEG) sonlanıma ulaşmak için daha düşük doz gerekir. [[K7 s. 1746]]</p></div>
<div class="card"><h4>Fentanil ve türevleri</h4><p>Fentanil, alfentanil ve sufentanilin farmakokinetiği yaştan belirgin etkilenmez, artan duyarlılık esas olarak farmakodinamiktir. [[K7 s. 1746]] Aynı EEG sonlanımı için gereken dozun %50 daha düşük olduğu iki ajan fentanil ve alfentanildir. [[K7 s. 1746]]</p></div>
<div class="card"><h4>Benzodiazepinler</h4><p>Göreli yağ artışı tüm benzodiazepinlerin dağılım hacmini genişletip eliminasyon yarı ömrünü uzatır, ayrıca farmakodinamik duyarlılık artar. [[K7 s. 1746]] Midazolam gereksinimi genellikle %50 azalırken eliminasyon yarı ömrü yaklaşık %50 uzar. [[K7 s. 1747]]</p></div></div>
<h3>Nöromüsküler blok</h3>
<ul><li><b>Başlangıç.</b> Yaşlanma süksinilkoline yanıtı değiştirmez, ancak düşük kalp debisi ve azalmış kas kan akımı nöromüsküler bloğun başlama süresini iki katına kadar uzatabilir. [[K7 s. 1747]]</li>
<li><b>Böbrekle atılım.</b> Pankuronyum gibi böbrekten atılan nondepolarizan ajanların klirensi azalabilir ve bloktan derlenme gecikebilir. [[K7 s. 1747]]</li>
<li><b>Karaciğerle atılım.</b> Karaciğer kütlesi azalıp hepatik atılım yavaşladığında roküronyum ve veküronyumun eliminasyon yarı ömrü ve etki süresi uzar. [[K7 s. 1747]]</li>
<li><b>Yaşın sınırlı etkisi.</b> Atrakuryum ve sisatrakuryumun farmakolojik profilleri yaşlanmayla belirgin değişiklik göstermez. [[K7 s. 1747]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl20b-kirik"><h2>Vaka kartı · Subtrokanterik femur kırığı</h2>
<p class="intro">86 yaşındaki hastaya subtrokanterik femur kırığı nedeniyle açık redüksiyon ve internal fiksasyon planlanıyor. [[K7 s. 1747]]</p>
<div class="viz"><div class="viz-head">Kırığın yerini bulun</div><div data-viz="kl20b_femur"></div><p class="viz-cap"></p><p class="viz-foot">Şekil vakadaki kırığın yerini gösterir. [[K7 s. 1747]] Bu yerleşimi indüksiyon planına taşırken göz önünde tutulacak bulgu, dışarıdan görülmeyen kan kaybının bir litreyi aşabilmesidir. [[K7 s. 1749]]</p></div>
<div class="card"><h3>Risk değerlendirmesinde ilk soru</h3><p>Hasta kırık öncesinde markete ulaşmak için düzenli olarak üç blok yürüyebiliyor muydu, yoksa yatağa bağımlı mıydı? [[K7 s. 1747–1748]] Aynı kronolojik yaştaki bu iki kişinin fizyolojik rezervi çok farklı olabilir, anestezi riski eşlik eden hastalıklarla daha yakından ilişkilidir. [[K7 s. 1747–1748]]</p>
<p>Yaşa eşlik eden hastalıkları ve ameliyat öncesi tedavi fırsatlarını belirleyin, örneğin uygun hastaya bronkodilatör verin. [[K7 s. 1747–1748]] Öte yandan uzun gecikmeler kırığın onarımını güçleştirebilir ve femur kırıklı yaşlıda ölüm olasılığını belirgin artırabilir. [[K7 s. 1748]]</p></div>
<p><a href="#/dersler/klinik/20a">Geriatrik preoperatif değerlendirme ve kırılganlık →</a></p>
<h3>Hastayı taşımadan önce</h3>
<ul><li><b>Cilt ve damarlar.</b> Kas kütlesi azalır ve incelen cilt flaster, elektrokoter pedi veya EKG elektrodu çıkarılırken daha kolay zedelenir. [[K7 s. 1744]] Kırılgan venler intravenöz kanül takılırken kolayca yırtılabilir. [[K7 s. 1744]]</li>
<li><b>Eklemler ve boyun.</b> Artrit pozisyon vermeyi ve rejyonal işlemleri güçleştirebilir, dejeneratif servikal hastalık ise boyun ekstansiyonunu sınırlayarak entübasyonu zorlaştırabilir. [[K7 s. 1744]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl20b-teknik"><h2>Kalça kırığında tekniği ve dolaşım planını birlikte seçin</h2>
<p class="intro">İleri yaş tek başına genel veya rejyonal anesteziye engel oluşturmaz, teknik seçimi hastanın iş birliği, pozisyona toleransı ve dolaşım rezerviyle birlikte ele alınır. [[K7 s. 1748–1749]]</p>
<div class="viz"><div class="viz-head">Hastanın durumuna göre bir yol seçin</div><div data-viz="kl20b_karar"></div><p class="viz-cap"></p><p class="viz-foot">Hasta rejyonal tekniği kabul ediyorsa ameliyat için gerekli pozisyonda kalıp kalamayacağını değerlendirin. [[K7 s. 1748]] Pozisyonu kısıtlayan ağrı teknik yaklaşımı değiştirir, hastanın rejyonal anestezi istememesi ise genel anestezi seçeneğini gündeme getirir. [[K7 s. 1748–1749]]</p></div>
  <div class="viz"><div class="viz-head">Spinal öncesi konum ve gizli kan kaybı</div><div data-viz="kl20b_pozisyon"></div><p class="viz-cap">Kırık taraf üstte yan yatış, paramedyan spinal giriş ve şiş uylukta gizli kan kaybı. [[K7 s. 1748–1749]]</p><p class="viz-foot">Optimal pozisyon sağlanamıyorsa paramedyan yaklaşım yardımcı olabilir. [[K7 s. 1748]] Hipobarik veya izobarik solüsyon kırık üzerine yatmayı önler. [[K7 s. 1749]]</p></div>
<h3>Spinal veya epidural anestezi</h3>
<p>Kalça cerrahisinde T10 duyusal düzeyine ulaşan blok için hasta iş birliği yapabilmeli ve ameliyat boyunca hareketsiz kalabilmelidir. [[K7 s. 1748]] Kırık ağrısı pozisyon vermeyi zorlaştırır, dejeneratif omurga değişiklikleri yüzey işaretlerini belirsizleştirir. [[K7 s. 1749]]</p>
<p>İdeal pozisyon sağlanamıyorsa paramedyan yaklaşım yardımcı olabilir. [[K7 s. 1748]] İntratekal hipobarik veya izobarik solüsyon seçimi hastanın kırık tarafı üzerine yatırılmasını önleyebilir. [[K7 s. 1749]] Dura ponksiyonu sonrası baş ağrısı yaşlılarda daha az sorun oluşturur. [[K7 s. 1749]]</p>
<ul><li><b>Biliş ve solunum.</b> Derin sedasyon eklenmezse ameliyat sonrası konfüzyon ve dezoryantasyon genel anesteziye göre daha az sorun yaratabilir. [[K7 s. 1748]] Pek çok anestezist rejyonal teknikle solunumun daha iyi korunduğunu düşünür, blok interkostal kaslara ulaşmadıkça ventilasyon ve öksürük refleksi iyi korunur. [[K7 s. 1749]]</li>
<li><b>Tromboembolizm ve sağkalım.</b> Özellikle kalça cerrahisinde postoperatif tromboembolizm daha seyrektir, olası açıklama periferik vazodilatasyonla bacaklardaki venöz akımın korunmasıdır. [[K7 s. 1749]] Kalça kırığı cerrahisinde rejyonal tekniğin mortalite üstünlüğüne ilişkin çalışmalar çelişkilidir. [[K7 s. 1749]]</li></ul>
<h3>Sempatik blok sırasında ve çözülürken</h3>
<p>Sempatik blok kurulurken arter basıncı genellikle düşer, periferik direncin azalması derin hipotansiyona da yol açabilir. [[K7 s. 1748]] Yaşlılarda sık rastlanan aort darlığında bu direnç kaybı ağır hipotansiyona ve kardiyak arreste kadar ilerleyebilir. [[K7 s. 1748]]</p>
<p>Hipotansiyon sıvıyla düzeltilebilse de kalp işlevi sınırda olan hastaya yüklenen sıvı, blok çözülüp sempatik tonus dönünce konjestif kalp yetersizliğine yol açabilir. [[K7 s. 1748]] Blok sürerken vazokonstriktörlerle arter basıncı desteklenebilir. [[K7 s. 1748]]</p>
<p>Seçilmiş hastalarda invaziv arter basıncı izlemi yararlı olabilir. [[K7 s. 1748]] Nabız konturundan atım hacmi değişkenliğini tahmin eden monitörler ve transözofageal ekokardiyografi sıvı tedavisine yön verebilir. [[K7 s. 1748]] Ekokardiyografinin sağlayacağı bilgi, yaşlı hastada özofagus rüptürü ve mediyastinit riskiyle tartılmalıdır. [[K7 s. 1748]]</p>
<h3>Hasta rejyonal anestezi istemezse</h3>
<p>Genel anestezi kabul edilebilir bir seçenektir, indüksiyonun yatakta yapılması hastanın entübasyondan sonra masaya taşınmasını sağlar ve ağrılı pozisyon değişikliğini önler. [[K7 s. 1749]] Subtrokanterik kırıkta gizli kan kaybı 1 L’yi aşabilir ve propofolle indüksiyonda basınç beklenenden fazla düşebilir. [[K7 s. 1749]]</p>
<p>Laringoskopi ve entübasyonda ilk hipotansiyonun yerini hipertansiyon ve taşikardi alabilir, bu dalgalanma miyokard iskemisi riskini artırır. [[K7 s. 1749]] Damar kompliyansının azalması ve nabız basıncının genişlemesiyle anestezi sırasında hem sistolik hem diyastolik basınç büyük değişimler gösterebilir. [[K7 s. 1749]]</p>
<p>Nondepolarizan blok cerrahi koşulları iyileştirip daha yüzeyel anesteziyle idameye olanak verir. [[K7 s. 1750]] İşlenmiş EEG eşliğinde anestezi derinliğini azaltmanın postoperatif deliryumu azaltıp azaltmadığı tartışmalıdır. [[K7 s. 1750]] Daha derin genel anestezinin deliryumla ilişkisi de çalışmalarda belirsizdir. [[K7 s. 1743]]</p></section>
<section class="wrap blk ders-sec" id="kl20b-p1"><h2>Part I · Doğru mu, yanlış mı?</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div data-viz="mtf" data-q="kl20b-1"></div><div data-viz="mtf" data-q="kl20b-2"></div><div data-viz="mtf" data-q="kl20b-3"></div></section>
<section class="wrap blk ders-sec" id="kl20b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>86 yaşındaki hastanız subtrokanterik femur kırığının açık redüksiyonu ve internal fiksasyonu için bekliyor. [[K7 s. 1747]] Riski nasıl değerlendirir, hastayla hangi anestezi seçeneklerini görüşür ve deliryumu önlemeyi nasıl planlarsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Kırık öncesi hareketliliği, bilişi, kırılganlığı ve eşlik eden hastalıkları sorgularım. [[K7 s. 1741]] [[K7 s. 1747]]</li>
<li>Düzeltilebilir sorunları tedavi ederken cerrahi onarımı uzun süre geciktirmekten kaçınırım. [[K7 s. 1748]]</li>
<li>İş birliği ve pozisyon uygunsa T10’a uzanan spinal veya epidural bloğu, hasta istemiyorsa yatakta genel anestezi indüksiyonunu görüşürüm. [[K7 s. 1748–1749]]</li>
<li>Aort darlığında sempatik blokla direnç kaybını, genel anestezide gizli kan kaybıyla ağırlaşan indüksiyon hipotansiyonunu hesaba katarım. [[K7 s. 1748–1749]]</li>
<li>Hastanın rezervine göre arter basıncını izler, sıvı ve vazokonstriktör desteğini seçerim. [[K7 s. 1748]]</li>
<li>Derlenmede yönelimi ve duyusal girdiyi destekler, erken mobilizasyonu ve mümkünse nonopioid analjeziyi planlarım. [[K7 s. 1743]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Genel anestezi seçeneğinde arter basıncını zaman eksenine çizin, indüksiyondaki düşüşü ve laringoskopiyle olası yükselişi açıklayın. [[K7 s. 1749]]</div>
<h3>Olası ek sorular</h3><ul><li>Blok çözülürken başlangıçtaki sıvı yüklemesi neden sorun yaratabilir?</li><li>Propofol ve midazolam gereksinimini hangi kinetik ve dinamik değişimler açıklar?</li><li>İlk haftadaki bozuk test sonucunu nasıl yorumlarsınız?</li></ul></section>
<section class="wrap blk ders-sec" id="kl20b-ozet"><h2>Özet</h2>
<ul class="ozet"><li>Ameliyat öncesi biliş düzeyi, erken postoperatif testin anlamını değiştirir. [[K7 s. 1741]]</li><li>Deliryumu önlemede yönelim, işitme ve görme desteği, mobilizasyon, beslenme ve ilaç gözden geçirmesi birlikte ele alınır. [[K7 s. 1743]]</li><li>Azalan gereksinim ile uzayan eliminasyon ayrı ayrı değerlendirilir, doz klinik yanıta göre titre edilir. [[K7 s. 1745–1747]]</li><li>Kalça kırığında rezerv ve eşlik eden hastalıklar kronolojik yaştan daha açıklayıcıdır. [[K7 s. 1747–1748]]</li><li>Sempatik blokta damar direnci, genel anestezi indüksiyonunda gizli kan kaybı dolaşım planını etkiler. [[K7 s. 1748–1749]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="20b"></div><nav class="ders-gec"><a href="#/dersler/klinik/20a">← Geriatrik preoperatif değerlendirme, kırılganlık ve organ değişiklikleri</a><a href="#/dersler/klinik/21a">Sonraki: Günübirlik anestezi: hasta seçimi (OSA/obezite), yönetim ve taburculuk →</a></nav></section>`
};
