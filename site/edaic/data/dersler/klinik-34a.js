VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, foot = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl34a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;

  const NAV = [
    ['anemi', 'Ameliyat öncesi anemi'],
    ['es', 'Eritrosit ünitesi'],
    ['esik', 'Transfüzyon eşiği'],
    ['kayip', 'Sonraki ünite'],
    ['trombosit', 'Trombosit'],
    ['plazma', 'TDP ve kriyopresipitat'],
    ['oran', 'Bileşen oranları'],
    ['hboc', 'Sentetik taşıyıcılar'],
    ['otolog', 'Otolog bağış ve ANH'],
    ['kurtarma', 'Hücre kurtarma'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/34a'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 34 · Ders 34a · Miller ek',
    baslik: 'Hasta kan yönetimi (PBM): restriktif transfüzyon eşikleri, bileşen stratejileri ve otolog kan koruma (ANH, hücre kurtarma)',
    lede: `Hemoglobin 7,8 g/dL ise kan verecek misiniz? Yanıt yalnız bu sayıda değil, hastanın durumunda, süren kanamada ve kendi kanını ne kadar koruyabildiğinizdedir. ${K8(1595)} ${K8(1598)}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl34a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl34a-anemi">
  <h2>Kan yönetimi ameliyattan haftalar önce başlar</h2>
  <p class="intro">Hasta kan yönetimi (HKY; <em>patient blood management</em>, PBM) transfüzyonu azaltmayı, mümkünse önlemeyi hedefler. ${K8(1595)} Üç adımı birlikte planlayın. Ameliyat öncesi anemiyi düzeltin, ameliyatta kanı koruyun ve stabil hastada restriktif eşiği değerlendirin. ${K8('1597–1598')} Temel bilgiler için <a href="#/dersler/fizyoloji/72">hemostaz</a>, <a href="#/dersler/fizyoloji/73">transfüzyon</a> ve <a href="#/dersler/fizyoloji/74">anemi</a> derslerine bakın.</p>
  ${sekil('anemi', 'Ameliyata kalan süre hangi seçeneği bırakır?', `Süreyi değiştirin: 3–8 haftalık pencere demir tedavisine zaman tanır. ${K8(1597)}`, `Kemik iliği ve Hb çubuğu şematiktir; süreler ve anemi sınırları kitaptandır. ${K8(1597)}`)}
  <ul>
    <li><b>Tanım:</b> Hb kadında &lt;12 g/dL, erkekte &lt;13 g/dL. ${K8(1597)}</li>
    <li><b>Önemi:</b> Majör cerrahi hastalarının %40’a varan bölümünde bulunur. ${K8(1597)} Perioperatif mortalite ve postoperatif akut böbrek hasarı için bağımsız risk etkenidir. ${K8(1597)}</li>
    <li><b>Ne zaman bakılır?</b> Beklenen kayıp 500 mL’yi aşıyorsa Hb ideal olarak 3–8 hafta önce ölçülür. ${K8(1597)} Böylece demir tedavisine ve beslenme eksikliklerini düzeltmeye zaman kalır. ${K8(1597)}</li>
  </ul>
  <div class="cols">
    <div class="card">
      <h3>Demir</h3>
      <p>K8’in aktardığı bir karın cerrahisi çalışmasında intravenöz demir Hb’yi yükseltmiş, transfüzyonu azaltmış ve yatışı kısaltmıştır. ${K8(1597)} Yeterince uzun sürer ve tolere edilirse ağızdan tedavi de anemiyi intravenöz kadar iyi düzeltebilir. ${K8(1597)}</p>
    </div>
    <div class="card">
      <h3>Eritropoez uyarıcı ajanlar (ESA)</h3>
      <p>Darbepoetin alfa gibi ajanlar kemik iliğindeki eritrosit öncüllerini uyarır. ${K8(1597)} Son dönem böbrek hastalığında ve kemoterapi alan anemik hastalarda sık kullanılır. ${K8(1597)} Perioperatif yarar ve güvenlik kanıtı ise karışıktır. ${K8(1597)}</p>
      <p>Kalp cerrahisinden 2 gün önce tek doz eritropoietin, anemik hastalarda transfüzyonu azaltmıştır. ${K8(1597)} Çalışmanın gücü yetersizdir; hipertansiyon ve tromboz kaygısı sürer. ${K8(1597)}</p>
    </div>
    <div class="card">
      <h3>Profilaktik eritrosit</h3>
      <p>Süre darsa ameliyattan önce eritrosit verilmesi önerilmiş, ancak tartışma yaratmıştır. ${K8(1597)} Geriye dönük veriler ağır anemide bile yarar göstermez. ${K8(1597)} Bazı hastalarda bu transfüzyon komplikasyonların bağımsız öngördürücüsü olabilir. ${K8(1597)}</p>
    </div>
  </div>
  <div class="note plain"><b>Atlas notu.</b> Kitap PREVENTT çalışmasını sürüyor diye anar. ${K8(1597)} 2020’de yayımlanan sonuçlarda majör karın cerrahisi öncesi intravenöz demir, transfüzyon veya ölümden oluşan birleşik sonlanımı azaltmadı.</div>
</section>

<section class="wrap blk ders-sec" id="kl34a-es">
  <h2>Eritrosit ünitesinin içinde ve yanında ne var?</h2>
  <p class="intro">Eritrosit süspansiyonu (ES) tam kanla aynı miktarda Hb taşır, plazmasının çoğu ayrılmıştır; hematokrit (Hct) yaklaşık %60’tır. ${K8(1594)} Şiddetli kanama dışındaki endikasyonların çoğunda ES yeterlidir; plazma ve öteki bileşenler başka hastalara kalır. ${K8(1594)} Tam kan ya bulunmaz ya da yalnız travma merkezlerinde veya özel düzenlemeyle sağlanır. ${K8(1594)} Ürünlerin hazırlanması ve uyumluluk testleri <a href="#/dersler/klinik/25b">Ders 25b</a>’dedir.</p>
  ${sekil('tasiyici', 'K8’deki karışım deneyinde ne oldu?', `Sıvıyı ve sıcaklığı seçin: hipotonik ortamda eritrosit şişer ve sonunda parçalanır. ${K8(1595)}`, `Hemoliz dereceleri 1:1 karışımda 30. dakikaya aittir; hücre çizimi şematiktir. Bu deney aynı hattan uygulama protokolü değildir. ${K8(1595)}`)}
  <p>Taşıyıcı sıvı infüzyonu kolaylaştırır, ama belirleyici olan onun plazmaya göre hipotonik olup olmamasıdır. ${K8('1594–1595')} Tablo 49.6’da her iki sıcaklıkta da hemoliz veya pıhtı görülmeyen karışımlarda kullanılan sıvılar %0,9 salin, %0,45 ya da %0,9 salin içinde %5 dekstroz ve pH 7,4 Normosol-R’dir. ${K8(1595)}</p>
  <p>K8, kalsiyumun pıhtılaşmayı hızlandırabilmesi nedeniyle laktatlı Ringer’i taşıyıcı olarak önermez. ${K8(1594)} Birkaç deneysel çalışma ise onu salin kadar kabul edilebilir bulmuştur. ${K8(1594)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Paketlenmiş eritrositin ölçülen içeriği ${K8(1595)}</caption>
    <thead><tr><th scope="col">Hct</th><th scope="col">pH</th><th scope="col">pCO₂</th><th scope="col">HCO₃⁻</th><th scope="col">Na⁺</th><th scope="col">K⁺</th><th scope="col">Glikoz</th><th scope="col">Laktik asit</th></tr></thead>
    <tbody><tr><td>%57</td><td>6,79</td><td>79 mmHg</td><td>11 mmol/L</td><td>126 mmol/L</td><td>20,5 mmol/L</td><td>24 mmol/L</td><td>9,4 mmol/L</td></tr></tbody></table></div>
  <p>Asit, potasyum ve sitrat yükünün hızlı transfüzyondaki sonuçları <a href="#/dersler/klinik/25c">Ders 25c</a>’de işlenir.</p>
</section>

<section class="wrap blk ders-sec" id="kl34a-esik">
  <h2>Hangi hemoglobinde kan verilir?</h2>
  <p class="intro">Eritrosit, oksijen taşıma kapasitesini artırmak için verilir. ${K8(1595)} Belirgin anemi yoksa hacim açığı eritrosit endikasyonu değildir, çünkü kristalloid gibi sıvılarla kapatılabilir. ${K8(1595)}</p>
  ${sekil('esik', 'Hemoglobin cetveli: eşikler nerede ayrılır?', `Hb’yi kaydırın: 6’nın altında transfüzyon neredeyse her zaman, 10’un üstünde nadiren endikedir. ${K8(1598)}`, `Cetvel tek başına karar vermez; hastanın özellikleri aynı değerin anlamını değiştirir. ${K8(1598)}`)}
  <div class="cols">
    <div class="card">
      <h3>Restriktif ve liberal</h3>
      <p>Restriktif stratejide eşik 7–8 g/dL ya da daha düşük, liberal stratejide 9–10 g/dL ya da daha yüksektir. ${K8(1597)} K8, kalça kırığı cerrahisindeki FOCUS çalışmasını bu karşılaştırma bağlamında anar. ${K8(1597)} Kitapta değerlendirilen randomize çalışmaların çoğunda liberal yaklaşım yarar sağlamamıştır. ${K8(1597)} Yarar yoksa daha az transfüzyon reaksiyonu beklenen restriktif yol seçilir. ${K8(1597)}</p>
    </div>
    <div class="card">
      <h3>Yüksek riskli hasta</h3>
      <p>Yüksek riskli kalp cerrahisi ve septik şok çalışmalarında da liberal eşiğin üstünlüğü gösterilmemiştir. ${K8(1597)} Bir meta-analize göre sağlık bakımıyla ilişkili enfeksiyonları azaltabilir. ${K8(1597)} Yoğun bakımda transfüzyonun ventilatörle ilişkili pnömoni ve hastane enfeksiyonuyla bağlantısı öne sürülmüştür, ancak karıştırıcı etken çoktur. ${K8(1597)}</p>
    </div>
  </div>
  <h3>ASA 2015’in beş önerisi</h3>
  <ol>
    <li>Transfüzyon Hb &gt;10 g/dL iken nadiren, &lt;6 g/dL iken neredeyse her zaman endikedir; akut anemide bu daha da belirgindir. ${K8(1598)}</li>
    <li>Transfüzyonu ve zararlarını azaltmak için restriktif strateji (Hb &lt;8 g/dL) kullanılır. ${K8(1598)}</li>
    <li>Hasta başı testleri içeren multimodal protokol ve algoritmalar izlenir. ${K8(1598)}</li>
    <li>Fizyolojik ve cerrahi etkenleri yok sayıp herkese tek Hb tetikleyicisi uygulayan yaklaşım önerilmez. ${K8(1598)}</li>
    <li>Uygunsa kan geri kazanımı, akut normovolemik hemodilüsyon, istemli hipotansiyon ve ilaçla kan kaybını azaltma yararlı olabilir. ${K8(1598)}</li>
  </ol>
  <h3>Sayının söylemedikleri</h3>
  <ul>
    <li>1988 NIH uzlaşısı sağlıklı hastada 10 g/dL üstünü nadiren, akut anemide 7 g/dL altını sıklıkla transfüzyon gerektiren düzey saydı. ${K8(1595)} Kronik anemili hasta (ör. böbrek yetmezliği) 6–7 g/dL’den düşüğü tolere edebilir. ${K8(1595)}</li>
    <li>Normovolemik anemide kalp debisi artışı oksijen sunumunu ancak sınırlı artırır. ${K8(1595)} Hb 5,9 g/dL’de splanknik ve preportal oksijen iletimi ve tüketimi yetersiz bulunmuştur. ${K8(1595)}</li>
    <li>Akut kanamanın başında hacim henüz yerine konup kan seyrelmediği için Hb yalnız hafifçe düşer. ${K8(1598)}</li>
    <li>Oksijen içeriği artırıldığında tüketimdeki artış ve oksijen ekstraksiyon oranı gösterge olarak denenmiştir. ${K8(1595)} Ekstraksiyon oranı invaziv izlem ister ve sonuçları belirgin değiştirmemiştir. ${K8(1595)} Yarar görecek hastayı tutarlı biçimde öngören tek ölçü yoktur. ${K8(1595)}</li>
    <li>Son karar kardiyovasküler durum, yaş, beklenen kayıp, arteriyel oksijenasyon, mikst venöz oksijen basıncı, kalp debisi ve kan hacmine dayanır. ${K8(1595)}</li>
  </ul>
  <p>K8, sağlıklı gençle ağır kardiyovasküler hastalığı olan yaşlının eşiklerini ayırmayı önerir. ${K8('1597–1598')} Kitap yayımlandığında bu yaklaşım ileriye dönük randomize çalışmayla kanıtlanmamıştı. ${K8('1597–1598')} Ayrıca restriktif–liberal tartışması stabil, kanamayan hastanın <em>ilk</em> ünitesini konu alır. ${K8(1598)} Aktif kanayan, özellikle kardiyovasküler hastalığı olan hasta muhtemelen daha liberal yönetilmelidir. ${K8(1598)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap genel olarak 7–8 g/dL veya daha düşük eşikleri tanımlar. ${K8(1597)} AABB 2023’e göre hemodinamik olarak stabil yatan erişkinde Hb &lt;7 g/dL iken transfüzyon değerlendirilir (kalp cerrahisinde 7,5, ortopedik cerrahide veya bilinen kardiyovasküler hastalıkta 8 g/dL seçilebilir).</div>
</section>

<section class="wrap blk ders-sec" id="kl34a-kayip">
  <h2>Sonraki üniteden önce yeniden değerlendirin</h2>
  <p class="intro">İlk ünite bittiğinde ikincisi kendiliğinden endike olmaz. ${K8(1595)} Hasta beş bilgiyle yeniden değerlendirilir: vital bulgular ve seyri, ölçülen ve beklenen kan kaybı, verilen sıvı miktarı, Hb ve cerrahın kaygıları. ${K8('1595–1596')}</p>
  ${sekil('kayip', 'Kan kaybı yüzdesi artarken hasta nasıl değişir?', `Kaybı artırın: Amerikan Cerrahlar Koleji sınıflamasında III ve IV. sınıfta kan basıncı düşer, kristalloide kan eklenebilir. ${K8(1596)}`, `Damar dolumu ve monitör şematiktir. Hacim hesabı 5 L kan hacmi varsayar. Ortak sınırlar %15 ve %30 sırasıyla I ve II. sınıfa atanmıştır. ${K8(1596)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Akut hemoraji sınıflaması (Amerikan Cerrahlar Koleji) ${K8(1596)}</caption>
    <thead><tr><th scope="col">Bulgu</th><th scope="col">Sınıf I</th><th scope="col">Sınıf II</th><th scope="col">Sınıf III</th><th scope="col">Sınıf IV</th></tr></thead>
    <tbody>
      <tr><th scope="row">Kayıp (mL)</th><td>750</td><td>750–1500</td><td>1500–2000</td><td>≥2000</td></tr>
      <tr><th scope="row">Kan hacmi (%)</th><td>15</td><td>15–30</td><td>30–40</td><td>≥40</td></tr>
      <tr><th scope="row">Nabız (/dk)</th><td>100</td><td>100</td><td>120</td><td>≥140</td></tr>
      <tr><th scope="row">Kan basıncı</th><td>Normal</td><td>Normal</td><td>Azalmış</td><td>Azalmış</td></tr>
      <tr><th scope="row">Nabız basıncı</th><td>Normal veya artmış</td><td>Azalmış</td><td>Azalmış</td><td>Azalmış</td></tr>
      <tr><th scope="row">Kapiller dolum testi</th><td>Normal</td><td>Pozitif</td><td>Pozitif</td><td>Pozitif</td></tr>
      <tr><th scope="row">Solunum (/dk)</th><td>14–20</td><td>20–30</td><td>30–40</td><td>35</td></tr>
      <tr><th scope="row">İdrar (mL/sa)</th><td>30</td><td>20–30</td><td>5–10</td><td>Önemsiz</td></tr>
      <tr><th scope="row">Bilinç</th><td>Biraz endişeli</td><td>Hafif endişeli</td><td>Endişeli, şaşkın</td><td>Şaşkın, letarjik</td></tr>
      <tr><th scope="row">Sıvı (3:1 kuralı)</th><td>Kristalloid</td><td>Kristalloid</td><td>Kristalloid ± kan</td><td>Kristalloid ± kan</td></tr>
    </tbody></table></div>
  <p>Baskıda bazı tek değerlerde (100, 120, 30, 35) karşılaştırma işareti yoktur. ${K8(1596)} Bu sayılar kesin klinik eşik olarak yorumlanamaz. ${K8(1596)} Sınıflamanın travmadaki kullanımı <a href="#/dersler/resus/01a">Resüsitasyon 01a</a>’dadır.</p>
  <h3>Kayıp gözle ölçülemez</h3>
  <p>Standart yol, gözlemi kuru ve kanlı gazlı bezlerin ağırlık farkıyla birleştirmektir. ${K8(1596)} Omurga cerrahisinde anesteziyologlar kaybı %40’a kadar fazla tahmin etmiştir. ${K8(1596)} Optik tarayıcılar gravimetrik hesaba göre düşük bulur; altın standart yoktur. ${K8(1596)}</p>
  <p>İnsizyon öncesi tahmin ise ters yönde yanılabilir. ${K8(1596)} Orta ve büyük cerrahilerin %10’unda cerrah ve anesteziyologlar 500 mL’yi aşan kaybı olduğundan az tahmin etmiştir. ${K8(1596)} Bu durum damar yolu ve sıvı hazırlığını yetersiz bırakabilir. ${K8(1596)} Dünya Sağlık Örgütü yaklaşımında büyük kanama olasılığı indüksiyondan önce düşünülür. ${K8(1596)}</p>
  ${sekil('sphb', 'Sürekli hemoglobin: sayıya mı, eğilime mi bakarsınız?', `SpHb 11’den hızla 9,5 g/dL’ye iniyorsa sayı tek başına kabul edilebilir görünse de nedeni araştırın. ${K8(1597)}`, `Eğri, hata sıklığı ve ±1,5 g/dL bandı örnektir. ${K8(1596)} Bildirilen 1,0–1,5 g/dL uyum kesin hata sınırı değildir. ${K8(1596)}`)}
  <div class="cols">
    <div class="card">
      <h3>SpHb (parmaktan, sürekli)</h3>
      <ul>
        <li>Laboratuvar Hb’siyle 1,0–1,5 g/dL içinde uyumludur, ama hatalı değer nadir değildir. ${K8(1596)}</li>
        <li>Hb orta–ciddi düşükse ya da hasta aktif resüsite ediliyorsa performansı bozulur. ${K8(1596)}</li>
        <li>Doğruluk parmak akımına ve sıcaklığına bağlıdır; perfüzyon indeksi (Pİ) %4–5’in üstündeyse artar. ${K8(1596)}</li>
        <li>Bupivakainle dijital blok doğru değer sayısını birkaç saat artırmıştır. ${K8(1596)} Parmağı ısıtmanın da yararı beklenir, ancak özel olarak çalışılmamıştır. ${K8(1596)}</li>
        <li>Değer aniden 1–2 g/dL değişirse neden aranır. ${K8(1597)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Hasta başı kan testi</h3>
      <p>HemoCue 5 dakikadan kısa sürede sonuç verir; uygulayan eğitimliyse çok doğrudur. ${K8(1597)} RapidLab ve i-STAT ile karşılaştırıldığında yöntemler arası güvenilirlik olumludur. ${K8(1597)}</p>
      <p>Aralıklı Hb ölçümünü yorumlarken sıvı kaymalarını, intravenöz infüzyonları ve transfüzyonun kendisini hesaba katın. ${K8(1596)}</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl34a-trombosit">
  <h2>Trombosit: sayı, işlev ve kanama birlikte</h2>
  <p class="intro">Aynı trombosit sayısı kemoterapi alan hastada yeterli, beyin ameliyatında yetersiz olabilir. ${K8(1599)}</p>
  ${sekil('trombosit', 'Sayı düştükçe kanayan hasta oranı', `Tablo 49.10’da 100.000/mm³ üzerinde 21 hastada kanama görülmedi. ${K8(1599)} 50.000/mm³ altında 5 hastanın tümü kanadı. ${K8(1599)}`, `Oranlar tablodaki hasta sayılarından hesaplanmıştır (0/21, 3/14, 7/11, 5/5); gruplar küçüktür. ${K8(1599)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Durum ve trombosit sayısı</caption>
    <thead><tr><th scope="col">Durum</th><th scope="col">K8’de sayı (×10⁹/L)</th><th scope="col">Yaklaşım</th></tr></thead>
    <tbody>
      <tr><td>Cerrahi/obstetrik profilaksi</td><td>&gt;100</td><td>Nadiren endike ${K8(1599)}</td></tr>
      <tr><td>Cerrahi/obstetrik profilaksi</td><td>50–100</td><td>Kanama riskine göre ${K8(1599)}</td></tr>
      <tr><td>Cerrahi/obstetrik profilaksi</td><td>&lt;50</td><td>Genellikle endike ${K8(1599)}</td></tr>
      <tr><td>Nöroşirürji</td><td>100</td><td>Hedeflenebilir ${K8(1599)}</td></tr>
      <tr><td>Kemik iliği biyopsisi, lomber ponksiyon</td><td>20–30</td><td>K8’deki hedef aralık ${K8(1599)}</td></tr>
      <tr><td>Kemoterapi (profilaksi)</td><td>10</td><td>Yeterli olabilir ${K8(1599)}</td></tr>
      <tr><td>Klinik kanama + ağır trombositopeni</td><td>&lt;20</td><td>Genellikle transfüzyon gerekir ${K8(1599)}</td></tr>
    </tbody></table></div>
  <p>Kanama olmadan çok düşük sayılar görülebilir. ${K8(1599)} Profilaksi kararı hastanın durumuna ve planlanan girişime bağlıdır. ${K8(1599)} Girişim eşikleri kuruma göre değişir. ${K8(1599)} Nöroaksiyel blokta antitrombotik kuralları <a href="#/dersler/klinik/22b">Ders 22b</a>’dedir.</p>
  <h3>ASA 2015’in öteki trombosit önerileri</h3>
  <ul>
    <li>Masif transfüzyon dışında sayı izlenir; olanak varsa işlev de ölçülür. ${K8(1599)}</li>
    <li>Aşırı kanamada ya da işlev bozukluğu kuşkusunda desmopressin düşünülür. ${K8(1599)}</li>
    <li>Sayı yeterliyken bile bilinen veya kuşkulu işlev bozukluğunda transfüzyon endike olabilir: kardiyopulmoner baypas (KPB), kanama, yakın zamanda antiplatelet kullanımı, konjenital bozukluk. ${K8(1599)}</li>
  </ul>
  <div class="card">
    <h3>PATCH: antiplatelet alan intraserebral kanama</h3>
    <p>Trombosit transfüzyonu, standart tedaviye göre 3. ayda ölüm ya da bağımlılık riskini ve yatışta ciddi advers olayı <b>artırdı</b>. ${K8(1599)} Glasgow Koma Skalası &lt;8 olanlar ve ilk 24 saatte cerrahi olasılığı bulunanlar çalışma dışıydı. ${K8(1599)} Yazarların sonucu: aktif kanama yoksa bu hastalarda endikasyon yoktur. ${K8(1599)}</p>
  </div>
  <h3>Üründe ne var, ne beklenir?</h3>
  <ul>
    <li><b>Kaynak:</b> 4–6 tam kan bağışının havuzu ya da tek donörden aferez. ${K8(1598)}</li>
    <li><b>Yanıt:</b> 70 kg erişkinde ideal koşulda tam kandan hazırlanan tek bir konsantre 1. saatte sayıyı 7–10 ×10⁹/L artırır; 100 ×10⁹/L artış için K8 yaklaşık on tekli ünite örneği verir. ${K8(1599)}</li>
    <li><b>Yanıtı azaltanlar:</b> Splenomegali, önceden duyarlanma, ateş, sepsis, aktif kanama. ${K8(1599)}</li>
    <li><b>Uyum:</b> Olanak varsa ABO uyumlu verilir, uyumsuzu da yeterli hemostaz sağlar. ${K8(1599)} Sınıf I HLA ve ABO antikorları trombositi yıkabilir; yine de çoğu hastada antijene göre seçim yapılmaz. ${K8(1599)}</li>
    <li><b>Eşleştirme neden zor?</b> Trombositler kümeleştiği için aglütinasyon testi kullanılamaz. ${K8(1599)} Zarlarında zaten immünoglobulin bulunması antikor birikimini saptamayı güçleştirir. ${K8(1599)}</li>
    <li><b>Özel ürünler:</b> Lökositten arındırılmış ve ultraviyole ışınlanmış konsantreler önerilmiştir. ${K8(1599)}</li>
  </ul>
  <h3>Oda sıcaklığının bedeli: bakteri</h3>
  <p>Trombosit oda sıcaklığında, sürekli ve nazikçe karıştırılarak saklanır. ${K8(1598)} K8’de bu sıcaklıkta saklanan ve rutin bakteri testi yapılan tek kan ürünü olarak tanımlanır. ${K8(1599)} Transfüzyondan sonraki 6 saat içinde ateş çıkarsa trombosit kaynaklı sepsis düşünün. ${K8(1599)}</p>
  <p>Aktif izlemde yaklaşık 2500 ünitede bir kontaminasyon bulunmuş, bu ürünleri alanların %25’inde septik reaksiyon gelişmiştir. ${K8('1598–1599')} Önceki bildirim sıklığı 100.000’de 1’di. ${K8('1598–1599')} Havuz ürününü 4 yerine 5 gün saklamak sepsisi 5 kat artırmıştır. ${K8(1598)}</p>
  <p>Raf ömrü bu nedenle 1984–1986’daki 7 günden 5 güne indirildi. ${K8(1598)} Klinik kullanıma kalan süre 1984–1986’da 6–7 gün, 1986–1999 ve 1999–2004 dönemlerinde 3 gün, 2004 sonrasında 2,5–3 gündür. ${K8(1598)} Metin ise karıştırılan ürünün 7 güne kadar kullanılabildiğini yazar. ${K8(1598)}</p>
  <details class="acc"><summary>ABD’de transfüzyonla ilişkili ölümler (FDA)</summary>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th scope="col">Neden</th><th scope="col">2012–2015: sayı (%)</th><th scope="col">2016: sayı (%)</th></tr></thead>
      <tbody>
        <tr><td>TRALI</td><td>56 (39)</td><td>8 (19)</td></tr>
        <tr><td>TACO</td><td>37 (26)</td><td>19 (44)</td></tr>
        <tr><td>Hemolitik, ABO dışı</td><td>18 (13)</td><td>1 (2)</td></tr>
        <tr><td>Kontaminasyon</td><td>14 (10)</td><td>5 (12)</td></tr>
        <tr><td>Hemolitik, ABO</td><td>10 (7)</td><td>4 (9)</td></tr>
        <tr><td>Anafilaksi</td><td>6 (4)</td><td>5 (12)</td></tr>
        <tr><td>Hipotansif reaksiyon</td><td>2 (1)</td><td>1 (2)</td></tr>
      </tbody></table></div>
    <p>${K8(1598)} Mekanizma ve tedavi: <a href="#/dersler/klinik/25c">Ders 25c</a>.</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="kl34a-plazma">
  <h2>TDP ve kriyopresipitat: faktör mü, fibrinojen mi eksik?</h2>
  <p class="intro">Taze donmuş plazma (TDP) geniş bir faktör karışımıdır; kriyopresipitat onun çözülmesiyle ayrılan, birkaç proteinden zengin çökeltidir. ${K8('1599–1600')}</p>
  ${sekil('plazma', 'Plazmadan kriyopresipitata', `Ürünü seçin: PF24’te faktör VIII yaklaşık %25 azalır, kriyopresipitatta fibrinojen, vWF, faktör VIII ve XIII yoğunlaşır. ${K8('1599–1600')}`, `Tanecik sayıları ve faktör V düzeyi şematiktir. Saat 24 saatliktir. ${K8('1599–1600')}`)}
  <p>Plazma toplandıktan sonra 8 saat ya da 24 saat içinde (PF24) dondurulur. ${K8(1599)} PF24’te faktör V hafif, faktör VIII yaklaşık %25 azalır. ${K8(1599)} Eritilmiş plazma 1–6 °C’de 5 gün saklanabilir. ${K8(1599)}</p>
  <div class="cols">
    <div class="card">
      <h3>TDP: K8’de aktarılan ASA 2015</h3>
      <ol>
        <li>Olanak varsa önce pıhtılaşma testi yapılır. ${K8(1600)}</li>
        <li>Heparin yokken INR &gt;2 ise koagülopatiyi düzeltmek için verilir. ${K8(1600)}</li>
        <li>Bir kan hacminden (yaklaşık 70 mL/kg) fazla transfüzyonda test hızla yapılamıyorsa faktör eksikliğine bağlı koagülopatiyi düzeltmek için kullanılır. ${K8(1600)}</li>
        <li>Özgül bileşen yoksa, kanama veya yaygın damar içi pıhtılaşmadaki (DİK) bilinen faktör eksikliğini kapatır. ${K8(1600)}</li>
        <li>Şiddetli kanamada protrombin kompleksi konsantresi yoksa varfarinin etkisini geri çevirmek için kullanılır. ${K8(1600)}</li>
      </ol>
    </div>
    <div class="card">
      <h3>Kriyopresipitat: K8’de aktarılan ASA 2015</h3>
      <p>Obstetrik dışı hastada fibrinojen &gt;150 mg/dL iken nadiren endikedir. ${K8(1600)} K8’de sayılan durumlar:</p>
      <ol>
        <li>Fibrinojen aktivite testi fibrinolizi düşündürüyorsa ${K8(1600)}</li>
        <li>Aşırı kanamada fibrinojen 80–100 mg/dL’nin altındaysa ${K8(1600)}</li>
        <li>Obstetrik aşırı kanamada fibrinojen &gt;150 mg/dL olsa bile ${K8(1600)}</li>
        <li>Masif transfüzyonda fibrinojen zamanında ölçülemiyorsa ${K8(1600)}</li>
        <li>Konjenital fibrinojen eksikliğinde, olanak varsa hematoloğa danışarak ${K8(1600)}</li>
        <li>Kanayan von Willebrand tip 1 ve 2A’da, desmopressin ya da vWF/faktör VIII konsantresine yanıt yoksa veya konsantre bulunmuyorsa ${K8(1600)}</li>
        <li>Kanayan tip 2B, 2M, 2N ve 3’te, vWF/faktör VIII konsantresine yanıt yoksa veya konsantre bulunmuyorsa ${K8(1600)}</li>
      </ol>
    </div>
  </div>
  <p>Karaciğer hastalığında testlerin yorumu için <a href="#/dersler/klinik/13a">Ders 13a</a>’ya bakın. Von Willebrand tiplerinin ayrımı <a href="#/dersler/klinik/33b">Ders 33b</a>’dedir. TDP akut kanamada hacmi artırır, fakat salt hacim için daha güvenli ve eşit derecede yeterli seçenekler vardır. TRALI, TACO ve alerjik ya da anafilaktik reaksiyon riski taşır. ${K8(1600)}</p>
  <h3>Kateter öncesi profilaktik TDP gerekir mi?</h3>
  <p>Birleşik Krallık’ta 29 yoğun bakımdaki 1923 hastada TDP, kronik karaciğer hastalığı ve bozuk testlerle birlikte sıklaşmış, yalnız protrombin zamanının şiddetiyle açıklanamamıştır. ${K8(1600)} INR 1,5–3 olan kritik hastalarda yapılan randomize çalışmada kanama farkı çıkmamıştır. ${K8(1600)} Çalışma yavaş alım nedeniyle erken durmuş ve gücü yetersiz kalmış olabilir. ${K8(1600)} TDP alanların yalnız %54’ünde INR 1,5’in altına inmiştir. ${K8(1600)} Yanıt hâlâ net değildir. ${K8(1600)}</p>
  <h3>Kriyopresipitatı verirken</h3>
  <ul>
    <li><b>İçerik:</b> Faktör VIII:C, von Willebrand faktörü, fibrinojen, faktör XIII ve fibronektin; öteki plazma proteinleri eser miktardadır. ${K8(1600)} Fibronektin, yabancı madde ve bakterilerin retiküloendotelyal temizlenmesine katılabilir. ${K8(1600)}</li>
    <li><b>Uygulama:</b> Filtreden ve hızlı verilir: en az 200 mL/sa, çözüldükten sonraki 6 saat içinde biter. ${K8(1600)}</li>
    <li><b>Uyum:</b> Sıklıkla ABO uyumlu seçilir, ancak antikor içeriği çok düşük olduğundan bu muhtemelen çok önemli değildir. ${K8(1600)} Rh-pozitif donörün eritrosit parçaları Rh-negatif alıcıyı duyarlılaştırabilir. ${K8(1600)}</li>
    <li><b>Fibrin yapıştırıcısı:</b> Kriyopresipitata benzer hazırlanır, trombinle birlikte cerrahi alana sürülür; klinik etkinliğini kanıtlamak zordur. ${K8(1600)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34a-oran">
  <h2>Masif kanamada oran: 1:1:1 mi, 1:1:2 mi?</h2>
  <p class="intro">Tam kanda plazma zaten vardı; belirgin trombositopeni de genellikle 15–20 üniteden sonra gelişirdi. ${K8(1600)} 1970’lerde bileşen tedavisine, dolayısıyla ES’ye geçilince travmada koagülopati arttı ve sabit oran fikri doğdu. ${K8('1600–1601')}</p>
  ${sekil('oran', 'Torbaları orana göre asın', `1:1:2’de iki eritrosit ünitesine bir plazma ünitesi ve bir aferez trombosit ünitesinin altıda biri düşer. ${K8(1601)}`, `Altı torbalık havuz ya da bir aferez ünitesi altı trombosit payı sayılır. ${K8(1601)} Oran plazma:trombosit:eritrosit sırasıyla okunur. ${K8(1601)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Kanıt nereden nereye geldi?</caption>
    <thead><tr><th scope="col">Çalışma</th><th scope="col">Bulgu</th></tr></thead>
    <tbody>
      <tr><td>Holcomb ve ark.</td><td>Masif transfüzyonda yüksek trombosit oranı daha iyi sağkalımla ilişkili ${K8(1601)}</td></tr>
      <tr><td>Kornblith</td><td>1:1:1, 1:1:2’ye göre laboratuvarda daha hemostatik: faktör II, V, VII, VIII, IX, X, antitrombin III, protein C ve fibrinojen daha yüksek ${K8(1601)}</td></tr>
      <tr><td>PROMMTT, 10 travma merkezi</td><td>İlk 24 saatte en az 3 ünite alanlarda erken yüksek plazma ve trombosit oranı düşük mortaliteyle ilişkili; 24 saati atlatanlarda 30. gün ölümüyle ilişki yok ${K8(1601)}</td></tr>
      <tr><td>Benzer yaralanma skorlu gruplar</td><td>Sağkalım yararı yalnız yüksek plazma/eritrosit oranında; 1:1’in 1:2’ye ek morbidite yararı yok ${K8(1601)}</td></tr>
      <tr><td>PROPPR, randomize</td><td>1:1:1 ile 1:1:2 arasında 24 saat ve 30 gün mortalitesinde anlamlı fark yok ${K8(1601)}</td></tr>
    </tbody></table></div>
  <p>Bazı travma merkezleri çözülmüş plazmayı hazır tutar. ${K8(1600)} Ağır travmada eritrosit ve plazma alan hastaların bir grubuna ek olarak 4 ünite çözülmüş plazma verildi. ${K8(1600)} Bu grupta toplam ürün kullanımı ve 30 günlük ölüm azalmıştır. ${K8(1600)} Hava yoluyla nakilde verilen 2 ünite TDP’nin sağkalım eğrisi de standart bakımdan 3. saatte ayrılmış ve 30 güne dek bu yaklaşımı desteklemiştir. ${K8(1600)}</p>
  <p>K8, yüksek oranlı plazma ve trombosit kullanımının yararını masif transfüzyon koagülopatisiyle sınırlar. ${K8(1601)} Öteki hastalarda akut solunum sıkıntısı sendromu ve organ işlev bozukluğuyla ilişkilendirilmiştir. ${K8(1601)} Postpartum kanamada yüksek TDP/ES oranı, ileri girişim gereksinimiyle birlikte görülmüştür. ${K8(1601)} Algoritma <a href="#/dersler/klinik/34b">Ders 34b</a>’de, testle yönlendirme ve faktör konsantreleri Ders 34c’nin konusudur.</p>
</section>

<section class="wrap blk ders-sec" id="kl34a-hboc">
  <h2>Sentetik oksijen taşıyıcılar neden rafta yok?</h2>
  <p class="intro">Tablo 49.11’de çapraz karşılaştırma istemeyen, virüs bulaştırmayan ve oda sıcaklığında 1–3 yıl saklanan bir ürün çekicidir. ${K8(1601)} Tablodaki allojenik eritrositin raf ömrü soğukta 42 gündür. ${K8(1601)} Sentetik taşıyıcının oksijen sunumu hızlı ve tutarlı, eritrositinki 2,3-DPG’ye bağımlıdır. ${K8(1601)} Sentetik ürünün etkisi ise 60–90 gün değil, 1–3 gün sürer. ${K8(1601)}</p>
  ${sekil('hboc', 'Üç taşıyıcı oksijeni nasıl bağlar?', `P50’si 43 mmHg olan sığır hemoglobini oksijeni insan hemoglobininden (26 mmHg) daha kolay bırakır. ${K8(1602)}`, `Eğriler ve PFC doğrusunun eğimi şematiktir; P50 değerleri ve Fluosol-DA’nın 300 mmHg sınırı kitaptandır. ${K8('1601–1602')}`)}
  <ul>
    <li><b>Perflorokimyasallar (PFC)</b> oksijeni doğrusal bağlar. ${K8(1601)} Fluosol-DA koroner girişimlerde onaylanmıştı. ${K8(1601)} Yalnız PaO₂ 300 mmHg’nin üstünde yararlı olduğundan az kullanıldı ve 1994’te çekildi. ${K8(1601)} Perflorooktil bromür 3–4 kat fazla oksijen taşır, ömrü daha uzundur, ama kitap yayımlandığında piyasada değildi. ${K8(1601)}</li>
    <li><b>Hemoglobin temelli taşıyıcılar (HBOC)</b> insan, hayvan ya da rekombinant hemoglobinden yapılır. ${K8(1601)} Nefrotoksisiteyi önlemek için stroma temizlenir. ${K8(1601)} Afiniteyi azaltmak ve kısa damar içi ömrü uzatmak için çapraz bağlama, piridoksilasyon, polimerizasyon, konjugasyon ya da enkapsülasyon uygulanır. ${K8(1601)}</li>
    <li><b>Sorun:</b> Stromasız hemoglobin nitrik oksidi (NO) tutar ve şiddetli arteriyoler vazokonstriksiyon yapar. ${K8(1601)} Rekombinant rHb 2.0 bunu azaltsa da sorun çözülmüş değildir. ${K8(1601)}</li>
    <li><b>Sonuç:</b> 16 çalışma ve 3711 hastalık meta-analizde beş ürün incelendi; miyokart enfarktüsü ve ölüm bütün teknolojilerde arttı; başyazı ölüm artışını %30, enfarktüsü üç kat olarak verdi. ${K8('1601–1602')}</li>
    <li><b>K8’deki kullanım alanı:</b> Genişletilmiş erişimle, eritrosit verilemeyen hastada ya da stabilizasyona köprü olarak düşünülür. ${K8(1602)} HBOC-201 eritrositi reddeden veya uyumlu kanı bulunamayan orak hücre krizinde, sığır pegile karboksihemoglobini (Sanguinate) kanayan bir Yehova Şahidi’nde bildirilmiştir. ${K8(1602)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34a-otolog">
  <h2>Hastanın kendi kanı: ön bağış mı, hemodilüsyon mu?</h2>
  <p class="intro">Otolog transfüzyonun üç yolu vardır: preoperatif bağış (PAD), akut normovolemik hemodilüsyon (ANH) ve hücre kurtarma. ${K8(1602)} Nadir fenotipi ya da alloantikoru olan hastada da çözüm olabilir. ${K8(1602)} Temel ilkeler <a href="#/dersler/klinik/25c">Ders 25c</a>’dedir; burada seçimi değiştiren ayrıntılar var.</p>
  <h3>Preoperatif bağış neden geriledi?</h3>
  <p>Allojenik kanın enfeksiyon riski düştükçe PAD’nin güvenlik üstünlüğü küçüldü. ${K8(1602)} Çoğu bağışçıda Hb 11 g/dL’nin altında olmamalıdır. ${K8(1602)} Bağışlar birer hafta arayla yapılır, son bağışla ameliyat arasında en az 72 saat bırakılır. ${K8(1602)} Bu süre hacim restorasyonuna ve ürünün test edilip hazırlanmasına ayrılır. ${K8(1602)}</p>
  <ul>
    <li>72 saatte hacim yerine gelir, eritrosit kütlesi gelmez: %80’inin geri kazanılması 25–168 gün alır. ${K8(1602)}</li>
    <li>Hasta ameliyata ortalama 1,1 g/dL daha düşük Hb ile girer. ${K8(1602)}</li>
    <li>Allojenik kan alma mutlak riski %44 azalır, herhangi bir kaynaktan kan alma riski %24 <b>artar</b>. ${K8(1602)}</li>
    <li>Otolog donörlerde bağış sonrası hastaneye yatış riski, allojenik donörlerdekinin yaklaşık 12 katıdır. ${K8(1602)} Ölçütler daha gevşektir; otolog donörlerin %15’i allojenik bağış ölçütlerini karşılamamıştır. ${K8(1602)}</li>
  </ul>
  <div class="card">
    <h3>Otolog bağış programı kontrendikasyonları</h3>
    <ul>
      <li>Enfeksiyon kanıtı ve bakteriyemi riski ${K8(1602)}</li>
      <li>Aort darlığını düzeltecek planlı cerrahi ${K8(1602)}</li>
      <li>Kararsız anjina, ileri derece sol ana koroner hastalığı ${K8(1602)}</li>
      <li>Yakın zamanda miyokart enfarktüsü veya serebrovasküler olay (Kutu 49.2’de altı aylık sürenin yönü belirsiz) ${K8(1602)}</li>
      <li>Siyanotik kalp hastalığı, kontrolsüz hipertansiyon ${K8(1602)}</li>
      <li>Aktif nöbet bozukluğu ${K8(1602)}</li>
    </ul>
  </div>
  <h3>ANH: daha seyreltik kan kaybetmek</h3>
  <p>Önemli kanama başlamadan tam kan alınır, hacim eşzamanlı yerine konur. ${K8(1602)} Sonra kaybedilen her mililitrede daha az eritrosit bulunur; yararın özü budur. ${K8(1602)}</p>
  ${sekil('anhakis', 'Kanı alın, hacmi koruyun, ters sırayla verin', `Alınan her 1 mL kan için 3 mL kristalloid ya da 1 mL kolloid verin. ${K8(1602)}`, `Torba sayısı, hücre yoğunluğu ve renk koyuluğu şematiktir. ${K8(1602)}`)}
  <ul>
    <li><b>Saklama:</b> Sitratlı torbada, ameliyathanede oda sıcaklığında 8 saat ya da 4 °C’de 24 saat. ${K8(1602)}</li>
    <li><b>Geri verme:</b> Majör kanama durunca veya klinik olarak uygun olduğunda, toplama sırasının tersiyle. ${K8(1602)} İlk alınan torba Hb, trombosit ve faktörden en zengindir, bu yüzden sona kalır. ${K8(1602)}</li>
    <li><b>Çalkalama:</b> Bazıları önerse de gerektiren resmî öneri yoktur; tromboelastografide fark bulunmamıştır. ${K8(1602)}</li>
  </ul>
  <div class="card">
    <h3>ANH için uygun hasta</h3>
    <ul>
      <li>Transfüzyon olasılığı %10’un üstünde (cerrahi kan istem çizelgesine göre çapraz karşılaştırma gereken işlem) ${K8(1603)}</li>
      <li>Preoperatif Hb en az 12 g/dL ${K8(1603)}</li>
      <li>Klinik olarak önemli koroner, pulmoner, renal veya karaciğer hastalığı yok ${K8(1603)}</li>
      <li>Şiddetli hipertansiyon yok ${K8(1603)}</li>
      <li>Enfeksiyon ve bakteriyemi riski yok ${K8(1603)}</li>
    </ul>
    <p>Karar vital bulgular, Hct, kan hacmi, beklenen kayıp ve transfüzyon riskiyle verilir. ${K8(1603)}</p>
  </div>
  ${sekil('anhkazanc', 'Kan kaybı büyüdükçe kazanç da büyür', `100 kg’lık hastada 1500 mL hemodilüsyondan sonra 2600 mL kayıpta korunan eritrosit hacmi 215 mL’dir. ${K8(1603)}`, `Üç adet 500 mL’lik torba alınır. ${K8(1603)} Kesikli çizgi ANH yapılmasaydı beklenen kaybı gösterir. ${K8(1603)} Ara değerler yaklaşıktır. ${K8(1603)}`)}
  <p>Kan hacminin %15’inden azı alınırsa yalnız 100 mL eritrosit, yani yarım ünite ES korunur. ${K8('1602–1603')} Dilüsyon sonrası Hct %28 hedeflenip 2600 mL kaybedildiğinde kazanç 215 mL’ye çıkar. ${K8(1603)} Geriye dönük veriler hafif ANH’nin bile yararlı olabileceğini düşündürür. ${K8(1603)}</p>
  <ul>
    <li>Kalça protezi, karaciğer rezeksiyonu ve damar cerrahisinde randomize çalışmalar transfüzyonun azaldığını göstermiştir. ${K8(1603)}</li>
    <li>K8’in aktardığı 29 randomize kalp cerrahisi çalışmasında (1252 ANH, 1187 kontrol) daha az hasta kan almış, ameliyat sonrası kayıp 450’den 388 mL’ye inmiştir. ${K8(1603)} Daha geniş bir meta-analiz benzer sonuç bulmuş, ancak heterojenlik ve olası önyargı nedeniyle eleştirilmiştir. ${K8(1603)}</li>
    <li>Alınan tam kan trombosit ve plazmayı da korur, öteki bileşen gereksinimini azaltabilir. ${K8(1603)} Kalp cerrahisinde bu kan KPB’nin ve trombosit işlev bozukluğunun etkisinden uzak kalır. ${K8(1603)}</li>
    <li><b>Riskler hayvan verisine dayanır:</b> Domuzda, özellikle erişkinlerde, sıvı ekstravazasyonu, bronkokonstriksiyon ve akut akciğer hasarı görülmüştür. ${K8(1603)} Köpekte Hct %30 iken kalp, beyin ve omurilikte oksijen sunumu korunmuş, böbrek açısından olası risk bildirilmiştir. ${K8(1603)} Çalışmaların pek azı organ hasarını karşılaştırmıştır. ${K8(1603)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Türkçe baskıda oran gibi aktarılan fark, özgün meta-analizde hasta başına ortalama 0,79 ünite daha az allojenik eritrosittir. ${K8(1603)} Kalp cerrahisinde 2025 tarihli randomize çalışmada ANH, allojenik eritrosit alan hasta oranını azaltmadı.</div>
</section>

<section class="wrap blk ders-sec" id="kl34a-kurtarma">
  <h2>Hücre kurtarma: aspiratörden damara</h2>
  <p class="intro">Cerrahi alandaki kan antikoagülanla toplanır, santrifüjlenir, yıkanır ve geri verilir. ${K8('1603–1604')} Yehova Şahitleri’nde kabul edilebilir, ama her hastayla ayrıca konuşulur. ${K8(1603)} Bu hastalarda yaklaşım <a href="#/dersler/klinik/17b">Ders 17b</a>’dedir.</p>
  ${sekil('kurtarma', 'Kurtarma devresi: hücre nerede kazanılır, nerede kaybedilir?', `Çift lümenli uç kana heparin ya da sitrat katar; santrifüj yoğun eritrositi dipte, plazma ve antikoagülanı üstte ayırır. ${K8('1603–1604')}`, `Devre, akış hızı ve hasarlı hücre sayısı şematiktir. Hacim, Hct, filtre ve 150 mmHg sınırı kitaptandır. ${K8('1604–1605')}`)}
  <h3>Ne zaman kurulmalı? (AABB 2016)</h3>
  <ul>
    <li>Beklenen kayıp tahmini kan hacminin %20’si ya da fazlasıysa ${K8(1603)}</li>
    <li>Çapraz karşılaştırması uyumlu kan bulunamıyorsa ${K8(1603)}</li>
    <li>Hasta allojenik kanı reddediyor, kurtarılan kanı kabul ediyorsa ${K8(1603)}</li>
    <li>İşlem genellikle birden çok eritrosit ünitesi gerektiriyorsa ${K8(1603)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl"><caption>Endike olabileceği işlemler ${K8(1605)}</caption>
    <tbody>
      <tr><th scope="row">Genel cerrahi</th><td>Karaciğer rezeksiyonu, splenektomi</td></tr>
      <tr><th scope="row">Nöroşirürji</th><td>Bazal anevrizma</td></tr>
      <tr><th scope="row">Nakil</th><td>Karaciğer, böbrek</td></tr>
      <tr><th scope="row">Kalp–toraks</th><td>Kalp nakli veya ventrikül destek cihazı implantasyonu, akciğer nakli, koroner baypas, kapak onarımı veya değişimi, aort arkı anevrizması, toraks travması</td></tr>
      <tr><th scope="row">Vasküler</th><td>Aort anevrizması, femoral baypas</td></tr>
      <tr><th scope="row">Ortopedi</th><td>Total omuz, total kalça ve revizyonu, iki taraflı diz, çok seviyeli omurga, uzun kemik kırıkları veya açık redüksiyon–internal fiksasyon</td></tr>
      <tr><th scope="row">Üroloji</th><td>Nefrektomi, radikal prostatektomi</td></tr>
      <tr><th scope="row">Kadın–doğum</th><td>Histerektomi; plasenta akreata, inkreata, perkreata</td></tr>
    </tbody></table></div>
  <h3>Elde edilen kan</h3>
  <p>500–700 mL toplanan kandan, salinle süspanse 225–250 mL eritrosit (Hct %50–60) çıkar. ${K8(1604)} Sürekli çalışan sistemler saatte 12 üniteye eşdeğer kan sağlayabilir. ${K8(1604)} Doku artığı, küçük pıhtı ve kemik parçaları nedeniyle geri verirken çoğunlukla 40 µm mikroagregat filtresi kullanılır. ${K8(1604)}</p>
  <p>Eritrosit ömrü depolanmış allojenik kanınkine eşdeğer görünür. ${K8(1604)} 2,3-DPG normale yakındır; depolanmış kanda %90’a kadar düşebilir. ${K8(1604)} P50 hastanın taze venöz kanına benzer ve iki hafta depolanmış kanınkinden yüksektir. ${K8(1604)} Hücreler depolanmış ES’ye göre daha kolay şekil değiştirir. ${K8(1604)} Bunun anlamı <a href="#/dersler/fizyoloji/08">oksijen taşınması</a> dersindedir.</p>
  <h3>Saat ve etiket</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Kurtarılan kanın süresi ${K8(1604)}</caption>
    <thead><tr><th scope="col">Kan</th><th scope="col">Sınır</th></tr></thead>
    <tbody>
      <tr><td>Steril sahadan, %0,9 salinle yıkanmış</td><td>Toplama bitince oda sıcaklığında 4 saat</td></tr>
      <tr><td>Aynı kan, soğutulursa</td><td>4 saat içinde 1–6 °C’ye konursa 24 saat</td></tr>
      <tr><td>İntraoperatif başka yolla toplanan</td><td>Transfüzyon, toplama <b>başladıktan</b> sonra 6 saat içinde başlar</td></tr>
      <tr><td>Postoperatif ya da travma sonrası toplanan</td><td>Aynı: toplama başladıktan sonra 6 saat</td></tr>
    </tbody></table></div>
  <p>Her üniteye hastanın adı, soyadı ve kimlik numarası, toplamanın başlama ve bitiş tarih–saati ile “Yalnızca Otolog Kullanım İçin” yazılır. ${K8(1604)} Kan bankasına giderse öteki otolog kanlar gibi işlem görür. ${K8(1604)}</p>
  <h3>Riskler ve engeller</h3>
  <div class="cols">
    <div class="card">
      <h3>Hemoliz</h3>
      <p>Yüksek emme basıncı, yüzey teması, türbülans ve mekanik sıkışma hücreyi parçalar. ${K8('1604–1605')} Vakum normalde 150 mmHg’yi aşmaz. ${K8('1604–1605')} Hızlı kanamada nadiren yükseltilir; bir çalışma 300 mmHg’ye kadar aşırı hemoliz bildirmemiştir. ${K8('1604–1605')} Serbest hemoglobin nefrotoksik olabilir ve NO’yu tutarak damarları büzer; bunun kurtarmadaki klinik önemi belirlenmemiştir. ${K8(1605)}</p>
    </div>
    <div class="card">
      <h3>Koagülopati ve hava</h3>
      <p>Dökülen kanda pıhtılaşma, fibrinoliz ve hemoliz başlamıştır; büyük hacmi, yıkansa da yıkanmasa da DİK ile ilişkilendirilmiştir. ${K8(1604)} Sistemik antikoagülasyon yoksa yavaş toplanan kanda pıhtılaşma ve fibrinoliz hemostatik katkıyı ortadan kaldırabilir. ${K8(1604)} Hava embolisi ölümcül olabilir; yeni sistemler doğrudan damar yoluna bağlanmaya izin vermeyerek riski azaltır. ${K8(1604)} Yıkamayan veya konsantre etmeyen sistemlerde yan etki riski artar. ${K8(1604)}</p>
    </div>
    <div class="card">
      <h3>Enfeksiyon</h3>
      <p>Kültür bazen pozitif çıkar, klinik enfeksiyon nadirdir. ${K8(1605)} Lökosit filtresi riski azaltabilir. ${K8(1605)}</p>
    </div>
    <div class="card">
      <h3>Toplamayı durduran maddeler</h3>
      <ul>
        <li>Topikal kollajen gibi prokoagülanlar: <b>kontrendike</b>, pıhtılaşmayı sistemik etkinleştirebilir ${K8(1605)}</li>
        <li>Damara verilemeyecek kimyasallar: klorheksidin, betadin, hidrojen peroksit ${K8(1605)}</li>
        <li>Eritrositi parçalayan hipotonik solüsyonlar ${K8(1605)}</li>
      </ul>
    </div>
  </div>
  <p>Bildirilen öteki reaksiyonlar hipervolemi, hipotansiyon, immün ve immün dışı hemoliz, febril ve alerjik reaksiyon, antikoagülan veya diğer kontaminanlara bağlı etkiler, titreme ve cilt kızarmasıdır. ${K8(1605)} Septik yara ve malignite için <a href="#/dersler/klinik/25c">Ders 25c</a>’ye bakın.</p>
  <h3>İşe yarıyor mu?</h3>
  <p>75 çalışmalık meta-analizde erişkin elektif cerrahide allojenik transfüzyon gereksinimi %38, kişi başına ortalama 0,68 ünite azaldı; en büyük yarar ortopedideydi. ${K8(1605)} Buna karşılık 2014’te kalça ve diz artroplastisinde, preoperatif Hb’si sırasıyla 10–13 g/dL ve 13 g/dL üstü olan hastalarda yapılan iki randomize çalışma yarar göstermedi. ${K8(1605)} Yüksek riskli sezaryende değeri gösterilmiş, rutin sezaryende gösterilmemiştir. ${K8(1605)} Klinik sonuç değişmese de maliyet azalabilir. ${K8(1605)}</p>
  <h3>Ameliyattan sonra: dren kanı</h3>
  <p>Cerrahi drenlerden toplanan kan işlenerek veya işlenmeden geri verilebilir. ${K8(1605)} Transfüzyona toplamanın başlangıcından itibaren 6 saat içinde başlanır. ${K8(1604)}</p>
</section>

<section class="wrap blk ders-sec" id="kl34a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Eşikler, bileşenler ve otolog kan üzerine üç soru. Her önermeyi ayrı ayrı doğru ya da yanlış olarak işaretleyin.</p>
  <div data-viz="mtf" data-q="kl34a-1"></div>
  <div data-viz="mtf" data-q="kl34a-2"></div>
  <div data-viz="mtf" data-q="kl34a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl34a-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Kalça protezi revizyonu öncesinde anemi, önemli koroner hastalık ve tahmini kan hacminin en az %20’si kadar kayıp beklentisi varsa allojenik transfüzyonu azaltmak için ameliyat öncesinde ve sırasında ne yaparsınız? ${K8(1597)} ${K8(1603)} ${K8(1605)}</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Anemiyi tanı, zamanı kullan.</strong> Hb sınırı kadında 12, erkekte 13 g/dL’dir. ${K8(1597)} Demir ve beslenme eksikliklerini mümkünse 3–8 hafta önce değerlendiririm. ${K8(1597)} ESA’nın yararını tromboz ve hipertansiyon kaygısıyla tartarım. ${K8(1597)} Profilaktik eritrosit vermem. ${K8(1597)}</li>
    <li><strong>Otolog yöntemi seç.</strong> ANH için Hb en az 12 g/dL olmalı ve önemli koroner hastalık bulunmamalıdır; bu hasta uygun değildir. ${K8(1603)} PAD, Hb sınırı (11 g/dL) karşılansa da Hb’yi düşürür ve toplam transfüzyon olasılığını artırır. ${K8(1602)}</li>
    <li><strong>Hücre kurtarmayı kur.</strong> Beklenen kayıp en az %20 ve kalça revizyonu uygun işlemler arasında. ${K8(1603)} ${K8(1605)} Vakumu 150 mmHg ile sınırlar, sahada topikal kollajen veya antiseptik yıkama varken toplamam. ${K8(1605)}</li>
    <li><strong>Eşiği bağlama oturt.</strong> Stabil ve kanamayan hastada restriktif yaklaşımı (Hb &lt;8 g/dL) değerlendiririm. ${K8(1598)} Koroner hastalık ve aktif kanama daha liberal davranmamı gerektirebilir; tek Hb değeriyle karar vermem. ${K8(1598)}</li>
    <li><strong>Her üniteden sonra yeniden değerlendir.</strong> Vital seyir, ölçülen ve beklenen kayıp, verilen sıvı, Hb ve cerrahın görüşü. ${K8('1595–1596')} SpHb’yi eğilim için izler, kararı hasta başı kan testiyle doğrularım. ${K8('1596–1597')}</li>
    <li><strong>Bileşeni eksikliğe göre ver.</strong> Cerrahi profilakside trombosit sayısı 50 ×10⁹/L altındaysa genellikle trombosit veririm. ${K8('1599–1600')} Koagülopatide heparin yokken INR &gt;2 ise TDP, aşırı kanamada fibrinojen 80–100 mg/dL altındaysa kriyopresipitat düşünürüm. ${K8('1599–1600')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Yatay eksene kan kaybını, dikey eksene kaybedilen eritrosit hacmini koyun. ${K8(1603)} Hemodilüsyonsuz ve hemodilüsyonlu eğrileri çizin, 2600 mL’deki 215 mL’lik farkı işaretleyin. ${K8(1603)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> ANH torbalarını neden ters sırayla verirsiniz? ${K8(1602)} 1:1:1 oranının 1:1:2’ye mortalite üstünlüğü gösterildi mi? ${K8(1601)} Trombosit transfüzyonundan sonraki ilk 6 saatte ateş çıkarsa ne düşünürsünüz? ${K8(1599)} Steril sahadan kurtarılan salinle yıkanmış kanı oda sıcaklığında ne kadar bekletebilirsiniz? ${K8(1604)}</div>
</section>

<section class="wrap blk ders-sec" id="kl34a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>500 mL’den fazla kayıp bekleniyorsa Hb’ye 3–8 hafta önce bakın; anemiyi transfüzyonla değil nedenine göre düzeltin. ${K8(1597)}</li>
    <li>Hb &lt;6 ve &gt;10 g/dL uçlarında karar daha kolaydır; arada restriktif eşiği hastanın kalbi, kanaması ve oksijenlenmesiyle birlikte kullanın. ${K8(1598)}</li>
    <li>Kan kaybı tahmini iki yöne de yanılır; sonraki ünite yeni bir değerlendirme ister. ${K8('1595–1596')}</li>
    <li>Cerrahi profilakside trombosit için 50 ve 100 ×10⁹/L sınırlarını işlev ve kanamayla, kriyopresipitat kararında fibrinojeni kanamayla birlikte okuyun. ${K8('1599–1600')}</li>
    <li>PROPPR’de 1:1:1 mortaliteyi 1:1:2’ye göre anlamlı azaltmadı; masif kanama dışında agresif plazma zararlı olabilir. ${K8(1601)}</li>
    <li>ANH’de 1 mL kana 3 mL kristalloid ya da 1 mL kolloid; ilk alınan torba son verilir. ${K8(1602)}</li>
    <li>K8’e göre oda sıcaklığında ANH kanı 8 saat, steril sahadan toplanıp salinle yıkanan kan toplama bitiminden itibaren 4 saat bekleyebilir. ${K8(1604)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="34a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/33c">← Gebelikte nadir komorbiditeler, koagülopatiler, kalp hastalığı ve peripartum kardiyomiyopati (PPKMP)</a>
    <a href="#/dersler/klinik/34b">Sonraki: Ciddi perioperatif kanama, masif transfüzyon algoritması, KPB ve travmaya bağlı koagülopati (TİK) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler });

  VERI.sorular['kl34a-1'] = soru(1, 'Ameliyat öncesi anemi ve eritrosit transfüzyonu kararı', 'K8 C1 B49 · Anemi ve eşikler', [
    { t: 'Hemoglobini 10 g/dL’nin üzerinde olan, belirgin anemisi bulunmayan hastada hacim açığı eritrosit transfüzyonu için endikasyondur.', d: false, n: 'Yanlış. Hacim, kristalloid gibi kandan türetilmeyen sıvılarla artırılabilir; eritrosit oksijen taşıma kapasitesi için verilir. [[K8 C1 s. 1595]]' },
    { t: 'Erişkin erkekte hemoglobinin 12,5 g/dL olması preoperatif anemi tanımına uyar.', d: true, n: 'Doğru. Sınır erkekte 13, kadında 12 g/dL’dir. [[K8 C1 s. 1597]]' },
    { t: 'Geriye dönük veriler, ağır anemik hastada ameliyat öncesi profilaktik eritrosit transfüzyonunun yararlı olduğunu göstermiştir.', d: false, n: 'Yanlış. Yarar gösterilmemiştir; bazı hastalarda komplikasyonların bağımsız öngördürücüsü olabilir. [[K8 C1 s. 1597]]' },
    { t: '%5 dekstrozun sudaki çözeltisi eritrositle 1:1 karıştırıldığında hemoliz 37 °C’de oda sıcaklığına göre daha belirgindir.', d: true, n: 'Doğru. Otuzuncu dakikada derece oda sıcaklığında 1+, 37 °C’de 4+’tır. [[K8 C1 s. 1595]]' },
    { t: 'Akut kanamanın başlangıcında hemoglobin değeri kaybın büyüklüğünü olduğundan az gösterebilir.', d: true, n: 'Doğru. Hacim henüz yerine konup kan seyrelmediği için Hb başlangıçta yalnız hafifçe azalır. [[K8 C1 s. 1598]]' }
  ]);

  VERI.sorular['kl34a-2'] = soru(2, 'Trombosit, plazma ve kriyopresipitat kullanımı', 'K8 C1 B49 · Bileşenler', [
    { t: 'PATCH çalışmasında trombosit transfüzyonu, antiplatelet kullanan intraserebral kanamalı hastalarda 3 aylık ölüm veya bağımlılığı azaltmıştır.', d: false, n: 'Yanlış. Transfüzyon ölüm veya bağımlılık riskini ve ciddi advers olayı artırmıştır. [[K8 C1 s. 1599]]' },
    { t: 'PROPPR çalışmasında 1:1:1 oranı, 1:1:2 oranına göre 30 günlük mortaliteyi anlamlı biçimde düşürmüştür.', d: false, n: 'Yanlış. Ne 24 saatlik ne 30 günlük mortalitede önemli fark bulunmuştur. [[K8 C1 s. 1601]]' },
    { t: 'PF24’teki faktör VIII düzeyi, taze donmuş plazmadakinden yaklaşık %25 daha düşüktür.', d: true, n: 'Doğru. Faktör V’teki azalma ise hafiftir. [[K8 C1 s. 1599]]' },
    { t: 'Kriyopresipitat bütün pıhtılaşma faktörlerini taze donmuş plazmadakine yakın oranda içerir.', d: false, n: 'Yanlış. Fibrinojen, faktör VIII, vWF, faktör XIII ve fibronektin içerir; öteki plazma proteinleri eser miktardadır. [[K8 C1 s. 1600]]' },
    { t: 'Trombosit transfüzyonundan sonraki ilk 6 saatte gelişen ateş, trombosit kaynaklı sepsisi düşündürmelidir.', d: true, n: 'Doğru. Oda sıcaklığında saklama bakteri çoğalmasına elverişlidir ve bu pencerede sepsis akla gelmelidir. [[K8 C1 s. 1598–1599]]' }
  ]);

  VERI.sorular['kl34a-3'] = soru(3, 'Otolog kan transfüzyonu', 'K8 C1 B49 · PAD, ANH ve hücre kurtarma', [
    { t: 'Preoperatif otolog bağış, hastanın herhangi bir kaynaktan transfüzyon alma olasılığını artırır.', d: true, n: 'Doğru. Allojenik transfüzyonun mutlak riski %44 azalırken herhangi bir transfüzyon riski %24 artar. [[K8 C1 s. 1602]]' },
    { t: 'Akut normovolemik hemodilüsyonda ilk alınan torba son verilir, çünkü trombosit ve pıhtılaşma faktörü derişimi en yüksektir.', d: true, n: 'Doğru. İlk torba en yüksek Hb değerini de taşır; geri verme toplama sırasının tersidir. [[K8 C1 s. 1602]]' },
    { t: 'Hücre kurtarmayla elde edilen yıkanmış eritrositin 2,3-DPG düzeyi normale yakındır.', d: true, n: 'Doğru. Kurtarılan kanda normale yakındır; depolanmış kanda %90’a varan azalma görülebilir. [[K8 C1 s. 1604]]' },
    { t: 'Cerrahi alana topikal kollajen uygulanırken intraoperatif kan toplamaya güvenle devam edilebilir.', d: false, n: 'Yanlış. Prokoagülan materyal pıhtılaşmayı sistemik olarak etkinleştirebilir; toplama kontrendikedir. [[K8 C1 s. 1605]]' },
    { t: 'Steril sahadan toplanıp %0,9 salinle yıkanan kan, toplama bittikten sonra oda sıcaklığında en fazla 4 saat saklanabilir.', d: true, n: 'Doğru. Bu sürede 1–6 °C’ye konursa 24 saate kadar saklanabilir; ANH kanı için oda sıcaklığı sınırı 8 saattir. [[K8 C1 s. 1604]]' }
  ]);
})();
