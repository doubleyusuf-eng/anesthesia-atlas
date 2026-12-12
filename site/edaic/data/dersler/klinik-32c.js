VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl32c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['siklik', 'Nedenler ve sıklık'],
    ['sinir', 'Optik sinirin kanlanması'],
    ['rao', 'Retina arter tıkanması'],
    ['koru', 'Gözü koruma, RAO tedavisi'],
    ['ion', 'İskemik optik nöropati'],
    ['tani', 'Ayırıcı tanı'],
    ['risk', 'Risk etkenleri'],
    ['pozisyon', 'Baş, GİB ve sıvı'],
    ['akim', 'Basınç, kan, vazopresör'],
    ['asa', 'ASA önerileri ve yönetim'],
    ['gaz', 'Vitreus gazı ve N₂O'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/32c'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 32 · Ders 32c · Miller ek',
    baslik: 'Perioperatif görme kaybı (POVL): retina iskemisi, iskemik optik nöropati ve ASA önleme kılavuzu',
    lede: `Göze bası retinayı, uzun ve kanamalı ameliyat ise çoğunlukla optik siniri tehdit eder. Birincisi pozisyonla önlenebilir; ikincisinin etkili bir tedavisi yoktur. ${K8('1142, 1147, 1150')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl32c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl32c-siklik">
  <h2>Nedenler ve sıklık: seyrek, ama omurga ve kalp cerrahisinde belirgin</h2>
  <p class="intro">Perioperatif görme kaybının (POVL; kitapta POGK) başlıca iki nedeni iskemik optik nöropati (İON) ve retinal arter oklüzyonudur (RAO). ${K8(1141)} Kısa özet <a href="#/dersler/klinik/27c">Ders 27c</a>’dedir; burada göz dışı cerrahi sonrasındaki kayıp ayrıntılandırılır.</p>
  ${sekil('siklik', '10.000 ameliyatta kaç olgu?', `Noktalar ayrı çalışmalardan gelir; yöntemleri ve tanımları farklıdır. ${K8('1141, 1143, 1147–1148')}`)}
  <ul>
    <li><b>Diğer nedenler:</b> kortikal körlük, akut glokom, koroid ve vitreus kanaması, retina cerrahisi sonrası gaz kabarcığının genişlemesi. ${K8(1141)}</li>
    <li><b>Bütün ameliyatlar:</b> iki büyük çalışmada perioperatif İON yaklaşık 60.000–125.000 anestezide bir görülmüştür. ${K8(1141)}</li>
    <li><b>Eğilim:</b> yıllık POVL oranı 1996–2005 arasında azalmış, omurga cerrahisinde düşüş sürmüştür. ${K8(1141)}</li>
    <li><b>Kanıtın niteliği:</b> bilgilerin çoğu retrospektif çalışma, anket ve olgu sunumlarından gelir. ${K8(1141)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl"><caption>Serilerde bildirilen sıklık</caption>
    <thead><tr><th scope="col">Cerrahi</th><th scope="col">Seri</th><th scope="col">Sonuç</th></tr></thead>
    <tbody>
      <tr><td rowspan="5">Omurga</td><td>Shen (ABD Ulusal Yatan Hasta Örneklemi)</td><td>POVL 3,09/10.000 (%0,03) ${K8(1141)}</td></tr>
      <tr><td>Patil</td><td>Genel oran %0,094 ${K8(1141)}</td></tr>
      <tr><td>Stevens</td><td>İON 4/3450 (%0,1) ${K8(1141)}</td></tr>
      <tr><td>Chang ve Miller</td><td>İON 4/14.102 (%0,028) ${K8(1141)}</td></tr>
      <tr><td>Rubin, 1998–2012, omurga füzyonu (2,5 milyondan fazla taburculuk)</td><td>İON 1,02/10.000; zamanla açıklanamayan, anlamlı azalma ${K8(1147)}</td></tr>
      <tr><td rowspan="6">Kalp</td><td>Shen</td><td>POVL 8,64/10.000 (%0,086) ${K8(1141)}</td></tr>
      <tr><td>Shapira</td><td>AİON 8/602 (yaklaşık %1,3) ${K8('1141, 1147–1148')}</td></tr>
      <tr><td>Nuttall (Mayo Clinic, 1976–1994)</td><td>İON 17/yaklaşık 28.000 (%0,06) ${K8(1148)}</td></tr>
      <tr><td>Kalyani (9 yıl)</td><td>İON 11/9701 (%0,11) ${K8(1148)}</td></tr>
      <tr><td>Rubin, 1998–2012 (5 milyondan fazla taburculuk)</td><td>794 İON; yılda ortalama 1,43/10.000 ${K8(1148)}</td></tr>
      <tr><td>RAO, 1998–2013 (5,8 milyondan fazla işlem)</td><td>4564 RAO; 7,8/10.000 ${K8(1143)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas notu.</b> Kitap Shen’in oranlarını İON başlığı altında verir. ${K8(1141)} Özgün çalışmada bu oranlar İON, kortikal körlük ve retinal damar tıkanmasını birlikte kapsayan POVL’ye aittir.</div>
</section>

<section class="wrap blk ders-sec" id="kl32c-sinir">
  <h2>Optik sinirin önü ve arkası ayrı damarlardan beslenir</h2>
  <p class="intro">Anterior İON (AİON) sinirin ön kısmını, posterior İON (PİON) retrolaminar bölgenin ötesini tutar. Bulguların farkı bu iki ayrı damar sisteminden doğar. ${K8(1145)}</p>
  ${sekil('sinir', 'Hangi damar tıkanırsa neresi iskemik kalır?', `Şematik boyuna kesit; ölçekli değildir. ${K8('1145–1146')}`)}
  <p>Sınır <b>lamina kribrozadır</b>: optik sinirin, santral retinal arterin (SRA) ve santral retinal venin (SRV) içinden geçtiği elastik, kollajenli doku. ${K8(1145)} Ön bölüm bunun retina tarafında, retrolaminar bölüm arkasındadır. ${K8(1145)} Ön sinirde astrositler, arka sinirde oligodendrositler ve mikroglia baskındır. ${K8(1145)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Önden arkaya dört bölge</caption>
    <thead><tr><th scope="col">Bölge</th><th scope="col">Yapı</th><th scope="col">Kan kaynağı</th></tr></thead>
    <tbody>
      <tr><td>Yüzeysel sinir lifi tabakası</td><td>Retina ganglion hücrelerinin aksonları ${K8(1145)}</td><td>Başlıca retina arteriyolleri; temporal kısım arka siliyer arterlerden de alabilir ${K8(1145)}</td></tr>
      <tr><td>Prelaminar</td><td>Optik disk hacminin çoğu; peripapiller koroide komşu ${K8(1145)}</td><td>Birincil kaynak <b>kısa arka siliyer arterler</b>. Zinn–Haller halkası da katılır, ama her gözde yoktur. Koroid katkısı tartışmalıdır ${K8(1145)}</td></tr>
      <tr><td>Laminar</td><td>Glial sütunlardan yoğun bağ dokusu plakalarına geçiş; lifler pencerelerden geçer ${K8(1145)}</td><td>Prelaminar bölgeyle boyuna kapiller anastomozlar; işlevsel önemi belirsiz ${K8(1145)}</td></tr>
      <tr><td>Retrolaminar (arka)</td><td>Miyelinli aksonlar ve meninks kılıfları; çap yaklaşık 3 mm’ye çıkar ${K8(1145)}</td><td>Periferik merkezcil (pial) sistem ve değişken aksiyel merkezkaç sistem ${K8(1145)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>Periferik merkezcil sistem</b> arka sinirin ana kaynağıdır ve her optik sinirde bulunur. Peripapiller koroidin rekürren dalları ile Zinn–Haller halkasından oluşur. SRA’nın pial dalları, oftalmik arter, diğer orbital arterler ve arka siliyer arterler katkı verir. Pial dallar septalar içinde ilerler. ${K8(1145)}</li>
    <li><b>Aksiyel merkezkaç sistem</b> SRA’nın sinir içindeki küçük dallarıdır ve <b>her gözde bulunmaz</b>. Bu fark bazı kişileri PİON’a daha duyarlı kılabilir. ${K8(1145)}</li>
    <li><b>Retina</b> hem retina hem koroid damarlarından beslenir. RAO’dan sonra koroidden dış katmanlara difüzyonla bir miktar O₂ gelmeye devam edebilir. ${K8(1142)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-rao">
  <h2>Retinal arter oklüzyonu: bası ve emboli</h2>
  <p class="intro">Santral oklüzyon (SRAO) tüm retinada, retinal arter dal oklüzyonu (RADO) yalnız ilgili bölgede kan akımını azaltır; ikisi de genellikle tek taraflıdır. ${K8(1141)}</p>
  ${sekil('iskemi', 'Arter bağlanınca ve göze basılınca: retina ne kadar dayanır?', `Süreler hayvan deneylerindendir; insana doğrudan güvenli süre olarak çevrilemez. ${K8('1142–1143')}`)}
  <h3>Dört mekanizma</h3>
  <ol>
    <li><b>Göze dıştan bası.</b> Perioperatif dönemde en sık neden, yanlış pozisyonla göz içi basıncının (GİB) SRA akımını durduracak kadar yükselmesidir. En çok pron omurga cerrahisinde görülür. ${K8(1142)}</li>
    <li><b>Arteriyel beslenmenin azalması.</b> Retina arterine emboli ya da sistemik akımın düşmesi. Ameliyat yerinden kalkan paradoksal emboli, patent foramen ovaleden geçebilir. ${K8(1142)}</li>
    <li><b>Venöz drenajın bozulması.</b> Örneğin radikal boyun cerrahisinde juguler ven ligasyonu. ${K8(1142)}</li>
    <li><b>Pıhtılaşma bozukluğuna bağlı tromboz.</b> ${K8(1142)}</li>
  </ol>
  <p>Orbita basıncı, sinüs ya da burun cerrahisindeki damar yaralanmasını izleyen retrobulber kanamayla da artabilir. ${K8(1142)}</p>

  <h3>Bası neden daha tehlikeli?</h3>
  <p>Dıştan bası retina ve koroid akımını <b>birlikte</b> düşürür; iç retina hücreleri de basınca daha duyarlıdır. Bu yüzden iskemiye dayanma süresi basıda muhtemelen daha kısadır. ${K8(1142)} Proksimal SRA tıkanması ise tek başına dış basıyı kanıtlamaz. ${K8(1142)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Hasar oluşturan iskemi süresi: hayvan çalışmaları</caption>
    <thead><tr><th scope="col">Çalışma</th><th scope="col">Hayvan</th><th scope="col">Yöntem</th><th scope="col">Süre</th></tr></thead>
    <tbody>
      <tr><td>Hayreh</td><td>Maymun</td><td>SRA ligasyonu</td><td>&gt;100–240 dk. 97. dakikada makülada çok az hasar, 240. dakikada derin ve geri dönüşsüz hasar ${K8('1142–1143')}</td></tr>
      <tr><td>Ettaiche</td><td>Sıçan (kahverengi Norveç)</td><td>GİB artışı</td><td>20 ve 40 dk ${K8(1143)}</td></tr>
      <tr><td>Roth, Zhang</td><td>Sıçan (S-D)</td><td>SRA ligasyonu, GİB artışı</td><td>45 ve 60 dk ${K8(1143)}</td></tr>
      <tr><td>Zhu</td><td>Fare (ND4)</td><td>GİB artışı</td><td>30, 45, 60 dk ${K8(1143)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>Hangi hücre önce?</b> Sıçanda hasar iç retinadan dışa ilerler. Ganglion hücreleri 30–50 mmHg GİB’de bozulur; fotoreseptörler daha yüksek basınca kadar korunur. ${K8(1143)}</li>
    <li><b>Hipotansiyon şart değildir.</b> Hollenhorst’un pron beyin cerrahisinden sonra tek taraflı kör olan sekiz hastasının altısında hipotansiyon yoktu. Maymunda hipotansiyonla birlikte 60 dakikalık yüksek GİB aynı tabloyu oluşturdu: retina ödemi, genişlemiş damar kanalları, ganglion hücre ölümü ve ardından optik sinirde retrograd akson kaybı. ${K8(1143)}</li>
  </ul>

  <h3>Nasıl tanınır?</h3>
  <p>Görme kaybı ağrısız, pupil yanıtı anormaldir; iskemik retina beyazlaşır, arteriyoller daralır. ${K8(1142)} Klasik görünüm buzlu cam gibi retina ve <b>kiraz kırmızısı makuladır</b>. Yokluğu RAO’yu dışlamaz. ${K8(1142)} RADO’da kolesterol, kalsifik ya da soluk trombosit–fibrin embolisi görülebilir. ${K8(1142)}</p>
  <div class="cols">
    <div class="card"><h3>Dış basıyı düşündüren bulgular</h3>
      <ul>
        <li>Tek taraflı kayıp, ışık algısının yokluğu, afferent pupil defekti ${K8(1143)}</li>
        <li>Periorbital ya da kapak ödemi, kemozis, proptozis, pitoz, ekimoz veya göz çevresinde başka travma ${K8(1143)}</li>
        <li>Supraorbital parestezi, bulanık kornea, kornea aşınması, göz hareketlerinde kayıp ${K8(1143)}</li>
        <li>Makula ya da retina ödemi, kiraz kırmızısı nokta, incelmiş damarlar; retinal pigment değişiklikleri eşzamanlı koroid iskemisini düşündürür ${K8(1143)}</li>
        <li>Erken orbita BT ya da MR’ında proptozis ve göz dışı kaslarda ödem ${K8(1143)}</li>
      </ul>
      <p>Tablo, zehirlenmiş kişilerdeki “cumartesi gecesi retinopatisine” benzer. ${K8(1143)}</p></div>
    <div class="card"><h3>Göz neden kolay sıkışır?</h3>
      <ul>
        <li>Yüz anatomisindeki farklılıklar maske ya da başlık basısına duyarlılığı artırabilir. ${K8(1142)}</li>
        <li><b>Osteogenezis imperfektada</b> sklera ve kornea incedir, ekzoftalmi yaygındır. ${K8(1143)}</li>
        <li><b>At nalı başlıkta</b> göze kalan yer dardır. Dış bası bildirimlerinin çoğunda at nalı ya da dikdörtgen başlık vardır. ${K8(1143)}</li>
        <li>Kare köpük başlıkta koruyucu <b>gözlük</b> takan bir hastada da tek taraflı RAO gelişmiştir; gözlükle başlık arasında yer kalmamıştır. ${K8(1143)}</li>
      </ul></div>
  </div>
  <div class="note"><b>Orbital kompartman sendromu acildir.</b> Artmış GİB’yi hızla düşürecek dekompresyon gerekir. Nedenleri orbita içi kanama, orbital amfizem ve orbita içinde kalan basitrasin merhemidir. Endoskopik sinüs cerrahisinde ve pron omurga cerrahisinde bildirilmiştir. ${K8(1143)}</div>

  <h3>Cerrahiye özgü tablolar</h3>
  <ul>
    <li><b>Kalp cerrahisi, hasta etkenleri:</b> dev hücreli arterit, geçici serebral iskemi, embolik inme, karotis darlığı, hiperkoagülabilite, miksoma, diyabetik göz komplikasyonu, aort yetmezliği. ${K8(1143)}</li>
    <li><b>Kalp cerrahisi, perioperatif etkenler:</b> kanama, aort ve mitral kapak cerrahisi, septal cerrahi. Ortak payda emboliye yatkınlıktır. ${K8(1143)}</li>
    <li><b>Kardiyopulmoner baypas (KPB) ve mikroemboli:</b> retina anjiyografisinde perfüzyon defekti kabarcıklı oksijenatörde hastaların tümünde, membran oksijenatörde %50’sinde görülmüştür. ${K8(1143)} Koroner baypasta çok sayıda kalsifik emboli olağandır. ${K8(1143)} Domuzda hava embolisi perfüzyon kaybı, damar sızıntısı, spazm, eritrosit birikimi ve kanama yapar; devrenin perflorokarbonla doldurulması bunların çoğunu önlemiştir. ${K8(1143)}</li>
    <li><b>RADO:</b> nedeni çoğunlukla emboli, daha seyrek vazospazmdır. Kalıcı retina hasarı ve kısmi alan kaybı yapabilir. Kayıp periferikse ya da skotom küçükse yakınma gecikebilir. ${K8(1143)} Pron omurga cerrahisinden sonra RADO gelişen bir hastada patent foramen ovale bulunmuştur; ameliyat yerinden hava, yağ ya da kemik iliği embolisi olasıdır. ${K8('1143–1144')}</li>
    <li><b>Sinüs ve orbita cerrahisi:</b> endoskopik sinüs cerrahisinde orbital komplikasyon yaklaşık %0,12, orbita cerrahisinde görme kaybı yaklaşık %0,84’tür. Çoklu yüz travması onarımı, optik kanal dekompresyonu ve intrakraniyal yaklaşımlı orbita apeksi cerrahisinde risk daha yüksektir. ${K8(1144)}</li>
    <li><b>Yanlış enjeksiyon:</b> epinefrinli %1 lidokain SRA’ya enjekte edilirse spazm ya da emboliyle hasar verebilir. Baş-boyuna ilaç enjeksiyonu, internal karotise süperselektif karmustin, orbitaya kozmetik yağ ve anjiyografik embolizasyon da körlüğe yol açabilir. ${K8(1144)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-koru">
  <h2>Pron hastada gözü koruma ve RAO tedavisi</h2>
  <p class="intro">Perioperatif RAO çoğunlukla kalıcı görme kaybı bırakır ve eldeki tedavi doyurucu değildir; asıl kazanç önlemededir. ${K8(1144)}</p>
  ${sekil('baslik', 'Köpük başlık ve aynayla göz kontrolü', K8('1143–1144'))}
  <ul>
    <li><b>Çoğu pron işlem:</b> başı nötral, yüz dümdüz aşağı bakacak biçimde kare köpük başlığa koyun; gözleri açıklığa denk getirin. ${K8(1144)}</li>
    <li><b>Kontrol:</b> baş ve göz konumunu yaklaşık <b>20 dakikada bir</b> elle ya da gözle doğrulayın. Aynalı köpük başlık gözleri görmeyi kolaylaştırır. ${K8(1144)}</li>
    <li><b>Gözlük takmayın:</b> geleneksel kare köpük başlıkta pron yatan hastada önerilmez. ${K8(1144)}</li>
    <li><b>At nalı başlık:</b> çok dikkatli kullanılır, daha güvenli seçenekler vardır. Pron <b>servikal</b> omurga cerrahisinde kullanılmamalıdır; baş kayıp göz sıkışabilir. Orada en etkili sabitleme çivili başlıktır. ${K8(1144)}</li>
    <li><b>Burun, sinüs ve nöroradyoloji:</b> göz dolaşımına yanlışlıkla enjeksiyondan ve bu dolaşımı bozmaktan kaçının. Sinüs cerrahisinden sonra bulanık görme, göz ağrısı ve bulantı akut GİB artışını düşündürür; hemen göz hastalıkları konsültasyonu isteyin. ${K8(1144)}</li>
  </ul>
  <p>Pron pozisyonun bütünü <a href="#/dersler/klinik/32a">Ders 32a</a>’dadır.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Kitapta tartışılan RAO tedavileri (uygulama protokolü değildir)</caption>
    <thead><tr><th scope="col">Girişim</th><th scope="col">Amaç ve sınır</th></tr></thead>
    <tbody>
      <tr><td>Oküler masaj</td><td>GİB’yi düşürmek, emboliyi periferik dallara ilerletmek ${K8(1144)}</td></tr>
      <tr><td>IV asetazolamid</td><td>Retina kan akımını artırabilir ${K8(1144)}</td></tr>
      <tr><td>%95 O₂ içinde %5 CO₂</td><td>Damarları genişletip retina ve koroidden O₂ sunumunu artırabilir ${K8(1144)}</td></tr>
      <tr><td>Tromboliz</td><td>Bazı ameliyatlardan sonra kontrendikedir. Spontan SRAO’da ilk 6–8 saatte oftalmik artere kateterle fibrinoliz, özellikle hafif olgularda daha iyi görmeyle ilişkilendirilmiştir ${K8(1144)}</td></tr>
      <tr><td>Lokal göz hipotermisi</td><td>Hayvanda iskemi sonrası hasarı azaltır; kitap riski muhtemelen düşük bulur ${K8(1144)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas notu.</b> Kitabın spontan SRAO için aktardığı kateterle fibrinoliz, EAGLE çalışmasında konservatif tedaviye üstün bulunmadı ve daha çok yan etkiye yol açtı. ${K8(1144)} Akut SRAO acil inme değerlendirmesi gerektirir (AHA 2021), göz masajının yararı kanıtlanmamıştır ve zarar verebilir.</div>
</section>

<section class="wrap blk ders-sec" id="kl32c-ion">
  <h2>İskemik optik nöropati: göze bası olmadan körlük</h2>
  <p class="intro">Perioperatif İON çoğunlukla arteritik olmayan tiptir. Omurga cerrahisinden sonra genellikle <b>PİON</b>, kalp cerrahisinden sonra daha sık <b>AİON</b> görülür. ${K8('1144, 1146')}</p>
  ${sekil('disk', 'Optik disk iskemisinin 37 günü', `Zaman çizgisi kemirgen AİON modelindendir; çizim şematiktir. ${K8('1144–1145')}`)}
  <h3>Ameliyat dışındaki İON</h3>
  <p>Spontan İON 50 yaş üstünde ani görme kaybının önde gelen nedenidir; arteritik olmayan tipin yıllık sıklığı ABD’de yaklaşık 2,3/100.000’dir. Spontan olguların nedeni genellikle AİON’dur. Arteritik AİON temporal arteritten kaynaklanır, genellikle 60 yaş üstünde ve daha çok kadınlarda görülür. ${K8(1144)}</p>
  <h3>Hangi ameliyatlardan sonra?</h3>
  <p>Çoğu olgu kalp, omurga füzyonu, baş-boyun, ortopedik eklem ve burun-sinüs cerrahisindendir. Vasküler, genel, ürolojik (radikal prostatektomi) ve jinekolojik cerrahi, sezaryen ve yağ aldırma sonrasında da bildirilmiştir. ${K8(1144)}</p>
  <h3>Klinik tablo</h3>
  <ul>
    <li><b>Zaman:</b> tipik başlangıç ilk 24–48 saattir; sıklıkla uyanırken fark edilir, sedasyonlu hastada gecikebilir. ${K8(1146)}</li>
    <li><b>Görme:</b> ağrısız kayıp; ışık algısının yokluğuna varan tam kayıp ya da alan defekti. Renkli görme azalır veya kaybolur. AİON’da altitudinal (üst ya da alt yarı) defekt olabilir. ${K8('1142, 1146')}</li>
    <li><b>Pupil:</b> afferent defekt ya da yanıtsız pupil. ${K8(1146)}</li>
    <li><b>Disk:</b> AİON’da başlangıçtan itibaren ödem ve olası kanama; PİON’da <b>görme kaybına rağmen normal disk</b>. İkisinde de haftalar–aylar içinde optik atrofi gelişir. ${K8(1146)}</li>
    <li><b>Taraf:</b> omurga cerrahisi sonrası olguların çoğu iki taraflıdır. ${K8(1146)}</li>
    <li><b>İnceleme:</b> orbita MR’ı sıklıkla tanı koydurmaz; bazen sinir genişlemesi ya da perinöral değişiklik gösterir. Görsel uyarılmış potansiyel ve desen elektroretinogramı anormaldir. ${K8(1146)}</li>
  </ul>
  <h3>İskemiden akson kaybına</h3>
  <p>AİON’da kan–beyin bariyeri erken bozulur: floresein, belirtiden önce bile disk başından sızar ve erken ödemle örtüşür. Prelaminar damarlarda klasik bariyer özelliklerinin bulunmaması bunu açıklayabilir. Bariyer kaybının iskemik hasarla ilişkisi bilinmez; nitrik oksit ve oksijen radikalleri bozulmayı artırabilir. ${K8(1144)} Sıçanda karotis tıkanması 24 saat içinde optik siniri şişirir. ${K8(1144)}</p>
  <ul>
    <li><b>Gecikmiş dolum:</b> AİON hastalarının %76’sında prelaminar disk geç dolar, normal gözlerde bu görülmemiştir. Gecikme, ödemin sonucu değil birincil olay gibi durur. ${K8(1145)}</li>
    <li><b>Sınır bölge (sulama alanı) tartışması:</b> Hayreh AİON’u kişiler arası akım farkına bağlar. Arnold ve Hepler ise sınır bölgenin geç dolmasını normal gözlerde daha sık bulmuştur. Bu, kısa arka siliyer arterlerin paraoptik dallarında basınç düşüşünü öne çıkarır. ${K8(1145)}</li>
    <li><b>Enfarktın yeri:</b> AİON’da başlıca retrolaminar bölgedir; kaynak olarak kısa arka siliyer arterleri gösterir. ${K8(1145)} Spontan AİON’lu bir hastada akson kaybı SRA çevresindeki üst sinirdeydi; enfarkt sinirin sklera içi kısmında arkaya doğru 1,5 mm uzanıyordu. ${K8(1146)}</li>
    <li><b>Küçük disk:</b> küçük çukurluk/disk oranında aksonlar dar açıklıkta sıkışabilir. Sert lamina kribroza, aksoplazmik akımın engellenmesi ve nörotrofik faktörlerin azalması hasara katkıda bulunabilir. ${K8(1145)}</li>
    <li><b>PİON patolojisi:</b> ameliyat sonrası üç olguda sinirin orbita içi kısmında enfarkt vardı. İki hastada santral lif kaybı varken periferik aksonlar korunmuştu. Üçüncüde bir gözde tersi, diğerinde tam kayıp görüldü. ${K8(1146)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-tani">
  <h2>Ayırıcı tanı: fundus, pupil ve görme alanı</h2>
  <p class="intro">Yatak başında üç soru ayırır: pupil ışığa yanıtlı mı, optik disk şiş mi, retina soluk mu? Yanıtlı pupil, normal disk ve normal retina kortikal körlüğü düşündürür. ${K8(1142)}</p>
  ${sekil('tani', 'Beş tanıda fundus, pupil ve görme alanı', `Tipik bulgular; muayene zamanına göre değişebilir. ${K8(1142)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Muayene bulguları ${K8(1142)}</caption>
    <thead><tr><th scope="col">Bulgu</th><th scope="col">AİON</th><th scope="col">PİON</th><th scope="col">Kortikal körlük</th><th scope="col">SRAO</th><th scope="col">RADO</th></tr></thead>
    <tbody>
      <tr><th scope="row">Optik disk</th><td>Soluk şişlik, ödem, peripapiller alev biçimli kanama; geç atrofi</td><td>Başta normal; geç atrofi</td><td>Normal</td><td>Normal; geç atrofi</td><td>Normal; geç atrofi</td></tr>
      <tr><th scope="row">Retina</th><td>Normal; arteriyoller ince olabilir</td><td>Normal; arteriyoller ince olabilir</td><td>Normal</td><td>Kiraz kırmızısı makula, solukluk ve ödem, dar arterler</td><td>Emboli olabilir; kısmi beyazlık ve ödem</td></tr>
      <tr><th scope="row">Işık refleksi</th><td>Yok ya da RAPD</td><td>Yok ya da RAPD</td><td><b>Normal</b></td><td>Yok ya da RAPD</td><td>Normal ya da RAPD</td></tr>
      <tr><th scope="row">Fiksasyon, akomodasyon</th><td>Normal</td><td>Normal</td><td>Bozuk</td><td>Dış basıda bozulabilir</td><td>Dış basıda bozulabilir</td></tr>
      <tr><th scope="row">Optokinetik nistagmus</th><td>Normal</td><td>Normal</td><td>Yok</td><td>Normal</td><td>Normal</td></tr>
      <tr><th scope="row">Görsel tehdide yanıt</th><td>Bir miktar görme varsa var</td><td>Bir miktar görme varsa var</td><td>Yok</td><td>Var</td><td>Var</td></tr>
      <tr><th scope="row">Nesne izleme</th><td>Bir miktar görme varsa normal</td><td>Bir miktar görme varsa normal</td><td>Yok</td><td>Normal</td><td>Normal</td></tr>
      <tr><th scope="row">Göz kasları</th><td>Normal</td><td>Normal</td><td>Normal</td><td>Dış basıda bozulabilir</td><td>Dış basıda bozulabilir</td></tr>
      <tr><th scope="row">Görme alanı</th><td>Altitudinal defekt; skotom</td><td>Altitudinal defekt, skotom, körlük; genellikle ışık algısı yok</td><td>Lezyon yerine göre hemianopi; genellikle periferi etkilenir</td><td>Genellikle kör</td><td>Skotom; periferi genellikle normal</td></tr>
    </tbody></table></div>
  <p>RAPD: rölatif afferent pupil defekti. Kiraz kırmızısı nokta, foveada iç retina hücresi bulunmadığı için sağlam koroid akımının görünmesidir. Retina embolisi kolesterol, trombosit–fibrin ya da kalsifiye ateromdur. ${K8(1142)} Görme yolunun anatomisi <a href="#/dersler/anatomi/06a">Anatomi 06a</a>’dadır.</p>
</section>

<section class="wrap blk ders-sec" id="kl32c-risk">
  <h2>İON’da risk etkenleri: omurga ve kalp cerrahisi</h2>
  <p class="intro">Lomber füzyonda çok değişkenli analiz altı bağımsız etken bulmuştur: erkek cinsiyet, obezite, Wilson çerçevesi, anestezi süresi, kan kaybı ve sıvıda düşük kolloid payı. ${K8(1147)}</p>
  ${sekil('risk', 'Lomber füzyonda İON olasılığını ne değiştirir?', `Nokta: odds oranı (OO); çizgi: parantez içindeki güven aralığı. Yatay eksen logaritmiktir. ${K8(1147)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Eşleştirilmiş vaka-kontrol çalışması, 17 merkez ${K8(1147)}</caption>
    <thead><tr><th scope="col">Etken</th><th scope="col">Odds oranı (aralık)</th><th scope="col">p</th></tr></thead>
    <tbody>
      <tr><td>Erkek</td><td>2,53 (1,35–4,91)</td><td>0,005</td></tr>
      <tr><td>Obezite</td><td>2,83 (1,52–5,39)</td><td>0,001</td></tr>
      <tr><td>Wilson çerçevesi</td><td>4,30 (2,13–8,75)</td><td>&lt;0,001</td></tr>
      <tr><td>Anestezi süresi, her saat</td><td>1,39 (1,22–1,58)</td><td>&lt;0,001</td></tr>
      <tr><td>Tahmini kan kaybı, her 1 L</td><td>1,34 (1,13–1,61)</td><td>0,001</td></tr>
      <tr><td>Kan dışı replasmanda kolloid payı, her %5</td><td>0,67 (0,52–0,82): pay arttıkça olasılık azalır</td><td>&lt;0,001</td></tr>
    </tbody></table></div>
  <p>Bu çalışma ilk büyük ve iyi eşleştirilmiş İON çalışmasıdır. AİON ile PİON’u ayırmaması, preoperatif verinin azlığı ve kontrollerin toplumu temsil etmeme olasılığı sınırlarıdır. ${K8(1147)}</p>

  <h3>ASA kayıt sistemindeki tipik hasta</h3>
  <p>Kayıtta omurga cerrahisi sonrası 93 görme kaybı vardır. ${K8(1141)} İON grubunun özellikleri aşağıda özetlenmiştir. ${K8(1147)}</p>
  <ul>
    <li><b>Hasta:</b> ortalama 50 yaş, %64’ü ASA I–II. Hipertansiyon %41, diyabet %16, koroner arter hastalığı %10. ${K8(1147)}</li>
    <li><b>Ameliyat:</b> neredeyse tümü <b>6 saatten uzun</b>; çoğu çok seviyeli, yinelenen torasik, lomber ya da lumbosakral füzyon. ${K8(1147)}</li>
    <li><b>Kan ve sıvı:</b> çoğunda kayıp 1 L’den fazla, medyan 2 L; medyan en düşük hematokrit %26; medyan kristaloid yaklaşık 10 L. ${K8(1147)}</li>
    <li><b>Basınç:</b> en düşük sistolik basınç %33’ünde 90 mmHg’nin üstünde, %20’sinde 80 mmHg ya da altındadır. Sistolik basınç ya da ortalama arter basıncında (OAB) başlangıca göre düşüş %57’sinde %20–39, %25’inde %40–49’dur. Yaklaşık %25’inde kontrollü hipotansiyon uygulanmıştır. ${K8(1147)}</li>
    <li><b>Pozisyon:</b> Wilson çerçevesi %30, Jackson masası %27, yumuşak göğüs rulosu %20; köpük yastık %57, Mayfield başlığı %19. ${K8(1147)}</li>
  </ul>
  <p>Olguların çoğu PİON’dur. Kayıtta kontrol grubu yoktur. ${K8(1147)}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Ho: omurga cerrahisi sonrası AİON ve PİON ${K8(1147)}</caption>
    <thead><tr><th scope="col">Özellik</th><th scope="col">AİON (5 olgu)</th><th scope="col">PİON (17 olgu)</th></tr></thead>
    <tbody>
      <tr><td>Medyan yaş</td><td>53</td><td>43</td></tr>
      <tr><td>Ortalama ameliyat süresi</td><td>522 dk</td><td>456 dk</td></tr>
      <tr><td>En düşük OAB aralığı</td><td>62–78 mmHg</td><td>52–85 mmHg</td></tr>
      <tr><td>Ortalama kan kaybı</td><td>1,7 L</td><td>5 L</td></tr>
      <tr><td>Ortalama en düşük hematokrit</td><td>bildirilmemiş</td><td>%27</td></tr>
      <tr><td>Kristaloid / kolloid</td><td>6,0 / 0,8 L</td><td>8,0 / 2,2 L</td></tr>
      <tr><td>Diyabet; koroner hastalık; hipertansiyon</td><td>%60; %20; %40</td><td>%27; hiç yok; %53</td></tr>
      <tr><td>Belirti başlangıcı</td><td>%40’ı ilk 24 saatte</td><td>%59’u uyanır uyanmaz, %88’i ilk 24 saatte</td></tr>
      <tr><td>Görme keskinliğinde bir miktar düzelme</td><td>%60</td><td>%65</td></tr>
    </tbody></table></div>
  <p>Çoğu olgu lomber füzyondan sonra gelişmiştir; veriler yayımlanmış olgulara dayanır. ${K8(1147)}</p>

  <h3>Diğer omurga serileri</h3>
  <ul>
    <li><b>Buono ve Foroozan, 83 PİON:</b> %54’ü omurga cerrahisi, %13’ü radikal boyun diseksiyonu, %33’ü diğer. Ortalama yaş 52, omurga grubunda 44; üçte ikisi erkek. ${K8('1146–1147')} %75’i 24 saat içinde belirginleşmiş, %60’tan fazlası iki taraflıdır. Etkilenen gözlerin %54’ünde ilk görme ışık algısı düzeyindedir. ${K8(1147)}</li>
    <li><b>Aynı seride ortalamalar:</b> en düşük hemoglobin 9,5 g/dL (5,8–14,2), en düşük sistolik 77 mmHg (48–120), kan kaybı 3,7 L (0,8–16), süre 8,7 saat (3,5–23). Hastaların %38’inde görme düzelmiş; başta ışık algısı olmayan 14 hastanın 12’si (%85) düzelmemiştir. Veriler eski olgu bildirimlerine dayanır. ${K8(1147)}</li>
    <li><b>Myers, 28 hasta:</b> en düşük sistolik basınç ve hematokrit kontrollerden farklı değildir. Hastaların yaklaşık %40’ında damar hastalığı riski yoktur; hipertansiyon ve sigara oranları benzerdir. Kontroller rastgele seçilmemiştir. ${K8(1147)}</li>
    <li><b>Rubin, omurga füzyonu:</b> yaş, transfüzyon ve obezite riskle ilişkilidir; kadın cinsiyet ters ilişkilidir. Sonuç, tanı kodlarının doğruluğuna bağlıdır. ${K8(1147)}</li>
  </ul>

  <h3>Kalp cerrahisi</h3>
  <ul>
    <li><b>Shapira, 602 hasta, pulsatil akımlı KPB (25 °C, membran oksijenatör):</b> AİON’lularda KPB daha uzun (252’ye karşı 164 dk), en düşük hematokrit daha düşük (%18’e karşı %21), ilk 24 saatte kilo artışı daha fazladır (%18’e karşı %11). Vazoaktif ilaç gereksinimi de artmıştır. Perfüzyon basıncı fenilefrinle 50 mmHg’nin üstünde tutulmuş, gruplar arasında akım, perfüzyon basıncı, CO₂ basıncı ve ameliyat öncesi damar riskleri açısından fark bulunmamıştır. Belirtiler genellikle 1.–3. günde, ventilatörden ayrıldıktan hemen sonra bildirilmiştir. ${K8('1147–1148')}</li>
    <li><b>Nuttall:</b> düşük postoperatif hemoglobin, ağır damar hastalığı, KPB’den önceki 48 saat içinde anjiyografi, uzun KPB, eritrosit ve diğer kan ürünleri. KPB öncesi ve sonrası basınçlar farklı değildir. 17 hastanın 9’u iki taraflıdır; 5’inde (%29) disk ödemi yoktur (çalışma AİON ile PİON’u ayırmamıştır), 5’inde (%29) çukurluk/disk oranı &lt;0,3’tür. ${K8(1148)}</li>
    <li><b>Rubin:</b> karotis darlığı, inme, diyabetik ya da hipertansif retinopati, makula dejenerasyonu, glokom ve kataraktta risk artar. Kadın cinsiyet ve komplikasyonsuz tip 2 diyabet daha düşük riskle ilişkilidir. Önceki göz hastalığı bir ipucu olabilir. ${K8(1148)}</li>
    <li><b>Kalyani:</b> 11 İON olgusunda özgül risk etkeni bulunamamıştır. ${K8(1148)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-pozisyon">
  <h2>Baş, göz içi basıncı ve sıvı: venöz taraf</h2>
  <p class="intro">Pron omurga cerrahisinde baş nötral ve kalple aynı düzeyde ya da daha yukarıda olmalıdır. Wilson çerçevesinde baş sırtın altına düşebilir. ${K8(1149)}</p>
  ${sekil('pozisyon', 'Wilson çerçevesinde baş nasıl kalp düzeyine gelir?', `Şematik yan görünüş. ${K8(1149)}`)}
  <p>Wilson çerçevesinde başı yastıkla yükseltin ya da masayı ters Trendelenburg’a alın. Jackson masasında baş sırtla aynı düzeyde tutulur. ${K8(1149)}</p>
  <h3>Pronda GİB yükselir, ama bu İON’u açıklar mı?</h3>
  ${sekil('gib', 'Anestezide pron pozisyonda göz içi basıncı', `Üç ölçüm ortalama ± standart sapma olarak verilmiştir. Supin noktanın zaman eksenindeki yeri ve bağlantı çizgileri şematiktir. ${K8(1149)}`)}
  <p>Bu çalışmadaki 20 hastanın hiçbirinde görme kaybı gelişmemiştir. ${K8(1149)} Normal kan basıncında bile oküler perfüzyon basıncı düşebilir. Yine de en büyük artış uyanmaya yakındır; yüzeyel anestezi katkıda bulunmuş olabilir. Sıvının etkisini ayıracak supin kontrol grubu da yoktur. ${K8(1149)}</p>
  <ul>
    <li><b>Göze basının izole İON yaptığı gösterilmemiştir.</b> Maymunda perfüzyon basıncı 40 cmH₂O’nun üstündeyken retina ve prelaminar akım az etkilenir, altında basınçla orantılı düşer. GİB çok yükselince bu akımlar durur, retrolaminar akım ise artar. ${K8(1149)}</li>
    <li><b>Sonuç:</b> GİB artışının retina hasarı olmadan izole İON oluşturması beklenmez. ${K8(1149)} İON, gözü serbest bırakan çivili başlıkta ve etkilenen göz yukarıdayken de görülmüştür. ${K8(1149)}</li>
    <li><b>GİB ile sonuç:</b> çalışmalar GİB değişimi ile görme arasında ilişki göstermemiştir. ${K8(1149)} Periorbital ödem, GİB ve İON arasında da ilişki bulunmamıştır. ${K8(1149)}</li>
  </ul>
  <h3>Sıvı kuramı: akla yatkın, kanıtlanmamış</h3>
  <p>Santral retinal ven sinirin içinden çıkar; fazla sıvı sinirde bir iç kompartman sendromu yaratabilir ya da lamina kribroza çevresinde aksonları sıkıştırabilir. ${K8(1149)} Gönüllülerde pron pozisyon sinir çapını artırmıştır; bunun nedeni venöz hipertansiyon olabilir. ${K8(1149)}</p>
  <ul>
    <li><b>Lehte:</b> ASA kaydındaki hastalar ameliyatta ortalama 9,7 L kristaloid almıştır. Kalp cerrahisinde kilo artışı, omurgada düşük kolloid payı İON ile ilişkilidir. Kolloid ödemi azaltabilir, ancak böyle bir ödem henüz gösterilememiştir. ${K8(1149)}</li>
    <li><b>Masif sıvı örnekleri:</b> vücut yüzeyinin en az %25’i yanık 13 hastadan, 48 saatte 27 L’den fazla sıvı alan dördünde GİB 30 mmHg’yi aşmıştır; görme sonucu bildirilmemiştir. ${K8(1149)} Masif kan replasmanı alan asidotik travma hastalarının çoğunda abdominal kompartman sendromu vardır. ${K8(1149)}</li>
    <li><b>Bilinmeyen:</b> zararlı sıvı miktarı, türü ve mekanizma tanımlanamamıştır. ${K8(1149)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-akim">
  <h2>Hipotansiyon, anemi ve vazopresör: arteriyel taraf</h2>
  <p class="intro">Optik sinir akımı geniş bir basınç aralığında otoregüle olur, ama bazı sağlıklı kişilerde bu koruma yoktur ve onları önceden tanıyacak klinik yöntem bulunmaz. ${K8(1146)}</p>
  ${sekil('otoreg', 'Optik sinir akımı hangi basınca kadar korunur?', `Plato aralıkları ölçümlerden, plato dışındaki eğim şematiktir. ${K8('1146, 1150')}`)}
  <ul>
    <li><b>Hayvanda:</b> maymun ve koyunda otoregülasyon beyindekine benzer. Kedide OAB 40 mmHg’den 200 mmHg’nin üstüne kadar prelaminar, laminar ve postlaminar akım sabit kalmıştır. Küçük bir aterosklerotik maymun grubunda otoregülasyon kusurludur; orada akım değil glukoz tüketimi ölçülmüştür. ${K8(1146)}</li>
    <li><b>İnsanda:</b> 13 sağlıklı gönüllüde disk akımı 56–80 mmHg oküler perfüzyon basıncında sabittir. Başka bir çalışmada, GİB çok yükseltilince akım 22 mmHg perfüzyon basıncına kadar korunmuştur. ${K8(1146)}</li>
    <li><b>İstisna:</b> başka bir grupta akım, oküler basınç 40 mmHg’ye ulaşana dek korunmuş; ama 10 genç sağlıklı gönüllünün <b>ikisinde otoregülasyon yoktur</b>. Arka siliyer arter akım hızı da çok yüksek GİB’de düşer. ${K8(1146)}</li>
    <li><b>Yöntemin sınırı:</b> insan çalışmaları ön sinire odaklanır. Lazer Doppler, penetrasyon derinliğine göre retina akımını da ölçebilir. Retrolaminar akım insanda henüz ölçülemez. ${K8(1150)} Sınır bölgelerin yeri de klinikte belirlenemez. ${K8('1149–1150')}</li>
  </ul>
  <h3>Hipotansiyon</h3>
  <p>Olgu sunumlarında suçlanmış, vaka-kontrol çalışmalarının biri dışında doğrulanmamıştır. Patil daha yüksek odds oranı bildirir; orada hipotansiyonun tanımı, zamanı ve derecesi belirsizdir. ${K8(1148)} Tehlikeli eşik bilinmez. Anormal otoregülasyonlu hastada basınç düşüşü yine de iskemi yapabilir; cerrah kanama için hipotansiyon istediğinde yararı ve riski birlikte tartışın. ${K8(1148)} KPB sırasında uygun perfüzyon basıncı ayrı bir konudur. ${K8(1148)}</p>
  <h3>Kan kaybı ve hemodilüsyon</h3>
  <ul>
    <li><b>Uygulama:</b> Kitabın aktardığı ASA kılavuzunda hemoglobin 8,0 g/dL’nin üstündeyse transfüzyon genellikle gerekmez; omurga füzyonunda izovolümik hemodilüsyon yaygındır. ${K8(1148)} Bu değer İON’u önleyen bir eşik değildir. ${K8(1151)} Kalp cerrahisi için benzer bir kılavuz vardır. Bu pratiğin İON nedeniyle değişip değişmeyeceği tartışmalıdır. ${K8(1148)}</li>
    <li><b>Kontrolsüz kanama:</b> hacim korunmazsa optik sinire O₂ sunumu azalır ve AİON ya da PİON gelişebilir. Hangi hemoglobinin ne kadar süre zararlı olduğu bilinmez. Hacim korunduğunda zarar savı daha zayıftır. ${K8(1148)}</li>
    <li><b>Hayvan verisi:</b> minyatür domuzda hematokrit %30 düşürüldüğünde disk akımı korunmuş, vitreus yüzeyindeki O₂ basıncı %15 artmıştır. Domuzda hematokrit %15 ve OAB 50 mmHg’ye inince akım belirgin azalmıştır; histoloji ve işlev incelenmemiştir. ${K8('1148–1149')}</li>
    <li><b>Birleşik etki:</b> sıçanda hemodilüsyon ile aşırı baş aşağı eğim birlikte görsel uyarılmış potansiyeli, ganglion hücre etkinliğini ve glial yanıtı bozmuştur. İnsanda ikisini birleştirirken dikkatli olun. ${K8(1149)}</li>
  </ul>
  <h3>Vazopresör</h3>
  <p>Hayreh, masif kanamada aşırı vazokonstriktör salınımının optik sinir akımını düşürdüğünü öne sürer. ${K8(1150)} İON; açık kalp cerrahisinde uzun süreli epinefrin ya da uzun baypasla, bir lomber füzyonda fenilefrin infüzyonuyla ve uzun süre vazopresör–inotrop alan dört kritik hastada bildirilmiştir. ${K8(1150)} Kitaba göre optik sinirde α-adrenerjik reseptör bulunmaz ve kan–beyin bariyeri, muhtemelen prelaminar bölge dışında, sistemik ilaçların girişini engeller. Vazopresörlerin İON’daki rolü belirsizdir. ${K8(1150)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32c-asa">
  <h2>ASA önerileri, planlama ve görme kaybında ilk adımlar</h2>
  <p class="intro">Yüksek riskli hasta; ameliyatı uzun sürecek, önemli kan kaybı olacak ya da ikisi birden beklenen hastadır. Risk küçük ve öngörülemezdir. ${K8(1151)}</p>
  ${sekil('uyanma', 'Uyanan hastada görme kaybı: ne yapmalı?', `Bu şema olası nedenleri gösterir. Dallar kesin tanı veya dışlama ölçütü değildir. ${K8('1141–1144, 1146, 1150–1151')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>ASA 2012 omurga cerrahisi önerilerinin özeti ${K8(1151)}</caption>
    <thead><tr><th scope="col">Başlık</th><th scope="col">Öneri</th></tr></thead>
    <tbody>
      <tr><td>Preoperatif</td><td>PİON’a yatkınlığı gösteren, tanımlanmış bir hasta özelliği yoktur. Oftalmik ya da nörooftalmik muayenenin riskli hastayı bulduğuna dair kanıt yoktur. Yüksek riskli olması beklenmeyen hastayı bilgilendirme kararı olguya göre verilir.</td></tr>
      <tr><td>Kan basıncı</td><td>Yüksek riskli hastada arter basıncını <b>sürekli</b> izleyin. Kontrollü hipotansiyon görme kaybıyla ilişkili olabilir; olguya göre karar verin.</td></tr>
      <tr><td>Sıvı</td><td>Santral venöz basınç izlemini düşünün. Önemli kan kaybında kristaloidle <b>birlikte kolloid</b> kullanın.</td></tr>
      <tr><td>Anemi</td><td>Ciddi kan kaybı beklenen yüksek riskli hastada hemoglobin ya da hematokriti aralıklı ölçün. Riski ortadan kaldıran bir transfüzyon eşiği belirlenemez.</td></tr>
      <tr><td>Vazopresör</td><td>α-adrenerjik agonist kullanımına yön verecek yeterli kanıt yoktur.</td></tr>
      <tr><td>Pozisyon</td><td>Yüksek riskli hastada mümkünse baş kalp düzeyinde ya da daha yukarıda olsun. SRAO’yu önlemek için göze doğrudan basmayın. Göz basısının izole AİON ya da PİON yaptığına dair kanıt yoktur; yüz ödemi için de İON’a yol açacak bir mekanizma kabul edilmez.</td></tr>
      <tr><td>Evreleme</td><td>Yüksek riskli hastada ameliyatı aşamalara bölmek riski azaltabilir; maliyet, enfeksiyon, tromboemboli ve nörolojik yaralanma riskiyle tartın.</td></tr>
      <tr><td>Postoperatif</td><td>Yüksek riskli hastada görmeyi <b>uyanınca</b> değerlendirin. Kuşkuda acil göz hastalıkları konsültasyonu isteyin. Antiplatelet, steroid ve GİB düşürücülerin İON tedavisinde rolü yoktur.</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas notu.</b> Kitaptaki 2012 kutusu önemli kan kaybında kristaloid ile kolloidi birlikte önerir. ${K8(1151)} ASA 2019 güncellemesinde hacmi korumak için kristaloid ve kolloid ayrı ayrı veya birlikte kullanılabilir ve yüksek riskli hastada kontrollü hipotansiyona ancak anestezist ile cerrah zorunlu görürse başvurulur.</div>
  <p>ASA’nın 2006 özeti 7, 2012 özeti 22 madde içerir. 2012 grubu yeni verilerin büyük değişiklik gerektirmediği sonucuna varmış, 2019’da daha yeni bir güncelleme yayımlanmıştır. 2006 değerlendirmesinde POVL; kan kaybı, hemoglobin ya da kristaloidin hiçbiriyle <b>tek başına</b> ilişkili değildir. ${K8('1150–1151')}</p>
  <h3>Ameliyat planı ve onam</h3>
  <ul>
    <li><b>Süre:</b> uzun füzyonda risk artar. Revizyon ameliyatı daha uzun ve daha kanamalıdır. Özellikle anterior ve posterior girişim birlikteyse evrelemeyi cerrahla konuşun. ${K8(1148)}</li>
    <li><b>Evrelemenin bedeli:</b> birden çok ameliyat; enfeksiyon, derin ven trombozu ve spinal instabilite riski. ${K8(1150)}</li>
    <li><b>Minimal invaziv füzyon</b> kan kaybını ve sıvı gereksinimini azaltır, yine de İON bildirilmiştir. ${K8(1150)}</li>
    <li><b>Düzenli preoperatif görüşme</b> cerrahla birlikte kan kaybı ve diğer riskleri öngörmeyi sağlar. ${K8(1150)}</li>
    <li><b>Onam:</b> bir kurumun anketinde hastalar omurga cerrahisindeki görme kaybı riskini bilmek istemiştir. Yüksek riskli hastayla bunu ameliyat sabahı değil, daha erken konuşun. ${K8(1150)}</li>
  </ul>
  <h3>İON gelişirse</h3>
  <p>Etkili tedavi yoktur; hiçbir yaklaşımın PİON’un seyrini değiştirdiği gösterilmemiştir. ${K8(1150)} Bazı hastalar kendiliğinden düzeldiği için tekil başarı bildirimlerini yorumlamak güçtür. ${K8(1150)}</p>
  <ul>
    <li><b>Basınç ve hemoglobin:</b> İON belirgin hipotansiyon ya da anemiyle birlikteyse bunları düzeltmek uygun olabilir. Stevens’ın iki hastasında görme düzelmiş, birinde kısmi düzelme daha sonra gerilemiştir. ${K8(1150)}</li>
    <li><b>Baş yukarı:</b> oküler venöz basınç artışından kuşkulanılıyorsa yararlı olabilir; arteriyel sunumun azalmasıyla dengeleyin. ${K8(1150)}</li>
    <li><b>Asetazolamid, mannitol, furosemid:</b> kuramsal olarak GİB’yi ya da ödemi azaltır. GİB düşürücü ve nöroprotektif ilaçların sonucu iyileştirdiği gösterilmemiştir. ${K8(1150)}</li>
    <li><b>Kortikosteroid:</b> akut akson şişliğini azaltabilir; yararı kanıtlanmamıştır, yara enfeksiyonunu artırabilir. ${K8(1150)}</li>
    <li><b>Hiperbarik O₂:</b> yalnız birkaç olgu sunumunda düzelmeyle birliktedir. ${K8(1150)}</li>
    <li><b>İstisna:</b> görme kaybı <b>oküler kompartman sendromundan</b> geliyorsa acil dekompresyon (lateral kantotomi) endikedir. ${K8(1150)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-gaz">
  <h2>Vitrektomi sonrası gaz kabarcığı ve N₂O</h2>
  <p class="intro">Gözünde gaz kabarcığı olan hastada N₂O kabarcığı büyütür, GİB’yi yükseltir ve retina damarlarını tıkayabilir; haftalar sonra bile kullanılmaz. ${K8(1151)}</p>
  ${sekil('gaz', 'Solunan gaza göre SF₆ kabarcığının büyümesi', `Hacim artışları kitaptandır; göz kesiti şematiktir. ${K8(1151)}`)}
  <ul>
    <li><b>Kalıcılık:</b> perflorokarbon gazı (C₃F₈) göz içinde en az <b>28 gün</b> kalır. Vitrektomi ve gaz tamponadından <b>41 gün</b> sonra verilen N₂O ile görme kaybı bildirilmiştir. ${K8(1151)}</li>
    <li><b>Önlem:</b> hasta, gözündeki gazı bildiren bir uyarı etiketi taşımalıdır. Yakın zamanda vitrektomi ve gaz tamponadı geçirmiş hastada N₂O kullanmayın. ${K8(1151)}</li>
  </ul>
  <p>Mekanizma ve SF₆ zamanlaması: <a href="#/dersler/klinik/15a">Ders 15a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32c-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Retina iskemisi, iskemik optik nöropati, önleme ve tedavi üzerine üç beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="kl32c-1"></div>
  <div data-viz="mtf" data-q="kl32c-2"></div>
  <div data-viz="mtf" data-q="kl32c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl32c-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Pron pozisyonda uzun süren, kan kaybı fazla bir lomber füzyonun ardından hasta uyandığında ağrısız, iki taraflı görme kaybı bildirirse nasıl yaklaşırsınız? ${K8('1146–1147')} Riski azaltmak için ameliyat öncesinde ve sırasında neler planlarsınız?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Önce acil olanı tanırım.</b> Görmeyi, pupil ışık yanıtını ve göz çevresini değerlendirir, acil göz hastalıkları konsültasyonu isterim. Oküler kompartman sendromunda acil dekompresyon gerekir. ${K8('1142–1143, 1150–1151')}</li>
    <li><b>Öncelikle PİON düşünürüm.</b> Pupil yanıtı bozuk ve başlangıçta disk normalse bu olasılık güçlenir. ${K8('1142, 1146')}</li>
    <li><b>Fundus ve pupil bulgularını birlikte yorumlarım.</b> Tek taraflı kayıp, periorbital ödem ve kiraz kırmızısı makula basıya bağlı SRAO’yu; normal pupil yanıtı ve normal fundus kortikal körlüğü; şiş ve kanamalı disk AİON’u düşündürür. ${K8('1142–1143, 1146')}</li>
    <li><b>Destek veririm, abartılı söz vermem.</b> Belirgin hipotansiyon ve anemiyi düzeltirim. Oküler venöz basınç artışından kuşkulanırsam arteriyel perfüzyonu gözeterek başı yükseltmeyi düşünürüm. Kanıtlanmış tedavi yoktur; ASA, steroid, antiplatelet ve GİB düşürücülerin İON’da rolü olmadığını belirtir. ${K8('1150–1151')}</li>
    <li><b>Risk etkenlerini sayarım.</b> Erkek cinsiyet, obezite, Wilson çerçevesi, uzun anestezi, büyük kan kaybı ve sıvıda düşük kolloid payı. ${K8(1147)}</li>
    <li><b>Önleme planım.</b> Erken onam, cerrahla evreleme tartışması, sürekli arter basıncı, gereksiz hipotansiyondan kaçınma, aralıklı hemoglobin ölçümü, damar içi hacmin korunması, baş kalp düzeyinde ya da yukarıda. ${K8('1148–1151')}</li>
    <li><b>Gözü ayrıca korurum.</b> Bası SRAO yapabilir. Önlemlerim: nötral baş, gözler köpük açıklığında, yaklaşık 20 dakikada bir kontrol, uyanınca görme muayenesi. ${K8('1144, 1151')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Optik sinirin boyuna kesitini çizin: önde retina ve lamina kribroza, arkada pial damarlar ve dura. Kısa arka siliyer arterin prelaminar bölgeye, pial ve santral retinal arter dallarının retrolaminar bölgeye gidişini gösterin; AİON ve PİON’un yerini işaretleyin. ${K8('1145–1146')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Göze bası neden izole İON’dan çok SRAO’yu düşündürür? ${K8(1149)} (2) Cerrah kanamayı azaltmak için hipotansiyon istiyor; ne dersiniz? ${K8(1148)} (3) Hangi hemoglobinde transfüzyon İON’u önler? ${K8('1148, 1151')} (4) Kalp cerrahisinde tablo nasıl değişir? ${K8('1143, 1146–1148')} (5) Üç hafta önce gaz tamponadlı vitrektomi geçirmiş hastada N₂O verir misiniz? ${K8(1151)}</div>
</section>

<section class="wrap blk ders-sec" id="kl32c-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>POVL seyrektir; en çok kalp ve omurga cerrahisinde görülür. Başlıca nedenler İON ve RAO’dur. ${K8(1141)}</li>
    <li>SRAO’nun perioperatif en sık nedeni göze basıdır: tek taraflı, soluk retina, kiraz kırmızısı makula. ${K8('1141–1142')}</li>
    <li>PİON omurga cerrahisinin tipik İON’udur: ağrısız, çoğu iki taraflı, disk başta normaldir. AİON’da disk başlangıçta ödemlidir ve kanama görülebilir. ${K8(1146)}</li>
    <li>Kortikal körlükte pupil ışık yanıtı ve fundus normaldir. ${K8(1142)}</li>
    <li>Lomber füzyonda risk: erkek, obez, Wilson çerçevesi, uzun süre, kan kaybı, düşük kolloid payı. ${K8(1147)}</li>
    <li>Baş kalp düzeyinde ya da yukarıda ve nötral, göz serbest; yaklaşık 20 dakikada bir kontrol. ${K8('1144, 1149')}</li>
    <li>İON’un etkili tedavisi yoktur; oküler kompartman sendromunda acil lateral kantotomi gerekir. ${K8(1150)}</li>
    <li>Yakın zamanda göz içi gaz verilmiş hastada N₂O kullanılmaz; 41. günde bile görme kaybı bildirilmiştir. ${K8(1151)}</li>
    <li>Seçilecek son pozisyon, hastanın uyanık ve sedasyonsuzken ameliyat süresince rahatça dayanabileceği doğal pozisyondur. ${K8(1151)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="32c"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/32b">← Oturur ve robotik pozisyonlar, periferik sinir hasarı, bası/ısırık yaralanmaları ve NORA</a>
    <a href="#/dersler/klinik/33a">Sonraki: Porfiriler, primer immün yetmezlikler, mastositoz, kistik fibroz ve bağ dokusu hastalıkları →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl32c-1'] = soru(1, 'Perioperatif retinal arter oklüzyonu hakkında:', 'K8 C1 B34 · Retina iskemisi', [
    { t: 'Kiraz kırmızısı makulanın görülmemesi santral retinal arter oklüzyonunu dışlar.', d: false, n: 'Yanlış. Kiraz kırmızısı makula klasik işarettir, ancak yokluğu retinal arter oklüzyonunu dışlamaz. [[K8 C1 s. 1142]]' },
    { t: 'Perioperatif santral retinal arter oklüzyonunun en sık mekanizması göze dıştan basıdır.', d: true, n: 'Doğru. Yanlış pozisyon, göz içi basıncını santral retinal arter akımını durduracak kadar yükseltebilir. [[K8 C1 s. 1142]]' },
    { t: 'Kare köpük başlıkta pron yatan hastada koruyucu gözlük önerilir.', d: false, n: 'Yanlış. Bu başlıkta gözlük önerilmez; gözlük takan bir hastada tek taraflı retinal arter oklüzyonu bildirilmiştir. [[K8 C1 s. 1143–1144]]' },
    { t: 'Pron servikal omurga cerrahisinde göz için en güvenli seçenek at nalı başlıktır.', d: false, n: 'Yanlış. Baş kayıp göz sıkışabileceği için bu ameliyatta at nalı başlık kullanılmamalıdır; çivili başlık hareketi en etkili biçimde önler. [[K8 C1 s. 1144]]' },
    { t: 'Göze dıştan bası retina ve koroid kan akımını aynı anda düşürür.', d: true, n: 'Doğru. İki dolaşım birlikte etkilendiği için basıda iskemiye dayanma süresi daha kısa olabilir. [[K8 C1 s. 1142]]' }
  ]);

  VERI.sorular['kl32c-2'] = soru(2, 'Perioperatif iskemik optik nöropati (İON) hakkında:', 'K8 C1 B34 · İskemik optik nöropati', [
    { t: 'Omurga cerrahisinden sonra görülen olguların çoğu posterior İON’dur.', d: true, n: 'Doğru. Anterior İON ise kalp cerrahisinden sonra daha sık görülür. [[K8 C1 s. 1146]]' },
    { t: 'Posterior İON’da optik disk görme kaybı başladığında ödemli ve kanamalıdır.', d: false, n: 'Yanlış. Başlangıçta disk normal görünür; ödem ve kanama anterior İON’un bulgusudur. [[K8 C1 s. 1142]] [[K8 C1 s. 1146]]' },
    { t: 'Lomber füzyonda Wilson çerçevesi İON için bağımsız risk etkeni bulunmuştur.', d: true, n: 'Doğru. Çok değişkenli analizde odds oranı 4,30’dur (2,13–8,75). [[K8 C1 s. 1147]]' },
    { t: 'Lomber füzyonda kan dışı replasmanda kolloid payı arttıkça İON olasılığı artar.', d: false, n: 'Yanlış. Her %5 kolloid artışı için odds oranı 0,67’dir; kolloid payı azaldıkça olasılık artar. [[K8 C1 s. 1147]] [[K8 C1 s. 1149]]' },
    { t: 'Başı çivili başlıkta olan ve gözüne bası uygulanmayan hastada da İON gelişebilir.', d: true, n: 'Doğru. Göz basısı olmadan birçok İON olgusu bildirilmiştir; çivili başlık kullanılanlar bunlar arasındadır. [[K8 C1 s. 1149]]' }
  ]);

  VERI.sorular['kl32c-3'] = soru(3, 'Perioperatif görme kaybının önlenmesi ve yönetimi hakkında:', 'K8 C1 B34 · ASA önerileri, tedavi, göz içi gaz', [
    { t: 'ASA 2012 önerilerine göre steroidler İON tedavisinin bir parçasıdır.', d: false, n: 'Yanlış. Antiplatelet ilaçların, steroidlerin ve göz içi basıncını düşüren ilaçların İON tedavisinde rolü olmadığı belirtilir. [[K8 C1 s. 1151]]' },
    { t: 'Yüksek riskli omurga hastasında mümkünse baş, kalp düzeyinde ya da daha yukarıda tutulmalıdır.', d: true, n: 'Doğru. ASA önerisi budur; Wilson çerçevesinde yastık ya da ters Trendelenburg gerekebilir. [[K8 C1 s. 1149]] [[K8 C1 s. 1151]]' },
    { t: 'Oküler kompartman sendromuna bağlı görme kaybında acil lateral kantotomi endikedir.', d: true, n: 'Doğru. Acil dekompresyon gereken durum budur. [[K8 C1 s. 1150]]' },
    { t: 'Gaz tamponadlı vitrektomiden 41 gün sonra verilen N₂O ile görme kaybı bildirilmiştir.', d: true, n: 'Doğru. Perflorokarbon gazı göz içinde en az 28 gün kalır; yakın zamanda gaz verilmiş hastada N₂O kullanılmaz. [[K8 C1 s. 1151]]' },
    { t: 'Omurga cerrahisinde yüksek riskli hastanın görmesi uyandığında değerlendirilmelidir.', d: true, n: 'Doğru. Görme kaybı kuşkusunda neden için acil göz hastalıkları konsültasyonu istenir. [[K8 C1 s. 1151]]' }
  ]);
})();
