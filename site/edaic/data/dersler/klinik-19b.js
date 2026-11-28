(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/19b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 19 · Ders 19b',
    baslik: 'Pediatrik risk, preoperatif hazırlık, indüksiyon ve hava yolu',
    lede: 'POCA kayıt sistemi arrest mekanizmaları, ÜSYE ve kalp üfürümü yönetimi, 2-4-6 açlık, premedikasyon, preduktal/kapnografi monitörizasyonu, inhalasyon/İV indüksiyon, tibial İO yol, ETT/LMA boyutlandırma ve pediatrik ventilasyon.',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-risk">POCA ve anestezi riski</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-preop">Preoperatif hazırlık ve ÜSYE</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-monit">Monitörizasyon ve glukoz</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-induksiyon">İndüksiyon ve damar yolu</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-entubasyon">Entübasyon, devre ve idame</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-p1">Part I</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-p2">Part II</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-ozet">Özet</a>
</nav>

<section class="wrap blk ders-sec" id="kl19b-risk">
  <h2>Pediatrik anestezi riski, POCA verileri ve nörotoksisite</h2>
  <p class="intro">Pediatrik Perioperatif Kardiyak Arrest (POCA) Kayıt Sistemi, 1994'ten bu yana uygulanan milyonlarca pediatrik anesteziyi inceleyerek çocuklarda perioperatif arrestin temel nedenlerini, en duyarlı yaş grubunu ve erken uyarı işaretlerini ortaya koymuştur.</p>

  <p>İncelenen <code>289</code> perioperatif kardiyak arrest olgusunun <code>150</code>'sinde anestezi bakımının doğrudan katkısı saptanmış ve pediatrik anestezide anestezi ilişkili kardiyak arrest riski yaklaşık <strong><code>10.000'de 1,4</code></strong> olarak hesaplanmıştır [[K7 s. 1689]]. Kardiyak arrest geçiren hastaların <code>%33</code>'ü sağlıklı görünen ASA fiziksel durum sınıfı <code>1</code> veya <code>2</code> grubundadır; bu bulgu, pediatrik anestezide düşük ASA sınıfının dahi dikkatli uyanıklık gerektirmediği yanılgısına kapılmamak gerektiğini gösterir [[K7 s. 1689]]. Tüm anestezi ilişkili arrestlerin <strong><code>%55</code>'i süt çocuklarında</strong> meydana gelmiş olup en yüksek risk grubunu <strong><code>1 aydan küçük</code> yenidoğanlar</strong> oluşturur [[K7 s. 1689]]. Arrest sonrası genel mortalite <code>%26</code>'dır; hastaların <code>%6</code>'sında kalıcı hasar gelişirken çoğunluğunda (<code>%68</code>) ya hiç hasar kalmamış ya da yalnızca geçici hasar bildirilmiştir [[K7 s. 1689]]. Erişkinlerde olduğu gibi, artmış mortalite ASA sınıfının <code>3</code> ve üzerinde olması ile acil cerrahi girişimle yakından ilişkilidir: mortalite ASA 1–2 hastalarda <code>%4</code> iken ASA 3–5 hastalarda <strong><code>%37</code></strong>'ye yükselmektedir [[K7 s. 1689]].</p>

  <p>Kardiyak arrestlerin büyük çoğunluğu <strong>anestezi indüksiyonu</strong> sırasında ortaya çıkmıştır ve arreste ilerlemeden önce sıklıkla <strong>bradikardi, hipotansiyon ve düşük SpO2</strong> öncü uyarı olarak gözlenmiştir [[K7 s. 1689]]. POCA verilerinde en sık arrest nedeni <strong>ilaçla ilişkili</strong> olaylar bulunmuştur (Şekil 42–2: ilaç %37, kardiyovasküler %21, solunum %20, ekipman %7, diğer %4) [[K7 s. 1689–1690]]. Tek başına ya da diğer ajanlarla kombine kullanılan <strong>halotana</strong> bağlı kardiyovasküler depresyon, ilaçla ilişkili tüm arrestlerin <strong>üçte ikisinden</strong> sorumlu tutulmuştur [[K7 s. 1689]]. İlaçla ilişkili arrestlerin diğer <code>%9</code>'luk bölümü ise lokal anesteziğin kazara intravasküler enjeksiyonuna bağlıdır ve bu olguların çoğu <strong>kaudal enjeksiyon girişimi öncesinde negatif aspirasyon elde edilmesine rağmen</strong> gelişmiştir [[K7 s. 1689]]. Günümüzde halotanın neredeyse tamamen terk edildiği ve rejyonal blokların yaygınlaştığı modern pratikte bu verilerin yinelenmesi beklenmektedir [[K7 s. 1689]].</p>

  <p>Kardiyovasküler mekanizmalara bağlanan arrestlerin çoğunda net bir tetikleyici saptanmamış ancak bu olguların <code>%50</code>'sinden fazlasında altta yatan <strong>doğumsal kalp hastalığı</strong> bulunmuştur; nedenin tanımlanabildiği durumlarda ise tablo en sık hemoraji, transfüzyon ya da yetersiz veya uygunsuz sıvı tedavisiyle ilişkili olmuştur [[K7 s. 1689]]. Solunumsal yaralanma mekanizmaları azalan sıklık sırasıyla <strong>laringospazm</strong> (çoğunluğu indüksiyon sırasında), <strong>hava yolu obstrüksiyonu</strong> ve <strong>zor entübasyon</strong> şeklinde sıralanır; hava yolu obstrüksiyonu veya zor entübasyona bağlı arrestlerin hemen hepsinde hastada altta yatan en az bir önemli hastalık mevcuttur [[K7 s. 1690]]. Ekipmanla ilişkili en sık kardiyak arrest nedeni ise pnömotoraks, hemotoraks veya kardiyak tamponada yol açan <strong>santral venöz kateterizasyon</strong> girişimleridir [[K7 s. 1690]].</p>

  <p>Son yıllarda genel anestezik ajanların bebek ve küçük çocukların gelişmekte olan beynine toksik olup olmadığı yoğun bilimsel ilgi ve kamuoyu kaygısı doğurmuştur [[K7 s. 1690]]. Hayvan deneylerinden gelen veriler nörotoksisite açısından tutarlı biçimde kaygı verici olmakla birlikte, güncel klinik çalışmalarda hayvan modellerindekiyle karşılaştırılabilir kalıcı olumsuz nörogelişimsel sonuçlar ortaya konamamıştır [[K7 s. 1690]]. Bu alandaki gelişmeler Uluslararası Anestezi Araştırmaları Derneği'nin yürüttüğü <strong>SmartTots</strong> girişiminden izlenebilir [[K7 s. 1690]]. Ek olarak çocukların erişkinlere kıyasla <strong>malign hipertermi</strong> geliştirme riskinin daha yüksek olduğu unutulmamalıdır [[K7 s. 1690]].</p>

  <table class="tablo kl19b-tablo">
    <thead>
      <tr>
        <th>POCA kategorisi</th>
        <th>Sıklık ve örnek mekanizma</th>
        <th>Klinik önlem</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>İlaç ilişkili nedenler</td>
        <td>En sık grup (%37); halotan KV depresyonu ilaç grubunun 2/3'ünü, kaudalde negatif aspirasyona rağmen İV lokal anestezik enjeksiyonu %9'unu oluşturur [[K7 s. 1689]]</td>
        <td>Negatif aspirasyon intravasküler enjeksiyonu dışlamaz; veriler halotansız, rejyonalin yaygın olduğu dönemde yinelenmeyi bekliyor [[K7 s. 1689]]</td>
      </tr>
      <tr>
        <td>Kardiyovasküler nedenler</td>
        <td>%21; çoğunda kesin etiyoloji net değildir (%50'sinden fazlasında doğumsal kalp hastalığı eşlik eder); saptananlarda kanama, transfüzyon ve hatalı sıvı tedavisi öne çıkar [[K7 s. 1689]]</td>
        <td>Doğumsal kalp hastalığı olan çocukta ve kanama–transfüzyon–sıvı tedavisi sırasında dikkat [[K7 s. 1689]]</td>
      </tr>
      <tr>
        <td>Solunum ve ekipman nedenleri</td>
        <td>Solunum %20, ekipman %7 (diğer %4). Solunumda sırasıyla indüksiyon laringospazmı, hava yolu obstrüksiyonu ve zor entübasyon; ekipmanda ise santral venöz kateterizasyona bağlı pnömotoraks, hemotoraks ve tamponad en sıktır [[K7 s. 1690]]</td>
        <td>Obstrüksiyon/zor entübasyona bağlı arrestte hemen hep major ek hastalık vardır; İJV kateterinde USG kullanılmalıdır [[K7 s. 1690, 1695]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19b_poca', 'POCA Kayıt Sistemi: pediatrik perioperatif kardiyak arrest profili', [
    'Anestezi ilişkili arrest riski ~1,4/10.000 (%33 ASA 1–2); olguların %55’i bebek (<1 ay en riskli), genel mortalite %26 (ASA 1–2 %4 vs ASA 3–5 %37).',
    'Arrestler en sık indüksiyonda (öncesinde bradikardi, hipotansiyon, ↓ SpO2) görülür; halotan KV depresyonu (ilaç grubunun 2/3’ü) ve negatif aspirasyon sonrası kaudal İV LA (%9) öne çıkar.',
    'Solunumda sırasıyla laringospazm, obstrüksiyon ve zor entübasyon; ekipmanda santral venöz kateterizasyon (pnömotoraks, hemotoraks, tamponad) başı çeker.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-preop">
  <h2>Preoperatif değerlendirme: görüşme, ÜSYE, üfürüm, açlık ve premedikasyon</h2>
  <p class="intro">Çocukların preoperatif hazırlığı yalnızca fiziksel taramayı değil, ayrılma kaygısının azaltılmasını, yakın tarihli viral solunum yolu enfeksiyonu riskinin tartılmasını, kalp üfürümlerinin ayrımını ve esnek fakat güvenli açlık–premedikasyon protokollerini kapsar.</p>

  <p><strong>Preoperatif görüşme</strong> sırasında çocukların korku düzeyi yaşa, geçmiş deneyimlere ve olgunluğa göre değişir; genellikle sakatlanma veya ölüm olasılığından kaygılanan erişkinlerin aksine, korkularını dile getirebilen çocuklar temel olarak <strong>ağrıdan ve ebeveynlerinden ayrılmaktan</strong> endişe ederler [[K7 s. 1691]]. Yaşa uygun broşür, video veya ameliyathane gezisi hem çocuğu hem ebeveyni rahatlatır; zaman varsa anestezi maskesini çocuğun eline verip astronotların kullandığı bir maske gibi oyunlaştırmak ve neler yaşanacağını yaşa uygun dille anlatmak sürecin bilinmezliğini azaltır [[K7 s. 1691]]. Bazı merkezlerde ebeveynlerin indüksiyon odasında veya hazırlık sırasında çocuğun yanında bulunmasına izin verilir ve bu yaklaşım özellikle intratekal kemoterapi gibi tekrarlayan işlemlerde belirgin sakinleştirici etki sağlar [[K7 s. 1691]]. Bazı çocuk hastanelerinde ebeveyn katılımına ve daha sessiz bir indüksiyon ortamına olanak tanımak amacıyla ameliyathanelerin hemen yanında özel indüksiyon odaları bulunur; buna karşın yoğun günübirlik ve aynı gün yatışlı cerrahi programlarında aileye ve çocuğa yeterli zaman ayrılamayabileceği için sedatif premedikasyon önemli bir destek sağlar [[K7 s. 1691]].</p>

  <p><strong>Yakın zamanda geçirilmiş üst solunum yolu enfeksiyonu (ÜSYE)</strong> çocukluk çağında çok sık karşılaşılan bir klinik ikilemdir [[K7 s. 1691]]. Ateş, öksürük, boğaz ağrısı ve burun akıntısı varlığında etiyolojinin viral enfeksiyon mu yoksa alerjik veya vazomotor rinit mi olduğu ayırt edilmeye çalışılmalıdır [[K7 s. 1691]]. Genel anestezi ve endotrakeal entübasyondan önceki <strong><code>2–4 hafta</code></strong> içinde geçirilmiş viral ÜSYE; perioperatif <strong>hışıltı riskini <code>10 kat</code></strong>, <strong>laringospazm riskini <code>5 kat</code></strong>, ayrıca hipoksemi ve atelektazi olasılığını belirgin artırır [[K7 s. 1691]]. Özellikle şiddetli öksürük, yüksek ateş veya ailede reaktif hava yolu hastalığı öyküsü varsa risk daha da yüksektir [[K7 s. 1691]]. Öte yandan çocuklar neredeyse her ay hafif ÜSYE geçirebildiğinden tamamen enfeksiyonsuz bir cerrahi pencere yakalamak zor olabilir; bu nedenle erteleme kararı ÜSYE semptomlarının şiddetine, cerrahinin aciliyetine ve eşlik eden hastalıklara göre verilmelidir [[K7 s. 1691]]. ÜSYE'li çocuk ameliyat edilecekse antikolinerjik veya inhale albuterol ile premedikasyon yapılması, mümkünse endotrakeal entübasyondan kaçınılması (örneğin uygun vakada LMA tercih edilmesi), inspire edilen gazların nemlendirilmesi ve anestezi sonrası derlenme ünitesinde normalden uzun gözlem planlanması önerilir [[K7 s. 1692]].</p>

  <p><strong>Laboratuvar testleri ve kalp üfürümleri:</strong> Küçük girişimler uygulanacak sağlıklı çocuklarda rutin preoperatif laboratuvar testlerinin çok azı maliyet etkindir; bazı pediatrik merkezlerde hiç istenmez, ancak bu durum anesteziyolog, cerrah ve çocuk hekimine klinik endikasyonu doğru seçme sorumluluğu yükler [[K7 s. 1692]]. Normal çocukların <strong><code>%30</code>'undan fazlasında</strong> rastlanan <strong>masum üfürümler</strong> tipik olarak yumuşak, kısa sistolik ejeksiyon üfürümüdür ve yayılmazlar: sol üst sternal kenardakiler pulmoner kapak akımına (pulmoner ejeksiyon), sol alt sternal kenardakiler ise sol ventrikülden aortaya olan akıma (<strong>Still'in vibratuvar üfürümü</strong>) bağlıdır [[K7 s. 1692]]. Buna karşılık özellikle süt çocukluğunda yeni saptanan üfürümler dikkatle değerlendirilmeli; hasta semptomatikse (beslenme güçlüğü, büyüme–gelişme geriliği, çabuk yorulma) ya da üfürüm şiddetli, kaba, holosistolik, diyastolik veya geniş yayılımlıysa veya nabızlar sıçrayıcı/belirgin zayıfsa çocuk kardiyolojisi konsültasyonu ve ekokardiyografi istenmelidir [[K7 s. 1692]].</p>

  <p><strong>Preoperatif açlık ve premedikasyon ilkeleri:</strong> Çocuklar erişkinlere göre dehidratasyona daha yatkın olduklarından sıvı kısıtlamaları tarihsel olarak daha esnek tutulmuştur; yine de cerrahiye alınan çocuklarda düşük mide pH'ı (<code>&lt;2,5</code>) ve görece yüksek rezidüel hacim saptanması aspirasyon riskinin (yaklaşık <code>1:1000</code>) küçümsenmemesi gerektiğini göstermiştir [[K7 s. 1692]]. Buna karşın uzamış açlığın aspirasyon riskini azalttığına dair kanıt yoktur; tam tersine indüksiyondan birkaç saat önce berrak sıvı alan çocuklarda daha düşük rezidüel hacim ve daha yüksek mide pH'ı saptanmıştır [[K7 s. 1692]]. Sağlıklı yenidoğan, bebek ve çocuklarda ASA açlık süreleri <code>2 saat</code> berrak sıvı, <code>4 saat</code> anne sütü ve <code>6 saat</code> mama, süt veya hafif öğün şeklindedir; ancak bu öneriler mide boşalmasını geciktiren ya da aspirasyon riski taşıyan hastalar için geçerli değildir ve doğrudan klinik kanıt düzeyi sınırlıdır [[K7 s. 1693]]. Premedikasyonda ise ayrılma kaygısı belirgin çocuklarda oral yol en az travmatik seçenek olmakla birlikte etki için <code>20–45 dakika</code> beklenmesi gerekir; buna karşılık yenidoğanlar ve genel durumu bozuk süt çocuklarında sedatif premedikasyondan genellikle kaçınılır [[K7 s. 1693]]. Eskiden bradikardi ve sekresyon birikimini önlemek için oral, İM veya rektal verilen atropin, özellikle <code>3 aydan küçük</code> bebeklerde indüksiyon hipotansiyonunu azaltır ve ÜSYE ya da ketamin alanlarda küçük hava yollarının tıkanmasını engeller; ancak güncel pratikte çoğunlukla indüksiyon sırasında İV olarak uygulanır [[K7 s. 1693]].</p>

  <table class="tablo kl19b-tablo">
    <thead>
      <tr>
        <th>Preoperatif alan</th>
        <th>Temel kural, süre veya doz</th>
        <th>Klinik ayrıntı ve istisna</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Preoperatif açlık (ASA)</td>
        <td>Berrak sıvı: <code>2 sa</code> · Anne sütü: <code>4 sa</code> · Mama / sıvı / hafif öğün: <code>6 sa</code> [[K7 s. 1693]]</td>
        <td>Pediatrik aspirasyon ~<code>1:1000</code> ve bazal gastrik pH düşük (<code>&lt;2,5</code>) olsa da uzamış açlık riski azaltmaz; birkaç saat önce berrak sıvı daha düşük rezidüel hacim ve yüksek pH sağlar (sağlıklı çocuklar için geçerlidir) [[K7 s. 1692–1693]]</td>
      </tr>
      <tr>
        <td>Oral / İntranazal sedasyon</td>
        <td>Oral midazolam: <code>0,3–0,5 mg/kg</code> (maks <code>15 mg</code>) · İntranazal deksmedetomidin: <code>1–2 mcg/kg</code> (veya İN midazolam) [[K7 s. 1693]]</td>
        <td>Oral midazolam travmasızdır ancak etki için <code>20–45 dk</code> gerekir; yatan hastada düşük doz oral midazolam + oral ketamin (<code>4–6 mg/kg</code>) kombine edilebilir [[K7 s. 1693]]</td>
      </tr>
      <tr>
        <td>İM / Rektal / Transmukozal</td>
        <td>İM midazolam: <code>0,1–0,15 mg/kg</code> (maks <code>10 mg</code>) veya İM ketamin <code>2–3 mg/kg</code> + atropin <code>0,02 mg/kg</code> [[K7 s. 1693]]</td>
        <td>Rektal midazolam (<code>0,5–1 mg/kg</code>, maks <code>20 mg</code>) veya %10 rektal metoheksital (<code>25–30 mg/kg</code>) anne kucağında verilebilir; fentanil lolipop (<code>5–15 mcg/kg</code>): düzeyi intraoperatif yükselmeye devam eder, postop analjeziye katkı verir [[K7 s. 1693]]</td>
      </tr>
      <tr>
        <td>Antikolinerjik (Atropin)</td>
        <td>Oral <code>0,05 mg/kg</code>, İM, rektal veya güncel pratikte indüksiyonda İV [[K7 s. 1693]]</td>
        <td>Yenidoğan ve <code>&lt;3 ay</code> bebeklerde indüksiyon hipotansiyonunu ve sekresyon tıkanmasını (özellikle ÜSYE ve ketaminde) azaltır; yenidoğan ve hasta bebeklere sedatif premedikasyon genellikle verilmez [[K7 s. 1693]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19b_preop', 'Preoperatif değerlendirme: ÜSYE kararı, üfürüm–açlık ve premedikasyon', [
    'Son 2–4 haftalık viral ÜSYE hışıltıyı 10 kat, laringospazmı 5 kat artırır; anestezi verilecekse antikolinerjik/albuterol, tüpsüz teknik ve nemli gaz uygulanır.',
    'Masum üfürümler >%30 çocukta görülür (pulmoner ejeksiyon veya Still); semptom veya kaba/holosistolik/diyastolik üfürüm EKO gerektirir; ASA açlık kuralı 2–4–6 saattir.',
    'Yenidoğan ve hasta süt çocuğunda sedatif premedikasyon verilmez; büyük çocukta oral midazolam (0,3–0,5 mg/kg, 20–45 dk) veya intranazal deksmedetomidin (1–2 mcg/kg) öne çıkar.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-monit">
  <h2>Pediatrik monitörizasyon, kapnografi hataları, ısı ve glukoz</h2>
  <p class="intro">Çocuklarda temel monitörler erişkinlerle benzer olsa da küçük vücut hacmi nedeniyle yan akım kapnografi örneklemesi, preduktal arter/oksijen probu yerleşimi, vücut sıcaklığı koruması ve hipoglisemi eşikleri yaşa özgü uyarlama gerektirir.</p>

  <p>Pediatrik hastalarda alarm sınırları (örneğin kalp hızı için) hastanın yaşına göre ayarlanmalı, cerrahi sahaya taşmayan küçük EKG elektrotları seçilmeli ve hastanın kol çevresine uygun boyutta manşon kullanılmalıdır; doğru boyutlandırılmış noninvaziv kan basıncı monitörleri bebek ve çocuklarda güvenilirdir [[K7 s. 1694]]. İş birliği yapmayan çocuklarda monitörler bazen anestezi indüksiyonu başlandıktan hemen sonra bağlanmak zorunda kalabilir [[K7 s. 1694]]. Ucuz ve son derece değerli bir yöntem olan <strong>prekordiyal veya özofageal stetoskop</strong>, hem kalp hızını ve kalp seslerinin niteliğini hem de solunum sesleriyle hava yolu açıklığını sürekli dinleme olanağı sunar [[K7 s. 1694]].</p>

  <p>Hipoksemi ve yetersiz ventilasyon çocuklarda perioperatif morbidite ve mortalitenin önde gelen nedenleri olduğundan <strong>puls oksimetri ve kapnografi</strong> kritik önem taşır [[K7 s. 1694]]. Yenidoğanlarda duktus arteriyozus öncesi arteryel oksijenlenmeyi yansıtmak için puls oksimetre probu tercihen <strong>preduktal bölgeye (sağ el veya kulak memesi)</strong> yerleştirilmelidir [[K7 s. 1694]]. End-tidal CO2 izlemi ventilasyon yeterliliğini, kalp debisindeki değişiklikleri, endotrakeal tüp yerleşimini ve malign hipertermiyi erken saptamada kullanılır; ancak akım içi (<em>mainstream</em>) analizörler <code>10 kg</code>'ın altındaki çocuklarda genellikle daha az doğrudur [[K7 s. 1694]]. Aspirasyonlu (<em>sidestream</em>, yan akım) kapnograflarda bile <strong>inspire edilen (bazal) CO2 yanlış yüksek, ekspire edilen (tepe) CO2 ise yanlış düşük</strong> görünebilir [[K7 s. 1694]]. Bu ölçüm hatasını en aza indirmek için örnekleme portu endotrakeal tüpün distal ucuna olabildiğince yakın yerleştirilmeli, örnekleme hattının uzunluğu kısaltılmalı ve gaz örnekleme akım hızı <strong><code>100–150 mL/dk</code></strong> düzeyine düşürülmelidir [[K7 s. 1694]].</p>

  <p>Çocuklar malign hipertermiye ve intraoperatif hipotermi/hipertermiye erişkinlerden daha yatkın olduğundan vücut sıcaklığı sürekli izlenmelidir [[K7 s. 1694]]. Hipotermi riskini azaltmak için ameliyathane ortamı en az <strong><code>26°C</code></strong> veya daha sıcak tutulmalı, solunan gazlar ısıtılıp nemlendirilmeli, ısıtıcı battaniye ile lambalar kullanılmalı ve tüm İV/irrigasyon sıvıları ısıtılmalıdır; bu önlemler yenidoğanda yaşamsal olmakla birlikte aşırı ısıtmanın yol açabileceği yanık ve hipertermi riskine karşı da dikkatli olunmalıdır [[K7 s. 1694]].</p>

  <p>İnvaziv monitörizasyon kararı dikkatli klinik yargı ve teknik deneyim gerektirir [[K7 s. 1694]]. Tüm basınç ölçüm hatlarından hava kabarcıkları titizlikle çıkarılmalı; hava embolisi, istem dışı heparinizasyon veya aşırı sıvı yüklenmesini önlemek için yalnızca çok küçük hacimli yıkamalar yapılmalıdır [[K7 s. 1695]]. Yenidoğanda karotis ve retinal arterlerin oksijen içeriğini yansıtan preduktal konumu nedeniyle arter kanülasyonu için en sık <strong>sağ radyal arter</strong> seçilir; çok küçük yenidoğanlarda femoral arter uygun bir alternatiftir, ayrıca sol radyal veya her iki dorsalis pedis arteri kullanılabilir ve kritik hastalarda mevcut umbilikal arter kateteri yerinde bırakılabilir [[K7 s. 1695]]. Santral venöz kateterlerde internal juguler ve subklavyen yollar tercih edilir; internal juguler kateter yerleştirilirken mutlaka <strong>ultrasonografi</strong> kullanılmalı ve arter kanülasyonunda da USG rehberliğinden yararlanılmalıdır [[K7 s. 1695]]. İdrar çıkışı intravasküler hacmin ve kalp debisinin önemli bir göstergesi olsa da ne duyarlı ne de özgül bir belirteçtir; noninvaziv atım hacmi monitörleri ise küçük çocuklarda henüz yeni denenmektedir [[K7 s. 1695]]. Büyük cerrahi geçiren veya kan transfüzyonu alan kritik durumdaki bebek ve çocuklarda sık aralıklarla arteriyel kan gazları, hemoglobin, serum potasyumu ve iyonize kalsiyum düzeylerinin örneklenmesi tedaviyi doğrudan yönlendirir [[K7 s. 1695]].</p>

  <div class="card">
    <p><strong>Yaşa özgü acil hipoglisemi eşikleri ve kritik kan örneklemesi:</strong></p>
    <ul>
      <li><strong>Riskli gruplar:</strong> Prematüreler, gestasyon yaşına göre küçük (SGA) bebekler, total parenteral beslenme (TPN) alan yenidoğanlar ve diyabetik anne bebeklerinde kan glukozu sık ölçülmelidir [[K7 s. 1695]].</li>
      <li><strong>Tedavi sınırları:</strong> Yenidoğanda <code>&lt;30 mg/dL</code>, süt çocuklarında <code>&lt;40 mg/dL</code>, büyük çocuklarda <code>&lt;60 mg/dL</code> (erişkinlerde <code>&lt;80 mg/dL</code>) derhal tedavi gerektiren hipoglisemidir [[K7 s. 1695]].</li>
      <li><strong>Majör cerrahi ve transfüzyon:</strong> Kritik çocuklarda sık arteriyel kan gazı, hemoglobin, potasyum ve iyonize kalsiyum düzeyi izlemi hayati değer taşır [[K7 s. 1695]].</li>
    </ul>
  </div>

  ${sekil('kl19b_monit', 'Pediatrik monitörizasyon, kapnografi hataları ve metabolik koruma', [
    'Yenidoğanda SpO2 (sağ el/kulak) ve arter (sağ radyal) preduktal seçilir; ameliyathane ≥26°C olmalı ve tüm sıvılar/gazlar ısıtılmalıdır (yanık uyarısı).',
    '<10 kg’da mainstream kapnograf hatalıdır; sidestreamde yanlış yüksek bazal ve yanlış düşük tepe CO2’yi düzeltmek için kısa hat + distal örnekleme + 100–150 mL/dk akım gerekir.',
    'Hipoglisemi tedavi eşikleri yenidoğan <30, bebek <40, çocuk <60 mg/dL’dir; İJV kateteri USG ile konur ve basınç hatlarında küçük yıkama kullanılır.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-induksiyon">
  <h2>Anestezi indüksiyonu ve zor damar yolu / intraosseöz erişim</h2>
  <p class="intro">Çocuklarda indüksiyon yöntemi damar yolunun varlığına, kooperasyon düzeyine ve aspirasyon riskine göre seçilir; iğne korkusu olan hastalarda sevofluran ile inhalasyon indüksiyonu standarttır, acilde ise tibial intraosseöz yol hayat kurtarır.</p>

  <p>Genel anestezi çoğunlukla intravenöz veya inhalasyon tekniğiyle indüklenir; <strong>intramüsküler ketamin (<code>5–10 mg/kg</code>)</strong> ile indüksiyon genellikle iş birliği kurulamayan, zihinsel yetersizliği bulunan veya otizmli hastalar gibi özel durumlarla sınırlıdır [[K7 s. 1695]]. Çalışan bir İV kateteri olan veya uyanık damar yolu açılmasına izin veren çocuklarda <strong>intravenöz indüksiyon</strong> tercih edilir: acil ilaçlar için hazır erişim sağlar ve aspirasyon riski taşıyan çocukta hızlı indüksiyona olanak tanır [[K7 s. 1695–1696]]. Venöz girişim öncesi <strong>EMLA kremi</strong> ağrıyı azaltabilir ancak etkili olması için ciltle en az <code>30–60 dakika</code> temas gerektirir; yine de iğne görme korkusu olan çocuklarda stresi tamamen ortadan kaldırmaz ve hangi ekstremitede ven bulunacağını öngörmek güç olabilir [[K7 s. 1695–1696]]. İV indüksiyonda erişkindeki gibi <strong>propofol (<code>2–3 mg/kg</code>)</strong> ardından nondepolarizan kas gevşetici ya da süksinilkolin (rutin ön atropinle) uygulanabilir; pediatride çok yaygın bir alternatif de kas gevşetici kullanmaksızın propofol, lidokain ve bir opiyat kombinasyonuyla (tek başına veya inhalasyonla birlikte) entübasyon yapmaktır, ayrıca LMA yerleştirilmesi için de kas gevşetici gerekmez [[K7 s. 1696]]. Kritik hasta ya da olası zor hava yolu olan yenidoğan ve küçük bebeklerde ise acil girişimlerde topikal anestezi altında <strong>uyanık veya sedasyon-uyanık entübasyon</strong> düşünülmelidir [[K7 s. 1696]].</p>

  <p><strong>İnhalasyon indüksiyonu</strong> ameliyathaneye İV katetersiz gelen ve iğneden korkan çocukların çoğunda seçilen yoldur [[K7 s. 1696]]. Oral midazolam ile sedatize edilip uykulu hale getirilmiş çocuklarda fark ettirmeden indüksiyon (<strong><em>steal induction</em></strong>) çok daha kolay yürütülür [[K7 s. 1696]]. Gazlar yüz üzerine üflenebilir, maske içine portakal yağı gibi bir gıda aroması damlatılabilir, indüksiyonun başında çocuğun oturmasına izin verilebilir ve ölü boşluğu küçültmek için özel şekilli pediatrik maskeler seçilir [[K7 s. 1696]]. Yenidoğanlar ve çoğu küçük bebek zorunlu burun solunumu yaptığından kolay obstrükte olur; büyük dili desteklemek için <strong>oral airway</strong> kullanılırken, küçük burun deliklerini ve belirgin adenoidleri travmatize edebileceğinden <strong>nazal airwaylerden kaçınılır</strong> ve maske tutarken submandibuler yumuşak dokulara bası yapılmaz [[K7 s. 1696–1697]].</p>

  <p>Yaşa ve kiloya göre hava yolu ekipmanı (K7 Tablo 42–6) [[K7 s. 1697]]:</p>
  <div class="kl19b-kaydir"><table class="tablo kl19b-tablo kl19b-ekipman">
    <thead>
      <tr><th></th><th>Prematüre</th><th>Yenidoğan</th><th>Bebek</th><th>Oyun çağı</th><th>Küçük çocuk</th><th>Büyük çocuk</th></tr>
    </thead>
    <tbody>
      <tr><td>Yaş</td><td>0–1 ay</td><td>0–1 ay</td><td>1–12 ay</td><td>1–3 yaş</td><td>3–8 yaş</td><td>8–12 yaş</td></tr>
      <tr><td>Ağırlık (kg)</td><td>0,5–3</td><td>3–5</td><td>4–10</td><td>8–16</td><td>14–30</td><td>25–50</td></tr>
      <tr><td>ETT (mm iç çap)</td><td>2,5–3</td><td>3–3,5</td><td>3,5–4</td><td>4–4,5</td><td>4,5–5,5</td><td>5,5–6 (kaflı)</td></tr>
      <tr><td>ETT derinliği (cm, dudakta)</td><td>6–9</td><td>9–10</td><td>10–12</td><td>12–14</td><td>14–16</td><td>16–18</td></tr>
      <tr><td>Aspirasyon sondası (F)</td><td>6</td><td>6</td><td>8</td><td>8</td><td>10</td><td>12</td></tr>
      <tr><td>Laringoskop bleydi</td><td>00</td><td>0</td><td>1</td><td>1,5</td><td>2</td><td>3</td></tr>
      <tr><td>Maske</td><td>00</td><td>0</td><td>0</td><td>1</td><td>2</td><td>3</td></tr>
      <tr><td>Oral airway</td><td>000–00</td><td>00</td><td>0 (40 mm)</td><td>1 (50 mm)</td><td>2 (70 mm)</td><td>3 (80 mm)</td></tr>
      <tr><td>LMA no.</td><td>—</td><td>1</td><td>1</td><td>2</td><td>2,5</td><td>3</td></tr>
    </tbody>
  </table></div>

  <p>İnhalasyonda çocuk genellikle kokusuz <strong><code>%70 N2O + %30 O2</code></strong> karışımını solumaya ikna edilir ve birkaç solukta bir <code>%0,5</code>'lik artışlarla <strong>sevofluran</strong> eklenir; iş birliği yapabilen çocuklarda <code>%60 N2O</code> içinde <code>%7–8</code> sevofluranla <strong>tek veya iki soluk indüksiyon</strong> hızla bilinç kaybı sağlar [[K7 s. 1697]]. <strong>Desfluran ve izoflurandan</strong> keskin kokuları ve sık öksürük, nefes tutma ve laringospazma yol açmaları nedeniyle indüksiyonda kaçınılır [[K7 s. 1697]]. Yeterli derinlik sağlanınca İV yol açılır ve propofol ile opioid (veya kas gevşetici) eklenir [[K7 s. 1697]]. Eksitasyon evresinde her uyarı laringospazmı tetikleyebileceğinden dikkatli olunmalı ve laringospazm basit nefes tutmadan ayırt edilmelidir; kesintisiz uygulanan <strong><code>10 cm H2O</code> PEEP</strong> çoğunlukla laringospazmı açar [[K7 s. 1697]]. İV damar yolu açılmadan derin sevofluran altında LMA ya da entübasyon denenirse bradikardi, kardiyak depresyon veya laringospazma karşı önceden <strong>İM süksinilkolin (<code>4 mg/kg</code>, maks <code>150 mg</code>) ve İM atropin (<code>0,02 mg/kg</code>, maks <code>0,4 mg</code>)</strong> hazır bulundurulmalıdır [[K7 s. 1698]]. Maske ile pozitif basınçlı ventilasyon akciğer ekspansiyonunu bozan mide şişkinliği yaratırsa hassas mukozaları travmatize etmeden OG veya NG sonda ile mide boşaltılmalıdır [[K7 s. 1698]].</p>

  <p><strong>İntravenöz ve intraosseöz erişim:</strong> Yenidoğan yoğun bakımda uzun süre yatmış bebeklerde venler tükenmiş olabilir; sağlıklı <code>1 yaş</code> çocuklarda da kalın cilt altı yağ dokusu kanülasyonu güçleştirirken <code>2 yaşından</code> sonra damar yolu açmak genellikle kolaylaşır [[K7 s. 1698]]. Ayak bileğindeki <strong>safen ven</strong> sabit anatomik konumu sayesinde görülmese ya da palpe edilmese bile deneyimli ellerde sıklıkla kanüle edilebilir; el transillüminasyonu ve ultrasonografi de gizli venleri gösterir [[K7 s. 1698]]. Kan transfüzyonu öngörülmeyen bebeklerde <code>24 gauge</code> kateter yeterlidir ve gizli patent foramen ovale (PFO) nedeniyle <strong>paradoksal hava embolisini</strong> önlemek için tüm İV hatlardan hava kabarcıkları tamamen çıkarılmalıdır [[K7 s. 1698]]. İV erişimin imkânsız olduğu acillerde tibia medüller sinüzoidlerine <strong><code>18 gauge</code> iğneyle intraosseöz (İO) infüzyon</strong> uygulanır; bu yol standart travma, ACLS ve PALS protokollerinin parçasıdır ve İV verilen tüm ilaçların neredeyse aynı hızda etki etmesini sağlar [[K7 s. 1698]].</p>

  ${sekil('kl19b_induksiyon', 'Pediatrik indüksiyon yolları, eksitasyon önlemleri ve acil vasküler erişim', [
    'İV yol yoksa sevofluran (steal induction / %7–8 tek soluk) seçilir; desfluran ve izoflurandan keskin kokuları nedeniyle indüksiyonda kaçınılır.',
    'Eksitasyon laringospazmında 10 cm H2O sürekli PEEP ve derin sevofluran girişimlerinde İM süksinilkolin (4 mg/kg, maks 150) + İM atropin (0,02 mg/kg, maks 0,4) hazır tutulur.',
    'Zor bebek veninde ayak bileği safen veni, transillüminasyon ve USG kullanılır; gizli PFO için hava kabarcığı temizlenir, İV açılamayan acilde tibial 18G intraosseöz yol açılır.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-entubasyon">
  <h2>Trakeal entübasyon, devreler, ventilasyon ve idame</h2>
  <p class="intro">Başarılı pediatrik entübasyon, belirgin oksiputun doğru pozisyonlanmasını, düz bleyde dayalı laringoskopiyi, yaşa uygun kaflı veya kafsız tüp seçimiyle 15–25 cm H2O kaçak testini ve küçük tidal hacimlere uyumlu ventilasyon devrelerini gerektirir.</p>

  <p>Entübasyondaki zorunlu apne süresi öncesinde bebek ve çocuklara mutlaka <strong><code>%100 oksijen</code></strong> verilmelidir; yenidoğan ve süt çocuklarında uyanık entübasyon yapılıyorsa laringoskopi boyunca sürekli oksijen insuflasyonu hipoksemiyi önlemeye yardımcı olur [[K7 s. 1699]]. Bebeğin belirgin oksiputu supin pozisyonda başı fleksiyona ittiğinden, omuzların altına katlanmış havlular konup başın simit şeklinde bir yastığa yerleştirilmesi ekseni hızla düzeltir; büyük çocuklarda ise hipertrofik tonsiller laringoskopi görüşünü kapatabilir [[K7 s. 1699]]. Yenidoğan, bebek ve küçük çocuklarda önde yerleşmiş larinksi ortaya koymak için <strong>düz laringoskop bleydleri</strong> tercih edilir [[K7 s. 1699]]. Glottisten rahatça geçen bir tüp <code>5 yaşın altındaki</code> çocuklarda hava yolunun en dar noktası olan <strong>krikoid kıkırdağa</strong> takılabilir; tüpü krikoid halkadan zorla itmeye çalışmak mukoza travmasına bağlı postoperatif ödem, stridor, krup ve obstrüksiyona yol açar [[K7 s. 1699]].</p>

  <p><strong>Endotrakeal tüp boyutu, kaçak testi ve derinlik doğrulaması:</strong> Yaşa göre kafsız iç çap kabaca <code>4 + Yaş/4</code> formülüyle tahmin edilse de prematüre yenidoğanlarda <code>2,5–3 mm</code>, term yenidoğanlarda <code>3–3,5 mm</code> ve <code>5 yaşındaki</code> çocukta yaklaşık <code>5 mm</code> tüp gerekir; hesaplanandan <code>0,5 mm</code> küçük ve büyük tüpler anestezi arabasında mutlaka hazır bulunmalıdır [[K7 s. 1699]]. Geçmişte krup kaygısıyla <code>5 yaş</code> altında kafsız tüp yeğlenirken günümüzde birçok anesteziyolog <code>4,0 mm</code> ve üzeri kafsız tüp kullanmamakta, büyük çocukta kaf şişirilerek ya da şişirilmeden küçük (<code>5–6 mm</code>) kaflı tüp, yüksek aspirasyon riskli küçük hastalarda ise minimal şişirilen daha küçük boyutlu kaflı tüp seçmektedir [[K7 s. 1699–1700]]. Doğru tüp boyutu ve kaf şişirilmesi, tüpün larinkse rahat girmesi ve <code>15–25 cm H2O</code> basınçta gaz kaçağı oluşmasıyla doğrulanır; derinlik formülü (<code>12 + Yaş/2</code> cm) ise her zaman oskültasyonla teyit edilmelidir ve bebekte tüp ucu glottisi yalnızca <code>1–2 cm</code> geçmelidir (alternatif olarak sağ ana bronşa ilerletilip solunum sesleri eşitleninceye dek geri çekilebilir) [[K7 s. 1699–1700]].</p>

  <table class="tablo kl19b-tablo">
    <thead>
      <tr>
        <th>Ekipman / Parametre</th>
        <th>Formül veya yaş eşiği</th>
        <th>Doğrulama ve klinik uygulama</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Kafsız ETT iç çapı</td>
        <td>Prematüre: <code>2,5–3 mm</code> · Term: <code>3–3,5 mm</code> · Çocuk: <code>4 + Yaş / 4</code> mm (ör. 4 yaş = <code>5 mm</code>) [[K7 s. 1699]]</td>
        <td>Tahmin edilenden <code>0,5 mm</code> küçük ve büyük tüpler anestezi arabasında hazır bulundurulmalıdır [[K7 s. 1699]]</td>
      </tr>
      <tr>
        <td>Kaflı ETT ve kaçak testi</td>
        <td>Birçok merkez ≥<code>4,0 mm</code> kafsız tüp kullanmaz; büyük çocukta <code>5–6 mm</code> kaflı; aspirasyon riskli küçük çocukta küçültülmüş kaflı tüp [[K7 s. 1699–1700]]</td>
        <td>Tüp larinksten kolay geçmeli ve <strong><code>15–25 cm H2O</code></strong> basınçta hava kaçağı oluşmalıdır (kaçak yoksa değiştir/söndür; aşırı kaçak ventilasyonu bozar, ameliyathaneyi kirletir) [[K7 s. 1699–1700]]</td>
      </tr>
      <tr>
        <td>ETT derinliği (dudak)</td>
        <td><code>12 + Yaş / 2</code> cm (yaş formülü) · Süt çocuğunda glottisi yalnızca <code>1–2 cm</code> geçmelidir [[K7 s. 1700]]</td>
        <td>Her iki akciğer oskülte edilerek doğrulanmalı veya sağ ana bronşa ilerletilip solunum sesleri eşitlenene dek geri çekilmelidir [[K7 s. 1700]]</td>
      </tr>
    </tbody>
  </table>

  <p><strong>Solunum devreleri ve ventilasyon:</strong> Devre fiziğinin ayrıntıları için <a href="#/dersler/fizik/14a">Fizik 14a</a> dersine bakılabilir. Halka sistemindeki tek yönlü valfler, hortumlar ve CO2 absorberinin yarattığı düşük direnç bile spontan soluyan hasta bir yenidoğan için anlamlı iş yükü oluşturur; bu yüzden <code>10 kg</code> altındaki hastalarda bazı klinisyenler hafif ve düşük dirençli <strong>Mapleson D veya Bain devresini</strong> seçer [[K7 s. 1700]]. Ancak pozitif basınçlı kontrollü ventilasyon devre direncini kolayca yendiğinden, ventilasyon kontrol altında tutulduğu sürece halka sistemi her yaşta güvenle kullanılabilir; hava yolu basıncının izlenmesi tüp kıvrılmasını ya da endobronşiyal kaymayı erken yakalar [[K7 s. 1700]].</p>

  <p>Eski erişkin ventilatörleri yenidoğan ve bebeklerin gereksindiği çok küçük tidal hacimleri ve yüksek frekansları güvenle veremediğinden barotravma riski taşır; bu nedenle yenidoğan, bebek ve küçük çocuklarda güncel ventilatörlerdeki <strong>basınç kontrollü ventilasyon (PCV)</strong> seçilmelidir [[K7 s. 1700–1701]]. Ağırlığı <code>10 kg</code>'ın altındaki çocuklarda yeterli tidal hacim genellikle <strong><code>15–18 cm H2O</code> tepe inspiratuvar basınçla</strong> sağlanır; büyük çocuklarda <code>6–8 mL/kg</code> tidal hacimle <strong>hacim kontrollü ventilasyon (VCV)</strong> kullanılabilir ; birçok spirometre düşük tidal hacimde daha az doğrudur ve manuel ventilasyonda küçük hacimleri hissetmek için <code>3 L</code> yerine <strong><code>1 L</code>'lik balon</strong> tercih edilir [[K7 s. 1701]]. Uzun, esnek erişkin devrelerinde kompliyansa bağlı gaz kaybı çocuğun küçük tidal hacmine kıyasla çok büyüdüğü için pediatrik devreler daha kısa, hafif ve sert (düşük kompliyanslı) üretilir; ancak unutulmamalıdır ki devreyi pediatrik olanla değiştirmek <strong>ölü boşluğu azaltmaz</strong>, çünkü ek mekanik ölü boşluk yalnızca Y-konnektörünün distal kolundan ve ETT'nin hava yolu dışındaki proksimal kısmından oluşur [[K7 s. 1701]]. Kondansasyonlu nemlendiriciler ve ısı–nem değiştiriciler (HME) ise ciddi ek ölü boşluk yarattığından ya hiç kullanılmamalı ya da hastaya uygun boyutta pediatrik HME seçilmelidir [[K7 s. 1701]].</p>

  <p><strong>Anestezi idamesi ve uyanma yönetimi:</strong> İdamede erişkin ajanları kullanılabilir; sevofluran indüksiyonu sonrasında uyanma ajitasyonu ve deliryumu azaltmak amacıyla bazı klinisyenler idame için izoflurana geçer [[K7 s. 1701]]. Cerrahinin postoperatif ağrıya yol açması bekleniyorsa işlemin bitiminden <strong><code>15–20 dk</code> önce fentanil (<code>1–1,5 mcg/kg</code>) veya yavaş İV deksmedetomidin (<code>0,5 mcg/kg</code>, kalp hızı izlenerek)</strong> uygulanması uyanma deliryumu ve ajitasyon sıklığını azaltır [[K7 s. 1701]]. Çocuklarda MAK erişkinlerden yüksek olsa da yenidoğanların genel anesteziklerin miyokard depresan etkilerine özellikle duyarlı olduklarından cerrahi koşulları yalnız volatil ajanla sürdürmek için gereken konsantrasyonları tolere edemeyebilirler [[K7 s. 1701]].</p>

  ${sekil('kl19b_ett_lma', 'Canlı pediatrik ETT boyut/derinlik, kaçak testi, LMA ve ventilasyon hesaplayıcısı', [
    'Kafsız iç çap ≈ 4 + Yaş/4 mm (prematüre 2,5–3; term 3–3,5 mm), dudak derinliği ≈ 12 + Yaş/2 cm; ≥4,0 mm’de sıklıkla küçültülmüş kaflı tüp ve 15–25 cm H2O kaçak testi kullanılır.',
    'Süt çocuğunda tüp glottisi 1–2 cm geçmelidir; <5 yaş krikoid darlığında zorlama postop ödem, stridor ve krup yapar; düz bleyd ve omuz altı havlu/simit yastık görüşü açar.',
    '<10 kg hastada basınç kontrollü ventilasyon (15–18 cm H2O PIP), 1 L balon ve pediatrik kısa/sert devre seçilir; pediatrik devre kompliyans kaybını azaltır ama ölü boşluğu değiştirmez (HME’ye dikkat).'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">K7 Bölüm 42'deki POCA kayıt verileri, preoperatif ÜSYE/üfürüm/açlık kararları, monitörizasyon kuralları ve pediatrik hava yolu–ventilasyon ilkelerine yönelik 3 adet beşli D/Y sorusu.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19b-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19b-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl19b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <p><strong>Senaryo.</strong> 4 yaşında, 16 kg ağırlığında bir erkek çocuk elektif inguinal herni onarımı için geliyor. Annesi çocuğun 10 gün önce ateşsiz hafif burun akıntısı ve öksürük yaşadığını söylüyor. Fizik muayenede sol alt sternal kenarda yayılım göstermeyen, yumuşak kısa sistolik üfürüm duyuluyor ve çocukta damar yolu bulunmuyor.</p>
    <p><strong>Soru.</strong> Bu çocukta ÜSYE ve kalp üfürümü açısından preoperatif kararınızı, açlık–premedikasyon planınızı, indüksiyon ve hava yolu/ventilasyon yaklaşımınızı gerekçeleriyle açıklayınız.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>ÜSYE ve kalp üfürümü değerlendirmesi:</strong> Son 2–4 hafta içindeki viral ÜSYE perioperatif hışıltıyı 10 kat, laringospazmı 5 kat artırır; ağır öksürük, yüksek ateş veya reaktif hava yolu öyküsü yoksa cerrahi aciliyeti ve semptom şiddetine göre devam veya erteleme kararı verilir; devam edilirse antikolinerjik/albuterol düşünülür, entübasyondan kaçınılıp LMA tercih edilebilir, gazlar nemlendirilir ve PACU izlemi uzatılır [[K7 s. 1691–1692]]. Sol alt sternal kenarda yumuşak, kısa, yayılımsız sistolik üfürüm asemptomatik çocukta masum Still vibratuvar üfürümüyle uyumludur; semptom ya da patolojik özellik yoksa kardiyoloji/EKO gerekmez, yeni saptanmışsa çocuk hekimi değerlendirir [[K7 s. 1692]].</li>
    <li><strong>Açlık ve premedikasyon:</strong> Sağlıklı çocukta ASA açlık kuralları uygulanır: berrak sıvılar 2 saat, hafif öğün/süt/mama 6 saat (anne sütü bebekte 4 saat) öncesine dek verilebilir [[K7 s. 1693]]. Ayrılma kaygısı ve İV korkusu olan 4 yaşındaki çocukta en az travmatik seçenek olan oral midazolam (0,3–0,5 mg/kg, 20–45 dk önce) veya intranazal deksmedetomidin (1–2 mcg/kg) premedikasyon olarak verilebilir [[K7 s. 1693]].</li>
    <li><strong>İndüksiyon ve hava yolu/devre planı:</strong> İV hat olmadığından oral midazolam sonrası fark ettirmeden sevofluran inhalasyon indüksiyonu (%70 N2O/%30 O2 içinde %0,5 artışlarla veya tek soluk %7–8) yapılır; İV açılmadan laringospazm gelişirse 10 cm H2O kesintisiz PEEP uygulanır ve İM süksinilkolin (4 mg/kg, maks 150 mg) + İM atropin (0,02 mg/kg, maks 0,4 mg) hazır bulundurulur [[K7 s. 1696–1698]]. Entübasyondan kaçınmak için 16 kg, 4 yaşındaki çocuğa #2,5 LMA (Tablo 42–6) yerleştirilebilir; entübasyon gerekirse 4 + 4/4 = 5,0 mm kafsız ya da daha küçük kaflı ETT, dudakta 12 + 4/2 = 14 cm derinlik ve 15–25 cm H2O kaçak testi hedeflenir [[K7 s. 1697, 1699–1700]].</li>
    <li><strong>Monitörizasyon ve uyanma ajitasyonundan korunma:</strong> Prekordiyal stetoskop, yaşa uygun alarm sınırları, sıcaklık izlemi (≥26°C oda) ve distale yakın/kısa yan akım kapnografi kullanılır; HME ölü boşluğuna dikkat edilir ve 6–8 mL/kg VCV ya da PCV seçilir [[K7 s. 1694, 1700–1701]]. Ağrılı cerrahi sonunda uyanma deliryumunu azaltmak için bitişten 15–20 dk önce fentanil (1–1,5 mcg/kg) veya yavaş İV deksmedetomidin (0,5 mcg/kg) verilebilir [[K7 s. 1701]].</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Sözlü sınavda "Still vibratuvar üfürümü vs patolojik üfürüm bulguları", "ÜSYE'de 10 kat hışıltı / 5 kat laringospazm" ve "15–25 cm H2O kaçak testi" başlıklarını net şekilde sayınız.</div>
  <div class="note plain"><b>Ek sorular.</b> Sınav yöneticisi 8 kg'lık bir bebekte yan akım kapnograftaki bazal/tepe CO2 hatasını nasıl düzelteceğinizi (distale yakın + kısa hat + 100–150 mL/dk akım) veya acilde damar yolu açılamazsa alternatifi (tibial medüllaya 18G intraosseöz yol) sorabilir.</div>
</section>

<section class="wrap blk ders-sec" id="kl19b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>POCA verilerine göre pediatrik anestezi ilişkili arrest riski <code>~1,4/10.000</code>, süt çocukları payı <code>%55</code> (<code>&lt;1 ay</code> en riskli) ve mortalite <code>%26</code>'dır; en sık neden ilaçlardır (<code>%37</code>; halotan KV depresyonu, negatif aspirasyon sonrası kaudal İV LA), solunumsal nedenlerin başında indüksiyon laringospazmı gelir [[K7 s. 1689–1690]].</li>
    <li>Son <code>2–4 haftadaki</code> ÜSYE hışıltıyı <code>10 kat</code>, laringospazmı <code>5 kat</code> artırır; masum üfürümler <code>&gt;%30</code> çocukta duyulur; ASA açlık <strong><code>2 sa</code> berrak sıvı, <code>4 sa</code> anne sütü, <code>6 sa</code> mama/hafif öğün</strong> şeklindedir [[K7 s. 1691–1693]].</li>
    <li>Yenidoğanda SpO2 (sağ el/kulak) ve arter (sağ radyal) <strong>preduktal</strong> konur; <code>&lt;10 kg</code>'da kapnografi hatası kısa hat + distal örnekleme + <code>100–150 mL/dk</code> ile düzeltilir; hipoglisemi eşikleri yenidoğanda <code>&lt;30</code>, bebekte <code>&lt;40</code>, çocukta <code>&lt;60 mg/dL</code>'dir [[K7 s. 1694–1695]].</li>
    <li>İV yol yoksa sevofluran (<em>steal induction</em>) seçilir; laringospazmda <code>10 cm H2O</code> PEEP, derin sevo öncesi İM süksinilkolin + atropin hazır tutulur ve acilde <code>18G</code> tibial <strong>intraosseöz yol</strong> kullanılır (PFO için hava kabarcığı çıkarılır) [[K7 s. 1696–1698]].</li>
    <li>Kafsız ETT <code>4 + Yaş/4</code> mm, derinlik <code>12 + Yaş/2</code> cm, kaçak testi <code>15–25 cm H2O</code> ve bebeklerde glottis ötesi <code>1–2 cm</code>'dir; <code>&lt;10 kg</code>'da <code>15–18 cm H2O</code> PCV, <code>1 L</code> balon ve pediatrik sert devre kullanılır (ölü boşluğu değiştirmez, HME artırır) [[K7 s. 1699–1701]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="19b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/19a">← Önceki: Pediatrik anatomik–fizyolojik gelişim ve farmakolojik farklar</a>
    <a href="#/dersler/klinik/19c">Sonraki: Pediatrik sıvı tedavisi, rejyonal anestezi, derlenme ve laringospazm →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl19b-1'] = soru(
    1,
    'Pediatrik Perioperatif Kardiyak Arrest (POCA) verileri ve preoperatif değerlendirme ilkeleri hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 42 · Pediatrik anestezi',
    [
      {
        t: 'POCA kayıt sisteminde anesteziyle ilişkili kardiyak arrestlerin %55’i süt çocuklarında görülmüş olup en yüksek risk 1 aydan küçük yenidoğanlardadır.',
        d: true,
        n: 'Doğru. POCA’da süt çocukları anestezi ilişkili arrestlerin %55’ini oluşturur ve <1 ay grubu en yüksek riske sahiptir [[K7 s. 1689]].'
      },
      {
        t: 'Genel anesteziden 2–4 hafta önce geçirilmiş viral üst solunum yolu enfeksiyonu, perioperatif laringospazm riskini yaklaşık 5 kat ve hışıltı riskini 10 kat artırır.',
        d: true,
        n: 'Doğru. 2–4 hafta içindeki viral ÜSYE hışıltıyı 10 kat, laringospazmı 5 kat, ayrıca hipoksemi ve atelektazi riskini artırır [[K7 s. 1691]].'
      },
      {
        t: 'Sağlıklı çocuklarda preoperatif açlığın olabildiğince uzatılması mide pH’ını yükselterek aspirasyon riskini anlamlı biçimde azaltır.',
        d: false,
        n: 'Yanlış. Uzamış açlığın aspirasyon riskini azalttığına dair kanıt yoktur; tersine indüksiyondan birkaç saat önce berrak sıvı verilen çocuklarda daha düşük rezidüel hacim ve daha yüksek mide pH’ı gösterilmiştir [[K7 s. 1692]].'
      },
      {
        t: 'Sol alt sternal kenarda en iyi duyulan, yayılım göstermeyen, yumuşak ve kısa sistolik ejeksiyon üfürümü genellikle masum Still vibratuvar üfürümüdür.',
        d: true,
        n: 'Doğru. Sol alt sternal kenarda duyulan yumuşak, kısa, yayılımsız sistolik üfürümler tipik olarak sol ventrikülden aortaya akıma bağlı Still vibratuvar üfürümüdür [[K7 s. 1692]].'
      },
      {
        t: 'Kaudal blok sırasında negatif aspirasyon elde edilmiş olması, lokal anesteziğin intravasküler enjeksiyonuna bağlı arrest gelişmeyeceğini garanti eder.',
        d: false,
        n: 'Yanlış. POCA verilerindeki ilaç ilişkili arrestlerin %9’u lokal anesteziğin intravasküler enjeksiyonuna bağlıdır ve çoğu kaudal blok öncesi negatif aspirasyona rağmen gelişmiştir [[K7 s. 1689]].'
      }
    ]
  );

  VERI.sorular['kl19b-2'] = soru(
    2,
    'Pediatrik monitörizasyon, hipoglisemi eşikleri ve indüksiyon teknikleri hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 42 · Pediatrik anestezi',
    [
      {
        t: 'Yenidoğanlarda preduktal oksijen satürasyonu için puls oksimetre probu tercihen sağ el veya kulak memesine yerleştirilmelidir.',
        d: true,
        n: 'Doğru. Sağ el/kulak memesi (ve arteriyel kateterde sağ radyal arter) preduktal konumuyla karotis ve retinal O2 içeriğini yansıtır [[K7 s. 1694–1695]].'
      },
      {
        t: 'Ağırlığı 10 kg’ın altındaki çocuklarda yan akım kapnografideki ölçüm hatasını azaltmak için örnekleme akım hızı 300 mL/dk’nın üzerine çıkarılmalıdır.',
        d: false,
        n: 'Yanlış. Yan akım kapnografideki yanlış yüksek bazal / yanlış düşük tepe CO2 hatasını azaltmak için örnekleme ETT distal ucuna yaklaştırılmalı, hat kısaltılmalı ve akım hızı 100–150 mL/dk’ya düşürülmelidir [[K7 s. 1694]].'
      },
      {
        t: 'Yenidoğanlarda acil tedavi gerektiren hipoglisemi sınırı 30 mg/dL’nin altı iken süt çocuklarında 40 mg/dL’nin, büyük çocuklarda ise 60 mg/dL’nin altıdır.',
        d: true,
        n: 'Doğru. K7’ye göre tedavi gerektiren hipoglisemi sınırları yenidoğanda <30, bebekte <40, çocukta <60 ve erişkinde <80 mg/dL’dir [[K7 s. 1695]].'
      },
      {
        t: 'Desfluran, kan/gaz partisyon katsayısı düşük olduğu için çocuklarda inhalasyon indüksiyonunda sevoflurana kıyasla daha az öksürük ve laringospazma yol açar.',
        d: false,
        n: 'Yanlış. Desfluran ve izofluran keskin kokulu olup daha fazla öksürük, nefes tutma ve laringospazma neden olduğundan pediatrik inhalasyon indüksiyonunda kaçınılır; sevofluran tercih edilir [[K7 s. 1697]].'
      },
      {
        t: 'İntravenöz erişim sağlanamayan acil bir pediatrik hastada tibia medüller sinüzoidlerine 18 gauge iğneyle intraosseöz infüzyon yolu açılabilir.',
        d: true,
        n: 'Doğru. İV yol imkânsızsa tibiaya 18G İO iğne standart PALS/ACLS/travma yaklaşımıdır ve tüm İV ilaçların neredeyse aynı hızda uygulanmasını sağlar [[K7 s. 1698]].'
      }
    ]
  );

  VERI.sorular['kl19b-3'] = soru(
    3,
    'Pediatrik trakeal entübasyon, solunum devreleri ve ventilasyon yönetimiyle ilgili aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 42 · Pediatrik anestezi',
    [
      {
        t: 'Bebeğin belirgin oksiputu başı ekstansiyona zorladığından entübasyon öncesi omuzların altında yastık kullanılmadan baş tamamen düz yatırılmalıdır.',
        d: false,
        n: 'Yanlış. Bebeğin belirgin oksiputu başı fleksiyona zorlar; bu eğilim omuzların havluyla hafif yükseltilmesi ve başın simit yastığa konmasıyla düzeltilir [[K7 s. 1699]].'
      },
      {
        t: 'Yaşa dayalı formüle göre 4 yaşındaki bir çocukta tahmin edilen kafsız ETT iç çapı 5,0 mm ve dudak hizasındaki tüp derinliği 14 cm’dir.',
        d: true,
        n: 'Doğru. 4 + 4/4 = 5 mm ve 12 + 4/2 = 14 cm’dir; ayrıca birçok anesteziyolog artık ≥4,0 mm kafsız tüp kullanmamaktadır [[K7 s. 1699–1700]].'
      },
      {
        t: 'Endotrakeal tüp boyutunun doğruluğu, tüpün larinkse kolayca geçmesi ve 15–25 cm H2O basınçta gaz kaçağı gelişmesiyle doğrulanır.',
        d: true,
        n: 'Doğru. 15–25 cm H2O’da kaçak olmaması aşırı büyük tüp ya da aşırı şişirilmiş kafı gösterir ve postoperatif ödemi önlemek için düzeltilmelidir [[K7 s. 1699–1700]].'
      },
      {
        t: 'Erişkin solunum devresinden daha kısa ve sert bir pediatrik solunum devresine geçilmesi solunum sisteminin ek mekanik ölü boşluğunu belirgin şekilde azaltır.',
        d: false,
        n: 'Yanlış. Pediatrik devreler kompliyans kaybını azaltır; ancak ek mekanik ölü boşluk yalnız Y-bağlantısı distal kolu ve ETT’nin dışarıdaki kısmından oluştuğundan devre değişimi ölü boşluğu değiştirmez (HME ölü boşluğu artırır) [[K7 s. 1701]].'
      },
      {
        t: 'Ağırlığı 10 kg’ın altındaki çocuklarda yeterli tidal hacimler genellikle basınç kontrollü ventilasyonla 15–18 cm H2O tepe inspiratuvar basınç altında elde edilir.',
        d: true,
        n: 'Doğru. Yenidoğan, bebek ve küçük çocuklarda barotravmadan kaçınmak için PCV (<10 kg’da 15–18 cm H2O PIP) ve manuelde 1 L balon tercih edilir [[K7 s. 1700–1701]].'
      }
    ]
  );
})();
