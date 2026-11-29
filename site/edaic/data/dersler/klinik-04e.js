VERI.sorular = VERI.sorular || {};
const KL04E_NAV = [
  ['hazirlik','Çocuğun değerlendirilmesi'], ['induksiyon','Lezyona göre indüksiyon'],
  ['kpb','Pediatrik KPB'], ['aday','Nakil adayı'], ['greft','Nakil ameliyatı'],
  ['destek','Ventrikül desteği'], ['tamponad','Tamponadı tanıma'], ['drenaj','Drenaj ve anestezi'],
  ['konstriksiyon','Konstriktif perikardit'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet'],
];
// Şekil yüklenmeden önce de bütün seçeneklerin kaynaklı açıklamaları okunabilir.
const KL04E_SEKILLER = {
  hazirlik: [
    ['Beslenme', ['Beslenme sırasında', 'Takipne, terleme, siyanoz', 'Kötüleşmeyi araştır'], 'Bebeğin beslenme sırasındaki solunumunu önceki durumuyla karşılaştırın. [[K7 s. 870]] Takipneye artan terleme veya siyanoz eşlik etmesi klinik kötüleşmenin bir işareti olabilir. [[K7 s. 870]]'],
    ['Büyüme', ['Yaşa göre ağırlık', 'Beklenen artışın gerisinde', 'Kalp yetersizliği bulgularını ara'], 'Ağırlığı yaşına göre beklenen düzeyle karşılaştırın. [[K7 s. 870]] Büyüme geriliğini muayenede hızlı kalp atımı, zayıf nabız veya büyümüş karaciğerle birlikte bulmak konjestif yetersizliği destekler. [[K7 s. 870]]'],
    ['Anatomi', ['Doğumsal kusur', 'Önceki girişimin etkisi', 'Planlanan onarım'], 'Cerrahi planı okurken ilk anatomik tanıdan başlayın, önceki palyasyonun veya onarımın ardından bugünkü lezyonun dolaşım açısından ne anlama geldiğini belirleyin. [[K7 s. 869]]'],
  ],
  sant: [
    ['Sağdan sola', ['PVR artar veya SVR düşer', 'Sağdan sola geçiş artar', 'PVR’yi düşür, SVR’yi koru'], 'Hipoksi ve hiperkapni pulmoner direnci artırırken sistemik vazodilatasyon da sağdan sola geçişi ağırlaştırır. [[K7 s. 871]] Oksijen ve hiperventilasyon pulmoner yatağı, fenilefrin sistemik yatağı hedefler. [[K7 s. 871]]'],
    ['Soldan sağa', ['Soldan sağa geçiş', 'Sistemik vazodilatasyon', 'Hiperventilasyondan kaçın'], 'Soldan sağa geçişte pulmoner direnci düşüren bir ventilasyon stratejisi istenmeyebilir. [[K7 s. 871]] Sistemik damar yatağını genişletmek veya pulmoner direncin artmasına izin vermek yararlı olabilir. [[K7 s. 871]]'],
    ['Obstrüksiyon', ['Yavaş hız: düşük debi', 'Çok hızlı ritim: kısa dolum', 'Yaşa uygun hız ve yeterli hacim'], 'Obstrüktif lezyonda hız düştüğünde debi azalır, hız çok arttığında ise ventrikülün dolumu sınırlanır. [[K7 s. 871]] Yaşa uygun hızı seçerken hipovolemi ve miyokard depresyonunu da önleyin. [[K7 s. 871]]'],
  ],
  kpb: [
    ['Perfüzyon', ['Kanla doldurulan devre', 'Şant ve arteriyel kompliyans', 'Basınç ve organ perfüzyonu'], 'Küçük hastanın devresinde yüksek başlangıç hacmi seyrelmeye yol açarken şant ve esnek arter yatağı perfüzyon basıncını düşürür. [[K7 s. 874]] Yeterli sistemik perfüzyon için yüksek akım gerekebilir. [[K7 s. 874]]'],
    ['Arrest', ['Yüzey + soğuk perfüzat', '15 °C çekirdek sıcaklığı', 'Tam arrest: 60 dk’ya kadar'], 'Karmaşık onarım dolaşımın durmasını gerektiriyorsa önce KPB ile soğutulur. [[K7 s. 875]] Altmış dakika, 15 °C çekirdek sıcaklığında mümkün olabilecek süreyi belirtir. [[K7 s. 875]]'],
    ['Ayrılma', ['Onarım ve akımın dönüşü', 'Yeniden ısıtma', 'Ayrılma güçse onarımı incele'], 'Akım geri verilip hasta ısıtıldıktan sonra ayrılamıyorsa yalnızca kontraktiliteye odaklanmayın. [[K7 s. 874–875]] Cerrahi onarımı ekoyla inceleyin, boşluklar arasındaki basınç ve satürasyon farklarından yararlanın. [[K7 s. 874]]'],
  ],
  aday: [
    ['Yanıt var', ['PVR yüksek', 'Oksijen / vazodilatör', 'Direncin yanıtını değerlendir'], 'Adayın pulmoner damar direnci yüksekse oksijen veya vazodilatörle düşüp düşmediğine bakılır. [[K7 s. 876]] Yanıt alınması, alıcı değerlendirmesinde incelenen pulmoner damar yatağı koşulunu karşılayabilir. [[K7 s. 876]]'],
    ['Geri dönüşsüz', ['Sabit, yüksek PVR', '6–8 Wood ünitesinin üzerinde', 'İzole kalp nakline engel'], 'Direnç yüksek ve geri dönüşsüz olduğunda donör sağ ventrikülünün karşılaşacağı yük devam eder. [[K7 s. 876]] Uzun süreli pulmoner hipertansiyonda kombine kalp-akciğer nakli bir seçenek olabilir. [[K7 s. 876]]'],
  ],
  greft: [
    ['Alıcı', ['Aort ve iki kava kanüle', 'KPB başlar', 'Atriyum arka duvarları kalır'], 'Tarif edilen implantasyonda ven ağızları alıcının atriyal arka duvarlarıyla birlikte korunur. [[K7 s. 877]] Kalp çıkarılmadan pulmoner arter kateterini kalp boşluklarının dışına almak gerekir. [[K7 s. 877]]'],
    ['Anastomoz', ['Önce sol, sonra sağ atriyum', 'Aort', 'Pulmoner arter'], 'Donör atriyumları alıcıda bırakılan atriyal dokuya bağlandıktan sonra büyük damarlar dikilir. [[K7 s. 877]] Kitabın tarifinde büyük damar anastomozlarının ilki aortaya yapılan uç uca bağlantıdır. [[K7 s. 877]]'],
    ['Reperfüzyon', ['Salin ve havanın çıkarılması', 'Metilprednizolon', 'Aort klempinin açılması'], 'Aort klempi açılmadan önce greft salinle yıkanmış, içerideki hava çıkarılmış ve metilprednizolon verilmiş olmalıdır. [[K7 s. 877–878]] Ayrılma yaklaşırken denervasyona bağlı yavaş ritim için destek planlanır. [[K7 s. 878]]'],
  ],
  pompa: [
    ['Yeterli dolum', ['Sağ ventrikülden akciğere', 'Sol ventriküle yeterli dönüş', 'LVAD ile aorta akım'], 'Pompa akımını izlerken kanın cihaza ulaşmadan önce geçtiği yolu düşünün. [[K7 s. 878–879]] Sağ ventrikül pulmoner dolaşıma yeterli kan gönderebildiğinde sol kalbin dolumu ve buradan aorta pompalanacak hacim sağlanır. [[K7 s. 879]]'],
    ['Sağ yetersizlik', ['Sağ ventrikül yükü yenemez', 'Sol ventrikül yetersiz dolar', 'Duvarlar içeri çekilir, akım düşer'], 'TÖE’de yetersiz dolan sol ventrikülü görüyorsanız sağ kalbin pulmoner hipertansiyonu yenip yenemediğini inceleyin. [[K7 s. 879]] Sağ ventrikülü desteklemek ve karşılaştığı pulmoner direnci azaltmak, pompayı besleyen akımın sürmesi açısından önemlidir. [[K7 s. 879]]'],
    ['Atriyal açıklık', ['Pompa sol basıncı düşürür', 'Sağ atriyumdan sola geçiş', 'Arteriyel satürasyon düşer'], 'Akım sorunu ile oksijenlenme sorununu ayırın. [[K7 s. 878–879]] Açık foramen ovale ya da atriyal septal defekt varsa LVAD’nin sol kalp basıncını düşürmesi, açıklık düzeyinde venöz kanın sistemik dolaşıma geçmesine izin verebilir. [[K7 s. 878]]'],
  ],
  birikim: [
    ['Ani', ['100–200 mL’yi aşan ani artış', 'Perikard basıncı hızla yükselir', 'Diyastolik dolum azalır'], 'Çevre basıncı hızla yükseldiğinde boşluğu genişleten basınç farkı daralır. [[K7 s. 881]] Bu nedenle kısa sürede biriken, görece küçük miktarda sıvı bile dolaşımı bozabilir. [[K7 s. 881]]'],
    ['Çok yavaş', ['1000 mL’ye kadar yavaş birikim', 'Perikard gerilmeye zaman bulur', 'Basınç artışı az kalabilir'], 'Sıvı çok yavaş biriktiğinde kese giderek genişler. [[K7 s. 881]] Bu nedenle efüzyonun hacmi tek başına diyastolik dolumun ne ölçüde bozulduğunu göstermez. [[K7 s. 881]]'],
  ],
  drenaj: [
    ['Ameliyat sonrası çöküş', ['Entübe, kritik hasta', 'Cerrahi ekiple boşaltma', 'Gerekirse yoğun bakımda açılış'], 'Torakotomi sonrası travmatik tamponad neredeyse her zaman cerrahiyle tedavi edilir. [[K7 s. 883]] Dolaşımı çökmekte olan entübe kalp cerrahisi hastasında göğüs yoğun bakımda hemen yeniden açılabilir. [[K7 s. 883]]'],
    ['Basit drenaj', ['Subksifoid yol / perikardiyosentez', 'Lokal anestezi', 'Az miktar drenaj bile etkili olabilir'], 'Merkezdeki karar indüksiyondan önce basıyı azaltmanın mümkün olup olmadığıdır. [[K7 s. 883]] Lokal anestezi altında az miktarda sıvı alınması, genel anestezi gerektiğinde indüksiyonu daha güvenli kılabilir. [[K7 s. 883]]'],
    ['Açık cerrahi', ['Bilinci açık hasta', 'Torakotomi / sternotomi', 'Genel anestezi ve entübasyon'], 'Bilinçli hastada torakotomi ya da sternotomi gerekiyorsa genel anestezinin dolaşım üzerindeki etkisini hesaba katın. [[K7 s. 883]] İndüksiyon sırasında sempatik desteği kaybetmek ciddi hipotansiyona ve arreste yol açabilir. [[K7 s. 883]]'],
  ],
  trase: [
    ['Tamponad', [], 'Şematik trasede sistolün x inişini izleyin, ardından atriyumun boşalacağı diyastol bölümüne bakın. [[K7 s. 882]] Tamponadda x inişi korunabilir veya derinleşebilir, y inişi ise silinir. [[K7 s. 882]]'],
    ['Konstriksiyon', [], 'Şematik trasede erken diyastoldeki derin y inişine bakın. [[K7 s. 884]] Başlangıçta belirgin olan dolum sert perikardın izin verdiği düşük hacme ulaşınca sınırlanır. [[K7 s. 884]]'],
  ],
};
const kl04eSekil = (ad, baslik, okuma) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl04e_${ad}">${okuma}${(KL04E_SEKILLER[ad] || []).map(([etiket,,metin]) => `<p><b>${etiket}</b> · ${metin}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
const kl04eKart = (baslik, metin) => `<article class="card"><h3>${baslik}</h3><p>${metin}</p></article>`;
VERI.sorular['kl04e-1'] = {
  no:1, kok:'Doğumsal kalp cerrahisinde indüksiyon ve perfüzyon', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 871–875]]',
  onermeler:[
    {t:'Sağdan sola şant, inhalasyon ajanının alımını hızlandırır.',d:false,n:'Alım yavaşlayabilir, buna karşılık intravenöz ajanın etkisi erken başlayabilir. [[K7 s. 872–873]]'},
    {t:'Büyük bir sağdan sola şantta arteriyel ve soluk sonu karbondioksit değerleri belirgin ayrışabilir.',d:true,n:'Ölü boşluktaki artış iki ölçüm arasındaki farkı büyütür. [[K7 s. 871]]'},
    {t:'Yenidoğanda devreyi kanla doldurmanın amacı hemodilüsyonu artırmaktır.',d:false,n:'Başlangıç hacmi bebeğin kan hacmine göre büyüktür ve kan kullanımı aşırı seyrelmeyi sınırlar. [[K7 s. 874]]'},
    {t:'Onarımdan sonra KPB’den ayrılamayan çocukta gözden kaçmış bir lezyon aranmalıdır.',d:true,n:'Primer pompa yetersizliği olağan değildir ve ekokardiyografi rezidüel lezyonu gösterebilir. [[K7 s. 874]]'},
    {t:'Belirgin sağdan sola şant görülmemesi paradoksal hava embolisini dışlar.',d:false,n:'Hava, foramen ovale yoluyla arteriyel dolaşıma geçebilir. [[K7 s. 872]]'},
  ]};
VERI.sorular['kl04e-2'] = {
  no:2, kok:'Nakil ve mekanik dolaşım desteği', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 876–879]]',
  onermeler:[
    {t:'Greft, dolaşımdaki katekolaminlere genellikle normal yanıt verir.',d:true,n:'Denervasyon doğrudan otonom uyarıyı kaldırır, dolaşımdaki katekolaminlere yanıt korunur. [[K7 s. 878]]'},
    {t:'Alıcıda geri dönüşsüz yüksek pulmoner vasküler direnç erken greft sağ ventrikül yetersizliği açısından önemlidir.',d:true,n:'Yeni sağ ventrikülün yüksek dirence karşı yetersiz kalması erken mortalitenin önemli nedenidir. [[K7 s. 876]]'},
    {t:'Nakilde pulmoner arter kateteri kalp çıkarılırken sağ ventrikül içinde bırakılır.',d:false,n:'Kateter ucu vena kava süperiora çekilir ve kateter steril kılıfında korunur. [[K7 s. 877]]'},
    {t:'Sol ventrikül destek cihazı çalışırken açık foramen ovaleden sağdan sola şant gelişebilir.',d:true,n:'Sol kalp basıncı düşünce sağ basınç daha yüksek kalırsa venöz kan sol atriyuma geçer. [[K7 s. 878]]'},
    {t:'Sol ventrikül yetersiz dolduğunda sürekli akımlı pompanın debisi artar.',d:false,n:'Duvarların içeri çekilmesi pompa akımını belirgin azaltır. [[K7 s. 879]]'},
  ]};
VERI.sorular['kl04e-3'] = {
  no:3, kok:'Perikardın dolumu sınırladığı durumlar', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 881–885]]',
  onermeler:[
    {t:'Akut tamponadda santral venöz basınç trasesinin y inişi belirginleşir.',d:false,n:'Atriyumun boşalması engellendiğinden y inişi silinir. [[K7 s. 882]]'},
    {t:'Yavaş biriken efüzyonda perikard gerilerek basınç artışını sınırlayabilir.',d:true,n:'Çok yavaş birikimde 1000 mL’ye kadar sıvıyla bile basınç az yükselebilir. [[K7 s. 881]]'},
    {t:'Lokalize bir perikard pıhtısı tek bir kalp boşluğuna bası yapabilir.',d:true,n:'Sol atriyuma seçici bası yapan pıhtı buna örnektir. [[K7 s. 881]]'},
    {t:'Tamponadda ortalama hava yolu basıncının yükselmesi venöz dönüşü tehlikeye sokar.',d:true,n:'Ortalama hava yolu basıncındaki artış venöz dönüşü ciddi biçimde azaltabilir, bu nedenle drenaja kadar kaçınılır. [[K7 s. 883]]'},
    {t:'Konstriksiyonda inspirasyonda venöz basıncın yükselmesi Kussmaul bulgusuyla uyumludur.',d:true,n:'Sert perikard inspiratuvar venöz dönüş artışını sınırlar ve venöz basınç düşmeyebilir, hatta yükselebilir. [[K7 s. 884]]'},
  ]};
SAYFALAR['dersler/klinik/04e'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 4 · Ders 04e',
  baslik:'Pediatrik kalp cerrahisi, kalp nakli ve perikard hastalıkları',
  lede:'Şantlı bir çocukta, yeni bir kalp greftinde ve tamponadda debiyi hangi mekanizma sınırlar? Anestezi planınızı bu üç dolaşım için nasıl değiştirirsiniz?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL04E_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="kl04e-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl04e-hazirlik"><h2>Çocuğun dolaşımını ameliyattan önce tanımlayın</h2>
<p class="intro">Bebekte ve küçük çocukta atım hacmi görece sabittir, dolayısıyla kalp debisini büyük ölçüde kalp hızı belirler. [[K7 s. 869]]</p>
${kl04eSekil('hazirlik','Beslenmeden ameliyat planına','Beslenirken artan solunum işi, terleme ve kilo alamama hastalık şiddetini değerlendirmeye yardım eder. [[K7 s. 870]]')}
<p>Yenidoğanın ve süt çocuğunun kalbi basınç ya da hacim yükünü güç tolere eder. [[K7 s. 869]] İki ventrikülün işlevi birbirine sıkı sıkıya bağlıdır ve birinin yetersizliği diğerini de yetersizliğe sürükleyebilir. [[K7 s. 869]] <a href="#/dersler/fizyoloji/29">Kalp debisi ve ölçümü →</a> · <a href="#/dersler/fizyoloji/83">Fetal dolaşım ve doğumdaki geçiş →</a></p>
<div class="kl04e-kartlar">
${kl04eKart('Ekibin ortak planı','Anestezist, perfüzyonist ve cerrah anatomik kusuru, dolaşıma etkisini, önceki palyasyon veya düzeltmeleri ve yeni onarımın hedefini birlikte değerlendirmelidir. [[K7 s. 869]] Eşlik eden doğumsal anomalileri araştırın, kalp yetersizliğini ve akciğer enfeksiyonunu tedavi edin. [[K7 s. 869–870]]')}
${kl04eKart('Duktusa bağımlılık ve aciller','Yaşamı duktal akıma bağlı bebekte ameliyat öncesi prostaglandin E1 infüzyonu (0,05–0,1 µg/kg/dk) duktusun kapanmasını önler. [[K7 s. 869]] Gerçek cerrahi aciller seyrektir ve total anormal pulmoner venöz dönüşün düzeltilmesini, ameliyat sonrası aşırı kanamayı veya ekstrakorporeal membran oksijenasyonu (ECMO) başlatılmasını kapsar. [[K7 s. 869–870]]')}
${kl04eKart('Muayene','Özellikle beslenme sırasında takipne, terleme veya siyanozun artması bebekte kötüleşmeyi düşündürür, büyük çocuk çabuk yorulduğunu söyleyebilir. [[K7 s. 870]] Yaşa göre düşük ağırlık ve büyüme geriliği ağır hastalığı destekler. [[K7 s. 870]] Taşikardi, S3 galo, zayıf nabız, takipne, raller ve hepatomegali konjestif yetersizliğin diğer bulgularıdır. [[K7 s. 870]]')}
${kl04eKart('Oksijenlenme ve eşlik eden anomaliler','Hipoksemiyi nabız oksimetresi, arter kan gazı ve hematokritle değerlendirin. [[K7 s. 870]] Demir eksikliği yoksa polisiteminin derecesi hipokseminin şiddeti ve süresiyle ilişkilidir. [[K7 s. 870]] Siyanotik kusurlarda çomak parmak sıktır ve doğumsal kalp hastalığına başka bir doğumsal anomali eşlik etme oranı %30’a ulaşabilir. [[K7 s. 870]]')}
</div>
<h3>Tetkikler ve indüksiyon öncesi hazırlık</h3>
<ul><li>Ekokardiyografi, kalp kateterizasyonu, elektrokardiyografi (EKG) ve akciğer grafisini gözden geçirin. [[K7 s. 870]] Trombositleri içeren tam kan sayımı, koagülasyon testleri, elektrolitler, kan üre azotu ve serum kreatinini olağan incelemelerdir. [[K7 s. 870]] Yenidoğanda ve kritik çocukta iyonize kalsiyum ile glukoz da yararlıdır. [[K7 s. 870]]</li>
<li>Açlık süresi yaşa ve geçerli kılavuzlara bağlıdır. [[K7 s. 870]] Dehidratasyona yatkınlık, ağır polisitemi veya ameliyatta uzun gecikme varsa idame sıvısını intravenöz (İV) infüzyonla sağlayın. [[K7 s. 870]]</li>
<li>Premedikasyon yaşa, kalp ve akciğer rezervine göre seçilir. [[K7 s. 870]] Artmış vagal tonusa karşı geleneksel seçenek intramüsküler (İM) atropin 0,02 mg/kg’dır (en az 0,15 mg). [[K7 s. 870]] Yenidoğanda ve altı aydan küçük bebekte premedikasyon atlanabilir veya yalnız atropin verilebilir. [[K7 s. 870–871]]</li>
<li>Daha büyük çocuklarda, özellikle Fallot tetralojisinde sedasyon yararlıdır, çünkü ağlama ve ajitasyon sağdan sola şantı artırır. [[K7 s. 871]] Bir yaşından büyük çocuğa midazolam oral 0,5–0,6 mg/kg veya İM 0,08 mg/kg verilebilir. [[K7 s. 871]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl04e-induksiyon"><h2>Lezyona göre hedef ve indüksiyon yolu</h2>
<p class="intro">Şantlı dolaşımda pulmoner vasküler direncin (PVR) sistemik vasküler dirence (SVR) oranı, obstrüktif lezyonda ise dolum ve yaşa uygun hız ön plandadır. [[K7 s. 871]]</p>
${kl04eSekil('sant','Lezyonu seçin, dolaşım hedefini izleyin','Sağdan sola şantta pulmoner direncin artması veya sistemik direncin düşmesi oksijenlenmeyi güçleştirir. [[K7 s. 871]]')}
<ul><li><b>Obstrüksiyon.</b> Hipovolemi, bradikardi, taşikardi ve miyokard depresyonundan kaçının. [[K7 s. 871]] Yavaş hız debiyi düşürür, aşırı hızlı ritim ventrikül dolumunu bozabilir. [[K7 s. 871]] Aort koarktasyonu gibi hiperdinamik durumlarda hafif miyokard depresyonu istenebilir. [[K7 s. 871]]</li>
<li><b>Sağdan sola.</b> Asidoz, hiperkapni, hipoksi, artmış sempatik tonus ve yüksek ortalama hava yolu basıncı PVR’yi yükseltir. [[K7 s. 871]] %100 oksijenle hiperventilasyon ve oluşan hipokapni çoğu kez PVR’yi düşürür. [[K7 s. 871]] Sistemik vazodilatasyondan kaçının, gerekirse fenilefrinle SVR’yi yükseltin. [[K7 s. 871]] İnhale nitrik oksit sistemik arter basıncını etkilemez. [[K7 s. 871]]</li>
<li><b>Soldan sağa.</b> Sistemik vazodilatasyon, PVR artışı ve hiperventilasyondan kaçınma yarar sağlayabilir. [[K7 s. 871]]</li></ul>
<h3>Monitör ve damar yolu</h3>
<p>Standart monitörler bazı çocuklarda inhalasyon indüksiyonu sırasında takılabilir. [[K7 s. 871]] Büyük sağdan sola şantta ölü boşluk artar ve arteriyel CO₂ ile soluk sonu CO₂ arasında geniş fark beklenir. [[K7 s. 871]] Çoğu torakotomide ve kardiyopulmoner baypas (KPB) kullanılan her girişimde indüksiyondan sonra arter ve santral ven basıncı izlenir. [[K7 s. 871–872]]</p>
<p>Yazarlar kanülasyon için ultrason rehberliği önerir. [[K7 s. 872]] Radiyal artere 22 veya 24 G kateter yerleştirilir, küçük yenidoğanda ve prematürede 24 G daha uygun olabilir. [[K7 s. 872]] Bazen cerrahi damar açılması gerekir. [[K7 s. 872]] Santral yol için genellikle internal juguler veya subklavyen ven seçilir, başarısızlıkta cerrah ameliyat sırasında sağ atriyuma kateter koyabilir. [[K7 s. 872]]</p>
<p>İndüksiyon öncesi venöz yol yararlıdır ancak özellikle siyanotik çocukta yol açarken ağlama şantı artırabilir. [[K7 s. 872]] Çoğu hastada indüksiyon sonrası, entübasyon öncesi damar yolu açılabilir. [[K7 s. 872]] Sonrasında en az iki infüzyon yolu gerekir ve bunlardan biri genellikle santraldir. [[K7 s. 872]]</p>
<div class="note"><b>Enjeksiyon musluğunda hava.</b> Şant, venöz havayı arteriyel dolaşıma taşıyabilir ve belirgin sağdan sola şant görülmese bile foramen ovale paradoksal emboliye izin verebilir. [[K7 s. 872]] En küçük kabarcığı bile uzaklaştırın ve muslukta kalmış havayı itmemek için her enjeksiyondan önce aspire edin. [[K7 s. 872]]</div>
<h3>İndüksiyon yolunu premedikasyonun etkisi ve damar yolunun varlığı belirler [[K7 s. 872]]</h3>
<div class="kl04e-kartlar">
${kl04eKart('İV indüksiyon','Seçenekler propofol 2–3 mg/kg, ketamin 1–2 mg/kg, fentanil 25–50 µg/kg veya sufentanil 5–15 µg/kg’dır. [[K7 s. 872]] Ameliyat sonrası ventilasyon planlanan kritik hastada yalnız opioid kullanılabilir. [[K7 s. 872]] Sağdan sola şantta etki erken başlayabileceğinden geçici yüksek arteriyel konsantrasyonu önlemek için bolusu yavaş verin. [[K7 s. 872]] Büyük soldan sağa şantta yeniden dolaşım ilacı seyreltir ve etki gecikebilir. [[K7 s. 872–873]]')}
${kl04eKart('İM indüksiyon','En sık ketamin 4–10 mg/kg kullanılır ve anestezi beş dakika içinde başlar. [[K7 s. 873]] Atropin aşırı sekresyonu azaltır. [[K7 s. 873]] Ketamin ajite, iş birliği kurulamayan veya kardiyak rezervi düşük çocuk için uygundur. [[K7 s. 873]] Siyanotik lezyonlarda, özellikle Fallot tetralojisinde güvenliği gösterilmiştir ve çocuklarda PVR’yi artırıyor görünmez. [[K7 s. 873]]')}
${kl04eKart('İnhalasyon ve entübasyon','En sık sevofluran seçilir, özellikle kardiyak rezerv iyiyse uygundur. [[K7 s. 873]] Teknik kalp dışı cerrahidekine benzer ancak aşırı dozdan kaçınmaya daha çok özen gösterilir. [[K7 s. 873]] Azot protoksit esas olarak bilinç kaybını hızlandırmak için kullanılır. [[K7 s. 873]] Sağdan sola şant uçucu ajan alımını yavaşlatabilir, soldan sağa şantın ise genellikle belirgin etkisi yoktur. [[K7 s. 873]]')}
</div>
<p>Entübasyonu roküronyum 1,2 mg/kg, veküronyum 0,1 mg/kg veya çok daha seyrek süksinilkolin 1,5–2 mg/kg kolaylaştırır. [[K7 s. 873]] İdamede en sık fentanil, sufentanil, izofluran veya sevofluran kullanılır ve seçim hemodinamik yanıta göre yapılabilir. [[K7 s. 873]]</p>
<p>Eşdeğer anestezik dozda halotan daha fazla miyokard depresyonu ve hız azalması, daha az vazodilatasyon yapar. [[K7 s. 873]] Çoğu hastada izofluran veya sevofluran daha uygun olabilir. [[K7 s. 873]] Fallot tetralojisinde ve hipertrofik subaortik stenozda vazodilatasyon yerine miyokard depresyonunun tercih edilmesi, halotan lehine teorik bir gerekçedir. [[K7 s. 873]]</p></section>
<section class="wrap blk ders-sec" id="kl04e-kpb"><h2>Pediatrik KPB’de perfüzyon, onarım ve ayrılma</h2>
<p class="intro">En küçük devrenin hacmi bile bebeğin kan hacminin yaklaşık üç katıdır, bu nedenle yenidoğan ve süt çocuğunda aşırı hemodilüsyonu önlemek için devre kanla doldurulur. [[K7 s. 874]]</p>
${kl04eSekil('kpb','Baypasın hangi evresindesiniz?','Soğutma, dolaşımın durdurulması ve onarım sonrasında akımın yeniden başlatılması farklı hedefler taşır. [[K7 s. 875]]')}
<p>Devre ve teknik erişkindekine benzer. [[K7 s. 874]] Küçük çocukta kalp içi veya dışı şantlar ve arterlerin yüksek kompliyansı ortalama arter basıncını 20–50 mmHg düzeyine düşürüp sistemik perfüzyonu bozabilir. [[K7 s. 874]] Yeterli perfüzyon için pompa akımını 200 mL/kg/dk’ya kadar yükseltmek gerekebilir. [[K7 s. 874]]</p>
<div class="kl04e-kartlar">
${kl04eKart('Dolaşım arresti gereken onarım','Karmaşık kusurlarda derin hipotermik dolaşım arresti gerekebilir. [[K7 s. 875]] KPB başladıktan sonra yüzey soğutması ile soğuk perfüzat birlikte kullanılır. [[K7 s. 875]] Çekirdek sıcaklığı 15 °C’ye indiğinde tam arrest 60 dakikaya kadar mümkün olabilir. [[K7 s. 875]] Baş çevresine buz yerleştirmek beynin soğumasına ve yeniden ısınmasının gecikmesine yardım eder. [[K7 s. 875]]')}
${kl04eKart('Beyin koruması','Dolaşım arresti uygulanacak çocuklarda KPB sırasında pH-stat yönetiminin daha iyi nörolojik sonuçlarla ilişkili olabileceğine dair bazı veriler vardır. [[K7 s. 874]] Farmakolojik koruma amacıyla sıklıkla metilprednizolon 30 mg/kg ve mannitol 0,5 g/kg kullanılır. [[K7 s. 875]] Onarımdan sonra pompa akımı başlatılır ve hasta yeniden ısıtılır. [[K7 s. 875]]')}
${kl04eKart('Ayrılmada güçlük','Yeterli onarımdan sonra ayrılma genellikle kolaydır, primer pompa yetersizliği seyrektir. [[K7 s. 874]] Ayrılma güçse cerrah onarımı ve önceden tanınmamış veya düzeltilmemiş kusurları araştırır. [[K7 s. 874]] İntraoperatif ekokardiyografi ile kalp boşluklarının basınç ve oksijen satürasyonlarının birlikte değerlendirilmesi nedeni gösterebilir. [[K7 s. 874]]')}
${kl04eKart('Onarımın görüntülenmesi','Transözofageal ekokardiyografi (TÖE) KPB sonrasında onarımı değerlendirmede özellikle değerlidir. [[K7 s. 872]] Küçülen probların çözünürlüğü artmıştır ve 3 kg ağırlığındaki hastalar için bile prob vardır. [[K7 s. 872]] Epikardiyal ekokardiyografi TÖE ile birlikte veya onun yerine sık kullanılır. [[K7 s. 872]]')}
</div>
<h3>Ayrılma sırasında destek</h3>
<ul><li>Erişkinde kullanılan inotroplar çocukta da kullanılabilir, en sık dopamin ve epinefrin seçilir. [[K7 s. 874]] Yüksek PVR veya SVR varlığında fosfodiesteraz inhibitörü eklemek yararlı olabilir. [[K7 s. 874]] Kritik küçük çocuklarda kalsiyum dengesi daha sık bozulduğu için iyonize kalsiyumu ölçmek ve gerektiğinde kalsiyum tuzu vermek özellikle değerlidir. [[K7 s. 874]] Hem hipoglisemi hem hiperglisemi görülebileceğinden glukoz yakından izlenir. [[K7 s. 874]]</li>
<li>Pulmoner hipertansiyonda hipokapni, sistemik alkaloz ve yüksek inspiratuvar oksijen konsantrasyonu PVR’yi düşürmeye yardım eder. [[K7 s. 874]] Kitap ek tedavi olarak prostaglandin E1 (0,05–0,1 µg/kg/dk) veya prostasiklini, dirençli olguda inhale nitrik oksidi sayar. [[K7 s. 874]]</li></ul>
<div class="note plain"><b>Atlas notu · Prostasiklinin birimi.</b> Kitap prostasiklin için “1–40 µg/kg/dk” yazar. [[K7 s. 874]] Epoprostenolün doz birimi ng/kg/dk’dır, basılı mikrogram değerini uygulama dozu olarak kullanmayın.</div>
<p>Çocuklarda kanın vücut boyutuna göre geniş bir yapay yüzeye temas etmesi, KPB sırasındaki yoğun inflamatuvar yanıtla ilişkili olabilir. [[K7 s. 874]] Bu yanıtı baskılamak için sıklıkla kortikosteroid verilir. [[K7 s. 874]] Birçok merkez ayrılma sonrasında modifiye ultrafiltrasyonla hemodilüsyonu kısmen düzeltir ve vazoaktif inflamatuvar sitokinleri uzaklaştırır. [[K7 s. 874]] Kan aort kanülünden ve venöz rezervuardan alınır, ultrafiltreden geçirilip sağ atriyuma döndürülür. [[K7 s. 874–875]]</p>
<p>Başlangıç dolumu sıklıkla kan hacminin %200–300’üne ulaştığından bebeklerde pıhtılaşma faktörleri ve trombositler seyrelir. [[K7 s. 875]] Hemostaz için heparinin geri döndürülmesine ek olarak sıkça taze donmuş plazma ve trombosit gerekir. [[K7 s. 875]]</p>
<p>Geniş kapsamlı veya komplike ameliyatlardan sonra hasta çoğu kez entübe kalır. [[K7 s. 875]] Ekip yeni ekstübe edilmiş hastayı karşılamaya hazırsa, özellikle daha büyük ve görece sağlıklı çocukta basit onarım sonrası ekstübasyon düşünülebilir. [[K7 s. 875]] Açık duktusun veya atriyal septal defektin kapatılması ve aort koarktasyonu onarımı buna örnektir. [[K7 s. 875]]</p></section>
<section class="wrap blk ders-sec" id="kl04e-aday"><h2>Kalp nakli için aday ve donör seçimi</h2>
<p class="intro">Son dönem kalp hastalığında gelecek 6–12 ayı sağ geçirmesi beklenmeyen hasta için tercih edilen tedavi kalp naklidir. [[K7 s. 875]]</p>
${kl04eSekil('aday','Pulmoner direnç adaylığı nasıl değiştirir?','Greftin sağ ventrikülü alıcının pulmoner damar yatağına karşı kan pompalayacaktır. [[K7 s. 876]]')}
<p>Kitabın bildirdiği sağkalım bir yılda %80–90, beş yılda %60–90’dır. [[K7 s. 875]] Yaşam kalitesi düzelir ve çoğu alıcı görece olağan yaşamına dönebilir. [[K7 s. 875]] Nakil sayısını donör kalbi bulunabilirliği sınırlar, organlar çoğunlukla intrakraniyal kanama veya kafa travması sonrası beyin ölümü gelişen kişilerden sağlanır. [[K7 s. 875–876]]</p>
<div class="kl04e-kartlar">
${kl04eKart('Alıcı profili','Kitap tedaviye dirençli yetersizliği ejeksiyon fraksiyonu %20’nin altında, NYHA işlevsel sınıf IV ve kalp yetersizliği evre D olarak tarif eder. [[K7 s. 876]] En sık temel tanı kardiyomiyopatidir. [[K7 s. 876]] Ağır doğumsal lezyon, iskemik, viral veya peripartum kardiyomiyopati, önceki naklin başarısızlığı ve kapak hastalığı olası nedenlerdir. [[K7 s. 876]]')}
${kl04eKart('Bekleme döneminde tedavi','K7’nin 2022’deki anlatımında temel tedavide anjiyotensin dönüştürücü enzim inhibitörü veya anjiyotensin reseptör blokeri ya da her ikisi ile beta blokajı (çoğunlukla karvedilol) yer alır. [[K7 s. 876]] Pek çok hastada otomatik implante defibrilatörle birlikte kalp pili vardır. [[K7 s. 876]] Diüretik, vazodilatör, oral inotrop ve gerekirse varfarin kullanılabilir. [[K7 s. 876]]')}
${kl04eKart('Nakle köprü','Bazı hastalar beklerken ancak sürekli İV inotropla yaşayabilir. [[K7 s. 876]] İntraaortik balon kontrpulsasyonu, sol ventrikül destek cihazı (LVAD) veya total yapay kalp gerekebilir. [[K7 s. 876]] Yaygın uç organ hasarı veya başka önemli sistemik hastalık adaylığa engeldir. [[K7 s. 876]] Kronik hipoperfüzyon ve venöz konjesyona bağlı, geri dönüşlü böbrek ve karaciğer işlev bozukluğu ise sıktır. [[K7 s. 876]]')}
${kl04eKart('Pulmoner damar yatağı','PVR normal olmalı veya en azından oksijene ya da vazodilatöre yanıt vermelidir. [[K7 s. 876]] Geri dönüşsüz hastalıkta 6–8 Wood ünitesinin üzerindeki PVR kalp nakline kontrendikasyondur (1 Wood ünitesi = 80 dyn·s·cm⁻⁵). [[K7 s. 876]] Sağ ventrikül yetersizliği erken ölümün başlıca nedenlerindendir, ancak uzun süreli pulmoner hipertansiyonda kalp-akciğer nakli düşünülebilir. [[K7 s. 876]]')}
</div>
<p>Genellikle doku çapraz karşılaştırması yapılmaz, uyum vücut boyutu, ABO kan grubu ve sitomegalovirüs serolojisine göre değerlendirilir. [[K7 s. 876]] Kitabın anlattığı donör seçiminde hepatit B, hepatit C veya HIV enfeksiyonu olan donörlerin organları dışlanır. [[K7 s. 876]]</p></section>
<section class="wrap blk ders-sec" id="kl04e-greft"><h2>Organın gelişinden greftin ilk atımlarına</h2>
<p class="intro">İndüksiyon erken yapılırsa alıcının anestezi süresi, geç yapılırsa donör kalbinin iskemi süresi uzar ve greft işlevi tehlikeye girebilir. [[K7 s. 877]]</p>
${kl04eSekil('greft','Naklin cerrahi sırasını izleyin','Organ çıkarma ekibiyle nakil merkezinin zamanlamayı birlikte yürütmesi gerekir. [[K7 s. 877]]')}
<h3>Greft gelmeden</h3>
<ul><li>Uygun organ haberi kısa süre önce geldiğinden pek çok hasta yakın zamanda yemek yemiştir ve tok kabul edilmelidir. [[K7 s. 877]] Kitap ameliyat öncesi oral siklosporin verilmesini, berrak antasit (sodyum sitrat), H₂ reseptör blokeri ve metoklopramid düşünülmesini belirtir. [[K7 s. 877]] Sedatif premedikasyon indüksiyondan hemen önce İV yapılabilir. [[K7 s. 877]]</li>
<li>İzlem diğer kalp ameliyatlarına benzer ve invaziv işlemler sıkı asepsi gerektirir. [[K7 s. 877]] Sağ internal juguler venin santral yol için kullanılması daha sonraki endomiyokardiyal biyopsilere engel oluşturuyor görünmez. [[K7 s. 877]] Birçok merkez ayrılma sonrası yönetim için pulmoner arter kateteri kullanır, kateterin KPB öncesinde pulmoner artere ilerletilmesi şart değildir. [[K7 s. 877]]</li>
<li>Hedef KPB başlayana kadar organ perfüzyonunu korumaktır ve hızlı sıralı indüksiyon uygulanabilir. [[K7 s. 877]] Fentanil 5–10 µg/kg tek başına veya etomidat 0,2–0,3 mg/kg ile kullanılabilir. [[K7 s. 877]] Düşük doz ketamin-midazolam başka bir seçenektir, hızlı sıralı teknikte sufentanil 5 µg/kg ardından süksinilkolin 1,5 mg/kg verilebilir. [[K7 s. 877]] İdame diğer kalp ameliyatlarına benzer, indüksiyon sonrası TÖE probu yerleştirilir ve rejeksiyon önleyici ilaçlar verilir. [[K7 s. 877]]</li></ul>
<h3>KPB ve implantasyon</h3>
<p>Önceki ameliyatların skarı sternotomiyi ve kanülasyonu güçleştirebilir. [[K7 s. 877]] Ameliyat sonrası kanamayı azaltmak için aminokaproik asit veya traneksamik asit kullanılabilir. [[K7 s. 877]] Aort ve her iki vena kava kanüle edilince KPB başlatılır. [[K7 s. 877]] Pulmoner arter kateteri varsa tümüyle kalbin dışına çekilir, ucu vena kava süperiorda tutulur ve yeniden yüzdürmek için steril kılıfı korunur. [[K7 s. 877]]</p>
<p>Kitabın tarif ettiği teknikte alıcının kalbi çıkarılırken kaval ve pulmoner ven ağızlarıyla iki atriyumun arka duvarları bırakılır. [[K7 s. 877]] Donör atriyumları önce soldan başlanarak alıcının atriyal kalıntılarına dikilir, ardından sırasıyla aort ve pulmoner arter uç uca birleştirilir. [[K7 s. 877]] Greft salinle yıkanır, kalp içindeki hava çıkarılır ve aort klempi açılmadan önce metilprednizolon verilir. [[K7 s. 877–878]]</p>
<h3>Denervasyon ve ayrılma sonrası sorunlar</h3>
<p>Sempatik denervasyona bağlı bradikardiye karşı genellikle KPB’den ayrılmadan önce inotrop başlanır. [[K7 s. 878]] Uzamış greft iskemisi geçici miyokard depresyonuna yol açabilir ve sık görülen yavaş kavşak ritmi epikardiyal pil gerektirebilir. [[K7 s. 878]] Greftin doğrudan otonom innervasyonu yoktur ancak dolaşımdaki katekolaminlere yanıtı genellikle normaldir. [[K7 s. 878]]</p>
<p>Ayrılma sonrasında pulmoner arter kateteri yeniden yüzdürülerek TÖE ile birlikte kullanılır. [[K7 s. 878]] Pulmoner hipertansiyona bağlı sağ ventrikül yetersizliği sıktır. [[K7 s. 878]] Hiperventilasyon, prostaglandin E1 (0,025–0,2 µg/kg/dk), inhale nitrik oksit (10–60 ppm), milrinon veya gerekirse sağ ventrikül destek cihazı (RVAD) kullanılabilir. [[K7 s. 878]]</p>
<p>Kanama da sık görülür ve ekstübasyon diğer büyük kalp ameliyatlarındaki ölçütler karşılandığında yapılır. [[K7 s. 878]] Akut rejeksiyon, böbrek ya da karaciğer işlev bozukluğu ve enfeksiyon ameliyat sonrası seyri güçleştirebilir. [[K7 s. 878]]</p></section>
<section class="wrap blk ders-sec" id="kl04e-destek"><h2>Ventrikül destek cihazında kan nereden gelir?</h2>
<p class="intro">Sürekli akımlı LVAD sol ventrikülden aldığı kanı aorta pompalar, bu nedenle pompa debisi sağ ventrikülün sol kalbe taşıdığı kana bağlıdır. [[K7 s. 878–879]]</p>
${kl04eSekil('lvad','Sol ventrikülden aorta giden yolu bulun','Pompanın girişinden başlayıp aorta ulaşın. [[K7 s. 878–879]]')}
<p>Nakle uygun olmayan birçok hastada LVAD kalıcı tedavidir ve donör sayısı kalp yetersizliği olan tüm hastalara yetmez. [[K7 s. 878]] Her iki ameliyat da yetersizliği tedavi ettiğinden perioperatif sorunlar benzerdir. [[K7 s. 878]] LVAD çoğunlukla elektif takılır, hastalar beklerken evde milrinon ve diürezi artırmak üzere furosemid infüzyonu alabilir. [[K7 s. 878]] İdeal olarak LVAD veya nakil, böbrek ve karaciğer işlevleri kötüleşmeden yapılır. [[K7 s. 878]]</p>
${kl04eSekil('pompa','LVAD çalışıyor: düşük akım mı, düşük satürasyon mu?','TÖE ile sağ ventrikül işlevini, sol kalp dolumunu ve şant olasılığını birlikte inceleyin. [[K7 s. 878–879]]')}
<div class="kl04e-kartlar">
${kl04eKart('Pompa çalıştıktan sonra satürasyon düşerse','Perioperatif TÖE ile açık foramen ovale ve atriyal septal defekt gibi sağdan sola şanta izin verecek açıklıklar araştırılır. [[K7 s. 878]] LVAD sol kalp basıncını düşürdüğünde sağ basınç soldan yüksek kalırsa venöz kan açıklıktan sol atriyuma geçer ve arteriyel satürasyon düşer. [[K7 s. 878]]')}
${kl04eKart('Pompa akımı düşerse','TÖE ile sağ kalbin işlevini değerlendirin. [[K7 s. 879]] Sağ ventrikül pulmoner hipertansiyonu yenip sol kalbe yeterli kan taşıyamazsa yetersiz dolan sol ventrikülün duvarları pompa girişine çekilir ve akım keskin biçimde azalır. [[K7 s. 879]] İnhale nitrik oksit gibi pulmoner vazodilatörler sağ ventrikülün karşılaştığı direnci düşürür, sağ ventrikül yetersizliğinde geçici RVAD gerekebilir. [[K7 s. 879]]')}
</div>
${kl04eSekil('mikroaksiyel','Perkütan mikroaksiyel pompanın giriş ve çıkışı','Geçici destek cihazı sol ventrikülden kan alıp aort kapağının ötesine verir. [[K7 s. 879–880]]')}
<p>Ventrikül işlevini kısa süre destekleyen çeşitli cihazlar vardır. [[K7 s. 879]] Kateter laboratuvarında perkütan takılan pompa koroner girişim sırasında sol ventrikülü destekleyebilir. [[K7 s. 879–880]] Başarısız perkütan girişimden sonra acil koroner baypasa alınan hasta ameliyathaneye bu destekle gelebilir. [[K7 s. 880]]</p></section>
<section class="wrap blk ders-sec" id="kl04e-tamponad"><h2>Efüzyon hangi durumda tamponada dönüşür?</h2>
<p class="intro">Tamponad, perikard basıncının yükselerek kalbin diyastolik dolumunu bozmasıdır ve aynı sıvı hacminin etkisi birikme hızına göre değişir. [[K7 s. 881]]</p>
${kl04eSekil('birikim','Ani ve yavaş birikimi karşılaştırın','Perikardın gerilmeye zaman bulması, sıvı hacminin basınca nasıl yansıyacağını belirler. [[K7 s. 881]]')}
<p>Fibröz pariyetal perikard normalde kalbe yapışık değildir. [[K7 s. 880]] Çevrelediği görece sabit hacimde kalp, kan ve erişkinde 20–50 mL perikard sıvısı bulunur. [[K7 s. 880]] Kese akut ventrikül genişlemesini sınırlar ve ortak septumla birlikte iki ventrikülün diyastolik etkileşimini güçlendirir, biri genişlerken diğerinin dolumu kısıtlanır. [[K7 s. 880–881]] Perikard hastalığı veya büyük efüzyon kalp debisini ciddi ölçüde bozabilir. [[K7 s. 881]]</p>
<ul><li><b>Efüzyon nedenleri.</b> Viral, bakteriyel ve fungal enfeksiyonlar, malignite, kalp ameliyatı sonrası kanama, travma, üremi, miyokard enfarktüsü ve aort diseksiyonu sıvı birikimine yol açabilir. [[K7 s. 881]] Aşırı duyarlılık, otoimmün hastalık, ilaçlar ve miksödem diğer nedenlerdir. [[K7 s. 881]]</li>
<li><b>Dolum basıncı.</b> Boşluğu genişleten transmural basınç, diyastolde boşluk içi basınç ile perikard basıncı arasındaki farktır. [[K7 s. 881]] Çevre basıncı boşluk basıncına yaklaştıkça dolum azalır. [[K7 s. 881]] Serbest sıvı bütün boşluklara eşit bası yaparken lokalize pıhtı yalnız sol atriyumu sıkıştırabilir. [[K7 s. 881]] İnce duvarlı atriyumlar ve sağ ventrikül basıya sol ventrikülden daha duyarlıdır. [[K7 s. 881]]</li>
<li><b>Hacim ve zaman.</b> Normal perikard basıncı plevra basıncına yakındır ve solunumla −4 ile +4 mmHg arasında değişir. [[K7 s. 881]] Efüzyon veya kanama ile 100–200 mL’yi aşan ani artış basıncı hızla yükseltirken çok yavaş biriken 1000 mL sıvı az basınç artışıyla karşılanabilir. [[K7 s. 881]]</li></ul>
<div class="kl04e-kartlar">
${kl04eKart('Basınçların eşitlenmesi','Atım hacmi ve debi düşerken santral venöz basınç yükselir. [[K7 s. 881]] Ağır sol ventrikül işlev bozukluğu yoksa sağ atriyum, sağ ventrikül diyastol sonu, sol atriyum ve sol ventrikül diyastol sonu basınçları eşitlenir. [[K7 s. 881]]')}
${kl04eKart('Venöz trase ve kompansasyon','Diyastolik dolum ve atriyal boşalma engellendiği için y inişi kaybolur, sistolik atriyal doluma karşılık gelen x inişi korunur veya derinleşir. [[K7 s. 882]] Sempatik aktivasyon hızı ve kontraktiliteyi artırır, arteriyel vazokonstriksiyon kan basıncını destekler. [[K7 s. 882]] Venöz kapasitans azalması ototransfüzyon etkisi yapar ve görece sabit atım hacminde debi büyük ölçüde hıza bağlı kalır. [[K7 s. 882]]')}
</div>
<h3>Yatak başında ne ararsınız?</h3>
<p>Ani hipotansiyon, taşikardi ve takipneye juguler venöz dolgunluk, dar nabız basıncı ve derinden gelen kalp sesleri eşlik edebilir. [[K7 s. 882]] Hasta düz yatamadığını söyleyebilir. [[K7 s. 882]] Pulsus paradoksus, inspirasyonda sistolik arter basıncının çevrimsel olarak 10 mmHg’den fazla düşmesidir. [[K7 s. 882]] İntratorasik basınç azalmasına verilen olağan yanıtın abartılmasıdır ve ağır hava yolu obstrüksiyonunda veya sağ ventrikül enfarktüsünde de görülebilir. [[K7 s. 882]]</p>
<ul><li><b>Grafi ve EKG.</b> Kalp gölgesi normal veya geniş olabilir. [[K7 s. 882]] Tüm derivasyonlarda düşük voltaj ve özgül olmayan ST-T değişiklikleri görülebilir. [[K7 s. 882]] Büyük efüzyonda P, QRS ve T genliklerinin çevrimsel değişmesi elektriksel alternanstır, kalbin kese içinde sarkaç gibi hareket etmesine bağlanır. [[K7 s. 882]]</li>
<li><b>Perikardit ipuçları.</b> Erken dönemde iki veya üç ekstremite derivasyonunda ve V2–V6’da yaygın ST yükselmesi görülebilir, oskültasyonda frotman duyulabilir. [[K7 s. 882]]</li>
<li><b>Ekokardiyografi.</b> Efüzyonu saptar ve miktarını değerlendirir, tamponadı tanımaya ve perikardiyosentez iğnesini yönlendirmeye yardım eder. [[K7 s. 882]] Sağ atriyum ile sağ ventrikülde diyastolik bası veya kollaps, septumun sola kayması ve inspirasyonda sağ ventrikül büyürken sol ventrikülün küçülmesi tamponadı destekler. [[K7 s. 882]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl04e-drenaj"><h2>Tamponadda drenaja kadar dolaşımı koruma</h2>
<p class="intro">Semptomatik tamponadda sıvı cerrahiyle veya perikardiyosentezle boşaltılır, kararsız hastada monitör yerleştirmek drenajı geciktirmemelidir. [[K7 s. 883]]</p>
${kl04eSekil('drenaj','Klinik duruma göre drenaj yolunu seçin','Drenajın kapsamı ve hastanın durumu lokal anestezi ile genel anestezi arasındaki seçimi belirler. [[K7 s. 883]]')}
<p>Perikardiyosentezde kalp veya koroner arter laserasyonu ve pnömotoraks riski vardır. [[K7 s. 883]] Torakotomi sonrası travmatik tamponad neredeyse her zaman cerrahiyle tedavi edilirken diğer nedenler iğne drenajına daha elverişli olabilir. [[K7 s. 883]] Tekrarlayan büyük enfeksiyöz, malign, otoimmün, üremik veya radyasyona bağlı efüzyonda tamponadı önlemek için de sıkça cerrahi uygulanır. [[K7 s. 883]]</p>
<div class="kl04e-kartlar">
${kl04eKart('Drenajın kapsamı','Basit iğne drenajı subksifoid yoldan yapılabilir. [[K7 s. 883]] Biyopsi veya perikardiyektomi de gerekiyorsa sol anterior torakotomi ya da median sternotomi seçilebilir. [[K7 s. 883]] Sol torakoskopi de drenaj ve biyopsiye olanak verir, bu yol tek akciğer anestezisi gerektirir. [[K7 s. 883–884]]')}
${kl04eKart('Hastaya göre anestezi','Kalp cerrahisi sonrası entübe, dolaşımı çökmek üzere olan hastanın göğsü yoğun bakımda hemen yeniden açılabilir. [[K7 s. 883]] Bilinci açık hastada sol torakotomi veya median sternotomi için genel anestezi ve endotrakeal entübasyon gerekir. [[K7 s. 883]] Basit subksifoid drenaj veya perikardiyosentez lokal anestezi altında yapılabilir. [[K7 s. 883]]')}
</div>
${kl04eSekil('subksifoid','Sternum ile subksifoid bölgeyi ayırt edin','Basit subksifoid drenaj lokal anesteziyle yapılabilir, oysa uyanık hastada median sternotomi genel anestezi ve entübasyon gerektirir. [[K7 s. 883]]')}
<p>Az miktarda sıvının boşaltılması bile debiyi belirgin düzelterek genel anestezi indüksiyonuna olanak sağlayabilir. [[K7 s. 883]] Ek analjezi için ketamin tek seferde 10 mg olmak üzere küçük İV dozlarda verilebilir. [[K7 s. 883]] Genel anestezi indüksiyonu ağır hipotansiyon ve kardiyak arresti tetikleyebilir, yazarlar epinefrin infüzyonunu hazır bulundurur ve bazen indüksiyondan önce başlar. [[K7 s. 883]]</p>
<ul><li><b>Damar yolu ve tonus.</b> Geniş lümenli İV yol şarttır ve doğrudan arter basıncı izlemi yararlıdır. [[K7 s. 883]] Tamponad giderilene kadar sempatik tonusu koruyun, derin anestezi, miyokard depresyonu, vazodilatasyon ve hız azalmasından kaçının. [[K7 s. 883]]</li>
<li><b>Ventilasyon.</b> Ortalama hava yolu basıncındaki artış venöz dönüşü ciddi biçimde azaltabilir. [[K7 s. 883]] Spontan solunum korunarak uyanık entübasyon teorik olarak çekicidir, ancak öksürme, ıkınma, hipoksemi ve solunumsal asidoz zararlı olduğundan seyrek uygulanır. [[K7 s. 883–884]]</li>
<li><b>İlaç ve sıvı.</b> Kitap tamponad giderilene kadar indüksiyon ve idamede ketamini tercih eder. [[K7 s. 884]] Küçük epinefrin dozları (5–10 µg) geçici inotrop ve kronotrop destek sağlayabilir, yeterince bol İV sıvı debiyi korumaya yardım eder. [[K7 s. 884]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl04e-konstriksiyon"><h2>Konstriksiyonda erken dolum ve perikardiyektomi</h2>
<p class="intro">Konstriktif perikarditte erken diyastolik dolum belirgindir, ancak sert perikard kalbin ulaşabileceği son hacmi düşük ve sabit bir düzeyde sınırlar. [[K7 s. 884]]</p>
${kl04eSekil('trase','Venöz trasede y inişini karşılaştırın','Tamponadda kaybolan y inişi, konstriksiyonda hızlı erken dolum nedeniyle belirgindir. [[K7 s. 882–884]]')}
<p><a href="#/dersler/fizyoloji/38">Venöz basınç dalga biçimleri →</a></p>
<p>Akut veya tekrarlayan perikardit sonrasında perikard kalınlaşıp fibrotikleşebilir ve sıklıkla kalsifiye olur. [[K7 s. 884]] Pariyetal yaprak kalbin üzerindeki viseral yaprağa yapıştığında perikard boşluğu sıklıkla ortadan kalkar. [[K7 s. 884]]</p>
<div class="kl04e-kartlar">
${kl04eKart('Muayene ve solunum','Juguler venöz dolgunluk, hepatomegali ve sıklıkla asit görülür, karaciğer işlevleri bozulabilir. [[K7 s. 884]] Perikard basıncı solunumla dalgalanamaz ve inspirasyonda venöz dönüş artmaz, bu nedenle pulsus paradoksus seyrektir. [[K7 s. 884]] İnspirasyonda venöz basıncın düşmemesi veya paradoksal olarak yükselmesi Kussmaul bulgusudur. [[K7 s. 884]]')}
${kl04eKart('Tanı ve ameliyat kararı','Grafide sıklıkla perikard kalsifikasyonu, EKG’de genellikle düşük QRS voltajı ve yaygın T dalga değişiklikleri görülür. [[K7 s. 884]] Atriyal fibrilasyon veya ileti blokları bulunabilir, ekokardiyografi tanıya yardım edebilir. [[K7 s. 884]] Perikardiyektomi genellikle orta-ağır hastalığa ayrılır ve çoğunlukla median sternotomiyle yapılır. [[K7 s. 884]]')}
</div>
<p>Cerrahi sırasında kalbin yoğun manipülasyonu dolumu ve ejeksiyonu engeller, sık aritmiye yol açar ve perforasyon riski taşır. [[K7 s. 884]] KPB gerekebilir. [[K7 s. 884]] Debi genellikle hıza bağımlıdır, ajan seçimindeki öncelik aşırı miyokard depresyonu, vazodilatasyon ve bradikardiden kaçınmaktır. [[K7 s. 885]]</p>
<p>Genellikle geniş lümenli damar yolu ile doğrudan arter ve santral ven basıncı izlemi kullanılır. [[K7 s. 885]] Perikardiyektomiden hemen sonra kalp işlevi çoğu kez düzelir, ancak düşük debi sürerse ameliyat sonrası geçici inotrop gerekebilir. [[K7 s. 885]]</p></section>

<section class="wrap blk ders-sec" id="kl04e-p1"><h2>Part I · Doğru / yanlış</h2><p>Her önermeyi ayrı değerlendirin ve gerekçenizi açıklamayla karşılaştırın.</p>
<div class="viz"><div data-viz="mtf" data-q="kl04e-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04e-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04e-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl04e-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Kalp ameliyatı sonrası yoğun bakımda entübe hastada ani hipotansiyon, taşikardi ve juguler venöz dolgunluk gelişiyor. [[K7 s. 882–883]] Tamponadı nasıl tanır, drenaja kadar dolaşımı nasıl korursunuz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Düşük debi ile yüksek venöz basıncı birlikte yorumlar, atım hacmi azalınca hızın debiyi koruduğunu açıklarım. [[K7 s. 881–882]]</li>
<li>Ekokardiyografide efüzyonu, sağ boşluklarda diyastolik basıyı ve septumun sola kaymasını ararım. [[K7 s. 882]] Serbest sıvının yanı sıra bir boşluğa seçici bası yapan pıhtıyı da düşünürüm. [[K7 s. 881]]</li>
<li>Cerrahi ekiple acil boşaltmayı planlarım, gerekirse kritik entübe hastanın göğsü yoğun bakımda açılabilir. [[K7 s. 883]]</li>
<li>Geniş lümenli damar yolu sağlar, ek monitörler için drenajı geciktirmem. [[K7 s. 883]] Hızı ve sempatik tonusu korur, yüksek ortalama hava yolu basıncından kaçınırım. [[K7 s. 883]]</li>
<li>İV sıvı ve gerektiğinde epinefrinle dolaşımı destekler, drenaja kadar anestezi gerekiyorsa ketamini tercih ederim. [[K7 s. 883–884]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Tamponad ve konstriksiyon için iki santral venöz basınç trasesi çizin ve erken diyastolik dolumu y inişi üzerinden açıklayın. [[K7 s. 882–884]]</div>
<div class="note plain"><b>Ek sorular.</b> Birikme hızı tamponad gelişimini nasıl etkiler? [[K7 s. 881]] Hangi durumda lokal anesteziyle drenaj düşünülebilir? [[K7 s. 883]] Perikardiyektomi sonrası debi düşük kalırsa ne gerekir? [[K7 s. 885]]</div></section>
<section class="wrap blk ders-sec" id="kl04e-ozet"><h2>Özet</h2><ul class="ozet">
<li>Çocukta hızı ve dolumu birlikte koruyun, şant varsa PVR ile SVR arasındaki hedefi şant yönüne göre seçin. [[K7 s. 869–871]]</li>
<li>Çocuk KPB’den ayrılamıyorsa onarımın yeterliliğini ekokardiyografi, boşluk basınçları ve satürasyonlarla sorgulayın. [[K7 s. 874]]</li>
<li>Nakilde alıcının perfüzyonu ile greftin iskemi süresini birlikte gözetin ve ayrılırken sağ ventrikülü değerlendirin. [[K7 s. 877–878]]</li>
<li>LVAD akımının sürmesi için sol ventrikülün yeterince dolması gerekir, sağ ventrikül yetersizliği pompa akımını düşürebilir. [[K7 s. 879]]</li>
<li>Tamponadda indüksiyon dolaşımı çökertebilir, kararsız hastada öncelik perikardın boşaltılmasıdır. [[K7 s. 883]]</li>
<li>Konstriksiyonda belirgin y inişi ve Kussmaul bulgusu kısıtlı dolumu tanımaya yardım eder. [[K7 s. 884]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="04e"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/04d">← KPB'den ayırma, koagülasyonun geri döndürülmesi, OPCAB ve perkütan kapak girişimleri</a><a href="#/dersler/klinik/04f">Sonraki: Aort cerrahisi: anevrizma, diseksiyon ve organ koruma →</a></nav></section>`,
};
