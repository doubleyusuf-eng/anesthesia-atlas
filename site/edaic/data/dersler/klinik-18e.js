(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/18e'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 18 · Ders 18e',
    baslik: 'Fetal ve yenidoğan resüsitasyonu ve gebede non-obstetrik cerrahi',
    lede: 'Fetal kalp hızı yorumlama ve intrauterin resüsitasyon, Apgar ve mekonyum yönetimi, AHA neonatal resüsitasyon algoritması, yenidoğan ilaçları, teratojenik dönemler ve gebede apandisit olgusu.',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-fetal">Fetal resüsitasyon ve FKH</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-apgar">Yenidoğan bakımı, Apgar ve mekonyum</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-nrp">Deprese yenidoğan ve NRP</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-ilac">Damar yolu, sıvı ve ilaçlar</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-nonobstetrik">Non-obstetrik cerrahi ve teratojenite</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-olgu">Olgu tartışması: Gebede apandisit</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-p1">Part I</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-p2">Part II</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-ozet">Özet</a>
</nav>

<section class="wrap blk ders-sec" id="kl18e-fetal">
  <h2>Fetal resüsitasyon ve fetal kalp hızı (FKH) monitörizasyonu</h2>
  <p class="intro">Yenidoğanın resüsitasyonu henüz doğum eylemi sırasında başlar; uteroplasental dolaşımdaki her aksama fetal asfiksiye yol açabilir ve intrauterin asfiksi neonatal depresyonun en sık nedenidir.</p>

  <p>Doğum eylemi boyunca yürütülen fetal monitörizasyon risk altındaki fetüsleri belirlemeye, fetal distresi saptamaya ve uygulanan akut girişimlerin yanıtını değerlendirmeye yarar [[K7 s. 1650]]. Bu akut girişimler maternal hipotansiyonun sıvılar ya da vazopresörlerle düzeltilmesini, anneye ek oksijen verilmesini ve aşırı uterus kasılmasının azaltılmasını (oksitosinin durdurulması veya tokolitik verilmesi) kapsar [[K7 s. 1650]]. Bazı çalışmalara göre normal bir fetüs göreceli hipoksiyi <code>45 dakikaya</code> kadar kompanse edebilir; fetal stres olarak adlandırılan bu dönemde kan akımı başlıca kalp, beyin ve adrenal bezlere doğru belirgin şekilde yeniden dağıtılır [[K7 s. 1650–1651]]. Ancak zamanla ilerleyen laktik asidoz ve asfiksi giderek artan fetal distres oluşturarak acil doğumu zorunlu kılar [[K7 s. 1651]].</p>

  <p><strong>Fetal kalp hızı (FKH)</strong> monitörizasyonu günümüzde fetal iyilik halini izlemede en yararlı yöntemdir; ancak tek başına fetal bozulmayı öngörmede <code>%35–%50</code> oranında yalancı pozitiflik gösterdiği için "fetal distres" yerine büyük ölçüde "güven vermeyen FKH" terimi kullanılmaktadır [[K7 s. 1651]]. En doğru kayıt zarların açılmasını gerektiren ve amniyonit ya da fetal yaralanma riski taşıyabilen fetal skalp elektrotlarıyla alınır; üç parametre değerlendirilir: bazal kalp hızı, bazal değişkenlik ve kasılmalarla ilişki (deselerasyon örüntüleri) [[K7 s. 1651]].</p>

  <div class="card">
    <p><strong>Üç kategorili FKH değerlendirme sistemi ve temel parametreler:</strong></p>
    <ul>
      <li><strong>Kategori I, II ve III traseler:</strong> Kategori I traseler normaldir; Kategori II traseler belirsizdir (indetermine) ve anormal fetal asit–baz durumunu öngörmez; Kategori III traseler anormaldir, bazal değişkenliğin yokluğuna eşlik eden tekrarlayan geç veya değişken deselerasyonlar ya da bradikardi veya sinüzoidal örüntü içerir ve anormal asit–baz durumunu öngörür [[K7 s. 1651]].</li>
      <li><strong>Bazal kalp hızı (normal 110–160 atım/dk):</strong> Prematürite, hafif fetal hipoksi, koryoamniyonit, maternal ateş, anneye verilen ilaçlar (antikolinerjikler veya β-agonistler) ve nadiren hipertiroidide yükselir; postterm gebelik, fetal kalp bloğu ve fetal asfikside azalır [[K7 s. 1651]].</li>
      <li><strong>Bazal değişkenlik ve sinüzoidal örüntü:</strong> Atımdan atıma (R–R) değişkenlik minimal (<code>&lt;5</code>), orta (<code>6–25</code>) veya belirgin (<code>&gt;25 atım/dk</code>) olarak sınıflanır; otonom sistem sağlığını yansıtır ve sürekli azalması fetal asfiksinin güçlü bir göstergesidir [[K7 s. 1651–1652]]. SSS depresanları (opioidler, barbitüratlar, uçucu anestezikler, benzodiazepinler, magnezyum sülfat), atropin, prematürite, fetal aritmiler ve anensefali de değişkenliği azaltır [[K7 s. 1652]]. Düzgün sinüs dalgasına benzeyen sinüzoidal örüntü fetal depresyonla (hipoksi, ilaçlar, Rh izoimmünizasyonuna ikincil anemi) ilişkilidir [[K7 s. 1652]].</li>
      <li><strong>Akselerasyonlar:</strong> <code>15 saniyeden</code> uzun süren <code>≥15 atım/dk</code> artışlardır; genellikle 32. haftadan itibaren fetal hareketlerle ilişkilidir (saatte <code>15–40</code> kez) ve katekolamin artışı ile vagal tonus azalmasıyla gelişerek normal oksijenasyonu yansıtır [[K7 s. 1652]]. Fetal uyku, opioid/magnezyum/atropin ve hipoksi akselerasyonları azaltır; skalp veya vibroakustik uyarıyla akselerasyon alınması güven vericidir, hem değişkenliğin hem akselerasyonların yokluğu ise fetal bozulma belirtisidir [[K7 s. 1652]].</li>
    </ul>
  </div>

  <table class="tablo kl18e-tablo">
    <thead>
      <tr>
        <th>Deselerasyon / izlem</th>
        <th>Mekanizma ve görünüm</th>
        <th>Klinik yorum ve tedavi</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Erken (Tip I) deselerasyon</td>
        <td>Kasılma sırasında fetal başın sıkışmasına veya boynun gerilmesine bağlı vagal yanıt; genellikle <code>10–40 atım/dk</code> düşüş ve kasılmanın tam ayna görüntüsüdür [[K7 s. 1652]]</td>
        <td>Başın inişi sırasında görülür ve genellikle fetal distresle ilişkili değildir [[K7 s. 1652]]</td>
      </tr>
      <tr>
        <td>Geç (Tip II) deselerasyon</td>
        <td>Plasental yetersizlik zemininde azalan PO2'nin atriyal kemoreseptörler üzerindeki etkisine bağlı olarak kasılma zirvesinde veya sonrasında ortaya çıkan (bazen <code>5 atım/dk</code> kadar hafif) yavaşlamadır [[K7 s. 1652–1653]]</td>
        <td>Normal değişkenlikle birlikte akut hipotansiyon/hipoksemi sonrası görülebilir ve tedaviyle düzelir; azalmış değişkenlikle birlikteliği uzamış asfiksiyi gösterir ve fetal skalp örneklemesi endikasyonu olabilir; değişkenliğin tamamen kaybolması ise derhal doğumu gerektiren kötü bir bulgudur [[K7 s. 1653]]</td>
      </tr>
      <tr>
        <td>Değişken (Tip III) deselerasyon</td>
        <td>En sık görülen tiptir; başlangıç, süre ve büyüklüğü (sıklıkla <code>&gt;30 atım/dk</code>) değişkendir, ani başlar ve umbilikal kord kompresyonu ile aralıklı kord akımı düşüşüne bağlıdır [[K7 s. 1654–1655]]</td>
        <td>FKH <code>&lt;60 atım/dk</code> altına indiğinde, fetal bradikardi <code>&gt;60 saniye</code> sürdüğünde veya tekrarlayan bradikardi örüntüsü <code>&gt;30 dakika</code> devam ettiğinde tipik olarak fetal asfiksiyle ilişkilidir [[K7 s. 1655]]</td>
      </tr>
      <tr>
        <td>Fetal skalp pH ve intrauterin tedavi</td>
        <td>Skalp laktat, fetal puls oksimetre ve ST segment analizinde deneyim sınırlıdır; zarlar açıldıktan sonra ölçülen fetal skalp kanı pH'ı yalancı negatif/pozitif sonuçlar verebilse de en yaygın yardımcı yöntemdir [[K7 s. 1655]]</td>
        <td>Skalp <code>pH &gt;7,20</code> genellikle canlı yenidoğanla, <code>pH &lt;7,20</code> ise sıklıkla (her zaman değil) deprese yenidoğanla ilişkilidir ve FKH ile birlikte yorumlanarak hızlı operatif doğum gerektirir [[K7 s. 1655]]. İntrauterin tedavide pozisyon değişimi (LUD), O2, IV sıvı/efedrin ve oksitosin azaltımı uygulanır; düzelmeyen stres ve asidoz acil doğum gerektirir [[K7 s. 1655]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl18e_fkh', 'Fetal kalp hızı (FKH) 3 kategorili sistem ve deselerasyon örüntüleri', [
    'Erken (Tip I) baş kompresyonu vagal yanıtıdır ve distresle ilişkili değildir; Geç (Tip II) plasental yetersizliği yansıtır ve değişkenlik kaybıyla acil doğum gerektirir.',
    'Değişken (Tip III) deselerasyon en sıktır ve kord kompresyonuna bağlıdır; <60 atım/dk veya >60 sn sürerse fetal asfiksiyle ilişkilidir.',
    'FKH tek başına %35–50 yalancı pozitiflik taşır; intrauterin resüsitasyona (LUD, O2, efedrin/sıvı, oksitosini durdurma) yanıt vermeyen skalp pH <7,20 acil doğum gerektirir.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-apgar">
  <h2>Yenidoğanın genel bakımı, Apgar skoru ve mekonyum yönetimi</h2>
  <p class="intro">Her doğumda tek sorumluluğu yenidoğan olan nitelikli bir resüsitasyon görevlisi hazır bulunmalıdır; 1. ve 5. dakika Apgar skorlaması ile mekonyum varlığı doğum anındaki ilk müdahaleyi şekillendirir.</p>

  <p>Baş doğarken burun, ağız ve farenks puar enjektörle aspire edilir, gövde doğduktan sonra deri steril bir havluyla kurulanır [[K7 s. 1656]]. Umbilikal kord pulsasyonu durduğunda ya da yenidoğan solumaya başladığında kord klemplenir ve bebek yatağı hafif Trendelenburg pozisyonuna eğilmiş bir radyan ısıtıcıya konur [[K7 s. 1656]]. Buna karşın bebek belirgin şekilde deprese ise kord erken klemplenir ve resüsitasyona derhal başlanır [[K7 s. 1656]]. Normalde solunum <code>30 saniye</code> içinde başlar, <code>90 saniyede</code> düzenli hale gelir; solunum sayısı <code>30–60/dk</code> (göğüs oskültasyonuyla), kalp hızı ise <code>120–160 atım/dk</code> (kord tabanı palpasyonu veya prekordiyum oskültasyonuyla) olmalıdır ve yenidoğan mutlaka sıcak tutulmalıdır [[K7 s. 1656]].</p>

  <p>Solunum ve kalp hızına ek olarak renk, kas tonusu ve refleks uyarılabilirliği değerlendirilir; doğumdan <code>1 ve 5 dakika</code> sonra kaydedilen <strong>Apgar skoru (Tablo 41–7)</strong> yenidoğanın en değerli klinik değerlendirmesi olmayı sürdürür [[K7 s. 1657]]. <code>1. dakika skoru</code> sağkalımla yakından ilişkilidir; <code>5. dakika skorunun</code> ise uzun dönem nörolojik sonuçlarla ilişkisi sınırlıdır [[K7 s. 1657]]. Skoru <code>8–10</code> olan canlı yenidoğanlarda yalnızca ayak tabanına hafifçe vurma, sırtı ovma ve ek kurulama gibi nazik uyarılar gerekir; ardından koanal atreziyi dışlamak için her iki burun deliğinden, mideyi aspire etmek ve özofagus atrezisini dışlamak için ise ağızdan nazikçe bir kateter geçirilir [[K7 s. 1658]].</p>

  <table class="tablo kl18e-tablo">
    <thead>
      <tr>
        <th>Apgar bulgusu (Tablo 41–7)</th>
        <th>0 puan / 1 puan</th>
        <th>2 puan ve klinik anlam</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Kalp hızı (atım/dk) &amp; Solunum çabası</td>
        <td>KH: <code>0</code> (Yok) · <code>1</code> (&lt;100/dk); Solunum: <code>0</code> (Yok) · <code>1</code> (Yavaş, düzensiz) [[K7 s. 1658]]</td>
        <td>KH <code>2</code> (&gt;100/dk); Solunum <code>2</code> (İyi, güçlü ağlıyor); kalp hızı ve solunum resüsitasyon kararında temel göstergedir [[K7 s. 1656, 1658]]</td>
      </tr>
      <tr>
        <td>Kas tonusu &amp; Refleks uyarılabilirliği</td>
        <td>Tonus: <code>0</code> (Gevşek) · <code>1</code> (Bir miktar fleksiyon); Refleks: <code>0</code> (Yanıt yok) · <code>1</code> (Yüz buruşturma) [[K7 s. 1658]]</td>
        <td>Tonus <code>2</code> (Aktif hareket); Refleks <code>2</code> (Ağlama) [[K7 s. 1658]]</td>
      </tr>
      <tr>
        <td>Renk</td>
        <td><code>0</code> (Her taraf mavi veya soluk) · <code>1</code> (Gövde pembe, ekstremiteler mavi) [[K7 s. 1658]]</td>
        <td><code>2</code> (Her taraf pembe); santral siyanozun değerlendirilmesi oksijenasyon kararında önemlidir [[K7 s. 1658, 1660]]</td>
      </tr>
    </tbody>
  </table>

  <p>Amniyotik sıvıda <strong>mekonyum</strong> bulunması veya bulunmaması (doğumların yaklaşık <code>%10–%12</code>'sinde) yenidoğanın doğumdaki ilk yönetimini doğrudan etkiler [[K7 s. 1658]]. Özellikle <code>42. gebelik haftasından</code> sonra fetal distres sıklıkla amniyotik sıvıya koyu mekonyum salınmasıyla birliktedir [[K7 s. 1658]]. Stres sırasında gelişen fetal iç çekme tarzında solunum hareketleri bol miktarda mekonyumlu amniyotik sıvının akciğerlere girmesine yol açar; bebek doğumda soluk almaya başladığında mekonyum trakea ve büyük hava yollarından akciğerin periferine doğru ilerler [[K7 s. 1658]]. Koyu ya da partiküllü mekonyum küçük hava yollarını tıkayarak mekonyumla boyanmış yenidoğanların <code>%15</code>'inde ağır solunum sıkıntısına yol açabilir ve bu bebeklerde persistan fetal dolaşım gelişebilir [[K7 s. 1658]]. Ayrıca mekonyum aspirasyonlu yenidoğanlarda pnömotoraks görülme sıklığı belirgin yükselmiştir (tüm vajinal doğumlardaki <code>%1</code>'e karşılık <code>%10</code>) [[K7 s. 1659]]. Bebekte solunum yokluğu ya da solunum depresyonu yoksa ince sulu mekonyum için baş perineden veya sezaryende uterustan çıkarken orofarenksin puarla dikkatlice aspire edilmesi dışında ek aspirasyon gerekmez [[K7 s. 1659]]. Koyu mekonyumda bazı klinisyenler ilk soluk öncesi entübasyon ve tüp geri çekilirken özel aspirasyon cihazıyla (mekonyum kesilene dek en fazla <code>3 kez</code>) trakeal aspirasyon uygular; ancak son kanıtlar deprese bebekte dahi bu işlemin yararını sorgulamıştır [[K7 s. 1659]]. Ardından pasif regürjitasyonu önlemek için mide aspire edilir, yüz maskesiyle ek oksijen verilir ve bebek yakından gözlenir [[K7 s. 1659]].</p>

  ${sekil('kl18e_apgar', 'Etkileşimli Apgar skoru hesaplayıcısı ve 1. dakika triyajı', [
    'Apgar 8–10: canlı yenidoğan (yalnız kurula, nazik uyar, koanal/özofagus atrezisi kontrolü).',
    'Apgar 5–7 (hafif asfiksi): yüze %100 O2 üflenirken taktil uyarı; Apgar 3–4 (orta): balon-maske ile geçici PBV.',
    'Apgar 0–2 (ağır depresyon): derhal endotrakeal entübasyon ve gerekirse göğüs kompresyonları.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-nrp">
  <h2>Deprese yenidoğan bakımı, ventilasyon ve göğüs kompresyonu</h2>
  <p class="intro">Yenidoğanların yaklaşık %6'sı ileri yaşam desteği gerektirir; intrauterin asfiksi en sık neden olduğundan resüsitasyonun odak noktası etkin akciğer ventilasyonu ve oksijenasyondur.</p>

  <p>Çoğunluğu <code>1500 g</code>'ın altında olan deprese yenidoğanların resüsitasyonunda hava yolu ve ventilasyonu yöneten, gerektiğinde göğüs kompresyonu uygulayan en az iki görevli yer alır; üçüncü bir görevlinin varlığı ise intravasküler kateter yerleştirilmesini ve sıvı ya da ilaç uygulamasını büyük ölçüde kolaylaştırır [[K7 s. 1659]]. Anneye bakım veren anestezi uygulayıcısı yalnızca anneyi tehlikeye atmadığı durumlarda ve kısa süreli yardım edebilir; bu nedenle neonatal resüsitasyondan esas olarak ayrı bir ekip sorumludur [[K7 s. 1659]].</p>

  <p>Neonatal depresyonun en sık nedeni intrauterin asfiksi olduğundan resüsitasyonda odak noktası solunum ve oksijenasyondur; bunun yanında <strong>hipovolemi</strong> de önemli oranda katkıda bulunur [[K7 s. 1659]]. Umbilikal kordun erken klemplenmesi, klempleme öncesinde bebeğin introitus seviyesinin üzerinde tutulması, prematürite, maternal hemoraji, sezaryen sırasında plasentanın kesilmesi, sepsis ve ikizden ikize transfüzyon yenidoğan hipovolemi etkenleridir [[K7 s. 1659]]. Bebek solunum çabalarına hızla yanıt vermiyorsa damar yolu açılıp kan gazı alınmalı ve pnömotoraks (<code>%1</code> sıklık) ile birlikte trakeoözofageal fistül (<code>1:3000–5000</code>) veya doğumsal diyafragma hernisi (<code>1:2000–4000</code>) gibi hava yolu anomalileri akla gelmelidir [[K7 s. 1659–1660]].</p>

  <p><strong>1. dakika Apgar skoruna göre gruplama</strong> resüsitasyon kararını hızlandırır: hafif asfiktik yenidoğanlarda (Apgar <code>5–7</code>) yüzüne <code>%100 oksijen</code> üflenirken yalnız taktil uyarı yeterlidir; orta derecede asfiktiklerde (Apgar <code>3–4</code>) balon ve maskeyle geçici destekli pozitif basınçlı ventilasyon gerekir; ağır deprese yenidoğanlar (Apgar <code>0–2</code>) ise derhal entübe edilmeli ve gerekirse göğüs kompresyonlarına başlanmalıdır [[K7 s. 1660]]. Ayrıca oksijen satürasyonu avuç içi puls oksimetreyle izlenip endotrakeal yerleştirme kapnografiyle doğrulanır; transkütan oksijen sensörleri doku oksijenasyonunu göstermede yararlı olsa da başlangıçta dengeye ulaşmaları zaman alır [[K7 s. 1661]].</p>

  <div class="card">
    <p><strong>Pozitif basınçlı ventilasyon (PBV) ve entübasyon kuralları:</strong></p>
    <ul>
      <li><strong>PBV endikasyonları:</strong> Apne, iç çekme tarzında solunum (gasping), <code>%100 oksijene</code> rağmen kalıcı santral siyanoz veya kalp hızının sürekli <code>&lt;100 atım/dakika</code> olmasıdır [[K7 s. 1660]].</li>
      <li><strong>Şekil 41–5 hedefleri:</strong> Zorlu solunum veya kalıcı siyanozda pozisyon, hava yolu temizliği, SpO2 izlemi, gerekirse ek O2 ve CPAP düşünülür; hedef preduktal SpO2 1. dk <code>%60–65</code>, 2. dk <code>%65–70</code>, 3. dk <code>%70–75</code>, 4. dk <code>%75–80</code>, 5. dk <code>%80–85</code>, 10. dk <code>%85–95</code> [[K7 s. 1656–1657]].</li>
      <li><strong>Pozisyon ve basınçlar:</strong> Boynun aşırı fleksiyonu/ekstansiyonu tıkanıklık yaptığından omuzların altına <code>1 inç (~2,5 cm)</code> yüksekliğinde havlu konur [[K7 s. 1660]]. Balon-maske PBV <code>%100 O2</code> ile <code>30–60 soluk/dk</code> hızında verilir; ilk soluklar <code>40 cm H2O</code>'ya kadar çıkabilse de sonraki basınçlar <code>30 cm H2O</code>'yu aşmamalıdır ve <code>8F</code> tüple mide dekompresyonu ventilasyonu kolaylaştırır; yeterlilik oskültasyon ve göğüs hareketiyle denetlenir [[K7 s. 1660]].</li>
      <li><strong>Entübasyon endikasyonları ve araçları:</strong> Etkisiz veya uzamış maske ventilasyonu, ilaç uygulama gereksinimi ya da KAH'nin kompresyon sınırında kalması entübasyon gerektirir [[K7 s. 1660]]. Düz bleydler (<code>Miller 00, 0 veya 1</code> ve videolaringoskop neonatal bleydleri) kullanılarak <code>&lt;1 kg</code> için <code>2,5 mm</code>, <code>1–2 kg</code> için <code>3,0 mm</code>, <code>&gt;2 kg</code> için <code>3,5 mm</code> ETT yerleştirilir [[K7 s. 1660]]. Hiyoid kemik üzerine küçük parmakla bası larenksi görünür kılar; doğru çap <code>20 cm H2O</code> basınçta hafif kaçakla, dudak düzeyi derinliği ise genellikle <code>6 cm + ağırlık (kg)</code> kuralıyla doğrulanır [[K7 s. 1660–1661]]. Avuç içi puls oksimetre, kapnografi ve sağ bronş entübasyonunun dışlanması şarttır; <code>&gt;2,5 kg</code> zor hava yolunda (örneğin Pierre Robin) <code>LMA no. 1</code> yararlı olabilir [[K7 s. 1661]].</li>
    </ul>
  </div>

  <p><code>%100 oksijenle 30 saniyelik</code> yeterli ventilasyon sonrasında KAH <code>&lt;60 atım/dakika</code> kalırsa (veya K7 metninde belirtildiği gibi <code>60–80 atım/dk</code> aralığında olup artmıyorsa) göğüs kompresyonlarına başlanır; KAH <code>60–80</code> ve yükseliyorsa ventilasyon sürdürülüp bebek izlenir [[K7 s. 1660–1662]]. Göğsü ellerle çevreleyerek meme başı çizgisinin hemen altına yerleştirilen <strong>iki başparmak tekniği</strong>, iki parmak tekniğine göre daha yüksek tepe sistolik ve koroner perfüzyon basınçları sağladığından genellikle tercih edilir; alternatif iki parmak tekniğinde parmaklar sternumun alt üçte birine dik konur [[K7 s. 1662–1663]]. K7 kompresyon hızını <code>120/dk</code>, şekillerde sternal basıyı yaklaşık <code>1 cm</code> olarak verir [[K7 s. 1662–1663]]. Kompresyon derinliği göğsün ön–arka çapının yaklaşık <strong>üçte biri</strong> kadar ve palpe edilebilir nabız oluşturacak güçte olmalıdır; ventilasyonla <code>3:1</code> oranında dönüşümlü uygulanarak dakikada <code>90 kompresyon ve 30 ventilasyon</code> verilir ve spontan KAH <code>&gt;80 atım/dakikayı</code> aştığında kompresyonlar durdurulur [[K7 s. 1662–1663]].</p>

  <p class="atlas-not"><strong>Atlas notu:</strong> K7 metni kompresyonu KAH <code>60–80</code> ve artmıyorsa da önerir (Şekil 41–5'te eşik <code>&lt;60</code>); güncel AHA/AAP 2025 önerisi 30 sn etkin ventilasyona karşın KAH &lt;60/dk ise 3:1 oranda dakikada 90 kompresyon + 30 soluk (toplam 120 olay/dk) ve ön–arka çapın 1/3'ü derinliğidir.</p>

  <p class="atlas-not"><strong>Atlas notu:</strong> K7 PBV ve uyarıyı %100 O2 ile önerir; güncel AHA/AAP ve ERC önerisi term bebekte %21, preterm (&lt;35 hf) bebekte %21–30 O2 ile başlayıp preduktal SpO2 hedeflerine göre titre etmek, %100 O2'yi göğüs kompresyonuna ayırmaktır.</p>

  ${sekil('kl18e_nrp', 'Neonatal resüsitasyon algoritması: PBV, entübasyon ve göğüs kompresyonu', [
    'Isıtma, kurulama ve 2,5 cm omuz altı havluyla hava yolu açma sonrası ilk 30 sn içinde solunum ve KAH değerlendirilir.',
    'PBV (%100 O2, 30–60/dk, ilk ≤40 sonrası ≤30 cm H2O) apne, gasping veya KAH <100/dk durumunda hemen başlatılır.',
    'ETT boyutları (<1 kg 2,5 mm; 1–2 kg 3,0 mm; >2 kg 3,5 mm), derinlik = 6 + kg cm; 30 sn PBV sonrası KAH <60/dk ise 3:1 göğüs kompresyonu yapılır.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-ilac">
  <h2>Yenidoğanda damar yolu, hacim resüsitasyonu ve ilaçlar</h2>
  <p class="intro">Etkin ventilasyon ve göğüs kompresyonuna karşın yanıt vermeyen bradikardi veya asistolide umbilikal ven yoluyla vasküler erişim, hacim genişletme ve hedefli farmakoterapi hayat kurtarıcıdır.</p>

  <p>En kolay ve tercih edilen vasküler yol umbilikal venin <code>3,5F veya 5F</code> kateterle kanülasyonudur [[K7 s. 1663]]. Kateter ucu <strong>deri düzeyinin hemen altında</strong> durmalı ve serbest kan geri dönüşü sağlamalıdır; daha ileri ilerletilmesi hipertonik solüsyonların doğrudan karaciğere infüzyonuyla karaciğer hasarına yol açabilir [[K7 s. 1663–1664]]. Alternatif ilaç yolu periferik ven ya da endotrakeal tüptür [[K7 s. 1663]]. Umbilikal arterlerden birinin kanülasyonu sürekli kan basıncı, kan gazı ve oksijenasyon izlemine olanak verse de teknik olarak daha zordur; ne artere ne vene kesinlikle hava verilmemelidir [[K7 s. 1663]].</p>

  <p>Resüsitasyon gerektiren prematüre bebeklerin yaklaşık <strong>üçte ikisi</strong> doğumda hipovolemiktir; tanı fizik muayene ve resüsitasyona zayıf yanıtla konur, kan basıncı intravasküler hacimle korele olduğundan rutin ölçülür (normal değer <code>1–2 kg</code> bebekte <code>50/25 mm Hg</code>, <code>&gt;3 kg</code> bebekte <code>70/40 mm Hg</code>) [[K7 s. 1664]]. Düşük kan basıncı ve solukluk saptandığında <code>10 mL/kg</code> Laktatlı Ringer, serum fizyolojik veya anne kanıyla çapraz karşılaştırılmış O Rh-negatif kan ile hacim genişletme yapılır; hipokalsemi, hipermagnezemi ve hipoglisemi daha nadir hipotansiyon nedenleridir [[K7 s. 1664]].</p>

  <table class="tablo kl18e-tablo">
    <thead>
      <tr>
        <th>İlaç / solüsyon</th>
        <th>Doz ve veriliş hızı</th>
        <th>Endikasyon ve kritik uyarı</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Epinefrin</td>
        <td><code>0,01–0,03 mg/kg</code> (1:10 000 solüsyondan <code>0,1–0,3 mL/kg</code>) her <code>3–5 dk</code>; damar yolu yoksa <code>1 mL SF</code> içinde ETT [[K7 s. 1664]]</td>
        <td>Yeterli ventilasyon ve göğüs kompresyonuna rağmen asistoli veya spontan KAH <code>&lt;60 atım/dk</code> sürerse verilir [[K7 s. 1664]]</td>
      </tr>
      <tr>
        <td>Nalokson</td>
        <td><code>0,1 mg/kg IV</code> veya <code>0,2 mg/kg IM</code> [[K7 s. 1664]]</td>
        <td>Doğumun son 4 saatinde anneye verilen opioidlere bağlı solunum depresyonunu geri çevirir; kronik opioid kullanan annelerin bebeklerinde yoksunluk belirtileri tetikleyebilir [[K7 s. 1664]]</td>
      </tr>
      <tr>
        <td>Sodyum bikarbonat (<code>%4,2</code>; <code>0,5 mEq/mL</code>)</td>
        <td><code>2 mEq/kg</code>; infüzyon hızı en fazla <code>1 mEq/kg/dakika</code> [[K7 s. 1664]]</td>
        <td>Yalnız yeterli ventilasyon sağlandığında ve kan gazıyla belgelenmiş ağır metabolik asidozda (veya <code>&gt;5 dk</code> uzamış resüsitasyonda) verilir; hızlı infüzyon hipertonisite ve İKK riski taşır, UVK karaciğerde olmamalıdır [[K7 s. 1664]]</td>
      </tr>
      <tr>
        <td>Kalsiyum glukonat, Glukoz, Dopamin ve Sürfaktan</td>
        <td>Ca glukonat <code>100 mg/kg</code> (CaCl2 <code>30 mg/kg</code>); <code>%10 Glukoz</code> <code>8 mg/kg/dk</code>; Dopamin <code>5 mcg/kg/dk</code>; RDS'de ETT sürfaktan [[K7 s. 1664–1665]]</td>
        <td>Kalsiyum yalnız belgelenmiş hipokalsemi veya maternal Mg intoksikasyonunda; glukoz yalnız belgelenmiş hipoglisemide (<code>&lt;35 mg/dL</code>) verilir [[K7 s. 1664–1665]]</td>
      </tr>
    </tbody>
  </table>

  <p>Yenidoğanda hipoglisemi (kan şekeri <code>&lt;35 mg/dL</code>) özellikle sezaryenle doğurtulan bebeklerde <code>%10</code>'a kadar oranlarda gelişebileceğinden kan glukozu mutlaka ölçülmelidir; ancak hiperglisemi hipoksik nörolojik defisiti ağırlaştırdığı için <code>%10 glukoz (8 mg/kg/dk)</code> yalnızca belgelenmiş hipoglisemide uygulanmalıdır [[K7 s. 1665]]. Benzer şekilde kalsiyum glukonat (<code>100 mg/kg</code>) ya da kalsiyum klorür (<code>30 mg/kg</code>) yalnızca belgelenmiş hipokalsemide veya maternal magnezyum tedavisinden kaynaklanan hipermagnezemi (hipotansif, hipotonik ve vazodilate görünüm) şüphesinde verilmelidir [[K7 s. 1664–1665]].</p>

  ${sekil('kl18e_ilac', 'Yenidoğan vasküler erişim, sıvı ve resüsitasyon ilaç dozları', [
    'UVK (3,5F/5F) deri yüzeyinin hemen altında tutulur; prematüre hipovolemisinde 10 mL/kg LR, SF veya O(-) kan verilir.',
    'Epinefrin 0,01–0,03 mg/kg (1:10 000) 3–5 dk’da tekrarlanır; kronik maternal opioid öyküsünde nalokson yoksunluk tetikleyebilir.',
    'Bikarbonat ≤1 mEq/kg/dk (İKK uyarısı), kalsiyum Mg/Ca↓ için, glukoz ise hiperglisemik nöron hasarı nedeniyle yalnız <35 mg/dL olguda verilir.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-nonobstetrik">
  <h2>Gebede non-obstetrik cerrahi ve teratojenik duyarlılık</h2>
  <p class="intro">Gebe kadınların %1–%2'si gebelik sırasında cerrahi gerektirir; yönetim hem gebeliğin maskelediği akut karın belirtilerini tanımaya hem de uteroplasental perfüzyonla erken organogenezi korumaya odaklanır.</p>

  <p>Birinci trimesterde en sık uygulanan girişim laparoskopidir; tüm gebelikler boyunca ise en sık genel cerrahi işlemleri apendektomi (<code>1:1500</code> gebelik) ve kolesistektomidir (<code>1:2000–10 000</code> gebelik), ayrıca bazı hastalarda servikal yetersizlik için serklaj gerekebilir [[K7 s. 1665]]. Gebeliğin fizyolojik etkileri akut hastalığın klinik belirtilerini değiştirdiğinden ve tanıyı güçleştirdiğinden hastalar ileri ya da komplike tabloyla başvurabilir; gebeliğe bağlı fizyolojik yük de anne adayında morbidite ve mortalite riskini artırır [[K7 s. 1665]]. Gebelik fizyolojisi ve plasental ilaç transferi için <a href="#/dersler/fizyoloji/82">Fizyoloji 82</a> ile <a href="#/dersler/fizyoloji/83">Fizyoloji 83</a> derslerine bakılabilir.</p>

  <p>Cerrahi ve anestezinin fetüs üzerinde hem erken hem de uzun dönem olumsuz etkileri ortaya çıkabilir [[K7 s. 1665]]. Anne adayında gelişen hipotansiyon, hipovolemi, ağır anemi, hipoksemi ve belirgin sempatik tonus artışı uteroplasental dolaşımdan oksijen ve besin geçişini ciddi ölçüde bozarak intrauterin fetal asfiksiye zemin hazırlar [[K7 s. 1665–1666]]. Ayrıca cerrahi girişimin ve altta yatan akut hastalığın oluşturduğu stres özellikle uterus komşuluğundaki karın içi ameliyatların ardından erken doğum eylemini tetikleyebilir [[K7 s. 1666]]. Bununla birlikte gebelikte laparoskopi güvenle uygulanabilir; hafif–orta derecede maternal hiperventilasyon sağlanması ve hem insüflasyon basıncının hem de işlem süresinin sınırlandırılması fetal asidoz derecesini sınırlar [[K7 s. 1666]].</p>

  <div class="card">
    <p><strong>Teratojenik duyarlılığın üç dönemi ve ajan seçimi:</strong></p>
    <ul>
      <li><strong>İlk 2 hafta:</strong> Teratojenler embriyo üzerinde "ya hep ya hiç" kuralıyla ya öldürücü etki gösterir ya da hiç etki yapmaz [[K7 s. 1666]].</li>
      <li><strong>3–8. haftalar (en kritik dönem):</strong> Organogenezin gerçekleştiği evredir; bu sıradaki ilaç maruziyeti büyük yapısal ve gelişimsel anomalilere yol açabilir [[K7 s. 1666]].</li>
      <li><strong>8. haftadan itibaren:</strong> Organogenez tamamlanıp organ büyümesi sürer; maruziyet genellikle yalnızca küçük morfolojik anomaliler yapsa da önemli fizyolojik bozukluklar ve büyüme geriliği oluşturabilir [[K7 s. 1666]].</li>
      <li><strong>Anesteziklerin teratojenitesi:</strong> Hayvan çalışmalarında yoğun incelenmesine karşın geriye dönük insan çalışmaları kesin sonuç vermemiştir; azot protoksit ve benzodiazepinlerin olası teratojenitesine dair eski kaygılar doğrulanmamış olsa da tüm ajanlara maruziyet en düşük düzeyde tutulmalı ve K7 yazarlarının belirttiği gibi yalnız gereken ajanlar verilmelidir (yazarların pratiğinde azot protoksit hiç, benzodiazepinler nadiren gerekir) [[K7 s. 1666]].</li>
    </ul>
  </div>

  ${sekil('kl18e_teratojen', 'Gebede non-obstetrik cerrahi: teratojenik dönemler ve fetal koruma', [
    '0–2. hafta: ya öldürücü etki ya etkisiz; 3–8. hafta: organogenez (büyük yapısal anomali riski); >8. hafta: büyüme geriliği.',
    'Maternal hipotansiyon, hipoksemi, hipovolemi ve sempatik artış uteroplasental perfüzyonu bozarak fetal asfiksi tetikler.',
    'Laparoskopide düşük insüflasyon basıncı, kısa süre ve hafif–orta hiperventilasyon fetal asidozu sınırlar.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-olgu">
  <h2>Olgu tartışması: 24 haftalık gebede apandisit ve cerrahi planı</h2>
  <p class="intro">K7 Bölüm 41 sonundaki 31 yaşında, 24 haftalık gebede akut apandisit olgusu; anestezi tekniği seçimi, perioperatif fetal monitörizasyon ve cerrahi zamanlaması kararlarını somutlaştırır.</p>

  <p>İkinci trimesterin sonuna doğru (<code>20–24. gebelik haftalarından</code> sonra) gebeliğe özgü majör fizyolojik değişikliklerin çoğu artık gerçekleşmiş durumdadır [[K7 s. 1666]]. Uygulanabildiğinde rejyonal anestezi; mide içeriğinin pulmoner aspirasyonu ile başarısız entübasyon risklerini azaltmak ve fetüsün ilaca maruziyetini en aza indirmek için genel anesteziye tercih edilir [[K7 s. 1666]]. Hasta supin pozisyonda yatarken mutlaka sola lateral uterus deplasmanı korunmalıdır [[K7 s. 1666]]. Toplam fetal ilaç maruziyeti <strong>spinal anestezi</strong> ile en az düzeydedir; ayrıca spinal anestezi, epidurale kıyasla istem dışı intravasküler enjeksiyon veya büyük epidural dozların kazara intratekal verilmesi riskini taşımadığı için avantajlı olabilir [[K7 s. 1666–1667]].</p>

  <p>Öte yandan genel anestezi hasta konforunu güvence altına alır ve volatil bir ajan kullanıldığında preterm uterus kasılmalarını dahi baskılayabilir; buna karşılık halojenli bir anestezikle birlikte verilmeden tek başına uygulanan azot protoksitin uterin kan akımını azalttığı bildirilmiştir [[K7 s. 1667]]. Çoğu durumda rejyonal anestezi tercih edilse de yöntem hastaya, anesteziyoloğa ve cerrahinin niteliğine göre bireyselleştirilmelidir: <strong>spinal anestezi</strong> genellikle açık apendektomiler için yeterliyken, <strong>genel anestezi</strong> laparoskopik apendektomi dâhil tüm laparoskopik girişimler için uygundur [[K7 s. 1667]].</p>

  <div class="card">
    <p><strong>Perioperatif izlem, cerrahi zamanlama ve kontrollü hipotansiyon:</strong></p>
    <ul>
      <li><strong>Özel monitörizasyon (≥24 hafta):</strong> Standart monitörlere ek olarak <code>24 hafta</code> veya daha ileri gebeliği bulunan bir kadında fetal kalp hızı ve uterin aktivite cerrahiden hemen önce ve anesteziden derlenme sırasında Doppler ile tokodinamometre aracılığıyla izlenmelidir [[K7 s. 1667]]. Düzenli, organize uterin kasılmalar saptandığında ritodrin gibi bir β-adrenerjik agonistle erken başlanan tedavi genellikle erken doğum eylemini durdurur; magnezyum sülfat ile oral veya rektal indometazin de tokolitik olarak kullanılabilir [[K7 s. 1667]].</li>
      <li><strong>Elektif vs yarı-elektif cerrahi zamanlaması:</strong> Gebelikte tüm elektif ameliyatlar <strong>doğumdan 6 hafta sonrasına</strong> ertelenmeli, rutin olarak yalnızca anne veya fetüs için acil ve doğrudan tehdit oluşturan ameliyatlar yapılmalıdır [[K7 s. 1667]]. Kanser, kalp kapak hastalığı ya da intrakraniyal anevrizma gibi yarı-elektif veya ivedi işlemlerin zamanlaması anne sağlığına yönelik tehditle fetal iyilik halini dengeleyecek şekilde bireyselleştirilir [[K7 s. 1667]].</li>
      <li><strong>Kontrollü hipotansiyon ve kardiyopulmoner baypas:</strong> Kapsamlı kanser cerrahilerinde kan kaybını azaltmak amacıyla kontrollü (kasıtlı) hipotansif anestezide nitroprussid, nitrogliserin ve hidralazin gebelikte görünür bir fetal bozulma olmadan kullanılabilmiştir; ancak fetüsün olgunlaşmamış karaciğeri siyanür yıkım ürününü metabolize etmekte sınırlı kalabileceğinden yüksek dozlardan ve uzun süreli <strong>nitroprussid</strong> infüzyonlarından kaçınılmalıdır [[K7 s. 1667]]. Gebelerde kardiyopulmoner baypas da başarıyla uygulanmıştır [[K7 s. 1667]].</li>
    </ul>
  </div>

  <p class="atlas-not"><strong>Atlas notu:</strong> K7 tüm elektif cerrahilerin doğumdan 6 hafta sonrasına ertelenmesini vurgularken, ertelenemeyen yarı-elektif girişimlerde 3–8. haftalık organogenez döneminden çıkılmış olan ikinci trimester pratikte en güvenli pencere kabul edilir.</p>

  ${sekil('kl18e_apandisit', 'Olgu tartışması: 24 haftalık gebede apandisit ve non-obstetrik cerrahi planı', [
    'Açık apendektomide spinal anestezi (en az ilaç maruziyeti), laparoskopik apendektomide genel anestezi uygundur; supinde LUD korunur.',
    '≥24 hafta gebede ameliyat öncesi ve derlenmede Doppler FKH + tokodinamometre izlenir; kasılmalarda ritodrin, MgSO4 veya indometazin verilir.',
    'Tüm elektif cerrahiler postpartum 6. haftaya ertelenir; yüksek doz ve uzun nitroprussid infüzyonlarından fetal siyanür riski nedeniyle kaçınılır.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">K7 Bölüm 41'deki fetal–neonatal resüsitasyon ve gebede non-obstetrik cerrahi konularına dayalı 3 adet beşli D/Y sorusu.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18e-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18e-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18e-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl18e-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <p><strong>Senaryo.</strong> 26 haftalık gebeliği olan 30 yaşındaki bir hasta akut apandisit tanısıyla acil laparoskopik apendektomiye alınıyor. Hastanın preoperatif değerlendirmesinde hafif taşikardi mevcut, diğer sistem bulguları olağan saptanıyor. Ameliyat öncesi FKH 140 atım/dk ve reaktif bulunuyor.</p>
    <p><strong>Soru.</strong> Gebede non-obstetrik cerrahinin fetüs açısından başlıca risklerini, bu hastada laparoskopik apendektomi için anestezi tekniği ve ventilasyon/pozisyon yönetimini ve doğumdan sonra doğacak olası bir preterm bebeğin ilk 60 saniyedeki resüsitasyon basamaklarını özetleyiniz.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Cerrahi zamanlaması ve fetal riskler:</strong> Elektif ameliyatlar postpartum 6. haftaya ertelense de akut apandisit maternal ve fetal tehdit oluşturduğundan acilen opere edilir [[K7 s. 1667]]. Teratojenik organogenez dönemi (3–8. haftalar) geçilmiştir; ancak maternal hipotansiyon, hipovolemi, anemi, hipoksemi ve sempatik artış uteroplasental transferi bozarak fetal asfiksi ve preterm eylem tetikleyebilir [[K7 s. 1665–1666]].</li>
    <li><strong>Anestezi tekniği ve laparoskopi yönetimi:</strong> Açık apendektomide spinal tercih edilse de laparoskopik apendektomide genel anestezi uygundur [[K7 s. 1667]]. Supinde sola uterus deplasmanı uygulanır; fetal asidozu sınırlamak için hafif–orta maternal hiperventilasyon sağlanır, insüflasyon basıncı ve işlem süresi sınırlandırılır ve gereksiz N2O/benzodiazepinden kaçınılır [[K7 s. 1666]].</li>
    <li><strong>Perioperatif özel izlem (≥24 hafta):</strong> Cerrahiden hemen önce ve anesteziden derlenme sırasında Doppler FKH ile tokodinamometre izlemi yapılır; düzenli kasılma başlarsa β-agonist (ritodrin), MgSO4 veya oral/rektal indometazin ile tokoliz uygulanır [[K7 s. 1667]].</li>
    <li><strong>Preterm yenidoğan resüsitasyon basamakları:</strong> Ayrı görevli ekip tarafından radyan ısıtıcı, kurulama ve 2,5 cm omuz altı havluyla hava yolu sağlanır; apne veya KAH &lt;100/dk ise %100 O2 ile 30–60/dk PBV (ilk ≤40, sonrası ≤30 cm H2O) başlatılır; 30 sn PBV sonrası KAH &lt;60/dk ise 3:1 oranda iki başparmak göğüs kompresyonu ve gerekirse 0,01–0,03 mg/kg epinefrin + 10 mL/kg sıvı verilir [[K7 s. 1656, 1660–1664]].</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Sınavda FKH'deki Erken (Tip I), Geç (Tip II) ve Değişken (Tip III) deselerasyonların uterus kasılmasıyla zaman ilişkisini ve bebek ETT derinlik formülünü (6 cm + ağırlık kg) net ifade ediniz.</div>
  <div class="note plain"><b>Ek sorular.</b> Sınav yöneticisi preterm bebekte glukoz infüzyonunun neden yalnızca belgelenmiş hipoglisemide (&lt;35 mg/dL) verilmesi gerektiğini veya umbilikal ven kateterinin neden derine itilmemesi gerektiğini sorabilir.</div>
</section>

<section class="wrap blk ders-sec" id="kl18e-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Fetal resüsitasyon intrauterin LUD, O2, sıvı/efedrin ve oksitosin azaltımıyla başlar; FKH tek başına <code>%35–%50</code> yalancı pozitiflik verir, değişkenlik kaybıyla gelen geç deselerasyonlar ve skalp <code>pH &lt;7,20</code> acil doğum gerektirir [[K7 s. 1651–1655]].</li>
    <li>Apgar <code>8–10</code> hafif uyarı ve atrezi kontrolü ister; mekonyum <code>%10–%12</code> doğumda görülür, mekonyum aspirasyonunda pnömotoraks riski <code>%10</code>'a çıkar ve güncel kanıt deprese bebekte dahi rutin trakeal aspirasyonu sorgulamaktadır [[K7 s. 1658–1659]].</li>
    <li>PBV endikasyonlarında <code>%100 O2</code> ile <code>30–60/dk</code> (≤30 cm H2O) uygulanır; ETT çapları <code>2,5/3,0/3,5 mm</code>, derinlik <code>6 + kg cm</code> ve göğüs kompresyonu oranı <code>3:1</code> (KAH &gt;80'de durdurulur) şeklindedir [[K7 s. 1660–1663]].</li>
    <li>UVK deri düzeyinin hemen altında tutulur; prematüre hipovolemisinde <code>10 mL/kg</code>, asistolide <code>0,01–0,03 mg/kg epinefrin</code> verilir; glukoz yalnız belgeli hipoglisemide (<code>&lt;35 mg/dL</code>) ve bikarbonat yalnız ağır asidozda (≤1 mEq/kg/dk) uygulanır [[K7 s. 1663–1665]].</li>
    <li>Teratojenik duyarlılık en yüksek <code>3–8. haftalardadır</code>; elektif cerrahiler doğum sonrası 6. haftaya ertelenir, açık apendektomide spinal, laparoskopide genel anestezi + LUD + düşük insüflasyon basıncı tercih edilir [[K7 s. 1666–1667]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="18e"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/18d">← Önceki: Komplike gebelik: preeklampsi/HELLP, antepartum–postpartum kanama ve AFE</a>
    <a href="#/dersler/klinik/19a">Sonraki: Pediatrik anatomik–fizyolojik gelişim ve farmakolojik farklar →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl18e-1'] = soru(
    1,
    'Fetal kalp hızı (FKH) monitörizasyonu ve intrauterin resüsitasyon hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 41 · Obstetrik anestezi',
    [
      {
        t: 'Erken (Tip I) deselerasyonlar plasental yetersizliği yansıtır ve kasılma zirvesinden sonra başlar.',
        d: false,
        n: 'Yanlış. Erken deselerasyon baş sıkışması/boyun gerilmesine vagal yanıttır, kasılmanın ayna görüntüsüdür ve genellikle distresle ilişkili değildir; plasental yetersizlik ve zirve sonrası düşüş geç (Tip II) deselerasyonun özelliğidir [[K7 s. 1652–1653]].'
      },
      {
        t: 'Geç (Tip II) deselerasyonlara bazal değişkenliğin tamamen ortadan kalkması eşlik ediyorsa ağır dekompansasyonu ve acil doğum gereksinimini gösterir.',
        d: true,
        n: 'Doğru. Plasental yetersizliğe bağlı geç deselerasyonlarda değişkenliğin tamamen kaybolması kötü prognoz işaretidir ve derhal doğum gerektirir [[K7 s. 1652–1653]].'
      },
      {
        t: 'Fetal kalp hızı monitörizasyonunun tek başına fetal bozulmayı öngörmedeki yalancı pozitiflik oranı %5’in altındadır.',
        d: false,
        n: 'Yanlış. Tek başına FKH monitörizasyonu %35–%50 oranında yüksek bir yalancı pozitiflik taşır; bu yüzden fetal skalp pH gibi ek verilerle desteklenebilir [[K7 s. 1651, 1655]].'
      },
      {
        t: 'Değişken (Tip III) deselerasyonlar umbilikal kord kompresyonuyla ilişkilidir; FKH 60/dk’nın altına inerse veya bradikardi 60 sn’den uzun sürerse tipik olarak fetal asfiksiyle ilişkilidir.',
        d: true,
        n: 'Doğru. Değişken deselerasyonlar kord kompresyonuna bağlıdır ve <60 atım/dk, >60 sn ya da >30 dk tekrarlayan örüntüde fetal asfiksiyle ilişkilidir [[K7 s. 1654–1655]].'
      },
      {
        t: 'Fetal skalp kanı pH değerinin 7,20’nin üzerinde bulunması acil operatif sezaryen doğumu için mutlak bir göstergedir.',
        d: false,
        n: 'Yanlış. Skalp pH >7,20 genellikle canlı ve aktif yenidoğanla ilişkilidir; operatif doğum gerektiren eşik pH <7,20 düzeyidir [[K7 s. 1655]].'
      }
    ]
  );

  VERI.sorular['kl18e-2'] = soru(
    2,
    'Neonatal resüsitasyon, entübasyon, göğüs kompresyonu ve yenidoğan ilaçlarıyla ilgili aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 41 · Obstetrik anestezi',
    [
      {
        t: 'Pozitif basınçlı ventilasyon sonrası endotrakeal tüpün dudak düzeyindeki doğru derinliği genellikle 6 cm artı bebeğin kilogram cinsinden ağırlığına eşittir.',
        d: true,
        n: 'Doğru. ETT “uçtan dudağa” derinliği tipik olarak 6 cm + ağırlık (kg) formülüyle hesaplanır ve <1 kg 2,5 mm, 1–2 kg 3,0 mm, >2 kg 3,5 mm tüp kullanılır [[K7 s. 1660–1661]].'
      },
      {
        t: 'Umbilikal ven kateterinin (3,5F veya 5F) ucu, ilaçların doğrudan karaciğere ulaşması için karaciğer düzeyine kadar ilerletilmelidir.',
        d: false,
        n: 'Yanlış. Uç deri düzeyinin hemen altında olmalı ve serbest kan geri dönüşü vermelidir; kateterin fazla ilerletilmesi hipertonik solüsyonlarla doğrudan karaciğer hasarına yol açabilir [[K7 s. 1663–1664]].'
      },
      {
        t: 'Prematüre yenidoğanlarda hipoksik nöronal defisiti önlemek için kan şekeri ölçülmeden rutin olarak yüksek doz glukoz infüzyonu başlanmalıdır.',
        d: false,
        n: 'Yanlış. Hiperglisemi hipoksik nörolojik defisitleri kötüleştirdiği için glukoz (8 mg/kg/dk %10) yalnızca belgelenmiş hipoglisemide (<35 mg/dL) verilir [[K7 s. 1665]].'
      },
      {
        t: 'Doğumdan 1 dakika sonra kaydedilen Apgar skoru 0–2 arasında olan ağır deprese yenidoğanlar derhal entübe edilmeli ve gerekirse göğüs kompresyonu uygulanmalıdır.',
        d: true,
        n: 'Doğru. Apgar 5–7 uyarı+O2, 3–4 maske PBV ve 0–2 derhal entübasyon (± kompresyon) grubudur [[K7 s. 1660]].'
      },
      {
        t: 'Doğumun son 4 saatinde anneye verilen opioidlere bağlı yenidoğan solunum depresyonunu geri çevirmek için nalokson 0,1 mg/kg IV veya 0,2 mg/kg IM verilebilir.',
        d: true,
        n: 'Doğru. Bu dozlar kitapta verilir; kronik opioid kullanan annelerin bebeklerinde ise nalokson yoksunluk belirtilerini tetikleyebilir [[K7 s. 1664]].'
      }
    ]
  );

  VERI.sorular['kl18e-3'] = soru(
    3,
    'Gebede non-obstetrik cerrahi, teratojenik duyarlılık dönemleri ve olgu yönetimi hakkında aşağıdakilerden hangileri doğrudur?',
    'K7 Bölüm 41 · Obstetrik anestezi',
    [
      {
        t: 'İntrauterin yaşamın ilk 2 haftasındaki teratojen maruziyeti tipik olarak yalnızca küçük morfolojik anomalilere yol açar.',
        d: false,
        n: 'Yanlış. İlk 2 hafta ya hep ya hiç dönemi, 3–8. haftalar en kritik organogenez dönemi, >8. hafta ise büyüme/fizyolojik bozukluk dönemidir [[K7 s. 1666]].'
      },
      {
        t: 'Gebelik sırasında laparoskopi yapılacaksa hafif–orta derecede maternal hiperventilasyon ve insüflasyon basıncıyla sürenin sınırlandırılması fetal asidozu azaltır.',
        d: true,
        n: 'Doğru. Laparoskopi gebelikte güvenle uygulanabilir ve bu önlemler fetal asidoz derecesini sınırlar [[K7 s. 1666]].'
      },
      {
        t: 'Laparoskopik apendektomi için genel anestezi uygun bir tekniktir; açık apendektomide ise spinal anestezi genellikle yeterlidir.',
        d: true,
        n: 'Doğru. Spinal anestezi açık apendektomiler için genellikle yeterliyken, laparoskopik apendektomi dâhil laparoskopik girişimler için genel anestezi uygundur [[K7 s. 1667]].'
      },
      {
        t: 'Tüm elektif cerrahiler doğumdan 6 hafta sonrasına ertelenmeli; 24 hafta ve üzeri gebelikte acil cerrahi öncesi ve derlenmede FKH ve uterin aktivite izlenmelidir.',
        d: true,
        n: 'Doğru. Elektif cerrahi 6 hafta sonrasına ertelenir; ≥24 hafta gebede Doppler ve tokodinamometre ile preop ve derlenme izlemi yapılır [[K7 s. 1667]].'
      },
      {
        t: 'Gebede kontrollü hipotansif anestezi gerektiğinde yüksek doz ve uzun süreli sodyum nitroprussid infüzyonu fetüsün karaciğerinden hızla temizlendiği için ilk tercihtir.',
        d: false,
        n: 'Yanlış. Fetüsün olgunlaşmamış karaciğeri siyanür yıkım ürününü metabolize etmekte zorlanabileceğinden yüksek doz ve uzun süreli nitroprussid infüzyonundan kaçınılır [[K7 s. 1667]].'
      }
    ]
  );
})();
