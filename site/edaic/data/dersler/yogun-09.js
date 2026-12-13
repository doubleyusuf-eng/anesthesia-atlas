VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const A = (s) => `[[K8 C1 s. ${s}]]`;
  const B = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb09_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (ad, bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${ad}</caption><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['prob', 'Prob, bölge, yöntem'],
    ['normal', 'Normal akciğer'],
    ['ptx', 'Pnömotoraks'],
    ['efuzyon', 'Plevral efüzyon'],
    ['bcizgi', 'B çizgileri ve konsolidasyon'],
    ['blue', 'BLUE protokolü'],
    ['damar', 'Damar yolu'],
    ['dvt', 'Derin ven trombozu'],
    ['sok', 'Şok matrisi'],
    ['eit', 'Empedans tomografisi'],
    ['diger', 'Diğer alanlar ve kanıt'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/yogun/09'] = {
    grup: 'dersler',
    eyebrow: 'Yoğun bakım · Bölüm 9 · Ders 09 · Miller ek',
    baslik: 'Akciğer ultrasonu (BLUE protokolü, pnömotoraks, B çizgileri, efüzyon) ve YBÜ POCUS (vasküler, şok matrisi, gastrik/optik US)',
    lede: `Akciğer ultrasonunda çoğunlukla organı değil, plevranın ürettiği artefaktları okursunuz. ${A(1370)} ${B(1106)} Bu işaretler ven, kalp ve vena kava bulgularıyla birleşince dispnenin ve şokun ayırıcı tanısı yatak başında daralır. ${A(1371)} ${B(1108)}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb09-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb09-prob">
  <h2>Önce prob, bölge ve yöntem</h2>
  <p class="intro">Yatak başı ultrason (POCUS), fizik muayeneyi ve monitörleri hızlı, tekrarlanabilir bir bakışla güçlendirir. ${B(1105)} Akciğer ultrasonu çocuk ve erişkinlerde ameliyat çevresinde, acilde ve yoğun bakımda kullanılır. ${A(1369)} Pratik, düşük maliyetli ve radyasyonsuzdur. ${A(1370)} Sistematik inceleme bilgisayarlı tomografiyle (BT) karşılaştırılabilir klinik bilgi sağlayabilir. ${A('1369–1370')}</p>
  ${sekil('prob', 'Frekansı değiştirin: ayrıntı mı, derinlik mi?', `Yüksek frekans plevrayı ayrıntılı gösterir ancak derine erişimi sınırlıdır; düşük frekans plevral boşluğa ve akciğere ulaşır. ${A(1370)}`, `Frekans aralıkları kitaptandır; ışın ve derinlik çizimi şematiktir. ${A(1370)}`)}
  ${tablo('Akciğer incelemesinde prob seçimi', ['Prob', 'Frekans', 'Ne için?'], [
    ['Lineer', `10–12 MHz ${A(1370)}`, `Plevra ve pnömotoraks gibi yüzeysel değişiklikler. Kaburgalar geniş alana erişimi engeller; derin yapıları değerlendirmek zorlaşır. ${A(1370)}`],
    ['Düşük frekanslı', `1–5 MHz ${A(1370)}`, `Derinlik gerektiren supradiyafragmatik yapılar: plevral boşluk ve akciğer. ${A(1370)}`],
    ['Tek probla inceleme', `5–7 MHz; sıklıkla 5 MHz mikrokonveks ${A(1370)}`, `Küçük, eğimli uç interkostal aralıktan bakar. Konveks ve faz dizilimli prob da kullanılabilir. ${A(1370)}`]
  ])}
  <p>Frekans, çözünürlük ve derinlik ilişkisinin fiziği <a href="#/dersler/fizik/23">Ultrason</a> dersindedir.</p>
  ${sekil('bolge', 'Supin hastada bir hemitoraksın altı bölgesi', `Acil durumda her hemitoraksta en az altı bölge: iki anterior, iki lateral, iki posterior. ${A(1370)}`)}
  <ul>
    <li><b>Tam muayene:</b> ön, yan ve arka akciğer iki taraflı değerlendirilir. ${A(1370)} İki anterior bölgeyi üçüncü interkostal boşluk ayırır. ${A(1370)} Rutin incelemede en yaygın olanlar 8 ve 12 bölgeli protokollerdir. ${A(1370)}</li>
    <li><b>I-AIM:</b> Endikasyon → Kazanım (görüntü alma) → Yorumlama → Tıbbi karar verme. ${A(1370)}</li>
    <li><b>Kayıt:</b> makine ayarlarını başta düzeltin; akciğer hareketini görmek için 1–2 solunum döngüsünü videoya alın. ${A(1370)}</li>
    <li><b>Kullanım alanı:</b> pnömotoraks, interstisyel sendrom (kardiyojenik ya da geçirgenlik artışına bağlı ödem), konsolidasyon ve plevral efüzyon. ${A(1370)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb09-normal">
  <h2>Normal akciğer: kayan bir çizgi ve artefaktları</h2>
  <p class="intro">Hava, doku ve kemik arasındaki akustik empedans farkı büyüktür; havalı akciğer ultrasonu iletmez. ${A(1370)} ${B(1106)} Gerçek yapı olarak plevral çizgi görülür, altındaki her şey gürültü ya da artefakttır. ${B(1106)} Akut akciğer bozukluklarının çoğu yüzeyi de tuttuğu için bu sınırlı bakış yine de işe yarar. ${A(1371)}</p>
  ${sekil('normal', 'B-mod ve M-mod yan yana', `Kaymayı açıp kapatın: kayma olduğunda plevranın altı kumsal, üstü gökyüzü görünümündedir. ${B(1106)}`, `Görüntüler şematiktir. Plevral çizgi Şekil 41.27’de kaburgaların yaklaşık 0,5 cm altında, Şekil 83.1’de ise 2 cm derinliktedir. ${A(1370)} ${B(1106)}`)}
  <ol>
    <li><b>Kaburgaları bulun.</b> Hiperekoik yüzeyleri ve belirgin gölgeleri ilk işarettir. ${A(1370)}</li>
    <li><b>Plevral çizgiyi bulun.</b> Kotların arasında, yaklaşık 0,5–1,0 cm daha derinde parlak ve hafif kavisli çizgidir. ${A(1370)}</li>
    <li><b>Kaymaya bakın.</b> Visseral plevra parietal plevra üzerinde hareket eder. ${A('1370–1371')} Çizgi “bir dal üzerinde yürüyen karıncalar” gibi parıldar. ${B(1106)} Hareket diyaframa yakın bölgede, apekse yakın bölgeden büyüktür. ${A(1371)}</li>
  </ol>
  ${tablo('Üç temel artefakt', ['İşaret', 'Görünüm ve oluşum', 'Normalde'], [
    ['A çizgisi', `Plevranın altında eşit aralıklı, yatay, hiperekoik tekrarlar. ${A(1371)} Plevral çizgi ile üstündeki yumuşak doku arasındaki yansımalardan doğar. ${B(1106)}`, `Beklenir. ${B(1106)}`],
    ['Akciğer kayması', `Plevranın parıldaması ve altında granüler görünüm. ${B(1106)} M-modda üstte sabit yatay çizgiler (“gökyüzü”), altta “kumsal”: <b>deniz/sahil işareti</b>. ${B(1106)}`, `Beklenir. ${B(1106)}`],
    ['B çizgisi', `Plevradan ekranın altına kesintisiz inen, lazer benzeri parlak dikey artefakt. ${A(1371)} Kaymayla birlikte hareket eder ve A çizgilerini siler. ${A(1371)} Kitap bu bulguyu interlobüler septumdaki yankılanmayla açıklar, “kuyruklu yıldız” ya da “akciğer roketi” de denir. ${B(1106)}`, `Bir kaburga aralığında 1–2 tane, özellikle bağımlı alanlarda normal olabilir. ${B(1106)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="yb09-ptx">
  <h2>Pnömotoraks: kumsal barkoda döner</h2>
  <p class="intro">Plevra yaprakları arasına hava girince temas kaybolur: kayma biter, B çizgisi oluşamaz, A çizgileri baskınlaşabilir. ${B(1106)}</p>
  ${sekil('nokta', 'Akciğer noktasını arayın', `Probu yana kaydırın. Akciğer noktasında inspirasyonda barkod görünümü aniden granüler örüntüye geçer. ${A('1370–1371')}`, 'Toraks kesiti ve M-mod kaydı şematiktir.')}
  <div class="cols">
    <div class="card"><h3>Pnömotoraks lehine bulgular</h3><ul>
      <li>Akciğer kayması yok. ${A(1371)}</li>
      <li>B çizgisi yok. ${A(1371)}</li>
      <li>Akciğer atımı yok. ${A(1371)}</li>
      <li>Akciğer noktası var. ${A(1371)}</li>
      <li>M-modda “sahil” kaybolur, bütün alan sabit yatay çizgilerle dolar: <b>barkod işareti</b>. ${B(1106)}</li>
    </ul></div>
    <div class="card"><h3>Kaymayan her akciğer pnömotoraks değildir</h3><ul>
      <li>Adezyonlar kaymayı önleyebilir. ${B(1106)}</li>
      <li>Bronşiyal entübasyonda da kayma kaybolabilir. ${B(1106)}</li>
      <li>Kötü görüntü kalitesi yanlış pozitifliğe yol açabilir. ${B(1106)}</li>
    </ul></div>
  </div>
  <p><b>Akciğer noktası</b>, aynı yerde solunumla kaymanın belirip kaybolmasıdır. ${A(1371)} Geçişte hareketli B çizgileri veya değişen A çizgileri de görülebilir. ${A(1371)} Bazı çalışmalarda akciğer noktasının toraks BT’sine göre özgüllüğü %100’dür. ${B(1106)} Ultrasonun duyarlılığı BT’ninkine benzer. ${A(1371)} Kitaptaki karşılaştırmalarda sırtüstü çekilen göğüs grafisinden daha iyi sonuç vermiştir. ${B(1106)}</p>
</section>

<section class="wrap blk ders-sec" id="yb09-efuzyon">
  <h2>Plevral efüzyon: sıvı pencere açar</h2>
  <p class="intro">Hava ultrasonu durdurur, sıvı iletir. ${B("1106–1107")} Bu yüzden plevral çizginin altında koyu bir boşluk ve onun arkasındaki yapılar görünür. ${B('1106–1107')}</p>
  ${sekil('efuzyon', 'Sıvı derinliği ve sinüzoid işareti', `Derinliği artırın. Ön plevral hat ile akciğer arasındaki uzaklığın 5 cm’yi aşması, 500 mL’den fazla sıvıyla ilişkilendirilmiştir. ${B(1107)}`, `Kesit ve M-mod eğrisi şematiktir. Kitaptaki ilişki kesin hacim hesabı sağlamaz. ${B(1107)}`)}
  <ul>
    <li><b>Yer:</b> en iyi arka aksiller hattan görülür. ${B(1107)} Büyük efüzyonda atelektatik akciğer sıvı içinde yüzebilir. ${B(1107)}</li>
    <li><b>Sinüzoid işareti:</b> parietal ve visseral plevra arasındaki, genellikle anekoik boşlukta akciğerin solunumla hareketidir. ${A(1371)}</li>
    <li><b>Sıvının niteliği:</b> ekojenik materyal eksüda veya kanama düşündürür. ${A(1371)} Transüdaların çoğu anekoiktir; bazı eksüdalar da anekoik olabilir. ${A(1371)}</li>
    <li><b>Altındaki akciğer:</b> B çizgisinin plevral çizgi yerine akciğer yüzeyinden çıkması havalanmanın sürdüğünü gösterir. ${A(1370)}</li>
    <li><b>Göğüs grafisiyle karşılaştırma:</b> tanıda eşdeğer ya da üstündür; miktarı ve yeri de gösterir. ${B(1107)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb09-bcizgi">
  <h2>Havadan sıvıya: B çizgisi, birleşme, konsolidasyon</h2>
  <p class="intro">Alveolar-interstisyel sendromda B çizgilerinin sayısı, yoğunluğu ve düzensizliği artar. ${B(1107)} Ağır konsolidasyonda doku görünümü ortaya çıkabilir. ${B(1107)}</p>
  ${sekil('bcizgi', 'Havalanma azaldıkça ekran nasıl değişir?', `Seyrek B çizgilerinden birleşen B çizgilerine, oradan hava bronkogramlı konsolidasyona ilerleyin. ${A('1370–1371')} ${B(1107)}`, 'Kaydırıcı bir ölçüm değildir; basamaklar şematiktir.')}
  <h3>İnterstisyel sendrom</h3>
  <ul>
    <li><b>Pozitif bölge:</b> uzunlamasına düzlemde iki kaburga arasında üç ya da daha fazla B çizgisi. ${A(1371)} Yoğun bakım bölümü ise bir aralıkta “üçten fazla” çizgiyi patolojik kabul eder. ${B(1107)}</li>
    <li><b>Aralık:</b> Şekil 41.27’deki interstisyel sendrom örneğinde çizgiler 7 mm ya da daha az aralıklıdır. ${A(1370)}</li>
    <li><b>Anlamı:</b> interlobüler septumun ödemle kalınlaşması veya alveolar ödem. ${B(1107)} Birleşik B çizgileri ağır pulmoner ödem ya da yaygın alveolar kanama gibi durumlarda alveolar sendromu düşündürür. ${B(1107)}</li>
    <li><b>Nedenler:</b> pulmoner ödem, pnömoni, ARDS. ${B(1107)} Ödemin mekanizması: <a href="#/dersler/yogun/04a">Ders 04a</a>.</li>
  </ul>
  <h3>Konsolidasyon</h3>
  <p>Subplevral zayıf ekojenik ya da doku benzeri alandır. ${A(1371)} Ağır konsolidasyon ve atelektazide ses dokudan geçer; parlak hava bronkogramları ve damarlar seçilebilir, akciğer karaciğere benzeyebilir (<b>hepatizasyon</b>). ${B(1107)}</p>
  <div class="cols">
    <div class="card"><h3>Olası nedenler</h3><ul>
      <li>Enfeksiyon ${A(1371)}</li>
      <li>Pulmoner emboli ${A(1371)}</li>
      <li>Akciğer kanseri ve metastaz ${A(1371)}</li>
      <li>Kompresyon ya da obstrüktif atelektazi ${A(1371)}</li>
      <li>Akciğer kontüzyonu ${A(1371)}</li>
    </ul></div>
    <div class="card"><h3>Nedeni ayırmak için bakın</h3><ul>
      <li>Derin sınırın niteliği ${A(1371)}</li>
      <li>Uzak sınırda kuyruklu yıldız artefaktları ${A(1371)}</li>
      <li>Hava veya sıvı bronkogramı ${A(1371)}</li>
      <li>İçindeki damar örüntüsü ${A(1371)}</li>
    </ul></div>
  </div>
  ${tablo('Örüntüden olası tanıya', ['Tablo', 'Ultrason'], [
    ['KOAH alevlenmesi', `Nispeten normal akciğer ultrasonu ${B(1107)}`],
    ['Kardiyojenik pulmoner ödem', `Artmış B çizgileri ve plevral efüzyonlar ${B(1107)}`],
    ['Pnömoni ve ARDS', `Artmış B çizgileri, konsolidasyon ve eksüdatif yapışıklık nedeniyle <b>azalmış kayma</b> ${B(1107)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="yb09-blue">
  <h2>BLUE protokolü: dispnede üç işaret ve venöz inceleme</h2>
  <p class="intro">Üç soruya var/yok yanıtı verilir: ön akciğer kayması, önde iki kaburga arasında çoklu B çizgileri, posterolateral alveolar ve/veya plevral sendrom (PLAPS). ${A(1371)} Venöz incelemeyle birleştirildiğinde akut solunum yetmezliği için bildirilen doğruluk %90,5’tir. ${A(1371)}</p>
  ${sekil('blue', 'Kaymadan tanıya', `Bulguları seçerek dallarda ilerleyin. ${A(1371)}`, `Algoritma kesin tanı koydurmaz; %90,5 doğruluğa giden yolu gösterir. ${A(1371)}`)}
  ${tablo('Dalların sonu', ['Kayma', 'Devamı', 'Yönlendirdiği tanı'], [
    ['Var', 'B profili', `Pulmoner ödem ${A(1371)}`],
    ['Var', 'A profili → trombozlu ven', `Pulmoner emboli ${A(1371)}`],
    ['Var', 'A profili → serbest ven → PLAPS var', `Pnömoni ${A(1371)}`],
    ['Var', 'A profili → serbest ven → PLAPS yok', `KOAH ya da astım ${A(1371)}`],
    ['Kaymadan bağımsız (aşağıdaki nota bakın)', 'A/B ya da C profili', `Pnömoni ${A(1371)}`],
    ['Yok', 'Çoklu B çizgileri', `Pnömoni ${A(1371)}`],
    ['Yok', 'A çizgileri → akciğer noktası var', `Pnömotoraks ${A(1371)}`],
    ['Yok', 'A çizgileri → akciğer noktası yok', `Başka tanı yöntemleri ${A(1371)}`]
  ])}
  <div class="note plain"><b>Atlas notu.</b> Çeviride orta dal “Yok” olarak basılmıştır (${A(1371)}), ancak özgün BLUE protokolünde bu dal kaymadan bağımsızdır. A/B profilinde bir akciğerde A, ötekinde B örüntüsü vardır; C profili ön bölgede konsolidasyondur.</div>
</section>

<section class="wrap blk ders-sec" id="yb09-damar">
  <h2>Damar yolu: iğneyi gerçek zamanlı izleyin</h2>
  <p class="intro">Ultrason işlemden önce anatomiyi ve damar açıklığını doğrular; tercih edilen kullanım ise işlem sırasında gerçek zamanlı rehberliktir. ${B(1105)}</p>
  ${sekil('damar', 'Kısa eksen mi, uzun eksen mi?', `İğneyi ilerletin ve iki kesitte neyin göründüğünü karşılaştırın. ${B('1105–1106')}`, 'Damar ve iğne şematiktir.')}
  ${tablo('İki temel teknik', ['Teknik', 'Üstün yanı'], [
    ['Kısa eksen, düzlem dışı iğne', `Çevredeki yapıları gösterir, daha az eğitim ister; bazı çalışmalarda başarı oranı daha yüksektir. ${B('1105–1106')} Gerçek zamanlı kısa eksen için özel öneri vardır, ancak dayandığı sonuçlar daha zayıftır. ${B(1106)}`],
    ['Uzun eksen, düzlem içi iğne', `Arka duvar ponksiyonunu azaltabilir. ${B('1105–1106')}`]
  ])}
  <ul>
    <li><b>İnternal juguler ve femoral ven:</b> en güçlü öneri bu bölgelerdedir (derece 1A). ${B('1105–1106')}</li>
    <li><b>Subklavyen ve aksiller ven:</b> başarıyı artırabilir, komplikasyonu azaltabilir; kanıt kesin değildir. ${B(1106)}</li>
    <li><b>Arter:</b> gerçek zamanlı rehberlik kanülasyon süresini ve hematomu azaltır. ${B(1106)} Kardiyak kateterizasyon çalışmasında ultrason, radyal arterde zor erişim sıklığını azaltmıştır. ${B(1106)} Çalışmada zor erişim beşten fazla deneme veya 5 dakikayı aşan girişim olarak tanımlanmıştır. ${B(1106)}</li>
    <li><b>YBÜ’de değeri neden yüksek?</b> Periferik ödem, periferik damar hastalığı ve zayıf nabız zor erişimi artırır. ${B(1106)} Periferik damarlar da ultrasonla kanüle edilebilir. ${B(1105)}</li>
  </ul>
  <p>İğne–ışın düzlemi ilişkisinin ayrıntısı: <a href="#/dersler/klinik/23a">periferik sinir blokları, 23a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb09-dvt">
  <h2>Derin ven trombozu: bastırınca kapanmayan ven</h2>
  <p class="intro">Proksimal derin ven trombozu (DVT), femoral ve popliteal venlerin sıkıştırılabilirliği iki boyutlu ultrasonla uzunlukları boyunca sınanarak yatak başında tanınabilir. ${B(1106)}</p>
  ${sekil('dvt', 'Probla bastırın', `İncelemenin sorusu sıkıştırılabilirliktir: açık ven kapanır, trombozlu ven kapanmaz. ${B(1106)}`, 'Kesit ve uygulanan bası şematiktir.')}
  <ul>
    <li>DVT, cerrahi sonrası ve yoğun bakım hastalarında yaygındır; pulmoner emboliye yol açabilir. ${B(1106)}</li>
    <li>Deneyimsiz uygulayıcılarla yapılan bir çalışmada bile duyarlılık %86, özgüllük %96 bulunmuştur. ${B(1106)}</li>
    <li>Geleneksel yol, sonografi uzmanının incelemesi ve resmî yorumdur. ${B(1106)} Yoğun bakımcının POCUS’u tanı süresini kısaltabilir ve uzman yokken de yapılabilir. ${B(1106)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Kitabın çevirisi “popliteal arter” der (${B(1106)}), doğrusu popliteal <b>ven</b>dir. Sıkıştırma testi venin kapanıp kapanmadığına bakar.</div>
</section>

<section class="wrap blk ders-sec" id="yb09-sok">
  <h2>Şok matrisi: kalp, vena kava ve akciğer birlikte</h2>
  <p class="intro">Nedeni bilinmeyen şokta tek bulgu yetmez; kalp, perikart, vena kava inferior (VKİ) ve akciğer bulgularının bileşimi ayırıcı tanıyı daraltır. ${B(1108)}</p>
  ${sekil('sok', 'Şok tipini seçin, bulguları karşılaştırın', `Kalp, perikart, VKİ ve akciğer her seçimde Tablo 83.3’teki bulguya göre değişir. ${B(1108)}`, `Hareket ve boyutlar şematiktir. B çizgisi olmayan örneklerde A çizgileri çizilmiştir. ↑/↓ ve +/− olası farklı bulguları gösterir. ${B(1108)}`)}
  ${tablo(`Şok tipine göre bulgular ${B(1108)}`, ['Kategori', 'Şok tipi', 'LV işlevi', 'RV işlevi', 'Perikart efüzyonu', 'VKİ', 'Akciğer kayması', 'B çizgileri', 'RVSP', 'KD/VTI'], [
    ['Ard yük', 'Distribütif', '↑', '↑', '−', 'verilmemiş', '+', '−', '−', '<b>Yüksek</b>'],
    ['Ön yük', 'Hipovolemik', '↑', '↑', '−', '<b>Kollabe</b>', '+', '−', '−', 'Düşük'],
    ['Kardiyojenik', 'LV yetmezliği', '<b>↓</b>', '↑/↓', '−', 'Şişkin', '+', '<b>+</b>', '↑', 'Düşük'],
    ['Kardiyojenik', 'RV yetmezliği', '↑', '<b>↓</b>', '−', 'Şişkin', '+', '−', '↑/↓', 'Düşük'],
    ['Kardiyojenik', 'Akut koroner sendrom', '<b>Duvar hareket bozukluğu</b>', '↑/↓', '−', 'Şişkin', '+', '+', '↑', 'Düşük'],
    ['Kardiyojenik', 'Kapak hastalığı', '↑/↓', '↑/↓', '−', 'Şişkin', '+', '+/−', '↑', 'Düşük'],
    ['Obstrüktif', 'Tamponad', '↑', '↑', '<b>+</b>', 'Şişkin', '+', '−', '−', 'Düşük'],
    ['Obstrüktif', 'Pnömotoraks', '↑', '↑', '−', 'Şişkin', '<b>−</b>', '−', '−', 'Düşük']
  ])}
  <p>LV, sol ventrikül; RV, sağ ventrikül; RVSP, sağ ventrikül sistolik basıncı; KD, kalp debisi; VTI, hız–zaman integrali. ${B(1108)} Kitaptaki “Sistem” sütununda yalnız kapak hastalığı + işaretlidir; bu başlık açıklanmamıştır. ${B(1108)}</p>
  <div class="note"><b>Tuzak.</b> Bu belirtiler özellikle karışık şokta ne duyarlı ne özgüldür. ${B(1108)} Klinik ve fizyolojik durumla birlikte yorumlayın. ${B(1108)}</div>
  <p>Odaklı kardiyak ultrason her iki ventrikülde sistolik işlev bozukluğunu veya genişlemeyi, perikart efüzyonunu, büyük kalp içi kitleleri ve ağır kapak hastalığını gösterebilir. ${B(1107)} Yüksek dolum basınçları ve sıvı yanıtlılığı hakkında tahmin sağlar. ${B(1107)} Kardiyak patolojide fizik muayeneden daha doğrudur. ${B(1108)} Arrest ve resüsitasyonda da değerlidir; tedaviye yanıtı izlemek için tekrarlanır. ${B(1108)}</p>
  <p>Pencereler <a href="#/dersler/klinik/35a">35a</a>’da; tamponad, pulmoner emboli ve VKİ ile sıvı yanıtlılığı <a href="#/dersler/klinik/35b">35b</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="yb09-eit">
  <h2>Elektrik empedans tomografisi: havanın haritası</h2>
  <p class="intro">Elektrik empedans tomografisi (EIT) bölgesel ventilasyonu yatak başında, invaziv girişim gerektirmeden, radyasyonsuz ve gerçek zamanlı gösterir. ${A(1372)} Zamansal çözünürlüğü yüksek, uzaysal çözünürlüğü orta–düşüktür. ${A(1372)}</p>
  ${sekil('eit', 'Çocukta indüksiyon boyunca empedans', `İmleci zaman ekseninde gezdirin. Elle solutmadaki büyük salınımlar entübasyon sırasında kaybolur. ${A(1372)}`, `Eğri Şekil 41.29’dan yaklaşık okunarak yeniden çizilmiştir. ${A(1372)}`)}
  <ul>
    <li><b>İlke:</b> empedans, voltaj uygulandığında dokunun akım geçişine gösterdiği karşıtlıktır. ${A(1372)} Toraksı saran, tipik olarak 16–32 elektrot empedansı ölçer. ${A(1372)} Standart akciğer kesiti beşinci interkostal boşluktur. ${A(1372)}</li>
    <li><b>Yüksek empedans:</b> hava, yağ, kemik; patolojide pnömotoraks ve amfizem. ${A(1372)}</li>
    <li><b>Düşük empedans:</b> elektrolitten zengin dokular, hücre dışı su, kan ve kas; patolojide ödem, plevral veya perikardiyal efüzyon, hemotoraks ve atelektazi. ${A(1372)} Göğüs dreni gibi yabancı cisimler, toraks içi kan hacmi ve fibroz da empedansı değiştirir. ${A(1372)} Solunum döngüsünde sinyali hem ventilasyon hem perfüzyon etkiler. ${A(1372)}</li>
    <li><b>İki görüntü türü:</b> fonksiyonel EIT göreli empedans <em>değişimini</em>, mutlak EIT (a-EIT) gerçek değeri gösterir. ${A(1372)} Kesitteki hacim veya perfüzyon değişimi dalga biçiminde de izlenebilir. ${A(1372)}</li>
    <li><b>Kullanım:</b> BT dahil standart yöntemlerle başarıyla karşılaştırılmıştır. ${A(1372)} Çocuklarda indüksiyon ve entübasyon sırasında bölgesel ventilasyon izlenebilir. ${A(1372)} Diğer uygulamalar arasında ventilasyon dağılımı (spontan, kontrollü, yüksek frekanslı osilasyon), laparoskopide PEEP etkisi, akciğer açma, ARDS ve obezitede kollaps–hiperdistansiyona göre PEEP titrasyonu yer alır. ${A(1372)} Pnömotoraksı gerçek zamanlı saptayabilir; bölgesel perfüzyon ve V̇/Q̇ ölçümü gelişme aşamasındadır. ${A(1372)}</li>
  </ul>
  <p><b>Yatak başı testler (POCT)</b> taşınabilir analizörle az kandan arter kan gazlarını (PaO₂, PaCO₂, pH), hemoglobini ve laktatı ölçebilir. ${A(1372)} Kan gazında doğruluk ve hassasiyet kabul edilebilir düzeydedir; amaç bozulmayı hızla tanıyıp tedavi etmektir. ${A(1372)}</p>
</section>

<section class="wrap blk ders-sec" id="yb09-diger">
  <h2>Optik sinirden mideye: araştırılan alanlar ve kanıt</h2>
  <p class="intro">Yatak başı ultrason yeni organlara yayılıyor; ancak bu tekniklerin her birinin yararını göstermek için daha fazla klinik çalışma gerekir. ${B(1108)}</p>
  ${sekil('diger', 'Prob nereye, hangi soru için?', `Bir noktaya dokunun. ${B(1108)}`)}
  <ul>
    <li><b>Optik sinir:</b> yüksek kafa içi basıncını değerlendirmek. ${B(1108)}</li>
    <li><b>Diyafram:</b> ventilatörden ayırma. ${B(1108)}</li>
    <li><b>Akciğer:</b> sıvı resüsitasyonunu yönlendirmek. ${B(1108)}</li>
    <li><b>Mide, karın ve hava yolu:</b> araştırılan diğer alanlar. ${B(1108)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> K8 mide ultrasonunu yalnızca anar. ${B(1108)} Perlas modelinde sağ yan yatışta ölçülen antral kesit alanı (AKA, cm²) ile berrak sıvı hacmi (mL) ≈ 27 + 14,6 × AKA − 1,28 × yaş (yıl) olarak tahmin edilir (ilk doğrulama çalışmasında gebe olmayan, beden kitle indeksi 40 kg/m²’nin altındaki erişkinlerde 0–500 mL).
    ${sekil('perlas', 'Perlas derecelendirmesi · antrum kesitleri', 'İki pozisyonu karşılaştırın.', 'Kesitler şematiktir. K8 derecelendirme veya hacim eşiği vermez. ' + B(1108))}
  </div>
  ${tablo('Kitaptaki SCCM öneri dereceleri (9. baskı)', ['Uygulama', 'Derece'], [
    ['Santral venöz kateterde ultrason rehberliği', `1B ${B(1105)}`],
    ['İnternal juguler ya da femoral ven', `1A ${B('1105–1106')}`],
    ['Arter kanülasyonu', `2B ${B(1106)}`],
    ['Yoğun bakımcının DVT taraması', `1B ${B(1106)}`],
    ['Pnömotoraks tanısı', `1A ${B(1106)}`],
    ['Plevral efüzyon tanısı / torasentez rehberliği', `1A / 1B ${B(1107)}`],
    ['Alveolar ve interstisyel hastalık', `2B ${B(1107)}`]
  ])}
  <p>K8, yayımlandığı dönemde klinik sonuçlarda iyileşme için güçlü kanıt bulunmadığını bildirir. ${B(1108)} Hipotansif hastaları izleyen prospektif bir acil servis çalışmasında yarar gösterilememiştir. ${B(1108)} Kitapta aktarılan bir meta-analiz ise ultrasonun pnömoni tanısındaki doğruluğunu destekler. ${B(1107)} Belirli bir protokole bağlı kalmak ikinci plandadır; ultrason becerileri muhtemelen yoğun bakımın temel yetkinliklerinden biri olacaktır. ${B(1105)}</p>
</section>

<section class="wrap blk ders-sec" id="yb09-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Her önermeyi ayrı değerlendirin; açıklamalar yanıttan sonra açılır.</p>
  <div data-viz="mtf" data-q="yb09-1"></div>
  <div data-viz="mtf" data-q="yb09-2"></div>
  <div data-viz="mtf" data-q="yb09-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb09-p2">
  <h2>Part II · SOE · Yoğun bakım</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Akut solunum yetmezliği ve nedeni belirsiz şokta pnömotorakstan şüpheleniyorsunuz. Yatak başı ultrasonla hangi bulguları arar, bunları nasıl yorumlarsınız? ${A(1371)} ${B(1108)}</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Soruyu belirleyin (endikasyon):</b> pnömotoraks bulgularını araştırın, şokun diğer olası nedenlerini de değerlendirin. ${A(1370)} ${B(1108)}</li>
    <li><b>Ön bölgelere bakın:</b> kaburga gölgeleri, aradaki plevral çizgi, kayma, B çizgisi; ardından M-mod. ${A('1370–1371')} ${B(1106)}</li>
    <li><b>Bulguyu yorumlayın:</b> kayma ve B çizgisi yok, M-mod barkod ise pnömotoraks olasıdır. ${B(1106)} Akciğer atımının yokluğunu ve akciğer noktasını araştırın. ${A(1371)} ${B(1106)}</li>
    <li><b>Yanlış pozitifi düşünün:</b> pnömonide yapışıklıklar, entübe hastada bronşiyal entübasyon kaymayı azaltabilir. ${B('1106–1107')}</li>
    <li><b>Kalbi inceleyin:</b> odaklı kardiyak ultrasonla ventrikül işlevlerini değerlendirin ve sıvı yanıtlılığını tahmin edin. ${B(1107)}</li>
    <li><b>Şok matrisini tamamlayın:</b> Tablo 83.3’te pnömotoraksta VKİ şişkin, kayma yok, perikart sıvısı yoktur; tamponadda efüzyon vardır ve kayma korunur; hipovolemide VKİ kollabedir. ${B(1108)}</li>
    <li><b>Karar verin:</b> bulguyu klinikle birleştirin, tedaviden sonra incelemeyi tekrarlayın. ${B(1108)} Kayma yoksa ve A çizgileri varsa akciğer noktasının bulunamaması BLUE’da başka tanı yöntemlerine yönlendirir. ${A(1371)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Yan yana iki M-mod çizin: plevral çizginin üstünde gökyüzü, altında kumsal; yanında baştan sona barkod. Aradaki geçişi “akciğer noktası” diye işaretleyin. ${A(1370)} ${B(1106)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> BLUE protokolünde kayma var, A profili ve serbest ven bulunursa sıradaki bakış nedir? ${A(1371)} Birleşik B çizgileri neyi düşündürür? ${B(1107)} Femoral ven bası altında kapanmıyorsa ne düşünürsünüz? ${B(1106)} EIT ile PEEP nasıl titre edilir? ${A(1372)}</div>
</section>

<section class="wrap blk ders-sec" id="yb09-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Önce kaburga gölgesi, sonra plevral çizgi, sonra kayma. ${A("1370–1371")} Acilde her hemitoraksta en az altı bölge. ${A(1370)}</li>
    <li>Kayma varsa M-modda kumsal, yoksa barkod görülür; akciğer noktası bazı çalışmalarda pnömotoraks için yüksek özgüllük göstermiştir. ${B(1106)}</li>
    <li>İki kaburga arasında 1–2 B çizgisi normal olabilir; C1’de uzunlamasına kesitte en az üç çizgi pozitif bölgeyi tanımlar. ${A(1371)} ${B(1106)}</li>
    <li>Efüzyon plevra yaprakları arasında çoğunlukla anekoik boşluktur; ön plevral hattan akciğere 5 cm’yi aşan uzaklık 500 mL’den fazlasını düşündürür. ${A(1371)} ${B(1107)}</li>
    <li>BLUE: kayma, B çizgisi, PLAPS ve ven; doğruluk %90,5. ${A(1371)}</li>
    <li>Şokta klinikle birlikte yorumlanacak ipuçları: hipovolemide kollabe VKİ, tamponadda perikart sıvısı, pnömotoraksta kayma kaybı, distribütif şokta yüksek debi. ${B(1108)}</li>
    <li>EIT bölgesel havalanmayı gerçek zamanlı izler ve PEEP titrasyonunda kullanılabilir. ${A(1372)}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="09"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/yogun/08">← Beyin ölümü donör patofizyolojisi, donör yönetim hedefleri, DCD, alım cerrahisi ve canlı verici</a>
    <a href="#/dersler/yogun">İçindekiler →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Yoğun bakım', onermeler });

  VERI.sorular['yb09-1'] = soru(1, 'Akciğer ultrasonunun temel görüntüleri hakkında:', 'K8 C1 B41 + C2 B83 · Artefaktlar ve pnömotoraks', [
    { t: '10–12 MHz lineer prob, derin akciğer dokusunu incelemek için 1–5 MHz probdan daha uygundur.', d: false, n: 'Yanlış. Yüksek frekans yüzeysel plevrayı ayrıntılı gösterir, derin yapıların değerlendirilmesini sınırlar; derinlik için 1–5 MHz kullanılır [[K8 C1 s. 1370]].' },
    { t: 'B çizgisi plevral çizgiden çıkar, akciğer kaymasıyla birlikte hareket eder ve A çizgilerini siler.', d: true, n: 'Doğru. Ekranın altına kesintisiz uzanan, lazer benzeri dikey artefakttır [[K8 C1 s. 1371]].' },
    { t: 'Bir kaburga aralığında tek bir B çizgisi görülmesi interstisyel sendrom tanısı için yeterlidir.', d: false, n: 'Yanlış. Tek B çizgisi normal akciğerde olabilir; pozitif bölge için iki kaburga arasında üç ya da daha fazla çizgi gerekir [[K8 C1 s. 1371]].' },
    { t: 'M-modda plevral çizginin altında kumsal görünümü, akciğer kaymasının varlığını gösterir.', d: true, n: 'Doğru. Üstteki hareketsiz yumuşak doku yatay çizgiler, altta kayan akciğer granüler örüntü verir [[K8 C2 s. 1106]].' },
    { t: 'Akciğer kaymasının kaybı bronşiyal entübasyonda da görülebilir.', d: true, n: 'Doğru. Adezyonlar ve bronşiyal entübasyon kaymayı önleyerek pnömotoraks için yanlış pozitifliğe yol açabilir [[K8 C2 s. 1106]].' }
  ]);

  VERI.sorular['yb09-2'] = soru(2, 'BLUE protokolü, konsolidasyon ve plevral efüzyon hakkında:', 'K8 C1 B41 + C2 B83 · Tanısal örüntüler', [
    { t: 'Kayma varken B profili saptanması algoritmada pulmoner emboliye yönlendirir.', d: false, n: 'Yanlış. Kayma ile birlikte B profili pulmoner ödeme yönlendirir; emboli dalı A profili ve trombozlu vendir [[K8 C1 s. 1371]].' },
    { t: 'Kayma ve A profili varken venler serbest, PLAPS yoksa algoritma KOAH ya da astıma ulaşır.', d: true, n: 'Doğru. Aynı dalda PLAPS bulunursa sonuç pnömonidir [[K8 C1 s. 1371]].' },
    { t: 'Plevral sıvının anekoik olması eksüdayı dışlar.', d: false, n: 'Yanlış. Transüdaların çoğu anekoiktir, ancak bazı eksüdalar da anekoik olabilir [[K8 C1 s. 1371]].' },
    { t: 'Kaymanın olmadığı ve yalnız A çizgilerinin görüldüğü hastada akciğer noktası bulunamazsa algoritma pnömotoraks tanısını kesinleştirir.', d: false, n: 'Yanlış. Akciğer noktası yoksa başka tanı yöntemlerine geçilir [[K8 C1 s. 1371]].' },
    { t: 'Konsolide akciğerde hava bronkogramları ve kan damarları görünür hale gelebilir.', d: true, n: 'Doğru. Havalanma kaybolunca ses dokudan iletilir ve akciğer karaciğere benzer görünür [[K8 C2 s. 1107]].' }
  ]);

  VERI.sorular['yb09-3'] = soru(3, 'Vasküler ultrason, şok değerlendirmesi ve elektrik empedans tomografisi (EIT) hakkında:', 'K8 C1 B41 + C2 B83 · YBÜ POCUS', [
    { t: 'Uzun eksen görüntüleme, arka duvar ponksiyonunu azaltabilir.', d: true, n: 'Doğru. Kısa eksen ise çevre yapıları gösterir ve daha az eğitim gerektirir [[K8 C2 s. 1106]].' },
    { t: 'Hipovolemik şokta vena kava inferiorun kollabe olması beklenir.', d: true, n: 'Doğru. Kardiyojenik ve obstrüktif şok satırlarında ise şişkindir [[K8 C2 s. 1108]].' },
    { t: 'Kitabın şok tablosunda tamponadda akciğer kaymasının kaybolması beklenir.', d: false, n: 'Yanlış. Tamponadda perikart efüzyonu vardır ve kayma korunur; kaymanın kaybı pnömotoraks satırındadır [[K8 C2 s. 1108]].' },
    { t: 'Proksimal derin ven trombozu, venin prob basısıyla sıkıştırılabilirliği incelenerek yatak başında tanınabilir.', d: true, n: 'Doğru. Deneyimsiz uygulayıcılarla yapılan bir çalışmada duyarlılık %86, özgüllük %96’dır [[K8 C2 s. 1106]].' },
    { t: 'EIT’de pnömotoraks yüksek, plevral efüzyon düşük empedansla temsil edilir.', d: true, n: 'Doğru. Hava yüksek, sıvı düşük empedanslıdır [[K8 C1 s. 1372]].' }
  ]);
})();
