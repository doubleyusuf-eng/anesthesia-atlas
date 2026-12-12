VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const K8A = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl33c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['olum', 'Maternal mortalite'],
    ['htn', 'Hipertansif bozukluklar'],
    ['trombosit', 'Trombositopeni'],
    ['vwd', 'vWD ve trombofili'],
    ['heparin', 'Antikoagülasyon'],
    ['solunum', 'Obezite ve akciğer'],
    ['kalp', 'Kalp hastalığı'],
    ['ppkmp', 'PPKMP'],
    ['noro', 'Nöroloji ve opioid'],
    ['makat', 'Makat ve versiyon'],
    ['acil', 'Obstetrik aciller'],
    ['cerrahi', 'Obstetrik dışı cerrahi'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/33c'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 33 · Ders 33c · Miller ek',
    baslik: 'Gebelikte nadir komorbiditeler, koagülopatiler, kalp hastalığı ve peripartum kardiyomiyopati (PPKMP)',
    lede: `Eşlik eden hastalığı olan gebede iki soru planı belirler: nöroaksiyel blok güvenli mi ve dolaşım doğumun yükünü kaldırır mı? ${K8('469–471')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl33c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl33c-olum">
  <h2>Anneler neden ölüyor?</h2>
  <p class="intro">Miller’ın aktardığı dönemde dünyada kanama, hipertansif bozukluklar ve sepsis öndedir. ${K8(472)} ABD’de 2006–2010 döneminde kalp ve damar hastalıkları ilk sıradaydı. ${K8(472)} K7’nin verileri <a href="#/dersler/klinik/18a">Ders 18a</a>’dadır.</p>
  ${sekil('olum', 'ABD’de gebelikle ilgili ölümlerin nedenleri, 2006–2010', `Paylar kitaptaki sayılardır; listelenmeyen nedenler gösterilmez. ${K8(472)}`)}
  <ul>
    <li><b>Dünya:</b> 2015’te yaklaşık 303.000 anne öldü; yaklaşık %99’u gelişmekte olan bölgelerdeydi. ${K8(472)} Birçok ölüm sayılamadığından ölçüm zordur. ${K8(472)}</li>
    <li><b>ABD:</b> İncelenen dönemde dünyada oran düşerken ABD’de yükseldi. ${K8(472)} Nedeni tam bilinmiyor; ileri anne yaşı, obezite, sezaryen ve gebelik öncesi hastalıklar olası etkenlerdir. ${K8(472)} Risk bu seride Hispanik olmayan Siyah kadınlarda en yüksekti. ${K8(472)}</li>
    <li><b>Zaman içindeki değişim (ABD):</b> Kanama, hipertansif hastalık, emboli ve anestezi komplikasyonuna bağlı ölümler azaldı. ${K8(472)} Kardiyovasküler hastalık ve enfeksiyona bağlı ölümler arttı. ${K8(472)}</li>
    <li><b>İngiltere, 2014–2016:</b> Ölümlerin %57’si dolaylı nedenlidir; en büyük tek neden kalp hastalığıdır. ${K8(472)} Doğrudan ölümlerde tromboembolizm, obstetrik kanama ve intihar öndedir. ${K8(472)} Beyaz kadınlara göre ölüm Asyalı kadınlarda iki, Siyah kadınlarda beş kattır. ${K8(472)} Sepsis hem burada hem ABD’de önde gelen nedenlerdendir. ${K8(472)}</li>
    <li><b>Güvenlik paketleri:</b> Postpartum kanama, venöz tromboembolizm ve şiddetli hipertansiyon için hazırlanmıştır. ${K8(472)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33c-htn">
  <h2>Hipertansif bozukluklar: tanıyı yeniden oku</h2>
  <p class="intro">Preeklampsi tanısı artık proteinürisiz de konur. ${K8(469)} Yeni hipertansiyona tek bir şiddetli özelliğin eşlik etmesi yeterlidir. ${K8(469)} Patofizyoloji, magnezyum ve anestezi planı <a href="#/dersler/klinik/18d">Ders 18d</a>’dedir.</p>
  ${sekil('tani', '20. haftadan sonra hipertansiyon: hangi tanı?', `Önceden normotansif gebede doğrulanmış ölçümler varsayılır. Eşitlikler için aşağıdaki güncel eşiklere bakın. ${K8(469)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Terim</th><th scope="col">Ölçüt</th></tr></thead>
    <tbody>
      <tr><td>Gestasyonel hipertansiyon</td><td>Önceden normotansif gebede, 20. haftadan sonra SKB &gt;140 ya da DKB &gt;90 mm Hg; proteinüri ve şiddetli özellik yok. ${K8(469)}</td></tr>
      <tr><td>Preeklampsi</td><td>Aynı basınç ölçütü + 24 saatte &gt;300 mg protein ya da protein/kreatinin ≥0,3. Proteinüri yoksa yeni hipertansiyon + bir şiddetli özellik. ${K8(469)}</td></tr>
      <tr><td>Şiddetli hipertansiyon (Miller’ın tanı ölçütü)</td><td>Yatak istirahatinde, en az 4 saat arayla iki kez SKB ≥160 ya da DKB ≥110 mm Hg. ${K8(469)}</td></tr>
      <tr><td>Şiddetli organ bulgusu</td><td>Trombosit &lt;100.000/µL; karaciğer enzimleri normalin iki katı, sağ üst kadran ağrısı; kreatinin &gt;1,1 mg/dL ya da başka böbrek hastalığı yokken iki katına çıkması; pulmoner ödem; yeni serebral ya da görsel bozukluk. ${K8(469)}</td></tr>
      <tr><td>HELLP</td><td>Hemoliz + yüksek karaciğer enzimi + düşük trombosit. ${K8(469)}</td></tr>
      <tr><td>Eklampsi</td><td>Preeklampsi + nöbet. ${K8(469)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas notu.</b> Tablo Miller’ın baskısını, seçici güncel eşikleri kullanır (SKB ≥140 veya DKB ≥90 mm Hg, proteinüri ≥300 mg/24 saat). Kalıcı SKB ≥160 veya DKB ≥110 mm Hg acil tedavi gerektirir, dört saat beklenmez.</div>
  <p>2013’te iki ölçüt şiddet tanımından çıktı: masif proteinüri (&gt;5 g/24 saat) ve fetal büyüme kısıtlaması. “Hafif preeklampsi” terimi de bırakıldı. ${K8(469)} Kronik hipertansiyona sonradan preeklampsi eklenebilir. ${K8(469)}</p>
  <ul>
    <li><b>Sıklık:</b> Hipertansif bozukluklar gebeliklerin %5–10’unda, preeklampsi %3’ünde görülür. ${K8(469)} Dünya Sağlık Örgütüne göre hipertansif bozukluklar anne ölümünün ikinci en sık nedenidir (%14). ${K8(469)}</li>
    <li><b>Eğilim:</b> Anne yaşı ve obeziteyle preeklampsi artıyor olabilir. ${K8(469)} Doğum öncesi bakım ve profilaktik magnezyum ise eklampsi riskini azaltmıştır. ${K8(469)}</li>
    <li><b>Neden:</b> Preeklampsinin nedeni bilinmiyor. ${K8(469)} Plasental yetmezliğin sFlt gibi antianjiyojenik faktörlerle yaygın endotel disfonksiyonu yaptığı düşünülür. ${K8(469)} Fetal genetik ve çevresel etkenler rol oynayabilir. ${K8(469)}</li>
    <li><b>Tehlike:</b> Serebral kanama, pulmoner ödem, koagülopati. ${K8(469)} Kafa içi kanamayı önlemek için Miller IV labetalol, IV hidralazin veya oral nifedipini sıralar. ${K8(469)}</li>
    <li><b>Anestezide dikkat:</b> Hava yolu ödemi entübasyonu zorlaştırır; magnezyum kullanımı sonrası atoni daha sık görülür. ${K8(469)} Metilergonovin hipertansif kriz yapabilir. ${K8(469)} Katekolamin duyarlılığı nedeniyle adrenerjik ilaçları dikkatle verin. ${K8(469)}</li>
    <li><b>Nöroaksiyel blok:</b> Hem blok öncesinde hem kateter çekilmeden önce trombosit bakın. ${K8(469)} Koagülopati kontrendikasyondur. ${K8(469)} Hipotansiyon kaygısına karşın spinal anestezi preeklampside güvenlidir. ${K8(469)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33c-trombosit">
  <h2>Trombositopeni: epidural için sayı kaç olmalı?</h2>
  <p class="intro">Evrensel olarak güvenli kabul edilen bir trombosit sayısı yoktur. ${K8(470)} Çoğu anestezist 100.000/mm³ üzerini güvenli bulur; yeni yayınlar daha düşük eşiklerin de güvenli olabileceğini söyler. ${K8(470)}</p>
  ${sekil('trombosit', 'Trombosit sayısı ve epidural hematom riskinin üst sınırı', `Sütunlar gözlenen hematom oranı değil, %95 güven aralığının üst sınırıdır. ${K8(470)}`)}
  <p>Veri, trombositi 100.000/mm³’ün altında olan 1524 gebeden gelir (sistematik inceleme ve 14 kurumun retrospektif olguları). ${K8(470)} Cerrahi dekompresyon gerektiren hiçbir epidural hematom saptanmamıştır. ${K8(470)} Düşük sayılarda üst sınırın yüksek oluşu, riskin dışlanamadığını gösterir. ${K8(470)}</p>
  <p>Spinal hematom riski gebede yaşlılardan düşüktür. ${K8(469)} Yine de bir çalışmada, nöroaksiyel blok sonrası spinal hematom gelişen hastaların %68’inde önceden koagülopati vardı. ${K8(469)}</p>
  <div class="cols">
    <div class="card"><h3>Neden düştü?</h3><p>Trombositopeni gebeliklerin %10’unda görülür; normal gebelikte sayı zaten yaklaşık %10 azalır. ${K8(469)} Gebelikte gelişenlerin çoğu iyi huylu gestasyonel trombositopenidir. ${K8(469)} 20. haftadan sonra HELLP’i dışlayın. ${K8(469)} Otoimmün trombositopeni, antifosfolipit sendromu ve karaciğer hastalığı daha seyrektir. ${K8(469)}</p></div>
    <div class="card"><h3>Yükseltilebilir mi?</h3><p>Şiddetli hastalığın bazı tiplerinde glukokortikoid ve IV immünoglobulin sayıyı artırabilir. ${K8('469–470')} Etki birkaç gün alır; doğum planı buna göre yapılır. ${K8('469–470')} ITP ve TTP: <a href="#/dersler/klinik/33b">Ders 33b</a>.</p></div>
  </div>
  <div class="note plain"><b>Atlas notu.</b> SOAP (2021), ek kanama riski yoksa gestasyonel, immün veya hipertansif bozukluklara bağlı trombositopenide ≥70.000/µL için hematom riskini çok düşük bulur. Miller’ın mutlak ifadesinin aksine protaminle enoksaparinin anti-Xa etkisi kısmen geri döner.</div>
</section>

<section class="wrap blk ders-sec" id="kl33c-vwd">
  <h2>von Willebrand hastalığı ve trombofili</h2>
  <p class="intro">Gebelikte von Willebrand faktörü (vWF) düzeyi genellikle yükselir. ${K8(470)} Bu yüzden tip 1’de sorun çoğu kez üçüncü trimesterde kendiliğinden hafifler, tip 3’te hafiflemez. ${K8(470)} Profilaktik tedavi sınırı 50 IU/dL’dir. ${K8(470)} Hastalığın genel anlatımı <a href="#/dersler/klinik/33b">Ders 33b</a>’dedir.</p>
  ${sekil('vwf', 'Gebelik boyunca vWF: tip 1, 2 ve 3', `Eğriler tedavi öncesini, damar çizimi olası yanıtı şematik olarak gösterir. 50 IU/dL sınırı ve tiplerin davranışı kitaptandır. ${K8(470)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Tip</th><th scope="col">Kusur</th><th scope="col">Doğumda yaklaşım</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>vWF miktarında kısmi azalma</td><td>Üçüncü trimesterde düzey tipik olarak &gt;50 IU/dL; profilaksi genellikle gerekmez. ${K8(470)} Desmopressin vWF salgılatabilir. ${K8(470)}</td></tr>
      <tr><td>2</td><td>vWF işlev bozukluğu</td><td>Salınım artışı işlev kusurunu ortadan kaldırmaz. ${K8(470)} Yanıt alt tipe göre değerlendirilir. ${K8(470)}</td></tr>
      <tr><td>3</td><td>vWF neredeyse yok</td><td>Doğumdan önce neredeyse her zaman vWF replasmanı. ${K8(470)}</td></tr>
    </tbody></table></div>
  <p>Kanama riski hem doğum sırasında hem sonrasında yüksektir. ${K8(470)} Alt tipler tedaviye farklı yanıt verdiğinden planı hematolojik testler yönlendirmelidir. ${K8(470)} Faktör düzeyi ve trombosit sayısı normalse rejyonel anestezi uygulanabilir. ${K8(470)}</p>
  <h3>Pıhtılaşmaya yatkınlık</h3>
  <p>Hormonal değişiklikler gebelikte derin ven trombozu ve pulmoner emboliyi sıklaştırır. ${K8(470)} Başlıca risk etkenleri faktör V Leiden, protrombin G20210A, protein S, protein C ve antitrombin eksikliği ile antifosfolipit antikorlarıdır. ${K8(470)}</p>
  <p>Faktör V, faktör Xa’nın trombin oluşturmasında kofaktördür. ${K8(470)} Leiden varyantını aktive protein C kolayca parçalayamaz; kofaktör ortamda kalır ve hiperkoagülabilite doğar. ${K8(470)} Derin ven trombozu veya pulmoner embolide uzun süreli tedavi gerekebilir. ${K8(470)} Leiden varyantı taşıyanlar profilaksi ya da tedavi için gebelikte antikoagülanı sürdürebilir. ${K8(470)} Blok ve doğum için tedaviye kısa, planlı bir ara verilir. ${K8(470)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-heparin">
  <h2>Antikoagülan alan gebede blok zamanı</h2>
  <p class="intro">Yapay kapak, bazı doğumsal kalp hastalıkları, pulmoner hipertansiyon ve kardiyomiyopati antikoagülasyon gerektirebilir. ${K8(471)} Etkisi hızlı ayarlanabildiği için gebeliğin sonunda ve doğuma kadar heparin kullanılır. ${K8(471)} Yeni trombozu önlemek için kesinti planlanır. ${K8(471)} Genel kılavuz <a href="#/dersler/klinik/22b">Ders 22b</a>’dedir.</p>
  ${sekil('heparin', 'Son dozdan bu yana kaç saat geçti?', `Acil nöroaksiyel girişim için SOAP karar yardımına göre. Damardaki ilaç yoğunluğu şematiktir. ${K8(468)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">İlaç</th><th scope="col">Bekleme</th><th scope="col">Laboratuvar</th></tr></thead>
    <tbody>
      <tr><td>IV anfraksiyone heparin (UFH)</td><td>İşlemden 4–6 saat önce kesilir</td><td>Blok ve kateter çekimi öncesinde PTT ya da ACT normal olmalı. ${K8(471)}</td></tr>
      <tr><td>Subkutan (SC) UFH, düşük doz: 5.000 U, günde 2–3 kez</td><td>4–6 saat</td><td>Süre dolmadıysa aPTT normal ya da anti-Xa saptanamaz ise blok yapılabilir. ${K8(468)}</td></tr>
      <tr><td>SC UFH, orta doz: 7.500 ya da 10.000 U, günde 2 kez (toplam ≤20.000 U/gün)</td><td>≥12 saat</td><td>Süre dolunca normal aPTT veya saptanamayan anti-Xa düşük riski destekler. ${K8(468)} Aksi halde riskleri tartın. ${K8(468)}</td></tr>
      <tr><td>SC UFH, yüksek doz: doz başına &gt;10.000 U veya günde &gt;20.000 U</td><td>≥24 saat</td><td>Süre dolunca normal aPTT veya saptanamayan anti-Xa aranır. ${K8(468)} 24 saatten önce veri çok azdır. ${K8(468)}</td></tr>
      <tr><td>Düşük moleküler ağırlıklı heparin (DMAH), düşük doz: enoksaparin &lt;40 mg günde 1 ya da 30 mg günde 2; dalteparin 5.000 U günde 1</td><td>≥12 saat ${K8(468)}</td><td rowspan="3">Miller rutin test yerine doz ve süreye göre karar verilmesini önerir. ${K8(471)} Protamin için yukarıdaki trombositopeni notuna bakın. ${K8(471)}</td></tr>
      <tr><td>DMAH, orta doz: ikisinin arası</td><td>12–24 saat arasında belirli bir süre önermeye veri yetmez. ${K8(468)}</td></tr>
      <tr><td>DMAH, yüksek doz: enoksaparin 1 mg/kg günde 2 ya da 1,5 mg/kg günde 1; dalteparin 120 U/kg günde 2 ya da 200 U/kg günde 1</td><td>≥24 saat ${K8(468)}</td></tr>
      <tr><td>Varfarin (IV heparine geçilemediyse)</td><td>İlaç durdurulur, değerler normale dönene dek beklenir</td><td>PT normal, INR &lt;1,5. ${K8(471)}</td></tr>
    </tbody></table></div>
  <p>Miller’ın s. 471’de gönderme yaptığı Şekil 62.5’te günde tek doz tam 40 mg enoksaparin sınıflanmamış, orta doz örnekleri de çakışmıştır. ${K8(468)} Seçici bu sınırları belirlemez. Blok ve kateter çekimi için tek dozla günlük toplamı birlikte değerlendirin. ${K8(471)}</p>
  <p>Koşul sağlanmıyorsa karar tek sayıya bağlı değildir. ${K8(468)} Spinal epidural hematom riskini genel anestezi ve zor hava yolu riskiyle, klinik aciliyet ve eşlik eden hastalıklar içinde tartın. ${K8(468)}</p>
  <p>NSAİİ tek başına spinal hematom riskini artırmaz, başka antikoagülanla birlikte artırabilir. ${K8(471)} Doğum, blok güvenli olmadan başlarsa IV remifentanil ya da azot protoksit (N₂O) düşünülür (<a href="#/dersler/klinik/18a">Ders 18a</a>). ${K8(471)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-solunum">
  <h2>Obezite ve akciğer hastalığı: daralan güvenlik payı</h2>
  <p class="intro">Gebelik dakika ventilasyonunu artırır, oksijen rezervini azaltır ve hava yolunu ödemli yapar. ${K8('470–471')} Obezite ve akciğer hastalığı bu dar payı daha da küçültür. ${K8('470–471')}</p>
  ${sekil('astim', 'Astım şiddeti arttıkça gebede ne değişir?', `Astımlı 1739 gebenin prospektif izlemi. ${K8(471)}`)}
  <ul>
    <li><b>Astım:</b> Gebelikte en sık solunum hastalığıdır. ${K8(471)} Geri dönüşlü obstrüksiyon, hava yolu aşırı duyarlılığı ve inflamasyonla seyreder. ${K8(471)} Bronkodilatör ve antiinflamatuarlar fetüs için genellikle güvenlidir; kesmeyin. ${K8(471)} Astım sezaryen, gestasyonel diyabet, dekolman ve kanama riskiyle ilişkilidir. ${K8(471)} Anestezi yönetimi: <a href="#/dersler/klinik/05a">Ders 05a</a>.</li>
    <li><b>Toplum kökenli pnömoni:</b> Obstetrik olmayan enfeksiyonlar içinde anne ölümünün en sık nedenidir. ${K8(471)} Antibiyotik altında bile erken doğuma yol açabilir. ${K8(471)} 2009 H1N1 salgınında gebelerde hastaneye ve yoğun bakıma yatış ile ölüm riski yüksekti. ${K8(471)}</li>
    <li><b>Aspirasyon:</b> Gastroözofageal bileşke gevşer, uterus büyür. ${K8(471)} Genel anestezi öncesi sıkı açlık, antasit ve hızlı seri entübasyon önerilir. ${K8(471)}</li>
    <li><b>Kistik fibroz:</b> CFTR genindeki mutasyon akciğer, pankreas, bağırsak ve hepatobiliyer sistemi etkiler. ${K8(471)} Bildirilen seride 24.000 kadında 216 gebelik görülmüştür. ${K8(471)} Gebelikte multidisipliner bakım gerekir. ${K8(471)} Miller gebelikte solunum kısıtlılığı ve diyabete dikkat çeker. ${K8(471)} Otozomal resesif kalıtım ve hastalığın mekanizması için <a href="#/dersler/klinik/33a">Ders 33a</a>’ya bakın.</li>
  </ul>
  <h3>Maternal obezite (gebelik öncesi vücut kitle indeksi, VKİ ≥30 kg/m²)</h3>
  <ul>
    <li><b>Anne ve bebek:</b> Metabolik sendromla birlikte gestasyonel diyabet, iri bebek, uzayan doğum ve sezaryenle ilişkilidir. ${K8(470)} Obez kadında sezaryenin ölüm riski daha yüksektir. ${K8(470)}</li>
    <li><b>Hava yolu:</b> Uyku apnesi daha sıktır. ${K8(470)} Sistemik opioid sonrası hipoventilasyon ve zor entübasyon riski taşır. ${K8(470)}</li>
    <li><b>Morbid obezite:</b> Birinci evre uzar, operatif doğum riski artar. ${K8(470)} Doğum şekli ne olursa olsun anestezi konsültasyonunu erken isteyin. ${K8(470)}</li>
    <li><b>Epidural:</b> Yerleştirmek daha zor ve uzundur. ${K8(470)} Yetersiz analjezi ya da iki taraflı blok sağlanamaması nedeniyle tekrar olasılığı yüksektir. ${K8(470)}</li>
  </ul>

</section>

<section class="wrap blk ders-sec" id="kl33c-kalp">
  <h2>Kalp hastalığı: doğumun hemodinamik yükünü azalt</h2>
  <p class="intro">Plan üç değişikliğin üst üste binmesini hesaba katar: hastanın lezyonu, gebelik ve doğumun fizyolojisi, anestezinin kendi etkisi. ${K8(470)} Lezyonların dolaşım direncine göre gruplanması <a href="#/dersler/klinik/18d">Ders 18d</a>’dedir.</p>
  ${sekil('kalp', 'Doğum ağrısı, epidural ve α-agonist', `Eğriler yönü gösterir, ölçüm değildir. ${K8(470)}`)}
  <p>Epidural analjezi kalp hastalığı olan gebeye önerilir. ${K8(470)} Katekolamin salınımını azaltır; ağrının yol açtığı kalp debisi artışını ve taşikardiyi giderir. ${K8(470)} Bedeli artyük düşüşüdür. ${K8(470)} Taşikardi ve iskemiyi önlemek için dikkatle titre edilen bir α-adrenerjik agonist gerekebilir. ${K8(470)}</p>
  <div class="cols">
    <div class="card"><h3>Riski yükseltenler</h3><ul>
      <li>Pulmoner hipertansiyon ${K8(470)}</li><li>Şiddetli sol ventrikül çıkış yolu darlığı ${K8(470)}</li><li>Orta–şiddetli mitral darlık ${K8(470)}</li><li>Siyanotik konjenital kalp hastalığı ${K8(470)}</li><li>Geçirilmiş inme, düşük ejeksiyon fraksiyonu, aortopati, kalp yetmezliği semptomları ${K8(470)}</li></ul>
      <p>Kapak yetersizliği genellikle kapak darlığından daha iyi tolere edilir. ${K8(470)}</p></div>
    <div class="card"><h3>Sınıfla ve sevki değerlendir</h3><p>Maternal morbidite ve mortaliteyi en iyi öngören sistem modifiye WHO (mWHO) sınıflaması gibi görünmektedir. ${K8(470)} Sınıf, gereken kaynakların ve üçüncü basamağa sevk ihtiyacının belirlenmesine yardım eder. ${K8(470)}</p>
      <p><b>İzlem:</b> Taşiaritmi öyküsünde ya da hemodinami bozuksa 5 derivasyonlu EKG veya intraarteriyel basınç eklenebilir. ${K8(470)}</p></div>
  </div>
  <p>Sezaryende teknik hastaya göre seçilir. ${K8(470)} Kalp hastalığı tek başına rejyonel anesteziye engel değildir; çoğu hastada düşünülmelidir. ${K8(470)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-ppkmp">
  <h2>Peripartum kardiyomiyopati (PPKMP): pompa yetersiz kaldığında</h2>
  <p class="intro">PPKMP, kalp yetmezliğinin altta yatan nedenlerinden biridir. ${K8A(979)} ABD serisinde kardiyomiyopati, gebelikle ilgili ölümlerin %11,8’inden sorumluydu. ${K8(472)}</p>
  ${sekil('ppkmp', 'Ejeksiyon fraksiyonu düştükçe kalp ve destek', `Kalp yetmezliği modeli PPKMP tanısı koymaz. Hacimler ve akım şematiktir. EF %41–49 aralığı ve VA-ECMO ölçütü Miller’dan alınmıştır. ${K8A(979)} ${K8(1139)}`)}
  <ul>
    <li><b>Şüphelen:</b> Dispne, yorgunluk ve sıvı tutulumu kalp yetmezliğinin başlıca bulgularıdır. ${K8A(979)}</li>
    <li><b>Sınıfla:</b> Sistolik yetmezlikte (HFrEF) sol ventrikül işlevi belirgin bozuktur. ${K8A(979)} Miller, EF %41–49 aralığını “sınırda korunmuş EF” olarak adlandırır. ${K8A(979)}</li>
    <li><b>İşlevi derecelendir (NYHA):</b> I, olağan aktivitede kısıtlama yok; II, hafif kısıtlama; III, az eforla belirti var, istirahatte yok; IV, istirahatte bile belirti. ${K8A(979)}</li>
    <li><b>Perioperatif anlamı:</b> Kalp dışı cerrahi geçiren 174 kalp yetmezliği hastasında EF &lt;%30, ölüm, miyokart enfarktüsü veya alevlenme riskinde artışla ilişkiliydi (ayarlanmış olasılık oranı 4,88). ${K8A(979)}</li>
    <li><b>Doğum ve anestezi:</b> Kalp hastalığı planı geçerlidir: uygunsa epidural analjezi, artyük izlemi ve riske göre üçüncü basamağa sevk. ${K8(470)} Antikoagülan alıyorsa blok zamanını önceden planlayın. ${K8(471)}</li>
    <li><b>Kardiyojenik şok:</b> İkili inotrop ve belirgin vazopressör gereksinimine karşın organ hipoperfüzyonu sürüyorsa venoarteriyel ekstrakorporeal membran oksijenasyonu (VA-ECMO) değerlendirilir. ${K8(1139)} PPKMP bu listede açıkça yer alır. ${K8(1139)}</li>
  </ul>
  <p>VA-ECMO’nun mutlak kontrendikasyonları akut kafa içi kanama ya da masif inme, aktif kanama ve şiddetli aort yetmezliğidir. ${K8(1139)} İyileşme veya kalıcı tedavi olanağı yoksa başlanmamalıdır. ${K8(1139)}</p>
  <div class="note plain"><b>Atlas notu.</b> PPKMP genellikle gebelik sonunda veya doğum sonrası aylarda başka neden bulunmadan gelişen, sol ventrikül EF’sinin %45’in altında olduğu kalp yetmezliğidir. mWHO 2.0’da önceki PPKMP sonrası kalan sol ventrikül işlev bozukluğu en çok hafifse sınıf III, daha ağırsa sınıf IV’tür (pulmoner arteriyel hipertansiyon, ağır mitral darlık ve ağır ventrikül disfonksiyonu [EF &lt;%30 veya NYHA III–IV] da sınıf IV’tür).</div>
</section>

<section class="wrap blk ders-sec" id="kl33c-noro">
  <h2>Multipl skleroz, nörofibromatoz ve opioid bağımlılığı</h2>
  <p class="intro">Multipl sklerozda soru ilacın yoğunluğudur; nörofibromatozda ise iğnenin yolunda tümör olup olmadığıdır. ${K8(471)}</p>
  ${sekil('nf', 'Nörofibromatozda epidural iğnesinin yolu', `Tümör ve giriş düzeyleri şematiktir. ${K8(471)}`)}
  <p><b>Nörofibromatoz</b> otozomal dominanttır, 3000 kişide 1 görülür. ${K8(471)} Café-au-lait lekeleri, kutanöz nörofibromlar, iriste Lisch nodülleri, kemik anormallikleri, spinal ve kraniyal sinir tümörleri yapar. ${K8(471)} Hormonların etkisiyle tümörler gebelikte büyüyebilir. ${K8(471)}</p>
  <p>Vasküler spinal tümörler yüzünden nöroaksiyel anestezinin kontrendike olup olmadığı tartışmalıdır. ${K8(471)} Spinal tümörlü bir gebede epidural hematom bildirilmiştir. ${K8(471)} Bloktan önce lezyonun yerini ve güncel belirtileri bilin; iğneyi tümöre sokmayın. ${K8(471)}</p>
  <p><b>Multipl skleroz</b> genç kadınlarda sıktır. ${K8(471)} Nüks gebelikte azalır, doğumdan sonraki ilk 3 ayda gebelik öncesi yıla göre artar. ${K8(471)} Demiyelinizasyonun lokal anestezik toksisitesini artırabileceği kuramsal bir kaygıdır. ${K8(471)} Blok sonrası kötüleşme bildirilmiştir, ama hastalık zaten ataklarla seyreder. ${K8(471)}</p>
  <p>En düşük etkili konsantrasyonu verin, vazokonstriktörden kaçının. ${K8(471)} Bazı yazarlar intratekal yol yerine epidurali önerir. ${K8(471)} Multipl sklerozda anestezi: <a href="#/dersler/klinik/09b">Ders 09b</a>.</p>
  <h3>Opioid bağımlılığı</h3>
  <ul>
    <li><b>Yük:</b> Bir çalışmada Amerikalı kadınların %14’üne gebelikte en az bir kez opioid reçete edilmişti. ${K8(472)} Kötüye kullanım ve bağımlılık dekolman, oligohidramniyos, uzamış yatış ve anne ölümüyle ilişkilidir. ${K8(472)}</li>
    <li><b>Yenidoğan yoksunluk sendromu (NAS):</b> Santral sinir sistemi aşırı uyarılır; otonom, gastrointestinal ve solunum işlevi bozulur. ${K8(472)} Sıklıkla ilaç tedavisi ve uzun yatış gerekir. ${K8(472)}</li>
    <li><b>İdame:</b> Metadon da buprenorfin de NAS yapabilir; buprenorfinde belirtiler daha hafif olabilir. ${K8(472)}</li>
    <li><b>Ağrı:</b> Peripartum kontrol zordur. ${K8(472)} Vajinal doğumda da sezaryende de multimodal tedavi önerilir. ${K8(472)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33c-makat">
  <h2>Makat prezentasyon, eksternal versiyon ve ikizler</h2>
  <p class="intro">Kalça veya alt ekstremitenin önde olduğu makat gelişi en sık anormal prezentasyondur. ${K8(472)} 28. haftadan önce gebeliklerin yaklaşık dörtte birinde görülür, çoğu 34. haftada baş gelişine döner; termde %3–4’ü kalır. ${K8(472)}</p>
  ${sekil('ecv', 'Eksternal sefalik versiyon: fetüs nasıl döner?', `Dönüş şematiktir. ${K8(472)}`)}
  <p>Nöroaksiyel anestezi versiyonun başarısını artırır. ${K8(472)} Anestezik konsantrasyon, analjezik konsantrasyondan farklı olarak karın duvarını gevşetir. ${K8(472)} Buna karşın randomize çift kör bir çalışmada bupivakain dozunu 2,5 mg’dan 5, 7,5 ve 10 mg’a çıkarmak başarıyı değiştirmemiştir. ${K8(472)}</p>
  <p>Genel başarı yaklaşık %60’tır. ${K8(472)} Dekolman, fetal bradikardi, membran rüptürü ve acil doğum riski nedeniyle bir anestezist hazır bulunmalıdır. ${K8(472)} K7’nin verileri: <a href="#/dersler/klinik/18d">Ders 18d</a>.</p>
  <p><b>Çoğul gebelik:</b> Kordon dolanması ve baş sıkışması olasılığı nedeniyle doğum sıklıkla sezaryenledir. ${K8(472)} İkizler vajinal doğabilir. ${K8(472)} İkinci bebek baş gelişinde değilse epidural, versiyon ya da elle ekstraksiyon için gevşeme ve analjezi sağlar. ${K8(472)} Aletli doğuma ve acil sezaryene geçişi de kolaylaştırır. ${K8(472)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-acil">
  <h2>Obstetrik aciller ve maternal arrest</h2>
  <p class="intro">Acillerin çoğunda anne kanar, fetüs sıkıntıya girer ya da ikisi birden olur; hazırlık ve ekip iletişimi şarttır. ${K8(472)} Uterus inversiyonunda anestezist önce gevşetir, uterus yerine girince kastırır. ${K8('475–476')}</p>
  ${sekil('inversiyon', 'Uterus inversiyonu: önce gevşet, sonra kastır', `Tonus ve kanama şematiktir. ${K8('475–476')}`)}
  <p><b>Uterus inversiyonu</b> doğumların yaklaşık %0,04’ünde görülür; hipotansiyon, ağrı ve şiddetli kanama yapar. ${K8(475)} Risk etkenleri plasenta ayrılmadan kordu fazla çekmek, atoni, fundus yerleşimli plasenta ve plasenta akretadır. ${K8(475)}</p>
  <ol>
    <li>Bütün uterotonikleri hemen kesin, sıvı resüsitasyonuna başlayın. ${K8(475)}</li>
    <li>Hemodinamiye göre uterusu IV nitrogliserin ya da volatil anestezikle gevşetin. ${K8(475)}</li>
    <li>Yerine konamazsa, gevşeme yetersizse, ağrı veya hemodinamik bozukluk varsa ameliyathaneye geçin: hızlı seri entübasyon, ardından volatil anestezik. ${K8('475–476')} Laparotomi nadiren gerekir. ${K8('475–476')}</li>
    <li>Uterus yerine girince boşluğu perforasyon, yırtık ve kalıntı için araştırın; uterotoniği yeniden başlatın. ${K8(476)}</li>
  </ol>

  <h3>Omuz distosisi</h3>
  <p>Baş doğduktan sonra omuzlar annenin pelvisinde sıkışır. ${K8(475)} Uzamış gebelik, indüksiyon, obezite, iri fetüs ve 8–10 cm açılmanın uzamasıyla ilişkilidir. ${K8(475)} Epiduralle ilişkisi nedensel değildir; epidural, kurtarma için gevşeme ve analjezi sağlar. ${K8(475)}</p>
  ${sekil('mcroberts', 'McRoberts manevrası ve suprapubik bası', `Uyluklar karna bastırılır ve pubisin hemen üzerinden bası uygulanır. ${K8(475)}`)}
  <p>Gaskin manevrasında anne elleri ve dizleri üzerine alınır; yoğun epidural motor blok bunu engelleyebilir. ${K8(475)} Manevralar başarısız olursa fetal başın geri itilmesi ve acil sezaryen gerekebilir. ${K8(475)} Postpartum kanama ve dördüncü derece yırtık riski artar. ${K8(475)}</p>

  <h3>Öteki aciller</h3>
  <p>Postpartum kanama yönetimi için <a href="#/dersler/klinik/18d">Ders 18d</a>’ye bakın.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Tablo</th><th scope="col">Miller’ın ekledikleri</th></tr></thead>
    <tbody>
      <tr><td>Amniyotik sıvı embolisi (ASE)</td><td>100.000 doğumda 1,7–7,7. ${K8(475)} Hipotansiyon, solunum sıkıntısı, hipoksi, yaygın damar içi pıhtılaşma (DİK), bilinç değişikliği, kollaps. ${K8(475)} Artık emboliden çok anafilaktoid reaksiyon olduğu düşünülür. ${K8(475)} Fetal skuamöz hücreler sağlıklı gebede de bulunur; tanı testi yoktur, tanı dışlamayla konur. ${K8(475)}</td></tr>
      <tr><td>ASE’yi taklit edenler ve tedavi</td><td>Venöz hava embolisi, pulmoner emboli, kardiyak disfonksiyon, masif kanama, aspirasyon. ${K8(475)} Öncelik oksijenasyon, hemodinamik destek ve koagülopatinin düzeltilmesidir. ${K8(475)} Erken tanı ve agresif resüsitasyon anne ve fetüste sonucu iyileştirebilir. ${K8(475)} Ayrıntı: <a href="#/dersler/klinik/18d">Ders 18d</a>.</td></tr>
      <tr><td>Kord prolapsusu</td><td>%0,1–0,6. Membranlar açılırken gelişebilir. ${K8(475)} Ani fetal bradikardide gelen kısmın altında kordonun görülmesi veya elle hissedilmesi tanıyı doğrular. ${K8(475)} Transvers duruş, makat, çoğul gebelik, uzun kord ve polihidramniyosta risk artar. ${K8(475)} Gelen kısım acil sezaryene dek geri itilir. ${K8(475)} Fetal kalp hızı (FKH) güven vericiyse epidural ya da spinal olabilir; fetal riskte genellikle genel anestezi. ${K8(475)}</td></tr>
      <tr><td>Doğum yolu yırtığı ve hematom</td><td>Vajina, serviks ve perine yırtıkları vajinal doğumun en sık yaralanmalarıdır. ${K8(476)} Hematom kanamayı gizler; ilk bulgu hipotansiyon ve taşikardi olabilir. ${K8(476)} Fark edilmeyen küçük yırtık bile çok kanatabilir. ${K8(476)} Retroperitoneal hematom nadirdir, ama yaşamı tehdit eder ve cerrahi eksplorasyon gerektirir. ${K8(476)} Resüsitasyonu hemen başlatın. ${K8(476)} Hemodinamiye göre lokal, nöroaksiyel ya da genel anestezi seçin. ${K8(476)}</td></tr>
      <tr><td>Dirençli obstetrik kanama</td><td>Uterin balon, kompresyon dikişi, damar ligasyonu, hasta taşınabiliyorsa embolizasyon. ${K8(475)} Başarıları benzerdir (%85–90); başarısız veya uygulanamazsa histerektomi. ${K8(475)}</td></tr>
      <tr><td>Hücre kurtarma</td><td>Otolog kan sınırlıysa ya da hasta kan ürününü reddediyorsa özellikle yararlıdır; masif kanamada maliyet etkindir. ${K8(475)} Anneye değişen miktarda fetal eritrosit geçer: Rh negatif anneye, Kleihauer-Betke testiyle eşgüdümlü, en kısa sürede anti-D verin. ${K8(475)}</td></tr>
    </tbody></table></div>

  <h3>Gebede kardiyak arrest</h3>
  <p>Protokol öteki erişkinlerle aynıdır; farkı uterusun büyük damarlara basısıdır. ${K8(476)} Hastayı sırtüstü yatırın, uterusu elle yana itin ve damar yolunu diyaframın üzerinden açın. ${K8(476)} Oksijenasyon ve ventilasyon aspirasyonu önlemekten önce gelir. ${K8(476)} Laringoskopiyi deneyimli kişi yapar. ${K8(476)}</p>
  <p>Miller, 4 dakikada dolaşım dönmezse olay yerinde sezaryenle 5 dakika içinde doğumu hedefler. ${K8(476)} Ekibi arrest anında çağırma ve hazırlık için <a href="#/dersler/resus/02b">Resüsitasyon 02b</a>’ye bakın.</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-cerrahi">
  <h2>Gebede obstetrik dışı cerrahi: karbondioksiti ve pozisyonu koru</h2>
  <p class="intro">Gebelerin %0,75–2’sinde obstetrik dışı cerrahi gerekir; en sık nedenler apandisit, kolesistit, travma ve kanserdir. ${K8(476)} Olgu ve teratojen takvimi <a href="#/dersler/klinik/18e">Ders 18e</a>’dedir.</p>
  ${sekil('etco2', 'Hiperventilasyon ve supin duruş plasental akıma ne yapar?', `Akım değişimi şematiktir; 28–32 mm Hg hedefi ve 20. hafta kitaptandır. ${K8(476)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Aşama</th><th scope="col">Yapılacak</th></tr></thead>
    <tbody>
      <tr><td>Zamanlama</td><td>Elektif cerrahiyi doğum sonrasına bırakın; gerekli girişimden gebe diye kaçınmayın. ${K8(476)} Organogenez bittiği, erken doğum riski üçüncü trimesterden düşük olduğu için ikinci trimester yeğlenir. ${K8(476)}</td></tr>
      <tr><td>Teknik</td><td>Mümkünse rejyonel; gebede lokal anestezik gereksinimi azalır. ${K8(476)} Ekip teknikte deneyimli, anne uyanık kalmaya razı olmalıdır. ${K8(476)}</td></tr>
      <tr><td>Genel anestezi</td><td>Aspirasyon profilaksisi, en iyi preoksijenasyon, hızlı seri indüksiyon. ${K8(476)} Hipoksi ve hipotansiyondan kaçının. ${K8(476)} Ekspirasyon sonu CO₂ (ETCO₂) 28–32 mm Hg. ${K8(476)} Uyanık ekstübasyon. ${K8(476)}</td></tr>
      <tr><td>Uterus ve fetüs</td><td>20. haftadan sonra sola deplasman. ${K8(476)} İntraoperatif fetal izlemi düşünün; ameliyat sonrası FKH ve uterus tonusunu izleyin. ${K8(476)} Kasılma varsa bazen tokoliz uygundur. ${K8(476)}</td></tr>
      <tr><td>Analjezi</td><td>Ameliyat sonrası yeterli analjezi sağlayın. ${K8(476)}</td></tr>
    </tbody></table></div>
  <h3>İlaçlar fetüse zarar verir mi?</h3>
  <p>Genel anesteziklerin hepsi plasentayı geçer, ama standart dozda insanda teratojen oldukları gösterilmemiştir. ${K8(476)} Cerrahi, majör doğum kusuruyla ilişkili bulunmamıştır. ${K8(476)} Özellikle karın ameliyatında erken doğum ya da düşük riski biraz artabilir. ${K8(476)}</p>
  <p>Kemirgen ve primatlarda volatil anestezik, propofol ve ketamin nöronal apoptoz ve kalıcı davranış bozukluğu yapmıştır. ${K8(476)} İnsanda hızlı sinaps gelişimi doğum öncesinden 2 yaşa dek sürer, ancak veriler çelişkilidir: anestezinin etkisi, onu gerektiren hastalığın etkisinden ayrılamaz. ${K8(476)}</p>
  <p>FDA 2016’da 3 yaş altında ve üçüncü trimesterde tekrarlanan ya da uzun süreli genel anestezi için uyardı. ${K8(476)} Uyarının gerekli ameliyatı geciktirip zarar verebileceği kaygısı da vardır. ${K8(476)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Koagülopati, antikoagülasyon, kalp hastalığı ve obstetrik aciller üzerine 3 adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="kl33c-1"></div>
  <div data-viz="mtf" data-q="kl33c-2"></div>
  <div data-viz="mtf" data-q="kl33c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl33c-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Kardiyomiyopati tanılı 33 yaşında gebe, 37. haftada doğum eylemiyle geliyor. Eforla nefes darlığı var, ejeksiyon fraksiyonu %35. Günde iki kez 1 mg/kg enoksaparin alıyor, son dozu 14 saat önce. Trombosit sayısı 92.000/mm³. Doğum analjezisi istiyor. Nasıl değerlendirir ve ne planlarsınız?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Riski adlandır:</strong> Düşük EF ve kalp yetmezliği belirtileri majör morbidite ve mortalite riskini artırır. ${K8(470)} Kardiyoloji, obstetri ve anesteziyle mWHO sınıfını belirleyip üçüncü basamak olanaklarını sorarım. ${K8(470)}</li>
    <li><strong>Blok zamanı:</strong> Bu yüksek doz DMAH rejiminde 14 saat yeterli değildir. ${K8(468)} En az 24 saat için 10 saat daha gerekir. ${K8(468)} Rutin test veya protaminle süreyi kısaltmam. ${K8(471)}</li>
    <li><strong>Trombosit:</strong> 70.000–100.000/mm³ aralığında hematom riskinin üst sınırı %0,2’dir; bu veri eşzamanlı antikoagülasyonun riskini dışlamaz. ${K8(470)} 20. haftadan sonra düştüyse preeklampsi ve HELLP’i dışlarım. ${K8(469)}</li>
    <li><strong>Şimdiki analjezi:</strong> Süre dolana dek IV remifentanil veya azot protoksitin uygunluğunu değerlendiririm. ${K8(471)} Acil sezaryen gerekirse hematom riskini genel anestezi ve hava yolu riskiyle tartarım. ${K8(468)}</li>
    <li><strong>24 saat dolunca:</strong> Koagülasyon ve diğer riskleri yeniden değerlendiririm. ${K8(468)} ${K8(471)} Uygunsa epidural analjezi taşikardiyi ve debi artışını azaltır. ${K8(470)} Yavaş titre eder, artyük düşüşünü izler, gerekirse α-agonist veririm. ${K8(470)} 5 derivasyonlu EKG ve arteriyel basınç düşünürüm. ${K8(470)}</li>
    <li><strong>Kötüleşirse:</strong> Kardiyojenik şokta ikili inotrop ve belirgin vazopressör desteğine karşın hipoperfüzyon sürüyorsa VA-ECMO ekibini çağırırım; aktif kanama mutlak kontrendikasyondur. ${K8(1139)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Subkutan UFH için karar ağacını çizin: düşük doz 4–6, orta doz 12, yüksek doz 24 saat; altına aPTT/anti-Xa basamağını ve üç sonucu (blok yap, riskleri tart, blok yapmamayı düşün) ekleyin. ${K8(468)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Tip 3 von Willebrand hastasında doğum öncesi ne verirsiniz? ${K8(470)} (2) Proteinüri olmadan preeklampsi tanısını nasıl koyarsınız? ${K8(469)} (3) Uterus inversiyonunda hangi ilaçları keser, hangisini verirsiniz? ${K8(475)} (4) Nörofibromatozlu gebede epiduralden önce neyi bilmek istersiniz? ${K8(471)} (5) Gebede arrestte doğum kararı ne zaman verilir? ${K8(476)}</div>
</section>

<section class="wrap blk ders-sec" id="kl33c-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>ABD ve İngiltere serilerinde kalp hastalığı anne ölümlerinin başlıca nedenidir. ${K8(472)}</li>
    <li>Proteinüri yoksa yeni hipertansiyon + bir şiddetli özellik preeklampsidir; şiddetli hipertansiyonda kafa içi kanama riski vardır. ${K8(469)}</li>
    <li>Epidural için evrensel trombosit eşiği yoktur; 70.000–100.000/mm³’te riskin üst sınırı %0,2’dir. ${K8(470)}</li>
    <li>vWF &lt;50 IU/dL ise profilaksi. ${K8(470)} Tip 1 çoğu kez düzelir, tip 2’de işlev bozuktur, tip 3’te replasman gerekir. ${K8(470)}</li>
    <li>Yüksek doz DMAH ve SC UFH için en az 24 saat, düşük doz DMAH için en az 12 saat gerekir. ${K8(468)} Yüksek doz SC UFH’de testi de kontrol edin. ${K8(468)}</li>
    <li>Kalp hastasında epidural yararlıdır; artyük düşüşünü α-agonistle karşılayın. ${K8(470)} PPKMP’de dirençli şokta VA-ECMO düşünün. ${K8(1139)}</li>
    <li>İnversiyonda uterotoniği kes, gevşet, yerine koy, sonra uterotoniği başlat. ${K8('475–476')}</li>
    <li>Arrestte uterusu elle yana it. ${K8(476)} Dolaşım dönmezse hedef 5 dakika içinde doğum. ${K8(476)} Cerrahide ETCO₂ 28–32 mm Hg. ${K8(476)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="33c"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/33b">← Nadir hematolojik bozukluklar ve onkolojik kemoterapi–radyoterapi toksisiteleri</a>
    <a href="#/dersler/klinik/34a">Sonraki: Hasta kan yönetimi (PBM): restriktif transfüzyon eşikleri, bileşen stratejileri ve otolog kan koruma →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl33c-1'] = soru(1,
    'Gebelikte hipertansif bozukluklar, trombositopeni ve von Willebrand hastalığı hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B62 · Hipertansiyon ve koagülopati', [
      { t: 'ACOG tanımına göre preeklampsi tanısı için proteinürinin gösterilmesi zorunludur.', d: false,
        n: 'Yanlış. Proteinüri yoksa yeni başlayan hipertansiyon ile bir şiddetli özelliğin birlikteliği tanı koydurur [[K8 C2 s. 469]].' },
      { t: 'Trombosit sayısı 70.000–100.000/mm³ olan gebelerde, 1.524 gebenin incelendiği çalışmada epidural hematom riskinin %95 güven aralığı üst sınırı %0,2 bulunmuştur.', d: true,
        n: 'Doğru. Üst sınır 50.000–69.000/mm³’te %3, 0–49.000/mm³’te %11’di [[K8 C2 s. 470]].' },
      { t: 'Tip 3 von Willebrand hastalığı olan gebeler doğumdan önce neredeyse her zaman vWF replasmanına gereksinim duyar.', d: true,
        n: 'Doğru. Bu hastaların kendi vWF’si neredeyse hiç yoktur [[K8 C2 s. 470]].' },
      { t: 'Tip 2 von Willebrand hastalığında vWF salınımını artırmak, işlev kusurunu giderdiği için etkili tedavidir.', d: false,
        n: 'Yanlış. Tip 2’de salınan vWF’nin işlevi bozuktur; salınım artışı işlev kusurunu ortadan kaldırmaz [[K8 C2 s. 470]].' },
      { t: 'Gebelikte gelişen trombositopeninin çoğu iyi huylu gestasyonel trombositopenidir.', d: true,
        n: 'Doğru. Yine de 20. haftadan sonra gelişen trombositopeni HELLP sendromunun belirtisi olabilir [[K8 C2 s. 469]].' }
    ]);

  VERI.sorular['kl33c-2'] = soru(2,
    'Antikoagülan kullanan ve kalp hastalığı olan gebede anestezi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B62 · Antikoagülasyon ve kalp hastalığı', [
      { t: 'SOAP karar yardımında, doz başına 10.000 ünitenin üzerinde subkutan heparin alan gebede nöroaksiyel blok için en az 24 saat geçmesi ve normal aPTT ya da saptanamayan anti-Xa aranır.', d: true,
        n: 'Doğru. Yüksek dozda süre dolmuş olsa bile koagülasyon testi istenir [[K8 C2 s. 468]].' },
      { t: 'Düşük moleküler ağırlıklı heparinin etkisi aPTT ile güvenilir biçimde ölçüldüğünden, normal aPTT varsa bekleme süresi gerekmez.', d: false,
        n: 'Yanlış. Normal aPTT, DMAH etkisini dışlamaz. Miller rutin test yerine önceden belirlenmiş süre beklenir [[K8 C2 s. 471]].' },
      { t: 'Gebelik ve doğumda stenotik kapak lezyonları genellikle yetersiz kapak lezyonlarından daha iyi tolere edilir.', d: false,
        n: 'Yanlış. Tersine, yetersiz kapak lezyonları genellikle daha iyi tolere edilir [[K8 C2 s. 470]].' },
      { t: 'Kalp hastalığı olan gebede sezaryen için rejyonel anestezi kontrendikedir.', d: false,
        n: 'Yanlış. Rejyonel anestezi kontrendike değildir ve çoğu hasta için düşünülmelidir; teknik hastaya göre uyarlanır [[K8 C2 s. 470]].' },
      { t: 'Karşılaştırılan risk sistemleri içinde modifiye WHO sınıflaması, gebelikte maternal morbidite ve mortaliteyi en iyi öngören sistem gibi görünmektedir.', d: true,
        n: 'Doğru. Sınıf, gerekli kaynakları ve üçüncü basamağa sevk gereksinimini belirlemeye yardım eder [[K8 C2 s. 470]].' }
    ]);

  VERI.sorular['kl33c-3'] = soru(3,
    'Gebede nörolojik hastalık, obstetrik aciller, arrest ve obstetrik dışı cerrahi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B62 · Nöroloji, aciller ve cerrahi', [
      { t: 'Multipl sklerozda nüks gebelikte artar, doğumdan sonraki ilk 3 ayda ise gebelik öncesi düzeyin altına iner.', d: false,
        n: 'Yanlış. Nüks gebelikte azalır, doğumdan sonraki ilk 3 ayda gebelik öncesi yıla göre artar [[K8 C2 s. 471]].' },
      { t: 'Uterus inversiyonu saptandığında bütün uterotonik ilaçlar hemen kesilmelidir.', d: true,
        n: 'Doğru. Önce uterus gevşetilip yerine konur; uterotonikler replasmandan sonra başlanır [[K8 C2 s. 475–476]].' },
      { t: 'Amniyotik sıvı embolisi için tanısal bir laboratuvar testi yoktur; tanı klinik olarak dışlamayla konur.', d: true,
        n: 'Doğru. Fetal skuamöz hücreler sağlıklı gebelerin pulmoner dolaşımında da bulunduğundan tanı koydurmaz [[K8 C2 s. 475]].' },
      { t: 'Gebede genel anestezi sırasında hedef ETCO₂ 28–32 mm Hg’dir; hipokarbi uterus damarlarını daraltarak plasental kan akımını azaltabilir.', d: true,
        n: 'Doğru. Bu nedenle hiperventilasyondan kaçınılır [[K8 C2 s. 476]].' },
      { t: 'Miller’a göre gebede kardiyak arrestte 4 dakikalık resüsitasyonla spontan dolaşım dönmezse, arrestten sonraki 5 dakika içinde doğum için sezaryen düşünülür.', d: true,
        n: 'Doğru. Sezaryenin arrestin olduğu yerde hemen yapılması düşünülür [[K8 C2 s. 476]].' }
    ]);
})();
