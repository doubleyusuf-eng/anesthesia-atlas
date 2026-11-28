(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/19c'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 19 · Ders 19c',
    baslik: 'Pediatrik sıvı tedavisi, rejyonal anestezi, derlenme ve laringospazm',
    lede: '4-2-1 idame ve preoperatif açık hesaplaması, HbF→HbA fizyolojisi ile kan/üçüncü boşluk yerine koyma, kaudal ve periferik bloklar, ameliyathane dışı sedasyon, laringospazm algoritması, postintübasyon krup ve pediatrik analjezi.',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-sivi">Sıvı ve kan yerine koyma</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-kaudal">Rejyonal anestezi ve kaudal</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-sedasyon">Sedasyon teknikleri</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-laringospazm">Derlenme ve laringospazm</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-krup-agri">Krup ve postoperatif ağrı</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-p1">Part I</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-p2">Part II</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-ozet">Özet</a>
</nav>

<section class="wrap blk ders-sec" id="kl19c-sivi">
  <h2>Perioperatif sıvı gereksinimleri, açlık açığı ve transfüzyon</h2>
  <p class="intro">Küçük çocuklarda sıvı alımı ve kaybındaki hata payı son derece dardır; gereksiz sıvı yükünden kaçınmak için programlanabilir infüzyon pompası, mikrodamla hazneli büret ve düşük ölü boşluklu ilaç yıkama hatları kullanılır [[K7 s. 1701–1702]].</p>

  <p>İntravenöz sıvı yönetiminin titiz yürütülmediği yenidoğan ve bebeklerde <strong>sıvı yüklenmesi</strong> hızla gelişebilir; klinik olarak belirginleşen venler, ciltte kızarma, kan basıncı artışı, serum sodyumunda düşüş ve <strong>üst göz kapaklarındaki deri kıvrımlarının kaybolması</strong> aşırı sıvı yükünün karakteristik bulgularıdır [[K7 s. 1702]]. Perioperatif sıvı tedavisi <strong>idame</strong>, <strong>preoperatif açıklar</strong> ve <strong>yerine koyma (kan kaybı ve üçüncü boşluk)</strong> olmak üzere üç bileşende planlanır [[K7 s. 1702]].</p>

  <p><strong>İdame sıvı gereksinimleri (4:2:1 kuralı):</strong> Saatlik idame hızı vücut ağırlığının ilk <code>10 kg</code>'ı için <code>4 mL/kg/saat</code>, ikinci <code>10 kg</code>'ı için <code>2 mL/kg/saat</code> ve <code>20 kg</code> üzerindeki her kilogram için <code>1 mL/kg/saat</code> olarak hesaplanır [[K7 s. 1702]]. İdame sıvısı seçimi hâlâ tartışmalı olsa da <code>20 mEq/L KCl</code> eklenmiş <strong><code>D5 1/2 NS</code></strong> bu hızlarda yeterli dekstroz ve elektrolit sağlar; buna karşılık yenidoğanların sodyum yükünü atma kapasitesi sınırlı olduğundan <strong><code>D5 1/4 NS</code></strong> daha uygun olabilir [[K7 s. 1702]]. Öglisemiyi (<code>40–125 mg/dL</code>) korumak için <code>8 yaşına kadar</code> çocuklar <code>6 mg/kg/dk</code>, prematüre yenidoğanlar ise <code>6–8 mg/kg/dk</code> glukoz gereksinimi duyar; daha büyük çocuk ve erişkinlerde ise glukozsuz sıvılara karşın hepatik glikojenoliz ve glukoneogenez normoglisemiyi korur [[K7 s. 1702]]. Büyük cerrahi ve kritik hastalıkta hepatik glukoz üretimi çok değişken olduğundan, özellikle yenidoğan ve bebeklerde uzun ameliyatlar sırasında hem hipoglisemiden hem de hiperglisemiden kaçınmak adına glukoz infüzyon hızı sık kan şekeri ölçümüne göre titre edilmelidir [[K7 s. 1702]].</p>

  <div class="note plain"><b>Atlas notu · Güncel kılavuz.</b> Kitap idamede hipotonik D5 1/2 NS önerir. Güncel pediatrik kılavuzlar hiponatremi riski nedeniyle perioperatif idamede glukozlu izotonik (dengeli) elektrolit çözeltisini önerir.</div>

  <p><strong>Preoperatif sıvı açığı:</strong> İdame infüzyonuna ek olarak ameliyat öncesi açlık süresince biriken sıvı açığı da kapatılmalıdır; örneğin <code>4 saat</code> sıvı almamış <code>5 kg</code>'lık bir bebekte <code>5 kg × 4 mL/kg/saat × 4 saat = 80 mL</code> açık oluşur [[K7 s. 1702]]. Erişkinlerin aksine süt çocukları dehidratasyona <strong>kalp hızında artış olmadan kan basıncında düşüşle</strong> yanıt verir [[K7 s. 1702]]. Preoperatif açıklar sıklıkla saatlik idameye eklenerek <strong>1. saatte <code>%50</code>, 2. ve 3. saatlerde <code>%25</code>'er</strong> kısım halinde verilir (<code>5 kg</code> örnekte ilk saat <code>80/2 + 20 = 60 mL</code>, ikinci ve üçüncü saatlerde <code>80/4 + 20 = 40 mL</code>) [[K7 s. 1702]]. Hiperglisemiyi tetiklememek için dekstrozlu çözeltiler bolus uygulanmamalıdır; açıklar genellikle <strong>laktatlı Ringer</strong> veya <code>1/2 NS</code> gibi dengeli/hipotonik tuz çözeltileriyle kapatılır, çünkü normal salinin hiperkloremik asidoz oluşturma dezavantajı vardır [[K7 s. 1702–1703]].</p>

  <p><strong>Kan kaybı, HbF→HbA dönüşümü ve transfüzyon:</strong> Çocukların kilogram başına kan hacmi erişkinlerden (<code>65–75 mL/kg</code>) orantılı olarak daha büyüktür: prematüre yenidoğanda <code>100 mL/kg</code>, term yenidoğanda <code>85–90 mL/kg</code> ve süt çocuklarında <code>80 mL/kg</code>'dır [[K7 s. 1703]]. Sağlıklı term yenidoğandaki <code>%55</code> başlangıç hematokriti fizyolojik olarak <code>3. ayda %30</code>'a kadar geriler ve <code>6. ayda %35</code>'e yeniden yükselir; aynı dönemde doğumda <code>%75</code> olan fetal hemoglobin (<strong>HbF</strong> — yüksek O2 afinitesi, düşük PaO2 ve dokuya zayıf oksijen bırakımı) yerini <code>6. ayda</code> neredeyse <code>%100</code> erişkin hemoglobinine (<strong>HbA</strong> — düşük O2 afinitesi, dokuya iyi oksijen bırakımı) bırakır [[K7 s. 1703]]. Geleneksel olarak her <code>1 mL</code> kan kaybı belirlenen alt hematokrit sınırına kadar <code>3 mL</code> glukozsuz laktatlı Ringer veya <code>1 mL %5 albümin</code> ile yerine konurdu; günümüzde ise aşırı sıvı yüklenmesinden kaçınmak için kan kaybı çoğunlukla kolloid (albümin) veya doğrudan eritrosit süspansiyonuyla karşılanmaktadır [[K7 s. 1703]].</p>

  <p>Transfüzyon için hedef hematokrit prematüre ve hasta yenidoğanlarda <code>%40</code> gibi yüksek bir eşikte tutulabilirken, sağlıklı büyük çocuklarda <code>%20–26</code> hematokrit düzeyi genellikle iyi tolere edilir [[K7 s. 1703]]. Yenidoğan ve bebeklerde damar içi hacim küçük olduğundan hızlı kan transfüzyonları hiperglisemi, hiperkalemi ve hipokalsemi gibi elektrolit bozukluklarının riski artar [[K7 s. 1703]]. Kan kaybı <code>1–2</code> kan hacmini aştığında <code>10–15 mL/kg</code> taze donmuş plazma (TDP) ve trombosit verilmelidir; özellikle travma kanamalarında güncel yaklaşım masif transfüzyon protokolü içinde plazma ve trombositlerin daha erken verilmesini destekler [[K7 s. 1703]]. Her <code>10 kg</code> için <code>1 ünite</code> trombosit sayısı yaklaşık <code>50.000/µL</code> artırır ve pediatrik kriyopresipitat dozu da <code>1 ünite / 10 kg</code>'dır [[K7 s. 1703]]. <strong>Üçüncü boşluk kaybı</strong> ise ölçülemez ve cerrahi travmaya göre tahmin edilir (varlığı ve aşırı sıvı sonucu gelişip gelişmediği günümüzde tartışmalıdır): atravmatik girişimde (örneğin şaşılık cerrahisi) <code>0–2 mL/kg/saat</code>, travmatik girişimlerde (örneğin abdominal apse) <code>6–10 mL/kg/saat</code> kadar laktatlı Ringer önerilir [[K7 s. 1704]].</p>

  <table class="tablo kl19c-tablo">
    <thead>
      <tr>
        <th>Parametre</th>
        <th>Pediatrik değer veya formül</th>
        <th>Klinik yönetim vurgusu</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>İdame &amp; Glukoz</td>
        <td><code>4:2:1</code> kuralı · <code>≤8 yaş</code>: <code>6 mg/kg/dk</code>, prematüre: <code>6–8 mg/kg/dk</code> [[K7 s. 1702]]</td>
        <td>Yenidoğanda sodyum yükü kısıtlı olduğundan <code>D5 1/4 NS</code> yeğlenir; dekstroz bolus verilmez [[K7 s. 1702]]</td>
      </tr>
      <tr>
        <td>Tahmini kan hacmi (EBV)</td>
        <td>Prematüre <code>100</code>, term <code>85–90</code>, bebek <code>80</code>, erişkin <code>65–75 mL/kg</code> [[K7 s. 1703]]</td>
        <td>Hedef Hct: hasta/prematürede <code>%40</code>'a dek vs sağlıklı çocukta <code>%20–26</code> [[K7 s. 1703]]</td>
      </tr>
      <tr>
        <td>Masif kayıp ürünleri</td>
        <td>TDP / Trombosit: <code>10–15 mL/kg</code> · Trombosit / Kriyopresipitat: <code>1 Ü / 10 kg</code> [[K7 s. 1703]]</td>
        <td>Hızlı transfüzyonda hiperkalemi, hipokalsemi ve hiperglisemi yakın izlenmelidir [[K7 s. 1703]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19c_sivi_hesap', 'Canlı pediatrik 4-2-1 idame, açlık defisiti ve EBV/transfüzyon hesaplayıcısı', [
    '4-2-1 kuralıyla saatlik idame (4/2/1 mL/kg/sa) ve açlık defisitinin %50-%25-%25 saatlik yerine koyma hızı dinamik olarak hesaplanır.',
    'Sıvı yüklenmesi ven belirginleşmesi, kızarma, hipertansiyon, hiponatremi ve üst göz kapağı kıvrım kaybıyla tanınır; dekstroz bolustan kaçınılır.',
    'Prematüre 100, term 85–90 ve bebek 80 mL/kg EBV taşır; >1–2 kan hacmi kayıpta 10–15 mL/kg TDP/trombosit ve 1 Ü/10 kg kriyopresipitat verilir.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-kaudal">
  <h2>Pediatrik rejyonal anestezi, kaudal blok ve periferik teknikler</h2>
  <p class="intro">Çocuklarda rejyonal bloklar genellikle genel anesteziye eklenerek genel anestezik gereksinimini azaltır ve daha iyi postoperatif analjezi sağlar; periferik blokların çoğu anestezi altındaki çocuklarda ultrasonografi rehberliğinde güvenle yapılır [[K7 s. 1704, 1706]].</p>

  <p><strong>Kaudal epidural blok</strong> sünnet, inguinal herni onarımı, hipospadias onarımı, anal cerrahi, çarpık ayak (<em>clubfoot</em>) ve diğer göbek altı işlemler için yaygın ve etkili bir yöntemdir [[K7 s. 1704]]. Sakral hiatus çevresinde enfeksiyon, koagülopati veya anatomik anomali varlığı kontrendikedir; hasta genellikle hafif anestezi veya sedasyon altında lateral pozisyona alınır [[K7 s. 1704]]. Teknik olarak kısa eğimli <code>22 gauge</code> bir iğne kullanılır; direnç kaybı uygulanacaksa olası <strong>hava embolisi</strong> riski nedeniyle cam enjektör havayla değil <strong>salinle</strong> doldurulmalıdır [[K7 s. 1704]]. Sakrokoksigeal membranın geçildiğini gösteren karakteristik "pat" (<em>pop</em>) hissinden sonra iğnenin giriş açısı düşürülür ve <strong>dural keseye</strong> veya sakrumun ön gövdesine girmekten kaçınmak için iğne yalnızca birkaç milimetre ilerletilir [[K7 s. 1704]].</p>

  <p>İlerletme sonrası kan veya BOS aspirasyonu kontrol edilir ve lokal anestezik yavaşça verilir; <code>1:200.000</code> epinefrin içeren <code>2 mL</code>'lik test dozunun taşikardi oluşturmaması intravasküler yerleşimin dışlanmasına yardımcı olur [[K7 s. 1704–1705]]. En sık kullanılan ajanlar <strong><code>%0,125–%0,25</code> bupivakain</strong> veya miligram bazında daha düşük kardiyak toksisiteye sahip <strong><code>%0,2</code> ropivakaindir</strong>; çözeltiye epinefrin eklenmesi motor blok derecesini artırır ve klonidin de tek başına ya da kombine olarak sık kullanılır [[K7 s. 1705]]. Yatan hastalarda analjeziyi uzatmak için eklenen <strong>morfin (<code>25 mcg/kg</code>)</strong> veya <strong>hidromorfon (<code>6 mcg/kg</code>)</strong> ise <strong>gecikmiş postoperatif solunum depresyonu</strong> riskini artırır [[K7 s. 1705]]. Lokal anestezik hacmi hedeflenen dermatom düzeyine göre değişir: <strong>sakral blok için <code>0,5 mL/kg</code></strong>, <strong>orta torasik blok için <code>1,25 mL/kg</code></strong> gerekir; tek enjeksiyon genellikle <code>4–12 saat</code> etki eder ve idrar retansiyonu tek doz kaudal sonrasında sorun oluşturmaz [[K7 s. 1705]]. Uzamış blok için <code>20G</code> kaudal kateterden sürekli <code>%0,125</code> bupivakain ya da <code>%0,1</code> ropivakain (<code>0,2–0,4 mg/kg/saat</code>) veya fentanil (<code>2 mcg/mL</code>'den <code>0,6 mcg/kg/saat</code>) infüze edilebilir; nadir komplikasyonlar lokal anestezik sistemik toksisitesi (nöbet, hipotansiyon, aritmi), spinal blokaj ve solunum depresyonudur [[K7 s. 1705]].</p>

  <p><strong>Diğer santral ve periferik bloklar:</strong> Anestezi altındaki çocuklarda standart direnç kaybıyla orta hat ya da paramedyan lomber ve torasik epidural kateterler yerleştirilebilir; küçük çocuklarda kaudalden girilen kateterlerin ucu radyografik doğrulamayla torasik düzeye dek ilerletilmiştir [[K7 s. 1705]]. Abdominal duvar analjezisinde inguinal herni sonrası <strong>unilateral TAP bloğu</strong>, alt orta hat insizyonunda <strong>bilateral TAP bloğu</strong> ve üst karın orta hat insizyonlarında <strong>rektus kılıfı blokları</strong> etkilidir [[K7 s. 1705]]. Bazı merkezlerde yenidoğan ve bebeklerin göbek altı ameliyatlarında <strong>spinal anestezi</strong> kullanılır: çocuklarda sempatektomiye bağlı hipotansiyon minimaldir, spinal sonrası ayakta kolaylıkla İV damar yolu açılabilir ve genel anestezik nörotoksisitesi kaygısı arttıkça kullanımı yaygınlaşmaktadır [[K7 s. 1705–1706]].</p>

  <p>Çocukların çoğu uyanık bloklara dayanamadığından periferik sinir blokları ve kateterleri çoğunlukla anestezi altında ve ultrasonografi rehberliğinde uygulanır [[K7 s. 1704, 1706]]. Üst ekstremite cerrahisinde aksiller, supraklaviküler ve infraklaviküler brakiyal pleksus blokları öne çıkar; buna karşılık erişkinlerde anestezi altında nadir <strong>kazara intramedüller enjeksiyon</strong> bildirildiğinden, <strong>interskalen blok</strong> anestezi altındaki çocuklarda yalnızca ultrasonografi konusunda deneyimli ellerde ve başka bloğun yetersiz kalacağı üst omuz cerrahilerinde yapılmalıdır [[K7 s. 1706]]. Alt ekstremitede tek doz ya da sürekli femoral, adduktor kanal ve gluteal veya popliteal yaklaşımlı siyatik blokların yanı sıra penil, ilioinguinal, dijital, median ve oksipital gibi terminal sinir blokları kolaylıkla uygulanır [[K7 s. 1704, 1706]]. Bloklarda ultrasonografi rehberliği sinir stimülasyonundan daha sık kullanılır [[K7 s. 1704]].</p>

  ${sekil('kl19c_kaudal', 'Pediatrik kaudal anestezi anatomisi ve iğne ilerletme tekniği', [
    '22G kısa eğimli iğne ve hava embolisini önlemek için salinli direnç kaybı enjektörü kullanılır; sakrokoksigeal membran "pat" hissinden sonra açı düşürülür.',
    'Dural keseye ve sakrum ön gövdesine girmemek için membrandan sonra iğne yalnız birkaç mm ilerletilir; test dozunda (2 mL 1:200.000 epinefrin) taşikardi İV yerleşimi gösterir.',
    'Hacim sakral blokta 0,5 mL/kg, orta torasik blokta 1,25 mL/kg’dır (4–12 saat etki); tek doz kaudalde idrar retansiyonu sorun değildir.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-sedasyon">
  <h2>Ameliyathane içi ve dışı girişimlerde pediatrik sedasyon</h2>
  <p class="intro">Görüntüleme, bronkoskopi, endoskopi, kalp kateterizasyonu veya alçılama gibi cerrahi dışı işlemlerde minimal anksiyolizden derin sedasyona uzanan spektrumda aynı anestezi güvenlik standartları geçerlidir [[K7 s. 1706]].</p>

  <p>Pediatrik hastalara ameliyathane dışında ya da içinde sedasyon verilirken anesteziyologlar orta ve derin sedasyonda da genel anestezi uygulamasıyla bire bir <strong>aynı preoperatif hazırlık (örneğin açlık kuralları), değerlendirme, monitörizasyon ve postoperatif bakım standartlarına</strong> tabidir [[K7 s. 1706]]. Görüntüleme incelemeleri, bronkoskopi, gastrointestinal endoskopi, kalp kateterizasyonu, pansuman değişiklikleri, alçılama ve kemik iliği aspirasyonu gibi girişimlerde gereksinim hastaya ve işleme göre minimal anksiyolizden orta/bilinçli sedasyon ve analjeziye, derin sedasyona ve tam genel anesteziye kadar değişebilir [[K7 s. 1706]]. Orta veya derin sedasyon sırasında en sık karşılaşılan komplikasyonlar <strong>hava yolu obstrüksiyonu ile hipoventilasyondur</strong>; derin sedasyon ve genel anestezide bunlara kardiyovasküler depresyon riski eklenir ve birden fazla sedatif kombine edildiğinde sinerjistik solunum–dolaşım depresyonu yüzünden dozlar azaltılmalıdır [[K7 s. 1706–1707]]. Tüm ajanlarda ek oksijen desteği verilmesi ile hava yolu, ventilasyon ve yaşamsal bulguların yakından izlenmesi zorunludur [[K7 s. 1707]].</p>

  <table class="tablo kl19c-tablo">
    <thead>
      <tr>
        <th>Sedatif ajan</th>
        <th>Uygulama yolu ve dozu</th>
        <th>Etkinlik ve güvenlik uyarısı</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Kloral hidrat</td>
        <td>Oral veya rektal <code>25–100 mg/kg</code> (tarihsel ajan) [[K7 s. 1707]]</td>
        <td><code>60 dk</code>'ya uzayan yavaş başlangıç, <code>8–11 saat</code> yarı ömürle uzamış somnolans ve orta sedasyon dozlarında <strong>kardiyak aritmi eğilimi</strong> nedeniyle kötü bir seçimdir [[K7 s. 1707]]</td>
      </tr>
      <tr>
        <td>Midazolam</td>
        <td>Oral <code>0,5 mg/kg</code> veya İV <code>0,1–0,15 mg/kg</code> [[K7 s. 1707]]</td>
        <td>Etkisi <strong>flumazenil</strong> ile hızla geri döndürülür; çoklu ilaç kombinasyonunda sinerjistik solunum ve KV depresyon yüzünden dozlar azaltılmalıdır [[K7 s. 1707]]</td>
      </tr>
      <tr>
        <td>Propofol</td>
        <td>İV titrasyon veya TCI (<em>Diprifusor</em>) infüzyon [[K7 s. 1707]]</td>
        <td>Açık ara en yararlı ajandır ancak pediatrik YBÜ sedasyonu ve genel anestezi eğitimsiz kişiler için onaylı değildir; yüksek dozda LMA iyi tolere edilir, O2 + yakın izlem şarttır [[K7 s. 1707]]</td>
      </tr>
      <tr>
        <td>Deksmedetomidin</td>
        <td>İntranazal uygulama (İV damar yolu gerektirmeden) [[K7 s. 1707]]</td>
        <td>Özellikle görüntüleme incelemeleri için İV yolu olmayan veya gerekmeyen süt çocuklarında yararlıdır [[K7 s. 1707]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19c_sedasyon', 'Ameliyathane içi ve dışı girişimler için pediatrik sedasyon yönetimi', [
    'Orta/derin sedasyonda açlık, değerlendirme, monitörizasyon ve postop bakım standartları genel anesteziyle aynıdır; en sık sorun hava yolu obstrüksiyonu ve hipoventilasyondur.',
    'Kloral hidrat (8–11 sa yarı ömür, aritmi) kötü bir seçimdir; midazolam flumazenille döner, propofol TCI (Diprifusor) yalnız eğitimli ekipçe O2 ve solunum izlemiyle verilir.',
    'İntranazal deksmedetomidin İV erişimi bulunmayan süt çocuklarının görüntüleme sedasyonunda etkilidir.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-laringospazm">
  <h2>Uyanma, ekstübasyon zamanlaması ve laringospazm algoritması</h2>
  <p class="intro">Çocuklar anestezi sonrası iki sık komplikasyona, laringospazm ve entübasyon sonrası krupa özellikle yatkındır; postoperatif ağrı da erişkindeki gibi yakın izlem ister [[K7 s. 1707]].</p>

  <p>Genel anestezi sonrasında çocukların nerede ekstübe edileceği merkeze göre değişir: bazı pediatrik hastanelerde tüm çocuklar ETT ya da LMA yerindeyken derlenme ünitesine (PACU) çıkarılıp belirlenmiş kriterleri karşılayınca PACU hemşiresi tarafından ekstübe edilirken, diğer merkezlerde hemen tüm çocuklar ameliyathanede ekstübe edilir ve her iki protokolde de yüksek güvenlik bildirilmektedir [[K7 s. 1707]].</p>

  <p><strong>Laringospazm</strong>, <strong>superior laringeal sinirin</strong> uyarılmasına bağlı larenks kaslarının güçlü ve istemsiz spazmıdır; endotrakeal tüp yokken indüksiyonda, uyanmada veya aradaki herhangi bir aşamada ortaya çıkabilir (tüp yerindeyken oluşsa da fark edilmez) [[K7 s. 1708]]. Küçük çocuklarda erişkinlerden belirgin daha sıktır (<strong>yaklaşık <code>1:50</code> anestezi</strong>) ve en sık <strong><code>1–3 aylık</code> bebeklerde</strong> görülür; yakın dönemde geçirilmiş ÜSYE veya <strong>pasif tütün dumanına maruz kalma</strong> riski belirgin artırır [[K7 s. 1708]].</p>

  <p>Laringospazmdan korunmak için hasta ya <strong>tam uyanıkken</strong> (gözlerini açtığında) ya da <strong>derin anestezi altındayken</strong> (spontan soluyor ancak yutkunmuyor ve öksürmüyorken) ekstübe edilmelidir; bu iki uç yaklaşımın birbirine üstünlüğünü gösteren kesin kanıt yoksa da ikisinin arasındaki <strong>hafif düzlemde ekstübasyonun daha tehlikeli</strong> olduğu genel kabul görür [[K7 s. 1708]]. Laringospazm genellikle hemen ekstübasyon sonrası gelişse de derlenme odasında uyanan çocuğun faringeal sekresyonlarıyla boğulmasıyla da gelişebilir; bu yüzden somnolan tüm pediatrik hastalar oral sekresyonların vokal kordlardan uzağa akması için <strong>lateral pozisyonda</strong> izlenmeli ve çocuk uyanırken ebeveynlerin yatak başında olması kaygısını azaltabilir [[K7 s. 1708]].</p>

  <div class="card">
    <p><strong>Laringospazmın basamaklı acil tedavi protokolü:</strong></p>
    <ul>
      <li><strong>1. Basamak (Mekanik açma):</strong> Nazik pozitif basınçlı ventilasyon ve çenenin öne itilmesi (<em>jaw thrust</em>) uygulanır [[K7 s. 1708]].</li>
      <li><strong>2. Basamak (Farmakolojik derinleştirme):</strong> İV propofol ile anestezinin derinleştirilmesi veya İV lidokain (<code>1–1,5 mg/kg</code>) verilmesi [[K7 s. 1708]].</li>
      <li><strong>3. Basamak (Kas gevşetici ile kırma):</strong> İV süksinilkolin (<code>0,5–1 mg/kg</code>) veya İV rokuronyum (<code>0,4 mg/kg</code>) ile paralizi ve kontrollü ventilasyon; İV erişim yoksa ve konservatif önlemler başarısızsa atropin eşliğinde İM süksinilkolin (<code>4–6 mg/kg</code>) uygulanır [[K7 s. 1708]].</li>
    </ul>
  </div>

  ${sekil('kl19c_laringospazm', 'Laringospazm önleme ve adım adım acil tedavi algoritması', [
    'Superior laringeal sinir uyarısıyla ~1:50 anestezide (en sık 1–3 ay; ÜSYE ve pasif sigara dumanı↑) görülür; ekstübasyon tam uyanık ya da derin planda yapılmalıdır.',
    'Tedavi: Nazik PBV + çene öne itme → İV propofol / İV lidokain (1–1,5 mg/kg) → İV süksinilkolin (0,5–1 mg/kg) veya rokuronyum (0,4 mg/kg).',
    'İV yol yoksa atropinle İM süksinilkolin (4–6 mg/kg) seçilir; PACU’da somnolan çocuk sekresyon drenajı için lateral yatırılır.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-krup-agri">
  <h2>Entübasyon sonrası krup ve postoperatif ağrı yönetimi</h2>
  <p class="intro">Krikoid kıkırdak düzeyindeki mukoza ödemi ekstübasyon sonrası ilk 3 saatte krup tablosu yaratabilir; postoperatif analjezide ise multimodal rejyonal–nonopioid yaklaşımlar ve yaşa uygun HKA protokolleri opioid yükünü azaltır [[K7 s. 1708–1709]].</p>

  <p><strong>Entübasyon sonrası krup</strong> glottik veya trakeal ödemden kaynaklanır ve pediatrik hava yolunun en dar noktası <strong>krikoid kıkırdak</strong> olduğundan en sık burada gelişir [[K7 s. 1708]]. <code>10–25 cm H2O</code> basınçta hafif hava kaçağı veren uygun boyutlu bir ETT kullanıldığında krup riski belirgin düşüktür; buna karşılık <strong><code>1–4 yaş</code> erken çocukluk</strong>, tekrarlayan entübasyon girişimleri, aşırı büyük ETT, uzun süren cerrahi, baş–boyun girişimleri ve tüpün yerindeyken aşırı hareket etmesi (öksürme veya hasta başının çevrilmesi) riski artırır [[K7 s. 1708–1709]]. Krup tablosu laringospazmdan daha geç ortaya çıkar ancak hemen her zaman <strong>ekstübasyondan sonraki <code>3 saat</code> içinde</strong> belirir [[K7 s. 1709]]. Önlemede <strong>İV deksametazon (<code>0,25–0,5 mg/kg</code>)</strong> ödem gelişimini azaltabilirken, yerleşmiş semptomların tedavisinde <strong>nebülize rasemik epinefrin inhalasyonu</strong> (<code>2,5 mL</code> serum fizyolojik içinde <code>%2,25</code>'lik çözeltiden <code>0,25–0,5 mL</code>) genellikle etkilidir [[K7 s. 1709]].</p>

  <p><strong>Postoperatif ağrı yönetimi:</strong> Pediatrik ağrının etkin kontrolünde rejyonal blok ve kateter tekniklerinin kullanımı hızla artmıştır [[K7 s. 1709]]. Sık kullanılan parenteral opioidler <strong>fentanil (<code>1–2 mcg/kg</code>)</strong>, <strong>morfin (<code>0,05–0,1 mg/kg</code>)</strong> ve <strong>hidromorfon (<code>15 mcg/kg</code>)</strong> olup, <strong>ketorolak (<code>0,5–0,75 mg/kg</code>)</strong>, <strong>İV deksmedetomidin</strong> ve oral, rektal veya İV <strong>asetaminofen</strong> içeren multimodal rejimler opioid gereksinimini belirgin azaltır (asetaminofen ketorolaka iyi bir alternatiftir) [[K7 s. 1709]].</p>

  <p>Olgunluk düzeyine ve ameliyat öncesi eğitime bağlı olarak <strong><code>5 yaş</code> kadar küçük çocuklarda bile hasta kontrollü analjezi (HKA / PCA)</strong> başarıyla kullanılabilir [[K7 s. 1709]]. HKA'da <code>10 dakikalık</code> kilitlenme aralığıyla önerilen istek dozu morfin için <code>20 mcg/kg</code>, hidromorfon için <code>5 mcg/kg</code>'dır; erişkinlerde olduğu gibi bazal sürekli infüzyon eklemek (morfin <code>0–12 mcg/kg/saat</code>, hidromorfon <code>0–3 mcg/kg/saat</code>) solunum depresyonu riskini artırır ve morfin subkutan yoldan da uygulanabilir [[K7 s. 1709]]. Hemşire kontrollü ve ebeveyn kontrollü analjezi ise tartışmalı kalmakla birlikte klinik pratikte yaygın kullanılan seçeneklerdir [[K7 s. 1709]]. Sürekli epidural analjezide ise genellikle <code>%0,1–%0,125</code> bupivakain veya <code>%0,1–%0,2</code> ropivakain solüsyonlarına <code>2–2,5 mcg/mL</code> fentanil (ya da eşdeğer morfin/hidromorfon) eklenir ve kateter yeri ile hasta ağırlığına göre <code>0,1–0,4 mL/kg/saat</code> hızında infüze edilir; sürekli periferik sinir bloğu infüzyonları ise erişkinlere göre daha seyrek uygulanır [[K7 s. 1709]].</p>

  <table class="tablo kl19c-tablo">
    <thead>
      <tr>
        <th>Derlenme / Ağrı alanı</th>
        <th>Uygulanan ajan veya protokol</th>
        <th>Zamanlama ve kritik güvenlik notu</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Entübasyon sonrası krup</td>
        <td>Önleme: İV deksametazon <code>0,25–0,5 mg/kg</code> · Tedavi: nebülize rasemik epinefrin (<code>2,5 mL</code> SF içinde <code>0,25–0,5 mL %2,25</code>) [[K7 s. 1709]]</td>
        <td>Krikoid kıkırdak ödemine bağlıdır; <code>1–4 yaşta</code> ve <code>10–25 cm H2O</code>'da kaçak yoksa sıktır; hemen her zaman ekstübasyon sonrası <code>≤3 saatte</code> çıkar [[K7 s. 1708–1709]]</td>
      </tr>
      <tr>
        <td>Multimodal ve HKA analjezisi</td>
        <td>Fentanil <code>1–2 mcg/kg</code>, morfin <code>0,05–0,1 mg/kg</code>, hidromorfon <code>15 mcg/kg</code> · Ketorolak <code>0,5–0,75 mg/kg</code> + deksmedetomidin + asetaminofen [[K7 s. 1709]]</td>
        <td><code>≥5 yaşta</code> HKA (10 dk kilit: morfin <code>20 mcg/kg</code>, hidromorfon <code>5 mcg/kg</code>); sürekli infüzyon solunum depresyonunu artırır [[K7 s. 1709]]</td>
      </tr>
      <tr>
        <td>Sürekli epidural infüzyon</td>
        <td><code>%0,1–0,125</code> bupivakain veya <code>%0,1–0,2</code> ropivakain + <code>2–2,5 mcg/mL</code> fentanil (<code>0,1–0,4 mL/kg/saat</code>) [[K7 s. 1709]]</td>
        <td>Kateter düzeyi ve hasta büyüklüğüne göre ayarlanır; sürekli periferik sinir bloğu kateterleri çocuklarda erişkinden daha seyrektir [[K7 s. 1709]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19c_krup_agri', 'Entübasyon sonrası krup tedavisi ve pediatrik multimodal ağrı protokolleri', [
    'Postintübasyon krup (1–4 yaş, büyük ETT/tekrar girişim/baş hareketi) ekstübasyon sonrası 3 saat içinde çıkar; önlemede İV deksametazon 0,25–0,5 mg/kg, tedavide nebülize rasemik epinefrin kullanılır.',
    'Multimodal analjezi: ketorolak (0,5–0,75 mg/kg), asetaminofen (PO/rektal/İV) ve İV deksmedetomidin opioid ihtiyacını düşürür; 5 yaştan itibaren HKA uygulanabilir.',
    'HKA (10 dk kilit): morfin 20 mcg/kg veya hidromorfon 5 mcg/kg (bazal infüzyon solunum depresyonunu artırır); epidural infüzyon %0,1–0,125 bupivakain/%0,1–0,2 ropivakain + fentanil 0,1–0,4 mL/kg/sa.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">K7 Bölüm 42'deki pediatrik sıvı–transfüzyon, kaudal/rejyonal anestezi, sedasyon, laringospazm ve krup/ağrı protokollerine yönelik 3 adet beşli D/Y sorusu.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19c-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19c-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl19c-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <p><strong>Senaryo.</strong> 4 saatlik açlık sonrası elektif hipospadias onarımı için alınan 5 kg ağırlığındaki 3 aylık erkek bebekte sevofluran indüksiyonu sonrası İV kateter yerleştiriliyor ve cerrahi sonrası analjezi için kaudal blok planlanıyor. Ameliyat sonunda ekstübasyonun hemen ardından inspiratuvar stridor, tam hava yolu obstrüksiyonu ve oksijen desatürasyonu gelişiyor.</p>
    <p><strong>Soru.</strong> Bu 5 kg'lık bebekte ilk 3 saatlik perioperatif sıvı planını (idame + açlık açığı), 3. aydaki fizyolojik hematokrit/Hb durumunu, güvenli kaudal blok tekniğini ve ekstübasyon sonrası gelişen laringospazmın basamaklı tedavisini açıklayınız.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>4-2-1 idame ve açlık açığı hesabı:</strong> 5 kg bebekte saatlik idame 5 × 4 = 20 mL/saat, 4 saatlik açlık açığı ise 20 × 4 = 80 mL'dir [[K7 s. 1702]]. Açık %50–%25–%25 kuralıyla yerine konarak 1. saatte 80/2 + 20 = 60 mL, 2. ve 3. saatlerde 80/4 + 20 = 40 mL verilir; hiperglisemiyi önlemek için dekstroz bolus verilmez, açık için laktatlı Ringer veya 1/2 NS, idamede D5 1/2 NS + 20 mEq/L KCl seçilir (yenidoğanda sınırlı sodyum toleransı nedeniyle D5 1/4 NS) [[K7 s. 1702–1703]].</li>
    <li><strong>3. ay hematokrit ve kan hacmi fizyolojisi:</strong> Süt çocuğunda EBV 80 mL/kg (400 mL)'dir [[K7 s. 1703]]. Sağlıklı term yenidoğanda %55 olan hematokrit fizyolojik olarak 3. ayda %30'a dek düşer ve %75 HbF oranı 6. ayda ~%100 HbA'ya dönerken Hct %35'e yükselir; bebekler dehidratasyona taşikardi olmadan hipotansiyonla yanıt verir [[K7 s. 1702–1703]].</li>
    <li><strong>Güvenli kaudal blok:</strong> Kısa eğimli 22G iğne ve hava embolisini önlemek için salin dolu enjektörle sakrokoksigeal membrandan "pat" hissi alındıktan sonra açı düşürülüp yalnızca birkaç mm ilerletilir; kan/BOS aspirasyonu ardından 1:200.000 epinefrinli 2 mL test dozunda taşikardi olmaması İV yerleşimi dışlamaya yardım eder; sakral/subumbilikal işlem için 0,5 mL/kg (%0,125–0,25 bupivakain veya %0,2 ropivakain) yavaşça enjekte edilir (tek dozda idrar retansiyonu sorun değildir) [[K7 s. 1704–1705]].</li>
    <li><strong>Ekstübasyon sonrası laringospazm tedavisi:</strong> En sık 1–3 aylık bebeklerde görülür; derhal nazik PBV + çene öne itme (jaw thrust) uygulanır, yanıt yoksa İV propofol veya İV lidokain (1–1,5 mg/kg) ile derinleştirilir ve çözülmezse İV süksinilkolin (0,5–1 mg/kg) veya rokuronyum (0,4 mg/kg) ile kontrollü ventilasyona geçilir (İV yol yoksa atropinle İM süksinilkolin 4–6 mg/kg) [[K7 s. 1708]].</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Sözlü sınavda 80 mL açığın 60–40–40 mL saatlik dağılımını, sakrokoksigeal membran sonrası iğne açısının neden düşürüldüğünü ve laringospazmın 3 basamaklı tedavisini net sayınız.</div>
  <div class="note plain"><b>Ek sorular.</b> Sınav yöneticisi ekstübasyondan 2 saat sonra stridor gelişirse tanının ne olacağını (entübasyon sonrası krup, ≤3 saat içinde) ve tedavisini (İV deksametazon 0,25–0,5 mg/kg + nebülize rasemik epinefrin) sorabilir.</div>
</section>

<section class="wrap blk ders-sec" id="kl19c-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Pediatrik idame <strong>4-2-1 kuralıyla</strong> hesaplanır (<code>≤8 yaş 6 mg/kg/dk</code> glukoz; yenidoğanda <code>D5 1/4 NS</code>); 4 saatlik açlık açığı <code>%50–%25–%25</code> dağıtılır ve dekstroz bolus verilmez; sıvı yüklenmesi göz kapağı kıvrım kaybı ve hiponatremi yapar [[K7 s. 1702]].</li>
    <li>Kan hacmi prematürede <code>100</code>, termde <code>85–90</code>, bebekte <code>80 mL/kg</code>'dır; 3. ayda fizyolojik Hct <code>%30</code>'a iner; masif kayıpta <code>10–15 mL/kg</code> TDP/trombosit ve <code>1 Ü/10 kg</code> kriyopresipitat verilir (hızlı transfüzyonda hiperkalemi/hipokalsemi) [[K7 s. 1703]].</li>
    <li>Kaudalde <code>22G</code> kısa eğimli iğne + salinli enjektörle "pat" sonrası açı düşürülür (dural keseden kaçın!); sakral <code>0,5 mL/kg</code> → orta torasik <code>1,25 mL/kg</code> <code>%0,125–0,25</code> bupivakain veya <code>%0,2</code> ropivakain; anestezi altında interskalen blok deneyim ve dar endikasyon ister [[K7 s. 1704–1706]].</li>
    <li>Sedasyonda genel anestezi standartları geçerlidir; kloral hidrat (aritmi, 8–11 sa) kötü seçimdir, midazolam flumazenille döner, propofol eğitimli ekipçe yakın izlemle verilir ve İN deksmedetomidin görüntülemede etkilidir [[K7 s. 1706–1707]].</li>
    <li>Laringospazm (<code>1:50</code>, en sık <code>1–3 ay</code>) tam uyanık/derin ekstübasyonla önlenir ve PBV + jaw thrust → propofol/lidokain → İV süksinilkolin <code>0,5–1 mg/kg</code> ile tedavi edilir; krup <code>≤3 saatte</code> çıkar ve <strong>deksametazon + nebülize rasemik epinefrin</strong> ile yönetilir [[K7 s. 1708–1709]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="19c"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/19b">← Önceki: Pediatrik risk, preoperatif hazırlık, indüksiyon ve hava yolu</a>
    <a href="#/dersler/klinik/19d">Sonraki: Yenidoğan cerrahi acilleri (CDH, TEF, pilor) ve özel pediatrik durumlar →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl19c-1'] = soru(
    1,
    'Pediatrik perioperatif sıvı tedavisi, kan hacmi ve transfüzyon ilkeleri hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 42 · Pediatrik anestezi',
    [
      {
        t: '4 saat boyunca sıvı almamış 5 kg ağırlığındaki bir süt çocuğunda 4:2:1 kuralına göre 80 mL açlık açığı birikmiştir ve ilk saatte yarısı idameye eklenerek toplam 60 mL verilir.',
        d: true,
        n: 'Doğru. 5 kg × 4 mL/kg/sa × 4 sa = 80 mL açık oluşur; ilk saatte yarısı (40 mL) ile saatlik idame (20 mL) toplanarak 60 mL, 2. ve 3. saatlerde ise 40’ar mL verilir [[K7 s. 1702]].'
      },
      {
        t: 'Süt çocukları dehidratasyona erişkinler gibi ilk olarak belirgin taşikardiyle yanıt verir, kan basıncı ise çok geç evrede düşer.',
        d: false,
        n: 'Yanlış. Erişkinlerin aksine süt çocukları dehidratasyona kalp hızında artış olmaksızın kan basıncında düşüşle yanıt verir [[K7 s. 1702]].'
      },
      {
        t: 'Yenidoğanların sodyum yükünü atma kapasitesi sınırlı olduğundan idame tedavisinde D5 1/4 NS çözeltisi D5 1/2 NS’ye göre daha uygun olabilir.',
        d: true,
        n: 'Doğru. Yenidoğanlarda sınırlı sodyum işleme kapasitesi nedeniyle D5 1/4 NS idamede daha uygun görülür [[K7 s. 1702]].'
      },
      {
        t: 'Sağlıklı zamanında doğmuş bir bebekte doğumda %55 olan hematokrit değeri 3. ayda fizyolojik olarak yaklaşık %30’a düşer.',
        d: true,
        n: 'Doğru. Term yenidoğandaki %55 hematokrit 3. ayda %30’a geriler ve 6. ayda %35’e yükselir; aynı süreçte HbF yerini HbA’ya bırakır [[K7 s. 1703]].'
      },
      {
        t: 'Bir pediatrik hastada 10 kg ağırlık başına verilen 1 ünite trombosit, trombosit sayısını yaklaşık 5.000/µL artırır.',
        d: false,
        n: 'Yanlış. Her 10 kg ağırlık başına 1 ünite trombosit, trombosit sayısını yaklaşık 50.000/µL artırır; kriyopresipitat dozu da 1 ünite/10 kg’dır [[K7 s. 1703]].'
      }
    ]
  );

  VERI.sorular['kl19c-2'] = soru(
    2,
    'Pediatrik kaudal anestezi, rejyonal bloklar ve ameliyat dışı sedasyon hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 42 · Pediatrik anestezi',
    [
      {
        t: 'Tek doz kaudal anestezi sonrasında idrar retansiyonu hemen tüm çocuklarda rutin üriner kateterizasyon gerektiren bir sorundur.',
        d: false,
        n: 'Yanlış. K7’ye göre tek doz kaudal anestezi sonrasında idrar retansiyonu bir sorun oluşturmaz [[K7 s. 1705]].'
      },
      {
        t: 'Pediatrik kaudal blokta direnç kaybı tekniği kullanılacaksa hava embolisi riskini önlemek için cam enjektör hava yerine salinle doldurulmalıdır.',
        d: true,
        n: 'Doğru. Hava embolisi olasılığı nedeniyle direnç kaybında hava değil salin kullanılır; sakrokoksigeal membrandan sonra iğne açısı düşürülüp birkaç mm ilerletilir [[K7 s. 1704]].'
      },
      {
        t: 'Kaudal lokal anestezik çözeltisine 25 mcg/kg morfin eklenmesi yatan hastalarda analjeziyi uzatır ve gecikmiş solunum depresyonu riskini artırmaz.',
        d: false,
        n: 'Yanlış. Morfin (25 mcg/kg) veya hidromorfon (6 mcg/kg) analjezi süresini uzatır ancak gecikmiş postoperatif solunum depresyonu riskini artırır [[K7 s. 1705]].'
      },
      {
        t: 'Anestezi altındaki çocuklarda nadir intramedüller enjeksiyon riski nedeniyle interskalen blok rutin ilk seçenek olarak aksiller bloğun önünde yer alır.',
        d: false,
        n: 'Yanlış. Aksiller, supraklaviküler ve infraklaviküler bloklar önerilir; interskalen blok ise erişkinde bildirilen nadir intramedüller enjeksiyon nedeniyle yalnız deneyimli USG kullanıcılarınca ve üst omuz gibi zorunlu durumlarda yapılmalıdır [[K7 s. 1706]].'
      },
      {
        t: 'Kloral hidrat 8–11 saatlik uzun yarı ömrü ve orta sedasyon dozlarında aritmi yapma eğilimi nedeniyle pediatrik sedasyonda iyi bir seçim değildir.',
        d: true,
        n: 'Doğru. Kloral hidrat yavaş başlar (≤60 dk), uzun somnolans yapar ve yüksek dozlarda kardiyak aritmi eğilimi taşır [[K7 s. 1707]].'
      }
    ]
  );

  VERI.sorular['kl19c-3'] = soru(
    3,
    'Pediatrik laringospazm, entübasyon sonrası krup ve postoperatif ağrı yönetimiyle ilgili aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 42 · Pediatrik anestezi',
    [
      {
        t: 'Derin anestezi altında veya tam uyanık ekstübasyon arasındaki hafif anestezi evresinde ekstübasyon laringospazm açısından en güvenli dönemdir.',
        d: false,
        n: 'Yanlış. Tam uyanık ve derin plan arasındaki ara/hafif anestezi düzleminde ekstübasyon genel kabule göre daha tehlikelidir [[K7 s. 1708]].'
      },
      {
        t: 'Laringospazm yaklaşık her 50 pediatrik anestezinin 1’inde gelişir ve en sık 1–3 aylık bebeklerde görülür.',
        d: true,
        n: 'Doğru. Laringospazm superior laringeal sinir uyarısıyla ~1:50 sıklıkta ve en çok 1–3 aylık bebeklerde ortaya çıkar [[K7 s. 1708]].'
      },
      {
        t: 'Hasta kontrollü analjezi (HKA) çocuklarda ancak 12 yaşın üzerinde güvenli olduğundan küçük çocuklarda yalnız sürekli opioid infüzyonu seçilmelidir.',
        d: false,
        n: 'Yanlış. HKA uygun olgunluk ve eğitimle 5 yaş kadar küçük çocuklarda bile başarıyla kullanılabilir; sürekli infüzyon ise solunum depresyonu riskini artırır [[K7 s. 1709]].'
      },
      {
        t: 'İntravenöz erişimi bulunmayan ve konservatif önlemlerle çözülmeyen laringospazmda atropin eşliğinde 4–6 mg/kg intramüsküler süksinilkolin uygulanabilir.',
        d: true,
        n: 'Doğru. İV erişim yoksa atropinle İM süksinilkolin (4–6 mg/kg) kabul edilen kurtarma seçeneğidir [[K7 s. 1708]].'
      },
      {
        t: 'Entübasyon sonrası krup laringospazmdan daha geç ortaya çıkar ancak hemen her zaman ekstübasyondan sonraki 3 saat içinde gelişir.',
        d: true,
        n: 'Doğru. Krup genellikle 1–4 yaşta krikoid ödemle ekstübasyon sonrası ilk 3 saat içinde belirir; İV deksametazon ve nebülize rasemik epinefrinle yönetilir [[K7 s. 1708–1709]].'
      }
    ]
  );
})();
