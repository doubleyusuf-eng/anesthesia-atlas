VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl31_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['sistem', 'Robot ve salon'],
    ['co2', 'CO₂ insüflasyonu'],
    ['hazirlik', 'Kenetlenmeden önce'],
    ['trend', 'Dik Trendelenburg'],
    ['uroloji', 'Üroloji ve sıvı'],
    ['karin', 'Jinekoloji ve genel cerrahi'],
    ['kbb', 'KBB ve transoral'],
    ['kalp', 'Robotik kalp'],
    ['rats', 'RATS'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/31'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 31 · Miller ek',
    baslik: 'Robotik cerrahide anestezi: sistem güvenliği, fizyolojik etkiler ve çoklu branş yönetimi',
    lede: `Robot kenetlendiğinde hastaya erişim büyük ölçüde kısıtlanır. ${K8(682)} Damar yolları, gerekiyorsa akciğer izolasyonu, dolgu ve nöromüsküler blok planı bu andan önce tamamlanır; sonrasında CO₂ ve pozisyonun etkileri yönetilir. ${K8('682, 688–689')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl31-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl31-sistem">
  <h2>Robot ne yapar, salonda nerede durur?</h2>
  <p class="intro">Cerrahi robot özerk çalışmaz. ${K8(676)} Cerrahın konsoldan yönettiği mekanik “yardımcı eller”dir. ${K8(676)}</p>
  ${sekil('ameliyathane', 'Kuşbakışı robotik ameliyathane', `Yerleşim şematiktir; genel cerrahi düzenini gösterir. ${K8(678)}`)}
  <p>Da Vinci sisteminin dört bileşeni vardır: cerrah konsolu, EndoWrist aletleri, optik görüş arabası ve dört hareketli kolu olan hasta arabası. ${K8(676)} Cerrah iki yüksek çözünürlüklü monitörden üç boyutlu görüntü alır. ${K8(677)} Parmakları alet eklemlerini, ayak pedalları elektrokoteri, kamerayı ve aletlerin devre dışı bırakılmasını yönetir. ${K8(677)} Ekibin geri kalanı işlemi görüntü arabasının ekranından izler. ${K8(677)} Eğitim ve ortak çalışma için genellikle ikinci bir konsol bulunur. ${K8(677)}</p>
  ${sekil('bilek', 'Laparoskopik alet ve EndoWrist: kaç yönde hareket eder?', `Alet biçimleri şematiktir. ${K8('679–681')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Robotik kolun yedi serbestlik derecesi ${K8(681)}</caption>
    <thead><tr><th scope="col">Büyük kol (3)</th><th scope="col">Bilek (3)</th><th scope="col">Cerrahi eylem (1)</th></tr></thead>
    <tbody><tr><td>İçeri–dışarı, yukarı–aşağı, yan yana</td><td>Esneme (sağ–sol), eğim (yukarı–aşağı), çevirme–yuvarlama</td><td>Kavrama ya da kesme</td></tr></tbody></table></div>
  <div class="cols">
    <div class="card"><h3>Neden tercih edilir?</h3><ul>
      <li>Daha az doku manipülasyonu ve yapışıklık, olasılıkla daha hızlı iyileşme. ${K8(677)}</li>
      <li>Daha az yara komplikasyonu (enfeksiyon, insizyonel fıtık) ve daha kısa yatış. ${K8(677)} Tek portlu robotik kolesistektomide ise insizyonel fıtık riski daha yüksektir. ${K8(685)}</li>
      <li>Hareket küçültme ve el titremesini azaltma. ${K8(679)}</li>
      <li>En çok, mikrocerrahi gereken ve ulaşılması zor organlarda ya da açık işlemi minimal invaziv hâle getirdiğinde değerlidir. ${K8(679)}</li>
    </ul></div>
    <div class="card"><h3>Kısa tarihçe</h3><ul>
      <li>1980’ler: NASA’nın uzaktan kumandalı robotu; ardından ABD Savunma Bakanlığı’nın uzaktan ameliyat arayışı. ${K8(676)}</li>
      <li>1990’ların başı: kalça protezi için kemik oyan ilk tıbbi robot. ${K8(676)} Aynı on yılın ortası: laparoskopu ses komutuyla konumlandıran AESOP. ${K8(676)}</li>
      <li>1991: cerrahın hastadan ayrı oturduğu model. ${K8(676)} ZEUS’un hakları da Vinci’nin üreticisine geçti ve üretimi durduruldu. ${K8(676)}</li>
      <li>2018’e kadar da Vinci ile 3 milyondan fazla uygulama yapıldı. ${K8(676)}</li>
    </ul></div>
  </div>
  <h3>Robot entübe edebilir mi?</h3>
  <p>Kepler Entübasyon Sistemi (KIS) joystick, robot kol, Pentax videolaringoskop ve yazılımdan oluşur. ${K8(680)} Mankende ilk denemede başarı %100, süre 40–60 saniyeydi. ${K8(680)} Önceden kaydedilen hareketleri tekrarlayan yarı otomatik kipte de başarı %100’dü ve süre 45 saniyenin altındaydı. ${K8(680)} On iki hastanın 11’inde ilk geçiş başarılıydı. ${K8(680)} Başarılı entübasyonlar yaklaşık 93 saniye sürdü. ${K8(680)} Bir girişim ekipman buğulandığı için tamamlanamadı. ${K8(680)} Yaygınlaşıp yaygınlaşmayacağı belirsizdir. ${K8(680)} Derin uzay görevi gibi anestezist taşımanın zor olduğu ortamlarda kullanılabilir. ${K8(680)}</p>
  <p>Gelecekte beklenenler daha küçük, esnek, “yılan benzeri” kollar, görüntüleme ile yapay zekânın katkısı ve yarı otonom cerrahidir. ${K8(679)}</p>
</section>

<section class="wrap blk ders-sec" id="kl31-co2">
  <h2>CO₂ insüflasyonu: emilen gaz ve artan basınç</h2>
  <p class="intro">KBB dışındaki robotik işlemlerde görüş için genellikle vücut boşluğuna gaz verilir. ${K8('680–681')} CO₂ yeğlenir: hızlı yayılır ve solunumla kolay atılır, bu da gaz embolisi riskini en aza indirir. ${K8('680–681')}</p>
  ${sekil('co2', 'Pnömoperitondan akciğere, damara ve beyne', `Basınç ölçeği örnektir. ${K8('681–682')} Damar çapları, akımlar ve akciğer hacimleri şematiktir. ${K8('681–682')}`)}
  <p>Cerrah karın içi basıncı 20 cmH₂O’nun altında tutmaya çalışır. ${K8(681)} Böylece vagal uyarı azalır. ${K8(681)} İstirahat vagal tonusu yüksek ya da insüflasyona belirgin vagal yanıt veren hastada ilaç vermek veya pnömoperitonu azaltmak gerekebilir. ${K8(681)} CO₂ lenfatik ve venöz ağdan emilir. ${K8(681)} Kanda ani yükselmeler olabileceğinden normokarbi için dakika ventilasyonu artırılır. ${K8(681)}</p>
  <h3>Ventilasyon–perfüzyon dengesi neden bozulur?</h3>
  <p>Pulmoner vazokonstriksiyonun iki kaynağı vardır: emilen CO₂’nin yaptığı hiperkapni ve asidoz, bir de akciğerin fiziksel sıkışması. ${K8(681)} Fonksiyonel rezidüel kapasite azalır, kompresyon atelektazisi gelişir, Trendelenburg bunu artırır. ${K8(681)} Sonuç V/Q uyumsuzluğu ve oksijenlenmede düşüştür. ${K8('681–682')} Atelektazi ayrıca hipoksik pulmoner vazokonstriksiyonu başlatır. ${K8(682)} Bu yanıt kanı daha iyi havalanan bölgelere yönlendirerek gaz değişimini destekler. ${K8(682)} Mitokondriyal sensörlerin voltaj kapılı kalsiyum kanallarını açıp sitozolik kalsiyumu yükselttiği düşünülür. ${K8(682)} Ayrıntı: <a href="#/dersler/fizyoloji/23">pulmoner dolaşım</a>.</p>
  <p>Nazogastrik veya orogastrik tüp mideyi boşaltır. ${K8(681)} Karın içi basıncı azaltabilir ancak ortadan kaldırmaz. ${K8(681)}</p>
  <h3>VCV mi, PCV mi?</h3>
  <p>İnsüflasyon kompliyansı düşürür, hava yolu basıncını yükseltir ve hiperkapniyi ağırlaştırır. ${K8(682)} Miller hacim kontrollü ventilasyondan (VCV) basınç kontrollü ventilasyona (PCV) geçmeyi önerir. ${K8(682)} Robotik prostatektomideki randomize çalışmada yarar iki parametreyle sınırlıydı. ${K8(682)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Robotik radikal prostatektomide PCV ${K8(682)}</caption>
    <thead><tr><th scope="col">PCV ile iyileşen</th><th scope="col">Yarar gösterilmeyen</th></tr></thead>
    <tbody><tr><td>Tepe hava yolu basıncı daha düşük, kompliyans daha yüksek</td><td>Santral venöz basınç, ortalama pulmoner arter basıncı, kama basıncı, kardiyak indeks, PaO₂, ortalama hava yolu basıncı, fizyolojik ölü boşluk, şant fraksiyonu</td></tr></tbody></table></div>
  <h3>Hiperkapninin diğer etkileri</h3>
  <ul>
    <li><b>Beyin.</b> Serebral damarlar genişler, kafa içi basıncı (ICP) yükselebilir. ${K8(682)} Dik Trendelenburg bunu artırır. ${K8(682)} Ventriküloperitoneal şantı olan hastada özellikle dikkat edin. ${K8(682)}</li>
    <li><b>Bilinç.</b> Anestezik etki artar. ${K8(682)} Miller akut hiperkapnide PaCO₂ 80 mmHg’yi aştığında bilinç baskılanmasını tarif eder. ${K8(682)}</li>
    <li><b>Kalp.</b> Miyosit kontraktilitesi azalır, aritmiye yatkınlık artabilir. ${K8(682)}</li>
    <li><b>Asit–baz.</b> Bikarbonat, CO₂ kaynaklı asidozu etkili biçimde tamponlayamaz; solunumsal asidoz oluşur. ${K8(682)}</li>
    <li><b>Oksijen sunumu.</b> Oksihemoglobin eğrisi sağa kayar, dokuya O₂ bırakılması kolaylaşır ve Miller’a göre iskemi beklenenden hafif olabilir. ${K8(682)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Kitap CO₂’nin oksihemoglobin eğrisini Haldane etkisiyle sağa kaydırdığını yazar. ${K8(682)} Bu kayma <b>Bohr etkisidir</b> ve Haldane etkisi oksijenlenmenin kanın CO₂ taşımasını azaltmasını anlatır (<a href="#/dersler/fizyoloji/09">CO₂ taşınması</a>).</div>
  <h3>Gaz yanlış yere giderse</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>CO₂ insüflasyonunun komplikasyonları ${K8(681)}</caption>
    <thead><tr><th scope="col">Komplikasyon</th><th scope="col">Sıklık</th><th scope="col">Önemi</th></tr></thead>
    <tbody>
      <tr><td>Gaz embolisi</td><td>Nadir</td><td>Pulmoner dolaşıma yerleşirse yıkıcı olabilir. Atriyal veya ventriküler septal defekt varsa beyne geçebilir.</td></tr>
      <tr><td>Atelektazi</td><td>Daha yaygın</td><td>Daha az yıkıcıdır; insüflasyonun diyafragma üzerindeki etkisi ağırlaştırır.</td></tr>
      <tr><td>Pnömomediasten, subkutan amfizem</td><td>%0,43–2,3</td><td>Çoğunlukla klinik sonucu yoktur. Uzayan CO₂ atılımı postoperatif hiperkapni ve asidoz yapabilir.</td></tr>
      <tr><td>Pnömotoraks</td><td>%0,03</td><td>Gaz, diyafragmadaki konjenital kanallardan plevraya geçer.</td></tr>
    </tbody></table></div>
  <p><b>Gaz kaçağını artıranlar:</b> trokar sayısının ve çapının fazla olması, gevşek trokar, zor yerleştirme, uzun cerrahi, yüksek gaz akışı ve yüksek gaz basıncı. ${K8(681)} Robotik cerrahide dış görüşün ve dokunsal geri bildirimin yetersizliği de sıklığı artırır. ${K8(681)} Laparoskopinin genel solunum yönetimi <a href="#/dersler/klinik/05c">Ders 05c</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl31-hazirlik">
  <h2>Robot kenetlenmeden önce bitirilecek işler</h2>
  <p class="intro">Kollar genellikle gövdenin iki yanında sabitlenir ve robot hastanın üzerine yerleşir. ${K8(682)} Sonradan yeni damar yolu açmak çok güçtür. ${K8(682)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Kenetlenmeye göre iş sırası</caption>
    <thead><tr><th scope="col">Dönem</th><th scope="col">Yapılacak</th></tr></thead>
    <tbody>
      <tr><td>İndüksiyondan sonra, kenetlenmeden önce</td><td>En az iki intravenöz kateter; düşünülüyorsa arter hattı. ${K8(682)} Bir hat bolus ilaç ve sıvıya, öteki vazoaktif ve nöromüsküler bloker infüzyonuna ayrılabilir. ${K8(682)}</td></tr>
      <tr><td></td><td>Konnektörü ve hortumu hazır ikinci bir noninvaziv basınç manşonu; prostatektomide öteki kola takılır. ${K8('682–683')}</td></tr>
      <tr><td></td><td>Sinirler için köpük dolgu ve silikon ped; yüz, baş ve boyun için robot koluna karşı ek dolgu. ${K8(682)}</td></tr>
      <tr><td>Kenetliyken</td><td>Kesintisiz nöromüsküler blok ve sürekli blok izlemi. ${K8(682)} Masa, robot kollarıyla uyumsuz hareket ettirilmez. ${K8(682)}</td></tr>
      <tr><td>Robot ayrılana kadar</td><td>Blok sürdürülür. ${K8(686)} Mitral cerrahide hastanın tam paralize kalması zorunlu sayılır. ${K8(686)}</td></tr>
    </tbody></table></div>
  ${sekil('masa', 'Kenetli robotta masayı oynatırsanız ne olur?', `Açı ve gerilme şematiktir; kitap sayı vermez. ${K8(682)}`)}
  <p>Yetersiz anestezi ya da yetersiz blok altında hareket eden hasta ciddi yaralanabilir. ${K8(682)} Bu yüzden birçok klinisyen nöromüsküler blokeri infüzyonla titre eder. ${K8(682)}</p>
  <p>Cerrah hastanın yanında olmadığı için olağan geri bildirimin çoğu kaybolur. ${K8(682)} Konsolun içinden konuşmak ekip iletişimini de zorlaştırır. ${K8(682)} Miller iyatrojenik yaralanma riskinin robotik olmayan cerrahiye göre çok daha yüksek olduğunu belirtir. ${K8(682)}</p>
  <div class="note plain"><b>Atlas notu.</b> K8 bu bölümde acil ayırma (undocking) protokolü vermez. Aşağıdaki prova örneğinde görev dağılımı ve ayırma tekniği için cihazın ve kurumun acil durum protokolü esas alınır.</div>
  ${sekil('ayirma', 'Kenetli robotta kriz ve acil ayırma', 'Şematik prova örneği. Ok, kuşbakışı çizimdeki arabanın masadan uzaklaşma yönünü gösterir.')}
  <div class="note plain"><b>Atlas notu.</b> Miller’ın da Vinci ve AESOP hakkındaki ifadeleri kitabın yazıldığı dönemi yansıtır. ${K8(676)} Masayla birlikte hareket etmeyen kollar kenetliyken masayı oynatmayın. ${K8(682)}</div>
</section>

<section class="wrap blk ders-sec" id="kl31-trend">
  <h2>Dik Trendelenburg: baştan ayağa neler değişir?</h2>
  <p class="intro">Pelvik cerrahide hasta dik baş aşağı yatar; karın duvarı ameliyatında genellikle sırtüstü pozisyon yeter. ${K8(682)}</p>
  ${sekil('trend', 'Baş aşağı hasta: korunacak noktalar ve fizyolojik etkiler', `Eğim ve göz içi basıncı göstergesi şematiktir. ${K8('682–683')}`)}
  <ul>
    <li><b>Kalp.</b> Bacaklardan sağ atriyuma kan kayar, ön yük artar. ${K8(683)} Kardiyak indeks ve debi çalışmalarının sonuçları çelişkilidir. ${K8(683)} Sağlıklı hastada debi genellikle değişmez. ${K8(683)} Artış tipik olarak yalnız övolemik hastada görülür. ${K8(683)} Komorbidite, anestezi ve ameliyat öncesi ilaçlar yanıtı değiştirebilir. ${K8(683)}</li>
    <li><b>Göz.</b> Eğim dikleştikçe ve süre uzadıkça göz içi basıncı daha çok artar. ${K8(683)} Var olan göz hastalığı ağırlaşabilir. ${K8(683)} Birkaç postoperatif körlük ve görme alanı kaybı olgusu bildirilmiştir. ${K8(683)} Bkz. <a href="#/dersler/klinik/15a">göz içi basıncı</a> ve <a href="#/dersler/klinik/27c">POVL</a>.</li>
    <li><b>Böbrek.</b> Pnömoperiton idrar çıkışını belirgin azaltır. ${K8(683)} Bu azalmanın böbrek işlevini zamanla bozduğu gösterilmemiştir, ancak sıvı kararını güçleştirir. ${K8(683)}</li>
    <li><b>Brakiyal pleksus.</b> Kolları gövde yanında sabitlemek hiperekstansiyon riskini azaltır ve robota yer açar. ${K8(682)} Kol açıktaysa hiperekstansiyondan özellikle kaçının. ${K8(682)}</li>
    <li><b>Sonrası.</b> İdrar retansiyonu, idrar yolu enfeksiyonu ve subkutan amfizem, dik Trendelenburg’daki robotik ameliyatlardan sonra olağan laparoskopiden daha sıktır. ${K8(683)}</li>
  </ul>
  <p>Öteki cerrahi pozisyonların fizyolojisi: <a href="#/dersler/klinik/32a">Ders 32a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl31-uroloji">
  <h2>Üroloji: robotik prostatektomide sıvı dengesi</h2>
  <p class="intro">Robot yardımlı retropubik prostatektomi (RAPR) olasılıkla en sık robotik ürolojik işlemdir. ${K8(683)} Temel yönetimi <a href="#/dersler/klinik/12b">Ders 12b</a>’dedir. Burada Miller’ın ekledikleri vardır.</p>
  ${sekil('sivi', 'Az sıvı, çok sıvı: hangi doku zarar görür?', `Kaydırıcı nitel bir modeldir; kitap mL değeri vermez. ${K8(683)}`)}
  <ul>
    <li><b>Hazırlık.</b> Standart intravenöz indüksiyon ve trakeal entübasyon. ${K8(683)} Hasta litotomiye alınınca kollar sarılır; iki damar yolunu önceden açın. ${K8(683)} Trokar büyük damara girebileceği için kan bankasına örnek gönderin. ${K8(683)}</li>
    <li><b>Mide.</b> Birçok klinisyen orogastrik tüple dekompresyon önerir. ${K8(683)} Mide içeriği yerçekimiyle göze akıp hasar verebilir; boş mide trokar yaralanması riskini de azaltabilir. ${K8(683)}</li>
    <li><b>Yüz ve göz.</b> Çarpmaya karşı yüz ve göz koruyucusu kullanın. ${K8(683)}</li>
    <li><b>Beyin.</b> Artan ICP kırılgan hastada felç ya da kanamaya yol açabilir. ${K8(683)}</li>
    <li><b>Bacak.</b> Kompartman sendromu riski muhtemelen %0,5’in altındadır. ${K8(683)} Uzun ameliyat, obezite ve kötü pozisyon riski artırır. ${K8(683)}</li>
  </ul>
  <p>RAPR açık veya laparoskopik yönteme göre daha az transfüzyon, daha hızlı kontinans ve daha az erektil disfonksiyonla ilişkili görünür. ${K8(683)} Öğrenilmesi de laparoskopik teknikten daha kolay görünmektedir. ${K8(683)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Diğer robotik ürolojik işlemler</caption>
    <thead><tr><th scope="col">İşlem</th><th scope="col">Bilinmesi gereken</th></tr></thead>
    <tbody>
      <tr><td>Radikal sistektomi</td><td>2003’ten beri robotla yapılır. ${K8(684)} Zorluk sıvı geçişleri ve komorbiditelerdir. ${K8(684)} Yaklaşık her 4 hastadan 1’i yeniden yatar, genellikle bir hafta kalır. ${K8(684)} Açık cerrahiye göre robotla kan kaybı daha az, ameliyat daha uzun görünmektedir. ${K8(684)} Miller yatış süresinde ve 2 haftalık yeniden yatışta fark bildirmez. ${K8(684)} Veriler heterojendir. ${K8(684)} RAPR’deki gibi CO₂ insüflasyonu ve dik Trendelenburg sırasında kafa içi ve göz içi basınç artışına dikkat edilir. ${K8(684)}</td></tr>
      <tr><td>Radikal nefrektomi</td><td>Miller T1 ve T2 böbrek tümörlerinde radikal nefrektominin geçmişteki kullanımını anlatır. ${K8(684)} Robot görüşü ve alet hareketini iyileştirebilir. ${K8(684)} Meta-analizlerde sonuçlar birbirine yakın bulunmuştur. ${K8(684)} Laparoskopiye göre robotik girişimin maliyeti ve süresi artar. ${K8(684)} Prospektif karşılaştırma azdır. ${K8(684)}</td></tr>
      <tr><td>Robotik TURP (1980’ler)</td><td>Altı eksenli Unimate Puma süreyi kısalttı. ${K8(683)} İrigasyon sıvısı daha az emildi, TURP sendromu riski düştü. ${K8(683)} Sendrom: <a href="#/dersler/klinik/12a">Ders 12a</a>.</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl31-karin">
  <h2>Jinekoloji ve genel cerrahi: robot ne kazandırıyor?</h2>
  <p class="intro">Laparoskopiye göre sonuçlar çoğunlukla benzerdir; süre ve maliyet sıklıkla artar. ${K8('684–685')} Anesteziste düşen güçlük CO₂ ile dik Trendelenburg’un birleşmesidir. ${K8(684)}</p>
  ${sekil('obez', 'Pnömoperiton, dik eğim ve obezite üst üste binince', `VKİ ile basınç, hacim ve diyafragma hareketi arasındaki ilişkiler şematiktir. ${K8('681–682, 684')}`)}
  <p>Morbid obez hastaya dik Trendelenburg vermek çok güç olabilir. ${K8(684)} Pnömoperiton eklenince ventilasyon ve dolaşım sorunları büyür. ${K8(684)} Yine de aksi hâlde açık ameliyat gerekecek hasta (VKİ &gt; 40) minimal invaziv yaklaşımdan yararlanabilir. ${K8(684)} İlaç dozları ve hava yolu: <a href="#/dersler/klinik/30b">Ders 30b</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Branşa göre robotik cerrahinin karşılaştırması</caption>
    <thead><tr><th scope="col">İşlem</th><th scope="col">Miller’ın aktardığı</th></tr></thead>
    <tbody>
      <tr><td>Histerektomi</td><td>Miller’ın aktardığı dönemde ABD’de en sık yapılan ikinci ameliyattı. ${K8(684)} Robotun laparoskopiye üstünlüğü belirsizdir. ${K8(684)} Miller’ın aktardığı ACOG önerisi, benign hastalıkta mümkünse <b>vajinal</b> yoldur. ${K8(684)}</td></tr>
      <tr><td>Endometriyal kanser</td><td>Ameliyat süresine göre yeterlilik yaklaşık 20–30 vakadan sonra artabilir. ${K8(684)} Bir meta-analizde süre laparoskopiyle benzer; yatış daha kısa, kan kaybı, laparotomiye dönüş ve komplikasyon daha az, maliyet daha yüksektir. ${K8(684)} Başka veriler daha uzun süre bildirir. ${K8(684)}</td></tr>
      <tr><td>Diğer jinekolojik maligniteler</td><td>Miller’ın aktardığı retrospektif karşılaştırmalarda açık cerrahiye göre maliyet, yatış süresi ve komplikasyon oranı daha düşüktür. ${K8(684)}</td></tr>
      <tr><td>Sakrokolpopeksi</td><td>Sonuç laparoskopiye benzer; süre, postoperatif ağrı ve maliyet artabilir. ${K8(684)}</td></tr>
      <tr><td>Miyomektomi</td><td>Miyomun yeri ve yüksek VKİ’ye karşın minimal invaziv ameliyata olanak verebilir. ${K8(684)}</td></tr>
      <tr><td>Kısa, basit işlemler</td><td>Miller’ın aktardığı ACOG görüşü tüp ligasyonu, basit over kisti eksizyonu, ektopik gebelik ve bilateral salpingo-ooferektomide robotu önermez. ${K8(684)}</td></tr>
      <tr><td>Kolektomi</td><td>Laparoskopiden önemli fark bulunmadı; çalışmalar küçük ve heterojendir. ${K8(685)} Süre ve maliyet artar. ${K8(685)} 17.000 olguluk veri tabanına göre kısalan yatış maliyeti hafifletebilir. ${K8(685)}</td></tr>
      <tr><td>Kolesistektomi</td><td>Tek kesiden yapılabilir; tek portlu teknik Avrupa’da 2011’den beri kullanılır. ${K8(685)} Süre artışının çoğu insizyondan öncedir. ${K8(685)} İnsizyonel herni riski daha yüksektir (yaklaşık %7–20). ${K8(685)}</td></tr>
      <tr><td>Karaciğer cerrahisi</td><td>Derin yerleşim ve bol kanlanma laparoskopiyi yavaşlattı. ${K8(685)} Laparoskopik hepatektomide nüks, yayılım ve sağkalım farkı görülmez; minimal invaziv teknikler açığa göre daha az kanatır. ${K8(685)} Robot eklemlenmeyi ve üç boyutlu görüşü ekler; deneyimli cerrah geçişte genellikle zorlanmaz; kısalan yatış maliyeti dengeleyebilir. ${K8(685)}</td></tr>
    </tbody></table></div>
  <p>Jinekolojide robot 1999’da tüp reanastomozuyla başladı; vezikovajinal fistül onarımı, salpingo-ooferektomi ve over kisti eksizyonunda da kullanılır. ${K8(684)} Genel cerrahide ilk robotik kolesistektomi 1997’de Belçika’da yapıldı. ${K8(684)}</p>
</section>

<section class="wrap blk ders-sec" id="kl31-kbb">
  <h2>KBB ve transoral robotik cerrahi (TORS)</h2>
  <p class="intro">Transoral robotik cerrahide kollar ağızdan farinkse uzanır. ${K8(685)} Amaç, büyük boyun diseksiyonlarının yerine daha az invaziv bir yol sunmaktır. ${K8(685)}</p>
  ${sekil('tors', 'Transoral robotla ulaşılan bölgeler', `Şematik kesitte yan duvar yapıları da gösterilir. ${K8(685)} Hava yolu yönetimi çizilmemiştir. ${K8(685)}`)}
  <ul>
    <li><b>Gaz yok.</b> KBB işlemleri görüş için gaz insüflasyonu gerektirmeyen gruptur. ${K8(680)} Ancak Miller, kompartman içi basınç artışını sayarken ağız boşluğunu da anar. ${K8(680)}</li>
    <li><b>Kullanım.</b> Dil kökü, farinks, piriform sinüs ve nazofarenks lezyonları; tonsillektomi, adenoid dokusu, uvulopalatofaringoplasti. ${K8(685)} Miller, tiroit ve paratiroit için transaksiller yaklaşımı anlatır. ${K8(685)}</li>
    <li><b>Hasta.</b> Tonsillektomi artık dirençli tonsillitte ve daha ileri yaşta da yapılır. ${K8(685)} Çocuklarda seyrek görülen komorbiditeleri arayın. ${K8(685)}</li>
    <li><b>Onay.</b> Maksillofasiyal alanda ilk kullanım 1994’tedir. ${K8(685)} FDA orofaringeal kansere transoral yaklaşımı 2009’da onayladı. ${K8(685)}</li>
  </ul>
  <p>Miller bu bölümde transoral cerrahiye özgü bir hava yolu planı tarif etmez. ${K8(685)} Genel hazırlıkta erişim kenetlenmeden önce planlanır. ${K8(682)} Kitabın yazıldığı dönemde ABD’de kullanım sınırlıydı ve Avrupa çalışmaları umut vericiydi. ${K8(685)}</p>
</section>

<section class="wrap blk ders-sec" id="kl31-kalp">
  <h2>Robotik kalp cerrahisi: tek akciğer, femoral baypas, TEE</h2>
  <p class="intro">Anestezist hem kalp hem toraks anestezisini bilmelidir. Tek akciğer ventilasyonunu (TAV) yürütebilmek zorunludur; stratejisi göğüs cerrahisindekine benzer (<a href="#/dersler/klinik/06b">Ders 06b</a>). ${K8(686)}</p>
  ${sekil('port', 'Mitral kapak ve koroner baypas: pozisyon ve port yerleri', `Göğüs kafesi şematiktir. ${K8('686–688')}`)}
  <p>Robot atriyal septal defekt kapatma, mitral onarım, duktus ligasyonu, tamamen endoskopik koroner baypas (TECAB), atriyal fibrilasyon cerrahisi ve sol ventrikül pil elektrodu için kullanılır. ${K8('685–686')} Ekip her an açık sternotomiye dönmeye hazır olmalıdır. ${K8(686)} Kötü solunum fonksiyon testi ya da pulmoner hipertansiyon, uzun TAV’a dayanamama nedeniyle kontrendikasyon olabilir. ${K8(686)}</p>
  <p>İnternal mamaryan arter 1997’de endoskopla çıkarıldı, ertesi yıl ilk tamamen endoskopik koroner baypas bildirildi. ${K8(685)} Robotik mitral kapak replasmanının ilk raporları da 1997’dendir; FDA onayı Kasım 2002’de geldi. ${K8(686)}</p>
  <h3>Femoral kanülasyon ve TEE</h3>
  <ul>
    <li>Kardiyopulmoner baypas (KPB) için genellikle femoral damarlar kullanılır. ${K8(686)} Femoral arter diseksiyonu olabileceğinden bazı merkezler ateroskleroz için ameliyat öncesi görüntüleme yapar. ${K8(686)}</li>
    <li>Transözofageal ekokardiyografi (TEE) venöz kanülü sağ atriyum–vena kava inferior bileşkesine ya da vena kava superiora yönlendirir (bikaval görünüm). ${K8(686)}</li>
    <li>Miller, kanül açıklığı için genellikle 5000 ünite heparinle yıkama veya heparin infüzyonu uygulandığını bildirir. ${K8(686)}</li>
    <li>Pulmoner artere ek bir vent kanülü ilerletilir; kalbi boşaltır ve görüş sağlar. ${K8(686)} TEE burada da yol gösterir. ${K8(686)}</li>
  </ul>
  <p>Baypas fizyolojisi <a href="#/dersler/klinik/04a">Ders 04a</a>’dadır.</p>
  <div class="cols">
    <div class="card"><h3>Robotik mitral kapak: akış</h3><ol>
      <li>İndüksiyon, çift lümenli tüp ve TAV. ${K8(686)}</li>
      <li>Sağ omuz 30° yükseltilir; pelvis, femoral erişim için supin kalır. ${K8(686)}</li>
      <li>Trokarlar 4. veya 5. interkostal aralıktan girer, görüş sağlanır, sonra robot kenetlenir. ${K8(686)} Bu andan ayrılmaya kadar tam paralizi. ${K8(686)}</li>
      <li>Femoral kanüllerle KPB, aort kros klempi ve kardiyopleji altında kapak replasmanı. ${K8(686)}</li>
      <li>Kapak işlevi TEE ile değerlendirilir. ${K8(686)} Klemp kaldırılır ve KPB’den çıkılır. ${K8(686)}</li>
      <li>Entübe kalacaksa çift lümenli tüp tek lümenliyle değiştirilir. ${K8(686)}</li>
    </ol></div>
    <div class="card"><h3>Robotik koroner arter baypas greftleme (CABG)</h3><ol>
      <li>Hazırlık ve izlem mitral cerrahi gibidir. ${K8('686–687')} TEE; uygunsa pulmoner arter kateteri. ${K8('686–687')}</li>
      <li>Çift lümenli tüp ya da bronşiyal blokerle TAV. ${K8(687)}</li>
      <li>Modifiye sağ lateral dekübit: supinden sağa 30° eğim. ${K8(687)}</li>
      <li>Defibrilasyon/pacing pedleri: sol arka göğüs ve sağ anterolateral göğüs. ${K8(687)}</li>
      <li>Sol internal mamaryan arter için sol, sağ için sağ kol kaldırılır. ${K8(687)}</li>
      <li>CO₂ genellikle 5–10 mmHg; mediastinal yağı uzaklaştırır. ${K8(687)} Sol hemitoraks şişirilince çoğu kez iki mamaryan arter de görülür. ${K8(687)} Perikard açılır; ameliyat sonrası erken dönemde sık görülen aritmide amiodaron ve β-bloker yardımcı olabilir. ${K8(688)}</li>
    </ol></div>
  </div>
  <p>Port yerleri için kaynakta iki tarif vardır: koroner baypas şeklinde 3., 6. ve 8. interkostal aralık; metinde sağ akciğer söndürülüp sağ hemitoraks CO₂ ile doldurulduktan sonra anterior aksiller hatta 3., 4. ve 5. aralığa üç adet 1 cm’lik port. ${K8('687–688')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Miller’ın aktardığı olası dışlama ölçütleri</caption>
    <thead><tr><th scope="col">Mitral kapak onarımı ${K8(686)}</th><th scope="col">Endoskopik koroner baypas ${K8(687)}</th></tr></thead>
    <tbody><tr>
      <td><ul><li>Şiddetli kalsifiye mitral anulus</li><li>Şiddetli pulmoner hipertansiyon</li><li>İskemik kalp hastalığı</li><li>Birden çok kapağa onarım gerekmesi</li><li>Geçirilmiş sağ hemitoraks ameliyatı</li><li>Şiddetli aort ve periferik ateroskleroz</li></ul></td>
      <td><ul><li>TAV’a kontrendikasyon</li><li>EF &lt; %30 ya da dekompanse kalp yetmezliği (NYHA III–IV)</li><li>Orta–şiddetli aort ve mitral kapak hastalığı</li><li>Son 30 günde MI; acil CABG gerektiren MI ya da enfarktüs sonrası anjina</li><li>Kalsifiye, intramiyokardiyal veya yaygın hastalıklı LAD</li><li>Sol göğüste büyük kalp</li><li>Morbid obezite (VKİ &gt; 35 kg/m²)</li><li>Şiddetli periferik damar hastalığı</li><li>Şiddetli kalp dışı hastalık</li><li>Toraks cerrahisi, plevral yapışıklık, mediasten ya da toraksa radyoterapi öyküsü</li></ul></td>
    </tr></tbody></table></div>
  <h3>Aortayı içeriden klempleyen balon</h3>
  ${sekil('balon', 'Endoaortik balon kayarsa hangi monitör uyarır?', `Basınç izleri yalnızca sinyalin varlığını gösterir. Dalga biçimi ve kayma mesafesi şematiktir. ${K8('687–688')}`)}
  <ul>
    <li>Baypas planlanıyorsa sol femoral arterden 17 ya da 21 Fr, aort oklüzyon balonlu perfüzyon kateteri konur. ${K8('687–688')} Anterograd 4 veya 5 L/dk akım verir. ${K8('687–688')}</li>
    <li>Balon TEE ile çıkan aortaya, kapağın yaklaşık 2 cm (şekilde 2–4 cm) distaline yerleştirilir. ${K8(688)}</li>
    <li>Miller balon hacmini (mL) sinotübüler bileşke çapıyla ilişkilendirir ancak çap birimi eksik olduğundan bu ifadeden şişirme hacmi hesaplanamaz. ${K8(688)} Balon basıncının 300 mmHg’yi aşması genellikle tam tıkanma sağlar. ${K8(688)} Kaçak TEE renkli akımla aranır. ${K8(688)}</li>
    <li><b>İki radiyal arter hattı:</b> balon innominat arterin ağzını tıkarsa sağ radiyal basınç sinyali kaybolur. ${K8(688)} Proksimale, kapağa doğru kayma en kolay TEE ile görülür. ${K8(688)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl31-rats">
  <h2>Robotik torakoskopik cerrahi (RATS)</h2>
  <p class="intro">RATS’ta iki yük aynı anda sürer: uzun tek akciğer ventilasyonu ve hemitoraksa verilen CO₂. ${K8(688)} Sert göğüs duvarı ile hareketli kalp, akciğer ve mediasten cerrahın işini de güçleştirir. ${K8(688)}</p>
  ${sekil('rats', 'Hemitoraksta CO₂: yararlı bası ne zaman krize döner?', `Şemada olası basınç değişimleri ve mediasten hareketi gösterilir. ${K8(689)}`)}
  <p>CO₂ akciğeri bastırır, mediasteni iter ve görüş açar. ${K8(689)} Hemodinamik dengesizlik ve TAV sırasında hiperkapni gelişebilir. ${K8(689)} Venöz gaz embolisi, venöz dönüş azalması ve sağ kalp yetmezliği ağır kardiyak olaya yol açabilir. ${K8(689)}</p>
  <p><b>Görünmez tehlike.</b> Plevra zedelenirse CO₂, havalanan akciğerin tarafına geçebilir. ${K8(689)} Ventilasyon güçleşir; tansiyon pnömotoraks ya da ciddi subkutan amfizem gelişebilir. ${K8(689)} Her ikisi de dolaşımı bozabilir. ${K8(689)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Hedefe göre pozisyon ${K8(688)}</caption>
    <thead><tr><th scope="col">Hedef</th><th scope="col">Pozisyon</th></tr></thead>
    <tbody>
      <tr><td>Anterior mediasten</td><td>Supin ya da hafif lateral; bir taraf 15–30° yükseltilir. Kalkan taraftaki kol olabildiğince geride tutulur; hiperabdüksiyon brakiyal pleksusu yaralayabilir.</td></tr>
      <tr><td>Hiler kitle, lobektomi</td><td>Tam lateral dekübit (90°)</td></tr>
      <tr><td>Posterior mediasten</td><td>Yüzüstü ya da hafif değiştirilmiş yüzüstü</td></tr>
    </tbody></table></div>
  <h3>Robot yanaşmadan önce</h3>
  <ol>
    <li>Hasta genellikle 90° döndürüleceği için dönüşten önce akciğeri izole edin. ${K8(688)} Yöntemler: <a href="#/dersler/klinik/06a">Ders 06a</a>.</li>
    <li>Devre, damar yolları ve arter hattı için gerekirse uzatma kullanın. ${K8(688)} Devre ve hatları tek demette toplayıp ekip ve monitörlerin önünden çekin. ${K8('688–689')}</li>
    <li>İki geniş damar yolu açın. ${K8(689)} Basınç ve PaCO₂ izlemi için genellikle arter hattı koyun. ${K8(689)}</li>
    <li>Fiberoptik bronkoskopla hava yoluna nasıl ulaşacağınızı önceden kararlaştırın. ${K8(689)} Sonradan izolasyonu doğrulamak zordur; izolasyon başarısızsa ameliyat RATS ile tamamlanamaz. ${K8(689)}</li>
    <li>Kanama ya da yetersiz görüş nedeniyle torakotomiye dönüşe hazırlanın. ${K8(689)} Pulmoner rezeksiyonda dönüş oranı %0–19’dur. ${K8(689)} Yeni cerrahın ilk 20 vakasında öğrenme eğrisi diktir; daha çok sorun bekleyin. ${K8(689)}</li>
  </ol>
  <p>VATS tümör rezeksiyonu, özofajektomi, hiatal herni ve akciğer hacim küçültmede yerleşiktir; sonuç eşdeğerse yatışı, kan kaybını, ağrıyı ve morbiditeyi azaltmak için açığa yeğlenir. ${K8(688)} Pnömonektomi ve timektomi gibi karmaşık işlemler VATS ile zordur; RATS bu boşluğu hedefler, ama süre ve maliyeti genellikle artırır. ${K8(688)} VATS anestezisi: <a href="#/dersler/klinik/06c">Ders 06c</a>.</p>
  <p>RATS ile segmentektomi de araştırılmıştır. ${K8(688)} Robot timektomi, mediastinal kitle, fundoplikasyon, özofagus cerrahisi ve lobektomide kullanılır. ${K8(688)} Robotik pnömonektomi yalnız birkaç öncü merkezden bildirilmiştir. ${K8(688)} RATS lobektomisinde sonuçlar yüksek hacimli merkezlerde daha iyidir. ${K8(689)} VATS ile karşılaştırmalarda benzer sonuçlar bildirilmiştir. ${K8(689)} Miller robotik yaklaşımın daha yüksek maliyetine dikkat çeker. ${K8(689)} Erken evre timomada yatış kısalır, komplikasyonlar VATS’a benzer. ${K8(689)} Özofajektomi uzun sürer, sonuçları minimal invaziv yöntemle benzerdir. ${K8(689)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Robot kenetlenmeden önce öne çıkan hazırlık</caption>
    <thead><tr><th>İşlem</th><th>Hazırlık</th><th>Dikkat</th></tr></thead><tbody>
      <tr><td>RAPR</td><td>Dik Trendelenburg; yüz ve göz koruması</td><td>Fazla sıvı ödem ve anastomoz kaçağıyla, aşırı kısıtlama tübüler nekroz ve olası kompartman sendromuyla ilişkilidir. ${K8(683)}</td></tr>
      <tr><td>RATS</td><td>Dönüşten önce akciğer izolasyonu; bronkoskopla erişim planı</td><td>Robot yanaştığında izolasyonu doğrulamak zorlaşır. Devre ve hatlar için uzatma gerekebilir. ${K8('688–689')}</td></tr>
      <tr><td>Mitral</td><td>Sağ omuz 30° yukarıda, pelvis supin</td><td>Femoral erişim korunur. Robot ayrılıncaya kadar tam nöromüsküler blok sürdürülür. ${K8(686)}</td></tr>
      <tr><td>TECAB</td><td>Sağa 30° eğim; tek akciğer ventilasyonu</td><td>Endoaortik balon kullanılırsa iki radiyal hat innominat arter tıkanmasını, TEE proksimale kaymayı saptamaya yardımcı olur. ${K8('687–688')}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl31-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">CO₂ ve pozisyon fizyolojisi, kenetlenme güvenliği, robotik kalp ve toraks cerrahisi üzerine üç soru. Her önermeyi tek başına değerlendirin.</p>
  <div data-viz="mtf" data-q="kl31-1"></div>
  <div data-viz="mtf" data-q="kl31-2"></div>
  <div data-viz="mtf" data-q="kl31-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl31-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Ventriküloperitoneal şantı olan obez bir hastaya robot yardımlı retropubik prostatektomi planlanıyor. Anestezi planınızı anlatın. Uzayan ameliyatta robot kenetliyken hava yolu basıncı yükseliyor, hiperkapni ve subkutan amfizem gelişiyor. Ne düşünür, ne yaparsınız?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Riskleri adlandırın:</b> pnömoperiton + dik Trendelenburg; ICP artışı (şant), göz içi basıncı, uzun süre ve obezite ile kompartman sendromu. ${K8('682–683')}</li>
    <li><b>Kenetlenmeden önce:</b> iki damar yolu, yedek basınç manşonu, gerekiyorsa arter hattı, orogastrik tüp, kan örneği; sinir, yüz ve göz koruması. ${K8('682–683')}</li>
    <li><b>İdame:</b> infüzyonla titre edilen ve sürekli izlenen nöromüsküler blok; normokarbi için artırılmış dakika ventilasyonu. ${K8('681–682')} Aktarılan çalışmada PCV tepe basıncını düşürdü ancak PaO₂ açısından yarar göstermedi. ${K8('681–682')}</li>
    <li><b>Sıvı:</b> anastomozdan önce fazla sıvı kaçak ve ödem, aşırı kısıtlama akut tübüler nekroz ve kompartman sendromu riski taşır. ${K8(683)}</li>
    <li><b>Krizin tanısı:</b> CO₂ kaçağına pnömomediasten veya pnömotoraks eşlik edebilir. ${K8(681)} Atelektaziyi de değerlendirin. ${K8(681)} Gevşek trokar, yüksek gaz basıncı ve uzun süre riski artırır. ${K8(681)}</li>
    <li><b>Kriz yönetimi:</b> cerrahı uyarın, normokarbi için dakika ventilasyonunu artırın. ${K8(681)} Kaçakla ilişkili etkenleri (gaz basıncı, akış hızı, gevşek trokar) cerrahla birlikte gözden geçirin. ${K8(681)} Masanın robot kollarıyla uyumsuz hareketini önleyin. ${K8(682)}</li>
    <li><b>Sonrası:</b> emilen CO₂’nin atılımı uzayabilir; hiperkapni ve asidoz için izleyin. ${K8(681)} Glottik ödem olasılığını ekstübasyon kararına katın. ${K8(683)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Baş aşağı yatan hasta çizin. ${K8('681–682')} Pnömoperitondan iki ok çıkarın: “emilim” (hiperkapni → pulmoner vazokonstriksiyon, serebral vazodilatasyon) ve “basınç” (FRC ↓ → atelektazi → V/Q uyumsuzluğu). ${K8('681–682')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Endoaortik balon kullanılırken neden iki radiyal arter hattı istenebilir? ${K8(688)} (2) RATS’ta akciğer izolasyonu neden robot yanaşmadan önce doğrulanır? ${K8('688–689')} (3) Dik Trendelenburg kalp debisini her hastada artırır mı? ${K8(683)} (4) Hangi hasta endoskopik koroner baypas için uygun değildir? ${K8(687)}</div>
</section>

<section class="wrap blk ders-sec" id="kl31-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Robot kenetlenince erişim kısıtlanır. ${K8(682)} Bu yüzden en az iki damar yolu, yedek manşon, dolgu ve gerekiyorsa arter hattı önceden hazırdır. ${K8(682)}</li>
    <li>Kenetliyken hasta hareketi ve masanın kollarla uyumsuz hareketi önlenir. ${K8(682)} Nöromüsküler blok kesintisiz sürer ve izlenir. ${K8(682)}</li>
    <li>CO₂ iki yoldan etki eder: emilim hiperkapni, basınç atelektazi yapar. ${K8(681)} Subkutan amfizem veya pnömomediasten %0,43–2,3, pnömotoraks %0,03’tür. ${K8(681)}</li>
    <li>Dik Trendelenburg ICP ve göz içi basıncını artırır; kalp debisi yanıtı volüm durumuna ve hastaya bağlıdır. ${K8('682–683')}</li>
    <li>RAPR’de fazla sıvı anastomoz kaçağı ve glottik ödemle, aşırı kısıtlama akut tübüler nekroz ve olası kompartman sendromuyla ilişkilidir. ${K8(683)}</li>
    <li>Robotik kalp cerrahisinde TAV planlanır. ${K8(686)} KPB gerekiyorsa genellikle femoral kanülasyon yapılır ve TEE yol gösterir. ${K8(686)} Balon innominat arterin ağzını tıkarsa sağ radiyal sinyal kaybolur. ${K8(688)}</li>
    <li>RATS’ta akciğer, dönüşten önce izole edilir. ${K8('688–689')} Ventilasyon güçleşip dolaşım bozulursa tansiyon pnömotoraks düşünülür. ${K8('688–689')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="31"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/30b">← Obezite ve bariatrik cerrahide anestezi yönetimi, ilaç dozlaması ve komplikasyonlar</a>
    <a href="#/dersler/klinik/32a">Sonraki: Cerrahi pozisyonların fizyolojisi ve pozisyona özgü riskler (supin, litotomi, lateral, pron) →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl31-1'] = soru(1, 'Robotik cerrahide CO₂ insüflasyonu ve dik Trendelenburg pozisyonu için:', 'K8 C2 B71 · Fizyoloji', [
    { t: 'Miller’ın aktardığı randomize prostatektomi çalışmasında basınç kontrollü ventilasyonun hacim kontrollüye göre arteriyel oksijen basıncını yükselttiği gösterilmiştir.', d: false,
      n: 'Yanlış. Randomize çalışmada yalnız tepe hava yolu basıncı düştü ve kompliyans arttı; PaO₂, ölü boşluk ve şantta yarar yoktu [[K8 C2 s. 682]].' },
    { t: 'Emilen CO₂ pulmoner damarlarda vazokonstriksiyona, serebral damarlarda vazodilatasyona yol açar.', d: true,
      n: 'Doğru. Hiperkapni akciğer damarlarını daraltır, beyin damarlarını genişletir ve ICP’yi yükseltebilir [[K8 C2 s. 681–682]].' },
    { t: 'Dik Trendelenburg pozisyonu, volüm durumundan bağımsız olarak her hastada kalp debisini artırır.', d: false,
      n: 'Yanlış. Çalışma sonuçları çelişkilidir; debi artışı tipik olarak yalnız övolemik hastada görülür [[K8 C2 s. 683]].' },
    { t: 'Pnömoperitonun azalttığı idrar çıkışı, böbrek işlevinin kalıcı olarak bozulduğunu gösterir.', d: false,
      n: 'Yanlış. İdrar çıkışı belirgin azalır, ancak zamanla böbrek işlevini olumsuz etkilediği görülmemiştir [[K8 C2 s. 683]].' },
    { t: 'CO₂ insüflasyonunda pnömotoraks, subkutan amfizem veya pnömomediastenden daha seyrek bildirilmiştir.', d: true,
      n: 'Doğru. Pnömotoraks %0,03, subkutan amfizem veya pnömomediasten %0,43–2,3 oranındadır [[K8 C2 s. 681]].' }
  ]);

  VERI.sorular['kl31-2'] = soru(2, 'Robot kenetlenmesi ve robot yardımlı prostatektomide anestezi yönetimi için:', 'K8 C2 B71 · Güvenlik ve üroloji', [
    { t: 'Eş hareketli olmayan ameliyat masasının eğimi, robot kolları hastanın içindeyken değiştirilebilir; çünkü trokarlar masayla birlikte hareket eder.', d: false,
      n: 'Yanlış. Robot kolları masayla birlikte hareket etmez; masa oynatılırsa hastanın içindeki dokular yırtılabilir [[K8 C2 s. 682]].' },
    { t: 'Robot yerleştirilmeden önce en az iki intravenöz kateter ve yedek bir noninvaziv basınç manşonu hazırlanması önerilir.', d: true,
      n: 'Doğru. Robot sabitlenince hastaya erişim engellenir; yedekler izlemde esneklik sağlar [[K8 C2 s. 682]].' },
    { t: 'Mesane ile üretra yeniden birleştirilmeden önce fazla sıvı verilmesi anastomoz kaçağı riskinde artışla ilişkilidir.', d: true,
      n: 'Doğru. Fazla sıvı ayrıca glottik ve perioküler ödemle ilişkilidir [[K8 C2 s. 683]].' },
    { t: 'Robot yardımlı prostatektomide sıvıyı çok kısıtlamak kompartman sendromu riskini ortadan kaldırır.', d: false,
      n: 'Yanlış. Aşırı kısıtlama akut tübüler nekroz ve bacak hipotansiyonuna bağlı olası kompartman sendromuyla ilişkilendirilebilir [[K8 C2 s. 683]].' },
    { t: 'Orogastrik tüple mide boşaltılması, mide içeriğinin göze akmasına karşı da koruyucu kabul edilir.', d: true,
      n: 'Doğru. Baş aşağı hastada mide içeriği göze akabilir; boş mide trokar yaralanması riskini de azaltabilir [[K8 C2 s. 683]].' }
  ]);

  VERI.sorular['kl31-3'] = soru(3, 'Robotik kalp ve toraks cerrahisinde anestezi için:', 'K8 C2 B71 · Kalp ve RATS', [
    { t: 'Endoaortik balonun innominat arter ağzını tıkaması sağ radiyal arter basınç sinyalinin kaybıyla saptanabilir.', d: true,
      n: 'Doğru. Bu nedenle iki taraflı radiyal arter hattı yararlıdır [[K8 C2 s. 688]].' },
    { t: 'Endoskopik koroner baypas için olası dışlama ölçütleri arasında ejeksiyon fraksiyonunun %30’un altında olması bulunur.', d: true,
      n: 'Doğru. EF < %30 veya dekompanse kalp yetmezliği Kutu 71.2’de yer alır [[K8 C2 s. 687]].' },
    { t: 'RATS’ta akciğer izolasyonu, hasta döndürülüp robot yanaştırıldıktan sonra sağlanmalıdır.', d: false,
      n: 'Yanlış. İzolasyon dönüşten önce yapılır; robot yerleştikten sonra doğrulamak zordur [[K8 C2 s. 688–689]].' },
    { t: 'RATS sırasında plevra hasarı, CO₂’nin havalanan akciğer tarafına yayılmasına ve tansiyon pnömotoraksa yol açabilir.', d: true,
      n: 'Doğru. Ventilasyon güçleşir ve hemodinamik dengesizlik gelişebilir [[K8 C2 s. 689]].' },
    { t: 'Robotik mitral kapak cerrahisinde pelvisin supin tutulması femoral damarlara erişimi kolaylaştırır.', d: true,
      n: 'Doğru. Sağ omuz 30° yükseltilirken pelvis supin kalır [[K8 C2 s. 686]].' }
  ]);
})();
