VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['engel', 'Kontrendikasyonlar'],
    ['ozel', 'Riskli durumlar'],
    ['last', 'Toksisite (LAST)'],
    ['siklik', 'Ne kadar sık?'],
    ['igne', 'İğne seçimi'],
    ['doz', 'İlaç ve maksimum doz'],
    ['stim', 'Sinir stimülatörü'],
    ['us', 'Ultrason'],
    ['guvenlik', 'Uygulama güvenliği'],
    ['derlenme', 'Derlenme ve taburculuk'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/36b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 36 · Ders 36b · Miller ek',
    baslik: 'Pediatrik rejyonal güvenlik, kontrendikasyonlar, LAST, ekipman/maksimum dozlar ve ultrason ilkeleri',
    lede: `Çocukta rejyonal blok çoğunlukla genel anestezi altında yapılır. ${K8(822)} Genel anestezi erken nörolojik belirtileri gizler. ${K8(818)} Güvenlik doğru hasta, doğru iğne, kiloya göre doz, test dozu ve derlenmede izlemle kurulur. ${K8('818–823')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36b-engel">
  <h2>Kim blok almamalı?</h2>
  <p class="intro">Nöroaksiyel blokta çok sayıda mutlak engel vardır; periferik blokta tek mutlak tıbbi engel lokal anesteziğe gerçek alerjidir. ${K8(817)}</p>
  ${sekil('engel', 'Aynı sorun, iki ayrı karar: nöroaksiyel ve periferik', `Şematik çizim. Kararlar kitabın metnindendir. ${K8(817)}`)}
  <div class="cols">
    <div class="card">
      <h3>Nöroaksiyel blok: mutlak kontrendikasyonlar</h3>
      <ul>
        <li><b>Ciddi pıhtılaşma bozukluğu:</b> yapısal (hemofili), edinilmiş (yaygın damar içi pıhtılaşma) ya da tedaviye bağlı. ${K8(817)}</li>
        <li><b>Ciddi enfeksiyon:</b> septisemi, menenjit. ${K8(817)}</li>
        <li><b>Kafa içi tümör</b> ile birlikte artmış kafa içi basıncı. ${K8(817)}</li>
        <li><b>Lokal anesteziğe gerçek alerji;</b> aminoesterlerle bile çok nadirdir. ${K8(817)}</li>
        <li><b>Bazı kemoterapiler</b> (ör. sisplatin): blokla akut kötüleşebilecek subklinik nörolojik lezyon oluşturabilirler. ${K8(817)}</li>
        <li><b>Tedavi edilmemiş hipovolemi.</b> ${K8(817)}</li>
        <li><b>Giriş yerinde deri ya da deri altı lezyonu:</b> enfeksiyon, anjiyom, distrofi, dövme; nedeni fark etmez. ${K8(817)}</li>
        <li><b>Ebeveynin reddi:</b> tıbbi olmayan mutlak kontrendikasyondur. ${K8(817)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Periferik blok: daha esnek</h3>
      <ul>
        <li><b>Koagülopati</b> daha az tehlikelidir. ${K8(817)} Yine de arter yaralanırsa bası yapılamayacak yerlerden kaçının: infraklaviküler brakiyal pleksus ve psoas kompartman blokları. ${K8(817)}</li>
        <li><b>Septisemi</b>, belirgin yarar bekleniyorsa mutlak engel değildir. ${K8(817)}</li>
        <li><b>Giriş yerinde deri enfeksiyonu</b>, özellikle kateter konacaksa hesaba katılır. ${K8(817)}</li>
        <li><b>Hipovolemi</b> tercihen düzeltilir; hemodinamik etki çok az olduğundan bloğu engellemez. ${K8(817)}</li>
      </ul>
    </div>
  </div>
  <p>Düzeltilebilir engeller tedaviden sonra yeniden değerlendirilir. ${K8(817)} Hipovolemi giderildikten, hemofili A’lı çocuğa faktör VIII verildikten ya da septisemi etkili antibiyotikle tedavi edildikten sonra santral blok yapılabilir. ${K8(817)} Koşul, yararın diğer analjezi yöntemlerine göre riskten belirgin ağır basmasıdır. ${K8(817)}</p>
  <p>Şant cihazı olan çocukta bazı yazarlar antibiyotik profilaksisi altında kaudal bloğu kabul edilebilir bulur. ${K8(817)} Tek merkezli bir çalışma, ventriküloperitoneal şantlı çocuklarda kaudal bloğun güvenle yapılabildiğini göstermiştir. ${K8(817)} Erişkindeki engeller ve antikoagülan süreleri <a href="#/dersler/klinik/22b">nöroaksiyel blok dersindedir</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-ozel">
  <h2>Kompartman sendromu, orak hücre ve omurga sorunları</h2>
  <p class="intro">Kompartman sendromu korkusuyla çocuğu ağrılı bırakmak ne tıbben ne etik olarak kabul edilebilir; çözüm ağrıyı kesmemek değil, uzvu izlemektir. ${K8(817)}</p>
  ${sekil('kompartman', 'Kompartman içi basınç nasıl ölçülür?', `Şematik kesit; kitap bir basınç eşiği vermez. ${K8(817)}`)}
  <p>Çocukta kırık çok sık, kompartman sendromu çok nadirdir. ${K8(817)} Şiddetli ağrı, sendrom ilerlese de ilerlemese de vardır. ${K8(817)} Dayanılmaz ağrı ise erken değil, <b>geç</b> belirtidir. ${K8(817)} Sürekli epidural dahil yeterli analjezi erken tanıyı engellemez; İngiliz Ulusal Pediatrik Epidural Denetimi bunu doğrulamıştır. ${K8(817)} Avrupa Bölgesel Anestezi Derneği ile ASRA bu konuda ortak kılavuz yayımlamıştır. ${K8(817)}</p>
  <div class="cols">
    <div class="card">
      <h3>Risk altındaki her çocukta</h3>
      <ul>
        <li>Yeterli izlem kurun; kitap bunun üniversite hastanelerinde bile çoğu kez yapılmadığını söyler. ${K8(817)}</li>
        <li>Kapalı alçıdan kaçının. ${K8(817)}</li>
        <li>Distal perfüzyonu ve doku oksijenasyonunu sık sık klinik olarak değerlendirin. ${K8(817)}</li>
        <li>Kompartman içi basıncı noninvaziv izleyin; %100 güvenilir değildir. ${K8(817)}</li>
        <li>Kitap suprakondiler humerus kırığında kapalı redüksiyonu da sayar. ${K8(817)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Risk yüksekse: invaziv ölçüm</h3>
      <ul>
        <li>Yer değiştirmiş humerus kırığı. ${K8(817)}</li>
        <li>Tibia ya da radiusta intramedüller çivi. ${K8(817)}</li>
        <li>Hipervolemik hasta. ${K8(817)}</li>
        <li>Ölçüm kırığa yakın yapılır. ${K8(817)} Venöz kanül, intravenöz hat ve santral venöz basınçtaki gibi bir basınç ölçer yeter; kolay ve ucuzdur. ${K8(817)}</li>
      </ul>
    </div>
  </div>
  <div class="note plain"><b>Atlas notu.</b> Kitap, dirseğin 90 dereceden büyük açıyla tespitini önlemler arasında sayar ancak açının nasıl ölçüldüğünü belirtmez. ${K8(817)} Dirsek 90 derecenin üzerinde <em>bükülürse</em> önkol kompartman basıncı artar; bu, kaçınılması gereken bir pozisyondur.</div>

  <h3>Orak hücre hastalığı</h3>
  <p>Bu çocuklarda desatürasyon hemolize yol açabilir. ${K8(817)} Hemokonsantrasyon, şok ya da turnike yerel kan akımını yavaşlatırsa yaygın mikrotrombozlar yineleyen şiddetli ağrı atakları yapar. ${K8(817)} Hipoksemi ya da hemodinamik bozulma riski varsa (solunum hastalığı, çok kanamalı ameliyat, turnike) özellikle nöroaksiyel bloktan kaçınılır. ${K8(817)} Öte yandan rejyonal anestezinin bu hastalarda belirtileri iyileştirdiği ve ağrıyı azalttığı gösterilmiştir. ${K8(817)} Hastalığın genel yönetimi <a href="#/dersler/klinik/25c">25c’dedir</a>.</p>

  <h3>Omurga ve sinir sistemi</h3>
  ${sekil('sirt', 'Sırta bakın: gergin omurilik ipuçları', `Şematik çizim. ${K8(817)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Durum</th><th>Nöroaksiyel blok</th></tr></thead>
    <tbody>
      <tr><td>Hemivertebra, spina bifida occulta, Scheuermann hastalığı (küçük ya da sınırlı malformasyon)</td><td>Engel değildir ${K8(817)}</td></tr>
      <tr><td>Yaygın vertebra malformasyonu, spinal füzyon, miyelomeningosel, açık spina bifida, ileri spondilolistezis</td><td>Göreceli kontrendikasyon ${K8(817)}</td></tr>
      <tr><td>Gergin omurilik (tethered cord)</td><td>Bazı yazarlara göre engel değildir; epidural dışında bir analjezi tercih edilebilir ${K8(817)}</td></tr>
      <tr><td>Serebral palsi, kifoskolyoz ve birçok sendrom</td><td>Engelden çok teknik zorluk yaratır ${K8(817)}</td></tr>
      <tr><td>Kontrol altındaki epilepsi</td><td>Engel değildir ${K8(817)}</td></tr>
      <tr><td>Önceden var olan merkezi sinir sistemi bozukluğu, dejeneratif aksonal hastalık</td><td>En azından göreceli kontrendikasyon sayılmıştır; bloğun hastalığı kötüleştirdiğini gösteren veri yoktur ${K8(817)}</td></tr>
    </tbody>
  </table></div>
  <p>K8’e göre gergin omurilik nadir değildir ve sıkça yanlış tanı alır. ${K8(817)} Hafif sfinkter bozukluğu ya da perineal dizestezi gibi pelvik sinir bulguları da kuşku uyandırmalıdır. ${K8(817)} Tanıda ultrason yardımcı olur. ${K8(817)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-last">
  <h2>Lokal hasardan sistemik toksisiteye</h2>
  <p class="intro">Genel anestezi altındaki çocukta lokal anestezik sistemik toksisitesinin (LAST) ilk görülen işareti kulak çınlaması değil, monitördeki iletim bozukluğu olabilir. ${K8(818)}</p>
  ${sekil('last', 'LAST’ta EKG nasıl bozulur?', `Dalga biçimleri şematiktir. ${K8(818)}`)}
  <p>Komplikasyonlar lokal, bölgesel veya sistemik olabilir. ${K8(818)} Kardiyak ya da nörolojik sistemik toksisite çoğunlukla yanlışlıkla damar içine enjeksiyondan, daha seyrek olarak aşırı dozdan doğar. ${K8(818)} Sodyum ve potasyum kanallarının blokajı kalp yetmezliğine götürür. ${K8(818)} Kulak çınlaması, halsizlik ve ağızda metalik tat gibi erken nörolojik belirtileri genel anestezi gizler. ${K8(818)} Mekanizmanın ayrıntısı <a href="#/dersler/farmakoloji/11a">lokal anestezik dersindedir</a>.</p>
  <div class="cols">
    <div class="card">
      <h3>Çocuk neden farklı?</h3>
      <ul>
        <li>Kardiyovasküler bulgular nörolojik belirtilerden önce gelmez; beyin toksisitesiyle <b>eş zamanlıdır</b>. ${K8(818)}</li>
        <li>Yüksek kalp hızı kardiyotoksisite riskini artırabilir. ${K8(818)}</li>
        <li>İlacı bağlayan alfa-1 asit glikoprotein (AGP) doğumda düşüktür; erişkin düzeyine 10 aylıkken ulaşma eğilimindedir. ${K8(818)} AGP azsa serbest ilaç artar. ${K8(818)}</li>
        <li>Sürekli uygulamada çocuk çok küçükse veya süre 48 saati aşarsa doz sistematik olarak azaltılır. ${K8(818)}</li>
        <li>Bupivakain, ropivakainden daha düşük plazma konsantrasyonunda kalp ve sinir toksisitesi yapar. ${K8(818)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Lokal komplikasyonlar</h3>
      <ul>
        <li>İğnenin yanlış yerleştirilmesiyle sinir ve çevre yapı hasarı. ${K8(818)}</li>
        <li>Taşınan epitel hücresinin, özellikle spinal kanala ekilip bası yapan tümöre dönüşmesi. ${K8(818)}</li>
        <li>Nörotoksik çözelti: enjektör karışıklığı, uç artere yakın epinefrin. ${K8(818)}</li>
        <li>Giriş yerinde sızıntı (oldukça nadir): özellikle kateterde kısmi başarısızlık ve bakteri bulaşı. ${K8(818)} Tünel ve hafif sıkı pansuman sızıntıyı azaltabilir. ${K8(818)}</li>
      </ul>
      <p>Uygun gereç, uygun pansuman ve bakteriyel önlemlerle bu sorunlar kolayca önlenebilir. ${K8(818)}</p>
    </div>
  </div>
  <p>İlaç yerel olarak da toksiktir. ${K8(818)} Çocukta sinir köklerini koruyan miyelin azdır ya da yoktur; hayvanlarda sinir lifinin duyarlılığı yaşla ters orantılıdır. ${K8(818)} Perinöral enjeksiyon çoğunlukla kas çevresine yapılır. ${K8(818)} Hayvan çalışmalarında kas hasarı başlıca mitokondridedir. ${K8(818)} Sürekli perinöral bupivakain, genç sıçanda kas, mitokondri ve ince yapı hasarını erişkin sıçandan belirgin fazla yapmıştır. ${K8(818)} Bu bulgular genç hastalarda daha düşük doz kullanımını destekler. ${K8(818)}</p>

  <h3>LAST tedavisi</h3>
  <div class="note plain"><b>Atlas notu.</b> K8’in aşağıdaki epinefrin ve lipid dozları ASRA 2020 kontrol listesinden farklıdır. ${K8(818)} ASRA, epinefrin gerekiyorsa başlangıçta <b>&lt;1 µg/kg</b> ve 70 kg altında erken %20 lipid tedavisi için 2–3 dakikada yaklaşık 1,5 mL/kg bolus, ardından yaklaşık 0,25 mL/kg/dk infüzyon önerir (toplam en çok 12 mL/kg).</div>
  ${sekil('tedavi', 'K8’deki resüsitasyon dozları', `Kitapla karşılaştırma içindir. Değerler ağırlıkla çarpılır (µg/kg, J/kg veya mL/kg). ${K8(818)}`)}
  <ul>
    <li>K8, yaşamı tehdit edebilen sistemik komplikasyonlarda erişkindeki gibi hemen resüsitasyon, oksijenasyon ve gerektiğinde kalp masajı önerir. ${K8(818)}</li>
    <li>Kitaptaki özgül tedavi hızla verilen <b>%20 lipid emülsiyonudur</b> (2–5 mL/kg İV bolus, kalp işlevi dönmezse tekrarla toplam 10 mL/kg’a kadar). ${K8(818)}</li>
    <li>K8’de epinefrin tedavisi küçük, artan boluslarla <b>1–2 µg/kg</b> dozunda başlar. ${K8(818)} Ropivakain toksisitesinde küçük dozlarla hızlı düzelme beklenir. ${K8(818)}</li>
    <li>Ventriküler fibrilasyon (VF) sürerse K8’de defibrilasyon enerjisi <b>2–4 J/kg</b> olarak verilir. ${K8(818)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36b-siklik">
  <h2>Komplikasyon ne kadar sık?</h2>
  <p class="intro">Komplikasyon türleri erişkindekiyle aynıdır ve seyrektir; iki ana risk etkeni <b>küçük yaş</b> ve <b>santral blok</b>tur. ${K8('818–819')}</p>
  ${sekil('oran', 'Büyük pediatrik kayıtların sıklıkları', `Logaritmik eksen; çalışmaların tanım ve paydaları farklıdır, çubuklar yan yana okunur ama birbirine bölünmez. ${K8('818–819')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Kaynak</th><th>Ne bulundu?</th></tr></thead>
    <tbody>
      <tr><td><b>ASA’nın ilk veri analizi</b><br>238 pediatrik olgu (verinin %10’u)</td><td>Yalnız 7’si rejyonal anestezi almıştı. ${K8(818)} O yıllarda blok seyrek yapıldığı için düşük sayı yorumlanamaz. ${K8(818)}</td></tr>
      <tr><td><b>Fransızca konuşan pediatrik anestezistler, 1996</b><br>85.412 işlem, 24.409’unda rejyonal</td><td>23 komplikasyon, hepsi nöroaksiyel blokta; sekel, ölüm ve yasal sonuç yok. ${K8(818)}</td></tr>
      <tr><td><b>Avustralya olay izleme, 2000</b><br>2000 bildirim, 160 pediatrik blok</td><td>83 epidural, 42 spinal, 14 brakiyal pleksus, 4 Bier, 3 oftalmik, 14 infiltrasyon. ${K8(818)} Önde gelen neden dolaşım sorunları. ${K8(818)} 24 ilaç hatası: 10 yanlış ilaç, 14 uygunsuz kullanım. ${K8(818)}</td></tr>
      <tr><td><b>İngiliz pediatrik epidural denetimi, 2007</b><br>10.633 epidural, 96 olay</td><td>56 olay (%0,53) yerleştirme ya da idameyle ilgili, çoğu hafif; tek kalıcı hasar, pompa programlama hatasına bağlı kauda ekuina sendromu. ${K8(818)} İnfüzyon tekniğiyle ilişkilendirilen 40 olayın (%0,38) çoğu bası yarasıydı. ${K8(818)}</td></tr>
      <tr><td><b>Fransız 1 yıllık ileriye dönük çalışma</b><br>31.132 blok</td><td>40 hastada 41 olay, sekel yok. ${K8(819)} Kitabın bildirdiği oran %0,12. ${K8(819)} Periferik blokta santralden 6 kat az. ${K8(819)} İlk 6 ayda %0,4, sonra %0,1. ${K8(819)} 15 kardiyotoksisitenin %87’si santral blokta. ${K8(819)} Kateter riski artırıyor görünmüyor. ${K8(819)}</td></tr>
      <tr><td><b>PRAN</b><br>20’den fazla merkez, 100.000 blok</td><td>Sistemik toksisite 0,76/10.000, çoğu bebekte. ${K8(819)} Geçici nörolojik kayıp 2,4/10.000, periferik ve nöroaksiyelde farksız. ${K8(819)} Kalıcı kayıp yok. ${K8(819)}</td></tr>
    </tbody>
  </table></div>
  <p>İngiliz denetiminde yenidoğanlarda olay oranı belirgin yüksekti: 13 ilaç hatası ve 1 lokal anestezik toksisitesi; nedeni kateterin yerleştirilmesi değildi. ${K8(819)} 28 enfeksiyon olayının %85’i küçük deri enfeksiyonuydu ve kaudal kateter enfeksiyonu artırmadı. ${K8(819)} 8 yaşından büyük 6 çocukta dura ponksiyonu sonrası hafif baş ağrısı gelişti. ${K8(819)} Dört çocukta çıkan kompartman sendromunu epidural gizlemedi. ${K8(819)}</p>
  <p>Fransa’da 47 hastaneyi kapsayan Kasım 2005–Ekim 2006 çalışması, nöroaksiyel bloktan periferik ve kateterli bloğa belirgin bir kayma gösterdi. ${K8(819)}</p>
  <p>Toplamda istenmeyen olay yaklaşık %0,5’tir; çoğu küçük, bazen ağırdır. ${K8(819)} Çoğu önlenebilir: işlem sırasında ilaç hatası, sonrasında bası yarası. ${K8(819)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-igne">
  <h2>Blok ve iğne seçimi</h2>
  <p class="intro">Önce bütün ağrılı alanları kapsayan blok seçilir, sonra ona uygun boy ve uçta iğne. ${K8(819)}</p>
  <p>Duyusal blok ameliyat alanını, deri ya da kemik grefti alınan yeri, turnike ve dren yerlerini kapsamalıdır. ${K8(819)} Ardından tekniğin, hastanın tıbbi durumunun ve pozisyonun getirdiği riskler tartılır. ${K8(819)}</p>
  ${sekil('igne', 'İğne ucu ile delik arası neden kısa olmalı?', `Ölçeksiz kesit. ${K8(819)}`)}
  <p>Spinal iğnede asıl önemli olan, uç ile distal delik arasındaki mesafedir. ${K8(819)} Delik durayı tam geçmezse ilaç dışarı sızar. ${K8(819)} Kalem uçlu iğne bebek ve küçük çocukta üstün değildir; subdural yayılımla başarıyı düşürebileceğinden kaygı duyulur. ${K8(819)} Ponksiyon sonrası baş ağrısı çocukta daha azdır ve uç tasarımından etkilenmeyebilir. ${K8(819)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Blok</th><th>Önerilen araç</th><th>Seçenek</th></tr></thead>
    <tbody>
      <tr><td>İntradermal uygulama, metakarpal blok</td><td>İntradermal iğne, 25 G ${K8(820)}</td><td>Yok</td></tr>
      <tr><td>Deri altı infiltrasyon, alan bloğu</td><td>Standart intramüsküler iğne, 21–23 G ${K8(820)}</td><td>İntradermal iğne, 25 G</td></tr>
      <tr><td>Kompartman blokları (torasik, paravertebral, rektus kılıfı, ilioinguinal–iliohipogastrik, pudendal, penil)</td><td>Kısa (25–50 mm), kısa eğimli (45–55°) iğne ${K8(820)}</td><td>Epidural iğne (interkostal blok); neonatal spinal iğne</td></tr>
      <tr><td>Periferik sinir ve pleksus blokları</td><td>Yalıtımlı, 21–23 G, kısa eğimli; boyu uygun, stimülatörle uyumlu (0,5–1 mA). ${K8(820)} Sürekli teknikte özel kateter ${K8(820)}</td><td>Kılıflı kalem uçlu iğne; kılıfsız iğne <b>yalnız ultrasonla</b>; sürekli teknikte epidural kateter</td></tr>
      <tr><td>Spinal</td><td>24–25 G, 30, 50 ya da 100 mm, Quincke eğimli, stileli ${K8(820)}</td><td>Neonatal lomber ponksiyon iğnesi (22 G, 30–50 mm); Whitacre</td></tr>
      <tr><td>Kaudal</td><td>Stileli, kısa (25–30 mm), kısa eğimli (45°) ${K8(820)}</td><td>İV kanül 18–22 G (özellikle epidural kateter konacaksa); pediatrik epidural, bazen spinal iğne</td></tr>
      <tr><td>Epidural</td><td>Tuohy 22, 20, 19/18 G; direnç kaybı (LOR) enjektörü ve epidural kateter ${K8(820)}</td><td>Uygun boy Crawford, Whitacre, Sprotte; LOR uyumlu enjektör ve epidural kateter</td></tr>
    </tbody>
  </table></div>
  <ul>
    <li><b>Epidural</b> (sakral, lomber, torasik) metinde 17–21 G, 50–90 mm Tuohy ile anlatılır. ${K8(819)} Yenidoğan ve bebeğe 25 mm, 21 G kısa Tuohy daha uygundur, ama bulması güçtür. ${K8(819)}</li>
    <li><b>Kaudal</b> artık “her iğneyle” yapılmaz: lümeni kılavuzla kapalı kısa eğimli (Crawford) iğne ya da introdüserli İV kanül gerekir. ${K8(819)}</li>
    <li><b>Prematürede spinal</b> için yenidoğan lomber ponksiyon iğnesi (22 G) ya da tercihen 50 mm’den kısa, daha ince spinal iğne kullanılır. ${K8(819)}</li>
    <li>Yenidoğan ve bebekte epidural kateterin ultrasonla daha hassas ve daha az komplikasyonla yerleştirildiği kitapta henüz gösterilmiş sayılmaz. ${K8(819)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36b-doz">
  <h2>İlaç ve maksimum doz</h2>
  <p class="intro">Çocukta blok çoğunlukla anestezi değil analjezi içindir; ilaç, cerrahinin yeri ve şiddeti, yoğun ağrının beklenen süresi ve taburculuk planına göre seçilir. ${K8(819)}</p>
  <p><b>Tablo 76.7’deki üst sınırlar hedef doz değildir.</b> ${K8(820)} Çok küçük çocuklarda ve 48 saati aşan sürekli uygulamalarda doz azaltılır. ${K8(818)}</p>
  ${sekil('doz', 'Kiloya göre maksimum doz ve hacim', `İletim blokları içindir; Bier bloğu ve spinal anestezi hariçtir. Hacim = mg ÷ (mg/mL), gösterim aşağı yuvarlanır. ${K8(820)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>İlaç</th><th>Sık konsantrasyon (%)</th><th>En çok, sade (mg/kg)</th><th>En çok, epinefrinli (mg/kg)</th></tr></thead>
    <tbody>
      <tr><td>Prokain ${K8(820)}</td><td>1–2</td><td>7</td><td>10</td></tr>
      <tr><td>Kloroprokain ${K8(820)}</td><td>2–3</td><td>7</td><td>10</td></tr>
      <tr><td>Lidokain ${K8(820)}</td><td>0,25–2</td><td>5 (400 mg)</td><td>10 (700 mg)</td></tr>
      <tr><td>Mepivakain ${K8(820)}</td><td>0,25–2</td><td>5–7 (400 mg)</td><td>Uygun değil</td></tr>
      <tr><td>Bupivakain ${K8(820)}</td><td>0,125–0,5</td><td>2 (150 mg)</td><td>3 (200 mg)</td></tr>
      <tr><td>Levobupivakain ${K8(820)}</td><td>0,125–0,5</td><td>3 (200 mg)</td><td>4 (250 mg)</td></tr>
      <tr><td>Ropivakain ${K8(820)}</td><td>0,1–1 (bkz. not)</td><td>3 (300 mg)</td><td>Uygun değil, önerilmez</td></tr>
    </tbody>
  </table></div>
  <p>Parantez içi, kilodan bağımsız üst sınırdır. ${K8(820)}</p>
  <div class="note plain"><b>Atlas notu.</b> K8’de ropivakain aralığı %0,1–10, Duflo çalışmasının plazma düzeyleri mg/mL basılmıştır. ${K8('820–821')} Olası basım hataları nedeniyle tabloda ve hesapta %0,1–1, çalışmanın sonuçlarında µg/mL kullanıldı.</div>
  <div class="cols">
    <div class="card">
      <h3>Hangi ilaç?</h3>
      <ul>
        <li><b>Günübirlik:</b> lidokain, kloroprokain, mepivakain. ${K8(819)}</li>
        <li><b>Yatan hasta:</b> ropivakain, levobupivakain, bupivakain. ${K8(819)}</li>
        <li><b>Sürekli infüzyon:</b> kardiyotoksisitesi daha az olan L-enantiyomerler önerilir. ${K8(819)}</li>
        <li>Ropivakain diferansiyel blok için uygundur; miyotoksisitesi bupivakainden sınırlıdır. ${K8('819–820')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ağrı ne kadar sürecek?</h3>
      <p>Blok, ağrı minör analjeziklerle denetlenene kadar yetmelidir. ${K8(819)} Üç seçenek vardır. ${K8(819)}</p>
      <ul>
        <li>Kısa ya da uzun etkili ilaçla tek enjeksiyon. ${K8(819)}</li>
        <li>Tek enjeksiyona adjuvan. ${K8('819–820')} Klonidin ya da ketamin kaliteyi ve süreyi artırır, erken taburculuğu engellemez; çoğu kez kateteri gereksiz kılar. ${K8('819–820')}</li>
        <li>Kateterle yineleyen doz ya da sürekli infüzyon. ${K8(819)}</li>
      </ul>
    </div>
  </div>
  <h3>Ropivakain neden daha güvenli görünür?</h3>
  <p>Damar dışına verilince plazma doruğu bupivakainden geç, bazen 2 saati aşan sürede görülür; bu gecikme doruğu genellikle düşürür. ${K8(820)} Küçük çocukta serbest ve toplam ropivakain düzeyleri daha yüksek olabilir. ${K8(820)} Ropivakain ve ana metabolitinin (2,6-pipekoloksilidid) plazma düzeyleri infüzyon süresinden etkilenmez. ${K8(820)} Bupivakainin düzeyi ise süreyle orantılı artar, klirensi düşer. ${K8(820)}</p>
  <p>Ropivakain 48–72 saatlik infüzyonda bupivakainden daha öngörülebilir ve güvenli görünür. ${K8(820)} Klirensi yaşla artar, infüzyon boyunca sabit kalır. ${K8(820)} <b>3 aydan küçük bebekte epidural ropivakain infüzyonu 36 saati geçmemelidir.</b> ${K8(820)}</p>
  <h3>Sürekli periferik blok</h3>
  <p>Uzun süreli ağrıda eskiden tek seçenek epiduraldi. ${K8(820)} Seçilmiş çocuklarda periferik sinir kateteri de etkilidir; morbiditesi ve kısıtlaması azdır, erken taburculuğa ve evde tedaviye izin verir. ${K8(820)}</p>
  <ul>
    <li><b>Ayar:</b> %0,1–0,2 levobupivakain ya da ropivakain, sürekli 2–5 mL/saat veya gerektikçe 2–5 mL. ${K8(820)}</li>
    <li><b>Hasta kontrollü yol</b> daha az ilaçla aynı analjeziyi sağlayabilir. ${K8('820–821')} Duflo ve arkadaşları fasya iliaka kompartman bloğu veya siyatik kateter uygulananlarda %0,2 ropivakainin sürekli 0,1 mL/kg/saat akımını 0,02 mL/kg/saat + 30 dakika arayla istenebilen 0,1 mL/kg bolusla karşılaştırdı. ${K8(821)}</li>
    <li>Hasta kontrollü grupta saatlik tüketim ve plazma düzeyi daha düşüktü: 24. saatte 0,31’e karşı 0,86, 48. saatte 0,31’e karşı 0,52 µg/mL. ${K8(821)}</li>
    <li>Sürekli psoas kompartman bloğunda %0,2 ropivakain 0,2 mg/kg/saat verildi; ortanca düzey 0,59 µg/mL’yi geçmedi ve epiduralden düşüktü. ${K8(821)}</li>
    <li>Kateterli ergenlerde bupivakain düzeyleri, ev infüzyonunun da güvenli olduğunu düşündürür. ${K8(821)} Çocukta perinöral infüzyonun farmakokinetik verisi yine de azdır; güvenlik düşük konsantrasyonlu çözeltilerle plazma düzeyinin düşük tutulmasına dayanır. ${K8(820)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36b-stim">
  <h2>Siniri bulmak: yüzey işaretinden stimülatöre</h2>
  <p class="intro">Uyuyan çocuk parestezi bildiremez; düşük akımda süren yanıt iğnenin sinire fazla yaklaştığını düşündürebilir. ${K8(821)} Kas yanıtı <b>0,5 mA’in altında sürüyorsa iğne geri çekilir</b>. ${K8(821)}</p>
  ${sekil('stim', 'Akımı azaltın: kas hâlâ seğiriyor mu?', `Uzaklık ve uyarı biçimi şematiktir. “Uzakta” görünümü ilk kas yanıtından önceki konumu gösterir. ${K8(821)}`)}
  <div class="cols">
    <div class="card">
      <h3>Stimülatörün ayarı</h3>
      <ul>
        <li>Pozitif elektrot sinirden uzağa yapıştırılır. ${K8(821)}</li>
        <li>50–100 µs süreli elektrik uyarıları, 1–5 Hz. ${K8(821)}</li>
        <li>2–2,5 mA ile başlayıp beklenen hareket çıkana kadar ilerletin. ${K8(821)}</li>
        <li>Yanıt 0,5–0,8 mA’de sürüyorsa uç sinirden yaklaşık 1 mm uzakta ya da perinöral kılıf içindedir; yer uygundur. ${K8(821)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Eşiğin kanıtı</h3>
      <ul>
        <li>Erişkinde ≤0,5 mA yeterlilik ölçütü sayılır; çocukta değil. ${K8(821)}</li>
        <li>Gurnaney ve arkadaşları: düşük (&lt;0,5 mA) ve yüksek (0,5–1,0 mA) eşikte başarı benzerdi. ${K8(821)} Düşük eşiği kovalamak, intranöral enjeksiyon riskini artırabileceğinden uygun değildir. ${K8(821)}</li>
        <li>0,1 ms uyarıda akım 0,5 mA’in altına inince yanıtın kaybolması, temas olmadığını düşündürür ancak intranöral yerleşimi dışlamaz. ${K8(821)}</li>
        <li>Bigeleisen (erişkin, supraklaviküler): intranöral eşik %54’te 0,2 mA’in üzerinde ve 0,5 mA’in altında, %10’da 0,5 mA’in üzerindeydi. ${K8(821)} 0,1 ms uyarıda 0,2 mA’in altındaki yanıt intrafasiküler yerleşimi düşündürebilir; kaçının. ${K8(821)}</li>
      </ul>
    </div>
  </div>
  <p>Ultrasonun yükselişine karşın kitap elektrik uyarısını sinir bulmanın altın standardı sayar; pleksus ve gövde bloklarında kas seğirmesini bununla aramayı önerir. ${K8(821)} Çocukta periferik sinirler erişkindekinden yüzeyeldir. ${K8(821)} Deriden sinir haritalama giriş yerini önceden gösterir, deneme sayısını ve olası hasarı azaltır, başarıyı artırabilir. ${K8('821–822')} Cihazın ilkesi <a href="#/dersler/klinik/23a">23a’dadır</a>.</p>
  <h3>Cihazsız yapılan bloklar</h3>
  <p>Elle yaklaşım anestezi ya da sedasyon altındaki çocukta da uygulanabilir. ${K8(821)} Üç koşulu vardır: yaşa göre anatomi ve yüzey işaretleri bilinmeli, ilacın yayılacağı boşluk tanımlanmalı, komşu damar, sinir ve organ korunmalıdır. ${K8(821)}</p>
  <ul>
    <li><b>Epidural:</b> direnç kaybı yerleştirmeyi kolaylaştırır. ${K8(821)}</li>
    <li><b>Spinal:</b> dura geçilirken hafif direnç kaybı, ardından BOS gelir. ${K8(821)}</li>
    <li><b>Kaudal:</b> sakrokoksigeal membranda direnç artar, hemen sonra kaybolur. ${K8(821)}</li>
    <li><b>Uzuv blokları</b> çoğunlukla stimülatör ya da ultrasonla yapılır; gövde blokları ultrasondan büyük yarar görür. ${K8(821)}</li>
    <li><b>Pudendal</b> blokta yüzey işaretleri kullanılabilir, stimülatör ya da ultrason iğneyi sinire yaklaştırır; yüzeyel trigeminal dal bloklarında ultrason yararlı olabilir. ${K8(821)}</li>
  </ul>
  <p><b>Bırakılması gerekenler:</b> parestezi arama, aksiller blokta arteri delerek yaklaşım ve kaudalde enjeksiyon sırasında stetoskopla dinlenen “swoosh” testi. ${K8(821)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-us">
  <h2>Ultrasonun çocukta kazandırdıkları</h2>
  <p class="intro">Ultrason hem siniri ya da boşluğu hem de ilacın yayılımını gösterir; küçük çocukta kemikleşme az olduğu için omurga içi de görülür. ${K8(822)}</p>
  ${sekil('us', 'Kaudal enjeksiyonda posterior dura ne yapar?', `Şematik ultrason kesiti. ${K8(822)}`)}
  <p>Salin ya da lokal anestezik verilirken posterior duranın öne kayması başarı göstergesidir. ${K8(822)} Görüntü sakral hiatusun dural keseyle ilişkisini ve gizli spinal disrafizmi de gösterir; ultrasonun swoosh testinden üstün olduğu bildirilmiştir. ${K8(822)} Pediatrik kaudal bloğun temelleri <a href="#/dersler/klinik/19c">19c’de</a>, erişkin yaklaşımı <a href="#/dersler/klinik/22d">22d’dedir</a>.</p>
  <div class="cols">
    <div class="card">
      <h3>Prob ve iğne</h3>
      <ul>
        <li>25 mm lineer prob; büyük çocukta 38 mm. ${K8(822)} Kitap bu problarla bozulmasız, kare görüntü tarif eder. ${K8(822)}</li>
        <li>8–13 MHz: üst uzvun yüzeyel yapılarında (aksiller) yüksek çözünürlük, alt uzuvda (popliteal) yeterli derinlik. ${K8(822)} Daha yüksek frekans yüzeyeli keskinleştirir. ${K8(822)}</li>
        <li>Periferik blok iğneleri ultrasonla da kullanılabilir. ${K8(822)} İğnenin görünürlüğünü çapı ve daha çok giriş açısı belirler. ${K8(822)}</li>
        <li>Faset uçlu iğne az ağrıyla hassas yerleştirmeyi kolaylaştırır; sedasyonsuz blokta değerlidir. ${K8(822)}</li>
        <li>Prob ve alan steril hazırlanır. ${K8(822)} Tek enjeksiyonda da sürekli teknikte de steril prob kılıfı kullanılır. ${K8(822)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Yarar</h3>
      <ul>
        <li>Daha hızlı duyusal ve motor başlangıç, daha uzun duyusal blok, daha iyi kalite, daha az ilaç. ${K8(822)}</li>
        <li>Cochrane derlemesi: daha doğru işlem, küçük çocukta daha düşük doz, daha az iğne deliği, anatominin daha iyi anlaşılması. ${K8(822)}</li>
        <li>Kolaylaşan bloklar: aksiller, femoral, fasya iliaka, kaudal, ilioinguinal, paraumbilikal. ${K8(822)} Ultrason bunların güvenle ve kolayca öğrenilmesini sağlar. ${K8(822)}</li>
        <li>Santralde spinöz çıkıntı, ligamentum flavum, dura, konus medullaris ve BOS seçilir; epidural boşluğun deriye uzaklığı kestirilir. ${K8(822)} Daha az iğne deliği santral bloğun etkinliğini ve güvenliğini artırır. ${K8(822)}</li>
      </ul>
    </div>
  </div>
  <p><b>Sınırlar:</b> Çoğu periferik sinir görüntülenebilir. ${K8(822)} Sinir sabit değildir; pozisyon, prob basısı, iğne ve enjeksiyonla yer değiştirir. ${K8(822)} Büyüyen çocukta kemikleşme görüntüyü hızla bozar. ${K8(822)} Eş ekojeniteli komşu yapıları ayıramamak acemilerin sık hatasıdır. ${K8(822)} Ultrason eğitiminde stimülatörü birlikte kullanmak eğitmenin kaygısını azaltabilir, öğrencinin güvenini artırabilir. ${K8(822)} Tekniklere göre ultrason uygunluğu <a href="#/dersler/klinik/36a">36a’da</a>, frekans ve çözünürlük ilişkisi <a href="#/dersler/fizik/23">fizik 23’tedir</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-guvenlik">
  <h2>Bloktan önce ve enjeksiyon anında</h2>
  <p class="intro">Blok bir anestezi uygulamasıdır; tam monitör, anestezi ve resüsitasyon gereci, acil ilaçlar ve eğitimli yardımcı yoksa yapılmaz. ${K8(822)}</p>
  ${sekil('test', 'Test dozu: EKG’yi 30–60 saniye izleyin', `Süre halkası 3 kat hızlandırılmıştır. EKG ve değişimlerin zamanlaması şematiktir. Test dozu hacmi 0,1 mL/kg ile hesaplanır, 3 mL’de durur. ${K8(823)}`)}
  <p><b>Test dozu</b> 0,1 mL/kg’dır, en çok 3 mL; içinde 0,5–1 µg/kg epinefrin bulunur. ${K8(823)} ST yükselmesi ya da T dalgasının büyümesi, ardından bazen taşikardiyle birlikte kan basıncı artışı damar içi enjeksiyonu düşündürür: işlemi kesin. ${K8(823)} Epinefrin kontrendikeyse 0,05–0,1 µg/kg izoproterenol kullanın. ${K8(823)}</p>
  <div class="cols">
    <div class="card">
      <h3>Enjeksiyondan önce</h3>
      <ul>
        <li>Damar yolu açık olsun. ${K8(822)}</li>
        <li>Genel anestezi verilmese de EKG, kan basıncı, ısı, solunum sayısı ve SpO₂ izleyin. ${K8(822)}</li>
        <li>K8, 10 yaş altı için blok yerinin işaretlenmesini ve onam alınmasını, daha büyük çocuklarda hastanın da onayının alınmasını vurgular. ${K8(822)}</li>
        <li>Vital bulguları, tekniği ve verilen dozları anestezi formuna ayrıntılı yazın. ${K8(822)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Nerede, uyanık mı?</h3>
      <ul>
        <li>Hazırlık alanında bloğa izin verecek kadar büyük değilse çoğu blok ameliyathanede yapılır. ${K8(822)}</li>
        <li>Erişkinde blok genellikle genel anestezi altında yapılmaz. ${K8(822)} Bazı çocuklara da uyanıkken blok yapılabilir, bazen bunu kendileri ister. ${K8(822)}</li>
        <li>Çoğu çocukta bilinç kaybı gerekir. ${K8(822)} Kontrendike değilse yüzeyel genel anestezi altında blok yaygın kabul görür; geniş veri tabanları güvenli olduğunu gösterir. ${K8(822)}</li>
      </ul>
    </div>
  </div>
  <h3>Blok tuttu mu?</h3>
  <p>Kesiden önce bloğun kalitesini ve yayılımını sınayın; bu, bilinçli çocukta bile zordur. ${K8(823)}</p>
  <ul>
    <li><b>Nazik çimdik:</b> özellikle hafif anestezide en güvenilir duyusal test. ${K8(823)}</li>
    <li><b>Torbada buz:</b> hafif sedasyonda işe yarar; genel anestezide yanıt almak zordur. ${K8(823)}</li>
    <li><b>Elektrik uyarısı:</b> sağlıklı gönüllülerde uygun bulunmuştur, çocuk verisi azdır. ${K8(823)}</li>
    <li><b>Kullanmayın:</b> deri sıcaklığı uygun değildir; 0,2 mm’lik refleks pupil genişlemesini aramak klinikte kullanışlı değildir. ${K8(823)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36b-derlenme">
  <h2>Derlenme, taburculuk ve evde kateter</h2>
  <p class="intro">Bloklu çocuk, sedasyon almamış olsa bile derlenme odasına (PACU) gider; plazma doruğu ameliyattan sonra gelebilir. ${K8(823)}</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Durum</th><th>İzlem ve çıkış ölçütü</th></tr></thead><tbody>
    <tr><th scope="row">Sürekli veya hasta kontrollü epidural</th><td>Yeterli izlem için hastanede kalır. Seçilmiş istisnalar aşağıdadır. ${K8(823)}</td></tr>
    <tr><th scope="row">Nöroaksiyel morfin veya hidromorfon</th><td>Bir gece hastanede izlenir. ${K8(823)}</td></tr>
    <tr><th scope="row">Kısa işlem geçiren bebekte ropivakain veya levobupivakain</th><td>Geç plazma doruğu nedeniyle bloktan sonra 2 saate kadar derlenme odasında izlem önerilir. ${K8(823)}</td></tr>
    <tr><th scope="row">Motor blok yok</th><td>Diğer ölçütler karşılanıyorsa genellikle 30 dakika içinde derlenme odasından çıkabilir. ${K8(823)}</td></tr>
    <tr><th scope="row">Motor blok var, çocuk sakin ve ailesi yanında</th><td>En azından kısmi motor dönüş gerekir. ${K8(823)}</td></tr>
    <tr><th scope="row">Motor blok var, çocuk huzursuz</th><td>Tam motor dönüş beklenir. ${K8(823)}</td></tr>
  </tbody></table></div>
  ${sekil('taburcu', 'Tek enjeksiyon sonrası motor blok PACU’dan çıkışı nasıl etkiler?', `Tek enjeksiyon sonrası çıkışta pediatrik Aldrete veya kurumun derlenme ölçütleri geçerlidir. ${K8(823)}`)}
  <p>Nitelikli yardım ve yakın izlem acil müdahaleyi hızlandırır. ${K8(823)} Kısa işlemden sonra dış uyaran birden kesilince gizli kalmış dolaşım ve solunum sorunları ortaya çıkar. ${K8(823)} Bebekte ropivakainin ve daha az ölçüde levobupivakainin plazma doruğuna ulaşması gecikebilir (2 saate kadar). ${K8(823)} Kısa ameliyatta bebek bu doruktan önce ameliyathaneden ayrılmış olabilir. ${K8(823)} Bu bebeklerde <b>bloktan sonra 2 saate kadar PACU’da izlem</b> önerilir. ${K8(823)}</p>
  <div class="cols">
    <div class="card">
      <h3>PACU’da tekrar tekrar bakın</h3>
      <ul>
        <li>Solunum, dolaşım ve blok alanı; dağılım hedef sinire uyuyor mu? ${K8(823)}</li>
        <li>Motor bloktan olabildiğince kaçının. ${K8(823)}</li>
        <li>Bası noktalarını ve pozisyonu düzenli denetleyin. ${K8(823)}</li>
        <li>Uzvun dolaşımını ve analjezi kalitesini izleyin; kompartman sendromu akılda kalsın. ${K8(823)}</li>
        <li>Nöroaksiyel bloktan sonra idrar retansiyonu kaygı verebilir, ama birçok kurum taburculuk için işeme şartı aramaz. ${K8(823)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Tek enjeksiyondan sonra PACU’dan çıkış</h3>
      <ul>
        <li>Nöroaksiyel opioidler dışında çoğu katkı erken taburculuğu engellemez. ${K8(823)}</li>
        <li>Koruyucu pansuman ya da alçı uyuşuk uzvu koruyabilir. ${K8(823)}</li>
        <li>Duyusal bloğun sürmesi, ev ortamı yeterliyse engel değildir. ${K8(823)}</li>
        <li>Blok çözülünce ağrıyı önlemek için analjezik reçete edin ve düzenli uygulayın. ${K8(823)}</li>
      </ul>
    </div>
  </div>
  <h3>Sürekli teknikler</h3>
  <p>Sürekli ya da hasta kontrollü epidural infüzyon alan çocuk hastanede kalır. ${K8(823)} Eve epidural kateterle gönderme seçilmiş çocuklara, çoğunlukla kronik ağrıda ya da kanser ağrılı terminal dönemde yapılır. ${K8(823)}</p>
  <p>Evde periferik kateterde komplikasyon az, analjezi iyi bulunmuştur; bir merkez kompleks rejyonal ağrı sendromunu da böyle tedavi etmiştir. ${K8(823)} Tek kullanımlık elastomerik pompa ev bakımını kolaylaştırır ve hemşirelik yükünü azaltabilir. ${K8(823)} Kitap bu uygulamayı henüz değerlendirme aşamasında sayar. ${K8(823)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Kontrendikasyonlar, LAST ve dozlar, sinir bulma ve güvenlik üzerine 3 adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="kl36b-1"></div>
  <div data-viz="mtf" data-q="kl36b-2"></div>
  <div data-viz="mtf" data-q="kl36b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Örnek sınav senaryosu. Yedi aylık, 8 kg bir bebekte genel anestezi altında kaudal blok planlıyorsunuz. Bupivakain enjeksiyonu sırasında QRS genişliyor ve bradikardi başlıyor. Ne düşünürsünüz, ne yaparsınız ve bunu baştan nasıl önleyebilirdiniz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Tanı:</strong> Lokal anestezik sistemik toksisitesi; en olası neden damar içi enjeksiyondur. ${K8(818)} Genel anestezi erken nörolojik belirtileri gizler, çocukta kalp bulguları bunlarla eş zamanlıdır. ${K8(818)}</li>
    <li><strong>İlk dakika:</strong> Enjeksiyonu kesin ${K8(823)}, oksijenasyonu sağlayın, gerekirse kalp masajına başlayın. ${K8(818)}</li>
    <li><strong>K8’e göre hesap (ASRA farkı için LAST bölümündeki Atlas notuna bakın):</strong> 8 kg için epinefrin 1–2 µg/kg = 8–16 µg, küçük artan boluslarla. ${K8(818)} %20 Intralipid 2–5 mL/kg = 16–40 mL; yanıt yoksa toplam 80 mL’ye (10 mL/kg) kadar. VF sürerse 2–4 J/kg = 16–32 J. ${K8(818)}</li>
    <li><strong>Doz denetimi:</strong> Sade bupivakainde üst sınır 2 mg/kg = 16 mg; %0,25 çözeltide 6,4 mL. ${K8(820)} Bu yaşta AGP düşük olabilir, serbest ilaç artar. ${K8(818)}</li>
    <li><strong>Önleme:</strong> Önce damar yolu ve tam monitör ${K8(822)}; epinefrinli test dozu 0,1 mL/kg = 0,8 mL, EKG’yi 30–60 saniye izleme. ${K8(823)} Ultrasonla ilacın yayılımını izleme. ${K8(822)}</li>
    <li><strong>Baştan kontrendikasyon taraması:</strong> Ciddi koagülopati, ağır enfeksiyon, kafa içi tümörle basınç artışı, tedavisiz hipovolemi, gerçek alerji, riskli kemoterapi, giriş yerinde lezyon, ebeveyn reddi; sırtta gergin omurilik ipuçları. ${K8(817)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> LAST’ta olası bir EKG seyrini tek şerit üzerinde çizin: normal QRS → geniş QRS ve bradikardi → torsade de pointes → VF ya da asistoli. ${K8(818)} Altına tedavi basamaklarını ve kilo başına dozları yazın. ${K8(818)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Aynı çocukta tibia çivileme sonrası epidural, kompartman sendromunu gizler mi? ${K8(817)} (2) Stimülatörde 0,3 mA’de kas yanıtı sürüyor; ne yaparsınız? ${K8(821)} (3) Ropivakainli bloktan sonra bebeği neden 2 saat izlersiniz? ${K8(823)} (4) İki aylık bebekte epidural ropivakain infüzyonu en çok ne kadar sürer? ${K8(820)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Periferik blokta tek mutlak tıbbi engel gerçek lokal anestezik alerjisidir; nöroaksiyel blokta ciddi koagülopati, ağır enfeksiyon, kafa içi tümörle basınç artışı, tedavisiz hipovolemi ve giriş yeri lezyonu da engeldir. ${K8(817)}</li>
    <li>Yeterli analjezi kompartman sendromunu gizlemez; riskli uzuv izlenir, yüksek riskte basınç invaziv ölçülür. ${K8(817)}</li>
    <li>LAST’ta QRS genişlemesini arayın. ${K8(818)} Oksijenasyonu sağlayın, gerekirse kalp masajına başlayın ve özgül lipid tedavisini geciktirmeyin. ${K8(818)}</li>
    <li>Risk ilk 6 ayda (%0,4) sonraki yaşlardan (%0,1), santral blokta periferikten yüksektir. ${K8(819)}</li>
    <li>K8’de sade çözeltilerin üst sınırları bupivakain için 2, levobupivakain ve ropivakain için 3, lidokain için 5 mg/kg’dır (Bier ve spinal hariç). ${K8(820)}</li>
    <li>Çocukta 0,5 mA’in altında süren motor yanıt iğneyi geri çekme işaretidir. ${K8(821)}</li>
    <li>Kaudalde posterior duranın öne kayması başarı göstergesidir. ${K8(822)}</li>
    <li>Test dozu 0,1 mL/kg (en çok 3 mL), EKG izlemi 30–60 saniye; kısa girişim geçiren bebekte bloktan sonra PACU’da 2 saate kadar izlem. ${K8(823)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/36a">← Pediatrik rejyonal anatomi, lokal anestezik farmakokinetiği (AGP, eritrosit, CYP), aditifler ve endikasyonlar</a>
    <a href="#/dersler/klinik/36c">Sonraki: Pediatrik nöroaksiyel bloklar: kaudal, lomber/torasik epidural ve yenidoğan spinal anestezisi →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl36b-1'] = soru(
    1,
    'Çocuklarda rejyonal blok kontrendikasyonları ve riskli durumlar hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B76 · Kontrendikasyonlar',
    [
      { t: 'Sürekli epidural analjezi kompartman sendromunun erken tanısını engellediğinden riskli kırıklarda mutlak kontrendikedir.', d: false, n: 'Yanlış. Sürekli epidural dahil yeterli analjezi erken tanıyı engellemez; dayanılmaz ağrı zaten geç belirtidir. [[K8 C2 s. 817]]' },
      { t: 'Periferik sinir bloğunun tek mutlak tıbbi kontrendikasyonu lokal anesteziklere gerçek alerjidir.', d: true, n: 'Doğru. Koagülopati, septisemi ve hipovolemi periferik blokta mutlak engel değildir. [[K8 C2 s. 817]]' },
      { t: 'Spina bifida occulta nöroaksiyel blok için mutlak kontrendikasyondur.', d: false, n: 'Yanlış. Hemivertebra, spina bifida occulta ve Scheuermann hastalığı gibi küçük ya da sınırlı malformasyonlar nöroaksiyel bloğu engellemez. [[K8 C2 s. 817]]' },
      { t: 'Kontrol altındaki epilepsi nöroaksiyel blok için kontrendikasyon değildir.', d: true, n: 'Doğru. Kontrolü sağlanmış epilepsi, nöroaksiyel blok dahil rejyonal anesteziye engel değildir. [[K8 C2 s. 817]]' },
      { t: 'Koagülopatili çocukta infraklaviküler blok, arter yaralanırsa bası kolay yapıldığı için en güvenli seçenektir.', d: false, n: 'Yanlış. İnfraklaviküler ve psoas kompartman bloklarında bası zor ya da olanaksızdır; bu tekniklerden kaçınılır. [[K8 C2 s. 817]]' }
    ]
  );

  VERI.sorular['kl36b-2'] = soru(
    2,
    'Çocukta lokal anestezik toksisitesi ve ilaç dozları hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B76 · Komplikasyonlar ve ilaç seçimi',
    [
      { t: 'Genel anestezi, sistemik toksisitenin erken nörolojik belirtilerini maskeler.', d: true, n: 'Doğru. Kulak çınlaması, halsizlik ve ağızda metalik tat genel anestezi altında fark edilmez. [[K8 C2 s. 818]]' },
      { t: 'Çocukta kardiyovasküler toksisite bulguları serebral toksisiteyle eş zamanlı ortaya çıkar.', d: true, n: 'Doğru. Kitap bunu erişkin ile çocuk arasındaki en büyük fark sayar. [[K8 C2 s. 818]]' },
      { t: 'Bier ve spinal dışındaki iletim bloklarında epinefrinsiz bupivakainin önerilen en yüksek dozu 4 mg/kg’dır.', d: false, n: 'Yanlış. Sade bupivakainde 2 mg/kg (en çok 150 mg), epinefrinli çözeltide 3 mg/kg (en çok 200 mg) verilir. [[K8 C2 s. 820]]' },
      { t: 'Üç aylıktan küçük bebekte epidural ropivakain infüzyonu 36 saatten uzun sürdürülmemelidir.', d: true, n: 'Doğru. Ropivakain 48–72 saatlik infüzyonda öngörülebilir olsa da bu yaşta sınır 36 saattir. [[K8 C2 s. 820]]' },
      { t: 'Sürekli infüzyonda bupivakainin klirensi zamanla arttığı için plazma düzeyi düşer.', d: false, n: 'Yanlış. Bupivakainin plazma düzeyi infüzyon süresiyle orantılı artar, klirensi azalır. [[K8 C2 s. 820]]' }
    ]
  );

  VERI.sorular['kl36b-3'] = soru(
    3,
    'Çocukta blok uygulaması, izlem ve taburculuk hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B76 · Sinir bulma, ultrason ve güvenlik',
    [
      { t: 'Çocukta 0,5 mA’in altındaki akımda süren motor yanıt, enjeksiyona başlamak için aranan hedeftir.', d: false, n: 'Yanlış. Yanıt 0,5 mA’in altında sürüyorsa intranöral enjeksiyondan kaçınmak için iğne geri çekilir. [[K8 C2 s. 821]]' },
      { t: 'Epinefrinli test dozunun önerilen hacmi 0,5 mL/kg’dır.', d: false, n: 'Yanlış. Hacim 0,1 mL/kg’dır ve 3 mL’yi geçmez; EKG 30–60 saniye izlenir. [[K8 C2 s. 823]]' },
      { t: 'Kaudal enjeksiyon sırasında ultrasonda posterior duranın öne kayması blok başarısını gösterir.', d: true, n: 'Doğru. Salin ya da lokal anestezik verilirken görülen bu yer değiştirme başarı göstergesidir. [[K8 C2 s. 822]]' },
      { t: 'Hafif anestezi altındaki çocukta duyusal bloğu sınamanın en güvenilir yolu deri sıcaklığını ölçmektir.', d: false, n: 'Yanlış. En güvenilir test nazik çimdiktir; deri sıcaklığı yöntemi uygun değildir. [[K8 C2 s. 823]]' },
      { t: 'Yeterli ev ortamı olan çocukta duyusal bloğun sürmesi tek başına taburculuğa engeldir.', d: false, n: 'Yanlış. Ev ortamı yetersiz değilse süren duyusal blok erken taburculuğa engel sayılmaz. [[K8 C2 s. 823]]' }
    ]
  );
})();
