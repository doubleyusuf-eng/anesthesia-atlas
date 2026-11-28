(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/18b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 18 · Ders 18b',
    baslik: 'Doğumda nöroaksiyel analjezi: epidural, KSE ve komplikasyonlar',
    lede: 'Doğum eyleminde perineal sinir blokları, tek başına spinal opioidler, lomber epidural tekniği, aktivasyon protokolü, komplikasyon yönetimi ve KSE/DPE yaklaşımları.',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-yolak">Sinir blokları ve evreler</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-opioid">Opioidler ve kontrendikasyonlar</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-teknik">Epidural teknik ve kateter</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-aktivasyon">Aktivasyon ve test dozu</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-komplikasyon">Komplikasyon yönetimi</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-kse">KSE, DPE ve acil GA</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-p1">Part I</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-p2">Part II</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-ozet">Özet</a>
</nav>

<section class="wrap blk ders-sec" id="kl18b-yolak">
  <h2>Doğum evrelerine göre ağrı yolakları ve perineal bloklar</h2>
  <p class="intro">Doğum analjezisinde bloke edilmesi gereken dermatomal düzey doğumun evresine göre değişir; non-nöroaksiyel perineal sinir blokları ise yalnızca diğer tekniklerin uygulanamadığı veya yetersiz kaldığı seçilmiş durumlarda tamamlayıcı rol oynar.</p>

  <p>Günümüzde tek başlarına veya birlikte uygulanan epidural ve intratekal teknikler, doğum eylemi ve doğum sırasında annenin uyanık ve iş birliğine açık kalmasını sağlarken mükemmel analjezi sunabildikleri için en sık tercih edilen yöntemlerdir [[K7 s. 1609]]. Gebeliğin temel fizyolojisi ve uterotonik farmakolojisi için <a href="#/dersler/fizyoloji/82">Fizyoloji 82</a> ile <a href="#/dersler/farmakoloji/26b">Farmakoloji 26b</a> derslerine bakılabilir.</p>

  <p>Diğer anestezi yöntemlerinin kullanılmadığı ya da yetersiz kaldığı ikinci evre doğumlarda pudendal sinir blokları perine anestezisi sağlamak amacıyla sıklıkla perineye lokal anestezik infiltrasyonuyla birleştirilir [[K7 s. 1609]]. Uygulama sırasında iğneyi transvajinal yolla her iki tarafta spina iskiadikanın altına yerleştirmek için özel bir Koback iğnesi veya Iowa trompeti adı verilen iğne kılavuzu kullanılır [[K7 s. 1609]]. İğne sakrospinöz ligamandan <code>1–1,5 cm</code> ilerletilir ve iğne aspirasyonunun negatif olduğu doğrulandıktan sonra her iki tarafa <code>10 mL %1 lidokain</code> veya <code>%2 kloroprokain</code> enjekte edilir [[K7 s. 1609]]. İğne kılavuzu enjeksiyon derinliğini sınırlandırarak fetüsü ve vajina duvarını iğneden korur; buna rağmen intravasküler enjeksiyon, retroperitoneal hematom ve retropsoas veya subgluteal apse gibi komplikasyonlar gelişebilir [[K7 s. 1609]].</p>

  <p>Paraservikal pleksus blokları görece yüksek fetal bradikardi oranıyla ilişkili bulunmaları nedeniyle artık kullanılmamaktadır [[K7 s. 1609]]. Enjeksiyon alanının uterus arterine çok yakın olması uterin arter vazokonstriksiyonuna, uteroplasental yetersizliğe ve fetal kanda lokal anestezik düzeylerinin yükselmesine yol açabilir [[K7 s. 1609]]. Benzer biçimde obstetrik kaudal enjeksiyonlar da lomber epidurale kıyasla daha az çok yönlü olduklarından büyük ölçüde terk edilmiştir [[K7 s. 1612]]. Perineal anestezi için etkili olsalar bile üst lomber ve alt torakal dermatomları bloke etmek için büyük hacimde lokal anestezik gerektirirler [[K7 s. 1612]]. Ayrıca kaudal enjeksiyonlar fetal başın normal rotasyonunu bozabilen erken pelvik kas paralizisi ve küçük de olsa kazara fetal ponksiyon riskiyle ilişkilendirilmiştir [[K7 s. 1612]].</p>

  <div class="card">
    <p><strong>Doğum evrelerine göre nöral blokaj hedefleri ve yöntem seçimi:</strong></p>
    <ul>
      <li><strong>Birinci evre analjezisi (T10–L1):</strong> Servikal dilatasyon ve uterus kasılmalarının visseral ağrısını gidermek için <code>T10–L1</code> duyu düzeyinde nöral blokaj gerekir [[K7 s. 1612]].</li>
      <li><strong>İkinci evre analjezisi (T10–S4):</strong> İkinci evrede perineal gerilme eklendiği için ağrı kontrolü <code>T10–S4</code> dermatomlarını kapsamalıdır [[K7 s. 1612]].</li>
      <li><strong>En etkili teknikler:</strong> Programlanmış aralıklı epidural bolus (PIEB) ve sürekli epidural analjezi doğum ağrısında en etkili yöntemlerdir; birinci evreyi rahatlattıkları gibi gerektiğinde ardından gelen vajinal doğum veya sezaryen anestezisi için de kullanılabilirler [[K7 s. 1612]].</li>
      <li><strong>Geç başvuran gebeler:</strong> Ağrı giderimine vajinal doğumdan hemen önce (ikinci evrede) başlanıyorsa tek enjeksiyonlu epidural, spinal veya kombine spinal–epidural (KSE) analjezi uygun olabilir [[K7 s. 1612]].</li>
    </ul>
  </div>

  ${sekil('kl18b_sinir', 'Doğum evreleri (T10–L1 vs T10–S4), pudendal ve paraservikal blok farkları', [
    'Birinci evre visseral ağrısı T10–L1 dermatomlarından taşınır; PIEB, sürekli epidural veya KSE tercih edilir.',
    'İkinci evrede S2–S4 pudendal somatik afferentler eklendiğinden blok T10–S4 düzeyine uzatılır.',
    'Pudendal blokta Koback iğnesi veya Iowa trompetiyle sakrospinöz ligamandan 1–1,5 cm ilerlenip 10 mL %1 lidokain/%2 kloroprokain verilir.',
    'Paraservikal blok uterin arter vazokonstriksiyonu ve fetal bradikardi; kaudal blok ise aşırı hacim, pelvik kas paralizisi ve fetal ponksiyon riskiyle terk edilmiştir.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-opioid">
  <h2>Spinal opioidler, lokal anestezik sinerjisi ve kontrendikasyonlar</h2>
  <p class="intro">Spinal opioidler veya lokal anestezikler tek başlarına da analjezi sağlayabilir; ancak ikisini birleştiren teknikler sinerji sayesinde doz gereksinimini azaltıp çoğu gebede daha güvenli ve tatmin edici ağrı kontrolü sunar.</p>

  <p>Opioidlerle lokal anestezikler arasındaki sinerji farklı etki mekanizmalarından kaynaklandığı için hem ilaç dozlarını hem de maternal yan etkileri düşürür, üstelik yenidoğanda belirgin depresyona yol açmaz [[K7 s. 1609–1610]]. Buna karşılık opioidler tek başına intratekal tek enjeksiyonla ya da epidural/intratekal kateterden aralıklı boluslarla verildiğinde doğum eylemi için görece yüksek dozlar gerekir [[K7 s. 1610]]. Örneğin doğum ağrısında <code>ED50</code> değeri epidural fentanil için <code>124 mcg</code>, epidural sufentanil için <code>21 mcg</code>'dır [[K7 s. 1610]]. Yüksek opioid dozları başta solunum depresyonu olmak üzere kaşıntı, bulantı, kusma ve sedasyon gibi yan etki riskini artırır; gelişen yan etkiler düşük doz intravenöz naloksonla (<code>0,1–0,2 mg/saat</code>) hafifletilebilir [[K7 s. 1610]].</p>

  <p>Yalnızca opioid içeren teknikler en çok spinal veya epidural anesteziyle oluşan fonksiyonel sempatektomiyi tolere edemeyecek yüksek riskli hastalarda değerlidir [[K7 s. 1610]]. Bu grup hipovolemi ile orta–ağır aort stenozu, Fallot tetralojisi, Eisenmenger sendromu veya pulmoner hipertansiyon gibi ciddi kardiyovasküler hastalığı bulunan gebeleri içerir [[K7 s. 1610]]. Lokal anestezik özellikleri bulunan meperidin dışında tek başına spinal opioidler motor blokaj veya sempatektomi oluşturmaz ve kadının ıkınma yeteneğini korur [[K7 s. 1610]]. Buna karşın analjezinin yetersiz kalabilmesi ve perineal gevşemenin sağlanamaması en önemli dezavantajlarıdır [[K7 s. 1610]].</p>

  <table class="tablo kl18b-tablo">
    <thead>
      <tr>
        <th>Yol ve ajan</th>
        <th>Doz, başlangıç ve süre</th>
        <th>Klinik etki ve uyarılar</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>İntratekal morfin (tek doz)</td>
        <td><code>0,1–0,3 mg</code> · Başlangıç <code>45–60 dk</code> · Süre <code>4–6 saat</code></td>
        <td>Birinci evrede uzun süreli analjezi sağlar; ancak başlangıcı yavaştır ve birçok gebede yeterli olmayabilir; daha yüksek dozlar yan etkiyi artırdığından morfin nadiren tek başına kullanılır [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>İntratekal kombine rejim</td>
        <td>Morfin <code>0,1–0,25 mg</code> + fentanil <code>12,5 mcg</code> veya sufentanil <code>5 mcg</code> · Başlangıç <code>5 dk</code></td>
        <td>Lipofilik opioid eklenmesi analjezinin çok daha hızlı (5 dk) başlamasını sağlar; eski sufentanil sonrası fetal bradikardi bildirimleri sonraki çalışmalarla doğrulanmamıştır [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>İntratekal kateter (aralıklı)</td>
        <td>Meperidin <code>10–15 mg</code>, fentanil <code>12,5–25 mcg</code> veya sufentanil <code>3–10 mcg</code></td>
        <td>Doğum eylemi boyunca yeterli aralıklı analjezi sağlar; intratekal opioid sonrası gelişebilen hipotansiyon analjezi ve dolaşımdaki katekolamin düşüşüne bağlı olabilir [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Epidural morfin (tek doz)</td>
        <td>Morfin <code>≥7,5 mg</code> · Başlangıç <code>30–60 dk</code> · Süre <code>12–24 saat</code></td>
        <td>Analjezi yalnızca erken birinci evrede yeterli olduğundan ve 12–24 saate kadar sürebilen gecikmiş solunum depresyonu riskini artırdığından önerilmez [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Epidural lipofilik opioidler</td>
        <td>Meperidin <code>50–100 mg</code> (<code>1–3 sa</code>); fentanil <code>50–150 mcg</code> veya sufentanil <code>10–20 mcg</code> (<code>5–10 dk</code>; <code>1–2 sa</code>)</td>
        <td>Fentanil ve sufentanil 5–10 dakikada az yan etkiyle analjezi verir; tek enjeksiyonlu epidural opioidler belirgin yenidoğan depresyonu yapmıyor görünse de tekrarlayan dozlarda dikkatli olunmalıdır [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Epidural kombine rejim</td>
        <td>Morfin <code>2,5 mg</code> + fentanil <code>25–50 mcg</code> veya sufentanil <code>7,5–10 mcg</code> · Süre <code>4–5 saat</code></td>
        <td>Yüksek doz tekli morfine göre daha az yan etkiyle daha hızlı başlangıçlı ve uzamış analjezi sağlar [[K7 s. 1611]]</td>
      </tr>
    </tbody>
  </table>

  <div class="card">
    <p><strong>Rejyonal anestezi kontrendikasyonları, antikoagülan aralıkları ve zorunlu resüsitasyon hazırlığı:</strong></p>
    <ul>
      <li><strong>Mutlak kontrendikasyonlar:</strong> Hastanın reddetmesi, enjeksiyon yerinde enfeksiyon, koagülopati, belirgin hipovolemi ve seçilen lokal anesteziğe gerçek alerji rejyonal blok için mutlak engeldir; ayrıca hastanın iş birliği yapamaması başarılı uygulamayı önleyebilir [[K7 s. 1612]].</li>
      <li><strong>Antikoagülasyon ve hemostaz:</strong> Tam antikoagülasyon nöroaksiyel blok riskini belirgin artırır; genel kural olarak subkütan fraksiyone olmayan heparinden sonraki <code>4–6 saat</code> veya düşük molekül ağırlıklı heparinden (DMAH) sonraki <code>10–12 saat</code> içinde rejyonal anestezi yapılmamalıdır [[K7 s. 1612]]. Trombositopeni ve eşzamanlı antitrombosit ajan kullanımı da spinal hematom riskini yükseltir [[K7 s. 1612]].</li>
      <li><strong>VBAC (sezaryen sonrası vajinal doğum):</strong> Doğum eylemi sırasında rejyonal analjezi için kontrendikasyon değildir [[K7 s. 1612]]. Epiduralin uterus rüptürü ağrısını maskeleyebileceği endişesi tek başına gerekçe değildir; çünkü analjezi olmadan bile tüm ayrışmalar ağrıya yol açmaz ve uterus tonusu ile kasılma örüntüsü değişiklikleri rüptürün daha güvenilir göstergeleri olabilir [[K7 s. 1612]].</li>
      <li><strong>Zorunlu resüsitasyon malzemeleri ve monitörler:</strong> Herhangi bir rejyonal blok yapılırken oksijen, aspirasyon, pozitif basınç cihazlı ventilasyon maskesi, çalışır laringoskop ve bleydler, <code>6 veya 6,5 mm</code> endotrakeal tüpler, oral/nazal hava yolları, IV sıvılar, efedrin, atropin, propofol ve süksinilkolin hemen ulaşılabilir olmalıdır [[K7 s. 1612–1613]]. Kan basıncı ve kalp hızı izlemi zorunludur; pulse oksimetre ile kapnograf hemen hazır tutulmalı ve zor hava yolu için videolaringoskop veya entübasyona olanak sağlayan laringeal maske hazır bulundurulmalıdır [[K7 s. 1613]].</li>
    </ul>
  </div>

  ${sekil('kl18b_opioid', 'Spinal opioid seçimi, doz-etki profilleri ve antikoagülan bekleme süreleri', [
    'Saf spinal opioidler sempatik ve motor blokaj oluşturmadan yüksek kardiyak riskli gebelerde analjezi sağlar.',
    'İntratekal morfinin yavaş (45–60 dk) başlangıcı 12,5 mcg fentanil veya 5 mcg sufentanil eklenerek 5 dakikaya düşürülür.',
    '≥7,5 mg epidural morfin 12–24 saat sürebilen gecikmiş solunum depresyonu riski nedeniyle önerilmez.',
    'Subkütan UFH sonrası 4–6 saat, DMAH sonrası 10–12 saat blok ertelenir; VBAC kontrendikasyon değildir.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-teknik">
  <h2>Lomber epidural analjezi: zamanlama, teknik ve kateter seçimi</h2>
  <p class="intro">Seyreltik lokal anestezik ve opioid karışımları kullanıldığında eylemin erken döneminde yerleştirilen epidural analjezi doğumu yavaşlatmaz ve olası bir acil sezaryende genel anesteziden kaçınmayı mümkün kılar.</p>

  <p>Obstetrisyen değerlendirmesinin ardından doğum eyleminin erken döneminde epidural analjezi başlatılabilir [[K7 s. 1613]]. Seyreltik lokal anestezik–opioid karışımları kullanıldığında epidural analjezi operatif (örneğin forsepsli) doğum oranını artırmaz, oksitosin gereksinimini yükseltmez ve sezaryen oranlarını artırmadığı gibi doğumun ilerleyişi üzerinde varsa bile minimal etki gösterir [[K7 s. 1613]]. Epidural analjeziyle otizm spektrum bozuklukları arasında bağlantı öne süren son raporlar ise doğum eyleminin süresini ve çocuğun gelişimini etkileyebilen diğer intrapartum risk faktörlerini dikkate almadıkları için yanıltıcıdır [[K7 s. 1613]]. Kateterin hasta henüz daha az ağrı çekerken yerleştirilmesi uygun pozisyonlamayı kolaylaştırır ve acil sezaryen gelişirse hazır işlevsel kateter sayesinde genel anesteziden kaçınılmasını sağlar [[K7 s. 1613]].</p>

  <p>İşlem sırasında hasta yan yatış veya oturur pozisyona alınabilir [[K7 s. 1613]]. Oturur pozisyon özellikle obez hastalarda orta hattın ve omurga yapılarının saptanmasını sıklıkla kolaylaştırır; ayrıca ikinci evrede vajinal doğum için verilen epidural dozlarda sakral yayılımı destekler [[K7 s. 1613]]. Deneyimli ellerde bile epidural aralığı saptamak güç olabildiğinden obstetrik hastalarda istem dışı dura ponksiyonu ("ıslak ponksiyon") insidansı klinisyenin deneyimine göre <code>%0,25–%9</code> arasındadır [[K7 s. 1613]]. Lomber omurganın bağ ve kanal anatomisi için <a href="#/dersler/anatomi/03a">Anatomi 03a</a> ve <a href="#/dersler/anatomi/03b">03b</a> derslerine bakılabilir.</p>

  <p>Klinisyenlerin çoğu orta hat yaklaşımını benimserken az sayıda uygulayıcı paramediyan yaklaşımı tercih eder [[K7 s. 1614]]. Gebede lomber epidural aralığın deriden ortalama derinliği <code>6 cm</code>'dir; <code>T10–S5</code> nöral blokajını sağlamak için <code>L3–4</code> veya <code>L4–5</code> aralığı genellikle en uygun giriş seviyesidir [[K7 s. 1614]]. İğne ilerletilirken direnç kaybını (LOR) tanımak amacıyla iki farklı yöntem ve gerektiğinde ultrason rehberliği kullanılır [[K7 s. 1614–1615]]:</p>

  <div class="card">
    <p><strong>Direnç kaybı teknikleri, ultrason rehberliği ve ıslak ponksiyon yönetimi:</strong></p>
    <ul>
      <li><strong>Tek elle sürekli basınç tekniği:</strong> Anesteziyologların çoğu steril serum fizyolojik dolu cam enjektörün pistonuna sürekli basınç uygularken epidural iğneyi hastanın sırtına dayadığı sol eliyle ilerletir; birçok uygulayıcı pistonun enjektör gövdesine yapışmadan serbestçe kaydığından emin olmak için serum fizyolojiğe sıkıştırılabilir küçük bir hava kabarcığı ekleyip pistona kısa zıplatmalar uygular [[K7 s. 1613–1615]].</li>
      <li><strong>İki elle aralıklı basınç (Weiss kanatlı iğne) tekniği:</strong> Bazı klinisyenler Weiss epidural iğnesinin kanatlarını iki elle tutarak iğneyi her seferinde <code>2–3 mm</code> ilerletir [[K7 s. 1614–1615]]. Bu ilerlemeler sırasında dokunsal geribildirimle iğnenin karşılaştığı direnç hissedilir ve adımlar arasında hava dolu LOR enjektörünün pistonuna kısa aralıklı basılar uygulanarak farklı doku yoğunlukları daha hassas biçimde ayırt edilir [[K7 s. 1614–1615]].</li>
      <li><strong>Hava hacmi sınırı:</strong> Direnç kaybını saptamak için hava kullanıldığında enjekte edilen hacim sınırlandırılmalıdır; epidural aralığa <code>&gt;2–3 mL</code> gibi büyük hacimlerde hava verilmesi yamalı veya tek taraflı analjeziyle ve baş ağrısıyla ilişkilendirilmiştir [[K7 s. 1614]].</li>
      <li><strong>Ultrason rehberliği:</strong> Epidural kateter yerleştirilmesine yardımcı olmak üzere önerilen ultrason rehberliği, uygulayıcının epidural aralığın derinliğini öngörmesini ve en uygun iğne açısını belirlemesini sağlar [[K7 s. 1614]]. Yararı en belirgin olarak anatomik işaretlerin zor seçildiği obez hastalardadır; ancak yüksek ölçüde kullanıcı bağımlı olması nedeniyle az sayıda uygulayıcı tarafından benimsenmiştir [[K7 s. 1614]].</li>
      <li><strong>İstem dışı dura ponksiyonu (ıslak ponksiyon) seçenekleri:</strong> (1) Epidural kateter subaraknoid aralığa ilerletilerek sürekli spinal analjezi ve anestezi için kullanılabilir (tipik rejim <code>1–3 mL/saat</code> hızında başlanan <code>%0,0625–%0,125 bupivakain + 2–3 mcg/mL fentanil</code> infüzyonudur); ya da (2) iğne tamamen çıkarılıp başka bir spinal düzeyden epidural yerleştirme tekrar denenir [[K7 s. 1615–1616]].</li>
    </ul>
  </div>

  <table class="tablo kl18b-tablo">
    <thead>
      <tr>
        <th>Kateter parametresi</th>
        <th>Seçim ve önerilen ölçü</th>
        <th>Fizyolojik ve teknik gerekçe</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Delik tasarımı</td>
        <td>Çok delikli (multi-orifice) kateter</td>
        <td>Tek delikli katetere kıyasla daha az tek taraflı blok yapar ve damar içi ya da intratekal yerleşimi değerlendirirken yalancı negatif aspirasyon insidansını büyük ölçüde azaltır [[K7 s. 1616]]</td>
      </tr>
      <tr>
        <td>Epidural aralık içi uzunluk</td>
        <td>Çok delikli <code>4–6 cm</code>; tek delikli <code>3–5 cm</code></td>
        <td><code>&lt;5 cm</code> gibi kısa uzunluklar obez hastalarda omurganın fleksiyon/ekstansiyon hareketleriyle kateterin epidural aralıktan çıkmasına yol açabilir; gereğinden uzun yerleştirme ise tek taraflı analjezi, epidural vene girme veya kateter düğümlenmesi riskini artırır [[K7 s. 1616]]</td>
      </tr>
      <tr>
        <td>Gövde ve uç yapısı</td>
        <td>Spiral telle güçlendirilmiş kateter, stilesiz yay/spiral uç</td>
        <td>Spiral telle güçlendirilmiş gövde kıvrılmaya (kinking) çok dirençlidir; özellikle stile olmadan kullanılan spiral veya yay biçimli uç daha seyrek ve daha hafif paresteziyle ilişkilidir [[K7 s. 1616]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl18b_epidural', 'Erişkin lomber epidural yerleşimde katmanlar, epidural iğne ve kateter konumu')}
</section>

<section class="wrap blk ders-sec" id="kl18b-aktivasyon">
  <h2>Çözelti seçimi, 1.–2. evre aktivasyonu ve test dozları</h2>
  <p class="intro">Lokal anestezik–opioid sinerjisi çok seyreltik karışımlarla motor gücü koruyarak güçlü analjezi sağlar; ancak negatif aspirasyon yanlış yerleşimi dışlamadığından her doz yavaş ve fraksiyone bir test dozu gibi verilmelidir.</p>

  <p>Epidural anestezi için lokal anestezik çözeltilerine opioid eklenmesi obstetrik pratiği kökten değiştirmiştir [[K7 s. 1616]]. Opioidler spinal opioid reseptörlerine, lokal anestezikler ise nöron aksonlarına etki ederek sinerji oluşturur; bu sayede her iki ajanın çok düşük konsantrasyonlarıyla mükemmel analjezi sağlanırken hipotansiyon ve ilaç toksisitesi azalır [[K7 s. 1616]]. Opioid eklenmezse yeterli analjezi için gereken <code>%0,25 bupivakain</code> veya <code>%0,2 ropivakain</code> gibi daha yüksek konsantrasyonlar eylem ilerledikçe hastanın etkili ıkınma yeteneğini bozabilir [[K7 s. 1616]].</p>

  <p>Doğum analjezisinde en yaygın karışım <code>%0,0625–%0,125</code> konsantrasyonda bupivakain veya ropivakain ile <code>2–3 mcg/mL fentanil</code> ya da <code>0,3–0,5 mcg/mL sufentanil</code> kombinasyonudur; genel kural olarak lokal anestezik konsantrasyonu düştükçe gereken opioid konsantrasyonu artar [[K7 s. 1616]]. Çok seyreltik <code>%0,0625</code> çözeltiler genellikle motor blok oluşturmaz ve seçilmiş gebelerin yürümesine ("yürüyen" veya "mobil" epidural) olanak tanır [[K7 s. 1617]]. Bupivakain uzun etki süresiyle popülerdir; ropivakain ise daha düşük kardiyotoksisite potansiyeli nedeniyle tercih edilebilir ancak eşanaljezik dozlarda ikisi de benzer derecede motor blok oluşturur [[K7 s. 1617]]. Epinefrinin test dozu dışında kullanımı (<code>1:800 000</code> veya <code>1:400 000</code> gibi çok seyreltik oranlar) eylemi yavaşlatabileceği endişesiyle tartışmalı olsa da karşılaştırmalı çalışmalar neonatal Apgar skorlarında, asit–baz dengesinde veya nörodavranışsal değerlendirmelerde fark göstermemiştir [[K7 s. 1617]].</p>

  <p>İlk epidural enjeksiyonlar iğne üzerinden (kateter geçişini kolaylaştırmak için) ya da kateter yerleştirildikten sonra (kateterin düzgün çalıştığını doğrulamak için) yapılabilir [[K7 s. 1617]]. Aktivasyon ve ikinci evre uzatmasında önerilen sıra aşağıda özetlenmiştir [[K7 s. 1617–1619]]:</p>

  <div class="card">
    <p><strong>Birinci ve ikinci evre epidural aktivasyon protokolü:</strong></p>
    <ol>
      <li><strong>Test dozu (kasılma arasında):</strong> İğne veya kateterin subaraknoid ya da damar içi yerleşimini sınamak için <code>1:200 000 epinefrinli 3 mL</code> lokal anestezik verilir [[K7 s. 1617]]. Birçok klinisyen istem dışı intravasküler enjeksiyonda daha az toksisite ve istem dışı intratekal enjeksiyonda daha hızlı spinal başlangıç sağladığından <code>%1,5 lidokain</code> kullanır; ağrılı kasılmalara bağlı taşikardiyle karışmaması için test dozu kasılmalar arasında uygulanır [[K7 s. 1617]].</li>
      <li><strong>Birinci evre başlangıç bolusu:</strong> <code>5 dakika</code> sonra damar içi veya intratekal bulgu yoksa hasta sırtüstü ve uterus sola yer değiştirmişken dozlar arası <code>1–2 dakika</code> beklenerek <code>5 mL</code>'lik artışlarla toplam <code>10 mL</code> karışım (<code>%0,1–%0,2 ropivakain</code> veya <code>%0,0625–%0,125 bupivakain</code> + <code>50–100 mcg fentanil</code> ya da <code>10–20 mcg sufentanil</code>) verilerek <code>T10–L1</code> duyu düzeyine ulaşılır [[K7 s. 1617–1618]].</li>
      <li><strong>Aktivasyon sonrası izlem:</strong> Vital bulgular <code>20–30 dakika</code> boyunca veya hasta stabil olana dek sık değerlendirilir; pulse oksimetri kullanılmalı ve kan basıncında ya da SpO2'de anlamlı düşüş gelişirse yüz maskesiyle oksijen başlanmalıdır [[K7 s. 1618]].</li>
      <li><strong>İdame yöntemleri:</strong> Ağrı döndükçe yukarıdaki bolus ve izlem basamakları tekrarlanabilir; alternatif olarak sürekli infüzyon (<code>%0,0625–%0,125</code> lokal anestezik + <code>1–5 mcg/mL fentanil</code> veya <code>0,2–0,5 mcg/mL sufentanil</code>; başlangıç <code>10 mL/saat</code>, aralık <code>5–15 mL/saat</code>), hasta kontrollü epidural analjezi (PCEA: tipik <code>5 mL</code> bolus, <code>5–10 dk</code> kilit, <code>0–12 mL/saat</code> bazal hız, <code>15–25 mL</code> 1 saatlik sınır — toplam ilacı azaltıp memnuniyeti artırabilir) veya programlanmış aralıklı bolus (PIEB: örneğin bazal infüzyon olmaksızın 30 dk'da bir <code>6 mL %0,0625 bupivakain</code> — bazal infüzyona göre memnuniyeti artırabilir) uygulanabilir [[K7 s. 1618]].</li>
      <li><strong>İkinci evre (S2–4) uzatması:</strong> Önceden kateter yoksa hasta oturur, kateter zaten yerindeyse yarı oturur veya oturur pozisyona alınır; kasılma arasında <code>3 mL</code> test dozu ve <code>5 dk</code> gözlem sonrası <code>10–15 mL</code> ek karışım her <code>1–2 dk</code>'da en fazla <code>5 mL</code> hızla verilir, ardından sırtüstü + sola uterus deplasmanıyla ilk 15 dk <code>1–2 dk</code>'da bir, sonrasında <code>5 dk</code>'da bir vital izlem yapılır [[K7 s. 1618–1619]].</li>
    </ol>
  </div>

  <p>Sürekli infüzyon sırasında etkili analjezinin kaybolması epidural kateterin bir kan damarına göç ettiğinin belirtisi olabilir; belirgin sistemik toksisite bulguları henüz ortaya çıkmayabileceği için yüksek şüphe gerekir [[K7 s. 1618]]. Kateterin durayı aşındırarak geçmesi ise alt ekstremitelerde yavaş ilerleyen motor blokaj ve yükselen duyu seviyesiyle kendini gösterir [[K7 s. 1618]]. Aspirasyonda kan veya BOS gelmese bile istem dışı intravasküler yerleşim oranı <code>%5–%15</code>, intratekal yerleşim oranı ise <code>%0,5–%2,5</code>'tir; doğru yerleştirilmiş kateter bile sonradan damara ya da dura içine aşınabileceğinden kateterden verilen <strong>her doz bir test dozu</strong> kabul edilmelidir [[K7 s. 1619]].</p>

  <p>İntratekal yerleşimi dışlamak için verilen <code>45–60 mg lidokain</code>, <code>7,5–10 mg bupivakain</code>, <code>6–8 mg ropivakain</code> veya <code>100 mg kloroprokain</code> test dozları, enjeksiyon intratekal ise <code>2–3 dk</code> içinde duysal blok ve <code>3–5 dk</code> içinde motor blok bulgusu verir [[K7 s. 1619]]. β-adrenerjik antagonist almayanlarda <code>15–20 mcg epinefrin</code> içeren test dozunun damar içi enjeksiyonu kalp hızını <code>30–60 sn</code> içinde tutarlı biçimde <code>20–30 atım/dk</code> artırır; ancak gebelerde kasılmalara bağlı spontan kalp hızı değişiklikleri bu yanıtı her zaman güvenilir olmaktan çıkarır [[K7 s. 1619]]. Bu nedenle kulak çınlaması, baş dönmesi, ağız çevresinde uyuşma ve metalik tat gibi erken SSS toksisitesi belirtilerinin sorgulanması ile seyreltik çözeltilerin her seferinde en fazla <code>5 mL</code> olarak yavaş enjekte edilmesi katastrofik komplikasyonlardan önce saptamayı kolaylaştırabilir [[K7 s. 1619–1620]].</p>

  ${sekil('kl18b_aktivasyon', '1.–2. evre epidural aktivasyon, idame ve kateter göçü algoritması', [
    '3 mL %1,5 lidokain + 1:200 000 epinefrin test dozu ağrı taşikardisinden ayırmak için kasılma arasında verilir.',
    '5 dk güvenlik gözlemi sonrası T10–L1 için 5+5 mL fraksiyone yükleme yapılır ve 20–30 dk yakından izlenir.',
    'PCEA toplam ilacı azaltıp PIEB memnuniyeti artırabilir; analjezi kaybı damar içi göçü, yükselen motor blok dura erozyonunu düşündürür.',
    'Negatif aspirasyona rağmen damar içi (%5–15) ve intratekal (%0,5–2,5) yerleşim görülebildiğinden her doz ≤5 mL artışlarla verilir.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-komplikasyon">
  <h2>Nöroaksiyel komplikasyonların yönetimi</h2>
  <p class="intro">Hipotansiyon, intravasküler lokal anestezik toksisitesi, istem dışı yüksek spinal veya subdural blok ve dura ponksiyonu sonrası baş ağrısı erken tanınmayı ve özgül acil tedavi protokollerini gerektirir.</p>

  <p><strong>Hipotansiyon</strong> genellikle başlangıç sistolik kan basıncında <code>&gt;%20</code> düşüş veya sistolik kan basıncının <code>&lt;100 mm Hg</code> olması şeklinde tanımlanır [[K7 s. 1620]]. Temel olarak sempatik tonusun azalmasına bağlıdır ve aortokaval bası ile dik ya da yarı dik pozisyonlar tarafından belirgin biçimde şiddetlendirilir [[K7 s. 1620]]. Tedavide IV <code>fenilefrin bolusları (40–120 mcg)</code>, ek oksijen, uterusun sola yer değiştirilmesi ve IV sıvı bolusu uygulanır [[K7 s. 1620]]. Epidural kateterden ilaç vermeden önce rutin kristalloid sıvı bolusu uygulamak hipotansiyonu önlemede etkili olmasa da gebe hastanın uygun intravenöz hidrasyonunun sağlanması önemlidir [[K7 s. 1620]]. Baş aşağı (Trendelenburg) pozisyonun kullanımı ise akciğer gaz değişimi üzerindeki potansiyel zararlı etkileri nedeniyle tartışmalıdır [[K7 s. 1620]].</p>

  <p><strong>İntravasküler enjeksiyon</strong> büyük bir tek bolus yerine küçük ve tekrarlayan dozlar kullanılmasıyla felaket gelişmeden erken saptanabilir [[K7 s. 1620]]. Toksik dozlarda lidokain veya kloroprokainin damar içi enjeksiyonu genellikle nöbetlerle ortaya çıkar; <code>20–50 mg IV propofol</code> nöbet aktivitesini sonlandırır ve hava yolu açıklığıyla yeterli oksijenasyonun korunması kritik olmakla birlikte süksinilkolin ve endotrakeal entübasyon nadiren gerekir [[K7 s. 1620]]. Buna karşılık bupivakainin damar içi enjeksiyonu nöbetle birlikte hızla gelişen kardiyovasküler kollapsa neden olabilir [[K7 s. 1620]]. Bu durumda kardiyak resüsitasyon son derece güçtür ve asidoz ile hipoksi direnci daha da artırır; bupivakain kardiyotoksisitesini geri çevirmede kademeli epinefrin dozlarıyla birlikte derhal başlatılan <code>%20 Intralipid</code> infüzyonu etkilidir ve ventriküler aritmilerin tedavisinde tercih edilen ajan <code>amiodaron</code>dur [[K7 s. 1620]].</p>

  <p class="atlas-not"><strong>Atlas notu:</strong> Lokal anestezik sistemik toksisitesinde (LAST) K7'deki kademeli düşük doz epinefrin vurgusu, standart kardiyak arrest boluslarının (≥1 mg) hipoksemi ve aritmileri kötüleştirip %20 Intralipid ile kardiyak kurtarmayı zayıflatabilmesiyle uyumludur.</p>

  <p><strong>İstem dışı intratekal (yüksek spinal) ve subdural enjeksiyon:</strong> Dura ponksiyonu enjeksiyondan hemen sonra fark edilse dahi lokal anesteziği geri aspire etme girişimi genellikle başarısız kalır [[K7 s. 1621]]. Hasta uterus sola deplase edilerek düz sırtüstü yatırılmalıdır; <strong>başın yükseltilmesi</strong> hipotansiyonun serebral kan akımı üzerindeki olumsuz etkilerini artırdığından bundan kesinlikle kaçınılmalıdır [[K7 s. 1621]]. Hipotansiyon fenilefrin ve IV sıvılarla hızla tedavi edilir; orta–ileri derece hipotansiyonda IV <code>epinefrin (10–50 mcg)</code> veya <code>vazopressin (0,4–2,0 ünite)</code> gerekebilir [[K7 s. 1621]]. Yüksek spinal seviye diyafram ve interkostal kas paralizisine yol açarsa endotrakeal entübasyon ve <code>%100 oksijenle</code> ventilasyon zorunludur [[K7 s. 1621]]. Gecikmiş başlangıçlı, beklenmedik yükseklikte ve sıklıkla yamalı veya tek taraflı blok fark edilmemiş <strong>subdural enjeksiyona</strong> bağlı olabilir ve aynı ilkelerle yönetilir [[K7 s. 1621]].</p>

  <table class="tablo kl18b-tablo">
    <thead>
      <tr>
        <th>Komplikasyon</th>
        <th>Mekanizma / ayırıcı tanı</th>
        <th>Tedavi ve klinik izlem</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Dural ponksiyon sonrası baş ağrısı (PDPH)</td>
        <td>Büyük epidural iğneyle istem dışı dura ponksiyonu sonrası azalmış intrakraniyal basınç ve kompansatuvar serebral vazodilatasyon gelişir; kafein yoksunluğu ve migren baş ağrıları da seyrek değildir [[K7 s. 1621]]</td>
        <td>Hafif olgularda ve geçici tedavide yatak istirahati, hidrasyon, oral analjezikler ve kafein sodyum benzoat (<code>200 mL/saat</code> hızında <code>1000 mL</code> IV sıvıya eklenen <code>500 mg</code>) etkili olabilir [[K7 s. 1621]]</td>
      </tr>
      <tr>
        <td>PDPH — ek farmakoloji ve kan yaması</td>
        <td>K7 bazı çalışmalarda IV gabapentin*, hidrokortizon ve oral teofilinin başarılı olduğunu bildirir (*K7'de IV gabapentin geçse de ruhsatlı preparatların oral olduğu bilinmelidir) [[K7 s. 1621]]</td>
        <td>Orta–şiddetli olguda <code>10–20 mL</code> epidural kan yaması gerekir; hastaların <code>%25–%50</code>'sinde gerekmeyeceğinden profilaktik yama önerilmez; 24 saat ertelenmesi etkinliği artırsa da yeni anne için 24 saat sırtüstü istirahat rahatsız edici ve güçtür [[K7 s. 1621]]</td>
      </tr>
      <tr>
        <td>İntrakraniyal subdural hematom</td>
        <td>Nadir geç komplikasyon</td>
        <td>Obstetrik hastalarda istem dışı dura ponksiyonundan <code>1–6 hafta</code> sonra nadir bir komplikasyon olarak bildirilmiştir [[K7 s. 1621]]</td>
      </tr>
      <tr>
        <td>Maternal ateş</td>
        <td>Sıklıkla koryoamniyonit olarak yorumlanıp yenidoğan sepsisi değerlendirmesi başlatabilir [[K7 s. 1621]]</td>
        <td>K7, bazı bildirimlerin aksine epidural anestezinin anne sıcaklığını etkilediğine veya yenidoğan sepsisini artırdığına dair açık kanıt olmadığını; sıcaklık artışının yüksek VKİ, nulliparite ve uzamış eylemle ilişkili olduğunu belirtir [[K7 s. 1621–1622]]</td>
      </tr>
    </tbody>
  </table>

  <p class="atlas-not"><strong>Atlas notu:</strong> K7 epiduralin anne sıcaklığını etkilediğine dair açık kanıt olmadığını söyler; güncel kanıt ise epidural analjezinin çoğunlukla enfeksiyon dışı (inflamatuvar) intrapartum ateş sıklığını artırdığını gösterir; sınavda K7'nin yüksek VKİ, nulliparite ve uzamış eylem vurgusunu bilmek önemlidir.</p>

  ${sekil('kl18b_komplikasyon', 'Hipotansiyon, LAST (%20 Intralipid), yüksek spinal, PDPH ve maternal ateş karar paneli', [
    'Hipotansiyon (>%20 düşüş veya SKB <100 mm Hg): fenilefrin 40–120 mcg + sola uterus deplasmanı + O2 + IV sıvı.',
    'LAST: lidokain nöbetinde propofol 20–50 mg; bupivakain kollapsında %20 Intralipid + kademeli epinefrin + amiodaron.',
    'Yüksek spinal: baş yükseltilmez; fenilefrin/epinefrin/vazopressin + solunum paralizisinde entübasyon ve %100 O2.',
    'PDPH: 10–20 mL kan yaması (profilaktik yama önerilmez); 1–6 haftalık geç dönemde subdural hematom unutulmamalıdır.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-kse">
  <h2>KSE, DPE, eyer bloğu ve vajinal doğumda genel anestezi</h2>
  <p class="intro">Kombine spinal–epidural (KSE) ve dura ponksiyonlu epidural (DPE) teknikleri hızlı analjezi ile kateter esnekliğini birleştirir; vajinal doğumda genel anestezi ise aspirasyon riski nedeniyle yalnızca gerçek acillerde seçilir.</p>

  <p>Kombine spinal ve epidural (KSE) teknikler özellikle doğum eyleminin erken döneminde şiddetli ağrısı bulunan hastalara ve doğumdan hemen önce analjezi/anestezi başlanan gebelere büyük yarar sağlar [[K7 s. 1622]]. Spinal iğneden intratekal opioid ve lokal anestezik enjekte edildikten sonra spinal iğne çekilir ve epidural iğneden bir epidural kateter yerleştirilir [[K7 s. 1622]]. Böylece intratekal ilaçlar hemen hemen anında ağrı kontrolü sağlarken eylemin erken ilerleyişini minimal etkiler; epidural kateter ise sonraki eylem, doğum analjezisi veya gerekirse sezaryen anestezisi için hazır bir uygulama yolu sunar [[K7 s. 1622]].</p>

  <p>İntratekal opioide küçük doz lokal anestezik eklenmesi opioid etkinliğini belirgin biçimde güçlendirip opioid gereksinimini düşürdüğünden, birinci evre analjezisi için sıklıkla koruyucu içermeyen <code>2,5 mg bupivakain</code> veya <code>3–4 mg ropivakain</code> ile birlikte <code>10–12,5 mcg fentanil</code> ya da <code>5 mcg sufentanil</code> kullanılır [[K7 s. 1622]]. Bazı çalışmalar KSE tekniğinin tek başına epidural analjeziye göre daha yüksek hasta memnuniyeti ve daha düşük PDPH insidansıyla ilişkili olabileceğini düşündürmektedir [[K7 s. 1622]]. <strong>Dura ponksiyonlu epidural (DPE)</strong> teknik ise spinal iğneyle durada bir delik oluşturulduğu ancak intratekal ilaç verilmediği bir KSE modifikasyonudur; daha az yan etkiyle doğum analjezisinin kalitesini artırabilir [[K7 s. 1622]].</p>

  <p>Hem KSE hem de DPE'de PDPH riskini en aza indirmek için <code>24–27G</code> kalem uçlu (pencil-point) spinal iğne (Whitacre, Sprotte veya Gertie Marx) seçilir [[K7 s. 1622]]. KSE ayrı omurga aralıklarından uygulanabilse de çoğu klinisyen aynı aralıkta <strong>iğne içinden iğne (needle-through-needle)</strong> tekniğini kullanır [[K7 s. 1622]]. Epidural aralığı saptamak için serum fizyolojik kullanılması bazen sıvının BOS ile karıştırılmasına yol açabilir [[K7 s. 1622]]. İğne içinden iğne tekniğinde önce epidural iğne epidural aralığa oturtulur, ardından içinden uzun bir spinal iğne geçirilerek subaraknoid aralığa ilerletilir; intratekal enjeksiyon ve spinal iğnenin çıkarılmasından sonra epidural kateter yerleştirilip epidural iğne çekilir [[K7 s. 1622–1623]]. <code>25G</code> veya daha ince spinal iğne kullanıldığında epidural kateterin spinal iğnenin açtığı dural delikten içeri geçme riski ihmal edilebilir düzeydedir; yine de kullanım öncesi dikkatli aspirasyon ve yavaş fraksiyone dozlama şarttır çünkü dural delik epidural ilaçların intratekal aralığa girişini kolaylaştırarak etkilerini güçlendirebilir [[K7 s. 1623]].</p>

  <p>Doğumdan hemen önce girişimsel vajinal doğum için uygulanan ve <strong>eyer bloğu (saddle block)</strong> olarak bilinen spinal anestezi derin perineal anestezi sağlar [[K7 s. 1623]]. <code>22G</code> veya daha ince kalem uçlu iğne (Whitacre, Sprotte veya Gertie Marx) PDPH olasılığını düşürür [[K7 s. 1623]]. Hiperbarik <code>3–4 mg tetrakain</code>, <code>2,5–5 mg bupivakain</code> veya <code>20–40 mg lidokain</code> mükemmel perineal anestezi verir; <code>12,5–25 mcg fentanil</code> veya <code>5–7,5 mcg sufentanil</code> eklenmesi bloğu belirgin güçlendirir [[K7 s. 1623]]. Biraz daha yüksek lokal anestezik miktarıyla <code>T10</code> duyusal düzeyi elde edilebilir; hiperbarik enjeksiyondan <code>3 dakika</code> sonra hasta uterus sola deplase edilerek litotomi pozisyonuna getirilir [[K7 s. 1623]].</p>

  <div class="card">
    <p><strong>Vajinal doğumda genel anestezi endikasyonları (Tablo 41–3):</strong></p>
    <p>Artmış aspirasyon riski nedeniyle gerçek bir acil durum dışında vajinal doğumda genel anesteziden kaçınılır; işlevsel epidural kateter varsa ve zaman izin veriyorsa alkalileştirilmiş <code>%2 lidokain</code> veya <code>%3 kloroprokain</code> ile hızlı rejyonal blok oluşturulabilir [[K7 s. 1623]]. Çoğu acil uterus gevşemesi gerektiren altı nadir endikasyon şunlardır [[K7 s. 1623–1624]]:</p>
    <ul>
      <li>İkinci evrede fetal distres ve tetanik uterus kontraksiyonları</li>
      <li>Makat ekstraksiyonu ile versiyon ve ekstraksiyon</li>
      <li>Retansiyone plasentanın elle çıkarılması ve inverte uterusun yerine yerleştirilmesi</li>
    </ul>
  </div>

  ${sekil('kl18b_kse', 'KSE, DPE, eyer bloğu ve vajinal doğumda acil genel anestezi karşılaştırması', [
    'KSE: 24–27G kalem uçlu iğneyle 2,5 mg bupivakain veya 3–4 mg ropivakain + 10–12,5 mcg fentanil / 5 mcg sufentanil.',
    'DPE: Dura kalem uçlu iğneyle delinir ancak intratekal ilaç verilmez; dural açıklık nedeniyle epidural titrasyon yavaş yapılır.',
    'Eyer bloğu: ≤22G kalem uçlu iğneyle hiperbarik blok sonrası litotomi + LUD için 3 dakika beklenir.',
    'Vajinal doğumda genel anestezi (Tablo 41–3): İkinci evre fetal distresi, tetanik kasılmalar, makat ekstraksiyonu, versiyon-ekstraksiyon, retansiyone plasenta ve inverte uterus.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">K7 Bölüm 41'deki nöroaksiyel doğum analjezisi, dozlar ve komplikasyon yönetimine dayalı 3 adet beşli D/Y sorusu.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18b-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18b-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl18b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <p><strong>Senaryo.</strong> 29 yaşında, ilk gebeliğinde termde olan ve doğumun birinci evresinde ağrısı şiddetlenen bir gebeye L3–4 aralığından epidural analjezi planlanıyor. Epidural kateter yerleştirildikten sonra verilen 3 mL %1,5 lidokain + 1:200 000 epinefrin test dozunun ardından gebede kulak çınlaması ve ağız çevresinde uyuşma gelişiyor. İkinci bir denemede kateter yeniden yerleştiriliyor ancak işlemden iki gün sonra ayağa kalkınca artan şiddetli frontal–oksipital baş ağrısı ortaya çıkıyor.</p>
    <p><strong>Soru.</strong> Doğum eyleminde güvenli epidural aktivasyon protokolünü, ilk test dozundaki klinik tabloyu ve iki gün sonra gelişen baş ağrısının ayırıcı tanı ile yönetimini anlatınız.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Evrelere göre hedef ve hazırlık:</strong> Birinci evre için T10–L1, ikinci evre için T10–S4 duysal blok gerekir; oksijen, aspirasyon, endotrakeal tüp (6–6,5 mm), videolaringoskop, propofol, süksinilkolin, efedrin/atropin ve %20 Intralipid hazır bulundurulur [[K7 s. 1612–1613, 1620]].</li>
    <li><strong>Güvenli aktivasyon ve test dozu yorumu:</strong> Aspirasyon negatif olsa bile %5–%15 intravasküler ve %0,5–%2,5 intratekal yerleşim olasıdır; test dozu yalancı taşikardiden kaçınmak için kasılmalar arasında verilir [[K7 s. 1617, 1619]]. Kulak çınlaması ve perioral uyuşma erken intravasküler lokal anestezik toksisitesini gösterir; ek doz verilmez, nöbet olursa propofol 20–50 mg verilir, bupivakain kollapsında %20 Intralipid + kademeli epinefrin + amiodaron uygulanır [[K7 s. 1619–1620]].</li>
    <li><strong>İdame ve ikinci evre uzatması:</strong> Yeni kateterde çok delikli kateter epidural aralığa 4–6 cm ilerletilir; 5 dk negatif test dozu sonrası T10–L1 için 10 mL (5+5 mL) %0,0625–%0,125 bupivakain/ropivakain + opioid ile yüklenir, PCEA veya PIEB ile sürdürülür [[K7 s. 1616–1618]]. Her ek doz ≤5 mL artışlarla test dozu gibi verilir [[K7 s. 1619]].</li>
    <li><strong>Baş ağrısının ayırıcı tanısı ve PDPH yönetimi:</strong> Postural özellik istem dışı dura ponksiyonu sonrası azalmış İKB ve kompansatuvar vazodilatasyona bağlı PDPH'yi düşündürür; kafein yoksunluğu ve migren de sorgulanır [[K7 s. 1621]]. Hafif olguda yatak istirahati, hidrasyon, analjezik ve kafein sodyum benzoat (500 mg/1 L @ 200 mL/saat) denenir; orta–şiddetli olguda 10–20 mL epidural kan yaması (profilaktik değil, tercihen 24 saat sonrası) uygulanır [[K7 s. 1621]]. Geç dönem (1–6 hafta) atipik baş ağrısında nadir intrakraniyal subdural hematom akılda tutulur [[K7 s. 1621]].</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Sınavda direnç kaybı tekniğinde geçilen ligaman sırasını (cilt → subkütan → supraspinöz ligaman → interspinöz ligaman → ligamentum flavum → epidural aralık) ve test dozunun hem intravasküler hem intratekal ayağını zamanlamasıyla söyleyiniz.</div>
  <div class="note plain"><b>Ek sorular.</b> Sınav yöneticisi hastada tek taraflı yükselmiş yamalı blok gelişirse subdural enjeksiyonu; genel anestezi gerektiren vajinal doğum durumlarında ise Tablo 41–3'teki 6 acil endikasyonu sorabilir.</div>
</section>

<section class="wrap blk ders-sec" id="kl18b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Birinci evre analjezisi <code>T10–L1</code>, ikinci evre <code>T10–S4</code> blokaj gerektirir; pudendal blok spina iskiadika altında <code>1–1,5 cm</code> derinlikten yapılırken paraservikal ve kaudal bloklar terk edilmiştir [[K7 s. 1609, 1612]].</li>
    <li>Tek başına spinal opioidler sempatektomiyi tolere edemeyen ağır kalp hastalarında yararlıdır; standart doğum analjezisinde ise <code>%0,0625–%0,125</code> bupivakain/ropivakain + düşük doz opioid sinerjisi motor bloğu azaltır [[K7 s. 1610, 1616]].</li>
    <li>Gebede epidural aralık ortalama <code>6 cm</code> derinliktedir; çok delikli kateter <code>4–6 cm</code> ilerletilir, hava direnç kaybı <code>≤2–3 mL</code> ile sınırlanır ve SC UFH için <code>4–6 saat</code>, DMAH için <code>10–12 saat</code> beklenir [[K7 s. 1612, 1614, 1616]].</li>
    <li>Negatif aspirasyon yanlış yerleşimi dışlamaz; her doz test dozu gibi <code>≤5 mL</code> artırımlarla verilir, hipotansiyonda IV fenilefrin (<code>40–120 mcg</code>) + sola deplasman, bupivakain LAST'ında derhal <code>%20 Intralipid</code> uygulanır [[K7 s. 1619–1620]].</li>
    <li>KSE ve DPE'de <code>24–27G</code> kalem uçlu spinal iğne kullanılır; eyer bloğu sonrası litotomi için <code>3 dakika</code> beklenir ve vajinal doğumda genel anestezi yalnızca acil uterus gevşemesi/distres durumlarında seçilir [[K7 s. 1622–1624]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="18b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/18a">← Önceki: Obstetrik anestezi riski ve non-nöroaksiyel doğum analjezisi</a>
    <a href="#/dersler/klinik/18c">Sonraki: Sezaryen anestezisi: rejyonal, genel ve acil sezaryen →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl18b-1'] = soru(
    1,
    'Doğum eyleminde perineal sinir blokları ve tek başına spinal opioid analjezisiyle ilgili aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 41 · Obstetrik anestezi',
    [
      {
        t: 'Paraservikal pleksus bloğu uterus arterine yakınlığı nedeniyle uterin vazokonstriksiyon ve fetal bradikardiye yol açabildiğinden artık kullanılmamaktadır.',
        d: true,
        n: 'Doğru. Uterus arteriyle yakın komşuluk uterin vazokonstriksiyona, uteroplasental yetersizliğe ve fetal kanda yüksek lokal anestezik düzeyine neden olur [[K7 s. 1609]].'
      },
      {
        t: 'Pudendal sinir bloğunda Iowa trompeti kılavuzu sakrospinöz ligamandan 4–5 cm ilerletilerek her iki tarafa 20 mL %0,5 bupivakain enjekte edilir.',
        d: false,
        n: 'Yanlış. İğne spina iskiadika altında sakrospinöz ligamandan 1–1,5 cm ilerletilir ve negatif aspirasyon sonrası 10 mL %1 lidokain veya %2 kloroprokain verilir [[K7 s. 1609]].'
      },
      {
        t: 'Ağır aort darlığı veya Eisenmenger sendromu gibi fonksiyonel sempatektomiyi tolere edemeyecek hastalarda tek başına spinal opioid teknikleri yararlıdır.',
        d: true,
        n: 'Doğru. Lokal anestezik özelliği olan meperidin dışında tek başına opioidler sempatektomi veya motor blok yapmaz ve bu yüksek riskli grupta tercih edilebilir [[K7 s. 1610]].'
      },
      {
        t: 'Epidural yolla 7,5 mg veya üzerindeki morfin dozları uzun süreli mükemmel ağrı kontrolü sağladığı için doğum analjezisinde rutin olarak önerilir.',
        d: false,
        n: 'Yanlış. ≥7,5 mg epidural morfin 12–24 saate kadar sürebilen gecikmiş solunum depresyonu riski ve yalnızca erken 1. evrede etkili olması nedeniyle önerilmez [[K7 s. 1611]].'
      },
      {
        t: 'Tek başına 0,1–0,3 mg intratekal morfinin analjezisi yaklaşık 5 dakikada başlar.',
        d: false,
        n: 'Yanlış. Tek başına intratekal morfinin başlangıcı 45–60 dakikadır; 5 dakikalık başlangıç ancak 0,1–0,25 mg morfine 12,5 mcg fentanil veya 5 mcg sufentanil eklenince elde edilir [[K7 s. 1611]].'
      }
    ]
  );

  VERI.sorular['kl18b-2'] = soru(
    2,
    'Doğumda lomber epidural analjezi tekniği, kateter seçimi ve antikoagülasyon kuralları hakkında aşağıdakilerden hangileri doğrudur?',
    'K7 Bölüm 41 · Obstetrik anestezi',
    [
      {
        t: 'Subkütan fraksiyone olmayan heparin dozundan 4–6 saat, düşük molekül ağırlıklı heparinden ise 10–12 saat geçmeden nöroaksiyel blok yapılmamalıdır.',
        d: true,
        n: 'Doğru. Antikoagülasyon ve trombositopeni spinal hematom riskini artırdığından bu bekleme sürelerine uyulmalıdır [[K7 s. 1612]].'
      },
      {
        t: 'Sezaryen sonrası vajinal doğum (VBAC) denemesinde epidural analjezi uterus rüptürü ağrısını maskeleyeceği için mutlak kontrendikedir.',
        d: false,
        n: 'Yanlış. VBAC rejyonal analjezi için kontrendikasyon değildir; uterus tonusu ve kasılma örüntüsü değişiklikleri ağrıdan daha güvenilir olabilir [[K7 s. 1612]].'
      },
      {
        t: 'Direnç kaybı tekniğinde epidural aralığa 2–3 mL’den fazla hava enjekte edilmesi yamalı veya tek taraflı analjeziye ve baş ağrısına yol açabilir.',
        d: true,
        n: 'Doğru. Hava ile direnç kaybı aranıyorsa verilen hava hacmi 2–3 mL ile sınırlandırılmalıdır [[K7 s. 1614]].'
      },
      {
        t: 'Çok delikli epidural kateterler yalancı negatif aspirasyon oranını düşürür ve epidural aralıkta 4–6 cm ilerletilmeleri optimal görünür.',
        d: true,
        n: 'Doğru. Çok delikli kateterler yalancı negatif aspirasyonu büyük ölçüde azaltır ve daha az tek taraflı blok yapabilir; 4–6 cm yeterli duyu düzeyi için en uygun uzunluktur [[K7 s. 1616]].'
      },
      {
        t: 'İstem dışı dura ponksiyonu gerçekleştiğinde epidural kateterin intratekal yerleştirilerek sürekli spinal analjezi amacıyla kullanılması kesinlikle yasaktır.',
        d: false,
        n: 'Yanlış. İstem dışı dura ponksiyonunda iki seçenekten biri iğneyi başka seviyeden denemek, diğeri ise kateteri subaraknoid aralığa yerleştirip sürekli spinal analjezi (%0,0625–%0,125 bupivakain + 2–3 mcg/mL fentanil, 1–3 mL/saat) uygulamaktır [[K7 s. 1615–1616]].'
      }
    ]
  );

  VERI.sorular['kl18b-3'] = soru(
    3,
    'Doğum analjezisinde komplikasyon yönetimi, KSE/DPE ve vajinal doğumda genel anestezi hakkında aşağıdakilerden hangileri doğrudur?',
    'K7 Bölüm 41 · Obstetrik anestezi',
    [
      {
        t: 'Epidural aktivasyon öncesi rutin kristalloid sıvı bolusu verilmesi nöroaksiyel hipotansiyonu önlemede kesin ve tek başına yeterlidir.',
        d: false,
        n: 'Yanlış. Uygun hidrasyon önemli olmakla birlikte epidural öncesi rutin kristalloid bolusu hipotansiyonu önlemede etkili bulunmamıştır; tedavide fenilefrin (40–120 mcg), sola deplasman ve O2 kullanılır [[K7 s. 1620]].'
      },
      {
        t: 'İntravasküler bupivakain enjeksiyonuna bağlı kardiyovasküler kollapsta derhal %20 Intralipid infüzyonu ve kademeli epinefrin başlanmalıdır.',
        d: true,
        n: 'Doğru. Bupivakain toksisitesinde %20 Intralipid infüzyonu ve kademeli epinefrin etkilidir; ventriküler aritmilerde ise amiodaron tercih edilir [[K7 s. 1620]].'
      },
      {
        t: 'İstem dışı yüksek spinal blok geliştiğinde beyin kan akımını düzeltmek için hastanın başı 30–45 derece yükseltilmelidir.',
        d: false,
        n: 'Yanlış. Başın yükseltilmesi hipotansiyonun serebral kan akımı üzerindeki olumsuz etkisini artırır ve bundan kaçınılmalıdır; hasta uterus sola deplase edilerek düz sırtüstü yatırılır [[K7 s. 1621]].'
      },
      {
        t: 'Dural ponksiyon sonrası baş ağrısında (PDPH) hastaların %25–%50’sinde gerekmediği için profilaktik epidural kan yaması önerilmez.',
        d: true,
        n: 'Doğru. Orta–şiddetli PDPH’de 10–20 mL epidural kan yaması uygulanır; profilaktik yama önerilmez ve 24 saat bekletilmesi etkinliği artırır [[K7 s. 1621]].'
      },
      {
        t: 'Hiperbarik eyer bloğunda intratekal enjeksiyondan 3 dakika sonra hasta uterus sola deplase edilerek litotomi pozisyonuna alınır.',
        d: true,
        n: 'Doğru. ≤22G kalem uçlu iğneyle verilen hiperbarik bloktan 3 dakika sonra hasta sola uterus deplasmanıyla litotomiye alınır [[K7 s. 1623]].'
      }
    ]
  );
})();
