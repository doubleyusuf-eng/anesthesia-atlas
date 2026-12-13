VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, foot = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl35b_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;

  const NAV = [
    ['kurtarma', 'Beş görüntü'],
    ['ventrikul', 'Kasılma bozuk mu?'],
    ['hipovolemi', 'Boşluk boş mu?'],
    ['lvot', 'Çıkış yolu ve SAM'],
    ['tamponad', 'Tamponad'],
    ['pe', 'Pulmoner emboli'],
    ['iskemi', 'İskemi ve aort klempi'],
    ['nakil', 'Organ nakli'],
    ['focus', 'Perioperatif FoCUS'],
    ['sivi', 'Sıvı yanıtlılığı'],
    ['ybu', 'Yoğun bakım ve travma'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/35b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 35 · Ders 35b · Miller ek',
    baslik: 'Acil ekokardiyografi (Rescue Echo: hipovolemi, SAM, tamponad, PE), perioperatif FoCUS ve sıvı yanıtlılığı (ΔIVC/ΔSVC)',
    lede: `Tansiyon düştü, inotrop işe yaramadı. Ventrikül boş mu, kasılmıyor mu, yoksa çıkış yolu mu kapanıyor? Prob bu soruyu 5 dakikadan kısa sürede yanıtlayabilir. ${K8('1255, 1259')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl35b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl35b-kurtarma">
  <h2>Kurtarma ekosu: beş görüntüde şokun nedeni</h2>
  <p class="intro">Beklenmeyen hemodinamik instabilitede ya da kardiyopulmoner arrestte yapılan transözofageal ekokardiyografiye (TÖE) <strong>hayat kurtarma (rescue) TÖE’si</strong> denir. ${K8(1259)} Bilgi 5 dakikadan kısa sürede alınabilir ve kararı hemen değiştirebilir. ${K8(1259)}</p>
  ${sekil('protokol', 'Beş görüntülük kurtarma dizisi', `Bir görüntü seçip probun konumunu ve kesiti inceleyin. ${K8(1259)}`, `Yelpazeler şematiktir, gerçek prob açılarını göstermez. Sıra ve görüntüler uygulayıcıya göre değişebilir. ${K8(1259)}`)}
  <p>Önerilen dizide orta özofagustan dört boşluk, aort kapağı uzun eksen ve bikaval kesitler ile transgastrik ve inen aort kısa eksenleri bulunur. ${K8(1259)} Standart görüntüler için <a href="#/dersler/klinik/04b">Ders 04b</a>’ye bakın.</p>
  <p>Aranan beş neden: <strong>ventrikül disfonksiyonu, ağır hipovolemi, sol ventrikül çıkış yolu (LVOT) obstrüksiyonu, tamponad ve pulmoner emboli (PE).</strong> ${K8(1259)} Ameliyathaneye özgü emboliler de akılda tutulur: baş yukarı nöroşirürjide <a href="#/dersler/klinik/32b">hava</a>, ortopedi ve omurga cerrahisinde <a href="#/dersler/klinik/17a">yağ ya da çimento</a>. ${K8(1259)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>364 perioperatif kurtarma incelemesi (%55’i intraoperatif, %96’sı TÖE) ${K8(1259)}</caption>
    <thead><tr><th scope="col">Dönem ya da sonuç</th><th scope="col">Bulgu</th></tr></thead>
    <tbody>
      <tr><td>Ameliyat sırasında</td><td>Hipovolemi %32, sol ventrikül (LV) disfonksiyonu %11 ${K8(1259)}</td></tr>
      <tr><td>Ameliyat sonrasında</td><td>Sağ ventrikül (RV) ve LV sistolik disfonksiyonu öne çıktı. ${K8(1259)} LV için oran %22 idi. ${K8(1259)}</td></tr>
      <tr><td>Yönetimi etkileme</td><td>Olguların %59’u ${K8(1259)}</td></tr>
    </tbody></table></div>
  <p>Hipovolemi ve LV disfonksiyonu sıktır, ama bakmadan tahmin etmeye yetecek kadar değil. ${K8(1259)} Başka bir seride en sık sonuç normal inceleme ya da bilinen patolojiydi (%48). ${K8(1259)} Bu “negatif” incelemeler bile yarıdan fazla olguda yönetimi etkiledi. ${K8(1259)}</p>
  <p>TÖE’nin kalp dışı cerrahide iki rolü vardır: monitör ve kurtarma aracı. ${K8(1258)} Etki, kurtarma rolünde daha büyük olma eğilimindedir. ${K8(1258)} Bildirilen değişiklikler ilaç tedavisine başlamak, sıvı vermek, anestezi planını ya da ameliyatı değiştirmektir. ${K8(1258)} Uygun bir planı sürdürmek de bir etki sayılabilir. ${K8(1258)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-ventrikul">
  <h2>Ventrikül kasılıyor mu? Global, bölgesel ve takotsubo</h2>
  <p class="intro">Şokta ilk soru iki ventrikülün kabaca iyi kasılıp kasılmadığıdır. ${K8(1255)} Deneyimli bir uygulayıcının görsel LV ejeksiyon fraksiyonu (LVEF) tahmini kantitatif yöntemlerle uyumludur ve geri bildirimle kolay öğrenilir. ${K8(1255)}</p>
  ${sekil('takotsubo', 'Aynı ventrikülün dört kasılma biçimi', `Normal kasılmada bütün duvarlar içeri gelir. ${K8(1255)} Klasik takotsuboda apeks balonlaşır, bazal segmentler aşırı kasılır. ${K8(1255)}`, 'Sol ventrikülün uzun eksen silueti şematiktir; hareket genlikleri ölçüm değildir.')}
  <p>Bozukluk segmental dağılıyorsa ya da akut başladıysa sersemleme (stunning) veya iskemi düşünülür. ${K8(1255)} Bir tuzak var: <strong>ön yükün birden düşmesi, iskemi olmadan da yeni bölgesel duvar hareket anomalisi (RWMA) yapabilir.</strong> ${K8(1255)}</p>
  <div class="card">
    <h3>Takotsubo kardiyomiyopatisi</h3>
    <ul>
      <li>Aşırı katekolamin uyarısına bağlandığı düşünülen bir stres kardiyomiyopatisidir. ${K8(1255)} Perioperatif insidansı 6700’de 1 olabilir. ${K8(1255)}</li>
      <li>Klasik tanım: obstrüktif koroner hastalık yokken apikal balonlaşma ve bazal hiperkinezi. ${K8(1255)} Adını, benzer biçimdeki Japon ahtapot tuzağından alır. ${K8(1255)}</li>
      <li>Öteki tutulumlar: midventriküler, bazal, lokalize ya da global. ${K8(1255)}</li>
      <li>LV biçimi ve segmental duvar hareketi değerlendirilir. ${K8(1255)} Ayrıca RV tutulumu, mitral yetersizliği, LVOT obstrüksiyonu, intrakardiyak trombüs ve kalp rüptürü aranır. ${K8(1255)}</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl35b-hipovolemi">
  <h2>Ağır hipovolemi: öpüşen duvarlar ne anlatır?</h2>
  <p class="intro">Hipovolemide LV diyastol sonu alanı (EDA) da sistol sonu alanı (ESA) da küçülür. ${K8(1255)} Distribütif şokta ise ESA küçülür, EDA normaldir. ${K8(1255)}</p>
  ${sekil('alan', 'Kısa eksende EDA ve ESA', `Önce diyastole bakın: hipovolemide boşluk baştan küçüktür. ${K8(1255)} Distribütif şokta normal dolar, sistolde küçülür. ${K8(1255)}`, `Alanlar şematiktir. Bazal değerler normal aralıkta da çok değişir; tek ölçüm yerine seri izlem en yararlı bilgiyi verir. ${K8(1255)}`)}
  <p>Sistol sonunda boşluğun silinmesine <strong>“öpüşen duvarlar”</strong> denir. ${K8(1255)} Sıklıkla düşük EDA ve hipovolemiye eşlik eder; ancak yüksek doz inotrop ya da vazodilatör alırken de görülür. ${K8(1255)}</p>
  <div class="card">
    <h3>Hasta kendi soluyorsa: kollapsibilite (cIVC)</h3>
    <ul>
      <li>Vena kava inferior (VKİ) çapı ve kollapsibilite indeksi (cIVC) sağ atriyum basıncını tahmin etmeye yarar (<a href="#/dersler/klinik/35a">Ders 35a</a>). ${K8(1255)} Santral venöz basınç ise sıvı yanıtının zayıf bir öngörücüsüdür. ${K8(1255)}</li>
      <li>cIVC’si %40–50’nin üzerinde olan hastaların çoğu sıvıya yanıt verir; bu bulgu çalışmalarda tutarlı değildir. ${K8(1255)}</li>
      <li>Düşük cIVC yanıt vermeyecek hastayı tanımlamaz. ${K8(1255)} Yöntem spontan solunumda hâlâ tartışmalıdır; kullanmadan önce birincil literatür okunmalıdır. ${K8(1255)}</li>
    </ul>
  </div>
  <p>Pasif ventile edilen hastanın indeksleri farklıdır; aşağıda “Sıvı yanıtlılığı” bölümündedir. ${K8('1255, 1267')}</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-lvot">
  <h2>LVOT obstrüksiyonu ve SAM: inotrop verdikçe kötüleşen şok</h2>
  <p class="intro">Agresif inotropik resüsitasyona karşın tablo kötüleşiyorsa çıkış yoluna bakın. ${K8(1255)} Yatkın bir kalpte kasılmanın artması çıkış yolunu dinamik olarak daraltabilir. ${K8(1255)} Ön mitral yaprakçığın sistolde öne hareketine SAM denir. ${K8(1255)}</p>
  ${sekil('sam', 'Ön mitral yaprakçık çıkış yoluna sürükleniyor', `Sistolde yaprakçık koaptasyon çizgisinde kalacağına LVOT’ye doğru çekilir, etkin çıkış yolu daralır. ${K8('1256–1257')} Eşlik eden mitral yetersizliği değişken derecededir. ${K8('1256–1257')}`, 'Orta özofagus uzun eksen düzlemine göre şematik kesit; 0–4 ölçeği yalnızca animasyonu ayarlar, klinik puan değildir.')}
  <div class="cols">
    <div class="card">
      <h3>Anatomik yatkınlık</h3>
      <ul>
        <li>Küçük LV boşluğu ${K8(1255)}</li>
        <li>Bazal septal hipertrofi ${K8(1255)}</li>
        <li>Yaprakçık dokusu fazla, öne kaymış mitral koaptasyon bölgesi ${K8(1255)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Tetikleyen hemodinami</h3>
      <ul>
        <li>Hipovolemi ${K8(1255)}</li>
        <li>Hiperkinezi ${K8(1255)}</li>
        <li>İnotroplar ${K8(1255)}</li>
      </ul>
    </div>
  </div>
  <p>LVOT obstrüksiyonu ve SAM klasik olarak <a href="#/dersler/klinik/03d">hipertrofik kardiyomiyopatiyle</a> ilişkilidir. ${K8(1255)} Perioperatif dönemde sıklıkla mitral kapak onarımından sonra görülür. ${K8(1255)} Diğer yatkın hastalarda obstrüksiyon gözden kaçabilir. ${K8(1255)} Bir seride septik şoklu hastaların %20’sinden fazlasında LVOT obstrüksiyonu vardı ve daha yüksek mortaliteyle ilişkiliydi. ${K8(1255)} SAM bu olguların yalnız üçte ikisinde görüldü. ${K8(1255)} Bir perioperatif kurtarma ekosu serisinde LVOT obstrüksiyonu sıklığı %3,6 idi. ${K8(1255)}</p>
  ${sekil('hancer', 'Doppler ve M-mod izi nasıl değişir?', `Obstrüksiyonda hız orta–geç sistolde doruk yapar ve iz hançere benzer. ${K8('1255–1256')} Aort kapağı normal açılır, sistolün ortasında erken kapanır. ${K8('1255–1256')}`, `İzler şematiktir. Obstrüksiyon dinamiktir; yatkın hastada tetikleyiciyle açığa çıkabilir. ${K8(1256)}`)}
  <p>Dört adımda inceleyin (<a href="#/dersler/fizik/23">ultrason</a> ve <a href="#/dersler/fizik/05b">Doppler fiziği</a>): ${K8(1255)}</p>
  <ol>
    <li><strong>Renkli Doppler:</strong> LVOT’de akımın hızlandığını ve türbülansı arayın. ${K8(1255)}</li>
    <li><strong>Yer:</strong> Renkli görüntüden yararlanın. ${K8(1255)} Atımlı dalga Doppler (PWD) örnek hacmini LV boşluğundan LVOT’ye kademeli kaydırarak obstrüksiyonun yerini tahmin edin. ${K8(1255)}</li>
    <li><strong>Hız:</strong> Akım PWD’nin Nyquist sınırını aşar; ölçüm için sürekli dalga Doppler (CWD) gerekir. ${K8(1255)}</li>
    <li><strong>M-mod:</strong> Normal aort kapağı dikdörtgen bir iz çizer; obstrüksiyonda yaprakçıklar erken kapanır. ${K8(1256)}</li>
  </ol>
</section>

<section class="wrap blk ders-sec" id="kl35b-tamponad">
  <h2>Tamponad: hacim kadar birikme hızı da önemli</h2>
  <p class="intro">Perikart sıvısı kalbe bitişik, ekosuz bir alan olarak görünür. ${K8(1256)} Basınç arttığında odacıklar sıkışır, dolum bozulur ve kalp debisi düşebilir. ${K8(1256)} Büyük ama yavaş biriken bir efüzyon az belirti verebilir; hızla biriken küçük bir efüzyon derin hemodinamik bozulma yapabilir. ${K8(1256)}</p>
  ${sekil('tamponad', 'Hangi odacık, kalp döngüsünün neresinde çöker?', `İntraperikardiyal basınç odacık basıncını aşınca, o odacık kendi gevşeme fazında çöker. ${K8('1256–1257')} Önce ventrikül sistolünde ince duvarlı sağ atriyum, daha sonra diyastolde sağ ventrikül. ${K8('1256–1257')}`, `Kesit, efüzyon ve basınçlar şematiktir. Tamponadın etkisi hafiften ağıra bir süreklilik gösterir. ${K8(1256)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Bulguyu ne kadar ciddiye almalı?</caption>
    <thead><tr><th scope="col">Bulgu</th><th scope="col">Değeri ve sınırı</th></tr></thead>
    <tbody>
      <tr><td>Sağ atriyum kollapsı</td><td>İnce duvarlı sağ atriyumun basıncı genellikle en düşüktür. ${K8(1256)} Bu nedenle kollaps çoğunlukla önce burada görülür ama özgül değildir; tamponad yokken de kısa süreli olabilir. ${K8(1256)} Uzun sürmesi özgüllüğü artırır. ${K8(1256)}</td></tr>
      <tr><td>RV diyastolik kollapsı</td><td>Daha geç ortaya çıkar, daha özgüldür. ${K8(1256)}</td></tr>
      <tr><td>Sağ odacık kollapsının olmaması</td><td>Orta–büyük efüzyonda klinik tamponad için negatif prediktif değeri yüksektir. ${K8(1256)} İstisna: sağ basınçların önceden yüksek olması (ör. pulmoner hipertansiyon). ${K8(1256)}</td></tr>
      <tr><td>Dilate VKİ, derin inspirasyonda &lt;%50 daralma</td><td>Spontan solunumda duyarlı, ama özgüllüğü zayıf: yalnız yüksek santral venöz basıncı yansıtır. ${K8(1256)}</td></tr>
      <tr><td>Vena kava süperior (VKS) ve hepatik venlerde anormal akım</td><td>Destekler. ${K8(1257)} Triküspit yetersizliği, atriyal fibrilasyon, kalp pili ritmi ya da teknik yetersizlik nedeniyle hastaların en az üçte birinde incelenemeyebilir. ${K8(1257)}</td></tr>
    </tbody></table></div>
  <p>Kalp cerrahisinden sonra görünüm atipik olabilir: bir boşluğa yerel bası ya da pıhtı birikimi. ${K8(1256)} Bulguları her zaman klinikle birlikte okuyun. ${K8(1256)}</p>
  ${sekil('solunum', 'Kapak akımları solunumla nasıl değişir?', `Spontan inspirasyonda triküspit giriş hızı artar, mitral giriş hızı azalır. ${K8('1256–1257')} Tamponadda bu normal salınım abartılıdır. ${K8('1256–1257')}`, `Hız izleri şematiktir. ${K8(1257)} Değişim, ekspirasyon hızına göre yüzde olarak hesaplanır. ${K8(1257)}`)}
  <ul>
    <li><strong>Eşikler:</strong> mitral giriş hızında %30’dan, triküspit giriş hızında %60’tan fazla (mutlak) değişim. ${K8(1257)}</li>
    <li><strong>Tek başına yetmez:</strong> abartılı salınım tanıyı tek başına desteklemez. ${K8(1257)}</li>
    <li><strong>Ventilatördeki hastada güvenmeyin:</strong> pozitif basınçlı ventilasyonda doğrulanmamıştır. ${K8(1257)} Bir hayvan modelinde mitral giriş hızındaki değişim tamponadda azalmış, en büyük değişim kontrol fazında görülmüştür. ${K8(1257)}</li>
  </ul>
  <p>Ekokardiyografi perikardiyosenteze de sıklıkla yol gösterir. ${K8(1257)} Tamponadın kliniği, drenajı ve anestezisi <a href="#/dersler/klinik/04e">Ders 04e</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-pe">
  <h2>Pulmoner emboli: şokta eko, stabil hastada BT anjiyografi</h2>
  <p class="intro">K8’de akut PE yüksek (masif), orta (submasif) ve düşük riskli olarak ayrılır. ${K8(1257)} Başka nedenle açıklanamayan sürekli hipotansiyon ya da şok masif PE’yi tanımlar; öteki iki grup normotansiftir. ${K8(1257)} RV disfonksiyonu, miyokart hasarı ve klinik özellikler sınıflamayı tamamlar. ${K8(1258)}</p>
  ${sekil('pe', 'Basınç yükü altındaki sağ ventrikül', `Sağ ventrikül genişler, septum sistolde düzleşir. ${K8(1258)} McConnell bulgusunda RV serbest duvarı hipokinetik ya da akinetiktir, apeks normal kasılır. ${K8(1258)}`, `Kesitler ve Doppler izi şematiktir. ${K8(1258)}`)}
  <ul>
    <li><strong>Şüphe var, hasta stabil:</strong> ilk görüntüleme BT anjiyografidir. ${K8(1258)} İlk tanısal değerlendirmede eko önerilmez. ${K8(1258)}</li>
    <li><strong>Şüphe var, hasta şokta:</strong> BT uygun olmayabilir. ${K8(1258)} Eko tanıya ve yönetim kararına katkı sağlar. ${K8(1258)}</li>
    <li><strong>Tanı kondu:</strong> eko risk sınıflamasında, prognozda ve tedavi yanıtında yararlıdır. ${K8(1258)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl"><caption>PE’de ekokardiyografik bulgular</caption>
    <thead><tr><th scope="col">Bulgu</th><th scope="col">Tanım ve sınır</th></tr></thead>
    <tbody>
      <tr><td>Serbest intrakardiyak trombüs</td><td>Olguların %4’ünden azında; yüksek riskli PE’de %22. ${K8(1258)} Kötü prognozla ilişkilidir. ${K8(1258)}</td></tr>
      <tr><td>60/60 işareti</td><td>Pulmoner ejeksiyon hızlanma süresi 60 ms’den kısa, orta sistolik çentik ve triküspit yetersizliği pik gradyenti 30–60 mmHg. ${K8(1258)}</td></tr>
      <tr><td>McConnell bulgusu</td><td>İlk çalışmada duyarlılık ve özgüllük yüksek bildirilse de sonraki çalışmalarda duyarlılık düşüktü. ${K8(1258)} Özgüllük hasta grubuna göre değişir. ${K8(1258)} <strong>Bulgunun yokluğu PE’yi dışlamaz.</strong> ${K8(1258)} RV enfarktüsünde ve pulmoner hipertansiyonda PE olmadan görülebilir. ${K8(1258)}</td></tr>
      <tr><td>RV büyümesi</td><td>Diyastol sonu RV/LV çap oranı ≥0,9 ya da ≥1,0. ${K8(1258)}</td></tr>
      <tr><td>Basınç yükü ve işlev</td><td>Sistolde septal düzleşme basınç yükünü düşündürür. ${K8(1258)} RV işlevi için triküspit anülüsün sistolik yer değiştirmesi (TAPSE) değerlendirilebilir. ${K8(1258)} K8, RV işlevini değerlendirmede miyokart deformasyonunu (strain) araştırma konusu olarak aktarır. ${K8(1258)}</td></tr>
    </tbody></table></div>
  <p>Doğrulanmış PE’li 511 hastanın 16’sı yüksek riskliydi. ${K8(1258)} On altısının hepsinde RV büyümesi ve hipokinezisi ile birlikte McConnell, 60/60 ya da sağ kalp trombüsünden en az biri vardı. ${K8(1258)} Yüksek riskli <em>olmayanların</em> ise üçte birinden fazlasında RV tamamen normaldi. ${K8(1258)}</p>
  <p>Septal düzleşme, RV serbest duvar hipokinezisi, 0,9’dan büyük RV/LV oranı, McConnell ve sağ kalp trombüsü yüksek riskli grupta anlamlı olarak daha sıktı. ${K8(1258)}</p>
  <p>Standart ve yatak başı transtorasik ekokardiyografiyi (TTE) kapsayan bir meta-analizde tanımı çalışmalar arasında değişen sağ kalp yüklenmesi bulgularının PE için duyarlılığı %53, özgüllüğü %83 bulundu. ${K8(1258)} Normal bir TTE bu yüzden PE’yi dışlamaz. ${K8(1258)} PE’nin kliniği ve tedavisi <a href="#/dersler/klinik/05c">Ders 05c</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-iskemi">
  <h2>TÖE monitör olarak: iskemi ve aort klempi</h2>
  <p class="intro">İskemide duvar hareketi EKG değişikliklerinden önce bozulabilir. ${K8(1258)} Risk etkeni veya yüksek riskli girişim varsa TÖE seçici olarak kullanılır. ${K8(1258)} Yine de hastaya ya da işleme bağlı risk yoksa, kalp dışı cerrahide yalnız iskemi izlemek için rutin TÖE önerilmez. ${K8(1258)}</p>
  ${sekil('klemp', 'Klemp kapanınca sol ventrikül', `Aort klemplenince ard yük ve duvar gerilimi artar. ${K8(1259)} LVEF belirgin düşer, diyastol sonu ve sistol sonu hacimler büyür. ${K8(1259)}`, `Hacim eğrileri şematiktir; kaynak sayısal hacim vermez. ${K8(1259)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Yeni duvar hareket bozukluğu ne anlatır?</caption>
    <thead><tr><th scope="col">Veri</th><th scope="col">Sonuç</th></tr></thead>
    <tbody>
      <tr><td>Erken çalışmalar, yüksek riskli hastalar</td><td>Yeni ya da kötüleşen RWMA %20; nadiren postoperatif miyokart enfarktüsü (Mİ) ile ilişkili. ${K8(1258)} Genel komplikasyon oranı düşük. ${K8(1258)}</td></tr>
      <tr><td>1990’lar</td><td>Preoperatif veri ve iki derivasyonlu EKG’ye ek öngörü değeri çok az (ölüm, ölümcül olmayan Mİ, kararsız anjina). ${K8(1258)} Görüntü kalitesi sonradan iyileştiği için eski çalışmaların sonuçları daha yeni cihazlara doğrudan genellenemez. ${K8(1258)}</td></tr>
      <tr><td>54 yüksek riskli damar cerrahisi hastası</td><td>RWMA %43, postoperatif Mİ %11. ${K8(1258)} Mİ geçirenlerin hepsinde RWMA vardı: duyarlı, ama yanlış pozitifi çok. ${K8(1258)}</td></tr>
      <tr><td>Açık abdominal aort onarımı</td><td>Üçte birinde yeni ya da kötüleşen RWMA; böbrek üstü klempte infrarenalden sık. ${K8(1259)} Birkaç saat sonra süren RWMA postoperatif Mİ ile ilişkili. ${K8(1259)}</td></tr>
    </tbody></table></div>
  <p>Damar cerrahisinde perioperatif kardiyovasküler komplikasyon ve ölüm riski yüksektir. ${K8(1259)} TÖE iskemiyi, sistolik ve diyastolik işlevi ve sıvı resüsitasyonunu izler; klemp açılınca gelişen instabilitede de yardımcıdır. ${K8(1259)} Endovasküler onarımda ağır instabilite azaldığı için hemodinamik monitör değeri de azaldı. ${K8(1259)} Buna karşın aort patolojisini tanımlar, yerleştirme bölgesini belirler ve kaçağı değerlendirir. ${K8(1259)} Aort cerrahisi: <a href="#/dersler/klinik/04f">Ders 04f</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-nakil">
  <h2>Karaciğer ve akciğer naklinde eko neyi arar?</h2>
  <p class="intro">Karaciğer naklinde ön yük fazdan faza değişir. ${K8('1258–1259')} TÖE ile dolum ve kasılma gerçek zamanlı izlenir, dirençli hipotansiyonda LVOT obstrüksiyonu araştırılır. ${K8('1258–1259')}</p>
  ${sekil('kaval', 'Kava ne kadar kapanıyor?', `Uçtan uca interpozisyonda VKİ tam kapanır, ön yük düşer; venöz baypas ön yükü iyileştirmek ve venöz tıkanıklığı azaltmak için kullanılabilir. ${K8(1259)} Piggyback’te tıkanma kısmidir ve dönüş genellikle baypassız yeterlidir. ${K8(1259)}`, 'Damar anatomisi sadeleştirilmiştir; akım miktarları şematiktir.')}
  <div class="tbl-wrap"><table class="tbl"><caption>Karaciğer nakli fazlarında hemodinami ve TÖE</caption>
    <thead><tr><th scope="col">Faz</th><th scope="col">Beklenen sorun</th></tr></thead>
    <tbody>
      <tr><td>Başlangıç</td><td>Önemli eşlik eden hastalıklar, yüksek kalp debisi, düşük sistemik damar direnci ${K8('1258–1259')}</td></tr>
      <tr><td>Preanhepatik (insizyondan karaciğer kan akımı kesilene kadar)</td><td>Asit boşaltılması, kanama ya da kaval basıyla ani ön yük değişimi. ${K8(1259)} Her iki ventrikül ve kapakların bazal değerlendirmesi yapılır. ${K8(1259)}</td></tr>
      <tr><td>Anhepatik (portal ven klemplenir)</td><td>Ön yük azalır. ${K8(1259)}</td></tr>
      <tr><td>Reperfüzyon (portal klemp açılır)</td><td>Soğuk, hiperkalemik, asidotik kan kalbe ulaşır; büyük instabilite, hatta kalp durması gelişebilir. ${K8(1259)}</td></tr>
    </tbody></table></div>
  <ul>
    <li>Her teknikte ventrikül disfonksiyonu, düşük debi, hipovolemi ve intrakardiyak trombüs görülebilir. ${K8(1259)}</li>
    <li>Karaciğer nakli hastalarının %40’ından fazlasında preoperatif dobutamin stres ekosuyla LVOT obstrüksiyonu ortaya çıkar. <strong>Dirençli hipotansiyonda mutlaka dışlayın.</strong> ${K8(1259)}</li>
    <li>TÖE, VKİ’de yüksek hızlı ya da türbülanslı akımı da gösterir. ${K8(1259)}</li>
    <li>Özofagus varisi göreceli kontrendikasyondur, ancak varis veya üst gastrointestinal kanama öyküsünde bile bildirilen komplikasyon oranı düşüktür. ${K8(1259)} Bir derlemeye göre 3. derece varis ve aktif gastrointestinal kanamanın ikisi de dışlanmışsa TÖE güvenli olabilir. ${K8(1259)} Riski azaltmak için anhepatik fazda probu az oynatın; transgastrik ve derin transgastrik görüntülerden kaçının. ${K8(1259)}</li>
  </ul>
  <p>Cerrahi fazların anestezisi <a href="#/dersler/klinik/13c">Ders 13c</a>’dedir.</p>
  <div class="card">
    <h3>Akciğer nakli: göz sağ ventrikülde</h3>
    <ul>
      <li><strong>Başlangıç:</strong> uzun süreli pulmoner hipertansiyona bağlı RV genişlemesi, hipertrofisi ve disfonksiyonu. ${K8(1259)} Sağ atriyum basıncı sol atriyum basıncını aşarsa patent foramen ovale ameliyat planını değiştirebilir. ${K8(1259)}</li>
      <li><strong>Tek akciğer ventilasyonu ve implantasyon:</strong> hipoksemi, hiperkapni ve yüksek pulmoner damar direnci akut RV yetmezliğini hızlandırabilir. ${K8(1259)} RV işlevindeki bozulmanın saptanması inotrop veya pulmoner vazodilatör başlanmasına yol açabilir. ${K8(1259)}</li>
      <li><strong>Ağır instabilite:</strong> kardiyopulmoner baypas (KPB) kararına ve ECMO kanülünün yerleştirilmesine yardım eder. ${K8(1259)}</li>
      <li><strong>Reperfüzyon sonrası:</strong> iki ventrikül işlevi sürekli izlenir; pulmoner arter anastomozu ve pulmoner venlerde bükülme, trombüs ve darlık aranır. ${K8(1259)}</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl35b-focus">
  <h2>Perioperatif TTE ve FoCUS: ne zaman işe yarar?</h2>
  <p class="intro">Transtorasik ekokardiyografi (TTE) ve odaklı kardiyak ultrason (FoCUS) pencereleri <a href="#/dersler/klinik/35a">Ders 35a</a>’da anlatıldı. Burada soru, göğüsten bakmanın ameliyat öncesinde, sırasında ve doğumhanede kararı değiştirip değiştirmediğidir. ${K8('1265–1266')}</p>
  ${sekil('focus', 'Gebede sol yan eğim ve iki pencere', `Aortokaval basıyı önlemek için verilen sol eğim ve kalbin sola yer değiştirmesi parasternal ve apikal pencereleri görüntülemeye elverişli kılar. ${K8(1266)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Perioperatif TTE ve FoCUS çalışmaları</caption>
    <thead><tr><th scope="col">Ortam</th><th scope="col">Ne gösterildi, ne gösterilmedi?</th></tr></thead>
    <tbody>
      <tr><td>Ameliyat öncesi, deneyimli anesteziyoloğun yaptığı TTE</td><td>Olguların %54–84’ünde yönetim değişti (ek konsültasyon, intraoperatif monitör, anestezi planı). ${K8(1265)} Başlıca bulgular çoğunlukla resmî inceleme ya da kardiyolog yorumuyla doğrulandı. ${K8(1265)}</td></tr>
      <tr><td>Büyük cerrahi öncesi standart eko</td><td>Prognozu iyileştirdiği gösterilemedi; anesteziyoloğun yaptığı TTE için de daha fazla veri gerekir. ${K8(1265)}</td></tr>
      <tr><td>Acil cerrahi öncesi FoCUS</td><td>Küçük çalışmalarda uygulanabildi; anestezi tekniğini ya da planı değiştirdi. ${K8(1265)}</td></tr>
      <tr><td>Kalça kırığı</td><td>Cerrahide gecikme artmış mortaliteyle, standart preoperatif eko ise cerrahide gecikmeyle ilişkilidir. ${K8(1265)} Çok merkezli randomize <em>pilot</em> çalışma tamamlandı. ${K8(1265)}</td></tr>
      <tr><td>Ameliyat sırasında</td><td>Steril alan ve sınırlı erişime karşın ortopedi, travma, karın, damar, üroloji, jinekoloji ve baş-boyun ameliyatlarını kapsayan bir seride stabil ve instabil olguların %90’ından fazlasında yapılabildi. ${K8(1266)} KOAH’lı abdominal cerrahi hastalarında görüntü belirgin kötüydü. ${K8(1266)}</td></tr>
      <tr><td>Toraks cerrahisi</td><td>Uygulanabilir; hastaların %22–66’sında tedaviyi etkiledi. ${K8(1266)}</td></tr>
      <tr><td>Peripartum</td><td>Doğum sonu kanama, preeklampsi ve kardiyomiyopatinin hemodinamik bozukluğunu saptayabilir. ${K8(1266)}</td></tr>
    </tbody></table></div>
  <h3>Eğitim ve sertifikasyon · K8’in yayımlandığı dönem</h3>
  <p>Ankette kardiyotorasik anesteziyologların %81’i FoCUS’u tanıyor, %47’si kullanıyordu; yanıt oranı düşüktü. ${K8(1266)} En büyük engel eğitim eksikliğiydi; onu yanlış tanı kaygısı, ekipman yokluğu ve sertifika sürecinin olmaması izledi. ${K8(1266)} Katılımcıların çoğu önceden eko eğitimi almıştı. ${K8(1266)} Diğer anesteziyologlarda engeller daha büyük olabilir. ${K8(1266)}</p>
  <ul>
    <li><strong>Sınırı bilin:</strong> FoCUS dar kapsamlıdır; ne zaman uzman konsültasyonu gerektiğini bilmek eğitimin parçasıdır. ${K8(1269)}</li>
    <li><strong>Karma eğitim:</strong> Bazı programlarda ilk ultrason eğitimi anatomi ve işlevi öğretir, daha sonra fizik muayeneyi destekler. ${K8(1269)} Yöntemler arasında ders, uygulama, çevrimiçi modül, simülasyon ve ekokardiyografi rotasyonu vardır. ${K8(1269)} Çevrimiçi simülasyon standart kesitleri ve uzamsal ilişkileri öğretir. ${K8(1269)} Manken simülasyonu özellikle başlangıçta etkilidir; gözetimli klinik pratiğin yerini tutmaz. ${K8(1269)}</li>
    <li><strong>Beceriyi koruma:</strong> bir yıldan uzun kullanılmayan bilişsel ve teknik beceri belirgin yıpranır. ${K8(1269)}</li>
    <li><strong>Veri kimin elinden?</strong> Uygulanabilirlik örneklerinin çoğu deneyimli ekokardiyograflardandır; daha az deneyimli uygulayıcılara aktarılabilirliği ayrıca incelenmelidir. ${K8(1269)}</li>
    <li><strong>Avrupa:</strong> Avrupa Kardiyovasküler Görüntüleme Derneği FoCUS için referans müfredat yayımladı; erişkin TÖE sertifikasını Avrupa Kardiyotorasik Anesteziyoloji Derneği ile ortak verir. ${K8(1269)}</li>
    <li><strong>ABD:</strong> Ulusal Ekokardiyografi Kurulu’nun temel (Basic PTEeXAM) ve ileri (Advanced PTEeXAM) perioperatif TÖE sınavları vardır; 2019’da kritik bakım ekokardiyografisi sınavı (CCEeXAM) eklendi. ${K8(1269)} Temel sertifikaya gözetimli eğitim, uygulama deneyimi ya da genişletilmiş sürekli tıp eğitimiyle ulaşılır. ${K8(1269)} İleri sertifika için standart yol akredite kardiyotorasik anesteziyoloji eğitimidir; uygulama yolu yalnız eğitimini 2009’dan önce bitirenlere açıktır. ${K8(1269)} Perioperatif TTE’ye özgü sertifika yoktur; uygun adaylar erişkin kapsamlı eko sınavına (ASCeXAM) girebilir. ${K8(1269)}</li>
    <li><strong>Asistanlık:</strong> ABD’de temel TÖE bilgisi uzmanlık belgesinde yazılı ve yapılandırılmış klinik sınavla ölçülür; standart TÖE ve TTE görüntüsü alma yetkinliği istenir. ${K8(1269)} ABD ve Kanada anketlerinde FoCUS’un eğitime girmesi desteklendi, ama ABD’de programların küçük bir kısmı bu eğitimi içeriyor, Kanada’da yalnız azınlığı zorunlu rotasyon veriyordu. ${K8(1269)}</li>
    <li><strong>Yoğun bakım:</strong> ABD’de akredite anesteziyoloji yoğun bakım programları ultrason ilkeleri, TÖE ve TTE yeterliliği ister. ${K8(1269)} Temel kritik bakım ekosu yoğun bakım uzmanının uygulama alanındadır; ileri düzey ek eğitim gerektirir. ${K8(1269)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl35b-sivi">
  <h2>Sıvı yanıtlılığı: ventilatör ön yükü sizin için değiştirir</h2>
  <p class="intro">Şokta sıvıya başlama, sürdürme veya son verme kararı zor olabilir. ${K8(1267)} Sıvıya yanıt, yüklemeyle atım hacminin ya da kalp debisinin artmasıdır. ${K8(1267)} Dinamik indeksler bunu önceden sınar: ventilatör döngüsü ya da pasif bacak kaldırma ön yükü kısa süre değiştirir. ${K8(1267)}</p>
  ${sekil('kava', 'Aynı nefes, iki vena kava', `Pozitif basınçlı inspirasyonda toraks basıncı artar: venöz dönüş azalır, VKİ genişler; toraks içindeki VKS ise çöker. ${K8(1267)} Çapları değiştirip indeksi hesaplayın. ${K8(1267)}`, `Çaplar örnektir. Pasif ventilasyonda VKİ inspirasyonda en geniş, ekspirasyonda en dardır. ${K8(1267)} VKS’de bu ilişki tersine döner. ${K8(1267)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Pasif ventile hastada eko indeksleri</caption>
    <thead><tr><th scope="col">İndeks</th><th scope="col">Hesap</th><th scope="col">Eşik ve performans</th></tr></thead>
    <tbody>
      <tr><td>ΔIVC (VKİ distensibilitesi, en yaygın formül)</td><td>(Dmax − Dmin) / Dmin × 100</td><td><strong>≥%18</strong> ${K8(1267)}</td></tr>
      <tr><td>ΔIVC (ortalamaya göre)</td><td>(Dmax − Dmin) / [(Dmax + Dmin)/2] × 100</td><td><strong>≥%12</strong> ${K8(1267)}</td></tr>
      <tr><td>ΔSVC (VKS kollapsibilitesi, TÖE gerekir)</td><td>(Dmax − Dmin) / Dmax × 100</td><td>Septik şokta <strong>&gt;%36</strong>: duyarlılık %90, özgüllük %100. ${K8(1267)} Farklı şok tiplerini içeren büyük grupta <strong>≥%21</strong>: duyarlılık %61, özgüllük %84 ${K8(1267)}</td></tr>
      <tr><td>ΔVmaxAo (aort kapağında ya da LVOT’de PWD ile solunum döngüsünün en yüksek ve en düşük tepe hızları)</td><td>(Vmax − Vmin) / [(Vmax + Vmin)/2] × 100</td><td>İlk çalışmalarda <strong>≥%12</strong> ${K8(1267)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas notu.</b> Kitap ikinci ΔIVC formülünün paydasını (Dmin + Dmin)/2 diye basar; doğrusu iki çapın ortalaması olan (Dmax + Dmin)/2’dir. ${K8(1267)}</div>
  ${sekil('kosul', 'ΔIVC bu hastada güvenilir mi?', `Tidal hacmi ve PEEP’i değiştirin. 8–10 mL/kg ve PEEP ≤5 cmH₂O’da öngörü doğrudur; 8 mL/kg’ın altında ya da PEEP 5 cmH₂O’nun üzerinde zayıflar. ${K8(1267)}`, `Bölgeler kaynağın verdiği sınırlardır, sürekli bir olasılık eğrisi değildir. ${K8(1267)}`)}
  <p><strong>ΔIVC için dört koşul:</strong> ${K8(1267)}</p>
  <ul>
    <li>spontan solunum çabası yok ${K8(1267)}</li>
    <li>tidal hacim 8–12 mL/kg (VKİ çapını değiştirecek kadar plevra basıncı için) ${K8(1267)}</li>
    <li>kor pulmonale yok ${K8(1267)}</li>
    <li>intraabdominal hipertansiyon yok ${K8(1267)}</li>
  </ul>
  <p><strong>Hangisi daha iyi?</strong> Daha heterojen gruplarda ΔIVC ve ΔVmaxAo ilk çalışmalardaki doğruluğa ulaşmadı. ${K8(1267)} ΔIVC için iki çalışmada ROC eğrisi altındaki alan 0,43 ve 0,635’ti; genelde özgüllüğü duyarlılığından yüksektir. ${K8(1267)} Aynı hastalarda ΔSVC’nin tanısal doğruluğu ΔIVC’den daha yüksekti. ${K8(1267)} Üçü karşılaştırıldığında en duyarlısı ΔVmaxAo, en özgülü ΔSVC’dir. ${K8(1267)}</p>
  <p>Ekspirasyon sonu oklüzyon, tek başına ya da inspirasyon sonu oklüzyonla birlikte, LV hız–zaman integrali veya maksimum aort hızındaki değişimle değerlendirilmiştir. ${K8(1267)} Henüz yaygın değildir ve doğrulanması gerekir. ${K8(1267)} Hiçbir indeksi hastanın genel durumundan ayrı yorumlamayın. ${K8(1267)} Atım hacmi değişkenliği (SVV): <a href="#/dersler/klinik/25a">Ders 25a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-ybu">
  <h2>Yoğun bakımda ve travmada eko</h2>
  <p class="intro">Yatak başı eko şokta tanıyı ve tedaviyi etkiler, prognoz bilgisi verir. ${K8(1266)} TTE, YBÜ’de TÖE’den daha sık kullanılır; birkaç çalışmada ventile hastaların çoğunda odaklı inceleme için yeterli görüntü sağlamıştır. ${K8(1266)} Avrupalı ve Avustralyalı yoğun bakımcılar TÖE’yi Kuzey Amerikalılardan daha yaygın kullanır. ${K8(1266)}</p>
  ${sekil('efuzyon', 'Sıvı aortun önünde mi, arkasında mı?', `İnen aort sınır taşıdır. ${K8(1268)} Parasternal uzun eksende aortun arkasındaki ekolusent boşluk sol plevra efüzyonudur; perikart efüzyonu aortun önünde kalır. ${K8(1268)}`, 'Parasternal uzun eksen kesiti şematiktir.')}
  <div class="cols">
    <div class="card">
      <h3>Temel inceleme</h3>
      <ul>
        <li>İki ventrikülün global boyutu ve işlevi ${K8(1266)}</li>
        <li>Perikart sıvısı ya da tamponad ${K8('1266–1267')}</li>
        <li>Ağır kapak yetmezliği ${K8(1267)}</li>
        <li>Arrest sırasında ve sonrasında resüsitasyon ${K8(1267)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>İleri inceleme</h3>
      <ul>
        <li>İşlev ve dolum basınçlarının ölçümü ${K8(1267)}</li>
        <li>Sıvı yanıtlılığı ${K8(1267)}</li>
        <li>Emboli kaynağı, endokardit, akut aort patolojisi ya da yaralanması ${K8(1267)}</li>
        <li>İntrakardiyak şant, Mİ komplikasyonları ${K8(1267)}</li>
      </ul>
    </div>
  </div>
  <p>Endokardit şüphesi, büyük damar patolojisi ya da yaralanması ve PE, temel ya da ileri uygulama sayılabilir. ${K8(1267)} <strong>TÖE’nin üstün olduğu yer</strong> endokardit veya intrakardiyak kitle, büyük damar patolojisi ve kapak disfonksiyonudur. ${K8(1266)} Ventile hastada tanısal doğruluğu daha yüksektir. ${K8(1266)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Yatak başından kanıtlar</caption>
    <thead><tr><th scope="col">Durum</th><th scope="col">Bulgu</th></tr></thead>
    <tbody>
      <tr><td>Nedeni henüz belirlenmemiş şok (110 hasta, 110 tarihsel kontrol)</td><td>Eko eşliğinde erken resüsitasyonda daha az sıvı, daha çok inotrop ve daha iyi sağkalım. ${K8(1266)} Nedensellik kanıtı değildir; ancak pozitif sıvı dengesinin mortaliteyle ilişkisi düşünüldüğünde önemlidir. ${K8(1266)}</td></tr>
      <tr><td>Kalp cerrahisi sonrası</td><td>2016 tarihli 15 çalışmalık derlemede hem yeni başlayanlar hem uzmanlar TTE ve TÖE uygulayabildi. ${K8(1268)} Bulgular sıklıkla yönetimi değiştirdi. ${K8(1268)} Hemodinamik açıdan kararsız hastalarda sürekli TÖE ile konan tanılar invaziv hemodinamik tanılardan önemli ölçüde ayrışır ve gözlemciler arasında daha uyumludur. ${K8(1268)}</td></tr>
      <tr><td>Travma</td><td>Subkostal kalp penceresi <a href="#/dersler/resus/01a">FAST</a>’ın parçasıdır. ${K8(1268)} Randomize çalışmada FoCUS grubunda daha az sıvı, ameliyathaneye daha kısa süre, daha yüksek YBÜ yatış oranı. ${K8(1268)}</td></tr>
      <tr><td>Künt ya da penetran göğüs travması</td><td>Kalp rüptürü, kontüzyona bağlı disfonksiyon, kapak yaralanması, hemoperikardiyum, aort yaralanması ${K8(1268)}</td></tr>
      <tr><td>Hipoksi</td><td>Sağdan sola intrakardiyak şant ya da plevra efüzyonunu gösterebilir; çoğu kez ${(window.YB_HAZIR || []).includes('09') ? '<a href="#/dersler/yogun/09">akciğer ultrasonuyla</a>' : 'akciğer ultrasonuyla'} birleştirilir. ${K8(1268)}</td></tr>
    </tbody></table></div>
  <p><strong>El tipi cihazlar:</strong> sınırlı eğitimli hekimler LV sistolik işlevini resmî TTE’ye göre makul doğrulukla tahmin etti. ${K8(1268)} Deneyimli yoğun bakımcıda, ventile hastalarda tanı gücü tam platform 2 boyutlu TTE’ye benzer; spektral Doppler olmaması sınırlar. ${K8(1268)}</p>
  <p><strong>Minyatür TÖE probları:</strong> ventile kritik hastada iyi tolere edilir ve yetmezliğin nedenini gösterebilir. ${K8(1268)} Görüntü kalitesi düşük olduğundan hemodinamik ölçüm daha az yapılır; yapılanlar standart TÖE ile uyumludur. ${K8(1268)} Yaygın kullanım için büyük çalışmalar gerekir. ${K8(1268)} Sepsiste strain ve ventilatörden ayrılamayan hastada eko araştırma alanlarıdır. ${K8(1268)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35b-p1">
  <h2>Part I · MTF pratiği</h2>
  <p class="intro">Her önermeyi ayrı değerlendirin: Doğru mu, Yanlış mı?</p>
  <div data-viz="mtf" data-q="kl35b-1"></div>
  <div data-viz="mtf" data-q="kl35b-2"></div>
  <div data-viz="mtf" data-q="kl35b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl35b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Ameliyatta beklenmedik hipotansiyon gelişiyor. ${K8(1259)} İnotropik resüsitasyona rağmen hemodinami kötüleşiyor. ${K8(1255)} TÖE probu elinizde. Nasıl ilerlersiniz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Odaklı inceleme:</strong> Önerilen beş kesiti sayın: ME 4 boşluk, ME AV uzun eksen, ME bikaval, TG kısa eksen, inen aort kısa eksen. ${K8(1259)} Bilgi 5 dakikadan kısa sürede alınabilir. ${K8(1259)}</li>
    <li><strong>Beş nedeni tarayın:</strong> ventrikül disfonksiyonu, hipovolemi, LVOT obstrüksiyonu, tamponad, PE. ${K8(1259)} Cerrahiye göre emboliyi ekleyin. ${K8(1259)}</li>
    <li><strong>Dolumu okuyun:</strong> EDA ve ESA küçükse hipovolemi; ESA küçük, EDA normalse distribütif şok. ${K8(1255)} Öpüşen duvarlar inotropla da oluşur. ${K8(1255)}</li>
    <li><strong>İnotropla kötüleşmeyi açıklayın:</strong> LVOT obstrüksiyonu. ${K8('1255–1256')} SAM, renkli Dopplerde türbülans, CWD’de hançer biçimli iz ve aort kapağının erken kapanmasını arayın. ${K8('1255–1256')} SAM’ın yokluğu tanıyı dışlamaz. ${K8('1255–1256')}</li>
    <li><strong>Tetikleyicileri değerlendirin:</strong> Hipovolemi, hiperkinezi ve inotrop kullanımı dinamik obstrüksiyonu tetikleyebilir. ${K8(1255)}</li>
    <li><strong>Sıvı kararını sınayın:</strong> Pasif ventilasyonda ΔIVC için spontan çaba, kor pulmonale ve intraabdominal hipertansiyonu dışlayın. ${K8(1267)} Tidal hacim ve PEEP’i dikkate alın. ${K8(1267)} ΔSVC için TÖE gerekir. ${K8(1267)}</li>
    <li><strong>Yeniden değerlendirin:</strong> ventrikül boyutunu seri izleyin; bulguyu klinikle birlikte yorumlayın. ${K8('1255, 1267')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> İki hız izini yan yana çizin: normal LVOT akımı ve orta–geç doruklu hançer. Altına aort kapağının M-mod izini ekleyin: normalde dikdörtgen, obstrüksiyonda erken kapanan. ${K8('1255–1256')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Tamponadda neden önce sağ atriyum çöker ve hangi bulgu daha özgüldür? ${K8(1256)} (2) Ventile hastada mitral akımın solunumsal değişimi tamponadı gösterir mi? ${K8(1257)} (3) McConnell bulgusu yoksa PE dışlanır mı? ${K8(1258)} (4) ΔIVC’yi PEEP 10 cmH₂O alan hastada kullanır mısınız? ${K8(1267)} (5) Karaciğer naklinde varisli hastada TÖE riskini nasıl azaltırsınız? ${K8(1259)}</div>
</section>

<section class="wrap blk ders-sec" id="kl35b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Kurtarma TÖE’si beş görüntüyle beş nedeni arar; 364 incelemelik seride ameliyat sırasında en sık hipovolemi, sonrasında RV ve LV disfonksiyonu bulunur. ${K8(1259)}</li>
    <li>EDA ve ESA birlikte küçükse hipovolemi, yalnız ESA küçükse distribütif şok düşünün. ${K8(1255)}</li>
    <li>İnotropla kötüleşen hastada SAM ve hançer biçimli CWD izini arayın. ${K8('1255–1256')}</li>
    <li>Tamponadda sağ atriyum erken, sağ ventrikül geç ama daha özgül çöker. %30/%60 solunumsal değişim ventile hastada doğrulanmamıştır. ${K8('1256–1257')}</li>
    <li>Şüpheli PE’de stabil hastaya BT anjiyografi; şokta eko. ${K8(1258)} McConnell ya da 60/60 yokluğu PE’yi dışlamaz. ${K8(1258)}</li>
    <li>Pasif ventilasyonda Dmin paydalı ΔIVC için ≥%18, septik şok serisinde ΔSVC için &gt;%36, ilk çalışmalarda ΔVmaxAo için ≥%12 bildirilmiştir. ${K8(1267)} Tidal hacim &lt;8 mL/kg veya PEEP &gt;5 cmH₂O ise ΔIVC’nin öngörüsü zayıflar. ${K8(1267)}</li>
    <li>FoCUS dar kapsamlı bir incelemedir; bir yıldan uzun kullanılmazsa beceri belirgin yıpranır. ${K8(1269)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="35b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/35a">← Perioperatif TÖE endikasyonları, kantitatif ventrikül–kapak ölçümleri ve odaklanmış kardiyak ultrason (TTE / FoCUS) pencereleri</a>
    <a href="#/dersler/klinik/36a">Sonraki: Pediatrik rejyonal anatomi, lokal anestezik farmakokinetiği (AGP, eritrosit, CYP), aditifler ve endikasyonlar →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler });

  VERI.sorular['kl35b-1'] = soru(1, 'Ani hipotansiyon gelişen erişkinde kurtarma ekokardiyografisi bulguları için:', K8('1255–1256, 1259'), [
    { t: 'Distribütif şokta tipik bulgu, diyastol sonu alanın azalması ve sistol sonu alanın normal kalmasıdır.', d: false, n: `Yanlış. Distribütif şokta diyastol sonu alan normal, sistol sonu alan azalmıştır; hipovolemide ikisi de azalır. ${K8(1255)}` },
    { t: 'Yüksek doz inotrop verilmesi sistol sonunda sol ventrikül boşluğunun silinmesine yol açabilir.', d: true, n: `Doğru. Öpüşen duvarlar hipovolemiye özgü değildir; yüksek doz inotrop ya da vazodilatörle de oluşur. ${K8(1255)}` },
    { t: 'Septik şok serisinde LVOT obstrüksiyonu olan hastaların üçte birinde SAM saptanmıştır.', d: false, n: `Yanlış. Septik şok serisinde LVOT obstrüksiyonu olanların yalnız üçte ikisinde SAM vardı. ${K8(1255)}` },
    { t: 'Dinamik LVOT obstrüksiyonunda sürekli dalga Doppler izi, orta–geç sistolde doruk yapan hançer biçimindedir.', d: true, n: `Doğru. Aort kapağının M-mod izi de erken kapanma gösterir. ${K8('1255–1256')}` },
    { t: 'Ön yükün birden düşmesi, miyokart iskemisi olmadan yeni bölgesel duvar hareket anomalisi yapabilir.', d: true, n: `Doğru. Bu nedenle yeni duvar hareket anomalisi tek başına iskemi kanıtı değildir. ${K8(1255)}` }
  ]);

  VERI.sorular['kl35b-2'] = soru(2, 'Kardiyak tamponad ve akut pulmoner embolide ekokardiyografi için:', K8('1256–1258'), [
    { t: 'Sağ atriyum kollapsı, sağ ventrikülün diyastolik kollapsından daha özgül bir tamponad bulgusudur.', d: false, n: `Yanlış. Sağ atriyum kollapsı erken ama özgül olmayan bulgudur; RV diyastolik kollapsı daha geç ve daha özgüldür. ${K8(1256)}` },
    { t: 'Mitral giriş hızında %30’dan fazla solunumsal değişim, pozitif basınçla ventile edilen hastada tamponad için doğrulanmış bir ölçüttür.', d: false, n: `Yanlış. Bu bulgular pozitif basınçlı ventilasyonda doğrulanmamıştır; tek başına da yeterli değildir. ${K8(1257)}` },
    { t: 'Önceden pulmoner hipertansiyonu olan hastada tamponada karşın sağ kalp odacıkları çökmeyebilir.', d: true, n: `Doğru. Bazalde yüksek sağ taraf basınçları kollapsı önleyebilir. ${K8(1256)}` },
    { t: 'McConnell bulgusunun olmaması akut pulmoner emboliyi dışlar.', d: false, n: `Yanlış. Bulgunun duyarlılığı düşüktür; yokluğu akut PE’yi dışlamaz. ${K8(1258)}` },
    { t: 'Hemodinamik olarak stabil ve PE’den şüphelenilen hastada önerilen ilk görüntüleme BT anjiyografidir.', d: true, n: `Doğru. Ekokardiyografi ilk tanısal değerlendirmede önerilmez; şokta BT uygun değilse rolü vardır. ${K8(1258)}` }
  ]);

  VERI.sorular['kl35b-3'] = soru(3, 'Pasif mekanik ventilasyon uygulanan hastada sıvı yanıtlılığının ekokardiyografiyle öngörülmesi için:', K8(1267), [
    { t: 'Pozitif basınçlı inspirasyonda inferior vena kava genişlerken süperior vena kava daralır.', d: true, n: `Doğru. Artan intratorasik basınç venöz dönüşü azaltıp VKİ’yi genişletir, VKS’yi ise çökertir. ${K8(1267)}` },
    { t: 'Maksimum ve minimum çap farkı minimum çapa bölündüğünde VKİ distensibilite indeksi için bildirilen eşik %18’dir.', d: true, n: `Doğru. Fark iki çapın ortalamasına bölündüğünde eşik %12’dir. ${K8(1267)}` },
    { t: 'VKİ distensibilite indeksi, 6 mL/kg tidal hacim ve 12 cmH₂O PEEP ile ventile edilen hastada sıvı yanıtını iyi öngörür.', d: false, n: `Yanlış. 8 mL/kg’ın altındaki tidal hacimde ya da 5 cmH₂O’nun üzerindeki PEEP’te öngörü zayıftır. ${K8(1267)}` },
    { t: 'Süperior vena kava kollapsibilite indeksini ölçmek için transözofageal görüntüleme gerekir.', d: true, n: `Doğru. ΔSVC, aynı hastalarda ΔIVC’den daha yüksek tanısal doğruluk göstermiştir. ${K8(1267)}` },
    { t: 'İntraabdominal hipertansiyon, VKİ distensibilite indeksinin kullanılabilirliğini sınırlar.', d: true, n: `Doğru. İndeks için intraabdominal hipertansiyon, kor pulmonale ve spontan solunum çabası bulunmamalıdır. ${K8(1267)}` }
  ]);
})();
