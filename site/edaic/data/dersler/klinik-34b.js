VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl34b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const hazir34c = (window.KL_HAZIR || []).includes('34c');
  const NAV = [
    ['neden', 'Kanama neden durmuyor?'],
    ['mtp', 'Masif transfüzyon akışı'],
    ['trombosit', 'Trombositopeni'],
    ['fibrinojen', 'Fibrinojen, faktör V–VIII'],
    ['dik', 'DİK'],
    ['tedavi', 'Tanı ve ilk tedavi'],
    ['yuk', 'Sitrat, potasyum, ısı'],
    ['tarama', 'Kanama öyküsü'],
    ['organ', 'İlaç, karaciğer, böbrek'],
    ['kpb', 'KPB koagülopatisi'],
    ['tik', 'Travma (TİK)'],
    ['tromboz', 'Tromboza yatkınlık'],
    ['hit', 'HİT'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/34b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 34 · Ders 34b · Miller ek',
    baslik: 'Ciddi perioperatif kanama, masif transfüzyon algoritması, KPB ve travmaya bağlı koagülopati (TİK)',
    lede: `Masif kanamada pıhtılaşma yalnız seyrelmeyle bozulmaz: hipoperfüzyon, tüketim, hipotermi ve fibrinoliz de rol oynayabilir. Bu ders nedeni ayırmayı ve ilk ürünü seçmeyi gösterir. ${K8('1609–1613')} ${K8(1627)}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl34b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl34b-neden">
  <h2>Masif kanamada pıhtılaşma neden bozulur?</h2>
  <p class="intro">Büyük travma ya da kan kaybı bir dizi pıhtılaşma bozukluğu başlatır. Bunlardan biri, doku hipoperfüzyonundan doğan ve protein C aktivasyonunun eşlik edebildiği tüketim koagülopatisidir. ${K8(1609)} ${K8(1627)}</p>
  <p>En önemli iki etken, pıhtılaşma faktörlerinin kristaloid, kolloid ve eritrosit süspansiyonuyla (ES) seyrelmesi ile hipotansiyon ve hipoperfüzyonun uzamasıdır. Yeterli sıvı alan ve hipotansiyonu uzamayan hasta birden fazla ünite kanı koagülopati gelişmeden tolere edebilir. Hipotansif kalan ve çok sayıda ES alan hastada ise yaygın damar içi pıhtılaşmaya (DİK) benzeyen bir tablo gelişir. ${K8(1609)}</p>
  ${sekil('sizinti', 'Koagülopati hastanın neresinde görünür?', K8(1609))}
  <p>Böyle bir kanamada ayırıcı tanı dört maddedir: ${K8(1609)}</p>
  <ul>
    <li>dilüsyonel trombositopeni ${K8(1609)}</li>
    <li>faktör V veya VIII eksikliği ${K8(1609)}</li>
    <li>DİK benzeri sendrom ${K8(1609)}</li>
    <li>transfüzyon reaksiyonu. ${K8(1609)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34b-mtp">
  <h2>Masif transfüzyon algoritması: önce kan, sonra sayı</h2>
  <p class="intro">San Francisco General Hospital (SFGH) protokolünden uyarlanan tarihsel örnekte önce acil kan gereksinimi, ardından iki üniteye yanıt ve kan kaybı değerlendirilir. ${K8(1610)}</p>
  ${sekil('mtp', 'SFGH masif transfüzyon akışı: hastanız hangi dalda?', `Yan dallardan sonraki geçişler ve yeniden değerlendirme döngüsü öğretim amaçlıdır. Kaynak, PT eşiği aşıldığında yapılacak işi ayrı kutuda göstermez. ${K8(1610)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <caption>Akışın sayıları ${K8(1610)}</caption>
    <thead><tr><th>Karar</th><th>Ölçüt</th><th>Yapılacak</th></tr></thead>
    <tbody>
      <tr><td>Hazırlık</td><td>Acil serviste kan hazır</td><td>4 ünite O Rh-pozitif ES; kadınlara O Rh-negatif. Tam kan sayımı, trombosit, PT, PTT, fibrinojen gönder ${K8(1610)}</td></tr>
      <tr><td>O grubu kan</td><td>Kan basıncı &lt;70 mmHg</td><td>2 ünite ES; PT, PTT, fibrinojen al ${K8(1610)}</td></tr>
      <tr><td>Protokolü başlat</td><td>2 ünite ES’den sonra kan basıncı &lt;90 mmHg; kan kaybı = dolaşan kan hacmi</td><td>Laboratuvara bak; Hct, PT, PTT, fibrinojen ve trombositi akış sayfasında izle ${K8(1610)}</td></tr>
      <tr><td>Koagülopati var</td><td>Laboratuvar sonucu</td><td>4 ünite taze donmuş plazma (TDP) + 6 paket trombosit ${K8(1610)}</td></tr>
      <tr><td>Hematokrit</td><td>&lt;%30</td><td>Hct %30’a kadar tam kan (tercih edilen) ya da ES ${K8(1610)}</td></tr>
      <tr><td>INR</td><td>Genellikle &gt;2,0; göz, beyin ya da hava yolu kanamasında &gt;1,7</td><td>Transfüzyon eşiği ${K8(1610)}</td></tr>
      <tr><td>Trombosit</td><td>Genellikle &lt;75.000/µL</td><td>25.000–50.000/µL ise 6 paket ${K8(1610)}</td></tr>
      <tr><td>Fibrinojen</td><td>&lt;100 mg/dL</td><td>Transfüzyon eşiği ${K8(1610)}</td></tr>
      <tr><td>Kayıp sürüyor</td><td>Hct &lt;%30 ve öteki eşikler</td><td>Eşikleri koru. Çeviride 1:1 oranının hangi ürünler arasında olduğu belirsiz ${K8(1610)}</td></tr>
      <tr><td>Kan kaybı</td><td>Devam etmesi beklenmiyor</td><td>Protokolü kapat ${K8(1610)}</td></tr>
    </tbody>
  </table></div>
  <p>Acil transfüzyon endikasyonu yoksa ya da 2 ünite yettiyse kristaloid verilir, kan laboratuvar değerlerine göre seçilir. Etkili kan hacmi 70–90 mL/kg kabul edilir. Hct hematokriti, PT protrombin zamanını, PTT parsiyel tromboplastin zamanını, INR uluslararası normalleştirilmiş oranı gösterir. ${K8(1610)}</p>
  <div class="note plain"><b>Atlas notu.</b> Akıştaki Hct %30 hedefi ve 100 mg/dL fibrinojen eşiği eskidir. ESAIC 2023 aktif kanamada Hb 7–9 g/dL hedefler, kalp cerrahisinde kanamaya işlevsel fibrinojen eksikliği veya Clauss fibrinojeni ≤1,5 g/L eşlik ediyorsa fibrinojen konsantresi ya da kriyopresipitat önerir (<a href="#/dersler/literatur/06">ESAIC 2023</a>).</div>

  <p>Masif transfüzyonun tanımı ve öteki riskleri <a href="#/dersler/klinik/25c">Ders 25c</a>’de, 1:1:1 bileşen stratejisi ve transfüzyon eşikleri <a href="#/dersler/klinik/34a">Ders 34a</a>’dadır.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-trombosit">
  <h2>Trombositopeni: hesap kadar düşmez, ama kanatır</h2>
  <p class="intro">Trombositopeni, sayının 150 × 10⁹/L’nin altına inmesi ya da önceki ölçüme göre %50’den fazla düşmesidir. Cerrahide kanama genellikle 50 × 10⁹/L’nin, kendiliğinden kanama 10 × 10⁹/L’nin altında başlar. ${K8(1609)}</p>
  ${sekil('trombosit', 'Seyrelme hesabı ile ölçülen trombosit sayısı', `İki seri grafikten yaklaşık okundu. Kesikli çizgiler metindeki eşikleri gösterir. ${K8('1609–1611')}`)}
  <p>Yirmi dört saatten uzun saklanan bir ünitede az sayıda canlı trombosit kalır. 4 °C’de tam kanda hasar gören trombositleri retiküloendotelyal sistem infüzyondan hemen sonra tutup parçalar. ${K8('1609–1610')} Yine de ölçülen sayı, hesaplanandan yüksek çıkar: dalak ve kemik iliği dolaşıma trombosit salabilir. Bunların bir kısmı iyi çalışmaz. ${K8(1610)}</p>
  <ul>
    <li><strong>10–15 ünite:</strong> önceden sağlıklı, akut yaralı askerlerde sayı bu miktardan sonra 100 × 10⁹/L’nin altına inmiştir. ${K8(1610)}</li>
    <li><strong>&lt;75 × 10⁹/L:</strong> dilüsyonel trombositopeniye bağlı kanamanın ne zaman çıkacağını makul doğrulukla gösteren sınırdır. ${K8(1610)}</li>
    <li><strong>&lt;50–70 × 10⁹/L:</strong> dilüsyonel trombositopeni ile DİK’in birleşmesi nedeniyle pıhtılaşma muhtemelen bozuktur. ${K8(1611)}</li>
    <li><strong>Ağır travma:</strong> hasarlı kılcalların “kapatılması” için daha yüksek sayı gerekebilir. Askerî ve travma hastaneleri katı eşik yerine transfüzyon oranını izleme eğilimindedir. ${K8(1610)}</li>
  </ul>
  ${sekil('diyatez', 'Kaçıncı üniteden sonra klinik kanama beklenir?', `Noktaların altındaki sayı hasta sayısıdır. Yüzdeler bu seriye aittir. ${K8(1612)}`)}
  <h3>Sayıyı değil hastayı tedavi edin</h3>
  <p>Kronik trombositopeni ve lösemide sayı 15 × 10⁹/L’nin altındayken bile kanama görülmeyebilir. Akut trombositopenide ise, örneğin transfüzyondan sonra, çok daha yüksek sayılarda kanama olabilir; nedeni bilinmez. ${K8('1610–1611')} Çoğu uzman, klinik koagülopati yoksa trombosit verilmemesi görüşündedir. DİK ya da sepsis eşlik ediyorsa sayının kanamadaki payı öngörülemez. Hemostatik tedaviyi trombosit sayısı yerine TEG ya da ROTEM ile yönlendirmek yaygınlaşmaktadır${hazir34c ? ' (<a href="#/dersler/klinik/34c">Ders 34c</a>)' : ''}. ${K8(1611)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Trombosit kaynağı seçimi ${K8(1612)}</caption>
    <thead><tr><th>Ürün</th><th>Ne sağlar?</th></tr></thead>
    <tbody>
      <tr><td>Taze kan (&lt;6 saat)</td><td>Ünite başına en çok trombosit; transfüzyon koagülopatisinde son derece etkili ama lojistiği zor. Bir ünite taze tam kan en az 8–10 ünite trombosit kadar etkili bulunmuştur ${K8(1612)}</td></tr>
      <tr><td>Trombositten zengin plazma</td><td>Trombositlerin %80’inden fazlası, bir ünite kanın yarısı hacimde ${K8(1612)}</td></tr>
      <tr><td>Trombosit konsantresi</td><td>50 mL’de, bir ünite kandaki trombositlerin yaklaşık %70’i; kan bankalarında genellikle bu bulunur ${K8(1612)}</td></tr>
    </tbody>
  </table></div>
  <p>Seçim hacim gereksinimine, kişisel tercihe ve laboratuvar personeline bağlıdır. ${K8('1611–1612')} Kitaba göre 70 kg’lık kişide, tüketim yoksa sayıyı 10 × 10⁹/L artırmak için yaklaşık 10 ünite konsantre gerekir. ${K8(1612)}</p>
  <div class="note plain"><b>Atlas notu.</b> Bu doz tutarsızdır. Tam kandan hazırlanan tek üniteyle 5–10 × 10⁹/L artış beklenebilir, aferez ünitesi farklıdır (<a href="#/dersler/klinik/25b">Ders 25b</a>).</div>
</section>

<section class="wrap blk ders-sec" id="kl34b-fibrinojen">
  <h2>Fibrinojen erken düşer, faktör V ve VIII çoğu kez yeter</h2>
  <p class="intro">Fibrinojen etkili pıhtı için kritiktir; majör kanamada izlenmeli ve yerine konmalıdır. Kan kaybı ES ve kristaloidle karşılanınca belirgin düşer. Tam kan verilince, DİK yoksa değişmez. ${K8('1611–1612')}</p>
  ${sekil('fibrinojen', 'Değişen kan hacmi arttıkça fibrinojen', `Üç örnek seyir yaklaşık okunmuştur. Tam kan çizgisi ve fibrin ağı şematiktir. ${K8('1612–1613')} SFGH eşiği tarihsel protokole aittir. ${K8(1610)}`)}
  <p>Fibrinojen önceleri yalnız TDP ve kriyopresipitatla verilirdi. Edinilmiş kanamadaki prospektif çalışmalar, liyofilize konsantrenin en etkili takviye yolu olduğunu bildirir; kapsamlı güvenlik verisi de birikmektedir. ${K8(1611)}${hazir34c ? ' Doz ve ürün seçimi <a href="#/dersler/klinik/34c">Ders 34c</a>’dedir.' : ''}</p>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Depolanan kanda labil faktörler ve cerrahi gereksinim ${K8(1611)}</caption>
    <thead><tr><th></th><th>Faktör V</th><th>Faktör VIII</th></tr></thead>
    <tbody>
      <tr><td>21 gün depolama</td><td>Normalin %50’si</td><td>Normalin %30’u ${K8(1611)}</td></tr>
      <tr><td>35 gün depolama</td><td>≈%20</td><td>≈%20 ${K8(1611)}</td></tr>
      <tr><td>Cerrahi hemostaz için yeterli</td><td>%5–20</td><td>%30 ${K8(1611)}</td></tr>
    </tbody>
  </table></div>
  <p>Kaynak, 21 günlük değerler için ürün adını çelişkili verir. ES’ye faktör V ve VIII kaynağı olarak güvenilmez. Yine de yoğun transfüzyonda bile düzeyleri gereken sınırın altına nadiren iner. Bu yüzden yalnız V ve VIII için TDP vermenin yararı şüphelidir. ${K8(1611)}</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-dik">
  <h2>DİK: aynı anda hem tromboz hem kanama</h2>
  <p class="intro">Yaygın damar içi pıhtılaşmada doku faktörü/faktör VIIa kompleksine patolojik yanıt gelişir. Ekstrensek yolun aşırı çalışması doğal antikoagülanları aşar ve damar içinde trombin oluşur. ${K8(1627)}</p>
  ${sekil('dik', 'Tetikleyiciden tüketime: mikrodolaşımda DİK', `Molekül ve hücre sayıları şematiktir. ${K8(1611)} ${K8(1627)}`)}
  <ul>
    <li><strong>Tetikleyiciler:</strong> travma, amniyotik sıvı embolisi, malignite, sepsis, uyumsuz kan transfüzyonu. ${K8(1627)} Çoğu hastada özgül neden belirsizdir. ${K8(1611)}</li>
    <li><strong>Başlangıç:</strong> yavaş akımlı, hipoksik ve asidotik doku muhtemelen doğrudan ya da protein C yoluyla tromboplastin salar. Tümör nekroz faktörü ve endotoksin sistemi etkinleştirir. ${K8(1611)}</li>
    <li><strong>Tüketim:</strong> faktör I, II, V, VIII ve trombosit harcanır; kan pıhtılaşamaz hâle gelir. ${K8(1611)}</li>
    <li><strong>Organ hasarı:</strong> biriken fibrin mikrodolaşımı bozar ve en çok böbrekte iskemik nekroz yapar. ${K8(1611)} Sonuç çoklu organ işlev bozukluğudur. ${K8(1627)}</li>
    <li><strong>Fibrinoliz:</strong> hasarlı doku plazminojen aktivatörü salar; fazla fibrini parçalamak için fibrinolitik sistem devreye girer. Dolaşan tromboplastin yeterliyse sonuç masif fokal nekroz ya da daha yaygın aktivasyondur. ${K8(1611)}</li>
  </ul>
  <p><strong>Tanı</strong> laboratuvar ve klinikle birlikte konur; hiçbir test tek başına yeterince duyarlı ve özgül değildir. Tipik tablo trombosit düşüşü, PT, aPTT ve trombin zamanında uzama, çözünebilir fibrin ve fibrin yıkım ürünlerinde artıştır. Kronik DİK’te yıkım ürünleri yüksekken tarama testleri görece normal kalabilir. ${K8(1627)}</p>
  <p><strong>Tedavinin temeli</strong> tetikleyen durumu düzeltmektir. Tüketilen faktör ve trombositler seçici bileşenlerle yerine konur. Heparin tartışmalıdır; yalnız trombotik risk çok yüksekse önerilir. Antifibrinolitik, katastrofik tromboz tehlikesi nedeniyle genel olarak kontrendikedir. ${K8(1627)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Yoğun bakımda kanama bozukluklarının laboratuvar örüntüsü ${K8(1612)}</caption>
    <thead><tr><th>Durum</th><th>PT</th><th>aPTT</th><th>Fibrinojen</th><th>D-dimer</th><th>Kanama zamanı</th><th>Trombosit</th></tr></thead>
    <tbody>
      <tr><td>K vitamini eksikliği ya da antagonisti</td><td>Uzar</td><td>Normal / hafif uzar</td><td>Normal</td><td>–</td><td>–</td><td>– ${K8(1612)}</td></tr>
      <tr><td>Aspirin, tiyenopiridin</td><td>–</td><td>–</td><td>–</td><td>–</td><td>Uzar</td><td>– ${K8(1612)}</td></tr>
      <tr><td>Karaciğer yetmezliği, erken</td><td>Uzar</td><td>–</td><td>–</td><td>–</td><td>–</td><td>– ${K8(1612)}</td></tr>
      <tr><td>Karaciğer yetmezliği, son dönem</td><td>Uzar</td><td>Uzar</td><td>Düşer</td><td>Artar</td><td>Uzar</td><td>Azalır ${K8(1612)}</td></tr>
      <tr><td>Üremi</td><td>–</td><td>–</td><td>–</td><td>–</td><td>Uzar</td><td>– ${K8(1612)}</td></tr>
      <tr><td>DİK*</td><td>Uzar</td><td>Uzar</td><td>Düşer</td><td>Artar</td><td>Uzar</td><td>Azalır ${K8(1612)}</td></tr>
      <tr><td>TTP*</td><td>–</td><td>–</td><td>–</td><td>–</td><td>Uzar</td><td>Çok düşük ${K8(1612)}</td></tr>
      <tr><td>Hiperfibrinoliz</td><td>Uzar</td><td>Uzar</td><td>Düşer</td><td>Çok yüksek</td><td>Muhtemelen uzar</td><td>– ${K8(1612)}</td></tr>
    </tbody>
  </table></div>
  <p>“–” etkilenmez demektir. * Yaymada parçalanmış eritrosit görülür. TTP: trombotik trombositopenik purpura. ${K8(1612)}</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-tedavi">
  <h2>Kanayan hastada tanı ve ilk tedavi</h2>
  <p class="intro">Nedeni bilinen kanama daha kolay tedavi edilir, ama kesin tanı zordur. Önce cerrahi kanamayı dışlayın ve hipotermiyi düzeltin; sonra dört testin örüntüsüne bakın. ${K8(1611)} ${K8(1613)}</p>
  ${sekil('ilktedavi', 'Koagülopati şüphesi: laboratuvar örüntüsünden ilk ürüne', `Değerlendirmeyi yaralanmanın tipi ve yeri, verilen sıvı, yaş ve vücut ısısı değiştirir. ${K8(1613)}`)}
  <ul>
    <li><strong>Geleneksel inceleme:</strong> trombosit sayısı, PTT, fibrinojen; tüpteki pıhtının büyüklüğü, sağlamlığı ve erimesi; plazmada hemoliz. ${K8(1611)}</li>
    <li><strong>PTT normalin ≥1,5 katı, öteki testler normal:</strong> kitap V ve VIII düşüklüğünü olası görür, TDP veya kriyopresipitatı sayar. ${K8(1611)} Bu geleneksel yorum, Şekil 49.11’deki birlikte PT ve PTT uzaması dalından ayrıdır. ${K8(1613)}</li>
    <li><strong>Tam kanla replasmanda fibrinojen &lt;150 mg/dL:</strong> bunu yalnız seyrelmeye bağlamayın; DİK ya da benzeri bir sendromu kuvvetle düşündürür. Trombositopeni ve pıhtı erimesi tabloyu tamamlar. ${K8(1612)} Kuralın dayanağı, fibrinojenin tam kanda azalmamasıdır. ES ve kristaloidle fibrinojen DİK olmadan da düşer. ${K8('1612–1613')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34b-yuk">
  <h2>Sitrat, potasyum ve soğuk kan</h2>
  <p class="intro">Hızlı transfüzyonda sitrat ve potasyum yükü ile soğumayı izleyin. Klinik hiperkalemi görece seyrektir. ${K8('1612–1613')}</p>
  ${sekil('potasyum', 'Depo kanındaki potasyumun ne kadarı hastada kalır?', `Hız aralığı ve parçacık sayıları şematiktir. 120 mL/dakika kitapta bildirilen değerdir. ${K8(1613)}`)}
  <ul>
    <li><strong>Sitrat:</strong> iyonize kalsiyumu bağlar; hipokalsemi, aritmi ve hipotansiyon yapar. İyonize Ca²⁺ 10 dakikada 1 üniteyi aşan hızda düşebilir, ancak kitap bu hızlarda kanamaya yol açacak bir düşüş beklemez. ${K8(1612)}</li>
    <li><strong>Sitratta risk artar:</strong> çocuk, hiperventilasyon, karaciğer hastalığı, karaciğer nakli. ${K8(1612)} Aferez sırasında reaksiyon daha sıktır; bir çalışmada işlemlerin %5’inden fazlasında görülmüştür. ${K8(1613)}</li>
    <li><strong>Potasyum:</strong> 21 günlük kanda 19–50 mEq/L’ye çıkabilir. Kanla kaybedilen potasyum hesaba katılınca net kazanç yaklaşık 10 mEq/L’dir. Kitap klinik olarak anlamlı hiperkalemi için ≥120 mL/dakika hız bildirir. Böbrek işlev bozukluğunda risk artar. ${K8(1613)}</li>
    <li><strong>Isı:</strong> 4 °C’deki kan hastayı soğutabilir ve hipotermi pıhtılaşmayı bozabilir; mümkünse kaçının. ${K8(1613)}</li>
  </ul>
  <p>Hıza göre sitrat ve ısı yönetimi <a href="#/dersler/klinik/25c">Ders 25c</a>’de etkileşimli olarak anlatılır.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-tarama">
  <h2>Ameliyattan önce: en iyi test kanama öyküsüdür</h2>
  <p class="intro">Herkesi PT ve aktive parsiyel tromboplastin zamanı (aPTT) ile taramak pahalıdır ve öngörü değeri düşüktür. Sağlıklı insanların %2,5’inde sonuç normal aralığın dışında olabilir. Perioperatif kanamanın en önemli göstergesi dikkatli öyküdür. ${K8(1625)}</p>
  ${sekil('tarama', 'Normal aralık kimi kaçırır, kimi yanlış yakalar?', `Dağılım eğrileri şematiktir; %2,5 oranı kitaptandır. ${K8('1625–1626')}`)}
  <div class="cols">
    <div class="card">
      <h3>Sorun</h3>
      <ul>
        <li>Diş çekimi, cerrahi, travma ya da doğumdan sonra aşırı kanama; transfüzyon ya da yeniden ameliyat gereği. Ağızda fibrinolitik etkinlik yüksek olduğundan diş çekimi iyi bir hemostaz sınavıdır. ${K8(1625)}</li>
        <li>Tampon ya da cerrahi gerektiren burun kanaması, menoraji, postpartum kanama. ${K8(1625)}</li>
        <li>Travmasız hemartroz ya da derin kas kanaması. ${K8(1625)}</li>
        <li>Erken yaşta tanı ya da aile öyküsü: kalıtımsal neden düşündürür. ${K8(1625)}</li>
        <li>Aspirin, NSAİİ, ginkgo, E vitamini; böbrek, karaciğer, tiroid, kemik iliği hastalığı ve malignite. ${K8(1625)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ne zaman test?</h3>
      <ul>
        <li>Öykü ya da muayene kuşku uyandırıyorsa. ${K8(1625)}</li>
        <li>Öykü temiz olsa da cerrahinin kanama riski yüksekse (ör. baypas). ${K8(1625)}</li>
        <li>Hasta yeterli öykü veremiyorsa. ${K8(1625)}</li>
      </ul>
      <p>Kanıt bulunursa neden cerrahiden önce aydınlatılır. ${K8(1625)}</p>
    </div>
  </div>
  <p>Kalıtımsal nedenlerin tanı ve dozları <a href="#/dersler/klinik/33b">Ders 33b</a>’dedir. Bu bölümün eklediği noktalar: ${K8('1625–1626')}</p>
  <ul>
    <li><strong>von Willebrand hastalığı:</strong> En sık kalıtsal kanama bozukluğudur ve toplumun %1’ini etkiler. Tip 1 ve 3’te nicel, dört alt tipi olan tip 2’de nitel bozukluk vardır. ${K8(1625)} Von Willebrand faktörü (vWF) hem trombositi hücre dışı matrikse bağlar hem faktör VIII’i yıkımdan korur. Bu yüzden ağır tipte (ör. tip 3) hemartroz gibi ciddi kanama da olabilir. ${K8(1625)} Kanama zamanının yerini giderek trombosit işlev testleri almaktadır. Tarama için vWF antijeni ve ristosetinle trombosite bağlanma aktivitesi ölçülür. Hafif olgular desmopressine yanıt verebilir, belirgin kanama öyküsünde vWF ve faktör VIII içeren konsantre yararlı olabilir. ${K8(1626)}</li>
    <li><strong>Hemofili:</strong> X’e bağlı A ve B tiplerinde sırasıyla faktör VIII ve IX eksiktir. Erkeklerde sıklıkları sırasıyla 1/5.000 ve 1/30.000’dir. Olguların yaklaşık üçte birinde aile öyküsü yoktur. Hafif olguda aPTT normal olabilir; tanı faktör düzeyiyle doğrulanır. Hafif hemofili A desmopressinle tedavi edilebilir. ${K8(1626)}</li>
    <li><strong>Faktör VIII’e karşı yüksek titreli alloantikor:</strong> faktör VIII konsantresi kanamayı durdurmaz. Seçenekler domuz kaynaklı faktör VIII, aktive ya da aktive olmayan protrombin kompleks konsantresi (PCC) ve rekombinant faktör VIIa’dır. ${K8(1626)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34b-organ">
  <h2>Edinilmiş bozukluklar: ilaç, karaciğer, böbrek</h2>
  <p class="intro">Perioperatif edinilmiş koagülopatinin en önemli nedeni ilaçlardır. ${K8(1626)} Üremide ise sorun trombositin sayısında değil, damar duvarına tutunup kümelenmesindedir. ${K8(1627)}</p>
  ${sekil('uremi', 'Üremide trombosit neden tutunamaz?', `Akım profili ve hücre sayıları şematiktir. ${K8(1627)}`)}
  <h3>Üremik kanama</h3>
  <ul>
    <li><strong>Adezyon:</strong> muhtemelen fibrinojen ve vWF’yi bağlayan glikoprotein IIb/IIIa’nın eksikliği nedeniyle bozulur. ${K8(1627)}</li>
    <li><strong>Agregasyon:</strong> guanidinosüksinik asit birikir, endotelde nitrik oksit (NO) artar ve trombosit yanıtı azalır. ${K8(1627)}</li>
    <li><strong>Anemi:</strong> laminar akımda eritrositler trombositi damar duvarına iter. Aneminin düzeltilmesi ve diyaliz kanama zamanını kısaltır. ${K8(1627)}</li>
    <li><strong>Tedavi:</strong> vWF’den zengin kriyopresipitat ya da desmopressin 0,3 µg/kg. Konjuge östrojen (0,6 mg/kg İV, 5 gün) muhtemelen NO üretimini azaltarak kanama zamanını kısaltır. ${K8(1627)}</li>
  </ul>
  <h3>İlaçlar</h3>
  <p>Heparin, varfarin, doğrudan oral antikoagülan ve antitrombosit ilaçlar bilinen nedenlerdir. Riskli hastalarda β-laktam antibiyotikler agregasyonu bozabilir. Paroksetin gibi seçici serotonin geri alım inhibitörleri de agregasyonu azaltabilir. Nitroprussid, nitrogliserin ve NO trombosit agregasyonunu ve sekresyonunu azaltabilir. Açıklanamayan koagülopatide bunları dikkatli kullanın. ${K8(1626)}</p>
  <h3>Karaciğer hastalığı: yeni ama kırılgan bir denge</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Basamak</th><th>Kanamaya iten</th><th>Dengeleyen / tromboza iten</th></tr></thead>
    <tbody>
      <tr><td>Faktörler</td><td>Fibrinojen, II, V, VII, IX, XI, XII sentezi azalır; PT, bazen aPTT uzar ${K8(1626)}</td><td>Protein C, S ve antitrombin de azalır; kronik hastada trombin üretimi sağlıklıyla denk kalır ${K8(1626)}</td></tr>
      <tr><td>Trombosit</td><td>Portal hipertansiyonda dalakta tutulma; NO ve prostasiklinle inhibisyon ${K8(1626)}</td><td>vWF sentezi artar; vWF multimerlerini parçalayan ADAMTS13 azalır. Biriken multimerler agregasyonu artırır ${K8(1626)}</td></tr>
      <tr><td>Fibrinoliz</td><td>TAFI (trombinle etkinleşen fibrinoliz inhibitörü) azalır: hiperfibrinoliz ${K8(1626)}</td><td>PAI-1 artar, t-PA ve u-PA’yı frenler ${K8(1626)}</td></tr>
    </tbody>
  </table></div>
  <p>İleri hastalıkta aktive pıhtılaşma ve fibrinoliz proteinlerinin klirensi de azalır. ${K8(1626)} PT yalnız prokoagülan azalmayı gösterir; kanama riskiyle örtüşmez. Denge kolay bozulur ve hasta hem kanayabilir hem pıhtılaşabilir. Transfüzyon ve antifibrinolitik kararı bu yüzden TEG ya da ROTEM ile desteklenir. ${K8('1626–1627')} Klinik yönetim <a href="#/dersler/klinik/13a">Ders 13a</a>’dadır.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-kpb">
  <h2>Kardiyopulmoner baypas: devre hemostazı dört yoldan bozar</h2>
  <p class="intro">Kan, kardiyopulmoner baypasın (KPB) sentetik yüzeylerine yönelince trombosit hem azalır hem işlevini yitirir. ${K8(1627)}</p>
  ${sekil('kpb', 'Devreye giren trombosit nasıl değişir?', `Hücre ve reseptör sayıları şematiktir. ${K8(1627)}`)}
  <ol>
    <li><strong>Dilüsyon:</strong> devrenin dolum sıvısı hemodilüsyon ve trombositopeni yapar. ${K8(1627)}</li>
    <li><strong>Yüzey teması:</strong> trombositler devreye yapışır. GpIb ve GpIIb/IIIa reseptörlerinin ekspresyonu ile vWF içeren α-granüller azalır. ${K8(1627)}</li>
    <li><strong>Hipotermi:</strong> faktör üretimini ve enzim etkinliğini baskılar; agregasyon ve plazma pıhtılaşması yavaşlar. ${K8(1627)}</li>
    <li><strong>Hiperfibrinoliz:</strong> görülebilir; intraoperatif kaybı azaltmak için antifibrinolitik kullanımının gerekçesidir. ${K8(1627)}</li>
  </ol>
  <p>Profilaksinin zamanlaması ve heparin yönetimi <a href="#/dersler/klinik/04c">Ders 04c</a>’de, ilaçlar <a href="#/dersler/farmakoloji/24d">Farmakoloji 24d</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-tik">
  <h2>Travmaya bağlı koagülopati: resüsitasyondan bağımsız başlar</h2>
  <p class="intro">Asidoz, hipotermi ve dilüsyon travma koagülopatisini ağırlaştırır. Kontrolsüz kanama travma ölümlerinin sık nedenidir. Resüsitasyondan bağımsız akut koagülopati de gelişebilir. Travmaya bağlı koagülopati (TİK), hemostaz bozukluğu ve erken artmış fibrinolizdir. ${K8(1627)}</p>
  ${sekil('tik', 'Hipoperfüzyon endotelde neyi değiştirir?', `Glikokaliks kalınlığı, molekül sayıları ve etki büyüklükleri şematiktir. ${K8('1627–1628')}`)}
  <ul>
    <li><strong>Aktive protein C (APC):</strong> faktör Va ve VIIIa’yı inhibe edince trombin azalır; PAI-1’i inhibe edince fibrinoliz artar. APC etkinliği hipoperfüzyon ve yaralanma ağırlığıyla birlikte yükselir. ${K8(1627)}</li>
    <li><strong>Endotelyal glikokaliks:</strong> endoteli kaplayan jelsi örtü doku hasarı, hipoperfüzyon, katekolamin ve inflamasyonla yıkılır. Sindekan-1, hiyalüronik asit, heparan sülfat ve kondroitin sülfat açığa çıkar; buna “otoheparinizasyon” denir. Yıkım ürünleri inflamasyon, koagülopati ve artmış mortaliteyle ilişkilidir. ${K8(1627)}</li>
    <li><strong>Trombosit:</strong> sayı normal olsa da işlev bozulabilir. ${K8(1627)} Resüsitasyondan önce bile ADP, araşidonik asit ve kolajene yanıt azalmıştır. Olası neden, yaralı dokudan yayılan ADP’nin yol açtığı “trombosit tükenmişliği”dir. ${K8(1628)}</li>
    <li><strong>Erimeye yatkın pıhtı:</strong> ADP’ye duyarsızlaşma, pıhtının t-PA aracılı fibrinolize yatkınlığıyla ilişkilidir. CRASH-2’de erken traneksamik asit (TXA) mortaliteyi azaltmıştır. ${K8(1628)}</li>
  </ul>
  <p>Trombomodulin, baz açığı ve hasar kontrol resüsitasyonu <a href="#/dersler/resus/01a">Resüsitasyon 01a</a>’da; protein C’nin normal görevi <a href="#/dersler/fizyoloji/72">Fizyoloji 72</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-tromboz">
  <h2>Tromboza yatkınlık: tek etken çoğu kez yetmez</h2>
  <p class="intro">Trombofili kalıtsal veya edinilmiş tromboz yatkınlığıdır. En sık alt ekstremite derin ven trombozuyla (DVT) ortaya çıkar. Staz, endotel hasarı ve hiperkoagülabilite (Virchow triadı) birlikte işler; tek etken sıklıkla klinik tromboz yapmaz. ${K8(1628)}</p>
  ${sekil('leiden', 'Faktör V Leiden’de APC direnci nasıl gelişir?', `Moleküller şematiktir. ${K8(1628)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <caption>Perioperatif tromboz için risk etkenleri ${K8(1628)}</caption>
    <thead><tr><th>Yüksek risk</th><th>Orta risk</th></tr></thead>
    <tbody><tr>
      <td>Heparine bağlı trombositopeni; antitrombin, protein C ya da protein S eksikliği; antifosfolipid antikor sendromu ${K8(1628)}</td>
      <td>Faktör V Leiden; protrombin G20210A; hiperhomosisteinemi; disfibrinojenemi; ameliyat sonrası protrombotik durum; malignite; immobilizasyon ${K8(1628)}</td>
    </tr></tbody>
  </table></div>
  <ul>
    <li><strong>Sıklık:</strong> venöz tromboembolili hastaların neredeyse %50’sinde kalıtımsal yatkınlık bulunur. Faktör V Leiden beyaz ırkın yaklaşık %5’ini etkiler; protrombin mutasyonu plazma protrombinini artırır. Antitrombin, protein C ve S mutasyonları daha seyrektir. Penetrans kan grubu, cinsiyet ve başka etkenlere göre değişir. ${K8(1628)}</li>
    <li><strong>Tetikleyiciler:</strong> oral kontraseptif, gebelik, immobilite, enfeksiyon, cerrahi, travma, obezite, malignite. ${K8(1628)}</li>
    <li><strong>Tarama:</strong> belirtisiz hastayı rastgele taramak yararlı değildir. Kişisel ve ailesel tromboz öyküsü ile ilaçlar daha çok bilgi verir. ${K8(1628)}</li>
    <li><strong>Antikoagülasyon:</strong> tetikleyici, öykü ya da kuşkulu test yoksa uzun süreli profilaksinin riski yararından fazladır. Trombotik komplikasyondan sonra sıklıkla ömür boyu sürer. ${K8(1628)}</li>
  </ul>
  <p><strong>Antifosfolipid sendromu (APS)</strong> venöz ya da arteriyel tromboz ve yineleyen gebelik kaybıyla giden otoimmün hastalıktır; tek başına ya da lupus, romatoid artritle birlikte görülür. DVT’lerin %10’u, gebelik morbiditesinin %6’sıyla ilişkilidir. Lupus antikoagülanı, antikardiyolipin ya da anti-β₂-glikoprotein I pozitiftir. ${K8(1628)}</p>
  <p>Fosfolipid bağlayan proteinlere karşı gelişen antikorlar testteki fosfolipitle etkileşir. aPTT hafif uzayabilir ama kanama değil tromboz riski artar. Ameliyat öncesi izole aPTT uzamasında akla getirin. Tromboz geçiren hasta genellikle ömür boyu antikoagülan alır. ${K8(1628)} Lupusla ilişkisi <a href="#/dersler/klinik/33a">Ders 33a</a>’dadır.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-hit">
  <h2>Heparine bağlı trombositopeni: düşük sayı, yüksek tromboz</h2>
  <p class="intro">Heparine bağlı trombositopeni (HİT), otoimmün bir ilaç reaksiyonudur. Kitap genel sıklığı %5 olarak verir. ${K8(1628)} Risk hasta grubuna ve heparin türüne göre değişir. ${K8(1629)} Öteki ilaç trombositopenilerinden farkı, trombositi etkinleştirip venöz ve arteriyel tromboz yapmasıdır. Trombositopeni genellikle hafif–orta düzeydedir. ${K8(1628)}</p>
  ${sekil('hit', 'Heparin–trombosit faktörü 4 (PF4)–IgG: antikordan pıhtıya', `Yapılar şematiktir. ${K8('1628–1629')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <caption>HİT’te risk ${K8(1629)}</caption>
    <tbody>
      <tr><td>Kadın cinsiyet</td><td>OR 2,37 (%95 GA 1,37–4,09) ${K8(1629)}</td></tr>
      <tr><td>Cerrahi hasta (dahiliyeye göre)</td><td>OR 3,25 (%95 GA 1,98–5,35) ${K8(1629)}</td></tr>
      <tr><td>Anfraksiyone heparin / düşük molekül ağırlıklı heparin</td><td>Mutlak risk %2,6 / %0,2 ${K8(1629)}</td></tr>
      <tr><td>Baypas</td><td>Anti-PF4 antikoru %50’ye kadar; HİT sıklığı öteki cerrahilere benzer ${K8(1629)}</td></tr>
      <tr><td>HİT gelişince tromboz</td><td>Mutlak risk %30–75 ${K8(1629)}</td></tr>
    </tbody>
  </table></div>
  <ul>
    <li><strong>Ne zaman düşünün?</strong> Heparin sırasında ya da sonrasında tromboz veya trombositte ≥%50 düşüş olduğunda. Tablo 5–14. günde, daha önce heparin alanlarda 1 gün içinde başlayabilir. ${K8(1629)}</li>
    <li><strong>Doğrulayın:</strong> HİT klinik tanıdır, antikor testiyle kesinleştirilir. ELISA duyarlıdır. Serotonin salınım testi (SRA) heparine bağlı trombosit aktivasyonunu gösterir. ELISA pozitif, SRA negatifse hastada muhtemelen HİT yoktur. ${K8(1629)}</li>
    <li><strong>Heparini hemen kesin:</strong> anfraksiyone ve düşük molekül ağırlıklı heparin, heparinli kateter ve yıkama sıvısı dahil. ${K8(1629)}</li>
    <li><strong>Heparin dışı antikoagülan başlayın:</strong> kitap doğrudan trombin inhibitörlerini (bivalirudin, argatroban, lepirudin) ve varfarine geçişte hedef INR’ye dek tedaviyi tarif eder. Doğrudan oral antikoagülanları araştırma aşamasında sayar. ${K8(1629)}</li>
    <li><strong>Tek başına varfarin kontrendikedir:</strong> başta protein C ve S azalır, pıhtılaşma eğilimi artar. ${K8(1629)}</li>
    <li><strong>Trombosit transfüzyonu:</strong> kitap bunu derin trombositopeni (&lt;20 × 10⁹/L) ile kanamanın birlikte olduğu durumla sınırlar. ${K8(1629)}</li>
    <li><strong>Sonra:</strong> kompleksler tipik olarak 3 ayda temizlenir. Anfraksiyone heparin mümkünse yeniden verilmez; komplekslerin yokluğu kesinleşince kısıtlı perioperatif kullanım bildirilmiştir. Yüksek titrede plazmaferez hematologla tartışılır; baypasta bivalirudin seçenektir. ${K8(1629)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Kitaptaki duyarlılık karşılaştırması yanıltıcıdır, SRA trombositleri etkinleştiren antikorları özgül olarak gösterir. Lepirudinin AB ruhsatı geri çekilmiştir, uygun hastalarda doğrudan oral antikoagülanlar seçenektir ve varfarin trombosit sayısı toparlanmadan başlanmaz.</div>
  <p>Klinik olasılık için 4T skoru <a href="#/dersler/klinik/33b">Ders 33b</a>’de, heparin farmakolojisi <a href="#/dersler/farmakoloji/24b">Farmakoloji 24b</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Masif transfüzyon, DİK ve travma koagülopatisi, tromboz ve HİT üzerine üç soru. Her önermeyi ayrı değerlendirin.</p>
  <div data-viz="mtf" data-q="kl34b-1"></div>
  <div data-viz="mtf" data-q="kl34b-2"></div>
  <div data-viz="mtf" data-q="kl34b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl34b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Travma sonrası iki ünite ES’ye rağmen kan basıncı 90 mmHg’nin altında kalan, hipotermik bir hastada cerrahi alandan ve damar girişlerinden yaygın sızıntı var. Kitaptaki SFGH ve ilk tedavi şemalarına göre nasıl ilerlersiniz? ${K8("1609–1610")} ${K8(1613)}</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Protokolü başlatın:</strong> 2 ünite ES’den sonra kan basıncı 90 mmHg’nin altındadır; masif transfüzyon ölçütü karşılanır. Hct, PT, PTT, fibrinojen ve trombosit sayısı izlenir. ${K8(1610)}</li>
    <li><strong>Cerrahi nedeni ve ısıyı düzeltin:</strong> yaygın sızıntı koagülopatiyi düşündürür, ama önce cerrahi hemostaz eksikliği giderilir ve hipotermi tedavi edilir. ${K8(1613)}</li>
    <li><strong>Ayırıcı tanıyı sayın:</strong> dilüsyonel trombositopeni, faktör V/VIII eksikliği, DİK benzeri sendrom, transfüzyon reaksiyonu. ${K8(1609)} Bu hastada resüsitasyondan bağımsız TİK de düşünülür. ${K8(1627)}</li>
    <li><strong>Örnek alın:</strong> PT, PTT, fibrinojen, trombosit; varsa TEG ya da ROTEM. ${K8(1611)} ${K8(1613)}</li>
    <li><strong>Örüntüye göre ürün verin:</strong> yalnız PT ve PTT uzunsa TDP; trombosit düşükse veya işlev bozukluğu düşünülüyorsa 5–10 ünite trombosit ve gerekirse desmopressin; fibrinojen ve trombosit düşük, PT ve PTT uzunsa kriyopresipitat ve trombosit. ${K8(1613)} Kayıp sürerken transfüzyon eşikleri izlenir. ${K8(1610)}</li>
    <li><strong>Fibrinolizi düşünün:</strong> erken TXA travmada mortaliteyi azaltmıştır. ${K8(1628)} Yerleşik DİK’te ise antifibrinolitik genel olarak kontrendikedir. ${K8(1627)}</li>
    <li><strong>Transfüzyon yükünü izleyin:</strong> iyonize kalsiyum, potasyum, vücut ısısı. ${K8('1612–1613')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Ortaya “hipoperfüzyon + doku hasarı” yazın. Bir kolda APC’nin Va/VIIIa ve PAI-1’i inhibe edişini, ötekinde glikokaliks yıkımı ve otoheparinizasyonu çizin; trombin azalmasını ve fibrinoliz artışını APC kolunda gösterin. Dıştan asidoz, hipotermi ve dilüsyonu ekleyin. ${K8(1627)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Fibrinojen 150 mg/dL’nin altında; seyrelme mi, DİK mi? ${K8('1612–1613')} (2) KPB sonrası trombosit sayısı yeterliyken neden kanar? ${K8(1627)} (3) Hasta heparin başlandıktan 5–14 gün sonra trombositopeni ve DVT geliştirdi; heparin yıkaması alıyor. Ne yaparsınız? ${K8(1629)}</div>
</section>

<section class="wrap blk ders-sec" id="kl34b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Seyrelme kadar hipotansiyonun süresi de belirleyicidir; erken ve yeterli resüsitasyon alan hasta birden fazla üniteyi tolere edebilir. ${K8(1609)}</li>
    <li>SFGH akışı: kan basıncı &lt;70 mmHg ise 2 ünite O grubu ES, sonrasında &lt;90 mmHg ise protokol; koagülopatide 4 ünite TDP ve 6 paket trombosit. ${K8(1610)}</li>
    <li>Trombosit 75 × 10⁹/L’nin altında dilüsyonel kanama riski artar, ama kararı sayı değil klinik verir. ${K8('1610–1611')}</li>
    <li>ES ve kristaloidle resüsitasyonda fibrinojen belirgin düşer; V ve VIII cerrahi sınırın altına nadiren iner. ${K8('1611–1613')}</li>
    <li>DİK’te tetikleyiciyi düzeltin, tüketileni yerine koyun; antifibrinolitik genel olarak kontrendikedir. ${K8(1627)}</li>
    <li>TİK’in çekirdeği APC, glikokaliks yıkımı ve trombosit işlev bozukluğudur. ${K8('1627–1628')}</li>
    <li>KPB’de dilüsyon, yüzey teması, hipotermi ve hiperfibrinoliz bir arada görülebilir. ${K8(1627)}</li>
    <li>HİT’te bütün heparini kesin, heparin dışı antikoagülan başlayın; tek başına varfarin vermeyin. ${K8(1629)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="34b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/34a">← Hasta kan yönetimi (PBM): restriktif transfüzyon eşikleri, bileşen stratejileri ve otolog kan koruma (ANH, hücre kurtarma)</a>
    ${hazir34c ? '<a href="#/dersler/klinik/34c">Sonraki: Viskoelastik koagülasyon testleri (TEG/ROTEM algoritması), TXA, faktör konsantreleri ve acil antikoagülan geri döndürme →</a>' : '<a href="#/dersler/klinik">Klinik dersleri →</a>'}
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler });

  VERI.sorular['kl34b-1'] = soru(1,
    'Masif transfüzyon ve buna bağlı koagülopati hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B49 · Masif transfüzyon',
    [
      { t: 'Masif transfüzyonda ölçülen trombosit sayısı, seyrelme modelinin hesapladığından daha düşük bulunur.', d: false, n: 'Yanlış. Ölçülen sayı hesaplanandan yüksektir; dalak ve kemik iliği dolaşıma trombosit salabilir [[K8 C1 s. 1610–1611]].' },
      { t: 'Kan kaybı eritrosit süspansiyonu ve kristaloidle karşılandığında, DİK olmasa da fibrinojen düzeyi belirgin düşer.', d: true, n: 'Doğru. Tam kanla ise DİK yoksa fibrinojen değişmez [[K8 C1 s. 1612–1613]].' },
      { t: 'Yeterli cerrahi hemostaz için faktör V düzeyinin normalin en az %50’si olması gerekir.', d: false, n: 'Yanlış. Faktör V için %5–20, faktör VIII için %30 yeterlidir [[K8 C1 s. 1611]].' },
      { t: 'San Francisco General Hospital akışında, 2 ünite eritrositten sonra kan basıncının 90 mmHg’nin altında kalması protokolü başlatma ölçütüdür.', d: true, n: 'Doğru. Öteki ölçüt, kan kaybının dolaşan kan hacmine ulaşmasıdır [[K8 C1 s. 1610]].' },
      { t: 'Miller, banka kanıyla klinik olarak anlamlı hiperkalemi için en az 120 mL/dakika hız bildirir.', d: true, n: 'Doğru. Bildirilen hız ≥120 mL/dakikadır. Kanla kaybedilen potasyum hesaba katılınca net kazanç yaklaşık 10 mEq/L’dir [[K8 C1 s. 1613]].' }
    ]);

  VERI.sorular['kl34b-2'] = soru(2,
    'DİK, travma ve kardiyopulmoner baypas koagülopatisi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B49–B50 · DİK, TİK ve KPB',
    [
      { t: 'Travmada aktive protein C, faktör Va ve VIIIa ile birlikte PAI-1’i de inhibe eder.', d: true, n: 'Doğru. Trombin üretimi azalır, fibrinoliz artar [[K8 C1 s. 1627]].' },
      { t: 'Yerleşik DİK’te antifibrinolitik tedavi rutin olarak önerilir.', d: false, n: 'Yanlış. Katastrofik trombotik komplikasyonlar nedeniyle genel olarak kontrendikedir [[K8 C1 s. 1627]].' },
      { t: 'Travmaya bağlı koagülopatide trombosit sayısı normalse trombosit işlevi de normaldir.', d: false, n: 'Yanlış. Sayı normalken ADP, araşidonik asit ve kolajene yanıt azalmış olabilir [[K8 C1 s. 1627–1628]].' },
      { t: 'Kardiyopulmoner baypas trombosit yüzeyindeki GpIb ve GpIIb/IIIa ekspresyonunu artırır.', d: false, n: 'Yanlış. Bu reseptörlerin ekspresyonu baskılanır, α-granül sayısı da azalır [[K8 C1 s. 1627]].' },
      { t: 'Endotelyal glikokaliks yıkımıyla açığa çıkan proteoglikanlar otoheparinizasyona yol açar.', d: true, n: 'Doğru. Glikokaliks antikoagülan özellikler taşır; açığa çıkan parçaları travma koagülopatisine katkıda bulunur [[K8 C1 s. 1627]].' }
    ]);

  VERI.sorular['kl34b-3'] = soru(3,
    'Kanama değerlendirmesi, tromboz eğilimi ve heparine bağlı trombositopeni (HİT) hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B50 · Hemostaz bozuklukları',
    [
      { t: 'Hafif hemofili A, von Willebrand hastalığı ve faktör XIII eksikliğinde standart koagülasyon testleri normal çıkabilir.', d: true, n: 'Doğru. Bu yüzden kanama öyküsü perioperatif kanamanın en önemli göstergesidir [[K8 C1 s. 1625]].' },
      { t: 'Faktör V Leiden’de mutasyon, faktör Va’nın aktive protein C ile yıkılmasına direnç kazandırır.', d: true, n: 'Doğru. Protrombotik durum beyaz ırkın yaklaşık %5’ini etkiler [[K8 C1 s. 1628]].' },
      { t: 'HİT tanısında heparin kesildikten sonra antikoagülasyona tek başına varfarinle başlanır.', d: false, n: 'Yanlış. Başlangıçta protein C ve S sentezi azalır ve pıhtılaşma eğilimi artar; tek başına varfarin kontrendikedir [[K8 C1 s. 1629]].' },
      { t: 'Antifosfolipid sendromunda aPTT uzayabilir, buna karşın kanama değil tromboz riski artar.', d: true, n: 'Doğru. Antikor testte kullanılan fosfolipitle etkileşir [[K8 C1 s. 1628]].' },
      { t: 'Üremik trombosit işlev bozukluğunda desmopressin, endotelden vWF salınımını artırarak etki eder.', d: true, n: 'Doğru. Doz 0,3 µg/kg’dır; vWF’den zengin kriyopresipitat öteki seçenektir [[K8 C1 s. 1627]].' }
    ]);
})();
