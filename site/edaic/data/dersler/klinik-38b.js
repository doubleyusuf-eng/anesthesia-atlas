VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl38b_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['devre', 'Aritmi ve devre'],
    ['crt', 'Kalp pili ve CRT'],
    ['icd', 'ICD ve defibrilasyon'],
    ['hazirlik', 'Hazırlık ve seçim'],
    ['test', 'İmplantasyon ve test'],
    ['lead', 'Elektrot çıkarma'],
    ['rf', 'RF ablasyon'],
    ['ablasyon', 'ICE ve HFJV'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/38b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 38 · Ders 38b · Miller ek',
    baslik: 'Elektrofizyoloji laboratuvarında anestezi: cihaz implantasyonu, lazer lead ekstraksiyonu ve kateter ablasyonu (HFJV/ICE)',
    lede: `Elektrofizyoloji laboratuvarında anestezi planını işlem ve eşlik eden hastalık belirler. ${K8(255)} Kalp pili çoğunlukla lokal anesteziyle takılır; ICD testi, elektrot çıkarılması ve uzun ablasyonlarda genel anestezi gerekebilir. ${K8('260–263')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl38b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl38b-devre">
  <h2>Laboratuvar neyi düzeltir? Odak ve devre</h2>
  <p class="intro">Aritmi, impuls oluşumunun, iletiminin ya da ikisinin birden bozulmasıdır; elektrofizyoloji bu kaynağı bulur ve aynı seansta ortadan kaldırabilir. ${K8(255)} Aritmi kalp debisini veya miyokard kan akımını azaltarak ya da daha ciddi bir aritmiyi tetikleyerek yaşamı tehdit edebilir. ${K8(255)}</p>
  ${sekil('devre', 'Aritmiyi seçin, kaynağını ve EKG’sini birlikte görün', `Küçük bir odak impuls üretebilir ya da impuls kapalı bir devrede dönebilir. ${K8(256)} Ablasyon, bu odağı veya devreyi hedefler. ${K8(256)}`, `Şematik gösterim; EKG şeritleri model çizimdir. ${K8('256–259')}`)}
  <ul>
    <li><b>Oluşum bozukluğu:</b> otomatisite, parasistolik etkinlik ve tetiklenmiş etkinliğin artması ya da azalması. ${K8(255)}</li>
    <li><b>İleti bozukluğu:</b> azalan ileti, reentri, giriş bloğu, çıkış bloğu, gizli ileti ve süpernormal ileti. ${K8(255)}</li>
    <li><b>Reentri koşulu:</b> komşu dokudan işlevsel olarak ayrılmış bir doku halkası ve halkanın bir parçasında geçici ya da kalıcı tek yönlü blok. ${K8(257)}</li>
    <li><b>Tek yönlü bloğun nedeni:</b> anatomik (dal, fibrozis, çift yol, aksesuar yol) ya da fonksiyonel (iskemi, ilaç etkisi). ${K8(257)}</li>
  </ul>
  <p>İntrakardiyak elektrofizyolojik çalışma aritminin mekanizmasını doğrular, anatomik yolunu gösterir ve ablasyona rehberlik eder; ventriküllerin elektriksel stabilitesi üzerinden ilaç etkisi de değerlendirilebilir. ${K8(258)} Girişime yönelişin bir nedeni, antiaritmiklerin yetersiz kalabilmesi ve bazen yaşamı tehdit eden aritmiye ve ani ölüme yol açabilmesidir. ${K8('255–256')}</p>
  <p>Çoğu ventriküler aritminin ve supraventriküler taşiaritminin zemininde reentri vardır. ${K8(257)} Aritmi; hız, ritim düzeni, impulsun çıkış yeri, iletim, ventrikül hızı ve preeksitasyon gibi özel olgularla tanımlanır. ${K8(257)} Uyarının hücre düzeyindeki temeli <a href="#/dersler/fizyoloji/57">Kalp kası</a>, aritmi tedavisi ve ICD’de mıknatıs kullanımı <a href="#/dersler/klinik/03d">Ders 03d</a> içindedir.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Ritim</th><th>Tanıtan özellik</th><th>Klinik not</th></tr></thead>
    <tbody>
      <tr><td><b>Atriyal flatter</b></td><td>Makro-reentri; 250–350/dk flatter dalgaları en iyi inferior derivasyonlarda seçilir. ${K8(257)}</td><td>Sıklıkla 2:1 iletilir ve ventrikül hızı 150/dk olur; iletim oranı aniden değişebilir. ${K8(257)}</td></tr>
      <tr><td><b>Atriyal fibrilasyon (AF)</b></td><td>Genel popülasyonda en yaygın dar kompleks taşiaritmi. ${K8(257)}</td><td>K8’de prevalans 40 yaşlarında %0,9, 65 yaş üzerinde %5,9; tedavisiz tahmini inme riski %3–5; anjinaya da katkıda bulunur. ${K8(257)} Başlıca risk etkenleri yapısal kalp hastalığı, kapak hastalığı ve sol ventrikül hipertrofisi. ${K8(257)}</td></tr>
      <tr><td><b>Ventriküler taşikardi (VT)</b></td><td>&gt;100/dk hızda art arda ≥3 ventriküler ektopik atım. ${K8(257)} K8’e göre 30 saniyeden uzun sürerse sürekli, 30 saniye içinde kendiliğinden sonlanırsa süreksizdir. ${K8(257)}</td><td>Süreksiz VT sıklıkla asemptomatiktir; çarpıntı, halsizlik ve presenkop yapabilir. ${K8(257)}</td></tr>
      <tr><td><b>Monomorfik VT</b></td><td>K8’e göre tek odaklıdır ve genellikle reentriye bağlıdır. ${K8(257)}</td><td>Koroner hastalıkta devre ventrikül miyokardındadır; sol dal bloklu dilate kardiyomiyopatide dal reentrisi yaygındır. ${K8(257)} Normal kalpte de görülebilir. ${K8(257)}</td></tr>
      <tr><td><b>Polimorfik VT, torsades de pointes</b></td><td>K8 polimorfik VT’yi birden çok odakla ilişkilendirir. ${K8(257)} Edinsel belirgin QT uzamasında görülebilir. ${K8(257)}</td><td>Torsades, ilaç ve elektrolit bozukluğuyla gelişebilir; genellikle paroksismaldir, sık sık bilinç kaybı yapar, nadiren VF’ye ilerler. ${K8('257–258')}</td></tr>
      <tr><td><b>Ventriküler fibrilasyon (VF)</b></td><td>Rastgele dağılan çok sayıda dalga; çoğunlukla ventriküler taşiaritmiyi izler, primer de olabilir. ${K8(258)}</td><td>K8’de ani kardiyak ölümlerin %80–85’i VF’ye bağlanır. ${K8(258)} En sık neden akut miyokard infarktüsü; kronik iskemi, hipoksi, asidoz ve masif kanamada da görülür. ${K8(258)}</td></tr>
    </tbody>
  </table></div>
  <h3>Normal sayılan değişkenlik</h3>
  <ul>
    <li>Sinüs hızı 60–100/dk’dır, uykuda 30–50/dk’ya inebilir. ${K8(256)}</li>
    <li>Üç saniyeye kadar sinüs duraklaması, sinoatriyal blok, kavşak ritmi, birinci ve ikinci derece AV nodal blok, özellikle antrenmanlı sporcuda normal varyant olabilir. ${K8(256)}</li>
    <li><b>Kronotropik yetersizlik:</b> egzersizde hızın, yaşa bağlı en yüksek değerin (220 − yaş) en az %85’ine çıkamaması. ${K8(256)}</li>
    <li><b>Sinüs aritmisi:</b> P–P aralığının %10’dan fazla değişmesi. ${K8(256)} Vagal tonustaki döngüsel değişim genellikle solunumla ilişkilidir. ${K8(256)} Hız inspirasyonda artar, ekspirasyonda azalır. ${K8(256)} Sinüs aritmisi kalp hastalığı olmayanlarda daha sıktır ve egzersiz, nefes tutma ve atropinle kaybolur. ${K8(256)}</li>
  </ul>
  <p>Sinüs uyarısı atriyum miyokardı veya ön, orta ve arka internodal traktlar üzerinden atriyoventriküler (AV) düğüme ulaşır. ${K8(256)} Bu traktlar ayrı yollar değil, biraz daha hızlı ileten hücre gruplarıdır. ${K8(256)} AV düğüm uyarıyı geciktirir, ardından His–Purkinje sistemi ventriküllere dağıtır. ${K8(256)} Dalga ve aralıklar için <a href="#/dersler/fizyoloji/58">Elektrokardiyogram</a> dersine bakın.</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-crt">
  <h2>Kalıcı kalp pili ve resenkronizasyon</h2>
  <p class="intro">Kalp pili semptomatik bradikardiyi tedavi eder ve hızını dolaşım gereksinimine göre ayarlayabilir. ${K8(260)} Kardiyak resenkronizasyon tedavisi (CRT) ise zamanlaması bozulmuş atriyum ve ventrikülleri yeniden eşgüdümler. ${K8(260)}</p>
  ${sekil('crt', 'İki ventrikülü aynı anda uyarmak neyi değiştirir?', `Eşgüdümsüz kasılma kalbin verimini düşürür. ${K8(256)} Biventriküler uyarım eşgüdümü geri kazandırınca ejeksiyon fraksiyonu (EF) ve kalp debisi artabilir, oksijen tüketimi azalabilir. ${K8(256)}`, `Şematik gösterim. ${K8('256–260')}`)}
  <div class="cols">
    <div class="card"><h3>Kalp pilinin değerlendirildiği durumlar</h3><ul>
      <li>Hasta sinüs sendromu: vakaların çoğu. ${K8(259)}</li>
      <li>Edinsel AV blok; kronik bifasiküler ve trifasiküler blok. ${K8(259)}</li>
      <li>Karotis sinüs aşırı duyarlılığı, nöral aracılı sendromlar, malign vazodepresör sendrom. ${K8('259–260')}</li>
      <li>Hipertrofik kardiyomiyopati. ${K8(260)}</li>
    </ul><p>Birincil amaç semptomatik bradikardiyi tedavi etmektir. ${K8(260)}</p></div>
    <div class="card"><h3>K8’de CRT için hasta seçimi</h3><ul>
      <li>İlaca dirençli, NYHA sınıf III–IV semptomatik kalp yetersizliği; iskemik ya da noniskemik. ${K8(260)}</li>
      <li>İleti gecikmesi ve sol ventrikül sistolik işlev bozukluğu olan hastalarda yarar gösterilmiştir. ${K8(260)}</li>
      <li>ICD ile birleştirilirse ani ölüm riskinden de korur. ${K8(260)}</li>
    </ul></div>
  </div>
  <p>CRT sol ventrikülde basınç yükselme hızını, atım hacmini, nabız basıncını ve kardiyak indeksi artırır. ${K8(259)} Dolum süresi uzar, kama basıncı ve mitral yetersizliği azalır. ${K8(256)} Dobutamin gibi inotropların tersine miyokardın enerji tüketimini yükseltmez ve sol ventrikülün yeniden şekillenmesini zamanla geri çevirir. ${K8(259)} Semptomlar, ekokardiyografik ölçümler, egzersiz kapasitesi ve yaşam kalitesi düzelebilir, yeniden yatış azalabilir. ${K8(260)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap s. 255 ve 259’da CRT’nin kama basıncını artırdığını, s. 256’da ise düşürdüğünü yazar. ${K8(255)} ${K8(259)} ${K8(256)} Yanıt alınan hastada beklenen yön düşüştür. ${K8(256)}</div>
  <p>K8’deki pillerde silikon ve poliüretan temelli elektrotlar ile lityum-iyot batarya kullanılır. ${K8(259)} Jeneratör değiştirilmeden 8–10 yıl uyarım sağlanabilir. ${K8(259)}</p>
  <p>Aktivite, duygu durumu ve kan basıncı sinüs hızını etkiler. ${K8(259)} Pil programlanırken hızla birlikte aktivasyon sırası ve AV ileti süresinin de gereksinimle değiştiği dikkate alınır. ${K8(259)} Hızı cihazın deşarj sıklığı, uyarılma sırasını ise elektrotların yeri belirler. ${K8(259)}</p>
  <p>Kalp pili kodu, göğüs grafisinde cihaz tanıma ve elektromanyetik girişim <a href="#/dersler/klinik/38a">Ders 38a</a>, pil modlarının fiziği <a href="#/dersler/fizik/21b">Fizik 21b</a> içindedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-icd">
  <h2>ICD: küçük uyarı yetmediğinde</h2>
  <p class="intro">İmplante edilebilir kardiyoverter-defibrilatör (ICD), ventriküle yüksek voltajlı şok vererek ventriküler taşiaritmiyi sonlandırır; temel amacı hemodinamiyi bozan ventriküler taşiaritmilerden kaynaklanan ani ölümü önlemektir. ${K8(260)}</p>
  ${sekil('sok', 'Uyarım (pacing) ve defibrilasyon ne kadar dokuyu etkiler?', `Diyastolde küçük bir bölgeyi uyarmak yeter, çünkü dalga kendiliğinden yayılır. ${K8(260)} VF’de ise çok sayıdaki dalga cephesinin çoğunu aynı anda kesmek, bunun için göreli refrakter dokunun çoğunu kapsamak gerekir. ${K8(260)}`, `Aynı enerjide iki olası sonuç sırayla gösterilir. Klinik enerji, eşik veya başarı oranı göstermez. ${K8(260)}`)}
  <p>Defibrilasyon başarısı <b>olasılıksaldır</b>: bir kez işe yarayan enerji başka bir denemede başarısız olabilir. ${K8(260)} Enerji düzeyleri ve dalga biçimleri için <a href="#/dersler/fizik/21a">Kapasitans ve defibrilatörler</a> dersine bakın.</p>
  <div class="cols">
    <div class="card"><h3>K8’de ICD adayları</h3><ul>
      <li>Yeterli ilaç tedavisine karşın süren ventriküler taşiaritmi. ${K8('260–261')}</li>
      <li>Miyokard infarktüsüyle ilgisi olmayan ani kardiyak arrest öyküsü. ${K8('260–261')} Yarar, döndürülebilir neden bulunamayanlarda özellikle belirgindir. ${K8(260)}</li>
      <li>Konjenital uzun QT: arrestten sağ kalanlar ya da, özellikle ilaç altındayken, belgelenmiş polimorfik ventriküler taşiaritmisi olanlar. ${K8(261)}</li>
      <li>Hipertrofik kardiyomiyopati: sürekli ventriküler aritmi, eforsuz senkop ya da erken yaşta güçlü ailesel ani ölüm öyküsü endikasyonu güçlendirir. ${K8(261)}</li>
      <li>Yüksek riskli hastada birincil koruma; önceden arrest geçirmek şart değildir. ${K8(260)} ${K8(263)}</li>
    </ul></div>
    <div class="card"><h3>Şoktan fazlası</h3><ul>
      <li>Antitaşikardik ventriküler uyarı, çift odacıklı uyarım ve algılama, bradikardi tedavisi. ${K8(260)}</li>
      <li>Hız ayarı ve mod değiştirme. ${K8(260)}</li>
      <li>Bazı cihazlarda atriyal taşiaritmiyi sonlandırma. ${K8(260)}</li>
    </ul><p>Ventriküler taşiaritmisi olanların yaklaşık %30’unda atriyal taşiaritmi de vardır; bu, <b>uygunsuz şoka</b>, ventriküler aritminin başlamasına ve kalp yetersizliğinin alevlenmesine yol açabilir. ${K8(260)}</p></div>
  </div>
  <p>K8’in aktardığı ABD verilerinde aritmiler yaklaşık bir milyon hastane yatışından ve 50.000 ölümden sorumlu tutulur. ${K8(255)} Bu verilere göre yılda yaklaşık 120.000 kalp pili takılır; ani kardiyak ölüm sayısı yaklaşık 300.000’dir. ${K8('259–260')}</p>
  <div class="note plain"><b>Kısa tarihçe.</b> 1899: köpekte şokla VF’yi sonlandırma fikri. ${K8(255)} Yaklaşık 30 yıl sonra elektrik akımının VF’yi hem başlatabildiği hem sonlandırabildiği gösterildi. ${K8(255)} 1947: Beck’in 14 yaşındaki hastada ilk başarılı insan defibrilasyonu. ${K8(255)} 1958: epikardiyal elektrotlu ilk kalp pili; eşik değişikliği, enfeksiyon ve elektrot kırılması sıktı. ${K8(259)} Aynı yıl Furman’ın transvenöz uyarısı bu sorunların çoğuna çözüm getirdi. ${K8(259)} 1969: Mirowski ve Mower’ın ICD prototipi. ${K8(260)} 1980: insanda ICD. ${K8(255)} 1982: kateter ablasyonu, önce doğru akım şokuyla. ${K8(263)}</div>
</section>

<section class="wrap blk ders-sec" id="kl38b-hazirlik">
  <h2>Hazırlık ve anestezi yönteminin seçimi</h2>
  <p class="intro">Hastanın kardiyopulmoner durumu, işlemin süresi, ağrı ve komplikasyon riski anestezi seçimini nasıl etkiler? ${K8('260–263')}</p>
  ${sekil('secim', 'İşleme ve hastaya göre yol seçin', `Önce işlemi, sonra hastanın özelliğini seçin. Hastanın durumuna göre anestezi seçeneklerini karşılaştırın. ${K8('260–263')}`, `Karar dalları kitabın önerilerinden kurulmuştur. ${K8('260–263')}`)}
  <div class="cols">
    <div class="card"><h3>K8’de genel değerlendirme</h3><ul>
      <li>EKG, akciğer grafisi, hemoglobin ve elektrolitler. ${K8(261)}</li>
      <li>Kitap işlem öncesinde en az 8 saat açlık tarif eder. ${K8(261)}</li>
      <li>Kalp yetersizliğini işlemden önce en iyi duruma getirme. ${K8(261)}</li>
    </ul></div>
    <div class="card"><h3>Seçilmiş hastada</h3><ul>
      <li><b>ICD adayı:</b> VT’nin indüklenebilirliğini değerlendirmek ve ilaç seçimine yön vermek için elektrofizyolojik test yapılmış olabilir. ${K8('260–261')} Değerlendirme, takma kararı verildiğinde tamamlanmış olmalıdır. ${K8('260–261')}</li>
      <li><b>Amiodaron kullanan:</b> olası akciğer toksisitesi (kronik obstrüktif ya da interstisyel hastalık) açısından solunum fonksiyon testi gerekebilir. ${K8(261)}</li>
      <li><b>Arıza veya enfeksiyon nedeniyle cihaz ya da elektrot çıkarılacaksa</b> kan grubu ve çapraz karşılaştırma (cross-match) sıklıkla gerekir. ${K8(261)}</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Atlas notu.</b> Kitap tüm hastalara aynı süreyi verir. ${K8(261)} Elektif işlemde aspirasyon riski düşük erişkinde genel açlık süreleri berrak sıvı için 2 saat, hafif öğün için 6 saat, ağır veya yağlı öğün için en az 8 saattir.</div>
  <h3>Kalp pili yerleştirme</h3>
  <p>K8’in anlattığı uygulamada kardiyolog çoğu pili kateter laboratuvarında lokal anestezi ve sedasyonla ayaktan takar. ${K8(261)} Sedatif ve analjezikleri eğitimine göre hemşire uygulayabilir. ${K8(261)} Hasta kritikse, hemodinamisi dengesizse ya da derin sedasyon gerekiyorsa anesteziyolog eşliğinde <b>monitörize anestezi bakımı (MAB)</b> gerekebilir. ${K8(261)} Yeterli izlem ve resüsitasyon donanımı hazır olmalıdır. ${K8(261)}</p>
  <p>MAB’nin hedefi, yan etkiyi en aza indirip hızlı derlenmeyi koruyarak analjezi, sedasyon ve anksiyoliz sağlamaktır. ${K8(261)} Lokal anesteziğe subanestezik inhalasyon ajanı eklenebilir; santral etkili α₂-agonistler anksiyoliz ve sedasyon sağlar, ek analjezik gereksinimini azaltır. ${K8(261)}</p>
  <p>Genel anestezi nadiren gerekir. ${K8(261)} Seçilirse altta yatan kalp hastalığına, endikasyona, olası komplikasyonlara ve hemodinamik hedeflere göre yürütülür; defibrilatör ve transkutan kalp pili <b>anında erişilebilir</b> olmalıdır. ${K8(261)}</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-test">
  <h2>ICD implantasyonu ve defibrilasyon eşiği testi</h2>
  <p class="intro">ICD takılırken defibrilasyon eşiği testi (DFT) yapılacaksa şok çok ağrılı olabilir. ${K8(262)}</p>
  ${sekil('salon', 'ICD takılan hastanın çevresinde ne hazır olmalı?', `Bir numaraya dokunun ve o parçanın neden orada olduğunu okuyun. ${K8(262)}`, `Eğitim mankeninde donanım yerleşimi gösteriliyor. Kablo bağlantıları şematiktir. ${K8(262)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th></th><th>MAB</th><th>Genel anestezi</th></tr></thead>
    <tbody>
      <tr><td><b>Ne zaman?</b></td><td>Küçük cihaz ve transvenöz elektrot, lokal anestezi ve intravenöz sedasyona olanak verir. ${K8(262)}</td><td>Uzun süre düz yatamayan, test sırasında yakın hemodinamik izlem gerektiren ya da çok anksiyöz hasta. ${K8(262)}</td></tr>
      <tr><td><b>İlaç</b></td><td>Genellikle midazolam ve fentanil; test için derin sedasyon ya da genel anestezi gerekebilir. ${K8(262)}</td><td>İşlem sırasında vazopresör gerekebilir. ${K8(262)}</td></tr>
      <tr><td><b>İzlem</b></td><td>Puls oksimetre, beş derivasyonlu EKG, noninvaziv kan basıncı; sedasyon derinliği klinik olarak izlenir. ${K8(262)}</td><td>Standart izleme arter hattı eklenebilir. ${K8(262)}</td></tr>
      <tr><td><b>Her ikisinde</b></td><td colspan="2">Dış kardiyoverter-defibrilatör pedleri yapıştırılır; implante cihaz başarısız olursa kurtarıcı şok buradan verilir. ${K8(262)}</td></tr>
    </tbody>
  </table></div>
  <p>ICD adayında VT, EF’si %30’un altında kalp yetersizliği, koroner arter hastalığı, kapak hastalığı, kronik böbrek yetersizliği ya da pulmoner hipertansiyon bulunabilir. ${K8(262)} Genel anestezi bu hastalar için daha güvenli ve konforlu olabilir. ${K8(262)}</p>
  ${sekil('dft', 'Eşik testi sırasında iç şok başarısız olursa ne yapılır?', `Test, cihazın aritmiyi sonlandırıp sonlandıramadığını gösterir. ${K8(262)} İç şok başarısız olursa hazır bekleyen dış pedler kullanılır. ${K8(262)}`, `VF ve sinüs ritmine dönüş birer örnektir. İzler şematiktir, süre, basınç veya enerji hedefi vermez. ${K8(262)}`)}
  <div class="note plain"><b>Atlas notu.</b> Kitap cihaz testini ICD yerleştirmenin ana unsurlarından sayar. ${K8(262)} İlk sol pektoral transvenöz ICD implantasyonunda sağ ventrikül elektrodunun konumu, algılama, uyarım ve empedans değerleri uygunsa test atlanabilir.</div>
  <h3>Cihaz takılırken gözlenecek komplikasyonlar</h3>
  <ul>
    <li>Miyokard infarktüsü ve inme. ${K8(262)}</li>
    <li>Kalp hasarı: perforasyon ya da tamponad. ${K8(262)}</li>
    <li>Subklaviyan yol açılırken pnömotoraks. ${K8(262)}</li>
  </ul>
  <p>1970’ler ve 1980’lerde epikardiyal yamalar için sıklıkla torakotomi gerekirdi. ${K8(261)} 1980’lerde genel anestezi ve tek akciğer ventilasyonu kullanıldı, transvenöz elektrotlar implantasyonu kolaylaştırdı. ${K8(261)}</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-lead">
  <h2>Elektrot çıkarılması: skarı yakarken damarı korumak</h2>
  <p class="intro">Elektrot çıkarma, elektrofizyoloğun en zor işlemlerinden biridir; çünkü elektrodu saran skarı ayırırken ven veya miyokard yırtılabilir. ${K8(262)}</p>
  ${sekil('lazer', 'Lazer kılıfını elektrot boyunca ilerletin', `Ucuna enerji verilen güçlendirilmiş kılıf, elektrodu saran skarı elektrot sınırı boyunca yakarak serbestleştirir. ${K8(262)} Aynı bölgede ven ya da miyokard yırtılabilir. ${K8(262)}`, `Şemada elektrodu üst vena kavadan (ÜVK) sağ atriyuma kadar izleyin. Yırtık yerleri ve kaydırıcı konumları örnektir. K8 ven ve miyokard yırtığını belirli bir bölgeyle sınırlamaz. ${K8(262)}`)}
  <div class="cols">
    <div class="card"><h3>Hastayla ilişkili endikasyonlar</h3><ul>
      <li>Lokal ya da sistemik enfeksiyon. ${K8(262)}</li>
      <li>Etkisiz tedavi: yüksek defibrilasyon eşiği. ${K8(262)}</li>
      <li>Perforasyon, migrasyon, embolizasyon. ${K8(262)}</li>
      <li>Aritmi oluşturma, venöz tromboz, şiddetli ağrı. ${K8(262)}</li>
      <li>Cihaz etkileşimi ve cihaz güncellemesi. ${K8(262)}</li>
    </ul></div>
    <div class="card"><h3>Elektrotla ilişkili endikasyonlar</h3><ul>
      <li>Elektrodun geri çekilmesi. ${K8(262)}</li>
      <li>Elektrot yetersizliği, örneğin mekanik arıza. ${K8(262)}</li>
      <li>Elektrotlar arası etkileşim. ${K8(262)}</li>
    </ul><p>Enerji kaynağı <b>excimer lazer</b> ya da elektrokoterdir. ${K8(262)}</p></div>
  </div>
  <h3>Anestezi planı</h3>
  <ul>
    <li><b>Tehlike:</b> elektrot kırılması, ven yırtılması, miyokard yırtılması ve tamponad. ${K8(262)}</li>
    <li><b>Yöntem:</b> invaziv izlemle genel anestezi temkinli seçenektir. ${K8(262)}</li>
    <li><b>Kan:</b> transfüzyon gerekebileceğinden sıklıkla kan grubu tayini ve çapraz karşılaştırma yapılır. ${K8(261)}</li>
    <li><b>Ekip:</b> acil kalp cerrahisi olasılığı küçüktür ama vardır; dolaşım çöküşünün ilk belirtisi aranır. ${K8(262)}</li>
  </ul>
  <p>Tamponadda dolaşımın nasıl bozulduğu ve anestezi yaklaşımı <a href="#/dersler/klinik/04e">Ders 04e</a> içindedir.</p>
  <h3>Cihaz işlemlerinden sonra</h3>
  <p>Özellikle genel anesteziyle cihaz takılan veya çıkarılan ağır kalp hastaları postoperatif bakım ünitesinde izlenmelidir. ${K8(262)} Derlenme yeri, hastaya göre işlem sonrası takip biriminden koroner yoğun bakıma kadar değişir. ${K8(262)} İmplantasyonların çoğu ayaktan yapıldığı için hızlı derlenme hedeflenir. ${K8(262)}</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-rf">
  <h2>Radyofrekans ablasyon: küçük ve ısıya bağlı bir hasar</h2>
  <p class="intro">Radyofrekans (RF) akımı, kateter ucuna değen miyokardı dirençle ısıtır; etki uzaklıkla çok hızlı azaldığı için lezyon küçük kalır. ${K8(262)}</p>
  ${sekil('rf', 'Kateter ucundan uzaklaştıkça ısınma nasıl düşer?', `Isınma yarıçapın dördüncü kuvvetiyle ters orantılıdır: uzaklık iki katına çıkınca on altıda bire iner. ${K8(262)}`, `Göreli eğri bu bağıntıdan hesaplanır; lezyon kesiti şematiktir. ${K8(262)}`)}
  <ul>
    <li><b>Akım:</b> alternatif, 300–750 kHz. ${K8(262)}</li>
    <li><b>Esas hasar:</b> termal; elektrik enerjisinin kendisi de katkıda bulunabilir. ${K8(262)}</li>
    <li><b>Akut lezyon:</b> merkezde koagülasyon nekrozu, çevresinde kanama ve inflamasyon. ${K8(262)}</li>
    <li><b>Doğru akım şokuna üstünlüğü:</b> çizgili kası ve kalp kasını uyarmaz, çok az rahatsızlık verir, uyanık hastada uygulanabilir ve farklı yapıda lezyon oluşturur. ${K8(263)}</li>
    <li><b>Diğer enerji kaynakları:</b> lazer, ultrason, mikrodalga ve dondurma. ${K8(256)}</li>
  </ul>
  <div class="cols">
    <div class="card"><h3>Hangi aritmiler?</h3><ul>
      <li>Paroksismal supraventriküler taşikardi ve Wolff–Parkinson–White sendromu. ${K8(263)}</li>
      <li>Atriyal flatter ve atriyal fibrilasyon. ${K8(263)}</li>
      <li>İdiyopatik ventriküler taşikardi. ${K8(263)}</li>
    </ul><p>AV nodal reentran ve aksesuar yol taşikardilerinde etkinliği yüksektir. ${K8(260)}</p></div>
    <div class="card"><h3>Ne beklenir?</h3><ul>
      <li>En sık tedavi edilen aritmilerin çoğunda iyileşme oranı %85–90. ${K8(262)}</li>
      <li>Majör komplikasyon &lt;%3; risk işlem tipine ve operatöre göre değişir. ${K8('262–263')}</li>
      <li>Semptomlar, işlevsel kapasite ve yaşam kalitesi düzelir; ömür boyu ilaç gereksinimi kalkabilir. ${K8(263)}</li>
      <li>Bu aritmilerin çoğu yaşamı tehdit etmez, fakat yaşam kalitesini belirgin bozar. ${K8(263)}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl38b-ablasyon">
  <h2>Ablasyonda anestezi: ICE ile görmek, HFJV ile sabitlemek</h2>
  <p class="intro">Ablasyonun başarısı iki koşula bağlıdır: aritminin yerini doğru bulmak ve kateteri o noktaya doğrudan temas ettirmek. ${K8(262)}</p>
  ${sekil('kateter', 'Sol atriyumda haritalama ve ablasyon kateterleri', `Sağ atriyumdaki intrakardiyak ekokardiyografi (ICE) kateteri, sol atriyuma geçen haritalama ve ablasyon kateterlerine rehberlik eder. ${K8(263)}`)}
  <p>Birden çok elektrot aritminin yerini bulur; tanısal kısım genellikle aynı seanstadır. ${K8(262)} Enerji çoğunlukla endokarddan verilir. ${K8(262)} K8, çoğu aritmide ablasyonu ilk seçenek olarak tanımlar ve uzun süreli antiaritmik tedavi gerekecek hastalara önerir. ${K8(263)} Genellikle tek seans etkilidir. ${K8(263)}</p>
  <h3>Sedasyondan genel anesteziye</h3>
  <p>Eskiden orta derecede sedasyon ya da MAB yaygındı, vaka ilerledikçe derin sedasyon gerekebiliyordu. ${K8(263)} Kitabın tarif ettiği uygulamada anksiyete ve uzayan işlem süresi nedeniyle çoğu vakada genel anestezi seçilir. ${K8(263)} Amerikan Anesteziyologlar Derneğinin (ASA) önerdiği standart izlem ve yeterli damar yolu sağlanır. ${K8(263)}</p>
  ${sekil('hfjv', 'AF ablasyonu örneğinde iki ventilasyon yöntemi', `Yüksek frekanslı jet ventilasyon (HFJV), özellikle atriyumun arka duvarında daha kararlı bir ortam sağlar. ${K8(264)}`, `Hareket ve temas eğrileri şematiktir. Kitap ventilatör ayarı vermez. ${K8(264)}`)}
  <ul>
    <li>Çalışmalar HFJV ile işlem süresinin kısaldığını ve sonuçların iyileştiğini gösterir. ${K8(264)}</li>
    <li>Kitap HFJV’yi konvansiyonel ventilasyona güçlü bir seçenek sayar; elektrofizyolojide kullanımı görece yenidir. ${K8(264)}</li>
    <li>HFJV’nin çalışma ilkesi ve basınç ölçümü <a href="#/dersler/yogun/05c">Yoğun bakım 05c</a>, larinks cerrahisinde manuel jet ventilasyonu ve bu yöntemde total intravenöz anestezi gereği <a href="#/dersler/klinik/16a">Ders 16a</a> içindedir.</li>
  </ul>
  <div class="note"><b>Ani hipotansiyon.</b> Ablasyonda perforasyona bağlı tamponad <a href="#/dersler/klinik/21b">Ders 21b</a>, AF ablasyonu, kardiyoversiyon, özofagus ve frenik sinir yaralanması <a href="#/dersler/klinik/04g">Ders 04g</a>, aritmiyi baskılamayan anestezi ve pediatrik ablasyon <a href="#/dersler/klinik/37e">Ders 37e</a> içinde işlenir.</div>
  <p>K8, supraventriküler ve aksesuar yol taşikardilerinde ablasyonun, yaşamı tehdit eden ventriküler taşiaritmilerde ICD’nin önemini koruyacağını öngörür. ${K8(263)} Hastalar ağırlaştıkça uyanık sedasyonun payı azalır, anesteziyolog yönetiminde tam izlem gereksinimi artar. ${K8(264)}</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Cihazlar, elektrot çıkarma ve kateter ablasyonu üzerine üç soru. Her önermeyi ayrı ayrı doğru ya da yanlış olarak işaretleyin.</p>
  <div data-viz="mtf" data-q="kl38b-1"></div>
  <div data-viz="mtf" data-q="kl38b-2"></div>
  <div data-viz="mtf" data-q="kl38b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl38b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Enfeksiyon nedeniyle ICD elektrodunun elektrofizyoloji laboratuvarında excimer lazerle çıkarılması planlanıyor. ${K8(262)} Hastayı nasıl hazırlar, anesteziyi nasıl yürütürsünüz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Endikasyon:</strong> Lokal veya sistemik enfeksiyon, hastayla ilişkili çıkarma nedenidir. ${K8(262)}</li>
    <li><strong>Değerlendirme:</strong> EKG, akciğer grafisi, hemoglobin ve elektrolitleri inceler, varsa kalp yetersizliğini optimize ederim. ${K8(261)} Amiodaron kullanıyorsa solunum fonksiyon testi gereksinimini değerlendiririm. ${K8(261)}</li>
    <li><strong>Kan:</strong> Kan ürünü gerekebileceğinden kan grubu tayini ve çapraz karşılaştırma planlarım. ${K8(261)}</li>
    <li><strong>Yöntem:</strong> Ven ve miyokard yırtığı riski nedeniyle invaziv izlemle genel anesteziyi düşünürüm. ${K8(262)}</li>
    <li><strong>Ekip:</strong> Acil kalp cerrahisi gerekebileceğini işlem öncesinde ekiple görüşürüm. ${K8(262)}</li>
    <li><strong>Kriz:</strong> Ani dolaşım bozulmasında ven ya da miyokard yırtığı ve tamponadı ilk sırada düşünürüm. ${K8(262)}</li>
    <li><strong>Sonrası:</strong> Özellikle genel anestezi sonrası hastayı postoperatif bakım ünitesinde izlerim, gerekirse koroner yoğun bakıma alırım. ${K8(262)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Elektrodu, çevresindeki skarı ve lazer kılıfını çizin. Ven yırtığı ile miyokard yırtığını ayrı ayrı gösterin ve tamponad riskini anlatın. ${K8(262)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Pacing ile defibrilasyon arasındaki temel fark nedir? ${K8(260)} (2) ICD hangi hastada genel anesteziyle takılır? ${K8(262)} (3) RF lezyonu neden küçüktür? ${K8(262)} (4) AF ablasyonunda HFJV ne kazandırır? ${K8(264)} (5) CRT hemodinamiyi nasıl düzeltir? ${K8('256–259')}</div>
</section>

<section class="wrap blk ders-sec" id="kl38b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Reentri için bir doku halkası ve tek yönlü blok gerekir; kateter ablasyonu aritmiden sorumlu dokuyu tahrip eder. ${K8(257)} ${K8(262)}</li>
    <li>CRT, ileti gecikmesi ve sol ventrikül sistolik işlev bozukluğu olan seçilmiş kalp yetersizliği hastalarında eşgüdümü düzeltir ve miyokardın enerji kullanımını artırmaz. ${K8('259–260')}</li>
    <li>Pacing küçük bir miyokard kütlesini, defibrilasyon kalbin çoğunu uyarmalıdır; başarısı olasılıksaldır. ${K8(260)}</li>
    <li>Kalp pilinde lokal anestezi ve sedasyon çoğu kez yeter. ${K8(261)} ICD’de ağrılı test, düşük EF ve düz yatamama genel anesteziyi öne çıkarır; dış ped her zaman takılıdır. ${K8('261–262')}</li>
    <li>Elektrot çıkarılırken ven veya miyokard yırtılabilir, tamponad gelişebilir. ${K8(262)} Kan hazırlığı, invaziv izlem ve acil kalp cerrahisi olasılığı değerlendirilir. ${K8('261–262')}</li>
    <li>RF akımı 300–750 kHz’dir; ısınma r⁴ ile ters orantılıdır. ${K8(262)} K8’e göre sık tedavi edilen aritmilerin çoğunda iyileşme oranı %85–90, majör komplikasyon oranı %3’ün altındadır. ${K8(262)}</li>
    <li>ICE kateterleri yönlendirir; HFJV atriyum arka duvarında kararlılığı artırır ve işlemi kısaltabilir. ${K8('263–264')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="38b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/38a">← İmplante edilebilir kardiyak puls jeneratörleri (CIED): NASPE kodu, CXR tanıma, EMI ve Micra/S-ICD yönetimi</a>
    <a href="#/dersler/klinik/39a">Sonraki: Böbrek nakli derinleştirmesi (DGF, nakil dışı cerrahi) ve pankreas / eşzamanlı böbrek–pankreas (SPK) transplantasyonu →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl38b-1'] = soru(
    1,
    'Kalp pili, resenkronizasyon ve ICD hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B55 · Cihazlar',
    [
      { t: 'Resenkronizasyon tedavisi ventrikül işlevini miyokardın enerji kullanımını artırarak iyileştirir.', d: false, n: 'Yanlış. CRT, dobutamin gibi inotropların tersine enerji kullanımını artırmadan ventrikül işlevini iyileştirir. [[K8 C2 s. 259]]' },
      { t: 'İleti gecikmesi ve sol ventrikül sistolik işlev bozukluğu olan, ilaca dirençli NYHA III–IV kalp yetersizliği hastalarında CRT yararlı olabilir.', d: true, n: 'Doğru. K8, bu grupta iskemik ve noniskemik kalp yetersizliğinde CRT ile semptomların ve egzersiz kapasitesinin düzelebileceğini bildirir. [[K8 C2 s. 260]]' },
      { t: 'Bir hastada bir kez başarılı olan defibrilasyon enerjisi, sonraki her denemede de başarılı olur.', d: false, n: 'Yanlış. Defibrilasyon olasılıksaldır; aynı enerji başka bir zamanda başarısız olabilir. [[K8 C2 s. 260]]' },
      { t: 'Defibrilasyonda, pacing’den farklı olarak miyokardın çoğunun uyarılması gerekir.', d: true, n: 'Doğru. Pacing’de küçük bir kütlenin uyarılması yeterlidir; VF’de çok sayıda dalga cephesinin çoğu aynı anda kesilmelidir. [[K8 C2 s. 260]]' },
      { t: 'Atriyal taşiaritmi, ICD’nin uygunsuz ventriküler şok vermesine yol açabilir.', d: true, n: 'Doğru. Ventriküler taşiaritmisi olanların yaklaşık %30’unda atriyal taşiaritmi de vardır ve uygunsuz şoka neden olabilir. [[K8 C2 s. 260]]' }
    ]
  );

  VERI.sorular['kl38b-2'] = soru(
    2,
    'Cihaz implantasyonu ve elektrot çıkarılmasında anestezi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B55 · Cihaz takma ve çıkarma',
    [
      { t: 'ICD yerleştirilen her hastada dış kardiyoverter-defibrilatör pedleri gereklidir.', d: true, n: 'Doğru. Pedler, implante edilen defibrilatörün başarısız olması durumunda kullanılır. [[K8 C2 s. 262]]' },
      { t: 'Kalıcı kalp pili yerleştirilen hastaların çoğunda genel anestezi gerekir.', d: false, n: 'Yanlış. Çoğu işlem lokal anestezi ve sedasyonla yapılır; genel anestezi nadiren gerekir. [[K8 C2 s. 261]]' },
      { t: 'Yüksek defibrilasyon eşiği, elektrotla ilişkili bir çıkarma endikasyonu olarak sınıflanır.', d: false, n: 'Yanlış. Yüksek eşik nedeniyle etkisiz tedavi hastayla ilişkili endikasyondur; elektrotla ilişkili olanlar geri çekilme, elektrot yetersizliği ve elektrot etkileşimidir. [[K8 C2 s. 262]]' },
      { t: 'Elektrot çıkarılması ven yırtılması, miyokard yırtılması ve tamponada yol açabilir.', d: true, n: 'Doğru. Bu yaşamı tehdit eden komplikasyonlar invaziv izlemle genel anesteziyi temkinli seçenek yapar. [[K8 C2 s. 262]]' },
      { t: 'Excimer lazer kılıfı, elektrodun iletken telini eriterek çıkarmayı sağlar.', d: false, n: 'Yanlış. Kılıfın ucundaki enerji, elektrot duvarına yapışık skar dokusunu elektrot sınırı boyunca yakar. [[K8 C2 s. 262]]' }
    ]
  );

  VERI.sorular['kl38b-3'] = soru(
    3,
    'Kateter ablasyonu ve ablasyonda anestezi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B55 · Ablasyon',
    [
      { t: 'Radyofrekans ablasyonda 300–750 kHz frekansında alternatif akım kullanılır.', d: true, n: 'Doğru. Akım, elektroda değen dokuyu dirençle ısıtır. [[K8 C2 s. 262]]' },
      { t: 'Radyofrekans akımıyla oluşan doku ısınması yarıçapla doğru orantılı olarak artar.', d: false, n: 'Yanlış. Isınma yarıçapın dördüncü kuvvetiyle ters orantılıdır; bu yüzden lezyon küçüktür. [[K8 C2 s. 262]]' },
      { t: 'Radyofrekans lezyonunun merkezinde koagülasyon nekrozu bulunur.', d: true, n: 'Doğru. Nekrozun çevresinde kanama ve inflamasyon bölgesi vardır. [[K8 C2 s. 262]]' },
      { t: 'Haritalama ve ablasyon kateterleri intrakardiyak ekokardiyografi rehberliğinde yerleştirilebilir.', d: true, n: 'Doğru. Kitabın şeklinde kateterler ICE rehberliğinde sol atriyuma yerleştirilmiştir. [[K8 C2 s. 263]]' },
      { t: 'Yüksek frekanslı jet ventilasyon, özellikle atriyumun arka duvarında daha kararlı bir ablasyon ortamı sağlar.', d: true, n: 'Doğru. Çalışmalarda işlem süresinin kısaldığı ve sonuçların iyileştiği de gösterilmiştir. [[K8 C2 s. 264]]' }
    ]
  );
})();
